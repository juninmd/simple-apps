#!/usr/bin/env node
/**
 * Generates an iCalendar (.ics) feed of the liturgical calendar for a month or a year.
 *
 * Usage: node scripts/generate-liturgical-ics.mjs [--month YYYY-MM | --year YYYY] [--out FILE]
 */
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

function silenceTypeScriptWarning() {
  process.removeAllListeners('warning');
  process.on('warning', () => {});
}

export function parseArgs(argv, now = new Date()) {
  let year = now.getFullYear();
  let month = now.getMonth() + 1;
  let wholeYear = false;
  let range = null;
  let out = null;
  let help = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      help = true;
    } else if (arg === '--month') {
      if (range === 'year') throw new Error('Use apenas --month ou --year, não os dois juntos.');
      range = 'month';
      const value = argv[++i];
      const match = /^(\d{4})-(\d{2})$/.exec(value ?? '');
      if (!match) throw new Error('Use --month no formato YYYY-MM, por exemplo 2026-12.');
      year = Number(match[1]);
      month = Number(match[2]);
      if (year < 1 || month < 1 || month > 12) {
        throw new Error(`Mês inválido: ${value}. Use um ano entre 1 e 9999 e um mês entre 1 e 12.`);
      }
    } else if (arg === '--year') {
      if (range === 'month') throw new Error('Use apenas --month ou --year, não os dois juntos.');
      range = 'year';
      const value = argv[++i];
      if (!/^\d{4}$/.test(value ?? '')) {
        throw new Error('Use --year com um ano de quatro dígitos, por exemplo 2026.');
      }
      year = Number(value);
      if (year < 1) throw new Error(`Ano inválido: ${value}. Use um ano entre 1 e 9999.`);
      wholeYear = true;
    } else if (arg === '--out') {
      const value = argv[++i];
      if (!value) throw new Error('Use --out com o caminho do arquivo .ics.');
      out = value;
    } else {
      throw new Error(`Opção desconhecida: ${arg}`);
    }
  }

  if (!out && !help) {
    out = wholeYear
      ? `calendario-liturgico-${year}.ics`
      : `calendario-liturgico-${year}-${String(month).padStart(2, '0')}.ics`;
  }
  return { year, month, wholeYear, out, help };
}

async function main() {
  silenceTypeScriptWarning();
  const [{ buildMonthIcs, buildYearIcs }, { getLiturgicalDay }, { LITURGICAL_COLOR_LABELS }] =
    await Promise.all([
      import('../services/liturgical-calendar-ics.ts'),
      import('../services/liturgical-calendar.ts'),
      import('../services/liturgical-calendar-export.ts'),
    ]);
  try {
    const options = parseArgs(process.argv.slice(2));
    if (options.help) {
      console.log(
        'Uso: node scripts/generate-liturgical-ics.mjs [--month YYYY-MM | --year YYYY] [--out arquivo.ics]'
      );
      console.log('Gera um feed iCalendar (.ics) com o calendário litúrgico no rito romano do Brasil.');
      console.log('Cada dia vira um evento de dia inteiro com tempo, cor litúrgica e ciclo.');
      return;
    }

    const ics = options.wholeYear
      ? buildYearIcs(options.year, getLiturgicalDay)
      : buildMonthIcs(options.year, options.month, getLiturgicalDay);
    const target = resolve(options.out);
    await writeFile(target, ics, 'utf8');

    const eventCount = ics.split('\r\n').filter((line) => line === 'BEGIN:VEVENT').length;
    const label = options.wholeYear
      ? `Ano de ${options.year}`
      : `${String(options.month).padStart(2, '0')}/${options.year}`;
    console.log(`Calendário Litúrgico (iCalendar) — ${label}`);
    console.log(`${eventCount} eventos de dia inteiro · cores: ${Object.values(LITURGICAL_COLOR_LABELS).join(', ')}`);
    console.log('Importe o arquivo no Google Agenda, Apple Calendário ou Outlook.');
    console.log(`Arquivo gerado: ${target}`);
  } catch (error) {
    console.error(`Erro: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
