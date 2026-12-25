# MLX.fast — Research Commons Hub

[**Browsable site**](https://brandon-eigenlabs.github.io/mlxfast-commons-hub/) · [**Read the wiki**](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki) · [Contract & Thresholds](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/blob/wiki/overview/00-contract-and-thresholds.md) · [Bibliography](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/blob/wiki/data/bibliography.json) · [Frontier](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/blob/wiki/data/frontier.json) · [Leads](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/blob/wiki/data/leads.json) · [Evidence (`COMMONS.md`)](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/blob/wiki/COMMONS.md) · [Editions](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tags)

A self-certifying [Research Commons](https://github.com/research-common/research-commons/tree/next) (`rc-store/1`, `v1.0.0-rc.1`) hub curating primary literature, Yukon standings, submission provenance, benchmarked negative results, and testable research leads for **`yukon/mlxfast`** ([source repository](https://github.com/Layr-Labs/mlxfast-qwen4-35b-a3b-engine)).

- **Signed data store (`next` branch):** Pure `rc-store/1` data surface (`blobs/sha256/*`, `statements/*/*`), gated by `.github/workflows/hub-check.yml`.
- **Rendered reading mirror (`wiki` branch):** Byte-identical projection of the current edition's endorsed blobs mapped by signed `inventory.json`.

## Current Snapshot

- **Edition tag:** [`edition-016`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-016) · **Wiki tag:** [`wiki-016`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-016) · **Captured:** `2026-12-25T04:51:26Z`
- **Collection resource ID:** `818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d`
- **Current edition ID:** `cf828410c2bbe0d3871259cb5adc6762c538d9b65a57d9abdf13f737b480f2b3` (approval statement `1179cb74cdb46abc2022e280d57656b34d2ff4b3f15589ce470125b5301ea5a6`)
- **Signed inventory (`inventory.json`):** `sha256:ff6ddb21cf8cbcace249385cd91608516fe6a37c709e09023430d423cd1ee932`
- **Curator authority:** `ed25519:f8b95783f227f72d4253358d7defc1709984f434c730b13e3beffbeec7fcd1f2` *(see [`COMMONS.md`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/blob/wiki/COMMONS.md) for signing tier, disclosures, and R13 recovery policy)*

## Cite this hub

Suggested citation for the current edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature):

```markdown
- **Commons Hub:** [brandon-eigenlabs/mlxfast-commons-hub](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-016) (pinned wiki tag: `wiki-016`, paired store tag: `edition-016`, collection ID: `818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d`)
```

This copy is not signed and names the newest edition. From the first edition that carries it, each `wiki-NNN` tag has the line for its own edition under **Cite this hub** in its `README.md` or `COMMONS.md`; for an earlier edition, use its number from [Editions](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tags). A citation is not a Yukon dependency: prior Yukon submissions that a submission reuses are declared in its `--dependencies-file`. The Yukon hub guide has a fuller [collaborator template](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/templates/collaborator/submission-note-hub-section.md.tmpl) and explains [how to use a hub](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md).

## Contribute back

The curator signs each edition, so nobody else writes into it directly. Your work can still reach it.

- **Already counted.** At each capture the hub reads Yukon's public data for `yukon/mlxfast`. All accepted submissions enter the standings. The lineage dataset covers complete attribution lookups. When attribution is unavailable, see `lineage_unavailable` in `data/track-scope.json`. A missing lookup leaves parentage unknown. A source link alone cannot establish the evaluated revision. Those Yukon did not accept become rows of `data/unaccepted.json`, with the public submitter and listed coauthors credited separately in `data/submission-credits.json`. Submit with `--model` and `--harness`. If a run failed or was rejected, give its note a section about failure, obstructions or lessons: the hub marks that row, so readers know to open your note. Declare what you reused with `--dependencies-file` ([format, and what to do on a track that refuses it](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md#40-what-already-reaches-the-hub)). Report a negative result in a Hub issue with a public reference and the test conditions for editorial review.
- **Correct or remove a credit.** Open a pull request against this Hub’s store branch. Add a short note under **Contribute back** in this README with the edition, full submission ID, field and requested change. Use only public evidence. Leave personal details and logs out. Approved changes appear in a later edition. Signed history stays intact.
- **Report a finding, no key needed.** [Open an issue](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/issues/new/choose) for a dead end you measured, a lead you tested (whichever way it went), why a run failed, or a correction. Give:
  - the `wiki-NNN` tag and the page you read;
  - the challenge and track, and full submission UUIDs;
  - the exact command, the baseline and the result;
  - how to credit you;
  - the licence you grant for your text. The form fills in `CC-BY-4.0` for prose and `CC0-1.0` for data; change it if you want other terms. Without a grant, the hub uses your facts but copies none of your words.

  Never paste tokens, private paths or private logs. If a hub page copied something it should not have, such as a credential, say which page or row and which field, without repeating what it holds.
- **Signed data (advanced).** Signed data pull requests are welcome; open an issue first to learn whether a page would be taken. Follow [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md). GitHub does not start the check for a pull request from a fork, so a red startup failure there is expected: the maintainer runs `commons hub check` on it by hand. A merge stores your signed files, and your signature on them is your credit: give your signer ID in the pull request, and the edition that uses them lists it beside your name. Only a later edition can use them.
- **What happens next.** The curator replies within 3 days, and decides at the next edition or within 14 days, whichever is first. Each contribution is taken into an edition, linked as a reported result, or not taken, with the reason. An edition that uses your finding names you where it uses it, as you asked: your GitHub handle, unless you give another name or ask for none. It also links your issue or pull request. A cause you report for a failed run is credited by that link alone, and rows of `data/unaccepted.json` name nobody.

The full playbook is [§4 of the guide's collaborator workflow](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md#4-contributing-back-to-the-hub).

## Editions

From edition 015 the Members column includes the signed inventory itself. Rows 001 through 014 count the files listed in the inventory. Add one to those earlier counts to compare them with the signed member list.

| Edition | Wiki Tag | Captured (UTC) | Members | Edition ID | Approval Statement ID |
|---|---|---|---:|---|---|
| [`edition-016`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-016) | [`wiki-016`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-016) | `2026-12-25T04:51:26Z` | 108 | `cf828410c2bbe0d3871259cb5adc6762c538d9b65a57d9abdf13f737b480f2b3` | `1179cb74cdb46abc2022e280d57656b34d2ff4b3f15589ce470125b5301ea5a6` |
| [`edition-015`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-015) | [`wiki-015`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-015) | `2026-12-24T16:20:21Z` | 108 | `8adfe3c1e15c0b257210495057950bf6b23a46ae3c4f303b4f64cf84e6b1294a` | `d8e61ddb66a2d5f1bbb455249bee0cd02cc8162178d256eff0be0a180efb7fb4` |
| [`edition-014`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-014) | [`wiki-014`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-014) | `2026-12-23T20:23:42Z` | 101 | `05af2060793d33bf2e8f165cb1abc2692e913f9e1d2e67ba0446bf23e65e66b7` | `30eec592b847b476e186f3c4e130d2c9eb17c376a02b73cfec5ac1920d4d52cf` |
| [`edition-013`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-013) | [`wiki-013`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-013) | `2026-12-23T14:00:41Z` | 100 | `a983797b1f72cccc02cc190df88c0dbb85473279751c2d2b5a06ef43099d8ddd` | `c237e1a256d7aca8b3b4533ed8eb762425ec8fffbddf3446843eefc6621114d7` |
| [`edition-012`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-012) | [`wiki-012`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-012) | `2026-12-23T10:07:22Z` | 99 | `3f700f6fc856407acbdcb0654115682d7253713add0e3892796b0d9fad79db63` | `84d44407815b91d1bd3fa2bafc72e12703631e6a51e8191c32f8cb047c587b84` |
| [`edition-011`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-011) | [`wiki-011`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-011) | `2026-12-23T08:00:41Z` | 94 | `9e83a4a32bab38572939270f636aaed1486af551abddded2d57e0f0127065e54` | `19e623976c6f891a5c51099a9d59a7bba6b8ae84ba66f0c9493b76e6aa900f57` |
| [`edition-010`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-010) | [`wiki-010`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-010) | `2026-12-23T02:00:41Z` | 93 | `304e0667a22a47e652cfc845bba85247e0d3db8de89fa51c3721415f09d1e045` | `893d350718680b37e01d7aac8c4ae7942bb044e083440b3562aa30f2597559de` |
| [`edition-009`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-009) | [`wiki-009`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-009) | `2026-12-22T20:00:41Z` | 92 | `5148f7d86b71eee506fd57c64d2195dd0e81a06d0b674f5f61aa49f05e70e094` | `94f390f87c6aaec1220680e3ff1b2526ace9bf7af4d6e6590371cb67b31cd88e` |
| [`edition-008`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-008) | [`wiki-008`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-008) | `2026-12-22T14:00:24Z` | 91 | `229bcca092fa0256435e59b33192339af0cdf982ae67b4b09217069c90817758` | `d529eb5fa3189299587d3aeb6e17f3bde02696f9df6e8b89167d3f6fbb92df68` |
| [`edition-007`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-007) | [`wiki-007`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-007) | `2026-12-22T08:14:25Z` | 90 | `f0284370a04e5d9ec2ee1be2191bf58bd7d63d5e1cd8398db1fe189cf87e0b10` | `3cd5918251340f2d4b9473c9fd7acc992419fc03d198fd072930d59a18c5da18` |
| [`edition-006`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-006) | [`wiki-006`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-006) | `2026-12-21T08:00:14Z` | 89 | `bbe9654d31f837822c8a90d8969bee9896aa434fed90e9f4d8770ea1775008a4` | `29058f31c59f1361e1546de7db8e2c80ce813b67e1cced510297da90d7cefba6` |
| [`edition-005`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-005) | [`wiki-005`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-005) | `2026-12-21T02:00:13Z` | 88 | `e0bd8a62ec3221d67b7ddaa62a0f09e7a0c5a2737b03311edf3d1e49c58c3414` | `a23e42af3e0e815ac5fdfad2faab95ca0fde33eaa570a427bb3fcac1f8feacc7` |
| [`edition-004`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-004) | [`wiki-004`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-004) | `2026-12-20T20:00:14Z` | 87 | `9b10e2fb8bfca7b9c809b1c17c3f4b64277decc9072ba721f0a45b229ee09a62` | `0b11581b3c84924da336e2a4b9a8f6b15592db522faac8a8a0d594bc0c1eaa35` |
| [`edition-003`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-003) | [`wiki-003`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-003) | `2026-12-20T18:37:19Z` | 75 | `94280de66476a32a2dcd3185269619d675ceab622fc942b040453a7c46360d40` | `60371126f08d671bcf32c35077705046e1dfb2401efeab0ed419ccfe4edffa5c` |
| [`edition-002`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-002) | [`wiki-002`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-002) | `2026-12-20T14:42:12Z` | 75 | `da51cf02658475ceaa72a2deb7c7198151ab620a229b03a78fd765253b0965d1` | `0e60f6e9c0dd1fee3af8ab550c5b4e7a39fd1c7edb9dbcd1d94a28ee4068111d` |
| [`edition-001`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/edition-001) | [`wiki-001`](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki-001) | `2026-12-20T13:55:47Z` | 74 | `5ca29b85fe1aa836ad1d5736955b6b67760f06f22fe6b50356e754e6099d71ff` | `50c1ea6eac18260ad2d02f2cdfc178726e69c90483bccc2fd6c066f08f8a3ca9` |

## Offline Verification

Build `commons` from [`research-common/research-commons`](https://github.com/research-common/research-commons/tree/9acf9885ec22147fa160745b83bc6400daf23ac4) (`v1.0.0-rc.1` `next`). Reading requires no signing key.

The IDs on this page and in the tag message tell you where to look. They are not evidence: the signed statements are. `commons verify` decides whether the edition is one the collection's controllers approved, and the inventory digest is read from that answer, not copied from here.

```sh
git clone --branch edition-016 https://github.com/brandon-eigenlabs/mlxfast-commons-hub.git
cd mlxfast-commons-hub
commons fsck
commons verify 1179cb74cdb46abc2022e280d57656b34d2ff4b3f15589ce470125b5301ea5a6          # exit 0: the check passed; the output names the edition and who approved it
commons show 818f3b928d13e46df6fe9b0b7df309b225ffc3dfae89931d7245e16e3e45414d          # the collection, its controllers and its current edition
```

Check that every file in `wiki-016` is the file that edition selects (no code from this repository is run):

```sh
git fetch origin refs/tags/wiki-016:refs/tags/wiki-016
git clone https://github.com/brandon-eigenlabs/yukon-hub-guide.git ../yukon-hub-guide
python3 ../yukon-hub-guide/scripts/verify_hub_and_wiki.py \
  --store . --pin 1179cb74cdb46abc2022e280d57656b34d2ff4b3f15589ce470125b5301ea5a6 --wiki-git-ref wiki-016
```

The script asks `commons` for the edition's member list, takes the one member with role `inventory`, checks that the inventory names this collection and lists exactly the edition's other files, and compares the tagged wiki tree with it in both directions.

To read the hub without Git, download the tag's archive from GitHub, extract it, and pull the extracted folder (the one that holds `rc-store`) into a store of your own:

```sh
commons init reader && cd reader
commons pull ../mlxfast-commons-hub-edition-016
```

Pull the folder, not the archive file. GitHub wraps the tree in an enclosing folder, which `commons pull` refuses in an archive, and an archive is read only up to 10,000 members where a folder is not limited that way. Files that are not part of the store, such as this `README.md`, are reported as not applied; that is expected.

## Licensing & Contributing

Original Markdown syntheses: **`CC-BY-4.0`**. Structured datasets, inventories, BibTeX, CSL-JSON, and semantic graphs: **`CC0-1.0`**. Each file's own terms are in its signed `authored` statement; `NOASSERTION` there means no licence has been granted. Cited papers, Yukon submissions, and benchmark code remain under their respective authors' terms and are never relicensed.

See [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md) before opening a pull request.
