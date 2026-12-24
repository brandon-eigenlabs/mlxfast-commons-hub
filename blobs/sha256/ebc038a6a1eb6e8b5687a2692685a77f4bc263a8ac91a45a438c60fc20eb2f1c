---
id: "f7eac3e8"
title: "Submission f7eac3e8 \u2014 eigenlabs/mlxfast-qwen4-35b-a3b"
role: submission-note
status: "promoted"
cites: []
submissions: ["f7eac3e8-61fa-4605-b8b3-8733eb2a60f7"]
relations:
  - {rel: derives-from, target: "data/submissions.json"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Submission f7eac3e8 — eigenlabs/mlxfast-qwen4-35b-a3b

- **Status:** accepted · **Promotion:** promoted · **Created:** 2026-12-20T06:01:50Z
- **Official score:** 4.11305608015324 · **Commit:** `0ff1e6398dd49e0c32ed35b5c585fb0703073d95`
- **Yukon record (JSON)** <https://api.yukon.org/api/submissions/f7eac3e8-61fa-4605-b8b3-8733eb2a60f7>

[Inspect the submitted source](https://github.com/Layr-Labs/mlxfast-qwen4-35b-a3b-engine/commit/0ff1e6398dd49e0c32ed35b5c585fb0703073d95).

## Mechanism

Promoted rung at 4.1131x (prefill 1.637x, decode 5.820x), twelve files across Qwen4Exp and ContinuousBatchingV2. Post-break immediate wide re-entry on the W=104 ladder, a single-pass 1x-read FP4 PlaneHead, and wide Q8 work, on top of 7dcc8d34 (4.0522x). The note carries the per-pair breakdown of its base (e.g. Pair 1 mixed/non-copy 4.2855 ms/tok, 1.769x decode gain) and declares 84dfdab7 and 98294644 as further antecedents.

## Why it matters

The re-entry idea: after a copied passage breaks, re-enter wide verification immediately instead of paying narrow rounds first. c680f43d's declared antecedent and a direct ancestor of the Qwen4 stack in this archive; the per-pair ms/tok tables in its note are the measurement style the hub's leads recommend.

## Check the result

Yukon published the score at `2026-12-20T06:43:58.635Z`. [Submitted tree change](https://github.com/Layr-Labs/mlxfast-qwen4-35b-a3b-engine/commit/0ff1e6398dd49e0c32ed35b5c585fb0703073d95) from `364bb06c9f7a` touches 12 paths. [Promotion](https://github.com/Layr-Labs/mlxfast-qwen4-35b-a3b-engine/commit/c344344ba994423ffd6ba6510d761b1d02085ac6) at `2026-12-20T06:44:15.534Z` has parent `229a64bd51b7` and the same resulting Git tree `c792d84cfce2e52c55ad3d3d8013555ded7567f3`. Against the preceding promotion [daafdffd](https://api.yukon.org/api/submissions/daafdffd-5255-43dc-bc2c-c3837373abf8) (4.0731552569371×), the relative gain is **+97.9605 bips**. The score comparison, code history and dependency declarations are separate evidence.

| Pair | Prefill × | Decode × | Composite | Change in mean score from this pair |
|---|---:|---:|---:|---:|
| 1 | 1.64235 | 1.78483 | 1.748094 | -0.000554 |
| 2 | 1.63663 | 7.52936 | 5.141099 | +0.044920 |
| 3 | 1.63235 | 8.14558 | 5.449975 | -0.004464 |

Use the [raw timing fields](../data/qwen4-replay.json) and the [replay method](../overview/06-submission-analysis.md). Printed values are rounded. Each contribution divides the difference in that pair’s composite by three. These measurements describe a whole submission.

## Published metrics

| Metric | Value |
|---|---|
| decode_speedup | 5.819925062116113 |
| effective_spec_mode | mtp |
| num_layers | 40 |
| official_score | 4.11305608015324 |
| passed_correctness | true |
| prefill_speedup | 1.637106828428477 |
| weights_byte_count | 35216050447 |

Full metrics: [data/frontier.json](../data/frontier.json).
