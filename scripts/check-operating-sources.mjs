// Read Git objects only. Never check out, install or execute provider code.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT } from './lib/skills.mjs';

const operating = {
  clickhouse: 'ClickHouse', cloudflare: 'cloudflare', docker: 'docker', elastic: 'elastic',
  grafana: 'grafana', mariadb: 'MariaDB', mongodb: 'mongodb', redis: 'redis',
  'security-audit': 'cloudflare', valkey: 'valkey-io', hashicorp: 'hashicorp',
  kong: 'Kong', gitlab: 'gitlab-org', aerospike: 'aerospike', neo4j: 'neo4j',
  milvus: 'zilliztech', temporal: 'temporalio', victoriametrics: 'VictoriaMetrics',
  splunk: 'splunk', datadog: 'datadog-labs', signoz: 'SigNoz',
  fluxcd: 'fluxcd', google: 'google', azure: 'microsoft', aws: 'awslabs', sentry: 'getsentry',
};

const writing = {
  superpowers: 'obra/superpowers', addyosmani: 'addyosmani/agent-skills',
  mattpocock: 'mattpocock/skills', 'agent-rules-books': 'ciembor/agent-rules-books',
};

export function registry(text, skill = 'operating') {
  if (skill !== 'operating' && skill !== 'implementing') throw Error('Unknown source registry: ' + skill);
  const publishers = skill === 'implementing' ? writing : operating;
  const seen = new Set();
  const rows = text.split(/\r?\n/).filter(line => !/^\s*(#|$)/.test(line)).map(line => {
    const [name, url, roots, pin, license, extra] = line.trim().split(/\s+/);
    let approved;
    if (skill === 'implementing') approved = url === `https://github.com/${writing[name]}.git`;
    else if (name === 'gitlab') approved = url === 'https://gitlab.com/gitlab-org/ci-cd/gitlab-ci-skill.git';
    else approved = url?.match(/^https:\/\/github\.com\/([\w-]+)\/[\w.-]+\.git$/)?.[1] === publishers[name];
    if (!Object.hasOwn(publishers, name) || !approved ||
        seen.has(name) || !/^[a-f0-9]{40}$/.test(pin) || !license || extra) {
      throw Error('Invalid or duplicate source: ' + name);
    }
    seen.add(name);
    return { name, url, roots: roots.split(','), pin, license };
  });
  if (rows.length !== Object.keys(publishers).length) throw Error('Incomplete source list');
  return rows;
}

export function matches(roots, path) {
  const parts = path.split('/');
  if (parts.pop() !== 'SKILL.md' || parts.some(x => /^(internal|bench|benchmarks?|fixtures?|tests?|examples?)$/.test(x))) return false;
  return roots.some(root => {
    const prefix = root === '.' ? [] : root.split('/');
    return parts.length >= prefix.length && prefix.every((p, i) => p === '*' || p === parts[i]);
  });
}

// diagnosing reuses operating's reviewed pins: only rows its guide links, and only skill names operating already maps.
export function subset(operatingRows, operatingGuide, guide) {
  const linked = guide.split('\n').filter(line => line.startsWith('| [')).map(line => line.match(/\]\(([^)]+)\)/)?.[1]);
  const rows = [];
  for (const link of linked) {
    const row = operatingRows.find(r => r.url.slice(0, -4) === link);
    if (!row) throw Error('Unreviewed diagnosing source: ' + link);
    const allowed = hints(operatingGuide, row);
    const extra = hints(guide, row).filter(name => !allowed.includes(name));
    if (extra.length) throw Error('Skill not in the operating guide: ' + extra.join(', '));
    rows.push(row);
  }
  return rows;
}

export function hints(guide, row) {
  const link = '(' + row.url.slice(0, -4) + ')';
  const line = guide.split('\n').find(line => line.includes(link));
  if (!line) return [];
  return [...line.split('|')[1].matchAll(/`([a-z0-9-]+)`/g)].map(m => m[1]);
}

export function changes(before, after, expected) {
  const result = [];
  const remaining = new Map(after.map(s => [s.path, s]));
  for (const prev of before) {
    const next = remaining.get(prev.path) ?? [...remaining.values()].find(s => s.name === prev.name);
    if (!next) { result.push('removed ' + prev.name); continue; }
    remaining.delete(next.path);
    if (prev.name !== next.name) result.push('renamed ' + prev.name + ' -> ' + next.name);
    if (prev.path !== next.path) result.push('moved ' + prev.path + ' -> ' + next.path);
    for (const key of ['description', 'license', 'tree']) {
      if (prev[key] !== next[key]) result.push(next.path + ' changed ' + (key === 'tree' ? 'content' : key));
    }
  }
  for (const skill of remaining.values()) result.push('added ' + skill.name);
  for (const name of expected) if (!after.some(s => s.name === name)) result.push('missing guide skill ' + name);
  return result;
}

function git(dir, ...args) {
  return execFileSync('git', ['-C', dir, '-c', 'http.followRedirects=false', ...args], {
    encoding: 'utf8', maxBuffer: 32 * 1024 ** 2, timeout: 90000,
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_ALLOW_PROTOCOL: 'https' },
  }).trimEnd();
}

function inventory(dir, rev, roots) {
  const files = new Map(git(dir, 'ls-tree', '-rz', '-t', rev).split('\0').filter(Boolean).map(line => {
    const [meta, path] = line.split('\t');
    return [path, meta.split(' ')[2]];
  }));
  const skills = [];
  const licenses = [];
  for (const [path, sha] of files) {
    if (/(^|\/)(license|copying|notice)([.-].*)?$/i.test(path) || path === 'README.md' && !files.has('LICENSE') && !files.has('COPYING')) {
      licenses.push(path + ':' + sha);
    }
    if (!matches(roots, path)) continue;
    const text = git(dir, 'cat-file', 'blob', sha).replaceAll('\r\n', '\n');
    const fm = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)/)?.[1] ?? '';
    const value = key => fm.match(new RegExp('^' + key + ':[ \\t]*([^\\n]*(?:\\n[ \\t]+[^\\n]*)*)', 'm'))?.[1].trim().replace(/^['"]|['"]$/g, '');
    const name = value('name');
    if (!name) throw Error('Missing name in ' + path);
    const folder = path.slice(0, -9) || ".";
    skills.push({ path: folder, name, tree: folder === '.' ? git(dir, 'rev-parse', rev + '^{tree}') : files.get(folder), description: value('description'), license: value('license') });
  }
  if (!skills.length || !licenses.length) throw Error('No skills or license evidence at ' + rev);
  return { skills, licenses: licenses.join('\n') };
}

function inspect(row, guide, cache) {
  const dir = cache ? join(cache, row.name + '.git') : mkdtempSync(join(tmpdir(), 'legion-source-'));
  try {
    let head = 'HEAD';
    if (cache) {
      if (git(dir, 'config', '--get', 'remote.origin.url') !== row.url) throw Error('Unexpected cache origin');
    } else {
      git(dir, 'init', '--bare', '--quiet');
      git(dir, 'fetch', '--quiet', '--depth=1', '--no-tags', row.url, 'HEAD');
      head = 'FETCH_HEAD';
    }
    const latest = git(dir, 'rev-parse', head);
    const current = inventory(dir, latest, row.roots);
    if (!cache && latest !== row.pin) git(dir, 'fetch', '--quiet', '--depth=1', '--no-tags', row.url, row.pin);
    const prior = latest === row.pin ? current : inventory(dir, row.pin, row.roots);
    const expected = hints(guide, row);
    if (!expected.length) throw Error('Missing provider mapping');
    const diff = changes(prior.skills, current.skills, expected);
    if (prior.licenses !== current.licenses) diff.push('review license or notice changes');
    console.log(row.name, row.pin.slice(0, 10), '->', latest, row.license, new Set(current.skills.map(s => s.name)).size, 'skills');
    for (const item of diff) console.log('  ', JSON.stringify(item));
    if (diff.length) process.exitCode = 1;
  } finally {
    if (!cache) rmSync(dir, { recursive: true, force: true });
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const read = file => readFileSync(join(ROOT, file), 'utf8');
  const args = process.argv.slice(2);
  const skill = ['implementing', 'diagnosing'].includes(args[0]) ? args.shift() : 'operating';
  const guide = read(`skills/${skill}/references/providers.md`);
  if (args.length && (args.length !== 2 || args[0] !== '--cache')) throw Error('Usage: npm run check:upstream [-- [implementing|diagnosing] [--cache <bare-repos>]]');
  if (args.length) console.log('Offline comparison against local Git snapshots');
  const rows = skill === 'diagnosing'
    ? subset(registry(read('upstream/operating.sources')), read('skills/operating/references/providers.md'), guide)
    : registry(read(`upstream/${skill}.sources`), skill);
  for (const row of rows) {
    try { inspect(row, guide, args[1]); }
    catch (error) { console.error(row.name, error.message); process.exitCode = 1; }
  }
}
