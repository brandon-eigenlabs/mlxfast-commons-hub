---
id: "failure-log-triage"
title: "Read the run log before resubmitting a failed idea"
role: lead
status: "benchmark-ready"
cites: []
submissions: []
relations:
  - {rel: derives-from, target: "concepts/correctness-gates.md"}
  - {rel: derives-from, target: "concepts/editable-surface-contract.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Read the run log before resubmitting a failed idea

*State: benchmark-ready*

## Hypothesis

Most failed rows in the family are workflow-step failures, and a large share of those are environmental (setup, toolchain, runner disk) or packaging (PR creation, branch push), not verdicts on the approach. Reading the retained run log before resubmitting separates fixable environment problems from real contract failures and stops solvers from abandoning sound ideas.

## Test protocol

For any failed run: open the run URL in the rejection reason, fetch the logs through the GitHub API within the 90-day retention window, identify the failing step and cause, fix environment/packaging first, and resubmit the same idea unchanged. The hub's unaccepted.json carries a one-word log label per readable run as the starting point.

## Proof / resource obligation

None beyond public API access; logs expire after 90 days, so triage is time-bounded.

## Stop criteria

Standing practice; no stop criterion. When logs are expired, the class page says what the outcome does and does not show without them.

