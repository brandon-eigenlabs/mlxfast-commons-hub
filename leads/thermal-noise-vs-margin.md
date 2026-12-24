---
id: "thermal-noise-vs-margin"
title: "How much of below-margin rejection is measurement noise?"
role: lead
status: "proof-obligation"
cites: ["mlxfast-qwen4-engine"]
submissions: ["83b3a81e-9d4e-4453-92bf-fecc9275d560"]
relations:
  - {rel: derives-from, target: "concepts/paired-measurement-thermal-gates.md"}
  - {rel: derives-from, target: "concepts/promotion-margin-bips.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# How much of below-margin rejection is measurement noise?

*State: proof-obligation*

## Hypothesis

The 167 Qwen4 below-margin rejections include small positive gains. Some might change sign on repeat measurement, but three different prompts on one run cannot quantify this.

## Test protocol

Identify repeated runs with the same submitted tree, evaluator, device, prompt set and control. Estimate within-prompt dispersion across those repetitions only. Report the cohort, selection limits and uncertainty.

## Proof / resource obligation

A score was published on 681 of 682 rejected Qwen4 runs. Neither publication nor proximity to the threshold supplies independent repetitions. If an identical-work cohort cannot be verified, leave measurement noise unresolved.

## Stop criteria

Stop when the scored subset is too small for a defensible estimate; record that boundary instead of guessing.

## Submissions

- [83b3a81e](../submissions/83b3a81e.md)

## References

- [mlxfast-qwen4-engine](../papers/mlxfast-qwen4-engine.md)
