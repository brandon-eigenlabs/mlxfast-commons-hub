---
id: "failure-log-triage"
title: "Distinguish the failing step from its cause"
role: lead
status: "active-lead"
cites: []
submissions: []
relations:
  - {rel: derives-from, target: "concepts/correctness-gates.md"}
  - {rel: derives-from, target: "concepts/editable-surface-contract.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Distinguish the failing step from its cause

*State: active-lead*

## Hypothesis

Most failed rows in the family are workflow-step failures, and a large share of those are environmental (setup, toolchain, runner disk) or packaging (PR creation, branch push), not verdicts on the approach. Reading the retained run log before resubmitting separates fixable environment problems from real contract failures and stops solvers from abandoning sound ideas.

## Test protocol

On retained public logs, match the exact recorded step to a failed GitHub step and its job. Check the time window, isolate one runner exit and keep only a screened diagnostic fragment. Do not infer the cause from a different step.

## Proof / resource obligation

Record the age of the evidence. Unavailable archives and ambiguous step boundaries limit classification.

## Stop criteria

Stop where the run, job or exit cannot be tied to the failing step. Record no verdict for that row.

