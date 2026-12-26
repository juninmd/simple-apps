import { chatJson } from "./ai.ts";
import { mapLimit } from "./concurrency.ts";
import { env } from "./config/env.ts";
import { marcarVisto, primeiraRodada } from "./db.ts";
import { inventariar } from "./inventory.ts";
import { novidades, type Release } from "./releases.ts";
import { avaliarRisco, type Avaliacao } from "./risco.ts";
import { sendTelegram } from "./telegram.ts";

const SYSTEM = `Você explica release notes para um dev sênior, em pt-BR, sem marketing.
Contexto: ele JÁ usa essa dependência nos projetos dele, na versão informada.
- "resumo": 1-2 frases sobre o que muda de verdade nesta versão.
- "impacto": o que isso significa PARA ELE, dado a versão que ele usa. Se não muda nada, diga.
- "acao": exatamente "agir_agora" (segurança ou breaking que já o afeta),
  "agendar" (vale atualizar, sem pressa) ou "ignorar".
Se as notas não trouxerem nada relevante, use "ignorar" sem inventar importância.
Formato: {"resumo":"","impacto":"","acao":""}`;

type Analise = { resumo: string; impacto: string; acao: string };

const ORDEM: Record<string, number> = { agir_agora: 0, agendar: 1, ignorar: 2 };
const ICONE: Record<string, string> = {
  agir_agora: "🚨",
  agendar: "🗓️",
  ignorar: "💤",
};

/** Monta e publica o radar: inventário local -> releases novas -> leitura da IA. */
export async function radar(): Promise<void> {
  const usos = inventariar();
  if (!usos.length) {
    await sendTelegram(`⚠️ Nenhum repo encontrado em \`${env.watchDir}\`.`);
    return;
  }

  const primeira = primeiraRodada();
  const encontradas = await novidades(usos);
  // Primeira execução só marca o estado atual: senão o primeiro digest seria um
  // despejo de todo o histórico de releases.
  if (primeira) {
    for (const r of encontradas) marcarVisto(r.uso.chave, r.tag);
    await sendTelegram(
      `📡 *upstream-radar ligado*\nWatchlist montada com ${usos.length} dependências suas (${encontradas.length} releases marcadas como já vistas).\n\nTop 5: ${usos
        .slice(0, 5)
        .map((u) => `${u.nome} (${u.repos} repos)`)
        .join(", ")}`,
    );
    return;
  }

  // Dependência que entrou na watchlist agora começa do estado atual, como na primeira rodada.
  const releases = encontradas.filter((r) => !r.estreia);
  const estreantes = new Set(encontradas.filter((r) => r.estreia).map((r) => r.uso.nome));
  if (estreantes.size) {
    console.log(`[radar] passou a acompanhar: ${[...estreantes].join(", ")} (releases atuais marcadas como vistas)`);
  }

  if (!releases.length) {
    console.log("[radar] nada novo");
    return;
  }

  const lote = releases.slice(0, 20);
  // Só marca como vista depois da entrega: se o Telegram falhar, a próxima rodada reenvia.
  const marcarLote = () => { for (const r of lote) marcarVisto(r.uso.chave, r.tag); };
  const resultados = await mapLimit(lote, 4, async (r) => {
    const analise = await analisar(r);
    const { acao, risco } = classificarComRisco(r, analise);
    return { r, analise: { ...analise, acao }, risco };
  });
  const analisados = resultados.filter(
    ({ r, analise }) => analise.acao !== "ignorar" || r.majorNovo,
  );
  if (!analisados.length) {
    marcarLote();
    console.log(`[radar] ${releases.length} releases, nenhuma relevante`);
    return;
  }

  analisados.sort((a, b) => (ORDEM[a.analise.acao] ?? 3) - (ORDEM[b.analise.acao] ?? 3));
  const blocos = analisados.map(({ r, analise, risco }) => {
    const icone = ICONE[analise.acao] ?? "•";
    const major = r.majorNovo ? " ⬆️ *major novo*" : "";
    return `${icone} *${r.uso.nome} ${r.tag}*${major}\n_você usa ${r.uso.versao} em ${r.uso.repos} repo(s)_\n${linhaRisco(risco)}\n${analise.resumo}\n👉 ${analise.impacto}\n${r.url}`;
  });

  await sendTelegram(
    `📡 *Upstream radar* — ${analisados.length} novidade(s) que te tocam\n\n${blocos.join("\n\n")}`,
  );
  marcarLote();
}

/**
 * O classificador local de risco tem veto para escalar a ação: se as notas
 * trazem breaking change ou correção de segurança, a release nunca pode ser
 * descartada como "ignorar" por uma leitura otimista da IA.
 */
export function classificarComRisco(
  r: Pick<Release, "corpo" | "tag" | "uso">,
  analise: Analise,
): { acao: Analise["acao"]; risco: Avaliacao } {
  const risco = avaliarRisco(r.corpo, r.uso.versao, r.tag);
  const acao = risco.acao === "agir_agora" ? "agir_agora" : analise.acao;
  return { acao, risco };
}

/** Linha compacta de risco determinístico incluída em cada bloco do digest. */
export function linhaRisco(risco: Avaliacao): string {
  const sinais: string[] = [];
  if (risco.achados.breaking.length) sinais.push(`${risco.achados.breaking.length} breaking`);
  if (risco.achados.seguranca.length) sinais.push(`${risco.achados.seguranca.length} segurança`);
  if (risco.achados.deprecacoes.length) {
    sinais.push(`${risco.achados.deprecacoes.length} depreciação`);
  }
  const detalhe = sinais.length ? ` · ${sinais.join(", ")}` : "";
  return `🛡️ risco ${risco.score}/100 (${risco.severidade})${detalhe}`;
}

async function analisar(r: Release): Promise<Analise> {
  const out = await chatJson<Analise>(
    SYSTEM,
    `Dependência: ${r.uso.nome} (${r.uso.tipo})
Versão que ele usa: ${r.uso.versao} — em ${r.uso.repos} repositório(s)
Nova release: ${r.tag} (${r.nome})

Notas:
${r.corpo || "(release sem notas)"}`,
  );
  return normalizarAnalise(out, r.nome);
}

/** O JSON da IA pode vir com tipos errados ("resumo": ["..."]); nunca deixa isso derrubar o lote. */
export function normalizarAnalise(out: unknown, nome: string): Analise {
  const o = (out && typeof out === "object" ? out : {}) as Record<string, unknown>;
  const texto = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const acao = ["agir_agora", "agendar", "ignorar"].includes(texto(o.acao)) ? texto(o.acao) : "agendar";
  return {
    resumo: texto(o.resumo) || nome,
    impacto: texto(o.impacto) || "sem leitura da IA — confira as notas.",
    acao,
  };
}
