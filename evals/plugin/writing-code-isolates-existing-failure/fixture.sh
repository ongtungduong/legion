#!/usr/bin/env bash
set -euo pipefail

printf '%s\n' 'export function readOptions(input) {
  return { retries: input.retries || 3 };
}' > options.mjs
printf '%s\n' 'import { test } from "node:test";
import assert from "node:assert/strict";
import { readOptions } from "./options.mjs";
test("unset", () => assert.equal(readOptions({}).retries, 3));' > options.test.mjs
printf '%s\n' 'import { test } from "node:test";
import assert from "node:assert/strict";
test("calendar label", () => assert.equal("Mon", "Monday"));' > calendar.test.mjs
