import { describe, expect, it } from "bun:test";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "../src/impacto.ts";
import {
  avaliarRisco,
  classificarNotas,
  formatarRelatorio,
  lerSemver,
  nivelUpgrade,
} from "../src/risco.ts";

describe("lerSemver e nivelUpgrade", () => {
  it("lê tags com range, prefixo v e prefixo de pacote", () => {
    expect(lerSemver("^4.2.0")).toEqual({ major: 4, minor: 2, patch: 0, pre: false });
    expect(lerSemver("v2")).toEqual({ major: 2, minor: 0, patch: 0, pre: false });
    expect(lerSemver("astro@5.1.0")).toEqual({ major: 5, minor: 1, patch: 0, pre: false });
    expect(lerSemver("main")).toBeNull();
  });

  it("classifica o salto de versão", () => {
    expect(nivelUpgrade("^4.2.0", "v5.0.0")).toBe("major");
    expect(nivelUpgrade("4.2.0", "4.3.0")).toBe("minor");
    expect(nivelUpgrade("4.2.0", "4.2.1")).toBe("patch");
    expect(nivelUpgrade("4.2.0", "5.0.0-beta.1")).toBe("prerelease");
    expect(nivelUpgrade("4.2.0", "4.1.0")).toBe("desconhecido");
    expect(nivelUpgrade("main", "v2.0.0")).toBe("desconhecido");
  });
});

describe("classificarNotas", () => {
  it("extrai itens de seções markdown e por palavra-chave", () => {
    const notas = [
      "## Breaking Changes",
      "- Remove legacy auth option",
      "- **BREAKING** drop Node 18 support",
      "## Security",
      "- Fixes CVE-2026-1234 in parser",
      "## Deprecations",
      "- old helper will be removed in v6",
    ].join("\n");
    const a = classificarNotas(notas);
    expect(a.breaking).toEqual(["Remove legacy auth option", "BREAKING drop Node 18 support"]);
    expect(a.seguranca).toEqual(["Fixes CVE-2026-1234 in parser"]);
    expect(a.deprecacoes).toEqual(["old helper will be removed in v6"]);
  });

  it("ignora negações e não duplica itens", () => {
    const a = classificarNotas("- No breaking changes in this release\n- No breaking changes in this release");
    expect(a.breaking).toEqual([]);
    expect(a.seguranca).toEqual([]);
  });

  it("não trata título de seção como item", () => {
    const a = classificarNotas("**Breaking Changes**\n\n- remove old API\n");
    expect(a.breaking).toEqual(["remove old API"]);
  });
});

describe("avaliarRisco e formatarRelatorio", () => {
  it("major com breaking e segurança vira crítico e agir_agora", () => {
    const notas = [
      "## Breaking Changes",
      "- remove old API",
      "## Security",
      "- fixes CVE-2026-9999",
      "- fixes XSS in template",
    ].join("\n");
    const av = avaliarRisco(notas, "^4.0.0", "v5.0.0");
    expect(av.upgrade).toBe("major");
    expect(av.severidade).toBe("critica");
    expect(av.score).toBe(95);
    expect(av.acao).toBe("agir_agora");
    const texto = formatarRelatorio("hono", "4.0.0", "5.0.0", av);
    expect(texto).toContain("hono 4.0.0 → 5.0.0");
    expect(texto).toContain("agir_agora");
    expect(texto).toContain("remove old API");
  });

  it("patch comum sem sinais fica de baixo risco", () => {
    const av = avaliarRisco("- fix typo in docs", "1.2.0", "1.2.1");
    expect(av.upgrade).toBe("patch");
    expect(av.severidade).toBe("baixa");
    expect(av.score).toBe(5);
  });

  it("notas vazias de patch são ignoradas", () => {
    expect(avaliarRisco("", "1.2.0", "1.2.1").acao).toBe("ignorar");
  });

  it("relatório sem achados avisa explicitamente", () => {
    const av = avaliarRisco("- fix typo", "1.2.0", "1.3.0");
    expect(formatarRelatorio("lib", "1.2.0", "1.3.0", av)).toContain("Nenhum sinal");
  });
});

describe("CLI impacto", () => {
  it("lê opções e recusa opção desconhecida", () => {
    expect(parseArgs(["--de", "1.0.0", "--para", "2.0.0", "--json"])).toMatchObject({
      de: "1.0.0",
      para: "2.0.0",
      json: true,
    });
    expect(() => parseArgs(["--nope"])).toThrow("opção desconhecida");
  });

  it("gera relatório JSON real a partir de arquivo", () => {
    const dir = mkdtempSync(join(tmpdir(), "impacto-"));
    const arquivo = join(dir, "notas.md");
    writeFileSync(arquivo, "## Breaking Changes\n- remove old API\n");
    const res = Bun.spawnSync(
      [process.execPath, "src/impacto.ts", "--nome", "lib", "--de", "1.0.0", "--para", "2.0.0", "--file", arquivo, "--json"],
      { stdout: "pipe", stderr: "pipe" },
    );
    expect(res.exitCode).toBe(0);
    const out = JSON.parse(res.stdout.toString());
    expect(out).toMatchObject({ nome: "lib", upgrade: "major", acao: "agir_agora" });
    expect(out.achados.breaking).toEqual(["remove old API"]);
  });
});
