export type Upgrade = "major" | "minor" | "patch" | "prerelease" | "desconhecido";
export type Severidade = "critica" | "alta" | "media" | "baixa";
export type Acao = "agir_agora" | "agendar" | "ignorar";

export type Achados = {
  breaking: string[];
  seguranca: string[];
  deprecacoes: string[];
};

export type Avaliacao = {
  upgrade: Upgrade;
  score: number;
  severidade: Severidade;
  acao: Acao;
  achados: Achados;
  totalNotas: number;
};

const BREAKING =
  /\bbreaking(?:\s+changes?)?\b|\bincompat[ií]vel\b|\bquebra(r|ndo)?\b|\bremoved\b|\brenamed\b|\bdropped\b|\bmigration\b/i;
const SEGURANCA =
  /\bCVE-\d{4}-\d{3,}\b|\bsecurity\b|\bvulnerab|\bXSS\b|\bCSRF\b|\bSSRF\b|\bRCE\b|\bReDoS\b|\binjection\b|inje[cç][aã]o|\bbypass\b|\bexploit\b|\bleak\b|vazamento|seguran[cç]a/i;
const DEPRECACAO = /\bdeprecat|\bobsolet|descontinuad|\bwill be removed\b|\bser[aá] removid[oa]\b/i;
const NEGACAO_BREAKING = /\b(no|not|without|sem|n[aã]o)\s+(a\s+)?(breaking|incompat)/i;
const NEGACAO_SEGURANCA = /\b(no|not|without|sem|n[aã]o)\s+(a\s+)?(security|seguran[cç]a)/i;

type Semver = { major: number; minor: number; patch: number; pre: boolean };

/** Lê tags semver, inclusive com prefixo de pacote ("astro@5.1.0", "v2", "^1.2.3-beta.1"). */
export function lerSemver(versao: string): Semver | null {
  const limpa = versao.trim().replace(/^.*@(?=v?\d)/, "").replace(/^[\^~>=<\s]+/, "");
  const m = limpa.match(/^v?(\d+)(?:\.(\d+))?(?:\.(\d+))?(?:[-+].*)?$/i);
  if (!m) return null;
  return {
    major: Number(m[1]),
    minor: Number(m[2] ?? 0),
    patch: Number(m[3] ?? 0),
    pre: /-/.test(limpa),
  };
}

const cmp = (a: Semver, b: Semver): number =>
  a.major - b.major || a.minor - b.minor || a.patch - b.patch;

export function nivelUpgrade(de: string, para: string): Upgrade {
  const a = lerSemver(de);
  const b = lerSemver(para);
  if (!a || !b) return "desconhecido";
  if (b.pre) return "prerelease";
  if (cmp(b, a) <= 0) return "desconhecido";
  if (b.major > a.major) return "major";
  if (b.minor > a.minor) return "minor";
  return "patch";
}

type Secao = keyof Achados | null;

function secaoDaLinha(linha: string): Secao {
  const titulo = linha
    .replace(/^[#>*\-\s]+/, "")
    .replace(/[*_:]+$/g, "")
    .replace(/:$/, "")
    .trim();
  if (!titulo || titulo.length > 60 || !/[a-z]/i.test(titulo)) return null;
  if (BREAKING.test(titulo) && !NEGACAO_BREAKING.test(titulo)) return "breaking";
  if (SEGURANCA.test(titulo) && !NEGACAO_SEGURANCA.test(titulo)) return "seguranca";
  if (DEPRECACAO.test(titulo)) return "deprecacoes";
  return null;
}

const limparItem = (linha: string): string =>
  linha
    .replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "")
    .replace(/^\s*\[[ xX]\]\s*/, "")
    .replace(/^#+\s*/, "")
    .replace(/\*\*|__|`/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);

function adicionar(lista: string[], item: string): void {
  if (!item || lista.length >= 5) return;
  const chave = item.toLowerCase();
  if (lista.some((x) => x.toLowerCase() === chave)) return;
  lista.push(item);
}

/**
 * Separa as notas de release em breaking changes, correções de segurança e
 * depreciações — tanto por seção ("## Breaking Changes") quanto por palavra-chave.
 */
export function classificarNotas(corpo: string): Achados {
  const achados: Achados = { breaking: [], seguranca: [], deprecacoes: [] };
  let secao: Secao = null;
  for (const bruta of corpo.split(/\r?\n/)) {
    const linha = bruta.trim();
    if (!linha) continue;
    if (/^#{1,6}\s/.test(linha)) {
      secao = secaoDaLinha(linha);
      continue;
    }
    // Título sem "#": "**Breaking Changes**", "Security:" etc. não é item da lista.
    const ehTituloSemHashes =
      /^\*\*[^*]+\*\*:?$/.test(linha) || (/[^.!?]$/.test(linha) && /:$/.test(linha));
    if (ehTituloSemHashes) {
      const nova = secaoDaLinha(linha);
      if (nova !== null) {
        secao = nova;
        continue;
      }
    }
    const item = limparItem(linha);
    if (!item) continue;

    if (secao) adicionar(achados[secao], item);
    if (BREAKING.test(item) && !DEPRECACAO.test(item) && !NEGACAO_BREAKING.test(item)) {
      adicionar(achados.breaking, item);
    }
    if (SEGURANCA.test(item) && !NEGACAO_SEGURANCA.test(item)) {
      adicionar(achados.seguranca, item);
    }
    if (DEPRECACAO.test(item)) adicionar(achados.deprecacoes, item);
  }
  return achados;
}

export function avaliarRisco(corpo: string, de = "", para = ""): Avaliacao {
  const upgrade = nivelUpgrade(de, para);
  const achados = classificarNotas(corpo);
  const base: Record<Upgrade, number> = {
    major: 45,
    minor: 20,
    patch: 5,
    prerelease: 25,
    desconhecido: 10,
  };
  let score = base[upgrade];
  score += Math.min(achados.breaking.length, 3) * 15;
  if (achados.seguranca.length) score += 30 + Math.min(achados.seguranca.length - 1, 2) * 5;
  if (achados.deprecacoes.length) score += 10;
  score = Math.max(0, Math.min(100, score));

  const severidade: Severidade =
    score >= 70 ? "critica" : score >= 40 ? "alta" : score >= 20 ? "media" : "baixa";
  const temSinalForte = achados.breaking.length > 0 || achados.seguranca.length > 0;
  const vazio = !achados.breaking.length && !achados.seguranca.length && !achados.deprecacoes.length;
  const acao: Acao = temSinalForte
    ? "agir_agora"
    : vazio && (upgrade === "patch" || upgrade === "desconhecido") && !corpo.trim()
      ? "ignorar"
      : upgrade === "major" || upgrade === "minor" || upgrade === "prerelease" || !vazio
        ? "agendar"
        : "ignorar";

  return {
    upgrade,
    score,
    severidade,
    acao,
    achados,
    totalNotas: corpo.split(/\r?\n/).filter((l) => limparItem(l)).length,
  };
}

const ICONE_ACAO: Record<Acao, string> = {
  agir_agora: "🚨",
  agendar: "🗓️",
  ignorar: "💤",
};

export function formatarRelatorio(nome: string, de: string, para: string, av: Avaliacao): string {
  const titulo = `${nome || "release"} ${de ? `${de} → ` : ""}${para || "?"}`;
  const linhas = [
    `Relatório de impacto — ${titulo}`,
    `Upgrade: ${av.upgrade} | Risco: ${av.score}/100 (${av.severidade})`,
    `${ICONE_ACAO[av.acao]} Ação recomendada: ${av.acao}`,
  ];
  const bloco = (titulo: string, itens: string[]) => {
    if (!itens.length) return;
    linhas.push("", `${titulo} (${itens.length}):`, ...itens.map((i) => `  • ${i}`));
  };
  bloco("Breaking changes", av.achados.breaking);
  bloco("Segurança", av.achados.seguranca);
  bloco("Depreciações", av.achados.deprecacoes);
  if (!av.achados.breaking.length && !av.achados.seguranca.length && !av.achados.deprecacoes.length) {
    linhas.push("", "Nenhum sinal de breaking change, segurança ou depreciação nas notas.");
  }
  return linhas.join("\n");
}
