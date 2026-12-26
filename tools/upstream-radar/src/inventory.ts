import { lstatSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { env } from "./config/env.ts";

export type Uso = {
  /** "npm:hono" ou "action:actions/checkout" */
  chave: string;
  tipo: "npm" | "action";
  nome: string;
  /** Em quantos repos seus aparece. */
  repos: number;
  /** Versão declarada mais comum (como está no arquivo; a do comentário quando a action é fixada por SHA). */
  versao: string;
  /** SHA fixado, quando `versao` veio do comentário ao lado dele. */
  sha?: string;
};

const IGNORAR = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  "vendor",
  ".next",
  "target",
]);

/** Pastas que têm package.json de mentira ou de demonstração: não é o que o projeto usa. */
const SO_EXEMPLO = new Set(["examples", "example", "fixtures", "__fixtures__", "test", "tests", "templates"]);

/** Níveis abaixo da raiz do repo em que ainda se procura package.json (`apps/web/client`). */
const NIVEIS_NO_REPO = 3;

/**
 * Varre os repos clonados e monta a watchlist do que você REALMENTE usa,
 * ordenada por número de repos. Sem rede.
 */
export function inventariar(): Uso[] {
  const contagem = new Map<string, { tipo: Uso["tipo"]; nome: string; repos: Set<string>; versoes: string[] }>();
  /** `chave@versao` -> SHAs fixados com essa versão no comentário. */
  const shas = new Map<string, string[]>();

  for (const repo of listarRepos(env.watchDir)) {
    const pacotes = pacotesDoRepo(repo);
    // Workspace do npm/yarn aponta para o irmão com versão comum ("shared": "*"), não com workspace:.
    const internos = new Set(pacotes.map((p) => lerJson(p)?.name).filter((n) => typeof n === "string"));
    for (const pkg of pacotes) coletarNpm(pkg, repo, internos, contagem);
    const wf = join(repo, ".github", "workflows");
    if (existe(wf)) coletarActions(wf, repo, contagem, shas);
  }

  return [...contagem.entries()]
    .map(([chave, v]) => {
      const versao = maisComum(v.versoes);
      const sha = maisComum(shas.get(`${chave}@${versao}`) ?? []);
      return { chave, tipo: v.tipo, nome: v.nome, repos: v.repos.size, versao, ...(sha ? { sha } : {}) };
    })
    .sort((a, b) => b.repos - a.repos)
    .slice(0, env.watchTop);
}

function listarRepos(raiz: string): string[] {
  const out: string[] = [];
  const andar = (dir: string, nivel: number) => {
    if (nivel > env.scanDepth) return;
    let entradas: string[];
    try {
      entradas = readdirSync(dir);
    } catch {
      return;
    }
    if (entradas.includes(".git")) {
      out.push(dir);
      return; // não desce em submódulo/monorepo interno
    }
    for (const e of entradas) {
      if (IGNORAR.has(e) || e.startsWith(".")) continue;
      const p = join(dir, e);
      if (ehDir(p)) andar(p, nivel + 1);
    }
  };
  andar(raiz, 0);
  return out;
}

/**
 * package.json da raiz e dos subprojetos (`frontend/`, `apps/*`, `packages/*`), com ou sem
 * workspaces declarados. Todos contam para o mesmo repo; submódulo fica de fora.
 */
function pacotesDoRepo(repo: string): string[] {
  const out: string[] = [];
  const andar = (dir: string, nivel: number) => {
    let entradas: string[];
    try {
      entradas = readdirSync(dir);
    } catch {
      return;
    }
    if (nivel > 0 && entradas.includes(".git")) return;
    if (entradas.includes("package.json")) out.push(join(dir, "package.json"));
    if (nivel === NIVEIS_NO_REPO) return;
    for (const e of entradas) {
      if (IGNORAR.has(e) || SO_EXEMPLO.has(e) || e.startsWith(".")) continue;
      const p = join(dir, e);
      if (ehDirReal(p)) andar(p, nivel + 1);
    }
  };
  andar(repo, 0);
  return out;
}

/** package.json quebrado (ou que não é objeto) não derruba o inventário. */
function lerJson(arquivo: string): Pacote | null {
  try {
    const json = JSON.parse(readFileSync(arquivo, "utf8"));
    return json && typeof json === "object" && !Array.isArray(json) ? json : null;
  } catch {
    return null;
  }
}

type Pacote = { name?: unknown; dependencies?: unknown; devDependencies?: unknown };

function coletarNpm(
  arquivo: string,
  repo: string,
  internos: Set<string>,
  contagem: Map<string, { tipo: Uso["tipo"]; nome: string; repos: Set<string>; versoes: string[] }>,
): void {
  const json = lerJson(arquivo);
  if (!json) return;
  const deps = (v: unknown) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? (v as Record<string, string>)
      : {};
  for (const [nome, versao] of Object.entries({
    ...deps(json.dependencies),
    ...deps(json.devDependencies),
  })) {
    if (typeof versao !== "string" || /^(file|link|workspace|git)/.test(versao) || internos.has(nome)) continue;
    const [real, faixa] = aliasNpm(nome, versao);
    registrar(contagem, `npm:${real}`, "npm", real, repo, faixa);
  }
}

/**
 * Alias do npm (`"string-width-cjs": "npm:string-width@^4.2.0"`): o pacote real é
 * o de depois de `npm:`. Sem isso o registry era consultado pelo nome do alias
 * (404, projeto some da watchlist) e a faixa "npm:..." não tinha major.
 */
export function aliasNpm(nome: string, versao: string): [string, string] {
  if (!versao.startsWith("npm:")) return [nome, versao];
  const alvo = versao.slice(4);
  const arroba = alvo.lastIndexOf("@");
  return arroba > 0 ? [alvo.slice(0, arroba), alvo.slice(arroba + 1)] : [alvo, "*"];
}

function coletarActions(
  dir: string,
  repo: string,
  contagem: Map<string, { tipo: Uso["tipo"]; nome: string; repos: Set<string>; versoes: string[] }>,
  shas: Map<string, string[]>,
): void {
  let arquivos: string[];
  try {
    arquivos = readdirSync(dir).filter((f) => /\.ya?ml$/i.test(f));
  } catch {
    return;
  }
  for (const f of arquivos) {
    let conteudo: string;
    try {
      conteudo = readFileSync(join(dir, f), "utf8");
    } catch {
      continue;
    }
    for (const [nome, versao, sha] of actionsDoWorkflow(conteudo)) {
      registrar(contagem, `action:${nome}`, "action", nome, repo, versao);
      if (sha) shas.set(`action:${nome}@${versao}`, [...(shas.get(`action:${nome}@${versao}`) ?? []), sha]);
    }
  }
}

/**
 * `uses:` de um workflow como [owner/repo, ref]. Action em subpasta
 * (`github/codeql-action/init@v3`, `org/repo/.github/workflows/x.yml@main`)
 * conta para o repo dela; antes a regex exigia "@" logo após owner/repo e
 * essas actions (inclusive os workflows reutilizáveis) sumiam da watchlist.
 *
 * Action fixada por SHA (`@<sha> # v4.2.2`) vem como [owner/repo, "v4.2.2", sha]: sem a
 * versão do comentário não dá para saber o major em uso, e release nova nunca é "major novo".
 */
export function actionsDoWorkflow(conteudo: string): [string, string, string?][] {
  const out: [string, string, string?][] = [];
  for (const m of conteudo.matchAll(
    /uses:\s*["']?([\w.-]+)\/([\w.-]+)(?:\/[^@\s"']*)?@([\w.\-+/]+)["']?(?:[ \t]+#([^\r\n]*))?/g,
  )) {
    const [, owner, repo, ref, comentario] = m;
    if (!owner || !repo || !ref) continue;
    const versao = /^[0-9a-f]{40}$/i.test(ref) ? versaoDoComentario(comentario ?? "") : "";
    out.push(versao ? [`${owner}/${repo}`, versao, ref] : [`${owner}/${repo}`, ref]);
  }
  return out;
}

/**
 * Versão no começo do comentário, nos formatos do Dependabot e do Renovate (`v4.2.2`, `4.2.2`,
 * `tag=v4`), do pinact/ratchet (`pin@v4`, `ratchet:owner/repo@v4`). Número solto ("20 min") não conta.
 */
function versaoDoComentario(comentario: string): string {
  return comentario.match(/^\s*(?:\S+[@=])?(v\d+(?:\.\d+)*|\d+(?:\.\d+)+)([-+][\w.+-]+)?(?=$|[\s,;)])/i)?.slice(1).join("") ?? "";
}

function registrar(
  contagem: Map<string, { tipo: Uso["tipo"]; nome: string; repos: Set<string>; versoes: string[] }>,
  chave: string,
  tipo: Uso["tipo"],
  nome: string,
  repo: string,
  versao: string,
): void {
  const atual = contagem.get(chave) ?? { tipo, nome, repos: new Set<string>(), versoes: [] };
  // Um voto de versão por repo: monorepo com 5 pacotes não vence 3 repos. Vale a do package.json mais raso.
  if (tipo === "action" || !atual.repos.has(repo)) atual.versoes.push(versao);
  atual.repos.add(repo);
  contagem.set(chave, atual);
}

function maisComum(vs: string[]): string {
  const c = new Map<string, number>();
  for (const v of vs) c.set(v, (c.get(v) ?? 0) + 1);
  return [...c.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "";
}

const existe = (p: string) => {
  try {
    statSync(p);
    return true;
  } catch {
    return false;
  }
};

const ehDir = (p: string) => {
  try {
    return statSync(p).isDirectory();
  } catch {
    return false;
  }
};

/** Como ehDir, mas não segue link simbólico: dentro do repo ele pode apontar para o próprio pai. */
const ehDirReal = (p: string) => {
  try {
    return lstatSync(p).isDirectory();
  } catch {
    return false;
  }
};
