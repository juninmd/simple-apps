/** Carregado com --preload: responde no lugar de npm, GitHub e OSV para o servidor MCP rodar em outro processo. */
const release = (tag_name: string, body = "") => ({
  tag_name, name: tag_name, body, draft: false, prerelease: false,
  published_at: "2026-12-01T00:00:00Z", html_url: `https://github.com/x/y/releases/tag/${tag_name}`,
});
const RELEASES: Record<string, unknown[]> = {
  "x/hono": [release("v5.0.0", "## Breaking Changes\n- remove `app.old()`"), release("v4.1.0"), release("v4.0.0")],
  "actions/checkout": [release("v4.3.0"), release("v4.2.0")],
  "org/fixada": [release("v2.0.0"), release("v1.9.0")],
};

globalThis.fetch = (async (entrada: string | URL | Request, init?: RequestInit) => {
  const url = String(entrada instanceof Request ? entrada.url : entrada);
  const npm = url.match(/registry\.npmjs\.org\/([\w-]+)\/latest/)?.[1];
  if (npm) return Response.json({ repository: `github:x/${npm}` });
  const repo = url.match(/api\.github\.com\/repos\/([\w-]+\/[\w-]+)\/releases/)?.[1];
  if (repo === "x/limitado") return new Response("rate limit", { status: 403 });
  if (repo) return Response.json(RELEASES[repo] ?? []);
  if (url.includes("/v1/query")) {
    const vulns = String(init?.body).includes('"hono"')
      ? [{ id: "GHSA-teste", summary: "Falha de teste", database_specific: { severity: "HIGH" }, affected: [{ package: { ecosystem: "npm", name: "hono" }, ranges: [{ events: [{ fixed: "4.0.5" }] }] }] }]
      : [];
    return Response.json({ vulns });
  }
  throw new Error(`rede não prevista no teste: ${url}`);
}) as typeof fetch;
