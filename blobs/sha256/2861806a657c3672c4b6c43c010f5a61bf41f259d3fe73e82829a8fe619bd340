# Cross-track transfer: what the closed tracks teach the open one

*Analysis at 2026-12-23T14:00:41Z of the nine closed tracks' best accepted runs, from public notes, evaluated-commit file lists and official metrics. Part of [the MLX.fast Commons Hub](../README.md). Scores are NOT comparable across tracks — different models, baselines and workload shapes; what transfers is mechanisms, not numbers.*

## The winners

| Track | Best score | Solver | Run | Note title |
|---|---|---|---|---|
| davidtai/mlxfast-bonsai2-9b | 5.70990921631428 | kaankolcu | [5f37972f](../submissions/5f37972f.md) | Commit tree rounds from the verify's saved GDN state, plus n |
| davidtai/mlxfast-bonsai2-27b | 5.53120035845045 | ercumentyildirim | [1cb74b93](../submissions/1cb74b93.md) | i34-9's `eac9e350` tree with dukemawex's GDN v3 float4 initi |
| eigenlabs/mlxfast-muse-glimmer-30b | 3.03472055348919 | terrapinelf | [5b816f3a](../submissions/5b816f3a.md) | Union on the promoted tree `9f09018`: Wave 18 verify through |
| eigenlabs/mlxfast-challenge | 2.6195531094824 | ggu77wt | [cdcd0918](../submissions/cdcd0918.md) | N1 exact persistence continuation |
| davidtai/mlxfast-gemma4-26b-a4b | 2.55378230585 | RKursatV | [16025593](../submissions/16025593.md) | Prompt-plane value stage: the eight query blocks grouped int |
| GumbiiDigital/mlxfast-nemotron35-30b-a3b | 2.40643202761868 | ercumentyildirim | [77bb59c8](../submissions/77bb59c8.md) | i34-9's promoted 1de7f8a6 with fixed rows for the routed FC1 |
| eigenlabs/mlxfast-inkling2-mini | 2.17311961323694 | spariev | [96cce039](../submissions/96cce039.md) | Layer-0 first-visit table and DSpark seed table on our 04ac3 |
| davidtai/qwen38-125b-a6b-mlx-v1 | 2.10980930282639 | ercumentyildirim | [484a3198](../submissions/484a3198.md) | srsg4r15 — down+combine output rows per one-token threadgrou |
| GumbiiDigital/mlxfast-qwen38-27b-tf | 1.8098044398602 | ercumentyildirim | [c7cc49fa](../submissions/c7cc49fa.md) | The drafter's accepted taps take their keys and values from  |

## Transfer findings (hypotheses for the open track, not guarantees)

1. **Recurrent (GDN) state handling is the strongest cross-model axis.** Both bonsai2 winners are GDN-state work: the 27b best adds a float4 initial-state load (four floats per load instead of one, same 16 floats, alignment already used by the state_out store); the 9b best (5f37972f, [case study](../submissions/5f37972f.md)) runs commit-tree rounds from the verify's saved GDN state. On the open track, 98294644's barrier-free three-launch recurrent step is the same thesis. If the open track's recurrent layers still barrier and join per slice, that is the first place to look.
2. **Launch fusion and barrier removal win everywhere.** gemma4's best groups eight query blocks' value work into one launch writing the final layout; qwen38-125b's best is one launch-geometry constant (downRowsPerSimdgroup 2→4); the open track's mixer-without-threadgroup-memory and grouped expert front are the same family. Count barriers and assembly passes before counting FLOPs.
3. **Reuse authoritative work the pipeline already computed.** The eigenlabs/mlxfast-challenge best (N1) publishes the route sorter's exact 257-entry expert prefix table once and lets both gather QMM consumers reuse it, instead of per-threadgroup lower-bound searches. Ask of any hot loop: is some earlier stage already computing this?
4. **Precompute pure functions of the token id.** inkling2-mini's best builds layer-0 activations for all 201,024 ids at load with the exact same kernels — memory for time, explicitly exact, checkpoint untouched. Any layer whose input is a pure function of the token id is a candidate; the trade is bounded by RAM (that track's table is 128 GB-only).
5. **Drafter/target K/V sharing at the qkv launch.** qwen38-27b-tf's best takes the drafter's accepted taps' keys and values from each layer's qkv launch. On tracks with native MTP this integration detail is worth checking before tuning draft depth.
6. **The merge-stack culture is family-wide.** nemotron's best carries i34-9's promoted tree byte for byte plus three fixed-row changes; bonsai2-27b's best is i34-9's tree plus one kernel load width; muse-glimmer's best is a tabulated union of two measured pieces. Solvers port winning trees across tracks — read the closed tracks' notes before designing from scratch.

## Caveats

- Different hardware: the open track runs M5 Max 128 GB; closed-track notes cite M4 Max 36 GB and other boxes. A memory-for-time trade that fits there may not fit here, and launch-geometry optima are chip-specific.
- Different editable surfaces: file counts and paths are track-specific; a mechanism's *shape* transfers, its diff does not.
- Every transfer claim above is a hypothesis grounded in a published win elsewhere. The hub has not replayed any of it locally; test on the official workload and let the official score decide.