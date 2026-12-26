import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { lerArgs } from "../src/args.ts";

describe("lerArgs", () => {
  it("aceita um modo por vez e roda uma vez sem opção", () => {
    expect(lerArgs([])).toEqual({ modo: "rodada" });
    expect(lerArgs(["--watchlist"])).toEqual({ modo: "watchlist" });
    expect(lerArgs(["--loop"])).toEqual({ modo: "loop" });
    expect(lerArgs(["-h"])).toEqual({ modo: "ajuda" });
    expect(lerArgs(["--loop", "--help"])).toEqual({ modo: "ajuda" });
  });

  it("recusa opção desconhecida e modos misturados", () => {
    expect(lerArgs(["--lop"])).toEqual({ erro: "opção desconhecida: --lop" });
    expect(lerArgs(["watchlist"])).toEqual({ erro: "opção desconhecida: watchlist" });
    expect(lerArgs(["--loop", "--watchlist"])).toHaveProperty("erro");
  });
});

describe("CLI", () => {
  let raiz: string;
  const rodar = (...args: string[]) => {
    const p = Bun.spawnSync([process.execPath, join(import.meta.dir, "../src/index.ts"), ...args], {
      cwd: raiz,
      env: { ...process.env, WATCH_DIR: raiz, DB_PATH: join(raiz, "radar.db"), TELEGRAM_BOT_TOKEN: "" },
    });
    return { codigo: p.exitCode, saida: p.stdout.toString(), erro: p.stderr.toString() };
  };

  beforeAll(() => {
    raiz = mkdtempSync(join(tmpdir(), "upstream-radar-cli-"));
    mkdirSync(join(raiz, "app", ".git"), { recursive: true });
    writeFileSync(join(raiz, "app", "package.json"), JSON.stringify({ dependencies: { hono: "^4.0.0" } }));
  });
  afterAll(() => rmSync(raiz, { recursive: true, force: true }));

  it("--help só imprime a ajuda, sem criar o banco nem rodar", () => {
    const r = rodar("--help");
    expect(r.codigo).toBe(0);
    expect(r.saida).toStartWith("upstream-radar:");
    expect(existsSync(join(raiz, "radar.db"))).toBe(false);
  });

  it("opção digitada errada sai com 2 e não roda", () => {
    const r = rodar("--lop");
    expect(r.codigo).toBe(2);
    expect(r.erro).toContain("opção desconhecida: --lop");
    expect(existsSync(join(raiz, "radar.db"))).toBe(false);
  });

  it("--watchlist continua igual e não cria o banco", () => {
    const r = rodar("--watchlist");
    expect([r.codigo, r.saida.trim()]).toEqual([0, "1 repos  npm:hono @ ^4.0.0"]);
    expect(existsSync(join(raiz, "radar.db"))).toBe(false);
  });
});
