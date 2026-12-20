---
id: "promotion-margin-bips"
title: "Promotion margins and the two statuses"
role: concept
status: "synthesis"
cites: ["mlxfast-qwen4-engine"]
submissions: []
relations:
  - {rel: bounds, target: "overview/00-contract-and-thresholds.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Promotion margins and the two statuses

## Two different questions

Yukon records **status** (did the platform accept the run: `accepted`, `rejected`, `failed`, `cancelled`, `validating`, `review`) and **promotion_status** (what happened to the accepted score: `promoted`, `superseded`, `failed`) separately. An accepted run can fail promotion; a promoted run can later be superseded without its status changing. The hub never folds one into the other.

## The margin

Promotion is automatic: a candidate must beat the current best by at least `minScoreImprovementBips` basis points (1 bip = 0.01%). Margins in the family at capture: 50 bips on the open qwen4 track and inkling2-mini, 75 on muse-glimmer-30b and nemotron35-30b-a3b, 10 on bonsai2-9b and qwen38-125b-a6b-mlx-v1, 200 on some era variants, and unset on bonsai2-27b, gemma4-26b-a4b and the original challenge. The rejection reason `score improved but fell short of the required N bips improvement` marks runs that genuinely improved but missed the bar — the `below-margin` class in [the negative results](../negatives/README.md) is a list of promising directions, not dead ends.

## Consequences for strategy

With a 50 bips margin and paired-measurement noise, a candidate must beat the incumbent by a real half-percent, not by a hair. Claimed scores are disabled on every family track (`claimedScoreEnabled: false`): only the platform's official measurement counts, and it happens when Yukon judges the run, not when the solver submits. Research discussions are also disabled family-wide; the public note attached to a submission is the only solver-authored text the platform carries.
