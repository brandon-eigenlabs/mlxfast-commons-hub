---
id: "c7cc49fa"
title: "Submission c7cc49fa \u2014 GumbiiDigital/mlxfast-qwen38-27b-tf"
role: submission-note
status: "promoted"
cites: []
submissions: ["c7cc49fa-8c96-4c7c-ad94-09ffc9b50352"]
relations:
  - {rel: derives-from, target: "data/submissions.json"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Submission c7cc49fa — GumbiiDigital/mlxfast-qwen38-27b-tf

- **Status:** accepted · **Promotion:** promoted · **Created:** 2026-11-03T17:03:58Z
- **Official score:** 1.8098044398602 · **Commit:** `3edf6f5e18fdd04141b66858ffd1baf38c2d6b1e`
- **Yukon record (JSON)** <https://api.yukon.org/api/submissions/c7cc49fa-8c96-4c7c-ad94-09ffc9b50352>

[Inspect the submitted source](https://github.com/Layr-Labs/mlxfast-qwen38-27b-tf-engine/commit/3edf6f5e18fdd04141b66858ffd1baf38c2d6b1e).

## Mechanism

Best of the closed qwen38-27b-tf track: 1.8098x (prefill 1.289x, decode 2.027x), thirty-two files. The drafter's accepted taps take their keys and values from each layer's qkv launch, with jungjipdo's three draft pieces; the base f65af2f6 is carried byte for byte outside the named change. Declared stack: f65af2f6 is terrapinelf's 3be754a9 plus fkiene's polled decode waits (d70ea8b5); 3be754a9 is terrapinelf's promoted 22b390be plus eight exact prompt-path pieces - mrv777's threadgroup reserve for plain prompt projections and sleeping prompt-path waits (b0eba2b2), and six of terrapinelf's, five first appearing in 57e2a66e.

## Why it matters

Drafter/target K/V sharing at the qkv launch - the MTP integration detail that transfers to any track with a native drafter. The eight-piece prompt-path stack underneath shows prompt-phase work compounding across solvers on a closed track.

## Published metrics

| Metric | Value |
|---|---|
| decode_speedup | 2.026576509650405 |
| effective_spec_mode | dflash |
| num_layers | 64 |
| official_score | 1.8098044398602 |
| passed_correctness | true |
| prefill_speedup | 1.2890065835923334 |
| weights_byte_count | 16081519429 |

Full metrics: [data/frontier.json](../data/frontier.json).
