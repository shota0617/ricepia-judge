"""まちの 版（岡崎・安城・碧南）の「ころがして ひろう」（2026-12-14）。docs/city-roll.md

・道すじの 金色の 米つぶ（道すじに そって ならぶ・行き先を 変えたら ならべ直す・転がっても タップで 歩いても ひろえる）
・うかぶ つぶ（とんで いる 間 だけ ひろえる。残した ぶんは 着いた ときに ぜんぶ もらえる）・着いた ときの はじけ（ぜんぶ ひろって 着いたら 金色で 大きく）
・びゅんパネルの いきおいが つづく／強く 当たると 大きく はね返る／ちょこん が 本当の ジャンプに（エンジン。まちの 版 だけ・「動きを へらす」設定では 今まで どおり）
部品（nishio-go/city-roll.js）は node で 本物の ファイルを 動かす。エンジン（nishio-go/pixel.js）は、転がりの 関数（rollStep・mzPadTick・cityRoll…）を
本物の ファイルから 切りだして、まっすぐな 通路の まね の 中で 1/120秒 ずつ 動かす（ブラウザは 使わない。ブラウザでの 数は tools/playtest-city-roll.js）。
"""
import json
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CITIES = ["okazaki", "anjo", "hekinan"]
SRC = ROOT / "nishio-go" / "city-roll.js"
PIX = ROOT / "nishio-go" / "pixel.js"

HARNESS = r"""
const fs = require('fs'), vm = require('vm');
function boot(opt) {
  opt = opt || {};
  const lis = {}, wlis = {}, clk = { t: 100000 };
  const audio = { asked: 0, made: 0, resumed: 0, osc: [], gains: [], state: opt.state || 'running', t: 10 };
  const ac = { get state() { return audio.state; }, get currentTime() { return audio.t; }, destination: {}, resume() { audio.resumed++; return Promise.resolve(); }, addEventListener() {},
    createOscillator() { const o = { f: 0, t0: null, t1: null, type: '', frequency: { setValueAtTime(f) { o.f = f; } }, connect() {}, disconnect() {}, start(t) { o.t0 = t; }, stop(t) { o.t1 = t; } }; audio.osc.push(o); return o; },
    createGain() { const g = { peak: 0, gain: { setValueAtTime() {}, exponentialRampToValueAtTime(v) { g.peak = Math.max(g.peak, v); } }, connect() {}, disconnect() {} }; audio.gains.push(g); return g; } };
  const document = { hidden: false, readyState: 'complete', made: 0,
    createElement(tag) { document.made++; const c = { tag, width: 0, height: 0, getContext: () => mkctx() }; return c; },
    addEventListener(k, f) { (lis[k] = lis[k] || []).push(f); }, removeEventListener(k, f) { lis[k] = (lis[k] || []).filter(x => x !== f); } };
  const window = { document, addEventListener(k, f) { (wlis[k] = wlis[k] || []).push(f); }, performance: { now: () => clk.t }, matchMedia: () => ({ matches: !!opt.calm }) };
  if (opt.ed !== null) window.NSG_EDITION = { id: opt.ed || 'okazaki' };
  const store = { get: 0, set: 0 };
  if (opt.ls === 'throw') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no storage'); } });
  else if (opt.ls === 'bad') window.localStorage = { getItem() { store.get++; throw new Error('x'); }, setItem() { store.set++; throw new Error('x'); } };
  else if (opt.ls !== 'none') window.localStorage = { getItem(k) { store.get++; return opt.mute && /:bgm$/.test(k) ? '0' : null; }, setItem() { store.set++; } };
  function AC() { audio.made++; return ac; }
  window.AudioContext = AC; window.webkitAudioContext = AC;
  if (opt.bgm !== 'none') window.nsgEditionMatsuri = { state: { running: opt.bgm !== false } };
  window.nishioPixel = { soundContext() { audio.asked++; return ac; } };
  const calls = [];
  const hit = function (id) { calls.push(id); return !opt.refuse; };
  if (!opt.noGame) window.nishioGo = { state: { visits: {} }, spots: [], checkinSpot: hit, checkinDetour: function (id) { return hit(id); } };
  const ctx = vm.createContext({ window, document, console });
  vm.runInContext(fs.readFileSync('nishio-go/city-roll.js', 'utf8'), ctx, { filename: 'city-roll.js' });
  const b = { window, document, audio, clk, calls, lis, wlis, store, R: window.nsgCityRoll,
    fire(k) { for (const f of (lis[k] || []).slice()) f({ type: k }); }, touch() { b.fire('pointerdown'); },
    // こまを 1つ：お米の 場所 (x, y)・行き先 gid・道すじ path。ほかは o で 足す
    frame(x, y, gid, path, o) { clk.t += (o && o.dt) || 16; if (audio.state === 'running') audio.t += ((o && o.dt) || 16) / 1000; const c = (o && o.ctx) || mkctx();
      const k = b.R.frame(c, Object.assign({ ox: 0, oy: 0, T: 22, w: 4000, h: 4000, dpr: 2, now: clk.t, x, y, air: 0, path, gid, K: 3, on: null, calm: !!opt.calm, slow: false, walk: false, demo: null }, o || {})); b.last = c; return k; },
    // 道すじ cells に そって 転がす（step マス ずつ）。o.to＝ここ まで の マスの 番号（無ければ おわり まで）・o.from＝ここ から・o.air(x)＝その こまの 高さ。道すじは いつも「いまの マス から おわり まで」を わたす
    roll(gid, cells, o) { o = o || {}; const step = o.step || 0.25, to = o.to === undefined ? cells.length - 1 : o.to; let n = 0;
      for (let i = o.from || 0; i < to; i++) { const a = cells[i], c = cells[i + 1];
        for (let s = 0; s < 3; s += step) { const x = (a[0] + 0.5) * 3 + (c[0] - a[0]) * s, y = (a[1] + 0.5) * 3 + (c[1] - a[1]) * s; n++;
          b.frame(x, y, gid, cells.slice(s >= 1.5 ? i + 1 : i), { air: o.air ? o.air(x, y, n) : 0 }); } }
      const e = cells[to]; b.frame((e[0] + 0.5) * 3, (e[1] + 0.5) * 3, gid, cells.slice(to), {}); } };
  return b;
}
function mkctx() {
  const c = { n: { rect: 0, img: 0, text: 0, save: 0, restore: 0 }, rects: [], imgs: [], alphas: [], globalAlpha: 1, fillStyle: '',
    fillRect(x, y, w, h) { c.n.rect++; c.rects.push([x, y, w, h, c.fillStyle, c.globalAlpha]); }, drawImage(s, x, y) { c.n.img++; c.imgs.push([x, y, c.globalAlpha, s.width, s.height]); },
    fillText() { c.n.text++; }, strokeText() { c.n.text++; }, save() { c.n.save++; c.saved = c.globalAlpha; }, restore() { c.n.restore++; c.globalAlpha = c.saved; },
    beginPath() {}, arc() {}, fill() {}, stroke() {} };
  return c;
}
const line = (n, y) => Array.from({ length: n }, (_, i) => [10 + i, y === undefined ? 10 : y]);   // 右へ まっすぐな 道すじ（マス）
const out = v => console.log(JSON.stringify(v));
"""


def node(script, harness=HARNESS):
    r = subprocess.run(["node", "-e", harness + script], cwd=ROOT, capture_output=True, text=True, timeout=180)
    assert r.returncode == 0, r.stderr[-3000:]
    return json.loads(r.stdout.strip().splitlines()[-1])


# ---------- 道すじの 米つぶ ----------
def test_grains_sit_on_the_route_between_the_rice_and_the_goal():
    r = node("""
const b = boot(); b.R.force({ start: true });
const path = [[10, 10], [11, 10], [12, 10], [12, 11], [12, 12], [13, 12], [14, 12]];
const pts = b.R.points(path, 3, true);
b.frame(31.5, 31.5, 'g1', path);
const gs = b.R.state().grains;
// どの つぶも、となりあう 2つの マスの まん中を むすぶ 線の 上で、まん中から 1マス ぶん（3つに 分けた 所）。マスの まん中（旅コインの 置き場）には 無い
const onRoute = g => path.some((c, i) => { const d = path[i + 1]; if (!d) return false; const ax = (c[0] + 0.5) * 3, ay = (c[1] + 0.5) * 3, bx = (d[0] + 0.5) * 3, by = (d[1] + 0.5) * 3;
  return [1, 2].some(j => Math.abs(g.x - (ax + (bx - ax) * j / 3)) < 1e-9 && Math.abs(g.y - (ay + (by - ay) * j / 3)) < 1e-9); });
const centre = g => path.some(c => Math.abs(g.x - (c[0] + 0.5) * 3) < 0.5 && Math.abs(g.y - (c[1] + 0.5) * 3) < 0.5);
const rev = b.R.points(path.slice().reverse(), 3, true).map(p => p.k), fwd = pts.map(p => p.k);
out({ n: gs.length, pts: pts.length, all: gs.every(onRoute), coin: gs.some(centre), end: gs.some(g => g.x > 40.5), shared: fwd.filter(k => rev.includes(k)).length,
  keys: new Set(gs.map(g => g.k)).size, short: b.R.points([[1, 1], [2, 1]], 3, true).length, bad: b.R.points([[1, 1], null, ['a', 2], [2, 1], [3, 1]], 3, true).length, none: b.R.points(null, 3).length + b.R.points(path, 0).length });
""")
    assert r["n"] == r["pts"] == 10 and r["all"] is True and r["keys"] == 10   # マスと マスの 間 5つ に 2つ ずつ（おわりの マスへ 入る 間は 無し）
    assert r["coin"] is False and r["end"] is False
    assert r["shared"] == 8, "逆から 来ても 同じ 場所は 同じ 鍵（両はしの 間 だけ が ちがう）"
    assert r["short"] == 0 and r["bad"] == 2 and r["none"] == 0


def test_grains_follow_the_curved_centre_line_the_engine_gives():
    r = node("""
const b = boot(); b.R.force({ start: true });
b.frame(31.5, 31.5, 'g1', line(6), { on: (x, y) => [x + 0.2, y - 0.3] });
const gs = b.R.state().grains;
const b2 = boot(); b2.R.force({ start: true });
b2.frame(31.5, 31.5, 'g1', line(6), { on: () => { throw new Error('x'); } });
out({ moved: gs.every(g => Math.abs((g.y + 0.3) - 31.5) < 1e-9 && Math.abs((g.x - 0.2 - 0.5) - Math.round(g.x - 0.2 - 0.5)) < 1e-9), n: gs.length, n2: b2.R.state().grains.length });
""")
    assert r["moved"] is True and r["n"] == r["n2"] == 8


def test_changing_the_goal_relays_and_collected_grains_do_not_come_back():
    r = node("""
const b = boot({ calm: true }); b.R.force({ start: true });
const A = line(8), B = line(8, 20);
b.frame(31.5, 31.5, 'a', A);
const a0 = b.R.state().grains.length;
b.roll('a', A, { to: 3 });                       // 3マス ぶん 転がる
const a1 = b.R.state(), gotA = a1.n.got;
b.frame(40.5, 31.5, 'b', [[13, 10]].concat(B));   // 行き先を 変えた
const s2 = b.R.state();
b.frame(40.5, 31.5, 'a', A.slice(3));             // もとの 行き先へ もどした
const s3 = b.R.state();
b.frame(31.5, 31.5, 'a', A);                      // はじめの 場所へ ひとっとび（道すじは はじめ から）
const s4 = b.R.state();
out({ a0, gotA, left1: a1.grains.length, gidB: s2.gid, onB: s2.grains.every(g => g.y === 61.5 || g.x === 40.5), nB: s2.grains.length, gid3: s3.gid, n3: s3.grains.length, n4: s4.grains.length, legs: s4.legs, got4: s4.n.got });
""")
    assert r["a0"] == 12 and r["gotA"] == 6 and r["left1"] == 6
    assert r["gidB"] == "b" and r["onB"] is True and r["nB"] > 0
    assert r["gid3"] == "a" and r["n3"] == 6          # ひろった 6つは もどって こない
    assert r["n4"] == 6 and r["got4"] == 6 and r["legs"] == 2


def test_rolling_and_tap_walking_both_sweep_every_ground_grain():
    r = node("""
const run = (step) => { const b = boot({ calm: true }); b.R.force({ start: true }); const P = line(12);
  b.frame(31.5, 31.5, 'g', P); const n0 = b.R.state().grains.length; b.roll('g', P, { step }); const s = b.R.state(); return { n0, got: s.n.got, left: s.grains.length, pops: s.pops }; };
// タップで 歩く：お米は 1歩で 1マス（3マス ぶん）とぶ。絵は あとから すべる（エンジンは 絵の 場所を わたす）。ここでは 1こまで 3マス とぶ いちばん あらい 動き
const walk = (() => { const b = boot({ calm: true }); b.R.force({ start: true }); const P = line(12);
  b.frame(31.5, 31.5, 'g', P); const n0 = b.R.state().grains.length;
  for (let i = 1; i < P.length; i++) b.frame((P[i][0] + 0.5) * 3, 31.5, 'g', P.slice(i), { walk: true });
  const s = b.R.state(); return { n0, got: s.n.got, left: s.grains.length }; })();
out({ fine: run(0.05), coarse: run(1.5), walk });
""")
    for k in ("fine", "coarse", "walk"):
        assert r[k]["n0"] == 20 and r[k]["got"] == 20 and r[k]["left"] == 0, (k, r[k])


def test_a_jump_across_the_map_does_not_sweep_what_lies_between():
    r = node("""
const b = boot({ calm: true }); b.R.force({ start: true }); const P = line(12);
b.frame(31.5, 31.5, 'g', P);
b.frame(31.5 + 3 * 8, 31.5, 'g', P.slice(8));    // 8マス ぶん ひとっとび（名所の 窓の「ここへ」など）
const s = b.R.state();
out({ got: s.n.got, near: b.R.segDist(5, 1, 0, 0, 10, 0), end: b.R.segDist(13, 4, 0, 0, 10, 0), dot: b.R.segDist(3, 4, 0, 0, 0, 0), warp: b.R.WARP });
""")
    assert r["got"] <= 2 and r["near"] == 1 and r["end"] == 5 and r["dot"] == 5 and 3 < r["warp"] <= 6


def test_floating_grain_needs_air_and_is_given_on_arrival_if_missed():
    r = node("""
const P = line(30);
const play = (hop) => { const b = boot(); b.R.force({ start: true });
  b.frame(31.5, 31.5, 'g', P);
  const s0 = b.R.state(), fl = s0.grains.filter(g => g.fl), first = Math.min(...s0.grains.filter(g => g.fl).map(g => g.i));
  b.roll('g', P, { to: 25, air: hop ? (x => (fl.some(g => Math.abs(g.x - x) < 1.2) ? 0.3 : 0)) : null });
  const s1 = b.R.state(), ok = b.window.nishioGo.checkinSpot('g'), s2 = b.R.state();
  return { n0: s0.grains.length, fl: fl.length, first, got: s1.n.got, air: s1.n.air, left: s1.grains.length, leftFl: s1.grains.filter(g => g.fl && g.passed).length, leftGround: s1.grains.filter(g => !g.fl && g.i < 40).length,
    ok, burst: s2.burst && { n: s2.burst.n, gold: s2.burst.gold, k: s2.burst.k }, auto: s2.n.auto, after: s2.grains.length, bursts: s2.n.bursts, gold: s2.n.gold }; };
const low = (() => { const b = boot(); b.R.force({ start: true }); b.frame(31.5, 31.5, 'g', P); const fl = b.R.state().grains.filter(g => g.fl);
  b.roll('g', P, { to: 25, air: () => b.R.AIR_H * 0.9 }); return { air: b.R.state().n.air, fl: fl.length }; })();
out({ no: play(false), yes: play(true), low, airH: b0 = boot().R.AIR_H, up: boot().R.FLOAT_UP });
""")
    no, yes = r["no"], r["yes"]
    assert no["n0"] == yes["n0"] == 56 and no["fl"] == yes["fl"] and 3 <= no["fl"] <= 20, no
    assert no["first"] >= 5, "手前の つぶは うかべない"
    # とばない 人：地面の つぶは ぜんぶ ひろう・うかぶ つぶは 残る → 着いた ときに ぜんぶ もらえる（数は 同じ）。金色には ならない
    assert no["air"] == 0 and no["leftFl"] > 0 and no["ok"] is True
    assert no["burst"]["n"] == 56 and no["burst"]["gold"] is False and no["after"] == 0 and no["auto"] == 56 - no["got"]
    # とんで ひろった 人：同じ 数・金色で 大きく
    assert yes["air"] > 0 and yes["leftFl"] == 0 and yes["burst"]["n"] == 56 and yes["burst"]["gold"] is True
    assert yes["burst"]["k"] > no["burst"]["k"]
    assert r["low"]["air"] == 0 and 0.234 < r["airH"] <= 0.3 and r["up"] > 0.3, "旅コインの はずみ（いちばん 上で 3.2²/44＝0.233マス）では とどかない・ちょこん（0.44マス）は とどく"


def test_grain_passed_under_stays_on_the_map_and_can_still_be_swept_by_hopping_back():
    r = node("""
const b = boot(); b.R.force({ start: true }); const P = line(30);
b.frame(31.5, 31.5, 'g', P);
const f = b.R.state().grains.filter(g => g.fl).sort((a, c) => a.i - c.i)[0];
const cell = Math.floor(f.x / 3) - 10;
b.roll('g', P, { to: cell + 3 });
const s1 = b.R.state(), kept = s1.grains.find(g => g.k === f.k);
b.frame(f.x, f.y, 'g', P.slice(cell), { air: 0.3 });   // もどって とんだ
const s2 = b.R.state();
out({ kept: !!kept, on: kept && kept.on, passed: kept && kept.passed, air1: s1.n.air, air2: s2.n.air, gone: !s2.grains.some(g => g.k === f.k), max: b.R.LEFT_MAX });
""")
    assert r["kept"] is True and r["on"] is False and r["passed"] is True and r["air1"] == 0 and r["air2"] == 1 and r["gone"] is True and r["max"] <= 20


def test_nothing_is_laid_in_the_first_seconds_or_before_the_player_moves():
    r = node("""
const b = boot(); const P = line(12);
const a = b.frame(31.5, 31.5, 'g', P);
for (let i = 0; i < 100; i++) b.frame(31.5 + i * 0.05, 31.5, 'g', P, { dt: 20 });   // 2秒 動いた（5マス）
const early = b.R.state();
for (let i = 0; i < 60; i++) b.frame(36.5, 31.5, 'g', P.slice(1), { dt: 20 });       // 3秒を こえた
const late = b.R.state();
const c = boot(); for (let i = 0; i < 400; i++) c.frame(31.5, 31.5, 'g', P, { dt: 20 });   // 8秒 何も しない 人
const still = c.R.state(), stillDraws = c.last.n.rect + c.last.n.img;
c.frame(33, 31.5, 'g', P);
out({ a, early: [early.started, early.grains.length], late: [late.started, late.grains.length > 0], still: [still.started, still.grains.length, stillDraws], moved: c.R.state().started, ms: b.R.START_MS, mv: b.R.START_MOVE });
""")
    assert r["a"] == 0 and r["early"] == [False, 0] and r["late"] == [True, True]
    assert r["still"] == [False, 0, 0] and r["moved"] is True
    assert r["ms"] >= 3000 and r["mv"] >= 1


def test_arrival_within_three_seconds_means_grains_start_on_the_next_leg():
    r = node("""
const b = boot(); const P = line(4), Q = line(10, 12);
for (let i = 0; i < 130; i++) b.frame(31.5 + i * 0.05, 31.5, 'one', P, { dt: 20 });   // 2.6秒で 1か所め
const ok = b.window.nishioGo.checkinSpot('one'), s1 = b.R.state();
for (let i = 0; i < 40; i++) b.frame(38 + i * 0.01, 31.5, 'two', [[12, 10], [12, 11], [12, 12]].concat(Q.slice(3)), { dt: 20 });
const s2 = b.R.state();
out({ ok, burst1: s1.burst, bursts: s1.n.bursts, gid: s2.gid, n2: s2.grains.length });
""")
    assert r["ok"] is True and r["burst1"] is None and r["bursts"] == 0   # 1か所めの 道には 何も 無かった（はじけも 無い）
    assert r["gid"] == "two" and r["n2"] > 0


# ---------- 着いた ときの はじけ ----------
def test_burst_is_short_wordless_and_bigger_when_everything_was_swept():
    r = node("""
const b = boot({ calm: false }); const R = b.R;
const far = (gold, calm, p) => Math.max(...Array.from({ length: 24 }, (_, i) => { const q = R.burstAt(i, 24, p, gold, calm); return Math.hypot(q.dx, q.dy); }));
const a = p => Math.max(...Array.from({ length: 24 }, (_, i) => R.burstAt(i, 24, p, false, false).a));
out({ ms: R.BURST_MS, plain: far(false, false, 0.7), gold: far(true, false, 0.7), end: a(1), start: far(false, false, 0), cnt: [R.burstCount(56, false, false), R.burstCount(56, true, false), R.burstCount(56, true, true), R.burstCount(3, true, false), R.burstCount(0, true, false)],
  calmMove: [0.1, 0.5, 0.9].map(p => R.burstAt(3, 24, p, true, true)).map(q => [q.dx, q.dy].join()), calmA: [0, 0.5, 1].map(p => +R.burstAt(3, 24, p, true, true).a.toFixed(3)) });
""")
    assert r["ms"] == 1200 and r["end"] == 0 and r["start"] == 0
    assert r["gold"] > r["plain"] * 1.3 and r["gold"] <= 4.5, "金色は 大きく（でも お米の まわり 4マス半 まで）"
    assert r["cnt"][0] <= 24 and r["cnt"][0] < r["cnt"][1] <= 30 and r["cnt"][2] <= 6 and r["cnt"][3] == 3 and r["cnt"][4] == 0
    assert len(set(r["calmMove"])) == 1 and r["calmA"] == [0, 1, 0], "動きを へらす：場所は 動かさず こさ だけ"


def test_burst_survives_a_frame_clock_that_is_a_little_behind_the_arrival():
    """着く のは こまの 中（こまの 時計を 取った あと）。その こまの 時計で 描いても はじけ が 消えない。"""
    r = node("""
const b = boot({ ed: 'okazaki' }); b.R.force({ start: true }); const P = line(10);
b.frame(31.5, 31.5, 'g', P); b.roll('g', P, { to: 7 });
const before = b.clk.t; b.clk.t += 9;
b.window.nishioGo.checkinSpot('g');
const k0 = b.R.over(mkctx(), 0, 0, 22, 2, before), alive = !!b.R.state().burst;
const k1 = b.R.over(mkctx(), 0, 0, 22, 2, b.clk.t + 600), k2 = b.R.over(mkctx(), 0, 0, 22, 2, b.clk.t + 1300);
out({ k0, alive, k1, k2, end: b.R.state().burst });
""")
    assert r["k0"] > 0 and r["alive"] is True and r["k1"] > 0 and r["k2"] == 0 and r["end"] is None, r


@pytest.mark.parametrize("city", CITIES)
def test_burst_is_drawn_on_the_canvas_only_for_1200ms_and_never_as_text(city):
    r = node(f"""
const b = boot({{ ed: '{city}', calm: true }}); b.R.force({{ start: true }}); const P = line(10);
b.frame(31.5, 31.5, 'g', P); b.roll('g', P, {{ to: 7 }});
const made0 = b.document.made;
b.window.nishioGo.checkinSpot('g');
const draw = ms => {{ b.clk.t += ms; const c = mkctx(); const k = b.R.over(c, 0, 0, 22, 2, b.clk.t); return [k, c.n.img + c.n.rect, c.n.text, c.n.save === c.n.restore, c.globalAlpha]; }};
const d1 = draw(100), d2 = draw(1000), d3 = draw(200), s = b.R.state();
out({{ d1, d2, d3, burst: s.burst, gold: s.n.gold, madeEl: b.document.made - made0 > 2, set: b.store.set, get: b.store.get }});
""")
    assert r["d1"][0] > 0 and r["d1"][1] > 0 and r["d1"][2] == 0 and r["d1"][3] is True and r["d1"][4] == 1
    assert r["d2"][0] > 0 and r["d3"] == [0, 0, 0, True, 1] and r["burst"] is None
    assert r["gold"] == 0 and r["madeEl"] is False and r["set"] == 0   # うかぶ つぶ の 無い 道（動きを へらす 設定）は 金色に ならない。 画面の 部品は 足さない（作りおきの 絵 だけ）・保存は 書かない


def test_detour_checkin_and_refused_checkin_do_not_burst_and_keep_the_leg():
    r = node("""
const b = boot({ calm: true }); b.R.force({ start: true }); const P = line(10);
b.frame(31.5, 31.5, 'g', P); b.roll('g', P, { to: 4 });
const n0 = b.R.state().grains.length;
const d = b.window.nishioGo.checkinDetour('side'), d2 = b.window.nishioGo.checkinDetour('g'), s1 = b.R.state();
const c = boot({ refuse: true, calm: true }); c.R.force({ start: true }); c.frame(31.5, 31.5, 'g', P); c.roll('g', P, { to: 4 });
const no = c.window.nishioGo.checkinSpot('g'), s2 = c.R.state();
out({ d, d2, same: s1.grains.length === n0, b1: s1.burst, no, b2: s2.burst, keep: s2.grains.length, calls: b.calls, un: b.R.arrived('nobody', false), bad: b.R.arrived(null, false) });
""")
    assert r["d"] is True and r["d2"] is True and r["same"] is True and r["b1"] is None
    assert r["no"] is False and r["b2"] is None and r["keep"] > 0 and r["calls"] == ["side", "g"] and r["un"] is None and r["bad"] is None


# ---------- 動きを へらす・おそい 端末・かくれて いる 間・描く 数 ----------
def test_reduced_motion_has_no_floating_grains_no_bob_and_pops_fade_in_place():
    r = node("""
const b = boot({ calm: true }); b.R.force({ start: true }); const P = line(30);
b.frame(31.5, 31.5, 'g', P);
const s = b.R.state();
const ys = []; for (let i = 0; i < 6; i++) { b.frame(31.5, 31.5, 'g', P, { dt: 70 }); ys.push(b.last.imgs.map(q => q[1]).join()); }
b.frame(34.5, 31.5, 'g', P);   // 2つ ひろう
const c1 = mkctx(); b.frame(34.5, 31.5, 'g', P, { ctx: c1, dt: 60 }); const c2 = mkctx(); b.frame(34.5, 31.5, 'g', P, { ctx: c2, dt: 60 });
const pop = c => c.imgs.filter(q => q[2] < 1);
const n = boot(); n.R.force({ start: true }); n.frame(31.5, 31.5, 'g', P);
out({ fl: s.grains.filter(g => g.fl).length, n: s.grains.length, still: new Set(ys).size, p1: pop(c1).map(q => [q[0], q[1]]), p2: pop(c2).map(q => [q[0], q[1]]), a: [pop(c1)[0][2] > pop(c2)[0][2]], flN: n.R.state().grains.filter(g => g.fl).length, popMs: b.R.POP_MS });
b.R.over(mkctx(), 0, 0, 22, 2, b.clk.t);
""")
    assert r["fl"] == 0 and r["n"] == 56 and r["flN"] > 0
    assert r["still"] == 1, "つぶは ゆれない"
    assert len(r["p1"]) == 2 and r["p1"] == r["p2"] and r["a"] == [True], "ぽん は その場で こさ だけ"
    assert r["popMs"] >= 200


def test_slow_device_gets_fewer_grains_and_only_a_handful_of_burst():
    r = node("""
const b = boot({ calm: true }); b.R.force({ start: true }); const P = line(40);
b.frame(31.5, 31.5, 'g', P, { slow: true });
const slow = b.R.state().grains.length, drawn = b.last.n.img;
const c = boot({ calm: true }); c.R.force({ start: true }); c.frame(31.5, 31.5, 'g', P);
const full = c.R.state().grains.length, drawnFull = c.last.n.img;
b.roll('g', P, { to: 29 }); b.frame(31.5 + 87, 31.5, 'g', P.slice(29), { slow: true }); b.window.nishioGo.checkinSpot('g');
out({ slow, full, drawn, drawnFull, k: b.R.state().burst.k, max: [b.R.DRAW_MAX, b.R.DRAW_MAX_SLOW], cache: [b.R.cacheSize(), c.R.cacheSize()] });
""")
    assert r["full"] == 76 and r["slow"] == 38
    assert r["drawnFull"] == 40 and r["drawn"] == 20 and r["max"] == [40, 20], "1こまに 描く 数の 上限"
    assert r["k"] <= 6 and r["cache"] == [1, 1], "絵は 作りおき 1枚を はる だけ"


def test_only_grains_on_screen_are_drawn():
    r = node("""
const b = boot({ calm: true }); b.R.force({ start: true }); const P = line(12);
b.frame(31.5, 31.5, 'g', P, { w: 22 * 80, h: 22 * 40 });
const all = b.last.n.img;
b.frame(31.5, 31.5, 'g', P, { w: 22 * 50, h: 22 * 40 });
const narrow = b.last.n.img;
b.frame(31.5, 31.5, 'g', P, { w: 22 * 80, h: 22 * 20 });
const offY = b.last.n.img;
out({ all, narrow, offY, text: b.last.n.text, bal: b.last.n.save === b.last.n.restore });
""")
    assert r["all"] == 20 and 0 < r["narrow"] < 20 and r["offY"] == 0 and r["text"] == 0 and r["bal"] is True


def test_no_grain_is_drawn_under_the_tap_demo_hand_with_the_coordinates_the_engine_passes():
    """手本の 指先は 画面の 点（CSS px。tileClient）。エンジンの 本物の 式（tileClient・地図の ox／oy・frame へ わたす demo）で 作って わたす。"""
    pix = PIX.read_text(encoding="utf-8")
    tile_client = pix[pix.index("function tileClient(tx, ty) {"):pix.index("\nfunction tiltAsk(")]
    calls = [l for l in pix.splitlines() if "window.nsgCityRoll.frame(ctx, {" in l]
    assert len(calls) == 1, "エンジンが 部品を 呼ぶ"
    call = calls[0]
    demo = re.search(r"demo: (.*?) \}\);", call).group(1)
    oxy = "const ox = Math.round(w / 2 - cam.x * T) + shk, oy = Math.round(cy - cam.y * T);"
    assert oxy in pix
    r = node(f"""
const run = (dpr, cssW, cssH, top, T, aheadCells, demoOn) => {{
  const b = boot({{ calm: true }}); b.R.force({{ start: true }}); const P = line(14);
  const cv = {{ width: cssW * dpr, height: cssH * dpr, getBoundingClientRect: () => ({{ left: 0, top, width: cssW, height: cssH, right: cssW, bottom: top + cssH }}) }};
  const cam = {{ x: 31.5, y: 31.5 }}, fieldCy = Math.round(cssH * dpr * 0.45), window = {{ devicePixelRatio: dpr }}, fieldT = () => T, camTile = () => cam;
  {tile_client}
  const w = cv.width, cy = fieldCy, shk = 0;
  {oxy}
  const q = tileClient((10 + aheadCells) * 3 + 1, 10 * 3 + 1);   // 手本は 道すじの aheadCells マス先の まん中（tapDemoSpot と 同じ よび方）
  const tapDemo = {{ el: {{ hidden: !demoOn }}, sp: {{ x: q.x, y: q.y }} }};
  const d = {demo};
  b.frame(31.5, 31.5, 'g', P, {{ ox, oy, T, w, h: cv.height, dpr, demo: d }});
  const k = cv.width / cssW, gw = b.R.ART[0].length * Math.max(1, Math.round(T / 12)), gh = b.R.ART.length * Math.max(1, Math.round(T / 12));
  const pts = b.last.imgs.map(m => [(m[0] + gw / 2) / k, top + (m[1] + gh / 2) / k]);   // 描いた つぶの まん中（画面の 点）
  const near = pts.filter(p => Math.abs(p[0] - q.x) <= b.R.DEMO_PX && Math.abs(p[1] - q.y) <= b.R.DEMO_PY).length;
  return {{ n: pts.length, near, minPx: Math.round(Math.min(...pts.map(p => Math.hypot(p[0] - q.x, p[1] - q.y)))), hand: [Math.round(q.x), Math.round(q.y)], d: d ? Object.keys(d) : null }};
}};
out({{ a: run(2, 390, 600, 56, 44, 3, true), aOff: run(2, 390, 600, 56, 44, 3, false), b: run(3, 390, 700, 0, 60, 4, true), c: run(2, 844, 300, 40, 40, 3, true), px: [run(2, 390, 600, 56, 44, 3, true).n] }});
""")
    for k in ("a", "b", "c"):
        assert r[k]["near"] == 0, (k, r[k])
        assert r[k]["n"] > 0, (k, r[k])
    assert r["aOff"]["near"] > 0 and r["aOff"]["n"] > r["a"]["n"], "手本が 出て いない ときは かくさない（同じ 所に つぶが ある）"
    assert r["a"]["d"] == ["x", "y", "rect", "cw"] and r["aOff"]["d"] is None


def test_hidden_page_sweeps_nothing_starts_nothing_and_clears_effects():
    r = node("""
const b = boot({ calm: true }); b.R.force({ start: true }); const P = line(12);
b.frame(31.5, 31.5, 'g', P); b.frame(34.5, 31.5, 'g', P);
const pops0 = b.R.state().pops, got0 = b.R.state().n.got;
b.document.hidden = true; b.fire('visibilitychange');
const k = b.frame(43.5, 31.5, 'g', P.slice(4)), s1 = b.R.state();
b.window.nishioGo.checkinSpot('g');
const s2 = b.R.state();
b.document.hidden = false;
const d = b.R.over(mkctx(), 0, 0, 22, 2, b.clk.t);
out({ pops0, got0, k, pops1: s1.pops, got1: s1.n.got, burst: s2.burst, d, osc: b.audio.osc.length });
""")
    assert r["pops0"] == 2 and r["got0"] == 2 and r["k"] == 0 and r["pops1"] == 0 and r["got1"] == 2
    assert r["burst"] is None and r["d"] == 0 and r["osc"] == 0


def test_frame_survives_broken_input_and_a_broken_canvas():
    r = node("""
const b = boot(); b.R.force({ start: true }); const P = line(8);
const bad = { fillRect() { throw new Error('x'); }, drawImage() { throw new Error('x'); }, save() {}, restore() { throw new Error('y'); }, globalAlpha: 1 };
const a = [b.R.frame(null, null), b.R.frame(bad, { x: NaN, y: 1, T: 22 }), b.frame(31.5, 31.5, 'g', P, { ctx: bad }), b.frame(31.5, 31.5, 'g', P, { T: 0 }), b.R.over(bad, 0, 0, 22, 2, 1), b.R.over(null)];
const n1 = b.R.state().grains.length;
const c = [b.frame(31.5, 31.5, '', P), b.frame(31.5, 31.5, 'g', null), b.frame(31.5, 31.5, 'g', 'x'), b.frame(31.5, 31.5, 7, [[1, 2]])];   // 行き先・道すじが 読めない こま：前の ならびの まま
b.window.nishioGo.checkinSpot = null;
out({ a, c, n1, n: b.R.state().grains.length });
""")
    assert r["a"] == [0] * 6 and r["n1"] == r["n"] == 12 and r["c"] == [12] * 4


# ---------- どの ページで 動くか・保存・音 ----------
@pytest.mark.parametrize("ed", ["null", "'nishio'", "'gamagori'", "'takahama'", "'kota'"])
def test_does_nothing_outside_the_three_cities(ed):
    r = node(f"""
const b = boot({{ ed: {ed} }}); b.R.force({{ start: true }});
const f0 = b.window.nishioGo.checkinSpot, P = line(10);
const k = b.frame(31.5, 31.5, 'g', P); b.touch(); b.frame(40, 31.5, 'g', P);
out({{ ed: b.R.state().ed, k, same: b.window.nishioGo.checkinSpot === f0, n: b.R.state().grains.length, draws: b.last.n.rect + b.last.n.img, lis: Object.keys(b.lis).length + Object.keys(b.wlis).length, osc: b.audio.osc.length, asked: b.audio.asked,
  a: b.R.arrived('g', false), o: b.R.over(mkctx(), 0, 0, 22, 2, 1), store: b.store.get + b.store.set }});
""")
    assert r == {"ed": "", "k": 0, "same": True, "n": 0, "draws": 0, "lis": 0, "osc": 0, "asked": 0, "a": None, "o": 0, "store": 0}


@pytest.mark.parametrize("ls", ["throw", "bad", "none"])
def test_storage_missing_or_broken_never_stops_play_and_nothing_is_saved(ls):
    r = node(f"""
const b = boot({{ ls: '{ls}', calm: true }}); b.R.force({{ start: true }}); b.touch(); const P = line(10);
b.frame(31.5, 31.5, 'g', P); b.roll('g', P, {{ to: 7 }}); const ok = b.window.nishioGo.checkinSpot('g');
out({{ ok, got: b.R.state().n.got, burst: !!b.R.state().burst, set: b.store.set }});
""")
    assert r["ok"] is True and r["got"] == 14 and r["burst"] is True and r["set"] == 0


def test_module_source_keeps_no_storage_no_timer_no_network_no_dom_and_no_permission():
    src = SRC.read_text(encoding="utf-8")
    for word in ("setItem", "sessionStorage", "setTimeout", "setInterval", "requestAnimationFrame", "fetch(", "XMLHttpRequest", "new Image", "appendChild", "innerHTML", "fillText", "requestPermission",
                 "new AudioContext", "webkitAudioContext", ".resume(", "devicemotion", "deviceorientation", "vibrate"):
        assert word not in src, word
    assert src.count("createElement(") == 1 and "createElement('canvas')" in src   # 作りおきの 絵の 入れ物 だけ


def test_pop_sound_borrows_the_running_outlet_and_is_tiny():
    r = node("""
const b = boot({ calm: true }); b.R.force({ start: true }); const P = line(14);
b.frame(31.5, 31.5, 'g', P); b.frame(34.5, 31.5, 'g', P);
const before = b.audio.osc.length, asked0 = b.audio.asked;       // さわる 前
b.touch(); b.roll('g', P, { to: 8, from: 1 });
const o = b.audio.osc, g = b.audio.gains;
out({ before, asked0, n: o.length, made: b.audio.made, resumed: b.audio.resumed, peak: Math.max(...g.map(x => x.peak)), len: Math.max(...o.map(x => x.t1 - x.t0)), up: o.slice(0, 5).map(x => Math.round(x.f)),
  gap: Math.min(...o.slice(1).map((x, i) => x.t0 - o[i].t0)), blips: b.R.state().n.blips, got: b.R.state().n.got, B: b.R.BLIP });
""")
    assert r["before"] == 0 and r["asked0"] == 0
    assert 0 < r["n"] == r["blips"] <= r["got"] and r["made"] == 0 and r["resumed"] == 0
    assert r["peak"] <= 0.03 and r["len"] <= 0.07 and r["gap"] >= 0.055
    assert r["up"] == sorted(r["up"]) and r["up"][0] < r["up"][-1], "つづけて ひろうと 1つずつ 上がる"
    assert r["B"]["peak"] < 0.04 and r["B"]["airPeak"] < 0.04   # 着いた 音（0.04〜0.05）より 小さい


@pytest.mark.parametrize("opt, why", [("mute: true", "🔇"), ("bgm: false", "BGM が 止まって いる"), ("bgm: 'none'", "BGM の 部品が 無い"), ("state: 'suspended'", "音の 出口が 止まって いる")])
def test_pop_sound_stays_silent_when_it_should(opt, why):
    r = node(f"""
const b = boot({{ calm: true, {opt} }}); b.R.force({{ start: true }}); b.touch(); const P = line(10);
b.frame(31.5, 31.5, 'g', P); b.roll('g', P, {{ to: 7 }});
out({{ osc: b.audio.osc.length, got: b.R.state().n.got, made: b.audio.made, resumed: b.audio.resumed }});
""")
    assert r["osc"] == 0 and r["got"] > 0 and r["made"] == 0 and r["resumed"] == 0, why


def test_pop_sound_yields_to_the_arrival_motif_and_other_sounds():
    r = node("""
const P = line(14);
const b = boot({ calm: true }); b.R.force({ start: true }); b.touch();
let st = { live: 2, otherUntil: 0 };
b.window.nsgCitySound = { state: () => st };
b.frame(31.5, 31.5, 'g', P); b.roll('g', P, { to: 3 });
const live = b.audio.osc.length;
st = { live: 0, otherUntil: b.clk.t + 1e6 }; b.roll('g', P, { to: 6, from: 3 });
const other = b.audio.osc.length;
st = { live: 0, otherUntil: 0 }; b.roll('g', P, { to: 8, from: 6 });
const free = b.audio.osc.length;
b.window.nishioGo.checkinSpot('side-goal');          // ほかの 名所に 着いた：1.5秒は 鳴らさない
b.frame(31.5 + 24, 31.5, 'g', P.slice(8)); b.frame(31.5 + 27, 31.5, 'g', P.slice(9));
const quiet = b.audio.osc.length - free, got = b.R.state().n.got;
b.clk.t += 1600; b.frame(31.5 + 30, 31.5, 'g', P.slice(10));
out({ live, other, free, quiet, got, after: b.audio.osc.length - free, q: b.R.QUIET_MS });
""")
    assert r["live"] == 0 and r["other"] == 0 and r["free"] > 0
    assert r["quiet"] == 0 and r["after"] >= 1 and r["q"] >= 900   # 着いた 音（0.9秒 まで）より 長く 待つ


# ---------- ページ・エンジンの つなぎ ----------
@pytest.mark.parametrize("city", CITIES)
def test_city_pages_load_the_module_right_after_the_trail_module(city):
    html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
    assert html.count('src="nishio-go/city-roll.js"') == 1
    assert '<script defer src="nishio-go/city-trail.js"></script>\n<script defer src="nishio-go/city-roll.js"></script>\n' in html
    assert html.index("nishio-go/city-roll.js") < html.index("nishio-go/min/pixel.js")


@pytest.mark.parametrize("pg", ["nishio-go.html", "gamagori-go.html", "takahama-go.html", "kota-go.html"])
def test_nishio_and_town_pages_do_not_load_it(pg):
    assert "city-roll.js" not in (ROOT / pg).read_text(encoding="utf-8")


def test_engine_calls_the_module_only_in_city_editions_and_served_copy_matches():
    pix, mn = PIX.read_text(encoding="utf-8"), (ROOT / "nishio-go/min/pixel.js").read_text(encoding="utf-8")
    calls = [l for l in pix.splitlines() if "nsgCityRoll." in l]
    assert len(calls) == 2
    for l in calls:
        assert l.strip().startswith("if (!rec && typeof window !== 'undefined' && window.nsgCityRoll && typeof cityRollEd === 'function' && cityRollEd()) window.nsgCityRoll."), l[:120]
    assert "nsgCityRoll.frame(ctx, {" in calls[0] and "nsgCityRoll.over(ctx, ox, oy, T, dpr, now)" in calls[1]
    for word in ("nsgCityRoll.frame(", "nsgCityRoll.over(", "cityRollCapAt", "cityRollHop", "cityRollBounce", "cityRollPad", "cityRollShakeHold", "cityRollLand", "cityRollTiltBack", "CITY_ROLL_EDS", "rolltest=1"):
        assert word in mn, word
    # 傾きの 許可の 所・ゆする の 見分け方は さわって いない（新しく 聞かない）
    assert pix.count("requestPermission") == (ROOT / "nishio-go/min/pixel.js").read_text(encoding="utf-8").count("requestPermission")
    assert "DeviceMotionEvent.requestPermission()" not in pix and "if (strength < 12) return;" in pix and "now - riceTouch.shakeAt < 1500" in pix
    block = pix[pix.index("const CITY_ROLL ="):pix.index("function tiltCurve(")]
    assert "requestPermission" not in block and "devicemotion" not in block and "localStorage" not in block


# ---------- エンジン：転がりの 関数を 本物の ファイルから 切りだして 動かす ----------
ENGINE = r"""
const fs = require('fs'), vm = require('vm');
const PIX = fs.readFileSync('nishio-go/pixel.js', 'utf8');
const cut = (a, b) => { const i = PIX.indexOf(a); if (i < 0) throw new Error('無い：' + a); const j = PIX.indexOf(b, i + a.length); if (j < 0) throw new Error('無い：' + b); return PIX.slice(i, j); };
const lineOf = a => cut(a, '\n');
const has = a => PIX.includes(a);
// tiltBrake：あとから 入った 切り返しの 式（あれば いっしょに 動かす）
const CODE = [lineOf('const CITY_EDS = new Set('), lineOf('function cityEd() {'), lineOf('let mzHitStop = 0;'), lineOf('const MZ_HIT_STOP = 5'), lineOf('const ROLL_ACC = 7'), lineOf('const ROLL_CRR = 0.9'), lineOf('const MZ_TUBE = 0.45'), lineOf('const MZ_SOFT_K = 300'), lineOf('const MZ_SPRING_MS'),
  lineOf('const MZ_PAD_N = 5'), lineOf('const mzPad = {'),
  has('const CITY_ROLL =') ? cut('const CITY_ROLL =', 'function tiltCurve(') : '',
  cut('function ricePlayHop() {', '\nfunction riceTouchNear'),
  has('function tiltBrake(') ? cut('function tiltBrake(', 'function rollStep(dt) {') : '',
  cut('function mzPadTick(ax, ay) {', '\nfunction drawMzPads'), cut('function drawMzPads(', '\n}\n') + '\n}', cut('function rollStep(dt) {', '\nlet hedgeScrapeT'),
  // 直す 前の エンジン（まちの 版の 名前が 無い）でも 止まらずに、動きの 確かめで 落ちる ように：無い 名前は「これまで の 動き」と 同じ 値に する
  'return { rollStep, mzPadTick, ricePlayHop, drawMzPads, cityEd, mzPad, get mzHitStop() { return mzHitStop; }, ROLL_MAX, MZ_PAD_V, MZ_HIT_STOP, MZ_TUBE, MZ_SOFT_MAX, MZ_K: 3, CITY: typeof CITY_ROLL === "object" ? CITY_ROLL : {}, cityRoll: typeof cityRoll === "object" ? cityRoll : { padAt: -1e9, padV: 0, hitAt: -1e9, hopAt: -1e9, tilt: [], hops: 0, pads: 0, hits: 0, cuts: 0 }, capAt: typeof cityRollCapAt === "function" ? cityRollCapAt : (t, st, C, max) => max, hold: typeof cityRollShakeHold === "function" ? cityRollShakeHold : () => false, land: typeof cityRollLand === "function" ? cityRollLand : v => v, note: typeof cityRollTiltNote === "function" ? cityRollTiltNote : () => {}, back: typeof cityRollTiltBack === "function" ? cityRollTiltBack : () => {}, test: () => window.nsgCityRollTest };'].join('\n');
const MISSING = ['CITY_ROLL', 'cityRoll', 'CITY_ROLL_EDS', 'cityRollEd', 'cityRollOn', 'cityRollCapAt', 'cityRollCap', 'cityRollPad', 'cityRollBounce', 'cityRollHop', 'cityRollHopV', 'cityRollLand', 'cityRollShakeHold', 'cityRollTiltNote', 'cityRollTiltBack'];
// まっすぐな 通路の まね：道すじは y＝1.5 の 線（x＝0 〜 END）。END の 先は 行き止まり。パネルは PAD の マス（右向き）
// opt.ed：版の 名前（NSG_EDITION.id。null＝西尾の 地図だけ）。opt.city === false は 西尾（'shop'）。cityEd は エンジンの 本物（CITY_EDS：町の 版も 入る）
function world(opt) {
  opt = opt || {};
  const ed = opt.ed !== undefined ? opt.ed : opt.city === false ? 'shop' : 'okazaki';
  const END = opt.end === undefined ? 60 : opt.end, clk = { t: 5000 }, sandbox = vm.createContext({ console, Math, Number, Object, Array, JSON, Set, Map, Infinity, NaN, isFinite });
  vm.runInContext(fs.readFileSync('nishio-go/rollsync.js', 'utf8'), Object.assign(sandbox, { window: sandbox, self: sandbox, globalThis: sandbox }));
  const RS = sandbox.nishioRollSync;
  const w = { clk, END, keys: {}, hits: [], says: [], floats: [], sent: [], boings: 0,
    rp: { x: opt.x === undefined ? 1.5 : opt.x, y: 1.5, vx: 0, vy: 0, sent: { x: opt.x === undefined ? 1.5 : opt.x, y: 1.5 }, tile: '', bump: 0 },
    roll: { h: 0, hv: 0, dust: [], happyT: 0, sq: 0, shake: 0, kind: 'roll' }, tiltG: { x: 0, y: 0, t: 0 }, rk: { up: 0, down: 0, left: 0, right: 0 }, tapS: { goal: null }, riceTouch: { shakeAt: -Infinity },
    mzSoft: { on: false, x: 0, y: 0, ux: 0, uy: 0, pen: 0, vin: 0, dv: 0, boings: 0 }, mzSpring: { until: 0, boosts: 0 }, mzRt: { run: { dots: 0, pads: 0, combo: 0 } }, combo: { n: 0, quietT: 0 }, riceBub: { at: -1e9 }, npcBump: { id: '', met: new Set() },
    MZ_K: 3, KP: {}, G: { demo: true, notePlayInput() {}, moveTo(a, b) { w.sent.push([a, b]); } }, WX_ROLL: {}, C: { A: 1, L: 2 }, MZ_DIRS: [[1, 0], [-1, 0], [0, 1], [0, -1]], MZ_BITS: { ike: ['1', '2'] }, TILE_M: 8, facing: 'right', dirty: false, hedgeScrapeT: 0, npcSend: null, rollOn: true,
    calmMotion: !!opt.calm,
    mazeOn: () => true, performance: { now: () => clk.t }, navigator: {},
    window: Object.assign({ nishioRollSync: RS, matchMedia: () => ({ matches: false }) }, ed ? { NSG_EDITION: { id: ed } } : {}, opt.win || {}), document: { hidden: false, body: { classList: { contains: () => false } }, addEventListener(k, f) { w.keys[k] = f; } },
    localStorage: { getItem: () => (opt.fresh ? null : '1'), setItem() {} },
    fills: [], ctx: { set fillStyle(v) { w.fills.push(v); }, get fillStyle() { return w.fills[w.fills.length - 1]; }, fillRect() {} }, MZ_R: 32, MZ_PAD_D: [[1, 0], [0, 1], [-1, 0], [0, -1]], mzArea: () => ({ x0: 0, y0: 0 }), mzPadSet: () => [[0, 0]], mzOn: (x, y) => [x, y],
    targetTile: () => ({ x: w.rp.sent.x, y: w.rp.sent.y }), tapWalkTilt: () => 1, toLatLng: (x, y) => ({ lat: y, lng: x }),
    slopeAt: () => ({ x: 0, y: 0 }), groundAt: () => ({ crr: 1, drag: 1 }), heightAt: () => null, wxKind: () => 'fine', rollAreaAt: () => '', codeAt: () => 0,
    mzNear: (x, y) => { const qx = Math.max(-200, Math.min(END, x)); return { d: Math.hypot(x - qx, y - 1.5), x: qx, y: 1.5 }; },
    mzPadAt: (cx, cy) => (opt.pad !== undefined && cx === opt.pad && cy === 0 ? 0 : -1),
    bumpFx: (v, h) => { w.hits.push(+v.toFixed(3)); }, riceSay: t => { w.says.push(t); }, floatText: t => { w.floats.push(t); }, boingSound: () => { w.boings++; },
    ricePlayReady: () => true };
  for (const k of MISSING) if (!(k in w)) w[k] = undefined;
  const noop = () => undefined;
  for (const k of ['mzDentStep', 'sightBusy', 'mapCovered', 'npcSendOff', 'idleTouch', 'idleRollForce', 'holdRollForce', 'mzOpen', 'mzStyle', 'padSound', 'comboStep', 'comboEnd', 'mzSpringChain', 'mzNpcNear', 'npcMetSync', 'npcAt', 'sightCheck', 'critterStep', 'clackSound', 'kotoSound', 'walkGlideJump', 'hedgeSound', 'npcGreet']) if (!(k in w)) w[k] = noop;
  const known = new Set(Object.keys(w).concat(['undefined']));
  const env = new Proxy(w, { has: () => true, get(t, k) { if (k === Symbol.unscopables) return undefined; if (k in t) return t[k]; if (k in globalThis) return globalThis[k]; throw new ReferenceError('まね に 無い 名前：' + String(k)); }, set(t, k, v) { t[k] = v; return true; } });
  const E = new Function('__env', 'with (__env) {' + CODE + '\n}')(env);
  w.E = E;
  // 1こま ぶん（エンジンの frame と 同じ：止め の 間は 進めない・1/120秒 ずつ）
  w.step = (sec, each) => { for (let t = 0; t < sec - 1e-9; t += 1 / 120) { clk.t += 1000 / 120; if (clk.t >= E.mzHitStop) E.rollStep(1 / 120); if (w.roll.h > 0) { w.roll.hv -= 22 * (w.KP.grav || 1) / 120; w.roll.h += w.roll.hv / 120; if (w.roll.h <= 0) { w.roll.h = 0; w.roll.hv = 0; } } if (each) each(t + 1 / 120); } };
  w.speed = () => Math.hypot(w.rp.vx, w.rp.vy);
  return w;
}
const out = v => console.log(JSON.stringify(v));
"""


def engine(script):
    return node(script, ENGINE)


def test_boost_pad_carries_for_about_a_second_then_eases_back():
    r = engine("""
const run = (o, tilt) => { const w = world(Object.assign({ pad: 3 }, o)); w.tiltG.x = tilt; const sp = [], t5 = [];
  w.step(6, t => { sp.push(w.speed()); });
  const i0 = sp.findIndex(v => v > 4.3), over = sp.filter(v => v > 4.21).length / 120, peak = Math.max(...sp);
  const at = s => (i0 < 0 ? null : +sp[i0 + Math.round(s * 120)].toFixed(2));
  return { hit: w.E.mzPad.hits, peak: +peak.toFixed(2), over: +over.toFixed(2), next: at(1 / 120), at10: at(1), at17: at(1.7), at23: at(2.3), end: +sp[sp.length - 1].toFixed(2), x: +w.rp.x.toFixed(1) }; };
out({ push: run({}, 1), coast: run({ x: 8.2 }, 0), max: world().E.ROLL_MAX, padV: world().E.MZ_PAD_V, C: world().E.CITY,
  coastCity: (() => { const w = world({ pad: 3, x: 8 }); w.tiltG.x = 1; w.step(0.4); w.tiltG.x = 0; const sp = []; w.step(3, () => sp.push(w.speed())); return { peak: +Math.max(...sp).toFixed(2), over: +(sp.filter(v => v > 4.21).length / 120).toFixed(2) }; })() });
""")
    p = r["push"]
    assert r["max"] == 4.2 and r["padV"] == 7.5
    assert p["hit"] == 1 and p["peak"] == 7.5, p
    assert p["next"] > 7 and p["at10"] == 7.5, "のった 次の 刻みで 4.2 に 切られない・押しつづける 間は 1.2秒 つづく"
    assert 4.2 < p["at17"] < 7.5, "その あと 1秒 かけて ゆるむ"
    assert p["at23"] <= 4.21 and p["end"] <= 4.21 and 2.0 <= p["over"] <= 2.3, "2.2秒で ふつうの いちばん 速い 速さ（4.2）に もどる"
    c = r["coastCity"]
    assert c["peak"] == 7.5 and 0.8 <= c["over"] <= 1.6, "傾けて いなくても いきおいは つづく（ころがり抵抗で 1秒 ほどで もどる）"
    assert r["C"]["padEase"] == 1000 and r["C"]["padHold"] + r["C"]["padEase"] <= 2500


def test_steering_against_the_boost_ends_it_so_a_pad_never_carries_you_far_the_wrong_way():
    """パネルの 矢印が 行きたい 向きと ちがう とき：反対へ 傾ければ いきおい は そこで おわる（遠くへ はこばれない）。"""
    r = engine("""
const run = back => { const w = world({ pad: 3, end: 40 }); w.tiltG.x = 1; let on = false, x0 = null, t = 0, far = 0, stop = null;
  w.step(8, () => { if (!on && w.speed() > 7) { on = true; x0 = w.rp.x; w.tiltG.x = back; } if (on) { t += 1 / 120; far = Math.max(far, w.rp.x - x0); if (stop === null && w.rp.vx <= 0) stop = t; } });
  return { far: +far.toFixed(2), stop: stop === null ? null : +stop.toFixed(2), cuts: w.E.cityRoll.cuts }; };
out({ back: run(-1), coast: run(0), fwd: run(1) });
""")
    assert r["back"]["cuts"] >= 1 and r["back"]["stop"] is not None and r["back"]["stop"] <= 0.75 and r["back"]["far"] <= 1.6, r
    assert r["coast"]["cuts"] == 0 and r["fwd"]["cuts"] == 0 and r["coast"]["far"] > r["back"]["far"] * 2, r


@pytest.mark.parametrize("opt, why", [("city: false", "西尾・ほかの 町"), ("calm: true", "動きを へらす 設定")])
def test_nishio_and_reduced_motion_keep_the_clamp_exactly_as_before(opt, why):
    r = engine(f"""
const w = world({{ pad: 3, {opt} }}); w.tiltG.x = 1; const sp = [];
w.step(4, () => sp.push(w.speed()));
const i = sp.findIndex(v => v > 4.3);
// びゅんパネルの 無い 通路と くらべる：パネルの あとの 1刻み（7.5 → 4.2）を のぞけば、速さの 上限は いつも 4.2
const w2 = world({{ {opt} }}); w2.tiltG.x = 1; const sp2 = []; w2.step(4, () => sp2.push(w2.speed()));
out({{ hit: w.E.mzPad.hits, n: sp.filter(v => v > 4.2000001).length, at: i < 0 ? null : +sp[i].toFixed(2), next: i < 0 ? null : +sp[i + 1].toFixed(4), top: +Math.max(...sp2).toFixed(4), stop: w.E.mzHitStop, st: w.E.cityRoll }});
""")
    assert r["hit"] == 1 and r["n"] == 1 and r["at"] == 7.5 and r["next"] == 4.2 and r["top"] == 4.2, why
    assert r["stop"] == 0 and r["st"]["pads"] == 0 and r["st"]["padAt"] < 0, why


def test_ordinary_tilt_top_speed_is_unchanged_in_city_editions():
    r = engine("""
const run = city => { const w = world({ city }); w.tiltG.x = 1; const xs = []; w.step(5, () => xs.push(+w.rp.x.toFixed(6), +w.rp.vx.toFixed(6))); return xs; };
const a = run(true), b = run(false);
out({ same: JSON.stringify(a) === JSON.stringify(b), top: Math.max(...a.filter((_, i) => i % 2)), n: a.length });
""")
    assert r["same"] is True and r["top"] == 4.2 and r["n"] == 1200, "パネルに のらない 転がりは、まちの 版でも 西尾と 1刻み ごとに 同じ"


def test_no_tunnelling_at_boosted_speed_and_a_strong_hit_stops_and_bounces_big():
    r = engine("""
const END = 3 * 7 + 1.5;   // パネルの マス（3）の 先に まっすぐ 4マス：道すじは 7マスめの まん中で 行き止まり
const run = (o) => { const w = world(Object.assign({ pad: 3, end: END }, o)); w.tiltG.x = 1; let maxX = -1e9, stopAt = 0, back = 0, stops = 0, maxH = 0;
  w.step(7, () => { maxX = Math.max(maxX, w.rp.x); if (w.E.mzHitStop > stopAt) { stopAt = w.E.mzHitStop; stops++; } back = Math.min(back, w.rp.vx); maxH = Math.max(maxH, w.roll.h); });
  return { maxX: +maxX.toFixed(3), over: +(maxX - END).toFixed(3), hits: w.hits, stops, back: +back.toFixed(2), maxH: +maxH.toFixed(2), said: w.says, y: +w.rp.y.toFixed(3), end: +w.rp.x.toFixed(2), st: w.E.cityRoll && w.E.cityRoll.hits }; };
const W = world();
out({ city: run({}), nishio: run({ city: false }), calm: run({ calm: true }), lim: W.E.MZ_TUBE + W.E.MZ_SOFT_MAX, sub: W.E.MZ_PAD_V / 120, tube: W.E.MZ_TUBE,
  // かべは 行き止まり だけ で なく よこ にも：ななめに 速く 入っても 筒の 外へ MZ_SOFT_MAX より 出ない
  side: (() => { const w = world({}); w.rp.vx = 5.3; w.rp.vy = 5.3; w.E.cityRoll.padAt = w.clk.t; w.E.cityRoll.padV = 7.5; let d = 0; w.step(1.5, () => { d = Math.max(d, Math.abs(w.rp.y - 1.5)); }); return +d.toFixed(3); })() });
""")
    lim = r["lim"]
    assert r["sub"] < r["tube"] / 4, "1/120秒に 進む 長さは 筒の 幅より ずっと 小さい"
    for k in ("city", "nishio", "calm"):
        assert r[k]["over"] <= lim + 1e-6 and r[k]["y"] == 1.5 and r[k]["end"] < 22.5 + lim, (k, r[k])
    assert r["side"] <= lim + 1e-6
    c, n = r["city"], r["nishio"]
    assert c["hits"][0] > 5 and c["stops"] >= 1 and "いたっ" in c["said"], "びゅんの いきおいで 行き止まりに 当たると 強い 当たり（止め）に とどく"
    assert c["back"] <= -4.6 and c["back"] <= -0.8 * c["hits"][0] and c["maxH"] > 0.15 and c["st"] >= 1, "大きく はね返る（当たった 速さの 8わり 以上）"
    assert n["hits"][0] <= 4.2 and n["stops"] == 0 and n["back"] > -3.3 and n["maxH"] < 0.1 and "いたっ" not in n["said"], "西尾は 今まで どおり"
    assert r["calm"]["stops"] == 0 and r["calm"]["hits"][0] <= 4.2 and r["calm"]["back"] > -3.3, "動きを へらす 設定：止め なし・今まで どおり"


def test_arrival_check_cannot_be_skipped_at_boosted_speed():
    pix = PIX.read_text(encoding="utf-8")
    tick = pix[pix.index("function mzArriveTick(now) {"):pix.index("function mzArriveTick(now) {") + 1200]
    m = re.search(r"if \(now - mzArrive\.t < (\d+)\) return;", tick)
    assert m, "着いた か を 見る 間隔"
    r = engine("const W = world(); out({ v: W.E.MZ_PAD_V, K: W.E.MZ_K, cap: Math.max(...Array.from({ length: 400 }, (_, i) => W.E.capAt(i * 5, { padAt: 0, padV: W.E.MZ_PAD_V, hitAt: 0, hitV: W.E.MZ_PAD_V, hopAt: 0 }, W.E.CITY, W.E.ROLL_MAX))) });")
    assert r["cap"] == r["v"] == 7.5, "どの 足しを 重ねても びゅんパネルの 速さ（7.5）を こえない"
    # めいろの 1マス（3マス ぶん）を 通りぬける 時間 ＞ 着いた か を 見る 間隔：道すじの おわりの マスに いる 間に かならず 1回は 見る
    assert r["K"] / r["cap"] * 1000 > int(m.group(1)) + 34
    assert "const MZ_K = 3," in pix and "far > 0.45 || (far > 0.05 && nowMs - (rp.sentAt || 0) > 250)" in pix


def test_speed_cap_function_is_bounded_and_decays():
    r = engine("""
const W = world(), C = W.E.CITY, M = W.E.ROLL_MAX, f = (t, st) => W.E.capAt(t, Object.assign({ padAt: -1e9, padV: 0, hitAt: -1e9, hitV: 0, hopAt: -1e9 }, st), C, M);
const pad = [0, 600, 1200, 1450, 1700, 1950, 2199, 2200, 5000].map(t => +f(t, { padAt: 0, padV: 7.5 }).toFixed(3));
out({ idle: f(0, {}), pad, before: f(-5, { padAt: 0, padV: 7.5 }), hop: [0, 200, 449, 450].map(t => +f(t, { hopAt: 0 }).toFixed(3)), hit: [0, 250, 500].map(t => +f(t, { hitAt: 0, hitV: 7.5 }).toFixed(3)), weak: f(10, { hitAt: 0, hitV: 4.5 }), slowPad: f(10, { padAt: 0, padV: 3 }) });
""")
    assert r["idle"] == 4.2 and r["before"] == 4.2 and r["weak"] == 4.2 and r["slowPad"] == 4.2
    assert r["pad"][0] == r["pad"][2] == 7.5 and r["pad"][-2] == r["pad"][-1] == 4.2
    assert r["pad"] == sorted(r["pad"], reverse=True) and r["pad"][4] > 6.5
    assert r["hop"][0] == 4.9 and r["hop"][-1] == 4.2 and r["hop"] == sorted(r["hop"], reverse=True)
    assert r["hit"][0] == 6.375 and r["hit"][0] > r["hit"][1] > r["hit"][-1] == 4.2


def test_hop_is_a_real_jump_in_city_editions_and_stays_on_the_ground_track():
    r = engine("""
const hop = (o, pre) => { const w = world(o); if (pre) pre(w); w.tiltG.x = 1; w.step(1.5); const x0 = w.rp.x, v0 = w.speed(), y0 = w.rp.y; w.E.ricePlayHop(); const hv = w.roll.hv, v1 = w.speed(), x1 = w.rp.x;
  let air = 0, top = 0, maxV = 0; w.step(1, () => { if (w.roll.h > 0) air += 1 / 120; top = Math.max(top, w.roll.h); maxV = Math.max(maxV, w.speed()); });
  return { hv: +hv.toFixed(2), air: +air.toFixed(2), top: +top.toFixed(2), dv: +(v1 - v0).toFixed(2), jump: +(x1 - x0).toFixed(3), y: +w.rp.y.toFixed(3), maxV: +maxV.toFixed(2), happy: w.roll.happyT, hops: w.E.cityRoll.hops, dirty: w.dirty }; };
const twice = (() => { const w = world(); w.tiltG.x = 1; w.step(1); w.E.ricePlayHop(); w.step(0.1); const hv = w.roll.hv, v = w.speed(); w.E.ricePlayHop(); return { same: w.roll.hv === hv && w.speed() === v, hops: w.E.cityRoll.hops }; })();
const still = (() => { const w = world(); w.step(0.2); w.E.ricePlayHop(); const v = [w.rp.vx, w.rp.vy]; w.step(1); return { v, moved: +(w.rp.x - 1.5).toFixed(2) }; })();
const wall = (() => { const w = world({ end: 4 }); w.rp.x = 4.3; w.rp.sent = { x: 4.3, y: 1.5 }; w.tiltG.x = 1; w.step(0.5); let mx = 0; for (let i = 0; i < 6; i++) { w.E.ricePlayHop(); w.step(0.6, () => { mx = Math.max(mx, w.rp.x); }); } return +(mx - 4).toFixed(3); })();
const wallHits = (() => { const w = world({ end: 8 }); w.tiltG.x = 1; w.step(1.4); for (let i = 0; i < 4; i++) { w.E.ricePlayHop(); w.step(0.7); } return w.E.cityRoll.hits; })();
const W = world();
out({ wallHits, hitStop: W.E.MZ_HIT_STOP, city: hop({}), walk: hop({}, w => { w.tapS.goal = [1, 1]; }), nishio: hop({ city: false }), calm: hop({ calm: true }), twice, still, wall, lim: W.E.MZ_TUBE + W.E.MZ_SOFT_MAX, C: W.E.CITY });
""")
    c = r["city"]
    assert c["hv"] == 4.4 and 0.36 <= c["air"] <= 0.44 and 0.3 <= c["top"] <= 0.6, "0.4秒 ほど うかぶ"
    assert 0 < c["dv"] <= 1.2 + 1e-9 and c["jump"] == 0 and c["y"] == 1.5 and c["maxV"] < r["hitStop"], "進む 向きへ 少し 押す だけ（その場で とびこえない・ジャンプ だけ では 強い 当たり の 速さ に ならない）"
    assert r["wallHits"] == 0, "いちばん 速い 速さ から とんで 壁に 当たっても 強い 当たり（止まる・大きな はね返り）に ならない"
    assert r["walk"]["dv"] == 0 and r["walk"]["hv"] == 4.4, "タップで 歩いて いる 間は 押さない"
    for k in ("nishio", "calm"):
        assert r[k]["dv"] == 0 and r[k]["hops"] == 0 and r[k]["happy"] >= 1.2 and r[k]["maxV"] <= 4.2, k
    assert r["nishio"]["hv"] == 1.8 and r["nishio"]["air"] < 0.2, "西尾は 今まで どおり の ちょこん（見た目 だけ）"
    assert r["calm"]["hv"] == 0 and r["calm"]["air"] == 0, "動きを へらす 設定：今まで どおり とばない"
    assert r["twice"] == {"same": True, "hops": 1}, "空中で もう 1回 は とばない"
    assert r["still"]["v"] == [0, 0] and r["still"]["moved"] == 0, "止まって とんだ ときは 押さない（その場で とぶ）"
    assert r["wall"] <= r["lim"] + 1e-6, "行き止まりで 何回 とんでも 壁は こえない"


def test_space_key_hops_only_in_city_editions_and_not_on_buttons():
    r = engine("""
const press = (o, ev) => { const w = world(o); const f = w.keys.keydown; let prevented = 0; if (!f) return { has: false };
  f(Object.assign({ code: 'Space', repeat: false, target: { closest: () => null }, preventDefault() { prevented++; } }, ev || {})); return { has: true, hv: +w.roll.hv.toFixed(2), prevented }; };
out({ city: press({}), anjo: press({ ed: 'anjo' }), hekinan: press({ ed: 'hekinan' }), nishio: press({ city: false }), map: press({ ed: null }), gamagori: press({ ed: 'gamagori' }), takahama: press({ ed: 'takahama' }), kota: press({ ed: 'kota' }),
  calm: press({ calm: true }), rep: press({}, { repeat: true }), btn: press({}, { target: { closest: s => (/button/.test(s) ? {} : null) } }), other: press({}, { code: 'KeyA' }), ctrl: press({}, { ctrlKey: true }) });
""")
    for k in ("city", "anjo", "hekinan"):
        assert r[k] == {"has": True, "hv": 4.4, "prevented": 1}, k
    for k in ("nishio", "map", "gamagori", "takahama", "kota", "calm", "rep", "btn", "other", "ctrl"):
        assert r[k] == {"has": True, "hv": 0, "prevented": 0}, k


def test_tilt_is_held_for_a_quarter_second_after_a_shake_only_in_city_editions():
    r = engine("""
const at = (o, dt) => { const w = world(o); w.riceTouch.shakeAt = w.clk.t - dt; return w.E.hold(w.clk.t); };
out({ city: [0, 100, 249, 250, 2000].map(d => at({}, d)), never: world().E.hold(5000), nishio: at({ city: false }, 10), calm: at({ calm: true }, 10), ms: world().E.CITY.shakeHold });
""")
    assert r["city"] == [True, True, True, False, False] and r["never"] is False and r["nishio"] is False and r["calm"] is False and r["ms"] == 250
    pix = PIX.read_text(encoding="utf-8")
    h = pix[pix.index("window.addEventListener('deviceorientation'"):pix.index("function tiltReset()")]
    assert h.count("cityRollShakeHold(") == 1 and h.index("tiltG.on = true;") < h.index("cityRollShakeHold(") < h.index("const x = tiltCurve(")
    assert "if (typeof cityRollShakeHold === 'function' && cityRollShakeHold(performance.now())) { cityRollTiltBack(performance.now(), te); tiltG.t = te; return; }" in h, "読まない 間は ゆする 前の 力へ もどす（基準は 動かさない）"
    assert h.count("cityRollTiltNote(performance.now())") == 1 and h.index("tiltG.y = y === 0 ? 0 :") < h.index("cityRollTiltNote(") < h.index("if (!G.demo && rollOn && !tiltG.walkTold")


TOWNS = ["gamagori", "takahama", "kota"]


@pytest.mark.parametrize("ed", TOWNS + ["shop", None])
def test_towns_and_nishio_roll_exactly_as_before(ed):
    """蒲郡・高浜・幸田（エンジンの cityEd() は true）と 西尾：速さの 上限・ジャンプ・スペース・びゅんパネルの 色と 字は 前と 同じ。"""
    js_ed = "null" if ed is None else f"'{ed}'"
    r = engine(f"""
const ED = {js_ed};
const pad = (() => {{ const w = world({{ ed: ED, pad: 3, fresh: true }}); w.tiltG.x = 1; const sp = []; w.step(4, () => sp.push(w.speed())); const i = sp.findIndex(v => v > 4.3);
  return {{ hit: w.E.mzPad.hits, n: sp.filter(v => v > 4.2000001).length, next: i < 0 ? null : +sp[i + 1].toFixed(4), floats: w.floats, st: w.E.cityRoll.pads || 0 }}; }})();
const hop = (() => {{ const w = world({{ ed: ED }}); w.tiltG.x = 1; w.step(1.5); const v0 = w.speed(); w.E.ricePlayHop(); return {{ hv: w.roll.hv, dv: +(w.speed() - v0).toFixed(4), hops: w.E.cityRoll.hops || 0 }}; }})();
const space = (() => {{ const w = world({{ ed: ED }}); let n = 0; w.keys.keydown && w.keys.keydown({{ code: 'Space', repeat: false, target: {{ closest: () => null }}, preventDefault() {{ n++; }} }}); return {{ hv: w.roll.hv, prevented: n }}; }})();
const cap = (() => {{ const w = world({{ ed: ED }}); w.E.cityRoll.padAt = w.clk.t; w.E.cityRoll.padV = 7.5; w.rp.vx = 7.5; w.step(1 / 120); return +w.speed().toFixed(4); }})();
const fills = (() => {{ const w = world({{ ed: ED }}); w.E.drawMzPads(0, 0, 9, 9, 0, 0, 22, 0); return w.fills.slice(0, 3); }})();
const hold = (() => {{ const w = world({{ ed: ED }}); w.riceTouch.shakeAt = w.clk.t - 10; return w.E.hold(w.clk.t); }})();
const town = (() => {{ const w = world({{ ed: ED }}); return w.E.cityEd(); }})();
out({{ pad, hop, space, cap, fills, hold, town, test: !!world({{ ed: ED, win: {{ NSG_ROLL_TEST: true }} }}).E.test() }});
""")
    assert r["town"] is (ed in TOWNS), "町の 版は エンジンの cityEd() が true（この 足しは それ に たよらない）"
    assert r["pad"]["hit"] == 1 and r["pad"]["n"] == 1 and r["pad"]["next"] == 4.2 and r["pad"]["st"] == 0, r["pad"]
    assert r["pad"]["floats"] == ["🍵 抹茶びゅん！ 矢印の 向きに のってみりん"], "はじめての 字は 前の まま"
    assert r["cap"] <= 4.2, "速さの 上限は ROLL_MAX"
    assert r["hop"] == {"hv": 1.8, "dv": 0, "hops": 0}, "ちょこん は 前の まま（見た目 だけ）"
    assert r["space"] == {"hv": 0, "prevented": 0}, "スペース では 何も しない"
    assert r["fills"][1] == "#7da83a", "パネルの 色は 抹茶色 の まま"
    assert r["hold"] is False and r["test"] is False


@pytest.mark.parametrize("ed", ["okazaki", "anjo", "hekinan"])
def test_three_cities_get_the_gold_pad_and_the_plain_first_line(ed):
    r = engine(f"""
const w = world({{ ed: '{ed}', pad: 3, fresh: true }}); w.tiltG.x = 1; w.step(4);
const d = world({{ ed: '{ed}' }}); d.E.drawMzPads(0, 0, 9, 9, 0, 0, 22, 0);
out({{ floats: w.floats, pads: w.E.cityRoll.pads, fill: d.fills[1] }});
""")
    assert r == {"floats": ["💨 びゅん！ 矢印の 向きに のってみりん"], "pads": 1, "fill": "#e9d27a"}


@pytest.mark.parametrize("grav", [0.45, 0.8, 1, 1.4])
def test_hop_height_is_the_same_for_every_roll_style_and_the_landing_is_never_heavy(grav):
    """転がり方（ふわふわ 0.45・ジャンプ名人 0.8・ふつう・どっしり 1.4）：高さは いつも 約 0.44 マス（浮いた つぶ の 0.25 を こえる）。着地は 強い ゆれ（4 より 上）に しない。"""
    r = engine(f"""
const w = world(); w.KP.grav = {grav}; w.tiltG.x = 1; w.step(1.5); w.E.ricePlayHop();
let top = 0, above = 0, imp = 0, air = 0;
w.step(1.2, () => {{ if (w.roll.h > 0) {{ air += 1 / 120; imp = Math.abs(w.roll.hv); }} top = Math.max(top, w.roll.h); if (w.roll.h > 0.25) above += 1 / 120; }});
const landed = w.E.land(imp), again = w.E.land(imp);
const n = world({{ city: false }}); n.KP.grav = {grav}; n.step(0.1); n.E.ricePlayHop(); const nh = n.roll.hv;
out({{ top: +top.toFixed(3), above: +above.toFixed(3), imp: +imp.toFixed(2), landed: +landed.toFixed(2), again: +again.toFixed(2), air: +air.toFixed(2), nh, nLand: n.E.land(5.2) }});
""")
    assert 0.42 <= r["top"] <= 0.46, r
    assert r["above"] >= 0.2, "浮いた つぶを ひろえる 長さ が ある"
    assert r["landed"] <= 4 and r["again"] == r["imp"], "この ジャンプの 着地 だけ ふつうの 強さ まで（1回 だけ）"
    assert r["nh"] == 1.8 and r["nLand"] == 5.2, "西尾の ちょこん・着地は 前の まま"


def test_heavy_landing_line_in_ricefeel_uses_the_city_hop_cap():
    pix = PIX.read_text(encoding="utf-8")
    feel = pix[pix.index("function riceFeel(dt, speed) {"):pix.index("let kotoCtx = null;")]
    assert "const imp = typeof cityRollLand === 'function' ? cityRollLand(Math.abs(roll.hv)) : Math.abs(roll.hv);" in feel
    assert "if (imp > 4) roll.shake = Math.min(1, (imp - 4) * 0.12);" in feel and "kotoSound(Math.min(1, 0.5 + imp / 10) * g.snd, imp > 5);" in feel


def test_mashing_hop_is_limited_to_once_a_second_and_cannot_hold_speed_above_roll_max():
    r = engine("""
const w = world({ end: 400 }); w.tiltG.x = 1; w.step(1.5); let over = 0, n = 0, sum = 0;
w.step(4, t => { if (Math.round(t * 120) % 12 === 0) w.E.ricePlayHop(); const v = w.speed(); if (v > 4.2001) over += 1 / 120; sum += v; n++; });
out({ hops: w.E.cityRoll.hops, over: +over.toFixed(2), mean: +(sum / n).toFixed(3), gap: w.E.CITY.hopGap === undefined ? null : w.E.CITY.hopGap });
""")
    assert r["gap"] == 1000 and 3 <= r["hops"] <= 5, r
    assert r["over"] <= 0.5 * 4 and r["mean"] < 4.55, r


def test_shake_eases_the_tilt_back_to_what_it_was_just_before_the_shake():
    r = engine("""
const run = (o, hist) => { const w = world(o); const t0 = w.clk.t;
  for (const [dt, x] of hist) { w.clk.t = t0 + dt; w.tiltG.x = x; w.tiltG.y = 0; w.E.note(w.clk.t); }
  w.riceTouch.shakeAt = t0 + 400; w.tiltG.x = -0.9;   // ゆれで くるった 値
  const xs = []; for (let i = 1; i <= 15; i++) { w.clk.t = t0 + 400 + i * 16; const te = w.clk.t; if (w.E.hold(w.clk.t)) { w.E.back(w.clk.t, te); w.tiltG.t = te; } xs.push(+w.tiltG.x.toFixed(3)); }
  return { xs, n: w.E.cityRoll.tilt.length }; };
const H = [[0, 0.5], [100, 0.5], [200, 0.5], [290, 0.5], [340, 0.7], [380, -0.4]];   // 340〜：ゆれ が 入りはじめた 値
out({ city: run({}, H), none: run({}, []), nishio: run({ city: false }, H) });
""")
    c = r["city"]["xs"]
    assert c[-1] > 0.4 and abs(c[-1] - 0.5) < 0.1, "ゆする 100ms 前の 力（0.5）へ もどる（ゆれの −0.9 の ままで 止めない）"
    assert c == sorted(c), "ゆっくり"
    assert abs(r["none"]["xs"][-1]) < 0.1, "覚えが 無ければ 0 へ"
    assert r["nishio"]["xs"] == [-0.9] * 15 and r["nishio"]["n"] == 0, "西尾：何も しない（覚え も しない）"


def test_test_hook_ships_only_in_the_three_cities_with_the_test_flag():
    r = engine("""
const hook = o => !!world(o).E.test();
out({ plain: hook({}), flag: hook({ win: { NSG_ROLL_TEST: true } }), query: hook({ win: { location: { search: '?a=1&rolltest=1' } } }), other: hook({ win: { location: { search: '?rolltest=10' } } }),
  town: hook({ ed: 'kota', win: { NSG_ROLL_TEST: true } }), nishio: hook({ city: false, win: { location: { search: '?rolltest=1' } } }) });
""")
    assert r == {"plain": False, "flag": True, "query": True, "other": False, "town": False, "nishio": False}
    tool = (ROOT / "tools/playtest-city-roll.js").read_text(encoding="utf-8")
    assert "rolltest=1" in tool


def test_route_grain_looks_different_from_the_dead_end_gold_grain_and_coins():
    r = node("""
const b = boot({ calm: true }); b.R.force({ start: true }); b.R.setCanvas(null); const P = line(8);
b.frame(31.5, 31.5, 'g', P);
const cols = [...new Set(b.last.rects.map(q => q[4]))];
out({ cols, art: b.R.ART, col: b.R.COL });
""")
    cols = set(r["cols"])
    assert "#ffc928" not in cols, "金の米つぶ（行き止まり）・旅コインの 金色 で ぬらない"
    assert r["col"]["rice"] in cols and r["col"]["rim"] in cols, "白い 米つぶに 金の ふち"
    assert len(r["art"][0]) != len(r["art"]) and all(len(row) == len(r["art"][0]) for row in r["art"]), "丸 でも 四角 でも ない 寝た 形"
    pix = PIX.read_text(encoding="utf-8")
    body = pix[pix.index("function drawMzGrains("):pix.index("function drawMzGrains(") + 600]
    assert "if (typeof cityRollEd === 'function' && cityRollEd() && !G.mzGrain) return;" in body.splitlines()[1], "3つの まち では ひろえない 行き止まりの 金の米つぶ を 描かない"


def test_engine_constants_and_pinned_lines_are_untouched():
    pix = PIX.read_text(encoding="utf-8")
    for text in (
        "const MZ_HIT_STOP = 5, MZ_HIT_STOP_MS = 45;",
        "const ROLL_ACC = 7, ROLL_MAX = 4.2, ROLL_BOUNCE = 0.25, ROLL_STICK = 0.6;",
        "const ROLL_CRR = 0.9, ROLL_LIN = 0.28, ROLL_AIR = 0.12;",
        "const MZ_PAD_N = 5, MZ_PAD_RUN = 4, MZ_PAD_V = 7.5,",
        "const WADDLE_V = 1.1, HOP_V = 4.6;",
        "  if (!calmMotion && roll.h <= 0) { roll.hv = 1.8; roll.h = 0.001; }",
        "      if (!mzSoft.on && vn > MZ_HIT_STOP && !calmMotion) mzHitStop = performance.now() + MZ_HIT_STOP_MS;",
        "        const vo = -(rp.vx * mzSoft.ux + rp.vy * mzSoft.uy), want = Math.min(ROLL_MAX, mzSoft.vin * MZ_SPRING_E);",
        "  const s = Math.max(along, MZ_PAD_V);",
        "  riceTouch.shakeAt = now; ricePlayHop();",
    ):
        assert pix.count(text) == 1, text
    # まちの 版 だけ の 足しは、どれも cityRollOn()（まちの 版 で、動きを へらす 設定で ない）を 通る
    assert "const CITY_ROLL =" in pix
    block = pix[pix.index("const CITY_ROLL ="):pix.index("function tiltCurve(")]
    assert "const CITY_ROLL_EDS = new Set(['okazaki', 'anjo', 'hekinan']);" in block
    assert "function cityRollOn() { return !calmMotion && cityRollEd(); }" in block
    for fn in ("cityRollCap", "cityRollPad", "cityRollBounce", "cityRollHop", "cityRollShakeHold"):
        body = block[block.index(f"function {fn}("):]
        assert "cityRollOn()" in body[:body.index("\n}") if fn in ("cityRollCap", "cityRollBounce", "cityRollHop") else body.index("\n")], fn
    # びゅんパネルの 名前・色：西尾は 抹茶の まま、まちの 版は 名物の 名前を 使わない
    assert "floatText(typeof cityRollEd === 'function' && cityRollEd() ? '💨 びゅん！ 矢印の 向きに のってみりん' : '🍵 抹茶びゅん！ 矢印の 向きに のってみりん');" in pix
    assert "ctx.fillStyle = typeof cityRollEd === 'function' && cityRollEd() ? (lit ? '#fff3c0' : '#e9d27a') : lit ? '#cfe89a' : '#7da83a';" in pix


def test_docs_exist_and_say_what_is_not_checked_on_a_real_phone():
    doc = (ROOT / "docs" / "city-roll.md").read_text(encoding="utf-8")
    for word in ("実機では 未確認", "運営者の 判断", "tools/playtest-city-roll.js", "nishio-go/city-roll.js"):
        assert word in doc, word
