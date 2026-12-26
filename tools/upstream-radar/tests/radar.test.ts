import { afterAll, beforeEach, describe, expect, it, mock } from "bun:test";

// bun's module mocks outlive this file, so fakes only apply while it runs.
let active = true;
type Fn = (...args: any[]) => any;
const gate = (real: Record<string, unknown>, fakes: Record<string, Fn>) => {
  const out: Record<string, unknown> = { ...real };
  for (const [k, fake] of Object.entries(fakes)) {
    out[k] = (...args: unknown[]) => (active ? fake(...args) : (real[k] as Fn)(...args));
  }
  return out;
};

const uso = { chave: "npm:hono", tipo: "npm" as const, nome: "hono", repos: 3, versao: "^4.0.0" };
const release = {
  uso, repo: "honojs/hono", tag: "v4.7.0", nome: "v4.7.0", url: "https://x/v4.7.0",
  publicado: "2026-11-20T00:00:00Z", corpo: "fix: security", majorNovo: false, estreia: false,
};
const vistos: string[] = [];
const mensagens: string[] = [];
let telegramDown = false;
let encontradas = [release];
let acaoIA = "agir_agora";

const realInv = { ...(await import("../src/inventory.ts")) };
mock.module("../src/inventory.ts", () => gate(realInv, { inventariar: () => [uso] }));
const realRel = { ...(await import("../src/releases.ts")) };
mock.module("../src/releases.ts", () => gate(realRel, { novidades: async () => encontradas }));
const realDb = { ...(await import("../src/db.ts")) };
mock.module("../src/db.ts", () => gate(realDb, {
  primeiraRodada: () => false,
  marcarVisto: (chave: string, tag: string) => { vistos.push(`${chave}@${tag}`); },
}));
const realAi = { ...(await import("../src/ai.ts")) };
mock.module("../src/ai.ts", () => gate(realAi, {
  chatJson: async () => ({ resumo: "corrige CVE", impacto: "atualize", acao: acaoIA }),
}));
const realTg = { ...(await import("../src/telegram.ts")) };
mock.module("../src/telegram.ts", () => gate(realTg, {
  sendTelegram: async (texto: string) => {
    if (telegramDown) throw new Error("telegram 502");
    mensagens.push(texto);
  },
}));

const { radar } = await import("../src/digest.ts");
afterAll(() => { active = false; });

describe("radar", () => {
  beforeEach(() => {
    vistos.length = 0;
    mensagens.length = 0;
    release.corpo = "fix: security";
    encontradas = [release];
    acaoIA = "agir_agora";
  });

  it("não marca a release como vista se o digest não foi entregue", async () => {
    telegramDown = true;
    await expect(radar()).rejects.toThrow("telegram 502");
    expect(vistos).toEqual([]);
  });

  it("marca como vista depois de entregar", async () => {
    telegramDown = false;
    await radar();
    expect(vistos).toEqual(["npm:hono@v4.7.0"]);
  });

  it("dependência que acabou de entrar na watchlist não despeja o histórico no Telegram", async () => {
    telegramDown = false;
    const nova = { ...uso, chave: "npm:zod", nome: "zod" };
    encontradas = [release, { ...release, uso: nova, tag: "v4.0.0", estreia: true }];
    await radar();
    expect(mensagens).toHaveLength(1);
    expect(mensagens[0]).toContain("hono v4.7.0");
    expect(mensagens[0]).not.toContain("zod");

    mensagens.length = 0;
    encontradas = [{ ...release, uso: nova, estreia: true }];
    await radar();
    expect(mensagens).toEqual([]);
  });

  it("escala para agir_agora e envia mesmo se a IA disser ignorar em nota de segurança", async () => {
    telegramDown = false;
    acaoIA = "ignorar";
    await radar();
    expect(vistos).toEqual(["npm:hono@v4.7.0"]);
    expect(mensagens).toHaveLength(1);
    expect(mensagens[0]).toContain("🚨");
    expect(mensagens[0]).toContain("risco");
    expect(mensagens[0]).toContain("segurança");
    expect(mensagens[0]).toContain("corrige CVE");
  });

  it("descarta release benigna que a IA mandou ignorar e marca como vista", async () => {
    telegramDown = false;
    release.corpo = "- fix typo in docs";
    acaoIA = "ignorar";
    await radar();
    expect(vistos).toEqual(["npm:hono@v4.7.0"]);
    expect(mensagens).toEqual([]);
  });
});
