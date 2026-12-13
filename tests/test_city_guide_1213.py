"""まちの 版（岡崎・安城・碧南）の「行き先と 道案内」（2026-12-13）。docs/city-guide.md

・しぼり：行き先の 表を 駅・寺社・公園・館 で しぼる（分け方は 名所の 表の 分類 cat だけ。いまの 行き先は のこす）。
・道のり：めいろの 道すじに そった 残り。「あと ◯m」（まっすぐ）より 小さく ならない。
・寄り道：道すじから 50m 以内の まだの 名所。着いたら めぐった ことに なる（行き先は そのまま）。開いて すぐ・着いて すぐ には 数えない。
・きょうの 3か所：日づけと まちで 決まる（保存は 使わない）。
・遠い 行き先（500m より 遠い）では、とちゅうの 名所を 知らせで 1回 だけ すすめる（行き先は 変えない）。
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
class El {
  constructor(tag) { this.tag = tag; this.children = []; this.textContent = ''; this.className = ''; this.disabled = false; this.hidden = false; this.ev = {}; this.attrs = {}; this.parentNode = null;
    const cls = new Set(); this.cls = cls;
    this.classList = { add: c => cls.add(c), remove: c => cls.delete(c), toggle(c, on) { if (on) cls.add(c); else cls.delete(c); }, contains: c => cls.has(c) }; }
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
const HAS = fs.existsSync('nishio-go/city-guide.js');
"""

# 版の game.js を 本物の まま 動かす。時計と 予約は 手で 進める。めいろの 道すじ（pixel.js の cityRoute）は、いまの 場所 から 行き先 までの まっすぐな 24m きざみ で まねる
GAME = DOM + r"""
const CITY = process.argv[1], LINES = process.argv[2];
const flush = async () => { for (let i = 0; i < 12; i++) await new Promise(r => setImmediate(r)); };
// いち（駅）：はじまりの 北 222m・に（寺）：いちの 北 56m・さん（駅）：いちの 北 445m・よん（公園）：さんの 北 220m・ご（城）：はじまりの 東 667m（道すじ から はなれて いる）
const SPOTS = { spots: [{ id: 's1', name: 'いち', lat: 1.002, lng: 1, cat: 'station' }, { id: 's2', name: 'に', lat: 1.0025, lng: 1, cat: 'temple' }, { id: 's3', name: 'さん', lat: 1.006, lng: 1, cat: 'station' },
  { id: 's4', name: 'よん', lat: 1.008, lng: 1, cat: 'park' }, { id: 's5', name: 'ご', lat: 1, lng: 1.006, cat: 'castle' }] };
let T = 1e12;
function boot(mode) {
  const mem = new Map();
  const document = { title: 'T｜x', body: null, head: new El('head'), activeElement: null, els: {}, getElementById(id) { return this.els[id] || null; }, querySelectorAll: () => [], querySelector: () => null,
    createElement: t => new El(t), createTextNode: t => ({ textContent: t }), hidden: false, dialog: false, lis: {}, addEventListener(k, f) { (this.lis[k] = this.lis[k] || []).push(f); } };
  const destination = new El('select'); destination.ownerDocument = document; destination.value = ''; destination.after = () => {};
  const status = new El('p'); status.after = () => {};
  const toast = new El('div'), label = new El('label'), sheet = new El('section');
  Object.assign(document.els, { destination, walkStatus: status, toast, sheet, komeTalk: new El('p'), pxInfo: new El('div'), pxInfoBody: new El('div') });
  document.querySelector = q => (/label/.test(q) ? label : /role="dialog"/.test(q) ? (document.dialog ? {} : null) : null);
  const window = { innerHeight: 844 };
  if (mode === 'throwstore') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no storage'); } });
  else if (mode === 'badstore') window.localStorage = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); }, removeItem() { throw new Error('x'); } };
  else window.localStorage = { getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, v), removeItem: k => mem.delete(k) };
  if (mode === 'short') window.matchMedia = () => ({ matches: true });
  window.NSG_EDITION = { id: CITY, center: [1, 1], region: { rings: [[[0, 0], [0, 10], [10, 10], [10, 0]]], bbox: {} } };
  const timers = [], ticks = [], asked = [];
  class FakeDate extends Date { constructor(...a) { if (a.length) super(...a); else super(T); } static now() { return T; } }
  const fetch = url => { asked.push(String(url)); return /spots\.json/.test(url) ? Promise.resolve({ ok: true, json: () => Promise.resolve(SPOTS) }) : Promise.resolve({ ok: false, status: 404, json: () => Promise.reject(new Error('404')) }); };
  const ctx = vm.createContext({ window, console, URL, document, AbortController, Date: FakeDate, fetch,
    Option: class extends El { constructor(name, id) { super('option'); this.textContent = name; this.value = id; } }, setInterval: (f, ms) => { ticks.push({ f, ms }); return ticks.length; },
    setTimeout: (f, ms) => { timers.push({ f, at: T + (ms || 0) }); return timers.length; }, clearTimeout: n => { if (timers[n - 1]) timers[n - 1].f = null; } });
  if (LINES) vm.runInContext(fs.readFileSync(CITY + '-go/lines.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'), ctx);
  if (mode !== 'nomodule' && HAS) vm.runInContext(fs.readFileSync('nishio-go/city-guide.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(CITY + '-go/game.js', 'utf8'), ctx);
  const G = () => window.nishioGo, S = () => window.nsgCityGuide || null;
  let routeOn = true;
  window.nishioPixel = { cityRoute: () => {
    const g = G().guide, me = G().me;
    if (!routeOn || !g) return null;
    const n = Math.max(1, Math.floor(G().dist(me, g) / 24)), pts = [];
    for (let i = 0; i < n; i++) pts.push({ lat: me.lat + (g.lat - me.lat) * i / n, lng: me.lng + (g.lng - me.lng) * i / n });
    return { gid: g.id, pts };
  } };
  const seenToasts = [];
  const shown = () => (toast.classList.contains('show') ? toast.textContent : '');
  const note = () => { const t = shown(); if (t && seenToasts[seenToasts.length - 1] !== t) seenToasts.push(t); };
  const advance = ms => {
    const end = T + ms;
    for (;;) { const due = timers.filter(t => t.f && t.at <= end).sort((a, b) => a.at - b.at)[0]; if (!due) break; T = Math.max(T, due.at); const f = due.f; due.f = null; f(); note(); }
    T = end;
  };
  // 道案内の 見直し（0.5秒 ごとの 予約）を 1回 動かす
  const tick = () => { for (const t of ticks) if (t.ms === 500) t.f(); note(); };
  const pick = id => { destination.value = id; destination.fire('change'); };
  const move = (lat, lng) => { T += 600; G().moveTo(lat, lng); note(); };
  const arrive = id => { const s = G().spots.find(x => x.id === id); pick(id); move(s.lat, s.lng); const r = G().checkinSpot(id); note(); return r; };
  const rows = () => destination.options.map(o => o.textContent);
  const chips = () => { const r = sheet.children.find(c => c.id === 'walkThemes'); return r ? r.children.filter(b => !b.hidden).map(b => b.textContent) : null; };
  const press = text => { const r = sheet.children.find(c => c.id === 'walkThemes'), b = r && r.children.find(x => x.textContent.startsWith(text)); if (b) b.fire('click'); return !!b; };
  const badge = cls => { const e = label.children.find(c => c.className === cls); return e && !e.hidden ? e.textContent : ''; };
  const visited = () => Object.keys(G().state.visits).sort();
  return { window, document, destination, toast, status, label, sheet, advance, tick, pick, move, arrive, G, S, rows, chips, press, badge, visited, shown, seenToasts, asked, ticks, mem, route: on => { routeOn = on; } };
}
const num = t => { const m = /([0-9.]+)(k?m)/.exec(t || ''); return m ? parseFloat(m[1]) * (m[2] === 'km' ? 1000 : 1) : NaN; };
(async () => {
  const out = {};
  SCENARIO
  console.log(JSON.stringify(out));
})().catch(e => { console.error(e); process.exit(1); });
"""

PURE = DOM + r"""
const window = {};
if (HAS) eval(fs.readFileSync('nishio-go/city-guide.js', 'utf8'));
const S = window.nsgCityGuide || null;
const dist = (a, b) => { const rad = Math.PI / 180, dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad, h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2; return 12742000 * Math.asin(Math.min(1, Math.sqrt(h))); };
const real = c => JSON.parse(fs.readFileSync(c + '-go/spots.json', 'utf8')).spots.map(s => ({ ...s, id: 'f-' + s.id, kind: 'spot' }));
const out = {};
if (S) { SCENARIO }
console.log(JSON.stringify(out));
"""


def bare(row):
    """行の 字から しるし（★・☀・✓）と 距離を 外した 名前。"""
    return re.sub(r"^(?:[★☀✓] )+", "", row).split("（")[0]


def node(js, *args):
    r = subprocess.run(["node", "-e", js, *args], cwd=ROOT, capture_output=True, text=True, timeout=30)
    assert r.returncode == 0, r.stderr[-3000:]
    return json.loads(r.stdout)


def game(scenario, city="okazaki", lines=""):
    return node(GAME.replace("SCENARIO", scenario), city, lines)


def pure(scenario):
    return node(PURE.replace("SCENARIO", scenario))


# ---- A：しぼり ----

def test_themes_come_only_from_the_cat_already_in_spots_json():
    r = pure("""
for (const c of ['okazaki', 'anjo', 'hekinan']) { const sp = real(c);
  out[c] = { chips: S.themesIn(sp).map(t => t.label), by: Object.fromEntries(S.THEMES.map(t => [t.label, sp.filter(s => S.themeOf(s) === t.id).map(s => [s.name, s.cat])])), none: sp.filter(s => !S.themeOf(s)).map(s => s.cat),
    pools: S.THEMES.map(t => S.pool(sp, {}, t.id, c).length), all: S.pool(sp, {}, '', c).length, n: sp.length }; }
out.odd = [S.themeOf(null), S.themeOf({}), S.themeOf({ cat: 7 }), S.themeOf({ cat: 'spot', kind: 'station' }), S.themeOf({ cat: 'art' })];
""")
    want = {"駅": {"station"}, "寺社": {"shrine", "temple"}, "公園": {"park"}, "館": {"museum", "art"}}
    for c in ("okazaki", "anjo", "hekinan"):
        d = r[c]
        assert d["chips"] == ["駅", "寺社", "公園", "館"], c
        for label, cats in want.items():
            assert d["by"][label] and all(cat in cats for _, cat in d["by"][label]), (c, label)
        # 分けられない 名所（城・見どころ・史跡・役所）は「ぜんぶ」に だけ 出る
        assert d["none"] and not (set(d["none"]) & {"station", "shrine", "temple", "park", "museum", "art"}), c
        assert sum(d["pools"]) + len(d["none"]) == d["n"] == d["all"], c
        # 名所の 表には 新しい 分類の 欄を 足して いない（今 ある cat だけ を 使う）
        raw = json.loads((ROOT / f"{c}-go/spots.json").read_text(encoding="utf-8"))["spots"]
        assert all("kind" not in s and "theme" not in s and isinstance(s.get("cat"), str) for s in raw), c
    # 名前から 決めた 分け方と 食いちがわない（「◯◯駅」は 駅・「◯◯神社／寺」は 寺社・「◯◯公園」は 公園）
    for c in ("okazaki", "anjo", "hekinan"):
        names = {label: [n for n, _ in rows] for label, rows in r[c]["by"].items()}
        for s in json.loads((ROOT / f"{c}-go/spots.json").read_text(encoding="utf-8"))["spots"]:
            n = s["name"].split("（")[0]
            if n.endswith("駅"):
                assert s["name"] in names["駅"], s["name"]
            if n.endswith(("神社", "八幡宮")):
                assert s["name"] in names["寺社"], s["name"]
    assert r["odd"] == ["", "", "", "", "kan"]


def test_filter_keeps_the_current_goal_and_puts_every_row_back():
    r = pure("""
const mk = ids => { const sel = new El('select'); sel.value = ''; for (const id of ids) { const o = new El('option'); o.value = id; o.textContent = id; sel.appendChild(o); } return sel; };
const spots = [{ id: 'a', cat: 'station' }, { id: 'b', cat: 'temple' }, { id: 'c', cat: 'station' }, { id: 'd', cat: 'sight' }];
const sel = mk(['a', 'b', '-visited-', 'c', 'd']); sel.value = 'b';
out.noTheme = [S.filter(sel, spots, {}), sel.options.map(o => o.value)];   // 画面が 無い（ボタンが 無い）間は しぼらない
out.unf0 = S.unfilter(sel); out.ens0 = S.ensure(sel, 'a');
""")
    assert r["noTheme"] == [0, ["a", "b", "-visited-", "c", "d"]]
    assert r["unf0"] == 0 and r["ens0"] is False


@pytest.mark.parametrize("city,lines", CITIES)
def test_chips_narrow_the_list_and_never_change_the_goal(city, lines):
    r = game("""
const b = boot(); await flush(); b.tick();
out.chips = b.chips(); out.goal0 = b.G().guide.id; b.destination.fire('pointerdown'); out.all = b.rows();
out.pressed = b.press('公園'); out.park = b.rows(); out.goal1 = b.G().guide.id; out.value1 = b.destination.value;
b.destination.fire('pointerdown'); out.parkOpen = b.rows();
b.press('駅'); out.station = b.rows();
b.press('ぜんぶ'); out.back = b.rows(); out.stashed = b.S().state().stashed;
b.press('☀'); out.today = b.rows().length; out.t3 = b.S().today3(b.G().spots, {}, CITY).map(x => x.name);
out.aria = b.sheet.children[0].children.map(x => x.attrs['aria-pressed']);
""", city, lines)
    assert r["chips"] == ["ぜんぶ", "駅", "寺社", "公園", "☀ きょう 0/3"]      # 無い なかま（館）の ボタンは 出さない
    assert r["goal0"] == "f-s1" and len(r["all"]) == 5
    assert r["pressed"] and r["goal1"] == "f-s1" and r["value1"] == "f-s1"     # 行き先は 変えない
    assert [bare(x) for x in r["park"]] == ["いち", "よん"]           # いまの 行き先 ＋ 公園
    assert r["parkOpen"] == r["park"]                                          # 表を 開く 前の 並べ直しの あとも しぼった まま
    assert [bare(x) for x in r["station"]] == ["いち", "さん"]
    assert sorted(bare(x) for x in r["back"]) == sorted(["いち", "に", "さん", "よん", "ご"]) and r["stashed"] == 0
    assert r["today"] == 4 or (r["today"] == 3 and "いち" in r["t3"])           # きょうの 3か所（＋ いまの 行き先）
    assert r["aria"].count("true") == 1 and r["aria"][-1] == "true"


@pytest.mark.parametrize("city,lines", CITIES)
def test_next_goal_stays_in_the_theme_until_the_theme_is_done(city, lines):
    r = game("""
const b = boot(); await flush(); b.tick();
b.press('公園'); out.r1 = b.arrive('f-s1'); out.next1 = b.G().guide.id; out.rows1 = b.rows();
out.r2 = b.arrive('f-s4'); out.next2 = b.G().guide.id; out.value2 = b.destination.value; out.rows2 = b.rows();
const c = boot(); await flush(); c.tick(); c.arrive('f-s1'); out.plain = c.G().guide.id;
const s = boot('short'); await flush(); s.tick(); s.press('公園'); s.destination.fire('pointerdown'); out.shortRows = s.rows().length; s.arrive('f-s1'); out.shortNext = s.G().guide.id;
""", city, lines)
    assert r["r1"] is True and r["plain"] == "f-s3"        # しぼらない とき：いつもの とおり 近い まだの 名所（に は 56m で とばす）
    assert r["next1"] == "f-s4"                            # 公園で しぼって いる：つぎも 公園
    assert [bare(x) for x in r["rows1"]] == ["よん"]
    # 公園を ぜんぶ めぐった：いつもの えらび方に もどる。その 名所の 行は 表に もどって えらばれて いる（「ぜんぶ めぐった」に ならない）
    assert r["r2"] is True and r["next2"] in ("f-s3", "f-s2") and r["value2"] == r["next2"]
    assert not any("ぜんぶ めぐった" in x for x in r["rows2"])
    # 横向きの 低い 画面では しぼりの 行を 出さない ので、しぼりも かけない
    assert r["shortRows"] == 5 and r["shortNext"] == "f-s3"


# ---- B：道のり ----

def test_route_length_is_never_shorter_than_the_straight_line():
    r = pure("""
const me = { lat: 1, lng: 1 }, goal = { lat: 1.003, lng: 1.002 };
const bent = [{ lat: 1, lng: 1 }, { lat: 1, lng: 1.002 }, { lat: 1.003, lng: 1.002 }], straight = [0, 1, 2, 3].map(i => ({ lat: 1 + 0.003 * i / 4, lng: 1 + 0.002 * i / 4 }));
out.bent = S.routeMeters(bent, me, goal, dist); out.straight = S.routeMeters(straight, me, goal, dist); out.line = dist(me, goal);
out.short = S.routeMeters([{ lat: 1, lng: 1 }], me, goal, dist);   // 道すじが ゴールの 手前で 終わって いても、のこりは 足す
out.bad = [S.routeMeters([], me, goal, dist), S.routeMeters(null, me, goal, dist), S.routeMeters([{ lat: NaN, lng: 1 }], me, goal, dist), S.routeMeters(bent, null, goal, dist)];
""")
    assert r["bent"] > r["line"] + 100 and abs(r["bent"] - (222.4 + 333.6)) < 3
    assert abs(r["straight"] - r["line"]) < 0.5 and r["straight"] >= r["line"] - 1e-6
    assert abs(r["short"] - r["line"]) < 1e-6
    assert r["bad"] == [None, None, None, None]


@pytest.mark.parametrize("city,lines", CITIES)
def test_route_badge_sits_under_the_distance_badge_and_agrees_with_it(city, lines):
    r = game("""
const b = boot(); await flush(); b.tick();
out.at0 = [b.badge('walk-dist'), b.badge('walk-route')];
const seen = [];
for (let i = 1; i <= 12; i++) { b.move(1 + 0.00015 * i, 1 + (i % 2 ? 0.0001 : 0)); if (i % 3 === 0) b.tick(); seen.push([num(b.badge('walk-dist')), num(b.badge('walk-route'))]); }
out.seen = seen;
b.pick('f-s4'); out.far = [b.badge('walk-dist'), b.badge('walk-route')];
b.route(false); b.tick(); out.lost = [b.badge('walk-dist'), b.badge('walk-route')];
b.route(true); b.tick(); out.again = b.badge('walk-route');
out.order = b.label.children.map(c => c.className); out.hiddenFromReader = b.label.children.map(c => c.attrs['aria-hidden']);
""", city, lines)
    assert r["at0"] == ["あと 220m", "道のり 220m"]
    assert r["order"] == ["walk-dist", "walk-route"] and r["hiddenFromReader"] == ["true", "true"]
    assert all(route >= line for line, route in r["seen"]), r["seen"]         # 動いて いる 間も、道のりが「あと」より 小さく ならない
    assert r["far"][0].startswith("あと ") and r["far"][1].startswith("道のり ") and num_py(r["far"][1]) >= num_py(r["far"][0])
    assert r["lost"][0].startswith("あと ") and r["lost"][1] == ""            # 道すじが 無い 間は 道のりを 出さない（うその 数を 出さない）
    assert r["again"].startswith("道のり ")


def num_py(text):
    m = re.search(r"([0-9.]+)(k?m)", text)
    return float(m.group(1)) * (1000 if m.group(2) == "km" else 1)


# ---- C：寄り道 ----

def test_detours_are_unvisited_spots_within_50m_of_the_route():
    r = pure("""
const pts = []; for (let i = 0; i <= 40; i++) pts.push({ lat: 1 + 0.00022 * i, lng: 1 });   // 北へ 約 970m の 道すじ
const E = m => 1 + m / (111320 * Math.cos(Math.PI / 180));
const spots = [{ id: 'on', name: 'うえ', lat: 1.003, lng: 1 }, { id: 'e30', name: 'ひがし30', lat: 1.004, lng: E(30) }, { id: 'e49', name: 'ひがし49', lat: 1.005, lng: E(49) }, { id: 'e60', name: 'ひがし60', lat: 1.006, lng: E(60) },
  { id: 'done', name: 'すみ', lat: 1.002, lng: 1 }, { id: 'goal', name: 'ゴール', lat: 1.0088, lng: 1 }, { id: 'past', name: 'うしろ', lat: 0.999, lng: 1 }, { id: 'bad', name: 'x', lat: NaN, lng: 1 }];
const me = pts[0];
out.list = S.detours(pts, spots, { done: { t: 1 } }, 'goal', me, dist).map(d => [d.id, Math.round(d.off), Math.round(d.d)]);
out.off = [S.offRoute(pts, spots[2]), S.offRoute(pts, spots[3]), S.offRoute(pts, spots[6]), S.offRoute([], spots[0]), S.offRoute([pts[0]], { lat: 1, lng: E(10) })].map(x => Math.round(x));
out.none = [S.detours([], spots, {}, 'goal', me, dist).length, S.detours(pts, spots, {}, 'goal', null, dist).length];
out.lim = S.DETOUR_M;
""")
    assert r["lim"] == 50
    assert [x[0] for x in r["list"]] == ["on", "e30", "e49"]            # 近い 順。めぐった 名所・行き先・60m はなれた 名所・うしろの 名所は 入らない
    assert [x[1] for x in r["list"]] == [0, 30, 49]
    assert r["off"][:3] == [49, 60, 111] and r["off"][3] is None and r["off"][4] == 10
    assert r["none"] == [0, 0]


@pytest.mark.parametrize("city,lines", CITIES)
def test_arriving_at_a_detour_counts_and_keeps_the_goal(city, lines):
    r = game("""
const b = boot(); await flush(); b.tick();
b.pick('f-s4'); b.tick(); b.advance(8000);
out.marks = b.G().cityDetours; out.list = b.S().state().detours.map(d => d.id);
b.move(1.0015, 1); out.early = b.visited();                 // いち まで 56m：まだ
b.move(1.0018, 1); out.atS1 = b.visited(); out.goal = b.G().guide.id; out.value = b.destination.value; out.toast = b.shown(); out.rows = b.rows();
out.saved = JSON.parse(b.mem.get(CITY + '-go:walk')).visits;
b.advance(5000); b.tick(); out.marks2 = b.G().cityDetours.map(d => d.id);
b.move(1.0018, 1); out.twice = b.visited().length;         // 同じ 名所を 2回 数えない
b.move(1, 1.006); out.offRoute = b.visited();              // 道すじ から はなれた 名所（ご）は 寄り道に しない：そばへ 行っても 数えない
""", city, lines)
    assert [d["id"] for d in r["marks"]] == ["f-s1", "f-s2", "f-s3"] == r["list"]
    assert all(re.fullmatch(r"[0-9.]+k?m", d["text"]) for d in r["marks"])        # 地図の 札は 距離の 数字 だけ
    assert r["marks"][0]["text"] == "220m"
    assert r["early"] == [] and r["atS1"] == ["f-s1"]
    assert r["goal"] == "f-s4" and r["value"] == "f-s4"                            # 行き先は そのまま
    assert "いち" in r["toast"] and "（1/5）" in r["toast"] and "つぎは" not in r["toast"]
    assert any(x.startswith("✓ いち") for x in r["rows"])
    assert list(r["saved"]) == ["f-s1"]
    assert "f-s1" not in r["marks2"] and r["twice"] == 1
    assert r["offRoute"] == ["f-s1"]


@pytest.mark.parametrize("city,lines", CITIES)
def test_a_spot_already_next_to_you_is_not_counted_until_you_come_back(city, lines):
    r = game("""
const b = boot(); await flush(); b.tick();
b.move(1.0018, 1); b.tick();                                // いち の 22m 手前に いる（行き先は いち。まだ 着いた ことに して いない）
b.pick('f-s4'); b.tick(); out.list0 = b.S().state().detours.map(d => d.id);
b.move(1.0019, 1); b.move(1.002, 1); out.near = b.visited(); // そばで 動いた だけ では 数えない（えらんで すぐ「着いた」に ならない）
b.move(1.001, 1); b.tick(); out.list1 = b.S().state().detours.map(d => d.id);
b.move(1.0019, 1); out.back = b.visited();
// 着いた 直後：となりの 名所（に：56m）は 寄り道に なるが、着いた あつかいの 近さ（40m）に 入る までは 数えない
const c = boot(); await flush(); c.tick(); c.arrive('f-s1'); c.tick(); out.next = c.G().guide.id; c.move(1.0021, 1); out.chain = c.visited(); c.move(1.0023, 1); out.chain2 = c.visited(); out.goal2 = c.G().guide.id;
""", city, lines)
    assert "f-s1" not in r["list0"] and r["near"] == []
    assert "f-s1" in r["list1"] and r["back"] == ["f-s1"]
    assert r["next"] == "f-s3" and r["chain"] == ["f-s1"]
    assert r["chain2"] == ["f-s1", "f-s2"] and r["goal2"] == "f-s3"


# ---- D：きょうの 3か所 ----

def test_todays_three_depend_only_on_the_local_date_and_the_city():
    r = pure("""
const day = (y, m, d, h) => new Date(y, m - 1, d, h || 12);
for (const c of ['okazaki', 'anjo', 'hekinan']) { const sp = real(c), ids = (dt, v) => S.today3(sp, v || {}, c, dt).map(x => x.id);
  const a = ids(day(2026, 12, 13, 0)), b = ids(day(2026, 12, 13, 23)), rev = S.today3(sp.slice().reverse(), {}, c, day(2026, 12, 13)).map(x => x.id);
  const week = new Set(); for (let d = 13; d < 20; d++) week.add(ids(day(2026, 12, d)).join());
  const t0 = S.dayStart(day(2026, 12, 13));
  const old = ids(day(2026, 12, 13), { [a[0]]: { t: t0 - 1 } }), now = S.today3(sp, { [a[0]]: { t: t0 + 5 } }, c, day(2026, 12, 13));
  out[c] = { a, same: a.join() === b.join() && a.join() === rev.join(), week: week.size, old, now, other: S.today3(sp, {}, 'x' + c, day(2026, 12, 13)).map(x => x.id).join() !== a.join(),
    known: a.every(id => sp.some(s => s.id === id)), junk: S.today3(sp, { [a[0]]: 7, [a[1]]: null, zz: { t: 'x' } }, c, day(2026, 12, 13)).length }; }
out.edge = [S.today3([], {}, 'a').length, S.today3(null, null, 'a').length, S.today3([{ id: 'p', name: 'P' }], {}, 'a').length, S.ymdLocal(new Date(2026, 0, 5, 23, 59)), S.ymdLocal(new Date(NaN)).length];
const src = fs.readFileSync('nishio-go/city-guide.js', 'utf8'); out.storage = /localStorage|sessionStorage|indexedDB|document\\.cookie/.test(src); out.net = /fetch\\(|XMLHttpRequest|https?:\\/\\//.test(src); out.random = /Math\\.random/.test(src);
""")
    for c in ("okazaki", "anjo", "hekinan"):
        d = r[c]
        assert len(d["a"]) == 3 == len(set(d["a"])) and d["known"] and d["same"], c    # 同じ 日は 朝も 夜も・名所の 並びが ちがっても 同じ 3か所
        assert d["week"] >= 6 and d["other"], c                                      # 日・まちが ちがえば 変わる
        assert d["a"][0] not in d["old"] and len(d["old"]) == 3, c                   # きのう までに めぐった 名所は 入れない（つぎの 名所が 入る）
        assert [x["id"] for x in d["now"]] == d["a"] and d["now"][0]["done"] is True  # きょう めぐった 名所は ✓ で のこる（3か所は 変わらない）
        assert d["junk"] == 3, c
    assert r["edge"] == [0, 0, 1, "2026-01-05", 10]
    assert r["storage"] is False and r["net"] is False and r["random"] is False     # 保存・通信・乱数を 使わない


def test_todays_unvisited_rows_get_a_sun_mark_after_the_star():
    js = DOM + r"""
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'), ctx);
const W = ctx.window.nsgEditionWalk;
const spots = [{ id: 'a', name: 'あ', x: 100 }, { id: 'b', name: 'い', x: 300 }, { id: 'c', name: 'う', x: 50 }], dist = (m, s) => Math.abs(s.x - m.x);
const mkSel = ids => { const sel = new El('select'); sel.ownerDocument = { createElement: t => new El(t) }; for (const id of ids) { const o = new El('option'); o.value = id; o.textContent = id; sel.appendChild(o); } return sel; };
const run = v => { const sel = mkSel(['a', 'b', 'c']); sel.value = 'b'; W.sortGoals(sel, spots, { x: 0 }, dist, v); const t = W.goalText(sel, spots, { x: 10 }, dist, v); return { rows: sel.options.map(o => o.textContent), t }; };
const out = { plain: run({}) };
ctx.window.nsgCityGuide = { dayMark: id => id !== 'a' }; out.sun = run({}); out.visited = run({ c: { t: 1 } });
W.setGoalMark(id => id === 'b'); out.both = run({});
ctx.window.nsgCityGuide = { dayMark() { throw new Error('x'); } }; W.setGoalMark(null); out.throws = run({});
ctx.window.nsgCityGuide = { dayMark: 7 }; out.junk = run({});
console.log(JSON.stringify(out));
"""
    r = node(js)
    assert r["plain"] == {"rows": ["う（50m）", "あ（100m）", "い（290m）"], "t": "い（290m）"}
    assert r["sun"] == {"rows": ["☀ う（50m）", "あ（100m）", "☀ い（290m）"], "t": "☀ い（290m）"}
    assert r["visited"]["rows"] == ["あ（100m）", "☀ い（290m）", "✓ う（50m）"]       # めぐった 名所に ☀ は つけない
    assert r["both"]["rows"] == ["☀ う（50m）", "あ（100m）", "★ ☀ い（290m）"] and r["both"]["t"] == "★ ☀ い（290m）"
    assert r["throws"] == r["plain"] == r["junk"]


@pytest.mark.parametrize("city,lines", CITIES)
def test_today_chip_counts_and_works_without_storage(city, lines):
    r = game("""
for (const mode of ['ok', 'throwstore', 'badstore']) {
  const b = boot(mode); await flush(); b.tick();
  const t3 = b.S().today3(b.G().spots, b.G().state.visits, CITY).map(x => x.id);
  b.destination.fire('pointerdown'); const sun = b.rows().filter(x => x.includes('☀')).length;
  const first = t3.find(id => id !== 'f-s2') || t3[0]; b.arrive(first); b.tick();
  out[mode] = { n: t3.length, sun, chip: b.chips().slice(-1)[0], still: b.S().today3(b.G().spots, b.G().state.visits, CITY).map(x => x.id).join() === t3.join(), visited: b.visited().length };
}
""", city, lines)
    for mode in ("ok", "throwstore", "badstore"):
        d = r[mode]
        assert d["n"] == 3 and d["sun"] == 3, mode
        assert d["chip"] == "☀ きょう 1/3" and d["still"] and d["visited"] == 1, mode   # 保存が 無い・こわれて いても 同じ


# ---- E：遠い 行き先の とちゅう ----

def test_suggestion_needs_a_far_goal_and_a_spot_on_the_way():
    r = pure("""
const list = [{ id: 'n', name: 'ちかい', d: 120 }, { id: 'f', name: 'とおい', d: 400 }];
out.pick = [S.suggestPick(501, list), S.suggestPick(500, list), S.suggestPick(900, []), S.suggestPick(NaN, list), S.suggestPick(900, null)].map(x => (x ? x.id : null));
// 道すじの 手前の 名所を 先に・行き先 より 遠い 名所と 道すじの おわり（行き先の すぐ そば）の 名所は すすめない
const way = [{ id: 'late', d: 300, at: 900, frac: 0.6 }, { id: 'early', d: 450, at: 200, frac: 0.13 }, { id: 'end', d: 100, at: 1400, frac: 0.93 }, { id: 'beyond', d: 950, at: 100, frac: 0.07 }];
out.way = [S.suggestPick(900, way), S.suggestPick(900, way.slice(2)), S.suggestPick(900, way.slice(0, 1))].map(x => (x ? x.id : null));
const pts = []; for (let i = 0; i <= 10; i++) pts.push({ lat: 1 + 0.0002 * i, lng: 1 });
const n = S.nearOnRoute(pts, { lat: 1.001, lng: 1.0002 }); out.near = [Math.round(n.off), Math.round(n.at), Math.round(n.total)];
out.line = S.suggestLine('よん', '890m', 'いち', '220m'); out.far = S.FAR_M; out.ms = S.SUGGEST_MS;
""")
    assert r["far"] == 500 and r["pick"] == ["n", None, None, None, None]
    assert r["way"] == ["early", None, "late"]
    assert r["near"] == [22, 111, 221]
    assert "よん" in r["line"] and "890m" in r["line"] and "いち" in r["line"] and "220m" in r["line"]
    assert r["ms"] >= 4500                                                          # 着いた 知らせ より 短く しない（動きを へらす 設定でも 同じ 長さ）


@pytest.mark.parametrize("city,lines", CITIES)
def test_far_goal_suggests_a_spot_on_the_way_once_and_keeps_the_goal(city, lines):
    r = game("""
const b = boot(); await flush(); b.tick(); b.advance(3000); b.tick();
out.first = [b.G().guide.id, b.seenToasts.slice()];          // 開いて すぐの 行き先では すすめない
b.pick('f-s4'); b.tick(); out.far = b.shown(); out.goal = b.G().guide.id; out.value = b.destination.value;
const at = T; b.advance(4600); out.stillAt4600 = b.shown(); b.advance(2500); out.gone = b.shown();
b.tick(); b.tick(); b.advance(9000); b.tick(); out.again = b.seenToasts.filter(t => t.includes('とちゅう')).length;   // 同じ 行き先では 1回 だけ
b.pick('f-s1'); b.tick(); b.advance(9000); out.near = b.seenToasts.filter(t => t.includes('とちゅう')).length;        // 近い 行き先（220m）では すすめない
b.pick('f-s3'); b.tick(); out.far2 = b.shown(); b.advance(9000);
b.pick('f-s5'); b.tick(); b.advance(9000); out.empty = b.seenToasts.filter(t => t.includes('とちゅう')).length;       // 遠い（670m）が、とちゅうに 名所が 無い
// ほかの 知らせが 出て いる 間は かぶせない：消えて から 出す
const c = boot(); await flush(); c.tick(); c.G().toast('べつの 知らせ', 3000); c.pick('f-s4'); c.tick(); out.busy = c.shown(); c.advance(3100); c.tick(); out.after = c.shown();
// 窓が 開いて いる 間も 待つ
const d = boot(); await flush(); d.tick(); d.document.dialog = true; d.pick('f-s4'); d.tick(); out.held = d.shown(); d.document.dialog = false; d.tick(); out.released = d.shown();
""", city, lines)
    assert r["first"][0] == "f-s1" and r["first"][1] == []
    assert "とちゅう" in r["far"] and "よん" in r["far"] and "いち" in r["far"] and "890m" in r["far"] and "220m" in r["far"]
    assert r["goal"] == "f-s4" and r["value"] == "f-s4"                           # すすめる だけ。行き先は 変えない
    assert r["stillAt4600"] == r["far"] and r["gone"] == ""                       # 6.5秒 出す
    assert r["again"] == 1 and r["near"] == 1
    assert "とちゅう" in r["far2"] and "さん" in r["far2"]                         # えらび直したら その 行き先で 1回
    assert r["empty"] == 2
    assert r["busy"] == "べつの 知らせ" and "とちゅう" in r["after"]
    assert r["held"] == "" and "とちゅう" in r["released"]


# ---- つなぎ：ページ・エンジン・ほかの 版 ----

@pytest.mark.parametrize("city,lines", CITIES)
def test_city_pages_load_the_module_once_before_the_game(city, lines):
    html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
    assert html.count('<script defer src="nishio-go/city-guide.js"></script>') == 1
    assert html.index('src="nishio-go/edition-walk.js"') < html.index('src="nishio-go/city-guide.js"') < html.index(f'src="{city}-go/game.js"')
    src = (ROOT / f"{city}-go" / "game.js").read_text(encoding="utf-8")
    assert "window.nsgCityGuide || null" in src and "checkinDetour(id)" in src
    assert not re.search(r"https?://(?!overpass)", (ROOT / "nishio-go" / "city-guide.js").read_text(encoding="utf-8"))


@pytest.mark.parametrize("page", OTHERS)
def test_nishio_and_town_walk_pages_do_not_load_it(page):
    assert "city-guide.js" not in (ROOT / f"{page}-go.html").read_text(encoding="utf-8")
    for f in ("nishio-go/game.js", "nishio-go/town-walk.js"):
        p = ROOT / f
        if p.exists():
            assert "nsgCityGuide" not in p.read_text(encoding="utf-8"), f


@pytest.mark.parametrize("city,lines", CITIES)
def test_game_runs_as_before_without_the_module(city, lines):
    r = game("""
const b = boot('nomodule'); await flush();
out.has = !!b.S(); out.r = b.arrive('f-s1'); out.next = b.G().guide.id; out.toast = b.shown(); out.rows = b.rows(); out.ticks = b.ticks.filter(t => t.ms === 500).length;
out.detour = b.G().checkinDetour('f-s2'); out.sheet = b.sheet.children.length; out.label = b.label.children.map(c => c.className);
""", city, lines)
    assert r["has"] is False and r["r"] is True and r["next"] == "f-s3"
    assert "いち" in r["toast"] and "さん" in r["toast"]
    assert not any("☀" in x for x in r["rows"]) and r["sheet"] == 0 and r["label"] == ["walk-dist"] and r["ticks"] == 0
    assert r["detour"] is False                                                   # 寄り道の 名所から 遠い：数えない


def test_module_does_nothing_outside_a_city_page():
    js = r"""
const fs = require('fs'), vm = require('vm');
const out = {};
for (const [name, win] of [['nishio', {}], ['noid', { NSG_EDITION: {} }]]) {
  let made = 0, timers = 0;
  const document = { createElement() { made++; return {}; }, head: { appendChild() {} }, getElementById: () => null, querySelector: () => null };
  const ctx = vm.createContext({ window: win, document, setInterval: () => { timers++; return 1; } });
  vm.runInContext(fs.readFileSync('nishio-go/city-guide.js', 'utf8'), ctx);
  const S = win.nsgCityGuide; S.tick(); S.shown(100);
  out[name] = { made, timers, moved: S.moved(), state: S.state(), next: S.nextGoal(null, [], {}, () => 0, {}), mark: S.dayMark('a') };
}
console.log(JSON.stringify(out));
"""
    r = node(js)
    for name in ("nishio", "noid"):
        d = r[name]
        assert d["made"] == 0 and d["timers"] == 0 and d["moved"] == 0 and d["next"] == "" and d["mark"] is False, name
        assert d["state"]["mounted"] is False and d["state"]["theme"] == ""


def test_engine_exports_the_route_and_draws_the_detour_badge_only_in_city_editions():
    src = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")
    assert src.count("window.nishioPixel.cityRoute = ") == 1
    line = next(x for x in src.splitlines() if "window.nishioPixel.cityRoute = " in x)
    assert line.startswith("if (typeof window !== 'undefined' && typeof cityEd === 'function' && cityEd()) ")
    call = next(x for x in src.splitlines() if "drawCityDetour(ox, oy, T, w, vh, dpr);" in x)
    assert call.strip().startswith("if (typeof cityEd === 'function' && cityEd() && mazeOn()) ")
    m = re.search(r"\nfunction drawCityDetour\(ox, oy, T, w, h, dpr\) \{\n.*?\n\}\n", src, re.S)
    assert m
    js = r"""
const calls = [];
const ctx = { save() {}, restore() {}, beginPath() {}, moveTo() {}, lineTo() {}, closePath() {}, fill() { calls.push(['fill']); }, fillRect(...a) { calls.push(['rect', ...a]); }, fillText(t, x, y) { calls.push(['text', t, x, y]); }, measureText: t => ({ width: t.length * 7 }) };
const toTile = (lat, lng) => ({ x: lng, y: lat });
let ED = true, window = {};
const cityEd = () => ED;
let G = { cityDetours: [{ lat: 10, lng: 10, text: '120m' }, { lat: 12, lng: 12, text: '<b>えき</b>' }, { lat: 14, lng: 14, text: '1.2km' }, { lat: 16, lng: 16, text: '90m' }, { lat: NaN, lng: 1, text: '10m' }] };
""" + m.group(0) + r"""
const run = () => { calls.length = 0; drawCityDetour(0, 0, 16, 390, 600, 2); return { texts: calls.filter(c => c[0] === 'text').map(c => c[1]), rects: calls.filter(c => c[0] === 'rect').length }; };
const out = { city: run() };
G = { cityDetours: [{ lat: 500, lng: 500, text: '50m' }] }; out.off = run();
G = {}; out.none = run(); G = { cityDetours: 'x' }; out.junk = run();
G = { cityDetours: [{ lat: 10, lng: 10, text: '120m' }] }; ED = false; out.nishio = run();
console.log(JSON.stringify(out));
"""
    r = node(js)
    assert r["city"] == {"texts": ["120m", "1.2km"], "rects": 3}     # 3つ まで・字は 距離の 数字 だけ（名前や 文は 地図に 書かない）
    assert r["off"] == {"texts": [], "rects": 0}                     # 画面の 外は 描かない
    assert r["none"] == r["junk"] == r["nishio"] == {"texts": [], "rects": 0}
    # 配る 用の コピー（nishio-go/min）も 元と そろって いる
    chk = subprocess.run(["node", "tools/strip-nishio.js", "--check"], cwd=ROOT, capture_output=True, text=True, timeout=120)
    assert chk.returncode == 0, chk.stdout[-800:] + chk.stderr[-800:]
    assert "drawCityDetour" in (ROOT / "nishio-go" / "min" / "pixel.js").read_text(encoding="utf-8")


def test_no_new_window_sound_or_start_screen():
    src = (ROOT / "nishio-go" / "city-guide.js").read_text(encoding="utf-8")
    code = "\n".join(x.split("//")[0] for x in src.splitlines())
    for bad in ("innerHTML", "outerHTML", "insertAdjacentHTML", "Audio", "role', 'dialog", "aria-modal", "alert(", "confirm(", "requestPermission", "addEventListener('touch"):
        assert bad not in code, bad
    assert "min-height:44px" in src                                  # ボタンは 指で 押せる 高さ
    assert "prefers-reduced-motion" not in src and "animation" not in src and "transition" not in src   # 動く ものは 足して いない（縮む 時間も 無い）
