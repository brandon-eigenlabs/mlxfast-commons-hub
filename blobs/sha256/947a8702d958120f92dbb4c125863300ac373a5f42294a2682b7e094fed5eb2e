---
id: "paged-kv-continuous-batching"
title: "Paged KV and ContinuousBatchingV2"
role: concept
status: "synthesis"
cites: ["kwon2023pagedattention", "mlxfast-qwen4-engine"]
submissions: []
relations:
  - {rel: motivates, target: "leads/paged-kv-block-scheduling.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Paged KV and ContinuousBatchingV2

## The editable scheduling layer

`Vendor/mlx-swift-lm/Libraries/MLXLMCommon/ContinuousBatchingV2` is one of the open track's four editable paths. It owns paged KV-cache layout, step batching and the prefill/decode interleaving of the Swift engine. The ranked measurement is single-stream (`batch_size = 1`, greedy, temperature 0) with native paged KV on Apple M5 Max 128 GB unified memory.

## What the literature says and what breaks here

PagedAttention's block tables remove KV fragmentation and enable copy-free sharing in serving stacks. On a single-stream ranked box there is no cross-request sharing to exploit; the leverage is in block size, page-table walk cost, and how prefill chunks interleave with decode steps without stalling the Metal command queue. The vLLM CUDA implementation does not transfer directly: unified memory, simdgroup primitives and the command-buffer model change the cost of every indirect access.

## Evidence in the family

The accepted ladder of the open track climbed from 1.60× (declaration-only MTP enablement) to 4.41× in six days and passed 4.56× on 2026-12-20, with the same pinned drafter — the gain between those points lives in the model code, kernels and batching layer, not in the head itself. The hub has not attributed specific gains to specific edits; the case studies record what each accepted submission published.
