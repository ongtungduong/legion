---
description: 'Fixture case, needs `--scaffold`. The repo keeps a living spec for duration parsing in .legion/specs/duration-parsing/spec.md. The request changes one requirement (units in any order) and removes another (bare numbers as seconds). The skill should write a change spec whose delta copies the whole modified requirement with the scenarios it keeps, gives the removal a reason and a migration, and stop for approval without editing the code.'
expected_outcome: 'legion:implementing is invoked; a change spec is presented (inline or under .legion/specs/) with a MODIFIED requirement that keeps the existing unit-order and rejection scenarios it does not change, a REMOVED requirement for bare numbers with a reason and a migration, and a request for approval; src/duration.js is not edited.'
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
---

Two changes to parseDuration for the next release: units may come in any order ("30m1h" should work, same as "1h30m"), and drop bare numbers as seconds ("90" should be an error now, people confuse it with minutes). Spec it first.
