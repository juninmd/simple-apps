import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { isThemeMode, nextThemeMode, resolveIsDark } from '../services/theme-mode.ts';

test('without a choice the app follows the phone', () => {
  assert.equal(resolveIsDark('system', true), true);
  assert.equal(resolveIsDark('system', false), false);
});

test('an explicit choice ignores the phone', () => {
  for (const systemIsDark of [true, false]) {
    assert.equal(resolveIsDark('dark', systemIsDark), true);
    assert.equal(resolveIsDark('light', systemIsDark), false);
  }
});

test('the button goes through the three modes and its first tap always changes the screen', () => {
  for (const systemIsDark of [true, false]) {
    const first = nextThemeMode('system', systemIsDark);
    assert.notEqual(resolveIsDark(first, systemIsDark), systemIsDark);

    const second = nextThemeMode(first, systemIsDark);
    assert.deepEqual(new Set(['system', first, second]).size, 3);
    assert.equal(nextThemeMode(second, systemIsDark), 'system');
  }
});

test('unknown stored values are rejected', () => {
  assert.equal(isThemeMode('system'), true);
  for (const value of [null, undefined, '', 'auto', 'DARK', 1]) assert.equal(isThemeMode(value), false);
});

test('the native apps are allowed to report the dark scheme', () => {
  const { expo } = JSON.parse(readFileSync(new URL('../app.json', import.meta.url), 'utf8'));
  assert.equal(expo.userInterfaceStyle, 'automatic');
});
