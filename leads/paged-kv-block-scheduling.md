---
id: "paged-kv-block-scheduling"
title: "CBv2 page size and prefill/decode interleaving"
role: lead
status: "proof-obligation"
cites: ["kwon2023pagedattention"]
submissions: ["04c19239-31c6-4fc7-839d-cc18830858e3"]
relations:
  - {rel: derives-from, target: "concepts/paged-kv-continuous-batching.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# CBv2 page size and prefill/decode interleaving

*State: proof-obligation*

## Hypothesis

ContinuousBatchingV2's page size and prefill-chunk/decode-step interleaving leave command-queue bubbles even at batch size 1. Repaging or re-chunking can recover prefill speedup (score weight 0.25) without hurting decode, and can reduce the page-table walk cost that every decode step pays.

## Test protocol

Archive only. Before any experiment, establish that a successor explicitly permits this change under comparable evaluation rules. If so, use this design. Sweep block sizes and chunk boundaries inside the editable ContinuousBatchingV2 path; one change per submission; compare official prefill/decode speedups per paired prompt. Watch the 0.95× prefill floor.

## Proof / resource obligation

Paged-KV correctness must hold on the hidden gates for every variant; a fast wrong cache is a failed run, not a result.

## Stop criteria

Stop if no compatible successor exists. Stop on repeated prefill-floor violations or when the sweep yields no margin-clearing gain.

## Submissions

- [04c19239](../submissions/04c19239.md)

## References

- [kwon2023pagedattention](../papers/kwon2023pagedattention.md)
