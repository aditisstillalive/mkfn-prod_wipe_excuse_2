// Entry for make.fun bounty "The Excuse You Blurt Out After Wiping Production".
// Writes one spoken line (1-140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt (/output in the grader).
// Shape: an instant "we have backups" reassurance, then the turn: the backup is a person in sales.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE =
  "Okay, it's fine, we have backups — Dave in sales exports the whole users table to Excel every Monday, so we restore from Dave.";

const MAX_CHARS = 140;
const chars = [...EXCUSE].length;
if (chars < 1 || chars > MAX_CHARS || EXCUSE.trim() === '') {
  throw new Error(`excuse is ${chars} chars; the gate takes 1-${MAX_CHARS}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), EXCUSE, 'utf8');
