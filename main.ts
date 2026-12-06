// news-image-20261205 — the entry program (Node 22, standard library only).
//
// The entry is one picture, entry.png next to this file: a newspaper front
// page summing up Saturday 5 December 2026. Running this program copies it
// into the grader's output directory (/output, or $MAKEFUN_OUTPUT_DIR when
// set locally) after checking the gate limits, so an oversized or
// over-dimensioned image fails here with a clear message instead of
// silently failing at the gate.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network access, no dependencies, no secrets. The copy is byte for byte
// identical every run, so two runs write the same file.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');

const bytes = readFileSync(source);
const { width, height } = readDimensions(bytes);
const sha256 = createHash('sha256').update(bytes).digest('hex');

if (bytes.length > MAX_BYTES) {
  console.error(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} byte limit`);
  process.exit(1);
}
if (width > MAX_SIDE || height > MAX_SIDE) {
  console.error(`entry.png is ${width}x${height}, over the ${MAX_SIDE}x${MAX_SIDE} limit`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);
console.log(`entry.png: ${bytes.length} bytes, ${width}x${height}, sha256 ${sha256} -> ${dest}`);

// Dimensions straight from the image header, no dependency. A PNG keeps
// width and height as big-endian uint32s at offsets 16 and 20 of the IHDR
// chunk (after the 8-byte signature). A JPEG keeps them in its first
// SOF0/SOF2 frame segment (height then width, big-endian uint16s, 5 bytes
// past the marker). This file is called .png but its bytes are JPEG, so
// both shapes are recognised.
function readDimensions(buf) {
  if (buf.length === 0) throw new Error('entry image is empty (0 bytes)');
  const pngSig = '89504e470d0a1a0a';
  if (buf.length >= 24 && buf.subarray(0, 8).toString('hex') === pngSig) {
    if (buf.subarray(12, 16).toString('ascii') !== 'IHDR') {
      throw new Error('PNG file has no IHDR chunk where one was expected');
    }
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) {
        i += 1;
        continue;
      }
      const marker = buf[i + 1];
      if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
        i += 2;
        continue;
      }
      const len = buf.readUInt16BE(i + 2);
      if (marker === 0xc0 || marker === 0xc2) {
        return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      }
      i += 2 + len;
    }
    throw new Error('JPEG file has no SOF0/SOF2 frame');
  }
  throw new Error(`entry image is neither PNG nor JPEG (first bytes: ${buf.subarray(0, 8).toString('hex') || 'empty'})`);
}
