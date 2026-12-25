"""Create the standalone MLX.fast reader from a pair of already verified tags, without network access.

Usage: HUB=<store clone> DEST=<out dir> python3 build.py <edition-number>
Every byte inlined is hash-checked against BOTH the wiki-NNN reading tree and
the edition-NNN store blobs, and the member list is checked against the signed
approval statement named in the tag. Mirrors the sibling hubs' library build.
"""
import json, sys, os, re, hashlib, subprocess
from pathlib import Path

here = Path(__file__).resolve().parent
repo = Path(os.environ.get("HUB", here.parent.parent.parent / "mlxfast-commons-hub")).resolve()
cfg_path = here.parent / "config.json"
if cfg_path.exists():
    config = json.loads(cfg_path.read_text())
else:
    # standalone reproduction from a clone (src/build.py): fixed hub identity
    config = {"challenge_slug": "yukon/mlxfast", "owner": "brandon-eigenlabs",
              "repo_name": "mlxfast-commons-hub", "challenge_title": "MLX.fast",
              "live_focus_track": "eigenlabs/mlxfast-qwen4-35b-a3b"}
if not __debug__:
    raise SystemExit("Verification requires Python without optimization")
ed = int(sys.argv[1]); code = f"{ed:03}"
wiki = f"wiki-{code}"; store = "edition-" + code

def git(*args):
    return subprocess.check_output(["git", "-C", str(repo), *args])

def at(ref, file):
    return git("show", ref + ":" + file)

tag = git("cat-file", "-p", store).decode()
edition = re.search(r"\nEdition ([0-9a-f]{64})\n", tag)[1]
approval = re.search(r"\nApproval ([0-9a-f]{64})\n", tag)[1]
inv_tag = re.search(r"\nInventory sha256:([0-9a-f]{64})\n", tag)[1]
sig = [p for p in git("ls-tree", "-r", "--name-only", store).decode().splitlines()
       if p.endswith("/" + approval)]
assert len(sig) == 1, "approval statement must appear exactly once in the store tag"
j = json.loads(at(store, sig[0]))["body"]

inv_bytes = at(wiki, "inventory.json")
dig = "sha256:" + hashlib.sha256(inv_bytes).hexdigest()
assert dig == "sha256:" + inv_tag, "tag inventory digest mismatch"
inv = json.loads(inv_bytes)
files = {m["path"]: m["content"] for m in inv["files"]}
assert len(files) == len(inv["files"]), "duplicate inventory path"
files["inventory.json"] = dig
signed = j["contents"]["members"]
from collections import Counter
want = Counter((m["role"], m["content"]) for m in signed)
have = Counter((m["role"], m["content"]) for m in inv["files"])
have[("inventory", dig)] += 1
assert want == have, "signed member list differs from the inventory"
assert at(store, "blobs/sha256/" + dig[7:]) == inv_bytes, "inventory blob mismatch"

def verified_bytes(f):
    b = at(wiki, f)
    assert "sha256:" + hashlib.sha256(b).hexdigest() == files[f], "wiki hash mismatch: " + f
    assert at(store, "blobs/sha256/" + files[f][7:]) == b, "store blob mismatch: " + f
    return b

def get(f):
    return json.loads(verified_bytes(f))

frontier = get("data/frontier.json")
lineage = get("data/submissions.json")
leads = get("data/leads.json")
research = get("data/bibliography.json")
negatives = get("data/negatives.json")
unaccepted = get("data/unaccepted.json")
graph = get("data/semantic-graph.jsonld")["@graph"]

version = "2" if ed >= 16 else "1"
assert frontier["schema"] == "yukon-commons-frontier/" + version
assert lineage["schema"] == "yukon-commons-submissions/" + version
assert leads["schema"] == "yukon-commons-leads/1"
assert research["schema"] == "yukon-commons-bibliography/1"
assert negatives["schema"] == "yukon-commons-negatives/1"
assert unaccepted["schema"] == "yukon-commons-unaccepted/1"
assert frontier["challenge"] == config["challenge_slug"]

# concepts from the semantic graph: id from rc:path, neighbours via urn -> path
by_urn = {}
for n in graph:
    path = n.get("rc:path", "")
    if path:
        by_urn[n["@id"]] = path
topics = {}
for n in graph:
    if n.get("@type") != "skos:Concept":
        continue
    path = n.get("rc:path", "")
    cid = path.split("/")[-1][:-3]
    neighbors = []
    for rel in n.get("rc:relations", []):
        tpath = by_urn.get(rel.get("target"), "")
        if tpath.startswith("concepts/") and tpath != path:
            neighbors.append(tpath.split("/")[-1][:-3])
    meaning = n.get("skos:definition") or n.get("dct:description") or ""
    topics[cid] = dict(title=n.get("dct:title", cid), meaning=meaning,
                       neighbors=sorted(set(neighbors)))
assert all("concepts/" + cid + ".md" in files for cid in topics)
assert all("papers/" + p["id"] + ".md" in files for p in research["entries"])
assert all("leads/" + l["id"] + ".md" in files for l in leads["leads"])
assert all(e["page"] in files for e in negatives["negatives"])
assert len(set(s["submission_id"][:8] for s in frontier["accepted_submissions"])) == len(frontier["accepted_submissions"])
assert len(unaccepted["rows"]) == sum(c["rows"] for c in unaccepted["classes"])
assert all(r["outcome_class"] in {c["id"] for c in unaccepted["classes"]} for r in unaccepted["rows"])

scope = get("data/track-scope.json") if "data/track-scope.json" in files else None
replay = get("data/qwen4-replay.json") if "data/qwen4-replay.json" in files else None
if ed >= 15:
    credits = get("data/submission-credits.json")
    assert credits["schema"] == "yukon-commons-submission-credits/1"
    assert all(credits[k] == unaccepted[k] for k in ["challenge", "captured_at", "licence", "rights_notice"])
    credit_by_id = {r["submission_id"]: r for r in credits["rows"]}
    assert len(credit_by_id) == len(credits["rows"]) == len(unaccepted["rows"])
    assert set(credit_by_id) == {r["submission_id"] for r in unaccepted["rows"]}
    for row in unaccepted["rows"]:
        public = credit_by_id[row["submission_id"]]
        assert row["status"] == public["status"]
        assert set(public) == {"submission_id", "status", "submitted_by", "coauthors"}
        assert isinstance(public["coauthors"], list)
        handles = ([] if public["submitted_by"] is None else [public["submitted_by"]]) + public["coauthors"]
        assert all(isinstance(name, str) and re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9-]{0,38}", name) for name in handles)
        row.update(submitted_by=public["submitted_by"], coauthors=public["coauthors"])
    assert all(n["concepts"] and set(n["concepts"]) <= topics.keys() for n in lineage["nodes"])
    assert scope and replay and scope["schema"]=="mlxfast-track-scope/1" and replay["schema"]=="mlxfast-focus-replay/1"
    assert scope["captured_at"]==replay["captured_at"]==frontier["captured_at"]
    assert len(scope["tracks"])==len({t["id"] for t in scope["tracks"]})==12
    assert {s["id"]:s["name"] for s in scope["tracks"]}=={t["benchmark_id"]:t["name"] for t in frontier["tracks"]}
    assert all(re.fullmatch(r"https://github\.com/Layr-Labs/mlxfast[A-Za-z0-9_-]*",t["sourceUrl"]) for t in scope["tracks"])
    assert {s["id"] for s in replay["accepted"]}=={s["submission_id"] for s in frontier["accepted_submissions"] if s["track"]==config["live_focus_track"]}
    assert {s["id"] for s in replay["below_margin"]}=={s["submission_id"] for s in unaccepted["rows"] if s["track"]==config["live_focus_track"] and s["outcome_class"]=="below-margin"}
    assert len({s["short_id"] for s in unaccepted["rows"]})==len(unaccepted["rows"])
    if ed >= 16:
        pins = {r["id"]: r["sourceRef"] for r in scope["tracks"]}
        assert len(pins)==12 and all(t["source_ref"]==pins[t["benchmark_id"]] for t in frontier["tracks"])
        assert "evaluator_commit" not in frontier
        absent = {r["submission_id"] for r in scope["accepted_sources"] if r["attribution_http_status"]==404}
        assert len(absent)==len(scope["lineage_unavailable"])==2
        assert {r["id"] for r in scope["lineage_unavailable"] if r["verified_parents"] is None}==absent
        assert len(lineage["nodes"])==908 and all(n["verified_parents"]==[] and n["id"] not in absent for n in lineage["nodes"])
        displayed = {r["id"]:r for r in lineage["nodes"]+scope["lineage_unavailable"]}
        assert len(displayed)==910 and all(n["concepts"] and set(n["concepts"]) <= topics.keys() for n in displayed.values())
        assert set(displayed)=={r["submission_id"] for r in frontier["accepted_submissions"]}
    else:
        assert all(re.fullmatch("[0-9a-f]{40}",s["evaluated_commit"]) for s in frontier["accepted_submissions"])
    sources={r["submission_id"]:r for r in scope["accepted_sources"]}
    assert len(sources)==len(scope["accepted_sources"])==len(frontier["accepted_submissions"])
    for row in frontier["accepted_submissions"]:
        src=sources[row["submission_id"]]
        assert src["benchmark_id"]==row["benchmark_id"]
        if ed >= 16:
            other=displayed[row["submission_id"]]
            for key in ("track","benchmark_id","submission_commit","evaluated_commit","evaluation_source_ref","promoted_commit","promotion_status","metrics_exact"):
                assert other[key]==row[key]
            assert row["evaluated_commit"] is None and row["evaluation_source_ref"] is None
            assert row["promoted_commit"]==src["promoted"]
            assert row["submission_commit"]==(src["source"] if src["field"]=="submissionCommitSha" else None)
        else:
            assert src["source"]==row["evaluated_commit"]
        assert (row["promotion_status"]=="promoted")==bool(src["promoted"])==bool(src["promoted_at"])
        assert src["promotion_status"]==row["promotion_status"]
        assert src["official_score"]==row["metrics_exact"]["official_score"]
        assert isinstance(src["coauthors"], list)
        assert all(isinstance(name, str) and re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9-]{0,38}",name) for name in src["coauthors"])
        assert all(re.fullmatch("[0-9a-f]{40}",src[k]) for k in ("source","tree"))
        if src["promoted"]:
            assert all(re.fullmatch("[0-9a-f]{40}",src[k]) for k in ("promoted","promoted_tree"))
            assert (src["tree"]!=src["promoted_tree"])==(src["comparison"]=="different-tree")
    assert Counter(x["comparison"] for x in sources.values())=={"same-commit":663,"same-tree":220,"different-tree":2,"promotion-only":1,"no-promotion":24}
d = dict(
    replay=replay, scope=scope,
    edition=code, approval=approval, digest=edition, inventory=dig,
    snapshot=frontier["captured_at"],
    repo=config["owner"] + "/" + config["repo_name"],
    challenge_title=config["challenge_title"],
    live=config["live_focus_track"],
    tracks=frontier["tracks"],
    submissions=frontier["accepted_submissions"],
    nodes=lineage["nodes"]+(scope["lineage_unavailable"] if ed >= 16 else []),
    leads=leads["leads"],
    papers=research["entries"],
    negatives=negatives["negatives"],
    classes=unaccepted["classes"],
    rows=unaccepted["rows"],
    topics=topics,
    notes=[k[12:-3] for k in files if k.startswith("submissions/") and k.endswith(".md")],
)
packed = json.dumps(d, ensure_ascii=False, separators=(",", ":")).replace("&", r"\u0026").replace("<", r"\u003c").replace(">", r"\u003e")
template = (here / "index.tpl").read_text()
output = (template.replace("@@CODE@@", code)
          .replace("@@CSS@@", (here / "library.css").read_text())
          .replace("@@JS@@", (here / "library.js").read_text())
          .replace("@@JSON@@", packed))
assert not re.search(r"/(?:Users|home|private)/|PRIVATE KEY|YUKON_API_TOKEN|@@[A-Z]+@@", output)
target = Path(os.environ.get("DEST", here / "publish"))
target.mkdir(parents=True, exist_ok=True)
(target / "index.html").write_text(output, encoding="utf-8")
print(code, len(output.encode()), "bytes",
      len(d["submissions"]), "accepted", len(d["rows"]), "unaccepted", len(topics), "concepts")