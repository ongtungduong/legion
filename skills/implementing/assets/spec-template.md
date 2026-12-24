# Spec: <change name> - V<n>

Status: proposed | approved | implemented
Source: <design doc, plan task, ticket, or "request of YYYY-MM-DD">
Capability: <living spec path this change updates, or "new: <capability>">

## Objective

<What changes and why, for whom. One short paragraph. Decisions already made
in the source are cited, not restated.>

## Criteria

Each line is a situation and its expected result a caller can observe,
specific enough to check. IDs name the checks.

### New

- N1: <situation> -> <expected result>

### Unchanged

- U1: <existing behavior the change touches> -> <result it keeps>
  (or: living spec "<Requirement>" / "<Scenario>")

### My call (confirm or correct)

- C1: <open case> -> <assumed result> (why this answer)

<!-- Delta: only when the capability has a living spec. Requirement blocks
in the living-spec format, at the same heading depths; omit the sections
that stay empty. -->

## ADDED Requirements

### Requirement: <name>
The <subject> SHALL <behavior>.

#### Scenario: <name>
- **WHEN** <situation>
- **THEN** <expected result>

## MODIFIED Requirements

<The whole requirement block copied from the living spec, then edited, with
every scenario it keeps.>

## REMOVED Requirements

### Requirement: <name>
**Reason**: <why it goes>
**Migration**: <what callers do instead>

## Checks

- Focused: `<command that runs only the new and touched checks>`
- Full: `<the project's full check command, and every other gate it accepts work through>`
- Slices: <the New and My-call IDs in the order they will be built, one at a time>

## Boundaries

- Always: <what every change here does, e.g. run the full suite before hand-off>
- Ask first: <changes that need the user's go-ahead, e.g. new dependencies, schema or format changes>
- Never: <e.g. edit generated or vendored files, weaken a check to pass>

## Out of scope (Deferred)

- <idea> - <why it waits>

## Open questions

- <only what changes what gets built, with your recommendation>
