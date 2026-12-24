---
id: "verification-limits-and-errata"
title: "Verification limits and errata"
role: concept
status: "synthesis"
cites: []
submissions: []
relations:
  - {rel: bounds, target: "concepts/correctness-gates.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Verification limits and errata

*Companion to [correctness gates](correctness-gates.md). Adopted from [hub issue #2](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/issues/2) (brandoncurtis, 2026-12-23); every cited submission was verified against the hub's capture (scores exact). Sources: `Layr-Labs/benchd` (`crates/bench-core/src/cohort_tolerance.rs`, `conformance.rs`, `crates/benchd/src/correctness.rs`), the tracks' `docs/scoring-contract.md` / `docs/participant-contract.md`, and the promoted submissions' public notes.*

The family's verification bar is **not** uniformly "exact output or no score". Four nuances matter before treating a promoted score as a production-quality guarantee.

## 1. Era 1 vs Era 2 target-weight policy

- **Era 1** (`eigenlabs/mlxfast-challenge`, Laguna XS 2.1): offline target-weight re-quantization was permitted. Promoted [db173215](https://api.yukon.org/api/submissions/db173215-a7d7-4863-a333-8132c33be279) (2.36996×) widened NVFP4 quantization across all 40 layers' BF16 attention projections, gated by a semantic GPQA check and a per-stream mismatch tolerance. `benchd`'s `cohort_tolerance.rs` documents that the ≤10% per-stream tolerance carries **no exact-correctness guarantee** — "a similar-output speedup bar, not lossless decoding".
- **Era 2** (tracks opened after 2026-08-26: qwen38-125b, bonsai2, muse-glimmer, inkling2, qwen4-35b-a3b): target weights and scales are frozen completely (a `VIOLATION` even if every automated check passes), custom drafter weights are retired (`source: remote` / `in_branch`), and on-load in-memory re-quantization is allowed strictly on the pinned speculative drafter (`participant-contract.md` §3.4).

Scores across eras are therefore not comparable as "exactness-certified" numbers; the Era 1 best is a similar-output result.

## 2. The hidden teacher-forced gate keeps a 10% tolerance

On the Qwen4 track, `benchd` requires exact parity with the golden tape for the prefill token, decode seed token and all 128 timed decode tokens on each of the three prompts. The **separate hidden teacher-forced conformance pass** has 64 steps and a maximum mismatch fraction of 0.1. The [scoring contract](https://github.com/Layr-Labs/mlxfast-qwen4-35b-a3b-engine/blob/229a64bd51b7c6a980bffef6186faa60efb24d0a/docs/scoring-contract.md) also specifies a separate organizer source review for value-exact target verification.

## 3. Promoted-then-patched bound-soundness errata

Automatic promotion admitted rounding bounds that passed the timed parity checks and later needed fixes.

- [90f3ee37](https://api.yukon.org/api/submissions/90f3ee37-341e-45ca-9be0-b5ebb5dcf606) (6.78332×) explicitly documented and closed an under-tight BF16 lane-sum rounding allowance in **two already-promoted** head-screening paths: [6fa7622a](https://api.yukon.org/api/submissions/6fa7622a-4d66-4809-b787-48b86404c1c3) (`Qwen4ExpSplitHead.swift`, 3.23660×) and [866339c5](https://api.yukon.org/api/submissions/866339c5-5474-4937-a60f-96dd8f5e1b89) (`Qwen4ExpPlaneHead.swift`, 2.55378×). Its note states adversarial/extreme inputs could cause the true argmax token to be pruned.
- [efd2b9fa](https://api.yukon.org/api/submissions/efd2b9fa-3ed8-4903-9b72-cf9e71377090) (6.87970×) likewise recorded two corrections to its own error bounds.

A promoted score certifies the timed prompts at capture, not the soundness of every fast path for all inputs. Interval-bounded fast paths are fragile to bound bugs; the community's load-time bit checks catch ordering/rounding mismatches on constructed products, not adversarial extremes.

## 4. Untested serving regimes

`benchd` evaluates greedy argmax (temperature 0) and top-8 logits (1e-6 tie tolerance) at batch size 1 over 512 prefill + 128 decode tokens. Not exercised:

- **T > 0 sampling**: greedy-only certified output-head screens certify the top-1 argmax and do not produce full-vocabulary logits for stochastic sampling (temperature, top_p, min_p).
- **B > 1 concurrency and long contexts**: consistent with `Layr-Labs/d-inference` v0.11.2's changelog, which fixed a Qwen 4 production divergence affecting concurrent requests growing past 2,048 total tokens.

"Lossless by construction" claims for drafter-side mechanisms hold under rejection sampling in principle; on these tracks they are **certified only for the greedy, single-stream, short-context regime**. Treat T>0 / batched / long-context behaviour as untested until measured.
