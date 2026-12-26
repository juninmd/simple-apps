/**
 * Demonstração sem token, sem rede e sem os seus repos: `bun run demo`.
 *
 * Cria repos temporários e responde no lugar de npm, GitHub, IA e OSV com dados
 * de exemplo. Inventário, risco, digest e auditoria são o código de verdade; as
 * capturas do README saem daqui. Pacotes e releases são inventados; os dois
 * avisos do lodash são reais.
 */
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { env } from "../src/config/env.ts";

const REPOS: Record<string, Record<string, string>> = {
  "loja-web": { "rota-http": "^3.2.0", "fila-leve": "^1.4.0", lodash: "4.17.20" },
  "painel-admin": { "rota-http": "^3.2.0", "tabela-ui": "^2.0.1", lodash: "4.17.20" },
  "bot-avisos": { "rota-http": "^3.1.0", "fila-leve": "^1.4.0" },
};

/** `base` é a release que já existia na primeira rodada; `tag_name`, a que sai depois. */
const RELEASES: Record<string, { base: string; tag_name: string; body: string }> = {
  "rota-http": {
    base: "v3.2.0",
    tag_name: "v4.0.0",
    body: "## Breaking Changes\n- `app.use()` agora exige um caminho\n\n## Security\n- corrige CVE-2099-0001 no parser de cookies",
  },
  "fila-leve": { base: "v1.4.0", tag_name: "v1.5.0", body: "- novo modo em lote para `enqueue`" },
  "tabela-ui": { base: "v2.0.1", tag_name: "v2.0.2", body: "- fix typo in docs" },
};

const LEITURA: Record<string, { resumo: string; impacto: string; acao: string }> = {
  "rota-http": {
    resumo: "Middleware passa a exigir caminho explícito e o parser de cookies recebe correção de segurança.",
    impacto: "Seus 3 repos estão na linha 3.x: revise as chamadas de app.use() antes de subir.",
    acao: "ignorar", // de propósito: o classificador local tem veto e escala para agir_agora
  },
  "fila-leve": {
    resumo: "Inclui envio em lote na fila.",
    impacto: "Não muda o que você já usa; reduz idas ao banco se adotar o lote.",
    acao: "agendar",
  },
  "tabela-ui": { resumo: "Só documentação.", impacto: "Nada muda.", acao: "ignorar" },
};

const aviso = (id: string, cve: string, severity: string, summary: string) => ({
  id,
  aliases: [cve],
  summary,
  database_specific: { severity },
  affected: [{ package: { ecosystem: "npm", name: "lodash" }, ranges: [{ events: [{ introduced: "0" }, { fixed: "4.17.21" }] }] }],
});
const OSV = [
  aviso("GHSA-35jh-r3h4-6jhm", "CVE-2021-23337", "HIGH", "Command Injection in lodash"),
  aviso("GHSA-29mw-wpgm-hmr9", "CVE-2020-28500", "MODERATE", "Regular Expression Denial of Service (ReDoS) in lodash"),
];

const dir = mkdtempSync(join(tmpdir(), "upstream-radar-demo-"));
Object.assign(env, { watchDir: dir, watchTop: 25, dbPath: ":memory:", telegramToken: "", osvUrl: "https://osv.demo" });
for (const [repo, dependencies] of Object.entries(REPOS)) {
  mkdirSync(join(dir, repo, ".git"), { recursive: true });
  writeFileSync(join(dir, repo, "package.json"), JSON.stringify({ dependencies }));
}

let publicado = false;
globalThis.fetch = (async (entrada: string | URL | Request, init?: RequestInit) => {
  const url = String(entrada instanceof Request ? entrada.url : entrada);
  const corpo = String(init?.body ?? "");
  const npm = url.match(/registry\.npmjs\.org\/([\w-]+)\/latest/)?.[1];
  if (npm) return Response.json({ repository: `github:demo/${npm}` });
  const repo = url.match(/api\.github\.com\/repos\/demo\/([\w-]+)\//)?.[1];
  if (repo) {
    const r = RELEASES[repo];
    const release = (tag: string, body: string) => ({
      tag_name: tag, name: tag, body, draft: false, prerelease: false, published_at: "2026-12-24T12:00:00Z",
      html_url: `https://github.com/demo/${repo}/releases/tag/${tag}`,
    });
    return Response.json(r ? [...(publicado ? [release(r.tag_name, r.body)] : []), release(r.base, "")] : []);
  }
  if (url.endsWith("/chat/completions")) {
    const nome = Object.keys(LEITURA).find((n) => corpo.includes(`Dependência: ${n}`)) ?? "";
    return Response.json({ choices: [{ message: { content: JSON.stringify(LEITURA[nome]) } }] });
  }
  if (url.startsWith("https://osv.demo")) return Response.json({ vulns: corpo.includes('"lodash"') ? OSV : [] });
  throw new Error(`a demonstração não acessa a rede: ${url}`);
}) as typeof fetch;

try {
  // Importados só aqui: db.ts abre o banco de env.dbPath ao carregar.
  const { inventariar } = await import("../src/inventory.ts");
  const { radar } = await import("../src/digest.ts");
  const { auditar } = await import("../src/vulnerabilidades.ts");
  const { formatarAuditoria } = await import("../src/auditoria.ts");
  const parte = process.argv[2] ?? "tudo";

  if (parte === "tudo" || parte === "watchlist") {
    for (const u of inventariar()) console.log(`${u.repos.toString().padStart(3)} repos  ${u.chave} @ ${u.versao}`);
  }
  if (parte === "tudo" || parte === "digest") {
    // A primeira rodada só marca o estado atual; a segunda, com releases novas, gera o digest.
    const log = console.log;
    console.log = () => {};
    await radar();
    console.log = log;
    publicado = true;
    await radar();
  }
  if (parte === "tudo" || parte === "auditoria") console.log(formatarAuditoria(await auditar()));
} finally {
  rmSync(dir, { recursive: true, force: true });
}
