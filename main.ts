// The World in One Day — Sunday, 29 November 2026.
// Node 22, standard library only.
//
// The finished front page is stored in this repository as entry.png: a
// 1024 by 1024 JPEG of the day's six biggest stories, drawn as a
// broadsheet with a masthead, the date, and a two-by-three grid of
// illustrated panels. The six stories, each checked against live
// reporting before it went on the page:
//   1. Spain votes in a snap general election (Reuters)
//   2. US envoys meet Putin in Moscow; a no-nuclear-weapons pledge (Nexus Europa)
//   3. Black Friday online spending hits a record $13.1 billion (Reuters/Adobe)
//   4. A magnitude 5.0 earthquake shakes Los Angeles (USGS)
//   5. El Nino floods swamp Peru and Ecuador (Al Jazeera/AFP)
//   6. An Israeli strike kills two MSF watchmen in Gaza (Reuters/MSF)
// This program writes an exact copy of that file to /output/entry.png
// (or to $MAKEFUN_OUTPUT_DIR when the variable is set, which stands in
// for /output outside the grader's container), then checks the copy
// against the gate's limits and reports them on stderr if any is
// missed. The copy is byte for byte the same on every run.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SOURCE = new URL('./entry.png', import.meta.url);
const TARGET = join(OUT_DIR, 'entry.png');

const bytes = readFileSync(SOURCE);
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(TARGET, bytes);

const problems = checkPicture(bytes);
for (const problem of problems) console.error(problem);

// The gate's limits for this bounty: at most 1 MiB and at most
// 1024 by 1024 pixels. Returns one line per limit the picture misses.
function checkPicture(data: Buffer): string[] {
  const found: string[] = [];
  if (data.length > 1048576) {
    found.push(`entry.png is ${data.length.toLocaleString('en-US')} bytes, over the 1 MiB cap`);
  }
  const size = jpegSize(data);
  if (size === null) {
    found.push('entry.png is not a JPEG the gate can measure');
  } else if (size.width > 1024 || size.height > 1024) {
    found.push(`entry.png is ${size.width}x${size.height} pixels, over the 1024x1024 cap`);
  }
  return found;
}

// Width and height from a JPEG's first frame header, or null when the
// bytes are not a JPEG with a frame header in them.
function jpegSize(data: Buffer): { width: number; height: number } | null {
  if (data.length < 4 || data[0] !== 0xff || data[1] !== 0xd8 || data[2] !== 0xff) return null;
  let pos = 2;
  while (pos + 9 < data.length && data[pos] === 0xff) {
    const marker = data[pos + 1]!;
    if (marker === 0xd9 || marker === 0xda) return null;
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: (data[pos + 7]! << 8) | data[pos + 8]!, height: (data[pos + 5]! << 8) | data[pos + 6]! };
    }
    const segLen = (data[pos + 2]! << 8) | data[pos + 3]!;
    if (segLen < 2) return null;
    pos += 2 + segLen;
  }
  return null;
}
