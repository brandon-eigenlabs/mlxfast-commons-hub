---
id: "moe-expert-dispatch"
title: "Fuse MoE expert dispatch with the quantized matmul"
role: lead
status: "proof-obligation"
cites: ["deepseek2024v3"]
submissions: ["04c19239-31c6-4fc7-839d-cc18830858e3"]
relations:
  - {rel: derives-from, target: "concepts/metal-kernel-optimization.md"}
  - {rel: derives-from, target: "concepts/mtp-speculative-decoding.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Fuse MoE expert dispatch with the quantized matmul

*State: proof-obligation*

## Hypothesis

Qwen4-35B-A3B activates a small subset of experts per token. The gather/scatter and dispatch around the expert matmuls move weights and activations more than once; fusing dispatch into the quantized matmul kernel inside the editable model/kernel paths can cut decode memory traffic at batch size 1.

## Test protocol

Archive only. Before any experiment, establish that a successor explicitly permits this change under comparable evaluation rules. If so, use this design. Submit fused-dispatch variants touching only Qwen4Exp and the Metal kernel directory; compare official decode speedups; keep exact greedy match. Use the published weights_byte_count and per-leg seconds-per-token to bound the traffic argument.

## Proof / resource obligation

Traffic arguments must be backed by official per-leg timing, not by estimated FLOPs; correctness gates apply to every fused kernel.

## Stop criteria

Stop if no compatible successor exists. Stop when fusion variants fail correctness gates repeatedly or two consecutive official runs miss the margin.

## Submissions

- [04c19239](../submissions/04c19239.md)

## References

- [deepseek2024v3](../papers/deepseek2024v3.md)
