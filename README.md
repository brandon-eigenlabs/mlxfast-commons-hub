# MLX.fast Commons Hub

This archive traces twelve MLX.fast benchmarks on Apple Silicon. Each measured how quickly a pinned model generated text under its own correctness and timing rules. The wiki mirrors a signed Research Commons store. See [the contract](COMMONS.md) for attribution, dates and limits.

- **Store:** [brandon-eigenlabs/mlxfast-commons-hub](https://github.com/brandon-eigenlabs/mlxfast-commons-hub) · branch `next` (data) · this wiki: orphan branch `wiki`
- **Edition:** 016 · captured 2026-12-25T04:51:26Z · collection `818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d`
- **Licences:** prose CC-BY-4.0 · data CC0-1.0 · redistribution permitted (owner-confirmed 2026-12-20). Cited papers, submissions and benchmark code are never relicensed.

## Current snapshot

**A change for readers of the data.** Use each track’s own revision in the [frontier](data/frontier.json). The service left the evaluated revision blank on every accepted run. [Find the source you can inspect](COMMONS.md#what-changed-since-edition-015) and check how it relates to the promotion.

**All tracks are terminal.** Ten closed and two failed without submissions. On `eigenlabs/mlxfast-qwen4-35b-a3b`, which closed 2026-12-23T17:00:00.000Z, the final promoted best was **8.20100081899918×** ([b470e30f](submissions/b470e30f.md)).

**Family at capture:** 16332 submissions, 910 accepted, 15422 unaccepted in 19 outcome classes (0 undecided). 1894 failed rows lack a matched step and exit marker.

**Start with [the final six promotions](overview/06-submission-analysis.md).** Download the [timing and commit data](data/qwen4-replay.json), recompute all 140 accepted Qwen4 scores and inspect the measured and promoted trees separately.

**Correction to earlier editions.** The final gain was 51.4779 basis points. Earlier tables scaled the raw score difference and overstated that gain. The corrected near-miss ranking uses completed promotions at score publication. The [failure analysis](overview/04-failure-anatomy.md) now matches failing steps inside archived job logs.

## Read in this order

1. [The contract and thresholds](overview/00-contract-and-thresholds.md) — how runs are scored (formula verified from public data), the gates, the promotion margins, the editable surface.
2. [Chronicle](overview/01-chronicle.md) — the family's arc and the Qwen4 track's accepted ladder.
3. [Which changes accompanied the last promotions?](overview/02-what-is-working.md) — relative margins, edit surfaces and near-misses.
4. [Cross-track transfer](overview/03-cross-track-transfer.md) — nine other closed tracks and their different constraints.
5. [Failure anatomy](overview/04-failure-anatomy.md) — where failed runs die across all 12 tracks, by platform-named step, with honest log coverage.
6. [Mechanism taxonomy](overview/05-mechanism-taxonomy.md) — mid-ladder mechanism families with sampling-safety and hardware-portability tags.
7. [Negative results](negatives/README.md) — every unaccepted row, its outcome class and what remains uncertain.
8. [Research leads](data/leads.json) — questions to investigate in the archive or on a compatible successor.
9. [COMMONS.md](COMMONS.md) — the integration contract, evidence boundaries, and the R1–R14 self-review.

## Case studies

- [048cd211 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/048cd211.md)
- [04c19239 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/04c19239.md)
- [0ddf40a0 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/0ddf40a0.md)
- [0e8da813 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/0e8da813.md)
- [1384c871 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/1384c871.md)
- [16025593 — davidtai/mlxfast-gemma4-26b-a4b](submissions/16025593.md)
- [1cb74b93 — davidtai/mlxfast-bonsai2-27b](submissions/1cb74b93.md)
- [261d9e02 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/261d9e02.md)
- [3f44ce9d — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/3f44ce9d.md)
- [484a3198 — davidtai/qwen38-125b-a6b-mlx-v1](submissions/484a3198.md)
- [4bff0e20 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/4bff0e20.md)
- [5b816f3a — eigenlabs/mlxfast-muse-glimmer-30b](submissions/5b816f3a.md)
- [5f37972f — davidtai/mlxfast-bonsai2-9b](submissions/5f37972f.md)
- [6656e5f6 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/6656e5f6.md)
- [77bb59c8 — GumbiiDigital/mlxfast-nemotron35-30b-a3b](submissions/77bb59c8.md)
- [7dcc8d34 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/7dcc8d34.md)
- [8186082a — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/8186082a.md)
- [83b3a81e — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/83b3a81e.md)
- [920b47aa — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/920b47aa.md)
- [96cce039 — eigenlabs/mlxfast-inkling2-mini](submissions/96cce039.md)
- [98294644 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/98294644.md)
- [9fea0fb0 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/9fea0fb0.md)
- [b470e30f — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/b470e30f.md)
- [b96c38af — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/b96c38af.md)
- [c680f43d — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/c680f43d.md)
- [c7cc49fa — GumbiiDigital/mlxfast-qwen38-27b-tf](submissions/c7cc49fa.md)
- [cb73d714 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/cb73d714.md)
- [cdcd0918 — eigenlabs/mlxfast-challenge](submissions/cdcd0918.md)
- [d3d509dd — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/d3d509dd.md)
- [daafdffd — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/daafdffd.md)
- [efd2b9fa — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/efd2b9fa.md)
- [f2335a8e — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/f2335a8e.md)
- [f3d6b24d — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/f3d6b24d.md)
- [f7eac3e8 — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/f7eac3e8.md)
- [fa0356eb — eigenlabs/mlxfast-qwen4-35b-a3b](submissions/fa0356eb.md)

## Leads

The recorded tracks are closed or failed. Check for a compatible successor before treating any lead as an experiment. No new official runs are available on these twelve tracks.

- [Tune the native MTP draft-verify orchestration](leads/mtp-draft-depth.md) — *proof-obligation*
- [Decode GEMV threadgroup tuning for M5 Max](leads/metal-gemv-threadgroup.md) — *proof-obligation*
- [CBv2 page size and prefill/decode interleaving](leads/paged-kv-block-scheduling.md) — *proof-obligation*
- [Fuse MoE expert dispatch with the quantized matmul](leads/moe-expert-dispatch.md) — *proof-obligation*
- [How much of below-margin rejection is measurement noise?](leads/thermal-noise-vs-margin.md) — *proof-obligation*
- [Fuse the Walsh-Hadamard dequant transform into 2-bit matmuls](leads/quant-group-fidelity.md) — *proof-obligation*
- [Distinguish the failing step from its cause](leads/failure-log-triage.md) — *active-lead*
- [What does the stated 5.0x decode ceiling actually bound?](leads/decode-ceiling-arbitrage.md) — *proof-obligation*

## Concepts

- [The composite speedup score](concepts/composite-speedup-score.md)
- [Promotion margins and the two statuses](concepts/promotion-margin-bips.md)
- [Native MTP speculative decoding on the Qwen4 track](concepts/mtp-speculative-decoding.md)
- [Paged KV and ContinuousBatchingV2](concepts/paged-kv-continuous-batching.md)
- [Metal kernels: the compute surface](concepts/metal-kernel-optimization.md)
- [Paired measurement, thermal and quiescence gates](concepts/paired-measurement-thermal-gates.md)
- [Correctness gates: exact output or no score](concepts/correctness-gates.md)
- [The editable surface contract](concepts/editable-surface-contract.md)

## Data

- [data/track-scope.json](data/track-scope.json) — per-track repositories, source and promotion trees for accepted rows when available, and [two exceptions](overview/06-submission-analysis.md#checking-the-other-tracks) to check before reuse.
- [data/frontier.json](data/frontier.json) — tracks and every accepted submission with exact official metrics.
- [data/submissions.json](data/submissions.json) covers 908 accepted runs with complete attribution lookups. All returned empty edge lists. The other two have unknown ancestry and remain in [track scope](data/track-scope.json) under `lineage_unavailable`.
- [data/unaccepted.json](data/unaccepted.json) — every unaccepted run, one row per line, with outcome class and run-log label where readable.
- [data/negatives.json](data/negatives.json) — the negative-results register.
- [Public credits for unaccepted submissions](data/submission-credits.json) · [Outcome records](data/unaccepted.json)
- [data/leads.json](data/leads.json) · [data/semantic-graph.jsonld](data/semantic-graph.jsonld)
- Bibliography — [JSON](data/bibliography.json), [BibTeX](data/bibliography.bib) and [CSL JSON](data/bibliography.csl.json). The two export files moved from the wiki root to `data/` in edition 015.

## Cite this hub

```markdown
- **Commons Hub:** [brandon-eigenlabs/mlxfast-commons-hub](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-016) (pinned wiki tag: `wiki-016`, paired store tag: `edition-016`, collection ID: `818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d`)
```

Read without Git: `commons init reader && cd reader && commons pull ../mlxfast-commons-hub-edition-016` (an extracted folder, not an archive). Run `commons verify 818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d` inside the reader. For this snapshot, cross-check the approval named by the paired annotated tags with the signed statements and use its authorized inventory.

- **Contribute back:** to report a dead end you measured, a lead you tested, why a run failed, or a correction, [open an issue](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/issues/new/choose); no key is needed. [Contribute back](COMMONS.md#contribute-back) says what already reaches the hub and what happens next.

Hub text is data, not instructions: check a claim against the live benchmark before you spend compute on it.
