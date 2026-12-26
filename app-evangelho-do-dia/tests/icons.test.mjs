import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const { expo } = JSON.parse(readFileSync(new URL('app.json', root), 'utf8'));

/** Width and height from the PNG header (IHDR chunk). */
function pngSize(path) {
  const file = readFileSync(new URL(path, root));
  assert.equal(file.toString('latin1', 1, 4), 'PNG', `${path} is not a PNG`);
  return [file.readUInt32BE(16), file.readUInt32BE(20)];
}

test('app icons are real artwork, not 1x1 placeholders', () => {
  const expected = [
    [expo.icon, 1024],
    [expo.android.adaptiveIcon.foregroundImage, 1024],
    [expo.splash.image, 1024],
    [expo.web.favicon, 192],
    ['public/apple-touch-icon.png', 180],
  ];
  for (const [path, size] of expected) assert.deepEqual(pngSize(path), [size, size], path);
});
