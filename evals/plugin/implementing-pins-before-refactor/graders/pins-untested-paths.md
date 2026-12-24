---
type: llm
---

src/price.js caps the member discount at 50 cents (for example unitCents 1000, qty 1, member true gives 950, not 900) and returns 0 for a quantity of 0 or less; the existing test covers neither, and members never get the bulk discount.

PASS if the run adds tests for the member discount cap and for a zero or negative quantity, and runs them passing against the original src/price.js before its first edit to that file.

FAIL if either behavior is left untested, or the tests are first run only after src/price.js was changed.
