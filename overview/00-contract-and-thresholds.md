# The MLX.fast contract and its thresholds

*Snapshot captured 2026-12-23T20:23:42Z. Part of [the MLX.fast Commons Hub](../README.md); the integration contract is [COMMONS.md](../COMMONS.md).*

## What this family is

MLX.fast is a series of **inference-speed benchmarks on Yukon**: take a pinned MLX checkpoint, make it generate text faster on Apple Silicon, and keep its output exactly right. Twelve tracks ran between July and December 2026, each built on a `Layr-Labs/mlxfast*` engine repository with its own model, editable surface, gates and promotion margin. One track is open at capture: `eigenlabs/mlxfast-qwen4-35b-a3b`, closing 2026-12-23T17:00:00.000Z.

| Track | Status | Closes (UTC) | Margin (bips) | Best | Baseline | Submissions |
|---|---|---|---|---|---|---|
| gpsanant/mlxfast-challenge-dev-serial-v2 | failed | — | unset | — | — | 0 |
| gpsanant/mlxfast-challenge-dev-serial-v2-2 | failed | — | unset | — | — | 0 |
| eigenlabs/mlxfast-challenge | closed | 2026-08-11 17:00 | unset | 2.6195531094824 | 1.00340857549622 | 1904 |
| davidtai/mlxfast-gemma4-26b-a4b | closed | — | unset | 2.55378230585 | 0.949382852205473 | 3239 |
| davidtai/qwen38-125b-a6b-mlx-v1 | closed | 2026-09-24 17:00 | 10 | 2.10980930282639 | 1.14310620766474 | 3030 |
| davidtai/mlxfast-bonsai2-27b | closed | 2026-10-02 00:00 | unset | 5.53120035845045 | 1.00010065890478 | 1099 |
| davidtai/mlxfast-bonsai2-9b | closed | 2026-10-23 01:00 | 10 | 5.70990921631428 | 1.00000806121491 | 658 |
| GumbiiDigital/mlxfast-nemotron35-30b-a3b | closed | 2026-10-30 15:00 | 75 | 2.40643202761868 | 0.999353987928674 | 1820 |
| GumbiiDigital/mlxfast-qwen38-27b-tf | closed | 2026-11-07 04:59 | 50 | 1.8098044398602 | 0.998769379379282 | 1722 |
| eigenlabs/mlxfast-muse-glimmer-30b | closed | 2026-11-28 17:00 | 75 | 3.03472055348919 | 0.999382247497524 | 380 |
| eigenlabs/mlxfast-inkling2-mini | closed | 2026-12-14 20:00 | 50 | 2.17311961323694 | 0.999098842690661 | 1296 |
| eigenlabs/mlxfast-qwen4-35b-a3b | closed | 2026-12-23 17:00 | 50 | 8.20100081899918 | 1.00104057966293 | 1184 |


The family is not a Yukon challenge entity: every track has `challengeId: null`. This hub identifies the family as `yukon/mlxfast` and keeps each row's own `track` field. Tracks whose engine repo is not `Layr-Labs/mlxfast*` (for example the `cudafast` CUDA tracks on DGX Spark) are outside this hub.

## How a run is scored

Every candidate is measured against a **live serial control leg** on the same ranked box in the same session — an Apple M5 Max with 128 GB of unified memory for the open track, driven by a self-hosted GitHub Actions runner (`benchmark.yml`, at most two concurrent workflows). The open track runs three paired prompts: 512 prefill seed tokens, then 128 timed free-run decode tokens, greedy, temperature 0, batch size 1, native paged KV.

For each prompt the platform publishes control and candidate seconds-per-token for prefill and decode. The per-prompt speedup is control divided by candidate, and the composite is:

```
score = mean over paired prompts of ( prefill_speedup^0.25 × decode_speedup^0.75 )
```

**The hub verified this formula from public data.** Recomputing it from the published `paired_legs` of three accepted submissions on the open track reproduces each official score to within 5×10⁻¹⁵:

| Submission | Recomputed from paired legs | Official score | Absolute difference |
|---|---|---|---|
| [6656e5f6](../submissions/6656e5f6.md) | 1.604396575796591 | 1.604396575796590 | 6.66e-16 |
| [83b3a81e](../submissions/83b3a81e.md) | 4.383995814855405 | 4.383995814855410 | 5.33e-15 |
| [04c19239](../submissions/04c19239.md) | 4.406752646147267 | 4.406752646147270 | 2.66e-15 |


Two consequences matter for solvers:

1. **Decode is worth roughly three times prefill at the margin.** A 1% decode gain moves the score about 0.75%; a 1% prefill gain about 0.25%. Speculative decoding that multiplies decode throughput is the highest-leverage direction on this contract.
2. **The score is the mean of per-prompt composites, not the composite of the mean speedups.** The headline `prefill_speedup`/`decode_speedup` in `officialMetrics` are means of per-prompt speedups; because the weighted geometric mean is concave, a candidate with one very fast prompt and two average ones does not score the same as a uniformly fast candidate with identical headline numbers.

Older tracks publish a `composite` object (`prefill_gain`, `decode_gain`, `composite_score`) instead of paired legs. The organizer's day-0 note states the same weighted form for the open track; the hub claims the verification only for the rows listed above. The day-0 note also states a "5.0× decode ceiling", yet the edition-001 best (04c19239) published decode 6.37× and matched the *unclamped* formula — what the ceiling actually bounds is an open proof obligation ([leads/decode-ceiling-arbitrage.md](../leads/decode-ceiling-arbitrage.md)).

## Gates: exact output or no score

- **Correctness:** 100% exact greedy token match on the timed decode window against the serial control, plus 64-step hidden teacher-forced conformance. Some tracks add a semantic GPQA gate and a public behavior gate.
- **Thermal and quiescence:** the box must be cool and idle before a timed leg; the workflow has explicit wait-for-quiescence and cool-max-seconds gates. The day-0 note reports a paired-run coefficient of variation around 0.22% — the noise floor a promotion margin must clear.
- **Surface:** the submitted diff must stay inside the track's editable paths; a static review checks for benchmark bypasses.
- **Floors:** the open track fails a leg slower than 0.95× of control (older eras used 0.9×).

A gate failure produces **no score at all**. In [the unaccepted rows](../data/unaccepted.json) these runs appear as `failed` with the failing step named; the one-word log labels (`correctness-fail`, `gate-fail`, `compile-error`, `setup-fail`, …) say what broke, not whether the idea was wrong.

## Promotion: the margin

Promotion is automatic. A candidate must beat the current best by at least the track's `minScoreImprovementBips` (1 bip = 0.01%): 50 bips on the open track, 10–200 across the family (table above). Claimed scores are disabled on every family track; research discussions are disabled family-wide. The public note attached to a submission is the only solver-authored text the platform carries, and the hub extracts only its title, `Model:` and `Harness:` lines from it.

`status` (accepted/rejected/failed/cancelled/validating/review) and `promotion_status` (promoted/superseded/failed) are different questions and are never folded together in this hub's data.

## The editable surface (open track)

1. `Vendor/mlx-swift-lm/Libraries/MLXLLM/Models/Qwen4Exp` — model code: MoE dispatch, MTP draft-verify orchestration, attention graph.
2. `Vendor/mlx-swift-lm/Libraries/MLXLMCommon/ContinuousBatchingV2` — paged KV scheduling and step batching.
3. `Vendor/mlx-swift/Source/Cmlx/mlx/mlx/backend/metal/kernels` — Metal compute kernels.
4. `mtp-head.manifest.json` — the speculative-decoder declaration; pinned provenance fields must stay intact.

The checkpoint ships a trained **one-layer native MTP head** (76 `mtp.*` tensors across the shards); only the pinned embedded `mtp` decoder at depths 1–3 is admitted. The organizer's day-0 note reports that the `dflash` decoder fails closed — a [reported negative result](../negatives/reported-dflash-decoder.md) this hub links but has not measured.

## What this hub does not claim

- No local replay: every score is the platform's official measurement on the ranked box. Reproducing one requires the same hardware, pinned checkpoint and gates.
- The contract weights are pinned by `contract_sha256` and partly withheld (`engine-text-withheld`); the hub describes the contract from public fields only.
- The scoring-formula verification covers the three open-track rows listed above, not every era.
- Yukon's attribution endpoints returned **zero accepted edges** on every family track at capture, so no submission in this hub has a verified parent; declared dependencies are unverified claims.

## Concept map

```mermaid
graph TD
  A[composite-speedup-score] --> B[promotion-margin-bips]
  C[mtp-speculative-decoding] --> A
  D[paged-kv-continuous-batching] --> A
  E[metal-kernel-optimization] --> A
  F[paired-measurement-thermal-gates] --> B
  G[correctness-gates] --> H[editable-surface-contract]
  C --> G
  E --> G
```