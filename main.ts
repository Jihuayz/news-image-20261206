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
const { width, height } = imageSize(bytes);
const sha256 = createHash('sha256').update(bytes).digest('hex');

// Fail loudly before writing anything, so a bad image never reaches the gate.
if (bytes.length > MAX_BYTES) {
  console.error(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} byte limit`);
  process.exit(1);
}
if (width > MAX_WIDTH || height > MAX_HEIGHT) {
  console.error(`entry.png is ${width}x${height}, over the ${MAX_WIDTH}x${MAX_HEIGHT} limit`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);
console.log(`entry.png: ${bytes.length} bytes, ${width}x${height}, sha256 ${sha256} -> ${dest}`);

// Read width/height out of the image header without any dependency. PNGs
// carry them in the IHDR chunk (big-endian uint32s at offsets 16 and 20,
// after the 8-byte signature); JPEGs carry them in the first SOF0/SOF2
// frame segment (height then width as big-endian uint16s, 5 bytes past the
// marker). The entry file is named .png but its bytes are JPEG, so both
// shapes are handled.
function imageSize(buf) {
  if (buf.length >= 24 && buf.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') {
    if (buf.subarray(12, 16).toString('ascii') !== 'IHDR') {
      throw new Error('PNG file has no IHDR chunk where one was expected');
    }
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i += 1; continue; }
      const marker = buf[i + 1];
      if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
      const len = buf.readUInt16BE(i + 2);
      if (marker === 0xc0 || marker === 0xc2) {
        return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      }
      i += 2 + len;
    }
    throw new Error('JPEG file has no SOF0/SOF2 frame');
  }
  throw new Error('entry image is neither a PNG nor a JPEG file');
}
