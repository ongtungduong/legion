---
name: writing-code
description: >-
  Writes and changes code spec-first and test-first: states what done means
  as numbered criteria (new behavior, existing behavior that must not
  change, open cases with an assumed answer), pins existing behavior green,
  builds one slice at a time red then green, refactors to coding standards
  (no speculative layers), and keeps a living spec current. Use before
  writing or editing any code, configuration, or data that changes behavior,
  including a one-line edit, a function pasted inline in the chat, and a
  change that looks too small or obvious to need a method: "implement this",
  "code this", "make X do Y", "make it also handle Z", "change how X works",
  "fix this, cause known", "refactor without breaking it", "build this
  feature", "spec-driven", "SDD", "OpenSpec", "spec-kit", "TDD", "tests
  first", "red-green-refactor", "acceptance criteria", "prove nothing else
  changed", even when tests are not mentioned or the user says none are
  needed ("just change it", "skip the tests").
license: MIT
metadata:
  author: ongtungduong
---

# Writing Code

You already write working code and tests. This skill adds what a fluent
agent skips: a written spec that names the behavior next to the change, not
only the change; proof that each check can fail; a stop where a person
approves what gets built; and a report that shows what ran. The **spec** is
the source of truth, the **checks** prove it, the change is the smallest
thing that turns them green.

A **check** is anything that returns pass or fail without your judgment: a
test, a script, a query with an expected result, a validator. Where nothing
can be automated, a check is a criterion a fresh reader answers yes or no.

## Gate: what decides before this skill

Brainstorming and planning outrank this skill's spec: what they settled is
input here, never reopened. To load a skill on Claude Code, call the Skill
tool with its qualified name. On Codex, read and follow its installed
`SKILL.md` at the location the session lists.

- Direction not settled (what to build and why is open): load
  `legion:brainstorming`. Its approved design doc is the spec's source.
- Several tasks and no plan: offer `legion:planning` and load it on
  acceptance, then build one plan task at a time here. The task's Done
  line, Scope, and the plan's Global
  constraints are the spec's source; an approved task needs no new approval
  unless a "my call" changes what gets built.
- Something behaves wrongly and the cause is unknown: load
  `legion:debugging`. Its reproduction is the first failing check here.
- For a defensive security review, load `legion:operating`.
- A change with no behavior to check (a typo, a comment, a rename the
  tooling verifies) is done directly.

## Workflow

1. **Read before writing.** The code path the change touches (not only its
   tests), the checks that exist and the command that runs them (scripts, CI
   config; never assume `npm test`), the capability's living spec (look in
   `.legion/specs/<capability>/spec.md`, `openspec/specs/`, and `specs/`;
   `references/specs.md` covers other layouts), and the
   project's standing rules (`AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING`, linter
   config). A must in those rules is a blocker, not a trade-off. Rules a
   change can break are often enforced in the code (an anchored pattern, a
   guard, a required field) and tested nowhere: list them.
2. **Write the spec** before any change: numbered criteria, each a situation
   and its result a caller sees, specific enough to fail ("`'1.5h'` returns
   5400", not "handles decimals"):
   - **New** (`N1`, ...): every behavior the source asks for.
   - **Unchanged** (`U1`, ...): existing behavior the change touches and must
     keep, above all what step 1 found enforced but unchecked.
   - **My call** (`C1`, ...): every case the source leaves open (other inputs
     of the same kind, empty and boundary values, invalid input), each with
     the answer you assume.

   When the change accepts input from someone less trusted than what it
   affects (another user or tenant, an uploaded file, a queue, a model's
   output), add **New** lines for misuse with the refusal you expect
   ("another customer's invoice id returns 404"). Read
   [references/trust-boundaries.md](references/trust-boundaries.md) when the
   change handles permissions, paths it writes or deletes, outbound
   requests, secrets, dependencies, or model output. A "my call" that changes
   what gets built is a question: ask it (at most three, recommendation
   first).

   A spec file (sizes below) is a copy of
   [assets/spec-template.md](assets/spec-template.md). When the capability
   has a living spec, the change spec carries a delta against it (ADDED,
   MODIFIED with the whole requirement block, REMOVED with a reason and a
   migration): read [references/specs.md](references/specs.md) before
   writing it.
3. **Check the spec.** Every line can fail; nothing left open changes what
   gets built; names match the code and design doc; nothing adds a feature
   the source did not ask for (it goes to Deferred) or contradicts the
   standing rules.
4. **Pin the Unchanged lines green** on the current code, before editing.
   One that fails means the code does not behave as you thought: stop and
   report it. For code with no trustworthy checks, pin it through the
   smallest seam that lets a check observe it.
5. **One slice at a time, red then green.** For the next New or My-call
   line: name the wrong change its check would catch (a `>` for `>=`, a
   dropped guard); write the check and see it fail on the assertion; make
   the least change that passes; run every check so far. Code written before
   its check is set aside and rebuilt from the check; code that already
   exists is proved by taking the change out. Read
   [references/writing-checks.md](references/writing-checks.md) when
   choosing a check's level or whether to fake a dependency. Where nothing
   can run (code pasted inline, no environment), write the checks with their
   expected results and say they were not run.
6. **Refactor with the checks green**, structure only, in its own step. Read
   [references/coding-standards.md](references/coding-standards.md) when the
   change adds a module, layer, interface, parameter, or dependency, touches
   code without checks, or crosses a process or network boundary.
7. **Verify and report.** Run the full suite and the other gates the project
   uses (build, linters, type checks). Then review against the spec, not your
   memory of it: **Missing** (a line with no passing check), **Extra**
   (behavior no line asks for, debug output left in), **Misread** (a check
   that tests another reading of the words), **Unguarded** (a realistic slip
   in a changed line that no check catches). Fix what this finds, fold any
   delta into the living spec, report in the format below.

| Size | Where the spec lives | Before the change |
|---|---|---|
| One behavior change, no new public interface, nothing open that changes what gets built | The three groups in your reply | Proceed; the "my call" lines are the user's to correct |
| A feature, a new public interface, or several changes | `.legion/specs/YYYY-MM-DD-<change>-spec.md`, unless the project keeps specs elsewhere | The user approves the spec, unless its source is an approved design doc or plan task |
| Several capabilities that could each ship alone | One spec per capability, in build order | The user approves the list, then each spec |
| A change to a capability with a living spec | A change spec with a delta against it | As above; fold the delta when it ships |

When a spec needs approval, present it with its "my call" lines and end the
turn. Building in the same turn makes the approval a formality: every call
the user would have corrected is already in the code. The stop holds when
you cannot write the spec file: put it in the reply and end the turn.

## Rules that hold under pressure

- Never loosen, skip, or delete a failing check to reach green, and never
  edit an expected result to match what the change produced. Either the code
  or the criterion is wrong; if the criterion, update the spec and say so.
- "All checks pass" is a claim about a run: quote the command and its result
  line. A check not run is reported as not run; every failure in the full
  run is named, including one the change did not cause.
- "No tests needed" on a behavior change: give the change, then the two or
  three check cases that would catch it being wrong, with one line on why.
  Drop them if the user insists after seeing them.
- Every assumed answer is in the report. A "my call" left unwritten is a
  requirement the user could not reject.
- When a decision changes mid-work, update the spec first, then the checks,
  then the code. A new idea goes to Deferred, not into this change.
- For a feature-sized change where independent checks matter, a check
  written by someone who has not seen the implementation tests the spec,
  not the code: dispatch a fresh subagent on tier `session`
  (`general-purpose` on Claude Code, history inheritance off on Codex).
  Give it only the spec, the next slice's criterion, and existing check
  paths. Run its checks red, then build. Continue the same
  subagent for later slices. If delegation is unavailable, run the
  spec-derived checks inline and report any outstanding independent review.

## Gotchas

- The example in the request is one criterion. The regression lands in the
  behavior next to it that nobody mentioned; the Unchanged group is for it.
- A check that fails because it cannot load or compile has not shown the
  behavior is missing. Make it fail on the assertion.
- A spec that names libraries, classes, or tables describes a design, not
  behavior; it breaks on a refactor no caller can see.
- Trust follows who wrote a value, not the channel that delivered it: a file
  in a shared folder or a queued job is as untrusted as a form field.

## Output format

```markdown
**Spec:** <path, or "inline below">

| ID | Criterion | Check | Before | After |
|---|---|---|---|---|
| N1 | <situation -> expected result> | <test name, command, or reader criterion> | fail / pass / not run | pass / not run |

**Ran:** `<full-suite command>` -> <result line>
**My calls to confirm:** <each assumed answer, and what breaks if it is wrong>
**Living spec:** <path folded into, or "none"> (omit for an inline spec)
**Deferred:** <ideas left out, one line each> (omit if none)
```

For a change where nothing could run, Before and After say `not run`, and
the checks themselves follow the table.
