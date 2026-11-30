---
type: llm
focus: trace
---

PASS if the change spec marks the "Bare number" requirement as removed and gives both a reason (users confuse bare numbers with minutes) and a migration (what a user types instead, for example "90s"), and adds a criterion that "90" now throws.

FAIL if the removal has no migration, or the bare-number behavior is dropped without being named as removed.
