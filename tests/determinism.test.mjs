import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

async function walk(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else files.push(full);
  }
  return files.sort();
}

async function digest() {
  const hash = createHash('sha256');
  for (const file of await walk('dist')) {
    hash.update(path.relative('dist', file));
    hash.update(await readFile(file));
  }
  return hash.digest('hex');
}

const first = await digest();
execFileSync(process.execPath, ['scripts/build.mjs'], { stdio: 'pipe' });
const second = await digest();
assert.equal(second, first, 'two consecutive builds are byte-for-byte identical');
console.log(`Deterministic build passed: ${second}`);
