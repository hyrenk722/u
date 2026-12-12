import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  writeFileSync(join('/output', name.slice(0, -2) + 'out'), readFileSync(path, 'utf8').replace(/(.)\1*/g, a => a.length + a[0]).replace(/.+\n/, ''));
}