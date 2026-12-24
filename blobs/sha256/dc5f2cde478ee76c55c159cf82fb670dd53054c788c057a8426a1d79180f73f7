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

`Vendor/mlx-swift-lm/Libraries/MLXLMCommon/ContinuousBatchingV2` is one of the Qwen4 track's four editable paths. It owns paged KV-cache layout, step batching and the prefill/decode interleaving of the Swift engine. The ranked measurement is single-stream (`batch_size = 1`, greedy, temperature 0) with native paged KV on Apple M5 Max 128 GB unified memory.

## What the literature says and what breaks here

PagedAttention's block tables remove KV fragmentation and enable copy-free sharing in serving stacks. On a single-stream ranked box there is no cross-request sharing to exploit; the leverage is in block size, page-table walk cost, and how prefill chunks interleave with decode steps without stalling the Metal command queue. The vLLM CUDA implementation does not transfer directly: unified memory, simdgroup primitives and the command-buffer model change the cost of every indirect access.

## Evidence in the family

The Qwen4 ladder ended at 8.2010×. Its final promotion gained 51.4779 bips relative to the preceding promoted score. The source comparisons in [the replay](../overview/06-submission-analysis.md) show which edits traveled together. Paired timings alone cannot isolate a batching effect. Test batching separately at a fixed model and kernel revision before attributing a gain.
