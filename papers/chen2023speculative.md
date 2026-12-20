---
id: "chen2023speculative"
title: "Accelerating Large Language Model Decoding with Speculative Sampling"
role: paper-note
status: "foundational"
cites: []
submissions: []
relations:
  - {rel: derives-from, target: "data/bibliography.json"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# Accelerating Large Language Model Decoding with Speculative Sampling

Charlie Chen, Sebastian Borgeaud, Geoffrey Irving, Jean-Baptiste Lespiau, Laurent Sifre, John Jumper · arXiv preprint · 2023

Source: <https://arxiv.org/abs/2302.01318>

## Why it is here

Speculative sampling accelerated Chinchilla-70B decoding with a 7B drafter on the same hardware. Establishes the accept/reject analysis and the wall-clock trade-offs that paired mlxfast measurement re-tests on Apple Silicon.

## Locator

- **arXiv abstract (export.arxiv.org, verified 2026-12-20)** — Speculative sampling can accelerate large-model decoding with a smaller drafter on the same hardware.

## Limits

Preprint; speedups were measured on TPU/GPU hardware, not Apple Silicon unified memory.

## Concepts

- [mtp-speculative-decoding](../concepts/mtp-speculative-decoding.md)
