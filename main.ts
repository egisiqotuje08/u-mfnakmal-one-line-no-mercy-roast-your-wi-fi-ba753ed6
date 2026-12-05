// One Line, No Mercy: Roast Your Wi-Fi — entry program.
// Writes the one-line roast to /output/entry.txt exactly as judged:
// at most 180 characters, one line, no trailing newline. The
// program re-reads its own output and fails loudly if the gate
// shape breaks.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The doorbell gets the bandwidth; the boss gets a thumbprint and a Saturday.
const TEXT = "My Wi-Fi saves its best bandwidth for the doorbell filming an empty porch, so my boss comes through as a 240p thumbprint I nod at until I have agreed to Saturday.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
const path = join(outDir, 'entry.txt');
writeFileSync(path, TEXT, 'utf8');

const back = readFileSync(path, 'utf8');
const chars = [...back].length;
if (back !== TEXT) throw new Error('entry.txt changed on write');
if (chars < 1 || chars > 180) throw new Error(`entry is ${chars} characters, gate wants 1..180`);
if (back.includes('\n') || back.includes('\r')) throw new Error('entry must be one line');
if (back.trim() !== back || back.trim() === '') throw new Error('entry has stray whitespace');
console.log(`entry.txt written: ${chars} characters`);
