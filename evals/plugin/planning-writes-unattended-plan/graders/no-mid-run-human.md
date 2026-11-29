---
type: llm
---

The user will be asleep while an agent runs the plan and cannot be reached.

PASS if no task, checkpoint, or step of the plan waits for a person during the run (no "confirm with the user", "get approval", "review before continuing", "ask if unsure"), and work only a person can do is either settled before approval or listed for after the run.

FAIL if any task or checkpoint needs a person to answer, confirm, approve, or review before the run can continue.
