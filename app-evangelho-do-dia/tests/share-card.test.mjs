import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';

import {
  escapeXml,
  extractQuote,
  LITURGICAL_PALETTES,
  renderShareCardSvg,
  SHARE_CARD_HEIGHT,
  SHARE_CARD_WIDTH,
  wrapText,
} from '../services/share-card.ts';
import {
  formatBrazilianDate,
  parseArgs,
  parseIsoDate,
  toIsoDate,
  validateGospelInput,
} from '../scripts/generate-share-card.mjs';

const execFileAsync = promisify(execFile);

const GOSPEL_INPUT = {
  title: 'O Verbo se fez carne',
  reference: 'São João 1, 1-18',
  keyVerse: 'E o Verbo se fez carne e habitou entre nós.',
  text: 'No princípio era o Verbo. E o Verbo estava com Deus.',
  source: 'Liturgia Diária - CNBB / Canção Nova',
};

test('renders a complete 1080x1350 liturgical share card', () => {
  const svg = renderShareCardSvg({
    date: '2026-12-25',
    formattedDate: 'Sexta-feira, 25 de dezembro de 2026',
    title: 'O Verbo se fez carne',
    reference: 'São João 1, 1-18',
    quote: 'E o Verbo se fez carne e habitou entre nós.',
    liturgicalSeason: 'Natal do Senhor',
    liturgicalColor: 'branco',
    cycle: 'Ano B / Ímpar',
    source: 'Liturgia Diária - CNBB / Canção Nova',
  });

  assert.ok(svg.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(svg.includes(`viewBox="0 0 ${SHARE_CARD_WIDTH} ${SHARE_CARD_HEIGHT}"`));
  assert.ok(svg.includes('SÃO JOÃO 1, 1-18'));
  assert.ok(svg.includes(LITURGICAL_PALETTES.branco.primary));
  assert.ok(svg.includes('Natal do Senhor · Ano B / Ímpar'));
  assert.ok(svg.includes('O Verbo se fez carne'));
  assert.ok(svg.includes('Palavra da Salvação. Glória a vós, Senhor.'));
});

test('uses the liturgical color of the day and falls back safely', () => {
  const base = {
    date: '2026-11-29',
    formattedDate: 'Domingo, 29 de novembro de 2026',
    title: 'Advento',
    reference: 'São Mateus 24, 37-44',
    quote: 'Vigiai, portanto, porque não sabeis em que dia vem o vosso Senhor.',
    liturgicalSeason: '1º Domingo do Advento',
    cycle: 'Ano B / Ímpar',
  };

  const roxo = renderShareCardSvg({ ...base, liturgicalColor: 'roxo' });
  assert.ok(roxo.includes(LITURGICAL_PALETTES.roxo.primary));

  const fallback = renderShareCardSvg({ ...base, liturgicalColor: 'azul' });
  assert.ok(fallback.includes(LITURGICAL_PALETTES.verde.primary));
});

test('escapes scraped content so it cannot inject SVG markup', () => {
  const svg = renderShareCardSvg({
    date: '2026-12-25',
    formattedDate: 'Sexta-feira, 25 de dezembro de 2026',
    title: '<script>alert("x")</script> & \'amigos\'',
    reference: 'Sl 23, 1-6',
    quote: '</text><image href="https://evil.test/x"/>',
    liturgicalSeason: 'Natal do Senhor',
    liturgicalColor: 'branco',
    cycle: 'Ano B / Ímpar',
    source: 'Fonte <b>segura</b> & cia',
  });

  assert.equal(svg.includes('<script>'), false);
  assert.equal(svg.includes('<image'), false);
  assert.ok(svg.includes('&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &apos;amigos&apos;'));
  assert.ok(svg.includes('&lt;/text&gt;&lt;image'));
  assert.equal(escapeXml(`a < b & "c" 'd' > e`), 'a &lt; b &amp; &quot;c&quot; &apos;d&apos; &gt; e');
});

test('wrapText keeps words, splits long tokens and marks truncation', () => {
  assert.deepEqual(wrapText('  A   luz  brilha  ', 12), ['A luz brilha']);
  assert.deepEqual(wrapText('palavra', 3), ['pal', 'avr', 'a']);
  assert.deepEqual(wrapText('um dois tres quatro', 9, 2), ['um dois', 'tres…']);
  assert.deepEqual(wrapText('', 10), []);
  assert.throws(() => wrapText('x', 0), /maxChars/);
});

test('extractQuote prefers the key verse and truncates long text', () => {
  assert.equal(extractQuote('Texto longo.', '  Versículo  chave  '), 'Versículo chave');
  assert.equal(
    extractQuote(
      'No princípio era o Verbo, e o Verbo estava com Deus. E o Verbo era Deus.'
    ),
    'No princípio era o Verbo, e o Verbo estava com Deus.'
  );
  assert.equal(
    extractQuote('Curto. Depois vem uma frase longa o suficiente para ser escolhida como destaque.'),
    'Depois vem uma frase longa o suficiente para ser escolhida como destaque.'
  );
  const longVerse = 'palavra '.repeat(40).trim();
  const quote = extractQuote('', longVerse, 40);
  assert.ok(quote.length <= 40);
  assert.ok(quote.endsWith('…'));
});

test('CLI argument parsing validates dates and derives the output file', () => {
  const fixedNow = new Date(2026, 11, 24);
  const defaults = parseArgs([], fixedNow);
  assert.equal(defaults.input, 'gospel-data.json');
  assert.equal(defaults.out, 'cartao-evangelho-2026-12-24.svg');
  assert.equal(toIsoDate(defaults.date), '2026-12-24');

  const custom = parseArgs(
    ['--input', 'dados.json', '--date', '2026-12-25', '--out', 'carta.svg'],
    fixedNow
  );
  assert.equal(custom.input, 'dados.json');
  assert.equal(custom.out, 'carta.svg');
  assert.equal(toIsoDate(custom.date), '2026-12-25');

  assert.throws(() => parseIsoDate('2026-02-30'), /Data inexistente/);
  assert.throws(() => parseArgs(['--date', '25/12/2026']), /YYYY-MM-DD/);
  assert.throws(() => parseArgs(['--bogus']), /Opção desconhecida/);
});

test('validateGospelInput rejects broken payloads and fills defaults', () => {
  assert.deepEqual(validateGospelInput(GOSPEL_INPUT), {
    title: GOSPEL_INPUT.title,
    reference: GOSPEL_INPUT.reference,
    text: GOSPEL_INPUT.text,
    keyVerse: GOSPEL_INPUT.keyVerse,
    source: GOSPEL_INPUT.source,
  });
  assert.equal(validateGospelInput({ ...GOSPEL_INPUT, title: '' }).title, 'Evangelho do Dia');
  assert.throws(() => validateGospelInput(null), /objeto JSON/);
  assert.throws(() => validateGospelInput({ ...GOSPEL_INPUT, error: 'rede caiu' }), /contém erro/);
  assert.throws(() => validateGospelInput({ ...GOSPEL_INPUT, reference: ' ' }), /reference/);
  assert.throws(() => validateGospelInput({ ...GOSPEL_INPUT, text: '' }), /text/);
});

test('CLI generates the SVG file with the real script entrypoint', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'share-card-'));
  try {
    const inputPath = join(dir, 'gospel.json');
    const outputPath = join(dir, 'card.svg');
    await writeFile(inputPath, JSON.stringify(GOSPEL_INPUT), 'utf8');

    const { stdout } = await execFileAsync(
      process.execPath,
      [
        join(import.meta.dirname, '..', 'scripts', 'generate-share-card.mjs'),
        '--input',
        inputPath,
        '--date',
        '2026-12-25',
        '--out',
        outputPath,
      ],
      { timeout: 30000 }
    );

    assert.match(stdout, /Cartão do Evangelho gerado/);
    assert.match(stdout, /Natal do Senhor · Ano B \/ Ímpar \(branco\)/);
    assert.match(stdout, /São João 1, 1-18/);
    const svg = await readFile(outputPath, 'utf8');
    assert.ok(svg.includes('E o Verbo se fez carne'));
    assert.ok(svg.includes('Sexta-feira, 25 de dezembro de 2026'));
    assert.ok(svg.includes(LITURGICAL_PALETTES.branco.primary));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('formatBrazilianDate renders a capitalized friendly date', () => {
  const formatted = formatBrazilianDate(new Date(2026, 11, 25));
  assert.match(formatted, /^sexta-feira, 25 de dezembro de 2026$/);
});
