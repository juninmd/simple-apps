import { describe, expect, it } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { Uso } from "../src/inventory.ts";
import { formatarAuditoria, parseArgsAuditoria } from "../src/auditoria.ts";
import { auditar, consultarOsv, versaoMinima } from "../src/vulnerabilidades.ts";

const vuln = {
  id: "GHSA-aaaa-bbbb-cccc",
  summary: "Command injection in libx",
  aliases: ["CVE-2026-0001"],
  published: "2026-01-02T03:04:05Z",
  database_specific: { severity: "HIGH" },
  affected: [
    {
      package: { ecosystem: "npm", name: "libx" },
      ranges: [{ events: [{ introduced: "1.0.0" }, { fixed: "1.2.3" }] }],
    },
    {
      package: { ecosystem: "npm", name: "outro-pacote" },
      ranges: [{ events: [{ introduced: "0" }, { fixed: "9.9.9" }] }],
    },
  ],
};

const uso = (nome: string, versao: string, tipo: Uso["tipo"] = "npm"): Uso => ({
  chave: tipo === "npm" ? `npm:${nome}` : `action:${nome}`,
  tipo,
  nome,
  repos: 2,
  versao,
});

const fakeFetch = (handler: (nome: string, versao: string) => Response | Promise<Response>) =>
  (async (_url: string | URL | Request, init?: RequestInit) => {
    const body = JSON.parse(String(init?.body ?? "{}")) as {
      package: { name: string };
      version: string;
    };
    return handler(body.package.name, body.version);
  }) as unknown as typeof fetch;

describe("versaoMinima", () => {
  it("extrai a menor versão concreta de faixas npm comuns", () => {
    expect(versaoMinima("^4.17.20")).toBe("4.17.20");
    expect(versaoMinima("~1.2")).toBe("1.2.0");
    expect(versaoMinima(">=2.0.0 <3.0.0")).toBe("2.0.0");
    expect(versaoMinima("4")).toBe("4.0.0");
    expect(versaoMinima("=1.2.3-beta.1")).toBe("1.2.3-beta.1");
    expect(versaoMinima("^1.0.0 || ^2.0.0")).toBe("1.0.0");
  });

  it("ignora faixas sem piso seguro", () => {
    expect(versaoMinima("*")).toBeNull();
    expect(versaoMinima("latest")).toBeNull();
    expect(versaoMinima("<2.0.0")).toBeNull();
    expect(versaoMinima(">1.0.0")).toBeNull();
    expect(versaoMinima("4.x")).toBeNull();
    expect(versaoMinima("")).toBeNull();
  });
});

describe("consultarOsv", () => {
  it("mapeia severidade, aliases e a menor correção da própria package", async () => {
    let corpo: unknown;
    const fetcher = (async (_url: string | URL | Request, init?: RequestInit) => {
      corpo = JSON.parse(String(init?.body));
      return Response.json({ vulns: [vuln, vuln] });
    }) as unknown as typeof fetch;

    const out = await consultarOsv("libx", "1.2.0", fetcher);
    expect(corpo).toEqual({
      package: { ecosystem: "npm", name: "libx" },
      version: "1.2.0",
    });
    expect(out).toHaveLength(1);
    expect(out[0]).toMatchObject({
      id: "GHSA-aaaa-bbbb-cccc",
      aliases: ["CVE-2026-0001"],
      resumo: "Command injection in libx",
      severidade: "alta",
      corrigidoEm: "1.2.3",
      publicado: "2026-01-02T03:04:05Z",
      url: "https://osv.dev/vulnerability/GHSA-aaaa-bbbb-cccc",
    });
  });

  it("marca sem correção quando não há evento fixed", async () => {
    const semFix = {
      ...vuln,
      id: "GHSA-sem-fix",
      database_specific: { severity: "MODERATE" },
      affected: [
        {
          package: { ecosystem: "npm", name: "libx" },
          ranges: [{ events: [{ introduced: "0" }, { last_affected: "1.2.0" }] }],
        },
      ],
    };
    const fetcher = fakeFetch(() => Response.json({ vulns: [semFix] }));
    const out = await consultarOsv("libx", "1.2.0", fetcher);
    expect(out[0]?.corrigidoEm).toBe("");
    expect(out[0]?.severidade).toBe("media");
  });

  it("lança erro em resposta não-2xx", async () => {
    const fetcher = fakeFetch(() => new Response("down", { status: 503 }));
    await expect(consultarOsv("libx", "1.2.0", fetcher)).rejects.toThrow("OSV 503");
  });
});

describe("auditar", () => {
  it("separa achados, limpos, ignorados e falhas sem derrubar o lote", async () => {
    const erros: string[] = [];
    const fetcher = fakeFetch((nome) => {
      if (nome === "libx") return Response.json({ vulns: [vuln] });
      if (nome === "hono") return Response.json({ vulns: [] });
      return new Response("erro", { status: 500 });
    });

    const res = await auditar(
      [
        uso("libx", "^1.2.0"),
        uso("hono", "^4.0.0"),
        uso("quebrado", "1.0.0"),
        uso("semversao", "*"),
        uso("actions/checkout", "v4", "action"),
      ],
      fetcher,
      (msg) => erros.push(msg),
    );

    expect(res.verificados).toBe(2);
    expect(res.achados.map((a) => a.nome)).toEqual(["libx"]);
    expect(res.achados[0]).toMatchObject({
      chave: "npm:libx",
      versaoDeclarada: "^1.2.0",
      versaoConsultada: "1.2.0",
      repos: 2,
    });
    expect(res.limpos).toEqual(["hono"]);
    expect(res.ignorados).toEqual(["semversao@*"]);
    expect(res.falhas).toEqual(["quebrado: OSV 500"]);
    expect(erros).toEqual(["[osv] quebrado: OSV 500"]);
  });
});

describe("formatarAuditoria e CLI", () => {
  it("imprime achados com severidade, correção e link; e resumo sem achados", async () => {
    const comAchado = await auditar(
      [uso("libx", "^1.2.0"), uso("hono", "^4.0.0")],
      fakeFetch((nome) =>
        nome === "libx" ? Response.json({ vulns: [vuln] }) : Response.json({ vulns: [] }),
      ),
      () => {},
    );
    const texto = formatarAuditoria(comAchado);
    expect(texto).toContain("Auditoria OSV — 2 pacote(s) npm verificado(s)");
    expect(texto).toContain("🚨 libx ^1.2.0 (consultado 1.2.0)");
    expect(texto).toContain("[ALTA] GHSA-aaaa-bbbb-cccc (CVE-2026-0001)");
    expect(texto).toContain("maior correção: 1.2.3");
    expect(texto).toContain("corrigido em 1.2.3");
    expect(texto).toContain("https://osv.dev/vulnerability/GHSA-aaaa-bbbb-cccc");
    expect(texto).toContain("✅ Sem vulnerabilidade: hono");

    const limpo = formatarAuditoria({
      verificados: 1,
      limpos: ["hono"],
      ignorados: [],
      falhas: [],
      achados: [],
    });
    expect(limpo).toContain("Nenhuma vulnerabilidade conhecida");
  });

  it("limita a lista humana a 5 achados por pacote e aponta o JSON", () => {
    const vulns = Array.from({ length: 7 }, (_, i) => ({
      id: `GHSA-${i}`,
      aliases: [],
      resumo: `falha ${i}`,
      severidade: "media" as const,
      corrigidoEm: "2.0.0",
      publicado: "",
      url: `https://osv.dev/vulnerability/GHSA-${i}`,
    }));
    const texto = formatarAuditoria({
      verificados: 1,
      limpos: [],
      ignorados: [],
      falhas: [],
      achados: [
        {
          chave: "npm:libx",
          nome: "libx",
          versaoDeclarada: "^1.0.0",
          versaoConsultada: "1.0.0",
          repos: 1,
          maiorCorrecao: "2.0.0",
          vulnerabilidades: vulns,
        },
      ],
    });
    expect(texto).toContain("7 achado(s)");
    expect(texto).toContain("e mais 2 achado(s)");
    expect(texto).not.toContain("GHSA-6");
  });

  it("faz parsing de flags e recusa opção desconhecida", () => {
    expect(parseArgsAuditoria(["--json", "--fail"])).toEqual({
      json: true,
      fail: true,
      ajuda: false,
    });
    expect(parseArgsAuditoria(["--help"]).ajuda).toBe(true);
    expect(() => parseArgsAuditoria(["--nope"])).toThrow("opção desconhecida");
  });

  it("roda ponta a ponta contra servidor OSV local (WATCH_DIR + OSV_URL)", async () => {
    const raiz = mkdtempSync(join(tmpdir(), "radar-osv-"));
    const servidor = Bun.serve({
      port: 0,
      async fetch(req) {
        if (new URL(req.url).pathname !== "/v1/query") {
          return new Response("not found", { status: 404 });
        }
        const body = (await req.json()) as { package: { name: string } };
        return Response.json({
          vulns: body.package.name === "lodash" ? [vuln] : [],
        });
      },
    });
    try {
      mkdirSync(join(raiz, "app", ".git"), { recursive: true });
      writeFileSync(
        join(raiz, "app", "package.json"),
        JSON.stringify({
          dependencies: { lodash: "^4.17.20", hono: "^4.0.0", solto: "*" },
        }),
      );
      const script = join(import.meta.dir, "..", "src", "auditoria.ts");
      const env = {
        ...process.env,
        WATCH_DIR: raiz,
        OSV_URL: `http://127.0.0.1:${servidor.port}`,
        WATCH_TOP: "25",
        SCAN_DEPTH: "3",
      };

      const rodar = async (args: string[]) => {
        const proc = Bun.spawn([process.execPath, script, ...args], {
          env,
          stdout: "pipe",
          stderr: "pipe",
        });
        const [stdout, exitCode] = await Promise.all([
          new Response(proc.stdout).text(),
          proc.exited,
        ]);
        return { stdout, exitCode };
      };

      const strict = await rodar(["--json", "--fail"]);
      expect(strict.exitCode).toBe(1);
      const out = JSON.parse(strict.stdout);
      expect(out.verificados).toBe(2);
      expect(out.achados[0].nome).toBe("lodash");
      expect(out.limpos).toEqual(["hono"]);
      expect(out.ignorados).toEqual(["solto@*"]);

      const help = await rodar(["--help"]);
      expect(help.exitCode).toBe(0);
      expect(help.stdout).toContain("Uso: bun src/auditoria.ts");
    } finally {
      servidor.stop(true);
      rmSync(raiz, { recursive: true, force: true });
    }
  });
});
