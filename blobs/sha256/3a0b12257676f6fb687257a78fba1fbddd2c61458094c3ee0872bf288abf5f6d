# COMMONS.md: MLX.fast (`yukon/mlxfast`)

- **Owner:** brandon-eigenlabs · **Last reviewed:** 2026-12-23
- **Target hub:** `brandon-eigenlabs/mlxfast-commons-hub` (`rc-store/1`) · **Audience:** public
- **Signs as:** ed25519:f8b95783f227f72d4253358d7defc1709984f434c730b13e3beffbeec7fcd1f2 *(Tier 1 bare Ed25519 key, one key per hub/audience; private keys live strictly outside Git)*
- **Collection(s):** `mlxfast-commons-hub` (genesis `818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d`) · **Controllers:** ed25519:f8b95783f227f72d4253358d7defc1709984f434c730b13e3beffbeec7fcd1f2, rule `any_one`
- **Source benchmark:** the MLX.fast family on Yukon — 12 benchmark tracks whose engine repositories are `Layr-Labs/mlxfast*`; live focus `eigenlabs/mlxfast-qwen4-35b-a3b` · https://github.com/Layr-Labs/mlxfast-qwen4-35b-a3b-engine (evaluator commit `a2513a54b3939fa8b4938955ab0967cb6f86045b`)
- **Plan / rationale:** [overview/00-contract-and-thresholds.md](overview/00-contract-and-thresholds.md)
- **Licence decision:** prose `CC-BY-4.0`, data `CC0-1.0`, redistribution `permitted`, confirmed by the hub owner (brandon-eigenlabs) on 2026-12-20
- **Timestamp anchors:** stamped with `commons anchor stamp` after each edition is signed, to the calendars `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org` and `https://finney.calendar.eternitywall.com`, and upgraded hours later with `commons anchor upgrade` against the same list (`yukon-hub-guide`, `docs/03-hub-standard.md` §7.4). A pending proof is a calendar's promise; readers check an upgraded proof against Bitcoin headers they sync themselves
- **Tool:** `commons` at `9acf9885ec22147fa160745b83bc6400daf23ac4` (the commit `hub-check.yml` pins)

**Scope note.** MLX.fast is a benchmark *family*, not a Yukon challenge entity: every family track has `challengeId: null`, and neither `/api/challenges` nor `/api/challenge-pages` carries an mlx.fast object. This hub uses the family identifier `yukon/mlxfast` as the `challenge` field in every data file, and every row carries its own `track`. The family rule is mechanical: a benchmark belongs to it when its `sourceUrl` starts with `https://github.com/Layr-Labs/mlxfast`. Tracks outside that rule (e.g. the `cudafast` CUDA tracks) are out of scope.

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature):

```markdown
- **Commons Hub:** [brandon-eigenlabs/mlxfast-commons-hub](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-012) (pinned wiki tag: `wiki-012`, paired store tag: `edition-012`, collection ID: `818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d`)
```

A citation is not a Yukon dependency: prior Yukon submissions that a submission reuses are declared in its `--dependencies-file`. The Yukon hub guide has a fuller [collaborator template](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/templates/collaborator/submission-note-hub-section.md.tmpl), and explains [how to use a hub and contribute back](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md).

## Contribute back

To report a dead end you measured, a lead you tested, why a run failed, or a correction, [open an issue](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/issues/new/choose). No key is needed. The [**Contribute back** section of the hub's `README.md`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/blob/next/README.md#contribute-back) is kept current. It covers what already reaches the hub at each capture, the licence asked for issue text, signed data pull requests, how soon the curator replies, and how a contribution is credited.

**Taken into this edition:** none

---

## Evidence Boundaries

| Published bytes | How produced | What is missing / non-claims |
|---|---|---|
| `data/bibliography.json`, `bibliography.bib`, `bibliography.csl.json` | Primary-source verification of arXiv ePrint IDs against `export.arxiv.org` and of the engine commit against the benchmark listing | Unsurveyed works and full third-party paper texts; original rights remain with authors |
| `data/frontier.json` | Normalized editorial snapshot of Yukon's public HTTP API (`/api/benchmarks`, `/api/benchmarks/<id>/submissions`, `/api/submissions/<id>/attribution`) via `work/tools/capture.py` at `2026-12-23T10:07:22Z`. The `yukon` CLI resolves benchmarks through challenge entities and 404s on these challenge-less tracks, so the capture reads the same public data over HTTPS | Not raw HTTP wire captures (`authored/dataset`, not `observed/exact-bytes`); the open leaderboard advances after capture |
| `data/submissions.json` | Provenance DAG combining attribution edges that Yukon accepted (`verified_parents`) with editorial notes (`editorial_related`). At capture, Yukon's attribution endpoints return **zero accepted edges** on every family track, so every `verified_parents` list is empty; declared dependencies in submission attributions are unverified claims and are not listed as parents | Does not list a dependency that is only declared as a parent; does not replay every submission locally; `status` and `promotion_status` are kept separate |
| `data/leads.json`, `leads/*.md` | Curated hypotheses, proof obligations, and the limits found inside open leads | Leads are testable proposals, never official scores |
| `data/unaccepted.json` | Every submission on the hub's tracks that Yukon did not accept, from the public HTTP API at `2026-12-23T10:07:22Z` (statuses captured: cancelled, failed, rejected, validating), each in one outcome class by its status and the form of its reason | Unaccepted runs carry no official validation; a failed run is no verdict on its approach until its cause is known |
| `data/negatives.json`, `negatives/README.md`, `negatives/*.md` | The register and pages of every negative result the hub states or links: its own measured dead ends, the limits inside open leads, negative results reported in public (linked with the hub's own labels, not measured), one page per outcome class with a decided row | An outcome page is `refuted-negative` only where every row carries an official value and the platform's outcome settles its claim, and then for that claim only; a cause the platform does not state is marked "probably" |
| `data/semantic-graph.jsonld`, `concepts/*.md`, `papers/*.md`, `submissions/*.md` | Human/AI-assisted synthesis with portable `urn:rc:sha256:` identifiers | Graph edges express editorial structure, not automated entailment or credit adjudication |

---

## Datasets

### `bibliography` (`data/bibliography.json`, `bibliography.bib`, `bibliography.csl.json`)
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
| Growth · size | Immutable snapshots linked by `supersedes` across editions; `< 200 KiB` |
| Known DQ issues / errata | All ten arXiv entries are preprints; venue is recorded as "arXiv preprint" rather than a proceedings year |
| Status | ready |

### `frontier-and-lineage` (`data/frontier.json`, `data/submissions.json`)
| Field | Value |
|---|---|
| Path(s) · writer | `data/frontier.json`, `data/submissions.json` · normalized read-only extract from Yukon's public HTTP API at `2026-12-23T10:07:22Z` |
| Statement kind | `authored` (`type: "dataset"`, per R1 because multi-endpoint normalized extracts are transformations rather than exact raw bytes) |
| Provenance (authored) | Extracted over HTTPS from `api.yukon.org`; no offline rerunnable workflow claim (per R12) |
| Replication | `protocol` (re-querying Yukon later reflects newly accepted submissions; previously accepted UUIDs and evaluated commits remain immutable) |
| Sampling | Exhaustive capture of visible public submissions across all 12 family tracks as of `2026-12-23T10:07:22Z` |
| Shelf life | `7` days while the open track is open (`365` days once closed) |
| Licence | `CC0-1.0` (factual standings and provenance metadata; solver code/notes retain authors' terms) |
| Availability | `{"redistribution":"permitted","obtainable":true}` |
| Forbidden keys / PII | All API keys, bearer tokens, private traces, and local filesystem paths stripped before staging |
| Growth · size | Immutable snapshot per edition linked via `supersedes`; exact metrics serialized as decimal strings |
| Known DQ issues / errata | Explicitly distinguishes `status` from `promotion_status`. Two accepted gemma4-26b-a4b rows carry no commit in any API field; their `evaluated_commit` is the head of their `submissions/<uuid>` branch on the engine repo at capture, labelled as branch-derived in the node's caveats. Accepted rows are ranked by `officialScore`, never by the solver-visible `score` field |
| Status | ready |

### `negative-results` (`data/unaccepted.json`, `data/negatives.json`)
| Field | Value |
|---|---|
| Path(s) · writer | `data/unaccepted.json` (normalized read-only extract at `2026-12-23T10:07:22Z`, one row per line), `data/negatives.json` (curated register) |
| Statement kind | `authored` (`type: "dataset"`) |
| Provenance (authored) | Extracted over HTTPS from `api.yukon.org` and curated; no offline rerunnable workflow claim (per R12) |
| Replication | `protocol` for `data/unaccepted.json` (Yukon decides `validating` and `review` rows later); not declared for the register, like `data/leads.json` |
| Sampling | Every unaccepted submission on the hub's tracks visible at `2026-12-23T10:07:22Z`, all statuses |
| Shelf life | `data/unaccepted.json`: `7` days while the open track is open (`365` days once closed) |
| Licence | `CC0-1.0` (factual outcomes; solver code and notes retain their authors' terms and are linked, not copied) |
| Availability | `{"redistribution":"permitted","obtainable":true}` |
| Forbidden keys / PII | Only structured fields, a note's title, `Model:` and `Harness:` lines, short and scanned for credentials, and whether its headings name a section about failure; never a note's body or a discussion's text or title; run-log excerpts of the failing step only, scanned for credentials, with paths taken out. No names on these rows: each links to its submission on the platform, which shows who made it, or gives the plain ID |
| Growth · size | Immutable snapshot per edition linked via `supersedes`; one page per outcome class that holds a decided row, never one per submission |
| Known DQ issues / errata | Outcome classes come from the form of `rejectionReason`, since Yukon has no structured failure field. Run logs read at capture on 2026-12-23T10:07:22Z, while the host kept them (GitHub Actions retains run logs for 90 days): a failed row carries a one-word `failure_label` and a short, credential-scanned `failure_excerpt` of its failing step, and `run_logs_source` says what was read; 2574 failed rows whose logs had expired or could not be read carry no verdict. The full logs are kept privately with the capture copies and are not published |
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
- **Edition size:** 103 members, about 23,123,534 of the 65,536 signed bytes one edition statement may use.
- **Recovery policy (R13):**
  - *Tier 1 (bare key):* If the dedicated key is lost or compromised, publish `revoke_key` if accessible and migrate to a successor collection naming `818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d` in `forked_from`.
  - *Tier 2 (`rc/2` identity):* not used by this hub; the collection is controlled by one Tier 1 bare key.

---

## Holdbacks

- Private solver traces, API credentials, unpublished work-in-progress ideas, and private/hidden evaluation workloads are deliberately excluded.
- Full third-party paper PDFs and solver submission archives are never mirrored here; link to canonical arXiv IDs, commits, and Yukon submission UUIDs instead.
- Submission notes and discussions are linked, never copied: from a note only its title, `Model:` and `Harness:` lines, short and scanned for credentials on every build, and whether it has a section about failure; a field with a credential hit is left out. A discussion that reports a negative result is linked with a label the hub wrote. Every captured row is listed, whoever made it, and none is withheld on request.

---

## Self-Review Rubric (R1–R14)

| ID | Criterion | Status | Notes |
|---|---|---|---|
| R1 | kind & class | ok | Normalized Yukon extracts published as `authored/dataset`; prose as `authored/synthesis` or `report`. |
| R2 | referent | n.a. | No `observed` statements claimed in this edition. |
| R3 | capture evidence | n.a. | Self-asserted extraction timestamp recorded in `frontier.json` and `COMMONS.md`. |
| R4 | finality | ok | Competition standings explicitly dated and given 7-day shelf life while the open track is open. |
| R5 | provenance & grade | ok | No fake executable `provenance` on prose; `commons verify` exits `0`. |
| R6 | licence | ok | `CC0-1.0` (data) and `CC-BY-4.0` (prose) on every `authored` statement this hub signs, as the owner confirmed on 2026-12-20; a file taken as its contributor signed it keeps their licence, which its inventory row gives; third-party work never relicensed. |
| R7 | availability | ok | Explicit `{"obtainable":true,"redistribution":"permitted"}` on every blob; all bytes stored in `blobs/sha256/`. |
| R8 | forbidden keys / PII | ok | Private keys, tokens, local paths, raw traces and full run logs excluded before staging; capture and staged tree scanned for credentials on every build; note bodies never copied; no solver named on a failure row. |
| R9 | growth & size | ok | Atomic 1-file-per-entity layout; all blobs well under `hub-policy.json` 16 MiB cap; edition statement within the 65,536-byte limit (see Collections). |
| R10 | disclosures | ok | `replication`, `shelf_life_days`, and `attribution` declared beside content. |
| R11 | DQ disclosure | ok | Official `status` vs. `promotion_status` and unaccepted leads explicitly separated; every unaccepted submission listed in `data/unaccepted.json`, with the statuses captured named above. |
| R12 | determinism | ok | Network extracts are `authored/dataset`, never claimed as offline T0 workflows. |
| R13 | signing & control | pending | Dedicated bare key per hub outside Git (`~/.commons-keys/mlxfast-hub.key`); one writer per key; recovery policy stated above. The off-machine backup of the bare key is an owner action, tracked in `work/HANDOFF.md` and not yet confirmed. |
| R14 | gaps upstream | ok | The `yukon` CLI cannot resolve challenge-less benchmarks (404); the capture reads the same public data over HTTPS and this boundary is documented, not silently worked around. |

**Verdict:** ready (R13's off-machine backup is a disclosed pending owner action, not an edition defect)