---
id: "leviathan2022speculative"
title: "Fast Inference from Transformers via Speculative Decoding"
role: paper-note
status: "foundational"
cites: []
submissions: []
relations:
  - {rel: derives-from, target: "data/bibliography.json"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Fast Inference from Transformers via Speculative Decoding

Yaniv Leviathan, Matan Kalman, Yossi Matias · arXiv preprint · 2022

Source: <https://arxiv.org/abs/2211.17192>

## Why it is here

Speculative decoding: a small draft model proposes tokens, the target model verifies them in parallel, and rejection sampling keeps the target distribution exact. The pattern the mlxfast MTP tracks build on, with the drafter embedded in the checkpoint instead of a separate model.

## Locator

- **arXiv abstract (export.arxiv.org, verified 2026-12-20)** — Draft-then-verify with rejection sampling preserves the target model's output distribution exactly.

## Limits

Preprint; the analysis assumes a separate draft model, while the mlxfast open track embeds the drafter in the checkpoint.

## Concepts

- [mtp-speculative-decoding](../concepts/mtp-speculative-decoding.md)
- [composite-speedup-score](../concepts/composite-speedup-score.md)
