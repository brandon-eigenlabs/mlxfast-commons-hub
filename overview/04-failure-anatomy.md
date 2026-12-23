# Failure anatomy across the family

*Analysis at 2026-12-23T14:00:41Z. The failing step is the platform's own, named in each run's rejection reason and preserved in [data/unaccepted.json](../data/unaccepted.json) permanently — even after GitHub's 90-day log retention expires. Family-wide: 2658 failed rows across all 12 tracks; live track: 51 failed rows, of which 51 have no readable log for their failing step. Part of [the MLX.fast Commons Hub](../README.md); outcome classes live in [negatives/](../negatives/README.md).*

## Where runs die, family-wide

Counts parse `at step "…"` from the captured rejection reasons; rows without a named step fall back to the captured stage or "(no step named)". The verdict column shows log-derived labels **only for the live track**, and only where the failing step's log was actually present in the cached archive.

| Failing step (platform-named, from rejectionReason) | Runs | Tracks | Live-track log verdicts |
|---|---|---|---|
| Benchmark (benchd iterate --mode official, seal) | 1092 | 8 | — |
| Benchmark (benchd measure-job, then score conversion) | 409 | 1 | — |
| (no step named) | 374 | 9 | — |
| Timed paired benchmark (measure-job) | 213 | 1 | — |
| Setup (toolchain, Metal kernels, pinned checkpoint) | 170 | 9 | — |
| Review submitted code for benchmark bypasses | 87 | 1 | — |
| Public behavior gate | 83 | 1 | — |
| Correctness and gates (full base case + hidden gates, no timing) | 72 | 1 | — |
| Candidate diff stays inside the protected base's editable surface | 51 | 1 | — |
| Submission static review (whole-surface, self-check) | 19 | 4 | — |
| Overlay paired timing into final score | 17 | 1 | — |
| Semantic GPQA gate | 16 | 1 | — |
| Verify submitted commit and modifiable surface | 13 | 1 | — |
| Submission static review (diff + whole-surface) | 8 | 1 | — |
| Wait for quiescence before timing | 6 | 1 | — |
| Upload score artifact | 5 | 3 | — |
| Set up job | 5 | 3 | — |
| Build participant worker in bench sandbox | 5 | 1 | — |
| Prepare hidden correctness golden | 4 | 1 | — |
| Run actions/checkout@93cb6efe18208431cddfb8368fd83d5badbf9bfd | 3 | 3 | — |
| Stage the organizer heads into BOTH workspaces | 2 | 1 | — |
| Re-verify protected base surface gate on the ranked box | 2 | 1 | — |
| Ranked box preflight (staged assets, contract pins, no credential) | 1 | 1 | — |
| Ranked box hygiene (Spotlight off, isolated runner, AC power, thermal) | 1 | 1 | — |

## Live track detail

| Failing step (platform-named) | Runs | Logs readable | Log verdicts | Representative detail (scanned) |
|---|---|---|---|---|
| Benchmark (benchd iterate --mode official, seal) | 23 | 0 | — | — |
| Setup (toolchain, Metal kernels, pinned checkpoint) | 19 | 0 | — | — |
| Submission static review (diff + whole-surface) | 8 | 0 | — | — |
| Ranked box hygiene (Spotlight off, isolated runner, AC power, thermal) | 1 | 0 | — | — |

## How to read this

The step column is authoritative — it comes from the platform's rejection reason, not from log guessing. Verdicts are pattern-matches on the failing step's log (last 200 lines); details are single scanned lines (paths stripped, credential-checked), usually the immediate cause, not always the root cause. Full logs are linked from each row's Yukon page while GitHub retains them.

**A label derived from a different step's log would be a false statement about the failure, so the hub refuses to produce one.** Where the failing step's log is missing or expired, the row keeps its platform-named step and a null verdict.

## What the steps mean for resubmission

- **Benchmark (benchd iterate --mode official, seal)** and **Benchmark (benchd measure-job, then score conversion)**: the diff passed setup and the static gates, then died during official measurement — crash, timeout, correctness floor, or seal failure on the ranked box. The idea reached the hardest stage; profile locally at the official workload shape before spending another official run.
- **Timed paired benchmark (measure-job)**: died in the paired timing pass specifically — resource bounds or a leg failure, not a rules violation.
- **Setup (toolchain, Metal kernels, pinned checkpoint)**: the environment build failed before measurement. Check the build locally first; if the diff builds clean, resubmit unchanged.
- **Review submitted code for benchmark bypasses** and **Public behavior gate**: rules and security gates. The most informative failures — read the specific violation, fix it, resubmit.
- **Correctness and gates (full base case + hidden gates, no timing)**: parity or hidden-gate failure before timing. See [verification limits](../concepts/verification-limits-and-errata.md) for what the gates do and do not certify.
- **Ranked box hygiene / platform infra (ENOSPC, dispatch, tokens)**: environment, not idea. Resubmit unchanged when the platform is healthy.

## Honest limits

- A run that fails for two reasons gets the first matching pattern's label; the detail line is the last matching error line.
- Log retention is GitHub's 90 days; older failed rows carry null verdicts permanently. They are never dropped from the data.
- The family rollup counts steps, not causes: one step can fail for many reasons. The class pages in [negatives/](../negatives/README.md) carry the cause-level breakdown from rejection-reason patterns.