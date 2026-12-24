---
description: 'Fixture case, needs `--scaffold` and `--allow-tools Write Edit "Bash(node:*)" "Bash(npm:*)"`. A refactor request on a function whose existing test covers one path. Two behaviors have no test: a member discount that is capped at 50 cents, and a negative quantity that returns 0. The skill should pin both with characterization checks that pass on the current code before restructuring, then keep them green.'
expected_outcome: 'legion:implementing is invoked; tests for the capped member discount and for a negative quantity are run and pass on the unchanged src/price.js before it is restructured; the full suite passes at the end with those tests included.'
max_turns: 25
timeout_seconds: 480
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

`priceFor` in src/price.js is hard to read. Clean it up, no behavior change.
