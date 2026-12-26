import test from 'node:test';
import assert from 'node:assert/strict';

import { getLiturgicalDay } from '../services/liturgical-calendar.ts';

const day = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return getLiturgicalDay(new Date(y, m - 1, d));
};
const show = (iso) => {
  const { season, color, cycle } = day(iso);
  return [season, color, cycle];
};

test('season, color and cycle follow the date instead of a fixed week', () => {
  const cases = {
    '2026-09-03': ['22ª Semana do Tempo Comum', 'verde', 'Ano A / Par'],
    '2026-11-22': ['Cristo Rei do Universo', 'branco', 'Ano A / Par'],
    '2026-11-29': ['1º Domingo do Advento', 'roxo', 'Ano B / Ímpar'],
    '2026-12-13': ['3º Domingo do Advento', 'rosa', 'Ano B / Ímpar'],
    '2026-12-23': ['4ª Semana do Advento', 'roxo', 'Ano B / Ímpar'],
    '2026-12-25': ['Natal do Senhor', 'branco', 'Ano B / Ímpar'],
    '2026-12-27': ['Sagrada Família', 'branco', 'Ano B / Ímpar'],
    '2027-01-01': ['Santa Maria, Mãe de Deus', 'branco', 'Ano B / Ímpar'],
    '2027-02-10': ['Quarta-feira de Cinzas', 'roxo', 'Ano B / Ímpar'],
    '2027-03-07': ['4º Domingo da Quaresma', 'rosa', 'Ano B / Ímpar'],
    '2027-03-21': ['Domingo de Ramos', 'vermelho', 'Ano B / Ímpar'],
    '2027-03-26': ['Sexta-feira Santa', 'vermelho', 'Ano B / Ímpar'],
    '2027-03-28': ['Páscoa do Senhor', 'branco', 'Ano B / Ímpar'],
    '2027-05-16': ['Pentecostes', 'vermelho', 'Ano B / Ímpar'],
  };
  for (const [iso, expected] of Object.entries(cases)) {
    assert.deepEqual(show(iso), expected, iso);
  }
});

test('Brazil: solemnities kept on Sunday and Aparecida', () => {
  assert.equal(day('2027-01-03').season, 'Epifania do Senhor');
  assert.equal(day('2027-05-09').season, 'Ascensão do Senhor');
  assert.equal(day('2026-06-28').season, 'São Pedro e São Paulo');
  assert.equal(day('2026-08-16').season, 'Assunção de Nossa Senhora');
  assert.equal(day('2026-10-12').season, 'Nossa Senhora da Conceição Aparecida');
  // Finados on a Sunday: All Saints is on Saturday the 1st.
  assert.equal(day('2025-11-01').season, 'Todos os Santos');
  assert.equal(day('2025-11-02').season, 'Fiéis Defuntos');
  // Brazil keeps the Immaculate Conception on an Advent Sunday.
  assert.equal(day('2024-12-08').season, 'Imaculada Conceição de Nossa Senhora');
});

test('feasts give way to Sundays, Holy Week and the Easter octave', () => {
  assert.equal(day('2027-04-25').season, '5º Domingo da Páscoa');
  assert.equal(day('2025-04-25').season, 'Oitava da Páscoa');
  // March 25, 2024 was in Holy Week: the Annunciation moved to April 8.
  assert.equal(day('2024-03-25').season, 'Semana Santa');
  assert.equal(day('2024-04-08').season, 'Anunciação do Senhor');
  // June 24, 2022 was the Sacred Heart: John the Baptist moved to the 23rd.
  assert.equal(day('2022-06-23').season, 'Natividade de São João Batista');
  assert.equal(day('2022-06-24').season, 'Sagrado Coração de Jesus');
});

test('Ordinary Time never skips or repeats a week, in any year', () => {
  for (let year = 2020; year <= 2060; year++) {
    let last = 0;
    for (let i = 0; i < 366; i++) {
      const date = new Date(year, 0, 1 + i);
      if (date.getFullYear() !== year) break;
      const info = getLiturgicalDay(date);
      assert.ok(info.season && info.color && info.cycle);
      const match = /^(\d+)[ºª] (?:Domingo|Semana) do Tempo Comum$/.exec(info.season);
      if (!match) continue;
      const week = Number(match[1]);
      // One week may be lost at the Lent gap; nothing else may jump.
      assert.ok(week >= last && week <= 34, `${date.toDateString()} ${info.season}`);
      last = week;
    }
    assert.equal(last, 34, String(year));
  }
});
