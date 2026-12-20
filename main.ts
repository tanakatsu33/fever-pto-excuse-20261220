import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "I can't come in: my fever is 102, my voice is gone, and my immune system filed for PTO before I could.";

if (entry.length === 0 || entry.length > 160 || /[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error('Entry must be nonempty, at most 160 characters, and contain no line breaks.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
