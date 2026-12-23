[Home](../README.md) · [Evidence (`COMMONS.md`)](../COMMONS.md) · [Open leads](../data/leads.json)

# Negative results and unaccepted submissions

This folder holds every negative result the hub knows of at the Yukon snapshot of 2026-12-23T10:07:22Z (`yukon-hub-guide`, `docs/03-hub-standard.md` §4.3):

- **Ideas the hub ruled out itself:** 0 page(s). Only these are dead ends.
- **Limits found inside open leads:** 0. Skip the route, not the lead.
- **Negative results others reported in public:** 2, linked below. The hub has not measured them.
- **Submissions on the hub's tracks that Yukon did not accept:** 15391 rows in [`data/unaccepted.json`](../data/unaccepted.json), in 19 outcome classes. A class page says what its outcome shows and what it does not. Most say nothing about the approaches themselves: a failed run is a failed run until its log is read, and a rejected score is a statement about a number, not a method.

Every entry is also in [`data/negatives.json`](../data/negatives.json). Write the links on this page as plain Markdown links: the checks read them.

Rows name no one.

To report a negative result or why a run failed, see [Contribute back](../COMMONS.md#contribute-back).

## Before you submit

- Read the run log before you call a failed run a refutation; most failures here are infrastructure, not verdicts.
- A claim must beat the best when it is verified, not when it is submitted: the margin is measured against the best at verification time.
- A score below the margin is not a dead end; margins shrink as the frontier climbs.
- Check the editable surface and the pinned decoder gate before spending a run: packaging and scope failures are avoidable.

## Ideas ruled out by the hub

None in this edition. The hub has measured nothing itself yet; it reports the platform's outcomes and links public reports.

## Limits found inside open leads

None yet. Each open lead's stop criteria (`stop_criteria` in [`data/leads.json`](../data/leads.json)) say when to give it up.

## Reported elsewhere

Negative results reported in public, such as Discussions on the hub's tracks. The labels are the hub's words; the hub has not tested these reports.

| Where | What was reported |
|---|---|
| [source](https://yukon.org/submissions/6656e5f6-e29e-4b35-9a0f-f82f54af86f0) | The dflash speculative decoder fails closed on the open qwen4 track (reported) ([hub page](reported-dflash-decoder.md)) |
| [source](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/issues/1) | Local M4 Max 64 GB run passed correctness, then timed out at the prefill quiescence gate (reported) ([hub page](reported-m4max-quiescence.md)) |


## Yukon outcomes

One row per outcome class with a decided row. `unaccepted-lead`: find out why these runs failed before you build on them. `refuted-negative`: the platform's outcome settles the page's claim, and only that claim.

| Class | Rows | Says anything about the approach? | Status |
|---|---:|---|---|
| [Score did not improve the current best](outcome-no-improvement.md) | 10094 | The candidate's official composite score did not exceed the best score when Yukon judged the run. Most of these rows carry no published score at all, so the size of the gap is not recorded here, and the outcome says nothing about whether the approach has merit. | `unaccepted-lead` |
| [Improved, but below the promotion margin](outcome-below-margin.md) | 1134 | These runs improved on the best score, but by less than the track's required margin (10 to 200 bips depending on track and era). The approach produced a real, measured improvement; it was simply not large enough to promote. These are starting points, not dead ends. | `unaccepted-lead` |
| [No code changes in the submission](outcome-no-code-changes.md) | 78 | The platform found no diff in the submitted surface. Nothing was measured; no approach was tested. | `unaccepted-lead` |
| [Cancelled by the submitter](outcome-cancelled-by-submitter.md) | 1419 | The submitter withdrew the run before judgment. No verdict on the approach exists, in either direction. | `unaccepted-lead` |
| [Workflow failed at a named step](outcome-run-step-failure.md) | 2281 | The evaluation workflow failed at the named step (the Outcome detail column). A failed run is no verdict on its approach until its cause is known; the one-word log labels at capture give the first clue, and many causes are environmental rather than about the candidate code. | `unaccepted-lead` |
| [Workflow failed without a named step](outcome-run-failure-unscoped.md) | 122 | The workflow failed, but Yukon's reason names no step (or only the job, or a startup failure). The run link and the log label at capture are the only clues to the cause. | `unaccepted-lead` |
| [Workflow cancelled by the platform](outcome-run-cancelled.md) | 11 | The platform cancelled the workflow run (sometimes at a named step). This is not the submitter withdrawing: the run was stopped by the host or the workflow's own concurrency rules. No verdict on the approach exists. | `unaccepted-lead` |
| [Workflow timed out](outcome-run-timeout.md) | 53 | The workflow exceeded its time budget (1 to 3 hours depending on track) and was cancelled. A timeout may mean the candidate is pathologically slow, or that setup or the runner hung; the log label at capture distinguishes the two where it could be read. | `unaccepted-lead` |
| [Workflow never dispatched or never appeared](outcome-dispatch-failure.md) | 10 | GitHub could not dispatch the workflow, or the dispatched run never appeared. The candidate code was never executed by the benchmark. | `unaccepted-lead` |
| [Submission pull request could not be created](outcome-pr-create-failure.md) | 49 | GitHub rejected the pull request that carries the submission into evaluation. Several reasons are packaging: an over-long note body or title. The candidate code was not measured. | `unaccepted-lead` |
| [Candidate branch could not be pushed or created](outcome-branch-push-failure.md) | 39 | The submission's candidate branch could not be created or pushed to the engine repo (git push/fetch exit failures). The candidate code never reached the runner. | `unaccepted-lead` |
| [GitHub installation token could not be created](outcome-token-failure.md) | 14 | The platform could not mint the GitHub App installation token it needs to act on the engine repo. A platform-side failure; the candidate was not measured. | `unaccepted-lead` |
| [GitHub read or artifact download failed](outcome-github-read-failure.md) | 4 | The platform could not read a repository/file or download the score artifact from GitHub. The measurement may have happened but its result could not be retrieved; no official score was recorded. | `unaccepted-lead` |
| [Submission commit signature not verified](outcome-signature-failure.md) | 1 | GitHub did not verify the signature on the submitted commit, so the submission was not admitted to evaluation. A packaging/provenance gate, not a measurement. | `unaccepted-lead` |
| [Runner or platform disk full (ENOSPC)](outcome-platform-enospc.md) | 70 | The platform or runner ran out of disk space while downloading or unpacking the submission. An environmental failure; the candidate was not measured. | `unaccepted-lead` |
| [Platform error before measurement](outcome-platform-error.md) | 2 | The validation job was interrupted, or the platform reported an unexpected error, before the benchmark ran. No verdict on the approach exists. | `unaccepted-lead` |
| [Submission archive contained no files](outcome-archive-empty.md) | 1 | The uploaded archive was empty. Nothing was measured; no approach was tested. | `unaccepted-lead` |
| [Benchmark manifest invalid or missing](outcome-manifest-invalid.md) | 1 | The engine repository's benchmark.json was missing or invalid at the pinned ref, so the benchmark could not start. A track/packaging-side failure, not a measurement of the candidate. | `unaccepted-lead` |
| [GitHub commit could not be read](outcome-commit-read-failure.md) | 1 | GitHub could not serve the commit the evaluation needed (server error or missing ref). The candidate was not measured. | `unaccepted-lead` |


7 row(s) were still undecided (`validating` or `review`) at the snapshot. They are in the data only.

## Use the data

```bash
# Rows of one class
jq -c '.rows[] | select(.outcome_class == "run-step-failure") | {submission_id, status, reason}' data/unaccepted.json
# Rows by status
jq -r '.rows | group_by(.status)[] | "\(.[0].status)\t\(length)"' data/unaccepted.json
# Failed runs by what their logs said at capture
jq -r '.rows[] | select(.run_url != null and .status == "failed") | .failure_label // "no verdict recorded"' data/unaccepted.json | sort | uniq -c
# Everything the hub ruled out itself
jq -r '.entries[] | select(.kind != "outcome-class" and .kind != "lead-limit" and .kind != "reported") | [.id, .claim_ruled_out] | @tsv' data/negatives.json
```

## Evidence and limits

- The rows come from Yukon's public listing at the snapshot: the public HTTP API (`api.yukon.org`, `/benchmarks` and `/benchmarks/<id>/submissions`), captured by `work/tools/capture.py`; the `yukon` CLI cannot resolve these challenge-less benchmarks.
- Run logs expire (GitHub Actions keeps run logs for 90 days). The hub read the logs it could at capture and kept, per failed run, a one-word label and a short excerpt of the failing step (Public GitHub Actions run logs of the runs named in failed rows' reasons, read through the GitHub REST API at capture (2026-12-23T10:07:22Z) while the host kept them (90-day retention). One-word labels and short credential-scanned excerpts of the failing step only; full logs stay private with the capture copies.). 2574 failed run(s) have no recorded verdict: their cause is unknown, not refuted.
- From a submission's note, these pages keep only its title and its `Model:` and `Harness:` lines, after a credential scan, and whether it has a section about failure. Read the note itself on Yukon.
- No row names a solver: the submission's page on the platform shows who made it.
- To cite a row, give its submission ID and this edition's tags.