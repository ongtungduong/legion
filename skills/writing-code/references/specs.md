# Specs: Living Specs, Deltas, and Folding

Read this when the capability a change touches already has a spec, when a
feature-sized change creates the first spec for a capability, or when a
change ships and its delta is folded in. It describes two kinds of spec:
the **living spec** of a capability, which says what the system does as
built, and the **change spec**, which says what one change adds, alters, or
removes.

## Contents

- [Where specs live](#where-specs-live)
- [Living spec format](#living-spec-format)
- [Delta rules](#delta-rules)
- [Checking a spec](#checking-a-spec)
- [Folding a delta when the change ships](#folding-a-delta-when-the-change-ships)

## Where specs live

Look in this order and use the first that exists:

1. The project's own spec tool. `openspec/` (OpenSpec): living specs are
   `openspec/specs/<capability>/spec.md`, a change is a folder in
   `openspec/changes/<change>/` with `proposal.md`, delta specs under
   `specs/`, and `tasks.md`; run `openspec validate --strict` as a gate.
   `specs/NNN-<feature>/` with `spec.md`, `plan.md`, `tasks.md` (spec-kit):
   the feature's `spec.md` is the change spec, and `.specify/memory/constitution.md`
   is part of the standing rules. Follow the tool's layout and format; this
   skill's method (criteria groups, checks red before green) still applies
   inside it.
2. A specs or docs folder the project already keeps for behavior.
3. Legion's default: living specs in `.legion/specs/<capability>/spec.md`,
   change specs in `.legion/specs/YYYY-MM-DD-<change>-spec.md`, next to the
   design docs `legion:brainstorming` writes there.

A capability is named after durable behavior (`invoice-export`,
`session-auth`), not after the work (`add-csv-button`). Reuse an existing
capability folder before creating a near-duplicate one; two specs for the
same behavior drift apart.

No living spec is created for a one-line change sized for an inline spec.
The first feature-sized change to a capability creates its living spec when
it ships.

## Living spec format

Copy `assets/living-spec-template.md` (path from the skill root).
The format matches OpenSpec's, so a project can adopt that tool later
without a rewrite:

```markdown
### Requirement: Decimal hours
The parser SHALL accept a decimal number of hours.

#### Scenario: Decimal hours alone
- **WHEN** the input is "1.5h"
- **THEN** the result is 5400 seconds
```

- Every requirement has at least one scenario; a requirement no scenario
  exercises cannot be checked, so it is a wish.
- Each scenario is one check: its name is the check's name, so a failure
  points at the requirement it breaks.
- `SHALL` or `MUST` for what is required; "should" and "may" leave the
  reader to decide, which is what the spec exists to prevent.
- Scenarios use exactly four `#` and requirements three; tools that parse
  the format skip a scenario at another depth without an error.
- The text describes what a caller observes. If the code could change
  without changing anything a caller sees, that detail does not belong here.

## Delta rules

A change spec for a capability with a living spec carries one `##` section
per kind of change, at the heading depths of the living spec, so a tool or a
reader can apply it block by block:

- **ADDED Requirements**: new requirements, in the living-spec format. A
  new concern next to existing behavior is ADDED, not MODIFIED.
- **MODIFIED Requirements**: the whole requirement block copied from the
  living spec, then edited, with every scenario it keeps. Folding replaces
  the old block with this one, so a partial copy silently deletes the
  scenarios left out.
- **REMOVED Requirements**: the requirement's name, a `**Reason**` line, and
  a `**Migration**` line showing the replacement callers can use.
  When retiring an accepted input form, remove its standalone requirement
  here and record its rejection under the surviving validation rule.
  This keeps both the migration and the new error behavior explicit.
- **RENAMED Requirements**: `FROM:` and `TO:` lines, when only the name
  changes.

The criteria groups map onto the delta: New lines become ADDED or MODIFIED
scenarios; Unchanged lines name living-spec scenarios the change must keep
(cite them by requirement and scenario name instead of restating them); My
call lines become scenarios once the user confirms them, and stay out of the
delta until then.

## Checking a spec

Before building, read the spec, its source (design doc or plan task), and
the living spec together, and fix the spec for each finding:

| Finding | Example |
|---|---|
| A criterion that cannot fail | "handles errors gracefully" |
| A requirement with no scenario, or a scenario with no expected result | `#### Scenario: empty input` with no THEN |
| Two criteria that contradict each other or the living spec | N2 says round half up, an existing scenario says banker's rounding |
| A term that means one thing in the design doc and another in the spec | "account" vs. "workspace" for the same thing |
| A line the source never asked for | a retry policy in a spec for a format change |
| An open question that changes what gets built | who may delete an export |
| A conflict with a must in the standing rules | a new dependency where the rules say ask first |

Contradictions with the standing rules are blockers: change the spec or ask
the user, never weaken the rule to fit.

## Folding a delta when the change ships

After the full suite passes and the change is accepted:

1. Apply the delta to the living spec: ADDED requirements are appended,
   MODIFIED blocks replace the block of the same name, REMOVED blocks are
   deleted, RENAMED headings change.
2. Add each confirmed My-call answer as a scenario under its requirement.
3. Bump the living spec's version line and point its history line at the
   change spec.
4. Set the change spec's `Status:` to `implemented`. Keep the file: it is
   the record of why the behavior changed.
5. Check that every scenario in the living spec still names a check that
   exists; a renamed or deleted check leaves a requirement unguarded.
