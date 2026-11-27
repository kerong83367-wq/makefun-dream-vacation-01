// The one emoji for my dream vacation, written to /output/entry.txt.
// Node 22, standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. The output is byte-identical on every run.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = '🏝️';

// The competition gate for this entry: exactly one emoji, at most 8 characters.
const LIMIT = 8;

function checkEntry(line: string, limit: number): void {
  if (line.length > limit || [...line].length < 1) {
    console.error('entry must be exactly one emoji under the limit');
    process.exit(1);
  }
}

checkEntry(LINE, LIMIT);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
// Deliberately no trailing newline: entry.txt holds only the one emoji itself, nothing extra.
