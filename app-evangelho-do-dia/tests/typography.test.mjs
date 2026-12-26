import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const sources = ['App.tsx', ...readdirSync(new URL('components/', root)).map((file) => `components/${file}`)];

test('reading styles use the bundled font and never a synthetic weight or slant', () => {
  let checked = 0;
  for (const path of sources) {
    for (const [block, name] of read(path).matchAll(/\n  (\w+): \{\n(?: {4}[^\n]*\n)*? {2}\}/g)) {
      const family = block.match(/fontFamily: ([^,\n]+)/)?.[1];
      if (!family) continue;
      checked += 1;
      assert.match(family, /^fonts\.reading/, `${path} ${name} uses ${family}`);
      assert.doesNotMatch(block, /fontWeight|fontStyle/, `${path} ${name}`);
    }
  }
  assert.ok(checked > 10, `only ${checked} styles checked`);
});

test('every bundled font file exists and is a TrueType font', () => {
  const files = [...read('theme/index.ts').matchAll(/require\('\.\.\/(assets\/fonts\/[^']+)'\)/g)].map((m) => m[1]);
  assert.equal(files.length, 3);
  for (const file of files) assert.equal(readFileSync(new URL(file, root)).readUInt32BE(0), 0x00010000, file);
});
