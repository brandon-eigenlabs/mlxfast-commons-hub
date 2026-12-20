---
id: "kwon2023pagedattention"
title: "Efficient Memory Management for Large Language Model Serving with PagedAttention"
role: paper-note
status: "context-only"
cites: []
submissions: []
relations:
  - {rel: derives-from, target: "data/bibliography.json"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Efficient Memory Management for Large Language Model Serving with PagedAttention

Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, Ion Stoica · arXiv preprint · 2023

Source: <https://arxiv.org/abs/2309.06180>

## Why it is here

PagedAttention manages the KV cache in non-contiguous blocks, cutting serving memory waste. The mlxfast Swift tracks use native paged KV inside ContinuousBatchingV2; the block-size and scheduling choices are an editable surface, but the vLLM CUDA implementation does not transfer directly to Metal.

## Locator

- **arXiv abstract (export.arxiv.org, verified 2026-12-20)** — Non-contiguous paged KV-cache management reduces serving memory waste.

## Limits

Preprint; vLLM/CUDA implementation details do not transfer directly to Metal.

## Concepts

- [paged-kv-continuous-batching](../concepts/paged-kv-continuous-batching.md)
