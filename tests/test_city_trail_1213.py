"""まちの 版（岡崎・安城・碧南）の「歩いた 道」（2026-12-13）。

・お米が 通った めいろの マスを まち ごとに 覚える（<版>-go:trail）。前に 歩いた 道に うすい 色。
・アルバムの めぐり帳に「きょうの 新しい 道」の 欄（はじめは 閉じて いる・3か所 めぐって から）と「きょうの 道すじ」の 絵。
・20分 つづけて 遊んだら 1回 だけ「ひとやすみ」の 知らせ（ほかの 知らせ・窓を 待つ）。
・保存が 無い・こわれて いる・古い ときも 止まらない。西尾と ほかの まちは 変えない。
どれも node で 本物の ファイルを 動かして 確かめる（ブラウザは 使わない）。直す 前の ファイルでは 落ちる。
"""
import json
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CITIES = ("okazaki", "anjo", "hekinan")
OTHERS = ("nishio", "gamagori", "takahama", "kota")
MOD = ROOT / "nishio-go" / "city-trail.js"


def node(js, *args):
    out = subprocess.run(["node", "-e", js, *args], cwd=ROOT, capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr[-3000:]
    return json.loads(out.stdout.strip().splitlines()[-1])


PURE = r"""
const fs = require('fs');
const window = {};
eval(fs.readFileSync('nishio-go/city-trail.js', 'utf8'));
const S = window.nsgCityTrail;
"""

# 版の ページの つもり：にせの 保存・時計・知らせ・予約。エンジンの 代わりに frame を 手で 呼ぶ
PAGE = r"""
const fs = require('fs'), vm = require('vm');
const mem = new Map(), sess = new Map();
let T = 1e12, writes = 0, reads = 0, YMD = '2026-12-13';
function boot(city, mode, visits) {
  const cls = new Set();
  const toast = { textContent: '', classList: { add: c => cls.add(c), remove: c => cls.delete(c), contains: c => cls.has(c) } };
  const lis = {}, wlis = {};
  const document = { hidden: false, dialog: false, clear: false, head: { appendChild() {} }, createElement: () => ({}),
    getElementById: id => (id === 'toast' ? toast : id === 'walkClear' ? (document.clear ? {} : null) : null),
    querySelector: q => (/role="dialog"/.test(q) ? (document.dialog ? {} : null) : null),
    addEventListener(k, f) { (lis[k] = lis[k] || []).push(f); } };
  const window = { devicePixelRatio: 2, addEventListener(k, f) { (wlis[k] = wlis[k] || []).push(f); } };
  const good = { getItem: k => { reads++; return mem.has(k) ? mem.get(k) : null; }, setItem: (k, v) => { writes++; mem.set(k, String(v)); }, removeItem: k => mem.delete(k) };
  if (mode === 'throwstore') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no storage'); } });
  else if (mode === 'nostore') window.localStorage = undefined;
  else if (mode === 'badstore') window.localStorage = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  else if (mode === 'full') window.localStorage = { getItem: good.getItem, setItem() { writes++; throw new Error('QuotaExceededError'); } };
  else window.localStorage = good;
  window.sessionStorage = mode === 'throwstore' || mode === 'badstore' ? { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } } : { getItem: k => (sess.has(k) ? sess.get(k) : null), setItem: (k, v) => sess.set(k, String(v)) };
  if (city !== null) window.NSG_EDITION = { id: city };
  const said = [];
  let tt = 0;
  window.nishioGo = { state: { visits: visits || {} }, ymd: () => YMD,
    toast(m, ms) { said.push([m, ms]); toast.textContent = m; cls.add('show'); const my = ++tt; timers.push({ f: () => { if (my === tt) cls.delete('show'); }, at: T + ms }); } };
  const timers = [], ticks = [];
  class FakeDate extends Date { static now() { return T; } }
  const ctx = vm.createContext({ window, document, console, Date: FakeDate,
    setTimeout: (f, ms) => { timers.push({ f, at: T + (ms || 0) }); return timers.length; }, clearTimeout: n => { if (timers[n - 1]) timers[n - 1].f = null; },
    setInterval: (f, ms) => { ticks.push({ f, ms, at: T + ms }); return ticks.length; } });
  vm.runInContext(fs.readFileSync('nishio-go/city-trail.js', 'utf8'), ctx);
  const S = window.nsgCityTrail;
  // 時計を 進める（予約と くり返しを 順に 動かす）
  const advance = ms => {
    const end = T + ms;
    for (;;) {
      const a = timers.filter(t => t.f && t.at <= end).sort((x, y) => x.at - y.at)[0], b = ticks.filter(t => t.at <= end).sort((x, y) => x.at - y.at)[0];
      if (!a && !b) break;
      if (a && (!b || a.at <= b.at)) { T = Math.max(T, a.at); const f = a.f; a.f = null; f(); }
      else { T = Math.max(T, b.at); b.at += b.ms; b.f(); }
    }
    T = end;
  };
  // にせの 絵：fillRect を 覚える
  const rects = [];
  const g = { fillStyle: '', fillRect(x, y, w, h) { rects.push([this.fillStyle, x, y, w, h]); } };
  const road = (x, y) => y === 5 || x === 9;   // よこの 道（y=5）と たての 道（x=9）
  // お米を めいろの マス (cx, cy) の まん中に 置いて 1こま（K=3・1マス 10px・画面は マス 0〜20）
  const at = (cx, cy, isRoad) => { rects.length = 0; S.frame(g, 0, 0, 10, 3, 0, 0, 60, 60, cx * 3 + 1.5, cy * 3 + 1.5, isRoad || road, 0); return rects.slice(); };
  const idle = () => { rects.length = 0; S.frame(g, 0, 0, 10, 3, 0, 0, 60, 60, null, null, road, 0); return rects.slice(); };
  return { S, window, document, toast, said, advance, at, idle, lis, wlis, cls, shown: () => (cls.has('show') ? toast.textContent : ''), fire: (k, e) => { for (const f of lis[k] || []) f(e || {}); } };
}
const V = n => Object.fromEntries(Array.from({ length: n }, (_, i) => ['f-s' + i, { t: 1 }]));
const out = {};
SCENARIO
console.log(JSON.stringify(out));
"""


def page(scenario, *args):
    return node(PAGE.replace("SCENARIO", scenario), *args)


# ---- 計算 ----
def test_cells_round_trip_and_stay_compact():
    r = node(PURE + r"""
const walk = [[990, 208]]; for (let i = 0; i < 300; i++) walk.push([990 + i + 1, 208]); for (let i = 0; i < 200; i++) walk.push([1290, 208 - i - 1]);
walk.push([-12, 700], [-13, 700], [-13, 701]);
const s = S.enc(walk), back = S.dec(s);
console.log(JSON.stringify({ same: JSON.stringify(back) === JSON.stringify(walk), len: s.length, n: walk.length, tail: S.dec(s, 2), empty: [S.enc([]), S.dec('')] }));
""")
    assert r["same"] is True
    assert r["len"] < r["n"] + 40                       # となりへは 1字（500マスで 540字 まで）
    assert r["tail"] == [[-13, 700], [-13, 701]]        # 上限を こえたら 新しい ほう
    assert r["empty"] == ["", []]


def test_broken_text_is_thrown_away_not_half_read():
    r = node(PURE + r"""
const bad = ['rrr', '@zz', '@1.2', '@1.2;x', '@1.2;rR', '@-1.2;', '@1.2.3;', 'ｒ', '@' + 'z'.repeat(20) + '.1;', 7, null, undefined, {}, ['@1.1;'], '@zzzz.zzzz;', 'x'.repeat(200000)];
console.log(JSON.stringify(bad.map(b => S.dec(b))));
""")
    assert r == [None] * 16


def test_saved_record_survives_garbage_stale_and_other_shapes():
    r = node(PURE + r"""
const day = '2026-12-13';
const st = S.fresh(day, 3);
for (let i = 0; i < 6; i++) S.step(st, 100 + i, 50, () => true, day);
const good = S.pack(st);
const show = s => ({ k: s.k, cells: s.list.length, set: s.all.size, d: s.d, n: s.n, route: s.route.length });
const o = JSON.parse(good);
const cases = { good, empty: '', nul: null, junk: '{broken', arr: '[1,2]', num: '5', str: '"x"', ver: JSON.stringify({ ...o, v: 99 }), nok: JSON.stringify({ ...o, k: 'x' }),
  bada: JSON.stringify({ ...o, a: 'zzz' }), badr: JSON.stringify({ ...o, r: 'zzz' }), bign: JSON.stringify({ ...o, n: 1e9 }), negn: JSON.stringify({ ...o, n: -4 }), strn: JSON.stringify({ ...o, n: '6' }),
  old: JSON.stringify({ ...o, d: '2026-12-12' }), nod: JSON.stringify({ ...o, d: 12 }), proto: '{"__proto__":{"v":1},"v":1,"k":3,"a":"@1.1;","d":"2026-12-13","n":1,"r":""}', dup: JSON.stringify({ ...o, a: o.a + o.a }) };
const res = {}; for (const [k, v] of Object.entries(cases)) res[k] = show(S.unpack(v, day));
console.log(JSON.stringify({ res, len: good.length }));
""")
    res = r["res"]
    blank = {"k": 0, "cells": 0, "set": 0, "d": "2026-12-13", "n": 0, "route": 0}
    assert res["good"] == {"k": 3, "cells": 6, "set": 6, "d": "2026-12-13", "n": 6, "route": 6}
    for k in ("empty", "nul", "junk", "arr", "num", "str", "ver", "nok", "bada"):
        assert res[k] == blank, k
    assert res["badr"] == {**res["good"], "n": 0, "route": 0}            # きょうの 道すじ だけ こわれて いる：これまでの 道は 残す
    assert res["bign"]["n"] == 6 and res["negn"]["n"] == 0 and res["strn"]["n"] == 0
    for k in ("old", "nod"):                                              # 日が 変わった：これまでの 道は 残し、きょうの ぶん だけ 空
        assert res[k] == {"k": 3, "cells": 6, "set": 6, "d": "2026-12-13", "n": 0, "route": 0}, k
    assert res["proto"]["cells"] == 1
    assert res["dup"]["cells"] == 6 and res["dup"]["set"] == 6           # 同じ マスは 1回 だけ
    assert r["len"] < 120


def test_step_counts_only_new_road_cells_and_fills_small_gaps():
    r = node(PURE + r"""
const day = 'D1', road = (x, y) => y === 0;
const st = S.fresh(day, 3), log = [];
log.push(S.step(st, 0, 0, road, day), S.step(st, 0, 0, road, day), S.step(st, 1, 0, road, day), S.step(st, 1, 1, road, day), S.step(st, 0, 0, road, day));
const a = { n: st.n, cells: st.list.length, route: st.route.map(c => c.join()) };
S.step(st, 3, 0, road, day);                       // 3マス とんだ：間の 道の マスも うめる
const b = { n: st.n, list: st.list.map(c => c.join()) };
S.step(st, 40, 0, road, day);                      // 遠くへ とんだ：間は うめない
const c = { n: st.n, cells: st.list.length };
S.step(st, 41, 0, road, 'D2');                     // 日が 変わった
const d = { d: st.d, n: st.n, route: st.route.length, cells: st.list.length };
const bad = [S.step(st, NaN, 0, road, 'D2'), S.step(st, 1e9, 0, road, 'D2'), S.step(st, 1.5, 0, road, 'D2'), S.step(st, 42, 0, () => { throw new Error('x'); }, 'D2')];
console.log(JSON.stringify({ log, a, b, c, d, bad, after: st.list.length }));
""")
    assert r["log"] == [True, False, True, False, True]          # 同じ マス・道で ない マスは 変わらない。もどった ときは 道すじ だけ のびる
    assert r["a"] == {"n": 2, "cells": 2, "route": ["0,0", "1,0", "0,0"]}
    assert r["b"] == {"n": 4, "list": ["0,0", "1,0", "2,0", "3,0"]}
    assert r["c"] == {"n": 5, "cells": 5}
    assert r["d"] == {"d": "D2", "n": 1, "route": 1, "cells": 6}
    assert r["bad"] == [False, False, False, False] and r["after"] == 6


def test_size_is_capped():
    r = node(PURE + r"""
const st = S.fresh('D', 3);
let x = 0, y = 0;
for (let i = 0; i < S.ALL_MAX + 2500; i++) { if (i % 2) x += 2; else y += 2; S.step(st, x, y, null, 'D'); }   // ななめに とびとび：いちばん 長く なる 形
const packed = S.pack(st), back = S.unpack(packed, 'D');
console.log(JSON.stringify({ cells: st.list.length, set: st.all.size, route: st.route.length, len: packed.length, back: back.list.length, backSet: back.all.size, max: [S.ALL_MAX, S.DAY_MAX] }));
""")
    assert r["max"] == [6000, 1500]
    assert r["cells"] <= 6000 and r["set"] == r["cells"]
    assert r["route"] <= 1500
    assert r["len"] < 150000                                     # いちばん わるい 形でも 150KB より 小さい
    assert 0 < r["back"] <= 6000 and r["back"] == r["backSet"]


def test_length_text():
    r = node(PURE + r"""
console.log(JSON.stringify([S.lenText(0, 3), S.lenText(1, 3), S.lenText(20, 3), S.lenText(41, 3), S.lenText(42, 3), S.lenText(500, 3), S.lenText(-5, 3), S.lenText(NaN, 3), S.lenText('x', 3), S.lenText(10)]));
""")
    assert r == ["約 0m", "約 20m", "約 480m", "約 980m", "約 1.0km", "約 12.0km", "約 0m", "約 0m", "約 0m", "約 240m"]


def test_picture_has_no_text_and_draws_todays_route():
    r = node(PURE + r"""
const calls = [];
const c = new Proxy({}, { get: (t, k) => (k in t ? t[k] : (...a) => { calls.push([k, ...a]); }), set: (t, k, v) => { t[k] = v; return true; } });
const st = S.fresh('D', 3);
for (let i = 0; i < 8; i++) S.step(st, 200 + i, -40, null, 'D0');     // 前の 日
for (let i = 0; i < 5; i++) S.step(st, 203, -40 + i, null, 'D');      // きょう
const n = S.picture(c, 300, 180, st);
const names = [...new Set(calls.map(x => x[0]))];
const pts = calls.filter(x => x[0] === 'lineTo' || x[0] === 'moveTo' || x[0] === 'fillRect' || x[0] === 'arc').map(x => [x[1], x[2]]);
const inside = pts.every(p => p[0] >= 0 && p[0] <= 300 && p[1] >= 0 && p[1] <= 180);
const e = S.fresh('D', 3); calls.length = 0; const n0 = S.picture(c, 300, 180, e); const emptyCalls = calls.map(x => x[0]);
calls.length = 0; const old = S.unpack(S.pack(st), 'D9'); const n1 = S.picture(c, 300, 180, old); const oldNames = [...new Set(calls.map(x => x[0]))];
console.log(JSON.stringify({ n, names, inside, n0, emptyCalls, n1, oldNames }));
""")
    assert r["n"] == 5 and r["inside"] is True
    assert "stroke" in r["names"] and "arc" in r["names"] and "fillRect" in r["names"]
    for bad in ("fillText", "strokeText", "drawImage"):
        assert bad not in r["names"] and bad not in r["oldNames"]
    assert r["n0"] == 0 and r["emptyCalls"] == ["fillRect"]       # 何も 歩いて いない：紙の 色 だけ
    assert r["n1"] == 12 and "stroke" not in r["oldNames"]         # きょうは まだ：前に 歩いた 道 だけ


def test_rest_counter():
    r = node(PURE + r"""
const run = steps => { const r = { play: 0, idle: 0, done: false }; const hits = []; let t = 0; for (const [n, dt, active, hidden] of steps) for (let i = 0; i < n; i++) { t += dt; if (S.restStep(r, dt, active, hidden)) hits.push(t); } return { hits, play: r.play, done: r.done }; };
console.log(JSON.stringify({
  straight: run([[400, 5000, true, false]]),
  short: run([[239, 5000, true, false]]),
  pause4: run([[120, 5000, true, false], [48, 5000, false, false], [120, 5000, true, false]]),
  pause5: run([[120, 5000, true, false], [60, 5000, false, false], [120, 5000, true, false]]),
  hidden: run([[400, 5000, true, true]]),
  sleep: run([[120, 5000, true, false], [1, 3600000, true, false], [119, 5000, true, false]]),
  zero: run([[10, 0, true, false], [10, -5, true, false], [10, NaN, true, false]]),
  ms: [S.REST_MS, S.REST_IDLE, S.REST_SHOW] }));
""")
    assert r["ms"] == [1200000, 300000, 6500]
    assert r["straight"]["hits"] == [1200000]                      # 20分で 1回 だけ（その あと 13分 遊んでも もう 出ない）
    assert r["short"]["hits"] == []
    assert r["pause4"]["hits"] == [240 * 5000 + 48 * 5000]         # 4分 止まった だけ なら つづき から
    assert r["pause5"]["hits"] == []                               # 5分 止まったら もう 休んだ（数え直し）
    assert r["hidden"]["hits"] == [] and r["sleep"]["hits"] == []
    assert r["zero"] == {"hits": [], "play": 0, "done": False}


# ---- ページの 上 ----
@pytest.mark.parametrize("city", CITIES)
def test_walked_road_keeps_a_faint_colour_after_first_arrival(city):
    r = page(r"""
const P = boot(process.argv[1], 'ok', {});
const first = [P.at(3, 5), P.at(4, 5), P.at(5, 5)];
out.before = first.map(x => x.length);                     // まだ どこにも 着いて いない：色は 出さない（最初の 道は 今まで どおり）
out.cells = P.S.state().cells;
P.window.nishioGo.state.visits['f-s0'] = { t: 1 };
T += 600;
const r1 = P.at(6, 5);
out.after = r1;
P.at(7, 5); P.at(8, 5); P.at(9, 5); P.at(9, 4); P.at(9, 3);
T += 600;
out.turn = P.at(9, 2);
out.offroad = P.at(12, 12).length;                         // 道で ない マスは 覚えない・ぬらない
out.state = P.S.state();
out.tint = P.S.TINT;
""", city)
    assert r["before"] == [0, 0, 0] and r["cells"] == 3
    assert r["after"] == [[r["tint"], 90, 150, 120, 30]]       # マス 3〜6（1マス 30px）を よこ 1本に つないで 1回で ぬる
    assert sorted(r["turn"]) == sorted([[r["tint"], 90, 150, 210, 30], [r["tint"], 270, 60, 30, 30], [r["tint"], 270, 90, 30, 30], [r["tint"], 270, 120, 30, 30]])
    assert r["offroad"] == 4
    assert r["state"]["cells"] == 10 and r["state"]["n"] == 10 and r["state"]["ed"] == city
    a = float(r["tint"].rsplit(",", 1)[1].rstrip(")"))
    assert 0.1 <= a <= 0.3                                      # うすい 色


def test_stale_cells_that_are_no_longer_road_are_not_tinted():
    r = page(r"""
const P = boot('okazaki', 'ok', V(1));
for (let x = 3; x <= 8; x++) P.at(x, 5);
T += 600;
out.a = P.at(8, 5).length;
T += 600;
out.b = P.at(8, 5, (x, y) => y === 5 && x >= 6);    // 地図が 変わって 3〜5 は 道で なくなった
T += 600;
out.c = P.at(8, 5, () => { throw new Error('x'); }).length;
""")
    assert r["a"] == 1 and r["b"] == [["rgba(250,125,50,.26)", 180, 150, 90, 30]] and r["c"] == 0


@pytest.mark.parametrize("city", CITIES)
def test_saves_are_throttled_and_the_trail_comes_back(city):
    r = page(r"""
const city = process.argv[1];
let P = boot(city, 'ok', V(1));
for (let i = 0; i < 600; i++) { T += 10; P.at(3 + (i % 5), 5); }        // 6秒・600こま
out.w6 = writes;
for (let i = 0; i < 600; i++) { T += 10; P.at(3 + (i % 5), 5); }        // さらに 6秒
out.w12 = writes;
for (let i = 0; i < 3000; i++) { T += 10; P.idle(); }                   // 動かない 30秒：のこりを 1回 書く だけ
out.wIdle = writes;
P.at(9, 5); P.document.hidden = true; P.fire('visibilitychange'); out.wHide = writes; P.document.hidden = false;
P.at(9, 4); for (const f of P.wlis.pagehide || []) f(); out.wLeave = writes;
out.key = [...mem.keys()];
out.saved = mem.get(city + '-go:trail').length;
out.s1 = P.S.state();
P = boot(city, 'ok', V(1));                                             // 開き直す
T += 600;
out.back = P.idle();
out.s2 = P.S.state();
YMD = '2026-12-14'; P = boot(city, 'ok', V(3));                         // つぎの 日
T += 600; P.idle();
out.s3 = P.S.state();
out.album3 = P.S.albumHTML();
P.at(9, 3);
out.s4 = P.S.state();
""", city)
    assert r["w6"] == 0 and r["w12"] == 1 and r["wIdle"] == 2           # 8秒に 1回 まで。こま ごと には 書かない（止まった あと、のこりを 1回）
    assert r["wHide"] == 3 and r["wLeave"] == 4                         # かくれる・はなれる ときは すぐ 書く
    assert r["key"] == [f"{city}-go:trail"] and r["saved"] < 4000
    assert r["s1"]["cells"] == 8 and r["s1"]["n"] == 8 and r["s1"]["kept"] is True
    assert sorted(r["back"]) == sorted([["rgba(250,125,50,.26)", 90, 150, 210, 30], ["rgba(250,125,50,.26)", 270, 120, 30, 30]])
    assert r["s2"]["cells"] == 8 and r["s2"]["n"] == 8 and r["s2"]["route"] == r["s1"]["route"]
    assert r["s3"]["cells"] == 8 and r["s3"]["n"] == 0 and r["s3"]["route"] == 0 and r["s3"]["day"] == "2026-12-14"
    assert "きょうの 新しい 道 約 0m" in r["album3"] and "⬜ 前<br>" in r["album3"] and "🟧" not in r["album3"]   # 2026-12-21 文字を 削った：きょうは まだ → 前の 色だけ
    assert r["s4"]["cells"] == 9 and r["s4"]["n"] == 1


def test_day_changes_while_the_page_stays_open():
    r = page(r"""
const P = boot('anjo', 'ok', V(3));
P.at(3, 5); P.at(4, 5);
out.a = P.S.state().n;
YMD = '2026-12-14'; T += 30000;
P.at(5, 5);
out.b = [P.S.state().n, P.S.state().day, P.S.state().route, P.S.state().cells];
YMD = '2026-12-15';
out.album = /きょうの 新しい 道 約 0m/.test(P.S.albumHTML());             // アルバムを 開いた ときも 日を 見直す
""")
    assert r["a"] == 2 and r["b"] == [1, "2026-12-14", 1, 3] and r["album"] is True


@pytest.mark.parametrize("mode", ["throwstore", "nostore", "badstore", "full", "junk", "stale", "othershape", "huge"])
def test_missing_broken_or_stale_storage_never_stops_the_game(mode):
    r = page(r"""
const mode = process.argv[1];
if (mode === 'junk') mem.set('hekinan-go:trail', '{broken');
if (mode === 'stale') mem.set('hekinan-go:trail', JSON.stringify({ v: 1, k: 5, a: '@n5k.n5k;rrr', d: '2020-01-01', n: 4, r: '@n5k.n5k;rrr' }));   // マスの 大きさが ちがう 古い 記録
if (mode === 'othershape') mem.set('hekinan-go:trail', JSON.stringify({ v: 1, k: 3, a: [1, 2, 3], d: {}, n: 'x', r: null }));
if (mode === 'huge') mem.set('hekinan-go:trail', JSON.stringify({ v: 1, k: 3, a: '@1.1;' + 'r'.repeat(300000), d: '2026-12-13', n: 5, r: '' }));
const P = boot('hekinan', ['junk', 'stale', 'othershape', 'huge'].includes(mode) ? 'ok' : mode, V(3));
let threw = 0;
try { for (let i = 0; i < 2000; i++) { T += 10; P.at(3 + (i % 6), 5); } } catch (e) { threw++; }
T += 600;
out.rects = P.idle().length;
out.st = P.S.state();
out.album = P.S.albumHTML();
out.threw = threw; out.writes = writes;
try { P.document.hidden = true; P.fire('visibilitychange'); for (const f of P.wlis.pagehide || []) f(); } catch (e) { out.threw++; }
""", mode)
    assert r["threw"] == 0
    assert r["rects"] == 1 and r["st"]["cells"] == 6 and r["st"]["n"] == 6 and r["st"]["k"] == 3   # 開いて いる 間は 覚えて いる
    assert "きょうの 新しい 道 約 140m" in r["album"]
    if mode in ("throwstore", "nostore", "badstore"):
        assert r["writes"] == 0 and r["st"]["kept"] is False
        assert "開いて いる 間 だけ" in r["album"]
    if mode == "full":
        assert 1 <= r["writes"] <= 2                              # 書けない：1分 あけて ためす（こま ごと には ためさない）
        assert "開いて いる 間 だけ" in r["album"]
    if mode in ("junk", "stale", "othershape", "huge"):
        assert "この 端末に だけ 残ります" in r["album"]


def test_album_section_is_closed_and_only_after_three_spots():
    r = page(r"""
const P = boot('okazaki', 'ok', {});
for (let x = 3; x <= 8; x++) P.at(x, 5);
out.v0 = P.S.albumHTML();
P.window.nishioGo.state.visits = V(2); out.v2 = P.S.albumHTML();
P.window.nishioGo.state.visits = V(3); out.v3 = P.S.albumHTML();
// 見出しを 押した とき だけ 開け閉めを 覚える（アルバムは 中身を 作り直す）
const click = wasOpen => P.fire('click', { target: { closest: q => (/gd-trail summary/.test(q) ? { parentNode: { open: wasOpen } } : null) } });
P.fire('click', { target: { closest: () => null } }); out.other = / open>/.test(P.S.albumHTML());
click(false); out.opened = /<details class="gd-trail" open>/.test(P.S.albumHTML());
click(true); out.closed = /<details class="gd-trail">/.test(P.S.albumHTML());
P.window.nishioGo.state = null; out.nostate = P.S.albumHTML();
P.window.nishioGo = null; out.nogame = P.S.albumHTML();
""")
    assert r["v0"] == "" and r["v2"] == ""                          # はじめての 人には 出さない
    h = r["v3"]
    assert h.startswith('<details class="gd-trail"><summary>きょうの 新しい 道 約 140m</summary>')   # はじめは 閉じて いる
    assert h.count("<canvas") == 1 and 'aria-label="きょうの 道すじの 絵"' in h and "きょうの 道すじ" in h
    assert "これまでに 歩いた 道 約 140m" in h
    assert "<script" not in h and "http" not in h and "<a " not in h and "<button" not in h
    assert r["other"] is False and r["opened"] is True and r["closed"] is True
    assert r["nostate"] == "" and r["nogame"] == ""


def test_picture_is_painted_only_when_the_section_is_open():
    r = page(r"""
const P = boot('okazaki', 'ok', V(3));
for (let x = 3; x <= 8; x++) P.at(x, 5);
const calls = [];
const c2 = new Proxy({}, { get: (t, k) => (k in t ? t[k] : (...a) => { calls.push(k); }), set: (t, k, v) => { t[k] = v; return true; } });
const det = { open: false, classList: { contains: c => c === 'gd-trail' } };
const cv = { clientWidth: 264, getContext: () => c2, parentNode: { parentNode: det } };
P.document.querySelector = q => (/gt-pic/.test(q) ? cv : null);
out.closed = P.S.paintPic();
det.open = true; P.fire('toggle', { target: det });
out.size = [cv.width, cv.height]; out.drew = calls.includes('stroke'); out.text = calls.includes('fillText') || calls.includes('strokeText');
calls.length = 0;
P.fire('click', { target: { closest: q => (/gd-trail summary/.test(q) ? { parentNode: { open: false } } : null) } });
P.S.albumHTML(); out.before = calls.length; P.advance(10); out.again = calls.includes('stroke');      // 作り直した あとで かき直す
cv.clientWidth = 0; out.zero = P.S.paintPic(); out.size0 = [cv.width, cv.height];
cv.getContext = () => null; out.noctx = P.S.paintPic();
P.document.querySelector = () => { throw new Error('x'); }; out.threw = P.S.paintPic();
""")
    assert r["closed"] is False
    assert r["size"] == [528, 316] and r["drew"] is True and r["text"] is False
    assert r["before"] == 0 and r["again"] is True
    assert r["zero"] is True and r["size0"] == [600, 360]
    assert r["noctx"] is False and r["threw"] is False


def test_rest_toast_once_after_twenty_minutes_and_waits_for_other_notices():
    r = page(r"""
const P = boot('okazaki', 'ok', V(1));
const play = (ms, hook) => { for (let t = 0; t < ms; t += 1000) { P.at(3 + ((t / 1000) % 6), 5); P.advance(1000); if (hook) hook(t); } };
play(19 * 60000 + 58000);
out.at19 = P.said.length;
// 20分めに 着いた 知らせが 出て いる・あそびかた の 窓が 開いて いる：消える・閉じる まで 待つ
P.window.nishioGo.toast('🏁 ついたよ', 4500);
play(2000);
out.restDone = P.S.state().rest.done;
out.busy = P.said.map(x => x[0]);
P.document.dialog = true;
play(60000);
out.dialog = P.said.length;
P.document.dialog = false;
play(3000);
out.said = P.said.slice(1);
out.shown = P.shown();
play(40 * 60000);
out.total = P.said.length;
out.sess = [...sess.entries()];
out.text = P.S.REST_TEXT;
// 同じ 回の 中で 開き直した：もう 出さない
const Q = boot('okazaki', 'ok', V(1));
for (let t = 0; t < 25 * 60000; t += 1000) { Q.at(3 + ((t / 1000) % 6), 5); Q.advance(1000); }
out.reload = Q.said.length;
""")
    assert r["at19"] == 0 and r["restDone"] is True
    assert r["busy"] == ["🏁 ついたよ"]                              # 着いた 知らせを 上書き しない
    assert r["dialog"] == 1                                         # 窓が 開いて いる 間も 出さない
    assert r["said"] == [[r["text"], 6500]] and r["shown"] == r["text"]
    assert r["total"] == 2                                          # さらに 40分 遊んでも もう 出ない
    assert r["sess"] == [["okazaki-go:rest", "1"]] and r["reload"] == 0
    assert "ひとやすみ" in r["text"]


def test_rest_toast_needs_real_play_and_is_shown_again_once_if_overwritten():
    r = page(r"""
let P = boot('anjo', 'ok', V(1));
P.at(3, 5); P.at(4, 5);
P.advance(30 * 60000);                                    // 置いた まま 30分：出さない
out.still = P.said.length;
sess.clear();
P = boot('anjo', 'ok', V(1));
for (let t = 0; t < 1200; t++) { P.at(3 + (t % 6), 5); P.document.hidden = t % 2 === 1; P.advance(1000); }   // かくれて いた 時間は 数えない
P.document.hidden = false;
out.hidden = P.said.length;
sess.clear();
P = boot('anjo', 'badstore', V(1));
for (let t = 0; t < 1200; t++) { P.at(3 + (t % 6), 5); P.advance(1000); }
out.first = P.said.length;
P.advance(600); P.window.nishioGo.toast('🏠 たてもの', 2500);      // 出して すぐ ほかの 知らせに 上書き された
for (let t = 0; t < 20; t++) { P.at(3 + (t % 6), 5); P.advance(1000); }
out.said = P.said.map(x => x[0]);
P.advance(600); P.window.nishioGo.toast('🏠 たてもの', 2500);
for (let t = 0; t < 20; t++) { P.at(3 + (t % 6), 5); P.advance(1000); }
out.final = P.said.length;
""")
    assert r["still"] == 0 and r["hidden"] == 0
    assert r["first"] == 1
    assert r["said"][0] == r["said"][2] and r["said"][1] == "🏠 たてもの" and len(r["said"]) == 3   # 1回 だけ 出し直す
    assert r["final"] == 4                                          # 2回めの 上書き では もう 出し直さない


@pytest.mark.parametrize("ed", [None, "", "nishio", "gamagori", "takahama", "kota", "x"])
def test_other_editions_get_nothing(ed):
    r = page(r"""
const ed = JSON.parse(process.argv[1]);
const P = boot(ed, 'ok', V(5));
for (let t = 0; t < 25 * 60; t++) { P.at(3 + (t % 6), 5); P.advance(1000); }
out.rects = P.idle().length; out.album = P.S.albumHTML(); out.st = P.S.state(); out.said = P.said.length; out.io = [reads, writes, mem.size, sess.size];
out.lis = Object.keys(P.lis).length + Object.keys(P.wlis).length;
""", json.dumps(ed))
    assert r["rects"] == 0 and r["album"] == "" and r["said"] == 0
    assert r["io"] == [0, 0, 0, 0] and r["lis"] == 0
    assert r["st"]["ed"] == "" and r["st"]["loaded"] is False


# ---- つなぎ目（ほかの ファイル）----
@pytest.mark.parametrize("city", CITIES)
def test_city_pages_load_the_module(city):
    html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
    assert html.count('<script defer src="nishio-go/city-trail.js"></script>') == 1
    assert '<script defer src="nishio-go/city-sets.js"></script>' in html       # 前から ある 行は そのまま


@pytest.mark.parametrize("name", OTHERS)
def test_nishio_and_the_other_towns_do_not_load_the_module(name):
    assert "city-trail" not in (ROOT / f"{name}-go.html").read_text(encoding="utf-8")


def test_module_keeps_to_itself():
    src = MOD.read_text(encoding="utf-8")
    assert "http://" not in src and "https://" not in src and "fetch(" not in src and "XMLHttpRequest" not in src and "sendBeacon" not in src
    assert "Audio" not in src and "innerHTML" not in src and "navigator.share" not in src and "toDataURL" not in src
    assert "fillText" not in src and "strokeText" not in src and "drawImage" not in src
    assert "matchMedia" not in src and "prefers-reduced-motion" not in src      # 動きを へらす 設定で 読む 時間を 変えない
    assert "alert(" not in src and "confirm(" not in src and "showModal" not in src


@pytest.mark.parametrize("path", ["nishio-go/pixel.js", "nishio-go/min/pixel.js"])
def test_engine_calls_the_module_only_in_city_editions(path):
    src = (ROOT / path).read_text(encoding="utf-8")
    hook = "if (!rec && typeof window !== 'undefined' && window.nsgCityTrail && typeof cityEd === 'function' && cityEd()) window.nsgCityTrail.frame(ctx, ox, oy, T, MZ_K, tx0, ty0, tx1, ty1, rp.x, rp.y, (a, b) => mzType(a, b) === 1 || mzSpotCell(a, b));"
    assert src.count(hook) == 1 and src.count("nsgCityTrail") == 2
    i = src.index(hook)
    assert 0 < i - src.rindex("if (mazeOn()) {", 0, i) < 400                    # めいろの 絵の はじめ（道の 色づけの すぐ あと。壁・印・お米 より 下）
    assert src.rindex("drawMzFogTint(", 0, i) > src.rindex("if (mazeOn()) {", 0, i)


def test_min_copy_is_in_step():
    out = subprocess.run(["node", "tools/strip-nishio.js", "--check"], cwd=ROOT, capture_output=True, text=True, timeout=120)
    assert out.returncode == 0, out.stdout[-2000:] + out.stderr[-2000:]


def test_album_asks_the_module_safely():
    cards = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    i = cards.index("  function cityTrailHTML() {")
    fn = cards[i:cards.index("\n  }\n", i) + 5]
    r = node(r"""
const out = [];
for (const w of [undefined, {}, { nsgCityTrail: {} }, { nsgCityTrail: { albumHTML: () => '<details class="gd-trail"></details>' } }, { nsgCityTrail: { albumHTML() { throw new Error('x'); } } }, { nsgCityTrail: { albumHTML: () => null } }]) {
  const window = w;
  %s
  out.push(cityTrailHTML());
}
console.log(JSON.stringify(out));
""" % fn)
    assert r == ["", "", "", '<details class="gd-trail"></details>', "", ""]
    j = cards.index("+ cityTrailHTML()")
    assert cards.count("+ cityTrailHTML()") == 1 and cards.count("+ citySetsHTML()") == 1
    assert cards.index("+ citySetsHTML()") < j < cards.index("+ cb.rows.map(", j)      # セットめぐりの 欄の すぐ 下・名所の ますの 前
    assert cards.rindex("if (cb) {", 0, j) > cards.rindex("if (v.tab === 'book') {", 0, j)   # まちの 版の めぐり帳に だけ


@pytest.mark.parametrize("city", CITIES)
def test_game_files_and_rules_are_untouched(city):
    game = (ROOT / f"{city}-go" / "game.js").read_text(encoding="utf-8")
    assert "nsgCityTrail" not in game                                # 着く・行き先・保存の 決まりは さわらない
    assert "ymd: () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' })" in game   # 日づけの もと（歩いた 道も 同じ G.ymd を 使う）


# ---- レビューの 直し（2026-12-13）----
def test_rest_waits_for_info_window():
    """📖・名所の 窓（#pxInfo）が 開いて いる 間は「ひとやすみ」を 出さない"""
    src = (ROOT / 'nishio-go' / 'city-trail.js').read_text(encoding='utf-8')
    held = src[src.index('function held()'):src.index('function pump(')]
    assert "getElementById('pxInfo')" in held and 'info.hidden === false' in held


def test_rest_key_saved_when_shown_not_before():
    """「もう 出した」は 出した ときに 覚える（出す 前に 覚えない）"""
    src = (ROOT / 'nishio-go' / 'city-trail.js').read_text(encoding='utf-8')
    tick = src[src.index('function restTick('):src.index('function start(')]
    pump = src[src.index('function pump('):src.index('function keep(')]
    assert 'setItem(REST_KEY' not in tick
    assert pump.index('G.toast(text, REST_SHOW)') < pump.index('setItem(REST_KEY')


def test_guide_detour_not_blocked_by_rest_toast():
    """「ひとやすみ」が 出て いる 間も 寄り道は 数える"""
    src = (ROOT / 'nishio-go' / 'city-guide.js').read_text(encoding='utf-8')
    assert 'nsgCityTrail.REST_TEXT' in src and 'el0.textContent === restT' in src
