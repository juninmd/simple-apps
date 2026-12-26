import test from 'node:test';
import assert from 'node:assert/strict';

import { createNarrator, splitNarration } from '../services/narration.ts';

const TEXT = 'Primeira frase da leitura. '.repeat(20).trim();

const setup = () => {
  const queued = [];
  const states = [];
  const errors = [];
  let stops = 0;
  const engine = {
    speak: (text, options) => queued.push({ text, ...options }),
    stop: async () => void stops++,
  };
  const narrator = createNarrator(engine, (s) => states.push(s), (e) => errors.push(e));
  return { narrator, queued, errors, last: () => states.at(-1), stops: () => stops };
};

test('splitNarration keeps every word, in order and within the limit', () => {
  const text = 'Naquele tempo:\n"Felizes os mansos, porque receberão a terra. Felizes!"\n' + 'palavra '.repeat(60);
  const parts = splitNarration(text, 60);
  assert.ok(parts.every((p) => p.length > 0 && p.length <= 60), JSON.stringify(parts));
  assert.equal(parts.join(' ').split(/\s+/).join(' '), text.trim().split(/\s+/).join(' '));
  assert.deepEqual(splitNarration('  \n '), []);
});

test('a new speed during the reading applies at once, from the current part', async () => {
  const { narrator, queued, last } = setup();
  await narrator.start(TEXT, 1);
  const total = queued.length;
  assert.ok(total > 2);
  queued[0].onStart();
  queued[0].onDone();
  queued[1].onStart();

  await narrator.setRate(1.2);

  const again = queued.slice(total);
  assert.equal(again.length, total - 1);
  assert.equal(again[0].text, queued[1].text);
  assert.ok(again.every((p) => p.rate === 1.2));
  assert.deepEqual(last(), { status: 'playing', part: 2, total });
});

test('pause keeps the place and a stopped part cannot end or fail the new run', async () => {
  const { narrator, queued, errors, last } = setup();
  await narrator.start(TEXT, 1);
  const total = queued.length;
  queued[2].onStart();
  await narrator.pause();
  queued[2].onError(new Error('interrupted'));
  assert.deepEqual(last(), { status: 'paused', part: 3, total });

  await narrator.resume();
  assert.equal(queued[total].text, queued[2].text);
  queued[total - 1].onDone();
  assert.equal(last().status, 'playing');
  assert.deepEqual(errors, []);
});

test('the last part ends the narration and the next start is from the beginning', async () => {
  const { narrator, queued, last } = setup();
  await narrator.start(TEXT, 1);
  const total = queued.length;
  queued[total - 1].onStart();
  queued[total - 1].onDone();
  assert.equal(last().status, 'idle');
  await narrator.start(TEXT, 1);
  assert.equal(queued[total].text, queued[0].text);
});

test('changing the speed while stopped or paused does not start talking', async () => {
  const { narrator, queued } = setup();
  await narrator.setRate(0.8);
  assert.equal(queued.length, 0);
  await narrator.start(TEXT, 0.8);
  await narrator.pause();
  const before = queued.length;
  await narrator.setRate(1.2);
  assert.equal(queued.length, before);
  await narrator.resume();
  assert.equal(queued.at(-1).rate, 1.2);
});

test('an engine error reports once and stops', async () => {
  const { narrator, queued, errors, last } = setup();
  await narrator.start(TEXT, 1);
  queued[0].onError(new Error('no voice'));
  queued[1].onError(new Error('no voice'));
  assert.equal(errors.length, 1);
  assert.equal(last().status, 'idle');
});
