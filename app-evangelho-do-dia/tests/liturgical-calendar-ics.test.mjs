import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  addOneDay,
  buildIcsFromMonths,
  buildMonthIcs,
  buildYearIcs,
  escapeIcsText,
  foldIcsLine,
  formatIcsTimestamp,
} from '../services/liturgical-calendar-ics.ts';
import { getMonthCalendar } from '../services/liturgical-calendar-export.ts';
import { getLiturgicalDay } from '../services/liturgical-calendar.ts';

const cliPath = fileURLToPath(new URL('../scripts/generate-liturgical-ics.mjs', import.meta.url));
const stamp = new Date(Date.UTC(2026, 11, 1, 12, 0, 0));
const unfold = (ics) => ics.replace(/\r\n /g, '');
const events = (ics) => {
  const blocks = [];
  let current = null;
  for (const line of unfold(ics).split('\r\n')) {
    if (line === 'BEGIN:VEVENT') current = [line];
    else if (line === 'END:VEVENT' && current) {
      current.push(line);
      blocks.push(current.join('\r\n'));
      current = null;
    } else if (current) current.push(line);
  }
  return blocks;
};
const eventFor = (ics, date) =>
  events(ics).find((chunk) => chunk.includes(`DTSTART;VALUE=DATE:${date.replace(/-/g, '')}\r\n`));

test('month feed carries all-day events with season, color, cycle and next-day DTEND', () => {
  const ics = buildMonthIcs(2026, 12, getLiturgicalDay, stamp);

  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0\r\n'));
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'));
  assert.ok(ics.includes('\r\nPRODID:-//Evangelho do Dia//Calendario Liturgico pt-BR//PT\r\n'));
  assert.ok(unfold(ics).includes('X-WR-CALNAME:Calendário Litúrgico — Dezembro de 2026\r\n'));
  assert.ok(ics.includes('DTSTAMP:20261201T120000Z\r\n'));
  assert.equal(events(ics).length, 31);

  const gaudete = eventFor(ics, '2026-12-13');
  assert.ok(gaudete.includes('UID:liturgia-2026-12-13@evangelho-do-dia\r\n'));
  assert.ok(gaudete.includes('SUMMARY:3º Domingo do Advento\r\n'));
  assert.ok(gaudete.includes('DESCRIPTION:Tempo litúrgico: Advento\\nCor litúrgica: Rosa\\n'));
  assert.ok(gaudete.includes('Ciclo: Ano B / Ímpar'));
  assert.ok(gaudete.includes('CATEGORIES:Rosa\r\n'));
  assert.ok(gaudete.includes('TRANSP:TRANSPARENT\r\n'));
  assert.ok(gaudete.includes('DTSTART;VALUE=DATE:20261213\r\nDTEND;VALUE=DATE:20261214\r\n'));

  const christmas = eventFor(ics, '2026-12-25');
  assert.ok(christmas.includes('SUMMARY:Natal do Senhor\r\n'));
  assert.ok(christmas.includes('Tempo litúrgico: Tempo do Natal\\nCor litúrgica: Branco\\n'));

  // The last day of the month still ends on the first day of the next month.
  const end = eventFor(ics, '2026-12-31');
  assert.ok(end.includes('DTSTART;VALUE=DATE:20261231\r\nDTEND;VALUE=DATE:20270101\r\n'));

  const uids = events(ics).map((chunk) => /UID:([^\r\n]+)/.exec(chunk)?.[1]);
  assert.equal(new Set(uids).size, 31);
});

test('year feed spans January to December and handles leap years', () => {
  const ics = buildYearIcs(2026, getLiturgicalDay, stamp);
  assert.equal(events(ics).length, 365);
  assert.ok(unfold(ics).includes('X-WR-CALNAME:Calendário Litúrgico — Ano de 2026\r\n'));
  assert.ok(unfold(ics).includes('365 dias · 46 celebrações · Rito Romano no Brasil'));
  assert.ok(eventFor(ics, '2026-01-01'));
  assert.ok(eventFor(ics, '2026-12-25'));

  const leap = buildYearIcs(2028, getLiturgicalDay, new Date(Date.UTC(2028, 0, 1)));
  assert.equal(events(leap).length, 366);
  assert.ok(eventFor(leap, '2028-02-29'));

  assert.throws(() => buildYearIcs(0, getLiturgicalDay), /Ano inválido/);
  assert.throws(() => buildMonthIcs(2026, 13, getLiturgicalDay), /Mês inválido/);
});

test('text escaping prevents property and event injection', () => {
  assert.equal(escapeIcsText('a,b;c\\d\nnew'), 'a\\,b\\;c\\\\d\\nnew');
  assert.equal(escapeIcsText('x\r\ny\rz'), 'x\\ny\\nz');
  assert.equal(escapeIcsText('ok\u0000\u0007\u001F\u007F'), 'ok');

  const calendar = getMonthCalendar(2026, 12, getLiturgicalDay);
  calendar.days[24].season = 'Natal, com; quebra\nBEGIN:VEVENT';
  calendar.days[24].cycle = '<script>alert(1)</script>';
  const ics = buildIcsFromMonths([calendar], stamp);

  assert.equal(events(ics).length, 31, 'a newline in a field must not create an extra event');
  const flat = unfold(ics);
  assert.ok(
    flat.includes('SUMMARY:Natal\\, com\\; quebra\\nBEGIN:VEVENT\r\n'),
    'summary must stay on one escaped content line'
  );
  assert.ok(flat.includes('Ciclo: <script>alert(1)</script>'));
  assert.equal(
    flat.split('\r\n').filter((line) => line === 'BEGIN:VEVENT').length,
    31,
    'only real events may start with BEGIN:VEVENT'
  );
});

test('every physical line stays within 75 octets without splitting UTF-8', () => {
  const line = `SUMMARY:${'ação 😀 '.repeat(30)}`;
  const folded = foldIcsLine(line);
  assert.ok(folded.includes('\r\n '));
  for (const physical of folded.split('\r\n')) {
    assert.ok(Buffer.byteLength(physical, 'utf8') <= 75, physical);
  }
  assert.equal(folded.replace(/\r\n /g, ''), line);

  const calendar = getMonthCalendar(2026, 12, getLiturgicalDay);
  calendar.days[0].season = 'Celebração '.repeat(40);
  const ics = buildIcsFromMonths([calendar], stamp);
  for (const physical of ics.split('\r\n')) {
    assert.ok(Buffer.byteLength(physical, 'utf8') <= 75, physical);
  }
  assert.ok(unfold(ics).includes('SUMMARY:' + 'Celebração '.repeat(40) + '\r\n'));
});

test('date and timestamp helpers are timezone-safe', () => {
  assert.equal(addOneDay('2026-12-31'), '2027-01-01');
  assert.equal(addOneDay('2028-02-28'), '2028-02-29');
  assert.equal(addOneDay('2026-03-01'), '2026-03-02');
  assert.throws(() => addOneDay('31-12-2026'), /Data ISO inválida/);
  assert.equal(formatIcsTimestamp(new Date(Date.UTC(2026, 0, 5, 7, 8, 9))), '20260105T070809Z');
});

test('CLI writes month and year feeds and validates arguments', () => {
  const dir = mkdtempSync(join(tmpdir(), 'liturgical-ics-'));
  try {
    const out = join(dir, 'dezembro.ics');
    const ok = spawnSync(process.execPath, [cliPath, '--month', '2026-12', '--out', out], {
      encoding: 'utf8',
    });
    assert.equal(ok.status, 0, ok.stderr);
    assert.equal(ok.stderr, '', 'CLI should not print Node module warnings');
    assert.ok(ok.stdout.includes('Calendário Litúrgico (iCalendar) — 12/2026'));
    assert.ok(ok.stdout.includes('31 eventos de dia inteiro'));
    assert.ok(existsSync(out));
    const monthFile = readFileSync(out, 'utf8');
    assert.ok(monthFile.includes('BEGIN:VCALENDAR\r\n'));
    assert.equal(events(monthFile).length, 31);
    assert.ok(monthFile.includes('UID:liturgia-2026-12-25@evangelho-do-dia'));

    const yearOut = join(dir, 'ano.ics');
    const year = spawnSync(process.execPath, [cliPath, '--year', '2026', '--out', yearOut], {
      encoding: 'utf8',
    });
    assert.equal(year.status, 0, year.stderr);
    assert.ok(year.stdout.includes('Ano de 2026'));
    assert.ok(year.stdout.includes('365 eventos de dia inteiro'));
    assert.equal(events(readFileSync(yearOut, 'utf8')).length, 365);

    const badMonth = spawnSync(process.execPath, [cliPath, '--month', '2026-13', '--out', out], {
      encoding: 'utf8',
    });
    assert.equal(badMonth.status, 1);
    assert.match(badMonth.stderr, /Mês inválido/);

    const badYear = spawnSync(process.execPath, [cliPath, '--year', '26', '--out', out], {
      encoding: 'utf8',
    });
    assert.equal(badYear.status, 1);
    assert.match(badYear.stderr, /quatro dígitos/);

    const both = spawnSync(process.execPath, [cliPath, '--month', '2026-12', '--year', '2026'], {
      encoding: 'utf8',
    });
    assert.equal(both.status, 1);
    assert.match(both.stderr, /não os dois juntos/);

    const unknown = spawnSync(process.execPath, [cliPath, '--bogus'], { encoding: 'utf8' });
    assert.equal(unknown.status, 1);
    assert.match(unknown.stderr, /Opção desconhecida/);

    const help = spawnSync(process.execPath, [cliPath, '--help'], { encoding: 'utf8' });
    assert.equal(help.status, 0);
    assert.ok(help.stdout.includes('--month YYYY-MM | --year YYYY'));
    assert.ok(help.stdout.includes('iCalendar'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
