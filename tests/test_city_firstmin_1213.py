"""まちの 版（岡崎・安城・碧南）：はじめの 1分（2026-12-13 店主「最初の 1分」）。

・はじめての 3か所：案内の 文の 右に 小さな 進み「まず 3か所：1/3」。3か所めで 消えて、その 端末では もう 出さない。
  保存が 無い・こわれて いる 端末では 出さない。窓・始まりの 画面・着いた ときの カードは 足さない。
・2つめ・3つめの 行き先は、いまの 場所から いちばん 近い まだの 名所（着いた あつかいの 中の となりは とばす。前から ある 決まり）。
・もどって きた 人：残して あった 行き先が もう めぐった 名所なら、いまの 場所から 近い まだの 名所に する。
・岡崎の 1つめ（城まで 8マス・角 1つ）：はじめての 人の 手本の 指は 道すじの おわり（行き先の そば）を 指す（1回の タップで 着く）。
  西尾・2つめ から・遠い 行き先・人の 行き先は 前の まま 3マス先。
どれも node で game.js・edition-walk.js・pixel.js の 関数を 動かして 確かめる（ブラウザは 使わない）。直す 前の ファイルでは ふるまいで 落ちる。
"""
import json
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CITIES = (("anjo", "ANJO_LINES"), ("hekinan", "HEKINAN_LINES"), ("okazaki", ""))

DOM = r"""
const fs = require('fs'), vm = require('vm');
const made = [];
class El {
  constructor(tag) { this.tag = tag; this.children = []; this._t = ''; this.className = ''; this.disabled = false; this.hidden = false; this.ev = {}; this.attrs = {}; this.parentNode = null; this.htmlSet = 0;
    const el = this, cls = () => el.className.split(/\s+/).filter(Boolean);
    this.classList = { add(c) { if (!cls().includes(c)) el.className = [...cls(), c].join(' '); }, remove(c) { el.className = cls().filter(x => x !== c).join(' '); },
      toggle(c, on) { const want = on === undefined ? !cls().includes(c) : !!on; if (want) this.add(c); else this.remove(c); return want; }, contains: c => cls().includes(c) };
    made.push(this); }
  get textContent() { return this._t + this.children.map(c => c.textContent).join(''); }
  set textContent(v) { for (const c of this.children) c.parentNode = null; this.children = []; this._t = String(v); }   // 本物と 同じ：字を 書くと 子は 消える
  set innerHTML(v) { this.htmlSet++; this._t = String(v); }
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
const document = { title: 'T｜x', body: null, activeElement: null, els: {}, getElementById(id) { return this.els[id] || null; }, querySelectorAll: () => [], querySelector: () => null, createElement: t => new El(t), createTextNode: t => ({ textContent: t }) };
const window = {};
"""

WALK = DOM + r"""
eval(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'));
const W = window.nsgEditionWalk;
const mem = {}, st = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); } };
const bad = { getItem: () => { throw new Error('x'); }, setItem: () => { throw new Error('x'); } };
"""

# game.js を まるごと 動かす。名所は 北へ 1列：いち 222m・に 334m・さん 445m・よん 667m・ご 1110m（どれも となりと 80m より はなれて いる）
GAME = DOM + r"""
const CITY = process.argv[1], LINES = process.argv[2];
const flush = async () => { for (let i = 0; i < 10; i++) await new Promise(r => setImmediate(r)); };
const SPOTS = { spots: [{ id: 's3', name: 'さん', lat: 1.004, lng: 1 }, { id: 's1', name: 'いち', lat: 1.002, lng: 1 }, { id: 's5', name: 'ご', lat: 1.01, lng: 1 }, { id: 's2', name: 'に', lat: 1.003, lng: 1 }, { id: 's4', name: 'よん', lat: 1.006, lng: 1 }] };
const mem = new Map();
const goodStore = { getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
// 1回 開く（store：'good'・'none'（localStorage が 取れない）・'throw'（読み書きで 例外））
async function open(store = 'good') {
  made.length = 0;
  const destination = new El('select'); destination.ownerDocument = document; destination.value = ''; destination.after = () => {};
  const status = new El('p'); status.after = () => {};
  const toast = new El('div'), label = new El('label'), info = new El('div'); info.hidden = true;
  document.els = { destination, walkStatus: status, toast, komeTalk: new El('p'), pxInfo: info, pxInfoBody: new El('div') };
  document.querySelector = q => (/label/.test(q) ? label : null);
  const window = {};
  if (store === 'good') window.localStorage = goodStore;
  else if (store === 'throw') window.localStorage = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); }, removeItem() { throw new Error('x'); } };
  else Object.defineProperty(window, 'localStorage', { get() { throw new Error('denied'); } });
  window.NSG_EDITION = { id: CITY, center: [1, 1], region: { rings: [[[0, 0], [0, 10], [10, 10], [10, 0]]], bbox: {} } };
  const ctx = vm.createContext({ window, console, URL, document, AbortController, Date, fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve(SPOTS) }),
    Option: class extends El { constructor(name, id) { super('option'); this.textContent = name; this.value = id; } }, setInterval: () => 0, setTimeout: () => 0, clearTimeout: () => {} });
  if (LINES) vm.runInContext(fs.readFileSync(CITY + '-go/lines.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(CITY + '-go/game.js', 'utf8'), ctx);
  await flush();
  const G = window.nishioGo;
  const badge = () => { const e = status.children.find(x => x.className === 'walk-first3'); return e ? e.textContent : ''; };
  const arrive = () => { const g = G.guide; G.moveTo(g.lat, g.lng); return G.checkinSpot(g.id); };
  return { G, status, toast, destination, info, badge, arrive, goal: () => (G.guide ? G.guide.name : ''), own: () => status._t };
}
(async () => {
  const out = {};
  SCENARIO
  console.log(JSON.stringify(out));
})().catch(e => { console.error(e); process.exit(1); });
"""


def node(js, *args):
    out = subprocess.run(["node", "-e", js, *args], cwd=ROOT, capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr[-3000:]
    return json.loads(out.stdout.strip().splitlines()[-1])


def game(city, lines, scenario):
    return node(GAME.replace("SCENARIO", scenario), city, lines)


# ---- edition-walk.js の 関数 ----
def test_first3_text_counts_up_and_ends_at_three():
    r = node(WALK + "console.log(JSON.stringify([0, 1, 2, 3, 4, -1, NaN, undefined].map(n => W.first3Text(n)).concat([W.FIRST3, W.first3Key('okazaki')])));")
    assert r == ["まず 3か所：0/3", "まず 3か所：1/3", "まず 3か所：2/3", "", "", "", "", "", 3, "okazaki-go:walk3"], r


def test_first3_badge_is_a_text_span_in_the_status_line_and_goes_away_for_good():
    r = node(WALK + r"""
const status = new El('p'), b = W.first3Badge(document, 'anjo', st), log = [];
const see = () => ({ text: status.textContent, own: status._t, kids: status.children.map(c => [c.tag, c.className, c.textContent, c.htmlSet]), cls: status.className, key: mem['anjo-go:walk3'] || null });
for (const n of [0, 1, 1, 2]) { status.textContent = '🏁 X' + n; const t = b.show(status, n); log.push([t, see()]); }
status.textContent = '🏁 X3'; const t3 = b.show(status, 3); const after3 = see();
status.textContent = '🏁 X0'; const again = b.show(status, 0); const afterAgain = see();   // 1回 消えたら、数が もどっても 出さない
const b2 = W.first3Badge(document, 'anjo', st), s2 = new El('p'); const reopened = b2.show(s2, 0);   // 開き直しても 出さない
const b3 = W.first3Badge(document, 'hekinan', st), s3 = new El('p'); const other = b3.show(s3, 1);    // ほかの まちは 別
console.log(JSON.stringify({ log, t3, after3, again, afterAgain, reopened, open2: b2.open, other, nul: b3.show(null, 1) }));
""")
    for i, n in enumerate([0, 1, 1, 2]):
        text, see = r["log"][i]
        assert text == f"まず 3か所：{n}/3"
        assert see["own"] == f"🏁 X{n}"                                          # 案内の 文は そのまま
        assert see["kids"] == [["span", "walk-first3", text, 0]], see           # 札は 1つ だけ・字は textContent（innerHTML は 使わない）
        assert see["cls"] == "has3" and see["key"] is None
    assert r["t3"] == "" and r["after3"] == {"text": "🏁 X3", "own": "🏁 X3", "kids": [], "cls": "", "key": "1"}, r["after3"]
    assert r["again"] == "" and r["afterAgain"]["kids"] == [] and r["afterAgain"]["cls"] == ""
    assert r["reopened"] == "" and r["open2"] is False
    assert r["other"] == "まず 3か所：1/3" and r["nul"] == ""


def test_first3_badge_never_shows_when_storage_is_missing_or_broken():
    r = node(WALK + r"""
const out = [];
for (const s of [null, undefined, bad, { getItem: () => '1', setItem() {} }]) {
  const status = new El('p'); status.textContent = '🏁 X';
  const b = W.first3Badge(document, 'okazaki', s);
  out.push([b.open, b.show(status, 0), b.show(status, 2), b.show(status, 3), status.textContent, status.className, status.children.length]);
}
// 読める が 書けない 端末：3か所めで 消える（止まらない）
const ro = { getItem: () => null, setItem() { throw new Error('quota'); } }, s5 = new El('p'), b5 = W.first3Badge(document, 'okazaki', ro);
console.log(JSON.stringify({ out, ro: [b5.show(s5, 2), b5.show(s5, 3), b5.show(s5, 0)], open: [W.first3Open('okazaki', null), W.first3Open('okazaki', bad), W.first3Close('okazaki', bad)] }));
""")
    for row in r["out"]:
        assert row == [False, "", "", "", "🏁 X", "", 0], row
    assert r["ro"] == ["まず 3か所：2/3", "", ""] and r["open"] == [False, False, False]


def test_resume_guide_drops_only_a_visited_goal_while_places_remain():
    r = node(WALK + r"""
const spots = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
console.log(JSON.stringify([
  W.resumeGuide({ guide: 'a', visits: { a: { t: 1 } } }, spots),                               // めぐった 名所が 行き先・まだ 2つ：使わない
  W.resumeGuide({ guide: 'b', visits: { a: { t: 1 } } }, spots),                               // まだの 名所：そのまま
  W.resumeGuide({ guide: 'a', visits: { a: { t: 1 }, b: { t: 1 }, c: { t: 1 } } }, spots),     // ぜんぶ めぐった 人が えらんだ 名所：そのまま
  W.resumeGuide({ guide: '', visits: { a: { t: 1 } } }, spots), W.resumeGuide({ guide: 'a', visits: {} }, spots),
  W.resumeGuide(null, spots), W.resumeGuide({ guide: 7 }, spots), W.resumeGuide({ guide: 'a' }, null)]));
""")
    assert r == ["", "b", "a", "", "a", "", "", "a"], r


# ---- game.js を 動かす ----
@pytest.mark.parametrize("city,lines", CITIES)
def test_new_player_sees_first_three_progress_until_the_third_arrival(city, lines):
    r = game(city, lines, r"""
  const g = await open();
  out.start = [g.goal(), g.badge(), g.own(), g.status.className];
  out.steps = [];
  for (let i = 0; i < 4; i++) { const ok = g.arrive(); out.steps.push([ok, g.goal(), g.badge(), g.status.className, g.toast.textContent]); }
  out.key = mem.get(CITY + '-go:walk3') || null;
  out.info = g.info.hidden;
  out.made = made.filter(e => /dialog|modal|card|start/i.test(e.className + ' ' + (e.id || '') + ' ' + (e.attrs.role || ''))).length;
  const again = await open();   // 開き直し：4か所 めぐった 人
  out.again = [again.goal(), again.badge(), again.status.className];
""")
    assert r["start"][0] == "いち" and r["start"][1] == "まず 3か所：0/3" and r["start"][3] == "has3", r["start"]
    assert r["start"][2].startswith("🏁 いち") and "3か所" not in r["start"][2]      # 案内の 文は 前と 同じ（札は 別の span）
    # 2つめ・3つめは いちばん 近い まだの 名所（表の 並びは ばらばら：さん・いち・ご・に・よん）
    assert [s[1] for s in r["steps"]] == ["に", "さん", "よん", "ご"], r["steps"]
    assert [s[2] for s in r["steps"]] == ["まず 3か所：1/3", "まず 3か所：2/3", "", ""], r["steps"]
    assert [s[3] for s in r["steps"]] == ["has3", "has3", "", ""]
    assert all(s[0] is True for s in r["steps"])
    assert "（3/5）" in r["steps"][2][4] and "（4/5）" in r["steps"][3][4]              # 着いた 知らせは 前と 同じ 形
    assert r["key"] == "1" and r["info"] is True and r["made"] == 0                    # 窓・カードは 足さない
    assert r["again"] == ["ご", "", ""], r["again"]


@pytest.mark.parametrize("city,lines", CITIES)
def test_returning_player_with_one_visit_continues_the_count_and_done_players_never_see_it(city, lines):
    r = game(city, lines, r"""
  let g = await open(); g.arrive();
  g = await open(); out.one = [g.goal(), g.badge()];
  g.arrive(); g.arrive();
  g = await open(); out.three = [g.goal(), g.badge(), mem.get(CITY + '-go:walk3')];
  // 前の 版で 3か所 より 多く めぐって いた 人（walk3 の 印は まだ 無い）：はじめから 出さない・印を 付ける
  mem.delete(CITY + '-go:walk3');
  g = await open(); out.old = [g.badge(), mem.get(CITY + '-go:walk3') || null];
""")
    assert r["one"] == ["に", "まず 3か所：1/3"], r["one"]
    assert r["three"] == ["よん", "", "1"], r["three"]
    assert r["old"] == ["", "1"], r["old"]


@pytest.mark.parametrize("city,lines", CITIES)
@pytest.mark.parametrize("store", ["none", "throw"])
def test_without_storage_the_game_still_starts_and_shows_no_progress(city, lines, store):
    r = game(city, lines, r"""
  const g = await open('%s');
  out.start = [g.goal(), g.badge(), g.status.className, g.destination.disabled];
  out.ok = g.arrive(); out.next = [g.goal(), g.badge()];
""" % store)
    assert r["start"] == ["いち", "", "", False], r["start"]
    assert r["ok"] is True and r["next"] == ["に", ""]


@pytest.mark.parametrize("city,lines", CITIES)
def test_returning_player_is_not_sent_to_an_already_visited_goal(city, lines):
    r = game(city, lines, r"""
  let g = await open(); g.arrive();                        // いち に 着いた（行き先は に）
  const pick = id => { g.destination.value = id; g.destination.fire('change'); };
  pick('f-s1'); out.picked = g.goal();                     // 表で めぐった 名所（いち）を えらんで 閉じる
  out.saved = JSON.parse(mem.get(CITY + '-go:walk')).guide;
  g = await open(); out.back = [g.goal(), !!g.G.state.visits['f-s1'], g.destination.value];
  // まだの 名所を えらんで 閉じた 人は その まま
  pick('f-s5'); g = await open(); out.kept = g.goal();
  // ぜんぶ めぐった 人が えらんだ 名所は その まま
  for (let i = 0; i < 6 && g.G.guide; i++) g.arrive();
  out.done = Object.keys(g.G.state.visits).length;
  pick('f-s3'); g = await open(); out.all = g.goal();
""")
    assert r["picked"] == "いち" and r["saved"] == "f-s1"
    assert r["back"] == ["に", True, "f-s2"], r["back"]       # いまの 場所（いち）から いちばん 近い まだの 名所
    assert r["kept"] == "ご" and r["done"] == 5 and r["all"] == "さん", r


# ---- 手本の 指：はじめての 人の 1つめの 行き先は 道すじの おわりを 指す（nishio-go/pixel.js・min）----
PIX = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")
MIN = (ROOT / "nishio-go" / "min" / "pixel.js").read_text(encoding="utf-8")


def fn(src, name):
    m = re.search(r"function %s\(" % re.escape(name), src)
    assert m, name
    return src[m.start():src.index("\n}\n", m.start()) + 2]


def line(src, start):
    i = src.index(start)
    return src[i:src.index("\n", i) + 1]


# tapDemoSpot を そのまま 動かす。道すじは 右へ まっすぐ（マス i は 画面の x = 100 + i*30）。EDGE より 右は 画面の 外（置けない）。WIN の マスは タップで 窓が 開く（置けない）。
# 行き先は マス GOAL の まん中（1マス 24m）。着いた あつかい（40 + 34m）の 1タイル 内がわ（66m）に 入る はじめの マスは GOAL - 2
SPOT = r"""
const MZ_K = 3, TILE_M = 8, DEMO_AHEAD = 3, DEMO_SLOP_PX = 18, DEMO_NEAR_PX = 40, DEMO_HAND_TAP = 20, DEMO_CELLS = [0, -1, 1, -2, 2, 3, 4], DEMO_TILES = [[1, 1]];
let ED = 'okazaki', VISITS = {}, KIND = 'spot', GOAL = 10, NOGUIDE = false, EDGE = 1e9, WIN = new Set(), STATE = true, REACH = 40;
const window = { innerWidth: 390 }, document = { querySelectorAll: () => [] };
const rp = { x: 1.5, y: 1.5 }, cv = { getBoundingClientRect: () => ({ left: 0, top: 0, right: 390, bottom: 700 }) }, $ = () => null, tiltBtn = null;
const toLatLng = (x, y) => ({ lat: y, lng: x }), toTile = () => ({ x: 0, y: 0 }), camTile = () => ({ x: 0, y: 0 });
const G = { spots: [], get guide() { return NOGUIDE ? null : { id: 'g', kind: KIND, lat: 1.5, lng: GOAL * MZ_K + 1.5 }; }, get state() { return STATE ? { visits: VISITS } : undefined; },
  dist: (a, b) => Math.hypot(a.lng - b.lng, a.lat - b.lat) * TILE_M, reachOf: () => REACH };
const tileClient = (x, y) => ({ x: 100 + (x - 1) / MZ_K * 30, y: 300 + (y - 1) * 10 });
const cellOf = q => Math.round((q.x - 100) / 30);
const tapDemoLayout = (q, first, rc, box, upOk) => (q.x > EDGE ? null : { up: false, side: '' });
const tapDemoWalks = q => !WIN.has(cellOf(q));
const tapDemoGoalSpot = () => null;
const cityEd = () => CITY_EDS.has(ED);
const demoFarEd = () => ['anjo', 'hekinan', 'okazaki'].includes(ED);
"""


def far_code(src, run):
    return (SPOT + line(src, "const CITY_EDS = ") + line(src, "const DEMO_FAR_MAX = ") + fn(src, "demoFarPath") + fn(src, "demoFarPick") + fn(src, "tapDemoSpot")
            + "const mk = n => Array.from({ length: n + 1 }, (_, i) => [i, 0]);\nconst at = (n, first = true) => { const sp = tapDemoSpot(mk(n), first); return sp ? cellOf(sp.q) : null; };\n"
            + "const goal = (g, n, first) => { GOAL = g; const r = at(n, first); GOAL = 10; return r; };\n" + run)


@pytest.mark.parametrize("src", [PIX, MIN], ids=["pixel.js", "min/pixel.js"])
def test_first_hand_points_at_the_arrival_cell_for_a_new_city_player(src):
    r = node(far_code(src, r"""
const out = {};
// 道すじ 10マス。行き先の マス g ごと：着く マスは g - 2（岡崎：8マスの 道すじの 5マスめ で 着く）
out.cells = [4, 5, 6, 7, 8, 9, 10, 11, 12].map(g => goal(g, 10));
out.short = [3, 4, 6].map(n => goal(n + 2, n));                           // 道すじが 着く マスで おわる とき
out.unreached = [5, 6, 8].map(n => goal(30, n));                           // 行き先に とどかない 道すじ（形合わせの ピースへの 道すじ など）
out.later = goal(7, 10, false);                                           // 2回めから の 手本も、まだ どこにも 着いて いなければ 同じ
GOAL = 7; out.big = (tapDemoSpot(mk(10), true) || {}).big === true;       // 最初の 大きい 形の まま
VISITS = { a: { t: 1 } }; out.visited = at(10); VISITS = {};              // 1か所 でも 着いた 人：3マス先
out.towns = ['anjo', 'hekinan', 'gamagori', 'takahama', 'kota'].map(id => { ED = id; return at(10); });
out.nishio = ['shop', 'city', undefined].map(id => { ED = id; return at(10); }); ED = 'okazaki';
KIND = 'npc'; out.npc = at(10); KIND = 'spot'; NOGUIDE = true; out.none = at(10); NOGUIDE = false;
STATE = false; out.nostate = at(10); STATE = true;
EDGE = 100 + 30 * 4 + 5; out.offscreen = at(10); EDGE = 1e9;              // 着く マス（5）から 先が 画面の 外：これまでどおり 3マス先
WIN = new Set([5]); out.win5 = at(10); WIN = new Set([5, 6]); out.win56 = at(10); WIN = new Set([5, 6, 7]); out.win567 = at(10); WIN = new Set();
REACH = 80; out.wide = at(10); REACH = 40;                                // 着いた あつかいが 広い（行き先は マス 7）
out.far = [demoFarPath(mk(10)), goal(5, 10) === 3 && (GOAL = 5, demoFarPath(mk(10))), demoFarPath(null)]; GOAL = 7;
console.log(JSON.stringify(out));
"""))
    # 行き先の マス 4・5（着く マス 2・3）：前から 3マス先で 着く → そのまま 3。6〜10（着く マス 4〜8）：着く マス。11・12（9・10マス先）：遠い ので 3マス先
    assert r["cells"] == [3, 3, 4, 5, 6, 7, 8, 3, 3], r["cells"]
    assert r["short"] == [3, 4, 6], r["short"]
    assert r["later"] == 5 and r["big"] is True
    assert r["visited"] == 3
    assert r["towns"] == [5, 5, 3, 3, 3]                           # 蒲郡・高浜・幸田は これまでどおり（遊んで 確かめて いない。レビュー 2026-12-13）
    assert r["unreached"] == [3, 3, 3]                            # 道すじが 着かずに 終わる：着かない マスは 指さない
    assert r["nishio"] == [3, 3, 3]                               # 西尾は 変えない
    assert r["npc"] == 3 and r["none"] == 3 and r["nostate"] == 3
    assert r["offscreen"] == 3                                    # 置けない ときは これまでどおり（手本が 出ない 場面を ふやさない）
    assert r["win5"] == 6 and r["win56"] == 7 and r["win567"] == 3   # 着く マス → 1つ 先 → 2つ 先。手前の マス（着かない）は 指さない
    assert r["wide"] == 3                                         # 着いた あつかい 106m：マス 3（96m）で もう 着く → 前から の 3マス先で 足りる
    assert r["far"][0] == [[0, 0], [7, 0], [6, 0], [5, 0]] and r["far"][1] is None and r["far"][2] is None


def test_demo_far_only_adds_lines_beside_the_old_ones():
    for src in (PIX, MIN):
        assert "const DEMO_TAP_MS = 900, DEMO_AHEAD = 3;" in src
        assert "const last = path.length - 1, base = Math.min(DEMO_AHEAD, last), rc = tileClient(rp.x - 0.5, rp.y - 0.5);" in src
        assert "const DEMO_FAR_MAX = 8;" in src
        body = fn(src, "tapDemoSpot")
        assert "if (typeof demoFarPick === 'function') path = demoFarPick(path, first);" in body      # 関数 だけ 取りだす 古い テストでも 止まらない
        assert body.count("return ") == 4                                                       # 返す 所は ふやさない（tests/test_maze_loop4_198.py が 見て いる）


# ---- 見た目（札は 1行・案内の 文は 切らない）----
@pytest.mark.parametrize("css", ["nishio-go/style.css", "nishio-go/min/style.css"])
def test_progress_stays_on_one_line(css):
    src = (ROOT / css).read_text(encoding="utf-8")
    m = re.search(r"#walkStatus\.has3\{([^}]*)\}", src)
    assert m, css
    rule = m.group(1)
    assert "position:relative" in rule
    assert "ellipsis" not in rule and "nowrap" not in rule       # 案内の 文は … で 切らない（長い ときは 2行に 折れる。レビュー 2026-12-13）
    pad = int(re.search(r"padding-right:(\d+)px", rule).group(1))
    b = re.search(r"\.walk-first3\{([^}]*)\}", src).group(1)
    assert "position:absolute" in b and "right:0" in b and "white-space:nowrap" in b
    size = int(re.search(r"font-size:(\d+)px", b).group(1))
    # 札「まず 3か所：1/3」は 全角 5字・半角 5字 ほど（7.5字ぶん）＋ 左右の 余白 12px。文の 右の 空きに 入る
    assert size * 7.5 + 12 <= pad <= 120
    assert "animation" not in b and "transition" not in b      # 動きは 足さない


def test_city_pages_load_the_shared_files_in_order():
    for city, _ in CITIES:
        html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
        assert html.index('src="nishio-go/edition-walk.js"') < html.index(f'src="{city}-go/game.js"')
        assert 'href="nishio-go/min/style.css"' in html and 'id="walkStatus" role="status"' in html
        js = (ROOT / f"{city}-go" / "game.js").read_text(encoding="utf-8")
        assert f"WALK.first3Badge(document, '{city}', store)" in js and "WALK.resumeGuide(back, spots)" in js
        assert "WALK.firstGoal(spots, position, dist, state.visits, WALK.NEXT_FAR)" in js    # 2つめ から の 決まりは 前の まま


def test_first_minute_tool_reads_its_options_and_blocks_other_sites():
    src = (ROOT / "tools" / "playtest-city-firstmin.js").read_text(encoding="utf-8")
    for o in ("city", "size", "runs", "json"):
        assert "opt('%s')" % o in src, o
    assert "isMobile: true, hasTouch: true" in src and "Input.dispatchTouchEvent" in src
    assert "r.abort()" in src and "process.exitCode = bad ? 1 : 0" in src
    r = subprocess.run(["node", "--check", "tools/playtest-city-firstmin.js"], cwd=ROOT, capture_output=True, text=True, timeout=30)
    assert r.returncode == 0, r.stderr
