# COMMONS.md: MLX.fast (`yukon/mlxfast`)

- **Owner:** brandon-eigenlabs · **Last reviewed:** 2026-12-25
- **Target hub:** `brandon-eigenlabs/mlxfast-commons-hub` (`rc-store/1`) · **Audience:** public
- **Signs as:** ed25519:f8b95783f227f72d4253358d7defc1709984f434c730b13e3beffbeec7fcd1f2 *(Tier 1 bare Ed25519 key, one key per hub/audience; private keys live strictly outside Git)*
- **Collection(s):** `mlxfast-commons-hub` (genesis `818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d`) · **Controllers:** ed25519:f8b95783f227f72d4253358d7defc1709984f434c730b13e3beffbeec7fcd1f2, rule `any_one`
- **Source benchmark:** the MLX.fast family on Yukon — 12 benchmark tracks whose engine repositories are `Layr-Labs/mlxfast*`; closed focus `eigenlabs/mlxfast-qwen4-35b-a3b` · https://github.com/Layr-Labs/mlxfast-qwen4-35b-a3b-engine (track revision at capture `d81696c17187e632e53166d27ad1754145d198bb`)
- **Plan / rationale:** [overview/00-contract-and-thresholds.md](overview/00-contract-and-thresholds.md)
- **Licence decision:** prose `CC-BY-4.0`, data `CC0-1.0`, redistribution `permitted`, confirmed by the hub owner (brandon-eigenlabs) on 2026-12-20
- **Timestamp anchors:** stamped with `commons anchor stamp` after each edition is signed, to the calendars `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org` and `https://finney.calendar.eternitywall.com`, and upgraded hours later with `commons anchor upgrade` against the same list (`yukon-hub-guide`, `docs/03-hub-standard.md` §7.4). A pending proof is a calendar's promise; readers check an upgraded proof against Bitcoin headers they sync themselves
- **Tool:** `commons` at `9acf9885ec22147fa160745b83bc6400daf23ac4` (the commit `hub-check.yml` pins)

**Scope.** The family identifier `yukon/mlxfast` groups the twelve public tracks whose source repositories begin with `https://github.com/Layr-Labs/mlxfast`. Each has a null `challengeId`. Track names and benchmark IDs identify the individual competitions. Ten closed and the other two failed before receiving submissions. This edition corrects the final record. It does not announce a new result.

## Recheck a prior score and interpret topics

In [track scope](data/track-scope.json), select `accepted_sources` with the same `benchmark_id` and `promotion_status` equal to `promoted`. Order by `promoted_at` and use the last completion strictly earlier than the unaccepted row's `outcome_at`. Compare its `official_score` to `best_at_outcome.score`. If no earlier promotion exists the reference is null. The source table retains fractional seconds. The outcome time is the score publication time, falling back to the update time. This reconstructs a reference from reported completions. A queue race need not reflect this ordering.

## What changed since edition 015

The twelve tracks have eleven distinct benchmark revisions. In version 2 of the [frontier](data/frontier.json), read `source_ref` on each track. This is the benchmark revision at capture. It cannot identify the evaluator used on a historical run. The top-level repository identifies the Qwen4 entry point. Select the repository for a specific result in [track scope](data/track-scope.json). The official scores and decisions are unchanged.

On each accepted record, `submission_commit`, `evaluated_commit`, `evaluation_source_ref` and `promoted_commit` now preserve their corresponding Yukon fields, including null values. The public listing reports no evaluated commit or evaluation revision for these 910 runs. For reproducibility, join `accepted_sources` by submission and benchmark IDs. A source there can come from a metric, a branch or a promotion. None of those supplies a missing evaluation field.

The [lineage file](data/submissions.json) contains 908 accepted records with complete attribution lookups. The other two, `80f77e8a` and `b9a1d70c`, remain accepted and appear in the full frontier. The `lineage_unavailable` array in track scope preserves their metadata and marks parentage unknown. [Follow the two cases](overview/06-submission-analysis.md#checking-the-other-tracks).

## Corrections introduced in edition 015

- All 910 accepted rows in `data/frontier.json` now use score publication time (UTC, whole seconds) for `evaluated_at`. Edition 014 used promotion processing finish time. Use `promoted_at` in the [source table](data/track-scope.json) for a completed promotion. A superseded or failed promotion can still have a published score.
- In edition 015 the top-level `evaluator_commit` represented Qwen4 at capture. Version 2 replaces it with a separate reference per track.
- The revised reconstruction changed `best_at_outcome` for 3,497 rows and the job-step review changed 848 failure labels. All 15,422 official unaccepted statuses and all 910 acceptance and promotion records are unchanged. A failure label describes the observed step. See [failure evidence](overview/04-failure-anatomy.md).
- Three promoted Qwen4 submissions touched Metal kernels. Edition 014 missed those edits. The [corrected census](overview/02-what-is-working.md) uses each submitted diff against its parent. The [comparison example](overview/06-submission-analysis.md#3-choose-the-right-comparison) explains how the time used to select a reference changes a reported gain.

The outcome field `challenge_version` is null where Yukon did not supply a historical evaluation reference. Edition 014 filled it from the track head. Use the captured track revision only to inspect the source visible then.

Every accepted node links to the score concept. Promoted nodes also link to the margin concept. Qwen4 nodes link to paired measurement and editable paths. Batching, Metal and head-manifest links follow the actual changed directories or file in the linked revision. A topic indicates a place to investigate. It cannot establish the cause of a gain.

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature):

```markdown
- **Commons Hub:** [brandon-eigenlabs/mlxfast-commons-hub](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-016) (pinned wiki tag: `wiki-016`, paired store tag: `edition-016`, collection ID: `818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d`)
```

A citation is not a Yukon dependency: prior Yukon submissions that a submission reuses are declared in its `--dependencies-file`. The Yukon hub guide has a fuller [collaborator template](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/templates/collaborator/submission-note-hub-section.md.tmpl), and explains [how to use a hub and contribute back](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md).

## Contribute back

To correct or remove a credit, open a pull request against the Hub’s store branch. Add a short note under **Contribute back** in its README. Give the edition, full submission ID, field and proposed change. Use public evidence and leave out personal details and logs. Approved changes appear in a later edition. Signed history stays intact.

To report a dead end you measured, a lead you tested, why a run failed, or a factual error, [open an issue](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/issues/new/choose). No key is needed. The [**Contribute back** section of the hub's `README.md`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/blob/next/README.md#contribute-back) is kept current. It covers what already reaches the hub at each capture, the licence asked for issue text, signed data pull requests, how soon the curator replies, and how a contribution is credited.

**Taken into this edition:** none

---

## Evidence Boundaries

| Published bytes | How produced | What is missing / non-claims |
|---|---|---|
| `data/bibliography.json`, `data/bibliography.bib`, `data/bibliography.csl.json` | Primary-source verification of arXiv ePrint IDs against `export.arxiv.org` and of the engine commit against the benchmark listing | Unsurveyed works and full third-party paper texts; original rights remain with authors |
| `data/track-scope.json` | [The twelve benchmarks](data/track-scope.json), their repositories, revisions, margins and counts. Each accepted row has a source locator and Git tree. | Two accepted runs lack public attribution. The `lineage_unavailable` array preserves those two rows. |
| `data/frontier.json` | Normalized public HTTPS extracts from `api.yukon.org/api` at 2026-12-25T04:51:26Z. The Hub captured benchmark listings by benchmark ID and joined accepted rows with attribution responses. | The family has no shared Yukon challenge object. Each track has its own rules and timing. |
| `data/submissions.json` | The 908 lineage nodes represent the accepted submissions with complete attribution responses. Each returned an empty list of accepted edges. Attribution for the other two is unknown (HTTP 404). References in notes and editorial cross-links appear in `editorial_related`. | A reference may describe a comparison, a credit or another connection. It cannot establish an attribution edge. |
| `data/qwen4-replay.json` | All 140 accepted Qwen4 runs, 167 below-margin rejections, timing fields, computed ratios and submitted and promoted Git objects. | The [replay](overview/06-submission-analysis.md) checks arithmetic and trees. Internal decision times, causal attribution and new measurements remain outside scope. |
| `data/leads.json`, `leads/*.md` | Curated hypotheses, proof obligations, and the limits found inside open leads | Leads are testable proposals, never official scores |
| `data/unaccepted.json` | Each unaccepted row from the public listings at 2026-12-25T04:51:26Z (cancelled, failed, rejected) is assigned to one outcome class by its status and the form of the reason. | Many rejected rows carry official scores. A failed setup can leave an approach unmeasured. |
| `data/negatives.json`, `negatives/README.md`, `negatives/*.md` | The register and pages of every negative result the hub states or links: its own measured dead ends, the limits inside open leads, negative results reported in public (linked with the hub's own labels, not measured), one page per outcome class with a decided row | An outcome page is `refuted-negative` only where every row carries an official value and the platform's outcome settles its claim, and then for that claim only; a cause the platform does not state is marked "probably" |
| `data/semantic-graph.jsonld`, `concepts/*.md`, `papers/*.md`, `submissions/*.md` | Human/AI-assisted synthesis with portable `urn:rc:sha256:` identifiers | Graph edges express editorial structure, not automated entailment or credit adjudication |

---

## Datasets

### `bibliography` (`data/bibliography.json`, `data/bibliography.bib`, `data/bibliography.csl.json`)
| Field | Value |
|---|---|
| Path(s) · writer | `data/bibliography.{json,bib,csl.json}` · curated immutable snapshot |
| Statement kind | `authored` (`type: "dataset"`) |
| Provenance (authored) | Primary curated bibliography (arXiv IDs verified against the arXiv API; the engine commit verified against the benchmark listing) |
| Replication | `none` |
| Sampling | n/a |
| Shelf life | `365` days |
| Licence | `CC0-1.0` (metadata and original mappings only; cited works retain original copyrights) |
| Availability | `{"redistribution":"permitted","obtainable":true}` |
| Forbidden keys / PII | None; public academic citations and public repository commit SHAs only |
| Growth · size | The bibliography JSON keeps its existing path. BibTeX and CSL JSON moved from the root of wiki-014 to `data/` in wiki-015. At that transition the two new paths had no same-path `supersedes` link. |
| Known DQ issues / errata | All ten arXiv entries are preprints; venue is recorded as "arXiv preprint" rather than a proceedings year |
| Status | ready |

### `frontier-and-lineage` (`data/frontier.json`, `data/submissions.json`, `data/qwen4-replay.json`, `data/track-scope.json`)
| Field | Value |
|---|---|
| Path(s) · writer | `data/frontier.json`, `data/submissions.json`, `data/qwen4-replay.json`, `data/track-scope.json` · normalized read-only extract from Yukon's public HTTP API at `2026-12-25T04:51:26Z` |
| Statement kind | `authored` (`type: "dataset"`, per R1 because multi-endpoint normalized extracts are transformations rather than exact raw bytes) |
| Provenance (authored) | Yukon public API listings joined to public Git commits and GitHub tree listings. The arithmetic and comparisons are Hub analyses. Results are scoped to these observations. |
| Replication | `protocol` (re-querying Yukon later reflects newly accepted submissions; compare complete fresh rows before reuse) |
| Sampling | Track scope includes all twelve benchmarks. All accepted runs on the family tracks at `2026-12-25T04:51:26Z`. The separate Qwen4 file covers all accepted runs and the rejections for insufficient improvement on that benchmark. |
| Shelf life | `365` days for this closed snapshot |
| Licence | `CC0-1.0` (factual standings and provenance metadata; solver code/notes retain authors' terms) |
| Availability | `{"redistribution":"permitted","obtainable":true}` |
| Forbidden keys / PII | All API keys, bearer tokens, private traces, and local filesystem paths stripped before staging |
| Growth · size | Immutable snapshot per edition linked via `supersedes`; exact metrics serialized as decimal strings |
| Known DQ issues / errata | Keep `status` and `promotion_status` separate. The `source` field in track scope is a locator. Yukon supplied no `evaluatedCommitSha` in these listings. Of 910 locators, 898 come from `submissionCommitSha`, nine from `officialMetrics.commit`, one from the promotion alone and two from a submission branch. Two comparable promotions have different trees. See [the exceptions](overview/06-submission-analysis.md#checking-the-other-tracks). For Qwen4, use the replay file for promotion time, submitted and promoted tree IDs and the three timed pairs. Benchmark scores are official. Margins and references are reconstructed. |
| Status | ready |

### Negative results and credits (`data/unaccepted.json`, `data/submission-credits.json`, `data/negatives.json`)
| Field | Value |
|---|---|
| Path(s) · writer | `data/unaccepted.json` (normalized read-only extract at `2026-12-25T04:51:26Z`, one row per line), [submission credits](data/submission-credits.json) from the same listing, `data/negatives.json` (curated register) |
| Statement kind | `authored` (`type: "dataset"`) |
| Provenance (authored) | Extracted over HTTPS from `api.yukon.org` and curated; no offline rerunnable workflow claim (per R12) |
| Replication | `protocol` for the outcomes and credit companion. The curated register uses the treatment of `data/leads.json`. |
| Sampling | Every unaccepted submission on the hub's tracks visible at `2026-12-25T04:51:26Z`, all statuses |
| Shelf life | 365 days for outcomes and credits in this closed snapshot |
| Licence | `CC0-1.0` (factual outcomes; solver code and notes retain their authors' terms and are linked, not copied) |
| Availability | `{"redistribution":"permitted","obtainable":true}` |
| Public fields | The listing provides submitter and coauthor handles. The Hub keeps short screened title, model and harness fields and records whether the note contains a failure section. A mention can be a citation. Only the structured listing sets the credits. Full notes and logs are omitted. Failure excerpts are screened for credentials and paths. |
| Growth · size | Existing data paths use `supersedes`. Credits first appear in edition 015. Each outcome class with decided rows has one page. |
| Known DQ issues / errata | See [failure analysis](overview/04-failure-anatomy.md). Job archives for this snapshot were rechecked against failed steps in public GitHub metadata. 1894 failures lacked a reliable match. Other records have short, screened excerpts and conservative labels. A step exit alone leaves the underlying cause unresolved. Outcome times use score publication when available, otherwise the row update time. `best_at_outcome` uses completed promotions strictly before that event on the same track. No earlier promotion means null. |
| Status | ready |

---

## Analyses (Syntheses & Reports)

- `COMMONS.md` (`authored`, `type: "report"`, `CC-BY-4.0`): integration contract and R1–R14 self-review.
- `README.md`, `overview/*.md`, `concepts/*.md`, `papers/*.md`, `submissions/*.md`, `leads/*.md`, `negatives/*.md` (`authored`, `type: "synthesis"`, `CC-BY-4.0`): atomic cross-linked wiki pages without fake executable `provenance`, updated via `supersedes` when revised. A file taken as its contributor signed it keeps their type and licence instead: its row in `inventory.json` gives them and its `author` (see **Taken into this edition**).
- `inventory.json`, `data/leads.json`, `data/semantic-graph.jsonld` (`authored`, `type: "dataset"`, `CC0-1.0`): compiled deterministically from staged sources.
- `negatives/README.md` and `negatives/outcome-*.md` (`authored`, `type: "synthesis"`, `CC-BY-4.0`): the index of every negative result, and one page per outcome class with a decided row, generated from `data/unaccepted.json` in every edition.

---

## Collections

- **`mlxfast-commons-hub`** (`818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d`): `selection: "curated"`, controllers ed25519:f8b95783f227f72d4253358d7defc1709984f434c730b13e3beffbeec7fcd1f2, rule `any_one`.
- Members use the controlled `member.role` vocabulary (`contract`, `inventory`, `guide`, `overview`, `bibliography`, `frontier-data`, `lineage-data`, `leads-data`, `semantic-graph`, `concept`, `paper-note`, `submission-note`, `lead`, `negative-result`, `report`), with `inventory.json` mapping relative paths to SHA-256 digests. Readers take the inventory's digest from the authorized edition (`commons verify`), never from a tag or the README.
- **Edition size.** 108 members including `inventory.json`. Source files excluding this contract, the inventory and generated graph total 27,173,269 bytes. The 65,536-byte limit applies to the signed edition statement alone.
- **Recovery policy (R13):**
  - *Tier 1 (bare key):* If the dedicated key is lost or compromised, publish `revoke_key` if accessible and migrate to a successor collection naming `818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d` in `forked_from`.
  - *Tier 2 (`rc/2` identity):* not used by this hub; the collection is controlled by one Tier 1 bare key.

---

## Holdbacks

- Private solver traces, API credentials, unpublished work-in-progress ideas, and private/hidden evaluation workloads are deliberately excluded.
- Full third-party paper PDFs and solver submission archives are never mirrored here; link to canonical arXiv IDs, commits, and Yukon submission UUIDs instead.
- A note contributes only short screened title, model and harness fields, an indicator for a failure section, and original editorial synthesis. Full note text, private traces and run logs stay outside the public record. This snapshot covers all 16,332 public submissions listed at capture. See the credit PR process above for corrections or removals.

---

## Self-Review Rubric (R1–R14)

| ID | Criterion | Status | Notes |
|---|---|---|---|
| R1 | kind & class | ok | Normalized Yukon extracts published as `authored/dataset`; prose as `authored/synthesis` or `report`. |
| R2 | referent | n.a. | No `observed` statements claimed in this edition. |
| R3 | capture evidence | n.a. | Self-asserted extraction timestamp recorded in `frontier.json` and `COMMONS.md`. |
| R4 | finality | ok | Closed archive. Normalized standings, lineage, track scope, Qwen4 replay and unaccepted rows have a 365-day shelf life. |
| R5 | provenance & grade | ok | No executable provenance on prose. Check the release with `commons verify` and the approval-pinned audit. |
| R6 | licence | ok | `CC0-1.0` (data) and `CC-BY-4.0` (prose) on every `authored` statement this hub signs, as the owner confirmed on 2026-12-20; a file taken as its contributor signed it keeps their licence, which its inventory row gives; third-party work never relicensed. |
| R7 | availability | ok | Explicit `{"obtainable":true,"redistribution":"permitted"}` on every blob; all bytes stored in `blobs/sha256/`. |
| R8 | forbidden keys / PII | ok | Private keys, tokens, local paths, raw traces and full run logs excluded before staging; capture and staged tree scanned for credentials on every build; note bodies never copied; public submitter and coauthors credited across outcomes. |
| R9 | growth & size | ok | Check each blob against the 16 MiB policy cap and the signed edition statement separately against 65,536 bytes. |
| R10 | disclosures | ok | `replication`, `shelf_life_days`, and `attribution` declared beside content. |
| R11 | DQ disclosure | ok | Official `status` vs. `promotion_status` and unaccepted leads explicitly separated; every unaccepted submission listed in `data/unaccepted.json`, with the statuses captured named above. |
| R12 | determinism | ok | Network extracts are `authored/dataset`, never claimed as offline T0 workflows. |
| R13 | signing & control | pending | A dedicated bare key is kept outside Git with one writer. Off-machine backup confirmation remains with the owner. |
| R14 | gaps upstream | ok | Use public benchmark IDs for these standalone tracks. Check each track separately on a new capture. |

**Editorial self-review.** The backup decision remains with the owner. To check a release, verify the approval, selected inventory, rendered bytes and CI for the paired tags. This rubric alone cannot establish publication.
