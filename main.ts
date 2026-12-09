// Famous Last Words Before Prod Breaks (Node 22, standard library only).
// Revised in-session: ran locally, output verified against the 140-char gate.
//
// The program writes one text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The entry: 125 characters, judged on its own. */
export const SENTENCE =
  "Deploying now — the migration is fully reversible, the backup is from this morning, and I have never been wrong before today.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), SENTENCE, 'utf8');
process.stdout.write(`u-bryanphan-famous-last-words-before-pro: wrote ${join(out, 'entry.txt')} (${SENTENCE.length} characters)\n`);
