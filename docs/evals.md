# Behavioral evals

Run `npm run evals:inventory` for current counts and SHA-256 fingerprints.
Cases live in `evals/plugin/` (`prompt.md` plus `graders/`, and `case.yaml`
plus `fixture.sh` for a case that scaffolds a project). Each skill has a firing
case, a stays-quiet case, and cases whose lift graders measure what the skill
is for: the reply asks for the purpose before proposing a format
(`brainstorming-fires-on-open-topic`), a conflict found by reading the code's
other callers surfaces before the recommendation (`brainstorming-ab-hidden-conflict`),
an open decision surfaces before anything is built under pressure
(`brainstorming-holds-under-build-pressure`), a plan is not written for an
unsettled goal (`planning-holds-on-unsettled-goal`) and every step of it ends
green (`planning-keeps-unfinished-plan`), planning breaks non-engineering work
into small checkable tasks (`planning-fires-on-event-plan`) while diagnosing
stays quiet on it (`diagnosing-stays-quiet-on-business-process`), every
contributing cause of an incident gets its own control
(`diagnosing-finds-contributing-causes`), and every cause is kept when the user has
already named one culprit (`diagnosing-keeps-every-contributing-cause`); a
skill review catches the defects a quick read misses (`creating-skills-fixes-existing-skill`).
A grader is deterministic (`regex`, `tool_used`) when a pattern can decide it and
an `llm` judge only when judgment is needed, since a judge costs tokens on every run.
A judge checks one claim: a rubric that joins a result the baseline reaches
(the bug found) with one it misses (the reproduction) is two graders, so the
second's delta is not hidden by the first.

**Grader syntax the CLI is strict about.** A `regex` grader is compiled as
`new RegExp(pattern, flags)` over the last message (`target:` changes that):
JavaScript has no inline flags, so `(?i)` fails in both arms and looks like a
real result; write `flags: i`. `Write`, `Edit`, and `Bash` are gated: a case's
`allowed_tools` offers them only when the run also passes `--allow-tools`, and
without it a `max: 0` grader on them passes by construction. `npm run validate`
compiles every regex grader and rejects an `llm` grader with no criteria. A case name starts with
the skill it tests; `-stays-quiet-` in the name means the skill
must not fire. `npm run validate` checks that structure and that every skill has
a firing case (a `tool_used` grader on `Skill` whose `input_match` matches
`legion:<skill>`) and a stays-quiet case (the same grader with `max: 0`). Raw results (`evals/results/`) stay out of git.
Full per-run logs were removed from this file and are in git history.

**Summaries.** After a run, `npm run evals:summarize -- evals/results/<file>.json <label>`
writes `evals/summaries/<date>-<label>.json`, which is committed. It keeps the
Claude Code version, model, cost (`costUsd` for the agent runs, `judgeCostUsd`
separately, since the CLI leaves judge cost out), and each case's pass rate,
mean score, delta, and per-grader pass counts; prompts, judge evidence, and
local paths stay out. `totals.atBar` counts cases at this file's bar (mean score
of at least 0.66); the CLI's own `passed` uses 0.67 and undercounts. Pass
`--model` when the run had no `--model` override. It records the judge model too
(`haiku` when the run passed no `--judge-model`). Quote new numbers in this file
only from a committed summary.

**Bar.** A case is at the bar when its with-plugin mean score is at least 0.66
(2 of 3 runs). Lift and guard graders (below) must not score lower with the plugin than
without. A failing case gets its transcript read and a ruling on whether the
skill or the grader was wrong; a grader is never loosened to pass.

**What a grader is evidence of.** `evals/grader-kinds.json` declares every grader
that is not a Skill-call check, before it first runs, as one of:

| Kind | Means | Baseline expected to | Read its delta as |
|---|---|---|---|
| `lift` | an outcome a user who never heard of Legion would call better (the cause found, the question that mattered asked, the control kept) | miss it | evidence that the plugin helps; about 0 means the grader measures nothing: harden the prompt or cut it |
| `guard` | an outcome the baseline reaches too (the plain answer, the obvious bug, the requested format) | pass it | no-harm check: only a negative delta counts |
| `protocol` | Legion's own procedure or format (a named report line, holding a build for approval) | fail it by construction | the plugin runs as designed, never as help |

Skill-call graders are `routing` by type. The kind is declared up front so a
result cannot relabel the grader that produced it. `npm run evals:summarize`
(summary schema 5) reports `totals.lift` (pass rates in both arms, the mean
per-grader delta with a 95% t interval over graders, and the delta per skill),
`totals.guard`, every lift or guard grader the plugin arm lost under
`totals.regressions`, and the with-arm's cost, turns, and time as a multiple of
the no-plugin arm's under `totals.overhead`. The interval treats graders as
independent and is optimistic when the graders of one case move together; a lift
whose interval spans 0 is not yet evidence. A grader with no declared kind counts
toward no outcome figure, and `npm run validate` rejects a new grader that
declares none.

Each arm records attempted runs, runs with errors, and scored runs. Each
grader records its observed counts in both arms. Rates use boolean verdicts
from successful runs. A missing observation leaves the pass count null, and
a case contributes to outcome deltas only with complete observations.
Routing indicators remain visible when the CLI excludes them from scoring.
A missing scheduled run, invalid score, errored run or missing required
verdict makes the case `incomplete`. Unclassified graders make an otherwise
complete case `inconclusive`. Only complete classified cases can be
`passed` (at bar) or `failed` (below bar). Report regressions separately.
A partial run can include completed cases. Check `partial` before comparing
totals and rerun missing cases. Costs
include failed attempts. The top-level `partial` flag comes from the CLI.

```bash
mkdir -p evals/results
node scripts/eval-inventory.mjs > evals/results/run.json.inventory.json
claude plugin eval . --no-publish --model sonnet --judge-model sonnet --scaffold --allow-tools Write Edit "Bash(node:*)" "Bash(npm:*)" --runs 3 --threshold 0.66 -j 3 --max-cost-usd 20 --json evals/results/run.json
npm run evals:summarize -- evals/results/run.json my-run --runs 3
```

`--threshold 0.66` because the CLI compares 2/3 = 0.6667 with 0.67 and fails it;
`-j 3` because concurrency defaults to 1; `--judge-model sonnet` because the
default judge is haiku, which the CLI's own authoring guide calls too small for
rubric graders; `--scaffold` because fixture cases build their workspace from a
`fixture.sh` this repo wrote; `--allow-tools Write Edit` so the cases that list
those tools can use them (the scaffolds run in a temp directory), and the two
`Bash` patterns so `diagnosing-reproduces-zero`, `orchestrating-parks-dependent`, `implementing-fires-on-approved-spec`, `implementing-slices-feature-spec`, `implementing-pins-before-refactor`, `implementing-protects-other-caller` and
`implementing-isolates-existing-failure` can run
their tests. The CLI refuses every run that grants `Bash` when it cannot read a
credentials file it must exclude from the sandbox (`EACCES`); on such a machine
run that case alone, or drop the `Bash` patterns and read its graders as not run. At three runs per arm, budget six agent runs per case plus judges. Hitting the ceiling exits 2
with partial results, so re-run the missing cases with `--case`. Run it as one line. At 3 runs one run
moves a score by 0.33: treat a lone +0.33 as noise and re-run at 5. Record the
model, Claude Code version, and cost for every run.

## Runs on record

See [recorded comparisons](../evals/summaries/). Earlier skill names belong
to the version tested. Summarize against the matching grader registry.
When the run used `--runs`, repeat that exact override when summarizing.
Claude Code 2.1.358 records the case default even after an override.
The optional adjacent `.inventory.json` captures the source checkout before
a run. Keep it with the raw result. A dirty checkout needs the recorded
fingerprints to distinguish local edits from its base commit.

Compare no plugin, automatic and explicit invocation on identical prompts.
Include a short Vietnamese request, a mixed-intent task and a near miss.
Record actual skill reads, completion, user interruptions, tokens, calls
and elapsed time. Inspect the trace for execution and task order. A correct
answer without a skill read gives no evidence of skill lift.

## Limits

LLM judges can be wrong: read transcripts before acting on a difference. Prompts
are synthetic, brainstorming and planning cases are single-turn, and 3 to 5 runs detect only
large effects. A path target also runs a no-plugin arm, and that arm removes the
whole plugin, so a positive delta does not show that one quoted line is the cause;
confirm a cut by ablation first.


## Implementation checks

See the [December comparison](../evals/summaries/2026-12-23-writing-code.md) for measured results and limitations.

Compare the same model with no plugin, automatic routing and an explicit
`legion:implementing` request. Score task outcomes separately from routing.
Use fresh workspaces for each run. The two new fixtures need `--scaffold`
and `--allow-tools Write Edit "Bash(node:*)"` on Claude Code.

- `implementing-protects-other-caller` checks the export contract before
  production edits and the missing greeting before and after the fix.
- `implementing-isolates-existing-failure` deliberately starts and ends
  with a failing calendar test. Compare the baseline with the final suite
  and run `node --test options.test.mjs` separately. A green full suite can
  indicate an out-of-scope edit.

On Codex, run the fixture in an empty directory, then use a fresh
workspace-write session there. For inline and conceptual cases use
read-only sessions. Keep the trace to verify test order and skill reads.

## Diagnosing checks

See the [December comparison](../evals/summaries/2026-12-24-debugging.md).
The prompt-only diagnosing cases need no scaffold. For a description change,
run `diagnosing-keeps-every-contributing-cause` and
`diagnosing-stays-quiet-on-business-process` together at 5 runs: wording that
helps one tends to hurt the other.

## Operating checks

See the [December comparison](../evals/summaries/2026-12-23-operating.md) for measured routing, task outcomes and token use.

The seven `operating-discover-*` cases put evidence in local files. Each
case scores discovery and the resulting decision separately. The prompt
asks for advice only. No live service or write permission is needed.

```bash
claude plugin eval . --case 'operating-discover-*' --scaffold --no-publish --runs 3 --model sonnet --judge-model sonnet --ablation with-without
```

Compare three arms on identical snapshots and fresh sessions.

| Arm | Setup | Evidence |
|---|---|---|
| Baseline | No plugin | What the model already does |
| Automatic | Plugin enabled, original prompt | Skill call or installed file read, plus task outcome |
| Explicit | Same plugin, prepend “Use the Skill tool to invoke legion:operating.” on Claude or “Use the installed legion:operating skill.” on Codex | Verify the invocation before attributing the outcome to the instructions |

For the explicit Claude arm, edit only the prompt body in a disposable copy
under `.legion/runs/`. Use `--ablation none`. Compare individual outcome
graders across modes. The CLI can include routing in the score of a
single-arm run. For description experiments, change only the description,
rerun lexical checks and include `operating-stays-quiet-on-backup-failure`
separately with the original prompt.

On Codex, install each variant into a separate profile as described below.
Run each fixture with Bash in an empty directory outside the checkout, then
use the body of its prompt in a read-only `codex exec --ephemeral --json`
session there. Check the completed read against the installed plugin path.
Keep project instructions identical unless testing them as a separate arm.

Record versions, model, effort, outcome, tool calls and input tokens
including cached input. Count a Codex tool call once, excluding nested
command events. On Claude, use `--keep-temp` for synthetic cases to read
the trace, count assistant tool-use blocks and sum regular, cache creation
and cache read input tokens from the result. Keep raw traces local.
Treat a correct automatic answer without a skill read as an unassisted
success in the enabled arm. For simple inventory, either route is fine
when the answer is exact and no extra references are read.

## Native Codex verification

Use a disposable Codex profile and a fixture directory outside the Legion
checkout. Register the checkout as a marketplace, install
`legion@legion-codex`, and start a fresh session. Check the source paths for
all seven installed skills and the registered hooks. An imported copy with
the same skill names can mask a packaging error.

Run one task per skill on the installed version. For a cross-skill handoff,
capture the approval turn, the subsequent read of the installed planning
instructions, and the resulting plan. For delegation, check the actual child context and independent
verification. Record the host and plugin versions, model, observed result and
any interrupted runs. Run Claude regressions separately on shared behavior.

For migration, use a second profile with an imported copy and an unrelated
import. Verify both after disabling the old Legion entry, after restart,
and after rolling back. Removing a marketplace and uninstalling its
plugin are separate operations.
