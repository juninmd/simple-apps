import { describe, expect, it } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { env } from "../src/config/env.ts";
import { actionsDoWorkflow, aliasNpm, inventariar } from "../src/inventory.ts";
import { majorNovo } from "../src/releases.ts";
import { gerarSbom } from "../src/sbom.ts";

describe("actionsDoWorkflow", () => {
  it("lê owner/repo e ref de uma action simples", () => {
    expect(actionsDoWorkflow("      - uses: actions/checkout@v4")).toEqual([["actions/checkout", "v4"]]);
  });

  it("action em subpasta conta para o repo dela", () => {
    expect(actionsDoWorkflow("uses: github/codeql-action/init@v3")).toEqual([["github/codeql-action", "v3"]]);
    expect(actionsDoWorkflow("uses: actions/cache/restore@v4")).toEqual([["actions/cache", "v4"]]);
  });

  it("workflow reutilizável conta para o repo que o hospeda", () => {
    expect(
      actionsDoWorkflow("    uses: juninmd/base-actions/.github/workflows/reusable-pages.yml@main"),
    ).toEqual([["juninmd/base-actions", "main"]]);
  });

  it("aceita uses entre aspas e ignora action local e docker", () => {
    const wf = `
      - uses: "actions/setup-node@v4"
      - uses: ./.github/actions/local
      - uses: docker://alpine:3.20`;
    expect(actionsDoWorkflow(wf)).toEqual([["actions/setup-node", "v4"]]);
  });

  const SHA = "3d3c42e5aac5ba805825da76410c181273ba90b1";
  const versaoDe = (linha: string) => actionsDoWorkflow(linha)[0]?.[1];

  it("action fixada por SHA usa a versão do comentário e guarda o SHA", () => {
    expect(actionsDoWorkflow(`      - uses: actions/checkout@${SHA} # v7.0.1\n        with:\n`)).toEqual([
      ["actions/checkout", "v7.0.1", SHA],
    ]);
    expect(versaoDe(`uses: "actions/checkout@${SHA}"  # v7 # zizmor: ignore[artipacked]`)).toBe("v7");
    expect(versaoDe(`uses: actions/checkout@${SHA} # 4.2.2`)).toBe("4.2.2");
    expect(versaoDe(`uses: actions/checkout@${SHA} # tag=v4.1.0`)).toBe("v4.1.0");
    expect(versaoDe(`uses: actions/checkout@${SHA} # pin@v4`)).toBe("v4");
    expect(versaoDe(`uses: actions/checkout@${SHA} # ratchet:actions/checkout@v4`)).toBe("v4");
    expect(versaoDe(`uses: x/y@${SHA} # v2.0.0-beta.1`)).toBe("v2.0.0-beta.1");
  });

  it("sem versão no comentário fica o SHA, e o comentário não troca uma ref que não é SHA", () => {
    expect(versaoDe(`uses: actions/checkout@${SHA}`)).toBe(SHA);
    expect(versaoDe(`uses: actions/checkout@${SHA} # 20 min no máximo`)).toBe(SHA);
    expect(versaoDe(`uses: actions/checkout@${SHA} # veja o v4`)).toBe(SHA);
    expect(versaoDe(`uses: actions/checkout@${SHA}\n# v4`)).toBe(SHA);
    expect(versaoDe("uses: actions/checkout@v4 # v5 quebra o cache")).toBe("v4");
  });
});

describe("aliasNpm", () => {
  it("usa o pacote real e a faixa de um alias npm:", () => {
    expect(aliasNpm("string-width-cjs", "npm:string-width@^4.2.0")).toEqual(["string-width", "^4.2.0"]);
    expect(aliasNpm("react-18", "npm:@types/react@18.3.1")).toEqual(["@types/react", "18.3.1"]);
    expect(aliasNpm("x", "npm:lodash")).toEqual(["lodash", "*"]);
    expect(aliasNpm("hono", "^4.0.0")).toEqual(["hono", "^4.0.0"]);
  });
});

describe("inventariar", () => {
  it("a mesma versão com SHAs diferentes conta junta, e o SBOM segue com o SHA exato", () => {
    const raiz = mkdtempSync(join(tmpdir(), "upstream-radar-"));
    const salvo = { watchDir: env.watchDir, scanDepth: env.scanDepth, watchTop: env.watchTop };
    try {
      const refs = [`${"a".repeat(40)} # v7`, `${"b".repeat(40)} # v7`, `${"b".repeat(40)} # v7`, "v6"];
      for (const [i, ref] of refs.entries()) {
        const wf = join(raiz, `repo${i}`, ".github", "workflows");
        mkdirSync(wf, { recursive: true });
        mkdirSync(join(raiz, `repo${i}`, ".git"));
        writeFileSync(join(wf, "ci.yml"), `steps:\n  - uses: actions/checkout@${ref}\n`);
      }
      Object.assign(env, { watchDir: raiz, scanDepth: 3, watchTop: 25 });
      const [uso] = inventariar();
      expect(uso).toMatchObject({ chave: "action:actions/checkout", repos: 4, versao: "v7", sha: "b".repeat(40) });
      expect(majorNovo("v8.0.0", uso!.versao)).toBe(true);
      expect(gerarSbom([uso!]).components[0]?.purl).toBe(`pkg:github/actions/checkout@${"b".repeat(40)}`);
    } finally {
      Object.assign(env, salvo);
      rmSync(raiz, { recursive: true, force: true });
    }
  });

  it("ignora package.json com JSON não-objeto sem derrubar os outros repos", () => {
    const raiz = mkdtempSync(join(tmpdir(), "upstream-radar-"));
    const salvo = { watchDir: env.watchDir, scanDepth: env.scanDepth, watchTop: env.watchTop };
    try {
      for (const nome of ["quebrado", "valido"]) {
        mkdirSync(join(raiz, nome, ".git"), { recursive: true });
      }
      writeFileSync(join(raiz, "quebrado", "package.json"), "null");
      writeFileSync(
        join(raiz, "valido", "package.json"),
        JSON.stringify({ dependencies: { hono: "^4.0.0" } }),
      );
      env.watchDir = raiz;
      env.scanDepth = 3;
      env.watchTop = 25;
      expect(inventariar().map((u) => u.chave)).toEqual(["npm:hono"]);
    } finally {
      env.watchDir = salvo.watchDir;
      env.scanDepth = salvo.scanDepth;
      env.watchTop = salvo.watchTop;
      rmSync(raiz, { recursive: true, force: true });
    }
  });

  it("alias npm: entra na watchlist com o nome do pacote real", () => {
    const raiz = mkdtempSync(join(tmpdir(), "upstream-radar-"));
    const salvo = { watchDir: env.watchDir, scanDepth: env.scanDepth, watchTop: env.watchTop };
    try {
      mkdirSync(join(raiz, "app", ".git"), { recursive: true });
      writeFileSync(
        join(raiz, "app", "package.json"),
        JSON.stringify({ dependencies: { "string-width-cjs": "npm:string-width@^4.2.0" } }),
      );
      env.watchDir = raiz;
      env.scanDepth = 3;
      env.watchTop = 25;
      const [uso] = inventariar();
      expect(uso?.chave).toBe("npm:string-width");
      expect(uso?.versao).toBe("^4.2.0");
    } finally {
      env.watchDir = salvo.watchDir;
      env.scanDepth = salvo.scanDepth;
      env.watchTop = salvo.watchTop;
      rmSync(raiz, { recursive: true, force: true });
    }
  });

  it("lê os package.json dos subprojetos e conta tudo para o mesmo repo", () => {
    const raiz = mkdtempSync(join(tmpdir(), "upstream-radar-"));
    const salvo = { watchDir: env.watchDir, scanDepth: env.scanDepth, watchTop: env.watchTop };
    const pkg = (pasta: string, dependencies: Record<string, string>, name?: string) => {
      mkdirSync(join(raiz, pasta), { recursive: true });
      writeFileSync(join(raiz, pasta, "package.json"), JSON.stringify({ name, dependencies }));
    };
    try {
      mkdirSync(join(raiz, "mono", ".git"), { recursive: true });
      pkg("mono", { typescript: "^7.0.0" });
      pkg("mono/frontend", { react: "^19.0.0", typescript: "^7.0.0" });
      pkg("mono/apps/api", { hono: "^5.0.0", web: "workspace:*", shared: "*" });
      pkg("mono/packages/shared", { react: "^18.0.0" }, "shared");
      pkg("mono/packages/ui", { react: "^18.0.0" }, "@mono/ui");
      // Nada daqui é dependência do projeto:
      pkg("mono/node_modules/lodash", { a: "1.0.0" });
      pkg("mono/examples/demo", { b: "1.0.0" });
      pkg("mono/tests/fixtures/app", { c: "1.0.0" });
      pkg("mono/vendorado", { d: "1.0.0" });
      mkdirSync(join(raiz, "mono/vendorado/.git"));
      symlinkSync(join(raiz, "mono"), join(raiz, "mono/apps/laco"));
      env.watchDir = raiz;
      env.scanDepth = 3;
      env.watchTop = 25;
      expect(inventariar().map((u) => `${u.chave} ${u.repos}`).sort()).toEqual([
        "npm:hono 1",
        "npm:react 1",
        "npm:typescript 1",
      ]);

      // O monorepo tem 2 pacotes no 18 e 1 no 19, mas vota uma vez; os outros dois repos decidem.
      for (const r of ["a", "b"]) {
        mkdirSync(join(raiz, r, ".git"), { recursive: true });
        pkg(r, { react: "^20.0.0" });
      }
      const react = inventariar().find((u) => u.nome === "react");
      expect([react?.repos, react?.versao]).toEqual([3, "^20.0.0"]);
    } finally {
      env.watchDir = salvo.watchDir;
      env.scanDepth = salvo.scanDepth;
      env.watchTop = salvo.watchTop;
      rmSync(raiz, { recursive: true, force: true });
    }
  });
});
