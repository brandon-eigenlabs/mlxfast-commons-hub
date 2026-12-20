---
id: "paired-measurement-thermal-gates"
title: "Paired measurement, thermal and quiescence gates"
role: concept
status: "synthesis"
cites: ["mlxfast-qwen4-engine"]
submissions: []
relations:
  - {rel: bounds, target: "overview/00-contract-and-thresholds.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Paired measurement, thermal and quiescence gates

## Why paired

Every candidate is measured against a control leg run live on the same ranked Apple M5 Max box in the same session. This cancels slow drift (thermal state, background load, OS scheduling) that would otherwise make cross-day score comparisons meaningless. The day-0 note reports a coefficient of variation of 0.2164% across repeated paired runs of the same candidate — the noise floor a 50 bips promotion margin must clear.

## The gates around timing

The published `officialMetrics.gates` include thermal and quiescence gates (the box must be cool and idle before a timed leg), a cool-max-seconds bound, and per-leg correctness checks. The workflow has explicit steps for waiting for quiescence before timing and for overlaying paired timing into the final score. Runs that fail these steps land in the `run-step-failure` class with the step named.

## What this means for evidence

An mlxfast score is a statement about one box under one contract, not a portable benchmark number. Reproducing it requires the same hardware, the same pinned checkpoint and the same gates; the hub never claims local replay. Comparisons across tracks are comparisons across contracts, not across implementations of one task.
