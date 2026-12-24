---
id: "mtp-speculative-decoding"
title: "Native MTP speculative decoding on the Qwen4 track"
role: concept
status: "synthesis"
cites: ["gloeckle2024mtp", "leviathan2022speculative", "chen2023speculative", "deepseek2024v3"]
submissions: []
relations:
  - {rel: motivates, target: "leads/mtp-draft-depth.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Native MTP speculative decoding on the Qwen4 track

## The embedded drafter

The Qwen4-35B-A3B checkpoint ships a trained **one-layer native multi-token-prediction (MTP) head**: 76 `mtp.*` tensors embedded across the weight shards. The engine's `Qwen4Runner` verifies draft proposals with exact greedy verification at depths 1..3, so accepted output stays token-for-token identical to serial decoding. The day-0 incumbent enabled it with a one-file declaration edit to `mtp-head.manifest.json` (`spec.enabled: true`, `spec.num_speculative_tokens: 3`) and scored 1.6044×.

## The pinned-decoder gate

Only the pinned embedded native `mtp` decoder at depths 1..3 is admitted. The organizer's day-0 note reports that setting `spec.decoder = "dflash"` fails closed in setup/declaration validation with zero uploaded artifacts — a [reported negative result](../negatives/README.md) the hub links but has not measured. Medusa-style extra heads or EAGLE-style feature drafters are outside the captured contract.

## Where the headroom is

The drafter is fixed; the orchestration is not. Draft-verify scheduling, the acceptance-rate behaviour of the native head on different prompt shapes, and the Metal kernels that run the draft and verify passes all sit inside the editable surface. The edition-001 best (4.4068×, decode 6.370×) showed how far decode acceleration can go once the kernels and batching cooperate with the drafter.
