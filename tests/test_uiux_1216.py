"""4つの さんぽGO の UI/UX（2026-12-16。docs/uiux-video-1216.md）

・nishio-go/ab.js：A/B の 組（50:50・端末に おぼえる・保存が 無くても 止まらない・?ab= で 決められる）、
  Cloudflare の Worker への 送り（公開の 名前 だけ・計測オフ では 送らない・決まりの 形・20件／2048バイト まで）、遊びの 数（first_move・spot1〜3・card・leave）。
・nishio-go/city-pr.js：下の 案内の つまみの 字は だれにも「ほかの 名所を さがす」（店主 2026-12-17。fold_label の A/B は おわり）。
・nishio-go/city-load.js：まちの 版の 読みこみ中の 面。本当の 進み・遊べたら 消える・おそい だけ なら やり直しを すすめない。
・nishio-go/city-back.js：まちの 版の「おかえり」の 帯（1日 以上 あけた とき だけ・さわれない・手本の 指に かからない）。
どれも node で 本物の ファイルを 動かす（ブラウザは 使わない）。main には これらの ファイル・しかけが 無いので 落ちる。
"""
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CSS = (ROOT / "nishio-go" / "style.css").read_text(encoding="utf-8")
MIN = (ROOT / "nishio-go" / "min" / "style.css").read_text(encoding="utf-8")

DOM = r"""
const fs = require('fs'), vm = require('vm');
function El(tag) {
  const e = { tagName: String(tag).toUpperCase(), id: '', hidden: false, disabled: false, textContent: '', style: {}, dataset: {}, children: [], parentNode: null, attrs: {}, lis: {}, rect: null, options: [],
    classList: { s: new Set(), add(c) { this.s.add(c); }, remove(c) { this.s.delete(c); }, contains(c) { return this.s.has(c); }, toggle(c, on) { if (on === undefined) on = !this.s.has(c); if (on) this.s.add(c); else this.s.delete(c); return on; } },
    setAttribute(k, v) { e.attrs[k] = String(v); }, getAttribute(k) { return k in e.attrs ? e.attrs[k] : null },
    appendChild(c) { c.parentNode = e; e.children.push(c); return c; }, insertBefore(c, ref) { c.parentNode = e; const i = e.children.indexOf(ref); if (i < 0) e.children.push(c); else e.children.splice(i, 0, c); return c; },
    removeChild(c) { e.children = e.children.filter(x => x !== c); c.parentNode = null; },
    addEventListener(k, f) { (e.lis[k] = e.lis[k] || []).push(f); }, removeEventListener() {},
    querySelector(sel) { if (sel === 'b s') { const b = e.children.find(x => x.tagName === 'B'); return b ? b.children[0] : null; } const t = sel.toUpperCase(); return e.children.find(x => x.tagName === t) || null; },
    getBoundingClientRect() { const r = e.rect || [0, 0, 0, 0]; return { left: r[0], top: r[1], right: r[2], bottom: r[3], width: r[2] - r[0], height: r[3] - r[1] }; },
    getClientRects() { return e.hidden ? [] : [1]; }, closest() { return null; }, click() { for (const f of e.lis.click || []) f({ target: e }); } };
  return e;
}
"""


def node(script):
    r = subprocess.run(["node", "-e", DOM + script], cwd=ROOT, capture_output=True, text=True, timeout=60)
    assert r.returncode == 0, r.stderr[-3000:]
    return json.loads(r.stdout.strip().splitlines()[-1])


AB_BOOT = r"""
function bootAB(opt) {
  opt = opt || {};
  const store = opt.store || new Map(), beacons = [], ga = [], wl = {}, dl = {}, timers = [];
  const clk = { t: 0 };
  const ls = opt.ls === 'throw' ? undefined : { getItem: k => (opt.ls === 'bad' ? (() => { throw new Error('x'); })() : store.has(k) ? store.get(k) : null), setItem: (k, v) => { if (opt.ls === 'bad') throw new Error('x'); store.set(k, String(v)); } };
  const document = { hidden: false, addEventListener(k, f) { (dl[k] = dl[k] || []).push(f); }, removeEventListener(k, f) { dl[k] = (dl[k] || []).filter(x => x !== f); } };
  const window = { document, location: { origin: opt.origin || 'https://go.ricepia.jp', pathname: '/' + (opt.ed || 'okazaki') + '-go.html', search: opt.search || '' },
    addEventListener(k, f) { (wl[k] = wl[k] || []).push(f); }, crypto: opt.r !== undefined ? { getRandomValues(a) { a[0] = Math.floor(opt.r * 4294967296); } } : undefined };
  if (opt.ls === 'throw') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no'); } }); else window.localStorage = ls;
  if (opt.ga) window.nsgTrack = (n, p) => ga.push([n, p]);
  const navigator = { sendBeacon(url, blob) { beacons.push({ url, type: blob.type, body: blob.body }); return true; } };
  class Blob { constructor(parts, o) { this.body = parts.join(''); this.type = o.type; } }
  const ctx = vm.createContext({ window, document, navigator, Blob, console, URLSearchParams, Uint32Array, JSON, Math, Object, Array, Set, Number, String, Date,
    performance: { now: () => clk.t }, setInterval: f => { timers.push(f); return timers.length; }, fetch: undefined });
  vm.runInContext(fs.readFileSync('nishio-go/ab.js', 'utf8'), ctx, { filename: 'ab.js' });
  const AB = window.nsgAB;
  return { AB, window, document, store, beacons, ga, clk, wl, dl, timers,
    fire(k, ev) { for (const f of (dl[k] || []).slice()) f(ev || {}); },
    wfire(k, ev) { for (const f of (wl[k] || []).slice()) f(ev || {}); },
    tick() { for (const f of timers) f(); },
    items() { return beacons.flatMap(b => JSON.parse(b.body)); } };
}
"""


def test_ab_split_is_even_and_stable_per_device():
    o = node(AB_BOOT + r"""
const a = [], store = new Map();
let n = 0;
for (let i = 0; i < 2000; i++) { const b = bootAB({ r: i / 2000, store: new Map() }); if (b.AB.arm('rice') === 'light') n++; }
const s1 = bootAB({ r: 0.9, store }).AB.arm('rice');
const s2 = bootAB({ r: 0.1, store }).AB.arm('rice');   // くじは ちがっても おぼえた 組
console.log(JSON.stringify({ share: n / 2000, s1, s2, saved: store.get('nsg_ab:rice'), unknown: bootAB({}).AB.arm('nope') }));
""")
    assert 0.45 <= o["share"] <= 0.55
    assert o["s1"] == o["s2"] == o["saved"] == "light"
    assert o["unknown"] == ""


def test_ab_url_override_and_broken_storage():
    o = node(AB_BOOT + r"""
const store = new Map([['nsg_ab:rice', 'heavy']]);
const u = bootAB({ store, search: '?ab=rice:light,x:y' });
const url = u.AB.arm('rice');
const bad = bootAB({ ls: 'bad', r: 0.7 }).AB.arm('rice');
const thr = bootAB({ ls: 'throw', r: 0.2 });
const t = thr.AB.arm('rice');
thr.AB.expose('rice');
const junk = bootAB({ store: new Map([['nsg_ab:rice', '<b>x</b>']]), r: 0.1 }).AB.arm('rice');
const gp = bootAB({}); gp.AB.define('speed_test', ['slow', 'fast', 'turbo']);
const ended = bootAB({ store: new Map([['nsg_ab:fold_label', 'meibutsu']]), search: '?ab=fold_label:meibutsu' }).AB;
console.log(JSON.stringify({ url, kept: store.get('nsg_ab:rice'), bad, t, tItems: thr.items().length, junk, three: gp.AB.arm('speed_test'), arms: Object.keys(gp.AB.arms()),
  ended: ended.arm('fold_label'), endedArms: Object.keys(ended.arms()) }));
""")
    assert o["url"] == "light" and o["kept"] == "heavy"   # ?ab= は ためし：保存は かえない
    assert o["bad"] == "light" and o["t"] == "heavy"       # 保存が こわれて いても 止まらない
    assert o["tItems"] >= 0
    assert o["junk"] == "heavy"                            # 知らない 値は 使わない
    assert o["three"] in ("slow", "fast", "turbo") and o["arms"] == ["rice", "hedge", "dash", "xl", "cheer", "speed_test"]   # 2026-12-17 xl・cheer を 足した（docs/ab-more-1217.md）
    # fold_label は おわった 実験（店主 2026-12-17）：端末に のこった 組・?ab= が あっても 組を 読まず、記録の arms にも 出ない
    assert o["ended"] == "" and "fold_label" not in o["endedArms"]


def test_ab_sends_beacons_only_on_public_origin_with_the_agreed_shape():
    o = node(AB_BOOT + r"""
const res = {};
for (const [name, opt] of Object.entries({ pub: {}, vercel: { origin: 'https://ricepia-judge.vercel.app', ed: 'nishio' }, local: { origin: 'http://localhost:8000' },
    off: { store: new Map([['nsg_noanalytics', '1']]) }, offCity: { store: new Map([['okazaki-go:nsg_noanalytics', '1']]) } })) {
  const b = bootAB(Object.assign({ r: 0.1, ga: true }, opt));
  b.AB.expose('rice'); b.AB.expose('rice');
  b.clk.t = 1500; b.fire('pointerdown', { isTrusted: false });   // 自動の 手本：数えない
  b.clk.t = 2300; b.fire('pointerdown', { isTrusted: true });
  b.AB.goal('rice', 'open'); b.AB.goal('rice', 'open');
  b.clk.t = 9000; b.wfire('pagehide');
  res[name] = { n: b.beacons.length, url: b.beacons[0] && b.beacons[0].url, type: b.beacons[0] && b.beacons[0].type, items: b.items(), ga: b.ga.map(x => x[0]) };
}
console.log(JSON.stringify(res));
""")
    pub = o["pub"]
    assert pub["n"] == 1 and pub["url"] == "https://nsg-ab.ricepia.workers.dev/e" and pub["type"] == "text/plain"
    evs = [(i["ev"], i["ms"]) for i in pub["items"]]
    assert evs == [("ab_expose", 0), ("first_move", 2300), ("rice_open", 2300), ("leave", 9000)]
    for i in pub["items"]:
        assert set(i) == {"ed", "sid", "ev", "ms", "arms"}
        assert i["ed"] == "okazaki" and re.fullmatch(r"[a-z0-9]{8,32}", i["sid"])
        assert i["arms"] == {"rice": "heavy", "hedge": "firm", "dash": "on", "xl": "on", "cheer": "off"}   # 実験は ぜんぶ の 組つき（くじ 0.1 → 1つめ の 組）
        assert re.fullmatch(r"[a-z0-9_]{1,32}", i["ev"])
    assert len({i["sid"] for i in pub["items"]}) == 1
    assert o["vercel"]["n"] == 1 and o["vercel"]["items"][0]["ed"] == "nishio"
    assert o["vercel"]["items"][0]["arms"] == {"rice": "heavy", "hedge": "firm", "xl": "on", "cheer": "off"}   # 西尾には dash が 無い
    for name in ("local", "off", "offCity"):
        assert o[name]["n"] == 0, name
    assert "ab_exposure" in pub["ga"] and "ab_goal" in pub["ga"]


def test_ab_gameplay_kpis_spots_after_first_move_cards_capped_and_batches_fit():
    o = node(AB_BOOT + r"""
const store = new Map([['okazaki-go:nsg_gotouchi', JSON.stringify({ got: ['a', 'b'] })]]);
const b = bootAB({ store, r: 0.6 });
const visits = { old1: {}, old2: {} };
b.window.nishioGo = { state: { visits } };
b.tick();
visits.x = {}; b.clk.t = 1000; b.tick();                  // さわる 前（保存から 来た ぶん など）は 数えない
b.clk.t = 2000; b.fire('keydown', { isTrusted: true }); b.tick();
for (const [k, t] of [['s1', 5000], ['s2', 8000], ['s3', 12000], ['s4', 15000]]) { visits[k] = {}; b.clk.t = t; b.tick(); }
const got = ['a', 'b'];
for (let i = 0; i < 30; i++) { got.push('c' + i); store.set('okazaki-go:nsg_gotouchi', JSON.stringify({ got })); b.clk.t = 16000 + i * 100; b.tick(); }
b.document.hidden = true; b.fire('visibilitychange');
const items = b.items();
const sizes = b.beacons.map(x => [JSON.parse(x.body).length, x.body.length]);
console.log(JSON.stringify({ evs: items.filter(i => i.ev !== 'card').map(i => i.ev + '@' + i.ms), cards: items.filter(i => i.ev === 'card').length, sizes,
  big: b.AB.chunks(Array.from({ length: 45 }, (_, i) => b.AB.item('anjo', 'abcdefgh', 'card', i, { fold_label: 'place' }))).map(c => [c.length, JSON.stringify(c).length]),
  badItem: b.AB.item('gamagori', 'abcdefgh', 'card', 1, {}), badArm: b.AB.item('anjo', 'abcdefgh', 'card', 1, { 'x y': 'z', ok: '<b>' }) }));
""")
    assert o["evs"] == ["ab_expose@2000", "first_move@2000", "spot1@5000", "spot2@8000", "spot3@12000"]   # 遊びの 実験は さわった とき に 見せた ことに する
    assert o["cards"] == 20
    for n, size in o["sizes"] + o["big"]:
        assert n <= 20 and size <= 2048
    assert sum(n for n, _ in o["big"]) == 45
    assert o["badItem"] is None and o["badArm"]["arms"] == {}


PR_BOOT = r"""
function bootPR(arm) {
  const sheet = El('section'); sheet.id = 'sheet';
  const dest = El('select'); dest.id = 'destination'; sheet.appendChild(dest);
  const byId = { sheet, destination: dest };
  const dl = {};
  const body = El('body'), head = El('head'); body.appendChild(sheet);
  const document = { hidden: false, readyState: 'complete', body, head, createElement: t => El(t), createTextNode: t => ({ textContent: t }),
    getElementById: id => byId[id] || (sheet.children.find(c => c.id === id) || null),
    querySelector: () => null, addEventListener(k, f) { (dl[k] = dl[k] || []).push(f); } };
  const calls = [];
  const window = { document, setInterval() {}, NSG_EDITION: { id: 'okazaki' }, localStorage: { getItem: () => null, setItem() {} } };
  if (arm) window.nsgAB = { arm: n => (n === 'fold_label' ? arm : ''), expose: n => calls.push('expose:' + n), goal: (n, s) => calls.push('goal:' + n + ':' + s) };
  const ctx = vm.createContext({ window, document, console, setInterval() {}, fetch: () => Promise.resolve({ ok: false }) });
  vm.runInContext(fs.readFileSync('nishio-go/city-pr.js', 'utf8'), ctx);
  return { window, sheet, calls };
}
"""


def test_fold_label_is_the_same_for_everyone():
    # 店主 2026-12-17「そろえてから 入れる」：どの 組の 端末・ab.js が 無い 端末でも「ほかの 名所を さがす」。おわった 実験の 記録は 送らない
    o = node(PR_BOOT + r"""
const res = {};
for (const arm of ['meibutsu', 'place', '']) {
  const b = bootPR(arm);
  const F = b.window.nsgSheetFold;
  const btn = b.sheet.children.find(c => c.id === 'sheetFold');
  F.tick();
  const closed = { data: btn.getAttribute('data-label'), aria: btn.getAttribute('aria-label') };
  btn.click();
  const open = btn.getAttribute('aria-label');
  btn.click();
  res[arm || 'none'] = { closed, open, again: btn.getAttribute('aria-label'), calls: b.calls };
}
console.log(JSON.stringify(res));
""")
    for arm in ("meibutsu", "place", "none"):
        assert o[arm]["closed"] == {"data": "ほかの 名所を さがす", "aria": "ほかの 名所を さがす"}, arm
        assert o[arm]["open"] == "案内を とじる" and o[arm]["again"] == "ほかの 名所を さがす"
        assert o[arm]["calls"] == []   # fold_label の expose・goal は もう 送らない
    src = (ROOT / "nishio-go" / "city-pr.js").read_text(encoding="utf-8")
    assert "いまの 名物を 見る'" not in src and "AB.arm('fold_label')" not in src
    assert "#sheetFold[data-label]::after{content:attr(data-label)}" in CSS
    assert '#sheet.sheet-open #sheetFold[data-label]::after{content:"とじる"}' in CSS
    assert "#sheetFold[data-label]::after{content:attr(data-label)}" in MIN


LOAD_BOOT = r"""
function bootLoad(opt) {
  opt = opt || {};
  const box = El('div'); box.id = 'nsgLoad';
  const b = El('b'); b.appendChild(El('s')); box.appendChild(b); box.appendChild(El('p')); box.appendChild(El('small'));
  const dest = El('select'); dest.id = 'destination'; dest.disabled = true;
  const retry = El('button'); retry.id = 'spotsRetry'; retry.hidden = true;
  const scripts = Array.from({ length: 10 }, (_, i) => ({ tagName: 'SCRIPT', src: 'http://x/s' + i + '.js' }));
  const dl = {}, timers = [], later = [];
  const byId = { nsgLoad: box, destination: dest, spotsRetry: retry };
  if (opt.boot) byId.bootCover = El('div');
  const clk = { t: 0 };
  const document = { getElementById: id => byId[id] || null, querySelectorAll: () => scripts, createElement: t => El(t),
    addEventListener(k, f) { (dl[k] = dl[k] || []).push(f); }, removeEventListener(k, f) { dl[k] = (dl[k] || []).filter(x => x !== f); } };
  const window = { document, performance: { now: () => clk.t, getEntriesByType: () => [{ name: 'http://x/s0.js', responseEnd: 5 }, { name: 'http://x/s1.js', responseEnd: 9 }] },
    setInterval(f) { timers.push(f); return 1; }, clearInterval() { timers.length = 0; }, setTimeout(f) { later.push(f); }, location: { reload() { window.reloaded = true; } } };
  const ctx = vm.createContext({ window, document, console });
  vm.runInContext(fs.readFileSync('nishio-go/city-load.js', 'utf8'), ctx);
  return { window, box, dest, retry, scripts, clk, dl, timers, later,
    load(i, type) { for (const f of (dl[type || 'load'] || []).slice()) f({ type: type || 'load', target: scripts[i] }); },
    adv(ms) { for (let t = 0; t < ms; t += 200) { clk.t += 200; for (const f of timers.slice()) f(); } },
    bar() { return parseFloat(String(b.children[0].style.transform || 'scaleX(0)').slice(7)); } };
}
"""


def test_city_loading_cover_shows_real_progress_and_leaves_when_playable():
    o = node(LOAD_BOOT + r"""
const L = bootLoad();
const p0 = L.bar();
L.load(2); L.load(3); L.adv(200);
const p1 = L.bar();
L.adv(9000);
const slowNote = L.box.children.find(c => c.tagName === 'SMALL').textContent;
const button = L.box.children.some(c => c.tagName === 'BUTTON');
for (let i = 4; i < 10; i++) L.load(i);
L.window.nishioPixel = { roll: { x: 3 } };
L.dest.disabled = false; L.dest.options = [1, 2];
L.adv(200);
const off = L.box.classList.contains('off');
for (const f of L.later) f();
const st = L.window.nsgCityLoad.state;
// 読めない 部品が あった：4秒 たってから「もう一度」
const E = bootLoad();
E.load(5, 'error'); E.adv(3000);
const early = E.box.children.some(c => c.tagName === 'BUTTON');
E.adv(1400);
const btn = E.box.children.find(c => c.tagName === 'BUTTON');
btn.click();
// 名所の 表が だめ：面を 消して 下の「もう一度」に まかせる
const F = bootLoad(); F.window.nishioPixel = { roll: { x: 1 } }; F.retry.hidden = false; F.adv(200);
const nishio = bootLoad({ boot: true }).window.nsgCityLoad.state;
console.log(JSON.stringify({ p0, p1, slowNote, button, off, hidden: L.box.hidden, end: L.bar(), n: st.n, early, retryText: btn.textContent, reloaded: !!E.window.reloaded, failedOff: F.box.classList.contains('off'), nishio, prog: [L.window.nsgCityLoad.progress(0, 10, false, false), L.window.nsgCityLoad.progress(99, 10, true, true)] }));
""")
    assert 0 < o["p0"] < o["p1"] < 1          # はじめから 読めた 2本 → load で ふえる（にせの 進みは 無い）
    assert o["slowNote"].startswith("回線が ゆっくり") and "待てば" in o["slowNote"] and not o["button"]   # おそい だけ：やり直しを すすめない
    assert o["off"] and o["hidden"] and o["end"] == 1 and o["n"] == 10
    assert not o["early"] and o["retryText"] == "もう一度 読みこむ" and o["reloaded"]
    assert o["failedOff"]
    assert o["nishio"] is None
    assert o["prog"] == [0, 1]


def test_city_html_has_the_cover_first_ab_and_nishio_counts_it():
    for city in ("okazaki", "anjo", "hekinan"):
        html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
        defer = re.findall(r'<script defer src="([^"]+)"', html)
        assert defer[:2] == ["nishio-go/ab.js", "nishio-go/city-load.js"], city
        assert "nishio-go/city-back.js" in defer
        assert defer.index("nishio-go/ab.js") < defer.index("nishio-go/city-pr.js")
        m = re.search(r'<div class="nsg-load" id="nsgLoad"[^>]*>(.*?)</div>', html)
        assert m and f'src="{city}-go/logo-title.svg"' in m.group(1) and "<i " in m.group(1) and "<b " in m.group(1)
        status = re.search(r'<p id="walkStatus" role="status">([^<]*)</p>', html).group(1)
        assert f"<p>{status}</p>" in m.group(1)   # 字は 今の 読みこみの 字 と 同じ
    nishio = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
    body = nishio[nishio.index("<body>"):]
    sync = re.findall(r'<script src="([^"]+)"(?![^>]*\b(?:async|defer)\b)[^>]*></script>', body)
    assert sync[0] == "nishio-go/ab.js"
    assert int(re.search(r"var BOOT_N = (\d+)", nishio).group(1)) == len(sync)
    assert 'id="nsgLoad"' not in nishio


def test_loading_cover_css_is_untouchable_calm_and_self_clearing():
    for text in (CSS, MIN):
        rule = re.search(r"\.nsg-load\{[^}]*\}", text).group(0)
        assert "pointer-events:none" in rule and "animation:nsgLoadAuto .35s 30s forwards" in rule
        assert ".nsg-load.js{animation:none}" in text
        assert re.search(r"@media \(prefers-reduced-motion:reduce\)\{\.nsg-load i\{animation:nsgGlow", text)
        back = re.search(r"\.nsg-back\{[^}]*\}", text).group(0)
        assert "pointer-events:none" in back


BACK_BOOT = r"""
function bootBack(opt) {
  opt = opt || {};
  const store = opt.store || new Map();
  const body = El('body'), sheet = El('section'), demo = El('div'), bar = El('header');
  sheet.rect = [10, 730, 380, 800]; bar.rect = [0, 0, 390, 52]; demo.rect = opt.demo || [300, 300, 340, 340]; demo.hidden = !opt.demo;
  const byId = { sheet, tapDemo: demo };
  const open = new Set(opt.open || []);
  const dl = {}, wl = {}, timers = [], later = [];
  const clk = { t: 0, d: opt.now || Date.UTC(2026, 11, 16, 3) };
  const document = { hidden: false, body, createElement: t => El(t), getElementById: id => byId[id] || null,
    querySelector: sel => (sel === 'header.bar' ? bar : [...open].some(s => sel.includes(s)) ? El('div') : null), addEventListener(k, f) { (dl[k] = dl[k] || []).push(f); } };
  // 帯の 場所：style の bottom／top から（高さ 40px）
  body.appendChild = c => { c.parentNode = body; body.children.push(c);
    c.getBoundingClientRect = () => { const b = parseFloat(c.style.bottom), t = parseFloat(c.style.top), l = parseFloat(c.style.left); const top = isFinite(b) ? 844 - b - 40 : isFinite(t) ? t : 0, mid = isFinite(l) ? l : 195; return { left: mid - 95, right: mid + 95, top, bottom: top + 40 }; };
    return c; };
  const window = { document, innerHeight: 844, innerWidth: 390, addEventListener(k, f) { (wl[k] = wl[k] || []).push(f); }, performance: { now: () => clk.t },
    setInterval(f) { timers.push(f); return timers.length; }, clearInterval() { timers.length = 0; }, setTimeout(f) { later.push(f); }, requestAnimationFrame: f => f() };
  if (opt.ed !== null) window.NSG_EDITION = { id: opt.ed || 'okazaki' };
  if (opt.ls === 'throw') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no'); } });
  else window.localStorage = { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)) };
  const ctx = vm.createContext({ window, document, console });
  vm.runInContext('Date.now = () => ' + clk.d + ';', ctx);
  vm.runInContext(fs.readFileSync('nishio-go/city-back.js', 'utf8'), ctx);
  const spots = Array.from({ length: 20 }, (_, i) => ({ id: 'f-' + i }));
  return { window, document, body, store, clk, timers, later, demo,
    play(visited) { const v = {}; for (let i = 0; i < visited; i++) v['f-' + i] = {}; window.nishioPixel = { roll: { x: 1 } }; window.nishioGo = { spots, state: { visits: v } }; },
    adv(ms) { for (let t = 0; t < ms; t += 200) { clk.t += 200; for (const f of timers.slice()) f(); } },
    strip() { return body.children.find(c => c.id === 'nsgBack') || null; } };
}
"""


def test_welcome_back_strip_only_for_returning_city_players():
    o = node(BACK_BOOT + r"""
const DAY = 86400000, now = Date.UTC(2026, 11, 16, 3);
const res = {};
const run = (name, opt, visited, ms) => {
  const b = bootBack(opt);
  b.adv(400);
  const before = !!b.strip();
  b.play(visited); b.adv(ms || 400);
  const s = b.strip();
  res[name] = { before, text: s ? s.children.map(c => c.textContent) : null, bottom: s && s.style.bottom, top: s && s.style.top, left: s && s.style.left, pe: s && s.attrs.role, saved: b.store.get('okazaki-go:nsg_back') || b.store.get('anjo-go:nsg_back') || null, state: b.window.nsgCityBack.state && b.window.nsgCityBack.state.gap };
  return b;
};
run('first', {}, 0);
run('sameDay', { store: new Map([['okazaki-go:nsg_back', JSON.stringify({ v: 1, last: now - 3600000, first: now - 3600000 })]]) }, 0);
run('three', { store: new Map([['okazaki-go:nsg_back', JSON.stringify({ v: 1, last: now - 3 * DAY, first: now - 10 * DAY })]]) }, 4);
run('mark', { store: new Map([['okazaki-go:nsg_back', JSON.stringify({ v: 1, last: now - DAY, first: now - 30 * DAY })]]) }, 20);
run('long', { ed: 'anjo', store: new Map([['anjo-go:nsg_back', JSON.stringify({ v: 1, last: now - 90 * DAY, first: now - 91 * DAY })]]) }, 0);
run('broken', { store: new Map([['okazaki-go:nsg_back', '{oops']]) }, 3);
run('demo', { demo: [150, 690, 240, 730], store: new Map([['okazaki-go:nsg_back', JSON.stringify({ v: 1, last: now - 2 * DAY, first: now - 2 * DAY })]]) }, 1);
run('tall', { demo: [210, 100, 300, 740], store: new Map([['okazaki-go:nsg_back', JSON.stringify({ v: 1, last: now - 2 * DAY, first: now - 2 * DAY })]]) }, 1);
run('howto', { open: ['#howto'], store: new Map([['okazaki-go:nsg_back', JSON.stringify({ v: 1, last: now - 2 * DAY, first: now - 2 * DAY })]]) }, 1);
const gone = bootBack({ store: new Map([['okazaki-go:nsg_back', JSON.stringify({ v: 1, last: now - 2 * DAY, first: now - 2 * DAY })]]) });
gone.play(1); gone.adv(400); const shown = !!gone.strip(); gone.adv(9400); for (const f of gone.later) f();
res.gone = { shown, after: !!gone.strip() };
res.nishio = bootBack({ ed: 'nishio' }).window.nsgCityBack.state;
res.gamagori = bootBack({ ed: 'gamagori' }).window.nsgCityBack.state;
res.throws = bootBack({ ls: 'throw' }).window.nsgCityBack.state;
console.log(JSON.stringify(res));
""")
    assert o["first"]["text"] is None and o["first"]["saved"]
    assert o["sameDay"]["text"] is None
    assert o["three"]["before"] is False   # 遊べる まで 待つ
    assert o["three"]["text"] == ["おかえり！ 3日ぶりだね", "名所 4/20 めぐったよ。あと 16か所"]
    assert o["three"]["bottom"] == "124px" and o["three"]["pe"] == "status"   # 下の 案内（top 730）の すぐ 上
    assert o["mark"]["text"] == ["あそびはじめて 30日め！ おかえり！ きのうぶりだね", "名所は ぜんぶ 20か所 めぐったよ"]
    assert o["long"]["text"] == ["おかえり！ ひさしぶりだね", "名所 20か所、まず 1つめへ"]
    assert o["broken"]["text"] is None and json.loads(o["broken"]["saved"])["v"] == 1
    assert o["demo"]["text"] and o["demo"]["top"] == "112px" and o["demo"]["bottom"] == ""   # 手本の 指に かかる：上へ よける
    assert o["demo"]["left"] == ""
    assert o["tall"]["text"] and o["tall"]["bottom"] == "124px" and o["tall"]["left"] == "111px"   # 上も 下も かかる（よこ長の 低い 画面）：手本の 反対の 横へ（16＋95）
    assert o["howto"]["text"] is None                         # あそびかたが 開いて いる 間は 待つ
    assert o["gone"] == {"shown": True, "after": False}
    assert o["nishio"] is None and o["gamagori"] is None and o["throws"] is None


# ===== 遊びの 中身の 実験（rice・hedge・dash。2026-12-16）=====
# どの 実験も 1つめの 組（heavy・firm・on）が いまの 本番 と 同じ 動き。2つめの 組 で 動きが 変わる。
# 米つぶの 動きは tests/test_rice_heavy.py の 平地の 転がり（FLAT）・法則（PURE）・どすん（THUD）を そのまま 借りて、組だけ 変えて 動かす。
import importlib.util  # noqa: E402

import pytest  # noqa: E402


def _load(name):
    spec = importlib.util.spec_from_file_location(name, ROOT / "tests" / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


RICE = _load("test_rice_heavy")
DASH = _load("test_city_dash_1214")
PIXEL = {"src": ROOT / "nishio-go" / "pixel.js", "min": ROOT / "nishio-go" / "min" / "pixel.js"}


def _rice(which, search):
    """本物の ab.js（?ab=…）の nsgAB を 本物の pixel.js の 転がりに わたして、平地で 3秒 押して はなす。search が None なら ab.js なし（いま の 本番 と 同じ 読みこみ）"""
    flat = RICE.FLAT % str(PIXEL[which])
    flat = flat.replace("const fs = require('fs'), src =", "const src =", 1)
    assert "const window = {};" in flat
    ab = "null" if search is None else "bootAB({ search: %s, r: 0.99, ed: 'nishio' }).AB" % json.dumps(search)
    flat = flat.replace("const window = {};", "const window = { nsgAB: %s };" % ab, 1)
    return node(AB_BOOT + flat)


@pytest.mark.parametrize("which", ["src", "min"])
def test_rice_arms_heavy_is_today_and_light_is_the_old_short_coast(which):
    none = _rice(which, None)
    heavy = _rice(which, "?ab=rice:heavy,hedge:firm")
    light = _rice(which, "?ab=rice:light")
    assert heavy == none, (heavy, none)                       # heavy ＝ いま の 本番（数が 1つも ちがわない）
    assert none["coastDist"] > 4.6 and none["coastSec"] > 3.5
    assert 3.4 < light["coastDist"] < 4.2 and light["coastSec"] < 3.4, light   # light：#1658 より 前（3.8マス・3.1秒 ほど）
    assert light["coastDist"] < heavy["coastDist"] - 0.5
    assert abs(light["top"] - 4.2) < 1e-9                    # いちばん 速い 速さ は どちらも 同じ
    assert light["sq1"] == 0 and heavy["sq1"] > 0.04          # light：動きだしの ためる 絵（ricePhysStart）も 無い


@pytest.mark.parametrize("which", ["src", "min"])
def test_hedge_arms_firm_is_today_and_bouncy_springs_back_fully(which):
    res = {}
    for name, search in (("none", None), ("firm", "?ab=hedge:firm"), ("bouncy", "?ab=hedge:bouncy")):
        pure = (RICE.PURE % str(PIXEL[which])).replace("const fs = require('fs'), src =", "const src =", 1)
        ab = "undefined" if search is None else "bootAB({ search: %s, ed: 'nishio' }).AB" % json.dumps(search)
        res[name] = node(AB_BOOT + "globalThis.window = { nsgAB: %s };\n" % ab + pure)
    assert res["firm"] == res["none"] and res["none"]["e"] == 0.3, res
    assert res["bouncy"]["e"] == 1 and res["bouncy"]["out4"] == 4, res["bouncy"]   # 当たった 速さ の まま はね返る
    assert {k: v for k, v in res["bouncy"].items() if k not in ("e", "out4")} == {k: v for k, v in res["none"].items() if k not in ("e", "out4")}


@pytest.mark.parametrize("which", ["src", "min"])
def test_rice_light_has_no_thud_and_heavy_keeps_it(which):
    thud = (RICE.THUD % str(PIXEL[which])).replace("const fs = require('fs'), src =", "const src =", 1)
    heavy = node("const RICE_AB = { light: false, bouncy: false };\n" + thud)
    light = node("const RICE_AB = { light: true, bouncy: false };\n" + thud)
    assert heavy["move"]["thuds"] == 1 and heavy["move"]["stop"] > 0
    assert light["move"]["thuds"] == 0 and light["move"]["dust"] == 0 and light["move"]["stop"] <= 0 and light["move"]["peak"] == 0
    src = PIXEL[which].read_text(encoding="utf-8")
    # light の ふるえ は #1658 より 前 の 行（生け垣 5＋2h・かべ 8＋4h）
    assert "RICE_AB.light && navigator.vibrate) navigator.vibrate(Math.round(5 + hard * 2))" in src
    assert "RICE_AB.light && navigator.vibrate) navigator.vibrate(Math.round(8 + hard * 4))" in src


def _dash(body, ab):
    h = DASH.HARNESS.replace("  window.nishioGo = G;\n", "  window.nishioGo = G;\n  if (opt.ab) window.nsgAB = opt.ab;\n", 1)
    assert "if (opt.ab)" in h
    script = DOM + AB_BOOT + h.replace("const fs = require('fs'), vm = require('vm');", "", 1) + "\nconst AB = %s;\n(() => {\n%s\n})();" % (ab, body)
    r = subprocess.run(["node", "-e", script], cwd=ROOT, capture_output=True, text=True, timeout=60)
    assert r.returncode == 0, r.stderr[-3000:]
    return json.loads(r.stdout.strip().splitlines()[-1])


DASH_PLAY = r"""
const b = boot({ ab: AB || undefined });
b.adv(3000); b.arrive(); b.adv(400);
const s = b.D.state();
console.log(JSON.stringify({ chip: b.chip(), el: !!b.chipEl(), off: s.off, leg: !!s.leg, arms: AB ? AB.arms() : null }));
"""


def test_dash_arms_on_is_today_and_off_has_no_chip():
    none = _dash(DASH_PLAY, "null")
    on = _dash(DASH_PLAY, "bootAB({ search: '?ab=dash:on' }).AB")
    off = _dash(DASH_PLAY, "bootAB({ search: '?ab=dash:off' }).AB")
    saved = _dash(DASH_PLAY, "bootAB({ store: new Map([['nsg_ab:dash', 'off']]) }).AB")
    assert re.fullmatch(r"🎯 \d+秒", none["chip"]) and none["off"] is False and none["leg"]
    assert on["chip"] == none["chip"] and on["off"] is False and on["leg"]       # on ＝ いま の 本番
    assert off["chip"] == "" and off["el"] is False and off["off"] is True and not off["leg"]   # off：札も 輪も 出さない（着く ことは 変わらない）
    assert saved["off"] is True and saved["arms"]["dash"] == "off"
    # 西尾には dash の 実験が 無い（組を 読んでも ''）
    o = node(AB_BOOT + "const n = bootAB({ ed: 'nishio', search: '?ab=dash:off' }).AB; console.log(JSON.stringify({ arm: n.arm('dash'), arms: n.arms() }));")
    assert o["arm"] == "" and "dash" not in o["arms"]


def test_gameplay_arms_split_independently_and_first_arm_is_listed_first():
    o = node(AB_BOOT + r"""
const ex = bootAB({}).AB.EXPERIMENTS;
const pairs = {};
for (let i = 0; i < 400; i++) {
  const A = bootAB({ store: new Map(), r: undefined }).AB;
  const k = A.arm('rice') + '/' + A.arm('hedge') + '/' + A.arm('dash');
  pairs[k] = (pairs[k] || 0) + 1;
}
console.log(JSON.stringify({ first: Object.fromEntries(Object.entries(ex).map(([k, v]) => [k, v.arms[0]])), dashEds: ex.dash.eds, pairs }));
""")
    assert o["first"] == {"rice": "heavy", "hedge": "firm", "dash": "on", "xl": "on", "cheer": "off"}   # どれ も 1つめ が いま
    assert o["dashEds"] == ["okazaki", "anjo", "hekinan"]
    assert len(o["pairs"]) == 8 and min(o["pairs"].values()) >= 20, o["pairs"]   # 3つの 実験は べつべつの くじ（8とおり ぜんぶ 出る）
