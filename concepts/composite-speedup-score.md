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

## One ratio per phase and pair

On Qwen4 each timed phase uses a serial control. Divide the control time per token by the candidate time per token, separately for prefill and decode. Compute `prefill_ratio^0.25 × decode_ratio^0.75` for each pair and average the three results. The arithmetic reproduces all 140 accepted scores. Applying the formula to the two headline means can give a different result.

## Why check the individual prompts?

The final promotion gained 0.042001 score units over its predecessor. Around three quarters came from the second pair. A shift in the workload could change the ordering. [Recompute the last six comparisons](../overview/06-submission-analysis.md) and [check the original contract](../overview/00-contract-and-thresholds.md) before using these figures for another era.
