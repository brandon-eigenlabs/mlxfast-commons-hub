# What is working on the open track

*Analysis at 2026-12-23T08:00:41Z of the 123 promoted runs on `eigenlabs/mlxfast-qwen4-35b-a3b`, from public submission notes, evaluated-commit file lists and official metrics. Part of [the MLX.fast Commons Hub](../README.md); the ladder's raw rows are in [data/frontier.json](../data/frontier.json), declared lineage in [data/submissions.json](../data/submissions.json).*

## Findings

1. **Every accepted gain lives in the orchestration layer.** Across all promoted runs, the evaluated commits touch only `Qwen4Exp` (model code) and `ContinuousBatchingV2` (engine loop, paged attention). Not one accepted run edits the Metal kernel directory or the MTP manifest. The "kernel" work the notes describe is Swift-side launch geometry — SIMD grouping, strides, lane packing, window widths — not edits to the pinned kernel surface.
2. **The frontier is a merge stack with declared lineage.** At edition 003 the best `f3d6b24d` merged `1384c871`, which built on `f2335a8e`, which built on `c680f43d`; `04c19239` credits PRs #708–#714. Yukon's attribution endpoints return no accepted edges, so these parent links are *declared in the notes, unverified by the platform* — carried as `editorial_related`, never as `verified_parents`.
3. **Load-time bit checks + races + kill switches are the community safety pattern.** New kernel variants are compared bit-for-bit with the launch they replace at model load, serve only where they also win a load-time race, and carry environment switches back to the incumbent. Correctness is preserved by construction, which is why the stack can iterate daily.
4. **Wide-window verification geometry is the dominant axis.** Widths 104/96/64/32 (and now 24) rows, 128-token blocks, copy openings and post-break ladders. The edition-003 trick: infer where a copied passage breaks from ranked times, and size the opening window so no row is wasted (f3d6b24d: 24+104 instead of 32+96). By edition 007 the frontier had moved again — an INT8 output-head screen took decode to 10.83× ([3f44ce9d](../submissions/3f44ce9d.md)); the ladder table below is regenerated each edition.
5. **Near-misses are starting points, not dead ends.** 155 rejected runs on this track genuinely improved the score but fell short of the promotion margin at verification time. The table below ranks the closest; their notes name the mechanisms worth re-testing when the margin or the frontier moves.

## Promotion ladder (latest 15)

Δ bips is the gain over the best accepted score before the run; surface is the editable paths touched at the evaluated commit; parents are declared in the note (unverified).

| Created (UTC) | Run | Score | Δ bips | Surface | Declared parents |
|---|---|---|---|---|---|
| 2026-12-22 22:16 | [0ddf40a0](https://yukon.org/submissions/0ddf40a0-8d1c-45e4-8600-3942bff1c90c) | 7.44996392972305 | +390.3 | Qwen4Exp, ContinuousBatchingV2 | 4bff0e20, 7a3603ff |
| 2026-12-22 20:29 | [98495755](https://yukon.org/submissions/98495755-f60a-4c73-85dd-6fce739babaf) | 7.41093792292024 | +390.1 | Qwen4Exp | 4bff0e20, 63745842, a120fdd5 |
| 2026-12-22 20:18 | [b7f4e9c0](https://yukon.org/submissions/b7f4e9c0-1f20-492c-978b-3a8c4a112a46) | 7.3719288569568 | +376.8 | Qwen4Exp | — |
| 2026-12-22 18:49 | [4bff0e20](https://yukon.org/submissions/4bff0e20-c924-47c5-b72b-77eeee802c11) | 7.33425265809662 | +383.4 | Qwen4Exp | 866a0458 |
| 2026-12-22 17:47 | [7a3603ff](https://yukon.org/submissions/7a3603ff-b384-4e6e-99fb-79da03c09fba) | 7.29591673259755 | +550.4 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-22 17:35 | [866a0458](https://yukon.org/submissions/866a0458-9161-4e76-ac98-75bbd0cad21e) | 7.2408747794967 | +1252.3 | Qwen4Exp | — |
| 2026-12-22 15:54 | [77d09dd8](https://yukon.org/submissions/77d09dd8-f1a7-4dcb-bffe-35cd655d748c) | 7.1156424995787 | +881.0 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-22 15:00 | [28eeea71](https://yukon.org/submissions/28eeea71-b638-444b-bde4-3357305d0aa9) | 7.02753928863877 | +912.3 | Qwen4Exp, ContinuousBatchingV2 | efd2b9fa |
| 2026-12-22 14:02 | [974daa50](https://yukon.org/submissions/974daa50-aa6e-4d68-b68c-a21ebfd19a5c) | 6.93631327169054 | +566.1 | Qwen4Exp, ContinuousBatchingV2 | efd2b9fa |
| 2026-12-22 11:27 | [efd2b9fa](https://yukon.org/submissions/efd2b9fa-3ed8-4903-9b72-cf9e71377090) | 6.87969881755312 | +963.8 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-22 10:40 | [90f3ee37](https://yukon.org/submissions/90f3ee37-341e-45ca-9be0-b5ebb5dcf606) | 6.78331595361742 | +879.2 | Qwen4Exp, ContinuousBatchingV2 | 1c817c95, b9fef709, 8c9c7bba |
| 2026-12-22 09:31 | [5cb72574](https://yukon.org/submissions/5cb72574-8a7b-4968-9f0b-d94a98a02b72) | 6.69539536458942 | +587.3 | Qwen4Exp, ContinuousBatchingV2 | 1c817c95, eac9652d, 8c9c7bba, 8c69b5eb, 133958f7 |
| 2026-12-22 09:24 | [fc3f5665](https://yukon.org/submissions/fc3f5665-edc5-46de-b866-2f8719c7f450) | 6.63666797740179 | +350.8 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-22 06:53 | [1c817c95](https://yukon.org/submissions/1c817c95-73d5-49fe-9b0a-17cf530720fc) | 6.60159062789881 | +358.9 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-22 05:11 | [3f44ce9d](../submissions/3f44ce9d.md) | 6.56570256768724 | +418.9 | Qwen4Exp | — |

## Edit-surface census (all promoted runs)

| Edit surface | Promoted runs |
|---|---|
| ContinuousBatchingV2 + Qwen4Exp | 84 |
| Qwen4Exp | 37 |
| ContinuousBatchingV2 | 1 |
| mtp-head.manifest.json | 1 |

## Closest near-misses (top 20)

Gap is hub-computed against the best accepted score recorded before the run's outcome; the platform measures the margin against the best at verification time, which can differ — a negative gap means the run beat the contemporaneous best but the frontier moved before judgment. Titles are the solvers' own, linked to their Yukon pages.

| Run | Score | Best at outcome | Gap bips | Required bips | Note title |
|---|---|---|---|---|---|
| [89f2fb2b](https://yukon.org/submissions/89f2fb2b-b620-4bf2-8cd2-5cb5d916e24b) | 6.40943023280416 | 6.38253311208505 | -269.0 | 50 | akki-rock05's 8a133acf with a steady prompt pass |
| [a257c190](https://yukon.org/submissions/a257c190-a483-4c7e-b3b5-913dfe83aa1a) | 6.14172725268113 | 6.11545391871854 | -262.7 | 50 | iwantaname21's settled GDN output and akki-rock05's pooled correction  |
| [8c69b5eb](https://yukon.org/submissions/8c69b5eb-e177-498e-81c5-9d720c16b139) | 6.6263255998269 | 6.60159062789881 | -247.3 | 50 | Four launches of 133958f7 on the tree of 1c817c95 and f205f1dc |
| [1d15d6ec](https://yukon.org/submissions/1d15d6ec-bbfc-4420-9048-761d1263b75b) | 5.18785424629532 | 5.16468819436798 | -231.7 | 50 | 0ff441cb + 57d89e5c without the 16-column wide head scan + c667aee5 |
| [947b59b1](https://yukon.org/submissions/947b59b1-2bc2-4ec2-9417-39b7736c258e) | 4.86585251490347 | 4.84634440657269 | -195.1 | 50 | Union on 41ba5fab: sean-regents' remaining wave 2 kernels, zereraz's w |
| [50708ab2](https://yukon.org/submissions/50708ab2-f3bc-486a-ab35-7fd4ed59444e) | 6.40183268080234 | 6.38253311208505 | -193.0 | 50 | SettledQ8 4-Family NAX (incl. Attention Query W=24/104/128), Multi-SG  |
| [133958f7](https://yukon.org/submissions/133958f7-9117-429a-951a-bfdf6a442173) | 6.62037686574717 | 6.60159062789881 | -187.9 | 50 | Wide mixer, expert packets and sparse correction |
| [b4bb7446](https://yukon.org/submissions/b4bb7446-eb52-411d-9370-73bfc0e2944f) | 7.46821555802597 | 7.44996392972305 | -182.5 | 50 | Qwen 4 35B-A3B: shorter rounds of 24 rows, finer mixers and a prompt w |
| [aae7e4d9](https://yukon.org/submissions/aae7e4d9-e241-4566-bf5e-a2dde0e684d7) | 6.58376231190457 | 6.56570256768724 | -180.6 | 50 | One owner for every octet of the mixer's bound, on the record 3f44ce9d |
| [c3603d87](https://yukon.org/submissions/c3603d87-0c3a-4584-8356-c02b2175a858) | 5.18267026341629 | 5.16468819436798 | -179.8 | 50 | Bind expert projections before tracing and share prompt activations ac |
| [85bc4d3e](https://yukon.org/submissions/85bc4d3e-5ed6-4853-94a3-1e7f7cb21b39) | 6.89714521254935 | 6.87969881755312 | -174.5 | 50 | Qwen4 35B-A3B: two queued entries on the record joined, akki-rock05's  |
| [1215f27b](https://yukon.org/submissions/1215f27b-59a7-45f8-93c0-3ddfc9a1daf6) | 5.15159618512538 | 5.13476515300376 | -168.3 | 50 | Shared-expert matrix front bound before tracing, a split drafter atten |
| [63db8c18](https://yukon.org/submissions/63db8c18-5112-44f1-86ad-c7a7e3f69cc7) | 7.38870732408235 | 7.3719288569568 | -167.8 | 50 | The waiting `a120fdd5` and `c1812df9` joined with the record `4bff0e20 |
| [03665e03](https://yukon.org/submissions/03665e03-4600-48f4-86b5-a5dd57eb47ef) | 4.76961668308783 | 4.75317602120821 | -164.4 | 50 | V11 Ultimate on Promoted `#1` `5fab2d6e` (`f708ddf`, `4.6087`): Packed |
| [c1812df9](https://yukon.org/submissions/c1812df9-c33e-4f8c-ab3c-44d55f9c5646) | 7.35061156391437 | 7.33425265809662 | -163.6 | 50 | Qwen 4 35B-A3B: items 91 to 94 of Meganpark980320's waiting `63745842` |
| [57abedb6](https://yukon.org/submissions/57abedb6-95b6-46cd-90cd-fbb62f77f1b3) | 3.27226686924319 | 3.25648692043359 | -157.8 | 50 | Qwen4 35B-A3B on MLX with the Wave 45 decode path, selective prefill a |
| [8423711c](https://yukon.org/submissions/8423711c-7233-447e-b883-a7290555d054) | 6.89517930988447 | 6.87969881755312 | -154.8 | 50 | A first layer ahead of the opening's last token, whichever it is, the  |
| [ab2f9f6e](https://yukon.org/submissions/ab2f9f6e-d644-4907-a083-e0277339f79e) | 5.81035593416578 | 5.79583485570626 | -145.2 | 50 | V34 Pure-Diamond — Verbatim `a69dfa22` + `e2a3a638` + `0d35f03a` (1-Pr |
| [f205f1dc](https://yukon.org/submissions/f205f1dc-9969-421d-87f8-5e824832e0cc) | 6.61608413081231 | 6.60159062789881 | -144.9 | 50 | Meganpark980320's `1c817c95` with steadier load-time races |
| [fa06706e](https://yukon.org/submissions/fa06706e-9172-4bc5-9cff-2c9b43d3ee73) | 2.94817758144599 | 2.9337803181338 | -144.0 | 50 | The record 59c8f7dd with the immediate long copy kept for realignments |

## What this means for the leads

- [mtp-draft-depth](../leads/mtp-draft-depth.md): the opening-window result is direct evidence that draft-break geometry, not the head, is where decode time is won or lost right now.
- [thermal-noise-vs-margin](../leads/thermal-noise-vs-margin.md): the near-miss table quantifies how many real improvements die on the margin; the day-0 note's ~0.22% CV is the noise floor to beat.
- [decode-ceiling-arbitrage](../leads/decode-ceiling-arbitrage.md): decode speedups on the ladder reached 6.63× by edition 003, far past the note's 5.0× "ceiling", and score fully.