---
id: "editable-surface-contract"
title: "The editable surface contract"
role: concept
status: "synthesis"
cites: ["mlxfast-qwen4-engine"]
submissions: []
relations:
  - {rel: bounds, target: "overview/00-contract-and-thresholds.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# The editable surface contract

## Four paths on the open track

The open qwen4 track admits edits only inside:

1. `Vendor/mlx-swift-lm/Libraries/MLXLLM/Models/Qwen4Exp` — model code: MoE dispatch, PLE lookup/fusion, MTP draft-verify orchestration, attention graph.
2. `Vendor/mlx-swift-lm/Libraries/MLXLMCommon/ContinuousBatchingV2` — paged KV scheduling and step batching.
3. `Vendor/mlx-swift/Source/Cmlx/mlx/mlx/backend/metal/kernels` — Metal compute kernels.
4. `mtp-head.manifest.json` — the speculative-decoder declaration (pinned provenance fields must stay intact).

Everything else is the protected base. The workflow gates the diff against this surface before measurement; edits outside it fail the run.

## Packaging failures are not measurements

A submission with no diff (`no-code-changes` class), an over-long note body that GitHub rejects (`pr-create-failure`), or an unsigned commit (`signature-failure`) never reaches the runner. The negative results separate these packaging and platform classes from runs that actually measured something, so a solver reading the failure data does not mistake a rejected PR for a refuted idea.

## Other tracks, other surfaces

Each closed track pinned its own editable paths and gates (the zig-category qwen38-27b-tf track, the CUDA-free Swift tracks, the 2-bit bonsai2 tracks). The chronicle lists each track's contract anchors; techniques transfer between tracks only where the surface and the correctness bar allow.
