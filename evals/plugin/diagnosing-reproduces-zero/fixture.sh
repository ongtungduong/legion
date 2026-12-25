#!/usr/bin/env bash
set -euo pipefail
cat > options.mjs <<'JS'
export function retries(value) { return value || 3 }
JS
cat > check.mjs <<'JS'
import {retries} from './options.mjs'
import assert from 'node:assert/strict'
assert.equal(retries(0), 0)
JS
