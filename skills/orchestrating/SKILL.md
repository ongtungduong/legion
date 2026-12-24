---
name: orchestrating
description: >-
  Coordinates execution of an approved plan or independent pieces of work.
  Use when asked to run dependent tasks, coordinate work inline, fan out
  research, merge results or verify a combined outcome, even without subagents.
  Decide what runs sequentially or in parallel, track dependencies and check
  each result before using it. Also use for "use subagents", "dispatch agents
  in parallel", "delegate the document review", choosing a model or effort
  per task (Haiku vs Sonnet vs Opus vs Fable on Claude), defining project
  subagents, or cutting the cost of a multi-model agent pipeline. Skip a
  single self-contained task or a plain question about how subagents work.
license: MIT
metadata:
  author: ongtungduong
---

# Orchestrating

Keep the agreed tasks and their completion checks. Choose how to run them
and verify that the pieces work together. If the user only wants a breakdown
or dependency order, use `legion:planning` and stop before execution.

## Workflow

1. **Check constraints.** Run work yourself unless delegation is permitted,
   available and worth the cost of briefing and checking another agent.
   For inline work, skip steps 3–5 and use step 6 to schedule your own work.
   If an independent check is required but unavailable, report it as
   unverified. Checking your own work against sources is a self-check.
   A loaded skill that defines its own roles and tiers (such as
   the full security audit in `legion:operating`) governs its own subagents; this skill fills
   only what it leaves open.

2. **Take the pieces, then decide what to delegate.**
   - **From a plan**: when an approved plan exists (from `legion:planning`
     or the user), its tasks are the pieces. Do not re-split them: read each
     task's Inputs, Scope, Depends on, Parallel with, and Done when, and
     run ready tasks as step 6 says. For a preview, show parallel groups
     and dependencies without starting work. Flag missing inputs or
     conflicting criteria without rewriting the agreed checks.
     A task too big for one subagent context goes back to the plan as a
     split, with the user told, rather than being split silently here; in
     a plan marked `Run: unattended`, it is parked per the plan's stop
     rules instead, since no one is there to approve the split.
   - **Without a plan**: multi-step work whose order is not obvious (several
     deliverables, shared decisions, irreversible steps) gets a plan first:
     load `legion:planning`. On Claude Code, call the Skill tool with
     that name. On Codex, read and follow its installed `SKILL.md` at the
     location the session lists. A plain fan-out (read many
     sources for a digest, apply one check to many items, independent
     pieces with no order) is split here, by source or item.

   Then decide each piece by the shape of its work. The default is to do
   it yourself: one agent with good tools beats a team on most work, and a
   team spends several times the tokens per success. Delegate only where
   the shape says it pays:

   | Shape of the work | Run it | Why |
   |---|---|---|
   | Independent pieces, or reading that dwarfs the answer (research, a digest, one check over many items) | Delegated, in parallel | Decomposable work is where teams win, and the main context keeps only the digest |
   | Bigger than your remaining context | Delegated, one piece per window | Isolation is the only way it fits |
   | A check whose miss is expensive (security, a release gate) | 2 or 3 independent checkers on the same scope (voting) | Independent attempts catch what one misses; act on the union, verifying each finding |
   | A sequence where each step depends on the state the last one left (a rename chain, a constrained schedule, one bug) | One agent, in order | Split sequential work loses: every multi-agent setup scored worse on sequential planning |
   | Many tools against one shared state (one codebase, one environment, one document), including one change spread over several files | One agent | Coordination overhead grows with the number of tools, and hand-offs lose the state; disjoint files do not make one change independent |
   | Work you already do reliably in this context | Yourself | Once one agent mostly succeeds, more agents add errors faster than they add answers |
   | Failures that may share an unknown cause | Yourself, together first | Split, the shared cause is seen by no one |

   A piece that fails alone is not a reason to add agents: fix its brief,
   its tools, or its check first (step 8). The evidence behind each row,
   with its limits, is in [references/evidence.md](references/evidence.md);
   read it when the user questions a split or a row does not fit.

3. **Assign each piece by the cost of a wrong answer.** Name its tier in the
   brief and resolve it against models available for delegation in this session.
   Use the least costly capable model for `cheap`, a capable everyday model
   for `standard`, the current model for `session`, and the most capable
   available for `top`. A verdict the user relies on requires at least the
   current session's capability. When only inheritance is available, use the
   inherited model for tiers it can satisfy. Report any unmet requirement.
   On Claude Code, read [references/models.md](references/models.md) for
   the Agent tool's tier mappings when choosing a model.

   | Piece | Tier | Why |
   |---|---|---|
   | Find files, run commands, read logs, extract or classify at volume | `cheap` | A wrong answer is cheap to spot |
   | Well-defined, repeated work: review, investigation, drafting, the workers of a bulk fan-out | `standard` | Repeated, well-scoped tasks rarely need a bigger model |
   | Edits, judgment calls, anything the main work builds on | `session`, or do it yourself | A misread here sends everything after it the wrong way |
   | A verdict the user relies on: final review, independent verification | `top` | A checker weaker than the work it checks is a formality |

   Small models do well on checkable, high-volume work and worse on long
   agentic loops: a task of many steps from a prose description takes
   `standard` at least, since a cheap model that needs three times the
   turns costs more. A clear spec alone does not make a task small: a
   migration or performance change with a clear spec still needs the
   main model.

4. **Set effort only where it pays.** Leave each subagent at its model's
   default effort, except when outcomes can be checked automatically (a
   test, a build, a validator, a schema): if the host offers effort control,
   dispatch at `low` and re-run only failures at `high`, or the nearest
   supported settings. Otherwise keep the host default.

5. **Write each brief** from [assets/brief-template.md](assets/brief-template.md)
   when you dispatch a piece. Start a fresh child with history inheritance
   off (on Codex, `fork_turns: "none"` when exposed). If the host cannot
   start a fresh context, use the fallback in step 1. The brief carries:
   - one line on the goal and where this piece fits;
   - the scope: what it may read and change, and what it must leave alone
     ("read-only" when it is);
   - inputs as pointers (paths, URLs, commit ranges), not pasted content,
     and exact values (names, numbers, signatures) verbatim;
   - how it checks its own result before reporting (the test, build, or
     script to run), when one exists;
   - when it is done, and when to stop instead: a missing input or an
     ambiguity returns BLOCKED with the question, so the worker can stop
     when it needs a decision;
   - absolute paths, so a worker that changes directory cannot misread
     them;
   - the return contract: a status, the answer in a few lines with
     `file:line` or source for each claim, and anything long written to a
     file whose path it returns.

   No session history, no summaries of earlier pieces it does not need,
   and no instruction to start subagents of its own.

6. **Run ready tasks.** Start a task only when its inputs are verified.
   Keep changes to shared state in sequence. Run independent work concurrently
   where practical, using tools directly or dispatching within capacity. Pass
   verified inputs to dependent tasks by reference. If an input fails, hold
   its dependents and continue unrelated work. Two
   writers never share files: give each its own worktree or a disjoint set
   of files, and merge in one place. On Claude Code the Agent tool offers
   `isolation: "worktree"`. Do other ready work while waiting for results.

7. **Verify before you use a result.** You are the only gate: results
   merged unchecked compound each other's errors, while a central check
   before merging contains them. Check each against its Done when and the
   goal, not only that it builds or reads well. A summary is a claim. Check it with
   the cheapest evidence that would expose it: open the cited `file:line`,
   re-run the test or build, spot-check a sample of extractions, compare
   pieces for conflicts. Check a `cheap` result before acting on it when
   acting is costly: a misread search result sends the main model to the
   wrong file. After merging, run the whole check once (the full suite,
   the build, the end-to-end read), since pieces that pass alone can fail
   together.

8. **Recover failed work.** For inline work, correct the failed step and
   recheck it before resuming its dependents. For delegated work, escalate
   only the failed piece in this order:
   1. give it a way to verify its own work (a test, a build, a script that
      calls the endpoint);
   2. raise effort one level if the host supports it;
   3. move to the next available tier, starting at a lower effort than the
      smaller model used.

   Effort does not add knowledge or skill the model lacks; past `high`,
   one more level can cost as much as the next model up. To fix a piece,
   resume the agent that did it if the host supports follow-ups. To check
   a piece, start a fresh one, since the author cannot check itself.

9. **Keep state outside your context on long runs.** With more than a
   handful of pieces, keep a ledger in `.legion/runs/<topic>/ledger.md`:
   each piece, its status, and its result's path. A plan marked `Run:
   unattended` always gets one, and it is that plan's run log: parked
   pieces with their reason, then the end-of-run summary. Your memory of what was
   dispatched does not survive compaction; a controller without a ledger
   re-dispatches finished work, the most expensive failure there is.

When the user is designing a setup rather than dispatching in this session
(an application or API pipeline, agent definitions for a project, which
model a step should use), read [references/patterns.md](references/patterns.md)
for patterns and how to measure a setup. Its configuration examples target
Claude. For a Claude deployment, read [references/models.md](references/models.md)
for prices, effort defaults, and compatibility. For another host, use its
available model list and current provider documentation.

## Gotchas

- **Check which model the child actually receives.** On Claude Code, an
  omitted `model` inherits the session model. Its built-in `Explore`
  subagent also runs on the session model.
- **Everything a subagent returns stays in your context** and is re-read on
  every later turn. A contract of a status plus a few lines, with long
  output in a file, keeps the main context for decisions.
- **Parallel writers on one tree conflict**, and the conflict often shows
  only when the merged result is checked. Isolate them or run them in
  sequence.
- **Depth is one.** Subagents cannot start subagents in Claude Code, and a
  coordinator agent that only decides which agent to call adds a
  paraphrasing hop and its cost without adding a decision. The main
  session orchestrates.
- **Do not pre-judge a checker.** A brief for a reviewer or verifier that
  says "do not flag X" or "this is at most minor" turns the check into a
  formality. Let it raise the finding and decide it yourself.
- **Subagents report; they do not debate.** When pieces must challenge
  each other (competing hypotheses for one failure), independent reports
  never meet. Compare them yourself, or, where the harness offers agent
  teams whose members message each other, use those.
- **A review-and-fix loop needs clear criteria and a cap.** A fresh checker
  against stated criteria with the author fixing pays only when a round
  measurably improves the result; stop after two rounds or when a round
  finds nothing new, and decide the end yourself. Agents left to judge
  their own termination loop or stop early.
- **Simple routing belongs in code.** When the rule is "one model per step
  type", a lookup picks the model; asking a model to pick adds a call and
  a way to be wrong.
- **A model switch mid-conversation is not free.** The prompt cache belongs
  to the model that wrote it, so the first turn on a new model pays to
  cache the whole conversation, and a move down a tier loses the earlier
  reasoning. Switch at a natural break, after compaction or with a short
  written plan in a fresh session.

## Output format

Before dispatching three or more subagents, or when the user asks for the
plan, show the split. For an independent review, identify the fresh
reviewer and its tier so the user can check independence and capability:

```markdown
| # | Piece | Tier (model) | Effort | Runs | Returns | Checked by |
|---|---|---|---|---|---|---|
| 1 | <scope> | cheap (<alias>) | default | parallel A | <contract> | <evidence> |

Not delegated: <what you do yourself, and why>
```

After the run, report each piece's result as verified (with the evidence)
or unverified (with what is missing), then the merged check's outcome.
