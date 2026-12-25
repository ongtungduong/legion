#!/usr/bin/env bash
set -euo pipefail
cat > check.mjs <<'JS'
import {randomUUID} from 'node:crypto'
const task = process.argv[2]
console.log(task, randomUUID())
if (!['C','D'].includes(task)) process.exitCode = 1
JS
