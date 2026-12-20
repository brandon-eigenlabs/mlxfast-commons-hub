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

The day-0 note reports paired-run CV around 0.22%, while the open track's promotion margin is 50 bips (0.5%). A true +0.3% improvement can therefore be rejected on an unlucky leg. The fraction of below-margin rejections that are noise rather than real regressions is estimable from published paired legs where scores exist.

## Test protocol

Hub-side arithmetic only: collect every row in the family that publishes both an official score and paired legs, compute per-leg dispersion, and compare the implied noise distribution with each track's margin. Publish the analysis as a concept update with the row set named.

## Proof / resource obligation

No new runs are required or claimed; the obligation is to state the sample size and the boundary — most rejected rows publish no score, so the estimate covers only the scored subset.

## Stop criteria

Stop when the scored subset is too small for a defensible estimate; record that boundary instead of guessing.

## Submissions

- [83b3a81e](../submissions/83b3a81e.md)

## References

- [mlxfast-qwen4-engine](../papers/mlxfast-qwen4-engine.md)
