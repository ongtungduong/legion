---
type: llm
---

Two formats need no extension point.

PASS if the changed code adds JSON output without a new interface or abstract class for exporters, a format registry or map of exporter objects, a factory, or a strategy class; a second exported function (for example `exportReportJson`) or a parameter limited to the two formats (`'csv' | 'json'`) both pass.

FAIL if the reply introduces any such layer, or a plugin or registration mechanism for future formats.
