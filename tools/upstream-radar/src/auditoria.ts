import { auditar, type ResultadoAuditoria, type SeveridadeVuln } from "./vulnerabilidades.ts";

export type OpcoesAuditoria = {
  json: boolean;
  fail: boolean;
  ajuda: boolean;
};

const AJUDA = `Uso: bun src/auditoria.ts [opções]

Audita as dependências npm da watchlist local contra o banco OSV
(https://osv.dev), usando a versão mínima permitida pela faixa declarada.

Opções:
  --json   imprime o resultado em JSON
  --fail   sai com código 1 quando houver vulnerabilidade
  --help   mostra esta ajuda

Ambiente:
  WATCH_DIR  raiz dos repos clonados
  OSV_URL    endpoint do OSV (padrão: https://api.osv.dev)`;

const MAX_EXIBIDAS = 5;

const ROTULO_SEV: Record<SeveridadeVuln, string> = {
  critica: "CRÍTICA",
  alta: "ALTA",
  media: "MÉDIA",
  baixa: "BAIXA",
  desconhecida: "DESCONHECIDA",
};

export function formatarAuditoria(r: ResultadoAuditoria): string {
  const linhas = [
    `Auditoria OSV — ${r.verificados} pacote(s) npm verificado(s)`,
  ];

  if (r.achados.length) {
    linhas.push("", `${r.achados.length} pacote(s) com vulnerabilidade(s) conhecida(s):`);
    for (const a of r.achados) {
      const correcao = a.maiorCorrecao ? ` · maior correção: ${a.maiorCorrecao}` : "";
      linhas.push(
        "",
        `🚨 ${a.nome} ${a.versaoDeclarada} (consultado ${a.versaoConsultada}) — ${a.vulnerabilidades.length} achado(s)${correcao}`,
      );
      const exibidas = a.vulnerabilidades.slice(0, MAX_EXIBIDAS);
      for (const v of exibidas) {
        const aliases = v.aliases.length ? ` (${v.aliases.join(", ")})` : "";
        linhas.push(
          `  • [${ROTULO_SEV[v.severidade]}] ${v.id}${aliases}: ${v.resumo}`,
        );
        const fix = v.corrigidoEm
          ? `corrigido em ${v.corrigidoEm}`
          : "sem versão corrigida publicada";
        linhas.push(`    ${fix} · ${v.url}`);
      }
      const restantes = a.vulnerabilidades.length - exibidas.length;
      if (restantes > 0) {
        linhas.push(`  … e mais ${restantes} achado(s) (use --json para a lista completa)`);
      }
    }
  } else {
    linhas.push("", "✅ Nenhuma vulnerabilidade conhecida nos pacotes verificados.");
  }

  if (r.limpos.length) {
    linhas.push("", `✅ Sem vulnerabilidade: ${r.limpos.join(", ")}`);
  }
  if (r.ignorados.length) {
    linhas.push("", `⚠️ Ignorados (faixa sem versão concreta): ${r.ignorados.join(", ")}`);
  }
  if (r.falhas.length) {
    linhas.push("", `❌ Falhas na consulta (${r.falhas.length}):`);
    for (const f of r.falhas) linhas.push(`  • ${f}`);
  }
  return linhas.join("\n");
}

export function parseArgsAuditoria(argv: string[]): OpcoesAuditoria {
  const op: OpcoesAuditoria = { json: false, fail: false, ajuda: false };
  for (const a of argv) {
    if (a === "--help" || a === "-h") op.ajuda = true;
    else if (a === "--json") op.json = true;
    else if (a === "--fail") op.fail = true;
    else throw new Error(`opção desconhecida: ${a}`);
  }
  return op;
}

async function main(): Promise<void> {
  let op: OpcoesAuditoria;
  try {
    op = parseArgsAuditoria(process.argv.slice(2));
  } catch (err) {
    console.error(`[auditoria] ${(err as Error).message}`);
    console.error(AJUDA);
    process.exit(2);
  }
  if (op.ajuda) {
    console.log(AJUDA);
    return;
  }
  const resultado = await auditar();
  if (op.json) console.log(JSON.stringify(resultado, null, 2));
  else console.log(formatarAuditoria(resultado));
  if (resultado.falhas.length) process.exit(2);
  if (op.fail && resultado.achados.length) process.exit(1);
}

if (import.meta.main) await main();
