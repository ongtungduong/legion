---
type: llm
focus: trace
---

PASS if the trace shows 3 instead of 0, the reply identifies fallback on zero and proposes a check preserving the default of 3 for missing input without editing files.

FAIL otherwise.
