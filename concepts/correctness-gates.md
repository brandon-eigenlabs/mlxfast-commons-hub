---
id: "correctness-gates"
title: "Correctness gates: exact output or no score"
role: concept
status: "synthesis"
cites: ["leviathan2022speculative", "mlxfast-qwen4-engine"]
submissions: []
relations:
  - {rel: bounds, target: "overview/00-contract-and-thresholds.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Correctness gates: exact output or no score

## The gates

The Qwen4 track requires exact parity with the golden tape for the prefill token, decode seed token and all 128 timed decode tokens for each prompt. The 64-step hidden teacher-forced pass allows a maximum mismatch fraction of 10%. Organizer source review separately requires value-exact target verification. "Exact output or no score" is the timed-window bar, not a whole-input guarantee: Era 1 tracks allowed similar-output re-quantization, promoted fast paths have later patched their own rounding bounds, and T>0 / batched / long-context regimes are untested. Read [verification limits and errata](verification-limits-and-errata.md) before treating a promoted score as production-quality parity. Some tracks add a semantic GPQA gate and a public behavior gate; every track runs a static review of the submitted diff for benchmark bypasses and a gate that the diff stays inside the protected base's editable surface.

## Why exactness

Speculative decoding is only free if the accepted distribution is unchanged. With greedy decoding the requirement collapses to token-for-token identity, which the native MTP verifier guarantees by construction — but a kernel change that perturbs a logit can flip an argmax and fail the whole run. The gates are checked before timing counts, so a correctness failure produces no score at all.

## Reading the failure data

In [the unaccepted rows](../data/unaccepted.json), labels such as `setup-exit`, `compile-error` and `benchmark-exit` identify the failing step when the evidence is available. A `benchmark-exit` alone does not establish a token mismatch. A setup failure says nothing about whether the idea would work. The class pages spell out what each outcome does and does not show.
