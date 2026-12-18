import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { home } from '../src/templates.js';

test('home portrait is a compact, metadata-free 4:5 WebP', async () => {
  const image = await readFile(new URL('../assets/images/ryan-blackwood-portrait.webp', import.meta.url));
  assert.equal(image.toString('ascii', 0, 4), 'RIFF');
  assert.equal(image.toString('ascii', 8, 12), 'WEBP');
  assert.ok(image.length < 200_000);
  const chunks = [];
  for (let offset = 12; offset + 8 <= image.length;) {
    const type = image.toString('ascii', offset, offset + 4);
    const length = image.readUInt32LE(offset + 4);
    chunks.push(type);
    if (type === 'VP8 ') {
      const width = image.readUInt16LE(offset + 14) & 0x3fff;
      const height = image.readUInt16LE(offset + 16) & 0x3fff;
      assert.equal(width, 880);
      assert.equal(height, 1100);
    }
    offset += 8 + length + (length % 2);
  }
  assert.ok(chunks.includes('VP8 '));
  assert.ok(!chunks.includes('EXIF') && !chunks.includes('XMP '));
  assert.match(home(), /ryan-blackwood-portrait\.webp" alt="Portrait of Ryan Blackwood" width="880" height="1100"/);
});
