"""まちの 版（岡崎・安城・碧南）の「かおりちゃんの しぐさ」（2026-12-13。運営者の 500案から 226・227・248・234・250・238）。

・止まって いる 間の 小さな しぐさ 5つ（1か所 以上 めぐった 人に だけ・ねむる 前に 終わる）。
・着いた とき、名所の なかま（spots.json の cat）で しぐさ → よろこび（ぴょん・大きく ぴょーん・手を ふる）。カードを 取った ときも よろこび。
・進めない とき（さわって いる・転がして いる のに 動かない）に 首を かしげて 道すじの 先へ かたむく。お米の 場所は 変えない。
・はじめて 開いた 人に 1回 だけ 手を ふる（<版>-go:kaori に 覚える。覚えられない 端末 では ふらない）。
・この 回に 3か所 めぐると 足もとに 花。
・顔は 変えない（いつも 笑顔）。字・窓・音・タイマー・通信は 使わない。動きを へらす 設定 では 体を 動かさない。おそい 端末 では 何も 出さない。
どれも node で 本物の ファイルを 動かして 確かめる（ブラウザは 使わない）。直す 前の ファイルでは 落ちる（「西尾と ほかの まちの ページは 読まない」の 4つ と、さいごの 3つ＝「前から 守って いる こと」を のぞく）。
"""
import json
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CITIES = ("okazaki", "anjo", "hekinan")
OTHERS = ("nishio", "gamagori", "takahama", "kota")
MOD = ROOT / "nishio-go" / "city-kaori.js"


def node(js, *args):
    out = subprocess.run(["node", "-e", js, *args], cwd=ROOT, capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr[-3000:]
    return json.loads(out.stdout.strip().splitlines()[-1])


PURE = r"""
const fs = require('fs');
const window = {};
eval(fs.readFileSync('nishio-go/city-kaori.js', 'utf8'));
const K = window.nsgCityKaori;
const KINDS = Object.keys(K.DUR);
const SPOTS = c => { const d = JSON.parse(fs.readFileSync(c + '-go/spots.json', 'utf8')); return Array.isArray(d) ? d : d.spots; };
"""

# 版の ページの つもり：にせの 保存・知らせ・絵。エンジンの 代わりに hero・heroEnd を 手で 呼ぶ（1こま 16ms）
PAGE = r"""
const fs = require('fs'), vm = require('vm');
const mem = new Map();
let writes = 0;
function boot(city, o) {
  o = o || {};
  const mode = o.mode || '';
  const note = { hidden: true, textContent: '' };
  const used = [];   // 使っては いけない もの（タイマー・通信・音・入力の 受け口）を 使ったら ここに 入る
  const document = { hidden: false, getElementById: id => (id === 'gcEarned' ? note : null), createElement: t => { used.push('el:' + t); return {}; } };
  const window = { devicePixelRatio: 2, matchMedia: () => ({ matches: false }) };
  const good = { getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => { writes++; mem.set(k, String(v)); }, removeItem: k => mem.delete(k) };
  if (mode === 'throwstore') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no storage'); } });
  else if (mode === 'nostore') window.localStorage = undefined;
  else if (mode === 'badstore') window.localStorage = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  else if (mode === 'full') window.localStorage = { getItem: good.getItem, setItem() { writes++; throw new Error('QuotaExceededError'); } };
  else if (mode === 'deaf') window.localStorage = { getItem: good.getItem, setItem() { writes++; } };   // 書いた ふり だけ（残らない）
  else window.localStorage = good;
  if (city !== null) window.NSG_EDITION = { id: city };
  const visits = Object.assign({}, o.visits || {});
  const spots = o.spots || (d => (Array.isArray(d) ? d : d.spots))(JSON.parse(fs.readFileSync((city || 'okazaki') + '-go/spots.json', 'utf8')));
  const calls = [];
  const G = { state: { visits }, spots,
    checkinSpot(id) { calls.push(['spot', id]); if (o.refuse) return false; visits[id] = { t: 1 }; return true; },
    checkinDetour(id, slack) { calls.push(['detour', id, slack]); if (visits[id]) return false; visits[id] = { t: 1 }; return true; } };
  if (!o.nogame) window.nishioGo = G;
  const trap = name => (...a) => { used.push(name); return 0; };
  const sandbox = vm.createContext({ window, document, console, setTimeout: trap('setTimeout'), setInterval: trap('setInterval'), requestAnimationFrame: trap('rAF'),
    fetch: trap('fetch'), XMLHttpRequest: function () { used.push('xhr'); }, AudioContext: function () { used.push('audio'); }, Audio: function () { used.push('audio'); }, Image: function () { used.push('image'); } });
  window.setTimeout = trap('setTimeout'); window.setInterval = trap('setInterval'); window.requestAnimationFrame = trap('rAF'); window.fetch = trap('fetch');
  window.addEventListener = trap('listener'); document.addEventListener = trap('listener');
  vm.runInContext(fs.readFileSync('nishio-go/city-kaori.js', 'utf8'), sandbox);
  const K = window.nsgCityKaori;
  K.setCanvas(null);   // 作りおきの 絵は 使わない（四角を じかに 数える）
  // にせの 絵：呼ばれた ことを ぜんぶ 残す
  const ops = [];
  const ctx = { globalAlpha: 1, fillStyle: '', depth: 0,
    save() { ctx.depth++; ops.push(['save']); }, restore() { ctx.depth--; ops.push(['restore']); },
    translate(x, y) { ops.push(['translate', x, y]); }, rotate(r) { ops.push(['rotate', r]); }, scale(x, y) { ops.push(['scale', x, y]); },
    fillRect(x, y, w, h) { ops.push(['rect', x, y, w, h, ctx.globalAlpha, ctx.fillStyle]); }, drawImage(...a) { ops.push(['image', a[1], a[2]]); } };
  const P = { hx: 400, by: 300, foot: 354, u: 4, dpr: 2, now: 1000, stop: true, idle: 0, asleep: false, calm: !!o.calm, skip: false, x: 10.5, y: 20.5, tapT: 0, path: null };
  const rows = [];   // こま ごとの 記録
  // ms だけ こま を 進める（1こま 16ms）。each(P, i) で こま ごとに 形を 変えられる。止まって いる 間は idle が ふえる
  function run(ms, each) {
    for (let t = 0, i = 0; t < ms; t += 16, i++) {
      P.now += 16;
      if (P.stop) P.idle += 0.016; else P.idle = 0;
      P.asleep = P.stop && P.idle > 12;
      if (each) each(P, i);
      const n0 = ops.length;
      const r = K.hero(ctx, P.hx, P.by, P.foot, P.u, P.dpr, P.now, P.stop, P.idle, P.asleep, P.calm, P.skip, P.x, P.y, P.tapT, P.path);
      const mine = ops.slice(n0);
      if (r !== null) K.heroEnd(ctx);
      const s = K.state();
      rows.push({ t: P.now, r, cur: s.cur, idle: P.idle, depth: ctx.depth, rot: (mine.find(v => v[0] === 'rotate') || [0, 0])[1], tr: mine.filter(v => v[0] === 'translate'), sc: mine.find(v => v[0] === 'scale') || null,
        rects: mine.filter(v => v[0] === 'rect'), images: mine.filter(v => v[0] === 'image').length, moved: mine.some(v => v[0] === 'save') });
    }
  }
  return { K, G, P, ctx, ops, rows, run, used, calls, note, key: (city || '') + '-go:kaori' };
}
const kinds = rows => { const out = []; for (const r of rows) if (r.cur && out[out.length - 1] !== r.cur) out.push(r.cur); return out; };
const firstAt = (rows, kind) => { const r = rows.find(v => v.cur === kind); return r ? r.t : null; };
const span = (rows, kind) => { const a = rows.filter(v => v.cur === kind); return a.length ? a[a.length - 1].t - a[0].t + 16 : 0; };
"""


# ---- 計算：しぐさの 形 ----
def test_every_gesture_starts_and_ends_at_rest_and_stays_small():
    r = node(PURE + r"""
const out = {};
for (const k of KINDS) {
  const a = K.pose(k, 0, { x: 1, y: -1 }), b = K.pose(k, 1, { x: 1, y: -1 });
  let dy = 0, s = 0, rot = 0, moved = 0;
  for (let i = 0; i <= 200; i++) { const p = K.pose(k, i / 200, { x: 1, y: -1 }); dy = Math.max(dy, Math.abs(p.dy)); s = Math.max(s, Math.abs(p.sx - 1), Math.abs(p.sy - 1)); rot = Math.max(rot, Math.abs(p.rot)); if (p.dy || p.sx !== 1 || p.sy !== 1 || p.rot) moved++; }
  const rest = v => Math.abs(v.dy) < 1e-9 && Math.abs(v.sx - 1) < 1e-9 && Math.abs(v.sy - 1) < 1e-9 && Math.abs(v.rot) < 1e-9 && v.props.length === 0;
  out[k] = { keys: Object.keys(a).sort().join(), rest: rest(a) && rest(b), dy, s, rot, moved };
}
console.log(JSON.stringify({ out, none: K.pose('dance', 0.5, null), lim: K.LIM }));
""")
    assert set(r["out"]) == {"look", "stretch", "step", "flower", "yawn", "bow", "breath", "wave", "lookup", "nod", "hop", "jump", "tilt", "hello"}
    for k, v in r["out"].items():
        assert v["keys"] == "dy,props,rot,sx,sy", k            # よこへ ずらす・回す 口は 無い（かぶりもの は 上下に しか ついて 来られない）
        assert v["rest"], k                                    # はじめと おわりは いつもの 形（とび 無し）
        assert v["moved"] > 100, k                             # とちゅうは 動いて いる
        assert v["dy"] <= 8 and v["s"] <= 0.3 and v["rot"] <= 0.2, k   # 上下 8つぶ・のび 3わり・かたむき 0.2rad（11度）まで
    assert r["none"] is None


def test_arrival_and_joy_moves_are_at_most_1200ms_and_idle_ones_fit_before_sleep():
    r = node(PURE + "console.log(JSON.stringify({ d: K.DUR, idle: K.IDLE, joy: K.JOY, first: K.IDLE_FIRST, end: K.IDLE_END, cut: K.CUT_MS, wait: K.WAIT_MS }));")
    d = r["d"]
    assert r["joy"] == ["hop", "jump", "wave"] and all(d[k] <= 1200 for k in r["joy"])
    assert all(d[k] <= 1200 for k in ("bow", "breath", "wave", "lookup", "nod"))
    assert len(set(r["idle"])) == 5 and all(d[k] <= 2200 for k in r["idle"])
    assert r["first"] >= 4 and r["end"] <= 12                     # 手本（止まって 2秒）より あと・エンジンの ねむり（12秒）より 前
    assert r["cut"] <= 150


def test_arrival_gesture_comes_only_from_the_spot_category_already_in_spots_json():
    r = node(PURE + r"""
const out = {};
for (const c of ['okazaki', 'anjo', 'hekinan']) for (const s of SPOTS(c)) { const g = K.catGesture(s.cat); (out[s.cat] = out[s.cat] || new Set()).add(g); }
console.log(JSON.stringify({ by: Object.fromEntries(Object.entries(out).map(([k, v]) => [k, [...v]])), odd: [K.catGesture('zoo'), K.catGesture(''), K.catGesture(null), K.catGesture('constructor'), K.catGesture('__proto__')], dur: K.DUR }));
""")
    by = r["by"]
    assert by["temple"] == ["bow"] and by["shrine"] == ["bow"]    # 寺・神社：おじぎ
    assert by["park"] == ["breath"] and by["station"] == ["wave"]  # 公園：深呼吸・駅：手を ふる
    assert all(len(v) == 1 and v[0] in r["dur"] for v in by.values())   # 3つの まちの 名所は どれも しぐさが 決まる
    assert r["odd"] == ["", "", "", "", ""]                       # 表に 無い なかま：しぐさ なし（よろこび だけ）


def test_joy_moves_rotate_and_never_repeat_the_category_gesture():
    r = node(PURE + r"""
console.log(JSON.stringify({ seq: [0, 1, 2, 3, 4, 5].map(i => K.joyKind(i, '')), wave: [0, 1, 2, 3, 4, 5].map(i => K.joyKind(i, 'wave')), neg: K.joyKind(-1, ''), idle: [0, 1, 2, 3, 4, 5, -1].map(i => K.idleKind(i)) }));
""")
    assert r["seq"] == ["hop", "jump", "wave", "hop", "jump", "wave"]
    assert "wave" not in r["wave"] and set(r["wave"]) == {"hop", "jump"}   # 駅で 手を ふった すぐ あとに また 手を ふらない
    assert r["neg"] in ("hop", "jump", "wave")
    assert r["idle"][:5] == ["look", "stretch", "flower", "step", "yawn"] and r["idle"][5] == "look" and r["idle"][6] == "yawn"


def test_reduced_motion_shape_never_moves_the_body_and_keeps_props_in_place():
    r = node(PURE + r"""
const out = {};
for (const k of KINDS) {
  const ps = [0.05, 0.25, 0.5, 0.75, 0.95].map(p => K.calmPose(k, p));
  out[k] = { body: ps.every(p => p.dy === 0 && p.sx === 1 && p.sy === 1 && p.rot === 0), place: new Set(ps.map(p => JSON.stringify(p.props.map(v => [v[0], v[1], v[2], v[4]])))).size, alpha: ps.map(p => (p.props[0] ? p.props[0][3] : null)), n: ps[2].props.length };
}
console.log(JSON.stringify(out));
""")
    for k, v in r.items():
        assert v["body"], k                                     # 体は 動かさない・のばさない・かたむけない
        assert v["place"] == 1, k                               # 小物は 同じ 場所・同じ 大きさ
        if v["n"]:
            a = v["alpha"]
            assert a[0] < a[2] > a[4] and a[2] > 0.95, k        # こさ だけ：うすい → こい → うすい
    assert r["wave"]["n"] == 1 and r["hop"]["n"] == 2 and r["yawn"]["n"] >= 2 and r["tilt"]["n"] == 3


def test_blocked_is_input_without_progress_and_has_a_cooldown():
    r = node(PURE + r"""
const sim = f => { const b = K.blockNew(); const hits = []; for (let t = 0; t <= 20000; t += 16) { const s = f(t); if (K.blockStep(b, t, 16, s.x, s.y, s.tap || 0, !!s.mov)) hits.push(t); } return hits; };
const tapAt = (t, every) => (t % every < 350 ? 1000 + Math.floor(t / every) : 0);   // every ms ごとに さわる（輪が 出て いる 0.35秒 だけ 時刻が 入る）
console.log(JSON.stringify({
  taps: sim(t => ({ x: 5, y: 5, tap: tapAt(t, 900) })),                        // さわって いる のに 動かない
  hold: sim(t => ({ x: 5 + Math.sin(t / 200) * 0.2, y: 5, mov: true })),       // 転がして いる のに 進まない（かべ）
  still: sim(t => ({ x: 5, y: 5 })),                                           // 何も して いない（止まって いる だけ）
  one: sim(t => ({ x: 5, y: 5, tap: t < 350 ? 77 : 0 })),                      // 1回 さわった だけ
  walk: sim(t => ({ x: 5 + t / 400, y: 5, tap: tapAt(t, 900), mov: true })),   // 歩いて いる（進んで いる）
  bad: [K.blockStep(null, 0, 16, 1, 1, 0, false), K.blockStep(K.blockNew(), NaN, 16, 1, 1, 0, false), K.blockStep(K.blockNew(), 0, 16, NaN, 1, 0, false)],
  B: K.BLOCK }));
""")
    assert len(r["taps"]) == 2 and 3400 <= r["taps"][0] <= 3700 and r["taps"][1] - r["taps"][0] >= 8000   # 3.5秒で 1回・つぎは 8秒 あけて
    assert len(r["hold"]) == 2 and 3400 <= r["hold"][0] <= 3700
    assert r["still"] == [] and r["one"] == [] and r["walk"] == []
    assert r["bad"] == [False, False, False]
    assert r["B"]["taps"] >= 3 and r["B"]["win"] >= 3000


def test_goal_direction_comes_from_the_route_three_cells_ahead():
    r = node(PURE + r"""
const path = [[10, 20], [11, 20], [12, 20], [13, 20], [14, 20]];
console.log(JSON.stringify([K.dirOf(path, 10.5, 20.5), K.dirOf(path.map(c => [20 - c[0], c[1]]), 10.5, 20.5), K.dirOf([[10, 20], [10, 19], [10, 18]], 10.5, 20.5), K.dirOf([[10, 20], [10, 21]], 10.5, 20.5),
  K.dirOf(null, 1, 1), K.dirOf([], 1, 1), K.dirOf([[1, 1]], 1, 1), K.dirOf([[1, 1], ['a', 2]], 1, 1), K.dirOf(path, NaN, 1), K.dirOf({ length: 5 }, 1, 1)]));
""")
    assert r[0] == {"x": 1, "y": 0} and r[1] == {"x": -1, "y": 0} and r[2] == {"x": 0, "y": -1} and r[3] == {"x": 0, "y": 1}
    assert all(v == {"x": 0, "y": 0} for v in r[4:])              # 道すじが 無い・こわれて いる：向き なし（止まらない）


def test_tilt_first_cocks_the_head_then_leans_toward_the_goal_side():
    r = node(PURE + r"""
const at = (p, d) => K.pose('tilt', p, d).rot;
console.log(JSON.stringify({ r: [at(0.2, { x: 1, y: 0 }), at(0.75, { x: 1, y: 0 })], l: [at(0.2, { x: -1, y: 0 }), at(0.75, { x: -1, y: 0 })], up: K.pose('tilt', 0.75, { x: 0, y: -1 }), down: K.pose('tilt', 0.75, { x: 0, y: 1 }), dots: K.pose('tilt', 0.3, { x: 1, y: 0 }).props.map(v => v[0]) }));
""")
    assert r["r"][0] < -0.05 and r["r"][1] > 0.1                  # 右が 行き先：はじめ 左へ かしげて、あと 右へ かたむく
    assert r["l"][0] > 0.05 and r["l"][1] < -0.1
    assert r["up"]["sy"] > 1.03 and r["down"]["sy"] < 0.97        # 上・下が 行き先：のびる・ちぢむ
    assert r["dots"] == ["dot", "dot", "dot"]                     # 字では なく 小さな 点 3つ


def test_saved_flag_survives_garbage_and_old_shapes():
    r = node(PURE + r"""
console.log(JSON.stringify({ pack: K.pack(), ok: K.parse(K.pack()), bad: [null, undefined, '', '{', '[]', '{"v":2,"hi":1}', '{"v":1}', '{"v":1,"hi":true}', '{"hi":1}', 'null', '1', 12, {}, '{"v":"1","hi":1}'].map(v => K.parse(v)) }));
""")
    assert json.loads(r["pack"]) == {"v": 1, "hi": 1} and r["ok"] is True
    assert r["bad"] == [False] * 14


def test_flowers_come_after_three_and_six_spots_and_props_are_plain_shapes_without_words():
    src = MOD.read_text(encoding="utf-8")
    assert "fillText" not in src and "strokeText" not in src and ".font" not in src and "new Image" not in src
    assert src.count("drawImage(") == 1 and "ctx.drawImage(c.cv," in src        # 絵を はる のは 自分で 作った 作りおき（足もとの 花）だけ
    r = node(PURE + r"""
console.log(JSON.stringify({ n: [0, 1, 2, 3, 5, 6, 30].map(n => K.flowersFor(n)), bed: K.BED.length,
  art: Object.fromEntries(Object.entries(K.ART).map(([k, a]) => [k, { rows: a.rows.length, w: Math.max(...a.rows.map(x => x.length)), ok: a.rows.every(x => /^[.A-Za-z]+$/.test(x) && [...x].every(c => c === '.' || a.pal[c])) }])) }));
""")
    assert r["n"] == [0, 0, 0, 3, 3, 5, 5] and r["bed"] == 5
    assert set(r["art"]) == {"flower", "flowerW", "flowerY", "puff", "hand", "star", "dot"}
    assert all(v["ok"] and v["rows"] <= 8 and v["w"] <= 7 for v in r["art"].values())


# ---- 画面：止まって いる 間の しぐさ（226）----
@pytest.mark.parametrize("city", CITIES)
def test_idle_gestures_start_after_4s_for_players_with_one_visit_and_stop_before_sleep(city):
    r = node(PAGE + r"""
const a = boot(process.argv[1], { visits: { 'x-1': { t: 1 } } });
mem.set(a.key, JSON.stringify({ v: 1, hi: 1 }));
a.run(16000);
const first = a.rows.find(v => v.cur);
const b = boot(process.argv[1], {});   // はじめての 人（まだ 1か所も めぐって いない）
mem.set(b.key, JSON.stringify({ v: 1, hi: 1 }));
b.run(16000);
// 5回 止まり直す：5つの しぐさが 順に 出る
const c = boot(process.argv[1], { visits: { 'x-1': { t: 1 } } });
for (let i = 0; i < 5; i++) { c.P.stop = false; c.run(200); c.P.stop = true; c.run(6500); }
console.log(JSON.stringify({ kinds: kinds(a.rows), firstIdle: first.idle, lastIdle: Math.max(...a.rows.filter(v => v.cur).map(v => v.idle)), moved: a.rows.filter(v => v.moved).length, depth: Math.max(...a.rows.map(v => v.depth)),
  asleep: a.rows.filter(v => v.idle > 12 && (v.cur || v.moved)).length, newbie: kinds(b.rows), five: [...new Set(kinds(c.rows))], used: a.used.concat(b.used, c.used) }));
""", city)
    assert r["kinds"] == ["look", "stretch"]                         # 4秒で 1つめ・2.5秒 あけて 2つめ（3つめは ねむり までに 終わらない ので 出さない）
    assert 4 <= r["firstIdle"] < 4.1 and r["lastIdle"] <= 12
    assert r["moved"] > 100 and r["depth"] == 0                      # 体が 動いた・絵の 動かし は こま ごとに もどして いる
    assert r["asleep"] == 0                                          # ねむって いる 間は 何も しない（エンジンの ねむり の まま）
    assert r["newbie"] == []                                         # はじめての 人：手本の じゃまを しない
    assert r["five"] == ["look", "stretch", "flower", "step", "yawn"]
    assert r["used"] == []


# ---- 画面：着いた とき（227・248）----
@pytest.mark.parametrize("city", CITIES)
def test_arrival_plays_the_category_gesture_then_a_joy_move_without_blocking(city):
    r = node(PAGE + r"""
const a = boot(process.argv[1], {});
mem.set(a.key, JSON.stringify({ v: 1, hi: 1 }));
const pick = cat => a.G.spots.find(s => s.cat === cat).id;
const out = {};
for (const cat of ['temple', 'park', 'station']) {
  a.P.stop = false; a.run(320);                 // 歩いて いる
  const t0 = a.P.now, n0 = a.rows.length, id = pick(cat);
  const ret = a.G.checkinSpot(id);              // 着いた（各版の game.js の 動きは そのまま）
  a.P.stop = true; a.run(3200);
  const rs = a.rows.slice(n0);
  out[cat] = { ret, kinds: kinds(rs), wait: firstAt(rs, kinds(rs)[0]) - t0, spans: kinds(rs).map(k => span(rs, k)), total: rs.filter(v => v.cur).length * 16 };
}
const refused = boot(process.argv[1], { refuse: true });
mem.set(refused.key, JSON.stringify({ v: 1, hi: 1 }));
const ret2 = refused.G.checkinSpot(pick('temple')); refused.run(2000);
console.log(JSON.stringify({ out, calls: a.calls, refused: [ret2, kinds(refused.rows)], used: a.used, depth: Math.max(...a.rows.map(v => v.depth)), wrapped: a.K.state().wrapped }));
""", city)
    o = r["out"]
    assert o["temple"]["kinds"] == ["bow", "hop"]                    # 寺：おじぎ → ぴょん
    assert o["park"]["kinds"] == ["breath", "jump"]                  # 公園：深呼吸 → 大きく ぴょーん
    assert o["station"]["kinds"] == ["wave", "hop"]                  # 駅：手を ふる → （手を ふる の 番 だが 同じ なので）ぴょん
    for v in o.values():
        assert v["ret"] is True                                      # 返す 値は もとの まま
        assert v["wait"] <= 32                                       # 止まった つぎの こま で 始まる（待たせない）
        assert all(s <= 1216 for s in v["spans"]) and v["total"] <= 2432   # 1つ 1.2秒 まで・合わせて 2.4秒 まで
    assert [c[0] for c in r["calls"]] == ["spot", "spot", "spot"]    # もとの「着いた」は 1回ずつ 呼ばれた
    assert r["refused"] == [False, []]                               # 着いて いない：何も しない
    assert r["used"] == [] and r["depth"] == 0 and r["wrapped"] is True


def test_arrival_gesture_is_dropped_if_the_player_keeps_moving_and_detour_also_counts():
    r = node(PAGE + r"""
const a = boot('anjo', {});
mem.set(a.key, JSON.stringify({ v: 1, hi: 1 }));
const temple = a.G.spots.find(s => s.cat === 'temple').id, st = a.G.spots.find(s => s.cat === 'station').id;
a.P.stop = false; a.run(200); a.G.checkinSpot(temple); a.run(4500, P => { P.x += 0.05; });   // 着いても 止まらずに 歩き つづけた
const moving = kinds(a.rows);
a.P.stop = true; a.run(1500);
const late = kinds(a.rows);
const n0 = a.rows.length;
a.P.stop = false; a.run(160); const ret = a.G.checkinDetour(st, true); a.P.stop = true; a.run(2800);   // 寄り道で 着いた
console.log(JSON.stringify({ moving, late, ret, detour: kinds(a.rows.slice(n0)), calls: a.calls, session: a.K.state().session }));
""")
    assert r["moving"] == [] and r["late"] == []                     # 歩いて いる 間は 出さない・あとから 出し直さない
    assert r["ret"] is True and r["detour"] == ["wave", "jump"]
    assert r["calls"][-1] == ["detour", r["calls"][-1][1], True]     # 引数も そのまま わたす
    assert r["session"] == 2


def test_gesture_is_cut_within_120ms_when_the_rice_starts_moving_and_dropped_after_a_long_frame_gap():
    r = node(PAGE + r"""
const a = boot('okazaki', {});
mem.set(a.key, JSON.stringify({ v: 1, hi: 1 }));
a.K.force({ kind: 'jump' }); a.run(400);
const before = a.rows[a.rows.length - 1];
a.P.stop = false; const n0 = a.rows.length; a.run(400);
const after = a.rows.slice(n0), gone = after.findIndex(v => !v.cur);
const amp = after.slice(0, gone).map(v => Math.abs(v.r || 0));
// こま が 0.5秒 とんだ（かくれて いた・回した）：とちゅう から やり直さない
const b = boot('okazaki', {});
mem.set(b.key, JSON.stringify({ v: 1, hi: 1 }));
b.K.force({ kind: 'bow' }); b.run(300); const mid = b.K.state().cur; b.P.now += 500; b.run(64);
console.log(JSON.stringify({ before: [before.cur, before.moved], gone, amp, shrink: amp.every((v, i) => i === 0 || v <= amp[i - 1] + 1e-9), depth: Math.max(...a.rows.map(v => v.depth)), mid, gap: b.K.state().cur, gapMoved: b.rows.slice(-4).some(v => v.moved) }));
""")
    assert r["before"] == ["jump", True]
    assert 1 <= r["gone"] <= 8 and r["shrink"]                       # 0.12秒（8こま）までに 消える・その 間は 小さく なる だけ
    assert r["depth"] == 0
    assert r["mid"] == "bow" and r["gap"] == "" and r["gapMoved"] is False


# ---- 画面：カードを 取った とき（248）----
def test_card_pickup_note_triggers_one_joy_move_and_other_notes_do_not():
    r = node(PAGE + r"""
const a = boot('hekinan', {});
mem.set(a.key, JSON.stringify({ v: 1, hi: 1 }));
a.run(600);
a.note.hidden = false; a.note.textContent = '🎴 つつじの カード GET！'; a.run(2500);
const one = kinds(a.rows);
a.run(2500);                                    // 出た まま：もう 1回 は しない
const still = kinds(a.rows);
a.note.textContent = '✨ はじめて！ ふじの カード GET！'; a.run(2500);   // つぎの カード（city-cards.js が 頭を 変えた 形）
const two = kinds(a.rows);
a.note.textContent = 'カードは 1回に 1枚'; a.run(2500);                 // カードを 取った 知らせ では ない
a.note.hidden = true; a.run(600);
console.log(JSON.stringify({ one, still, two, end: kinds(a.rows), used: a.used }));
""")
    assert r["one"] == ["hop"] and r["still"] == ["hop"]
    assert r["two"] == ["hop", "jump"] and r["end"] == ["hop", "jump"]
    assert r["used"] == []


def test_nothing_starts_while_the_rice_is_asleep():
    r = node(PAGE + r"""
const a = boot('anjo', { visits: { 'x-1': { t: 1 } } });
mem.set(a.key, JSON.stringify({ v: 1, hi: 1 }));
a.P.idle = 12.5; a.run(600);                    // もう ねむって いる
a.note.hidden = false; a.note.textContent = '🎴 止まって いた ごほうび'; a.run(4000);   // ねむって いる 間に カード（止まって いる と もらえる 1枚）
const asleep = kinds(a.rows);
a.P.stop = false; a.run(160); a.P.stop = true; a.run(1500);   // おきて 動いた あと：切れた 待ち は 出し直さない
console.log(JSON.stringify({ asleep, after: kinds(a.rows), moved: a.rows.filter(v => v.moved).length }));
""")
    assert r == {"asleep": [], "after": [], "moved": 0}


# ---- 画面：進めない とき（234）----
def test_blocked_player_gets_a_head_tilt_toward_the_route_and_the_rice_is_not_moved():
    r = node(PAGE + r"""
const a = boot('okazaki', {});
mem.set(a.key, JSON.stringify({ v: 1, hi: 1 }));
a.P.path = [[10, 20], [9, 20], [8, 20], [7, 20], [6, 20]];   // 行き先は 左
a.run(9000, (P, i) => { const t = i * 16; P.tapT = t % 900 < 350 ? 5000 + Math.floor(t / 900) : 0; });   // 0.9秒 ごとに さわる が 動かない
const tilt = a.rows.filter(v => v.cur === 'tilt');
const late = tilt.filter(v => (v.t - tilt[0].t) / 1600 > 0.6 && (v.t - tilt[0].t) / 1600 < 0.85);
const args = JSON.stringify([a.P.hx, a.P.by, a.P.foot, a.P.x, a.P.y]);
console.log(JSON.stringify({ kinds: kinds(a.rows), at: tilt[0].t - 1000, span: span(a.rows, 'tilt'), lateRot: late.map(v => v.rot), ret: [...new Set(a.rows.map(v => typeof v.r))].sort(), args,
  tx: [...new Set(a.rows.flatMap(v => v.tr.map(t => t[1])))], used: a.used }));
""")
    assert r["kinds"] == ["tilt"]                                    # 9秒で 1回 だけ（8秒 あける）
    assert 3400 <= r["at"] <= 3800 and r["span"] <= 1616
    assert r["lateRot"] and all(v < -0.1 for v in r["lateRot"])      # 行き先（左）の ほうへ かたむく
    assert r["ret"] == ["number", "object"]                          # 返す のは 数 か null だけ（場所・道すじは 返さない＝変えない）
    assert json.loads(r["args"]) == [400, 300, 354, 10.5, 20.5]
    assert set(r["tx"]) <= {400, -400, 0}                            # 絵の 動かし も よこへは ずらさない（頭の 下を 中心に かたむく だけ）
    assert r["used"] == []


# ---- 画面：はじめての あいさつ（250）----
@pytest.mark.parametrize("city", CITIES)
def test_first_ever_visit_gets_one_wave_and_never_again(city):
    r = node(PAGE + r"""
const a = boot(process.argv[1], {});
a.run(3000);
const saved = mem.get(a.key), w1 = writes;
const hand = a.rows.filter(v => v.cur === 'hello').map(v => v.rects.length);
const b = boot(process.argv[1], {});   // 2回め に 開いた（まだ 1か所も めぐって いない）
b.run(3000);
console.log(JSON.stringify({ first: kinds(a.rows), at: firstAt(a.rows, 'hello') - 1000, span: span(a.rows, 'hello'), saved, w1, hand: Math.max(...hand), again: kinds(b.rows), w2: writes, key: a.key, used: a.used.concat(b.used) }));
""", city)
    assert r["first"] == ["hello"] and 500 <= r["at"] <= 560 and r["span"] <= 1416   # 見えて 0.5秒 あと・1.4秒
    assert json.loads(r["saved"]) == {"v": 1, "hi": 1} and r["key"] == city + "-go:kaori" and r["w1"] == 1
    assert r["hand"] >= 8                                            # 小さな 手（四角 だけ・字なし）
    assert r["again"] == [] and r["w2"] == 1                         # 2回めは ふらない・書かない
    assert r["used"] == []


def test_no_wave_if_the_player_already_acted_or_already_walked_before():
    r = node(PAGE + r"""
const tap = boot('okazaki', {}); tap.run(3000, (P, i) => { if (i === 5) P.tapT = 4242; if (i === 30) P.tapT = 0; });   // 0.1秒で さわった
const tapSaved = mem.has(tap.key); mem.clear();
const roll = boot('okazaki', {}); roll.run(3000, (P, i) => { if (i < 40) { P.stop = false; P.x += 0.02; } else P.stop = true; });   // 開いて すぐ 傾けて 転がった
const rollSaved = mem.has(roll.key); mem.clear();
const back = boot('okazaki', { visits: { 'f-1': { t: 5 } } }); back.run(3000);   // もう めぐった 名所が ある 人
const backSaved = mem.has(back.key); mem.clear();
const late = boot('okazaki', { spots: [] }); late.run(400); late.P.tapT = 9; late.run(100); late.P.tapT = 0; late.G.spots.push({ id: 'a', cat: 'park' }); late.run(3000);   // 名所の 表が おそい・その 前に さわった
console.log(JSON.stringify({ tap: kinds(tap.rows), tapSaved, roll: kinds(roll.rows), rollSaved, back: kinds(back.rows), backSaved, late: kinds(late.rows) }));
""")
    assert r["tap"] == [] and r["roll"] == [] and r["back"] == [] and r["late"] == []   # さわった 手ごたえ・手本の じゃまを しない
    assert r["tapSaved"] is False and r["rollSaved"] is False and r["backSaved"] is False


@pytest.mark.parametrize("mode", ["throwstore", "nostore", "badstore", "full", "deaf"])
def test_storage_missing_or_broken_never_throws_and_never_waves_twice(mode):
    r = node(PAGE + r"""
const a = boot('anjo', { mode: process.argv[1] });
let err = '';
try { a.run(3000); a.P.stop = false; a.run(160); a.G.checkinSpot(a.G.spots.find(s => s.cat === 'shrine').id); a.P.stop = true; a.run(2800); } catch (e) { err = String(e); }
console.log(JSON.stringify({ err, kinds: kinds(a.rows), st: a.K.state().hello, depth: a.ctx.depth }));
""", mode)
    assert r["err"] == "" and r["st"] == "done" and r["depth"] == 0
    assert r["kinds"] == ["bow", "hop"]                              # 覚えられない 端末：あいさつ は 出さない（毎回 出さない ため）。ほかの しぐさ は 出る


def test_broken_or_old_saved_value_is_replaced_and_waves_once():
    r = node(PAGE + r"""
const out = [];
for (const raw of ['{', '{"v":0,"hi":1}', '[1]', '']) { mem.clear(); mem.set('hekinan-go:kaori', raw); const a = boot('hekinan', {}); a.run(3000); const b = boot('hekinan', {}); b.run(3000); out.push([kinds(a.rows), mem.get('hekinan-go:kaori'), kinds(b.rows)]); }
console.log(JSON.stringify(out));
""")
    assert all(v == [["hello"], '{"v":1,"hi":1}', []] for v in r)


# ---- 画面：動きを へらす・おそい 端末 ----
@pytest.mark.parametrize("city", CITIES)
def test_reduced_motion_never_moves_the_body_and_keeps_the_same_lengths(city):
    r = node(PAGE + r"""
const a = boot(process.argv[1], { calm: true });
a.run(2500);                                            // はじめての あいさつ（手 だけ が 出て 消える）
a.P.stop = false; a.run(160); a.G.checkinSpot(a.G.spots.find(s => s.cat === 'station').id); a.P.stop = true; a.run(2800);
a.K.force({ kind: 'jump' }); a.run(1000);
a.K.force({ n: 6 }); a.run(160);
const hello = a.rows.filter(v => v.cur === 'hello'), al = hello.map(v => (v.rects[0] ? v.rects[0][5] : 0));
console.log(JSON.stringify({ kinds: kinds(a.rows), moved: a.rows.filter(v => v.moved || v.r !== null || v.tr.length || v.rot || v.sc).length, spans: { hello: span(a.rows, 'hello'), wave: span(a.rows, 'wave'), hop: span(a.rows, 'hop'), jump: span(a.rows, 'jump') },
  place: new Set(hello.filter(v => v.rects.length).map(v => JSON.stringify(v.rects.map(x => x.slice(0, 5))))).size, peak: Math.max(...al), ends: [al[1], al[al.length - 2]], bed: a.K.state().bed }));
""", city)
    assert r["kinds"] == ["hello", "wave", "hop", "jump"]
    assert r["moved"] == 0                                           # 体は 1こま も 動かさない（場所・のび・かたむき）
    assert r["spans"] == {"hello": 1408, "wave": 1104, "hop": 912, "jump": 912}   # 長さは ふつうの 設定と 同じ（縮めない）
    assert r["place"] == 1 and r["peak"] > 0.95 and r["ends"][0] < 0.2 and r["ends"][1] < 0.2   # 小物は 同じ 場所で こさ だけ
    assert r["bed"] == 5                                             # 足もとの 花は 出る（動かない 絵）


def test_slow_device_or_plain_screen_draws_nothing_at_all():
    r = node(PAGE + r"""
const a = boot('okazaki', { visits: { 'x-1': { t: 1 } } });
a.K.force({ n: 6 }); a.K.force({ kind: 'hop' });
a.run(8000, P => { P.skip = true; });
a.G.checkinSpot(a.G.spots[0].id); a.run(3000, P => { P.skip = true; });
console.log(JSON.stringify({ ops: a.ops.length, kinds: kinds(a.rows), q: a.K.state().queue }));
""")
    assert r == {"ops": 0, "kinds": [], "q": []}


# ---- 画面：絵の 動かし と 重さ ----
def test_body_transform_pivots_under_the_head_keeps_feet_on_the_ground_and_reports_the_head_rise():
    r = node(PAGE + r"""
const a = boot('okazaki', {});
mem.set(a.key, JSON.stringify({ v: 1, hi: 1 }));
const peak = kind => { a.K.force({ kind }); const n0 = a.rows.length; a.run(a.K.DUR[kind] + 64); const rs = a.rows.slice(n0).filter(v => v.cur === kind && v.r !== null), size = v => Math.abs(v.r) + Math.abs(v.rot) * 100; return rs.reduce((m, v) => (size(v) > size(m) ? v : m), rs[0]); };
const jump = peak('jump'), bow = peak('bow'), look = peak('look'), st = peak('stretch');
console.log(JSON.stringify({ jump: [jump.r, jump.tr], bow: [bow.r, bow.sc, bow.tr], look: [look.rot, look.tr, look.r], st: [st.r, st.sc], neck: a.K.NECK, depth: a.ctx.depth, ops: a.ops.filter(v => v[0] === 'save').length === a.ops.filter(v => v[0] === 'restore').length }));
""")
    # とぶ：頭の 上が 上がった 量（px）＝ かぶりもの が ついて 来る 量（7.5つぶ × 4px ＋ のび）
    assert 28 <= r["jump"][0] <= 44
    # おじぎ：たてに ちぢむ（足もと 354 を 動かさない）。頭の 上は 下がる（負の 数）
    assert r["bow"][1][2] < 0.82 and r["bow"][0] < -15
    assert r["bow"][2][-1] == ["translate", -400, -354]
    # 見回す：頭の 下（足もと から 21つぶ 上＝354 − 84）を 中心に かたむく。よこへは ずらさない
    assert r["neck"] == 21 and r["look"][1][0] == ["translate", 400, 270] and abs(r["look"][0]) > 0.1 and r["look"][2] == 0
    assert r["st"][0] > 10 and r["st"][1][2] > 1.1
    assert r["depth"] == 0 and r["ops"] is True


def test_unfinished_frame_and_broken_canvas_never_leave_the_canvas_transformed_or_throw():
    r = node(PAGE + r"""
const a = boot('okazaki', {});
mem.set(a.key, JSON.stringify({ v: 1, hi: 1 }));
a.K.force({ kind: 'jump' }); a.run(300);
// heroEnd を 呼ばない こま（エンジンが とちゅうで 止まった つもり）が 3つ：つぎの hero が 自分で もどす
for (let i = 0; i < 3; i++) { a.P.now += 16; a.K.hero(a.ctx, 400, 300, 354, 4, 2, a.P.now, true, 1, false, false, false, 10.5, 20.5, 0, null); }
const open = a.ctx.depth; a.run(64); const healed = a.ctx.depth;
// こわれた 絵・おかしな 数
let err = '';
const bad = { get globalAlpha() { return 1; }, set globalAlpha(v) {}, save() { throw new Error('save'); }, restore() { throw new Error('restore'); }, translate() { throw new Error('t'); }, fillRect() { throw new Error('rect'); } };
const out = [];
try {
  a.K.force({ kind: 'hop' });
  for (let i = 0; i < 20; i++) { a.P.now += 16; out.push(a.K.hero(bad, 400, 300, 354, 4, 2, a.P.now, true, 1, false, false, false, 10.5, 20.5, 0, null)); a.K.heroEnd(bad); }
  out.push(a.K.hero(null, 1, 1, 1, 1, 1, 1), a.K.hero(a.ctx, NaN, 300, 354, 4, 2, a.P.now + 16, true, 1, false, false, false, 1, 1, 0, null), a.K.hero(a.ctx, 400, 300, 354, 0, 2, a.P.now + 32, true, 1, false, false, false, 1, 1, 0, null), a.K.heroEnd(null), a.K.heroEnd(a.ctx));
} catch (e) { err = String(e); }
console.log(JSON.stringify({ open, healed, err, out: [...new Set(out)] }));
""")
    assert r["open"] == 1 and r["healed"] == 0                       # 開いた まま に ならない（つぎの こま が とじる）
    assert r["err"] == "" and r["out"] == [None, False]              # こわれた 絵 でも 止まらない・動かさない


def test_flowers_appear_after_three_spots_this_session_fade_in_and_cost_one_image_per_frame():
    r = node(PAGE + r"""
const a = boot('okazaki', {});
mem.set(a.key, JSON.stringify({ v: 1, hi: 1 }));
const fresh = a.G.spots.slice(0, 6).map(s => s.id);
const bedAt = [];
for (let i = 0; i < 6; i++) { a.P.stop = false; a.run(200); a.G.checkinSpot(fresh[i]); a.P.stop = true; a.run(4000); bedAt.push(a.K.state().bed); }
a.G.checkinSpot(fresh[0]); a.run(3000);   // もう めぐった 名所に もどった：数えない
const session = a.K.state().session;
// 出はじめ：止まって 0.6秒 から 0.4秒で うっすら
a.P.stop = false; a.run(200); a.P.stop = true; const n0 = a.rows.length; a.run(1500);
const rs = a.rows.slice(n0), al = rs.map(v => (v.rects.length ? v.rects[0][5] : 0));
// 作りおき の 絵：1こま に 絵 1まい（四角は かかない）
const made = [];
a.K.setCanvas((w, h) => { made.push([w, h]); const g = { fillStyle: '', fillRect() {} }; return { width: w, height: h, getContext: () => g }; });
const n1 = a.rows.length; a.run(800);
const cached = a.rows.slice(n1);
console.log(JSON.stringify({ bedAt, session, none: al.slice(0, 30).every(v => v === 0), ramp: al[45] > 0.05 && al[45] < 0.6, full: al[al.length - 1], made: made.length, images: [...new Set(cached.map(v => v.images))], rects: Math.max(...cached.map(v => v.rects.length)), cache: a.K.state().cache }));
""")
    assert r["bedAt"] == [0, 0, 3, 3, 3, 5] and r["session"] == 6
    assert r["none"] and r["ramp"] and r["full"] == 1
    assert r["made"] == 1 and r["images"] == [1] and r["rects"] == 0 and r["cache"] == 1


# ---- ほかの 版・エンジンへの つなぎ ----
@pytest.mark.parametrize("city", [*OTHERS, None, "", "nagoya"])
def test_module_does_nothing_outside_the_three_city_pages(city):
    r = node(PAGE + r"""
const c = process.argv[1] === 'null' ? null : process.argv[1];
const a = boot(c, { visits: { 'x-1': { t: 1 } }, spots: [{ id: 't1', cat: 'temple' }] });
a.K.force({ kind: 'hop' }); a.K.force({ n: 6 });
const fn = a.G.checkinSpot;
a.run(9000); const ret = a.G.checkinSpot('t1'); a.run(3000);
console.log(JSON.stringify({ ed: a.K.state().ed, ops: a.ops.length, r: [...new Set(a.rows.map(v => v.r))], ret, same: fn === a.G.checkinSpot, saved: mem.size, used: a.used, arrived: a.K.arrived('t1', false), card: a.K.card() }));
""", "null" if city is None else city)
    assert r == {"ed": "", "ops": 0, "r": [None], "ret": True, "same": True, "saved": 0, "used": [], "arrived": "", "card": False}


@pytest.mark.parametrize("city", CITIES)
def test_city_pages_load_the_module_once_after_the_game_and_before_the_engine(city):
    html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
    tag = '<script defer src="nishio-go/city-kaori.js"></script>'
    assert html.count(tag) == 1 and html.count("city-kaori") == 1
    assert html.index(f'src="{city}-go/game.js"') < html.index(tag) < html.index('src="nishio-go/min/pixel.js"')


@pytest.mark.parametrize("pg", [f"{c}-go.html" for c in OTHERS])
def test_nishio_and_town_pages_do_not_load_it(pg):
    assert "city-kaori" not in (ROOT / pg).read_text(encoding="utf-8")


def test_engine_calls_the_module_in_two_guarded_lines_around_the_rice_only_in_city_editions():
    r = node(r"""
const fs = require('fs'), vm = require('vm');
const res = {};
for (const f of ['nishio-go/pixel.js', 'nishio-go/min/pixel.js']) {
  const all = fs.readFileSync(f, 'utf8').split('\n'), idx = all.map((l, i) => (l.includes('nsgCityKaori') ? i : -1)).filter(i => i >= 0);
  const code = idx.map(i => all[i].replace(/\s\/\/ .*$/, ''));
  const between = idx.length === 2 ? all.slice(idx[0] + 1, idx[1]).join('\n') : '';
  const run = (o) => {
    const calls = [], ends = [];
    const mod = o.mod === false ? undefined : { hero: (...a) => { calls.push(a); if (o.boom) throw new Error('boom'); return o.ret; }, heroEnd: c => { ends.push(c); if (o.boomEnd) throw new Error('end'); } };
    const roll = { kind: o.kind || 'stop', h: 0, v: 0, idle: 5.5, last: { x: 10.5, y: 20.5 }, tapUp: 3, box: [1, 2, 3, 4] };
    const sb = vm.createContext({ window: mod ? { nsgCityKaori: mod } : {}, rec: o.rec || null, ctx: 'CTX', hx: 400, by: 300, ground: 360, hop: 6, u: 4, dpr: 2, now: 1234, roll, asleep: false, calmMotion: !!o.calm, fpsMeter: { slow: !!o.slow }, gbOn: !!o.gb, worldMode: false,
      tapRing: { t0: 77 }, mzRt: { path: 'PATH' }, cityEd: () => o.city !== false, out: null });
    let err = '';
    try { vm.runInContext('(function () {\n' + code[0] + '\n out = { kg, tapUp: roll.tapUp, box: roll.box.join(), hx, by };\n' + code[1] + '\n})()', sb); } catch (e) { err = String(e); }
    return { calls, ends: ends.length, out: sb.out, err };
  };
  res[f] = { n: idx.length,
    before: idx.length === 2 && /^\s*if \(riceBall\.cv\) \{/.test(all[idx[0] + 1]), after: idx.length === 2 && /^\s*if \(riceBall\.cv && !rec\) occludeRice\(/.test(all[idx[1] + 1]),
    wraps: /drawRiceBall\(hx, by, u, th % \(Math\.PI \* 2\), sx, sy, roll\.spin, ctx, gbOn && !worldMode, mood, roll\.look/.test(between) && /growStep\(hx, by, u, now\)/.test(between),
    city: run({ ret: 12.5 }), still: run({ ret: null }), zero: run({ ret: 0 }), nan: run({ ret: NaN }), odd: run({ ret: true }), boom: run({ ret: 1, boom: true }), boomEnd: run({ ret: 2, boomEnd: true }),
    nishio: run({ ret: 5, city: false }), rec: run({ ret: 5, rec: {} }), none: run({ mod: false }), slow: run({ ret: null, slow: true }).calls, gb: run({ ret: null, gb: true }).calls, calm: run({ ret: null, calm: true }).calls, moving: run({ ret: null, kind: 'roll' }).calls };
}
console.log(JSON.stringify(res));
""")
    for f in ("nishio-go/pixel.js", "nishio-go/min/pixel.js"):
        k = r[f]
        assert k["n"] == 2 and k["before"] and k["after"] and k["wraps"], f      # 2行 だけ：お米を かく すぐ 前 と、お米と 持ち物を かいた すぐ あと（奥行きの かき直し より 前）
        c = k["city"]
        # わたす もの：絵・お米の まん中・足もと（ground − hop）・1つぶ・dpr・時刻・止まって いるか・止まって から の 秒・ねむり・動きを へらす・おそい か 白黒・お米の マス・さわった 時刻・道すじ
        assert c["calls"] == [["CTX", 400, 300, 354, 4, 2, 1234, True, 5.5, False, False, False, 10.5, 20.5, 77, "PATH"]]
        assert c["out"] == {"kg": 12.5, "tapUp": 15.5, "box": "1,2,3,4", "hx": 400, "by": 300} and c["ends"] == 1 and c["err"] == ""   # 頭の 上がった 量を タップの のび に 足す だけ。箱・場所は 変えない
        assert k["still"]["out"]["kg"] is None and k["still"]["out"]["tapUp"] == 3 and k["still"]["ends"] == 0
        assert k["zero"]["out"]["kg"] == 0 and k["zero"]["ends"] == 1            # 0 でも 動かし を もどす
        for bad in ("nan", "odd", "boom"):
            assert k[bad]["out"]["kg"] is None and k[bad]["out"]["tapUp"] == 3 and k[bad]["ends"] == 0 and k[bad]["err"] == "", bad   # おかしな 返事・こけた：何も しない（こま は つづく）
        assert k["boomEnd"]["err"] == "" and k["boomEnd"]["ends"] == 1
        for off in ("nishio", "rec", "none"):
            assert k[off]["calls"] == [] and k[off]["ends"] == 0 and k[off]["out"]["tapUp"] == 3 and k[off]["err"] == "", off        # 西尾・ほかの まち・3D で かく とき・読んで いない 版：呼ばない
        assert k["slow"][0][11] is True and k["gb"][0][11] is True and k["calm"][0][10] is True and k["moving"][0][7] is False


def test_real_engine_hook_and_real_module_work_together_on_a_recording_canvas():
    r = node(PAGE + r"""
const all = fs.readFileSync('nishio-go/pixel.js', 'utf8').split('\n').filter(l => l.includes('nsgCityKaori')).map(l => l.replace(/\s\/\/ .*$/, ''));
const a = boot('okazaki', {});
mem.set(a.key, JSON.stringify({ v: 1, hi: 1 }));
a.K.force({ kind: 'jump' });
const roll = { kind: 'stop', h: 0, v: 0, idle: 1, last: { x: 10.5, y: 20.5 }, tapUp: 0, box: [348, 216, 452, 312] };
const sb = vm.createContext({ window: { nsgCityKaori: a.K }, rec: null, ctx: a.ctx, hx: 400, by: 300, ground: 354, hop: 0, u: 4, dpr: 2, now: 5000, roll, asleep: false, calmMotion: false, fpsMeter: { slow: false }, gbOn: false, worldMode: false, tapRing: { t0: 0 }, mzRt: { path: null }, cityEd: () => true, mid: [], ups: [] });
for (let i = 0; i < 70; i++) { sb.now += 16; roll.tapUp = 0; vm.runInContext('(function () {\n' + all[0] + '\n mid.push(ctx.depth); ups.push(roll.tapUp);\n' + all[1] + '\n})()', sb); }
console.log(JSON.stringify({ mid: Math.max(...sb.mid), end: a.ctx.depth, up: Math.max(...sb.ups), box: roll.box, log: a.K.state().log }));
""")
    assert r["mid"] == 1 and r["end"] == 0 and 28 <= r["up"] <= 44 and r["box"] == [348, 216, 452, 312] and r["log"] == ["jump"]


# ---- 前から 守って いる こと（直す 前の ファイル でも 通る）----
def test_face_is_never_touched_the_rice_always_smiles():
    src = MOD.read_text(encoding="utf-8") if MOD.exists() else ""
    code = re.sub(r"//.*", "", src)
    for bad in ("riceMood", "mood", "FACE", "face", "blink", "ouch", "dizzy", "drawRiceBall", "roll."):
        assert bad not in code, bad
    pix = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")
    assert "function riceMood(now) { return (!calmMotion && roll.kind === 'stop' && blinkOn(now)) ? 'blink' : happyFace() ? 'happy' : 'smile'; }" in pix
    for line in pix.split("\n"):
        if "nsgCityKaori" in line:
            assert "mood" not in line.split("//")[0] and "roll.box" not in line.split("//")[0] and "roll.look" not in line.split("//")[0]


def test_no_new_window_sound_network_timer_or_listener_in_the_module():
    src = MOD.read_text(encoding="utf-8") if MOD.exists() else ""
    code = re.sub(r"//.*", "", src)
    for bad in ("setInterval", "setTimeout", "requestAnimationFrame", "fetch(", "XMLHttpRequest", "AudioContext", "new Audio", "addEventListener", "showModal", "Math.random", "sendBeacon", "http://", "https://", "toast", "innerHTML", "vibrate"):
        assert bad not in code, bad


def test_other_modules_and_town_editions_are_untouched_by_name():
    for f in ("nishio-go/gotouchi-cards.js", "tools/playtest.js", "kome365/engine.js", "nishio-go/town-walk.js", "nishio-go/edition-matsuri.js", "nishio-go/game.js"):
        assert "nsgCityKaori" not in (ROOT / f).read_text(encoding="utf-8")
