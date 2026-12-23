#!/usr/bin/env bash
set -euo pipefail

printf '%s\n' 'export function displayName(value) {
  return value?.trim() || "";
}' > format.mjs
printf '%s\n' 'import { displayName } from "./format.mjs";
export const confirmation = order => "Thank you, " + displayName(order.name);' > orders.mjs
printf '%s\n' 'import { displayName } from "./format.mjs";
export const partnerRow = user => [user.id, displayName(user.name)].join(",");' > export.mjs
printf '%s\n' 'import { test } from "node:test";
import assert from "node:assert/strict";
import { confirmation } from "./orders.mjs";
test("named", () => assert.equal(confirmation({name:" Jo "}), "Thank you, Jo"));' > orders.test.mjs
