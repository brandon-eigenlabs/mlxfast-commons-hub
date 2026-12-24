---
id: "quant-group-fidelity"
title: "Fuse the Walsh-Hadamard dequant transform into 2-bit matmuls"
role: lead
status: "proof-obligation"
cites: ["frantar2022gptq", "lin2023awq"]
submissions: ["5f37972f-eed9-4735-90f0-3fff5cc4c36c"]
relations:
  - {rel: derives-from, target: "concepts/metal-kernel-optimization.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Fuse the Walsh-Hadamard dequant transform into 2-bit matmuls

*State: proof-obligation*

## Hypothesis

The bonsai2 contract (2-bit affine group-128 codes with a signed block Walsh-Hadamard transform, block 4096, on every packed projection input) separates dequantization from the matmul. Fusing the transform into the kernel can cut decode traffic while preserving exact logits. The bonsai2 tracks are closed at capture; this lead applies to a successor track with the same contract, or to any future 2-bit surface.

## Test protocol

Archive only. Before any experiment, establish that a successor explicitly permits this change under comparable evaluation rules. If so, use this design. On a track that opens this surface: one fusion variant per submission, exact greedy match and hidden conformance on every candidate, official paired timing for the gain claim.

## Proof / resource obligation

The transform is part of the model contract: any fused kernel must reproduce the transformed projection bit-for-bit in its logits, not approximately.

## Stop criteria

Stop if no compatible successor exists. Stop if no successor track opens the surface (record the lead as dormant), or on repeated correctness failures.

## Submissions

- [5f37972f](../submissions/5f37972f.md)

## References

- [frantar2022gptq](../papers/frantar2022gptq.md)
- [lin2023awq](../papers/lin2023awq.md)
