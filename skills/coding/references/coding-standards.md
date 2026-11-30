# Coding Standards

Read this when a change adds a module, layer, interface, parameter, or
dependency, edits code that has no trustworthy checks, or crosses a process
or network boundary. It lists the rules a fluent coding agent breaks most
often, each as a trigger and what to do; the basics every model knows are
left out. The project's own conventions and standing rules win over every
line here.

## Contents

- [Design: earn every piece](#design-earn-every-piece)
- [Interfaces and names](#interfaces-and-names)
- [Changing existing code](#changing-existing-code)
- [Code without checks](#code-without-checks)
- [Errors and boundaries](#errors-and-boundaries)
- [Calls across a process or network](#calls-across-a-process-or-network)
- [Data that is stored or derived](#data-that-is-stored-or-derived)
- [When rules pull against each other](#when-rules-pull-against-each-other)

## Design: earn every piece

| When you are about to | First |
|---|---|
| Add a wrapper, helper, service, facade, layer, or pattern | Name the complexity it hides from its callers today. If it only forwards calls, inline it |
| Add an interface or base class with one implementation | Keep the concrete type; extract the interface when the second implementation exists |
| Add a parameter, option, flag, or callback "for flexibility" | Leave it out until a criterion needs it; every option doubles the cases to check |
| Copy a block for the third time | Extract it now; two copies are cheaper than the wrong abstraction |
| Add a dependency | Use what the project and its platform already have; a new package is a change to review (see `references/trust-boundaries.md`) |
| Wrap a framework feature | Use the framework directly; a wrapper hides its documentation and its upgrades |

Split or merge code by the complexity a reader must hold, not by line
count, call order, or habit. A ten-line function whose four callers must
each know its quirks is worse than a forty-line one they can call blind.

## Interfaces and names

- Name things after the terms of the spec and design doc, one term per
  concept, so a criterion can be found in the code by its words.
- A boolean parameter that switches behavior is two functions sharing a
  name: split it, or pass a value of a closed set (an enum) when the cases
  really share the work.
- A function either answers a question or changes state. One that does both
  surprises the caller who only asked.
- Names say what something is for, not how it works (`overdueInvoices`, not
  `filterByDateLoop`), and one concept keeps one name across code, checks,
  and spec.
- Use the type system for what it can hold: a closed set is an enum, an id
  is its own type where the language allows, a value that must be valid is
  validated once where it is built.

## Changing existing code

- Keep structural change and behavior change in separate steps, each with
  the checks green: first make the change easy, then make the easy change.
  Rename, move, extract, or inline in one step; change what the code does in
  another.
- Change the smallest region the criteria need. Reformatting, reordering,
  or renaming beyond it makes the diff unreviewable and the revert
  dangerous.
- A smell in code you touch is fixed only when it blocks the change or makes
  it unsafe. Others go in the report as findings, with a location, so the
  user decides.
- Follow the patterns the surrounding code already uses (error style,
  module layout, test style), even where you would choose differently. A
  second style in one codebase costs every later reader.

## Code without checks

Code without trustworthy checks is legacy code, whatever its age.

1. State the behavior the change needs and the current behavior that must
   remain (the Unchanged criteria) before editing.
2. Write characterization checks: run the code on real inputs and pin what
   it does now, including what looks wrong. A suspicious result is reported
   as a finding, not silently fixed inside the change.
3. When the code cannot be called from a check (hard-coded dependencies, a
   global, a side effect in a constructor), add the smallest seam that lets
   the check substitute or observe it: a parameter with the old value as
   default, an extracted function, an injected clock.
4. Prefer adding new code beside the old (a new function the old one calls,
   a wrapper around it) to editing a long untested routine in place; the new
   code can be built test-first while the old stays pinned.

Mocking around code you cannot test, instead of adding a seam, leaves the
untestable structure in place and checks nothing real.

## Errors and boundaries

- Validate input where it crosses a trust boundary (a request, a file, a
  queue message, a model's output) and nowhere else; inside, assert the
  assumptions you rely on.
- Remove error cases by design where you can: an operation that is safe to
  repeat, an empty collection instead of null, a constructor that cannot
  build an invalid value. Each error a caller must handle is a branch to get
  wrong.
- Never swallow an error to keep a check green. Handle it, or let it reach a
  layer that can, with the context needed to act on it.

## Calls across a process or network

- Every outbound call gets an explicit timeout; library defaults are often
  infinite.
- Retry only failures that can pass on retry (a timeout, a 503), with a cap,
  backoff, and jitter. A validation error or a 4xx retried is the same
  failure, more often.
- Bound every queue, buffer, pool, and cache, and say what happens when it
  is full.
- A response from another service is input: validate it before it changes
  state.

## Data that is stored or derived

- Name the source of truth. A cache, index, or read model is derived: say
  how it is updated, how stale it may be, and how it is rebuilt.
- A consumer of messages or webhooks must be safe when the same message
  arrives twice: a deduplication key or a transition that is naturally
  idempotent.
- A schema or format change must work while old and new code run side by
  side: readers tolerate both shapes until every writer has moved. The
  staging belongs in the plan (`legion:planning`).

## When rules pull against each other

| Pull | Default |
|---|---|
| Small functions vs. deep modules | Small inside a module, deep at its interface: a caller sees few functions that do real work |
| Remove duplication vs. avoid the wrong abstraction | Duplicate until the third case shows what varies |
| Clean up what you see vs. do not widen the task | Clean up only what blocks the change; report the rest |
| The book's pattern vs. the project's pattern | The project's, unless its standing rules ask for the change |
| A domain model vs. a plain script | A plain function or script for a short flow with few rules; a model when rules interact and must stay consistent |
