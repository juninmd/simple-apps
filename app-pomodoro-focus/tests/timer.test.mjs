import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readTimer, stoppedAt, toggleTimer } from '../src/timer.ts';

const START = Date.parse('2026-12-24T09:00:00Z');
const after = (minutes) => START + minutes * 60_000;
const running = toggleTimer(stoppedAt('focus'), START);

test('counts the minutes the app spent in the background', () => {
  assert.equal(readTimer(running, after(10)).remaining, 15 * 60);
});

test('late ticks do not add up to a longer focus', () => {
  let state = running;
  for (let ms = 1_040; ms < 25 * 60_000; ms += 1_040) state = readTimer(state, START + ms);
  assert.equal(readTimer(state, after(25)).mode, 'break');
});

test('a finished phase stops on the next one, never below zero', () => {
  assert.deepEqual(readTimer(running, after(25)), stoppedAt('break'));
  assert.deepEqual(readTimer(running, after(300)), stoppedAt('break'));
  assert.deepEqual(readTimer(toggleTimer(stoppedAt('break'), START), after(5)), stoppedAt('focus'));
});

test('pausing keeps the time left and starting again resumes from it', () => {
  const paused = toggleTimer(running, after(5));
  assert.equal(paused.endAt, null);
  assert.equal(readTimer(paused, after(60)).remaining, 20 * 60);
  assert.equal(readTimer(toggleTimer(paused, after(60)), after(61)).remaining, 19 * 60);
});
