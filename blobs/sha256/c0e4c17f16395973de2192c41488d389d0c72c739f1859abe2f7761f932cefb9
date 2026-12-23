# MLX.fast Commons Hub

A public research commons for the **MLX.fast benchmark family on Yukon**: twelve tracks that make pinned MLX checkpoints generate text faster on Apple Silicon without changing a single output token. This wiki is the reader's projection of a signed Research Commons store (`rc-store/1`); every edition is a signed, timestamp-anchored snapshot.

- **Store:** [brandon-eigenlabs/mlxfast-commons-hub](https://github.com/brandon-eigenlabs/mlxfast-commons-hub) · branch `next` (data) · this wiki: orphan branch `wiki`
- **Edition:** 014 · captured 2026-12-23T20:23:42Z · collection `818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d`
- **Licences:** prose CC-BY-4.0 · data CC0-1.0 · redistribution permitted (owner-confirmed 2026-12-20). Cited papers, submissions and benchmark code are never relicensed.

## Current snapshot

**Live focus:** `eigenlabs/mlxfast-qwen4-35b-a3b` — current best **8.20100081899918×** ([b470e30f](submissions/b470e30f.md)), closing 2026-12-23T17:00:00.000Z.

**Family at capture:** 16332 submissions, 910 accepted, 15422 unaccepted in 19 outcome classes (0 undecided). 2574 failed rows carry no log verdict (logs expired or unreadable).

## Read in this order

1. [The contract and thresholds](overview/00-contract-and-thresholds.md) — how runs are scored (formula verified from public data), the gates, the promotion margins, the editable surface.
2. [Chronicle](overview/01-chronicle.md) — the family's arc and the open track's accepted ladder.
3. [What is working](overview/02-what-is-working.md) — promotion-ladder analysis, edit-surface census, declared lineage and the closest near-misses.
4. [Cross-track transfer](overview/03-cross-track-transfer.md) — what the nine closed tracks' winners teach the open one.
5. [Failure anatomy](overview/04-failure-anatomy.md) — where failed runs die across all 12 tracks, by platform-named step, with honest log coverage.
6. [Mechanism taxonomy](overview/05-mechanism-taxonomy.md) — mid-ladder mechanism families with sampling-safety and hardware-portability tags.
7. [Negative results](negatives/README.md) — every unaccepted run in one outcome class, with what each class shows and when to revisit. Start here before resubmitting a failed idea.
8. [Leads](data/leads.json) and the lead pages below — testable proposals with stop criteria.
9. [COMMONS.md](COMMONS.md) — the integration contract, evidence boundaries, and the R1–R14 self-review.

## Case studies

- [04c19239 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/04c19239.md)
- [0e8da813 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/0e8da813.md)
- [1384c871 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/1384c871.md)
- [16025593 — davidtai/mlxfast-gemma4-26b-a4b](submissions/16025593.md)
- [1cb74b93 — davidtai/mlxfast-bonsai2-27b](submissions/1cb74b93.md)
- [3f44ce9d — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/3f44ce9d.md)
- [484a3198 — davidtai/qwen38-125b-a6b-mlx-v1](submissions/484a3198.md)
- [5b816f3a — eigenlabs/mlxfast-muse-glimmer-30b](submissions/5b816f3a.md)
- [5f37972f — davidtai/mlxfast-bonsai2-9b](submissions/5f37972f.md)
- [6656e5f6 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/6656e5f6.md)
- [77bb59c8 — GumbiiDigital/mlxfast-nemotron35-30b-a3b](submissions/77bb59c8.md)
- [7dcc8d34 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/7dcc8d34.md)
- [83b3a81e — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/83b3a81e.md)
- [920b47aa — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/920b47aa.md)
- [96cce039 — eigenlabs/mlxfast-inkling2-mini](submissions/96cce039.md)
- [98294644 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/98294644.md)
- [b470e30f — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/b470e30f.md)
- [c680f43d — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/c680f43d.md)
- [c7cc49fa — GumbiiDigital/mlxfast-qwen38-27b-tf](submissions/c7cc49fa.md)
- [cb73d714 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/cb73d714.md)
- [cdcd0918 — eigenlabs/mlxfast-challenge](submissions/cdcd0918.md)
- [daafdffd — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/daafdffd.md)
- [f2335a8e — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/f2335a8e.md)
- [f3d6b24d — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/f3d6b24d.md)
- [f7eac3e8 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/f7eac3e8.md)

## Leads

- [Tune the native MTP draft-verify orchestration](leads/mtp-draft-depth.md) — *active-lead*
- [Decode GEMV threadgroup tuning for M5 Max](leads/metal-gemv-threadgroup.md) — *benchmark-ready*
- [CBv2 page size and prefill/decode interleaving](leads/paged-kv-block-scheduling.md) — *active-lead*
- [Fuse MoE expert dispatch with the quantized matmul](leads/moe-expert-dispatch.md) — *active-lead*
- [How much of below-margin rejection is measurement noise?](leads/thermal-noise-vs-margin.md) — *proof-obligation*
- [Fuse the Walsh-Hadamard dequant transform into 2-bit matmuls](leads/quant-group-fidelity.md) — *active-lead*
- [Read the run log before resubmitting a failed idea](leads/failure-log-triage.md) — *benchmark-ready*
- [What does the stated 5.0x decode ceiling actually bound?](leads/decode-ceiling-arbitrage.md) — *proof-obligation*

## Concepts

- [The composite speedup score](concepts/composite-speedup-score.md)
- [Promotion margins and the two statuses](concepts/promotion-margin-bips.md)
- [Native MTP speculative decoding on the open track](concepts/mtp-speculative-decoding.md)
- [Paged KV and ContinuousBatchingV2](concepts/paged-kv-continuous-batching.md)
- [Metal kernels: the compute surface](concepts/metal-kernel-optimization.md)
- [Paired measurement, thermal and quiescence gates](concepts/paired-measurement-thermal-gates.md)
- [Correctness gates: exact output or no score](concepts/correctness-gates.md)
- [The editable surface contract](concepts/editable-surface-contract.md)

## Data

- [data/frontier.json](data/frontier.json) — tracks and every accepted submission with exact official metrics.
- [data/submissions.json](data/submissions.json) — provenance nodes (verified parents are empty family-wide: Yukon's attribution endpoints returned no accepted edges at capture).
- [data/unaccepted.json](data/unaccepted.json) — every unaccepted run, one row per line, with outcome class and run-log label where readable.
- [data/negatives.json](data/negatives.json) — the negative-results register.
- [data/leads.json](data/leads.json) · [data/bibliography.json](data/bibliography.json) · [data/semantic-graph.jsonld](data/semantic-graph.jsonld)

## Cite this edition

```markdown
- **Commons Hub:** [brandon-eigenlabs/mlxfast-commons-hub](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-014) (pinned wiki tag: `wiki-014`, paired store tag: `edition-014`, collection ID: `818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d`)
```

Read without Git: `commons init reader && cd reader && commons pull ../mlxfast-commons-hub-edition-014` (an extracted folder, not an archive). Readers verify with `commons verify (pending)` and take digests from the authorized edition, never from a tag or this README.

- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a correction, [open an issue](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/issues/new/choose); no key is needed. [Contribute back](COMMONS.md#contribute-back) says what already reaches the hub and what happens next.

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.