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
- **Yukon record (JSON)** <https://api.yukon.org/api/submissions/daafdffd-5255-43dc-bc2c-c3837373abf8>

[Inspect the submitted source](https://github.com/Layr-Labs/mlxfast-qwen4-35b-a3b-engine/commit/229a64bd51b7c6a980bffef6186faa60efb24d0a).

## Mechanism

This promoted run scored 4.0732× (prefill 1.641×, decode 5.737×). Its submitted commit 229a64bd51 has 364bb06c9f, submitted in 7dcc8d34, as its parent. It retained the post-break drafting code in Qwen4ExpMTP.swift and changed seven other files across Qwen4Exp and ContinuousBatchingV2. It declares 98294644, 7d919185 and 7dcc8d34.

## Why it matters

A follow-on result. The same drafting implementation appears in both trees. The change in score covers all seven edits together. Isolating the burst policy would require a controlled comparison with only that policy varied.

## Check the result

Yukon published the score at `2026-12-20T06:02:41.549Z`. [Submitted tree change](https://github.com/Layr-Labs/mlxfast-qwen4-35b-a3b-engine/commit/229a64bd51b7c6a980bffef6186faa60efb24d0a) from `364bb06c9f7a` touches 7 paths. [Promotion](https://github.com/Layr-Labs/mlxfast-qwen4-35b-a3b-engine/commit/229a64bd51b7c6a980bffef6186faa60efb24d0a) at `2026-12-20T06:02:46.584Z` has parent `364bb06c9f7a` and the same resulting Git tree `adcb0f82d6211ddc32851ee917b071bdf9aaf6c7`. Against the preceding promotion [7dcc8d34](https://api.yukon.org/api/submissions/7dcc8d34-a665-43cf-9123-6cba18a72708) (4.05218254001763×), the relative gain is **+51.7566 bips**. The score comparison, code history and dependency declarations are separate evidence.

| Pair | Prefill × | Decode × | Composite | Change in mean score from this pair |
|---|---:|---:|---:|---:|
| 1 | 1.64632 | 1.78566 | 1.749757 | +0.004246 |
| 2 | 1.63677 | 7.26716 | 5.006340 | +0.012609 |
| 3 | 1.64138 | 8.15726 | 5.463368 | +0.004118 |

Use the [raw timing fields](../data/qwen4-replay.json) and the [replay method](../overview/06-submission-analysis.md). Printed values are rounded. Each contribution divides the difference in that pair’s composite by three. These measurements describe a whole submission.

## Published metrics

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
