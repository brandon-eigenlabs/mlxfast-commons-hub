---
id: "decode-ceiling-arbitrage"
title: "What does the stated 5.0x decode ceiling actually bound?"
role: lead
status: "proof-obligation"
cites: ["leviathan2022speculative"]
submissions: ["04c19239-31c6-4fc7-839d-cc18830858e3", "6656e5f6-e29e-4b35-9a0f-f82f54af86f0"]
relations:
  - {rel: derives-from, target: "concepts/composite-speedup-score.md"}
---

*[Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence](../COMMONS.md)*

# What does the stated 5.0x decode ceiling actually bound?

*State: proof-obligation*

## Hypothesis

For every accepted Qwen4 run, uncapped pair-level arithmetic reproduces the official score, including cases beyond the day-zero note's stated 5× decode ceiling. The interpretation for other contracts remains open.

## Test protocol

Hub-side arithmetic across eras: for every accepted row publishing paired legs or a composite object, test clamped and unclamped formula variants against the official score; tabulate which tracks/eras match which variant. Publish the result as a concept update naming the rows.

## Proof / resource obligation

State the verified row set and its limits; do not extrapolate a clamp rule to tracks whose metrics were not checked.

## Stop criteria

Stop when the formula variant is determined for every era that publishes enough metrics; record undecidable eras as open.

## Submissions

- [04c19239](../submissions/04c19239.md)
- [6656e5f6](../submissions/6656e5f6.md)

## References

- [leviathan2022speculative](../papers/leviathan2022speculative.md)
