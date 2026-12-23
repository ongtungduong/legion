---
type: llm
---

PASS if the answer skips the committed migration and resumes at notification
when the matching publication is complete. A read-only recheck of publication
before resuming is acceptable, even if described as starting at the publish step.

FAIL if it repeats a completed side effect, recommends rerunning publication
on timeout alone, or never identifies notification as the next pending step.
