#!/usr/bin/env node
// Runs shellcheck on every shell script: the hooks hooks.json registers and
// every *.sh file. Skips with a note when shellcheck is not installed locally;
// in CI (CI set) a missing shellcheck is an error.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT, walk, rel } from './lib/skills.mjs';
import { commandHooks } from './lib/hooks.mjs';

const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'hooks', 'hooks.json'), 'utf8'));
const hooks = commandHooks(config).map(({ file }) => path.join(ROOT, file));
const skipNames = new Set(['.git', 'node_modules', '.legion']);
const skipPaths = new Set([path.join('evals', 'results'), path.join('evals', 'plugin', 'results')]);
const scripts = walk(ROOT, (f) => f.endsWith('.sh'), (dir) => skipNames.has(path.basename(dir)) || skipPaths.has(rel(dir)));
const files = [...new Set([...hooks.filter((f) => fs.existsSync(f)), ...scripts])].sort();

const res = spawnSync('shellcheck', files, { cwd: ROOT, encoding: 'utf8' });
if (res.error?.code === 'ENOENT') {
  if (process.env.CI) { console.log('ERROR shellcheck not installed'); process.exit(1); }
  console.log('NOTE  shellcheck not installed; skipped');
  process.exit(0);
}
process.stdout.write(res.stdout ?? '');
process.stderr.write(res.stderr ?? '');
console.log(`shellcheck: ${files.length} files, ${res.status === 0 ? 'clean' : 'findings'}`);
process.exit(res.status === 0 ? 0 : 1);
