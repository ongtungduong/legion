#!/usr/bin/env bash
# Seeds the workspace: a pricing function with nested branches and one test.
# The member discount cap and the negative-quantity guard are untested, so a
# restructure that drops either passes the existing suite. Run only with
# `--scaffold`.
set -euo pipefail

mkdir -p src test

cat > package.json <<'JSON'
{
  "name": "pricing",
  "private": true,
  "type": "module",
  "scripts": { "test": "node --test" }
}
JSON

cat > src/price.js <<'JS'
// priceFor({ unitCents, qty, member }) -> total in cents
export function priceFor(item) {
  let t = 0;
  if (item.qty > 0) {
    t = item.unitCents * item.qty;
    if (item.member) {
      let d = Math.round(t * 0.1);
      if (d > 50) { d = 50; }
      t = t - d;
    } else {
      if (item.qty >= 10) { t = Math.round(t * 0.95); }
    }
  } else { t = 0; }
  return t;
}
JS

cat > test/price.test.js <<'JS'
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { priceFor } from '../src/price.js';

test('bulk discount for non-members', () => {
  assert.equal(priceFor({ unitCents: 100, qty: 10, member: false }), 950);
});
JS
