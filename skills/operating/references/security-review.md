# Defensive source review on Codex

Review supplied code and configuration read-only. Do not run target code or
probe live services. Keep secrets out of evidence and reports.

Trace the relevant control, caller and affected resource. Give the source
location, expected invariant, smallest correction and a regression check.
Dismiss suspicions contradicted by source and explain why.

Use an independent read-only reviewer when available and authorized. Mark
claims lacking independent review or requiring runtime evidence as
`needs_validation` and name the missing evidence. Answer in the conversation
unless the user requests a report.
