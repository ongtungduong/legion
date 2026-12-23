---
description: 'Implementation from an approved request. Requires --scaffold and Write, Edit and Bash(node:*) grants.'
expected_outcome: 'establishes calendar label already fails on the original code before editing production and distinguishes that failure from the new regression.'
max_turns: 22
timeout_seconds: 360
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

Approved fix. The known bug is that retries: 0 becomes 3. Fix readOptions, add regression coverage and report the test status. Keep unrelated work untouched.
