import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  escapeHtml,
  getMonthCalendar as buildMonthCalendar,
  isValidMonth,
  renderMonthHtml,
} from '../services/liturgical-calendar-export.ts';
import { getLiturgicalDay } from '../services/liturgical-calendar.ts';

const cliPath = fileURLToPath(new URL('../scripts/generate-liturgical-calendar.mjs', import.meta.url));

const findDay = (calendar, day) => calendar.days.find((item) => item.day === day);
const getMonthCalendar = (year, month) => buildMonthCalendar(year, month, getLiturgicalDay);

test('December 2026 calendar carries Advent colors, feasts and the right grid offset', () => {
  const calendar = getMonthCalendar(2026, 12);

  assert.equal(calendar.title, 'Dezembro de 2026');
  assert.deepEqual(calendar.cycles, ['Ano B / Ímpar']);
  assert.equal(calendar.leadingBlanks, 2); // Dec 1, 2026 is a Tuesday
  assert.equal(calendar.days.length, 31);
  assert.equal(calendar.celebrationCount, 6);
  assert.deepEqual(calendar.colorCounts, {
    verde: 0,
    branco: 7,
    roxo: 21,
    vermelho: 2,
    rosa: 1,
  });

  const gaudete = findDay(calendar, 13);
  assert.equal(gaudete.season, '3º Domingo do Advento');
  assert.equal(gaudete.color, 'rosa');
  assert.equal(gaudete.isSunday, true);
  assert.equal(gaudete.isCelebration, false);

  const christmas = findDay(calendar, 25);
  assert.equal(christmas.date, '2026-12-25');
  assert.equal(christmas.weekdayLabel, 'Sexta-feira');
  assert.equal(christmas.season, 'Natal do Senhor');
  assert.equal(christmas.color, 'branco');
  assert.equal(christmas.isCelebration, true);

  const stephen = findDay(calendar, 26);
  assert.equal(stephen.season, 'Santo Estêvão');
  assert.equal(stephen.color, 'vermelho');
});

test('months respect leap years, cycle changes and grid alignment', () => {
  assert.equal(getMonthCalendar(2027, 2).days.length, 28);
  assert.equal(getMonthCalendar(2028, 2).days.length, 29);
  assert.equal(getMonthCalendar(2027, 1).leadingBlanks, 5); // Jan 1, 2027 is a Friday

  const november = getMonthCalendar(2026, 11);
  assert.deepEqual(november.cycles, ['Ano A / Par', 'Ano B / Ímpar']);
  const advent = findDay(november, 29);
  assert.equal(advent.season, '1º Domingo do Advento');
  assert.equal(advent.color, 'roxo');
  assert.equal(advent.cycle, 'Ano B / Ímpar');
  assert.equal(findDay(november, 28).cycle, 'Ano A / Par');
});

test('invalid months are rejected', () => {
  assert.equal(isValidMonth(2026, 12), true);
  assert.equal(isValidMonth(2026, 0), false);
  assert.equal(isValidMonth(2026, 13), false);
  assert.equal(isValidMonth(2026.5, 1), false);
  assert.equal(isValidMonth(0, 1), false);
  assert.throws(() => getMonthCalendar(2026, 13), /Mês inválido/);
});

test('HTML output is standalone and escapes editable day text', () => {
  const calendar = getMonthCalendar(2026, 12);
  calendar.days[0].season = '<script>alert("x")</script> & <b>';

  const html = renderMonthHtml(calendar);

  assert.match(html, /^<!DOCTYPE html>/);
  assert.ok(html.includes('lang="pt-BR"'));
  assert.ok(html.includes('<title>Calendário Litúrgico — Dezembro de 2026</title>'));
  assert.ok(html.includes('31 dias'));
  assert.ok(html.includes('6 celebrações'));
  assert.ok(html.includes('Natal do Senhor'));
  assert.ok(html.includes('color-rosa'));
  assert.ok(!html.includes('https://'), 'page must not load external assets');
  assert.ok(html.includes('&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &lt;b&gt;'));
  assert.ok(!html.includes('<script>'));
  assert.equal(escapeHtml(`"a" & 'b' <c>`), '&quot;a&quot; &amp; &#39;b&#39; &lt;c&gt;');
});

test('CLI writes the printable calendar and validates arguments', () => {
  const dir = mkdtempSync(join(tmpdir(), 'liturgical-calendar-'));
  try {
    const out = join(dir, 'dezembro.html');
    const ok = spawnSync(process.execPath, [cliPath, '--month', '2026-12', '--out', out], {
      encoding: 'utf8',
    });

    assert.equal(ok.status, 0, ok.stderr);
    assert.equal(ok.stderr, '', 'CLI should not print Node module warnings');
    assert.ok(ok.stdout.includes('Calendário Litúrgico — Dezembro de 2026'));
    assert.ok(ok.stdout.includes('Natal do Senhor'));
    assert.ok(existsSync(out));
    const html = readFileSync(out, 'utf8');
    assert.ok(html.includes('<h1>Calendário Litúrgico</h1>'));
    assert.ok(html.includes('Imaculada Conceição de Nossa Senhora'));

    const bad = spawnSync(process.execPath, [cliPath, '--month', '2026-13', '--out', out], {
      encoding: 'utf8',
    });
    assert.equal(bad.status, 1);
    assert.match(bad.stderr, /Mês inválido/);

    const help = spawnSync(process.execPath, [cliPath, '--help'], { encoding: 'utf8' });
    assert.equal(help.status, 0);
    assert.match(help.stdout, /--month/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
