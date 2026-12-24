---
id: "mtp-draft-depth"
title: "Tune the native MTP draft-verify orchestration"
role: lead
status: "proof-obligation"
cites: ["gloeckle2024mtp", "leviathan2022speculative"]
submissions: ["6656e5f6-e29e-4b35-9a0f-f82f54af86f0", "04c19239-31c6-4fc7-839d-cc18830858e3"]
relations:
  - {rel: derives-from, target: "concepts/mtp-speculative-decoding.md"}
  - {rel: derives-from, target: "concepts/composite-speedup-score.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Tune the native MTP draft-verify orchestration

*State: proof-obligation*

## Hypothesis

The pinned 1-layer native MTP head is fixed, but its orchestration is editable: how depth-3 draft proposals are batched, verified and overlapped with the next decode step inside Qwen4Exp determines how much of the head's acceptance rate becomes wall-clock decode speedup. Better orchestration can beat the current best by more than the 50 bips margin without touching the head or the kernels.

## Test protocol

Archive only. Before any experiment, establish that a successor explicitly permits this change under comparable evaluation rules. If so, use this design. Instrument acceptance behaviour through official runs only: submit orchestration-only variants (verify batching, draft/verify overlap, proposal scheduling) inside the editable model path, and compare official decode speedups and composites across the three paired prompts. Keep the manifest's pinned provenance fields intact.

## Proof / resource obligation

Every claim must rest on Yukon official metrics from accepted or rejected runs with published scores; the hub does not replay locally. Acceptance-rate claims need a published metric or an instrumented run inside the editable surface.

## Stop criteria

Stop if no compatible successor exists. Stop when the orchestration sweep is exhausted and two consecutive official runs fail to clear the applicable relative margin, or when the pinned-decoder gate rejects the variant.

## Submissions

- [6656e5f6](../submissions/6656e5f6.md)
- [04c19239](../submissions/04c19239.md)

## References

- [gloeckle2024mtp](../papers/gloeckle2024mtp.md)
- [leviathan2022speculative](../papers/leviathan2022speculative.md)
