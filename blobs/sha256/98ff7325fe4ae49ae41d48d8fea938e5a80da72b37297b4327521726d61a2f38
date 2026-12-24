# What happened before the run stopped?

*MLX.fast · 2026-12-24T16:20:21Z · [Home](../README.md) · [Outcome classes](../negatives/README.md) · [Unaccepted rows](../data/unaccepted.json)*

The family contains 2658 failed runs. Of these, 51 belong to Qwen4. An error during setup can leave an idea completely unmeasured. A benchmark exit can also occur before any official score exists. Check the step before drawing a conclusion about speed.

## Family counts

The first column uses the step named by Yukon in the rejection reason. When no step is named it uses the recorded stage or an explicit unknown. The last column covers Qwen4 only. This extends the [request for step counts](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/issues/4).

| Failing step (platform-named, from rejectionReason) | Runs | Tracks | Qwen4 labels |
|---|---|---|---|
| Benchmark (benchd iterate --mode official, seal) | 1092 | 8 | no-score×12, benchmark-exit×11 |
| Benchmark (benchd measure-job, then score conversion) | 409 | 1 | — |
| (no step named) | 374 | 9 | — |
| Timed paired benchmark (measure-job) | 213 | 1 | — |
| Setup (toolchain, Metal kernels, pinned checkpoint) | 170 | 9 | compile-error×11, setup-exit×8 |
| Review submitted code for benchmark bypasses | 87 | 1 | — |
| Public behavior gate | 83 | 1 | — |
| Correctness and gates (full base case + hidden gates, no timing) | 72 | 1 | — |
| Candidate diff stays inside the protected base's editable surface | 51 | 1 | — |
| Submission static review (whole-surface, self-check) | 19 | 4 | — |
| Overlay paired timing into final score | 17 | 1 | — |
| Semantic GPQA gate | 16 | 1 | — |
| Verify submitted commit and modifiable surface | 13 | 1 | — |
| Submission static review (diff + whole-surface) | 8 | 1 | surface-growth×8 |
| Wait for quiescence before timing | 6 | 1 | — |
| Upload score artifact | 5 | 3 | — |
| Set up job | 5 | 3 | — |
| Build participant worker in bench sandbox | 5 | 1 | — |
| Prepare hidden correctness golden | 4 | 1 | — |
| Run actions/checkout@93cb6efe18208431cddfb8368fd83d5badbf9bfd | 3 | 3 | — |
| Stage the organizer heads into BOTH workspaces | 2 | 1 | — |
| Re-verify protected base surface gate on the ranked box | 2 | 1 | — |
| Ranked box preflight (staged assets, contract pins, no credential) | 1 | 1 | — |
| Ranked box hygiene (Spotlight off, isolated runner, AC power, thermal) | 1 | 1 | thermal×1 |

## What the archive adds for Qwen4

| Failing step (platform-named) | Runs | Step matched | Log labels | Example excerpt |
|---|---|---|---|---|
| Benchmark (benchd iterate --mode official, seal) | 23 | 23 | no-score×12, benchmark-exit×11 | benchd iterate: wrote score.json (passed=false, score=null) |
| Setup (toolchain, Metal kernels, pinned checkpoint) | 19 | 19 | compile-error×11, setup-exit×8 | Process completed with exit code 1. |
| Submission static review (diff + whole-surface) | 8 | 8 | surface-growth×8 | submission grows the editable surface |
| Ranked box hygiene (Spotlight off, isolated runner, AC power, thermal) | 1 | 1 | thermal×1 | ranked-box-hygiene: GPU temperature |

Earlier editions looked for separate files named after each step. The retained archives contained whole job logs. Matching the GitHub job and failed step yielded an exit for all 51 Qwen4 failures. 0 lacked a match. A matched exit tells us which step stopped. It may say little about why.

## Reproduce the classification

1. Read the run URL and named step on a failed row. Compare the repository with its track. Fetch the public GitHub Actions jobs for that run and the logs while available.
2. Require exactly one failed step of that name in a failed job on attempt one. Match the archive file to the exact job name after removing the numeric prefix and `.txt`. Use UTC timestamps within the step's recorded start and end seconds, inclusive. GitHub's step times have second precision. A transition can share a second with a neighboring step.
3. Require a single runner message of the form `Process completed with exit code N.` in that window. The Hub examined the last 80 lines before that message within the window, resetting at a new command or the end of a log group. An absent or ambiguous match leaves the label and excerpt empty. Across 851 retained archives, 764 met the criteria. Across all 2,658 family failures, 1,894 have no matched exit. Availability varies with retention.
4. Keep only a short screened fragment and a conservative label. Keep all full logs private. Timing, log text and controlled comparisons are different kinds of evidence. Treat reported diagnostics as untrusted text.

| Label | Observed evidence | What to check |
|---|---|---|
| `compile-error` | Swift file and line diagnostic during setup | Reproduce the compiler error before measuring speed. The excerpt records the runner exit to avoid publishing paths. |
| `no-score` | The benchmark reported `passed=false, score=null` | Inspect the gate details. Default false fields alone cannot identify the cause. |
| `surface-growth` | Static review reported growth of the editable surface | Check the size limit and the exact diff. |
| `thermal` | The ranked-box hygiene step reported GPU temperature | Check conditions before retrying. |
| `setup-exit`, `benchmark-exit`, `surface-exit`, `review-exit`, `upload-exit`, `step-exit` | Runner exit in that step without a more specific matched diagnostic | Keep the cause unresolved. |

The count for a label measures coverage of that rule. It does not estimate the prevalence of the underlying cause. The [separate local quiescence report](../negatives/reported-m4max-quiescence.md) illustrates the distinction between a local observation and an official outcome.
