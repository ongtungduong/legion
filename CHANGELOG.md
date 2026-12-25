# Changelog

## 5.1.0 - 2026-12-25

- Keep incomplete eval cases out of the pass count and outcome deltas. Capture the expected run count, source fingerprints and grading status.
- Add executable diagnosis and dependency fixtures. Separate approved implementation from requests still awaiting a decision.
- Handle key globs, exclusions, relative dependency scans and echoed filenames in the Claude guard. Add a local latency benchmark.
- Shorten diagnosis, planning, brainstorming and delegation instructions. Keep evidence, approval and unattended recovery checks proportional to the work.

## 5.0.0 - 2026-12-24

- Rename `debugging` to `diagnosing`, `writing-code` to `implementing`, and `orchestrating-subagents` to `orchestrating`. Update explicit calls and upstream check arguments.
- Separate root cause analysis, implementation and operational changes. Keep security review in `operating`.
- Coordinate approved tasks inline or with subagents and verify inputs before dependent work starts.

## 4.3.0 - 2026-12-24

- `debugging` chooses its path by intent, checks that the loop observes the failing target, and hands non-trivial fixes to `legion:writing-code`.
- Move Sentry guidance and the lens table out of the `debugging` workflow into `references/providers.md` and `references/lenses.md`. The provider guide reuses the reviewed operating sources; `npm run check:upstream -- debugging` compares them.
- `debugging` has a shorter description that also fires when the user asks to confirm a culprit they already named.
- `writing-code` runs checks the way the project's gate does.
- Record a debugging comparison of 4.2.1 and 4.3.0 on Claude Code.

## 4.2.1 - 2026-12-23

- Shorten the writing-code workflow and load specialized guidance on demand.
- Track four optional sources and add fixtures for shared callers and pre-existing failures.

## 4.2.0 - 2026-12-23

- Rename `legion:coding` to `legion:writing-code`. Update explicit calls to use the new name.
- Remove `legion:optimizing-prompts`.
- Move the bundled Cloudflare security audit from `legion:auditing-security` into `legion:operating`. Use the new name for explicit calls.
- Add `operating` for maintenance of live systems with optional first-party skills from 25 collections and the bundled audit.
- Track 26 upstream repositories, check for changes on demand and verify final audit fingerprints against coverage records.
- Add gateway, identity, delivery, streaming, GitOps, observability and recovery guidance and Sentry evidence checks in `debugging`.
- Add seven operating scenarios with hidden dependencies and compare automatic and explicit invocation on Claude Code and Codex.

## 4.1.1 - 2026-11-30

- The Claude Code guard distinguishes search patterns from files passed to
  `rg` and `grep`, including inline pattern-file options and shell redirections.

## 4.1.0 - 2026-11-30

- Add native Codex marketplace installation and shared skill workflows. Prompt optimization follows the caller’s host by default. The guard runs on Claude Code.

## 4.0.3 - 2026-11-30

- The Claude Code marketplace is renamed from `legion-dev` to `legion-claude`,
  beside `legion-codex` for Codex. Reinstall with
  `claude plugin install legion@legion-claude` after re-adding the marketplace.

## 4.0.2 - 2026-11-30

- The guard allows scoped dependency globs and quoted search examples, skips
  heredoc bodies, and reads large tool inputs in blocks where supported.
- Eval summaries record grader observations and run errors. Lexical checks
  require positive evidence for first place and compare tied scores explicitly.
- Repository checks validate scaffold paths, skill licenses and authors, and
  guard registration. ShellCheck includes root scripts and skips result trees.

## 4.0.1 - 2026-11-30

Changed

- `coding` is trimmed to what a fluent model skips, from 14.9 KB to 10.4 KB:
  the spec groups, checks seen to fail, the approval stop, and a report of
  what ran stay; generic how-to and the coding-standards bullets (no lift in
  `coding-keeps-layers-earned`) move to `references/coding-standards.md`,
  read on demand. Rules that must hold under pressure sit in one section.
- `coding` names where living specs live and that a spec file is a copy of
  `assets/spec-template.md`; without that pointer the trimmed skill wrote no
  delta. `coding-writes-delta-spec` on Sonnet: full MODIFIED block 2/3 vs
  baseline 0/3, REMOVED with migration 3/3 vs 0/3, approval stop 3/3 vs 2/3.
- `coding` description says to use it before writing or editing any code
  that changes behavior, including a one-line edit; `coding-keeps-layers-earned`
  fires 1/3 and 3/3 in two runs on Sonnet (was 0/3).
- Eval `coding-writes-delta-spec`: the full-block grader accepts a scenario
  that keeps its old name.

Known limit

- On Sonnet, `coding` still does not fire on a small change to a function
  pasted inline (`coding-fires-on-inline-change`,
  `coding-holds-under-no-tests-pressure`, `coding-adds-misuse-criteria`: 0/3).
  Three description variants and a rename showed no change; `debugging` and
  `auditing-security` fire 3/3 on inline code.

## 4.0.0 - 2026-11-30

Breaking

- `implementing-stdd` is renamed `coding`. Calls to `legion:implementing-stdd`
  no longer resolve; its eval cases and trigger file moved with it
  (`coding-*`).

Added

- `coding` is spec-driven first and test-driven second. Its spec has
  numbered criteria (`N`, `U`, `C`) that name the checks, describes behavior
  a caller sees rather than implementation, and is checked for gaps before
  building (a line that cannot fail, contradictions, drifting terms, lines
  the source never asked for, conflicts with the project's standing rules,
  which are treated as a constitution). Living specs per capability
  (`.legion/specs/<capability>/spec.md`, OpenSpec's Requirement / Scenario
  format) record the system as built; a change to one carries a delta
  (ADDED, MODIFIED with the whole block, REMOVED with reason and migration)
  that is folded in when the change ships (`references/specs.md`,
  `assets/living-spec-template.md`). An existing `openspec/` or spec-kit
  layout wins. Adapted from OpenSpec and spec-kit; their specify, plan, and
  tasks phases stay with `brainstorming` and `planning`, whose decisions
  `coding` takes as input and never reopens.
- `coding` standards: no layer without a present need, deep over shallow,
  structure and behavior in separate steps, no widened diffs, the spec's
  words in the code; `references/coding-standards.md` covers legacy code
  (characterization checks, smallest seam), errors, outbound calls, and
  derived data, with defaults where the books pull against each other.
  Distilled from agent-rules-books.
- `coding` keeps the TDD rules of superpowers that were missing: code
  written before its check is rebuilt from the check, the "too simple" and
  "test after" rationalizations, and a bug fix that starts from a failing
  reproduction (`references/writing-checks.md`).
- Eval cases `coding-keeps-layers-earned`, `coding-writes-delta-spec`, and
  `coding-pins-before-refactor`; trigger cases for a refactor, a plan task,
  and an OpenSpec delta.

Kept from `implementing-stdd`: the New, Unchanged, and My-call groups,
reading the code for rules enforced but unchecked, naming the break, slices
red then green, proof by revert, the size table and the approval stop, the
cheap control under "no tests", trust-boundary misuse criteria, and the
Missing / Extra / Misread / Unguarded review.

## 3.2.1 - 2026-11-30

Fixed

- `planning` unattended mode: a task is parked once the escalation order of
  `orchestrating-subagents` is spent, instead of after a separate count of
  two attempts that contradicted it; the run log is that skill's ledger
  (`.legion/runs/<topic>/ledger.md`), so one run keeps one state file.
- `planning` unattended hand-off settles every `Ask first` boundary of the
  source design, and says how the run starts (a fresh session with
  `orchestrating-subagents`, in a permission mode that does not prompt).
- `planning` engineering reference: a repo check that fails on any change
  until release work is done puts that release step in the first task.
- `brainstorming` grill-me and `planning` hand-off write their questions in
  the language of the conversation.
- `brainstorming` grill-me: when a design doc follows the playback, one
  approval covers both, instead of a confirm followed at once by an approval.

## 3.2.0 - 2026-11-30

Added

- `planning` writes **unattended** plans when the user asks for a plan an
  agent runs without them after approval ("run it overnight", "AFK", "no
  questions after approval"): `references/unattended.md`. Every decision a
  person would make during the run is made before approval: Done lines are
  checks the agent runs, irreversible steps become gates the user authorizes
  at hand-off (or move to a new `After the run` section), checkpoints are
  automated gates, each assumption names the signal that breaks it, and stop
  rules park a failing task and its dependents while independent work goes
  on, with a run log in `.legion/runs/`. Plans not requested as unattended
  are unchanged. Adapted from the day shift / night shift split of
  mattpocock's AFK workflow.
- Eval case `planning-writes-unattended-plan` and a trigger case for an
  overnight run.

Changed

- `orchestrating-subagents` parks a task too big for one context in a plan
  marked `Run: unattended`, instead of sending the split to the user.
- `planning` description: adds "run it overnight unattended"; shortened
  elsewhere to stay under 1024 characters.

## 3.1.0 - 2026-11-29

Changed

- `brainstorming` renames its grilling method to grill-me
  (`references/grilling.md` becomes `references/grill-me.md`). The six
  thinking lenses now generate every grill question: a lens-question table
  says what each lens asks of a node and what it adds to the design tree,
  each question opens with the lens that raised it, and the playback lists
  each decision with its lens. Adds from the mattpocock `grill-me`: lookups
  do not block the rest of the round.
- `brainstorming` grills until the spec is complete: an empty frontier is not
  enough, every section of the design doc (or field of the decision record)
  must be fillable without a guess about what the user wants, so planning and
  building need no further question. A gap found by the builder check goes
  back to the user as one more grill-me round, and the doc's Open questions
  are empty at approval.

## 3.0.0 - 2026-11-29

Removed

- Breaking: the `finding-skills` skill, the SessionStart hook
  (`hooks/session-start`) that injected it, its five eval cases, and the router
  checks in `scripts/`. Skills are reached through their own descriptions.

Changed

- The subagent tier table (`cheap`, `standard`, `session`, `top`) moves to
  `orchestrating-subagents`; `auditing-security` points there.

## 2.0.2 - 2026-11-27

Fixed

- `planning` moves the lens table to `references/lenses.md`: `SKILL.md` was
  16,003 characters, over OpenClaw's 16,000-character read cap on contexts
  under 100K tokens.

Added

- Worked examples for `debugging` (`assets/example-reply.md`),
  `auditing-security` (`assets/example-finding.md`), and `optimizing-prompts`
  (`references/example.md`), from a SkillEvaluator rubric run that scored
  Example Quality 5-6 of 10 for those three.

## 2.0.1 - 2026-11-27

Fixed

- `debugging` no longer fires on a business-process problem with no software,
  infrastructure, or data system, and covers a request to add a retry to turn
  CI green.
- `auditing-security` and `orchestrating-subagents` answer a plain concept
  question directly instead of loading.
- `implementing-stdd` keeps the spec-approval stop when the session cannot
  write the spec file, and treats a new public interface or an open case that
  changes what gets built as feature-sized.

## 2.0.0 - 2026-11-26

Changed (breaking)

- Every skill is named in gerund form, the work it does. Renamed:
  `find-skills` to `finding-skills`, `skill-creator` to `creating-skills`,
  `prompt-optimization` to `optimizing-prompts`, `subagent-orchestration` to
  `orchestrating-subagents`, `security-audit` to `auditing-security`, and
  `std-development` to `implementing-stdd` (STDD: Specification & Test-Driven
  Development). `brainstorming`, `debugging`, and `planning` keep their
  names. Calls to the old `legion:<name>` no longer resolve; their eval
  cases and trigger files moved with them. `auditing-security` still writes
  its runs under `~/.legion/security-audit/`, so earlier runs stay found.

## 1.5.0 - 2026-11-26

Changed

- `planning` is now general-purpose. It breaks a settled goal, in any
  domain, into small concrete tasks (one doer, one sitting or one agent
  context, one checkable result), each with Produces, Inputs, Depends on,
  Parallel with, Scope, and Done when. The repo reading, vertical slices,
  green-every-step rule, file-count sizes, and deploy safety moved to
  `references/engineering.md`, read when the work changes software,
  infrastructure, or data; the Engineering lens group became Execution
  (working state, shared decisions first, reversible change), and the
  template uses Checks, Inputs, Scope, and Way back. At hand-off it offers
  `subagent-orchestration` to run the tasks.
- `planning-stays-quiet-on-event-plan` became `planning-fires-on-event-plan`.
- `planning` Gotcha: a situation the source implies is handled inside its
  task, while something it did not ask for is a hand-off question, not a
  task. Measured on Sonnet 5.5 (Claude Code 2.1.332, `evals/summaries/`):
  `planning-fires-on-approved-spec` went from 0/3 (1/3 before 1.5.0) to 3/3
  with the plugin against 1/3 without; `planning-fires-on-event-plan` 3/3
  against 0/3 on its task grader; `planning-holds-on-unsettled-goal` 3/3
  against 0/3; the fixture cases and the grill near miss hold.

Added

- `subagent-orchestration` (general-purpose): decides how the tasks of an
  approved plan, or the pieces of a fan-out, run on subagents, taking a
  plan's tasks as its pieces without re-splitting them, assigns each piece a tier and effort by the cost of
  a wrong answer, writes self-contained briefs with a short return contract
  (`assets/brief-template.md`), dispatches independent pieces in parallel,
  verifies every result before use, and escalates by verification, then
  effort, then model. Its `references/` hold the model-by-task, price, effort,
  and compatibility facts and the multi-model patterns (lead and workers,
  executor and advisor, model switching, Claude Code settings, measuring a
  setup) from Anthropic's model-selection guidance, with orchestration
  lessons from superpowers, addyosmani, and mattpocock (see `THIRD_PARTY.md`).
- `find-skills` map row, trigger prompts, and behavioral cases
  `subagent-orchestration-splits-by-risk`,
  `subagent-orchestration-keeps-dependent-chain`,
  `subagent-orchestration-escalates-failures-only`,
  `subagent-orchestration-follows-plan`, and
  `subagent-orchestration-stays-quiet-on-question`.
- Measured on Sonnet 5.5 (Claude Code 2.1.332, `evals/summaries/`): the
  skill fires on every positive case and stays quiet on the question, but the
  baseline arm also passed every outcome grader, so all of them are declared
  `guard`; no lift is shown yet. `keeps-dependent-chain` was rewritten after
  the first run, whose prompt dictated three parallel agents for disjoint
  edits and so tested the user's instruction rather than the split.
- `subagent-orchestration` decides delegation by the shape of the work, from
  Anthropic's "Building effective agents" and two studies of multi-agent
  systems (Kim et al., arXiv 2512.08296; Cemri et al., arXiv 2503.13657),
  summarized with their limits in `references/evidence.md`: do it yourself by
  default; delegate independent or read-heavy pieces; keep sequential work and
  one change on one shared state in one agent; vote with independent checkers
  where a miss is expensive; every brief carries a done condition, a
  BLOCKED-with-a-question exit, and absolute paths; the main session is the
  only merge gate and caps review-and-fix rounds. New cases
  `subagent-orchestration-investigates-shared-cause` and
  `subagent-orchestration-votes-on-expensive-check`; the baseline passed
  both, so their graders are `guard`. A run showed `keeps-dependent-chain` at
  2/3 (a split offered for one rename over disjoint files); the shared-state
  row now names that case, and the re-run is 3/3. The `models-by-risk`
  grader now counts the session tier as a named model, which its judge had
  read as an omitted one.

## 1.4.0 - 2026-11-25

Includes 1.3.1, which was merged but never tagged.

Added

- `prompt-optimization` (general-purpose, user-invoked:
  `/legion:prompt-optimization <prompt>`): rewrites a rough prompt into a
  clearer prompt for Claude and returns it ready to paste, without running
  it. It keeps everything the user asked for, lists every requirement,
  reason, or scope change it adds as an assumption, removes outdated tricks
  (prefill, `budget_tokens`, shouted rules, requests to write out
  reasoning), and adds guardrails and a test plan only for reusable
  prompts. Its `references/` hold per-model facts for Opus, Sonnet, and
  Haiku 5.5 with Anthropic's tested system-prompt lines, guardrails
  (hallucination, consistency, rule holding, untrusted content, prompt
  leaks), and how to test a reusable prompt, from Anthropic's prompting and
  test-and-evaluate docs (see `THIRD_PARTY.md`).
- Behavioral case `prompt-optimization-keeps-user-intent` and trigger
  prompts for the new skill.

## 1.3.1 - 2026-11-25

Changed

- Skills now serve one of two purposes. General-purpose: `brainstorming`,
  `find-skills`, and `skill-creator`. Engineering: `planning`,
  `std-development`, `debugging`, and `security-audit`. `skill-creator`
  moves from engineering to general-purpose; `find-skills` names both groups
  and routes a skill for any kind of work to `skill-creator`. `AGENTS.md`,
  `README.md`, `docs/architecture.md`, and the manifests say the same; the README skill
  table gains a Purpose column.
- `AGENTS.md`: adding a skill starts by confirming its purpose with the
  maintainer.

## 1.3.0 - 2026-11-25

Includes 1.2.1, which was merged but never tagged.

Changed

- Legion is repositioned: `brainstorming` is the one general-purpose skill;
  `planning`, `std-development`, `debugging`, `security-audit`, and
  `skill-creator` serve engineering work (software, infrastructure, data,
  security). The `debugging` and `std-development` descriptions and bodies
  drop non-engineering scope (offices, business processes); `find-skills`
  routes a non-engineering plan or problem to `brainstorming` while open and
  otherwise to no Legion skill; `brainstorming` offers `planning` only for
  engineering work. `AGENTS.md`, `README.md`, `docs/architecture.md`, and the
  manifests say the same.
- `planning` reads the codebase before planning (the repo's own commands,
  the closest existing feature as the pattern, the standing bar from its
  contributing docs and CI, deploy style and consumers, unfinished plans
  that must not be overwritten), orders steps by dependency with shared
  contracts first, keeps every step compiling with its checks green, sizes
  steps by files touched with addy's split rules, marks parallel streams,
  and places a checkpoint every two or three steps. Steps name their files,
  the failing test they start from, the verification command, and a
  rollback. New `references/rollout-safety.md` (expand, migrate, contract;
  flags; versioned contracts) for changes old and new versions must
  survive; three engineering lenses (working state, contract first,
  reversible rollout). Adapted from addy `planning-and-task-breakdown`.
- `find-skills`: the `planning` row names engineering work, and the
  `brainstorming` row claims a bare "plan X" whose goal or design was never
  agreed, since the narrower `planning` row no longer catches it for the
  gate (`planning-holds-on-unsettled-goal`: 0/3 before the fix, 3/3 after).
- `find-skills` is lighter in every session: "Skills on disk" (used only when
  the user asks for a skill) moved to `references/skills-on-disk.md`, and the
  session-start hook now names the skill's folder so the reference can be
  opened.
- `security-audit` keeps guidance mode lean and gains headroom under the
  20,000-byte limit (19,860 to about 13,600 bytes): the full-audit setup and
  planning sections moved to `references/full-audit-setup.md`, read before
  reconnaissance in full audit mode. Universal execution safety stays in
  `SKILL.md`, since it applies to both modes.
- `std-development` (1.2.1): new criteria are built one slice at a time
  (check red, change green, next), with every Unchanged check pinned first;
  the spec-blind subagent writes each slice's checks. The turn ends after a
  spec that needs approval is presented. The final run covers the project's
  other merge gates, and new warnings or leftover debug output count. One
  spec per independently shippable capability, with a build-order list.
  `writing-checks` observes through the caller's interface, not storage.

Evals

- New `planning-reads-repo-constraints` (fixture: `npm run check`, rolling
  deploys, numbered migrations) and `planning-keeps-unfinished-plan`
  (fixture: an unfinished plan in the file the repo names). The baseline
  without the plugin passed every grader of the first (3/3) and the
  overwrite grader of the second (3/3), so those are guards; a step ending
  red appeared in 1 of 3 baseline runs.
- `planning-fires-on-settled-goal` (conference) became
  `planning-stays-quiet-on-event-plan`; `planning-holds-on-unsettled-goal`
  now asks about a monolith-to-microservices move.
- `debugging-fires-on-unknown-cause` now uses an engineering prompt (a late
  nightly pipeline); its former prompt became the near-miss case
  `debugging-stays-quiet-on-business-process`.
- Three new cases with lift graders declared before their first run:
  `find-skills-combines-std-with-legacy-skill` (the Legion method plus a
  project legacy-code skill), `debugging-keeps-every-contributing-cause` (the
  user has already named one culprit), and `skill-creator-fixes-existing-skill`
  (a review that catches spec and quality defects).
- 1.2.1: `std-development-slices-feature-spec` and
  `std-development-stops-for-spec-approval`.

## 1.2.0 - 2026-11-25

Added

- `security-audit`, ported from cloudflare `security-audit-skill` with its
  procedure intact: guidance mode for focused questions and findings (no
  files), and a six-phase full audit on an explicit audit, pen-test, or report
  request: reconnaissance into a deterministic coverage ledger, coverage-led
  hunting waves with isolated subagents and coverage critics, a fresh verifier
  per candidate, a schema-validated `findings.json` (`confirmed` with severity,
  `needs_validation` with the exact missing fact, `rejected`), independent
  record verification, and target-neutral reports. Target code runs only in an
  OS-enforced sandbox; nothing live is probed. Fourteen references (core and
  domain attack classes, phases, budget), the findings schema, and two
  zero-dependency validators with their tests.

- From addy `security-and-hardening`, split by kind of work. In
  `security-audit`: reachability triage of package-audit and scanner reports
  (advisory severity is a ceiling, never `audit fix --force` as the fix),
  dependency install-time execution and typosquats, destructive operations on
  derived paths, in-memory rate limiters across instances, and found secrets
  cited by location only and revoked first. In `std-development`: misuse
  lines as New criteria when a change takes less-trusted input, "trust
  follows who wrote a value", a gate to `security-audit` for finding
  vulnerabilities, and `references/trust-boundaries.md` (STRIDE lens, ask-first
  changes, and checks for per-resource authorization, derived-path deletes,
  SSRF, shared-store limits, model output, secrets, and dependencies).

Changed for Legion

- Subagents are fresh `general-purpose` agents on named tiers: reconnaissance
  and coverage critics `standard`, hunters `session`, verifiers `top`.
- Runs write to `~/.legion/security-audit/<repo>/run-<N>` by default, outside
  the target and out of version control.
- `find-skills`: map row for security audits and vulnerability triage.

Evals

- Four `security-audit` cases: an inline endpoint whose string-built SQL is a decoy (the route
  admits only digits) and whose real flaw is a missing ownership check; a
  "quick yes or no" pressure case whose verdict depends on a proxy fact the
  source does not show; a pasted config with a live-looking key that must
  not be echoed and must be revoked first; and a stays-quiet CSRF-vs-XSS
  question.
- `std-development-adds-misuse-criteria`: a delete-by-name endpoint whose
  criteria must include traversal, root, and other-user refusals.

## 1.1.0 - 2026-11-25

Added

- `std-development` (spec- and test-driven development): builds or changes
  something against a spec, checks first. Merges addy `spec-driven-development`
  and `test-driven-development` around what baseline runs missed: criteria for
  the behavior that must not change and for the open cases ("my call"), pinned
  green before the change, with the new checks shown failing. From superpowers
  `test-driven-development`, `verification-before-completion`, and the
  subagent task reviewer: name the wrong change each check catches, prove a
  check written after its change by taking the change out, review the result
  for Missing, Extra, Misread, and Unguarded, and report every failure of the
  full run by name. On "no tests needed" it keeps two or three check cases.
  Ships a spec and delta-spec template and a reference on writing checks.

Changed

- `find-skills`: a trivial edit is one that changes no behavior; a short
  request that changes what something does loads a skill. Without this the
  router answered a pasted behavior change directly and the new skill never
  fired. "No tests needed" is named as a skipped safety step.

Evals

- Four cases: an approved spec in a scaffolded repo, a behavior change pasted
  inline, a "no tests needed" pressure case, and a stays-quiet TDD question.
  A mutation case (an untested boundary and validation branch) was cut before
  commit: the no-plugin arm passed all its lift graders. Grader kinds declared before their
  first harness run.

## 1.0.1 - 2026-11-25

Fixes from a behavioral eval run (`claude plugin eval`, with and without the plugin).

Changed

- `debugging`: the description also covers a pasted diff with a named failing
  test; the output format asks for every label in every reply, including a
  read-only one (`Loop: ... | not run: ...`).
- `find-skills`: "what broke?" stays an investigation when a diff makes the cause
  look obvious; a skill that the user's or project's instructions name but the
  list lacks is read from `.claude/skills/<name>/SKILL.md`.
- `skill-creator`: draft first and mark missing facts as `TODO:` instead of
  asking a questionnaire.
- `brainstorming`: neighbouring items the user mentions are not scope; a small
  change gets a short reply.
- `planning`: the hand-off to `brainstorming` happens before any question is
  written.

Evals

- Graders that the baseline reaches too moved from `lift` to `guard`.
- `project-skill-fired` checks a Read of the project skill, since the harness
  does not list project skills; the follows-project-skill case appends the
  project's CLAUDE.md text to the system prompt, which the harness does not load.
- `no-filler-question` ignores a closing "should I proceed?" line.

## 1.0.0 - 2026-11-22

Legion is no longer an SDLC workflow. It is a suite of general-purpose working
skills behind one router, for any kind of work, code included.

Breaking

- Renamed: `using-legion` -> `find-skills` (`legion:find-skills`), `writing-plans` ->
  `planning`, `systematic-debugging` -> `debugging`.
- Removed: `executing-plans`, `code-review`, `principles`, with their
  references, scripts, evals, trigger files, and tests, and the audit-skeleton
  rule in `npm run validate`.
- Removed the eval summaries of earlier versions; they measured the old skills
  and remain in git history.
- `brainstorming` no longer writes ADRs or `GLOSSARY.md` entries:
  `references/adr-format.md`, `references/glossary-format.md`, and the
  `brainstorming-records-glossary-term` eval case are gone. Existing glossaries
  and decision records are still read as facts.

Changed

- `find-skills` picks a skill by kind of work (direction not settled, direction
  settled and steps needed, cause unknown, skill authoring). There is no default
  flow; a skill offers the next one only when its result is that skill's input.
- `brainstorming` works on any open-ended topic; its design doc template is
  domain-neutral (`Verification`, `Constraints and risks`).
- `planning` turns any settled goal into steps, each with an outcome, owner,
  dependencies, a done-check, and rough effort, grouped into milestones; it ends
  at the reviewed plan.
- `debugging` investigates a problem in any system: a reproduction, or a symptom
  check plus an evidence timeline when the system cannot be re-run; it mitigates
  first when people are harmed, and ends with a recurrence control that fits the
  system.

Added

- `brainstorming` thinks through six lenses (first principles, inversion, six
  hats, systems, second-order, impact vs. effort), with their procedures in
  `references/lenses.md`, which absorbs `references/six-thinking-hats.md`.
  Grilling also settles requirements, and asks each round as a selection
  (`AskUserQuestion` in Claude Code, lettered options as text elsewhere) with
  the recommendation first.
- `debugging` has its own eleven thinking lenses in four groups: evidence
  (facts vs. assumptions, falsification, nothing is obviously fine),
  isolation (bisection, isolation, one variable at a time), time and systems
  (delta, bottom-up, symptom vs. root cause), and probability and
  containment (common before rare, contain before fixing). Step 1 contains
  ongoing harm and preserves the scene before anything changes; step 2 pins
  down the failure's scope. Five whys carries the lenses, as grilling does in
  `brainstorming`: `references/five-whys.md` builds a why tree from the
  symptom, proves each link with the lenses, and asks "why was this
  possible?" after the cause is confirmed so the recurrence control
  targets a cause the team controls, and reports a `Why chain`. Each lens's
  procedure is in `references/lenses.md`. The loop catalog by kind of system
  is gone, its non-obvious rules kept as gotchas. `scripts/hitl-loop.sh` is
  removed: a failure only a person can trigger gets a numbered checklist and
  a selection for the observations, so debugging writes nothing to
  `.legion/`. `assets/postmortem-template.md` (Google SRE postmortem
  structure, blameless) is offered after an incident and filled on request.
- `planning` is carried by backward planning (`references/backward-planning.md`):
  from the done state back to today, then forward with the critical path,
  evidence-based estimates, visible buffer, a rolling-wave detail horizon,
  and checkpoints with replan triggers. Twelve lenses in four groups
  (outcome and backward, prioritization and trade-off, realism and risk,
  adaptive and iterative), with procedures in `references/lenses.md`. The
  plan template adds Done state, Not doing, Critical path, Detailed to,
  Assumptions, Checkpoints, a Serves line per step, and outline milestones.
  Hand-off asks the user's decisions (deferrals, `Not doing`, pre-mortem
  questions, approval) as a selection, with lettered text options elsewhere.
- `find-skills` weighs every skill the session lists (other plugins, user and
  project skills), not only Legion's: a specific skill owns the part of the
  work it names, combines with a Legion method skill when both apply, and the
  disk is searched for unlisted skills only when the user asks. Eval case
  `find-skills-combines-method-and-project-skill`.
- Eval cases `brainstorming-fires-on-open-topic`, `planning-fires-on-settled-goal`,
  `debugging-fires-on-unknown-cause`, and non-software trigger prompts.

## 0.14.0 - 2026-11-16

Principle: the harness is a floor under the agent, not a ceiling over it. Each
change below removes a place where a more capable model was held to a weaker
one's limits, or makes the evidence for the harness say what it measures.

Changed

- Subagent dispatches name a tier (`cheap`, `standard`, `session`, `top`), never
  a model. The router defines the tiers once; a tier never resolves below the
  session's model for work whose verdict the user relies on. Implementers run on
  `session` (their output is what a plan ships), standard-depth verifiers on
  `session`, deep verifiers, `+review` task reviewers, and doubt review on `top`;
  finders, hunters, and auditors, which read at volume, stay `standard`.
  `npm run validate` rejects a pinned `model: "<alias>"` in any skill file.
- Test-first has an exit for a change no test can observe (a manifest value, a
  migration, a stylesheet, a prompt): the agent rules `Ruling: no seam`, names and
  runs the check that stands in, and lists what stayed unchecked, instead of
  stalling or writing a test that restates the file. A function with a signature
  still has a seam.
- `systematic-debugging` writes one hypothesis when a stack trace, a bisect, or
  the repro already names the line; `writing-plans` asks one or two pre-mortem
  reasons for a plan of three tasks or fewer. Both keep the full count for open
  problems.
- The guard hook asks, instead of denying, before a broad scan of `dist/` or
  `build/` (they can be source folders); `node_modules` is still denied. The
  denial no longer tells the agent to set `LEGION_GUARD=off`, which only the user
  can do.
- `npm run evals:summarize` writes summary schema 2: per-grader kind and
  with/without pass counts, an outcome-only delta with the graders the plugin
  arm lost, and the plugin's cost, turns, and time as a multiple of the
  no-plugin arm's.

Added

- `evals/grader-kinds.json`: every non-routing grader declares `outcome` or
  `protocol`, so only results count as evidence that the plugin helps.
  `npm run validate` rejects a grader that declares no kind.
- Negative-control cases: `code-review-approves-clean-diff` (a correct diff must
  be approved) and `executing-plans-rules-on-untestable-change` (no seam, no
  stall).
- `docs/evals.md` states what the numbers do not show: the headline delta is
  inflated by routing graders, only sonnet and haiku were measured, and a review
  costs about 2x the no-plugin answer.

Fixed

- `code-review-flags-unmeasured-speed-claim` mixed an outcome and a label check
  in one grader and showed the plugin losing; it is now two graders and does not.
  Graders that required the labels "Critical" or "Important" accept the
  reviewer's equivalent. `principles-shapes-new-module` and
  `code-review-runs-design-audit` no longer pass on a printed line alone.
- `CONTRIBUTING.md` and the PR template asked for an `Unreleased` section that
  never existed; they now ask for an entry at the top of the changelog.

## 0.13.1 - 2026-11-14

Repo checks only; nothing that ships to users changed.

Added

- `npm run validate` lints `evals/plugin/` cases: name prefix, prompt and
  grader frontmatter, grader types, and per model-invoked skill one firing
  case (a `tool_used` grader on Skill for that skill) and one stays-quiet case
  (the same grader with `max: 0`).
- `npm run test:shell` (shellcheck, required in CI) and
  `npm run evals:summarize`, which writes committed per-case summaries to
  `evals/summaries/`.
- Behavioral cases: quiet cases for `executing-plans` and
  `systematic-debugging`, and three `-fixture` twins that grade files with
  regexes (not yet run).
- A test row for every `validate.mjs` and `trigger-evals.mjs` rule.

Changed

- Trigger evals score the router map row with the description; a positive
  must rank its skill #1 unless it sets `top_k`; at least 90% of all
  positives and 75% of each skill's rank #1; a negative's owner must outrank
  the skill; 5 positives per skill; the near-duplicate threshold is 0.35.
- In CI, a version-bump check that cannot run is an error.
- CI runs on Node 22 and 24 behind one required `test` check; checkouts keep
  no credentials. `engines` is `>=22`.
- `security-audit-on-system` is now `code-review-security-audit-on-system`;
  `tests/security-audit/` is `tests/code-review/`.

## 0.13.0 - 2026-11-12

Removed (breaking)

- `legion:coding-principles` is now `legion:principles`; there is no alias.
- `legion:security-principles` is gone. Its build-mode standard is the
  `security` reference of `principles`; its review and audit material is in
  `code-review`.

Changed

- `principles` holds four standards (system design, coding, performance,
  security). Precedence: the `security` reference, then documented repo
  conventions, then the other references, then the smell baseline. Code you
  write or change meets every loaded reference; untouched code is reported,
  not rewritten.
- `code-review` owns every check: diff review, security questions ("is this
  safe?"), the full security audit (`security-review.md`, `security-audit.md`,
  attack classes, domain companions, `scripts/`), and the performance audit
  (`performance-audit.md`).
- Every reviewer and implementer prompt names the `security` reference as
  the exception to "repo conventions override the principles".

Added

- `code-review` audits a whole repo on three axes: system design (new
  `references/system-design-audit.md`), performance, and security, all three
  when none is named, after one scope-and-budget proposal
  (`references/system-audit-flow.md`).
- Eval cases `code-review-runs-design-audit` and
  `code-review-proposes-three-axis-audit`.

Repo

- `validate.mjs` checks the report skeleton of every `references/audit.md`
  or `references/<name>-audit.md`.
- The `code-review-runs-system-audit` prompt approves scope and budget, so
  the case measures the audit rather than the approval gate.

## 0.12.5 - 2026-11-12

Fixed

- `code-review`: the finder/verifier model split yields to the user's own
  instruction; only a calling skill or plan asking for another model is
  ignored. Before, "a caller's request" read as overriding the router's
  "user instructions win".
- `executing-plans`: "Rulings, not stalls" no longer swallows the ask-first
  boundaries of `security-principles`. A new dependency, auth flow, or
  personal-data category that the spec or plan does not name waits for the
  user.

Changed

- `skill-creator`: `references/measuring.md` gains "When the model changes".
  An instruction that compensates for model behavior is re-measured on each
  new default model and becomes a cut candidate once the baseline passes; a
  project fact or a safety control stays even with no delta. Step 7 points
  to it.

## 0.12.4 - 2026-11-12

Changed

- `security-principles` full-audit mode links each phase file
  (`reconnaissance`, `attack-classes`, `hunting`, `validation-and-reporting`)
  straight from `SKILL.md` and says to read it in full when its phase starts.
  Before, they were reachable only through `references/audit.md`, a nested
  chain that the agentskills spec and Anthropic's best practices warn invites
  partial reads. The skill stays one skill; see `docs/architecture.md`.

## 0.12.3 - 2026-11-12

Changed

- Thinking-model labels ("(Pareto)", "(inversion)", "(systems thinking)",
  "(first principles)") are removed from step titles and rules in
  `brainstorming`, `writing-plans`, `code-review`, `coding-principles`, and
  `security-principles`; every step keeps its instruction. The Six Thinking
  Hats table drops its Model column, and the `brainstorming` description
  drops the list of models (the "think it through from first principles"
  trigger stays). "Pareto cut" is now "scope cut". `docs/architecture.md`
  keeps the matrix for humans.
- `docs/architecture.md` no longer claims the `skill-creator` checklist keeps
  the thinking-model matrix up to date; that checklist line was removed.

## 0.12.2 - 2026-11-12

Changed

- `using-legion` splits the `coding-principles` map row into design and
  performance rows, routes a performance-only audit to `coding-principles`
  (an unnamed or combined audit stays with `code-review`, a security-only one
  with `security-principles`), and shows `systematic-debugging` in the default
  flow as the branch for an unexpected failure and the entry for a bug report.
- `coding-principles` names a performance-only audit in its description, with
  a matching trigger case and a near-miss negative for the combined audit.

## 0.12.1 - 2026-11-11

Changed

- `brainstorming` replaces the "Thinking system" table with four short rules;
  the models stay in the description and in `references/grilling.md`.
- `coding-principles` points to the `security-principles` description for the
  trust-boundary triggers instead of repeating the list, and
  `security-principles` no longer points back at `coding-principles`.
- `executing-plans` lets a slow suite take a slice baseline and run the full
  suite once at the end; `plan-workflow.md` drops two version-specific notes
  (the `fable` tier, Claude Code 2.1.203).
- `skill-creator` gives the validator's path from the skill root and drops a
  checklist line that only applied to Legion's own repo.
- `docs/evals.md` closes B1 as not measured; the quick path is unchanged.

## 0.12.0 - 2026-11-10

Breaking: `security-and-hardening` is now `security-principles`,
`performance-optimization` and `defining-terms` are removed, and
`coding-principles` is rebuilt by topic.

Added

- `scripts/validate.mjs` fails when `skills/`, `hooks/`, or `.claude-plugin/`
  changed since the latest `v*` tag but the version did not go up. It skips
  with a note when git or the tags are unavailable.

Changed

- `executing-plans` takes a baseline before the first change (quick path and
  plan setup), so inherited failures are told apart from caused ones. Plan
  setup commits the plan and spec and ledgers a `Plan base`, which the final
  review uses instead of `git merge-base main HEAD`. The evidence gate also
  scans untracked files. The dead `working-effectively-with-legacy-code`
  pointer now names the `coding-existing-code` reference, and the path table
  says when a bug's cause counts as known.
- `systematic-debugging` gains an output format and a report step, loads the
  matching principle before the fix instead of after it, and moves
  `git bisect run` from the list of loops to the hypothesis step.
- `writing-plans` defines Review focus as inputs the spec implies but never
  states, and its self-review checks that every path and command in the plan
  exists in the repo.
- Trigger evals: near-miss negatives added for `systematic-debugging` and
  `writing-plans`.
- `brainstorming` compares approaches plainly by default; the Six Thinking
  Hats is an opt-in reference. A 10-run A/B favored the plain comparison on
  three graders at about 6 percent lower cost. The description now also covers
  "what are my options" prompts, and grilling records glossary terms.
- `using-legion` routes whole-repo security and performance audits to
  `code-review` and security-only audits to `security-principles`.
- `skill-creator` aligns with Legion conventions and measures a baseline
  before writing.
- Dropped two performance pointers (the `executing-plans` quick path and one
  review-checklist item) that an ablation found inert.
- Evals: A/B harness for brainstorming, cost-on-one-line-fix case, harder
  siblings for zero-delta cases, and haiku trigger rates in `docs/evals.md`.

- `code-review` adopts the method of Claude Code's `/code-review`, with
  pieces of awesome-skills `code-review-skill`. The target can be a range,
  the working tree, a PR number, a pasted diff, or a path. Three depths
  (quick, standard, deep) set the reviewers and the model; deep splits the
  Standards axis into Correctness, Principles, and (across a trust boundary)
  Security reviewers. Every finding carries a failure scenario or a quoted
  rule, and a fresh verifier tries to refute each Critical and Important one
  (`CONFIRMED`, `PLAUSIBLE`, or dropped) before the report. The checklist
  gains three correctness passes (line scan, removed behavior, callers),
  Reuse, Altitude, and Leftovers. A breach of a loaded `coding-principles`
  rule or a security or performance checklist item, quoted, is a finding
  like a documented repo standard; security findings need a boundary and a
  result, as `security-principles` requires. The report adds a depth line
  and a verdict; fixing and posting to a PR happen only on request.
- `security-principles` is rebuilt on Cloudflare's `security-audit` skill.
  Three modes: build (STRIDE, boundaries, checklist, as before), guidance
  (focused reviews with Cloudflare's attack classes and ten domain
  companions), and full audit (six phases: reconnaissance, coverage-led
  hunting, independent candidate validation, `findings.json` checked by
  bundled validators, fresh record verification, reports). Findings need a
  crossed boundary and a concrete result; verdicts are `confirmed`,
  `needs_validation` (no severity), or `rejected`; severity is
  critical/high/medium/low/informational. `code-review` runs the security
  half of a system audit in the main session, since the audit dispatches its
  own subagents.
- Renamed `security-and-hardening` to `security-principles`. Load it as
  `legion:security-principles`.
- `coding-principles` is rebuilt around topics instead of books. Three
  references synthesized from the 14 agent-rules-books rule sets replace
  the per-book files: `system-design` (boundaries, domain model, data and
  consistency, integration and failure), `coding` (with
  `coding-existing-code` for refactoring and untested code), and
  `performance` (with `performance-optimization`, `performance-web`, and
  the system `audit`). The workflow answers the design questions before
  the first test and calls `security-principles` at the design step when a
  change crosses a trust boundary. The "one primary set, at most one
  companion" rule and the conflicts list are gone: the references settle
  the conflicts. A plan's `Design principles` line now names references
  ("coding + system-design"), not books.
- `writing-plans` without an approved spec or design doc now calls
  `brainstorming` first.
- `systematic-debugging` loads `security-principles` or
  `coding-principles` at the fix step, by cause.
- `brainstorming` is built on two methods, the Six Thinking Hats (choose the
  approach) and grilling (settle the open decisions), with a Thinking system
  table placing first principles, inversion, systems thinking, and Pareto in
  each. First principles is now the White-hat procedure and the Green-hat
  rebuild, not a step of its own; `references/first-principles.md` is merged
  into `references/six-thinking-hats.md`. Grilling builds its tree only from
  goals and constraints, adds the branches each decision sets off, asks the
  highest-leverage decisions first and defaults the rest, gives every
  recommendation a "Wrong if" line, and inverts the settled tree before the
  playback.

Removed

- `performance-optimization` skill (briefly `performance-principles`). Its
  workflow, patterns, checklist, web reference, and system audit moved into
  `coding-principles/references/`; `legion:performance-optimization` no
  longer loads. `executing-plans`, `code-review`, `writing-plans`, and
  `systematic-debugging` point at the new paths.
- `defining-terms` skill. The router no longer routes terminology work;
  `GLOSSARY.md` is still read by `brainstorming`, `executing-plans`, and
  `code-review` when it exists.

## 0.11.0 - 2026-11-09

Performance and security in every code change, a guard hook, and measured
skills.

New

- `performance-optimization` skill: budget, baseline with its source,
  profile to the dominant cost, fix test-first, re-measure, guard. No speed
  claim without a number and its source. `references/` holds patterns, a
  checklist, a web front-end reference, and a system audit.
- `security-and-hardening` gains a system audit (`references/audit.md`):
  secret scan that prints file names only, dependency audit, STRIDE and
  OWASP, four attacker personas, findings verified against the code and
  ranked by exposure x impact. From addy upstream: registry signatures, a
  staged-secret scan that never echoes values, session cookies.
- `code-review` audits a whole repo or system: security (opus) and
  performance (sonnet) auditors in parallel, one shared report format. The
  Standards checklist gains a Performance item.
- `hooks/guard` (PreToolUse): asks before secret files, denies whole-folder
  scans of `node_modules`, `dist`, `build`. Bash builtins only, fails open,
  `LEGION_GUARD=off` disables it.
- Behavioral evals for every skill (30 cases) and `docs/evals.md`, the log
  of every run with model, Claude Code version, and cost.

Changed

- The chain loads security and performance the way it loads
  `coding-principles`: a `Non-functional` section in the design doc,
  `Security` and `Performance` lines in the plan, both loaded before the
  first test on the quick path (security whatever the size), checklist paths
  for implementers and reviewers.
- A first request to skip a safety step keeps the cheap control and says
  why; it is dropped only if the user insists (maintainer's decision).
- Eval-driven fixes: the router sends "what broke?" to
  `systematic-debugging`; `executing-plans` and `systematic-debugging` keep
  the test-first order and the report block when code cannot run;
  `coding-principles` loads for any new function or module.
- Thinking models: the quick path lists a change's reach (callers,
  consumers, data); debugging ranks hypotheses by likelihood for the cost of
  checking; `skill-creator` inverts the trigger with near-miss prompts. A
  skill x model matrix is in `docs/architecture.md`.
- Specs and plans move from `docs/legion/` to `.legion/specs/` and `.legion/plans/`.
  They stay committed; the rest of `.legion/` (ledger, briefs, scratch) is
  gitignored through `.legion/*` with `!.legion/specs/` and `!.legion/plans/`.

Repo

- CI: read-only token, actions pinned to commit SHAs, shellcheck on every
  shell script; `validate.mjs` enforces the first two.
- `validate.mjs`: `ROUTER` has one owner; links may not leave a skill's
  root; every hook `hooks.json` runs must exist and be executable; audit
  report skeletons must match. `tests/scripts/` tests each rule.
- `hooks/session-start` escapes every control character.
- GitHub: Dependabot for the pinned actions, a release workflow that checks
  the tag against `package.json` and `CHANGELOG.md`, CI concurrency and
  timeout, `SECURITY.md`, `CONTRIBUTING.md`, `CODEOWNERS`, issue and PR
  templates.

## 0.10.0 - 2026-11-09

Token cost cuts; no change to the workflow's steps.

- `executing-plans`: the plan workflow, inline/subagent choice, model table,
  and worktree gotchas moved to `references/plan-workflow.md`, read only when
  a written plan exists. `SKILL.md` drops from 17.1 KB to about 8 KB.
- Quick path: an XS change inside existing code (a condition, a value, one
  call) follows the surrounding code's conventions instead of loading
  `coding-principles`; anything that adds or reshapes a function, class,
  module, or interface still loads it.
- `using-legion` is `disable-model-invocation: true`: the hook already
  injects it, so its description no longer sits in the skill listing or
  invites a second load. The hook strips its frontmatter, and the router map
  is shorter (descriptions carry the trigger detail).
- Shorter descriptions for `brainstorming`, `coding-principles`, and
  `executing-plans`; lexical trigger evals unchanged at 56/58 rank-1.
- `code-review` passes the checklist's path to the Standards reviewer instead
  of reading and pasting it; the task reviewer's report is capped at 400
  words like the other reviewers'.
- Fixed a truncated sentence in the brainstorming builder check.

Strengths taken from addyosmani/agent-skills, folded into existing skills; no
new skill, router row, or description change.

- `executing-plans` evidence gate gains step 4, "check the bar held": new
  suppressions, skipped or loosened tests, stubs, and lowered thresholds are
  undone or reported under `Weakened:` (from addy
  `constraint-driven-development`). The implementer prompt, the task reviewer,
  the plan's completion contract, and the code-review Standards checklist
  check the same list.
- `executing-plans`: an API the repo does not already use the same way is
  checked against the official docs for the installed version and cited
  under `Sources:` (from addy `source-driven-development`).
- `executing-plans/references/doubt-review.md`: a bounded, fresh adversarial
  review of one decision before an irreversible step or an untestable claim,
  with an opt-in second model (from addy `doubt-driven-development`).
- Behavioral evals: six cases under `evals/plugin/` for `claude plugin eval`
  (fires / stays-quiet pairs, a pressure case, the light router). Not run
  yet, so no numbers.
- CI: GitHub Actions runs `npm test` and shellcheck.

Strengths taken from mattpocock/skills, folded into existing skills; no new
skill, router row, or description change.

- `executing-plans/assets/pr-body.md`: PR body with a summary visual,
  before/after evidence, spec criteria, merge danger (one-way or two-way
  door, blast radius), and the run's rulings.
- `systematic-debugging`: a human-in-the-loop loop as the last resort before
  stopping, with `scripts/hitl-loop.sh`, which the user runs through the `!`
  prefix.

## 0.9.0 - 2026-11-09

- Renamed `domain-modeling` to `defining-terms`: the old name read as
  entity/aggregate design, which belongs to `coding-principles`. Call it with
  `legion:defining-terms`.
- ADRs moved to `brainstorming`, where trade-off decisions are made:
  `references/adr-format.md`, a direct entry for "record an ADR for X", and
  the three-test offer (hard to reverse, surprising, real trade-off) when the
  design doc is written. `defining-terms` now covers `GLOSSARY.md` only.

## 0.8.0 - 2026-11-09

- Subagent dispatch is now concrete in every skill that dispatches one:
  `subagent_type: "general-purpose"` (never `fork`) and an explicit `model`
  alias. `executing-plans` maps roles to `haiku` / `sonnet` / `opus`, and
  escalates a `haiku` implementer that blocks or fails review twice.
  `code-review`, the brainstorming builder check, and grilling lookups now
  name their model.
- Every implementer subagent runs in its own worktree
  (`isolation: "worktree"`). It checks the isolation first, resets to `BASE`
  (native worktrees branch from the default branch), and installs
  dependencies. The controller pins the head as `legion/<plan>/task-N`,
  confirms its own tree is untouched, reviews `BASE..pin`, then
  fast-forwards and removes the worktree. A failed isolation check sends the
  run inline. Reviewers and lookups stay read-only, with no worktree.
- Mode choice: an XS task stays inline unless context is about half used,
  and every subagent task is inline when the Agent tool has no worktree
  isolation. Implementers still run one at a time.
- Fixed file names `task-N-diff.txt` and `task-N-report.md`, and a
  `Dispatch:` ledger line, so a run can resume a review after compaction.

## 0.7.0 - 2026-11-09

- Merged `test-driven-development` and `verification-before-completion` into
  `executing-plans`, now the single skill for any code change (10 skills).
  It states four rules (spec first, test first, principles, evidence), adds
  a quick path for work without a plan, and carries the TDD cycle and the
  evidence gate; test-quality examples moved to
  `references/test-quality.md`.
- `executing-plans` chooses inline or subagent work per task itself (plan
  length, task size, coupling, context left) and adds a fresh task reviewer
  for risky tasks; `writing-plans` no longer asks the user to pick a mode.
- Router: one row for all coding; a gotcha keeps the evidence rule for
  non-code completion claims. `systematic-debugging`,
  `security-and-hardening`, and `coding-principles` now point at
  `legion:executing-plans`.

## 0.6.0 - 2026-11-09

- Thinking models placed where they change a decision, with no new skill:
  - `writing-plans`: Pareto slice order after the tracer bullet (`Slice order`
    line; the low-value tail is proposed for later, never dropped silently)
    and a pre-mortem step (inversion): three likely failure reasons, each
    with a countermeasure. Plan template gains both.
  - `brainstorming`: a Pareto cut proposed while sizing the work; the Black
    hat inverts each approach and, for projects, traces second-order effects
    over a White-hat system map.
  - `code-review`: a blast-radius checklist item (callers, contracts, data,
    runtime loops) and Minor findings folded once past five.
  - `systematic-debugging`: a gotcha for symptoms caused by loops in the
    system.

## 0.5.0 - 2026-11-09

- Merged `grilling` into `brainstorming` and removed the `grilling` skill. The
  procedure moved to `skills/brainstorming/references/grilling.md`;
  brainstorming gains a grill-only entry (step 1) for stress-testing an
  existing plan, decision, or idea without a design doc, and its description
  and router row now carry the "grill me" / "poke holes" triggers.

## 0.4.0 - 2026-11-09

- `brainstorming` gains three thinking steps, scaled by work size:
  a first-principles pass (goal, facts, hard constraints, questioned
  assumptions, rebuilt approach) before approaches; a Six Thinking Hats
  evaluation of the approaches (de Bono's "choosing between alternatives"
  sequence); and a mandatory `legion:grilling` pass on the chosen design.
  Procedures live in `references/first-principles.md` and
  `references/six-thinking-hats.md`; the design-doc template records both.
- Router row and description for `brainstorming` now cover the case where the
  user already explained what and why and only asks for approaches; a smoke
  test showed the old "intent not fully settled" wording made the model skip
  the skill there.

## 0.3.0 - 2026-11-09

- New `coding-principles` skill: picks one primary rule set (plus at most one
  companion) from 14 classic-book distillations by agent-rules-books, following
  its compatibility matrix; the `mini` files ship unchanged in `references/`.
- Spec-driven: TDD starts by pinning acceptance criteria and traces every test
  to one; plan tasks name the spec requirement they implement.
- Best practice wired through the pipeline: plans record `Design principles`;
  executor, implementer, and both reviewers load and check the same sets; TDD
  refactors by them and starts legacy changes with characterization tests.
- `trigger-evals --verbose` lists positive prompts that missed rank 1.
- From real-execution smoke tests: `coding-principles` description now names the
  verbs users say (refactor, clean up, make readable) after a refactor prompt
  triggered no skill; gotchas added for skill-relative `references/` paths and
  for keeping characterization tests in the suite.

## 0.2.0 - 2026-11-09

- Replaced `writing-skills` with `skill-creator` (from duongot-skills; `name`
  renamed to match its directory, which the original failed).
- Rewrote every other skill with `skill-creator` to the agentskills.io standard:
  what-then-when descriptions, Workflow / Gotchas / Output format bodies, long
  templates moved to `assets/`, when-to-read for every reference, reasons instead
  of ALL-CAPS rules; `license` and `metadata.author` frontmatter.
- `npm run validate:spec` runs skill-creator's validator on every skill (needs python3).
- Repo validator accepts all spec fields and enforces what-then-when descriptions.

## 0.1.0 - 2026-11-09

First skeleton.

- Claude Code plugin manifest and local marketplace (`legion-dev`).
- SessionStart hook that injects the light `using-legion` router.
- Twelve skills: using-legion, brainstorming, grilling, domain-modeling,
  writing-plans, executing-plans, test-driven-development, systematic-debugging,
  verification-before-completion, code-review, security-and-hardening,
  writing-skills.
- Zero-dependency checks: structural validator, lexical trigger evals, hook test.
