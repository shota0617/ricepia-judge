"""まちの 版（岡崎・安城・碧南）の「セットめぐり」（2026-12-13）。

同じ なかまの 名所（3〜6か所）を ぜんぶ めぐると 1セット そろう。
・セットの 表（<版>-go/sets.json）は 名所の 表（spots.json）に ある 名所 だけ。
・進みぐあいは さんぽの 記録（state.visits）から 数える（べつの 記録を 持たない）。
・そろった 知らせは 上の 知らせに 1行・1回 だけ。着いた 知らせが 消えて から 出す。開き直した あとは 出さない。
・表が 来ない・こわれて いる・保存が 使えない ときも 遊びは 今まで どおり。西尾と ほかの まちは 変えない。
どれも node で 本物の ファイルを 動かして 確かめる（ブラウザは 使わない）。直す 前の ファイルでは 落ちる。
"""
import json
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CITIES = (("okazaki", ""), ("anjo", "ANJO_LINES"), ("hekinan", "HEKINAN_LINES"))
OTHERS = ("nishio", "gamagori", "takahama", "kota")

DOM = r"""
const fs = require('fs'), vm = require('vm');
const made = [];
class El {
  constructor(tag) { this.tag = tag; this.children = []; this.textContent = ''; this.className = ''; this.disabled = false; this.hidden = false; this.ev = {}; this.attrs = {}; this.parentNode = null;
    const cls = new Set(); this.cls = cls;
    this.classList = { add: c => cls.add(c), remove: c => cls.delete(c), toggle() {}, contains: c => cls.has(c) }; made.push(this); }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  insertBefore(c, ref) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; const i = this.children.indexOf(ref); this.children.splice(i < 0 ? this.children.length : i, 0, c); return c; }
  removeChild(c) { this.children = this.children.filter(x => x !== c); c.parentNode = null; return c; }
  get firstChild() { return this.children[0] || null; }
  get options() { return this.children; }
  add(o) { this.appendChild(o); }
  setAttribute(k, v) { this.attrs[k] = v; }
  addEventListener(k, f) { (this.ev[k] = this.ev[k] || []).push(f); }
  fire(k, e) { for (const f of this.ev[k] || []) f(e || { type: k }); }
  get outerHTML() { return '<' + this.tag + '>' + this.textContent + '</' + this.tag + '>'; }
}
"""

# 版の game.js を 本物の まま 動かす。時計と 予約（setTimeout）は 手で 進める
GAME = DOM + r"""
const CITY = process.argv[1], LINES = process.argv[2], MODE = process.argv[3] || 'ok';
const flush = async () => { for (let i = 0; i < 12; i++) await new Promise(r => setImmediate(r)); };
// いち：はじまりの 北 222m・に：いちの 北 56m・さん：いちの 北 445m・よん：さんの 北 220m
const SPOTS = { spots: [{ id: 's1', name: 'いち', lat: 1.002, lng: 1 }, { id: 's2', name: 'に', lat: 1.0025, lng: 1 }, { id: 's3', name: 'さん', lat: 1.006, lng: 1 }, { id: 's4', name: 'よん', lat: 1.008, lng: 1 }] };
const SETS = { sets: [{ id: 'a', name: 'てすと めぐり', spots: ['s1', 's2', 's3'] }, { id: 'b', name: 'ふたつめ めぐり', spots: ['s1', 's3', 's4'] }] };
const mem = new Map();
const goodStore = { getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, v), removeItem: k => mem.delete(k) };
let T = 1e12;
const asked = [];
function boot(mode) {
  made.length = 0;
  const document = { title: 'T｜x', body: null, head: new El('head'), activeElement: null, els: {}, getElementById(id) { return this.els[id] || null; }, querySelectorAll: () => [], querySelector: () => null,
    createElement: t => new El(t), createTextNode: t => ({ textContent: t }), hidden: false, dialog: false, lis: {}, addEventListener(k, f) { (this.lis[k] = this.lis[k] || []).push(f); } };
  const destination = new El('select'); destination.ownerDocument = document; destination.value = ''; destination.after = () => {};
  const status = new El('p'); status.after = () => {};
  const toast = new El('div'), label = new El('label');
  Object.assign(document.els, { destination, walkStatus: status, toast, komeTalk: new El('p'), pxInfo: new El('div'), pxInfoBody: new El('div') });
  document.querySelector = q => (/label/.test(q) ? label : /role="dialog"/.test(q) ? (document.dialog ? {} : null) : null);
  const window = { innerHeight: 844 };
  if (mode === 'throwstore') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no storage'); } });
  else if (mode === 'badstore') window.localStorage = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); }, removeItem() { throw new Error('x'); } };
  else if (mode === 'junkstore') { mem.set(CITY + '-go:walk', '{broken'); mem.set(CITY + '-go:sets', '{broken'); window.localStorage = goodStore; }
  else window.localStorage = goodStore;
  window.NSG_EDITION = { id: CITY, center: [1, 1], region: { rings: [[[0, 0], [0, 10], [10, 10], [10, 0]]], bbox: {} } };
  const timers = [];
  class FakeDate extends Date { static now() { return T; } }
  let setsAsked = 0;
  const hang = o => new Promise((_, rej) => { if (o && o.signal) o.signal.addEventListener('abort', () => rej(new Error('abort'))); });
  const fetch = (url, o) => {
    asked.push(String(url));
    if (/sets\.json/.test(url)) {
      setsAsked++;
      if (mode === 'slow1' && setsAsked === 1) return hang(o);
      if (mode === 'never') return hang(o);
      if (mode === 'nosets') return Promise.resolve({ ok: false, status: 404, json: () => Promise.reject(new Error('404')) });
      if (mode === 'reject') return Promise.reject(new Error('offline'));
      if (mode === 'junk') return Promise.resolve({ ok: true, json: () => Promise.resolve({ sets: [{ id: 'x', name: 'ない めぐり', spots: ['s1', 's2', 'zz'] }, { id: 'y', name: '', spots: ['s1', 's2', 's3'] }, { id: 'z', name: 'すくない', spots: ['s1', 's2'] }, 7, null] }) });
      if (mode === 'html') return Promise.resolve({ ok: true, json: () => Promise.reject(new SyntaxError('<!doctype')) });
      return Promise.resolve({ ok: true, json: () => Promise.resolve(SETS) });
    }
    return Promise.resolve({ ok: true, json: () => Promise.resolve(SPOTS) });
  };
  const ctx = vm.createContext({ window, console, URL, document, AbortController, Date: FakeDate, fetch,
    Option: class extends El { constructor(name, id) { super('option'); this.textContent = name; this.value = id; } }, setInterval: () => 0,
    setTimeout: (f, ms) => { timers.push({ f, at: T + (ms || 0) }); return timers.length; }, clearTimeout: n => { if (timers[n - 1]) timers[n - 1].f = null; } });
  if (LINES) vm.runInContext(fs.readFileSync(CITY + '-go/lines.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'), ctx);
  if (mode !== 'nomodule') vm.runInContext(fs.readFileSync('nishio-go/city-sets.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(CITY + '-go/game.js', 'utf8'), ctx);
  // 時計を ms だけ 進め、その 間に 来る 予約を 順に 動かす。出て いる 知らせの 字を 記録する
  const seenToasts = [];
  const note = () => { const t = toast.classList.contains('show') ? toast.textContent : ''; if (t && seenToasts[seenToasts.length - 1] !== t) seenToasts.push(t); };
  const advance = ms => {
    const end = T + ms;
    for (;;) {
      const due = timers.filter(t => t.f && t.at <= end).sort((a, b) => a.at - b.at)[0];
      if (!due) break;
      T = Math.max(T, due.at); const f = due.f; due.f = null; f(); note();
    }
    T = end;
  };
  const G = () => window.nishioGo;
  // 名所へ 行って 着く（行き先に えらんで から）
  const go = id => {
    const s = G().spots.find(x => x.id === id);
    destination.value = id; destination.fire('change');
    T += 600; G().moveTo(s.lat, s.lng);
    const r = G().checkinSpot(id); note(); return r;
  };
  const rows = () => destination.options.map(o => o.textContent);
  const clickSummary = wasOpen => { const sm = { parentNode: { open: wasOpen } }; for (const f of document.lis.click || []) f({ target: { closest: q => (/summary/.test(q) ? sm : null) } }); };
  const clickOther = () => { for (const f of document.lis.click || []) f({ target: { closest: () => null } }); };
  return { clickSummary, clickOther, window, document, destination, toast, status, advance, go, G, rows, seenToasts, S: () => window.nsgCitySets, shown: () => (toast.classList.contains('show') ? toast.textContent : '') };
}
(async () => {
  const out = {};
  SCENARIO
  console.log(JSON.stringify(out));
})().catch(e => { console.error(e); process.exit(1); });
"""

PURE = r"""
const fs = require('fs');
const window = {};
eval(fs.readFileSync('nishio-go/city-sets.js', 'utf8'));
const S = window.nsgCitySets;
const spots = ['s1', 's2', 's3', 's4', 's5', 's6', 's7'].map(id => ({ id: 'f-' + id, name: 'な' + id }));
"""


def node(js, *args):
    out = subprocess.run(["node", "-e", js, *args], cwd=ROOT, capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr[-3000:]
    return json.loads(out.stdout.strip().splitlines()[-1])


def game(city, lines, scenario, mode="ok"):
    return node(GAME.replace("SCENARIO", scenario), city, lines, mode)


# ---- セットの 表（本物の データ）----
@pytest.mark.parametrize("city,_", CITIES)
def test_set_data_only_uses_spots_of_that_city(city, _):
    spots = {s["id"]: s for s in json.loads((ROOT / f"{city}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]}
    sets = json.loads((ROOT / f"{city}-go" / "sets.json").read_text(encoding="utf-8"))["sets"]
    assert 3 <= len(sets) <= 8, len(sets)  # 観光の コースを 足した（もと の セットは 残す）
    assert len({s["id"] for s in sets}) == len(sets)            # 同じ id が 2つ 無い
    assert len({s["name"] for s in sets}) == len(sets)
    for s in sets:
        assert re.fullmatch(r"[a-z0-9-]+", s["id"]), s["id"]
        assert s["name"].strip() and " " in s["name"], s["name"]   # ふつうの 日本語・語の 間に 空白
        assert "<" not in s["name"] and "ゆかり" not in s["name"]
        assert 3 <= len(s["spots"]) <= 6, s
        assert len(set(s["spots"])) == len(s["spots"]), s
        for m in s["spots"]:
            assert m in spots, (city, s["id"], m)               # その まちの 名所の 表に ある id だけ
        assert s.get("why", "").strip(), s                         # どうして 同じ なかま か（分類・説明の どこ か）


@pytest.mark.parametrize("city,_", CITIES)
def test_real_sets_survive_the_loader_unchanged(city, _):
    r = node(PURE + r"""
const c = process.argv[1];
const sp = JSON.parse(fs.readFileSync(c + '-go/spots.json', 'utf8')).spots.map(s => ({ ...s, id: 'f-' + s.id }));
const raw = JSON.parse(fs.readFileSync(c + '-go/sets.json', 'utf8'));
const sets = S.clean(raw, sp);
console.log(JSON.stringify({ raw: raw.sets.map(s => [s.id, s.spots.length]), got: sets.map(s => [s.id, s.members.length]), ids: sets.every(s => s.members.every(m => sp.some(x => x.id === m.id))) }));
""", city)
    assert r["got"] == r["raw"] and r["ids"]


def test_category_sets_match_the_category_in_spots_json():
    """「神社」「お寺」「公園」「駅」と 名づけた セットは、名所の 表の 分類が その とおりの 名所 だけ（事実を 足さない）。"""
    want = {"神社 めぐり": {"shrine"}, "お寺 めぐり": {"temple"}, "公園 めぐり": {"park"}, "駅 めぐり": {"station"}}
    hit = 0
    for city, _ in CITIES:
        spots = {s["id"]: s for s in json.loads((ROOT / f"{city}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]}
        for s in json.loads((ROOT / f"{city}-go" / "sets.json").read_text(encoding="utf-8"))["sets"]:
            if s["name"] in want:
                hit += 1
                assert {spots[m]["cat"] for m in s["spots"]} == want[s["name"]], (city, s["name"])
    assert hit >= 5


# ---- 表の 読み方・数え方（純粋な 関数）----
def test_loader_drops_bad_sets_and_keeps_good_ones():
    r = node(PURE + r"""
const raw = { sets: [
  { id: 'ok', name: ' よい めぐり ', spots: ['s1', 's2', 's3'] },
  { id: 'ok', name: 'おなじ id', spots: ['s4', 's5', 's6'] },
  { id: 'few', name: 'すくない', spots: ['s1', 's2'] },
  { id: 'many', name: 'おおい', spots: ['s1', 's2', 's3', 's4', 's5', 's6', 's7'] },
  { id: 'ghost', name: 'ない 名所', spots: ['s1', 's2', 'zz'] },
  { id: 'dup', name: 'おなじ 名所', spots: ['s1', 's1', 's2'] },
  { id: 'noname', name: '  ', spots: ['s1', 's2', 's3'] },
  { id: 'six', name: 'ろく', spots: ['s1', 's2', 's3', 's4', 's5', 's6'] },
  null, 5, { id: 7, name: 'x', spots: ['s1', 's2', 's3'] }, { id: 'nospots', name: 'x' } ] };
console.log(JSON.stringify({ ids: S.clean(raw, spots).map(s => [s.id, s.name, s.members.map(m => m.id)]),
  empty: [S.clean(null, spots), S.clean({}, spots), S.clean({ sets: 'x' }, spots), S.clean(raw, null), S.clean(raw, [])].map(x => x.length) }));
""")
    assert r["ids"] == [["ok", "よい めぐり", ["f-s1", "f-s2", "f-s3"]], ["six", "ろく", ["f-s%d" % i for i in range(1, 7)]]]
    assert r["empty"] == [0, 0, 0, 0, 0]


def test_progress_comes_from_visits_only():
    r = node(PURE + r"""
const sets = S.clean({ sets: [{ id: 'a', name: 'あ めぐり', spots: ['s1', 's2', 's3'] }, { id: 'b', name: 'い めぐり', spots: ['s3', 's4', 's5', 's6'] }] }, spots);
const p = v => S.progress(sets, v).map(r => [r.id, r.n, r.total, r.done, r.last]);
const v = { 'f-s1': { t: 1 }, 'f-s2': { t: 2 }, 'f-s3': { t: 3 }, 'f-zz': { t: 4 } };
console.log(JSON.stringify({ none: p({}), nul: p(null), one: p({ 'f-s1': { t: 1 } }), two: p({ 'f-s1': { t: 1 }, 'f-s2': { t: 2 } }), all: p(v),
  except: S.progress(sets, v, 'f-s3').map(r => [r.id, r.n, r.done]),
  last: S.lastOnes(S.progress(sets, { 'f-s1': { t: 1 }, 'f-s2': { t: 2 }, 'f-s4': { t: 1 }, 'f-s5': { t: 1 }, 'f-s6': { t: 1 } })),
  fresh: [S.fresh(S.progress(sets, v), {}).map(r => r.id), S.fresh(S.progress(sets, v), { a: 1 }).map(r => r.id), S.fresh(S.progress(sets, {}), {}).map(r => r.id)],
  line: S.line(S.progress(sets, v)[0]) }));
""")
    assert r["none"] == [["a", 0, 3, False, ""], ["b", 0, 4, False, ""]] == r["nul"]
    assert r["one"] == [["a", 1, 3, False, ""], ["b", 0, 4, False, ""]]
    assert r["two"] == [["a", 2, 3, False, "f-s3"], ["b", 0, 4, False, ""]]      # あと 1つ：のこりの 名所
    assert r["all"] == [["a", 3, 3, True, ""], ["b", 1, 4, False, ""]]           # 表に 無い 名所の 記録は 数えない
    assert r["except"] == [["a", 2, False], ["b", 0, False]]
    assert r["last"] == ["f-s3"]                                                   # 2つの セットで 同じ 名所が のこって も 1つ
    assert r["fresh"] == [["a"], [], []]
    assert r["line"] == "✨ セット「あ めぐり」が そろった！（3/3）"


def test_album_section_escapes_every_string_and_marks_members():
    r = node(PURE + r"""
const sp = [{ id: 'f-s1', name: '<img src=x onerror=1>' }, { id: 'f-s2', name: 'に"\'&' }, { id: 'f-s3', name: 'さん（かっこ）' }];
const sets = S.clean({ sets: [{ id: 'a', name: '<b>わる</b> めぐり', spots: ['s1', 's2', 's3'] }] }, sp);
const h = v => S.html(S.progress(sets, v), true);
console.log(JSON.stringify({ two: h({ 'f-s1': 1, 'f-s2': 1 }), all: h({ 'f-s1': 1, 'f-s2': 1, 'f-s3': 1 }), zero: h({}), closed: S.html(S.progress(sets, {}), false), none: [S.html([], true), S.html(null, true)],
  short: S.html(S.progress(sets, {}), true, n => n.slice(0, 2)) }));
""")
    for k in ("two", "all", "zero"):
        assert "<img" not in r[k] and "<b>わる" not in r[k] and "onerror=1>" not in r[k], r[k]
        assert "&lt;img src=x onerror=1&gt;" in r[k] and "&lt;b&gt;わる&lt;/b&gt; めぐり" in r[k] and "に&quot;&#39;&amp;" in r[k]
        assert r[k].startswith('<details class="gd-sets" open><summary>セット めぐり ')
    assert "セット めぐり 0/1" in r["two"] and " 2/3</b>" in r["two"]
    assert "★ さん（かっこ）" in r["two"] and "<small>★ あと 1つ</small>" in r["two"]   # 2026-12-21 文字を 削った（運営者の声「文字は削れるだけ削って」）      # のこり 1つに ★ と、その わけ
    assert r["two"].count('class="on"') == 2 and r["two"].count("✓") == 2
    assert "セット めぐり 1/1" in r["all"] and '<li class="done"><b>✓ ' in r["all"] and " 3/3</b>" in r["all"] and "★" not in r["all"]
    assert " 0/3</b>" in r["zero"] and "★" not in r["zero"] and "✓" not in r["zero"]
    assert r["closed"].startswith('<details class="gd-sets"><summary>')
    assert r["none"] == ["", ""]
    assert "・ さん</i>" in r["short"]


# ---- 版の game.js と いっしょに 動かす ----
@pytest.mark.parametrize("city,lines", CITIES)
def test_set_line_comes_once_after_the_arrival_toast_and_never_again(city, lines):
    r = game(city, lines, r"""
  const b = boot('ok'); await flush();
  out.ready = b.S().state();
  out.a1 = b.go('f-s1'); out.t1 = b.shown(); b.advance(8000);
  out.a2 = b.go('f-s2'); out.t2 = b.shown(); out.q2 = b.S().state().queued; b.advance(8000);
  out.before = b.seenToasts.slice();
  out.a3 = b.go('f-s3'); out.t3 = b.shown(); out.q3 = b.S().state().queued;     // セット a が そろう：着いた 知らせは そのまま
  b.advance(4000); out.t3mid = b.shown();                                         // 着いた 知らせが 出て いる 間は まだ
  b.advance(1500); out.t3after = b.shown();                                       // 消えた あと に 1行
  b.advance(3400); out.t3still = b.shown();                                       // 出てから 4.5秒 は 出す（着いて 4.5〜5秒で 出る → 8.9秒め は まだ）
  b.advance(1200); out.t3gone = b.shown();
  b.advance(30000); out.all3 = b.seenToasts.slice(out.before.length);
  out.back = b.go('f-s3'); b.advance(30000); out.afterBack = b.seenToasts.filter(t => /セット/.test(t)).length;   // もどって きても 2回めは 無い
  out.a4 = b.go('f-s4'); b.advance(30000); out.sets = b.seenToasts.filter(t => /セット/.test(t));               // 2つめの セット
  out.visits = Object.keys(b.G().state.visits).sort();
  // 開き直す（同じ 保存）：もう そろって いる セットは 知らせない
  const c = boot('ok'); await flush(); c.advance(60000);
  out.reload = { seen: c.S().state().seen.sort(), toasts: c.seenToasts.filter(t => /セット/.test(t)), queued: c.S().state().queued, visits: Object.keys(c.G().state.visits).length };
  out.reGo = c.go('f-s1'); c.advance(30000); out.reToasts = c.seenToasts.filter(t => /セット/.test(t));
  out.asked = asked.filter(u => /sets/.test(u));
""")
    assert r["ready"]["ready"] and r["ready"]["based"] and r["ready"]["seen"] == []
    assert r["a1"] and r["a2"] and r["a3"] and r["a4"]
    assert "いち" in r["t1"] and "（1/4）" in r["t1"] and "セット" not in r["t1"]
    assert r["q2"] == 0 and not any("セット" in t for t in r["before"])           # 2/3 では 何も 出ない
    assert "さん" in r["t3"] and "（3/4）" in r["t3"] and "セット" not in r["t3"]  # 着いた 知らせを 書きかえない
    assert r["q3"] == 1
    assert r["t3mid"] == r["t3"]
    assert r["t3after"] == "✨ セット「てすと めぐり」が そろった！（3/3）"
    assert r["t3still"] == r["t3after"] and r["t3gone"] == ""
    assert r["all3"] == [r["t3"], r["t3after"]]                                    # 着いた 知らせ → セットの 1行、それ だけ
    assert r["afterBack"] == 1
    assert r["sets"] == ["✨ セット「てすと めぐり」が そろった！（3/3）", "✨ セット「ふたつめ めぐり」が そろった！（3/3）"]
    assert r["visits"] == ["f-s1", "f-s2", "f-s3", "f-s4"]
    assert r["reload"] == {"seen": ["a", "b"], "toasts": [], "queued": 0, "visits": 4}
    assert r["reGo"] and r["reToasts"] == []
    assert r["asked"] == [f"{city}-go/sets.json"] * 2                              # 版の 中の 表 だけ・開く たびに 1回


@pytest.mark.parametrize("city,lines", CITIES)
def test_two_sets_finishing_at_once_show_one_line_each_in_turn(city, lines):
    r = game(city, lines, r"""
  const b = boot('ok'); await flush();
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000); b.go('f-s4'); b.advance(9000);
  out.n0 = b.seenToasts.filter(t => /セット/.test(t)).length;
  b.go('f-s3'); out.arr = b.shown(); out.q = b.S().state().queued; b.advance(40000);
  out.seq = b.seenToasts.slice(-3);
""")
    assert r["n0"] == 0 and r["q"] == 2
    assert r["seq"] == [r["arr"], "✨ セット「てすと めぐり」が そろった！（3/3）", "✨ セット「ふたつめ めぐり」が そろった！（3/3）"]


@pytest.mark.parametrize("city,lines", CITIES)
def test_earlier_visits_count_at_once_and_last_missing_spot_gets_a_star(city, lines):
    r = game(city, lines, r"""
  mem.set(CITY + '-go:walk', JSON.stringify({ v: 1, visits: { 'f-s1': { t: 5 }, 'f-s2': { t: 6 } }, guide: 'f-s3', pos: null }));
  const b = boot('ok'); await flush();
  out.rows = b.S().rows().map(r => [r.id, r.n, r.total, r.last]);
  out.html = b.S().albumHTML();
  b.destination.fire('pointerdown'); out.list = b.rows();
  b.destination.fire('change');
  T += 600; b.G().moveTo(1.0001, 1); out.picked = b.destination.options.find(o => o.value === 'f-s3').textContent;   // 動いて いる 間の 書き直し でも ★ は のこる
  b.go('f-s3'); b.advance(30000); b.destination.fire('pointerdown'); out.after = b.rows();
  out.toasts = b.seenToasts.filter(t => /セット/.test(t));
  out.html2 = b.S().albumHTML();
""")
    assert r["rows"] == [["a", 2, 3, "f-s3"], ["b", 1, 3, ""]]
    assert "セット めぐり 0/2" in r["html"] and "てすと めぐり 2/3" in r["html"] and "★ さん" in r["html"]
    star = [t for t in r["list"] if "★" in t]
    assert len(star) == 1 and re.fullmatch(r"★ さん（[\d.]+k?m）", star[0]), r["list"]
    assert re.fullmatch(r"★ さん（[\d.]+k?m）", r["picked"]), r["picked"]
    # s3 に 着くと a が そろい、b は「よん」が あと 1つ
    assert r["toasts"] == ["✨ セット「てすと めぐり」が そろった！（3/3）"]
    star2 = [t for t in r["after"] if "★" in t]
    assert len(star2) == 1 and star2[0].startswith("★ よん（"), r["after"]
    assert not any("★" in t for t in r["after"] if t.startswith("✓"))            # めぐった 名所に ★ は つけない
    assert "セット めぐり 1/2" in r["html2"] and "✓ てすと めぐり 3/3" in r["html2"]


@pytest.mark.parametrize("city,lines", CITIES)
@pytest.mark.parametrize("mode", ["throwstore", "badstore", "junkstore"])
def test_broken_storage_still_plays_and_fires_once(city, lines, mode):
    r = game(city, lines, r"""
  const b = boot(MODE); await flush();
  out.goal = b.G().guide && b.G().guide.id;
  out.ok = [b.go('f-s1'), b.go('f-s2'), b.go('f-s3')]; b.advance(40000);
  b.go('f-s3'); b.advance(40000);
  out.sets = b.seenToasts.filter(t => /セット/.test(t));
  out.html = b.S().albumHTML().length > 0;
""", mode)
    assert r["goal"] == "f-s1" and r["ok"] == [True, True, True]
    assert r["sets"] == ["✨ セット「てすと めぐり」が そろった！（3/3）"]
    assert r["html"]


@pytest.mark.parametrize("city,lines", CITIES)
@pytest.mark.parametrize("mode", ["nosets", "reject", "never", "junk", "html", "nomodule"])
def test_missing_or_broken_sets_file_leaves_the_game_as_it_was(city, lines, mode):
    r = game(city, lines, r"""
  const b = boot(MODE); await flush();
  out.goal = b.G().guide && b.G().guide.id; out.status = b.status.textContent;
  b.destination.fire('pointerdown'); out.list = b.rows();
  out.ok = [b.go('f-s1'), b.go('f-s2'), b.go('f-s3'), b.go('f-s4')]; out.last = b.shown(); b.advance(60000);
  out.toasts = b.seenToasts.slice();
  out.html = b.S() ? b.S().albumHTML() : '';
  out.state = b.S() ? b.S().state() : null;
  b.destination.fire('pointerdown'); out.list2 = b.rows();
""", mode)
    base = game(city, lines, r"""
  const b = boot('nomodule'); await flush();
  out.goal = b.G().guide && b.G().guide.id; out.status = b.status.textContent;
  b.destination.fire('pointerdown'); out.list = b.rows();
  out.ok = [b.go('f-s1'), b.go('f-s2'), b.go('f-s3'), b.go('f-s4')]; out.last = b.shown(); b.advance(60000);
  out.toasts = b.seenToasts.slice();
  b.destination.fire('pointerdown'); out.list2 = b.rows();
""", "nomodule")
    assert r["goal"] == "f-s1" and r["ok"] == [True] * 4
    for k in ("goal", "status", "list", "ok", "last", "toasts", "list2"):
        assert r[k] == base[k], k                                                  # セットの 表が 無い ときと まったく 同じ
    assert r["html"] == "" and not any("★" in t for t in r["list"] + r["list2"])
    assert not any("セット" in t for t in r["toasts"])
    if r["state"]:
        assert r["state"]["ready"] is False and r["state"]["queued"] == 0


@pytest.mark.parametrize("city,lines", CITIES)
def test_sets_arriving_after_a_set_was_already_complete_stay_quiet(city, lines):
    """前の 回で そろえた 人：開いた とき に「そろった！」と 言わない（その 回に そろった とき だけ）。"""
    r = game(city, lines, r"""
  mem.set(CITY + '-go:walk', JSON.stringify({ v: 1, visits: { 'f-s1': { t: 5 }, 'f-s2': { t: 6 }, 'f-s3': { t: 7 } }, guide: 'f-s4', pos: null }));
  const b = boot('ok'); await flush(); b.advance(60000);
  out.start = b.seenToasts.slice(); out.seen = b.S().state().seen;
  out.html = b.S().albumHTML();
  b.go('f-s4'); b.advance(40000); out.sets = b.seenToasts.filter(t => /セット/.test(t));
""")
    assert r["start"] == [] and r["seen"] == ["a"]
    assert "セット めぐり 1/2" in r["html"]
    assert r["sets"] == ["✨ セット「ふたつめ めぐり」が そろった！（3/3）"]


# ---- 行き先の 表の ★（edition-walk.js）----
def test_goal_rows_are_unchanged_without_a_mark_and_star_only_the_marked_unvisited_row():
    r = node(DOM + r"""
const document = { createElement: t => new El(t) }; const window = {};
eval(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'));
const W = window.nsgEditionWalk;
const mkSel = ids => { const s = new El('select'); s.ownerDocument = document; s.value = ''; for (const v of ids) { const o = new El('option'); o.value = v; o.textContent = v; s.appendChild(o); } return s; };
const spots = [{ id: 'a', name: 'あ', x: 100 }, { id: 'b', name: 'い', x: 300 }, { id: 'c', name: 'う', x: 50 }], dist = (m, s) => Math.abs(s.x - m.x);
const run = v => { const sel = mkSel(['a', 'b', 'c']); sel.value = 'b'; W.sortGoals(sel, spots, { x: 0 }, dist, v); const t = W.goalText(sel, spots, { x: 10 }, dist, v); return { rows: sel.options.map(o => o.textContent), t }; };
const out = { plain: run({}) };
W.setGoalMark(id => id === 'b' || id === 'c'); out.marked = run({}); out.visited = run({ c: { t: 1 } });
W.setGoalMark(() => { throw new Error('x'); }); out.thrown = run({});
W.setGoalMark(null); out.cleared = run({}); W.setGoalMark('x'); out.junk = run({});
console.log(JSON.stringify(out));
""")
    plain = {"rows": ["う（50m）", "あ（100m）", "い（290m）"], "t": "い（290m）"}
    assert r["plain"] == plain == r["cleared"] == r["junk"] == r["thrown"]
    assert r["marked"] == {"rows": ["★ う（50m）", "あ（100m）", "★ い（290m）"], "t": "★ い（290m）"}
    assert r["visited"]["rows"] == ["あ（100m）", "★ い（290m）", "✓ う（50m）"]      # めぐった 名所には つけない


# ---- つなぎ方・ほかの 版 ----
@pytest.mark.parametrize("city,_", CITIES)
def test_city_pages_load_the_module_before_the_game_and_call_it_on_first_arrival(city, _):
    html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
    assert html.count('<script defer src="nishio-go/city-sets.js"></script>') == 1
    assert html.index('src="nishio-go/edition-walk.js"') < html.index('src="nishio-go/city-sets.js"') < html.index(f'src="{city}-go/game.js"')
    src = (ROOT / f"{city}-go" / "game.js").read_text(encoding="utf-8")
    assert src.count("window.nsgCitySets?.arrived?.(id)") == 1


@pytest.mark.parametrize("name", OTHERS)
def test_nishio_and_the_other_towns_do_not_load_sets(name):
    html = (ROOT / f"{name}-go.html").read_text(encoding="utf-8")
    assert "city-sets" not in html
    assert not (ROOT / f"{name}-go" / "sets.json").exists()


def test_module_does_nothing_without_an_edition_and_asks_no_outside_host():
    src = (ROOT / "nishio-go" / "city-sets.js").read_text(encoding="utf-8")
    assert "http://" not in src and "https://" not in src
    assert "localStorage" not in src and "sessionStorage" not in src               # 保存は 使わない（さんぽの 記録から 数える だけ）
    assert "Audio" not in src and "innerHTML" not in src
    r = node(r"""
const fs = require('fs'); let asked = 0, timers = 0;
const run = win => { const window = win, document = { createElement: () => ({}), head: { appendChild() {} }, addEventListener() {}, getElementById: () => null };
  const fetch = () => { asked++; return Promise.reject(new Error('x')); }; const setTimeout = () => { timers++; return 0; }, clearTimeout = () => {};
  eval(fs.readFileSync('nishio-go/city-sets.js', 'utf8')); return window.nsgCitySets; };
const a = run({}), b = run({ NSG_EDITION: {} }), c = run({ NSG_EDITION: { id: '' } });
console.log(JSON.stringify({ asked, timers, r: [a, b, c].map(S => [S.arrived('f-x'), S.mark('f-x'), S.albumHTML(), S.rows().length, S.state().ready]) }));
""")
    assert r == {"asked": 0, "timers": 0, "r": [[0, False, "", 0, False]] * 3}


def test_album_asks_the_module_safely():
    cards = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    i = cards.index("  function citySetsHTML() {")
    fn = cards[i:cards.index("\n  }\n", i) + 5]
    r = node(r"""
const out = [];
for (const w of [undefined, {}, { nsgCitySets: {} }, { nsgCitySets: { albumHTML: () => '<details class="gd-sets"></details>' } }, { nsgCitySets: { albumHTML() { throw new Error('x'); } } }, { nsgCitySets: { albumHTML: () => null } }]) {
  const window = w;
  %s
  out.push(citySetsHTML());
}
console.log(JSON.stringify(out));
""" % fn)
    assert r == ["", "", "", '<details class="gd-sets"></details>', "", ""]
    # まちの 版の めぐり帳（行き先の 表と 同じ 名所の ます）の 前に だけ 出す
    j = cards.index("+ citySetsHTML()")
    assert cards.rindex("if (cb) {", 0, j) > cards.rindex("if (v.tab === 'book') {", 0, j)
    assert cards.count("+ citySetsHTML()") == 1


# ---- レビューの 直し（2026-12-13）----
CATS = {"神社 めぐり": "shrine", "お寺 めぐり": "temple", "公園 めぐり": "park", "駅 めぐり": "station"}


@pytest.mark.parametrize("city,_", CITIES)
def test_a_set_named_after_a_category_holds_every_spot_of_that_category(city, _):
    """「神社 めぐり」と 名づけた なら、その まちの 神社（名所の 表の 分類）を ぜんぶ。名所が ふえた のに セットに 入って いないと 落ちる。"""
    spots = json.loads((ROOT / f"{city}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]
    for s in json.loads((ROOT / f"{city}-go" / "sets.json").read_text(encoding="utf-8"))["sets"]:
        if s["name"] in CATS:
            want = sorted(x["id"] for x in spots if x["cat"] == CATS[s["name"]])
            assert sorted(s["spots"]) == want, (city, s["name"])
            assert "%dか所" % len(want) in s["why"], s["why"]


def test_anjo_shrines_include_the_new_one_and_hekinan_temples_are_not_called_all():
    anjo = {s["id"]: s for s in json.loads((ROOT / "anjo-go" / "sets.json").read_text(encoding="utf-8"))["sets"]}
    assert "anjo-tanabata-jinja" in anjo["shrines"]["spots"] and len(anjo["shrines"]["spots"]) == 4
    hek = {s["id"]: s for s in json.loads((ROOT / "hekinan-go" / "sets.json").read_text(encoding="utf-8"))["sets"]}
    assert hek["ohama-teramachi"]["name"] == "大浜てらまちの お寺"
    assert not any(s["name"] == "お寺 めぐり" for s in hek.values())


def test_doc_numbers_match_the_data():
    doc = (ROOT / "docs" / "city-sets.md").read_text(encoding="utf-8")
    n = lambda c, cat: sum(1 for x in json.loads((ROOT / f"{c}-go" / "spots.json").read_text(encoding="utf-8"))["spots"] if x["cat"] == cat)
    assert "安城の 駅は %d駅" % n("anjo", "station") in doc
    assert "碧南の お寺は %dか所" % n("hekinan", "temple") in doc
    assert "6か所 まで" not in doc and doc.count("3〜6か所") >= 3


@pytest.mark.parametrize("city,lines", CITIES)
def test_a_set_line_overwritten_within_two_seconds_comes_back_once(city, lines):
    r = game(city, lines, r"""
  const b = boot('ok'); await flush();
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000);
  b.go('f-s3'); b.advance(5200); out.first = b.shown();
  b.G().toast('🏠 たてものの 名前', 2500); out.over = b.shown();            // 出て 1秒 たたない うちに 上書き
  b.advance(2400); out.mid = b.shown();                                      // 上書きの 知らせが 出て いる 間は 待つ
  b.advance(1300); out.again = b.shown();                                    // 消えた あと、もう 1回
  b.G().toast('🏠 また たてもの', 2500); b.advance(30000);                    // 2回めの 上書き：もう 出し直さない
  out.n = b.seenToasts.filter(t => /セット/.test(t)).length; out.q = b.S().state().queued;
  // 2秒 より あとの 上書きは 出し直さない
  const c = boot('ok'); await flush();
  c.go('f-s4'); c.advance(9000);
  out.c0 = c.seenToasts.filter(t => /セット/.test(t)).length;
""")
    line = "✨ セット「てすと めぐり」が そろった！（3/3）"
    assert r["first"] == line and r["over"] == "🏠 たてものの 名前"
    assert r["mid"] == "🏠 たてものの 名前" and r["again"] == line
    assert r["n"] == 2 and r["q"] == 0


@pytest.mark.parametrize("city,lines", CITIES)
def test_a_set_line_left_alone_for_two_seconds_is_not_repeated(city, lines):
    r = game(city, lines, r"""
  const b = boot('ok'); await flush();
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000);
  b.go('f-s3'); b.advance(5200); b.advance(2300); out.still = b.shown();
  b.G().toast('🏠 たてものの 名前', 2500); b.advance(30000);
  out.n = b.seenToasts.filter(t => /セット/.test(t)).length;
""")
    assert r["still"].startswith("✨ セット") and r["n"] == 1


@pytest.mark.parametrize("city,lines", CITIES)
@pytest.mark.parametrize("why", ["dialog", "hidden", "clear"])
def test_set_line_waits_while_a_window_is_open_or_the_page_is_hidden(city, lines, why):
    r = game(city, lines, r"""
  const WHY = process.argv[3];
  const b = boot('ok'); await flush();
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000);
  const hold = on => { if (WHY === 'dialog') b.document.dialog = on; else if (WHY === 'hidden') b.document.hidden = on; else b.document.els.walkClear = on ? {} : null; };
  hold(true);
  b.go('f-s3'); b.advance(60000);                       // 待ち回数（20秒）を こえても 出さない
  out.during = b.seenToasts.filter(t => /セット/.test(t)).length; out.q = b.S().state().queued;
  hold(false); b.advance(1200); out.after = b.shown();
  b.advance(30000); out.n = b.seenToasts.filter(t => /セット/.test(t)).length;
""", why)
    assert r["during"] == 0 and r["q"] == 1
    assert r["after"] == "✨ セット「てすと めぐり」が そろった！（3/3）" and r["n"] == 1


@pytest.mark.parametrize("city,lines", CITIES)
def test_album_section_starts_closed_on_every_screen_and_remembers_only_real_taps(city, lines):
    r = game(city, lines, r"""
  out.start = [];
  for (const h of [568, 844, 1180, 320]) { const b = boot('ok'); b.window.innerHeight = h; await flush(); out.start.push(b.S().albumHTML().slice(0, 44)); }
  const b = boot('ok'); await flush();
  for (const f of b.document.lis.toggle || []) f({ target: { open: true, classList: { contains: () => true } } });   // 塗り直しで 出る toggle では 覚えない
  out.afterToggle = b.S().state().open;
  b.clickOther(); out.afterOther = b.S().state().open;
  b.clickSummary(false); out.opened = [b.S().state().open, b.S().albumHTML().slice(0, 44)];
  b.clickSummary(true); out.closed = [b.S().state().open, b.S().albumHTML().slice(0, 44)];
  out.sum = b.S().albumHTML();
""")
    shut = '<details class="gd-sets"><summary>セット めぐり 0/2</summary>'
    assert r["start"] == [shut[:44]] * 4
    assert r["afterToggle"] is False and r["afterOther"] is False
    assert r["opened"] == [True, '<details class="gd-sets" open><summary>セット めぐり 0/2'[:44]]
    assert r["closed"] == [False, shut[:44]]
    assert r["sum"].startswith(shut)                                            # 見出し 1行に n/N


@pytest.mark.parametrize("city,lines", CITIES)
def test_slow_sets_file_is_asked_once_more_quietly(city, lines):
    r = game(city, lines, r"""
  const b = boot('slow1'); await flush();
  out.r0 = b.S().state().ready; out.goal = b.G().guide.id;
  b.advance(5900); await flush(); out.n1 = asked.filter(u => /sets/.test(u)).length;
  b.advance(200); await flush(); b.advance(1000); await flush();
  out.n2 = asked.filter(u => /sets/.test(u)).length; out.r2 = b.S().state().ready; out.toasts = b.seenToasts.slice();
  b.go('f-s1'); b.go('f-s2'); b.go('f-s3'); b.advance(30000); out.sets = b.seenToasts.filter(t => /セット/.test(t)).length;
  // ずっと 来ない：取り直しは 1回 だけ
  asked.length = 0; const c = boot('never'); await flush();
  for (let i = 0; i < 10; i++) { c.advance(7000); await flush(); }
  out.never = asked.filter(u => /sets/.test(u)).length; out.nr = c.S().state().ready; out.ngo = c.go('f-s1');
  // 返事が 来て 中身が だめ（404・こわれた 字）：取り直さない
  out.bad = [];
  for (const m of ['nosets', 'html', 'junk']) { asked.length = 0; const d = boot(m); await flush(); for (let i = 0; i < 4; i++) { d.advance(7000); await flush(); } out.bad.push(asked.filter(u => /sets/.test(u)).length); }
  asked.length = 0; const e = boot('reject'); await flush(); for (let i = 0; i < 4; i++) { e.advance(7000); await flush(); } out.rej = asked.filter(u => /sets/.test(u)).length;
""", "slow1")
    assert r["r0"] is False and r["goal"] == "f-s1" and r["n1"] == 1
    assert r["n2"] == 2 and r["r2"] is True and r["toasts"] == []               # 知らせは 出さない（静かに）
    assert r["sets"] == 1
    assert r["never"] == 2 and r["nr"] is False and r["ngo"] is True
    assert r["bad"] == [1, 1, 1] and r["rej"] == 2


def test_star_sits_before_the_name_and_both_writers_agree():
    r = node(DOM + r"""
const document = { createElement: t => new El(t) }; const window = {};
eval(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'));
const W = window.nsgEditionWalk;
const sel = new El('select'); sel.ownerDocument = document;
const spots = [{ id: 'a', name: 'ながい ながい 名前の 名所', x: 100 }, { id: 'b', name: 'い', x: 300 }], dist = (m, s) => Math.abs(s.x - m.x);
for (const s of spots) { const o = new El('option'); o.value = s.id; sel.appendChild(o); }
W.setGoalMark(id => id === 'a');
const out = [];
for (const v of [{}, { a: { t: 1 } }]) for (const id of ['a', 'b']) {
  sel.value = id; W.sortGoals(sel, spots, { x: 0 }, dist, v);
  const listed = sel.options.find(o => o.value === id).textContent, t = W.goalText(sel, spots, { x: 0 }, dist, v);
  out.push([listed, t, sel.options.find(o => o.value === id).textContent]);
}
console.log(JSON.stringify(out));
""")
    assert all(a == b == c for a, b, c in r), r                                 # 並べ直しと 書き直しで 字が 食いちがわない
    assert r[0][0] == "★ ながい ながい 名前の 名所（100m）"                      # ★ は 名前の 前（とじた 表で 切れない）
    assert r[1][0] == "い（300m）" and r[2][0] == "✓ ながい ながい 名前の 名所（100m）" and "★" not in r[2][0]


def test_card_note_does_not_overwrite_the_set_line():
    cards = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    i = cards.index("    const stayNote = c => {")
    fn = cards[i:cards.index("\n    };\n", i) + 8]
    assert fn.count("/^🏁/.test(te.textContent || '')") == 1                    # 前から ある 行は そのまま
    r = node(r"""
const out = [];
for (const [show, text] of [[true, '✨ セット「駅 めぐり」が そろった！（3/3）'], [false, '✨ セット「駅 めぐり」が そろった！（3/3）'], [true, '🏁 ついたよ'], [true, '🏠 たてもの'], [true, 'セットの 話']]) {
  let T = 1e6, noteAt = -1e9; const performance = { now: () => (T += 5000) }; const said = [];
  const te = { textContent: text, classList: { contains: () => show } };
  const document = { getElementById: () => te }, window = { nishioGo: { toast: t => said.push(t) } };
  %s
  stayNote({ disp: 'えき' }); out.push(said.length);
}
console.log(JSON.stringify(out));
""" % fn)
    assert r == [0, 1, 0, 1, 1]
