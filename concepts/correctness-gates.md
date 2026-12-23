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

The open track requires 100% exact greedy token match on the timed decode window against the serial control (3 x (1 + 128) = 387 tokens), plus a 64-step hidden teacher-forced conformance pass that retains a 10% mismatch fraction. "Exact output or no score" is the timed-window bar, not a whole-input guarantee: Era 1 tracks allowed similar-output re-quantization, promoted fast paths have later patched their own rounding bounds, and T>0 / batched / long-context regimes are untested. Read [verification limits and errata](verification-limits-and-errata.md) before treating a promoted score as production-quality parity. Some tracks add a semantic GPQA gate and a public behavior gate; every track runs a static review of the submitted diff for benchmark bypasses and a gate that the diff stays inside the protected base's editable surface.

## Why exactness

Speculative decoding is only free if the accepted distribution is unchanged. With greedy decoding the requirement collapses to token-for-token identity, which the native MTP verifier guarantees by construction — but a kernel change that perturbs a logit can flip an argmax and fail the whole run. The gates are checked before timing counts, so a correctness failure produces no score at all.

## Reading the failure data

In [the unaccepted rows](../data/unaccepted.json), failed runs whose logs were readable carry labels like `correctness-fail` and `gate-fail`. Those labels say the candidate broke a contract; they do not say the underlying idea is wrong. A `compile-error` or `setup-fail` label says even less about the approach. The class pages spell out what each outcome does and does not show.
