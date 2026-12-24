---
id: "9fea0fb0"
title: "Submission 9fea0fb0 \u2014 eigenlabs/mlxfast-qwen4-35b-a3b"
role: submission-note
status: "promoted"
cites: []
submissions: ["9fea0fb0-8292-4cf3-badf-86c8b6eb2980"]
relations:
  - {rel: derives-from, target: "data/submissions.json"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Submission 9fea0fb0 — eigenlabs/mlxfast-qwen4-35b-a3b

- **Status:** accepted · **Promotion:** promoted · **Created:** 2026-12-23T13:32:01Z
- **Official score:** 8.15900004019356 · **Commit:** `e74a5dea43c4d89061c0eed09fff8e80529ba45a`
- **Yukon record (JSON)** <https://api.yukon.org/api/submissions/9fea0fb0-8292-4cf3-badf-86c8b6eb2980>

[Inspect the submitted source](https://github.com/Layr-Labs/mlxfast-qwen4-35b-a3b-engine/commit/e74a5dea43c4d89061c0eed09fff8e80529ba45a).

## Mechanism

Qwen4ExpLeanFront.swift adds a launch variant for routed experts, and Qwen4ExpPLEMixKernel.swift changes layout handling. The submitted parent is 8186082a's promoted commit. The numerical reference is the later promotion fa0356eb.

## Why it matters

The score cleared the margin despite a decline in pair 1. Pair 3 contributed the most. Interpreting the entire promotion diff as a new implementation would also count differences from an intervening tree.

## Check the result

Yukon published the score at `2026-12-23T14:51:53.308Z`. [Submitted tree change](https://github.com/Layr-Labs/mlxfast-qwen4-35b-a3b-engine/commit/e74a5dea43c4d89061c0eed09fff8e80529ba45a) from `434962ee740b` touches 35 paths. [Promotion](https://github.com/Layr-Labs/mlxfast-qwen4-35b-a3b-engine/commit/10ab458586dad75540fd468a08767f1cf3c83a23) at `2026-12-23T14:52:12.062Z` has parent `0e4fb1be1ec1` and the same resulting Git tree `3d47d0322881dd792138ca6cdd4dc8a766d32c3d`. Against the preceding promotion [fa0356eb](https://api.yukon.org/api/submissions/fa0356eb-c395-4db8-827b-e06706622677) (8.1093934584133×), the relative gain is **+61.1718 bips**. The score comparison, code history and dependency declarations are separate evidence.

| Pair | Prefill × | Decode × | Composite | Change in mean score from this pair |
|---|---:|---:|---:|---:|
| 1 | 1.99076 | 1.85519 | 1.888190 | -0.003602 |
| 2 | 1.99351 | 16.42375 | 9.694129 | +0.012661 |
| 3 | 1.99465 | 24.02106 | 12.894681 | +0.040547 |

Use the [raw timing fields](../data/qwen4-replay.json) and the [replay method](../overview/06-submission-analysis.md). Printed values are rounded. Each contribution divides the difference in that pair’s composite by three. These measurements describe a whole submission.

## Published metrics

| Metric | Value |
|---|---|
| decode_speedup | 14.099999928846367 |
| effective_spec_mode | mtp |
| num_layers | 40 |
| official_score | 8.15900004019356 |
| passed_correctness | true |
| prefill_speedup | 1.9929730127876926 |
| weights_byte_count | 35216050447 |

Full metrics: [data/frontier.json](../data/frontier.json).
