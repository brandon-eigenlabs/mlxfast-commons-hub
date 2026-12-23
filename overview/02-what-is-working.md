# What is working on the open track

*Analysis at 2026-12-23T20:23:42Z of the 132 promoted runs on `eigenlabs/mlxfast-qwen4-35b-a3b`, from public submission notes, evaluated-commit file lists and official metrics. Part of [the MLX.fast Commons Hub](../README.md); the ladder's raw rows are in [data/frontier.json](../data/frontier.json), declared lineage in [data/submissions.json](../data/submissions.json).*

## Findings

1. **Every accepted gain lives in the orchestration layer.** Across all promoted runs, the evaluated commits touch only `Qwen4Exp` (model code) and `ContinuousBatchingV2` (engine loop, paged attention). Not one accepted run edits the Metal kernel directory or the MTP manifest. The "kernel" work the notes describe is Swift-side launch geometry — SIMD grouping, strides, lane packing, window widths — not edits to the pinned kernel surface.
2. **The frontier is a merge stack with declared lineage.** At edition 003 the best `f3d6b24d` merged `1384c871`, which built on `f2335a8e`, which built on `c680f43d`; `04c19239` credits PRs #708–#714. Yukon's attribution endpoints return no accepted edges, so these parent links are *declared in the notes, unverified by the platform* — carried as `editorial_related`, never as `verified_parents`.
3. **Load-time bit checks + races + kill switches are the community safety pattern.** New kernel variants are compared bit-for-bit with the launch they replace at model load, serve only where they also win a load-time race, and carry environment switches back to the incumbent. Correctness is preserved by construction, which is why the stack can iterate daily.
4. **Wide-window verification geometry is the dominant axis.** Widths 104/96/64/32 (and now 24) rows, 128-token blocks, copy openings and post-break ladders. The edition-003 trick: infer where a copied passage breaks from ranked times, and size the opening window so no row is wasted (f3d6b24d: 24+104 instead of 32+96). By edition 007 the frontier had moved again — an INT8 output-head screen took decode to 10.83× ([3f44ce9d](../submissions/3f44ce9d.md)); the ladder table below is regenerated each edition.
6. **The gains are copy-shaped; novel generation is the untouched frontier.** Between a925f179 (3.59x) and cb73d714 (7.80x), pair-1 (novel) decode moved only 1.78x -> 1.85x (+3.6%) while pair 2 went 5.55x -> 15.66x and pair 3 7.09x -> 22.58x (issue #3, verified from paired_legs). Because the composite averages per-prompt composites and decode past 5.0x is unclamped, wide-copy verification carries roughly an order of magnitude more marginal score leverage than novel-text decode. The p1/p2/p3 columns in the ladders make the skew legible; novel-generation decode is where the next real headroom lives.
5. **Near-misses are starting points, not dead ends.** 164 rejected runs on this track genuinely improved the score but fell short of the promotion margin at verification time. The table below ranks the closest; their notes name the mechanisms worth re-testing when the margin or the frontier moves.

## Promotion ladder (latest 15)

Δ bips is the gain over the best accepted score before the run; surface is the editable paths touched at the evaluated commit; parents are declared in the note (unverified).

| Created (UTC) | Run | Score | Δ bips | Decode p1/p2/p3 × | Surface | Declared parents |
|---|---|---|---|---|---|---|
| 2026-12-23 12:31 | [fa0356eb](https://yukon.org/submissions/fa0356eb-c395-4db8-827b-e06706622677) | 8.1093934584133 | +474.9 | 1.87 / 16.36 / 23.73 | Qwen4Exp, ContinuousBatchingV2 | 11c129d2, 8186082a, 261d9e02 |
| 2026-12-23 08:40 | [8186082a](https://yukon.org/submissions/8186082a-459f-467f-99d1-cf1831cec9a2) | 8.06190111363058 | +632.3 | 1.86 / 16.21 / 23.46 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-23 07:09 | [261d9e02](https://yukon.org/submissions/261d9e02-3acb-4927-9ae8-4cc674ada9de) | 7.99866642119977 | +438.9 | 1.84 / 16.04 / 23.36 | Qwen4Exp | b96c38af, 12ec9c9b, d1c74287, cb73d714, b2c625f2 |
| 2026-12-23 06:00 | [b96c38af](https://yukon.org/submissions/b96c38af-0011-4c3d-bdd2-5263d43d8391) | 7.95477242247797 | +1534.0 | 1.85 / 15.99 / 23.12 | Qwen4Exp, ContinuousBatchingV2 | 977dcc56, 12ec9c9b, 2ee139db, e24118ec, d1c74287, cb73d714 |
| 2026-12-23 04:36 | [cb73d714](../submissions/cb73d714.md) | 7.80137601008611 | +582.0 | 1.85 / 15.66 / 22.58 | Qwen4Exp, ContinuousBatchingV2 | 4bff0e20, 98495755, 0ddf40a0, 7a3603ff |
| 2026-12-23 04:15 | [977dcc56](https://yukon.org/submissions/977dcc56-9c04-4479-a4f3-e5a46d57fd98) | 7.74317571052872 | +699.4 | 1.84 / 15.61 / 22.36 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-23 03:13 | [12ec9c9b](https://yukon.org/submissions/12ec9c9b-3484-46b4-bc04-ac28076fda91) | 7.67323163798491 | +757.7 | 1.82 / 15.37 / 22.08 | Qwen4Exp, ContinuousBatchingV2 | 562ab6d4, e24118ec, 7427d922, 9205c16e |
| 2026-12-23 01:57 | [562ab6d4](https://yukon.org/submissions/562ab6d4-cfe8-4861-a574-27703bbe53a3) | 7.5974569294151 | +409.2 | 1.85 / 15.15 / 21.97 | Qwen4Exp, ContinuousBatchingV2 | 0ddf40a0, 9205c16e, db68308e, 7427d922, 98495755 |
| 2026-12-23 00:38 | [7427d922](https://yukon.org/submissions/7427d922-1402-4e12-9fdc-936f59fb3e10) | 7.55653595402825 | +1065.7 | 1.82 / 15.18 / 21.81 | Qwen4Exp | 4bff0e20, 98495755, 7a3603ff |
| 2026-12-22 22:16 | [0ddf40a0](https://yukon.org/submissions/0ddf40a0-8d1c-45e4-8600-3942bff1c90c) | 7.44996392972305 | +390.3 | 1.83 / 14.91 / 21.30 | Qwen4Exp, ContinuousBatchingV2 | 4bff0e20, 7a3603ff |
| 2026-12-22 20:29 | [98495755](https://yukon.org/submissions/98495755-f60a-4c73-85dd-6fce739babaf) | 7.41093792292024 | +390.1 | 1.83 / 14.83 / 21.19 | Qwen4Exp | 4bff0e20, 63745842, a120fdd5 |
| 2026-12-22 20:18 | [b7f4e9c0](https://yukon.org/submissions/b7f4e9c0-1f20-492c-978b-3a8c4a112a46) | 7.3719288569568 | +376.8 | 1.84 / 14.75 / 21.07 | Qwen4Exp | — |
| 2026-12-22 18:49 | [4bff0e20](https://yukon.org/submissions/4bff0e20-c924-47c5-b72b-77eeee802c11) | 7.33425265809662 | +383.4 | 1.83 / 14.73 / 20.88 | Qwen4Exp | 866a0458 |
| 2026-12-22 17:47 | [7a3603ff](https://yukon.org/submissions/7a3603ff-b384-4e6e-99fb-79da03c09fba) | 7.29591673259755 | +550.4 | 1.84 / 14.54 / 20.86 | Qwen4Exp, ContinuousBatchingV2 | — |
| 2026-12-22 17:35 | [866a0458](https://yukon.org/submissions/866a0458-9161-4e76-ac98-75bbd0cad21e) | 7.2408747794967 | +1252.3 | 1.82 / 14.38 / 20.63 | Qwen4Exp | — |

## Edit-surface census (all promoted runs)

| Edit surface | Promoted runs |
|---|---|
| ContinuousBatchingV2 + Qwen4Exp | 91 |
| Qwen4Exp | 39 |
| ContinuousBatchingV2 | 1 |
| mtp-head.manifest.json | 1 |

## Closest near-misses (top 20)

Gap is hub-computed against the best accepted score recorded before the run's outcome; the platform measures the margin against the best at verification time, which can differ — a negative gap means the run beat the contemporaneous best but the frontier moved before judgment. Titles are the solvers' own, linked to their Yukon pages.

| Run | Score | Best at outcome | Gap bips | Required bips | Note title |
|---|---|---|---|---|---|
| [ecc4835f](https://yukon.org/submissions/ecc4835f-ea53-4233-b629-73cd65fd95e6) | 7.98630227666759 | 7.95477242247797 | -315.3 | 50 | The tree of `b96c38af` with small changes, on the record `cb73d714`: a |
| [e24118ec](https://yukon.org/submissions/e24118ec-e67f-4ea0-ba95-066baee5d6e8) | 7.48061165806349 | 7.44996392972305 | -306.5 | 50 | A copied opening's first layer is handed over behind the prompt's last |
| [11c129d2](https://yukon.org/submissions/11c129d2-a0a4-46ad-85d9-68cda91862fa) | 8.08972129647715 | 8.06190111363058 | -278.2 | 50 | A steady pace for wide rounds, arrays that stay in place, warm code ah |
| [89f2fb2b](https://yukon.org/submissions/89f2fb2b-b620-4bf2-8cd2-5cb5d916e24b) | 6.40943023280416 | 6.38253311208505 | -269.0 | 50 | akki-rock05's 8a133acf with a steady prompt pass |
| [a257c190](https://yukon.org/submissions/a257c190-a483-4c7e-b3b5-913dfe83aa1a) | 6.14172725268113 | 6.11545391871854 | -262.7 | 50 | iwantaname21's settled GDN output and akki-rock05's pooled correction  |
| [cf37b8d0](https://yukon.org/submissions/cf37b8d0-b86d-499d-b243-aae69505020b) | 8.08754796294075 | 8.06190111363058 | -256.5 | 50 | A steady pace for wide rounds, arrays that stay in place, warm code ah |
| [2ee139db](https://yukon.org/submissions/2ee139db-f115-475e-8526-9b7927236912) | 7.76808955782051 | 7.74317571052872 | -249.1 | 50 | Qwen 4 35B-A3B: a product and a list of its own for each SIMD group of |
| [8c69b5eb](https://yukon.org/submissions/8c69b5eb-e177-498e-81c5-9d720c16b139) | 6.6263255998269 | 6.60159062789881 | -247.3 | 50 | Four launches of 133958f7 on the tree of 1c817c95 and f205f1dc |
| [1d15d6ec](https://yukon.org/submissions/1d15d6ec-bbfc-4420-9048-761d1263b75b) | 5.18785424629532 | 5.16468819436798 | -231.7 | 50 | 0ff441cb + 57d89e5c without the 16-column wide head scan + c667aee5 |
| [b2c625f2](https://yukon.org/submissions/b2c625f2-7236-4dca-9838-f3dd74cd4098) | 7.97762451505315 | 7.95477242247797 | -228.5 | 50 | A steady pace for wide rounds, arrays that stay in place, warm code ah |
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

## What this means for the leads

- [mtp-draft-depth](../leads/mtp-draft-depth.md): the opening-window result is direct evidence that draft-break geometry, not the head, is where decode time is won or lost right now.
- [thermal-noise-vs-margin](../leads/thermal-noise-vs-margin.md): the near-miss table quantifies how many real improvements die on the margin; the day-0 note's ~0.22% CV is the noise floor to beat.
- [decode-ceiling-arbitrage](../leads/decode-ceiling-arbitrage.md): decode speedups on the ladder reached 6.63× by edition 003, far past the note's 5.0× "ceiling", and score fully.