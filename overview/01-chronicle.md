# Chronicle of the MLX.fast family

*Snapshot captured 2026-12-24T16:20:21Z. Part of [the MLX.fast Commons Hub](../README.md); the contract is [overview/00-contract-and-thresholds.md](00-contract-and-thresholds.md).*

## The arc, July to December 2026

The family began with two development tracks (`gpsanant/mlxfast-challenge-dev-serial-v2*`, both ended `failed` with no submissions) and the first public challenge, `eigenlabs/mlxfast-challenge`, in late July 2026. Through the autumn it moved across model families — gemma4-26b-a4b, qwen38-125b-a6b, the 2-bit bonsai2 pair, nemotron35-30b-a3b, qwen38-27b-tf (the zig-category track), muse-glimmer-30b and inkling2-mini — each with its own contract, margins and gates. The September track `davidtai/qwen38-125b-a6b-mlx-v1` already had a native MTP head embedded in its pinned checkpoint. See the [track list](../data/track-scope.json) and run `yukon benchmark show 1ffc42af-ddba-43d4-b4f6-8cbf6c4034b2` for its description. Compare each track against its own contract and baseline.

The `eigenlabs/mlxfast-qwen4-35b-a3b` track opened on December 14 with an embedded native MTP head. Its accepted ladder climbed from 1.60× to 4.41× in its first six days and ended at [8.2010×](../submissions/b470e30f.md) on December 23.

At capture the family holds **16332 submissions across 12 tracks**: 910 accepted, 15422 unaccepted (0 undecided). Ten tracks closed. The other two ended in failed status without submissions.

The [negative results](../negatives/README.md) separate measured rejections from failed and cancelled runs. A workflow failure by itself cannot tell you whether an approach improved inference speed.

## Family timeline

| Track | Opened | Closed | Status | Submissions | Accepted |
|---|---|---|---|---|---|
| gpsanant/mlxfast-challenge-dev-serial-v2 | 2026-07-23 | — | failed | 0 | 0 |
| gpsanant/mlxfast-challenge-dev-serial-v2-2 | 2026-07-23 | — | failed | 0 | 0 |
| eigenlabs/mlxfast-challenge | 2026-07-24 | 2026-08-11 17:00 | closed | 1904 | 148 |
| davidtai/mlxfast-gemma4-26b-a4b | 2026-08-27 | — | closed | 3239 | 185 |
| davidtai/qwen38-125b-a6b-mlx-v1 | 2026-09-10 | 2026-09-24 17:00 | closed | 3030 | 66 |
| davidtai/mlxfast-bonsai2-27b | 2026-09-29 | 2026-10-02 00:00 | closed | 1099 | 70 |
| davidtai/mlxfast-bonsai2-9b | 2026-10-15 | 2026-10-23 01:00 | closed | 658 | 123 |
| GumbiiDigital/mlxfast-nemotron35-30b-a3b | 2026-10-22 | 2026-10-30 15:00 | closed | 1820 | 54 |
| GumbiiDigital/mlxfast-qwen38-27b-tf | 2026-10-30 | 2026-11-07 04:59 | closed | 1722 | 37 |
| eigenlabs/mlxfast-muse-glimmer-30b | 2026-11-21 | 2026-11-28 17:00 | closed | 380 | 25 |
| eigenlabs/mlxfast-inkling2-mini | 2026-12-06 | 2026-12-14 20:00 | closed | 1296 | 62 |
| eigenlabs/mlxfast-qwen4-35b-a3b | 2026-12-14 | 2026-12-23 17:00 | closed | 1184 | 140 |


## The Qwen4 track's accepted ladder

Every accepted submission on `eigenlabs/mlxfast-qwen4-35b-a3b` at capture, in creation order. `promotion_status` is what Yukon recorded for the run. The final promoted best excludes higher measurements that missed the required improvement margin. See the [submission analysis](06-submission-analysis.md).

| Created | Submission | Official score | Promotion | Prefill × | Decode × | Decode p1/p2/p3 × |
|---|---|---|---|---|---|---|
| 2026-12-14 18:31 | [6656e5f6](../submissions/6656e5f6.md) | 1.60439657579659 | promoted | 1.0137778369026273 | 1.8921380508747678 | 1.11 / 2.20 / 2.37 |
| 2026-12-16 16:56 | [9954d19d](https://api.yukon.org/api/submissions/9954d19d-0a49-4f6c-b586-a56c4643bea5) | 1.63811862155169 | promoted | 1.005815793591639 | 1.9512252395641612 | 1.16 / 2.26 / 2.43 |
| 2026-12-16 17:10 | [db371237](https://api.yukon.org/api/submissions/db371237-ca1d-4a7b-ac82-ba1734018827) | 1.71217081018561 | promoted | 1.2423013392262316 | 1.928640575420894 | 1.13 / 2.25 / 2.41 |
| 2026-12-16 17:13 | [bd79919f](https://api.yukon.org/api/submissions/bd79919f-d5ce-46a4-91bd-1344e55aee6b) | 1.72566139743184 | promoted | 1.2408983581977708 | 1.949523085441698 | 1.17 / 2.27 / 2.41 |
| 2026-12-16 17:39 | [563aeda8](https://api.yukon.org/api/submissions/563aeda8-1c0f-4f67-b347-49d45d1a0a43) | 1.73472215684473 | promoted | 1.2541861186507555 | 1.9554679239529935 | 1.16 / 2.27 / 2.43 |
| 2026-12-16 17:59 | [b3d61fc4](https://api.yukon.org/api/submissions/b3d61fc4-a893-4b63-b6c3-b5282fccdf36) | 1.78199385952241 | promoted | 1.2577881502809 | 2.0259198365184767 | 1.19 / 2.35 / 2.54 |
| 2026-12-16 18:01 | [0d29f048](https://api.yukon.org/api/submissions/0d29f048-a396-424f-9ac2-ba36c467f84f) | 1.77156215659292 | superseded | 1.2398043012373614 | 2.013253845061495 | 1.31 / 2.29 / 2.43 |
| 2026-12-16 18:27 | [6e6f27d6](https://api.yukon.org/api/submissions/6e6f27d6-5a42-4e8f-849b-a056027bdb3c) | 1.81610499767089 | promoted | 1.2400173966201145 | 2.0816252367904906 | 1.33 / 2.39 / 2.53 |
| 2026-12-16 18:33 | [7ba662dd](https://api.yukon.org/api/submissions/7ba662dd-eaa7-472e-9a7d-93f34ec2c1d5) | 1.84531491535535 | promoted | 1.2777960729111397 | 2.104834452893192 | 1.35 / 2.41 / 2.56 |
| 2026-12-16 19:17 | [0572b3c9](https://api.yukon.org/api/submissions/0572b3c9-088c-4c92-b437-a9262d05bf72) | 1.85901758235572 | superseded | 1.2715078849382084 | 2.130695897406689 | 1.34 / 2.48 / 2.57 |
| 2026-12-16 19:21 | [4fa7c734](https://api.yukon.org/api/submissions/4fa7c734-78d4-4af6-9bd6-cde250a65162) | 1.86731965939451 | promoted | 1.276938517127349 | 2.138079095280045 | 1.38 / 2.46 / 2.58 |
| 2026-12-16 20:52 | [cd632742](https://api.yukon.org/api/submissions/cd632742-a300-479d-ae7d-0cf0ba7c6dcd) | 1.88207973413085 | promoted | 1.2818262799886906 | 2.157680455206251 | 1.40 / 2.48 / 2.60 |
| 2026-12-16 21:50 | [9645f270](https://api.yukon.org/api/submissions/9645f270-7c18-499d-be20-d942dddd3bdf) | 1.90464044332478 | promoted | 1.2976437664436549 | 2.1837825597201377 | 1.40 / 2.54 / 2.61 |
| 2026-12-16 22:33 | [a32aaba0](https://api.yukon.org/api/submissions/a32aaba0-0b2f-45b7-bcaf-47f0506d7229) | 1.92149753529277 | promoted | 1.3022804027357875 | 2.2047537296862143 | 1.44 / 2.54 / 2.63 |
| 2026-12-16 22:48 | [cb3d1b36](https://api.yukon.org/api/submissions/cb3d1b36-cbf2-4582-95ac-a7470c39905a) | 1.93420610382808 | promoted | 1.3101057020494593 | 2.220889665854752 | 1.45 / 2.56 / 2.65 |
| 2026-12-16 23:10 | [cba9deab](https://api.yukon.org/api/submissions/cba9deab-04e9-4179-ba2b-cef8d7b28eb1) | 1.94805022769691 | promoted | 1.3054966698308201 | 2.2462509574117377 | 1.46 / 2.59 / 2.69 |
| 2026-12-16 23:28 | [ad3b39c4](https://api.yukon.org/api/submissions/ad3b39c4-d3c9-4e97-abd4-0597866a000a) | 1.96303010975787 | promoted | 1.3228085991057161 | 2.258251956493 | 1.47 / 2.62 / 2.69 |
| 2026-12-16 23:54 | [bf716081](https://api.yukon.org/api/submissions/bf716081-344b-4d87-96a9-cb139f1fda27) | 2.00140719544317 | promoted | 1.3223461280303372 | 2.3171016204729025 | 1.50 / 2.68 / 2.77 |
| 2026-12-17 00:31 | [e53c64c7](https://api.yukon.org/api/submissions/e53c64c7-ac40-4ebb-ab37-b9c2bec1af81) | 2.01747580521317 | promoted | 1.341350578971064 | 2.3307255587271474 | 1.53 / 2.69 / 2.78 |
| 2026-12-17 00:57 | [8a98ec89](https://api.yukon.org/api/submissions/8a98ec89-2007-4d6b-8d52-459eaa50ba50) | 2.06948539787873 | promoted | 1.325493892955461 | 2.4230073523140425 | 1.57 / 2.81 / 2.89 |
| 2026-12-17 01:39 | [112b3aba](https://api.yukon.org/api/submissions/112b3aba-94d9-4851-be0d-904b8f7e178e) | 2.10391125096223 | promoted | 1.3672028213700882 | 2.4501889488045423 | 1.59 / 2.83 / 2.93 |
| 2026-12-17 02:47 | [b93e8265](https://api.yukon.org/api/submissions/b93e8265-e577-4e8a-88fa-33f25e436ac6) | 2.12753725047286 | promoted | 1.3938230231218993 | 2.4715765767802185 | 1.61 / 2.86 / 2.94 |
| 2026-12-17 03:38 | [7fcaa588](https://api.yukon.org/api/submissions/7fcaa588-655e-464e-86fb-7466b33ee0ca) | 2.14686095056594 | promoted | 1.4115954655964147 | 2.4904964700050574 | 1.61 / 2.88 / 2.98 |
| 2026-12-17 04:11 | [ce3b1fa1](https://api.yukon.org/api/submissions/ce3b1fa1-75ce-4c14-b2a1-c6c94c768d41) | 2.16216276138284 | promoted | 1.4288801940467042 | 2.503981864738362 | 1.61 / 2.90 / 3.00 |
| 2026-12-17 04:38 | [f5303ecf](https://api.yukon.org/api/submissions/f5303ecf-db87-4cda-95a0-0cabe0f976d9) | 2.18798444393329 | promoted | 1.4647409755734582 | 2.523588762431018 | 1.62 / 2.91 / 3.04 |
| 2026-12-17 04:42 | [643511de](https://api.yukon.org/api/submissions/643511de-2458-4e9f-9c48-bfbe70634ce3) | 2.18589995020816 | superseded | 1.4619287329052877 | 2.5232016282289718 | 1.62 / 2.93 / 3.02 |
| 2026-12-17 05:11 | [0360da5a](https://api.yukon.org/api/submissions/0360da5a-eef9-45b6-98a2-b366323febc2) | 2.20305697004511 | superseded | 1.4819029535627113 | 2.5386856765063253 | 1.60 / 2.95 / 3.07 |
| 2026-12-17 05:18 | [b4231797](https://api.yukon.org/api/submissions/b4231797-af41-41ea-bd9c-3fdded2dcda8) | 2.2028738562005 | promoted | 1.4613563067865618 | 2.5498642398140885 | 1.63 / 2.96 / 3.06 |
| 2026-12-17 06:26 | [e8d146e2](https://api.yukon.org/api/submissions/e8d146e2-a97e-44f6-a904-a5ce553b24dc) | 2.23614412268123 | promoted | 1.4767163858535735 | 2.591245452213687 | 1.65 / 3.01 / 3.12 |
| 2026-12-17 06:47 | [af141177](https://api.yukon.org/api/submissions/af141177-eb26-4102-8cac-1aeabb7c8d0b) | 2.26227726175005 | promoted | 1.5211503892822267 | 2.6074030528363354 | 1.64 / 3.00 / 3.19 |
| 2026-12-17 07:32 | [1733013b](https://api.yukon.org/api/submissions/1733013b-f691-4ec0-a6c6-b9bfc245b0bf) | 2.28577250224917 | promoted | 1.5255894705633608 | 2.64212155564875 | 1.64 / 3.07 / 3.21 |
| 2026-12-17 08:13 | [c89635e3](https://api.yukon.org/api/submissions/c89635e3-1344-468f-bb39-bac0010f270b) | 2.31517280305433 | superseded | 1.5326679533054701 | 2.6828598305041087 | 1.66 / 3.13 / 3.26 |
| 2026-12-17 08:15 | [9538c145](https://api.yukon.org/api/submissions/9538c145-a841-4022-a5da-5032aab280fb) | 2.31698645800631 | promoted | 1.5380289633049717 | 2.6832167983581634 | 1.66 / 3.12 / 3.27 |
| 2026-12-17 08:41 | [f49c2e7b](https://api.yukon.org/api/submissions/f49c2e7b-7968-4a77-8204-8752ce0c04c3) | 2.36379173800904 | promoted | 1.520933821956952 | 2.770902929705801 | 1.66 / 3.22 / 3.43 |
| 2026-12-17 08:45 | [46c123d3](https://api.yukon.org/api/submissions/46c123d3-9c0f-40c8-8892-52bc073a4b94) | 2.38002865003562 | promoted | 1.5385452599417435 | 2.7840617737128497 | 1.67 / 3.26 / 3.42 |
| 2026-12-17 09:37 | [2d8bf122](https://api.yukon.org/api/submissions/2d8bf122-106a-4124-8b22-456e5b55a641) | 2.41198771391642 | promoted | 1.5362107305540633 | 2.8366992495323995 | 1.68 / 3.32 / 3.51 |
| 2026-12-17 10:17 | [4f28ca25](https://api.yukon.org/api/submissions/4f28ca25-6960-4c8b-8be4-5bc3811945a0) | 2.44595878113999 | promoted | 1.5505861979035995 | 2.885149629351367 | 1.66 / 3.31 / 3.69 |
| 2026-12-17 10:20 | [ef4148f0](https://api.yukon.org/api/submissions/ef4148f0-2462-42ad-ae27-ce36f7222e3a) | 2.50487800894087 | promoted | 1.5434578628941165 | 2.9834694796132806 | 1.69 / 3.53 / 3.73 |
| 2026-12-17 10:56 | [b6b0cf13](https://api.yukon.org/api/submissions/b6b0cf13-5451-4a15-8b0c-7a19e9e5a563) | 2.52752850462358 | superseded | 1.5470732210329483 | 3.0209998206064768 | 1.66 / 3.56 / 3.84 |
| 2026-12-17 10:57 | [4955faaa](https://api.yukon.org/api/submissions/4955faaa-f7d3-4220-aa30-b5914491fc1e) | 2.5305171107822 | promoted | 1.5304675117045983 | 3.0371364812173725 | 1.69 / 3.60 / 3.82 |
| 2026-12-17 11:25 | [866339c5](https://api.yukon.org/api/submissions/866339c5-5474-4937-a60f-96dd8f5e1b89) | 2.55377504295627 | promoted | 1.5353121972244537 | 3.071818404489694 | 1.70 / 3.65 / 3.87 |
| 2026-12-17 12:09 | [6d525d36](https://api.yukon.org/api/submissions/6d525d36-cc1c-4f77-a7d8-5a2979cefe73) | 2.56893704180411 | promoted | 1.5516866548064625 | 3.084199370662161 | 1.70 / 3.66 / 3.90 |
| 2026-12-17 12:19 | [dfd3e114](https://api.yukon.org/api/submissions/dfd3e114-9c99-4558-b77e-db39b3ef6656) | 2.58845799150229 | promoted | 1.5445870550547494 | 3.120769722535506 | 1.69 / 3.72 / 3.95 |
| 2026-12-17 12:47 | [338d1085](https://api.yukon.org/api/submissions/338d1085-978b-4945-aca6-cad3fdacce06) | 2.60150449576867 | promoted | 1.5333396689873426 | 3.1531411999995123 | 1.70 / 3.76 / 4.00 |
| 2026-12-17 13:15 | [50a9a995](https://api.yukon.org/api/submissions/50a9a995-0161-45e1-b817-b3d386acce62) | 2.63124547014578 | promoted | 1.5553127593998068 | 3.1852771711265038 | 1.70 / 3.79 / 4.06 |
| 2026-12-17 13:46 | [26e398aa](https://api.yukon.org/api/submissions/26e398aa-35f8-479c-b528-e566e44644ff) | 2.66834520048655 | promoted | 1.552678768548737 | 3.248522831673302 | 1.71 / 3.88 / 4.16 |
| 2026-12-17 13:51 | [7e72a75a](https://api.yukon.org/api/submissions/7e72a75a-fc1e-4946-a7ee-b92f7ede5f0c) | 2.65443847112443 | promoted | 1.5546887769244382 | 3.2231766271183915 | 1.72 / 3.83 / 4.11 |
| 2026-12-17 14:13 | [23930a38](https://api.yukon.org/api/submissions/23930a38-4b50-4798-b247-4a0a7a4ef5e8) | 2.6929294965345 | promoted | 1.5346674327940242 | 3.3062239216712936 | 1.71 / 3.98 / 4.23 |
| 2026-12-17 14:35 | [dd7e51a1](https://api.yukon.org/api/submissions/dd7e51a1-ddb7-4519-adeb-59d14c6b391d) | 2.71860443051271 | promoted | 1.5337274546109192 | 3.350921606355 | 1.71 / 4.02 / 4.32 |
| 2026-12-17 15:15 | [e78dde45](https://api.yukon.org/api/submissions/e78dde45-44a8-49ec-ac5c-2d3270bf23c1) | 2.73988053381664 | promoted | 1.53296916100881 | 3.387451929780687 | 1.72 / 4.06 / 4.38 |
| 2026-12-17 15:31 | [369640c0](https://api.yukon.org/api/submissions/369640c0-d718-4897-871f-ee68a8aa0558) | 2.77092281048808 | promoted | 1.547965475464802 | 3.428514967274024 | 1.71 / 4.06 / 4.51 |
| 2026-12-17 15:53 | [cde2c46e](https://api.yukon.org/api/submissions/cde2c46e-ba5f-432b-886f-2e28005c0cdf) | 2.79598356336965 | promoted | 1.5507269325876996 | 3.4682705600489014 | 1.71 / 4.15 / 4.54 |
| 2026-12-17 16:03 | [c946c398](https://api.yukon.org/api/submissions/c946c398-2f1f-48b9-9fa4-77f657fe4ea8) | 2.83169972474126 | promoted | 1.531613835850582 | 3.5491232071332734 | 1.72 / 4.19 / 4.74 |
| 2026-12-17 16:25 | [c4994b68](https://api.yukon.org/api/submissions/c4994b68-487e-477a-9ffb-9058bcdf0896) | 2.85734651722646 | promoted | 1.5576440001233254 | 3.5694449483863457 | 1.71 / 4.24 / 4.75 |
| 2026-12-17 18:56 | [d1e22cd7](https://api.yukon.org/api/submissions/d1e22cd7-3a58-4ae4-9ebd-8d83814db2cf) | 2.87803895588537 | promoted | 1.5585889166191418 | 3.6042960371281048 | 1.73 / 4.27 / 4.82 |
| 2026-12-17 21:13 | [152d0efd](https://api.yukon.org/api/submissions/152d0efd-0657-4552-8ac7-555dee617a99) | 2.91630486623597 | promoted | 1.5498532193229844 | 3.678433868459434 | 1.73 / 4.47 / 4.83 |
| 2026-12-17 23:03 | [59c8f7dd](https://api.yukon.org/api/submissions/59c8f7dd-30e2-4347-a4a9-e6ee411bc760) | 2.9337803181338 | promoted | 1.541533593198723 | 3.7201773520307153 | 1.70 / 4.65 / 4.81 |
| 2026-12-18 00:47 | [2f548115](https://api.yukon.org/api/submissions/2f548115-2eeb-40a8-821a-7b519238e460) | 2.96735643428015 | promoted | 1.5609584723033783 | 3.7607151951533417 | 1.69 / 4.71 / 4.88 |
| 2026-12-18 03:48 | [38ae5240](https://api.yukon.org/api/submissions/38ae5240-196e-4c8b-98c0-cdbfd10df18e) | 2.98223642915209 | promoted | 1.5566013030644916 | 3.789751378366218 | 1.70 / 4.74 / 4.93 |
| 2026-12-18 05:05 | [a9dd6781](https://api.yukon.org/api/submissions/a9dd6781-6b30-409f-bc80-3834e6f7f4e7) | 3.01171575833287 | promoted | 1.5422992778000264 | 3.859705737975568 | 1.69 / 4.85 / 5.04 |
| 2026-12-18 05:43 | [8116e99d](https://api.yukon.org/api/submissions/8116e99d-cedd-4103-a18d-3aabfce45230) | 3.03241566803933 | promoted | 1.5563486437537701 | 3.877782839872724 | 1.71 / 4.85 / 5.07 |
| 2026-12-18 09:05 | [334dbd20](https://api.yukon.org/api/submissions/334dbd20-b08c-4e9d-880d-0383787f5e4f) | 3.05036822160251 | promoted | 1.5720724623973756 | 3.894362819023955 | 1.72 / 4.88 / 5.08 |
| 2026-12-18 09:10 | [16fd77bd](https://api.yukon.org/api/submissions/16fd77bd-3c08-4112-84ef-81b2996c87d4) | 3.0684045218518 | promoted | 1.5770653565095107 | 3.929355632697194 | 1.70 / 4.93 / 5.16 |
| 2026-12-18 09:48 | [19bcd1ef](https://api.yukon.org/api/submissions/19bcd1ef-e3c6-4ab8-8c40-41432b3ccfbc) | 3.10125754217168 | promoted | 1.6126849101210958 | 3.952433288089495 | 1.71 / 4.96 / 5.19 |
| 2026-12-18 18:59 | [cc2b01e0](https://api.yukon.org/api/submissions/cc2b01e0-b00d-46a1-afd4-ef1d723f74fe) | 3.11807237132829 | promoted | 1.6166386434874642 | 3.9770605905275827 | 1.73 / 5.01 / 5.19 |
| 2026-12-19 00:54 | [475d9b13](https://api.yukon.org/api/submissions/475d9b13-6f3d-43aa-a994-e9f52e76e56a) | 3.15263433355982 | promoted | 1.6070952457215226 | 4.046774410480465 | 1.75 / 5.01 / 5.38 |
| 2026-12-19 02:45 | [fd3fee9c](https://api.yukon.org/api/submissions/fd3fee9c-fcd4-46c5-9551-f32c3912dc06) | 3.20255138092923 | promoted | 1.6346245685396488 | 4.108220524598704 | 1.78 / 5.00 / 5.54 |
| 2026-12-19 07:08 | [7e97b41e](https://api.yukon.org/api/submissions/7e97b41e-589b-4625-8337-05334815cfdf) | 3.22039140113333 | promoted | 1.632642872674231 | 4.142607053600858 | 1.78 / 5.00 / 5.65 |
| 2026-12-19 07:30 | [6fa7622a](https://api.yukon.org/api/submissions/6fa7622a-4d66-4809-b787-48b86404c1c3) | 3.23660254313889 | promoted | 1.6260446871212253 | 4.1769540380431085 | 1.77 / 5.00 / 5.76 |
| 2026-12-19 09:16 | [50fef89d](https://api.yukon.org/api/submissions/50fef89d-f269-494c-ae50-17c8cc4a31d1) | 3.25648692043359 | promoted | 1.611082562050098 | 4.230349821385531 | 1.79 / 5.01 / 5.90 |
| 2026-12-19 11:29 | [c3afdd87](https://api.yukon.org/api/submissions/c3afdd87-9f1d-4ce0-905b-6ac95bb28b6a) | 3.31830073763893 | promoted | 1.6257549389125965 | 4.327546622531803 | 1.82 / 5.01 / 6.16 |
| 2026-12-19 12:29 | [534028d9](https://api.yukon.org/api/submissions/534028d9-88fc-4c7d-b785-0366ff54f5d8) | 3.34870614153248 | promoted | 1.6320885590029348 | 4.376400241022332 | 1.80 / 5.15 / 6.18 |
| 2026-12-19 13:42 | [dd46b890](https://api.yukon.org/api/submissions/dd46b890-ffe7-40f5-bc53-8145496f357f) | 3.39958958899173 | promoted | 1.6123820184172875 | 4.4865679153400135 | 1.80 / 5.24 / 6.42 |
| 2026-12-19 14:08 | [bc088287](https://api.yukon.org/api/submissions/bc088287-a357-48b5-bf79-6698ded69af4) | 3.44681489577619 | promoted | 1.6454842835024241 | 4.537037654992786 | 1.84 / 5.27 / 6.51 |
| 2026-12-19 15:37 | [5a080e41](https://api.yukon.org/api/submissions/5a080e41-6ff2-45dd-a8b0-d1d197b748c7) | 3.47498491392147 | promoted | 1.6512348511232748 | 4.590672659888264 | 1.82 / 5.43 / 6.53 |
| 2026-12-19 18:00 | [a925f179](https://api.yukon.org/api/submissions/a925f179-2d43-4583-b7df-7ab482a837ac) | 3.58554397369446 | promoted | 1.6422979850015242 | 4.806860495071619 | 1.78 / 5.55 / 7.09 |
| 2026-12-19 19:04 | [10a02966](https://api.yukon.org/api/submissions/10a02966-c648-412e-9dd3-f5d4d526461f) | 3.6062012154456 | promoted | 1.6428782336955192 | 4.847370862300989 | 1.75 / 5.73 / 7.06 |
| 2026-12-19 21:05 | [f0ce3786](https://api.yukon.org/api/submissions/f0ce3786-4ab8-445f-a181-b2f5927e1608) | 3.68394150669826 | promoted | 1.641833933096967 | 4.995675429247718 | 1.77 / 5.74 / 7.48 |
| 2026-12-19 23:16 | [7d919185](https://api.yukon.org/api/submissions/7d919185-60d1-4b6d-8e3f-190eab494aaa) | 3.73634574877473 | promoted | 1.6413201252436378 | 5.087651251413046 | 1.77 / 6.37 / 7.12 |
| 2026-12-20 02:20 | [98294644](../submissions/98294644.md) | 3.9748714687195 | promoted | 1.648210953586733 | 5.543576296429722 | 1.78 / 6.70 / 8.15 |
| 2026-12-20 04:00 | [7dcc8d34](../submissions/7dcc8d34.md) | 4.05218254001763 | promoted | 1.6427357016596489 | 5.695812089200122 | 1.77 / 7.19 / 8.13 |
| 2026-12-20 05:09 | [daafdffd](../submissions/daafdffd.md) | 4.0731552569371 | promoted | 1.6414902910933407 | 5.736692567273107 | 1.79 / 7.27 / 8.16 |
| 2026-12-20 06:01 | [f7eac3e8](../submissions/f7eac3e8.md) | 4.11305608015324 | promoted | 1.637106828428477 | 5.819925062116113 | 1.78 / 7.53 / 8.15 |
| 2026-12-20 07:00 | [920b47aa](../submissions/920b47aa.md) | 4.16683603830829 | promoted | 1.6410069234389824 | 5.923886439065986 | 1.79 / 7.70 / 8.29 |
| 2026-12-20 07:44 | [c680f43d](../submissions/c680f43d.md) | 4.2292529989708 | promoted | 1.6514557891069093 | 6.031847904165173 | 1.79 / 7.79 / 8.51 |
| 2026-12-20 09:03 | [0e8da813](../submissions/0e8da813.md) | 4.25248927442625 | promoted | 1.6605030609543727 | 6.07319796181642 | 1.77 / 7.95 / 8.50 |
| 2026-12-20 09:42 | [f2335a8e](../submissions/f2335a8e.md) | 4.30404851897392 | promoted | 1.6535312494891592 | 6.175581479945016 | 1.79 / 8.07 / 8.67 |
| 2026-12-20 11:16 | [83b3a81e](../submissions/83b3a81e.md) | 4.38399581485541 | promoted | 1.6628173774331911 | 6.333144574077701 | 1.77 / 8.29 / 8.94 |
| 2026-12-20 11:21 | [04c19239](../submissions/04c19239.md) | 4.40675264614727 | promoted | 1.663410521875331 | 6.369541189093863 | 1.79 / 8.32 / 9.00 |
| 2026-12-20 12:37 | [1384c871](../submissions/1384c871.md) | 4.49557802965915 | promoted | 1.7112311806151144 | 6.4901791726281415 | 1.77 / 8.49 / 9.20 |
| 2026-12-20 13:51 | [f3d6b24d](../submissions/f3d6b24d.md) | 4.56009694150497 | promoted | 1.6979555321061393 | 6.627152670008846 | 1.81 / 8.99 / 9.08 |
| 2026-12-20 21:11 | [5fab2d6e](https://api.yukon.org/api/submissions/5fab2d6e-2ab6-48f9-ac3d-502a9c431fc1) | 4.60874684928343 | promoted | 1.6817436195490894 | 6.750105803942062 | 1.80 / 9.19 / 9.27 |
| 2026-12-20 23:17 | [3fa54d01](https://api.yukon.org/api/submissions/3fa54d01-ed31-45e1-87d9-d24baaa351f3) | 4.75317602120821 | promoted | 1.686891022016639 | 7.051156604567595 | 1.79 / 9.01 / 10.35 |
| 2026-12-21 01:18 | [d3d509dd](../submissions/d3d509dd.md) | 4.81236379675014 | promoted | 1.6885543859628542 | 7.16655392604716 | 1.82 / 9.21 / 10.47 |
| 2026-12-21 03:55 | [41ba5fab](https://api.yukon.org/api/submissions/41ba5fab-beed-49f0-9422-ab49d042757a) | 4.84634440657269 | promoted | 1.6941956545952657 | 7.2299806652273375 | 1.80 / 9.38 / 10.52 |
| 2026-12-21 05:55 | [048cd211](../submissions/048cd211.md) | 5.07783679665928 | promoted | 1.6991944079824677 | 7.698016974921235 | 1.81 / 9.92 / 11.37 |
| 2026-12-21 09:25 | [0ff441cb](https://api.yukon.org/api/submissions/0ff441cb-ab15-4846-9fae-5bffc795ff17) | 5.13476515300376 | promoted | 1.6988373415932836 | 7.816978136177046 | 1.82 / 10.11 / 11.52 |
| 2026-12-21 11:04 | [15cbcbc5](https://api.yukon.org/api/submissions/15cbcbc5-e76c-4220-a25b-3bf7cb7f5830) | 5.16468819436798 | promoted | 1.6961757471735481 | 7.8941116132301685 | 1.81 / 10.21 / 11.66 |
| 2026-12-21 13:11 | [6bb52691](https://api.yukon.org/api/submissions/6bb52691-e186-4bd1-b59e-0b4867b7e741) | 5.20855912128342 | promoted | 1.7050934487011933 | 7.968860689714141 | 1.81 / 10.30 / 11.79 |
| 2026-12-21 14:46 | [b2d51a36](https://api.yukon.org/api/submissions/b2d51a36-77b3-4d2a-b30c-08405ea11c36) | 5.3547617762724 | promoted | 1.7012703965690663 | 8.291758617718223 | 1.82 / 10.51 / 12.55 |
| 2026-12-21 16:04 | [bab289ab](https://api.yukon.org/api/submissions/bab289ab-c55a-4417-9cca-83e993a8ad37) | 5.41262000389414 | promoted | 1.707939242943547 | 8.403682085024206 | 1.82 / 10.64 / 12.76 |
| 2026-12-21 17:28 | [e01579ff](https://api.yukon.org/api/submissions/e01579ff-bd0b-4dd6-89f1-625a53bbde34) | 5.45684173973239 | promoted | 1.7120979018985134 | 8.49869497669218 | 1.82 / 10.62 / 13.06 |
| 2026-12-21 18:43 | [cc1b8f98](https://api.yukon.org/api/submissions/cc1b8f98-0d9f-4328-a311-298de93799e2) | 5.57353752504882 | promoted | 1.708300436915067 | 8.759196393776131 | 1.81 / 10.84 / 13.63 |
| 2026-12-21 19:55 | [a69dfa22](https://api.yukon.org/api/submissions/a69dfa22-1e7c-4be6-99fa-4e7a10de8e64) | 5.68179901336207 | promoted | 1.710090304593254 | 8.989835328670274 | 1.82 / 11.07 / 14.08 |
| 2026-12-21 20:20 | [e2a3a638](https://api.yukon.org/api/submissions/e2a3a638-af5a-4b42-8c0d-2e004148e841) | 5.75804439438383 | promoted | 1.7237666895158565 | 9.135342023843421 | 1.80 / 11.26 / 14.34 |
| 2026-12-21 21:24 | [0d35f03a](https://api.yukon.org/api/submissions/0d35f03a-ba6f-4ffd-9f0b-7967fe87775a) | 5.79583485570626 | promoted | 1.7204485374887122 | 9.229983167861477 | 1.82 / 11.43 / 14.44 |
| 2026-12-21 22:07 | [bdf51c17](https://api.yukon.org/api/submissions/bdf51c17-0467-4d68-bf9c-48faad919b39) | 5.83832860888356 | promoted | 1.7269781701233422 | 9.314366169113283 | 1.80 / 11.55 / 14.59 |
| 2026-12-21 22:38 | [0bd64f3b](https://api.yukon.org/api/submissions/0bd64f3b-1fe2-473d-a02b-9f0249567ff5) | 5.88497395330379 | promoted | 1.7252973335720487 | 9.424185973713378 | 1.78 / 11.53 / 14.97 |
| 2026-12-21 23:11 | [dff736e6](https://api.yukon.org/api/submissions/dff736e6-9f76-4d57-ac3b-5bd666787354) | 6.02353220924608 | promoted | 1.7574996539057655 | 9.671919478486357 | 1.78 / 11.76 / 15.47 |
| 2026-12-22 00:49 | [659a8e2e](https://api.yukon.org/api/submissions/659a8e2e-0ab7-42ea-b186-0a9be0df14b2) | 6.11545391871854 | promoted | 1.7797729489670868 | 9.830698025052342 | 1.78 / 11.96 / 15.75 |
| 2026-12-22 01:56 | [37b8cb87](https://api.yukon.org/api/submissions/37b8cb87-ebf8-479a-b8e6-b0869a733922) | 6.1944479904371 | promoted | 1.7665323542845515 | 10.008464022202636 | 1.82 / 12.21 / 16.00 |
| 2026-12-22 02:32 | [49d5ef14](https://api.yukon.org/api/submissions/49d5ef14-0dc2-44ec-9a00-e1b2e4852240) | 6.31866098167144 | promoted | 1.7629148018879919 | 10.315312341784377 | 1.82 / 12.69 / 16.43 |
| 2026-12-22 03:00 | [db779ead](https://api.yukon.org/api/submissions/db779ead-41a3-49e1-8e5a-41b4857e8a79) | 6.38253311208505 | promoted | 1.7684842446233722 | 10.446009170696202 | 1.80 / 12.82 / 16.72 |
| 2026-12-22 04:44 | [b9fef709](https://api.yukon.org/api/submissions/b9fef709-2e12-4b41-b945-337f9f3ca6eb) | 6.52380837494089 | promoted | 1.758869091243561 | 10.794383922666391 | 1.80 / 13.14 / 17.44 |
| 2026-12-22 05:11 | [3f44ce9d](../submissions/3f44ce9d.md) | 6.56570256768724 | promoted | 1.7829028610822604 | 10.834101013073465 | 1.82 / 13.24 / 17.44 |
| 2026-12-22 06:53 | [1c817c95](https://api.yukon.org/api/submissions/1c817c95-73d5-49fe-9b0a-17cf530720fc) | 6.60159062789881 | promoted | 1.79458638277519 | 10.891760795999721 | 1.83 / 13.27 / 17.58 |
| 2026-12-22 09:24 | [fc3f5665](https://api.yukon.org/api/submissions/fc3f5665-edc5-46de-b866-2f8719c7f450) | 6.63666797740179 | promoted | 1.8203579985816267 | 10.925431829347195 | 1.84 / 13.08 / 17.85 |
| 2026-12-22 09:31 | [5cb72574](https://api.yukon.org/api/submissions/5cb72574-8a7b-4968-9f0b-d94a98a02b72) | 6.69539536458942 | promoted | 1.8108447733819844 | 11.079763323588104 | 1.84 / 13.24 / 18.16 |
| 2026-12-22 10:40 | [90f3ee37](https://api.yukon.org/api/submissions/90f3ee37-341e-45ca-9be0-b5ebb5dcf606) | 6.78331595361742 | promoted | 1.7859320551086693 | 11.336095778168273 | 1.83 / 13.61 / 18.56 |
| 2026-12-22 11:27 | [efd2b9fa](../submissions/efd2b9fa.md) | 6.87969881755312 | promoted | 1.8339405519470857 | 11.44680865618401 | 1.84 / 13.67 / 18.83 |
| 2026-12-22 14:02 | [974daa50](https://api.yukon.org/api/submissions/974daa50-aa6e-4d68-b68c-a21ebfd19a5c) | 6.93631327169054 | promoted | 1.8336578546517244 | 11.600305795984001 | 1.79 / 13.83 / 19.18 |
| 2026-12-22 15:00 | [28eeea71](https://api.yukon.org/api/submissions/28eeea71-b638-444b-bde4-3357305d0aa9) | 7.02753928863877 | promoted | 1.8357845496918337 | 11.79981133128094 | 1.81 / 14.05 / 19.54 |
| 2026-12-22 15:54 | [77d09dd8](https://api.yukon.org/api/submissions/77d09dd8-f1a7-4dcb-bffe-35cd655d748c) | 7.1156424995787 | promoted | 1.8448205223238865 | 11.98280849323759 | 1.81 / 14.27 / 19.86 |
| 2026-12-22 17:35 | [866a0458](https://api.yukon.org/api/submissions/866a0458-9161-4e76-ac98-75bbd0cad21e) | 7.2408747794967 | promoted | 1.848673140933098 | 12.277447430674684 | 1.82 / 14.38 / 20.63 |
| 2026-12-22 17:47 | [7a3603ff](https://api.yukon.org/api/submissions/7a3603ff-b384-4e6e-99fb-79da03c09fba) | 7.29591673259755 | promoted | 1.8427183735890005 | 12.412742298882913 | 1.84 / 14.54 / 20.86 |
| 2026-12-22 18:49 | [4bff0e20](../submissions/4bff0e20.md) | 7.33425265809662 | promoted | 1.851905557724175 | 12.478038094867287 | 1.83 / 14.73 / 20.88 |
| 2026-12-22 20:18 | [b7f4e9c0](https://api.yukon.org/api/submissions/b7f4e9c0-1f20-492c-978b-3a8c4a112a46) | 7.3719288569568 | promoted | 1.859748668221111 | 12.552210621806047 | 1.84 / 14.75 / 21.07 |
| 2026-12-22 20:29 | [98495755](https://api.yukon.org/api/submissions/98495755-f60a-4c73-85dd-6fce739babaf) | 7.41093792292024 | promoted | 1.8712121666699193 | 12.6160490917472 | 1.83 / 14.83 / 21.19 |
| 2026-12-22 22:16 | [0ddf40a0](../submissions/0ddf40a0.md) | 7.44996392972305 | promoted | 1.8847170471069663 | 12.6792640701485 | 1.83 / 14.91 / 21.30 |
| 2026-12-23 00:38 | [7427d922](https://api.yukon.org/api/submissions/7427d922-1402-4e12-9fdc-936f59fb3e10) | 7.55653595402825 | promoted | 1.8826138853174463 | 12.937862135831073 | 1.82 / 15.18 / 21.81 |
| 2026-12-23 01:57 | [562ab6d4](https://api.yukon.org/api/submissions/562ab6d4-cfe8-4861-a574-27703bbe53a3) | 7.5974569294151 | promoted | 1.899411852905202 | 12.990947703425443 | 1.85 / 15.15 / 21.97 |
| 2026-12-23 03:13 | [12ec9c9b](https://api.yukon.org/api/submissions/12ec9c9b-3484-46b4-bc04-ac28076fda91) | 7.67323163798491 | promoted | 1.9365547997279196 | 13.090093191507785 | 1.82 / 15.37 / 22.08 |
| 2026-12-23 04:15 | [977dcc56](https://api.yukon.org/api/submissions/977dcc56-9c04-4479-a4f3-e5a46d57fd98) | 7.74317571052872 | promoted | 1.9264210912471418 | 13.269851426623026 | 1.84 / 15.61 / 22.36 |
| 2026-12-23 04:36 | [cb73d714](../submissions/cb73d714.md) | 7.80137601008611 | promoted | 1.9467926996305804 | 13.36248756031623 | 1.85 / 15.66 / 22.58 |
| 2026-12-23 06:00 | [b96c38af](../submissions/b96c38af.md) | 7.95477242247797 | promoted | 1.9794261210141937 | 13.65068802812506 | 1.85 / 15.99 / 23.12 |
| 2026-12-23 07:09 | [261d9e02](../submissions/261d9e02.md) | 7.99866642119977 | promoted | 1.9801326202524827 | 13.747989493359164 | 1.84 / 16.04 / 23.36 |
| 2026-12-23 08:40 | [8186082a](../submissions/8186082a.md) | 8.06190111363058 | promoted | 2.0035839606285353 | 13.841797717139508 | 1.86 / 16.21 / 23.46 |
| 2026-12-23 12:31 | [fa0356eb](../submissions/fa0356eb.md) | 8.1093934584133 | promoted | 1.9901191102698934 | 13.984536947574341 | 1.87 / 16.36 / 23.73 |
| 2026-12-23 13:32 | [9fea0fb0](../submissions/9fea0fb0.md) | 8.15900004019356 | promoted | 1.9929730127876926 | 14.099999928846367 | 1.86 / 16.42 / 24.02 |
| 2026-12-23 14:43 | [b470e30f](../submissions/b470e30f.md) | 8.20100081899918 | promoted | 1.9998180523349898 | 14.17580368667877 | 1.87 / 16.64 / 24.02 |


## Per-track bests

| Track | Best official score | Submission | Promotion |
|---|---|---|---|
| eigenlabs/mlxfast-challenge | 2.6195531094824 | [cdcd0918](../submissions/cdcd0918.md) | promoted |
| davidtai/mlxfast-gemma4-26b-a4b | 2.55378230585 | [16025593](../submissions/16025593.md) | promoted |
| davidtai/qwen38-125b-a6b-mlx-v1 | 2.10980930282639 | [484a3198](../submissions/484a3198.md) | promoted |
| davidtai/mlxfast-bonsai2-27b | 5.53120035845045 | [1cb74b93](../submissions/1cb74b93.md) | promoted |
| davidtai/mlxfast-bonsai2-9b | 5.70990921631428 | [5f37972f](../submissions/5f37972f.md) | promoted |
| GumbiiDigital/mlxfast-nemotron35-30b-a3b | 2.40643202761868 | [77bb59c8](../submissions/77bb59c8.md) | promoted |
| GumbiiDigital/mlxfast-qwen38-27b-tf | 1.8098044398602 | [c7cc49fa](../submissions/c7cc49fa.md) | promoted |
| eigenlabs/mlxfast-muse-glimmer-30b | 3.03472055348919 | [5b816f3a](../submissions/5b816f3a.md) | promoted |
| eigenlabs/mlxfast-inkling2-mini | 2.17311961323694 | [96cce039](../submissions/96cce039.md) | promoted |
| eigenlabs/mlxfast-qwen4-35b-a3b | 8.20100081899918 | [b470e30f](../submissions/b470e30f.md) | promoted |


## Reading on

- [The contract and thresholds](00-contract-and-thresholds.md) — scoring formula (verified), gates, margins, editable surface.
- [Case studies](../README.md#case-studies) — early baselines, earlier contracts and the final six Qwen4 promotions.
- [Leads](../README.md#leads) — archival checks and questions for successor benchmarks.
- [Negative results](../negatives/README.md) — every unaccepted run, what each outcome class shows and does not show.
