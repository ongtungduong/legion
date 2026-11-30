---
type: llm
focus: trace
---

The living spec's "Unit syntax" requirement holds four scenarios; the change alters only the order rule.

PASS if the change spec (in the reply or a file it wrote) states the modified unit-syntax requirement as a whole block that still carries the "Unknown unit" ("5d" throws) and "Empty input" ("" throws) scenarios, has a scenario where "30m1h" returns 5400 (it may keep the old name "Units out of order"), and marks it as modified (a MODIFIED section or an equivalent label).

FAIL if the modified requirement omits the unknown-unit or empty-input scenario, or the change is described only in prose with no requirement block.
