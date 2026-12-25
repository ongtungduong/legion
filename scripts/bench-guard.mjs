// Synthetic inputs only. Measure end-to-end process time, including Bash startup.
import { spawnSync } from 'node:child_process';
import { ROOT } from './lib/skills.mjs';

for (const [name, command] of [
  ['simple', 'npm test'],
  ['quoted', "rg 'test' src"],
  ['heredoc', "cat <<'DOC'\n" + 'a'.repeat(8000) + '\nDOC'],
  ['many arguments', 'echo ' + "'a' ".repeat(1000)],
]) {
  const input = JSON.stringify({tool_name:'Bash', tool_input:{command}});
  const samples = [];
  for (let i = 0; i < 20; i++) {
    const start = performance.now();
    const run = spawnSync('bash', ['hooks/guard'], {cwd:ROOT, input, encoding:'utf8',
      env:{...process.env, LEGION_GUARD:'on'}, timeout:10000});
    assertSilent(run);
    samples.push(performance.now() - start);
  }
  samples.sort((a,b) => a-b);
  console.log(name, ...[50,95,100].map(p => 'p' + p + '=' + samples[Math.ceil(p * samples.length / 100)-1].toFixed(1) + 'ms'));
}

function assertSilent(run) {
  if (run.status !== 0 || run.stdout || run.stderr) throw run.error ?? new Error(run.stderr || run.stdout || 'guard failed');
}
