import { Database } from "bun:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { env } from "./config/env.ts";

mkdirSync(dirname(env.dbPath), { recursive: true });
const db = new Database(env.dbPath, { create: true });
db.run("PRAGMA journal_mode = WAL");
// Cache do mapeamento pacote -> repo GitHub: o registry não muda de ideia.
db.run(`CREATE TABLE IF NOT EXISTS repo_cache (
  chave TEXT PRIMARY KEY,
  repo TEXT NOT NULL,
  at TEXT NOT NULL
)`);
db.run(`CREATE TABLE IF NOT EXISTS vistos (
  chave TEXT NOT NULL,
  tag TEXT NOT NULL,
  at TEXT NOT NULL,
  PRIMARY KEY (chave, tag)
)`);

// Dependências cujas releases já foram conferidas alguma vez, inclusive as que ainda não tinham nenhuma.
const tabelaNova = !db
  .query("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'acompanhadas'")
  .get();
db.run("CREATE TABLE IF NOT EXISTS acompanhadas (chave TEXT PRIMARY KEY, at TEXT NOT NULL)");
if (tabelaNova) {
  // Banco de versão anterior: quem já passou pelo radar continua acompanhado, sem virar estreia.
  db.query(
    `INSERT OR IGNORE INTO acompanhadas (chave, at)
     SELECT chave, ?1 FROM repo_cache UNION SELECT chave, ?1 FROM vistos`,
  ).run(new Date().toISOString());
}

/** "" em cache = pacote sem repo GitHub; evita repetir a consulta. */
export function repoCache(chave: string): string | null {
  const r = db
    .query<{ repo: string }, [string]>("SELECT repo FROM repo_cache WHERE chave = ?")
    .get(chave);
  return r ? r.repo : null;
}

export function salvarRepo(chave: string, repo: string): void {
  db.query(
    "INSERT OR REPLACE INTO repo_cache (chave, repo, at) VALUES (?, ?, ?)",
  ).run(chave, repo, new Date().toISOString());
}

export function jaVisto(chave: string, tag: string): boolean {
  return !!db
    .query<{ tag: string }, [string, string]>(
      "SELECT tag FROM vistos WHERE chave = ? AND tag = ?",
    )
    .get(chave, tag);
}

export function marcarVisto(chave: string, tag: string): void {
  db.query("INSERT OR IGNORE INTO vistos (chave, tag, at) VALUES (?, ?, ?)").run(
    chave,
    tag,
    new Date().toISOString(),
  );
}

export function acompanhada(chave: string): boolean {
  return !!db.query("SELECT 1 FROM acompanhadas WHERE chave = ?").get(chave);
}

/** Estreia na watchlist: grava de uma vez que ela é acompanhada e que estas releases são o ponto de partida. */
export const estrear = db.transaction((chave: string, tags: string[]) => {
  for (const tag of tags) marcarVisto(chave, tag);
  db.query("INSERT OR IGNORE INTO acompanhadas (chave, at) VALUES (?, ?)").run(
    chave,
    new Date().toISOString(),
  );
});

export function primeiraRodada(): boolean {
  return (db.query<{ n: number }, []>("SELECT COUNT(*) n FROM vistos").get()?.n ?? 0) === 0;
}
