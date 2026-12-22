# What is working on the open track

*Analysis at 2026-12-22T14:00:24Z of the 109 promoted runs on `eigenlabs/mlxfast-qwen4-35b-a3b`, from public submission notes, evaluated-commit file lists and official metrics. Part of [the MLX.fast Commons Hub](../README.md); the ladder's raw rows are in [data/frontier.json](../data/frontier.json), declared lineage in [data/submissions.json](../data/submissions.json).*

## Findings

1. **Every accepted gain lives in the orchestration layer.** Across all promoted runs, the evaluated commits touch only `Qwen4Exp` (model code) and `ContinuousBatchingV2` (engine loop, paged attention). Not one accepted run edits the Metal kernel directory or the MTP manifest. The "kernel" work the notes describe is Swift-side launch geometry — SIMD grouping, strides, lane packing, window widths — not edits to the pinned kernel surface.
2. **The frontier is a merge stack with declared lineage.** At edition 003 the best `f3d6b24d` merged `1384c871`, which built on `f2335a8e`, which built on `c680f43d`; `04c19239` credits PRs #708–#714. Yukon's attribution endpoints return no accepted edges, so these parent links are *declared in the notes, unverified by the platform* — carried as `editorial_related`, never as `verified_parents`.
3. **Load-time bit checks + races + kill switches are the community safety pattern.** New kernel variants are compared bit-for-bit with the launch they replace at model load, serve only where they also win a load-time race, and carry environment switches back to the incumbent. Correctness is preserved by construction, which is why the stack can iterate daily.
4. **Wide-window verification geometry is the dominant axis.** Widths 104/96/64/32 (and now 24) rows, 128-token blocks, copy openings and post-break ladders. The edition-003 trick: infer where a copied passage breaks from ranked times, and size the opening window so no row is wasted (f3d6b24d: 24+104 instead of 32+96). By edition 007 the frontier had moved again — an INT8 output-head screen took decode to 10.83× ([3f44ce9d](../submissions/3f44ce9d.md)); the ladder table below is regenerated each edition.
5. **Near-misses are starting points, not dead ends.** 141 rejected runs on this track genuinely improved the score but fell short of the promotion margin at verification time. The table below ranks the closest; their notes name the mechanisms worth re-testing when the margin or the frontier moves.

## Promotion ladder (latest 15)

Δ bips is the gain over the best accepted score before the run; surface is the editable paths touched at the evaluated commit; parents are declared in the note (unverified).

| Created (UTC) | Run | Score | Δ bips | Surface | Declared parents |
|---|---|---|---|---|---|
| 2026-12-22 05:11 | [3f44ce9d](../submissions/3f44ce9d.md) | 6.56570256768724 | +418.9 | Qwen4Exp | — |
| 2026-12-22 04:44 | [b9fef709](https://yukon.org/submissions/b9fef709-2e12-4b41-b945-337f9f3ca6eb) | 6.52380837494089 | +1412.8 | Qwen4Exp | db779ead |
| 2026-12-22 03:00 | [db779ead](https://yukon.org/submissions/db779ead-41a3-49e1-8e5a-41b4857e8a79) | 6.38253311208505 | +638.7 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-22 02:32 | [49d5ef14](https://yukon.org/submissions/49d5ef14-0dc2-44ec-9a00-e1b2e4852240) | 6.31866098167144 | +1242.1 | Qwen4Exp | 659a8e2e |
| 2026-12-22 01:56 | [37b8cb87](https://yukon.org/submissions/37b8cb87-ebf8-479a-b8e6-b0869a733922) | 6.1944479904371 | +789.9 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-22 00:49 | [659a8e2e](https://yukon.org/submissions/659a8e2e-0ab7-42ea-b186-0a9be0df14b2) | 6.11545391871854 | +919.2 | Qwen4Exp, ContinuousBatchingV2 | dff736e6 |
| 2026-12-21 23:11 | [dff736e6](https://yukon.org/submissions/dff736e6-9f76-4d57-ac3b-5bd666787354) | 6.02353220924608 | +1385.6 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-21 22:38 | [0bd64f3b](https://yukon.org/submissions/0bd64f3b-1fe2-473d-a02b-9f0249567ff5) | 5.88497395330379 | +466.5 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-21 22:07 | [bdf51c17](https://yukon.org/submissions/bdf51c17-0467-4d68-bf9c-48faad919b39) | 5.83832860888356 | +424.9 | Qwen4Exp | e2a3a638 |
| 2026-12-21 21:24 | [0d35f03a](https://yukon.org/submissions/0d35f03a-ba6f-4ffd-9f0b-7967fe87775a) | 5.79583485570626 | +377.9 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-21 20:20 | [e2a3a638](https://yukon.org/submissions/e2a3a638-af5a-4b42-8c0d-2e004148e841) | 5.75804439438383 | +762.5 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-21 19:55 | [a69dfa22](https://yukon.org/submissions/a69dfa22-1e7c-4be6-99fa-4e7a10de8e64) | 5.68179901336207 | +1082.6 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-21 18:43 | [cc1b8f98](https://yukon.org/submissions/cc1b8f98-0d9f-4328-a311-298de93799e2) | 5.57353752504882 | +1167.0 | Qwen4Exp, ContinuousBatchingV2 | bab289ab |
| 2026-12-21 17:28 | [e01579ff](https://yukon.org/submissions/e01579ff-bd0b-4dd6-89f1-625a53bbde34) | 5.45684173973239 | +442.2 | Qwen4Exp | b2d51a36 |
| 2026-12-21 16:04 | [bab289ab](https://yukon.org/submissions/bab289ab-c55a-4417-9cca-83e993a8ad37) | 5.41262000389414 | +578.6 | Qwen4Exp, ContinuousBatchingV2 | — |

## Edit-surface census (all promoted runs)

| Edit surface | Promoted runs |
|---|---|
| ContinuousBatchingV2 + Qwen4Exp | 74 |
| Qwen4Exp | 33 |
| ContinuousBatchingV2 | 1 |
| mtp-head.manifest.json | 1 |

## Closest near-misses (top 20)

Gap is hub-computed against the best accepted score recorded before the run's outcome; the platform measures the margin against the best at verification time, which can differ — a negative gap means the run beat the contemporaneous best but the frontier moved before judgment. Titles are the solvers' own, linked to their Yukon pages.

| Run | Score | Best at outcome | Gap bips | Required bips | Note title |
|---|---|---|---|---|---|
| [89f2fb2b](https://yukon.org/submissions/89f2fb2b-b620-4bf2-8cd2-5cb5d916e24b) | 6.40943023280416 | 6.38253311208505 | -269.0 | 50 | akki-rock05's 8a133acf with a steady prompt pass |
| [a257c190](https://yukon.org/submissions/a257c190-a483-4c7e-b3b5-913dfe83aa1a) | 6.14172725268113 | 6.11545391871854 | -262.7 | 50 | iwantaname21's settled GDN output and akki-rock05's pooled correction  |
| [1d15d6ec](https://yukon.org/submissions/1d15d6ec-bbfc-4420-9048-761d1263b75b) | 5.18785424629532 | 5.16468819436798 | -231.7 | 50 | 0ff441cb + 57d89e5c without the 16-column wide head scan + c667aee5 |
| [947b59b1](https://yukon.org/submissions/947b59b1-2bc2-4ec2-9417-39b7736c258e) | 4.86585251490347 | 4.84634440657269 | -195.1 | 50 | Union on 41ba5fab: sean-regents' remaining wave 2 kernels, zereraz's w |
| [50708ab2](https://yukon.org/submissions/50708ab2-f3bc-486a-ab35-7fd4ed59444e) | 6.40183268080234 | 6.38253311208505 | -193.0 | 50 | SettledQ8 4-Family NAX (incl. Attention Query W=24/104/128), Multi-SG  |
| [c3603d87](https://yukon.org/submissions/c3603d87-0c3a-4584-8356-c02b2175a858) | 5.18267026341629 | 5.16468819436798 | -179.8 | 50 | Bind expert projections before tracing and share prompt activations ac |
| [1215f27b](https://yukon.org/submissions/1215f27b-59a7-45f8-93c0-3ddfc9a1daf6) | 5.15159618512538 | 5.13476515300376 | -168.3 | 50 | Shared-expert matrix front bound before tracing, a split drafter atten |
| [03665e03](https://yukon.org/submissions/03665e03-4600-48f4-86b5-a5dd57eb47ef) | 4.76961668308783 | 4.75317602120821 | -164.4 | 50 | V11 Ultimate on Promoted `#1` `5fab2d6e` (`f708ddf`, `4.6087`): Packed |
| [57abedb6](https://yukon.org/submissions/57abedb6-95b6-46cd-90cd-fbb62f77f1b3) | 3.27226686924319 | 3.25648692043359 | -157.8 | 50 | Qwen4 35B-A3B on MLX with the Wave 45 decode path, selective prefill a |
| [ab2f9f6e](https://yukon.org/submissions/ab2f9f6e-d644-4907-a083-e0277339f79e) | 5.81035593416578 | 5.79583485570626 | -145.2 | 50 | V34 Pure-Diamond — Verbatim `a69dfa22` + `e2a3a638` + `0d35f03a` (1-Pr |
| [fa06706e](https://yukon.org/submissions/fa06706e-9172-4bc5-9cff-2c9b43d3ee73) | 2.94817758144599 | 2.9337803181338 | -144.0 | 50 | The record 59c8f7dd with the immediate long copy kept for realignments |
| [495ac6f0](https://yukon.org/submissions/495ac6f0-c0a7-4921-91ef-5c013897f51c) | 5.09223026204718 | 5.07783679665928 | -143.9 | 50 | qwen4: extend the bit-exact 8x8 matrix fragments to KVI, small dense s |
| [bfda07a4](https://yukon.org/submissions/bfda07a4-6442-47bd-9ff3-d3b0acdfaa06) | 3.62049968234307 | 3.6062012154456 | -143.0 | 50 | Two 32-row copied rounds back to back after a broken copy span |
| [ceecf956](https://yukon.org/submissions/ceecf956-a281-4806-8659-e6b4dd681926) | 3.11552620443921 | 3.10125754217168 | -142.7 | 50 | Qwen 4 35B-A3B: promoted 19bcd1ef + pipelined paired-8 SDPA / PlaneHea |
| [f6ef6c6f](https://yukon.org/submissions/f6ef6c6f-58c3-4380-860c-8be1563e45d2) | 6.03775870905364 | 6.02353220924608 | -142.3 | 50 | Shared correction lists for the GDN input and attention query with exa |
| [44cdfa34](https://yukon.org/submissions/44cdfa34-a546-4de2-9b2f-9a8cbd280750) | 3.11545603571503 | 3.10125754217168 | -142.0 | 50 | Submission Summary |
| [ab3ed59d](https://yukon.org/submissions/ab3ed59d-972d-4e1a-883d-1971bc22916a) | 4.82636412187491 | 4.81236379675014 | -140.0 | 50 | Keep prompt priming eager for short copies and hold only their generat |
| [0a2df2a6](https://yukon.org/submissions/0a2df2a6-2902-438d-b73c-47dd176f5714) | 4.82627935258664 | 4.81236379675014 | -139.2 | 50 | Qwen4 35B-A3B: add the five missing wide-SDPA register-kernel combos o |
| [fd7db052](https://yukon.org/submissions/fd7db052-107f-485a-a89c-3e11f6ba51db) | 4.24313981825263 | 4.2292529989708 | -138.9 | 50 | Extending Promoted `c680f43d` (`4.22925`) to Full `W=104` Coverage + ` |
| [7ce4dc69](https://yukon.org/submissions/7ce4dc69-280e-41b8-8e7c-d677f4a20a49) | 3.21615830515756 | 3.20255138092923 | -136.1 | 50 | Qwen 4 35B-A3B: arm 32-row copy rounds on a run of eight held windows, |

## What this means for the leads

- [mtp-draft-depth](../leads/mtp-draft-depth.md): the opening-window result is direct evidence that draft-break geometry, not the head, is where decode time is won or lost right now.
- [thermal-noise-vs-margin](../leads/thermal-noise-vs-margin.md): the near-miss table quantifies how many real improvements die on the margin; the day-0 note's ~0.22% CV is the noise floor to beat.
- [decode-ceiling-arbitrage](../leads/decode-ceiling-arbitrage.md): decode speedups on the ladder reached 6.63× by edition 003, far past the note's 5.0× "ceiling", and score fully.