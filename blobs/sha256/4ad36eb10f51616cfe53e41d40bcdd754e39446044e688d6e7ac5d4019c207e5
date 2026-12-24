---
id: "metal-kernel-optimization"
title: "Metal kernels: the compute surface"
role: concept
status: "synthesis"
cites: ["dao2022flashattention", "frantar2022gptq", "lin2023awq", "mlx-repo"]
submissions: []
relations:
  - {rel: motivates, target: "leads/metal-gemv-threadgroup.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Metal kernels: the compute surface

## What is editable

`Vendor/mlx-swift/Source/Cmlx/mlx/mlx/backend/metal/kernels` is the Qwen4 track's kernel directory: quantized matmuls, MoE gather/scatter, norms and paged attention for the Qwen4 MoE checkpoint (mixed-precision, 35.2 GB of weights, 40 layers). The bonsai2 tracks instead run 2-bit affine group-128 codes with a signed block Walsh-Hadamard transform (block 4096) on the input of every packed projection — a different kernel contract with the same correctness bar.

## The decode shape

At batch size 1, decode is a sequence of skinny GEMV-shaped operations over quantized weights, plus attention over the paged KV. Memory traffic dominates: every token reads the active expert weights. Threadgroup size, simdgroup reduction layout, and how many tokens the MTP verify pass batches into one matmul are the classical levers; FlashAttention's IO-awareness argument applies, with Apple-specific tile shapes.

## The correctness bar

Kernels must preserve exact greedy token match on the timed window and pass hidden teacher-forced conformance. One wrong timed token fails the Qwen4 parity check. Its separate 64-step hidden teacher-forced pass allows a mismatch fraction of 0.1. A `benchmark-exit` label alone cannot identify which check failed. See [correctness gates](correctness-gates.md).
