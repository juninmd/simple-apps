import { readFileSync } from "node:fs";
import { avaliarRisco, formatarRelatorio } from "./risco.ts";

export type OpcoesImpacto = {
  nome: string;
  de: string;
  para: string;
  arquivo: string;
  json: boolean;
  ajuda: boolean;
};

const AJUDA = `Uso: bun src/impacto.ts [opções] < notas.md

Gera um relatório de impacto determinístico a partir de notas de release:
detecta breaking changes, correções de segurança e depreciações, calcula o
salto de versão e o risco (0-100) — sem rede e sem IA.

Opções:
  --de <versão>     versão atualmente usada (ex.: ^4.2.0)
  --para <tag>      versão/tag da nova release (ex.: v5.0.0)
  --nome <pacote>   nome exibido no relatório
  --file <arquivo>  lê as notas do arquivo (padrão: stdin)
  --json            imprime o resultado em JSON
  --help            mostra esta ajuda`;

export function parseArgs(argv: string[]): OpcoesImpacto {
  const op: OpcoesImpacto = { nome: "", de: "", para: "", arquivo: "", json: false, ajuda: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") op.ajuda = true;
    else if (a === "--json") op.json = true;
    else if (a === "--de" || a === "--para" || a === "--nome" || a === "--file") {
      const v = argv[++i];
      if (v === undefined) throw new Error(`faltou valor para ${a}`);
      if (a === "--de") op.de = v;
      else if (a === "--para") op.para = v;
      else if (a === "--nome") op.nome = v;
      else op.arquivo = v;
    } else {
      throw new Error(`opção desconhecida: ${a}`);
    }
  }
  return op;
}

export function executarImpacto(op: OpcoesImpacto, notas: string): string {
  const av = avaliarRisco(notas, op.de, op.para);
  if (op.json) {
    return JSON.stringify({ nome: op.nome, de: op.de, para: op.para, ...av }, null, 2);
  }
  return formatarRelatorio(op.nome, op.de, op.para, av);
}

async function main(): Promise<void> {
  let op: OpcoesImpacto;
  try {
    op = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`[impacto] ${(err as Error).message}`);
    console.error(AJUDA);
    process.exit(2);
  }
  if (op.ajuda) {
    console.log(AJUDA);
    return;
  }
  let notas: string;
  try {
    if (op.arquivo) notas = readFileSync(op.arquivo, "utf8");
    else if (process.stdin.isTTY) {
      console.error("[impacto] informe --file ou envie as notas por stdin");
      process.exit(2);
    } else notas = await Bun.stdin.text();
  } catch (err) {
    console.error(`[impacto] não foi possível ler as notas: ${(err as Error).message}`);
    process.exit(2);
  }
  console.log(executarImpacto(op, notas));
}

if (import.meta.main) await main();
