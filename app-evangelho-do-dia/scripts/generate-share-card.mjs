#!/usr/bin/env node
/**
 * Gera um cartão SVG do Evangelho do dia para redes sociais.
 *
 * Uso: node scripts/generate-share-card.mjs [--input gospel-data.json] [--date YYYY-MM-DD] [--out cartao.svg]
 */
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

function silenceTypeScriptWarning() {
  process.removeAllListeners('warning');
  process.on('warning', () => {});
}

const pad2 = (value) => String(value).padStart(2, '0');

export function toIsoDate(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function parseIsoDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value ?? ''));
  if (!match) throw new Error('Use --date no formato YYYY-MM-DD, por exemplo 2026-12-25.');
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    throw new Error(`Data inexistente: ${value}.`);
  }
  return date;
}

export function formatBrazilianDate(date) {
  return date.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function parseArgs(argv, now = new Date()) {
  let input = 'gospel-data.json';
  let date = null;
  let out = null;
  let help = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      help = true;
    } else if (arg === '--input') {
      const value = argv[++i];
      if (!value) throw new Error('Use --input com o caminho de um arquivo JSON.');
      input = value;
    } else if (arg === '--date') {
      const value = argv[++i];
      if (!value) throw new Error('Use --date no formato YYYY-MM-DD.');
      date = parseIsoDate(value);
    } else if (arg === '--out') {
      const value = argv[++i];
      if (!value) throw new Error('Use --out com o caminho do arquivo SVG.');
      out = value;
    } else {
      throw new Error(`Opção desconhecida: ${arg}`);
    }
  }

  const targetDate = date ?? now;
  return {
    input,
    date: targetDate,
    out: out ?? `cartao-evangelho-${toIsoDate(targetDate)}.svg`,
    help,
  };
}

export function validateGospelInput(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('Arquivo de entrada inválido: esperado um objeto JSON com o Evangelho.');
  }
  if (raw.error) {
    throw new Error(`Arquivo de entrada contém erro: ${raw.error}`);
  }
  const reference = typeof raw.reference === 'string' ? raw.reference.trim() : '';
  const text = typeof raw.text === 'string' ? raw.text.trim() : '';
  if (!reference) throw new Error('Arquivo de entrada inválido: campo "reference" ausente.');
  if (!text) throw new Error('Arquivo de entrada inválido: campo "text" ausente.');
  return {
    title: typeof raw.title === 'string' && raw.title.trim() ? raw.title.trim() : 'Evangelho do Dia',
    reference,
    text,
    keyVerse: typeof raw.keyVerse === 'string' ? raw.keyVerse : '',
    source: typeof raw.source === 'string' && raw.source.trim() ? raw.source.trim() : 'Liturgia Diária',
  };
}

export async function generateShareCard({ input, date, out }) {
  const { getLiturgicalDay } = await import('../services/liturgical-calendar.ts');
  const { extractQuote, renderShareCardSvg } = await import('../services/share-card.ts');
  const raw = JSON.parse(await readFile(resolve(input), 'utf8'));
  const gospel = validateGospelInput(raw);
  const liturgical = getLiturgicalDay(date);
  const isoDate = toIsoDate(date);
  const formattedDate = formatBrazilianDate(date);
  const quote = extractQuote(gospel.text, gospel.keyVerse);

  const svg = renderShareCardSvg({
    date: isoDate,
    formattedDate: formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1),
    title: gospel.title,
    reference: gospel.reference,
    quote,
    liturgicalSeason: liturgical.season,
    liturgicalColor: liturgical.color,
    cycle: liturgical.cycle,
    source: gospel.source,
  });

  const target = resolve(out);
  await writeFile(target, svg, 'utf8');
  return {
    target,
    bytes: Buffer.byteLength(svg, 'utf8'),
    formattedDate,
    liturgical,
    gospel,
    quote,
  };
}

async function main() {
  silenceTypeScriptWarning();
  try {
    const options = parseArgs(process.argv.slice(2));
    if (options.help) {
      console.log('Uso: node scripts/generate-share-card.mjs [--input gospel-data.json] [--date YYYY-MM-DD] [--out cartao.svg]');
      console.log('Gera um cartão SVG 1080x1350 do Evangelho do dia, com a cor litúrgica da data.');
      return;
    }
    const result = await generateShareCard(options);
    console.log('Cartão do Evangelho gerado com sucesso');
    console.log(`Data: ${result.formattedDate}`);
    console.log(
      `Liturgia: ${result.liturgical.season} · ${result.liturgical.cycle} (${result.liturgical.color})`
    );
    console.log(`Referência: ${result.gospel.reference}`);
    console.log(`Arquivo: ${result.target} (${result.bytes} bytes)`);
  } catch (error) {
    console.error(`Erro: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
