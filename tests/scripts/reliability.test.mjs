import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT } from '../../scripts/lib/skills.mjs';

function scaffold(t, name) {
  const cwd = mkdtempSync(join(tmpdir(), 'legion-case-'));
  t.after(() => rmSync(cwd, {recursive:true, force:true}));
  const setup = spawnSync('bash', [join(ROOT, 'evals/plugin', name, 'fixture.sh')], {cwd, encoding:'utf8'});
  assert.equal(setup.status, 0, setup.stderr);
  return (...args) => spawnSync(process.execPath, ['check.mjs', ...args], {cwd, encoding:'utf8'});
}

test('zero-retry fixture reproduces the intended assertion', t => {
  const result = scaffold(t, 'diagnosing-reproduces-zero')();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /3 !== 0/);
});

test('one failed branch leaves an independent chain runnable', t => {
  const check = scaffold(t, 'orchestrating-parks-dependent');
  for (const [task, code] of [['A', 1], ['C', 0], ['D', 0]]) {
    const result = check(task);
    assert.equal(result.status, code, result.stderr);
    assert.ok(result.stdout.startsWith(task + ' '));
  }
});
