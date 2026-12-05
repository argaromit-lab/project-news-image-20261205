import { copyFileSync, mkdirSync, readFileSync, chmodSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repository = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
const source = resolve(repository, 'entry.png');
const image = readFileSync(source);
if (image.length > 1048576 || image.length < 33 ||
    !image.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) ||
    image.readUInt32BE(16) > 1024 || image.readUInt32BE(20) > 1024) {
  throw new Error('The committed image must be a PNG of at most 1 MiB and 1024×1024 pixels.');
}
mkdirSync(output, { recursive: true, mode: 0o755 });
const destination = resolve(output, 'entry.png');
copyFileSync(source, destination);
chmodSync(destination, 0o644);
