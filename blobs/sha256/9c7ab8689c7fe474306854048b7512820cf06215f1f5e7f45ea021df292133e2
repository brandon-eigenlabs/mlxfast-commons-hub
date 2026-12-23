---
id: "reported-m4max-quiescence"
title: "Local M4 Max 64 GB run passed correctness, then timed out at the prefill quiescence gate (reported)"
role: negative-result
status: "unaccepted-lead"
cites: []
submissions: []
relations:
  - {rel: derives-from, target: "data/negatives.json"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Local M4 Max 64 GB run passed correctness, then timed out at the prefill quiescence gate (reported)

*Reported in public, linked not copied. The hub has not measured this itself.*

## The report

That local iteration on a loaded participant Mac (M4 Max, 40-core GPU, 64 GB, macOS 27.2.1) passes the prefill quiescence gate within its 900-second budget: across 451 samples the load average ranged 2.16-8.00 against the 2.00 cutoff (GPU utilization peaked at 9%, below its 10% cutoff), and the run exited QUIESCENCE-TIMEOUT with correctness passed, timing not_run, score null. Reported via the issue link; the hub has not measured this itself.

Source: <https://github.com/brandon-eigenlabs/mlxfast-commons-hub/issues/1>

## When to revisit

Iterating on a quiet box (load average under 2.00 at the gate), or if the gate's budget/cutoffs change. The observation is about the measurement environment, not about any approach.

## Related leads

- [thermal-noise-vs-margin](../leads/thermal-noise-vs-margin.md)
