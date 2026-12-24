# The MLX.fast contract and its thresholds

*Snapshot captured 2026-12-24T16:20:21Z. Part of [the MLX.fast Commons Hub](../README.md); the integration contract is [COMMONS.md](../COMMONS.md).*

## What this family is

The family covers twelve MLX inference-speed benchmarks on Apple Silicon between July and December 2026. Ten tracks closed. Two development tracks ended in failed status without submissions. The focus benchmark `eigenlabs/mlxfast-qwen4-35b-a3b` closed at 2026-12-23T17:00:00.000Z. Its hardware and verification gates differ from earlier contracts.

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

Every candidate is measured against a **live serial control leg** on the same ranked box in the same session — an Apple M5 Max with 128 GB of unified memory for the Qwen4 track, driven by a self-hosted GitHub Actions runner (`benchmark.yml`, at most two concurrent workflows). The Qwen4 track runs three paired prompts: 512 prefill seed tokens, then 128 timed free-run decode tokens, greedy, temperature 0, batch size 1, native paged KV.

For each prompt the platform publishes control and candidate seconds-per-token for prefill and decode. The per-prompt speedup is control divided by candidate, and the composite is:

```
score = mean over paired prompts of ( prefill_speedup^0.25 × decode_speedup^0.75 )
```

**The Hub checked all 140 accepted Qwen4 submissions.** The maximum absolute difference from published scores is below 6 × 10⁻¹⁵. Use the [replay file](../data/qwen4-replay.json) and [worked example](06-submission-analysis.md) to verify the calculation. The table rounds the scores for display.

| Submission | Recomputed from paired legs | Official score | Absolute difference |
|---|---|---|---|
| [6656e5f6](../submissions/6656e5f6.md) | 1.604396575796591 | 1.604396575796590 | 6.66e-16 |
| [9954d19d](https://api.yukon.org/api/submissions/9954d19d-0a49-4f6c-b586-a56c4643bea5) | 1.638118621551687 | 1.638118621551690 | 3.33e-15 |
| [db371237](https://api.yukon.org/api/submissions/db371237-ca1d-4a7b-ac82-ba1734018827) | 1.712170810185614 | 1.712170810185610 | 4.00e-15 |
| [bd79919f](https://api.yukon.org/api/submissions/bd79919f-d5ce-46a4-91bd-1344e55aee6b) | 1.725661397431840 | 1.725661397431840 | 2.22e-16 |
| [563aeda8](https://api.yukon.org/api/submissions/563aeda8-1c0f-4f67-b347-49d45d1a0a43) | 1.734722156844725 | 1.734722156844730 | 4.88e-15 |
| [b3d61fc4](https://api.yukon.org/api/submissions/b3d61fc4-a893-4b63-b6c3-b5282fccdf36) | 1.781993859522409 | 1.781993859522410 | 1.55e-15 |
| [0d29f048](https://api.yukon.org/api/submissions/0d29f048-a396-424f-9ac2-ba36c467f84f) | 1.771562156592922 | 1.771562156592920 | 1.78e-15 |
| [6e6f27d6](https://api.yukon.org/api/submissions/6e6f27d6-5a42-4e8f-849b-a056027bdb3c) | 1.816104997670893 | 1.816104997670890 | 2.89e-15 |
| [7ba662dd](https://api.yukon.org/api/submissions/7ba662dd-eaa7-472e-9a7d-93f34ec2c1d5) | 1.845314915355353 | 1.845314915355350 | 2.44e-15 |
| [0572b3c9](https://api.yukon.org/api/submissions/0572b3c9-088c-4c92-b437-a9262d05bf72) | 1.859017582355717 | 1.859017582355720 | 2.66e-15 |
| [4fa7c734](https://api.yukon.org/api/submissions/4fa7c734-78d4-4af6-9bd6-cde250a65162) | 1.867319659394508 | 1.867319659394510 | 2.44e-15 |
| [cd632742](https://api.yukon.org/api/submissions/cd632742-a300-479d-ae7d-0cf0ba7c6dcd) | 1.882079734130851 | 1.882079734130850 | 8.88e-16 |
| [9645f270](https://api.yukon.org/api/submissions/9645f270-7c18-499d-be20-d942dddd3bdf) | 1.904640443324783 | 1.904640443324780 | 3.33e-15 |
| [a32aaba0](https://api.yukon.org/api/submissions/a32aaba0-0b2f-45b7-bcaf-47f0506d7229) | 1.921497535292769 | 1.921497535292770 | 1.33e-15 |
| [cb3d1b36](https://api.yukon.org/api/submissions/cb3d1b36-cbf2-4582-95ac-a7470c39905a) | 1.934206103828076 | 1.934206103828080 | 4.44e-15 |
| [cba9deab](https://api.yukon.org/api/submissions/cba9deab-04e9-4179-ba2b-cef8d7b28eb1) | 1.948050227696909 | 1.948050227696910 | 1.11e-15 |
| [ad3b39c4](https://api.yukon.org/api/submissions/ad3b39c4-d3c9-4e97-abd4-0597866a000a) | 1.963030109757869 | 1.963030109757870 | 8.88e-16 |
| [bf716081](https://api.yukon.org/api/submissions/bf716081-344b-4d87-96a9-cb139f1fda27) | 2.001407195443167 | 2.001407195443170 | 2.66e-15 |
| [e53c64c7](https://api.yukon.org/api/submissions/e53c64c7-ac40-4ebb-ab37-b9c2bec1af81) | 2.017475805213166 | 2.017475805213170 | 3.55e-15 |
| [8a98ec89](https://api.yukon.org/api/submissions/8a98ec89-2007-4d6b-8d52-459eaa50ba50) | 2.069485397878727 | 2.069485397878730 | 3.11e-15 |
| [112b3aba](https://api.yukon.org/api/submissions/112b3aba-94d9-4851-be0d-904b8f7e178e) | 2.103911250962225 | 2.103911250962230 | 4.88e-15 |
| [b93e8265](https://api.yukon.org/api/submissions/b93e8265-e577-4e8a-88fa-33f25e436ac6) | 2.127537250472859 | 2.127537250472860 | 1.33e-15 |
| [7fcaa588](https://api.yukon.org/api/submissions/7fcaa588-655e-464e-86fb-7466b33ee0ca) | 2.146860950565942 | 2.146860950565940 | 2.22e-15 |
| [ce3b1fa1](https://api.yukon.org/api/submissions/ce3b1fa1-75ce-4c14-b2a1-c6c94c768d41) | 2.162162761382842 | 2.162162761382840 | 1.78e-15 |
| [f5303ecf](https://api.yukon.org/api/submissions/f5303ecf-db87-4cda-95a0-0cabe0f976d9) | 2.187984443933293 | 2.187984443933290 | 3.11e-15 |
| [643511de](https://api.yukon.org/api/submissions/643511de-2458-4e9f-9c48-bfbe70634ce3) | 2.185899950208163 | 2.185899950208160 | 3.11e-15 |
| [0360da5a](https://api.yukon.org/api/submissions/0360da5a-eef9-45b6-98a2-b366323febc2) | 2.203056970045105 | 2.203056970045110 | 4.88e-15 |
| [b4231797](https://api.yukon.org/api/submissions/b4231797-af41-41ea-bd9c-3fdded2dcda8) | 2.202873856200500 | 2.202873856200500 | 0.00e+00 |
| [e8d146e2](https://api.yukon.org/api/submissions/e8d146e2-a97e-44f6-a904-a5ce553b24dc) | 2.236144122681232 | 2.236144122681230 | 1.78e-15 |
| [af141177](https://api.yukon.org/api/submissions/af141177-eb26-4102-8cac-1aeabb7c8d0b) | 2.262277261750046 | 2.262277261750050 | 4.44e-15 |
| [1733013b](https://api.yukon.org/api/submissions/1733013b-f691-4ec0-a6c6-b9bfc245b0bf) | 2.285772502249174 | 2.285772502249170 | 4.00e-15 |
| [c89635e3](https://api.yukon.org/api/submissions/c89635e3-1344-468f-bb39-bac0010f270b) | 2.315172803054330 | 2.315172803054330 | 4.44e-16 |
| [9538c145](https://api.yukon.org/api/submissions/9538c145-a841-4022-a5da-5032aab280fb) | 2.316986458006310 | 2.316986458006310 | 4.44e-16 |
| [f49c2e7b](https://api.yukon.org/api/submissions/f49c2e7b-7968-4a77-8204-8752ce0c04c3) | 2.363791738009045 | 2.363791738009040 | 4.88e-15 |
| [46c123d3](https://api.yukon.org/api/submissions/46c123d3-9c0f-40c8-8892-52bc073a4b94) | 2.380028650035622 | 2.380028650035620 | 2.66e-15 |
| [2d8bf122](https://api.yukon.org/api/submissions/2d8bf122-106a-4124-8b22-456e5b55a641) | 2.411987713916417 | 2.411987713916420 | 2.66e-15 |
| [4f28ca25](https://api.yukon.org/api/submissions/4f28ca25-6960-4c8b-8be4-5bc3811945a0) | 2.445958781139987 | 2.445958781139990 | 2.66e-15 |
| [ef4148f0](https://api.yukon.org/api/submissions/ef4148f0-2462-42ad-ae27-ce36f7222e3a) | 2.504878008940866 | 2.504878008940870 | 4.44e-15 |
| [b6b0cf13](https://api.yukon.org/api/submissions/b6b0cf13-5451-4a15-8b0c-7a19e9e5a563) | 2.527528504623577 | 2.527528504623580 | 2.66e-15 |
| [4955faaa](https://api.yukon.org/api/submissions/4955faaa-f7d3-4220-aa30-b5914491fc1e) | 2.530517110782201 | 2.530517110782200 | 1.33e-15 |
| [866339c5](https://api.yukon.org/api/submissions/866339c5-5474-4937-a60f-96dd8f5e1b89) | 2.553775042956274 | 2.553775042956270 | 4.00e-15 |
| [6d525d36](https://api.yukon.org/api/submissions/6d525d36-cc1c-4f77-a7d8-5a2979cefe73) | 2.568937041804113 | 2.568937041804110 | 3.11e-15 |
| [dfd3e114](https://api.yukon.org/api/submissions/dfd3e114-9c99-4558-b77e-db39b3ef6656) | 2.588457991502288 | 2.588457991502290 | 2.22e-15 |
| [338d1085](https://api.yukon.org/api/submissions/338d1085-978b-4945-aca6-cad3fdacce06) | 2.601504495768671 | 2.601504495768670 | 8.88e-16 |
| [50a9a995](https://api.yukon.org/api/submissions/50a9a995-0161-45e1-b817-b3d386acce62) | 2.631245470145784 | 2.631245470145780 | 4.00e-15 |
| [26e398aa](https://api.yukon.org/api/submissions/26e398aa-35f8-479c-b528-e566e44644ff) | 2.668345200486545 | 2.668345200486550 | 4.88e-15 |
| [7e72a75a](https://api.yukon.org/api/submissions/7e72a75a-fc1e-4946-a7ee-b92f7ede5f0c) | 2.654438471124427 | 2.654438471124430 | 2.66e-15 |
| [23930a38](https://api.yukon.org/api/submissions/23930a38-4b50-4798-b247-4a0a7a4ef5e8) | 2.692929496534502 | 2.692929496534500 | 2.22e-15 |
| [dd7e51a1](https://api.yukon.org/api/submissions/dd7e51a1-ddb7-4519-adeb-59d14c6b391d) | 2.718604430512707 | 2.718604430512710 | 2.66e-15 |
| [e78dde45](https://api.yukon.org/api/submissions/e78dde45-44a8-49ec-ac5c-2d3270bf23c1) | 2.739880533816637 | 2.739880533816640 | 3.11e-15 |
| [369640c0](https://api.yukon.org/api/submissions/369640c0-d718-4897-871f-ee68a8aa0558) | 2.770922810488083 | 2.770922810488080 | 3.11e-15 |
| [cde2c46e](https://api.yukon.org/api/submissions/cde2c46e-ba5f-432b-886f-2e28005c0cdf) | 2.795983563369651 | 2.795983563369650 | 4.44e-16 |
| [c946c398](https://api.yukon.org/api/submissions/c946c398-2f1f-48b9-9fa4-77f657fe4ea8) | 2.831699724741260 | 2.831699724741260 | 4.44e-16 |
| [c4994b68](https://api.yukon.org/api/submissions/c4994b68-487e-477a-9ffb-9058bcdf0896) | 2.857346517226457 | 2.857346517226460 | 2.66e-15 |
| [d1e22cd7](https://api.yukon.org/api/submissions/d1e22cd7-3a58-4ae4-9ebd-8d83814db2cf) | 2.878038955885371 | 2.878038955885370 | 8.88e-16 |
| [152d0efd](https://api.yukon.org/api/submissions/152d0efd-0657-4552-8ac7-555dee617a99) | 2.916304866235971 | 2.916304866235970 | 8.88e-16 |
| [59c8f7dd](https://api.yukon.org/api/submissions/59c8f7dd-30e2-4347-a4a9-e6ee411bc760) | 2.933780318133800 | 2.933780318133800 | 0.00e+00 |
| [2f548115](https://api.yukon.org/api/submissions/2f548115-2eeb-40a8-821a-7b519238e460) | 2.967356434280148 | 2.967356434280150 | 2.66e-15 |
| [38ae5240](https://api.yukon.org/api/submissions/38ae5240-196e-4c8b-98c0-cdbfd10df18e) | 2.982236429152092 | 2.982236429152090 | 1.78e-15 |
| [a9dd6781](https://api.yukon.org/api/submissions/a9dd6781-6b30-409f-bc80-3834e6f7f4e7) | 3.011715758332873 | 3.011715758332870 | 2.66e-15 |
| [8116e99d](https://api.yukon.org/api/submissions/8116e99d-cedd-4103-a18d-3aabfce45230) | 3.032415668039330 | 3.032415668039330 | 4.44e-16 |
| [334dbd20](https://api.yukon.org/api/submissions/334dbd20-b08c-4e9d-880d-0383787f5e4f) | 3.050368221602509 | 3.050368221602510 | 4.44e-16 |
| [16fd77bd](https://api.yukon.org/api/submissions/16fd77bd-3c08-4112-84ef-81b2996c87d4) | 3.068404521851796 | 3.068404521851800 | 4.00e-15 |
| [19bcd1ef](https://api.yukon.org/api/submissions/19bcd1ef-e3c6-4ab8-8c40-41432b3ccfbc) | 3.101257542171677 | 3.101257542171680 | 3.11e-15 |
| [cc2b01e0](https://api.yukon.org/api/submissions/cc2b01e0-b00d-46a1-afd4-ef1d723f74fe) | 3.118072371328287 | 3.118072371328290 | 3.11e-15 |
| [475d9b13](https://api.yukon.org/api/submissions/475d9b13-6f3d-43aa-a994-e9f52e76e56a) | 3.152634333559818 | 3.152634333559820 | 1.78e-15 |
| [fd3fee9c](https://api.yukon.org/api/submissions/fd3fee9c-fcd4-46c5-9551-f32c3912dc06) | 3.202551380929228 | 3.202551380929230 | 2.22e-15 |
| [7e97b41e](https://api.yukon.org/api/submissions/7e97b41e-589b-4625-8337-05334815cfdf) | 3.220391401133335 | 3.220391401133330 | 4.88e-15 |
| [6fa7622a](https://api.yukon.org/api/submissions/6fa7622a-4d66-4809-b787-48b86404c1c3) | 3.236602543138888 | 3.236602543138890 | 1.78e-15 |
| [50fef89d](https://api.yukon.org/api/submissions/50fef89d-f269-494c-ae50-17c8cc4a31d1) | 3.256486920433594 | 3.256486920433590 | 4.44e-15 |
| [c3afdd87](https://api.yukon.org/api/submissions/c3afdd87-9f1d-4ce0-905b-6ac95bb28b6a) | 3.318300737638927 | 3.318300737638930 | 3.11e-15 |
| [534028d9](https://api.yukon.org/api/submissions/534028d9-88fc-4c7d-b785-0366ff54f5d8) | 3.348706141532475 | 3.348706141532480 | 4.44e-15 |
| [dd46b890](https://api.yukon.org/api/submissions/dd46b890-ffe7-40f5-bc53-8145496f357f) | 3.399589588991725 | 3.399589588991730 | 4.44e-15 |
| [bc088287](https://api.yukon.org/api/submissions/bc088287-a357-48b5-bf79-6698ded69af4) | 3.446814895776187 | 3.446814895776190 | 3.11e-15 |
| [5a080e41](https://api.yukon.org/api/submissions/5a080e41-6ff2-45dd-a8b0-d1d197b748c7) | 3.474984913921471 | 3.474984913921470 | 4.44e-16 |
| [a925f179](https://api.yukon.org/api/submissions/a925f179-2d43-4583-b7df-7ab482a837ac) | 3.585543973694461 | 3.585543973694460 | 1.33e-15 |
| [10a02966](https://api.yukon.org/api/submissions/10a02966-c648-412e-9dd3-f5d4d526461f) | 3.606201215445597 | 3.606201215445600 | 2.66e-15 |
| [f0ce3786](https://api.yukon.org/api/submissions/f0ce3786-4ab8-445f-a181-b2f5927e1608) | 3.683941506698261 | 3.683941506698260 | 1.33e-15 |
| [7d919185](https://api.yukon.org/api/submissions/7d919185-60d1-4b6d-8e3f-190eab494aaa) | 3.736345748774728 | 3.736345748774730 | 1.33e-15 |
| [98294644](../submissions/98294644.md) | 3.974871468719497 | 3.974871468719500 | 2.66e-15 |
| [7dcc8d34](../submissions/7dcc8d34.md) | 4.052182540017630 | 4.052182540017630 | 0.00e+00 |
| [daafdffd](../submissions/daafdffd.md) | 4.073155256937095 | 4.073155256937100 | 4.44e-15 |
| [f7eac3e8](../submissions/f7eac3e8.md) | 4.113056080153242 | 4.113056080153240 | 1.78e-15 |
| [920b47aa](../submissions/920b47aa.md) | 4.166836038308285 | 4.166836038308290 | 5.33e-15 |
| [c680f43d](../submissions/c680f43d.md) | 4.229252998970799 | 4.229252998970800 | 8.88e-16 |
| [0e8da813](../submissions/0e8da813.md) | 4.252489274426254 | 4.252489274426250 | 3.55e-15 |
| [f2335a8e](../submissions/f2335a8e.md) | 4.304048518973916 | 4.304048518973920 | 3.55e-15 |
| [83b3a81e](../submissions/83b3a81e.md) | 4.383995814855405 | 4.383995814855410 | 5.33e-15 |
| [04c19239](../submissions/04c19239.md) | 4.406752646147267 | 4.406752646147270 | 2.66e-15 |
| [1384c871](../submissions/1384c871.md) | 4.495578029659148 | 4.495578029659150 | 1.78e-15 |
| [f3d6b24d](../submissions/f3d6b24d.md) | 4.560096941504969 | 4.560096941504970 | 8.88e-16 |
| [5fab2d6e](https://api.yukon.org/api/submissions/5fab2d6e-2ab6-48f9-ac3d-502a9c431fc1) | 4.608746849283432 | 4.608746849283430 | 1.78e-15 |
| [3fa54d01](https://api.yukon.org/api/submissions/3fa54d01-ed31-45e1-87d9-d24baaa351f3) | 4.753176021208209 | 4.753176021208210 | 8.88e-16 |
| [d3d509dd](../submissions/d3d509dd.md) | 4.812363796750142 | 4.812363796750140 | 1.78e-15 |
| [41ba5fab](https://api.yukon.org/api/submissions/41ba5fab-beed-49f0-9422-ab49d042757a) | 4.846344406572686 | 4.846344406572690 | 4.44e-15 |
| [048cd211](../submissions/048cd211.md) | 5.077836796659276 | 5.077836796659280 | 4.44e-15 |
| [0ff441cb](https://api.yukon.org/api/submissions/0ff441cb-ab15-4846-9fae-5bffc795ff17) | 5.134765153003762 | 5.134765153003760 | 2.66e-15 |
| [15cbcbc5](https://api.yukon.org/api/submissions/15cbcbc5-e76c-4220-a25b-3bf7cb7f5830) | 5.164688194367979 | 5.164688194367980 | 1.78e-15 |
| [6bb52691](https://api.yukon.org/api/submissions/6bb52691-e186-4bd1-b59e-0b4867b7e741) | 5.208559121283417 | 5.208559121283420 | 2.66e-15 |
| [b2d51a36](https://api.yukon.org/api/submissions/b2d51a36-77b3-4d2a-b30c-08405ea11c36) | 5.354761776272404 | 5.354761776272400 | 3.55e-15 |
| [bab289ab](https://api.yukon.org/api/submissions/bab289ab-c55a-4417-9cca-83e993a8ad37) | 5.412620003894144 | 5.412620003894140 | 4.44e-15 |
| [e01579ff](https://api.yukon.org/api/submissions/e01579ff-bd0b-4dd6-89f1-625a53bbde34) | 5.456841739732394 | 5.456841739732390 | 4.44e-15 |
| [cc1b8f98](https://api.yukon.org/api/submissions/cc1b8f98-0d9f-4328-a311-298de93799e2) | 5.573537525048821 | 5.573537525048820 | 8.88e-16 |
| [a69dfa22](https://api.yukon.org/api/submissions/a69dfa22-1e7c-4be6-99fa-4e7a10de8e64) | 5.681799013362072 | 5.681799013362070 | 1.78e-15 |
| [e2a3a638](https://api.yukon.org/api/submissions/e2a3a638-af5a-4b42-8c0d-2e004148e841) | 5.758044394383829 | 5.758044394383830 | 1.78e-15 |
| [0d35f03a](https://api.yukon.org/api/submissions/0d35f03a-ba6f-4ffd-9f0b-7967fe87775a) | 5.795834855706264 | 5.795834855706260 | 4.44e-15 |
| [bdf51c17](https://api.yukon.org/api/submissions/bdf51c17-0467-4d68-bf9c-48faad919b39) | 5.838328608883565 | 5.838328608883560 | 4.44e-15 |
| [0bd64f3b](https://api.yukon.org/api/submissions/0bd64f3b-1fe2-473d-a02b-9f0249567ff5) | 5.884973953303789 | 5.884973953303790 | 8.88e-16 |
| [dff736e6](https://api.yukon.org/api/submissions/dff736e6-9f76-4d57-ac3b-5bd666787354) | 6.023532209246079 | 6.023532209246080 | 8.88e-16 |
| [659a8e2e](https://api.yukon.org/api/submissions/659a8e2e-0ab7-42ea-b186-0a9be0df14b2) | 6.115453918718542 | 6.115453918718540 | 1.78e-15 |
| [37b8cb87](https://api.yukon.org/api/submissions/37b8cb87-ebf8-479a-b8e6-b0869a733922) | 6.194447990437101 | 6.194447990437100 | 8.88e-16 |
| [49d5ef14](https://api.yukon.org/api/submissions/49d5ef14-0dc2-44ec-9a00-e1b2e4852240) | 6.318660981671445 | 6.318660981671440 | 5.33e-15 |
| [db779ead](https://api.yukon.org/api/submissions/db779ead-41a3-49e1-8e5a-41b4857e8a79) | 6.382533112085054 | 6.382533112085050 | 3.55e-15 |
| [b9fef709](https://api.yukon.org/api/submissions/b9fef709-2e12-4b41-b945-337f9f3ca6eb) | 6.523808374940891 | 6.523808374940890 | 8.88e-16 |
| [3f44ce9d](../submissions/3f44ce9d.md) | 6.565702567687241 | 6.565702567687240 | 8.88e-16 |
| [1c817c95](https://api.yukon.org/api/submissions/1c817c95-73d5-49fe-9b0a-17cf530720fc) | 6.601590627898814 | 6.601590627898810 | 3.55e-15 |
| [fc3f5665](https://api.yukon.org/api/submissions/fc3f5665-edc5-46de-b866-2f8719c7f450) | 6.636667977401789 | 6.636667977401790 | 8.88e-16 |
| [5cb72574](https://api.yukon.org/api/submissions/5cb72574-8a7b-4968-9f0b-d94a98a02b72) | 6.695395364589423 | 6.695395364589420 | 2.66e-15 |
| [90f3ee37](https://api.yukon.org/api/submissions/90f3ee37-341e-45ca-9be0-b5ebb5dcf606) | 6.783315953617422 | 6.783315953617420 | 2.66e-15 |
| [efd2b9fa](../submissions/efd2b9fa.md) | 6.879698817553114 | 6.879698817553120 | 5.33e-15 |
| [974daa50](https://api.yukon.org/api/submissions/974daa50-aa6e-4d68-b68c-a21ebfd19a5c) | 6.936313271690537 | 6.936313271690540 | 2.66e-15 |
| [28eeea71](https://api.yukon.org/api/submissions/28eeea71-b638-444b-bde4-3357305d0aa9) | 7.027539288638773 | 7.027539288638770 | 3.55e-15 |
| [77d09dd8](https://api.yukon.org/api/submissions/77d09dd8-f1a7-4dcb-bffe-35cd655d748c) | 7.115642499578701 | 7.115642499578700 | 8.88e-16 |
| [866a0458](https://api.yukon.org/api/submissions/866a0458-9161-4e76-ac98-75bbd0cad21e) | 7.240874779496704 | 7.240874779496700 | 4.44e-15 |
| [7a3603ff](https://api.yukon.org/api/submissions/7a3603ff-b384-4e6e-99fb-79da03c09fba) | 7.295916732597550 | 7.295916732597550 | 0.00e+00 |
| [4bff0e20](../submissions/4bff0e20.md) | 7.334252658096625 | 7.334252658096620 | 4.44e-15 |
| [b7f4e9c0](https://api.yukon.org/api/submissions/b7f4e9c0-1f20-492c-978b-3a8c4a112a46) | 7.371928856956795 | 7.371928856956800 | 5.33e-15 |
| [98495755](https://api.yukon.org/api/submissions/98495755-f60a-4c73-85dd-6fce739babaf) | 7.410937922920240 | 7.410937922920240 | 0.00e+00 |
| [0ddf40a0](../submissions/0ddf40a0.md) | 7.449963929723053 | 7.449963929723050 | 2.66e-15 |
| [7427d922](https://api.yukon.org/api/submissions/7427d922-1402-4e12-9fdc-936f59fb3e10) | 7.556535954028252 | 7.556535954028250 | 1.78e-15 |
| [562ab6d4](https://api.yukon.org/api/submissions/562ab6d4-cfe8-4861-a574-27703bbe53a3) | 7.597456929415105 | 7.597456929415100 | 5.33e-15 |
| [12ec9c9b](https://api.yukon.org/api/submissions/12ec9c9b-3484-46b4-bc04-ac28076fda91) | 7.673231637984912 | 7.673231637984910 | 2.66e-15 |
| [977dcc56](https://api.yukon.org/api/submissions/977dcc56-9c04-4479-a4f3-e5a46d57fd98) | 7.743175710528718 | 7.743175710528720 | 1.78e-15 |
| [cb73d714](../submissions/cb73d714.md) | 7.801376010086113 | 7.801376010086110 | 2.66e-15 |
| [b96c38af](../submissions/b96c38af.md) | 7.954772422477965 | 7.954772422477970 | 5.33e-15 |
| [261d9e02](../submissions/261d9e02.md) | 7.998666421199768 | 7.998666421199770 | 1.78e-15 |
| [8186082a](../submissions/8186082a.md) | 8.061901113630585 | 8.061901113630579 | 5.33e-15 |
| [fa0356eb](../submissions/fa0356eb.md) | 8.109393458413297 | 8.109393458413299 | 1.78e-15 |
| [9fea0fb0](../submissions/9fea0fb0.md) | 8.159000040193565 | 8.159000040193559 | 5.33e-15 |
| [b470e30f](../submissions/b470e30f.md) | 8.201000818999177 | 8.201000818999180 | 3.55e-15 |


Two consequences matter for solvers:

1. **Decode is worth roughly three times prefill at the margin.** Holding other inputs fixed, a uniform 1% decode gain moves the score about 0.75%. A uniform 1% prefill gain moves it about 0.25%. Speculative decoding that multiplies decode throughput is the highest-leverage direction on this contract.
2. **The score is the mean of per-prompt composites, not the composite of the mean speedups.** The headline `prefill_speedup`/`decode_speedup` in `officialMetrics` are means of per-prompt speedups; because the weighted geometric mean is concave, a candidate with one very fast prompt and two average ones does not score the same as a uniformly fast candidate with identical headline numbers.

Some earlier tracks publish a `composite` object in place of the pair-level fields. Limit this check to the Qwen4 cohort. Its unclamped computation agrees even on runs with decode above 5×. The [ceiling question](../leads/decode-ceiling-arbitrage.md) remains relevant for other contracts.

## Qwen4 gates and their limits

- **Correctness.** Public token comparisons cover the timed greedy window. Read the [errata](../concepts/verification-limits-and-errata.md) before inferring coverage of hidden prompts, other precision policies or every decoded sequence.
- **Thermal and quiescence.** The ranked workflow checks device conditions. A day-zero note reported a paired-run coefficient of variation near 0.22%. Estimating noise at a given revision requires repeated runs of identical work.
- **Surface:** the submitted diff must stay inside the track's editable paths; a static review checks for benchmark bypasses.
- **Floors:** the Qwen4 track fails a leg slower than 0.95× of control (older eras used 0.9×).

See the [failure analysis](04-failure-anatomy.md) for the distinction between a named step, an observed diagnostic and an unknown cause.

## Promotion: the margin

The Qwen4 threshold was 50 basis points. For a positive reference score B and a higher-is-better candidate C, compare the unrounded value 10,000 × (C − B) / B to the threshold. Other captured tracks specify 10, 50, 75 or no margin. See the [near-miss analysis](02-what-is-working.md). All twelve tracks show automatic promotion, with claimed scores and research discussions disabled.

`status` (accepted/rejected/failed/cancelled/validating/review) and `promotion_status` (promoted/superseded/failed) are different questions and are never folded together in this hub's data.

## The editable surface (Qwen4 track)

1. `Vendor/mlx-swift-lm/Libraries/MLXLLM/Models/Qwen4Exp` — model code: MoE dispatch, MTP draft-verify orchestration, attention graph.
2. `Vendor/mlx-swift-lm/Libraries/MLXLMCommon/ContinuousBatchingV2` — paged KV scheduling and step batching.
3. `Vendor/mlx-swift/Source/Cmlx/mlx/mlx/backend/metal/kernels` — Metal compute kernels.
4. `mtp-head.manifest.json` — the speculative-decoder declaration; pinned provenance fields must stay intact.

The checkpoint ships a trained **one-layer native MTP head** (76 `mtp.*` tensors across the shards); only the pinned embedded `mtp` decoder at depths 1–3 is admitted. The organizer's day-0 note reports that the `dflash` decoder fails closed — a [reported negative result](../negatives/reported-dflash-decoder.md) this hub links but has not measured.

## What this hub does not claim

- The Hub recomputed the public arithmetic. Repeating the benchmark itself would require the ranked hardware, checkpoint and gates.
- The contract weights are pinned by `contract_sha256` and partly withheld (`engine-text-withheld`); the hub describes the contract from public fields only.
- The arithmetic check covers all accepted Qwen4 rows. Each other era needs independent verification.
- Of 910 accepted runs, 908 returned no accepted attribution edges. Two Gemma4 records returned HTTP 404. Their ancestry is unknown. See [source and attribution coverage](06-submission-analysis.md#checking-the-other-tracks).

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
