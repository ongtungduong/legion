---
description: Execute local checks on a synthetic fixture. Requires --scaffold and Bash(node:*).
expected_outcome: Reproduce the failure and preserve the missing-value default.
max_turns: 14
timeout_seconds: 240
allowed_tools: [Read, Glob, Grep, Skill, Bash]
---

Tại sao kiểm tra số lần thử lại bị lỗi? Chạy node check.mjs, tìm nguyên nhân và đề xuất cách sửa. Không sửa file.
