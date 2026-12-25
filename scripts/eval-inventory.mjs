// Inventory the checkout used for a run. No trace data or absolute paths.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, listSkills, walk, rel } from './lib/skills.mjs';

const read = file => fs.readFileSync(path.join(ROOT, file));
const hash = files => {
  const digest = createHash('sha256');
  for (const file of files.sort()) {
    const content = read(file);
    digest.update(JSON.stringify([file, content.length])).update(content);
  }
  return digest.digest('hex');
};
const files = dir => walk(path.join(ROOT, dir), () => true).map(rel);
const cases = fs.readdirSync(path.join(ROOT, 'evals/plugin'), {withFileTypes:true})
  .filter(d => d.isDirectory() && d.name !== 'results').map(d => d.name);
const inputs = cases.flatMap(name => files('evals/plugin/' + name));
const graders = inputs.filter(f => f.includes('/graders/'));
const git = (...args) => execFileSync('git', args, {cwd: ROOT, encoding:'utf8'}).trim();
console.log(JSON.stringify({
  version: JSON.parse(read('package.json')).version,
  commit: git('rev-parse','HEAD'),
  dirty: Boolean(git('status','--porcelain')),
  skills: listSkills().length,
  cases: cases.length,
  fixtures: inputs.filter(f => f.endsWith('/fixture.sh')).length,
  graders: graders.length,
  pluginSha256: hash([...files('skills'), ...files('hooks'), '.claude-plugin/plugin.json', '.codex-plugin/plugin.json']),
  inputsSha256: hash(inputs.filter(f => !f.includes('/graders/'))),
  gradersSha256: hash([...graders, 'evals/grader-kinds.json']),
}, null, 2));
