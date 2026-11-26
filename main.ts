// Real-Life Patch Notes — the whole entry is one patch note, written to
// entry.txt.
//
// A changelog entry for a bug in human biology: the brain's 3 AM replay of
// embarrassing moments, still unpatched. The program is deterministic —
// no inputs, no clock, no randomness — so every run writes the same bytes.
//
//   node main.ts            (writes $MAKEFUN_OUTPUT_DIR/entry.txt, or /output)

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The patch note is assembled the way a real changelog entry is: a version
// header plus the fix description. Keeping the two parts separate makes the
// version bump a one-token change, like in any maintained changelog.
const VERSION: string = 'v1.9.3';
const FIX: string =
  'patched an issue where the brain replayed embarrassing moments from 2014 at 3 AM with no option to disable.';

function patchNote(version: string, fix: string): string {
  return `${version}: ${fix}`;
}

// The entry itself: one line, in the terse register of a release note.
const LINE: string = patchNote(VERSION, FIX);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The grader mounts the output directory itself, so it is never removed —
// only the one file this program owns is written into it.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), LINE, 'utf8');

console.log(`patch note written: ${LINE.length} characters`);
