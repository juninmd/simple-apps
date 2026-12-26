import { describe, expect, it } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { Uso } from "../src/inventory.ts";
import {
  gerarSbom,
  parseArgsSbom,
  purlDoUso,
  serializarSbom,
  versaoComponente,
} from "../src/sbom.ts";

const uso = (
  nome: string,
  versao: string,
  tipo: Uso["tipo"] = "npm",
): Uso => ({
  chave: tipo === "npm" ? `npm:${nome}` : `action:${nome}`,
  tipo,
  nome,
  repos: 2,
  versao,
});

describe("versaoComponente e purlDoUso", () => {
  it("usa o piso concreto de faixas npm e mantém refs de Actions", () => {
    expect(versaoComponente(uso("hono", "^4.0.0"))).toBe("4.0.0");
    expect(versaoComponente(uso("lodash", "*"))).toBe("*");
    expect(versaoComponente(uso("actions/checkout", "v4", "action"))).toBe("v4");
    expect(versaoComponente(uso("actions/checkout", " ", "action"))).toBe("desconhecida");
  });

  it("gera purl canônico para pacote comum, com escopo e Action", () => {
    expect(purlDoUso(uso("hono", "^4.0.0"), "4.0.0")).toBe("pkg:npm/hono@4.0.0");
    expect(purlDoUso(uso("@types/node", "^22.0.0"), "22.0.0")).toBe(
      "pkg:npm/%40types/node@22.0.0",
    );
    expect(purlDoUso(uso("actions/checkout", "v4", "action"), "v4")).toBe(
      "pkg:github/actions/checkout@v4",
    );
    expect(
      purlDoUso(uso("juninmd/base-actions", "main", "action"), "feat/x"),
    ).toBe("pkg:github/juninmd/base-actions@feat%2Fx");
  });
});

describe("gerarSbom", () => {
  it("monta CycloneDX 1.5 determinístico com metadados e propriedades", () => {
    const usos = [
      uso("hono", "^4.0.0"),
      uso("actions/checkout", "v4", "action"),
      uso("@types/node", "^22.1.0"),
    ];
    const sbom = gerarSbom(usos);
    expect(sbom.bomFormat).toBe("CycloneDX");
    expect(sbom.specVersion).toBe("1.5");
    expect(sbom.version).toBe(1);
    expect(sbom.metadata.component).toEqual({
      type: "application",
      name: "upstream-radar-watchlist",
    });
    expect(sbom.metadata.tools).toEqual([
      { vendor: "juninmd", name: "upstream-radar" },
    ]);
    expect(sbom.components.map((c) => c.name)).toEqual([
      "actions/checkout",
      "@types/node",
      "hono",
    ]);
    expect(sbom.components[0]).toEqual({
      type: "library",
      "bom-ref": "pkg:github/actions/checkout@v4",
      name: "actions/checkout",
      version: "v4",
      purl: "pkg:github/actions/checkout@v4",
      properties: [
        { name: "upstream-radar:chave", value: "action:actions/checkout" },
        { name: "upstream-radar:ecosystem", value: "github-actions" },
        { name: "upstream-radar:declared-version", value: "v4" },
        { name: "upstream-radar:repos", value: "2" },
      ],
    });
    expect(sbom.components[1]).toEqual({
      type: "library",
      "bom-ref": "pkg:npm/%40types/node@22.1.0",
      name: "@types/node",
      version: "22.1.0",
      purl: "pkg:npm/%40types/node@22.1.0",
      properties: [
        { name: "upstream-radar:chave", value: "npm:@types/node" },
        { name: "upstream-radar:ecosystem", value: "npm" },
        { name: "upstream-radar:declared-version", value: "^22.1.0" },
        { name: "upstream-radar:repos", value: "2" },
      ],
    });
  });

  it("deduplica chaves repetidas e aceita watchlist vazia", () => {
    const repetido = [uso("hono", "^4.0.0"), uso("hono", "^4.0.0")];
    expect(gerarSbom(repetido).components).toHaveLength(1);
    const vazio = gerarSbom([]);
    expect(vazio.components).toEqual([]);
    expect(serializarSbom(vazio)).toBe(`${JSON.stringify(vazio, null, 2)}\n`);
  });
});

describe("parseArgsSbom e CLI", () => {
  it("faz parsing de flags e recusa opção desconhecida ou sem valor", () => {
    expect(parseArgsSbom(["--help"])).toEqual({ output: "", ajuda: true });
    expect(parseArgsSbom(["-o", "bom.json"])).toEqual({ output: "bom.json", ajuda: false });
    expect(parseArgsSbom(["--output", "x.json"])).toEqual({
      output: "x.json",
      ajuda: false,
    });
    expect(() => parseArgsSbom(["--output"])).toThrow("faltou valor");
    expect(() => parseArgsSbom(["--nope"])).toThrow("opção desconhecida");
  });

  it("roda ponta a ponta e grava o SBOM no arquivo", async () => {
    const raiz = mkdtempSync(join(tmpdir(), "radar-sbom-"));
    const saida = join(raiz, "out", "bom.json");
    try {
      mkdirSync(join(raiz, "app", ".git"), { recursive: true });
      mkdirSync(join(raiz, "app", ".github", "workflows"), { recursive: true });
      writeFileSync(
        join(raiz, "app", "package.json"),
        JSON.stringify({ dependencies: { hono: "^4.0.0", "@types/node": "^22.0.0" } }),
      );
      writeFileSync(
        join(raiz, "app", ".github", "workflows", "ci.yml"),
        "jobs:\n  test:\n    steps:\n      - uses: actions/checkout@v4\n",
      );
      const script = join(import.meta.dir, "..", "src", "sbom.ts");
      const env = {
        ...process.env,
        WATCH_DIR: raiz,
        WATCH_TOP: "25",
        SCAN_DEPTH: "3",
      };
      const rodar = async (args: string[]) => {
        const proc = Bun.spawn([process.execPath, script, ...args], {
          env,
          stdout: "pipe",
          stderr: "pipe",
        });
        const [stdout, stderr, exitCode] = await Promise.all([
          new Response(proc.stdout).text(),
          new Response(proc.stderr).text(),
          proc.exited,
        ]);
        return { stdout, stderr, exitCode };
      };

      const arquivo = await rodar(["--output", saida]);
      expect(arquivo.exitCode).toBe(0);
      expect(arquivo.stdout).toContain("3 componente(s) CycloneDX");
      const sbom = JSON.parse(readFileSync(saida, "utf8"));
      expect(sbom.components.map((c: { purl: string }) => c.purl)).toEqual([
        "pkg:github/actions/checkout@v4",
        "pkg:npm/%40types/node@22.0.0",
        "pkg:npm/hono@4.0.0",
      ]);

      const stdout = await rodar([]);
      expect(stdout.exitCode).toBe(0);
      expect(JSON.parse(stdout.stdout).specVersion).toBe("1.5");

      const help = await rodar(["--help"]);
      expect(help.exitCode).toBe(0);
      expect(help.stdout).toContain("Uso: bun src/sbom.ts");

      const erro = await rodar(["--nope"]);
      expect(erro.exitCode).toBe(2);
      expect(erro.stderr).toContain("opção desconhecida");
    } finally {
      rmSync(raiz, { recursive: true, force: true });
    }
  });
});
