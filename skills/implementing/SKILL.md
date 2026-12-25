---
name: implementing
description: >-
  Implements and tests changes to code, configuration, infrastructure
  definitions and data migrations. Use when answering
  requests to implement or change behavior, even if the entire function is
  pasted inline and the answer looks obvious. Includes "make this handle",
  "support this format", "fix this" with a known cause, "build this feature",
  "refactor without changing behavior", "prove nothing else changed" and
  "no tests needed". Covers spec-first development, OpenSpec deltas, test-first TDD and
  red-green-refactor.
license: MIT
metadata:
  author: ongtungduong
---

# Implementing

## Choose the work

Use `legion:brainstorming` for unsettled direction, offer `legion:planning`
for several unplanned tasks, and use `legion:diagnosing` for unknown causes.
Use `legion:operating` to assess risk, apply a change to a live target
or verify its health. For example, writing a migration belongs here.
Running it against an environment belongs to `legion:operating`.
Answer concept questions and handle mechanical edits directly.

## Workflow

1. **Find the contract.** For a self-contained snippet, work from the supplied
   code. Keep the answer and checks inline unless asked to edit files.
   In a project, check standing rules, callers, living specs, tests and
   verification commands. Run checks as the project's gate does: the same
   package or workspace, toolchain version and command. Reuse approved
   decisions and any failing reproduction.
2. **State what must hold.** For a small change, state the expected change and preserved behavior briefly. For a written spec, use
   New (N1), Unchanged (U1) and My calls (C1, assumptions with expected
   results). Include boundaries and misuse where relevant. Ask about choices
   that change scope. For one settled change to existing behavior, proceed
   inline. Prefer a compatible extension over inventing a new interface.
3. **Respect approval.** For a new feature, public interface or several
   changes with unresolved scope or behavior, present the choices in a spec
   and wait for approval to avoid committing callers to guessed behavior.
   Proceed directly when the contract is settled and implementation authorized.
   If files are unavailable, present it inline. An approved spec, design or
   plan task already authorizes its scope. For independently shippable
   capabilities, agree on the list and approve each separately.
4. **Protect existing behavior.** Run relevant checks before production edits.
   Pin an untested guard or another caller of a shared helper through its
   public interface. Investigate unexpected failures. Record unrelated
   failures and continue isolated work when safe.
5. **Build one observable slice.** Run a check for the next criterion.
   Confirm it fails for the intended reason, then make the smallest passing
   change. A setup error proves nothing. Rerun earlier checks and refactor
   while green. Repeat. For an existing patch, demonstrate the failure on
   the original in isolation, preserving the user's work.
6. **Verify.** Run required project gates. Prefer the full suite. When
   project rules allow targeted checks for isolated work, explain the scope
   and report omissions. Compare the diff
   with the criteria for omissions, unrequested behavior and untested paths.
   Fold accepted deltas when shipping.

## When more context matters

- For a written spec use [assets/spec-template.md](assets/spec-template.md).
  For existing specs, deltas or shipping read [references/specs.md](references/specs.md).
  Include complete MODIFIED blocks and a REMOVED block with reason and
  migration for each retired requirement. Folding replaces whole blocks.
  For a new living spec use [assets/living-spec-template.md](assets/living-spec-template.md).
- For permissions, secrets, paths, dependencies, outbound requests or
  untrusted input read [references/trust-boundaries.md](references/trust-boundaries.md).
- For independent feature checks, test boundaries or stand-ins read
  [references/writing-checks.md](references/writing-checks.md).
- For legacy seams, new abstractions or process boundaries read
  [references/coding-standards.md](references/coding-standards.md).
- For unresolved method choices or requested external guidance consult
  [references/providers.md](references/providers.md).

## Gotchas and output

- Keep failures visible. Change an expectation only for a changed requirement,
  updating the spec first. Never weaken a check to pass.
- For a quick change, lead with the result. For “no tests needed”,
  include two input → output examples without a test harness. Omit examples
  if the user requests code only.
- Report assumptions, commands, result lines, failures and checks left unrun.
  When execution is unavailable, give exact input and expected output for
  both new and preserved behavior. For each assumption, show one
  unspecified input → expected result the user can correct. Distinguish
  expected from observed results.
