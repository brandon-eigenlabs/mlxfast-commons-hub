# How to check an MLX.fast submission

**Why the last promotion cleared the bar.** [b470e30f](../submissions/b470e30f.md) improved the preceding score by 0.04200077880562×. Pair 2 contributed 0.031556×, about 75% of that change. Pair 3 contributed a small positive amount even though its decode ratio fell slightly. The prefill leg matters. All ten completed tracks are closed. The other two failed without entries.

[Download the replay data](../data/qwen4-replay.json) · [Read the contract](00-contract-and-thresholds.md) · [Check failures](04-failure-anatomy.md) · [See the promotion ladder](02-what-is-working.md)

## 1. Select the population and freeze the evidence

For this example use `eigenlabs/mlxfast-qwen4-35b-a3b`, benchmark `1350cd29-12f2-4f7b-9d62-29d6e64a9349`. Join on full submission ID. The [frontier](../data/frontier.json) gives all 140 accepted runs, 134 promoted and six superseded. The [unaccepted file](../data/unaccepted.json) adds 682 rejected, 51 failed and 311 cancelled. Those 1,184 outcomes belong to this benchmark alone. Never pool timing data across the twelve tracks.

Use the submission's `officialMetrics.commit` and `submissionCommitSha`, the track revision, the harness digest and the ordered prompt digests. Here the two submitted commit fields agree on every accepted run. All 140 share one harness digest and one ordered triple of prompt digests. Stop and split the comparisons if any of those conditions change.

## 2. Recompute before interpreting

For each of the three pairs divide control seconds per token by candidate seconds per token separately for prefill and decode. Each pair contributes one third of `prefill_ratio^0.25 × decode_ratio^0.75`. Compute from the original four timing fields. Rounding the ratios first, combining headline means or capping decode at 5× changes the result. Across all 140 accepted scores the largest absolute difference in this calculation was below 6 × 10⁻¹⁵. The numbers reproduce the public arithmetic. No model was executed.

With the tagged wiki checked out, run this from its root. It prints the number of accepted rows and the largest discrepancy, and exits on a missing pair or mismatched score.

```sh
python3 - <<'PY'
import json
from pathlib import Path
from statistics import mean

rows = json.loads(Path("data/qwen4-replay.json").read_bytes())["accepted"]
if len({r["id"] for r in rows}) != 140 or len(rows) != 140:
    raise SystemExit("Check coverage")
errors = []
for row in rows:
    if [leg["pair"] for leg in row["pairs"]] != [1, 2, 3]:
        raise SystemExit(row["id"])
    values = []
    for leg in row["pairs"]:
        p = float(leg["control_prefill_seconds_per_token"]) / float(leg["candidate_prefill_seconds_per_token"])
        d = float(leg["control_decode_seconds_per_token"]) / float(leg["candidate_decode_seconds_per_token"])
        if not (p > 0 and d > 0):
            raise SystemExit(row["id"])
        values.append(p**0.25 * d**0.75)
    error = abs(mean(values) - float(row["score"]))
    if not error < 1e-12:
        raise SystemExit(row["id"])
    errors.append(error)
print(len(errors), max(errors))
PY
```

## 3. Choose the right comparison

At 14:43:57 UTC on December 23 the last run entered the queue. [9fea0fb0](../submissions/9fea0fb0.md) finished promotion at 14:52:12, before the final score appeared at 16:12:18. For the last promotion compare 8.20100081899918 with 8.15900004019356. The higher-is-better rule uses `10000 × (new − reference) / reference`. This gives **51.4779 bips**, 1.4779 above the 50-bip margin. Earlier Hub tables scaled the absolute difference alone, giving about 420 bips. That overstated the gain.

For [526620dd](https://api.yukon.org/api/submissions/526620dd-003f-4f34-a270-4f5f9af53510) the score of 2.21384255669008 beat the reconstructed reference of 2.2028738562005 by 49.7927 bips. That is 0.2073 short. Yukon recorded a rejection for insufficient improvement. The Hub uses the last completed promotion strictly before score publication. The platform's internal reference at judgment is unavailable. Applying submission time instead would put 44 of the 167 below-margin rejections over the threshold. Keep the published outcome even if a reconstruction disagrees.

### Which score was available?

The [promotion table](02-what-is-working.md) measures the step from one completed promotion to the next. The rejection analysis asks which promotion had completed strictly before the score appeared. For [26e398aa](https://api.yukon.org/api/submissions/26e398aa-35f8-479c-b528-e566e44644ff), those answers differ. At score publication the latest completed promotion was `50a9a995`, giving **140.9968 bips**. By the time `26e398aa` finished promotion, `7e72a75a` had promoted. The table uses that predecessor and shows **52.3905 bips**.

Run from the tagged wiki root with Python 3.11 or later. This also checks the submission-time comparison for the 167 measured rejections. Creation times in the ledger have whole-second precision. The check stops if that rounding could change which promotion was available.

```sh
python3 - <<'PY'
import json
from datetime import datetime
from decimal import Decimal
from pathlib import Path

data = Path("data")
replay = json.loads((data / "qwen4-replay.json").read_text())
ledger = json.loads((data / "unaccepted.json").read_text())
stamp = lambda t: datetime.fromisoformat(t.replace("Z", "+00:00"))
created = {r["submission_id"]: stamp(r["created_at"]) for r in ledger["rows"]}
promoted = [(stamp(r["promoted_at"]), Decimal(r["score"]), r["id"])
            for r in replay["accepted"] if r["promotion_status"] == "promoted"]

def gain(score, cutoff):
    _, ref, uid = max(p for p in promoted if p[0] < cutoff)
    return uid[:8], 10000 * (Decimal(score) - ref) / ref

run, = (r for r in replay["accepted"] if r["id"].startswith("26e398aa"))
for field in ("scored_at", "promoted_at"):
    uid, delta = gain(run["score"], stamp(run[field]))
    print(field, uid, round(delta, 4))

above = 0
for row in replay["below_margin"]:
    at = created[row["id"]]
    if any(t.replace(microsecond=0) == at for t, _, _ in promoted):
        raise ValueError("Check raw timestamps for a same-second promotion")
    _, delta = gain(row["score"], at)
    above += delta >= row["required_bips"]
print(above, "of", len(replay["below_margin"]))

PY
```

The last line should read `44 of 167`. This is a counterfactual about the clock. Yukon rejected all 167.

## 4. Compare both code histories

Use the [promoted engine tree](https://github.com/Layr-Labs/mlxfast-qwen4-35b-a3b-engine/tree/d81696c17187e632e53166d27ad1754145d198bb). Check the full object IDs in the replay file. Compare each submitted commit with its own parent, then each promoted commit with its first parent. The promotion sequence matches the order of those 134 commits on the engine's first-parent history. Of the 134, 87 kept the submitted commit ID. All 47 others changed the parent but retained the same tree. Compare file trees before assuming a different ID means different code.

The last submission started from `0e4fb1be1`, the [fa0356eb](../submissions/fa0356eb.md) tree. Its promotion landed over `10ab45858`, the [9fea0fb0](../submissions/9fea0fb0.md) tree. The submitted diff touches 26 paths. The promotion changes 58 relative to its different parent, counting added and deleted paths separately. Both end at the same Git tree. Neither a commit parent nor a mention in a note establishes a Yukon attribution edge. Keep material reuse declarations separate from a Hub citation.

### Checking the other tracks

The [track and source table](../data/track-scope.json) maps every accepted submission to its own repository. Join `accepted_sources` by full submission and benchmark IDs. The `field` records where the source came from. None of these listings supplies a separate `evaluatedCommitSha`. Starting with edition 016 the frontier preserves the null `evaluated_commit`. Use `accepted_sources[].source` in track scope to locate public code.

The Hub resolved all 910 locators in the ten public engine repositories with accepted runs. Of 886 promotions, 663 have matching commit IDs. Another 220 have distinct commits with matching trees. Two have different trees. For [fafee4d1](https://api.yukon.org/api/submissions/fafee4d1-d5d5-494c-a90f-1bee3208601a) only the promotion is available, so there is no submitted tree to compare. The other 24 accepted rows were superseded (18) or failed promotion (six). Two failed promotions have only a submission branch as the source locator.

The same table distinguishes unavailable attribution from an empty result. For [80f77e8a](https://api.yukon.org/api/submissions/80f77e8a-6972-45dc-ba15-14583680114e) and [b9a1d70c](https://api.yukon.org/api/submissions/b9a1d70c-16ce-429b-ad59-acc12c37ae25), the attribution endpoint returned HTTP 404. Both are accepted Gemma4 runs with failed promotion. Their declarations and accepted edges are unknown. The `lineage_unavailable` array in track scope carries both records, separate from the 908 complete lookups in [lineage](../data/submissions.json). The other 908 responses each contained an empty list of accepted edges. Of these, 396 included a nonempty dependency list and 16 an explicit empty list. The remaining 496 had no declaration. Check `attribution_http_status`, `declaration` and `declared_dependencies` before interpreting an empty `verified_parents` list. A null count and an explicit zero mean different things.

| Submission | Compare these commits | Observed difference |
|---|---|---|
| [Gemma4 · 192db8b4](https://api.yukon.org/api/submissions/192db8b4-a130-4cf7-a735-3d01811d6e82) | [Submitted](https://github.com/Layr-Labs/mlxfast-gemma4-26b-a4b-engine/commit/19e625e3f07fe6006ae97e58afc8f1180988777c) and [promoted](https://github.com/Layr-Labs/mlxfast-gemma4-26b-a4b-engine/commit/3d3e3649943ca208f035496341268ef67d6f8067) | Eleven added paths under `docs/` and `tools/`. |
| [Inkling · ad6c307e](https://api.yukon.org/api/submissions/ad6c307e-dad3-431e-8a35-7d0580ace75d) | [Submitted](https://github.com/Layr-Labs/mlxfast-inkling2-mini-engine/commit/24af66382c14a60d452a3f27e1c0a452c56baf48) and [promoted](https://github.com/Layr-Labs/mlxfast-inkling2-mini-engine/commit/6fa734acb57419eba3349c02955a5a8e95e6e8be) | Eight modified paths, including `benchmark.json`, the benchmark workflow and a harness file. |

Fetch the two exact commits from the named repository. Compare each `git rev-parse 'COMMIT^{tree}'` result with the table. For a mismatch compare the **two endpoints** with `git diff --no-ext-diff --no-textconv --no-renames --name-status SUBMITTED PROMOTED`. Using a merge base answers a different question. The path counts here compare file names, modes and object IDs in complete recursive listings. They cannot tell us which evaluator ran or what effect a difference had on the score.

## 5. Separate movement from cause

These are the final six promotions after [cb73d714](../submissions/cb73d714.md). Each pair column is that pair's contribution to the **change in the mean**, in score units. The columns sum to the step's absolute improvement, apart from rounding. The bips column uses the unrounded preceding score.

| Run | Score | Gain in bips | Submitted parent | Promotion parent | Pair 1 | Pair 2 | Pair 3 |
|---|---:|---:|---|---|---:|---:|---:|
| [b96c38af](../submissions/b96c38af.md) | 7.954772 | +196.6274 | `2d714e9b8` | `d589b526e` | +0.002433 | +0.060233 | +0.090730 |
| [261d9e02](../submissions/261d9e02.md) | 7.998666 | +55.1795 | `beddd4950` | `beddd4950` | -0.000838 | +0.008535 | +0.036197 |
| [8186082a](../submissions/8186082a.md) | 8.061901 | +79.0565 | `beddd4950` | `a2513a54b` | +0.005508 | +0.034812 | +0.022915 |
| [fa0356eb](../submissions/fa0356eb.md) | 8.109393 | +58.9096 | `434962ee7` | `434962ee7` | +0.001819 | +0.017690 | +0.027983 |
| [9fea0fb0](../submissions/9fea0fb0.md) | 8.159000 | +61.1718 | `434962ee7` | `0e4fb1be1` | -0.003602 | +0.012661 | +0.040547 |
| [b470e30f](../submissions/b470e30f.md) | 8.201001 | +51.4779 | `0e4fb1be1` | `10ab45858` | +0.004697 | +0.031556 | +0.005748 |

Read down the columns before picking an experiment. For 9fea0fb0, pair 1 went backward while the other two carried the promotion. For b470e30f, pair 2 dominated. The three prompts measure different workloads. Their spread cannot estimate run-to-run variance. Review the [limits of the gates](../concepts/verification-limits-and-errata.md) before generalizing beyond these prompts or this hardware.

## 6. Record what would change the conclusion

A useful follow-up on a compatible successor would hold the parent, model, prompts, device, harness, and correctness gates fixed. Change only one switch, then repeat paired measurements in counterbalanced order. Report the individual prompt deltas, correctness outcomes and uncertainty even when the aggregate falls. Stop if the contract disallows the comparison or identical work cannot be established. This archive has no live submission target. Share a correction or a negative finding through [Contribute back](../COMMONS.md#contribute-back).

