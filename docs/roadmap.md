# Roadmap

## Reliability

1. Repeat the [behavioral comparisons](evals.md) on both hosts after a model
   change. Prioritize named culprits, business-process near misses and
   mixed requests that cross skill boundaries.
2. Verify live Claude guard prompts and denials with synthetic files.
   Check quoted commands and long argument lists against `npm run bench:guard`.
   The guard scans the first 8,192 Bash characters and handles simple commands.
   Dynamic shell expansion and JSON Unicode escapes remain outside its scope.
3. Exercise delegation in a disposable workspace. Confirm independent
   verification, failed-worker isolation and resumption from the ledger.
   The inline orchestration fixture covers scheduling only.
4. Add strict plugin validation to CI when the CLI can run there without
   user credentials. Check host permission semantics before porting hooks.

## Simplification

Compare instructions with and without each proposed cut. Measure outcomes,
interruptions, tool calls and token use. Retain project facts, authorization
and recovery safeguards while the risks remain. Review provider changes
with the [source checker](../upstream/README.md).

## Later

Evaluate a user-invoked project setup skill and a handoff skill when real
sessions show a gap. Check Windows hook launchers and other hosts separately.
