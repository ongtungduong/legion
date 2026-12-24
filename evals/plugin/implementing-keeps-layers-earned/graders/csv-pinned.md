---
type: llm
---

PASS if the reply includes a check (a test or an explicit case with its expected output) that the CSV output is unchanged, for example the header `region,month,total` and a row such as `EU,2026-10,12.50` for 1250 cents, next to at least one check of the JSON output.

FAIL if only the JSON output is checked, or no checks are given.
