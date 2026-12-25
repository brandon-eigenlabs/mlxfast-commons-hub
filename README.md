# MLX.fast · Research library

[Search the collection](https://brandon-eigenlabs.github.io/mlxfast-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/next)

Ten tracks closed and two failed without entries. Start with the [Qwen4 submission walkthrough](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/blob/wiki-016/overview/06-submission-analysis.md) for the final promotion, then try a near miss. The reader for edition 016 includes the three published timing pairs for each of 140 accepted Qwen4 submissions and reconstructed references for 167 margin rejections.

## Reading the evidence

The reader includes all 910 accepted records. The [frontier](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/blob/wiki-016/data/frontier.json) leaves the evaluated revision empty when Yukon did not supply it. [Source locators](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/blob/wiki-016/data/track-scope.json) show which Git object was checked. Two acceptance records have unavailable attribution. Both remain visible. Treat their parentage as unknown.

- **Submissions** link to the source repository for their own track. Check both the official result and the promotion state. On Qwen4 a submitted commit and its promoted counterpart can differ while producing the same tree. Two other tracks contain a promotion with changed files. The reader marks both exceptions and distinguishes a submission branch or promotion-only link from a submitted revision.
- **Promotion gains** compare consecutive completed promotions in finish order on the same track. **Rejection margins** use the last promotion completed strictly before score publication. See the [worked example](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/blob/wiki-016/overview/06-submission-analysis.md#3-choose-the-right-comparison). Only Yukon can establish its internal decision state.
- **Negative results** separate measured rejections from setup failures, cancellations and other outcomes. An exit label describes the matched public step. It cannot establish why the run failed. Missing evidence stays unknown.
- **Research leads** include a hypothesis, a test, resource assumptions and a stopping rule. Check the benchmark contract again before reusing an idea.

## Rebuild a reader

First verify the paired store and wiki tags with the [store instructions](https://github.com/brandon-eigenlabs/mlxfast-commons-hub/tree/next#offline-verification). The tags locate an edition. Verify the signed authority independently. The HTML, interface code and computed displays are reading aids outside the signed collection.

In a trusted checkout of the matching reader source, with all three tags available, run the following example for 016. Use Python 3.11 or later with assertions enabled.

```sh
git switch --detach reader-016
HUB=. DEST=../mlxfast-reader-016 python3 src/build.py 016
```

Open `../mlxfast-reader-016/index.html` locally. Its embedded data, styles and scripts work offline. External links need a connection. The builder checks the selected inventory and hashes the embedded source datasets against the tagged store and wiki bytes. It relies on the prior signature and authorization checks.

The site retains twelve recent snapshots. Older snapshots remain available in their corresponding reader tags. To reproduce an older interface use the code on that reader tag, with its paired store and wiki tags.

## Licensing

Original prose and the library code: CC-BY-4.0. Structured data snapshots:
CC0-1.0. Cited papers, Yukon submissions and benchmark code remain under their
respective authors' terms. See `COMMONS.md` in the wiki for evidence boundaries.
