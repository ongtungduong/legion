#!/usr/bin/env node
// Structural checks for the Legion repo. Exit 1 on any error.
//
// Rules drawn from:
//   superpowers  - SKILL.md under 20,000 bytes; no dev material inside skills/
//   addy         - frontmatter contract; reference links must resolve
//   mattpocock   - cross-skill calls name a real skill
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT, SKILLS_DIR, TRIGGERS_DIR, listSkills, readSkill, parseFrontmatter, walk, rel } from './lib/skills.mjs';
import { DECLARED_KINDS, isRoutingGrader, loadGraderKinds } from './lib/grader-kinds.mjs';
import { commandHooks } from './lib/hooks.mjs';

const errors = [];
const warnings = [];
const notes = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

// agentskills.io fields, plus Claude Code's disable-model-invocation for user-invoked skills.
const ALLOWED_KEYS = new Set(['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools', 'disable-model-invocation']);
const MAX_BYTES = 20000;
const WARN_LINES = 400;
const MAX_DESC = 1024;

const skills = listSkills();
const known = new Set(skills);

// Read the block-style policy mapping used in agents/openai.yaml. Only a
// direct boolean field counts; a string or an interface example has no effect.
function disablesImplicitInvocation(file) {
  if (!fs.statSync(file, { throwIfNoEntry: false })?.isFile()) return false;
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/)
    .map((line) => line.replace(/(?:^|\s+)#.*$/, '').trimEnd()).filter(Boolean);
  const policy = lines.indexOf('policy:');
  if (policy < 0 || lines.filter((line) => /^policy:/.test(line)).length !== 1) return false;
  const fields = [];
  for (const line of lines.slice(policy + 1)) {
    if (!line.startsWith(' ')) break;
    fields.push(line);
  }
  const indent = fields[0]?.match(/^ +/)[0];
  const settings = fields.filter((line) => line.startsWith(`${indent}allow_implicit_invocation:`));
  return settings.length === 1 && /^allow_implicit_invocation:\s+false$/.test(settings[0].trim());
}

// --- Per-skill checks -------------------------------------------------------
for (const name of skills) {
  const skill = readSkill(name);
  const where = `skills/${name}`;
  if (!skill) { err(`${where}: missing SKILL.md`); continue; }
  if (skill.error) { err(`${where}/SKILL.md: ${skill.error}`); continue; }
  const fm = skill.data;
  if (fm.license !== 'MIT') err(`${where}: license must be MIT`);
  if (typeof fm.metadata?.author !== 'string' || !fm.metadata.author.trim()) err(`${where}: metadata.author is required`);

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) err(`${where}: directory name must be kebab-case`);
  if (fm.name !== name) err(`${where}: frontmatter name "${fm.name}" must equal directory name`);
  for (const key of Object.keys(fm)) {
    if (!ALLOWED_KEYS.has(key)) err(`${where}: frontmatter key "${key}" is not allowed (${[...ALLOWED_KEYS].join(', ')})`);
  }

  const desc = fm.description ?? '';
  if (!desc) err(`${where}: description is required`);
  if (desc.length > MAX_DESC) err(`${where}: description is ${desc.length} chars (max ${MAX_DESC})`);
  const userInvoked = fm['disable-model-invocation'] === 'true';
  const codexPolicy = `${where}/agents/openai.yaml`;
  const codexUserInvoked = disablesImplicitInvocation(path.join(ROOT, codexPolicy));
  if (userInvoked && !codexUserInvoked) {
    err(`${codexPolicy}: a user-invoked skill needs policy.allow_implicit_invocation set to false`);
  } else if (codexUserInvoked && !userInvoked) {
    err(`${codexPolicy}: implicit invocation is disabled only on Codex; the skill's invocation policy must match on both hosts`);
  }
  // agentskills.io: say what the skill does AND when to use it.
  if (!userInvoked && desc && !/\bUse (when|whenever|before|at)\b/.test(desc)) {
    err(`${where}: model-invoked description must state when to use it ("Use when ...")`);
  }
  if (!userInvoked && desc && /^Use\b/.test(desc)) {
    err(`${where}: description must start with what the skill does, then say when to use it`);
  }

  if (skill.bytes >= MAX_BYTES) err(`${where}/SKILL.md is ${skill.bytes} bytes (limit < ${MAX_BYTES}); move rarely needed parts to references/`);
  const lines = skill.text.split('\n').length;
  if (lines > WARN_LINES) warn(`${where}/SKILL.md has ${lines} lines (soft limit ${WARN_LINES})`);
  if (!/^# .+/m.test(skill.body)) err(`${where}/SKILL.md: needs a top-level "# Title" heading`);

  if (!fs.existsSync(path.join(TRIGGERS_DIR, `${name}.json`))) {
    err(`${where}: missing evals/triggers/${name}.json`);
  }
}

// --- Files inside skills/ ---------------------------------------------------
const skillFiles = walk(SKILLS_DIR);
for (const file of skillFiles) {
  const base = path.basename(file);
  if (/^test-.*\.md$/.test(base) || base === 'CREATION-LOG.md' || /\.scenario\.md$/.test(base)) {
    err(`${rel(file)}: skill-development material must live under evals/ or tests/, not skills/`);
  }
}

// --- Cross-references and links --------------------------------------------
const mdFiles = [
  ...skillFiles.filter((f) => f.endsWith('.md')),
  path.join(ROOT, 'README.md'),
  path.join(ROOT, 'AGENTS.md'),
].filter((f) => fs.existsSync(f));

for (const file of mdFiles) {
  const text = fs.readFileSync(file, 'utf8');
  for (const m of text.matchAll(/legion:([a-z0-9-]+)/g)) {
    if (!known.has(m[1])) err(`${rel(file)}: reference "legion:${m[1]}" does not match any skill`);
  }
  if (!file.startsWith(SKILLS_DIR)) continue;
  // agentskills.io: bundled files are referenced from the skill's own root;
  // a link into another skill breaks when skills are installed separately.
  const skillRoot = path.join(SKILLS_DIR, path.relative(SKILLS_DIR, file).split(path.sep)[0]);
  const noCode = text.replace(/```[\s\S]*?```/g, '');
  for (const m of noCode.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = m[1].split('#')[0];
    if (!target || /^[a-z]+:/i.test(target)) continue;
    const resolved = path.resolve(path.dirname(file), target);
    if (path.relative(skillRoot, resolved).startsWith('..')) err(`${rel(file)}: link "${m[1]}" leaves the skill root`);
    else if (!fs.existsSync(resolved)) err(`${rel(file)}: broken link "${m[1]}"`);
  }
}

// --- README, trigger files --------------------------------------------------
const readme = fs.existsSync(path.join(ROOT, 'README.md')) ? fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8') : '';
if (!readme) err('README.md is missing');
for (const name of skills) {
  if (readme && !readme.includes(`\`${name}\``)) err(`README.md: skill table does not list \`${name}\``);
}
if (fs.existsSync(TRIGGERS_DIR)) {
  for (const f of fs.readdirSync(TRIGGERS_DIR).filter((f) => f.endsWith('.json'))) {
    const name = f.replace(/\.json$/, '');
    if (!known.has(name)) err(`evals/triggers/${f}: no skill named "${name}"`);
  }
}

// --- Behavioral eval cases (evals/plugin/) ----------------------------------
// `claude plugin eval` reads these; a malformed case fails only when someone
// pays for a run. Names say which skill a case tests. A firing case has a
// tool_used grader on Skill whose input_match matches that skill's call; a
// case named *-stays-quiet-* has one with max: 0. Every model-invoked skill
// needs at least one case of each kind; other cases may grade quality only.
const EVALS_DIR = path.join(ROOT, 'evals', 'plugin');
// Grader types of `claude plugin eval` (Claude Code 2.1.322 case schema).
const GRADER_TYPES = new Set(['llm', 'regex', 'tool_used', 'tool_order', 'file_exists', 'baseline']);
const casePrefixes = [...skills].sort((a, b) => b.length - a.length);
// The Skill tool input a call to legion:<name> produces, for input_match.
const skillCall = (name) => JSON.stringify({ skill: `legion:${name}` });
const cases = { fires: new Set(), quiet: new Set() };
// Every grader that is not a routing grader declares what its result is
// evidence of (scripts/lib/grader-kinds.mjs). Without a declared kind a new
// grader would count as proof that the plugin helps by default.
const { kinds: graderKinds, error: kindsError } = loadGraderKinds();
if (kindsError) err(kindsError);
const gradersSeen = new Map(); // case -> Map(grader name -> is routing)
if (fs.existsSync(EVALS_DIR)) {
  for (const entry of fs.readdirSync(EVALS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === 'results') continue;
    const where = `evals/plugin/${entry.name}`;
    const dir = path.join(EVALS_DIR, entry.name);
    const owner = casePrefixes.find((p) => entry.name.startsWith(`${p}-`));
    if (!owner) err(`${where}: name must start with a skill name`);
    const quiet = entry.name.includes('-stays-quiet-');
    const watched = [owner];

    const promptFile = path.join(dir, 'prompt.md');
    const caseFile = path.join(dir, 'case.yaml');
    if (fs.existsSync(caseFile)) {
      // Read the repo's block-style context mapping. Other case fields can
      // contain CLI-specific arrays or multiline prompts.
      const lines = fs.readFileSync(caseFile, 'utf8').split(/\r?\n/);
      const start = lines.findIndex((line) => /^context:/.test(line));
      if (start >= 0 && !/^context:\s*(?:#.*)?$/.test(lines[start])) {
        err(`${where}/case.yaml: use a block mapping for context`);
      }
      for (const line of start < 0 ? [] : lines.slice(start + 1)) {
        if (/^\s*(?:#.*)?$/.test(line)) continue;
        if (/^\S/.test(line)) break;
        if (!/^\s+scaffold_script\s*:/.test(line)) continue;
        const field = line.match(/^\s+scaffold_script\s*:\s*(?:"([^"]+)"|'([^']+)'|([^\s"'#]+))\s*(?:#.*)?$/);
        if (!field) { err(`${where}/case.yaml: scaffold_script requires a relative file path`); continue; }
        const script = field[1] ?? field[2] ?? field[3];
        const target = path.resolve(dir, script);
        if (path.isAbsolute(script) || !fs.statSync(target, { throwIfNoEntry: false })?.isFile()
          || !fs.realpathSync(target).startsWith(fs.realpathSync(dir) + path.sep)) {
          err(`${where}/case.yaml: scaffold_script "${script}" must name a file inside the case`);
        }
      }
    }
    if (fs.existsSync(promptFile)) {
      const { data, error } = parseFrontmatter(fs.readFileSync(promptFile, 'utf8'));
      if (error) err(`${where}/prompt.md: ${error}`);
      else for (const key of ['description', 'expected_outcome']) if (!data[key]) err(`${where}/prompt.md: frontmatter needs ${key}`);
    } else if (!fs.existsSync(caseFile)) err(`${where}: needs prompt.md or case.yaml`);

    const gradersDir = path.join(dir, 'graders');
    const graders = fs.existsSync(gradersDir) ? fs.readdirSync(gradersDir).filter((f) => f.endsWith('.md')) : [];
    if (!graders.length) { err(`${where}: no graders (graders/*.md)`); continue; }
    let assertsUsed = false, assertsUnused = false;
    for (const g of graders) {
      const { data, body, error } = parseFrontmatter(fs.readFileSync(path.join(gradersDir, g), 'utf8'));
      if (error) { err(`${where}/graders/${g}: ${error}`); continue; }
      if (!GRADER_TYPES.has(data.type)) err(`${where}/graders/${g}: grader type "${data.type}" is not one of ${[...GRADER_TYPES].join(', ')}`);
      const graderName = g.replace(/\.md$/, '');
      const routing = isRoutingGrader(data);
      if (!gradersSeen.has(entry.name)) gradersSeen.set(entry.name, new Map());
      gradersSeen.get(entry.name).set(graderName, routing);
      if (graderKinds && !routing && graderKinds[entry.name]?.[graderName] === undefined) {
        err(`${where}/graders/${g}: no kind in evals/grader-kinds.json (lift: an outcome the plugin should improve; guard: an outcome the baseline reaches too; protocol: Legion's own procedure or format)`);
      }
      // The CLI compiles a regex grader with new RegExp(pattern, flags), the
      // pattern falling back to the body; a pattern that does not compile fails
      // in both arms and looks like a real result. JavaScript has no inline
      // flags such as (?i): they go in `flags:`.
      if (data.type === 'regex') {
        const pattern = data.pattern ?? body.trim();
        const flags = data.flags ?? '';
        if (!pattern) err(`${where}/graders/${g}: regex grader has no pattern`);
        else if (!/^[dgimsuvy]*$/.test(flags)) err(`${where}/graders/${g}: flags "${flags}" are not JavaScript RegExp flags (d g i m s u v y)`);
        else {
          try { new RegExp(pattern, flags); }
          catch (e) { err(`${where}/graders/${g}: pattern does not compile as a JavaScript RegExp (${e.message})${/^\(\?[a-z]+\)/.test(pattern) ? '; move inline flags such as (?i) to flags:' : ''}`); }
        }
      }
      if ((data.type === 'llm' || data.type === 'baseline') && !(data.criteria ?? body.trim())) {
        err(`${where}/graders/${g}: ${data.type} grader has no criteria (the body after the frontmatter)`);
      }
      let match = null;
      if (data.input_match) {
        try { match = new RegExp(data.input_match); }
        catch { err(`${where}/graders/${g}: input_match is not a valid regex`); continue; }
      }
      if (!owner || data.type !== 'tool_used' || data.tool !== 'Skill' || !match) continue;
      if (!watched.every((s) => match.test(skillCall(s)))) continue;
      if (data.max === '0') assertsUnused = true;
      else assertsUsed = true;
    }
    if (quiet && owner && !assertsUnused) {
      err(`${where}: a stays-quiet case needs a tool_used grader on Skill with max: 0 whose input_match matches legion:${owner}`);
    }
    if (assertsUnused && quiet) cases.quiet.add(owner);
    if (assertsUsed && !quiet) cases.fires.add(owner);
  }
}
for (const [caseName, declared] of Object.entries(graderKinds ?? {})) {
  for (const [graderName, kind] of Object.entries(declared ?? {})) {
    const routing = gradersSeen.get(caseName)?.get(graderName);
    if (routing === undefined) err(`evals/grader-kinds.json: ${caseName}/${graderName} names no grader in evals/plugin/`);
    else if (routing) err(`evals/grader-kinds.json: ${caseName}/${graderName}: a tool_used grader on Skill is a routing grader by type; remove its entry`);
    else if (!DECLARED_KINDS.includes(kind)) err(`evals/grader-kinds.json: ${caseName}/${graderName}: kind "${kind}" is not one of ${DECLARED_KINDS.join(', ')}`);
  }
}
for (const name of skills) {
  if (readSkill(name)?.data?.['disable-model-invocation'] === 'true') continue;
  if (!cases.fires.has(name)) err(`${name}: no firing eval case in evals/plugin/ (a case named ${name}-<behavior> with a tool_used grader on Skill that matches legion:${name})`);
  if (!cases.quiet.has(name)) err(`${name}: no stays-quiet eval case in evals/plugin/ (a case named ${name}-stays-quiet-<prompt>)`);
}

// --- Model tiers ------------------------------------------------------------
// A skill names a tier for a dispatch (cheap, standard, session, top), never a
// model: a pinned alias caps every later session at the model that was the
// best one when the line was written. The tier tables map tiers to aliases in
// backticks, which this rule leaves alone.
for (const file of walk(SKILLS_DIR, (f) => f.endsWith('.md'))) {
  fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    const pin = line.match(/model:\s*"[A-Za-z0-9.-]+"/);
    if (pin) err(`${rel(file)}:${i + 1}: pins a model (${pin[0]}); name a tier (cheap, standard, session, top) and let the skill's tier table choose the model`);
  });
}

// --- Manifests and hooks ----------------------------------------------------
function readJson(p) {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8')); }
  catch (e) { err(`${p}: ${e.code === 'ENOENT' ? 'missing' : 'invalid JSON (' + e.message + ')'}`); return null; }
}
const plugin = readJson('.claude-plugin/plugin.json');
const market = readJson('.claude-plugin/marketplace.json');
const codexPlugin = readJson('.codex-plugin/plugin.json');
const codexMarket = readJson('.agents/plugins/marketplace.json');
const pkg = readJson('package.json');
const hooksConfig = readJson('hooks/hooks.json');
const versions = {
  '.claude-plugin/plugin.json': plugin?.version,
  '.claude-plugin/marketplace.json': market?.plugins?.[0]?.version,
  'package.json': pkg?.version,
  '.codex-plugin/plugin.json': codexPlugin?.version,
};
if (new Set(Object.values(versions)).size !== 1) {
  err(`version mismatch: ${Object.entries(versions).map(([k, v]) => `${k}=${v}`).join(', ')}`);
}
if (plugin && market && market.plugins?.[0]?.name !== plugin.name) err('marketplace.json plugin name differs from plugin.json');
if (codexPlugin?.name !== 'legion') err('.codex-plugin/plugin.json: name must be legion');
if (plugin && codexPlugin && plugin.name !== codexPlugin.name) err('Claude and Codex plugin names must match');
if (codexPlugin?.skills !== './skills/') err('.codex-plugin/plugin.json: skills must be ./skills/');
const codexHooks = codexPlugin?.hooks;
if (!codexHooks || typeof codexHooks !== 'object' || Array.isArray(codexHooks) || Object.keys(codexHooks).length) {
  err('.codex-plugin/plugin.json: hooks must be an explicit empty object');
}
if (codexMarket?.name !== 'legion-codex') err('.agents/plugins/marketplace.json: name must be legion-codex');
const entries = codexMarket?.plugins;
if (!Array.isArray(entries) || entries.length !== 1 || entries[0]?.name !== 'legion') {
  err('.agents/plugins/marketplace.json: expected one plugin named legion');
} else {
  const source = entries[0].source;
  if (source?.source !== 'local' || source.path !== './') {
    err('.agents/plugins/marketplace.json: source must point to the local repository root (./)');
  }
}
// Every hook script hooks.json runs must exist and be executable.
const registrations = commandHooks(hooksConfig);
const hookFiles = new Set(registrations.map(({ file }) => file));
const uncovered = new Set(['Read', 'Edit', 'Write', 'Grep', 'Glob', 'Bash']);
for (const { event, matcher, file } of registrations) {
  if (event !== 'PreToolUse' || file !== 'hooks/guard') continue;
  if (matcher === undefined || matcher === '' || matcher === '*') { uncovered.clear(); continue; }
  if (typeof matcher !== 'string') { err('hooks/hooks.json: invalid PreToolUse matcher type'); continue; }
  try {
    const pattern = new RegExp(`^(?:${matcher})$`);
    for (const tool of uncovered) if (pattern.test(tool)) uncovered.delete(tool);
  } catch { err(`hooks/hooks.json: invalid PreToolUse matcher "${matcher}"`); }
}
if (uncovered.size) err(`hooks/hooks.json: PreToolUse guard missing for ${[...uncovered].join(', ')}`);
if (!hookFiles.size) err('hooks/hooks.json registers no hook under ${CLAUDE_PLUGIN_ROOT}/hooks/');
for (const name of hookFiles) {
  const hook = path.join(ROOT, name);
  if (!fs.existsSync(hook)) err(`${name} is missing`);
  else if (!(fs.statSync(hook).mode & 0o111)) err(`${name} is not executable (chmod +x)`);
}

// --- Version bump -----------------------------------------------------------
// Installed plugin caches are keyed by version, so a change to what ships
// without a bump never reaches users. Compare against the latest v* tag; skip
// (with a note) when git, tags, or the tag's history are not available locally;
// in CI (CI set) that is an error, because CI checks out full history and tags
// and a skip there would let an unbumped change through unnoticed.
const SHIPPED = ['skills', 'hooks', '.claude-plugin', '.codex-plugin', '.agents/plugins/marketplace.json'];
const parseVer = (v) => (/^\d+\.\d+\.\d+$/.test(v ?? '') ? v.split('.').map(Number) : null);
const cmpVer = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
const git = (...args) => {
  const res = spawnSync('git', args, { cwd: ROOT, encoding: 'utf8' });
  return res.error || res.status !== 0 ? null : res.stdout;
};
const skipBump = (why) => (process.env.CI
  ? err(`version-bump check cannot run in CI: ${why}`)
  : notes.push(`version-bump check skipped: ${why}`));
if (git('rev-parse', '--show-cdup') === null) skipBump('not a git checkout');
else if (git('rev-parse', '--show-cdup').trim() !== '') skipBump('not at the root of a git checkout');
else {
  const tag = (git('tag', '--list', 'v*') ?? '').split('\n')
    .filter((t) => parseVer(t.slice(1)))
    .sort((a, b) => cmpVer(parseVer(a.slice(1)), parseVer(b.slice(1))))
    .pop();
  const current = parseVer(pkg?.version);
  if (!tag) skipBump('no v* tags (fetch them: git fetch --tags)');
  else if (!current) skipBump(`package.json version "${pkg?.version}" is not x.y.z`);
  else {
    const changed = git('diff', '--name-only', tag, '--', ...SHIPPED);
    const untracked = git('ls-files', '--others', '--exclude-standard', '--', ...SHIPPED);
    if (changed === null || untracked === null) skipBump(`cannot diff against ${tag} (shallow clone?)`);
    else {
      const files = [...changed.split('\n'), ...untracked.split('\n')].filter(Boolean);
      if (files.length && cmpVer(current, parseVer(tag.slice(1))) <= 0) {
        err(`${files.length} file(s) under ${SHIPPED.join(', ')} changed since ${tag} (e.g. ${files[0]}) but package.json is still ${pkg.version}; bump the version above ${tag.slice(1)} in ${Object.keys(versions).join(', ')}`);
      }
    }
  }
}

// --- CI workflows -----------------------------------------------------------
// Least privilege: a read-only token unless a job asks for more, and actions
// pinned to a commit SHA (a moved tag can ship new code into CI).
const workflowsDir = path.join(ROOT, '.github', 'workflows');
if (fs.existsSync(workflowsDir)) {
  for (const f of fs.readdirSync(workflowsDir).filter((f) => /\.ya?ml$/.test(f))) {
    const text = fs.readFileSync(path.join(workflowsDir, f), 'utf8');
    if (!/^permissions:/m.test(text)) err(`.github/workflows/${f}: no top-level permissions block`);
    for (const m of text.matchAll(/uses:\s*([^\s#]+)/g)) {
      if (!/@[0-9a-f]{40}$/.test(m[1])) err(`.github/workflows/${f}: ${m[1]} is not pinned to a commit SHA`);
    }
  }
}

// --- Report -----------------------------------------------------------------
for (const n of notes) console.log(`NOTE  ${n}`);
for (const w of warnings) console.log(`WARN  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
console.log(`validate: ${skills.length} skills, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
