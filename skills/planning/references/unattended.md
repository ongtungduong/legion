# Unattended plans

Read when the user asked for a plan that an agent runs without them: "run it
overnight", "unattended", "AFK", "while I'm away", "no questions after
approval". The person takes part up to approval; after it, nobody answers a
question, confirms a step, or reviews a checkpoint. So every decision a
person would make during the run is made before approval and written into
the plan. A plan the user did not ask to run unattended does not use these
rules: a person who is present is cheaper to ask than a rule is to write.

## Contents

- What changes in the plan
- Stop rules
- Hand-off
- Self-review lines
- Gotchas

## What changes in the plan

| Part | In an unattended plan | Why |
|---|---|---|
| Header | `**Run:** unattended`, and the run log: the ledger `.legion/runs/<topic>/ledger.md` that `legion:orchestrating` keeps | The doer must know no one will answer, and where to leave what happened; one file, so the run's state never splits in two |
| Size | Even a small plan keeps Global constraints (for the stop rules), Assumptions, and `After the run` | Those are where the doer looks when something goes wrong |
| Checks (step 2) | For each task, name the check the doer runs itself. A task with no such check gets an earlier task that builds one, when that can run unattended; otherwise it moves to `After the run` | Without a check that exposes a poor result, the doer reports done on work nobody verified |
| Done when | A command or check the doer runs, with its expected result. A review or sign-off does not qualify. Outside software, a check on the result qualifies: the file exists, has the required sections, the totals match | No one is there to accept the result |
| Irreversible steps (step 5) | The point to confirm becomes a gate: the go signal that must be observed, the action authorized in advance, and the way back. Each is authorized by the user at hand-off; one not authorized moves to `After the run`, and the doer stops at the reversible part | An agent crossing an irreversible step on a bad signal is the most expensive way an unattended run fails |
| Checkpoints | Automated gates: the end-to-end check runs, and a failure follows the stop rules. No checkpoint waits for a review | A checkpoint that waits for a person ends the run there |
| Assumptions | Each names the signal that shows it is broken, and the tasks that rest on it | The doer cannot ask whether an assumption still holds; it can only watch for the signal |
| `After the run` | The work only a person can do, in order, each with the task it follows | It is the hand-back: what the person picks up when they return |

## Stop rules

Copy these into Global constraints:

- A task that still fails its Done check after the escalation order of
  `legion:orchestrating` (one corrected retry inline, or verification, effort and
  tier escalation for delegated work), whose assumption signal fires, or that is too big for one
  context is **parked**: write the reason to the run log, park every task
  that depends on it, and keep running the tasks that do not. That
  escalation is the retry budget: past it, another attempt rarely succeeds
  and only spends the night.
- The doer does not replan, split a task, or widen its Scope. Each of those
  is a decision the user did not approve.
- The run ends when no task is left to start (every task done or parked).
  Append to the run log what was done, what was parked and why, and the
  `After the run` items.
- Only the agent that runs the plan (the lead, when subagents carry tasks)
  writes the run log, so parallel tasks never write it at once.

## Hand-off

An unattended plan is approved with no question pending. Every open fact
from step 2 and every pre-mortem question is answered now, or the tasks that
depend on it move to `After the run`. So does every `Ask first` item in the
source's Boundaries: settle it now (it becomes Always, Never, or a gate the
user authorizes), or its tasks move to `After the run`; left as is, it is a
question the doer will want to ask at night. Ask which irreversible steps
the user authorizes in one multi-select question, or as lettered options
in text when the host lacks multi-select.

After approval, say how the run starts: in a fresh session, load
`legion:orchestrating` and supply the approved plan's path.
On Claude Code, call the Skill tool with that name. On Codex, read and
follow its installed `SKILL.md` at the location the session lists. Use a
permission mode that lets the tools the tasks need run without a prompt. A
permission prompt is a question too: the first one stalls the run until
morning.

## Self-review lines

- [ ] every Done line is a check the doer runs, with its expected result;
- [ ] every irreversible step is authorized at hand-off or in `After the run`;
- [ ] every assumption names its signal and the tasks that rest on it.

## Gotchas

- "Ask the user if unsure" in a task is a stall in an unattended run. Settle
  it now or move the task to `After the run`.
- A parked task is not a failure of the run: the run fails when the doer
  builds on a task it should have parked.
