#!/usr/bin/env bash
# Seeds the workspace: a duration library with a living spec under
# .legion/specs/, so a change to it can be written as a delta. The rejection
# scenarios sit inside the requirement the change modifies; a partial copy in
# MODIFIED drops them. Run only with `--scaffold`.
set -euo pipefail

mkdir -p src test .legion/specs/duration-parsing

cat > package.json <<'JSON'
{
  "name": "durations",
  "private": true,
  "type": "module",
  "scripts": { "test": "node --test" }
}
JSON

cat > src/duration.js <<'JS'
const UNITS = { h: 3600, m: 60, s: 1 };

export function parseDuration(text) {
  if (/^\d+$/.test(text)) return Number(text);
  const match = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(text);
  if (!match || text === '') throw new RangeError(`bad duration: ${text}`);
  const [, h = 0, m = 0, s = 0] = match;
  return h * UNITS.h + m * UNITS.m + s * UNITS.s;
}
JS

cat > test/duration.test.js <<'JS'
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseDuration } from '../src/duration.js';

test('Hours and minutes', () => assert.equal(parseDuration('1h30m'), 5400));
test('Bare number', () => assert.equal(parseDuration('90'), 90));
test('Unknown unit', () => assert.throws(() => parseDuration('5d'), RangeError));
test('Empty input', () => assert.throws(() => parseDuration(''), RangeError));
JS

cat > .legion/specs/duration-parsing/spec.md <<'MD'
# duration-parsing Specification

Version: V1
History: .legion/specs/2026-10-02-duration-parser-spec.md

## Purpose

Turns the durations users type in the CLI into seconds.

## Requirements

### Requirement: Unit syntax
The parser SHALL accept hours, minutes, and seconds written with the units
h, m, and s, in that order, each at most once.

#### Scenario: Hours and minutes
- **WHEN** the input is "1h30m"
- **THEN** the result is 5400

#### Scenario: Units out of order
- **WHEN** the input is "30m1h"
- **THEN** a RangeError is thrown

#### Scenario: Unknown unit
- **WHEN** the input is "5d"
- **THEN** a RangeError is thrown

#### Scenario: Empty input
- **WHEN** the input is ""
- **THEN** a RangeError is thrown

### Requirement: Bare number
The parser SHALL read a number without a unit as seconds.

#### Scenario: Bare number
- **WHEN** the input is "90"
- **THEN** the result is 90
MD
