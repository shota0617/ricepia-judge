"""安城・碧南：1つめに 着いた あと、2つめ・3つめ が 早く 来る（2026-12-14 店主「最初の 1分」）。

はかった（390×844・手本どおりに タップ・空の 保存）：2つめに 着く まで 46〜64秒（岡崎は 7〜8秒）。
・まっすぐ いちばん 近い 名所 でも、めいろ では 大回り（碧南駅 → 藤井達吉現代美術館：まっすぐ 224m・道のり 840m）
  → つぎの 行き先は めいろの 道のりで いちばん 近い 名所（nishio-go/edition-walk.js の routeGoal。安城・碧南の game.js だけ が 使う）
・手本の 指が 形合わせの ピースへ 寄り道 させ、3マス先 しか 指さない
  → 安城・碧南 だけ、1〜2か所 めぐった 間は 行き先への 道すじの 8マス先（だめなら 6マス先・3マス先）を 指す（nishio-go/pixel.js の demoNextPath・demoNextPick）
岡崎・西尾・蒲郡・高浜・幸田・1つめ・3つめ より あと は 前の まま。
どれも node で 関数・game.js を 動かして 確かめる（ブラウザは 使わない）。直す 前の ファイルでは ふるまいで 落ちる。
"""
import json
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]


def node(js, *args):
    out = subprocess.run(["node", "-e", js, *args], cwd=ROOT, capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr[-3000:]
    return json.loads(out.stdout.strip().splitlines()[-1])


# めいろの まね：1マス 24m（地図の 3タイル）。緯度・経度 0.001度 ≒ 111m。
# 「壁」：x が WALL と WALL+1 の 間は、y が YLO〜YHI の 行 だけ 通れない（東へ 行くには 南か 北へ 大回り）
MAZE = r"""
const KM = 111320;
const toTile = (lat, lng) => ({ x: (lng - 1) * KM / 8, y: (1.02 - lat) * KM / 8 });
const cellOf = (lat, lng) => { const t = toTile(lat, lng); return [Math.floor(t.x / 3), Math.floor(t.y / 3)]; };
let WALL = null, YLO = 0, YHI = 0, UNK = null, ON = true;
const maze = { K: 3, on: () => ON,
  type: (x, y) => (UNK && UNK(x, y) ? -1 : 1),
  open: (x, y, dx, dy) => !(WALL !== null && dx && Math.min(x, x + dx) === WALL && y >= YLO && y <= YHI) };
const dist = (a, b) => { const r = Math.PI / 180, dl = (b.lat - a.lat) * r, dn = (b.lng - a.lng) * r, h = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dn / 2) ** 2; return 12742000 * Math.asin(Math.min(1, Math.sqrt(h))); };
"""

WALK = r"""
const fs = require('fs');
const window = {};
eval(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'));
const W = window.nsgEditionWalk;
""" + MAZE


def test_route_goal_picks_the_shortest_maze_route_and_falls_back_to_straight():
    r = node(WALK + r"""
const me = { lat: 1.0, lng: 1.0 };
// a：東へ 334m（まっすぐ いちばん 近い）・b：北へ 400m・c：西へ 450m
const spots = [{ id: 'a', lat: 1.0, lng: 1.003 }, { id: 'b', lat: 1.0036, lng: 1.0 }, { id: 'c', lat: 1.0, lng: 0.99595 }];
const out = {};
const [mx, my] = cellOf(me.lat, me.lng);
out.open = [W.firstGoal(spots, me, dist, {}, 80), W.routeGoal(spots, me, dist, {}, 80, maze, toTile)];   // 壁が 無い：まっすぐと 同じ
WALL = mx + 1; YLO = my - 60; YHI = my + 60;                                                              // a の 前に 長い 壁
out.wall = [W.firstGoal(spots, me, dist, {}, 80), W.routeGoal(spots, me, dist, {}, 80, maze, toTile)];
const rc = W.routeCells(maze, toTile, me, spots, 40);
out.cells = rc.cells; out.seen = rc.seen;
WALL = mx + 1; YLO = -1e9; YHI = 1e9; const all = W.routeCells(maze, toTile, me, spots, 40); out.cut = [all.cells, all.seen]; YLO = my - 60; YHI = my + 60;   // a へは とどかない（壁が 地図の はしまで）
out.visited = W.routeGoal(spots, me, dist, { b: { t: 1 } }, 80, maze, toTile);                         // b は めぐった：のこりで 道のりの 短い c
out.none = [W.routeGoal(spots, me, dist, {}, 80, null, toTile), W.routeGoal(spots, me, dist, {}, 80, maze, null)];   // めいろ・地図の 関数が 無い：まっすぐ
ON = false; out.off = W.routeGoal(spots, me, dist, {}, 80, maze, toTile); ON = true;                     // 車・せかいちず：まっすぐ
UNK = (x, y) => x > mx + 1; out.unknown = W.routeGoal(spots, me, dist, {}, 80, maze, toTile); UNK = null;   // いちばん 近い 名所の あたりが まだ 読めて いない：くらべない
WALL = null;
out.one = W.routeGoal([spots[0]], me, dist, {}, 80, maze, toTile);
out.all = W.routeGoal(spots, me, dist, { a: { t: 1 }, b: { t: 1 }, c: { t: 1 } }, 80, maze, toTile);
const near = [{ id: 'n', lat: 1.0003, lng: 1.0 }, ...spots];                                              // 80m より 近い 名所は とばす（前と 同じ）
WALL = mx + 1; out.near = W.routeGoal(near, me, dist, {}, 80, maze, toTile);
const tie = [{ id: 'e', lat: 1.0, lng: 1.003 }, { id: 'w', lat: 1.0, lng: 0.997 }]; WALL = null;          // 同じ 道のり：まっすぐ 近い ほう（並びの 先）
out.tie = W.routeGoal(tie, me, dist, {}, 80, maze, toTile);
out.throws = W.routeGoal(spots, me, dist, {}, 80, { K: 3, on: () => true, type: () => { throw new Error('x'); }, open: () => true }, toTile);
console.log(JSON.stringify(out));
""")
    assert r["open"] == ["a", "a"], r
    assert r["wall"] == ["a", "b"], r                       # まっすぐ では a、めいろ では b
    assert (r["cells"][0] is None or r["cells"][0] > 40) and r["cells"][1] < 20, r["cells"]   # a は 大回り（さがす 枠の 外なら とどかない＝null）
    # とどかない 名所が あっても、いちばん 近い 名所の 1.5倍＋4マス で さがすのを やめる（6万マス まで 回らない）
    assert r["seen"] < 3000 and r["cut"][0][0] is None and r["cut"][0][1] < 20 and r["cut"][1] < 3000, (r["seen"], r["cut"])
    assert r["visited"] == "c"
    assert r["none"] == ["a", "a"] and r["off"] == "a" and r["unknown"] == "a"
    assert r["one"] == "a" and r["all"] == ""
    assert r["near"] == "b"
    assert r["tie"] == "e"
    assert r["throws"] == "a"


# ---- game.js を 動かす：着いた あとの つぎの 行き先 ----
GAME = r"""
const fs = require('fs'), vm = require('vm');
const CITY = process.argv[1], LINES = process.argv[2], MODE = process.argv[3];
class El {
  constructor(tag) { this.tag = tag; this.children = []; this._t = ''; this.className = ''; this.hidden = false; this.disabled = false; this.value = ''; this.ev = {}; this.parentNode = null;
    const el = this; this.classList = { toggle() {}, add() {}, remove() {}, contains: () => false }; }
  get textContent() { return this._t + this.children.map(c => c.textContent).join(''); }
  set textContent(v) { this.children = []; this._t = String(v); }
  set innerHTML(v) { this._t = String(v); }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  insertBefore(c, ref) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; const i = this.children.indexOf(ref); this.children.splice(i < 0 ? this.children.length : i, 0, c); return c; }
  removeChild(c) { this.children = this.children.filter(x => x !== c); c.parentNode = null; return c; }
  get firstChild() { return this.children[0] || null; }
  get options() { return this.children; }
  add(o) { this.appendChild(o); }
  setAttribute() {}
  addEventListener(k, f) { (this.ev[k] = this.ev[k] || []).push(f); }
  after() {}
}
""" + MAZE + r"""
const destination = new El('select'), status = new El('p'), toast = new El('div'), info = new El('div');
const document = { title: 'T｜x', els: { destination, walkStatus: status, toast, komeTalk: new El('p'), pxInfo: info, pxInfoBody: new El('div') },
  getElementById(id) { return this.els[id] || null; }, querySelector: () => null, querySelectorAll: () => [], createElement: t => new El(t), createTextNode: t => ({ textContent: t }) };
destination.ownerDocument = document;
// 出発（1,1）→ 駅（北 100m）。駅から：a は 東 334m（まっすぐ いちばん 近い）・b は 北 400m・c は 北 800m
const SPOTS = { spots: [{ id: 'st', name: 'えき', lat: 1.0009, lng: 1 }, { id: 'a', name: 'ひがし', lat: 1.0009, lng: 1.003 }, { id: 'b', name: 'きた', lat: 1.0045, lng: 1 }, { id: 'c', name: 'とおい', lat: 1.0081, lng: 1 }] };
const window = { NSG_EDITION: { id: CITY, center: [1, 1], region: { rings: [[[0, 0], [0, 10], [10, 10], [10, 0]]], bbox: {} } } };
if (MODE !== 'nopixel') window.nishioPixel = { maze, toTile };
if (MODE === 'off') ON = false;
const [sx, sy] = cellOf(1.0009, 1);
WALL = sx + 1; YLO = sy - 80; YHI = sy + 80;   // 駅の 東に 長い 壁（a へは 大回り）
const ctx = vm.createContext({ window, console, URL, document, AbortController, Date, fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve(SPOTS) }),
  Option: class extends El { constructor(name, id) { super('option'); this.textContent = name; this.value = id; } }, setInterval: () => 0, setTimeout: () => 0, clearTimeout: () => {} });
if (LINES) vm.runInContext(fs.readFileSync(CITY + '-go/lines.js', 'utf8'), ctx);
vm.runInContext(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'), ctx);
vm.runInContext(fs.readFileSync(CITY + '-go/game.js', 'utf8'), ctx);
(async () => {
  for (let i = 0; i < 10; i++) await new Promise(r => setImmediate(r));
  const G = window.nishioGo, out = { goals: [G.guide && G.guide.id] };
  for (let i = 0; i < 3; i++) { const g = G.guide; if (!g) break; G.moveTo(g.lat, g.lng); out.goals.push(G.checkinSpot(g.id) && G.guide ? G.guide.id : null); }
  out.toast = toast.textContent;
  console.log(JSON.stringify(out));
})().catch(e => { console.error(e); process.exit(1); });
"""


@pytest.mark.parametrize("city,lines", [("anjo", "ANJO_LINES"), ("hekinan", "HEKINAN_LINES")])
def test_anjo_and_hekinan_go_next_to_the_shortest_maze_route(city, lines):
    r = node(GAME, city, lines, "maze")
    assert r["goals"] == ["f-st", "f-b", "f-c", "f-a"], r       # 駅 → きた（道のり 短い）→ とおい → ひがし
    assert "きた" in r["toast"] or "とおい" in r["toast"] or "ひがし" in r["toast"]
    for mode in ("nopixel", "off"):                             # めいろが 無い・使えない：前と 同じ まっすぐ いちばん 近い
        r = node(GAME, city, lines, mode)
        assert r["goals"][:2] == ["f-st", "f-a"], (mode, r)


def test_okazaki_keeps_the_straight_nearest_goal():
    r = node(GAME, "okazaki", "", "maze")
    assert r["goals"][:2] == ["f-st", "f-a"], r                 # 岡崎は 変えない（めいろが あっても まっすぐ いちばん 近い）


def test_only_anjo_and_hekinan_game_use_route_goal():
    for city in ("anjo", "hekinan"):
        src = (ROOT / f"{city}-go" / "game.js").read_text(encoding="utf-8")
        assert "WALK.routeGoal(spots, position, dist, state.visits, WALK.NEXT_FAR, PX && PX.maze, PX && PX.toTile, reach)" in src
    for path in ("okazaki-go/game.js", "nishio-go/town-walk.js", "nishio-go/game.js"):
        p = ROOT / path
        if p.exists():
            assert "routeGoal" not in p.read_text(encoding="utf-8"), path


# ---- 手本の 指（nishio-go/pixel.js・min）----
PIX = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")
MIN = (ROOT / "nishio-go" / "min" / "pixel.js").read_text(encoding="utf-8")


def fn(src, name):
    m = re.search(r"function %s\(" % re.escape(name), src)
    assert m, name
    return src[m.start():src.index("\n}\n", m.start()) + 2]


def line(src, start):
    i = src.index(start)
    return src[i:src.index("\n", i) + 1]


# 道すじは 右へ まっすぐ（マス i は 画面の x = 100 + i*30）。EDGE より 右は 画面の 外（置けない）。行き先は マス GOAL
SPOT = r"""
const MZ_K = 3, TILE_M = 8, DEMO_AHEAD = 3, DEMO_SLOP_PX = 18, DEMO_NEAR_PX = 40, DEMO_HAND_TAP = 20, DEMO_CELLS = [0, -1, 1, -2, 2, 3, 4], DEMO_TILES = [[1, 1]];
let ED = 'anjo', VISITS = { s: { t: 1 } }, KIND = 'spot', GOAL = 30, EDGE = 1e9, BIGEDGE = 1e9, LAYOUTS = 0, PUZ = null;
const window = { innerWidth: 390, innerHeight: 844, NSG_EDITION: {}, nsgMazePuzzle: { state: () => PUZ || { hidden: true, path: [] } } }, document = { querySelectorAll: () => [] };
Object.defineProperty(window.NSG_EDITION, 'id', { get: () => ED });
const rp = { x: 1.5, y: 1.5 }, cv = { getBoundingClientRect: () => ({ left: 0, top: 0, right: 390, bottom: 700 }) }, $ = () => null, tiltBtn = null, tapS = { goal: null };
const toLatLng = (x, y) => ({ lat: y, lng: x }), toTile = () => ({ x: 0, y: 0 }), camTile = () => ({ x: 0, y: 0 });
const G = { spots: [], get guide() { return { id: 'g', kind: KIND, lat: 1.5, lng: GOAL * MZ_K + 1.5 }; }, get state() { return { visits: VISITS }; },
  dist: (a, b) => Math.hypot(a.lng - b.lng, a.lat - b.lat) * TILE_M, reachOf: () => 40 };
const tileClient = (x, y) => ({ x: 100 + (x - 1) / MZ_K * 30, y: 300 + (y - 1) * 10 });
const cellOf = q => Math.round((q.x - 100) / 30);
const tapDemoLayout = (q, first) => { LAYOUTS++; return q.x > EDGE || (first === 'big' && q.x > BIGEDGE) ? null : { up: false, side: '' }; };
const tapDemoWalks = () => true;
const tapDemoGoalSpot = () => null;
const demoFarEd = () => ['anjo', 'hekinan', 'okazaki'].includes(ED);
const mzRt = { path: null };
"""


def next_code(src, run):
    return (SPOT + line(src, "const CITY_EDS = ") + fn(src, "cityEd") + line(src, "const DEMO_FAR_MAX = ") + line(src, "const DEMO_NEXT_EDS = ")
            + fn(src, "demoFarPath") + fn(src, "demoFarPick") + fn(src, "demoFarOn") + (fn(src, "demoNextEd") if "function demoNextEd(" in src else "") + fn(src, "demoNextOn") + fn(src, "demoNextPath")
            + (line(src, "const demoNextMemo = ") if "const demoNextMemo = " in src else "") + fn(src, "demoNextPick") + fn(src, "tapDemoSpot")
            + "const mk = n => Array.from({ length: n + 1 }, (_, i) => [i, 0]);\n"
            + "const at = (n, route = true, first = false) => { const p = mk(n); if (route) mzRt.path = p; const sp = tapDemoSpot(p, first); return sp ? (sp.big ? cellOf(sp.q) + 'big' : cellOf(sp.q)) : null; };\n"
            + "const farOn = n => { mzRt.path = mk(n); return demoFarOn(false); };\n" + run)


@pytest.mark.parametrize("src", [PIX, MIN], ids=["pixel.js", "min/pixel.js"])
def test_hand_points_eight_cells_ahead_for_the_second_and_third_goal_in_anjo_and_hekinan(src):
    r = node(next_code(src, r"""
const out = {};
out.anjo = at(20); ED = 'hekinan'; out.hekinan = at(20); ED = 'anjo';
out.short = [4, 5, 6, 7, 9].map(n => at(n));                                   // 道すじが 短い：おわりの マス
out.two = (VISITS = { s: { t: 1 }, t: { t: 1 } }, at(20)); VISITS = { s: { t: 1 } };
out.three = (VISITS = { s: { t: 1 }, t: { t: 1 }, u: { t: 1 } }, at(20)); VISITS = { s: { t: 1 } };   // 3つめに 着いた あと：前の まま
out.first = (VISITS = {}, at(20)); VISITS = { s: { t: 1 } };                    // まだ どこにも 着いて いない（行き先が 遠い）：前の まま
out.others = ['okazaki', 'gamagori', 'takahama', 'kota', 'shop', 'city', undefined].map(id => { ED = id; return at(20); }); ED = 'anjo';
KIND = 'npc'; out.npc = at(20); KIND = 'spot';
out.trail = at(20, false);                                                       // ピースへの 道すじ（ゴールへの 道すじ では ない）：前の まま
EDGE = 100 + 30 * 7 + 5; out.edge7 = at(20); EDGE = 100 + 30 * 5 + 5; out.edge5 = at(20); EDGE = 100 + 30 * 3 + 5; out.edge3 = at(20); EDGE = 1e9;   // 8マス先が 画面の 外：7・6マス先、それも だめ：6マス先 から、それも だめ：3マス先
out.farOn = [farOn(20), (EDGE = 0, farOn(20)), (EDGE = 1e9, ED = 'okazaki', farOn(20)), (ED = 'anjo', VISITS = {}, farOn(40)), (VISITS = { s: { t: 1 } }, KIND = 'npc', farOn(20))]; KIND = 'spot';
out.path = [demoNextPath(mk(20), 8), demoNextPath(mk(3), 8), (ED = 'okazaki', demoNextPath(mk(20), 8))]; ED = 'anjo';
console.log(JSON.stringify(out));
"""))
    assert r["anjo"] == 8 and r["hekinan"] == 8, r
    assert r["short"] == [4, 5, 6, 7, 8], r["short"]       # 4〜7マス：おわりの マス。9マス：8マス先
    assert r["two"] == 8 and r["three"] == 3 and r["first"] == 3
    assert r["others"] == [3, 3, 3, 3, 3, 3, 3], r["others"]   # 岡崎・蒲郡・高浜・幸田・西尾は 変えない
    assert r["npc"] == 3 and r["trail"] == 3
    assert r["edge7"] == 7 and r["edge5"] == 5 and r["edge3"] == 3, r
    # ピースへ すりかえない：安城・碧南の 2つめ・3つめは 置けない ときも ゴールへの 道すじ。岡崎・1つめ（遠い）・人の 行き先は 前の まま
    assert r["farOn"] == [True, True, False, False, False], r["farOn"]
    assert r["path"][0] == [[0, 0], [6, 0], [7, 0], [8, 0]] and r["path"][1] is None and r["path"][2] is None


def test_quick_next_hand_after_walking_is_only_for_anjo_and_hekinan_until_the_third_goal():
    for src in (PIX, MIN):
        assert "const DEMO_NEXT_EDS = new Set(['anjo', 'hekinan']), DEMO_NEXT_GOALS = 3, DEMO_NEXT_AHEAD = [8, 6], DEMO_NEXT_KEEP_MS = 600;" in src
        assert "now - tapDemo.at >= DEMO_FIRST_WALK_MS && (mzGoalsDone() < 1 || (typeof demoNextOn === 'function' && demoNextOn()))" in src
        body = fn(src, "tapDemoSpot")
        assert "if (typeof demoNextPick === 'function') path = demoNextPick(path, first);" in body
        assert body.count("return ") == 4                     # 返す 所は ふやさない
        assert "const DEMO_TAP_MS = 900, DEMO_AHEAD = 3;" in src  # ほかの 待ち・3マス先は そのまま


@pytest.mark.parametrize("src", [PIX, MIN], ids=["pixel.js", "min/pixel.js"])
def test_hand_follows_the_piece_only_when_the_player_chose_the_puzzle_hint(src):
    r = node(next_code(src, r"""
const out = {};
out.states = [null, { hidden: false, choice: 'intro', gate: null }, { hidden: false, choice: '', gate: null }, { hidden: false, choice: 'maze', gate: null },
  { hidden: false, choice: 'puzzle', gate: null }, { hidden: false, choice: '', gate: [1, 1] }, { hidden: true, choice: 'puzzle', gate: null }].map(p => { PUZ = p; return [demoNextOn(), at(20)]; });
PUZ = null;
console.log(JSON.stringify(out));
"""))
    # パズルの ヒントを えらんだ・門が 開いた：前と 同じ 3マス先（ピースへの 道すじ）。ほかは 行き先への 8マス先
    assert r["states"] == [[True, 8], [True, 8], [True, 8], [True, 8], [False, 3], [False, 3], [True, 8]], r["states"]


@pytest.mark.parametrize("src", [PIX, MIN], ids=["pixel.js", "min/pixel.js"])
def test_first_tap_hand_stays_big_for_returning_players(src):
    r = node(next_code(src, r"""
const out = {};
out.fits = at(20, true, true);                                              // 大きい 手が 8マス先に 置ける
BIGEDGE = 100 + 30 * 5 + 5; out.six = at(20, true, true);                    // 8マス先 は 大きい 手が 入らない：6マス先 の 中で 大きい 手
BIGEDGE = 100 + 30 * 3 + 5; out.none = at(20, true, true); BIGEDGE = 1e9;    // どこも 大きい 手が 入らない：前と 同じ 大きい 手の 3マス先
out.normal = (BIGEDGE = 100 + 30 * 3 + 5, at(20)); BIGEDGE = 1e9;           // 許可を 聞いた あと（ふつうの 大きさ）は 8マス先
console.log(JSON.stringify(out));
"""))
    assert r["fits"] == "8big" and r["six"] == "5big" and r["none"] == "3big", r
    assert r["normal"] == 8, r


@pytest.mark.parametrize("src", [PIX, MIN], ids=["pixel.js", "min/pixel.js"])
def test_far_hand_search_is_reused_for_a_moment(src):
    r = node(next_code(src, r"""
const out = {}, p = mk(20); mzRt.path = p; EDGE = 0;                          // 横長の 画面：どこにも 置けない（いちばん 重い 場合）
LAYOUTS = 0; demoNextPick(p, false); out.first = LAYOUTS;
LAYOUTS = 0; demoNextPick(p, false); demoNextPick(p, false); out.again = LAYOUTS;
rp.x = 4.5; LAYOUTS = 0; demoNextPick(p, false); out.moved = LAYOUTS; rp.x = 1.5;
const q = mk(20); mzRt.path = q; LAYOUTS = 0; demoNextPick(q, false); out.newPath = LAYOUTS;
EDGE = 1e9;
console.log(JSON.stringify(out));
"""))
    assert r["first"] > 0 and r["again"] == 0, r                 # 同じ 道すじ・同じ マス：さがし直さない
    assert r["moved"] > 0 and r["newPath"] > 0, r                # お米が 動いた・道すじが 変わった：さがし直す


# 手本の 出る 時刻（tapDemoTick の earlyWalkDemo と ok の 2行 そのまま）：歩いて 止まって から 0.3秒で 出るか
def tick_code(src):
    body = fn(src, "tapDemoTick")
    early = line(body, "  const earlyWalkDemo = ")
    ok = line(body, "  const ok = active ")
    next_fns = (fn(src, "demoNextEd") if "function demoNextEd(" in src else "") + (fn(src, "demoNextOn") if "function demoNextOn(" in src else "")
    return (r"""
const DEMO_FIRST_WALK_MS = 300, DEMO_TAP_MS = 900, DEMO_IDLE_MS = 2000, DEMO_NEXT_EDS = new Set(['anjo', 'hekinan']), DEMO_NEXT_GOALS = 3;
let ED = 'anjo', VISITS = {}, DONE = 0;
const window = { NSG_EDITION: {}, nsgMazePuzzle: null }; Object.defineProperty(window.NSG_EDITION, 'id', { get: () => ED });
const document = { hidden: false };
const G = { get guide() { return { id: 'g', kind: 'spot' }; }, get state() { return { visits: VISITS }; } };
const CITY_EDS = new Set(['anjo', 'hekinan', 'okazaki', 'gamagori', 'takahama', 'kota']);
function cityEd() { return CITY_EDS.has(window.NSG_EDITION.id); }
const mzGoalsDone = () => DONE;
""" + next_fns + r"""
function shows(dt) {   // 歩いて 止まって から dt ms の とき 手本を 出すか
  const tapDemo = { walkMoved: true, walked: true, at: 0 }, now = dt, active = true, meiroPause = false, rp = { x: 1 }, mazeOn = () => true, howtoEl = { hidden: true };
  const mapCovered = () => false, edRead = false, tapS = { goal: null }, path = [[0, 0], [1, 0]], fresh = false, first = false;
""" + early + ok + r"""
  return ok;
}
const at = (ed, n, done) => { ED = ed; VISITS = {}; for (let i = 0; i < n; i++) VISITS['v' + i] = { t: 1 }; DONE = done; return [350, 700, 950].map(shows); };
console.log(JSON.stringify({ anjo1: at('anjo', 1, 1), hekinan2: at('hekinan', 2, 2), anjo3: at('anjo', 3, 3), okazaki1: at('okazaki', 1, 1), nishio1: at('city', 1, 1), first: at('okazaki', 0, 0) }));
""")


@pytest.mark.parametrize("src", [PIX, MIN], ids=["pixel.js", "min/pixel.js"])
def test_next_hand_comes_back_in_0_3s_only_for_anjo_and_hekinan_second_and_third(src):
    r = node(tick_code(src))
    assert r["anjo1"] == [True, True, True] and r["hekinan2"] == [True, True, True], r     # 0.35秒で もう 出る
    assert r["anjo3"] == [False, False, True], r                                           # 3つめに 着いた あと：前と 同じ 0.9秒
    assert r["okazaki1"] == [False, False, True] and r["nishio1"] == [False, False, True], r
    assert r["first"] == [True, True, True], r                                             # 1つめ まで：前から 0.3秒（どの まち も）


PUZZLE = r"""
const { create } = require('./nishio-go/path-puzzle.js');
const g = create(null, () => {}, () => {}, () => {});
const out = { start: g.state().choice };
g.flag(); out.intro = g.state().choice;
g.hint('puzzle'); g.flag(); out.puzzle = g.state().choice;
g.hint('maze'); g.flag(); out.maze = g.state().choice;
const h = create({ fitted: 1, treasures: 2 }, () => {}, () => {}, () => {}); h.flag(); out.fitted = h.state().choice;
g.hint(''); g.arrive(); out.arrive = g.state().choice;   // 着いた とき（3つめ から・ほかの まち）は 前と 同じ：お宝 0 なら パズルの 案内
console.log(JSON.stringify(out));
"""


def test_puzzle_flag_drops_only_the_automatic_intro_guide():
    r = node(PUZZLE)
    assert r == {"start": "intro", "intro": "", "puzzle": "puzzle", "maze": "maze", "fitted": "", "arrive": "puzzle"}, r


# 2つめ・3つめ の 間（flag(true)）は、ピースを そろえても 門を 開けない（宝箱への 寄り道を くり返さない）。flag(false) で 前と 同じ
HOLD = r"""
const { create } = require('./nishio-go/path-puzzle.js');
let now = 0, opened = 0;
const map = { valid: (x, y) => Math.abs(x) <= 5 && Math.abs(y) <= 5, open(x, y, dx, dy) { return this.valid(x, y) && this.valid(x + dx, y + dy); },
  unlock(x, y, dx, dy) { if (x !== 3 || y !== 0 || dx !== 1 || dy !== 0) return false; opened++; return true; } };
const titles = [];
function play(hold, choice) {
  const g = create(null, () => {}, t => titles.push(t), () => {});
  if (choice) g.hint(choice);
  const at = (x, y) => { if (hold !== null) g.flag(hold); g.tick(x, y, [], map, now += 50); return g.state(); };
  let s = at(0, 0);
  for (let n = 0; n < 2; n++) { for (const p of s.path.slice(1)) s = at(...p); }   // 拾って はめる
  for (let i = 0; i < 3; i++) s = at(...(s.path[1] || [0, 0]));
  return { fitted: s.fitted, gate: !!s.gate, choice: s.choice, toFlag: s.toFlag, assist: s.assist, title: titles.at(-1) };
}
const out = { hold: play(true, ''), free: play(false, ''), old: play(null, ''), picked: play(true, 'puzzle') };
console.log(JSON.stringify(out));
"""


def test_puzzle_gate_waits_while_the_hand_leads_to_the_second_and_third_place():
    r = node(HOLD)
    assert r["hold"]["fitted"] == 1 and r["hold"]["gate"] is False and r["hold"]["assist"] == "", r["hold"]
    for k in ("free", "old", "picked"):                          # 前と 同じ・えらんだ「パズルの ヒント」：門が 開く
        assert r[k]["gate"] is True, (k, r[k])
