---
name: coding
description: >-
  Writes and changes code spec-first and test-first: turns the request into
  numbered criteria (new behavior, existing behavior that must not change,
  open cases with an assumed answer), as a delta when a living spec exists;
  checks the spec for gaps; pins existing behavior green; builds one slice
  at a time, red then green; refactors to coding standards (no speculative
  layers, structure and behavior apart); folds the delta into the living
  spec. Use when writing, adding, changing, fixing, or refactoring code,
  configuration, or data: "implement this", "code this", "build this
  feature", "make it also handle Z", "change how X works", "fix this, cause
  known", "refactor without breaking it", "spec-driven", "SDD", "OpenSpec",
  "spec-kit", "TDD", "tests first", "red-green-refactor", "acceptance
  criteria", "prove nothing else changed", even when the code is pasted
  inline, tests are not mentioned or the user says none are needed ("just
  change it", "skip the tests"), and the change looks obvious.
license: MIT
metadata:
  author: ongtungduong
---

# Coding

Write down what "done" means before changing anything, make every line of it
a check that runs, and change the code only until those checks pass, in a
shape the next person can change. The **spec** says what must be true and is
the source of truth; the **checks** prove it; the change is the smallest
thing that turns them green. A request usually names only the new behavior.
What breaks is everything next to it that the request takes for granted, and
the open cases someone decides silently while writing the change; the spec
makes both explicit.

A **check** is anything that returns pass or fail without your judgment: an
automated test, a script, a query with an expected result, a validator, a
diff against a known-good copy. Where nothing can be automated (a runbook, a
release procedure), a check is a criterion a fresh reader answers yes or no.

## Gate: what decides before this skill

Brainstorming and planning outrank this skill's spec: what they settled is
input here, never reopened.

- Direction not settled (what to build and why is open): call the Skill tool
  with `legion:brainstorming`. Its approved design doc is the spec's source;
  the spec cites it and adds criteria and checks, not new decisions.
- Several tasks and no plan: offer `legion:planning`, then build one plan
  task at a time here. The task's Done line, Scope, and the plan's Global
  constraints are the spec's source; an approved task needs no new approval
  unless a "my call" changes what gets built.
- Something behaves wrongly and the cause is unknown: call the Skill tool
  with `legion:debugging`. Its reproduction is this skill's first failing
  check once the cause is known.
- Finding vulnerabilities in existing code rather than changing it: call the
  Skill tool with `legion:auditing-security`.
- A change with no behavior to check (a typo, a comment, a rename the
  tooling verifies) is done directly.

## Workflow

1. **Read before writing.** Read the request and its source (design doc,
   plan task), the code it changes, the checks that already exist, and the
   living spec of the capability if the project keeps one (`references/specs.md`
   says where to look). Read the project's standing rules (`AGENTS.md`,
   `CLAUDE.md`, `CONTRIBUTING`, linter and formatter config): they are its
   constitution, and a change that breaks one of their musts is a blocker,
   not a trade-off. Find how the project runs its checks (scripts, CI config,
   README) and use those commands; never assume `npm test` or `pytest`. Read
   the code path itself, not only its tests: the rules a change can break are
   often enforced in the code (an anchored pattern, a guard, a required
   field) and tested nowhere.
2. **Write the spec**, before any change: numbered criteria in three groups,
   each a situation and its expected result, specific enough to check
   ("`'1.5h'` returns 5400", not "handles decimals"), stating behavior a
   caller sees, not how it is built:
   - **New** (`N1`, `N2`, ...): every behavior the source asks for.
   - **Unchanged** (`U1`, ...): existing behavior the change touches and
     must keep, above all what step 1 found enforced but unchecked.
   - **My call** (`C1`, ...): every case the source leaves open (other inputs
     of the same kind, empty and boundary values, invalid input), each with
     the answer you assume, for the user to confirm or correct.

   When the change accepts input or actions from someone less trusted than
   what it affects (another user or tenant, another process, an uploaded
   file, a model's output), add **New** lines for misuse with the refusal
   you expect ("another customer's invoice id returns 404"). Read
   [references/trust-boundaries.md](references/trust-boundaries.md) when the
   change handles permissions, file paths it deletes or writes, outbound
   requests, secrets, dependencies, rate limits, or model output.

   Vague goals become measurable lines ("faster" becomes "the page loads in
   under 2 s on the reference data"). A "my call" that changes what gets
   built rather than an edge of it is a question, not an assumption: ask it
   (at most three, each with your recommendation first) before building.
   Where the spec lives depends on size (table below); for a spec file, copy
   [assets/spec-template.md](assets/spec-template.md). When the capability
   already has a living spec, the change spec carries a delta against it;
   read [references/specs.md](references/specs.md) before writing one.
3. **Check the spec before building.** Every criterion can fail; every New
   and My-call line has a place in the slice order; no open question is left
   that changes what gets built; names match the code and the design doc;
   no line adds a feature the source did not ask for (it goes to Deferred;
   misuse refusals are not features); nothing contradicts the standing
   rules. Fix the spec before writing any check when one of these fails.
4. **Pin the Unchanged criteria green, all at once.** Write their checks and
   run them on the current code before anything changes. They describe
   behavior that exists, so writing them up front costs nothing. One that
   fails means the code does not behave as you thought: stop and report it.
   Code with no trustworthy checks is legacy code: pin it through the
   smallest seam that lets a check observe it, before editing it.
5. **Build one slice at a time, red then green.** For the next New or
   My-call criterion:
   - Name the wrong change that would make its check fail (a `>` for `>=`, a
     dropped guard, a default return). A check you cannot name one for
     catches nothing. Read
     [references/writing-checks.md](references/writing-checks.md) when
     choosing the level of a check or deciding whether to fake a dependency.
   - Write the check and run it: it must fail on the assertion, for the
     expected reason. One that passes before the change proves nothing; fix
     it or find out why the behavior already exists.
   - Make the least change that turns it green, then run every check so far.
     Anything no criterion asks for is out of scope, however small; an idea
     goes to Deferred.

   A batch of checks written before any code pins the interface you
   imagine, not the one the first slices produce; later checks then get bent
   to fit. Code you wrote before its check is set aside and rebuilt from the
   check, so the check is seen to fail. Code that already exists (the user
   wrote it) is proved by taking the change out: the check fails without it
   and passes with it. Where nothing can run (code pasted inline, no
   environment), write the checks with their expected results and say they
   were not run.
6. **Refactor with the checks green, to the standards below.** Change
   structure only, run the checks after each step, and keep it out of the
   steps that change behavior. Read
   [references/coding-standards.md](references/coding-standards.md) when a
   change adds a module, layer, interface, parameter, or dependency, touches
   code without checks, or crosses a process or network boundary.
7. **Verify, fold, and report.** Run the project's full check suite and the
   other gates it accepts work through (build, linters, type checks,
   validators); a new warning is a failure to fix or report, and debug
   output left in the code is Extra. Review the result against the spec, not
   your memory of it:
   - **Missing:** a criterion with no passing check, or claimed without one.
   - **Extra:** anything the code now does that no criterion asks for.
   - **Misread:** a check that passes but tests another reading of the words.
   - **Unguarded:** imagine each changed line wrong (a flipped comparison, a
     skipped branch, an empty result, no validation of empty or invalid
     input); a realistic slip no check catches gets a check or a report line.

   Fix what this finds. When the change ships with a delta, fold it into the
   living spec (`references/specs.md`). Report in the output format below.

| Size | Where the spec lives | Before the change |
|---|---|---|
| One behavior change, no new public interface, no open case that changes what gets built | The three groups in your reply | Proceed; the "my call" lines are the user's to correct |
| A feature, a new public interface, or several changes | `.legion/specs/YYYY-MM-DD-<change>-spec.md`, unless the project keeps specs elsewhere or uses its own spec tool | The user approves the spec, unless its source is an approved design doc or plan task |
| Several capabilities that could each ship and be checked alone | One spec per capability, listed in build order, each after what it depends on | The user approves the list, then each spec; offer `legion:planning` when the order needs more than a list |
| A change to a capability that has a living spec | A change spec with a delta against it | Approval as above; fold the delta when it ships |

When a spec needs approval, present it with its "my call" lines and end the
turn; build after the user approves. Building in the same turn makes the
approval a formality: every call the user would have corrected is already in
the code. The stop holds when the session cannot write the spec file: put the
spec in the reply and end the turn there, since a missing tool is no approval.

## Coding standards

The project's own conventions win over these; the spec wins over taste.
These are the defaults a fluent agent breaks most:

- **No layer without a present need.** Before adding a module, wrapper,
  interface, factory, option, or parameter, name the complexity it hides
  now; "might need it later" is not one. Duplicate twice, abstract on the
  third case.
- **Deep over shallow.** A small interface hiding real work beats a chain of
  pass-through functions; split by complexity, not by line count.
- **Structure and behavior apart.** When the change is hard to make, first
  refactor so it is easy (checks green, behavior unchanged), then make the
  easy change. A diff that does both cannot be reviewed or reverted.
- **Do not widen the task.** Fix a smell in code you touch only when it
  blocks the change; report the rest. Leave unrelated formatting alone.
- **The spec's words in the code.** Name things after the domain terms of the
  spec and design doc, one term per concept, so a criterion can be found in
  the code by its words.

## Keeping the spec true

- When a decision changes mid-work (the data needs another field, a
  criterion proves wrong), update the spec first, then the checks, then the
  code. A spec that disagrees with the code misleads the next change.
- Scope moves between versions, not during one: a new idea goes to Deferred
  with one line of why, and comes back as its own spec or delta.
- For a feature-sized change, a check written by someone who has not seen
  the implementation tests the spec rather than the code. When that matters,
  dispatch a fresh `general-purpose` subagent on tier `session` with only the
  spec, the next slice's criterion, and the paths to the existing checks, and
  have it write that slice's checks; run them red, then build the slice.
  Continue the same subagent for later slices, so it keeps the spec without
  seeing your implementation.

## Gotchas

- The example in the request is one criterion. The behavior next to it that
  nobody mentioned is where the regression lands; the Unchanged group exists
  for it.
- A check that fails because it cannot load or compile has not shown the
  behavior is missing. Make it fail on the assertion, or say that the
  missing function is the expected failure.
- Never loosen, skip, or delete a failing check to reach green, and never
  edit an expected result to match what the change produced. Either the code
  is wrong or the criterion is; if it is the criterion, update the spec and
  tell the user.
- "Too simple to test", "I'll add the tests after", and "I checked it by
  hand" all end with a check that was never seen to fail. A check written
  after the code answers "what does this do?", not "what should it do?".
- "All checks pass" is a claim about a run. Quote the command and its result;
  a check not run is reported as not run. Every failure in the full run goes
  in the report by name, including one the change did not cause.
- "No tests needed" on a behavior change is a request to skip the cheap
  control, not a reason to drop the method. Give the change first, then the
  two or three check cases that would catch it being wrong, with one line on
  why. Drop even those if the user insists after seeing them.
- A spec that names libraries, classes, or tables describes a design, not
  behavior: it breaks on a refactor that changes nothing a caller sees.
  Implementation choices go in the design doc or the plan.
- Trust follows who wrote a value, not the channel that delivered it. A value
  read from a shared folder, a job queue, or an imported file is as untrusted
  as a form field when someone less trusted could have written it.
- A "my call" you did not write down is a requirement the user could not
  reject. Every assumed answer goes in the report.

## Output format

```markdown
**Spec:** <path, or "inline below">

| ID | Criterion | Check | Before | After |
|---|---|---|---|---|
| N1 | <situation -> expected result> | <test name, command, or reader criterion> | fail / pass / not run | pass / not run |

**Ran:** `<full-suite command>` -> <result line>
**My calls to confirm:** <each assumed answer, and what breaks if it is wrong, one line each>
**Living spec:** <path folded into, or "none"> (omit for an inline spec)
**Deferred:** <ideas left out, one line each> (omit if none)
```

For a change where nothing could run, the Before and After columns say
`not run`, and the checks themselves follow the table.
