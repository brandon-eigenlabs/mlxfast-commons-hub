(() => {
'use strict';
const el = id => document.getElementById(id);
const data = JSON.parse(el('data').textContent);
const code = data.edition;
const gh = 'https://github.com/' + data.repo;
const wiki = gh + '/blob/wiki-' + code + '/';
const yukonSub = id => 'https://api.yukon.org/api/submissions/' + id;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = (url, label) => {
  if (typeof url !== 'string' || !/^(?:https:\/\/[^/\s\\]+(?:[/?#][^\s\\]*)?|#[^\s\\]+)$/.test(url)) return esc(label) + ' (link unavailable)';
  return '<a href="' + esc(url) + '">' + esc(label) + '</a>';
};
const short = id => String(id).slice(0, 8);
const fmt = n => Number(n).toLocaleString('en-US');
const x = n => n == null || n === '' ? '—' : Number(n).toFixed(3) + '×';
const score = n => n == null ? '—' : Number(n).toFixed(6);
const day = t => t ? String(t).slice(0, 10) : '—';
const stamp = t => t ? String(t).slice(0, 16).replace('T', ' ') : '—';
const norm = t => String(t ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const trackTail = t => String(t).split('/').pop();

const sources = new Map((data.scope?.tracks || []).map(t => [t.name,t]));
const sourceRecords = new Map((data.scope?.accepted_sources || []).map(s => [s.submission_id,s]));
const replay = new Map((data.replay?.accepted || []).map(r => [r.id,r]));
const margins = new Map((data.replay?.below_margin || []).map(r => [r.id,r]));
const archives = data.scope && data.scope.tracks.every(t => t.status === 'closed' || t.status === 'failed');
const promotedAt = row => replay.get(row.submission_id)?.promoted_at || row.created_at;
const nodes = new Map(data.nodes.map(n => [n.id, n]));
const classes = new Map(data.classes.map(c => [c.id, c]));
const rowsByClass = new Map();
for (const r of data.rows) {
  if (!rowsByClass.has(r.outcome_class)) rowsByClass.set(r.outcome_class, []);
  rowsByClass.get(r.outcome_class).push(r);
}
const rowByShort = new Map(data.rows.map(r => [r.short_id, r]));

const index = new Map();
const record = (kind, id, fields, sub) => {
  const r = Object.assign({kind, id, key: kind + '/' + id, sub}, fields);
  index.set(r.key, r);
  return r;
};
for (const p of data.papers) {
  const ids = p.identifiers || {};
  record('p', p.id, {
    title: p.title, authors: p.authors || [], year: p.year, venue: p.venue,
    url: ids.url || (ids.arxiv ? 'https://arxiv.org/abs/' + ids.arxiv : ''),
    arxiv: ids.arxiv || '', concepts: p.concepts || [], relevance: p.relevance,
    limitations: p.limitations, locators: p.locators || [], transfer: p.transfer_status
  }, 'Paper');
}
for (const l of data.leads) {
  record('q', l.id, {
    title: l.title, state: l.state, hypothesis: l.hypothesis, test: l.test_protocol,
    obligation: l.proof_or_resource_obligation, stop: l.stop_criteria,
    concepts: l.concepts || [], subs: l.submissions || [], papers: l.cites || []
  }, l.state);
}
for (const [cid, t] of Object.entries(data.topics)) {
  record('c', cid, {title: t.title, meaning: t.meaning, neighbors: t.neighbors || []}, 'Concept');
}
for (const s of data.submissions) {
  const n = nodes.get(s.submission_id) || {};
  const m = s.metrics_exact || {};
  record('s', short(s.submission_id), {
    title: n.title || 'Submission ' + short(s.submission_id),
    sid: s.submission_id, track: s.track, promotion: s.promotion_status,
    official: (s.metrics_float64 || {}).official_score, date: s.created_at,
    evaluated: s.evaluated_at, missingEvaluation: s.evaluated_commit === null, commit: sourceRecords.get(s.submission_id)?.source || s.evaluated_commit, solver: s.solver,
    coauthors: sourceRecords.get(s.submission_id)?.coauthors || [],
    model: s.model || n.model, harness: s.harness || n.harness,
    prefill: m.prefill_speedup, decode: m.decode_speedup, spec: m.effective_spec_mode,
    concepts: n.concepts || [], node: n, metrics: m
  }, trackTail(s.track) + ' · ' + score((s.metrics_float64 || {}).official_score));
}
for (const e of data.negatives) {
  record('n', e.id, {
    title: e.title, nkind: e.kind, claim: e.claim_ruled_out, revisit: e.revisit_if,
    outcome_class: e.outcome_class, nrows: e.rows, leads: e.leads || [],
    papers: e.cites || [], subs: e.submissions || [], url: e.url, page: e.page,
    status: e.status
  }, e.kind === 'outcome-class' ? fmt(e.rows) + ' runs' : 'reported');
}
const records = Array.from(index.values());
const bySub = id => index.get('s/' + short(id));
const tname = id => (data.topics[id] || {}).title || id;
const rtype = r => ({s: 'Submission', p: 'Paper', c: 'Concept', q: 'Research lead', n: 'Negative result'}[r.kind]);
const count = n => n + (n === 1 ? ' record' : ' records');

const liveRows = data.submissions.filter(s => s.track === data.live);
const livePromoted = liveRows.filter(s => s.promotion_status === 'promoted')
  .slice().sort((a, b) => promotedAt(a).localeCompare(promotedAt(b)));
const bestLive = livePromoted.length ? livePromoted.reduce((a, b) =>
  ((b.metrics_float64 || {}).official_score || 0) > ((a.metrics_float64 || {}).official_score || 0) ? b : a, livePromoted[0]) : null;
const bestAll = data.submissions.length ? data.submissions.reduce((a, b) =>
  ((b.metrics_float64 || {}).official_score || 0) > ((a.metrics_float64 || {}).official_score || 0) ? b : a, data.submissions[0]) : null;

const menu = items => items.length ? '<div class="menu">' + items.join('') + '</div>' : '';
const route = (url, title, desc) => '<a class="route" href="' + esc(url) + '"><span><strong>' + esc(title) + '</strong><span class="muted">' + esc(desc) + '</span></span></a>';
const brief = r => r.kind === 's' ? x(r.official) + ' · ' + r.promotion + ' · ' + day(r.date) :
  r.kind === 'q' ? r.state : r.kind === 'n' ? r.sub : r.kind === 'p' ? (r.year || '') + ' · ' + (r.venue || '') : r.sub;
const routes = arr => menu(arr.filter(Boolean).map(r => route('#' + r.key, r.title, brief(r))));
const para = (title, body) => body ? '<h3>' + esc(title) + '</h3><p>' + esc(body) + '</p>' : '';
const section = (title, list) => list.length ? '<h2>' + esc(title) + '</h2>' + routes(list) : '';
const disclosure = (title, list) => list.length ? '<details><summary>' + esc(title) + ' (' + list.length + ')</summary>' + routes(list) + '</details>' : '';
const pills = ids => ids && ids.length ? '<div class="pills">' + ids.map(id => '<a class="pill" href="#c/' + esc(id) + '">' + esc(tname(id)) + '</a>').join('') + '</div>' : '';
const actions = arr => '<div class="actions">' + arr.filter(Boolean).join('') + '</div>';
const stat = (field, value) => '<div><span>' + esc(field) + '</span><b>' + esc(value) + '</b></div>';
const foot = () => '<footer class="foot"><p>This site is a generated reading aid. Verify the signed edition for evidence. Independent, AI-assisted research notes. Data captured ' + esc(data.snapshot) + '. ' + (archives ? 'Closed-track snapshot. The public listing supplies credits for every outcome.' : 'Check the dated source on Yukon.') + '</p><p>' +
  'Edition ' + esc(code) + ' · approval ' + esc(short(data.approval)) + ' · inventory ' + esc(short(data.inventory.slice(7))) + ' — every record was hash-checked against the paired tags at build time. ' +
  link(gh + '/tree/edition-' + code, 'Signed edition ↗') + link(gh + '/tree/wiki-' + code, 'Wiki ↗') + link(wiki + 'COMMONS.md', 'Evidence boundaries ↗') + '</p></footer>';

const cats = [['', 'All records'], ['p', 'Papers'], ['c', 'Concepts'], ['q', 'Research leads'], ['s', 'Accepted submissions'], ['n', 'Negative results'], ['u', 'Unaccepted runs']];
const option = ([value, name]) => '<option value="' + esc(value) + '">' + esc(name) + '</option>';
el('kind').innerHTML = cats.map(option).join('');
el('topic').innerHTML = [['', 'All concepts']].concat(Object.entries(data.topics).map(([id, t]) => [id, t.title]).sort((a, b) => a[1].localeCompare(b[1]))).map(option).join('');

const active = () => location.hash.slice(1) || 'home';
const matches = (r, k, t, terms) =>
  (!k || r.kind === k) && (!t || (r.concepts || []).includes(t)) &&
  terms.every(w => norm(r.title + ' ' + (r.sub || '') + ' ' + (r.authors || []).join(' ') + ' ' + (r.solver || '') + ' ' + (r.coauthors || []).join(' ') + ' ' + (r.sid || '') + ' ' + (r.track || '') + ' ' + (r.meaning || '') + ' ' + (r.hypothesis || '') + ' ' + (r.claim || '')).includes(w));

function rowTopics(r) {
  const tags = [];
  if (r.official?.score != null) tags.push('composite-speedup-score');
  if (r.outcome_class === 'below-margin') tags.push('promotion-margin-bips');
  if (['manifest-invalid', 'no-code-changes', 'archive-empty'].includes(r.outcome_class)) tags.push('editable-surface-contract');
  return tags;
}
function rowHits(terms, t) {
  const out = [];
  for (const r of data.rows) {
    if (t && !rowTopics(r).includes(t)) continue;
    const hay = norm((r.submitted_by || '') + ' ' + (r.coauthors || []).join(' ') + ' ' + r.short_id + ' ' + r.submission_id + ' ' + r.track + ' ' + (r.reason || '') + ' ' + (r.stage || '') + ' ' + (r.failure_label || '') + ' ' + (r.title || ''));
    if (terms.every(w => hay.includes(w))) {
      out.push(r);
      if (out.length >= 300) break;
    }
  }
  return out;
}

function filter() {
  const k = el('kind').value, t = el('topic').value;
  const terms = norm(el('search').value).split(/\s+/).filter(Boolean);
  let hits;
  if (k === 'u') {
    if (!terms.length && !t) {
      hits = data.classes.filter(c => c.page).map(c => ({key: 'n/outcome-' + c.id, title: c.title, sub: fmt(c.rows) + ' runs', kind: 'n'}));
    } else {
      hits = rowHits(terms, t).map(r => ({key: 'u/' + r.outcome_class + '/' + r.short_id, title: 'Run ' + r.short_id + ' · ' + (classes.get(r.outcome_class) || {}).title, sub: r.status + ' · ' + day(r.created_at), kind: 'u'}));
    }
  } else {
    hits = records.filter(r => matches(r, k, t, terms));
    if (!k && !hits.length && terms.length && /^[0-9a-f-]{6,}$/.test(terms[0])) {
      hits = rowHits(terms, t).map(r => ({key: 'u/' + r.outcome_class + '/' + r.short_id, title: 'Run ' + r.short_id + ' · ' + (classes.get(r.outcome_class) || {}).title, sub: r.status + ' · ' + day(r.created_at), kind: 'u'}));
    }
  }
  el('count').textContent = count(hits.length) + (hits.length >= 300 && hits[0]?.key.startsWith('u/') ? ' (first 300)' : '');
  el('list').innerHTML = hits.map(r => '<a class="entry" id="result-' + esc(r.key.replace(/\//g, '-')) + '" href="#' + esc(r.key) + '"><span class="meta"><span>' + esc(r.kind === 'u' ? 'Unaccepted run' : rtype(r)) + '</span><span>' + esc(r.sub || '') + '</span></span><strong>' + esc(r.title) + '</strong></a>').join('') ||
    '<p class="empty">Nothing matches. Try a shorter term, a submission ID, or Reset.</p>';
  highlight();
}

function highlight() {
  const key = active();
  el('list').querySelectorAll('.entry').forEach(a => {
    const on = a.getAttribute('href') === '#' + key;
    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
}

const mobile = matchMedia('(max-width:775px)');
function browse(open, focus = false) {
  document.body.classList.toggle('open', open);
  el('libraryBtn').setAttribute('aria-expanded', String(open));
  if (open && focus) el('search').focus();
}
function reset(kind = '') {
  el('kind').value = kind;
  el('topic').value = '';
  el('search').value = '';
  filter();
  browse(true, true);
}

let all = false;
function plot() {
  const pane = el('drawing');
  if (!pane) return;
  const pts = all ? livePromoted : livePromoted.slice(-12);
  if (!pts.length) { pane.innerHTML = '<p class="sidenote">No promoted submissions on the focus track.</p>'; return; }
  const W = 860, H = 230, L = 52, R = 18, T = 18, B = 34;
  const t0 = Date.parse(promotedAt(pts[0])), t1 = Date.parse(promotedAt(pts[pts.length - 1])) || t0 + 1;
  const scores = pts.map(p => (p.metrics_float64 || {}).official_score || 0);
  const lo = Math.min.apply(null, scores), hi = Math.max.apply(null, scores);
  const span = (hi - lo) || 1;
  const X = t => L + (W - L - R) * ((Date.parse(t) - t0) / ((t1 - t0) || 1));
  const Y = v => T + (H - T - B) * (1 - (v - lo) / span);
  const path = pts.map((p, i) => (i ? 'L' : 'M') + X(promotedAt(p)).toFixed(1) + ' ' + Y((p.metrics_float64 || {}).official_score || 0).toFixed(1)).join(' ');
  const chart = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Promoted composite scores on the focus track over time">'];
  for (let i = 0; i <= 4; i++) {
    const v = lo + span * i / 4, y = Y(v);
    chart.push('<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#2c534c" stroke-width="1"/>');
    chart.push('<text x="' + (L - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end">' + v.toFixed(2) + '</text>');
  }
  chart.push('<text x="' + L + '" y="' + (H - 8) + '">' + day(promotedAt(pts[0])) + '</text>');
  chart.push('<text x="' + (W - R) + '" y="' + (H - 8) + '" text-anchor="end">' + day(promotedAt(pts[pts.length - 1])) + '</text>');
  chart.push('<path d="' + path + '" fill="none" stroke="#7fc4a8" stroke-width="2"/>');
  pts.forEach((p, i) => {
    const s = short(p.submission_id), v = (p.metrics_float64 || {}).official_score || 0;
    chart.push('<a href="#s/' + s + '" data-i="' + i + '" aria-label="Submission ' + s + ', score ' + v.toFixed(4) + '"><circle class="point" cx="' + X(promotedAt(p)).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="4.5"/></a>');
  });
  chart.push('</svg>');
  pane.innerHTML = chart.join('');
  const peek = el('peek');
  const showPeek = i => {
    const p = pts[i];
    peek.innerHTML = '#' + (livePromoted.length - pts.length + i + 1) + ' &nbsp; ' + link('#s/' + short(p.submission_id), short(p.submission_id)) + ' &nbsp; ' + score((p.metrics_float64 || {}).official_score) + '× · ' + esc(stamp(promotedAt(p)));
  };
  pane.querySelectorAll('a').forEach(a => {
    a.addEventListener('mouseenter', () => showPeek(+a.dataset.i));
    a.addEventListener('focus', () => showPeek(+a.dataset.i));
  });
  showPeek(pts.length - 1);
  const latest = el('latest'), allBtn = el('all');
  if (latest) latest.setAttribute('aria-pressed', String(!all));
  if (allBtn) allBtn.setAttribute('aria-pressed', String(all));
}

function home() {
  const nav = [['p', data.papers.length + ' papers'], ['c', Object.keys(data.topics).length + ' concepts'], ['q', data.leads.length + ' research leads'], ['s', fmt(data.submissions.length) + ' accepted'], ['n', data.negatives.length + ' negative results'], ['u', fmt(data.rows.length) + ' unaccepted runs']];
  const bestNode = bestLive ? (nodes.get(bestLive.submission_id) || {}) : {};
  const plate = bestLive ?
    '<section class="plate" aria-label="Qwen4 frontier"><div class="curveHeader"><div><div class="keynum">Best promoted composite · ' + esc(trackTail(data.live)) + '</div><div class="num">' + score((bestLive.metrics_float64 || {}).official_score) + ' <small>×</small></div></div>' +
    '<div class="tabs" role="group" aria-label="Number of chart points"><button id="latest">Latest 12</button><button id="all">All ' + livePromoted.length + '</button></div></div>' +
    '<div class="chart" id="drawing"></div><div id="peek"></div></section>' :
    '<p class="sidenote">No accepted submissions on the focus track at capture.</p>';
  return '<div class="welcome"><div class="eyebrow">Field notes · Edition ' + esc(code) + '</div><h1>How fast can Apple Silicon generate?</h1>' +
    '<p class="lede">' + (archives ? 'Archive · Ten tracks closed and two failed without entries. Trace the last Qwen4 promotion and its three paired measurements. Read the failed and rejected runs before drawing conclusions.' : 'Read the benchmark contract and check which tracks were active at capture.') + '</p></div>' +
    '<div class="navlinks">' + nav.map(([key, label]) => '<button data-kind="' + key + '">' + esc(label) + '</button>').join('') + '</div>' +
    plate +
    '<p class="sidenote">Composite = mean over paired prompts of prefill_speedup^0.25 × decode_speedup^0.75, verified from published paired legs. Higher is faster. ' + (data.replay ? 'Dates follow completed promotions. ' : 'Dates follow submission creation. ') + 'Select a point for its record. Snapshot ' + esc(data.snapshot) + '.</p>' +
    '<h2>Where to start</h2>' + menu([
      bestLive ? route('#s/' + short(bestLive.submission_id), 'Trace the best Qwen4 score', bestNode.title || short(bestLive.submission_id)) : null,
      data.replay ? route(wiki + 'overview/06-submission-analysis.md', 'Reproduce the comparisons', 'Check all 140 accepted Qwen4 scores, the final six steps and both Git histories.') : '',
      data.replay ? route('#u/below-margin/' + data.replay.below_margin[0].short, 'Inspect the closest margin rejection', 'Compare the official decision with the reconstructed threshold.') : '',
      route('#tracks', 'The twelve tracks', 'Best scores, acceptance counts and activity across the family.'),
      route(wiki + 'overview/00-contract-and-thresholds.md', 'Read the contract and thresholds', 'Editable surfaces, gates, margins and the scoring formula.'),
      route(wiki + 'overview/01-chronicle.md', 'Read the chronicle', 'The Qwen4 ladder and the family timeline.'),
      route('#q/mtp-draft-depth', 'Start with the research leads', 'Archival checks and questions for successor benchmarks.'),
      route('#n/outcome-no-improvement', 'Read the negative results', fmt(data.rows.length) + ' unaccepted runs in ' + data.classes.length + ' classes — most say nothing about the approach.'),
      route('#n/reported-dflash-decoder', 'The dflash report', 'A fail-closed decoder reported by the organizer; untested by the hub.'),
      route(wiki + 'COMMONS.md', 'Check the evidence boundaries', 'Scope, dates and verification limits.')
    ].filter(Boolean)) +
    '<h2>Use the collection</h2><p>Search by term, author, concept or run ID. Choose Unaccepted runs to search those submitters and coauthors. The margin filter selects below-margin outcomes. The score filter selects measured outcomes. The editable-surface filter selects missing changes, empty archives and invalid manifests. Accepted submissions show the official metrics. Unaccepted runs show the recorded outcome. A matched step label can describe an exit without explaining its cause. Press <kbd>/</kbd> to search. Use the paired tags to verify the edition.</p>';
}

function tracks() {
  const byTrack = new Map();
  for (const s of data.submissions) {
    if (!byTrack.has(s.track)) byTrack.set(s.track, []);
    byTrack.get(s.track).push(s);
  }
  const rows = data.tracks.map(t => {
    const list = byTrack.get(t.name) || [];
    const best = list.length ? list.reduce((a, b) => ((b.metrics_float64 || {}).official_score || 0) > ((a.metrics_float64 || {}).official_score || 0) ? b : a, list[0]) : null;
    const last = list.reduce((a, b) => !a || b.created_at > a.created_at ? b : a, null);
    return '<tr><td>' + esc(t.name) + (sources.has(t.name) ? ' · ' + esc(sources.get(t.name).status) : '') + '</td><td class="num">' + fmt(list.length) + '</td><td class="num">' + (best ? score((best.metrics_float64 || {}).official_score) : '—') + '</td><td>' + (best ? link('#s/' + short(best.submission_id), short(best.submission_id)) : '—') + '</td><td>' + (last ? day(last.created_at) : '—') + '</td></tr>';
  }).join('');
  return '<p class="lede">' + (archives ? 'Ten tracks closed. Two development tracks failed without submissions.' : 'Consult the contract for track status at capture.') + ' Margins, closing dates and editable surfaces are in the contract.</p>' +
    actions([link(wiki + 'overview/00-contract-and-thresholds.md', 'Contract & thresholds ↗'), link(wiki + 'overview/01-chronicle.md', 'Chronicle ↗')]) +
    '<div class="tablewrap"><table><caption>Accepted submissions per track at ' + esc(data.snapshot) + '</caption><thead><tr><th>Track</th><th class="num">Accepted</th><th class="num">Best composite</th><th>Best run</th><th>Latest accepted submission</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<p class="sidenote">Tracks with zero accepted submissions produced no frontier; their unaccepted runs are still carried in the negative results.</p>';
}

function paper(r) {
  const cited = records.filter(q => q.kind === 'q' && (q.papers || []).includes(r.id));
  const locs = (r.locators || []).map(l => '<li>' + esc(l.location) + (l.claim ? ' — ' + esc(l.claim) : '') + '</li>').join('');
  return '<p class="lede">' + esc(r.authors.join(', ')) + '</p><p class="muted">' + esc(r.venue || '') + ' · ' + esc(r.year || '') + (r.transfer ? ' · ' + esc(r.transfer) : '') + '</p>' +
    actions([r.url ? link(r.url, 'Read the paper ↗') : '', link(wiki + 'papers/' + r.id + '.md', 'Wiki entry ↗'), r.arxiv ? link('https://arxiv.org/abs/' + r.arxiv, 'arXiv ' + r.arxiv + ' ↗') : '']) +
    pills(r.concepts) +
    para('How it applies', r.relevance) + para('Where the analogy ends', r.limitations) +
    (locs ? '<h3>Where to look</h3><ul>' + locs + '</ul>' : '') +
    section('Leads that cite this paper', cited);
}

function concept(r) {
  const subset = kind => records.filter(item => item.kind === kind && (item.concepts || []).includes(r.id));
  return '<p class="lede">' + esc(r.meaning) + '</p>' +
    actions([link(wiki + 'concepts/' + r.id + '.md', 'Wiki entry ↗')]) +
    pills(r.neighbors) +
    section('Research leads', subset('q')) + section('Submissions', subset('s')) + section('Literature', subset('p'));
}

function lead(r) {
  return '<p class="lede">' + esc(r.hypothesis) + '</p>' +
    '<p><span class="badge' + (r.state === 'active-lead' ? '' : ' warn') + '">' + esc(r.state) + '</span></p>' +
    actions([link(wiki + 'leads/' + r.id + '.md', 'Wiki entry ↗')]) +
    pills(r.concepts) +
    para('What to test', r.test) + para('Proof or resource obligation', r.obligation) +
    para('When to stop', r.stop) +
    section('Related submissions', (r.subs || []).map(bySub)) +
    section('Literature', (r.papers || []).map(id => index.get('p/' + id)));
}

function auditPairs(sid) {
  const item = replay.get(sid);
  if (!item) return '';
  const prev = replay.get(item.prior_id);
  const base = sources.get(data.live).sourceUrl + '/commit/';
  const cells = item.pairs.map((p, i) => {
    const step = prev ? ((Number(p.composite) - Number(prev.pairs[i].composite)) / 3).toFixed(6) : '—';
    return '<tr><td>' + esc(p.pair) + '</td><td>' + x(p.prefill_ratio) + '</td><td>' + x(p.decode_ratio) +
      '</td><td>' + score(p.composite) + '</td><td>' + step + '</td></tr>';
  }).join('');
  return '<h2>Paired measurements</h2><p>' + (prev ? 'Gain of <b>' + Number(item.delta_bips).toFixed(4) +
    ' bips</b> over the previous promotion ' + link('#s/' + short(prev.id), short(prev.id)) + '. Each contribution is the change in that pair’s composite divided by three.' :
    'No preceding promotion is compared for this record.') + '</p>' +
    '<div class="tablewrap"><table><caption>Qwen4 · per-prompt results</caption><thead><tr><th>Pair</th><th>Prefill</th><th>Decode</th><th>Composite</th><th>Contribution</th></tr></thead><tbody>' +
    cells + '</tbody></table></div>' +
    '<p class="sidenote">Score published ' + esc(stamp(item.scored_at)) + ' UTC. ' +
    (item.promoted ? 'Promoted ' + esc(stamp(item.promoted_at)) + ' UTC. Submitted parent ' + esc(short(item.submitted_parent)) +
      ' and promotion parent ' + esc(short(item.promoted_parent)) + '. Both commits have the same resulting tree.' : 'This accepted run was superseded.') + '</p>' +
    actions([item.promoted ? link(base + item.promoted, 'Promotion ' + short(item.promoted) + ' ↗') : '',
      link(wiki + 'overview/06-submission-analysis.md', 'Replay method ↗'), link(wiki + 'data/qwen4-replay.json', 'Timing data ↗')]);
}

function marginNote(id) {
  const m = margins.get(id);
  if (!m) return '';
  return '<h2>Reconstructed margin</h2><p>' + Number(m.gain_bips).toFixed(4) + ' bips above ' +
    link('#s/' + short(m.reference_id), short(m.reference_id)) + ', the last completed promotion before score publication. ' +
    Number(m.shortfall_bips).toFixed(4) + ' bips below the ' + esc(m.required_bips) +
    '-bip requirement. The official decision comes from Yukon. Its internal reference is unknown.</p>' +
    actions([link(wiki + 'overview/02-what-is-working.md', 'See the closest calls ↗')]);
}

function sourceDetail(r) {
  const src = sourceRecords.get(r.sid);
  if (!src) return '';
  const text = {
    'same-commit': 'The source and promotion point to the same commit.',
    'same-tree': 'The commits differ but their Git trees match.',
    'no-promotion': 'No promotion revision is recorded.',
    'promotion-only': 'Only the promoted revision is known. The submitted revision is unavailable.',
    'different-tree': 'Submitted and promoted files differ. Compare the two revisions before using this score.'
  }[src.comparison];
  const other = src.promoted && src.promoted !== src.source && !replay.has(r.sid) ?
    link(sources.get(r.track).sourceUrl + '/commit/' + src.promoted, 'Promotion ' + short(src.promoted) + ' ↗') : '';
  const intro = src.field === 'submission branch' ? 'The public submission branch is the only source locator. ' : '';
  const method = src.comparison === 'different-tree' ? link(wiki + 'overview/06-submission-analysis.md#checking-the-other-tracks', 'Check the changed files ↗') : '';
  return '<p class="sidenote">' + esc(intro + text) + ' Source field · ' + esc(src.field) + '.</p>' +
    actions([other,method,link(wiki + 'data/track-scope.json','Track and source data ↗')]);
}

function submission(r) {
  const n = r.node || {};
  const m = r.metrics || {};
  const metricRows = Object.keys(m).sort().map(k => '<tr><td>' + esc(k) + '</td><td>' + esc(m[k]) + '</td></tr>').join('');
  const parents = (n.verified_parents || []).map(bySub);
  const source = sourceRecords.get(r.sid);
  const declaration = source?.declaration === 'not_provided' ? 'No declaration was provided.' :
    source?.declared_dependencies === 0 ? 'The declaration explicitly listed no dependencies.' :
    Number.isInteger(source?.declared_dependencies) ? 'Declared dependencies · ' + source.declared_dependencies + '.' : '';
  const ancestry = source?.attribution_http_status === 404 ? 'Attribution unavailable (HTTP 404). Ancestry is unknown.' :
    source?.attribution_http_status === 200 ? declaration + ' The attribution response contained no accepted parent edges.' :
    'The Hub records no verified parents for this submission.';
  const related = (n.editorial_related || []).map(p => typeof p === 'string' ? bySub(p) : null).filter(Boolean);
  return '<div class="ident">' + esc(r.sid) + '</div>' +
    '<div class="stats">' + stat('Official composite', x(r.official)) + stat('Prefill', x(r.prefill)) + stat('Decode', x(r.decode)) + stat('Submitted, UTC', stamp(r.date)) + stat('Promotion', r.promotion) + '</div>' +
    actions([link(yukonSub(r.sid), 'Yukon record (JSON) ↗'), data.notes.includes(r.id) ? link(wiki + 'submissions/' + r.id + '.md', 'Case study ↗') : '', r.commit && sources.has(r.track) ? link(sources.get(r.track).sourceUrl + '/commit/' + r.commit, 'Source commit ' + short(r.commit) + ' ↗') : '']) +
    '<p><b>Submitted by</b> ' + esc(r.solver || '—') + (archives ? ' · <b>Coauthors</b> ' + esc(r.coauthors.join(', ') || '—') : '') + '</p>' +
    '<p class="muted">' + esc(r.track) + (r.model ? ' · model: ' + esc(r.model) : '') + (r.harness ? ' · harness: ' + esc(r.harness) : '') + (r.spec ? ' · spec mode: ' + esc(r.spec) : '') + '</p>' +
    pills(r.concepts) +
    (r.missingEvaluation ? '<p class="sidenote">Yukon did not report the evaluated commit. The source link identifies a public revision for inspection.</p>' : '') +
    sourceDetail(r) + auditPairs(r.sid) +
    para('Mechanism', n.mechanism) + para('Evidence', n.evidence) + para('Caveats', n.caveats) +
    (parents.length ? section('Verified parents (Yukon attribution)', parents) : '<p class="sidenote">' + esc(ancestry) + '</p>') +
    (related.length ? disclosure('Editorial references (unverified)', related) : '') +
    '<details><summary>Published scalar metrics (' + Object.keys(m).length + ')</summary><div class="tablewrap"><table><tbody>' + metricRows + '</tbody></table></div></details>';
}

const creditedRows = data.rows.length > 0 && data.rows.every(r => Array.isArray(r.coauthors));

function rowTable(cls) {
  const rows = rowsByClass.get(cls) || [];
  const head = '<div class="rowfilter"><input id="rowfilter" type="search" placeholder="Filter these ' + fmt(rows.length) + ' runs by ID, track, reason, label' + (creditedRows ? ' or author' : '') + '" aria-label="Filter runs"><span class="sidenote" id="rowcount"></span></div>' +
    '<div class="tablewrap"><table><thead><tr><th>Run</th>' + (creditedRows ? '<th>Submitted by</th><th>Coauthors</th>' : '') + '<th>Track</th><th>Status</th><th>Outcome detail</th><th>Created</th><th>Log label</th></tr></thead><tbody id="rowbody"></tbody></table></div>' +
    '<button class="more" id="rowmore" type="button"></button>';
  return head;
}

function bindRowTable(cls) {
  const rows = rowsByClass.get(cls) || [];
  const input = el('rowfilter'), body = el('rowbody'), more = el('rowmore'), cnt = el('rowcount');
  if (!body) return;
  let shown = 150, term = '';
  const render = () => {
    const terms = norm(term).trim().split(/\s+/).filter(Boolean);
    const hit = terms.length ? rows.filter(r => {
      const fields = [r.short_id, r.submission_id, r.track, r.status, r.reason, r.stage,
                      r.failure_label, r.submitted_by, ...(r.coauthors || [])];
      const hay = norm(fields.filter(Boolean).join(' '));
      return terms.every(w => hay.includes(w));
    }) : rows;
    cnt.textContent = fmt(hit.length) + ' of ' + fmt(rows.length);
    body.innerHTML = hit.slice(0, shown).map(r =>
      '<tr><td>' + link('#u/' + cls + '/' + r.short_id, r.short_id) + '</td>' +
      (creditedRows ? '<td>' + esc(r.submitted_by || '—') + '</td><td>' + esc(r.coauthors.join(', ') || '—') + '</td>' : '') +
      '<td>' + esc(trackTail(r.track)) + '</td><td>' + esc(r.status) + '</td><td>' + esc(String(r.stage || r.reason || '').slice(0, 90)) + '</td><td>' + day(r.created_at) + '</td><td>' + esc(r.failure_label || '—') + '</td></tr>').join('') ||
      '<tr><td colspan="' + (creditedRows ? 8 : 6) + '">No run matches.</td></tr>';
    more.textContent = hit.length > shown ? 'Show 500 more (' + fmt(hit.length - shown) + ' remaining)' : '';
    more.style.display = hit.length > shown ? '' : 'none';
  };
  input.addEventListener('input', () => { term = input.value; shown = 150; render(); });
  more.addEventListener('click', () => { shown += 500; render(); });
  render();
}

function negative(r) {
  if (r.nkind === 'outcome-class') {
    const c = classes.get(r.outcome_class) || {};
    const leadRecs = (r.leads || []).map(id => index.get('q/' + id)).filter(Boolean);
    return '<p class="lede">' + esc(r.claim) + '</p>' +
      '<div class="stats">' + stat('Runs', fmt(r.nrows)) + stat('Status', r.status || '—') + stat('Class', r.outcome_class) + '</div>' +
      actions([link(wiki + r.page, 'Class reading ↗'), link(wiki + 'negatives/README.md', 'Negatives index ↗'), link(wiki + 'data/unaccepted.json', 'Raw rows (JSON) ↗')]) +
      para('Platform rule', c.rule) + para('When to revisit', r.revisit) +
      '<p class="sidenote">An outcome describes a particular run. A failed setup cannot rule out an algorithm. A rejected score concerns that measurement under the platform rules.' +
      (creditedRows ? ' The ' + link(wiki + 'data/submission-credits.json', 'public credits') + ' identify who submitted or coauthored the work. They do not assign responsibility for a failure.' : '') + '</p>' +
      section('Related research leads', leadRecs) +
      '<h2>The runs</h2>' + rowTable(r.outcome_class);
  }
  return '<p class="lede">' + esc(r.claim) + '</p>' +
    '<p><span class="badge warn">' + esc(r.status || 'reported') + '</span></p>' +
    actions([r.url ? link(r.url, 'Source ↗') : '', link(wiki + r.page, 'Hub page ↗')]) +
    para('When to revisit', r.revisit) +
    '<p class="sidenote">Reported in public, linked not copied. The hub has not measured this itself.</p>' +
    section('Related research leads', (r.leads || []).map(id => index.get('q/' + id)).filter(Boolean)) +
    section('Submissions', (r.subs || []).map(bySub));
}

function run(key) {
  const parts = key.split('/');
  const r = rowByShort.get(parts[2]);
  if (!r || r.outcome_class !== parts[1] || parts.length !== 3) return '<h1>Run unavailable</h1><p>No unaccepted run with that short ID in this edition.</p>';
  const c = classes.get(r.outcome_class) || {};
  const sc = v => v && v.score != null ? score(v.score) : '—';
  return '<div class="ident">' + esc(r.submission_id) + '</div>' +
    '<div class="stats">' + stat('Status', r.status) + stat('Class', c.title || r.outcome_class) + stat('Created, UTC', stamp(r.created_at)) + stat('Outcome, UTC', stamp(r.outcome_at)) + (r.minutes_to_outcome != null ? stat('Minutes to outcome', fmt(r.minutes_to_outcome)) : '') + '</div>' +
    actions([link(yukonSub(r.submission_id), 'Yukon record (JSON) ↗'), r.run_url ? link(r.run_url, 'Workflow run ↗') : '', link('#n/outcome-' + r.outcome_class, 'Class page →')]) +
    (Array.isArray(r.coauthors) ? '<p><b>Submitted by</b> ' + esc(r.submitted_by || '—') + ' · <b>Coauthors</b> ' + esc(r.coauthors.join(', ') || '—') + '</p>' : '') +
    pills(rowTopics(r)) +
    '<p class="muted">' + esc(r.track) + (r.stage ? ' · failed step: ' + esc(r.stage) : '') + '</p>' +
    (r.reason ? '<h3>Platform reason (screened)</h3><blockquote>' + esc(r.reason) + '</blockquote>' : '') +
    (r.failure_label ? '<p><span class="badge">log label: ' + esc(r.failure_label) + '</span></p>' : r.status === 'failed' ? '<p class="sidenote">No matched failure diagnostic was recorded.</p>' : '') +
    (r.failure_excerpt ? '<blockquote>' + esc(r.failure_excerpt) + '</blockquote>' : '') +
    '<div class="stats">' + stat('Claimed', sc(r.claimed)) + stat('Official', sc(r.official)) + stat('Best at submission', sc(r.best_at_submission)) + stat('Reconstructed prior score', sc(r.best_at_outcome)) + '</div>' +
    marginNote(r.submission_id) +
    (r.title ? para('Note title', r.title) : '') +
    '<p class="sidenote">Note titles may cite other submissions. Credit comes from the public listing. A failed run alone cannot establish who caused a problem.</p>';
}

function show(moveFocus = true) {
  const key = active();
  browse(false);
  let article, r = index.get(key);
  const trail = key === 'home' ? '' : actions([link('#home', '← Overview'), r ? '<button id="browseType">Browse this category</button>' : '']);
  if (r) {
    article = '<div class="eyebrow">' + esc(rtype(r)) + ' · ' + esc(r.kind === 's' ? short(r.sid) : 'Edition ' + code) + '</div><h1>' + esc(r.title) + '</h1>' +
      ({s: submission, p: paper, q: lead, c: concept, n: negative}[r.kind](r));
  } else if (key === 'home') article = home();
  else if (key === 'tracks') article = '<div class="eyebrow">Family · Edition ' + esc(code) + '</div><h1>The twelve tracks</h1>' + tracks();
  else if (key.startsWith('u/')) article = '<div class="eyebrow">Unaccepted run · Edition ' + esc(code) + '</div><h1>Run ' + esc(key.split('/')[2] || '') + '</h1>' + run(key);
  else article = '<h1>Record unavailable</h1><p>Try a different identifier, or check the edition of the link.</p>';
  el('view').innerHTML = trail + article + foot();
  if (el('browseType')) el('browseType').onclick = () => reset(r ? r.kind : '');
  document.title = (r ? r.title + ' · ' : key === 'home' ? '' : key === 'tracks' ? 'Tracks · ' : 'Run · ') + 'MLX.fast research library · ' + code;
  if (key === 'home') {
    if (el('latest')) el('latest').onclick = () => { all = false; plot(); };
    if (el('all')) el('all').onclick = () => { all = true; plot(); };
    el('view').querySelectorAll('[data-kind]').forEach(b => b.onclick = () => reset(b.dataset.kind));
    plot();
  }
  if (r && r.kind === 'n' && r.nkind === 'outcome-class') bindRowTable(r.outcome_class);
  highlight();
  el('article').scrollTop = 0;
  if (moveFocus) el('article').focus({preventScroll: true});
}

// Keep the current record's URL intact while moving between panes.
function returnToArticle() {
  browse(false);
  el('article').focus({preventScroll: true});
}
el('skipReading').addEventListener('click', event => {
  event.preventDefault();
  returnToArticle();
});
el('list').addEventListener('click', event => {
  const target = event.target.closest('a.entry');
  if (target && target.getAttribute('href') === '#' + active() &&
      !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    returnToArticle();
  }
});
el('search').addEventListener('input', filter);
el('kind').addEventListener('change', filter);
el('topic').addEventListener('change', filter);
el('clear').addEventListener('click', () => reset());
el('libraryBtn').addEventListener('click', () => browse(!document.body.classList.contains('open'), true));
window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.body.classList.contains('open')) {
    e.preventDefault();
    returnToArticle();
  }
  if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !/input|select|textarea/i.test(document.activeElement.tagName)) {
    e.preventDefault();
    browse(true, true);
  }
});
window.addEventListener('resize', () => { if (active() === 'home') plot(); });
window.addEventListener('hashchange', show);
filter();
show(false);
})();