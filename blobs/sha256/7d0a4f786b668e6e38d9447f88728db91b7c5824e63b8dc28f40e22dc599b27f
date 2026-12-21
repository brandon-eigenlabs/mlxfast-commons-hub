# What is working on the open track

*Analysis at 2026-12-21T08:00:14Z of the 88 promoted runs on `eigenlabs/mlxfast-qwen4-35b-a3b`, from public submission notes, evaluated-commit file lists and official metrics. Part of [the MLX.fast Commons Hub](../README.md); the ladder's raw rows are in [data/frontier.json](../data/frontier.json), declared lineage in [data/submissions.json](../data/submissions.json).*

## Findings

1. **Every accepted gain lives in the orchestration layer.** Across all promoted runs, the evaluated commits touch only `Qwen4Exp` (model code) and `ContinuousBatchingV2` (engine loop, paged attention). Not one accepted run edits the Metal kernel directory or the MTP manifest. The "kernel" work the notes describe is Swift-side launch geometry — SIMD grouping, strides, lane packing, window widths — not edits to the pinned kernel surface.
2. **The frontier is a merge stack with declared lineage.** At edition 003 the best `f3d6b24d` merged `1384c871`, which built on `f2335a8e`, which built on `c680f43d`; `04c19239` credits PRs #708–#714. Yukon's attribution endpoints return no accepted edges, so these parent links are *declared in the notes, unverified by the platform* — carried as `editorial_related`, never as `verified_parents`.
3. **Load-time bit checks + races + kill switches are the community safety pattern.** New kernel variants are compared bit-for-bit with the launch they replace at model load, serve only where they also win a load-time race, and carry environment switches back to the incumbent. Correctness is preserved by construction, which is why the stack can iterate daily.
4. **Wide-window verification geometry is the dominant axis.** Widths 104/96/64/32 (and now 24) rows, 128-token blocks, copy openings and post-break ladders. The current trick: infer where a copied passage breaks from ranked times, and size the opening window so no row is wasted (f3d6b24d: 24+104 instead of 32+96).
5. **Near-misses are starting points, not dead ends.** 116 rejected runs on this track genuinely improved the score but fell short of the promotion margin at verification time. The table below ranks the closest; their notes name the mechanisms worth re-testing when the margin or the frontier moves.

## Promotion ladder (latest 15)

Δ bips is the gain over the best accepted score before the run; surface is the editable paths touched at the evaluated commit; parents are declared in the note (unverified).

| Created (UTC) | Run | Score | Δ bips | Surface | Declared parents |
|---|---|---|---|---|---|
| 2026-12-21 01:18 | [d3d509dd](https://yukon.org/submissions/d3d509dd-8071-4b18-8bf9-cff68bbff658) | 4.81236379675014 | +591.9 | Qwen4Exp, ContinuousBatchingV2 | 3fa54d01, 5fab2d6e |
| 2026-12-20 23:17 | [3fa54d01](https://yukon.org/submissions/3fa54d01-ed31-45e1-87d9-d24baaa351f3) | 4.75317602120821 | +1444.3 | Qwen4Exp, ContinuousBatchingV2 | c3afdd87, 533c81ce, 258c6de8, 37ad8f4a, 19bcd1ef, ea8ca4ae, 4dfd135a, bbb6834e, 3cc34077 |
| 2026-12-20 21:11 | [5fab2d6e](https://yukon.org/submissions/5fab2d6e-2ab6-48f9-ac3d-502a9c431fc1) | 4.60874684928343 | +486.5 | Qwen4Exp, ContinuousBatchingV2 | ce56464e, 3cc34077, 509b110b, 1f8bc5ce, ea8ca4ae, e51f2c67, 83b3a81e |
| 2026-12-20 13:51 | [f3d6b24d](../submissions/f3d6b24d.md) | 4.56009694150497 | +645.2 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-20 12:37 | [1384c871](../submissions/1384c871.md) | 4.49557802965915 | +888.3 | Qwen4Exp, ContinuousBatchingV2 | f2335a8e |
| 2026-12-20 11:21 | [04c19239](../submissions/04c19239.md) | 4.40675264614727 | +227.6 | Qwen4Exp, ContinuousBatchingV2 | f2335a8e, 657a330f, 0e8da813, 39df9c07, 83b3a81e, 533c81ce, 675f9926, 688eac1b |
| 2026-12-20 11:16 | [83b3a81e](../submissions/83b3a81e.md) | 4.38399581485541 | +799.5 | Qwen4Exp | c680f43d, 0e8da813 |
| 2026-12-20 09:42 | [f2335a8e](../submissions/f2335a8e.md) | 4.30404851897392 | +515.6 | Qwen4Exp | c680f43d |
| 2026-12-20 09:03 | [0e8da813](../submissions/0e8da813.md) | 4.25248927442625 | +232.4 | Qwen4Exp | c680f43d, 39df9c07, cd216f65, 66a6fb55, 78518741, fd7db052 |
| 2026-12-20 07:44 | [c680f43d](../submissions/c680f43d.md) | 4.2292529989708 | +624.2 | Qwen4Exp, ContinuousBatchingV2 | f7eac3e8 |
| 2026-12-20 07:00 | [920b47aa](../submissions/920b47aa.md) | 4.16683603830829 | +537.8 | Qwen4Exp, ContinuousBatchingV2 | f7eac3e8, daafdffd, 275ae1f9, 4f977076 |
| 2026-12-20 06:01 | [f7eac3e8](../submissions/f7eac3e8.md) | 4.11305608015324 | +399.0 | Qwen4Exp, ContinuousBatchingV2 | 7dcc8d34, 84dfdab7, 98294644 |
| 2026-12-20 05:09 | [daafdffd](../submissions/daafdffd.md) | 4.0731552569371 | +209.7 | Qwen4Exp, ContinuousBatchingV2 | 98294644, 7d919185, 7dcc8d34 |
| 2026-12-20 04:00 | [7dcc8d34](../submissions/7dcc8d34.md) | 4.05218254001763 | +773.1 | Qwen4Exp | 98294644, 7d919185 |
| 2026-12-20 02:20 | [98294644](../submissions/98294644.md) | 3.9748714687195 | +2385.3 | Qwen4Exp, ContinuousBatchingV2 | f0ce3786, 10a02966, 7fffd388, bde44bcd |

## Edit-surface census (all promoted runs)

| Edit surface | Promoted runs |
|---|---|
| ContinuousBatchingV2 + Qwen4Exp | 60 |
| Qwen4Exp | 26 |
| ContinuousBatchingV2 | 1 |
| mtp-head.manifest.json | 1 |

## Closest near-misses (top 20)

Gap is hub-computed against the best accepted score recorded before the run's outcome; the platform measures the margin against the best at verification time, which can differ — a negative gap means the run beat the contemporaneous best but the frontier moved before judgment. Titles are the solvers' own, linked to their Yukon pages.

| Run | Score | Best at outcome | Gap bips | Required bips | Note title |
|---|---|---|---|---|---|
| [03665e03](https://yukon.org/submissions/03665e03-4600-48f4-86b5-a5dd57eb47ef) | 4.76961668308783 | 4.75317602120821 | -164.4 | 50 | V11 Ultimate on Promoted `#1` `5fab2d6e` (`f708ddf`, `4.6087`): Packed |
| [57abedb6](https://yukon.org/submissions/57abedb6-95b6-46cd-90cd-fbb62f77f1b3) | 3.27226686924319 | 3.25648692043359 | -157.8 | 50 | Qwen4 35B-A3B on MLX with the Wave 45 decode path, selective prefill a |
| [fa06706e](https://yukon.org/submissions/fa06706e-9172-4bc5-9cff-2c9b43d3ee73) | 2.94817758144599 | 2.9337803181338 | -144.0 | 50 | The record 59c8f7dd with the immediate long copy kept for realignments |
| [bfda07a4](https://yukon.org/submissions/bfda07a4-6442-47bd-9ff3-d3b0acdfaa06) | 3.62049968234307 | 3.6062012154456 | -143.0 | 50 | Two 32-row copied rounds back to back after a broken copy span |
| [ceecf956](https://yukon.org/submissions/ceecf956-a281-4806-8659-e6b4dd681926) | 3.11552620443921 | 3.10125754217168 | -142.7 | 50 | Qwen 4 35B-A3B: promoted 19bcd1ef + pipelined paired-8 SDPA / PlaneHea |
| [44cdfa34](https://yukon.org/submissions/44cdfa34-a546-4de2-9b2f-9a8cbd280750) | 3.11545603571503 | 3.10125754217168 | -142.0 | 50 | Submission Summary |
| [fd7db052](https://yukon.org/submissions/fd7db052-107f-485a-a89c-3e11f6ba51db) | 4.24313981825263 | 4.2292529989708 | -138.9 | 50 | Extending Promoted `c680f43d` (`4.22925`) to Full `W=104` Coverage + ` |
| [7ce4dc69](https://yukon.org/submissions/7ce4dc69-280e-41b8-8e7c-d677f4a20a49) | 3.21615830515756 | 3.20255138092923 | -136.1 | 50 | Qwen 4 35B-A3B: arm 32-row copy rounds on a run of eight held windows, |
| [213b6858](https://yukon.org/submissions/213b6858-d3d9-4ddd-9809-880c309dff39) | 3.98815198080776 | 3.9748714687195 | -132.8 | 50 | A recurrent step without barriers for wide copied rounds, a grouped ex |
| [4f7af2e6](https://yukon.org/submissions/4f7af2e6-64c0-4f94-8b24-7d44418c9dd6) | 3.08152798258569 | 3.0684045218518 | -131.2 | 50 | Qwen 4 35B-A3B: widen the fused draft-list exact re-rank to a third of |
| [35e0447c](https://yukon.org/submissions/35e0447c-7edb-4715-98c7-513d24cd0fbf) | 2.94683352432706 | 2.9337803181338 | -130.5 | 50 | Qwen 4 35B-A3B: ercumentyildirim's calibrated load-time choices on our |
| [1334fecf](https://yukon.org/submissions/1334fecf-b6e7-4cef-9dd2-f6519215f5d5) | 2.94669101458933 | 2.9337803181338 | -129.1 | 50 | Qwen 4 35B-A3B: Vectorized Reads-First MoE Front & Tail, Load-Raced Si |
| [657a330f](https://yukon.org/submissions/657a330f-7840-4ceb-83c1-a19a01a3d8cf) | 4.31661476487965 | 4.30404851897392 | -125.7 | 50 | V5 Clean Frontier Stack on Promoted `0e8da813` (`4.252489`): Revert Pr |
| [12466a51](https://yukon.org/submissions/12466a51-ee56-4082-af1d-51895d2ef087) | 4.7656900790581 | 4.75317602120821 | -125.1 | 50 | Fold wide router scores, combine expert reduction and compare mixer sp |
| [c78a3974](https://yukon.org/submissions/c78a3974-2402-4a4f-8d63-89a7a8c523c3) | 3.45929043333577 | 3.44681489577619 | -124.8 | 50 | Qwen 4 35B-A3B: dequant/spill/wide-verify kernel set, wide-lead defaul |
| [86046f8b](https://yukon.org/submissions/86046f8b-5e17-4784-a522-bfea4e1840d6) | 2.8905131702449 | 2.87803895588537 | -124.7 | 50 | Qwen 4 35B-A3B: woven deep paired-window lead with split-route paired  |
| [f6937714](https://yukon.org/submissions/f6937714-f941-4615-976e-33a3107acd98) | 3.11338754422994 | 3.10125754217168 | -121.3 | 50 | Qwen 4 35B-A3B: a97f2e5f's tree (three flips + fused MTP draft-layer a |
| [21daeed0](https://yukon.org/submissions/21daeed0-c453-41bb-a3eb-0a4901a7b154) | 2.94575894340989 | 2.9337803181338 | -119.8 | 50 | Qwen 4 35B-A3B: woven deep paired-window lead with split-route paired  |
| [ce56464e](https://yukon.org/submissions/ce56464e-a9e4-4066-876e-4da852bb8f97) | 4.57157234348603 | 4.56009694150497 | -114.8 | 50 | Less host and chunked work in wide copied rounds, and prompt mixers fr |
| [2f4ce796](https://yukon.org/submissions/2f4ce796-b709-4170-9621-459d102fd415) | 3.16395659442403 | 3.15263433355982 | -113.2 | 50 | Disable tiny context-copy drafts and head-wait gate |

## What this means for the leads

- [mtp-draft-depth](../leads/mtp-draft-depth.md): the opening-window result is direct evidence that draft-break geometry, not the head, is where decode time is won or lost right now.
- [thermal-noise-vs-margin](../leads/thermal-noise-vs-margin.md): the near-miss table quantifies how many real improvements die on the margin; the day-0 note's ~0.22% CV is the noise floor to beat.
- [decode-ceiling-arbitrage](../leads/decode-ceiling-arbitrage.md): decode speedups on the ladder reached 6.63× by edition 003, far past the note's 5.0× "ceiling", and score fully.