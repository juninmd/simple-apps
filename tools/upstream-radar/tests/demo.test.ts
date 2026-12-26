import { expect, test } from "bun:test";

// As capturas do README saem de `bun run demo`: se ele quebrar, elas deixam de ser reproduzíveis.
test("demo mostra watchlist, digest e auditoria sem token e sem rede", async () => {
  const p = Bun.spawn([process.execPath, "scripts/demo.ts"], {
    cwd: `${import.meta.dir}/..`,
    env: { ...process.env, TELEGRAM_BOT_TOKEN: "nao-usar", TELEGRAM_CHAT_IDS: "1" },
    stdout: "pipe",
    stderr: "pipe",
  });
  const [saida, erro, codigo] = await Promise.all([
    new Response(p.stdout).text(), new Response(p.stderr).text(), p.exited,
  ]);
  expect([erro, codigo]).toEqual(["", 0]);
  expect(saida).toContain("3 repos  npm:rota-http @ ^3.2.0");
  expect(saida).toContain("🚨 *rota-http v4.0.0*");
  expect(saida).not.toContain("tabela-ui v2.0.2");
  expect(saida).toContain("GHSA-35jh-r3h4-6jhm");
});
