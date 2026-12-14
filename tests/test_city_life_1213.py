"""まちの 版（岡崎・安城・碧南）の「まちの 生きもの」（2026-12-14）。

・みちびきの 鳥：ときどき 1羽が お米の うしろから 道すじを なぞって とぶ・10秒 進んで いない ときは 道すじの 上に おりて はねて から とぶ（絵 だけ。行き先も 道すじも 変えない）。
・名所の 小さな どうぶつ：名所の id で 決まる 犬か ねこ。前に 会った 子は また 近づくと はねる（<版>-go:life に 覚える）。
・夜は ときどきの 鳥 なし・どうぶつは ねむる。動きを へらす 設定・おそい 端末では 動く ものを 出さない。はじめての 人の 最初の 1分 には 出さない。
・保存が 無い・こわれて いる・古い ときも 止まらない。西尾と ほかの まちは 変えない。タイマー・通信・音・字は 使わない。
どれも node で 本物の ファイルを 動かして 確かめる（ブラウザは 使わない）。直す 前の ファイルでは 落ちる（さいごの 1つ＝「前から 守って いる こと」を のぞく）。
"""
import json
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CITIES = ("okazaki", "anjo", "hekinan")
OTHERS = ("nishio", "gamagori", "takahama", "kota")
MOD = ROOT / "nishio-go" / "city-life.js"


def node(js, *args):
    out = subprocess.run(["node", "-e", js, *args], cwd=ROOT, capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr[-3000:]
    return json.loads(out.stdout.strip().splitlines()[-1])


PURE = r"""
const fs = require('fs');
const window = {};
eval(fs.readFileSync('nishio-go/city-life.js', 'utf8'));
const L = window.nsgCityLife;
"""

# 版の ページの つもり：にせの 保存・時計・エンジンの 確かめ口（道すじ・マス）・絵。エンジンの 代わりに frame・spot を 手で 呼ぶ
PAGE = r"""
const fs = require('fs'), vm = require('vm');
const mem = new Map();
let T = Date.UTC(2026, 11, 13, 3, 0, 0), writes = 0, reads = 0;   // 日本の 12時
const TILE = 30, CW = 780, CH = 1400;
function boot(city, o) {
  o = o || {};
  const mode = o.mode || '';
  const pxInfo = { hidden: true };
  const document = { hidden: false, dialog: false, clear: false,
    getElementById: id => (id === 'pxInfo' ? pxInfo : id === 'walkClear' ? (document.clear ? {} : null) : null),
    querySelector: q => (/role="dialog"/.test(q) ? (document.dialog ? {} : null) : null) };
  const used = [];   // 使っては いけない もの（タイマー・通信・音）を 使ったら ここに 入る
  const window = { devicePixelRatio: 2, location: { search: o.search || '' }, matchMedia: q => ({ matches: !!o.calm && /reduced-motion/.test(q) }) };
  const good = { getItem: k => { reads++; return mem.has(k) ? mem.get(k) : null; }, setItem: (k, v) => { writes++; mem.set(k, String(v)); }, removeItem: k => mem.delete(k) };
  if (mode === 'throwstore') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no storage'); } });
  else if (mode === 'nostore') window.localStorage = undefined;
  else if (mode === 'badstore') window.localStorage = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  else if (mode === 'full') window.localStorage = { getItem: good.getItem, setItem() { writes++; throw new Error('QuotaExceededError'); } };
  else window.localStorage = good;
  if (city !== null) window.NSG_EDITION = { id: city };
  const visits = Object.assign({}, o.visits || {});
  const spots = o.late ? [] : (o.spots || [{ id: 'f-s0', lat: -50, lng: -50 }]);   // late：名所の 表が まだ
  if (!o.nogame) window.nishioGo = { state: { visits }, spots };
  // エンジンの 確かめ口：道すじ（マスの 点。lat＝たて・lng＝よこ と して わたす）
  const eng = { route: o.route === undefined ? [[10, 10], [13, 10], [13, 7], [16, 7], [19, 7], [22, 7], [25, 7], [28, 7]] : o.route, gid: 'g1', calls: 0 };
  if (!o.nopixel) window.nishioPixel = { toTile: (lat, lng) => ({ x: lng, y: lat }), cityRoute: () => { eng.calls++; return eng.route ? { gid: eng.gid, pts: eng.route.map(p => ({ lat: p[1], lng: p[0] })) } : null; } };
  class FakeDate extends Date { constructor(...a) { if (a.length) super(...a); else super(T); } static now() { return T; } }
  const trap = name => (...a) => { used.push(name); return 0; };
  const ctx = vm.createContext({ window, document, console, URLSearchParams, Date: FakeDate, setTimeout: trap('setTimeout'), setInterval: trap('setInterval'), requestAnimationFrame: trap('rAF'),
    fetch: trap('fetch'), XMLHttpRequest: function () { used.push('xhr'); }, AudioContext: function () { used.push('audio'); }, Audio: function () { used.push('audio'); }, Image: function () { used.push('image'); } });
  window.setTimeout = trap('setTimeout'); window.setInterval = trap('setInterval'); window.requestAnimationFrame = trap('rAF'); window.fetch = trap('fetch');
  window.addEventListener = trap('listener'); document.addEventListener = trap('listener');
  if (o.spotsMod) vm.runInContext(fs.readFileSync('nishio-go/city-spots.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync('nishio-go/city-life.js', 'utf8'), ctx);
  const L = window.nsgCityLife;
  const rects = [];   // かいた 四角 [色, x, y, 幅, 高さ, こさ]
  const g = { fillStyle: '', globalAlpha: 1, saves: 0, restores: 0, texts: 0, images: [],
    fillRect(x, y, w, h) { rects.push([this.fillStyle, x, y, w, h, this.globalAlpha]); },
    save() { this.saves++; this._a = this.globalAlpha; this._f = this.fillStyle; }, restore() { this.restores++; this.globalAlpha = this._a; this.fillStyle = this._f; },
    drawImage(c, x, y) { this.images.push([c.id, x, y, this.globalAlpha]); }, fillText() { this.texts++; }, strokeText() { this.texts++; } };
  let clock = 1000;
  const rice = { x: o.rx === undefined ? 10 : o.rx, y: o.ry === undefined ? 10 : o.ry };
  // 1こま（canvas 780×1400・お米が まん中）。ms だけ 時計を 進めて から かく
  const draw = (ms, calm, slow) => { T += ms || 0; clock += ms || 0; rects.length = 0; g.images.length = 0;
    L.frame(g, CW / 2 - rice.x * TILE, CH / 2 - rice.y * TILE, TILE, CW, CH, 2, clock, !!calm, !!slow, rice.x, rice.y); return rects.slice(); };
  const skip = ms => { T += ms; clock += ms; };   // ページが かくれて いた（こま が 無い まま 時計 だけ 進む）
  const run = (ms, calm, slow) => { for (let t = 0; t < ms; t += 50) draw(50, calm, slow); };
  // 名所の 絵（まん中が マス (tx, ty)・大きさ size px）の 所で spot を 呼ぶ。かいた 四角を 返す
  const spot = (id, tx, ty, size, giant) => { const n0 = rects.length, sx = CW / 2 + (tx - rice.x) * TILE - size / 2, sy = CH / 2 + (ty - rice.y) * TILE - size / 2;
    const r = L.spot(g, id, sx, sy, size, TILE, 2, giant ? 1 : 0, CW, CH); return { r, sx, sy, size, rects: rects.slice(n0) }; };
  // 鳥の 色の 四角（ふち と かげ は のぞく）の まん中 [x, y]（canvas の px）。無ければ null
  const birdBox = rs => { const b = rs.filter(r => /^#(27335a|8d939c|f6f4ea|c8452e|1c1c22)$/.test(r[0])); if (!b.length) return null;
    const x0 = Math.min(...b.map(r => r[1])), x1 = Math.max(...b.map(r => r[1] + r[3])), y0 = Math.min(...b.map(r => r[2])), y1 = Math.max(...b.map(r => r[2] + r[4])); return [(x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0]; };
  return { L, window, document, pxInfo, visits, spots, used, eng, g, rice, draw, run, skip, spot, birdBox, rects };
}
const V = n => Object.fromEntries(Array.from({ length: n }, (_, i) => ['f-s' + i, { t: 1 }]));
const jst = (h, m) => { T = Date.UTC(2026, (m || 12) - 1, 13, 0, 0, 0) - 9 * 3600000 + Math.round(h * 3600000); };   // 日本の 時刻に 合わせる
const boxOf = rs => (rs.length ? [Math.min(...rs.map(r => r[1])), Math.min(...rs.map(r => r[2])), Math.max(...rs.map(r => r[1] + r[3])), Math.max(...rs.map(r => r[2] + r[4]))] : null);
const out = {};
SCENARIO
console.log(JSON.stringify(out));
"""


def page(scenario, *args):
    return node(PAGE.replace("SCENARIO", scenario), *args)


def pet_ids(n=40):
    """どうぶつが いる にせの 名所の id と いない id（本物の 決まり petOf で えらぶ）"""
    return node(PURE + r"""
const yes = [], no = [];
for (let i = 0; i < 400 && (yes.length < 3 || no.length < 3); i++) { const id = 'f-t' + i; (L.petOf(id) ? yes : no).push(id); }
console.log(JSON.stringify({ yes: yes.slice(0, 3), no: no.slice(0, 3) }));
""")


# ---- 計算：時刻・月 ----
def test_bird_kind_by_month_and_time_bands_follow_the_engine_night():
    r = node(PURE + r"""
console.log(JSON.stringify({ kinds: [1,2,3,4,5,6,7,8,9,10,11,12].map(m => L.birdOf(m)), bad: [L.birdOf(0), L.birdOf(13), L.birdOf('x'), L.birdOf(NaN)],
  night: [0, 4.9, 5, 5.9, 6, 12, 17.9, 18, 18.9, 19, 23].map(h => L.nightOf(h, '')), band: [0, 0.5, 1].map(n => L.band(n)), q: [L.nightOf(12, '1'), L.nightOf(22, '0')],
  jst: [L.jstHour(Date.UTC(2026, 11, 13, 3, 30, 0)), L.jstMonth(Date.UTC(2026, 11, 31, 15, 0, 0))] }));
""")
    assert r["kinds"] == ["wagtail"] * 3 + ["swallow"] * 5 + ["wagtail"] * 4      # つばめは 4〜8月 だけ
    assert set(r["bad"]) == {"wagtail"}
    assert r["night"] == [1, 1, 0.5, 0.5, 0, 0, 0, 0.5, 0.5, 1, 1]              # エンジンの 夜（19〜5時・18時台と 5時台は 半分）
    assert r["band"] == [0, 1, 2] and r["q"] == [1, 0]
    assert r["jst"] == [12.5, 1]                                                # 日本の 時刻・月（大みそかの 24時は 1月）


# ---- 計算：道すじを なぞる ----
def test_bird_line_follows_the_route_turns_and_goes_straight_after_the_end():
    r = node(PURE + r"""
const line = L.lineOf(10.2, 10.1, [{ x: 10, y: 10 }, { x: 13, y: 10 }, { x: 13, y: 7 }, { x: 16, y: 7 }]);
const at = s => { const q = L.pathAt(line, s); return [Math.round(q.x * 100) / 100, Math.round(q.y * 100) / 100, Math.round(q.dx * 100) / 100, Math.round(q.dy * 100) / 100]; };
const long = L.lineOf(0, 0, Array.from({ length: 30 }, (_, i) => ({ x: i * 3, y: 0 })));
console.log(JSON.stringify({ n: line.length, first: line[0], at: [0, 2, 2.8, 4, 5.8, 7, 9, 30].map(at), back: at(-3), long: long.length, ahead: L.AHEAD,
  bad: [L.lineOf(NaN, 0, [{ x: 1, y: 1 }]), L.lineOf(0, 0, null), L.lineOf(0, 0, []), L.lineOf(0, 0, [{ x: 0.1, y: 0.1 }]), L.lineOf(0, 0, [null, { x: 'a', y: 1 }])] }));
""")
    assert r["n"] == 4 and r["first"] == {"x": 10.2, "y": 10.1}                 # お米の いる マスの 点は とばし、お米の いまの 所 から
    a = r["at"]
    assert a[0][:2] == [10.2, 10.1] and a[1][2] > 0.99                          # はじめは 右へ
    assert a[3][0] == 13 and a[3][3] == -1 and a[3][1] < 10                     # 角を まがって 上へ
    assert a[5][2] == 1 and a[5][1] == 7                                        # もう 1つ まがって 右へ
    assert a[7][1] == 7 and a[7][0] > 30 and a[7][2] == 1                       # 線の 先は まっすぐ
    assert r["back"][0] < 10.2 and r["back"][2] > 0.99                          # お米の うしろ（はじめの 向きの 逆）
    assert r["long"] <= r["ahead"] + 2                                          # 長い 道すじは 先の 数マス だけ なぞる
    assert r["bad"] == [None] * 5


def test_flying_bird_starts_behind_the_rice_passes_it_and_goes_ahead_along_the_route():
    r = node(PURE + r"""
const line = L.lineOf(10, 10, [{ x: 10, y: 10 }, { x: 13, y: 10 }, { x: 13, y: 7 }, { x: 16, y: 7 }]);
const b = L.startBird('fly', line, 0), ts = []; for (let t = 0; t <= L.FLY_MS; t += 50) ts.push(t);
const q = ts.map(t => L.flyAt(b, t));
let step = 0; for (let i = 1; i < q.length; i++) step = Math.max(step, Math.hypot(q[i].x - q[i - 1].x, q[i].y - q[i - 1].y));
console.log(JSON.stringify({ start: [q[0].x, q[0].y], end: [q[q.length - 1].x, q[q.length - 1].y], a0: q[0].a, a1: q[q.length - 1].a, amax: Math.max(...q.map(e => e.a)), done: [q[0].done, q[q.length - 2].done, q[q.length - 1].done],
  poses: [...new Set(q.map(e => e.pose))].sort(), lift: [Math.min(...q.map(e => e.lift)), Math.max(...q.map(e => e.lift))], step, ms: L.FLY_MS, back: L.FLY_BACK,
  turned: q.some(e => e.dy === -1) && q.some(e => e.dx === 1 && e.y === 7) }));
""")
    assert r["start"][0] == 10 - r["back"] and r["start"][1] == 10              # お米の うしろ 7マス から
    assert r["end"][1] == 7 and r["end"][0] > 13                                # 道すじの 2つの 角を まがった 先 まで
    assert r["turned"] is True
    assert r["a0"] == 0 and r["a1"] == 0 and r["amax"] == 1                     # うっすら 出て うっすら 消える
    assert r["done"] == [False, False, True] and 2500 <= r["ms"] <= 4000
    assert r["poses"] == ["A", "B"] and r["lift"][0] > 0.9 and r["lift"][1] < 1.6
    assert r["step"] < 0.4                                                      # 1こま（0.05秒）で とばない


def test_stuck_hint_lands_ahead_on_the_route_hops_twice_then_flies_the_same_way():
    r = node(PURE + r"""
const line = L.lineOf(10, 10, [{ x: 10, y: 10 }, { x: 19, y: 10 }]);
const s0 = L.landAt(line, []), b = L.startBird('hint', line, s0);
const at = t => L.hintAt(b, t), xs = []; for (let t = 0; t <= L.HINT_MS; t += 50) xs.push(at(t));
const st = L.startBird('stand', line, s0), sq = [0, 200, 400, 2000, L.STAND_MS - 400, L.STAND_MS - 200, L.STAND_MS].map(t => L.standAt(st, t));
console.log(JSON.stringify({ s0, land: [at(0).x, at(0).y, at(0).a, at(0).pose], grounded: at(300).lift, hop: Math.max(...xs.filter((e, i) => i * 50 < L.HINT_UP).map(e => e.lift)),
  beforeUp: [at(L.HINT_UP - 50).x, at(L.HINT_UP - 50).lift, at(L.HINT_UP - 50).pose], up: [at(L.HINT_UP + 600).x, at(L.HINT_UP + 600).lift, at(L.HINT_UP + 600).pose],
  mono: xs.every((e, i) => !i || e.x >= xs[i - 1].x), end: [at(L.HINT_MS).a, at(L.HINT_MS).done, at(L.HINT_MS - 50).done], ms: [L.STUCK_MS, L.HINT_UP, L.HINT_MS],
  stand: sq.map(e => [e.x, e.y, e.lift, Math.round(e.a * 100) / 100, e.pose, e.done]) }));
""")
    assert r["s0"] >= 2.5 and r["land"][0] == 10 + r["s0"] and r["land"][1] == 10     # お米の 前（道すじの 上）。お米の 絵に かさならない 近さ
    assert r["land"][2] == 0 and r["land"][3] == "S" and r["grounded"] == 0
    assert 0.2 < r["hop"] < 0.6                                                 # 小さく はねる
    assert r["beforeUp"][0] > r["land"][0] and r["beforeUp"][1] == 0 and r["beforeUp"][2] == "S"   # 2回 はねて 前へ
    assert r["up"][0] > r["beforeUp"][0] + 2 and r["up"][1] > 1 and r["up"][2] in ("A", "B")       # 同じ ほうへ とびたつ
    assert r["mono"] is True                                                    # もどらない（行き先の ほう だけ）
    assert r["end"] == [0, True, False] and r["ms"][0] == 10000 and r["ms"][2] <= 4000
    s = r["stand"]                                                              # 止まった 絵：場所は 動かず こさ だけ
    assert len({(e[0], e[1], e[2], e[4]) for e in s}) == 1 and s[0][3] == 0 and s[2][3] == 1 and s[3][3] == 1 and s[5][3] == 0.5 and s[6][3] == 0 and s[6][5] is True


def test_hint_lands_away_from_spot_pictures_when_it_can():
    r = node(PURE + r"""
const line = L.lineOf(10, 10, [{ x: 10, y: 10 }, { x: 25, y: 10 }]);
console.log(JSON.stringify({ free: L.landAt(line, []), none: L.landAt(line, null), near: L.landAt(line, [{ x: 12.6, y: 10.5 }]), mid: L.landAt(line, [{ x: 10.6, y: 10 }]),
  all: L.landAt(line, L.HINT_AHEAD.map(s => ({ x: 10 + s, y: 10 }))), list: L.HINT_AHEAD, clear: L.SPOT_CLEAR }));
""")
    assert r["free"] == r["list"][0] and r["none"] == r["list"][0]
    assert r["near"] > r["list"][0] and r["mid"] == r["list"][1]                    # 名所の 絵の 下に かくれない 所へ ずらす
    assert r["all"] == r["list"][0]                                             # どこも だめ なら いちばん 近く
    assert r["clear"] >= 2


def test_no_progress_is_ten_seconds_without_the_route_getting_shorter():
    r = node(PURE + r"""
const st = { on: false, gid: '', best: 0, at: 0, hints: 0, hintT: -1e15 }, log = [];
L.track(st, 'a', 9, 0); log.push(L.stuckDue(st, 9999), L.stuckDue(st, 10000));
L.track(st, 'a', 9, 5000); log.push(st.at);                                  // 同じ 長さ：進んで いない
L.track(st, 'a', 10, 6000); log.push(st.at);                                 // 長く なった（もどった）：進んで いない
L.track(st, 'a', 8, 7000); log.push(st.at, L.stuckDue(st, 16999), L.stuckDue(st, 17000));   // 短く なった：進んだ
st.hints = 1; st.hintT = 17000; log.push(L.stuckDue(st, 30000), L.stuckDue(st, 37000));     // 2回めは 20秒 あけて
st.hints = L.HINT_MAX; log.push(L.stuckDue(st, 999999));                     // 同じ 所で 3回 まで
L.track(st, 'b', 20, 40000); log.push(st.hints, st.at, L.stuckDue(st, 49000), L.stuckDue(st, 50000));   // 行き先が 変わった：数え直す
L.track(st, 'b', 0, 60000); log.push(st.on, L.stuckDue(st, 999999));          // 道すじが 無い：出さない
console.log(JSON.stringify({ log, max: L.HINT_MAX, gap: L.HINT_GAP }));
""")
    assert r["log"] == [False, True, 0, 0, 7000, False, True, False, True, False, 0, 40000, False, True, False, False]
    assert r["max"] <= 3 and r["gap"] >= 20000


# ---- 計算：名所の どうぶつ ----
def test_pet_is_decided_by_the_spot_id_and_about_a_third_of_the_spots_have_one():
    r = node(PURE + r"""
const ids = Array.from({ length: 600 }, (_, i) => 'f-spot-' + i), pets = ids.map(id => L.petOf(id));
const again = ids.map(id => JSON.stringify(L.petOf(id)));
const kinds = {}, coats = {}, faces = {}; for (const p of pets.filter(Boolean)) { kinds[p.kind] = (kinds[p.kind] || 0) + 1; coats[p.coat] = (coats[p.coat] || 0) + 1; faces[p.face] = (faces[p.face] || 0) + 1; }
const real = {};
for (const c of ['okazaki', 'anjo', 'hekinan']) { const j = JSON.parse(fs.readFileSync(c + '-go/spots.json', 'utf8')), sp = Array.isArray(j) ? j : j.spots, ps = sp.map(s => L.petOf('f-' + s.id)).filter(Boolean); real[c] = [sp.length, ps.length, new Set(ps.map(p => p.kind)).size]; }   // ゲームの 中の id は 'f-' つき
console.log(JSON.stringify({ n: pets.filter(Boolean).length, same: pets.every((p, i) => JSON.stringify(p) === again[i]), kinds, coats, faces, real,
  bad: [L.petOf(''), L.petOf(null), L.petOf(5), L.petOf('__proto__'), L.petOf('constructor'), L.petOf('A B'), L.petOf('x'.repeat(81))], coatN: [L.COATS.dog.length, L.COATS.cat.length] }));
""")
    assert 150 <= r["n"] <= 250 and r["same"] is True                           # 3つに 1つ ほど・いつも 同じ
    assert set(r["kinds"]) == {"dog", "cat"} and min(r["kinds"].values()) > 60
    assert set(r["coats"]) == {"0", "1", "2"} and set(r["faces"]) == {"1", "-1"} and r["coatN"] == [3, 3]
    for c in CITIES:
        total, n, kinds = r["real"][c]
        assert 5 <= n <= total / 2 and kinds == 2, (c, r["real"][c])          # 本物の 名所：どの まちにも 犬と ねこが いて、いない 名所も ある
    assert r["bad"] == [None] * 7


def test_saved_friends_survive_garbage_and_old_shapes():
    r = node(PURE + r"""
const big = JSON.stringify({ v: 1, met: Array.from({ length: 900 }, (_, i) => 'f-s' + i) });
const P = s => [...L.parse(s)];
console.log(JSON.stringify({ ok: P(JSON.stringify({ v: 1, met: ['f-a', 'f-b'] })), bad: [P(null), P(''), P('{'), P('[]'), P('"x"'), P('{"v":0,"met":["f-a"]}'), P('{"v":2,"met":["f-a"]}'), P('{"v":1,"met":{"f-a":1}}'), P('{"v":1}')],
  mixed: P(JSON.stringify({ v: 1, met: ['f-a', 5, null, '__proto__', 'A!', 'f-a', 'f-c'] })), cap: P(big).length, max: L.MET_MAX,
  round: P(L.pack(new Set(['f-a', 'f-b']))), packed: L.pack(new Set(['f-a'])), packBad: L.pack(new Set(['f-a', '__proto__', 'x y'])) }));
""")
    assert r["ok"] == ["f-a", "f-b"] and all(b == [] for b in r["bad"])
    assert r["mixed"] == ["f-a", "f-c"] and r["cap"] == r["max"] == 400
    assert r["round"] == ["f-a", "f-b"] and json.loads(r["packed"]) == {"v": 1, "met": ["f-a"]} and json.loads(r["packBad"])["met"] == ["f-a"]


def test_pictures_are_small_pixel_art_with_no_letters():
    r = node(PURE + r"""
const res = {};
for (const k of Object.keys(L.ART)) { const a = L.ART[k], chars = new Set(a.rows.join('').split('')); chars.delete('.');
  res[k] = { size: L.SIZE[k], unknown: [...chars].filter(c => !(c in a.pal) && !(/^(dog|cat)/.test(k) && (c === 'C' || c === 'c'))), cols: Object.values(a.pal).every(v => /^#[0-9a-f]{6}$/.test(v)) }; }
console.log(JSON.stringify({ res, names: Object.keys(L.ART).sort(), px: L.BIRD_PX }));
""")
    assert r["names"] == sorted(["swallowA", "swallowB", "swallowS", "wagtailA", "wagtailB", "wagtailS", "dogS", "dogW", "dogZ", "catS", "catW", "catZ"])
    for k, v in r["res"].items():
        assert v["unknown"] == [] and v["cols"] is True, k
        assert 6 <= v["size"][0] <= 12 and 6 <= v["size"][1] <= 12, (k, v["size"])   # 小さい（多くて 12つぶ 四方）
    assert 2 <= r["px"] <= 4
    code = re.sub(r"//.*", "", MOD.read_text(encoding="utf-8"))
    for bad in ("fillText", "strokeText", ".font", "measureText"):               # 字は かかない
        assert bad not in code, bad


# ---- 画面：出す 人 ----
@pytest.mark.parametrize("city", CITIES)
def test_new_player_sees_nothing_until_a_minute_of_play_after_the_first_arrival(city):
    ids = pet_ids()
    r = page(r"""
mem.clear();
const b = boot(process.argv[1], { visits: {} }), id = process.argv[2];
const seen = () => { const rs = b.draw(50); return rs.length + b.spot(id, 14, 10, 90).rects.length; };
let before = 0; for (let t = 0; t < 120000; t += 50) before += seen();        // 着く 前の 2分（10秒 じっと して いても 出ない）
b.visits['f-s0'] = { t: T };                                                    // はじめて 着いた
let early = 0; for (let t = 0; t < 58000; t += 50) early += seen();
out.before = before; out.early = early; out.on0 = b.L.state().on; out.hints0 = b.L.state().hints; out.flights0 = b.L.state().flights;
let late = 0; for (let t = 0; t < 30000; t += 50) late += seen();
out.late = late; out.on1 = b.L.state().on; out.any = b.L.state().hints + b.L.state().flights; out.used = b.used;
""", city, ids["yes"][0])
    assert r["before"] == 0 and r["early"] == 0 and r["on0"] is False and r["hints0"] == 0 and r["flights0"] == 0
    assert r["on1"] is True and r["late"] > 0 and r["any"] >= 1                 # 着いて から 1分 たったら 出る
    assert r["used"] == []


def test_saved_visits_that_arrive_after_the_first_frames_still_count_as_returning():
    r = page(r"""
mem.clear();
const b = boot('anjo', { late: true, visits: {} });
b.run(3000); out.early = b.L.state().on; out.ret0 = b.L.state().ret;
b.spots.push({ id: 'f-s0', lat: -50, lng: -50 }); b.visits['f-s0'] = { t: 1 };   // 名所の 表と 前の 記録が あとから 入った
b.run(2000); out.on = b.L.state().on; out.ret = b.L.state().ret;
""")
    assert r["early"] is False and r["ret0"] is None and r["on"] is True and r["ret"] is True


# ---- 画面：みちびきの 鳥 ----
@pytest.mark.parametrize("city", CITIES)
def test_returning_player_sees_a_bird_fly_along_the_route_now_and_then(city):
    r = page(r"""
mem.clear(); jst(12, 6);
const b = boot(process.argv[1], { visits: V(2) });
const at = [], track = [];
let prev = 0;
for (let t = 0; t < 400000; t += 50) {
  if (t % 5000 === 0) b.eng.route = b.eng.route.slice();                        // 道すじは そのまま
  if (t % 8000 === 0) { b.eng.route = [[10, 10]].concat(b.eng.route.slice(1)); b.eng.gid = 'g' + t; }   // 行き先が 変わる（進んで いる 人：合図は 出ない）
  const rs = b.draw(50), s = b.L.state();
  if (s.flights > prev) { prev = s.flights; at.push(t); }
  if (prev === 1 && s.bird) { const q = b.birdBox(rs); if (q) track.push(q); }
}
out.at = at; out.hints = b.L.state().hints; out.track = [track[0], track[Math.floor(track.length / 2)], track[track.length - 1]]; out.n = track.length;
out.size = track[5] ? [track[5][2], track[5][3]] : null; out.kind = b.L.state().kind; out.used = b.used; out.calls = b.eng.calls; out.frames = b.L.state().frames;
out.bal = [b.g.saves, b.g.restores, b.g.globalAlpha, b.g.texts];
""", city)
    at = r["at"]
    assert 12000 <= at[0] <= 21000                                              # 出はじめて 12〜20秒で 1回め
    gaps = [b - a for a, b in zip(at, at[1:])]
    assert len(at) >= 4 and all(44000 <= g <= 76000 for g in gaps), at          # その あとは 45〜75秒に 1回
    assert r["hints"] == 0                                                      # 進んで いる 間は 合図を 出さない
    a, m, z = r["track"]
    assert a[0] < 390 and m[0] > a[0] and z[0] > m[0] and z[1] < a[1]           # お米（まん中 390）の うしろ から 出て、右へ 進み、角で 上へ
    assert r["n"] > 30 and 30 <= r["size"][0] <= 80 and 20 <= r["size"][1] <= 60   # 見分けられる 大きさ（端末の px・2倍の 画面）
    assert r["kind"] == "swallow" and r["used"] == []
    assert r["calls"] <= r["frames"] / 8                                        # 道すじを 読む のは 0.5秒に 1回
    assert r["bal"][0] == r["bal"][1] and r["bal"][2] == 1 and r["bal"][3] == 0  # 絵の 設定を 残さない・字は かかない


def test_bird_only_draws_and_never_changes_the_game():
    r = page(r"""
mem.clear(); jst(12, 6);
const b = boot('okazaki', { visits: V(2) });
const G = b.window.nishioGo, P = b.window.nishioPixel, keys = [Object.keys(G).sort().join(), Object.keys(P).sort().join(), JSON.stringify(G.state), JSON.stringify(b.eng.route)];
b.run(60000);
out.same = keys.join('|') === [Object.keys(G).sort().join(), Object.keys(P).sort().join(), JSON.stringify(G.state), JSON.stringify(b.eng.route)].join('|');
out.io = writes; out.used = b.used; out.flights = b.L.state().flights + b.L.state().hints;
""")
    assert r == {"same": True, "io": 0, "used": [], "flights": r["flights"]} and r["flights"] >= 2


@pytest.mark.parametrize("city", CITIES)
def test_after_ten_seconds_without_progress_a_bird_lands_ahead_and_shows_the_way(city):
    r = page(r"""
mem.clear(); jst(12, 12);
const b = boot(process.argv[1], { visits: V(2) });
b.L.force({ spots: 1, hour: 22 });                                              // 夜：ときどきの 鳥は とばない（合図 だけ を 見る）
const at = [], path = [];
let prev = 0;
for (let t = 0; t < 120000; t += 50) { const rs = b.draw(50), s = b.L.state(); if (s.hints > prev) { prev = s.hints; at.push(t); } if (prev === 1 && s.bird) { const q = b.birdBox(rs); if (q) path.push([q[0], q[1], s.bird.kind]); } }
out.at = at; out.flights = b.L.state().flights; out.first = path[0]; out.mid = path[Math.floor(path.length * 0.45)]; out.last = path[path.length - 1]; out.kind = b.L.state().kind;
b.eng.route = b.eng.route.slice(1); b.rice.x = 13;                              // 進んだ
for (let t = 0; t < 9000; t += 50) b.draw(50); out.afterMove = b.L.state().hints;
for (let t = 0; t < 2000; t += 50) b.draw(50); out.again = b.L.state().hints;
""", city)
    assert len(r["at"]) == 3 and 9500 <= r["at"][0] <= 11000                    # 10秒で 1回め・同じ 所では 3回 まで
    assert r["at"][1] - r["at"][0] >= 20000 and r["at"][2] - r["at"][1] >= 20000
    assert r["flights"] == 0 and r["kind"] == "wagtail"
    f, m, z = r["first"], r["mid"], r["last"]
    assert f[2] == "hint" and 390 + 2 * 30 < f[0] < 390 + 5 * 30 and abs(f[1] - 700) < 40   # お米の 右（道すじの 上）2〜5マス 先に おりる
    assert z[0] > f[0] + 60 and z[1] < f[1]                                     # 道すじの ほうへ 進み、とびたつ
    assert r["afterMove"] == 3 and r["again"] == 4                              # 進んだら 数え直し：また 10秒 で


def test_hint_waits_while_a_window_is_open_or_the_page_is_hidden():
    r = page(r"""
mem.clear(); jst(12, 12);
const b = boot('hekinan', { visits: V(2) });
b.L.force({ spots: 1, hour: 22 });
b.run(5000); b.pxInfo.hidden = false; b.run(60000); out.info = b.L.state().hints; out.vis1 = Math.round(b.L.state().vis);
b.pxInfo.hidden = true; b.document.dialog = true; b.run(30000); out.dialog = b.L.state().hints;
b.document.dialog = false; b.document.hidden = true; b.run(30000); out.hidden = b.L.state().hints;
b.document.hidden = false; b.document.clear = true; b.run(30000); out.clear = b.L.state().hints;
b.document.clear = false; b.run(4000); out.soon = b.L.state().hints; b.run(2500); out.then = b.L.state().hints; out.vis2 = Math.round(b.L.state().vis);
""")
    assert r["info"] == 0 and r["dialog"] == 0 and r["hidden"] == 0 and r["clear"] == 0     # 📖・窓・かくれて いる・クリアの 窓：出さない
    assert r["vis1"] <= 6000                                                    # 開いて いる 間は 時間を 数えない
    assert r["soon"] == 0 and r["then"] == 1 and r["vis2"] <= 13000             # 閉じて から、のこりの 時間が たって はじめて 出る


def test_hint_bird_takes_off_when_the_rice_starts_moving():
    r = page(r"""
mem.clear(); jst(12, 12);
const b = boot('okazaki', { visits: V(2) });
b.L.force({ spots: 1, hint: 1 });
b.run(700); out.kind = b.L.state().bird.kind; out.t0 = b.L.state().bird.t;
b.rice.x += 1.5; b.draw(50); out.t1 = b.L.state().bird.t; out.up = b.L.HINT_UP;
b.run(2000); out.gone = b.L.state().bird;
""")
    assert r["kind"] == "hint" and r["t0"] < r["up"] and r["t1"] >= r["up"] and r["gone"] is None


def test_night_has_no_passing_bird_and_dusk_has_half_as_many():
    r = page(r"""
mem.clear();
const count = (hour, ms) => { const b = boot('anjo', { visits: V(2) }); b.L.force({ spots: 1, hour, month: 6 }); let n = 0; for (let t = 0; t < ms; t += 50) { if (t % 4000 === 0) { b.eng.route = [[10, 10]].concat(b.eng.route.slice(1)); b.eng.gid = 'g' + t; } b.draw(50); } return [b.L.state().flights, b.L.state().band]; };
out.day = count(12, 600000); out.dusk = count(18.5, 600000); out.dawn = count(5.5, 600000); out.night = count(22, 600000); out.late = count(2, 600000);
const q = boot('anjo', { visits: V(2), search: '?night=1' }); jst(12, 6); for (let t = 0; t < 120000; t += 50) { if (t % 4000 === 0) q.eng.gid = 'g' + t; q.draw(50); } out.query = [q.L.state().flights, q.L.state().band, q.L.state().nightQ];
""")
    assert r["day"][1] == 0 and r["dusk"][1] == 1 and r["dawn"][1] == 1 and r["night"][1] == 2 and r["late"][1] == 2
    assert r["day"][0] >= 9 and r["night"][0] == 0 and r["late"][0] == 0        # 夜（19〜5時）は とばない
    assert 4 <= r["dusk"][0] <= r["day"][0] * 0.65 and 4 <= r["dawn"][0] <= r["day"][0] * 0.65   # 夕方と 明け方は 半分 ほど
    assert r["query"] == [0, 2, "1"]                                            # 確かめ用の ?night=1 も 夜


@pytest.mark.parametrize("how", ["calm_arg", "calm_media", "slow"])
def test_reduced_motion_and_slow_devices_get_no_moving_bird_only_a_still_one(how):
    r = page(r"""
mem.clear(); jst(12, 6);
const how = process.argv[1], b = boot('okazaki', { visits: V(2), calm: how === 'calm_media' });
const calm = how === 'calm_arg', slow = how === 'slow';
const pos = new Set(), alphas = new Set(), kinds = new Set();
let shown = 0, first = null, last = null;
for (let t = 0; t < 100000; t += 50) { const rs = b.draw(50, calm, slow), s = b.L.state(); if (s.bird) { kinds.add(s.bird.kind); const q = b.birdBox(rs); if (q) { pos.add(q[0] + ',' + q[1]); shown++; if (first === null) first = t; last = t; } for (const x of rs) alphas.add(Math.round(x[5] * 10) / 10); } }
out.kinds = [...kinds]; out.pos = pos.size; out.flights = b.L.state().flights; out.hints = b.L.state().hints; out.alphas = alphas.size; out.shown = shown * 50; out.stand = b.L.STAND_MS; out.first = first;
b.L.force({ spots: 1, fly: 1 }); b.run(3000, calm, slow); out.forcedFly = b.L.state().flights;
""", how)
    assert r["kinds"] == ["stand"] and r["flights"] == 0 and r["forcedFly"] == 0   # とぶ 鳥は 出ない
    assert r["hints"] == 3 and r["pos"] == 1                                    # 合図は 止まった 絵（お米が 動かなければ いつも 同じ 所・動かない）
    assert r["alphas"] >= 3                                                     # こさ だけ で 出て 消える
    assert r["stand"] >= 4000 and r["shown"] >= 3 * (r["stand"] - 600)          # 見る 時間は 縮めない（4秒 以上）
    assert 9500 <= r["first"] <= 11000


def test_a_long_gap_never_makes_the_bird_or_the_clock_jump():
    r = page(r"""
mem.clear(); jst(12, 6);
const b = boot('okazaki', { visits: V(2) });
b.L.force({ spots: 1, fly: 1 });
b.run(600); const t0 = b.L.state().bird.t, v0 = b.L.state().vis;
b.skip(600000); b.draw(16); out.dt = b.L.state().bird ? b.L.state().bird.t - t0 : null; out.dv = b.L.state().vis - v0; out.max = b.L.DT_MAX;
b.L.force({ spots: 1 }); b.run(4000); const h0 = b.L.state().hints; b.skip(3600000); b.draw(16); b.run(1000); out.hintJump = b.L.state().hints - h0;
""")
    assert r["dt"] is not None and r["dt"] <= r["max"] + 16 and r["dv"] <= 1000   # かくれて いた 10分：鳥は 1こま ぶん・時間は 0.25秒 まで
    assert r["hintJump"] == 0                                                   # かくれて いた 1時間で「進んで いない」に ならない


# ---- 画面：名所の どうぶつ ----
@pytest.mark.parametrize("city", CITIES)
def test_pet_sits_outside_the_spot_picture_clear_of_the_mark_and_ornaments(city):
    ids = pet_ids()
    r = page(r"""
mem.clear(); jst(12, 6);
const b = boot(process.argv[1], { visits: V(2), spotsMod: true }), [yes, no] = [process.argv[2], process.argv[3]];
b.L.force({ spots: 1 }); b.run(2500);
const S = b.window.nsgCitySpots, res = [];
for (const [size, giant] of [[90, 0], [60, 0], [240, 1], [400, 1]]) {
  b.draw(50); const a = b.spot(yes, 16, 12, size, giant), box = boxOf(a.rects), L2 = S.layout(a.sx, a.sy, size, TILE, giant, 2), u = L2.u;
  const dpr = 2, rr = Math.min(Math.max(3 * dpr, size * 0.18), 15 * dpr), mark = [a.sx + size - rr * 1.6 - dpr, a.sy - rr * 0.4 - dpr, a.sx + size + rr * 0.4 + dpr, a.sy + rr * 1.6 + dpr];
  const tree = [L2.tree.x, L2.tree.y, L2.tree.x + S.SIZE.tree[0] * u, L2.base], flag = [L2.lamp.x, L2.base - 10 * u, L2.flag.x + S.SIZE.flag[0] * u, L2.base];
  const hit = (p, q) => p[0] < q[2] && p[2] > q[0] && p[1] < q[3] && p[3] > q[1];
  res.push({ r: a.r, n: a.rects.length, w: box[2] - box[0], h: box[3] - box[1], art: hit(box, [a.sx, a.sy, a.sx + size, a.sy + size * (giant ? 0.9 : 1)]) && box[0] < a.sx + size * 0.9, mark: hit(box, mark), tree: hit(box, tree), flag: hit(box, flag), bottom: Math.abs(box[3] - L2.base) <= 3, right: box[0] >= L2.tree.x + S.SIZE.tree[0] * u });
}
out.res = res; b.draw(50); out.none = b.spot(no, 16, 12, 90, 0).r; out.pets = b.L.state().pets;
b.draw(50); out.off = [b.spot(yes, 200, 12, 90, 0).r, b.spot(yes, 16, -300, 90, 0).r]; out.bal = [b.g.saves === b.g.restores, b.g.globalAlpha];
const p0 = boot(process.argv[1], { visits: V(2) }); p0.L.force({ spots: 1 }); p0.run(2500); p0.draw(50); const a0 = p0.spot(yes, 16, 12, 90, 0), b0 = boxOf(a0.rects); out.alone = [a0.r, b0[0] >= a0.sx + 90];   // city-spots.js が 無くても 絵の 右の 外
""", city, ids["yes"][0], ids["no"][0])
    for k in r["res"]:
        assert k["r"] == 1 and k["n"] > 10
        assert 20 <= k["w"] <= 70 and 20 <= k["h"] <= 70                        # 小さい（端末の px・2倍の 画面で 10〜35px）
        assert k["mark"] is False and k["tree"] is False and k["flag"] is False  # ✓ の 印・旗・花の 木・あかり に かさならない
        assert k["right"] is True and k["bottom"] is True                       # 花の 木の 置き場の 右・同じ 地面の 高さ
    assert r["none"] == 0 and r["off"] == [0, 0] and r["bal"] == [True, 1] and r["alone"] == [1, True]
    assert r["pets"] == 0


def test_pet_remembers_you_and_hops_only_from_the_second_meeting():
    ids = pet_ids()
    r = page(r"""
mem.clear(); jst(12, 6);
const id = process.argv[1], key = 'okazaki-go:life';
const b = boot('okazaki', { visits: V(2), rx: 28, ry: 12 });
b.L.force({ spots: 1 }); b.run(2500);
const watch = ms => { const ys = new Set(), fr = new Set(); for (let t = 0; t < ms; t += 50) { b.draw(50); const a = b.spot(id, 16, 12, 90, 0), bx = boxOf(a.rects); if (bx) { ys.add(Math.round(bx[3])); fr.add(a.rects.length); } } return [ys.size, fr.size]; };
out.far = watch(1000); out.saved0 = mem.get(key) || null; out.greets0 = b.L.state().greets;
b.rice.x = 18; out.first = watch(2500); out.saved1 = JSON.parse(mem.get(key) || 'null'); out.greets1 = b.L.state().greets;   // はじめて 近づく：覚える だけ
b.rice.x = 28; watch(1000); b.rice.x = 18; out.soon = watch(2500); out.greets2 = b.L.state().greets;                           // すぐ もどる：2回めの 出会い＝はねる
b.rice.x = 28; watch(1000); b.rice.x = 18; out.again = watch(2500); out.greets3 = b.L.state().greets;                          // 20秒 たつ 前：はねない
b.rice.x = 28; watch(21000); b.rice.x = 18; out.later = watch(2500); out.greets4 = b.L.state().greets;                         // 20秒 あけて：また はねる
out.stay = watch(30000); out.greets5 = b.L.state().greets; out.writes = writes; out.gms = b.L.GREET_MS;                        // そばに いる 間は くり返さない
// 新しい 回（開き直した つもり）：保存から 思い出して、1回めの 出会いで はねる
const c = boot('okazaki', { visits: V(2), rx: 28, ry: 12 }); c.L.force({ spots: 1 }); c.run(2500); out.met = c.L.state().met;
c.rice.x = 18; let ys = new Set(); for (let t = 0; t < 2000; t += 50) { c.draw(50); const bx = boxOf(c.spot(id, 16, 12, 90, 0).rects); ys.add(Math.round(bx[3])); } out.next = [c.L.state().greets, ys.size];
""", ids["yes"][0])
    assert r["far"] == [1, 1] and r["saved0"] is None and r["greets0"] == 0     # 遠い 間は 動かない・書かない
    assert r["first"] == [1, 1] and r["greets1"] == 0                           # はじめて：はねない
    assert r["saved1"] == {"v": 1, "met": [ids["yes"][0]]}                      # <版>-go:life に 覚える
    assert r["greets2"] == 1 and r["soon"][0] >= 3 and r["soon"][1] >= 2        # 2回め：はねて（高さが 変わる）しっぽを ふる（絵が 入れかわる）
    assert r["greets3"] == 1 and r["again"] == [1, 1]
    assert r["greets4"] == 2 and r["later"][0] >= 3
    assert r["greets5"] == 2 and r["stay"] == [1, 1] and r["writes"] == 1 and r["gms"] <= 2000
    assert r["met"] == [ids["yes"][0]] and r["next"][0] == 1 and r["next"][1] >= 3


def test_pet_sleeps_at_night_and_stays_still_for_reduced_motion_and_slow_devices():
    ids = pet_ids()
    r = page(r"""
const id = process.argv[1];
const go = (force, calm, slow) => { mem.clear(); mem.set('anjo-go:life', JSON.stringify({ v: 1, met: [id] })); jst(12, 6);
  const b = boot('anjo', { visits: V(2), rx: 28, ry: 12 }); b.L.force(Object.assign({ spots: 1 }, force)); b.run(2500, calm, slow);
  const ys = new Set(), ns = new Set(); let cols = null;
  b.rice.x = 18; for (let t = 0; t < 2500; t += 50) { b.draw(50, calm, slow); const a = b.spot(id, 16, 12, 90, 0), bx = boxOf(a.rects); ys.add(Math.round(bx[3])); ns.add(a.rects.length); cols = [bx[2] - bx[0], bx[3] - bx[1]]; }
  return { greets: b.L.state().greets, ys: ys.size, ns: ns.size, box: cols }; };
out.day = go({}, false, false); out.night = go({ hour: 22 }, false, false); out.calm = go({}, true, false); out.slow = go({}, false, true); out.forcedSlow = go({ slow: true }, false, false);
""", ids["yes"][0])
    assert r["day"]["greets"] == 1 and r["day"]["ys"] >= 3
    for k in ("night", "calm", "slow", "forcedSlow"):
        assert r[k]["greets"] == 0 and r[k]["ys"] == 1 and r[k]["ns"] == 1, k   # 動かない（はねない・絵を 入れかえない）
    assert r["night"]["box"][1] < r["day"]["box"][1]                            # 夜は ねそべった 絵（ひくい）


@pytest.mark.parametrize("mode", ["throwstore", "nostore", "badstore", "full"])
def test_no_storage_never_stops_anything_and_friends_last_for_the_session(mode):
    ids = pet_ids()
    r = page(r"""
mem.clear(); jst(12, 6); writes = 0;
const id = process.argv[2];
const b = boot('hekinan', { visits: V(2), mode: process.argv[1], rx: 28, ry: 12 });
b.L.force({ spots: 1 }); b.run(2500);
const near = () => { b.rice.x = 18; for (let t = 0; t < 1500; t += 50) { b.draw(50); b.spot(id, 16, 12, 90, 0); } }, far = () => { b.rice.x = 28; for (let t = 0; t < 1000; t += 50) { b.draw(50); b.spot(id, 16, 12, 90, 0); } };
near(); far(); near(); out.greets = b.L.state().greets; out.met = b.L.state().met; out.kept = b.L.state().kept; out.drawn = b.spot(id, 16, 12, 90, 0).r;
b.L.force({ spots: 1, fly: 1 }); b.run(1500); out.bird = !!b.L.state().bird; out.used = b.used; out.saved = mem.size;
""", mode, ids["yes"][0])
    assert r["greets"] == 1 and r["met"] == [ids["yes"][0]] and r["drawn"] == 1 and r["bird"] is True   # 開いて いる 間は 覚えて いる
    assert r["used"] == [] and r["saved"] == 0


def test_broken_or_old_saved_value_is_replaced_and_other_tabs_are_merged():
    ids = pet_ids()
    r = page(r"""
const id = process.argv[1], key = 'okazaki-go:life', res = [];
for (const raw of ['{', '[]', '{"v":0,"met":["f-old"]}', '{"v":1,"met":"x"}', 'null']) {
  mem.clear(); mem.set(key, raw); jst(12, 6);
  const b = boot('okazaki', { visits: V(2), rx: 18, ry: 12 }); b.L.force({ spots: 1 }); b.run(2500);
  b.draw(50); b.spot(id, 16, 12, 90, 0); res.push([b.L.state().met.length, mem.get(key)]);
}
out.res = res;
mem.clear(); jst(12, 6);
const b = boot('okazaki', { visits: V(2), rx: 18, ry: 12 }); b.L.force({ spots: 1 }); b.run(2500);
mem.set(key, JSON.stringify({ v: 1, met: ['f-other-tab'] }));                   // ほかの タブが 書いた
b.draw(50); b.spot(id, 16, 12, 90, 0); out.merged = JSON.parse(mem.get(key)).met.sort();
""", ids["yes"][0])
    for n, saved in r["res"]:
        assert n == 1 and json.loads(saved) == {"v": 1, "met": [ids["yes"][0]]}
    assert r["merged"] == sorted(["f-other-tab", ids["yes"][0]])


# ---- 画面：こわれない ----
def test_frame_and_spot_survive_a_broken_canvas_missing_engine_and_odd_sizes():
    ids = pet_ids()
    r = page(r"""
mem.clear(); jst(12, 6);
const id = process.argv[1], res = [];
const b = boot('okazaki', { visits: V(2) }); b.L.force({ spots: 1, fly: 1 }); b.run(1000);
const bad = { get fillStyle() { throw new Error('x'); }, set fillStyle(v) { throw new Error('x'); }, fillRect() { throw new Error('x'); }, save() {}, restore() { throw new Error('x'); } };
const tries = [() => b.L.frame(null, 0, 0, 30, 780, 1400, 2, 5000, false, false, 10, 10), () => b.L.frame(bad, 0, 0, 30, 780, 1400, 2, 5050, false, false, 10, 10), () => b.L.frame(b.g, NaN, 0, 30, 780, 1400, 2, 5100, false, false, 10, 10),
  () => b.L.frame(b.g, 0, 0, 0, 780, 1400, 2, 5150, false, false, 10, 10), () => b.L.frame(b.g, 0, 0, 30, 0, 0, 2, 5200, false, false, 10, 10), () => b.L.frame(b.g, 0, 0, 30, 780, 1400, 0, 5250, false, false, null, null),
  () => b.L.frame(b.g, 0, 0, 30, 780, 1400, 2, 100, false, false, 10, 10), () => b.L.frame(), () => b.L.spot(bad, id, 400, 600, 90, 30, 2, 0, 780, 1400), () => b.L.spot(null, id, 0, 0, 90, 30, 2, 0, 780, 1400),
  () => b.L.spot(b.g, id, NaN, NaN, 90, 30, 2, 0, 780, 1400), () => b.L.spot(b.g, id, 0, 0, 0, 0, 2, 0, 780, 1400), () => b.L.spot(b.g, null, 0, 0, 90, 30, 2, 0, 780, 1400), () => b.L.spot(), () => b.L.force('x'), () => b.L.force(null)];
for (const f of tries) { try { f(); res.push(1); } catch (e) { res.push(String(e)); } }
out.res = res; b.run(500); out.alive = b.L.state().frames > 0; out.alpha = b.g.globalAlpha;
for (const o of [{ nopixel: true }, { nogame: true, nopixel: true }, { route: null }, { route: [[10, 10]] }, { route: 'x' }]) { const c = boot('anjo', Object.assign({ visits: V(2) }, o)); let ok = 1; try { c.L.force({ spots: 1, hint: 1, fly: 1 }); c.run(30000); } catch (e) { ok = String(e); } res.push([ok, c.L.state().hints + c.L.state().flights]); }
out.engine = res.slice(-5);
""", ids["yes"][0])
    assert r["res"][:16] == [1] * 16 and r["alive"] is True and r["alpha"] == 1
    assert r["engine"] == [[1, 0]] * 5                                          # エンジンの 口・ゲーム・道すじ が 無い：鳥は 出ない（止まらない）


def test_plain_screen_setting_adds_nothing():
    ids = pet_ids()
    r = page(r"""
mem.clear(); mem.set('okazaki-go:nsg_gb', '1'); jst(12, 6);
const b = boot('okazaki', { visits: V(2), rx: 18, ry: 12 }); let n = 0;
for (let t = 0; t < 60000; t += 50) { n += b.draw(50).length; n += b.spot(process.argv[1], 16, 12, 90, 0).rects.length; }
out.n = n; out.plain = b.L.state().plain; out.on = b.L.state().on; out.any = b.L.state().hints + b.L.state().flights;
""", ids["yes"][0])
    assert r == {"n": 0, "plain": True, "on": False, "any": 0}


def test_sprites_are_cached_as_small_offscreen_pictures_when_a_canvas_can_be_made():
    ids = pet_ids()
    r = page(r"""
mem.clear(); jst(12, 6);
const b = boot('okazaki', { visits: V(2), rx: 18, ry: 12 });
let made = 0; const sizes = [];
b.L.setCanvas((w, h) => { made++; sizes.push([w, h]); const rs = []; return { id: 'cv' + made, width: w, height: h, rs, getContext: () => ({ fillStyle: '', fillRect(x, y, ww, hh) { rs.push([x, y, ww, hh]); } }) }; });
b.L.force({ spots: 1, hint: 1 }); let direct = 0, imgs = 0;
for (let t = 0; t < 20000; t += 50) { direct += b.draw(50).filter(x => x[0] !== '#000').length; imgs += b.g.images.length; b.g.images.length = 0; const a = b.spot(process.argv[1], 16, 12, 90, 0); direct += a.rects.length; imgs += b.g.images.length; }
out.made = made; out.direct = direct; out.imgs = imgs; out.cache = b.L.cacheSize(); out.max = Math.max(...sizes.map(s => Math.max(s[0], s[1])));
b.L.setCanvas(() => { throw new Error('no canvas'); }); b.draw(50); out.fallback = b.spot(process.argv[1], 16, 12, 90, 0).rects.length;
""", ids["yes"][0])
    assert r["direct"] == 0 and r["imgs"] > 300                                 # 作りおきの 絵を はる だけ
    assert 2 <= r["made"] <= 8 and r["cache"] == r["made"] and r["max"] <= 100  # 数まい・小さい（100px まで）
    assert r["fallback"] > 10                                                   # 作れない ときは じかに かく


# ---- つなぎ ----
@pytest.mark.parametrize("city", [None, "nishio", "shop", "city", "gamagori", "takahama", "kota"])
def test_module_does_nothing_outside_the_three_city_pages(city):
    ids = pet_ids()
    r = page(r"""
const c = process.argv[1] === 'None' ? null : process.argv[1];
mem.clear(); reads = 0; writes = 0; jst(12, 6);
const b = boot(c, { visits: V(5), rx: 18, ry: 12 });
b.L.force({ spots: 1, hint: 1, fly: 1 }); let n = 0;
for (let t = 0; t < 60000; t += 50) { n += b.draw(50).length; n += b.spot(process.argv[2], 16, 12, 90, 0).rects.length; }
out.n = n; out.io = [reads, writes]; out.used = b.used; out.ed = b.L.state().ed; out.calls = b.eng.calls; out.frames = b.L.state().frames;
""", str(city), ids["yes"][0])
    assert r == {"n": 0, "io": [0, 0], "used": [], "ed": "", "calls": 0, "frames": 0}


@pytest.mark.parametrize("city", CITIES)
def test_city_pages_load_the_module_once_right_after_spots_and_before_the_engine(city):
    html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
    srcs = re.findall(r'<script[^>]*\ssrc="([^"]+)"', html)
    assert srcs.count("nishio-go/city-life.js") == 1
    i = srcs.index("nishio-go/city-life.js")
    assert srcs[i - 1] == "nishio-go/city-spots.js" and i < srcs.index("nishio-go/min/pixel.js")
    assert srcs.index(f"{city}-go/edition.js") < i                                # NSG_EDITION が 先
    assert re.search(r'<script defer src="nishio-go/city-life\.js"></script>', html)


@pytest.mark.parametrize("pg", [f"{c}-go.html" for c in OTHERS])
def test_nishio_and_town_pages_do_not_load_it(pg):
    assert MOD.exists()
    assert "city-life" not in (ROOT / pg).read_text(encoding="utf-8")


def test_engine_calls_the_module_in_two_guarded_lines_only_in_city_editions():
    r = node(r"""
const fs = require('fs'), vm = require('vm');
const res = {};
for (const f of ['nishio-go/pixel.js', 'nishio-go/min/pixel.js']) {
  const all = fs.readFileSync(f, 'utf8').split('\n'), idx = all.map((l, i) => (l.includes('nsgCityLife') ? i : -1)).filter(i => i >= 0);
  const code = idx.map(i => all[i].replace(/\/\/.*$/, ''));
  const run = (line, rec, mod, city) => {
    const calls = [];
    const window = mod === 'ok' ? { nsgCityLife: { frame: (...a) => calls.push(['frame', ...a]), spot: (...a) => calls.push(['spot', ...a]) } } : mod === 'old' ? { nsgCityLife: {} } : {};
    const ctx = vm.createContext({ window, rec, ctx: 'CTX', ox: -5, oy: 7, T: 30, w: 780, h: 1688, vh: 1400, dpr: 2, now: 1234, calmMotion: true, fpsMeter: { slow: false }, rp: { x: 11, y: 12 }, s: { id: 'f-a' }, sx: 100, sy: 200, size: 90, giant: null, cityEd: () => city });
    vm.runInContext(line, ctx);
    return calls;
  };
  const fr = code.find(l => l.includes('nsgCityLife.frame(')) || '', sp = code.find(l => l.includes('nsgCityLife.spot(')) || '';
  const fi = idx.find(i => all[i].includes('nsgCityLife.frame(')), si = idx.find(i => all[i].includes('nsgCityLife.spot('));
  const rice = all.findIndex(l => l.includes('drawRiceBall(hx, by, u, th')), night = all.findIndex(l => /if \(!rec\) drawNight\(/.test(l)), loop = all.findIndex(l => /for \(const s of spots\) \{/.test(l));
  res[f] = { n: idx.length, afterTraffic: /drawTraffic\(ox, oy, T, w, h\)/.test(all[fi - 1] || ''), frameBeforeSpots: fi < loop, spotInLoop: si > loop && /continue;/.test(all[si + 2] || '') && /ctx\.drawImage\(spr\[0\]/.test(all.slice(si, si + 14).join('\n')),
    belowRice: fi < rice && si < rice && rice < night, far: Math.min(Math.abs(rice - fi), Math.abs(rice - si)) > 100,
    frame: run(fr, null, 'ok', true), spot: run(sp, null, 'ok', true), nishio: run(fr, null, 'ok', false).length + run(sp, null, 'ok', false).length, rec: run(fr, {}, 'ok', true).length + run(sp, {}, 'ok', true).length,
    none: run(fr, null, '', true).length + run(sp, null, '', true).length, old: run(fr, null, 'old', true).length + run(sp, null, 'old', true).length };
}
console.log(JSON.stringify(res));
""")
    for f in ("nishio-go/pixel.js", "nishio-go/min/pixel.js"):
        k = r[f]
        assert k["n"] == 2                                                      # 2行 だけ
        assert k["afterTraffic"] is True and k["frameBeforeSpots"] is True      # 鳥：地面・乗り物の すぐ あと（建物・名所・✓ の 印 より 前＝下）
        assert k["spotInLoop"] is True                                          # どうぶつ：名所の 絵を かく 前（絵が 画面の 外でも 呼ぶ）
        assert k["belowRice"] is True and k["far"] is True                      # お米・夜の 色 より 前。お米を かく 行 から はなれて いる
        assert k["frame"] == [["frame", "CTX", -5, 7, 30, 780, 1400, 2, 1234, True, False, 11, 12]]   # 見えて いる 地図の 高さ（下の 案内の ぶんを 引いた vh）を わたす
        assert k["spot"] == [["spot", "CTX", "f-a", 100, 200, 90, 30, 2, 0, 780, 1688]]
        assert k["nishio"] == 0 and k["rec"] == 0 and k["none"] == 0 and k["old"] == 0   # 西尾・3D で かく とき・読んで いない 版・古い 部品：呼ばない（止まらない）


def test_no_new_window_sound_network_timer_or_listener_in_the_module():
    src = MOD.read_text(encoding="utf-8")
    code = re.sub(r"//.*", "", src)
    for bad in ("setInterval", "setTimeout", "requestAnimationFrame", "fetch(", "XMLHttpRequest", "AudioContext", "new Audio", "addEventListener", "showModal", "Math.random", "sendBeacon", "http://", "https://", "new Image", ".src =", "toast", "appendChild", "innerHTML"):
        assert bad not in code, bad
    assert code.count("createElement(") == 1 and "createElement('canvas')" in code   # 画面の 外の 絵（作りおき）だけ。ページには 何も 足さない


def test_other_modules_and_town_editions_are_untouched_by_name():
    for f in ("nishio-go/gotouchi-cards.js", "tools/playtest.js", "kome365/engine.js", "nishio-go/edition-matsuri.js", "nishio-go/town-walk.js", "nishio-go/city-spots.js", "nishio-go/city-sky.js"):
        assert "nsgCityLife" not in (ROOT / f).read_text(encoding="utf-8")
