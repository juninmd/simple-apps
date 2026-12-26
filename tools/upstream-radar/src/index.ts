import { AJUDA, lerArgs, type Modo } from "./args.ts";

const args = lerArgs(process.argv.slice(2));
if ("erro" in args) {
  console.error(`${args.erro}\n\n${AJUDA}`);
  process.exitCode = 2;
} else {
  await executar(args.modo);
}

async function executar(modo: Modo): Promise<void> {
  if (modo === "ajuda") {
    console.log(AJUDA);
    return;
  }
  if (modo === "watchlist") {
    // Diagnóstico: mostra o que o scanner considera "seu stack", sem rede.
    const { inventariar } = await import("./inventory.ts");
    for (const u of inventariar())
      console.log(`${u.repos.toString().padStart(3)} repos  ${u.chave} @ ${u.versao}`);
    return;
  }
  // Carregado só aqui: importar o radar já cria o arquivo do banco em DB_PATH.
  const { radar } = await import("./digest.ts");
  if (modo === "rodada") {
    await radar();
    return;
  }
  const [{ default: cron }, { env }] = await Promise.all([import("node-cron"), import("./config/env.ts")]);
  cron.schedule(env.cronRadar, () => {
    radar().catch((e) => console.error("[cron]", e));
  });
  console.log(`[cron] radar agendado: ${env.cronRadar}`);
}
