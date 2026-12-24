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

## Two facts per run

Keep Yukon's status (accepted, rejected, failed, cancelled or pending) separate from its promotion status. In Qwen4 134 of 140 accepted rows were promoted. The other six have `promotion_status` set to `superseded`.

## How to measure a margin

For these higher-is-better tracks, one basis point is 0.01% of the reference score. With a positive reference, the gain is 10,000 × (score − reference) / reference. Qwen4, qwen38-27b-tf and inkling2-mini specified 50 bips, muse-glimmer-30b and nemotron35-30b-a3b specified 75, and bonsai2-9b and qwen38-125b-a6b-mlx-v1 specified 10. The other tracks have no value set in this snapshot.

Use the [worked example](../overview/06-submission-analysis.md) for a promoted run and a rejection. Only compare scores on the same track. The Hub reconstructs the reference from completed promotions strictly before the score publication. An unobserved internal decision time remains unknown. The official outcome always takes precedence.

## What to check next

Use [the full below-margin cohort](../data/qwen4-replay.json) when examining close calls. The data support arithmetic comparisons. Distinguishing variance from a real improvement calls for repeated trials at a fixed revision and fixed workload.
