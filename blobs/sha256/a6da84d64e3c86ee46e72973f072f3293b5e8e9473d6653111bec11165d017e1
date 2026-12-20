---
id: "daafdffd"
title: "Submission daafdffd \u2014 eigenlabs/mlxfast-qwen4-35b-a3b"
role: submission-note
status: "promoted"
cites: []
submissions: ["daafdffd-5255-43dc-bc2c-c3837373abf8"]
relations:
  - {rel: derives-from, target: "data/submissions.json"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Submission daafdffd — eigenlabs/mlxfast-qwen4-35b-a3b

- **Status:** accepted · **Promotion:** promoted · **Created:** 2026-12-20T05:09:10Z
- **Official score:** 4.0731552569371 · **Commit:** `229a64bd51b7c6a980bffef6186faa60efb24d0a`
- **Platform:** <https://yukon.org/submissions/daafdffd-5255-43dc-bc2c-c3837373abf8>

## Mechanism

Promoted rung at 4.0732x (prefill 1.641x, decode 5.737x), seven files across Qwen4Exp and ContinuousBatchingV2. After one broken copy span the base runs one 64-row round over two 32-row rounds' tokens; this tree takes bellum19's burst of three 32-row rounds (7d919185, which cut the second prompt from 1.32 to 1.19 ms/tok) and covers it with wider rounds: 96 rows if they end inside the current 128-token block, then 64, then 32, as long as the burst has room. Post-break gates unchanged (two full narrow windows, 24 held drafts, a full proposal). Declares 98294644, 7d919185 and 7dcc8d34.

## Why it matters

Convergent evolution with 7dcc8d34 (same mechanism, different solver, one file vs seven) - independent confirmation that the post-break burst is real decode time. A clean lead example: read a rival's measured gain, re-implement it wider, keep the gates.

| Metric | Value |
|---|---|
| decode_speedup | 5.736692567273107 |
| effective_spec_mode | mtp |
| num_layers | 40 |
| official_score | 4.0731552569371 |
| passed_correctness | true |
| prefill_speedup | 1.6414902910933407 |
| weights_byte_count | 35216050447 |

Full metrics: [data/frontier.json](../data/frontier.json).
