---
id: "metal-gemv-threadgroup"
title: "Decode GEMV threadgroup tuning for M5 Max"
role: lead
status: "benchmark-ready"
cites: ["dao2022flashattention", "frantar2022gptq"]
submissions: ["04c19239-31c6-4fc7-839d-cc18830858e3", "5f37972f-eed9-4735-90f0-3fff5cc4c36c"]
relations:
  - {rel: derives-from, target: "concepts/metal-kernel-optimization.md"}
  - {rel: derives-from, target: "concepts/correctness-gates.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Decode GEMV threadgroup tuning for M5 Max

*State: benchmark-ready*

## Hypothesis

At batch size 1, decode is memory-bound skinny matmuls over mixed-precision MoE weights. Threadgroup/simdgroup layouts tuned for the M5 Max memory system, and batching the MTP verify tokens into one matmul, can cut decode seconds-per-token enough to clear the 50 bips margin while preserving exact greedy output.

## Test protocol

Kernel-level A/B inside the editable Metal kernel directory: one layout change per submission, official paired runs, correctness gates (exact greedy match + hidden teacher-forced conformance) on every candidate. Record which layouts the gates reject and why.

## Proof / resource obligation

Exact-output preservation is a gate, not a hope: any argmax flip on the hidden conformance fails the run. Speed claims need official paired legs, not local microbenchmarks.

## Stop criteria

Stop when the layout sweep is exhausted without a margin-clearing official gain, or when the same kernel family repeatedly fails correctness gates.

## Submissions

- [04c19239](../submissions/04c19239.md)
- [5f37972f](../submissions/5f37972f.md)

## References

- [dao2022flashattention](../papers/dao2022flashattention.md)
- [frantar2022gptq](../papers/frantar2022gptq.md)
