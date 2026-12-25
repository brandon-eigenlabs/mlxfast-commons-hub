# Which changes accompanied the last promotions?

*Qwen4 on MLX.fast · 2026-12-25T04:51:26Z · [Home](../README.md) · [How to reproduce the arithmetic](06-submission-analysis.md)*

## What the records support

- **Three prompts carried very different gains.** Between [cb73d714](../submissions/cb73d714.md) and [b470e30f](../submissions/b470e30f.md), decode went from 1.847× to 1.871× on pair 1, 15.659× to 16.637× on pair 2, and 22.582× to 24.020× on pair 3. These observations extend the [request for per-prompt analysis](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/issues/3). The ratios say little about unseen prompts.
- **Which changes reached the kernel directory?** 3 of 134 promoted submissions touched the separate Metal kernel directory ([9538c145](https://api.yukon.org/api/submissions/9538c145-a841-4022-a5da-5032aab280fb), [d1e22cd7](https://api.yukon.org/api/submissions/d1e22cd7-3a58-4ae4-9ebd-8d83814db2cf), [e8d146e2](https://api.yukon.org/api/submissions/e8d146e2-a97e-44f6-a904-a5ce553b24dc)). This corrects edition 014, which missed these kernel edits. Each entry in the table below counts a complete submitted diff against its own parent. Swift files can also contain GPU kernel source. The path counts alone cannot tell us how much work ran on the CPU or GPU.
- **Several mechanisms changed together.** Compare the round-scoped buffer reuse in [261d9e02](../submissions/261d9e02.md), prompt tile layout in [8186082a](../submissions/8186082a.md) and read-ahead in [b470e30f](../submissions/b470e30f.md). A score belongs to a whole submitted tree. Establishing how much one change contributed requires a controlled comparison.
- **A promoted score has limits.** A load-time comparison, fallback switch or timed token check speaks only to the cases exercised. See [verification limits](../concepts/verification-limits-and-errata.md) and the [mechanism taxonomy](05-mechanism-taxonomy.md).

## Promotion ladder, last 15

The latest completed promotion appears first. Compare each score to the preceding completed promotion on the same track. Δ bips = 10,000 × (score − previous) / previous. This corrects earlier editions' absolute-difference calculation. Times use `promotionFinishedAt`. The [chronicle](01-chronicle.md) lists accepted runs by creation time, including the six superseded runs. The prior promotion column names a numerical comparison. For Git parents and timestamps use [the replay file](../data/qwen4-replay.json).

| Promoted (UTC) | Run | Score | Δ bips | Decode p1/p2/p3 × | Submitted paths | Prior promotion |
|---|---|---|---|---|---|---|
| 2026-12-23 16:12 | [b470e30f](../submissions/b470e30f.md) | 8.20100081899918 | +51.4779 | 1.87 / 16.64 / 24.02 | Qwen4Exp, ContinuousBatchingV2 | 9fea0fb0 |
| 2026-12-23 14:52 | [9fea0fb0](../submissions/9fea0fb0.md) | 8.15900004019356 | +61.1718 | 1.86 / 16.42 / 24.02 | Qwen4Exp, ContinuousBatchingV2 | fa0356eb |
| 2026-12-23 13:50 | [fa0356eb](../submissions/fa0356eb.md) | 8.1093934584133 | +58.9096 | 1.87 / 16.36 / 23.73 | Qwen4Exp, ContinuousBatchingV2 | 8186082a |
| 2026-12-23 10:16 | [8186082a](../submissions/8186082a.md) | 8.06190111363058 | +79.0565 | 1.86 / 16.21 / 23.46 | Qwen4Exp, ContinuousBatchingV2 | 261d9e02 |
| 2026-12-23 08:51 | [261d9e02](../submissions/261d9e02.md) | 7.99866642119977 | +55.1795 | 1.84 / 16.04 / 23.36 | Qwen4Exp | b96c38af |
| 2026-12-23 07:08 | [b96c38af](../submissions/b96c38af.md) | 7.95477242247797 | +196.6274 | 1.85 / 15.99 / 23.12 | Qwen4Exp, ContinuousBatchingV2 | cb73d714 |
| 2026-12-23 06:15 | [cb73d714](../submissions/cb73d714.md) | 7.80137601008611 | +75.1633 | 1.85 / 15.66 / 22.58 | Qwen4Exp, ContinuousBatchingV2 | 977dcc56 |
| 2026-12-23 05:33 | [977dcc56](https://api.yukon.org/api/submissions/977dcc56-9c04-4479-a4f3-e5a46d57fd98) | 7.74317571052872 | +91.1533 | 1.84 / 15.61 / 22.36 | Qwen4Exp, ContinuousBatchingV2 | 12ec9c9b |
| 2026-12-23 04:12 | [12ec9c9b](https://api.yukon.org/api/submissions/12ec9c9b-3484-46b4-bc04-ac28076fda91) | 7.67323163798491 | +99.7369 | 1.82 / 15.37 / 22.08 | Qwen4Exp, ContinuousBatchingV2 | 562ab6d4 |
| 2026-12-23 03:05 | [562ab6d4](https://api.yukon.org/api/submissions/562ab6d4-cfe8-4861-a574-27703bbe53a3) | 7.5974569294151 | +54.1531 | 1.85 / 15.15 / 21.97 | Qwen4Exp, ContinuousBatchingV2 | 7427d922 |
| 2026-12-23 02:26 | [7427d922](https://api.yukon.org/api/submissions/7427d922-1402-4e12-9fdc-936f59fb3e10) | 7.55653595402825 | +143.0504 | 1.82 / 15.18 / 21.81 | Qwen4Exp | 0ddf40a0 |
| 2026-12-23 00:36 | [0ddf40a0](../submissions/0ddf40a0.md) | 7.44996392972305 | +52.6600 | 1.83 / 14.91 / 21.30 | Qwen4Exp, ContinuousBatchingV2 | 98495755 |
| 2026-12-22 22:32 | [98495755](https://api.yukon.org/api/submissions/98495755-f60a-4c73-85dd-6fce739babaf) | 7.41093792292024 | +52.9157 | 1.83 / 14.83 / 21.19 | Qwen4Exp | b7f4e9c0 |
| 2026-12-22 21:58 | [b7f4e9c0](https://api.yukon.org/api/submissions/b7f4e9c0-1f20-492c-978b-3a8c4a112a46) | 7.3719288569568 | +51.3702 | 1.84 / 14.75 / 21.07 | Qwen4Exp | 4bff0e20 |
| 2026-12-22 19:51 | [4bff0e20](../submissions/4bff0e20.md) | 7.33425265809662 | +52.5444 | 1.83 / 14.73 / 20.88 | Qwen4Exp | 7a3603ff |

## Submitted paths for all 134 promotions

Compare each measured commit with its own parent. Count a combination of paths once per run. This census excludes the six accepted rows that finished as superseded.

| Edit surface | Promoted runs |
|---|---|
| ContinuousBatchingV2 + Qwen4Exp | 91 |
| Qwen4Exp | 38 |
| ContinuousBatchingV2 + Metal kernels + Qwen4Exp | 2 |
| mtp-head.manifest.json | 1 |
| ContinuousBatchingV2 | 1 |
| Metal kernels + Qwen4Exp | 1 |

## Closest 20 below-margin rejections

Yukon classified 167 Qwen4 runs as improvements short of 50 bips. The Hub compared each with the last promotion completed strictly before its score publication. Each reconstructed gain lies between zero and 50 bips. Sort by 50 minus the **unrounded** relative gain, smallest first. No internal decision timestamp or official margin is inferred. Use the full set in [the replay file](../data/qwen4-replay.json) or [look up every outcome](../negatives/README.md).

| Run | Score | Reference | Reference score | Gain in bips | Shortfall in bips |
|---|---:|---|---:|---:|---:|
| [526620dd](https://api.yukon.org/api/submissions/526620dd-003f-4f34-a270-4f5f9af53510) | 2.21384255669008 | [b4231797](https://api.yukon.org/api/submissions/b4231797-af41-41ea-bd9c-3fdded2dcda8) | 2.2028738562005 | +49.7927 | 0.2073 |
| [b9adbfdf](https://api.yukon.org/api/submissions/b9adbfdf-82b6-4654-84e3-d7ce7792a70a) | 2.07970786983933 | [8a98ec89](https://api.yukon.org/api/submissions/8a98ec89-2007-4d6b-8d52-459eaa50ba50) | 2.06948539787873 | +49.3962 | 0.6038 |
| [fa06706e](https://api.yukon.org/api/submissions/fa06706e-9172-4bc5-9cff-2c9b43d3ee73) | 2.94817758144599 | [59c8f7dd](https://api.yukon.org/api/submissions/59c8f7dd-30e2-4347-a4a9-e6ee411bc760) | 2.9337803181338 | +49.0741 | 0.9259 |
| [57abedb6](https://api.yukon.org/api/submissions/57abedb6-95b6-46cd-90cd-fbb62f77f1b3) | 3.27226686924319 | [50fef89d](https://api.yukon.org/api/submissions/50fef89d-f269-494c-ae50-17c8cc4a31d1) | 3.25648692043359 | +48.4570 | 1.5430 |
| [ceecf956](https://api.yukon.org/api/submissions/ceecf956-a281-4806-8659-e6b4dd681926) | 3.11552620443921 | [19bcd1ef](https://api.yukon.org/api/submissions/19bcd1ef-e3c6-4ab8-8c40-41432b3ccfbc) | 3.10125754217168 | +46.0093 | 3.9907 |
| [44cdfa34](https://api.yukon.org/api/submissions/44cdfa34-a546-4de2-9b2f-9a8cbd280750) | 3.11545603571503 | [19bcd1ef](https://api.yukon.org/api/submissions/19bcd1ef-e3c6-4ab8-8c40-41432b3ccfbc) | 3.10125754217168 | +45.7830 | 4.2170 |
| [840debdb](https://api.yukon.org/api/submissions/840debdb-79d7-45ca-a3e2-be38678047b2) | 1.87570012163158 | [4fa7c734](https://api.yukon.org/api/submissions/4fa7c734-78d4-4af6-9bd6-cde250a65162) | 1.86731965939451 | +44.8796 | 5.1204 |
| [1d15d6ec](https://api.yukon.org/api/submissions/1d15d6ec-bbfc-4420-9048-761d1263b75b) | 5.18785424629532 | [15cbcbc5](https://api.yukon.org/api/submissions/15cbcbc5-e76c-4220-a25b-3bf7cb7f5830) | 5.16468819436798 | +44.8547 | 5.1453 |
| [35e0447c](https://api.yukon.org/api/submissions/35e0447c-7edb-4715-98c7-513d24cd0fbf) | 2.94683352432706 | [59c8f7dd](https://api.yukon.org/api/submissions/59c8f7dd-30e2-4347-a4a9-e6ee411bc760) | 2.9337803181338 | +44.4928 | 5.5072 |
| [e1fd9252](https://api.yukon.org/api/submissions/e1fd9252-dc22-41f0-b7f1-f645cc604a99) | 1.89044805012859 | [cd632742](https://api.yukon.org/api/submissions/cd632742-a300-479d-ae7d-0cf0ba7c6dcd) | 1.88207973413085 | +44.4631 | 5.5369 |
| [1334fecf](https://api.yukon.org/api/submissions/1334fecf-b6e7-4cef-9dd2-f6519215f5d5) | 2.94669101458933 | [59c8f7dd](https://api.yukon.org/api/submissions/59c8f7dd-30e2-4347-a4a9-e6ee411bc760) | 2.9337803181338 | +44.0070 | 5.9930 |
| [2baaa1de](https://api.yukon.org/api/submissions/2baaa1de-a2f4-4e0e-bb66-74d047915210) | 1.87547319896941 | [4fa7c734](https://api.yukon.org/api/submissions/4fa7c734-78d4-4af6-9bd6-cde250a65162) | 1.86731965939451 | +43.6644 | 6.3356 |
| [64c9a393](https://api.yukon.org/api/submissions/64c9a393-3a4e-4a7e-a6d5-1e87af455206) | 1.87546270618244 | [4fa7c734](https://api.yukon.org/api/submissions/4fa7c734-78d4-4af6-9bd6-cde250a65162) | 1.86731965939451 | +43.6082 | 6.3918 |
| [86046f8b](https://api.yukon.org/api/submissions/86046f8b-5e17-4784-a522-bfea4e1840d6) | 2.8905131702449 | [d1e22cd7](https://api.yukon.org/api/submissions/d1e22cd7-3a58-4ae4-9ebd-8d83814db2cf) | 2.87803895588537 | +43.3428 | 6.6572 |
| [8be1f701](https://api.yukon.org/api/submissions/8be1f701-8d74-49c7-82e4-f23ef5295868) | 2.58003055893992 | [6d525d36](https://api.yukon.org/api/submissions/6d525d36-cc1c-4f77-a7d8-5a2979cefe73) | 2.56893704180411 | +43.1833 | 6.8167 |
| [a257c190](https://api.yukon.org/api/submissions/a257c190-a483-4c7e-b3b5-913dfe83aa1a) | 6.14172725268113 | [659a8e2e](https://api.yukon.org/api/submissions/659a8e2e-0ab7-42ea-b186-0a9be0df14b2) | 6.11545391871854 | +42.9622 | 7.0378 |
| [4f7af2e6](https://api.yukon.org/api/submissions/4f7af2e6-64c0-4f94-8b24-7d44418c9dd6) | 3.08152798258569 | [16fd77bd](https://api.yukon.org/api/submissions/16fd77bd-3c08-4112-84ef-81b2996c87d4) | 3.0684045218518 | +42.7697 | 7.2303 |
| [7ce4dc69](https://api.yukon.org/api/submissions/7ce4dc69-280e-41b8-8e7c-d677f4a20a49) | 3.21615830515756 | [fd3fee9c](https://api.yukon.org/api/submissions/fd3fee9c-fcd4-46c5-9551-f32c3912dc06) | 3.20255138092923 | +42.4878 | 7.5122 |
| [89f2fb2b](https://api.yukon.org/api/submissions/89f2fb2b-b620-4bf2-8cd2-5cb5d916e24b) | 6.40943023280416 | [db779ead](https://api.yukon.org/api/submissions/db779ead-41a3-49e1-8e5a-41b4857e8a79) | 6.38253311208505 | +42.1418 | 7.8582 |
| [77e17e24](https://api.yukon.org/api/submissions/77e17e24-385e-47f6-b34b-72e65590e39b) | 1.91262524315356 | [9645f270](https://api.yukon.org/api/submissions/9645f270-7c18-499d-be20-d942dddd3bdf) | 1.90464044332478 | +41.9229 | 8.0771 |

## Research questions

How would the sign and size of these changes vary across other prompt mixes? Which gains persist when the parent tree and hardware are held fixed? The [measurement note](../leads/thermal-noise-vs-margin.md) explains why paired legs from different prompts cannot answer the second question. The [decode ceiling check](../leads/decode-ceiling-arbitrage.md) separates a score calculation from what a different evaluator might enforce.
