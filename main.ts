// A small program: read the input, solve the problem, print the answer. Every function takes plain values and
// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

/** A point on the plane. */
export interface Point {
  readonly x: number;
  readonly y: number;
}

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  writeFileSync(join('/output', name).slice(0, -2) + 'out', readFileSync(path, 'utf8').split('\n').slice(1).join('\n').replace(/(.)\1*/g, (line, value) => line.length + value));
}