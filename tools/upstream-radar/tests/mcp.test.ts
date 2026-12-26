import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

const raiz = join(import.meta.dir, "..");
const dir = mkdtempSync(join(tmpdir(), "radar-mcp-"));
const banco = join(dir, "radar.db");

function repo(nome: string, dependencies: Record<string, string>, uses: string[] = []): void {
  mkdirSync(join(dir, "repos", nome, ".git"), { recursive: true });
  writeFileSync(join(dir, "repos", nome, "package.json"), JSON.stringify({ dependencies }));
  mkdirSync(join(dir, "repos", nome, ".github/workflows"), { recursive: true });
  writeFileSync(join(dir, "repos", nome, ".github/workflows/ci.yml"), uses.map((u) => `- uses: ${u}\n`).join(""));
}

async function conectar(watchDir: string): Promise<Client> {
  const client = new Client({ name: "teste", version: "1.0.0" });
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: ["--preload", join(raiz, "tests/fixtures/rede-falsa.ts"), join(raiz, "src/mcp.ts")],
      env: { ...(process.env as Record<string, string>), WATCH_DIR: watchDir, DB_PATH: banco, TELEGRAM_BOT_TOKEN: "nao-usar" },
      stderr: "ignore",
    }),
  );
  return client;
}

describe("servidor MCP por stdio, com cliente de verdade", () => {
  let client: Client;
  const chamar = async (name: string, args: Record<string, unknown> = {}) => {
    const r = await client.callTool({ name, arguments: args });
    const bloco = r.content[0];
    return { erro: r.isError === true, texto: bloco?.type === "text" ? bloco.text : "", dados: r.structuredContent as any };
  };

  beforeAll(async () => {
    repo("a", { hono: "^4.0.0", limitado: "1.0.0" }, ["actions/checkout@v4", "org/fixada@3d3c42e5aac5ba805825da76410c181273ba90b1"]);
    repo("b", { hono: "^4.0.0" }, ["actions/checkout@v4"]);
    client = await conectar(join(dir, "repos"));
  });
  afterAll(async () => {
    await client.close();
    rmSync(dir, { recursive: true, force: true });
  });

  it("anuncia só ferramentas de leitura, com esquema de saída", async () => {
    const { tools } = await client.listTools();
    expect(tools.map((t) => t.name).sort()).toEqual(["dependencias", "releases_novas", "vulnerabilidades"]);
    for (const t of tools) {
      expect(t.annotations?.readOnlyHint).toBe(true);
      expect(t.outputSchema).toBeDefined();
    }
  });

  it("lista as dependências pelo uso e respeita filtro e limite", async () => {
    const { dados } = await chamar("dependencias", { tipo: "npm", limite: 1 });
    expect(dados).toEqual({ total: 2, dependencias: [{ chave: "npm:hono", tipo: "npm", nome: "hono", repos: 2, versao: "^4.0.0" }] });
  });

  it("traz só releases acima da versão usada, a de maior risco primeiro", async () => {
    const { dados } = await chamar("releases_novas", { dependencia: "hono" });
    expect(dados.releases.map((r: any) => r.tag)).toEqual(["v5.0.0", "v4.1.0"]);
    expect(dados.releases[0].breaking).toContain("remove app.old()");
  });

  it("repetir a consulta dá a mesma resposta e não toca no banco do radar", async () => {
    const [um, dois] = [await chamar("releases_novas", { dependencia: "npm:hono" }), await chamar("releases_novas", { dependencia: "npm:hono" })];
    expect(um.dados).toEqual(dois.dados);
    expect(existsSync(banco)).toBe(false);
  });

  it("action em @v4 não acusa a própria linha 4; em SHA, avisa que não dá para comparar", async () => {
    expect((await chamar("releases_novas", { dependencia: "actions/checkout" })).dados.releases).toEqual([]);
    const { dados } = await chamar("releases_novas", { dependencia: "org/fixada" });
    expect(dados.releases.map((r: any) => [r.tag, r.comparavel])).toEqual([["v2.0.0", false]]);
  });

  it("conta o que falhou e o que ficou fora do limite, em vez de dizer que está tudo em dia", async () => {
    expect((await chamar("releases_novas", { dependencia: "limitado" })).dados.falhas).toEqual(["npm:limitado: GitHub 403"]);
    expect((await chamar("releases_novas", { limite: 1 })).dados).toMatchObject({ consultadas: 1, naoConsultadas: 3 });
  });

  it("aponta a vulnerabilidade e a versão que corrige", async () => {
    const { dados } = await chamar("vulnerabilidades", { dependencia: "hono" });
    expect(dados.achados[0]).toMatchObject({ nome: "hono", versaoConsultada: "4.0.0", maiorCorrecao: "4.0.5" });
  });

  it("erro de uso volta com o que fazer", async () => {
    const semNome = await chamar("releases_novas", { dependencia: "nao-uso" });
    expect(semNome.erro).toBe(true);
    expect(semNome.texto).toContain("ferramenta dependencias");
    expect((await chamar("vulnerabilidades", { dependencia: "actions/checkout" })).erro).toBe(true);
    expect((await chamar("dependencias", { limite: 0 })).erro).toBe(true);
  });

  it("WATCH_DIR errado explica a configuração", async () => {
    const outro = await conectar(join(dir, "nao-existe"));
    const r = await outro.callTool({ name: "dependencias", arguments: {} });
    await outro.close();
    expect(r.isError).toBe(true);
    expect(JSON.stringify(r.content)).toContain("WATCH_DIR");
  });
});
