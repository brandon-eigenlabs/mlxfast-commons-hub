---
id: "composite-speedup-score"
title: "The composite speedup score"
role: concept
status: "verified"
cites: ["leviathan2022speculative", "mlxfast-qwen4-engine"]
submissions: []
relations:
  - {rel: bounds, target: "overview/00-contract-and-thresholds.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# The composite speedup score

## What the score measures

Each mlxfast track scores a candidate against a **live serial control leg** measured on the same ranked box in the same session. The open `eigenlabs/mlxfast-qwen4-35b-a3b` track runs three paired prompts (512 prefill seed tokens, 128 timed free-run decode tokens each). For each prompt the platform publishes control and candidate seconds-per-token for prefill and decode; the per-prompt speedups are control divided by candidate.

## The formula, verified by the hub

The composite is the **arithmetic mean over the paired prompts of `prefill_speedup^0.25 × decode_speedup^0.75`**. The organizer's day-0 note states this formula; the hub verified it independently from the published `paired_legs` of three accepted submissions (`6656e5f6`, `83b3a81e`, `04c19239`), reproducing each official score to within 5×10⁻¹⁵.

A subtlety that matters for solvers: the headline `prefill_speedup` and `decode_speedup` in `officialMetrics` are the *means of the per-prompt speedups*, while the score is the *mean of the per-prompt composites*. Because the weighted geometric mean is concave in each argument, the composite of the means is not the score — a candidate with one very fast prompt and two average ones scores differently from a uniformly fast candidate with the same headline speedups.

## Floors, ceilings and eras

The open track enforces 0.95× prefill and decode floors (a leg slower than the floor fails the gate), exact greedy token match on the timed decode window, and hidden teacher-forced conformance. Older tracks in the family publish a `composite` object with `prefill_gain`, `decode_gain` and `composite_score` instead of paired legs; their floors were 0.9×. The exact contract weights are pinned by `contract_sha256` and partly withheld (`engine-text-withheld`); the hub claims the formula only where it verified it.

## What transfers

The 0.25/0.75 weighting makes decode roughly three times as valuable as prefill at the margin: a 1% decode gain moves the score about 0.75%, a 1% prefill gain about 0.25%. Speculative decoding that multiplies decode throughput is therefore the highest-leverage direction on this contract — which is exactly what the accepted ladder of the open track shows.
