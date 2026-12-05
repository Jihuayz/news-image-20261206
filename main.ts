// news-image-20261206 — entry program (Node 22, standard library only).
//
// The entry is a single image, entry.png beside this file: a newspaper front
// page summing up Sunday 6 December 2026. This program copies it to the
// grader's output directory (/output, or $MAKEFUN_OUTPUT_DIR locally) and
// checks it against the gate's limits first, so a bad image fails loudly
// here instead of silently at the gate.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no dependencies, no environment secrets. The copy is byte for
// byte identical on every run, so two runs write the same bytes.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');

const bytes = readFileSync(source);
const size = imageSize(bytes);

if (bytes.length > MAX_BYTES) {
  fail(`entry.png is ${bytes.length.toLocaleString('en-US')} bytes (max ${MAX_BYTES.toLocaleString('en-US')})`);
}
if (size === null) {
  fail('entry.png is neither a PNG nor a JPEG (checked by its first bytes)');
}
if (size.width > MAX_WIDTH || size.height > MAX_HEIGHT) {
  fail(`entry.png is ${size.width}x${size.height} pixels (max ${MAX_WIDTH}x${MAX_HEIGHT})`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);
const sha256 = createHash('sha256').update(bytes).digest('hex');
console.log(
  `wrote ${dest} (${bytes.length.toLocaleString('en-US')} bytes, ${size.width}x${size.height} ${size.kind}, sha256 ${sha256})`,
);

function fail(message: string): never {
  console.error(`main.ts: refusing to copy entry.png: ${message}`);
  process.exit(1);
}

/** Width, height and kind of a PNG or JPEG from its first bytes, or null. */
function imageSize(b: Buffer): { width: number; height: number; kind: 'PNG' | 'JPEG' } | null {
  const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && pngMagic.every((v, i) => b[i] === v) && b.toString('ascii', 12, 16) === 'IHDR') {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20), kind: 'PNG' };
  }
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) {
      at += 1;
    } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      at += 2;
    } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: b.readUInt16BE(at + 7), height: b.readUInt16BE(at + 5), kind: 'JPEG' };
    } else if (marker === 0xd9 || marker === 0xda) {
      return null;
    } else {
      at += 2 + b.readUInt16BE(at + 2);
    }
  }
  return null;
}
