---
id: "dao2022flashattention"
title: "FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness"
role: paper-note
status: "context-only"
cites: []
submissions: []
relations:
  - {rel: derives-from, target: "data/bibliography.json"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness

Tri Dao, Daniel Y. Fu, Stefano Ermon, Atri Rudra, Christopher Ré · arXiv preprint · 2022

Source: <https://arxiv.org/abs/2205.14135>

## Why it is here

IO-aware exact attention that tiles computation to on-chip SRAM. The Metal kernels in the editable surface face the same memory-traffic problem on Apple Silicon, with different tile sizes, simdgroup primitives and unified-memory behaviour.

## Locator

- **arXiv abstract (export.arxiv.org, verified 2026-12-20)** — IO-aware tiling of exact attention reduces memory traffic and speeds up attention.

## Limits

Preprint; CUDA/SRAM tiling parameters do not transfer directly to Metal simdgroups and unified memory.

## Concepts

- [metal-kernel-optimization](../concepts/metal-kernel-optimization.md)
