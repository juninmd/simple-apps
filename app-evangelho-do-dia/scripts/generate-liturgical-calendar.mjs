#!/usr/bin/env node
/**
 * Generates a printable liturgical calendar page (HTML) for a civil month.
 *
 * Usage: node scripts/generate-liturgical-calendar.mjs [--month YYYY-MM] [--out FILE]
 */
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Node warns when importing the app's extensionless-typed TS module; keep CLI output clean.
function silenceTypeScriptWarning() {
  process.removeAllListeners('warning');
  process.on('warning', () => {});
}

export function parseArgs(argv, now = new Date()) {
  let year = now.getFullYear();
  let month = now.getMonth() + 1;
  let out = null;
  let help = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      help = true;
    } else if (arg === '--month') {
      const value = argv[++i];
      const match = /^(\d{4})-(\d{2})$/.exec(value ?? '');
      if (!match) throw new Error('Use --month no formato YYYY-MM, por exemplo 2026-12.');
      year = Number(match[1]);
      month = Number(match[2]);
    } else if (arg === '--out') {
      const value = argv[++i];
      if (!value) throw new Error('Use --out com o caminho do arquivo HTML.');
      out = value;
    } else {
      throw new Error(`Opção desconhecida: ${arg}`);
    }
  }

  if (!out && !help) out = `calendario-liturgico-${year}-${String(month).padStart(2, '0')}.html`;
  return { year, month, out, help };
}

async function main() {
  silenceTypeScriptWarning();
  const [{ getMonthCalendar, renderMonthHtml, LITURGICAL_COLOR_LABELS }, { getLiturgicalDay }] = await Promise.all([
    import('../services/liturgical-calendar-export.ts'),
    import('../services/liturgical-calendar.ts'),
  ]);
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
    if (options.help) {
      console.log('Uso: node scripts/generate-liturgical-calendar.mjs [--month YYYY-MM] [--out arquivo.html]');
      console.log('Gera um calendário litúrgico mensal imprimível (HTML autocontido).');
      return;
    }
    const calendar = getMonthCalendar(options.year, options.month, getLiturgicalDay);
    const html = renderMonthHtml(calendar);
    const target = resolve(options.out);
    await writeFile(target, html, 'utf8');

    const colors = (Object.keys(LITURGICAL_COLOR_LABELS))
      .map((color) => `${LITURGICAL_COLOR_LABELS[color]} ${calendar.colorCounts[color]}`)
      .join(' · ');
    console.log(`Calendário Litúrgico — ${calendar.title}`);
    console.log(`Ciclo: ${calendar.cycles.join(' → ')}`);
    console.log(`${calendar.days.length} dias · ${calendar.celebrationCount} celebrações · ${colors}`);
    const feasts = calendar.days.filter((day) => day.isCelebration);
    if (feasts.length > 0) {
      console.log('Celebrações:');
      for (const day of feasts) console.log(`  ${day.day} de ${calendar.title.split(' de ')[0]} — ${day.season}`);
    }
    console.log(`Arquivo gerado: ${target}`);
  } catch (error) {
    console.error(`Erro: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
