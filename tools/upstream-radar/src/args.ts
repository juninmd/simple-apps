export const AJUDA = `upstream-radar: releases das dependências que você usa, no Telegram

Uso: bun run src/index.ts [opção]

  (sem opção)     roda uma vez: inventário, releases, IA e Telegram
  --watchlist     mostra as dependências acompanhadas, sem rede
  --loop          fica de pé e roda no horário de CRON_RADAR
  -h, --help      mostra esta ajuda

Configuração por variáveis de ambiente: veja .env.example.`;

export type Modo = "rodada" | "watchlist" | "loop" | "ajuda";

const MODOS = new Map<string, Modo>([
  ["--watchlist", "watchlist"],
  ["--loop", "loop"],
  ["--help", "ajuda"],
  ["-h", "ajuda"],
]);

/** Opção desconhecida é erro: antes `--help` ou `--lop` disparava uma rodada e mandava mensagem no Telegram. */
export function lerArgs(argv: readonly string[]): { modo: Modo } | { erro: string } {
  const modos = new Set<Modo>();
  for (const arg of argv) {
    const modo = MODOS.get(arg);
    if (!modo) return { erro: `opção desconhecida: ${arg}` };
    modos.add(modo);
  }
  if (modos.has("ajuda")) return { modo: "ajuda" };
  if (modos.size > 1) return { erro: "use uma opção por vez" };
  return { modo: [...modos][0] ?? "rodada" };
}
