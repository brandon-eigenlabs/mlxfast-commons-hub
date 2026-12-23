# Failure anatomy on the open track

*Analysis at 2026-12-23T08:00:41Z of the 48 failed runs on `eigenlabs/mlxfast-qwen4-35b-a3b`. The failing step is the platform's own, named in each run's rejection reason; log verdicts and details are re-parsed from cached GitHub Actions logs **only when the failing step's log is actually present**. Part of [the MLX.fast Commons Hub](../README.md); outcome classes and per-row labels live in [negatives/](../negatives/README.md).*

## Where runs die

| Failing step (platform-named) | Runs | Logs readable | Log verdicts | Representative detail (scanned) |
|---|---|---|---|---|
| Benchmark (benchd iterate --mode official, seal) | 23 | 0 | — | — |
| Setup (toolchain, Metal kernels, pinned checkpoint) | 16 | 0 | — | — |
| Submission static review (diff + whole-surface) | 8 | 0 | — | — |
| Ranked box hygiene (Spotlight off, isolated runner, AC power, thermal) | 1 | 0 | — | — |

## How to read this

The step column is authoritative — it comes from the platform's rejection reason, not from log guessing. The verdict column is a pattern-match on the failing step's log (last 200 lines); the detail is one scanned line (paths stripped, credential-checked), usually the immediate cause, not always the root cause. Full logs are linked from each row's Yukon page while GitHub retains them (90 days).

**48 of the 48 failed rows have no readable log for their failing step** — the cached zip contains other steps' logs but not the one that failed, or the log expired. Those rows keep the platform-named step and a null verdict; nothing is guessed. (A label derived from a *different* step's log would be a false statement about the failure, so the hub refuses to produce one.)

## What the steps mean for resubmission

- **Benchmark (benchd iterate --mode official, seal)**: the diff passed setup and the static gate, then died during the official measurement itself — crash, timeout, or a seal/parity failure on the ranked box. The idea reached the hardest stage; profile locally at the official workload shape (3 paired prompts, 512 prefill / 128 decode tokens) before spending another official run.
- **Setup (toolchain, Metal kernels, pinned checkpoint)**: the environment build failed before any measurement — toolchain, kernel compilation, or checkpoint fetch. Usually a diff that breaks the build, occasionally platform health. Check the build locally first; if the diff builds clean, resubmit unchanged.
- **Ranked box hygiene (Spotlight off, isolated runner, AC power, thermal)**: the measurement box failed its own preconditions — environment, not idea. Resubmit unchanged.
- **editable-surface + static review**: rules violations (protected paths, growth limits, unrelated history). The most informative failures: read the specific violation, fix it, resubmit.

## Honest limits

- A run that fails for two reasons gets the first matching pattern's label; the detail line is the last matching error line.
- Platform-side failures (hygiene, infra, disk) are statements about the run environment, not about the approach. A solver whose run died on the box's hygiene has learned nothing about their idea.
- Log retention is GitHub's 90 days; older failed rows carry null verdicts permanently. They are never dropped from [data/unaccepted.json](../data/unaccepted.json).