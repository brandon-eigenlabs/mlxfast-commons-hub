---
id: "frantar2022gptq"
title: "GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers"
role: paper-note
status: "context-only"
cites: []
submissions: []
relations:
  - {rel: derives-from, target: "data/bibliography.json"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers

Elias Frantar, Saleh Ashkboos, Torsten Hoefler, Dan Alistarh · arXiv preprint · 2022

Source: <https://arxiv.org/abs/2210.17323>

## Why it is here

GPTQ quantizes weights layer-by-layer with second-order error compensation. Background for the low-bit checkpoints in the family (the bonsai2 tracks run 2-bit affine group-128 codes); the hub's kernels must preserve the exact greedy output of the quantized model.

## Locator

- **arXiv abstract (export.arxiv.org, verified 2026-12-20)** — Layer-wise post-training quantization with second-order error compensation preserves model accuracy at low bit widths.

## Limits

Preprint; the bonsai2 contract adds a Walsh-Hadamard transform GPTQ does not cover.

## Concepts

- [metal-kernel-optimization](../concepts/metal-kernel-optimization.md)
