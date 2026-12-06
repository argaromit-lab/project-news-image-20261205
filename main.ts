import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// The competition runtime is offline and uses only the committed image bytes.
const directory = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const image = readFileSync(new URL('./entry.png', import.meta.url));
if (!image.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) {
  throw new Error('The committed broadsheet must be a PNG.');
}
mkdirSync(directory, { recursive: true });
writeFileSync(resolve(directory, 'entry.png'), image);
