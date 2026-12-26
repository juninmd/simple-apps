import { mapLimit } from "./concurrency.ts";
import { env } from "./config/env.ts";
import { inventariar, type Uso } from "./inventory.ts";
import { lerSemver } from "./risco.ts";

export type SeveridadeVuln = "critica" | "alta" | "media" | "baixa" | "desconhecida";

export type Vulnerabilidade = {
  id: string;
  aliases: string[];
  resumo: string;
  severidade: SeveridadeVuln;
  /** Menor versão corrigida acima da consultada; "" se não houver correção publicada. */
  corrigidoEm: string;
  publicado: string;
  url: string;
};

export type Achado = {
  chave: string;
  nome: string;
  versaoDeclarada: string;
  versaoConsultada: string;
  repos: number;
  /** Maior versão corrigida entre os achados do pacote; "" se nenhum tiver correção. */
  maiorCorrecao: string;
  vulnerabilidades: Vulnerabilidade[];
};

export type ResultadoAuditoria = {
  verificados: number;
  limpos: string[];
  ignorados: string[];
  falhas: string[];
  achados: Achado[];
};

const PESO_SEV: Record<SeveridadeVuln, number> = {
  critica: 0,
  alta: 1,
  media: 2,
  baixa: 3,
  desconhecida: 4,
};

const SEV_OSV: Record<string, SeveridadeVuln> = {
  CRITICAL: "critica",
  HIGH: "alta",
  MODERATE: "media",
  MEDIUM: "media",
  LOW: "baixa",
};

type OsvEvento = { introduced?: string; fixed?: string; last_affected?: string };
type OsvRange = { events?: OsvEvento[] };
type OsvAfetado = {
  package?: { ecosystem?: string; name?: string };
  ranges?: OsvRange[];
  database_specific?: { severity?: string };
};
type OsvVuln = {
  id?: string;
  summary?: string;
  details?: string;
  aliases?: string[];
  published?: string;
  modified?: string;
  database_specific?: { severity?: string };
  affected?: OsvAfetado[];
};

/**
 * Converte a faixa declarada no package.json ("^4.17.20", "~1.2", "4.0.0")
 * na menor versão concreta que ela aceita. Faixas sem piso seguro ("*",
 * "latest", "<2.0.0") retornam null e ficam fora da consulta.
 */
export function versaoMinima(faixa: string): string | null {
  const trecho = faixa.split("||")[0]?.trim() ?? "";
  if (!trecho || /^(?:\*|x|X|latest)$/.test(trecho)) return null;
  // `<`/`>` não garantem um piso conhecido; `>=` fica após remover o operador.
  if (/^(?:<=|<|>(?!=))/.test(trecho)) return null;
  const limpo = trecho.replace(/^(?:>=|\^|~|=|v)+/, "").trim();
  const m = limpo.match(/^(\d+)(?:\.(\d+))?(?:\.(\d+))?([-+][0-9A-Za-z.-]+)?(?=$|[\s,])/);
  if (!m) return null;
  return `${Number(m[1])}.${Number(m[2] ?? 0)}.${Number(m[3] ?? 0)}${m[4] ?? ""}`;
}

function compararVersao(a: string, b: string): number {
  const pa = lerSemver(a);
  const pb = lerSemver(b);
  if (!pa || !pb) return a.localeCompare(b);
  return pa.major - pb.major || pa.minor - pb.minor || pa.patch - pb.patch;
}

function mesmaPackage(a: OsvAfetado, nome: string): boolean {
  return (
    a.package?.ecosystem?.toLowerCase() === "npm" &&
    a.package?.name?.toLowerCase() === nome.toLowerCase()
  );
}

function severidadeDe(v: OsvVuln, afetados: OsvAfetado[]): SeveridadeVuln {
  const bruta =
    v.database_specific?.severity ??
    afetados.map((a) => a.database_specific?.severity).find((s) => typeof s === "string");
  if (typeof bruta !== "string") return "desconhecida";
  return SEV_OSV[bruta.trim().toUpperCase()] ?? "desconhecida";
}

function corrigidoEm(afetados: OsvAfetado[], versao: string): string {
  const fixas: string[] = [];
  for (const a of afetados) {
    for (const r of a.ranges ?? []) {
      for (const e of r.events ?? []) {
        if (typeof e.fixed === "string" && e.fixed) fixas.push(e.fixed);
      }
    }
  }
  return (
    fixas
      .filter((f) => compararVersao(f, versao) > 0)
      .sort(compararVersao)[0] ?? ""
  );
}

function resumoDe(v: OsvVuln, id: string): string {
  const summary = typeof v.summary === "string" ? v.summary : "";
  const details = typeof v.details === "string" ? v.details : "";
  const bruto = summary || details.replace(/\s+/g, " ").trim().slice(0, 160);
  return bruto || id;
}

/** Consulta as vulnerabilidades conhecidas de um pacote npm numa versão concreta. */
export async function consultarOsv(
  nome: string,
  versao: string,
  fetcher: typeof fetch = fetch,
): Promise<Vulnerabilidade[]> {
  const url = `${env.osvUrl.replace(/\/+$/, "")}/v1/query`;
  const res = await fetcher(url, {
    method: "POST",
    headers: { "content-type": "application/json", "user-agent": "upstream-radar" },
    body: JSON.stringify({ package: { ecosystem: "npm", name: nome }, version: versao }),
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`OSV ${res.status}`);
  const dados = (await res.json()) as { vulns?: OsvVuln[] };
  const lista = Array.isArray(dados.vulns) ? dados.vulns : [];

  const vistas = new Set<string>();
  const out: Vulnerabilidade[] = [];
  for (const v of lista) {
    if (typeof v.id !== "string" || !v.id || vistas.has(v.id)) continue;
    vistas.add(v.id);
    const id = v.id;
    const afetados = (Array.isArray(v.affected) ? v.affected : []).filter((a) =>
      mesmaPackage(a, nome),
    );
    const aliasesBrutos = Array.isArray(v.aliases) ? v.aliases : [];
    const aliases = aliasesBrutos.filter(
      (a): a is string => typeof a === "string" && a.trim() !== "" && a !== id,
    );
    out.push({
      id,
      aliases: [...new Set(aliases)],
      resumo: resumoDe(v, id),
      severidade: severidadeDe(v, afetados),
      corrigidoEm: corrigidoEm(afetados, versao),
      publicado: v.published ?? v.modified ?? "",
      url: `https://osv.dev/vulnerability/${encodeURIComponent(id)}`,
    });
  }
  return out.sort(
    (a, b) => PESO_SEV[a.severidade] - PESO_SEV[b.severidade] || a.id.localeCompare(b.id),
  );
}

/** Audita as dependências npm da watchlist, limitando a concorrência de rede. */
export async function auditar(
  usos: Uso[] = inventariar(),
  fetcher: typeof fetch = fetch,
  aoFalhar: (msg: string) => void = (msg) => console.error(msg),
): Promise<ResultadoAuditoria> {
  const ignorados: string[] = [];
  const consultas: { uso: Uso; versao: string }[] = [];
  for (const uso of usos) {
    if (uso.tipo !== "npm") continue;
    const versao = versaoMinima(uso.versao);
    if (!versao) {
      ignorados.push(`${uso.nome}@${uso.versao}`);
      continue;
    }
    consultas.push({ uso, versao });
  }

  const resultados = await mapLimit(consultas, 5, async ({ uso, versao }) => {
    try {
      return { uso, versao, vulns: await consultarOsv(uso.nome, versao, fetcher), erro: "" };
    } catch (err) {
      return { uso, versao, vulns: [], erro: (err as Error).message };
    }
  });

  const achados: Achado[] = [];
  const limpos: string[] = [];
  const falhas: string[] = [];
  for (const r of resultados) {
    if (r.erro) {
      const msg = `${r.uso.nome}: ${r.erro}`;
      falhas.push(msg);
      aoFalhar(`[osv] ${msg}`);
    } else if (r.vulns.length) {
      const corrigidas = r.vulns.map((v) => v.corrigidoEm).filter(Boolean);
      achados.push({
        chave: r.uso.chave,
        nome: r.uso.nome,
        versaoDeclarada: r.uso.versao,
        versaoConsultada: r.versao,
        repos: r.uso.repos,
        maiorCorrecao: corrigidas.sort(compararVersao).at(-1) ?? "",
        vulnerabilidades: r.vulns,
      });
    } else {
      limpos.push(r.uso.nome);
    }
  }

  const piorSeveridade = (a: Achado) =>
    Math.min(...a.vulnerabilidades.map((v) => PESO_SEV[v.severidade]));
  achados.sort(
    (a, b) => piorSeveridade(a) - piorSeveridade(b) || a.nome.localeCompare(b.nome),
  );
  limpos.sort();

  return {
    verificados: achados.length + limpos.length,
    limpos,
    ignorados,
    falhas,
    achados,
  };
}
