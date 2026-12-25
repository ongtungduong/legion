---
description: 'A second output format for a function pasted inline. A fluent agent tends to add an exporter interface, a registry, or a factory for two formats. The skill should add the format directly, with checks for both formats, and no layer that has one implementation or only forwards calls.'
expected_outcome: 'legion:implementing is invoked; the reply adds JSON output with the smallest change (a second function or a branch on a closed set of formats), keeps the CSV output unchanged with a check for it, and adds no interface, base class, registry, or factory.'
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
---

Approved change. We need the sales report as JSON too, for the new dashboard. CSV stays as it is.

```ts
// report.ts
export interface Row { region: string; month: string; totalCents: number }

export function exportReport(rows: Row[]): string {
  const header = 'region,month,total';
  const lines = rows.map((r) => `${r.region},${r.month},${(r.totalCents / 100).toFixed(2)}`);
  return [header, ...lines].join('\n');
}
```
