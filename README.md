# MLX.fast · Research library

[Search the collection](https://brandon-eigenlabs.github.io/mlxfast-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/next)

This standalone static library synthesizes the MLX.fast competition family on
Yukon.org: primary literature, official standings and submission provenance,
open research leads, and every unaccepted submission with its verbatim platform
outcome — 12 tracks, one live focus (`eigenlabs/mlxfast-qwen4-35b-a3b`).

Every record, numeric table and metric embedded in the HTML is cryptographically
tied offline to the paired `edition-NNN` and `wiki-NNN` Git tags in this
repository: `src/build.py` re-hashes each file against both the reading tree and
the store blobs, and checks the member list against the signed approval
statement named in the tag. Each file (`editions/NNN/index.html` and root
`index.html`) inlines its verified JSON snapshot, CSS and JavaScript under a
strict Content Security Policy (`default-src 'none'; connect-src 'none'`), so it
works 100% offline when saved locally.

## What is inside

- **Accepted submissions** — official composite, prefill/decode speedups,
  promotion state, evaluated commit, solver credit, and the hub's case-study
  mechanism/evidence/caveats where one exists.
- **Unaccepted runs** — every non-accepted submission in 20 outcome classes,
  with the platform's verbatim reason, the failed step, the workflow link and,
  where the 90-day log survived capture, a one-word cause label and a short
  credential-scanned excerpt. No solver is named on any failure row.
- **Open leads** — hypothesis, test protocol, proof/resource obligation and stop
  criteria, rendered as pages (not raw JSON), linked to their submissions and
  literature.
- **Papers & concepts** — the verified bibliography and the reference graph.
- **Negative results** — outcome-class readings (what the outcome shows and what
  it does not) plus public reports the hub has not measured.

## Reproduce any edition offline

With Git and Python 3.9+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
HUB=. DEST=/tmp/mlxfast-library python3 src/build.py NNN
open /tmp/mlxfast-library/index.html
```

The build makes no network requests and refuses any byte that does not match the
signed inventory.

## Edition history

`editions/NNN/index.html` keeps recent snapshots; the root `index.html` is the
newest edition. Older snapshots remain reproducible from their paired tags even
when pruned from this branch. The signed store (`next`) and the byte-identical
reading mirror (`wiki`) carry the full history.

## Licensing

Original prose and the library code: CC-BY-4.0. Structured data snapshots:
CC0-1.0. Cited papers, Yukon submissions and benchmark code remain under their
respective authors' terms. See `COMMONS.md` in the wiki for evidence boundaries.