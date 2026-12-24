import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registry, matches, changes, hints, subset } from '../../scripts/check-operating-sources.mjs';

const read = file => readFileSync(new URL('../../' + file, import.meta.url), 'utf8');
const manifest = read('upstream/operating.sources');

test('approved publishers and skill links agree with the registry', () => {
  const rows = registry(manifest);
  assert.equal(rows.length, 26);
  const guide = read('skills/operating/references/providers.md');
  for (const row of rows) assert.ok(hints(guide, row).length, row.name);
  assert.throws(() => registry(manifest.replace('github.com/docker/', 'github.com/other/')));
  assert.throws(() => registry(manifest.replace('gitlab.com/gitlab-org/', 'github.com/gitlab-org/')));
  assert.throws(() => registry(manifest.replace('gitlab-org/ci-cd/', 'gitlab-org/other/')));
  assert.throws(() => registry(manifest.replace('github.com/docker/', 'gitlab.com/docker/')));
  assert.throws(() => registry(manifest + manifest.split('\n')[1]));
});

test('scan only published roots, including nested skills and plugin layouts', () => {
  assert.ok(matches(['.'], 'SKILL.md'));
  assert.ok(!matches(['skills'], 'SKILL.md'));
  assert.ok(matches(['dd-monitors'], 'dd-monitors/SKILL.md'));
  assert.ok(!matches(['dd-monitors'], 'dd-unrelated/SKILL.md'));
  assert.ok(matches(['skills'], 'skills/a/b/SKILL.md'));
  assert.ok(matches(['.'], 'mariadb-replication-and-ha/SKILL.md'));
  assert.ok(matches(['plugins/*/skills'], 'plugins/terraform/skills/module/SKILL.md'));
  assert.ok(matches(['.github/plugins/*/skills'], '.github/plugins/aks/skills/check/SKILL.md'));
  for (const path of ['bench/a/SKILL.md', 'internal/a/SKILL.md', 'skills/fixtures/a/SKILL.md', 'plugins/redis/skills/a/SKILL.md', 'skills-extra/a/SKILL.md']) {
    assert.equal(matches(['skills'], path), false);
  }
});

test('report changes by declared name and detect stale hints', () => {
  const a = { path: 'skills/sample', name: 'actual', description: 'old', tree: 'a', license: 'MIT' };
  const b = { ...a, description: 'new', tree: 'b', license: 'other' };
  const diff = changes([a], [b, { ...b, name: 'added', path: 'skills/new' }], ['missing']).join(' ');
  for (const text of ['description', 'content', 'license', 'added', 'missing']) assert.ok(diff.includes(text));
  assert.match(changes([a], [{ ...a, name: 'changed' }], []).join(' '), /actual.*changed/);
  assert.match(changes([a], [], []).join(' '), /removed/);
});

test('implementing routes only to reviewed sources and keeps both registries separate', () => {
  const source = read('upstream/implementing.sources');
  const rows = registry(source, 'implementing');
  assert.equal(rows.length, 4);
  const guide = read('skills/implementing/references/providers.md');
  for (const row of rows) {
    assert.deepEqual(hints(guide, row).sort(), row.roots.map(root => root.split('/').at(-1)).sort());
  }
  assert.throws(() => registry(manifest, 'unknown'));
  assert.throws(() => registry(source));
  assert.throws(() => registry(manifest, 'implementing'));
  assert.throws(() => registry(source.replace('obra/superpowers', 'obra/other'), 'implementing'));
  assert.throws(() => registry(source.replace('mattpocock/skills', 'someone/skills'), 'implementing'));
});

test('diagnosing links only operating-reviewed sources and skill names', () => {
  const rows = registry(manifest);
  const operatingGuide = read('skills/operating/references/providers.md');
  const guide = read('skills/diagnosing/references/providers.md');
  const used = subset(rows, operatingGuide, guide);
  assert.ok(used.length >= 10);
  for (const row of used) assert.ok(hints(guide, row).length, row.name);
  assert.throws(() => subset(rows, operatingGuide, guide.replace('`sentry-fix-issues`', '`sentry-unknown`')), /not in the operating guide/);
  assert.throws(() => subset(rows, operatingGuide, guide + '\n| [Other](https://github.com/other/skills) · `x` | a | b |\n'), /Unreviewed/);
});
