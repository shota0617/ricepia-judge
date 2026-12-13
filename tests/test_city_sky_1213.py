"""まちの 版（岡崎・安城・碧南）の「そらの ようす」（2026-12-13）。

・夕方の うすい 色（日本の 15時半〜19時・いちばん こい 時で 0.10・少しずつ 変わる）。昼と 夜は 足さない（夜と 朝は エンジンに もう ある）。
・季節の つぶ（花びら・落ち葉・雪。夏は なし・多くて 24こ・四角 だけ・動きを へらす 設定では 0こ・1か所めに 着いて から）。
・月に 1回の あいさつ（もどって きた 人に だけ・開いて 1分 たって から・窓や ほかの 知らせに かぶせない・<版>-go:sky に 覚える）。
・保存が 無い・こわれて いる・古い ときも 止まらない。西尾と ほかの まちは 変えない。タイマー・通信・音は 使わない。
どれも node で 本物の ファイルを 動かして 確かめる（ブラウザは 使わない）。直す 前の ファイルでは 落ちる（さいごの 2つ＝「前から 守って いる こと」を のぞく）。
"""
import importlib.util
import json
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CITIES = ("okazaki", "anjo", "hekinan")
OTHERS = ("nishio", "gamagori", "takahama", "kota")
MOD = ROOT / "nishio-go" / "city-sky.js"


def node(js, *args):
    out = subprocess.run(["node", "-e", js, *args], cwd=ROOT, capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr[-3000:]
    return json.loads(out.stdout.strip().splitlines()[-1])


PURE = r"""
const fs = require('fs');
const window = {};
eval(fs.readFileSync('nishio-go/city-sky.js', 'utf8'));
const S = window.nsgCitySky;
"""

# 版の ページの つもり：にせの 保存・時計・知らせ・絵。エンジンの 代わりに frame を 手で 呼ぶ
PAGE = r"""
const fs = require('fs'), vm = require('vm');
const mem = new Map();
let T = Date.UTC(2026, 11, 13, 3, 0, 0), YMD = '2026-12-13', writes = 0, reads = 0;   // 日本の 12時
function boot(city, o) {
  o = o || {};
  const mode = o.mode || '';
  const cls = new Set();
  const toast = { textContent: '', classList: { add: c => cls.add(c), remove: c => cls.delete(c), contains: c => cls.has(c) } };
  const pxInfo = { hidden: true };
  const document = { hidden: false, dialog: false, clear: false,
    getElementById: id => (id === 'toast' ? toast : id === 'pxInfo' ? pxInfo : id === 'walkClear' ? (document.clear ? {} : null) : null),
    querySelector: q => (/role="dialog"/.test(q) ? (document.dialog ? {} : null) : null) };
  const used = [];   // 使っては いけない もの（タイマー・通信・音）を 使ったら ここに 入る
  const window = { devicePixelRatio: 2, location: { search: o.search || '' }, matchMedia: q => ({ matches: !!o.calm && /reduced-motion/.test(q) }) };
  const good = { getItem: k => { reads++; return mem.has(k) ? mem.get(k) : null; }, setItem: (k, v) => { writes++; mem.set(k, String(v)); }, removeItem: k => mem.delete(k) };
  if (mode === 'throwstore') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no storage'); } });
  else if (mode === 'nostore') window.localStorage = undefined;
  else if (mode === 'badstore') window.localStorage = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  else if (mode === 'full') window.localStorage = { getItem: good.getItem, setItem() { writes++; throw new Error('QuotaExceededError'); } };
  else if (mode === 'deaf') window.localStorage = { getItem: good.getItem, setItem() { writes++; } };   // 書いた ふり だけ（残らない）
  else window.localStorage = good;
  if (city !== null) window.NSG_EDITION = { id: city };
  const said = [];
  let tt = 0, hide = [];
  const visits = Object.assign({}, o.visits || {});
  const spots = o.late ? [] : [{ id: 'f-s0' }];   // late：名所の 表が まだ（本物の ページでは 表の あとで 前の 記録が 入る）
  if (!o.nogame) window.nishioGo = { state: { visits }, spots, ymd: () => YMD,
    toast(m, ms) { said.push([m, ms]); toast.textContent = m; cls.add('show'); const my = ++tt; hide.push({ at: T + ms, f: () => { if (my === tt) cls.delete('show'); } }); } };
  class FakeDate extends Date { constructor(...a) { if (a.length) super(...a); else super(T); } static now() { return T; } }
  const trap = name => (...a) => { used.push(name); return 0; };
  const ctx = vm.createContext({ window, document, console, URLSearchParams, Date: FakeDate, setTimeout: trap('setTimeout'), setInterval: trap('setInterval'), requestAnimationFrame: trap('rAF'),
    fetch: trap('fetch'), XMLHttpRequest: function () { used.push('xhr'); }, AudioContext: function () { used.push('audio'); }, Audio: function () { used.push('audio'); }, Image: function () { used.push('image'); } });
  window.setTimeout = trap('setTimeout'); window.setInterval = trap('setInterval'); window.requestAnimationFrame = trap('rAF'); window.fetch = trap('fetch');
  window.addEventListener = trap('listener'); document.addEventListener = trap('listener'); document.createElement = t => { used.push('el:' + t); return {}; };
  vm.runInContext(fs.readFileSync('nishio-go/city-sky.js', 'utf8'), ctx);
  const S = window.nsgCitySky;
  const rects = [];
  const alphas = [];   // かいた 四角 ごとの こさ（globalAlpha）
  const g = { fillStyle: '', globalAlpha: 1, fillRect(x, y, w, h) { rects.push([this.fillStyle, x, y, w, h]); alphas.push(this.globalAlpha); } };
  let clock = 1000;
  // 1こま（canvas 780×1688＝390×844 の 2倍）。ms だけ 時計を 進めて から かく
  const draw = (ms, calm, slow) => { T += ms || 0; clock += ms || 0; for (const h of hide.filter(h => h.at <= T)) h.f(); hide = hide.filter(h => h.at > T); rects.length = 0; alphas.length = 0; S.frame(g, 780, 1688, 2, clock, !!calm, !!slow); return rects.slice(); };
  // ページが かくれて いた（こま が 無い まま 時計 だけ 進む）
  const skip = ms => { T += ms; clock += ms; for (const h of hide.filter(h => h.at <= T)) h.f(); hide = hide.filter(h => h.at > T); };
  // つぶの 四角の こさ（地図 いっぱいの 色の 1枚は のぞく）
  const pa = () => alphas.filter((a, i) => rects[i][3] !== 780).map(a => Math.round(a * 1000) / 1000);
  // ms の 間、0.25秒 ごとに こまを かく（エンジンが 回って いる つもり）
  const run = ms => { for (let t = 0; t < ms; t += 250) draw(250); };
  return { S, window, document, pxInfo, toast, said, visits, spots, used, draw, run, skip, pa, g, shown: () => (cls.has('show') ? toast.textContent : '') };
}
const V = n => Object.fromEntries(Array.from({ length: n }, (_, i) => ['f-s' + i, { t: 1 }]));
const jst = (h, m) => { T = Date.UTC(2026, (m || 12) - 1, 13, 0, 0, 0) - 9 * 3600000 + Math.round(h * 3600000); };   // 日本の 時刻に 合わせる
const out = {};
SCENARIO
console.log(JSON.stringify(out));
"""


def page(scenario, *args):
    return node(PAGE.replace("SCENARIO", scenario), *args)


# ---- 計算：夕方の 色 ----
def test_wash_is_only_in_the_evening_band_and_stays_light():
    r = node(PURE + r"""
const hs = []; for (let m = 0; m < 1440; m++) hs.push(m / 60);
const a = hs.map(h => S.washAlpha(h));
console.log(JSON.stringify({ max: Math.max(...a), min: Math.min(...a), noon: S.washAlpha(12), ten: S.washAlpha(10), night: [S.washAlpha(21), S.washAlpha(0), S.washAlpha(3), S.washAlpha(19)], morning: [S.washAlpha(5), S.washAlpha(6), S.washAlpha(8)],
  eve: [S.washAlpha(15.5), S.washAlpha(16.25), S.washAlpha(17), S.washAlpha(17.5), S.washAlpha(18), S.washAlpha(18.5)], style: [S.washStyle(12), S.washStyle(17.5)], bad: [S.washAlpha(NaN), S.washAlpha(-1), S.washAlpha(24), S.washAlpha('x')],
  on: hs.filter((h, i) => a[i] > 0).length, cap: S.WASH_MAX }));
""")
    assert r["cap"] <= 0.12 and r["max"] == r["cap"] and r["min"] == 0     # うすい（0.12 まで）
    assert r["noon"] == 0 and r["ten"] == 0                              # 昼は 何も かけない
    assert r["night"] == [0, 0, 0, 0] and r["morning"] == [0, 0, 0]      # 夜と 朝は エンジンの 色 だけ（かさねない）
    assert r["eve"][0] == 0 and 0 < r["eve"][1] < r["eve"][2] == r["eve"][3] == r["eve"][4] == r["cap"] and 0 < r["eve"][5] < r["cap"]
    assert r["style"][0] == "" and re.fullmatch(r"rgba\(255,140,60,0\.1\)", r["style"][1])
    assert r["bad"] == [0, 0, 0, 0]
    assert 200 <= r["on"] <= 215                                         # 15時半〜19時 だけ（210分 ほど）


def test_wash_changes_smoothly_with_no_jump():
    r = node(PURE + r"""
let worst = 0; const N = 24 * 3600;
for (let s = 0; s < N; s += 10) { const a = S.eveningLevel(s / 3600) * S.WASH_MAX, b = S.eveningLevel(((s + 10) % N) / 3600) * S.WASH_MAX; worst = Math.max(worst, Math.abs(a - b)); }
console.log(JSON.stringify({ worst, ends: [S.eveningLevel(0), S.eveningLevel(23.999)] }));
""")
    assert r["worst"] < 0.0005          # 10秒で 0.0005 も 変わらない（見て 分かる とび が 無い）
    assert r["ends"] == [0, 0]           # 日づけの 変わりめ でも とばない


def test_hour_and_month_are_japan_time_from_the_device_clock():
    r = node(PURE + r"""
const t = Date.UTC(2026, 11, 31, 15, 30, 0);   // 日本の 1月1日 0時30分
console.log(JSON.stringify({ h: S.jstHour(t), m: S.jstMonth(t), h2: S.jstHour(Date.UTC(2026, 3, 1, 8, 30, 0)), m2: S.jstMonth(Date.UTC(2026, 3, 1, 8, 30, 0)) }));
""")
    assert r == {"h": 0.5, "m": 1, "h2": 17.5, "m2": 4}


# ---- 計算：季節の つぶ ----
def test_kinds_and_counts_by_month():
    r = node(PURE + r"""
const ms = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
console.log(JSON.stringify({ kind: ms.map(m => S.kindOf(m)), n: ms.map(m => S.countOf(m)), cap: S.CAP, bad: [S.countOf(0), S.countOf(13), S.countOf(1.5), S.countOf('4'), S.kindOf(0)], big: S.make('snow', 999).length }));
""")
    assert r["kind"] == ["snow", "snow", "petal", "petal", "petal", "", "", "", "leaf", "leaf", "leaf", "snow"]
    assert r["n"][5:8] == [0, 0, 0]                                   # 夏は 出さない
    assert all(0 < n <= 24 for i, n in enumerate(r["n"]) if i not in (5, 6, 7))
    assert r["cap"] == 24 and r["big"] == 24 and r["bad"] == [0, 0, 0, 0, ""]


def test_particles_drift_slowly_wrap_and_never_jump_after_a_pause():
    r = node(PURE + r"""
const res = {};
for (const kind of ['petal', 'leaf', 'snow']) {
  const a = S.make(kind, 12), b = S.make(kind, 12), c = S.make(kind, 12);
  const same = JSON.stringify(a) === JSON.stringify(b);
  S.move(a, kind, 16, 1, 390, 844);
  const moved = a.filter((q, i) => q.x !== c[i].x || q.y !== c[i].y).length, down = a.filter((q, i) => q.y > c[i].y).length;
  const step = Math.max(...a.map((q, i) => Math.hypot((q.x - c[i].x) * 390, (q.y - c[i].y) * 844)));
  // 長く 止まって いた あと（10秒）の 1こま：0.05秒 ぶん しか 進まない
  const p = S.make(kind, 12), q0 = S.make(kind, 12), q1 = S.make(kind, 12);
  S.move(p, kind, 10000, 1, 390, 844); S.move(q0, kind, 50, 1, 390, 844);
  const clamp = JSON.stringify(p) === JSON.stringify(q0);
  // 10分 ぶん 動かしても 画面の 中（割合 0〜1 の すぐ 外 まで）に いる
  let inside = true; for (let i = 0; i < 36000; i++) { S.move(q1, kind, 16.7, i * 0.0167, 390, 844); }
  for (const q of q1) if (!(q.x >= 0 && q.x <= 1 && q.y >= -0.02 && q.y <= 1.02)) inside = false;
  const still = S.make(kind, 4), keep = JSON.stringify(still);
  S.move(still, kind, 0, 1, 390, 844); S.move(still, kind, -5, 1, 390, 844); S.move(still, kind, NaN, 1, 390, 844); S.move(still, kind, 16, 1, 0, 0);
  res[kind] = { same, moved, down, step, clamp, inside, frozen: JSON.stringify(still) === keep };
}
console.log(JSON.stringify(res));
""")
    for kind in ("petal", "leaf", "snow"):
        k = r[kind]
        assert k["same"] is True and k["moved"] == 12 and k["down"] == 12      # ぜんぶ 少しずつ 下へ
        assert 0 < k["step"] < 1.2                                             # 1こま（16ms）で 1.2px より 小さい
        assert k["clamp"] is True and k["inside"] is True and k["frozen"] is True


# ---- 計算：あいさつ ----
def test_greeting_is_a_plain_seasonal_line_with_no_place_or_event_facts():
    names = set()
    for c in CITIES:
        for s in json.loads((ROOT / f"{c}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]:
            names.add(s["name"])
    r = node(PURE + r"""console.log(JSON.stringify({ t: [1,2,3,4,5,6,7,8,9,10,11,12].map(m => S.greetText(m)), bad: [S.greetText(0), S.greetText(13), S.greetText(NaN)] }));""")
    assert r["bad"] == ["", "", ""]
    assert len(set(r["t"])) == 12
    for i, t in enumerate(r["t"], 1):
        assert f"{i}月ですね" in t and len(t) <= 30
        assert not any(n in t for n in names)
        assert not re.search(r"岡崎|安城|碧南|西尾|三河|まつり|祭|花火|桜|紅葉|雪|だら|じゃん|りん[。！]", t)   # 場所・行事・天気の 事実と 方言は 入れない
    assert r["t"][11].startswith("⛄") and r["t"][3].startswith("🌸") and r["t"][6].startswith("🌻") and r["t"][9].startswith("🍁")


def test_saved_month_survives_garbage_and_old_shapes():
    r = node(PURE + r"""
const cases = [S.pack('2026-12'), '', null, undefined, '{broken', '[1]', '5', '"2026-12"', JSON.stringify({ v: 99, m: '2026-12' }), JSON.stringify({ m: '2026-12' }), JSON.stringify({ v: 1, m: 202612 }),
  JSON.stringify({ v: 1, m: '2026-1' }), JSON.stringify({ v: 1, m: '2026-12-13' }), JSON.stringify({ v: 1 }), 7, {}, '{"__proto__":{"v":1,"m":"2026-12"}}'];
console.log(JSON.stringify({ got: cases.map(c => S.parse(c)), ver: JSON.parse(S.pack('2026-12')).v, VER: S.VER }));
""")
    assert r["got"] == ["2026-12"] + [""] * 16
    assert r["ver"] == r["VER"] == 1


# ---- 画面：色と つぶ ----
@pytest.mark.parametrize("city", CITIES)
def test_evening_wash_covers_the_map_canvas_first_and_noon_adds_nothing(city):
    r = page(r"""
const b = boot(process.argv[1], { visits: V(2) });
jst(12, 7); b.S.force(null); out.noon = b.draw(0);
jst(17.5, 7); b.draw(1100); out.eve = b.draw(16);
jst(21, 7); b.draw(1100); out.night = b.draw(16);
jst(6, 7); b.draw(1100); out.morning = b.draw(16);
out.st = b.S.state(); out.used = b.used;
""", city)
    assert r["noon"] == [] and r["night"] == [] and r["morning"] == []       # 夏の 昼・夜・朝：何も かかない
    assert r["eve"] == [["rgba(255,140,60,0.1)", 0, 0, 780, 1688]]           # 夕方：地図の 絵 いっぱいに うすい だいだい 1枚 だけ
    assert r["st"]["ed"] == city and r["st"]["key"] == f"{city}-go:sky" and r["used"] == []


@pytest.mark.parametrize("city", CITIES)
def test_seasonal_particles_are_few_small_and_inside_the_canvas(city):
    r = page(r"""
const b = boot(process.argv[1], { visits: V(1) });
for (const m of [1, 4, 7, 11, 12]) { jst(12, m); b.draw(1100); const a = b.draw(16), c = b.draw(16); out['m' + m] = { n: b.S.state().drawn, rects: a.length, cols: [...new Set(a.map(x => x[0]))].length,
  big: Math.max(0, ...a.map(x => Math.max(x[3], x[4]))), off: a.filter(x => x[1] < -20 || x[2] < -40 || x[1] > 800 || x[2] > 1720).length, moved: JSON.stringify(a) !== JSON.stringify(c), small: Math.min(...b.S.VAR[b.S.state().kind || 'snow'].map(v => 2 * Math.max(...v.map(q => q[1] + q[3])))), span: [0, 1].map(d => Math.max(0, ...b.S.VAR[b.S.state().kind || 'snow'].map(v => 2 * Math.max(...v.map(q => q[1 + d] + q[3 + d]))))) }; }
out.used = b.used;
""", city)
    assert {k: r["m7"][k] for k in ("n", "rects", "cols", "big", "off", "moved")} == {"n": 0, "rects": 0, "cols": 0, "big": 0, "off": 0, "moved": False}   # 夏：なし
    for m, n in (("m1", 18), ("m4", 14), ("m11", 12), ("m12", 12)):
        k = r[m]
        assert k["n"] == n <= 24 and n * 3 <= k["rects"] <= n * 6   # 1つぶ 四角 3〜6つ（ふち と 中）
        assert 2 <= k["cols"] <= 4 and k["big"] <= 16 and k["off"] == 0   # 1つの 四角は 端末の px で 16 まで（CSS の 8px）
        assert k["small"] >= 10 and 10 <= k["span"][0] <= 16 and 10 <= k["span"][1] <= 16     # 1つぶ の 大きさ：CSS の 5〜8px（端末の px で 10〜16）
        assert k["moved"] is True
    assert r["used"] == []


@pytest.mark.parametrize("city", CITIES)
def test_reduced_motion_slow_device_and_first_walk_get_no_particles(city):
    r = page(r"""
jst(17.5, 1);
let b = boot(process.argv[1], { visits: V(1), calm: true }); b.draw(0); out.media = b.draw(16);          // 端末の「動きを へらす」
b = boot(process.argv[1], { visits: V(1) }); b.draw(0, true); out.engine = b.draw(16, true);            // エンジンが 見て いる「動きを へらす」
b = boot(process.argv[1], { visits: V(1) }); b.draw(0, false, true); out.slow = b.draw(16, false, true);   // 絵が おそい 端末
b = boot(process.argv[1], { visits: {} }); b.draw(0); out.first = b.draw(16);                            // まだ 1か所も 着いて いない
b.visits['f-a'] = { t: T }; b.draw(1100); out.justAfter = b.draw(16);                                     // 1か所めに 着いた すぐ あと：まだ 出さない
b.run(62000); out.after = b.draw(16).length;                                                             // 着いて から 1分 遊んだ あと
b = boot(process.argv[1], { visits: V(1), nogame: true }); out.nogame = b.draw(16);                       // ゲームが まだ 無い
""", city)
    wash = [["rgba(255,140,60,0.1)", 0, 0, 780, 1688]]
    assert r["media"] == wash and r["engine"] == wash and r["slow"] == wash and r["first"] == wash and r["nogame"] == wash   # 色 だけ（動く ものは 0）
    assert r["justAfter"] == wash and r["after"] > 1


def test_engine_settings_for_dark_night_and_plain_screen_are_respected():
    r = page(r"""
jst(17.5, 1);
mem.set('nsg_night', '0'); mem.set('nsg_gb', '1'); let b0 = boot('okazaki', { visits: V(1) }); b0.draw(0); out.nishioKeys = b0.draw(16).length; mem.clear();
mem.set('okazaki-go:nsg_night', '0'); let b = boot('okazaki', { visits: V(1) }); b.draw(0); const a = b.draw(16); out.nightOff = { wash: a.filter(x => x[3] === 780).length, parts: a.length };
mem.clear(); mem.set('okazaki-go:nsg_gb', '1'); b = boot('okazaki', { visits: V(1) }); b.draw(0); out.plain = b.draw(16).length;
mem.clear(); b = boot('okazaki', { visits: V(1), mode: 'throwstore' }); b.draw(0); out.nostore = b.draw(16).length;
b = boot('okazaki', { visits: V(1), mode: 'badstore' }); b.draw(0); out.badstore = b.draw(16).length;
""")
    assert r["nishioKeys"] > 1                                          # 西尾の ページの 保存の 名前は 見ない（エンジンも まちの 版では 見ない）
    assert r["nightOff"]["wash"] == 0 and r["nightOff"]["parts"] > 0   # エンジンが 夜を 暗く しない 端末（<版>-go:nsg_night が 0）：色は かけない（つぶは 出る）
    assert r["plain"] == 0                                             # 白黒の 画面：何も 足さない
    assert r["nostore"] > 1 and r["badstore"] > 1                      # 保存が 使えなくても 色と つぶは 出る


def test_frame_survives_a_broken_canvas_and_odd_sizes():
    r = page(r"""
jst(17.5, 1);
const b = boot('anjo', { visits: V(1) });
const bad = { set fillStyle(v) { throw new Error('lost'); }, fillRect() { throw new Error('lost'); } };
let threw = 0;
for (const a of [[null, 780, 1688, 2], [bad, 780, 1688, 2], [{ fillRect() {} }, 0, 0, 2], [{ fillRect() {} }, NaN, NaN, NaN], [{ fillRect() {} }, 780, 1688, 0], [undefined]]) { try { b.S.frame(...a, 5000, false, false); } catch (e) { threw++; } }
out.threw = threw; b.draw(16); b.draw(16); out.ok = b.draw(16).length > 1;
""")
    assert r == {"threw": 0, "ok": True}


# ---- 画面：月に 1回の あいさつ ----
@pytest.mark.parametrize("city", CITIES)
def test_returning_player_gets_one_greeting_a_month_after_the_first_minute(city):
    r = page(r"""
const city = process.argv[1];
let b = boot(city, { visits: V(2) });
b.run(59000); out.early = [b.said.length, mem.has(city + '-go:sky')];        // 開いて 1分は 出さない・書かない
b.run(2000); out.said = b.said.slice(); out.saved = mem.get(city + '-go:sky');
b.run(6000); out.gone = b.shown(); b.run(600000); out.once = b.said.length;
b = boot(city, { visits: V(2) }); b.run(120000); out.sameMonth = b.said.length;   // 同じ 月に 開き直した
YMD = '2027-01-01'; b = boot(city, { visits: V(2) }); b.run(120000); out.next = b.said.map(x => x[0]); out.saved2 = mem.get(city + '-go:sky');
out.other = [...mem.keys()]; out.used = b.used;
""", city)
    assert r["early"] == [0, False]
    assert r["said"] == [["⛄ 12月ですね。あたたかく して さんぽ しましょう", 5000]]
    assert json.loads(r["saved"]) == {"v": 1, "m": "2026-12"}
    assert r["gone"] == "" and r["once"] == 1 and r["sameMonth"] == 0
    assert r["next"] == ["⛄ 1月ですね。あたたかく して さんぽ しましょう"] and json.loads(r["saved2"])["m"] == "2027-01"
    assert r["other"] == [f"{city}-go:sky"] and r["used"] == []          # ほかの 保存は さわらない・タイマーも 通信も 音も 使わない


def test_first_time_player_is_not_greeted_even_after_arriving():
    r = page(r"""
const b = boot('okazaki', { visits: {} });
b.run(5000); b.visits['f-a'] = { t: T }; b.run(300000);
out.said = b.said.length; out.saved = mem.has('okazaki-go:sky'); out.phase = b.S.state().greet;
const c = boot('okazaki', { visits: V(1), nogame: true }); c.run(120000); out.nogame = c.S.state().greet;
// 名所の 表が 来る 前に 着いた ことに なって いても（ありえない 順 でも）、この 回に 着いた 名所は 数えない
const d = boot('okazaki', { visits: {}, late: true }); d.run(2000); d.visits['f-a'] = { t: T }; d.spots.push({ id: 'f-a' }); d.run(300000); out.lateNew = d.said.length;
""")
    assert r == {"said": 0, "saved": False, "phase": "done", "nogame": "new", "lateNew": 0}


def test_saved_visits_that_arrive_after_the_first_frames_still_count_as_returning():
    # 本物の ページ：前の 記録は 名所の 表（spots.json）を 読んだ あとで 入る。はじめの こま では まだ 空（ブラウザで 見つけた）
    r = page(r"""
mem.clear();
const b = boot('okazaki', { visits: {}, late: true });
b.run(3000); out.early = b.S.state().greet;
b.visits['f-s0'] = { t: T - 86400000 }; b.spots.push({ id: 'f-s0' });
b.run(60000); out.said = b.said.map(x => x[0]); out.saved = mem.get('okazaki-go:sky');
const c = boot('okazaki', { visits: {}, late: true }); c.run(3000); c.visits['f-s0'] = {}; c.spots.push({ id: 'f-s0' }); mem.clear(); c.run(60000); out.noTime = c.said.length;   // 時刻の 無い 古い 記録
""")
    assert r["early"] == "new"
    assert r["said"] == ["⛄ 12月ですね。あたたかく して さんぽ しましょう"] and json.loads(r["saved"])["m"] == "2026-12"
    assert r["noTime"] == 1


def test_greeting_waits_for_windows_and_other_toasts_and_never_overwrites():
    r = page(r"""
const open = () => { mem.clear(); const b = boot('hekinan', { visits: V(1) }); b.run(61000); return b; };
let b;
mem.clear(); b = boot('hekinan', { visits: V(1) }); b.document.dialog = true; b.run(300000); out.dialog = [b.said.length, mem.size]; b.document.dialog = false; b.run(1000); out.dialogSoon = b.said.length; b.run(61000); out.dialogAfter = b.said.length;
mem.clear(); b = boot('hekinan', { visits: V(1) }); b.pxInfo.hidden = false; b.run(300000); out.info = b.said.length; b.pxInfo.hidden = true; b.run(1000); out.infoSoon = b.said.length; b.run(61000); out.infoAfter = b.said.length;
mem.clear(); b = boot('hekinan', { visits: V(1) }); b.document.clear = true; b.run(300000); out.clear = b.said.length; b.document.clear = false; b.run(61000); out.clearAfter = b.said.length;
mem.clear(); b = boot('hekinan', { visits: V(1) }); b.document.hidden = true; b.run(300000); out.hid = b.said.length; b.document.hidden = false; b.run(61000); out.hidAfter = b.said.length;
// ほかの 知らせが 長く（2分）出て いても 上書き しない。消えたら 出す
mem.clear(); b = boot('hekinan', { visits: V(1) }); b.run(50000); b.window.nishioGo.toast('べつの 知らせ', 120000); b.run(100000); out.busy = [b.said.length, b.shown(), mem.size]; b.run(22000); out.busyAfter = b.said.map(x => x[0]);
// 出して 2秒 たつ 前に 着いた 知らせで 上書き された：その 知らせが 消えて から 1回 だけ 出し直す
b = open(); const mine = b.shown(); b.run(500); b.window.nishioGo.toast('🏁 ついたよ', 4500); b.run(1000); out.over = b.shown(); b.run(5000); out.again = b.shown() === mine; out.count = b.said.filter(x => x[0] === mine).length;
b.run(500); b.window.nishioGo.toast('🏁 また ついたよ', 4500); b.run(60000); out.count2 = b.said.filter(x => x[0] === mine).length;
// 2秒 たって から 上書き された：出し直さない
b = open(); const m2 = b.shown(); b.run(2600); b.window.nishioGo.toast('🏁 ついたよ', 4500); b.run(60000); out.late = b.said.filter(x => x[0] === m2).length;
out.text = [b.S.TEXT === m2, boot('hekinan', { visits: V(1) }).S.TEXT];
""")
    assert r["dialog"] == [0, 0] and r["dialogSoon"] == 0 and r["dialogAfter"] == 1   # 窓が 開いて いた 間は 1分に 数えない
    assert r["info"] == 0 and r["infoSoon"] == 0 and r["infoAfter"] == 1
    assert r["clear"] == 0 and r["clearAfter"] == 1
    assert r["hid"] == 0 and r["hidAfter"] == 1
    assert r["busy"] == [1, "べつの 知らせ", 0] and len(r["busyAfter"]) == 2 and "12月ですね" in r["busyAfter"][1]
    assert r["over"] == "🏁 ついたよ" and r["again"] is True and r["count"] == 2 and r["count2"] == 2
    assert r["late"] == 1
    assert r["text"] == [True, ""]            # TEXT は 出した 字（出す 前は 空）


@pytest.mark.parametrize("mode", ["throwstore", "nostore", "badstore", "full", "deaf"])
def test_no_greeting_when_the_month_cannot_be_remembered(mode):
    r = page(r"""
mem.clear();
const b = boot('anjo', { visits: V(3), mode: process.argv[1] });
let threw = 0; try { b.run(300000); } catch (e) { threw = 1; }
out.threw = threw; out.said = b.said.length; out.phase = b.S.state().greet; out.drawn = b.draw(16).length;
""", mode)
    assert r["threw"] == 0 and r["said"] == 0 and r["phase"] == "done"   # 覚えられない 端末：開く たびに 出て しまう ので 出さない
    assert r["drawn"] > 0                                                # 絵は 今まで どおり（12月の 雪）


def test_broken_or_old_saved_value_is_replaced_and_greets_once():
    r = page(r"""
for (const [k, v] of [['junk', '{broken'], ['old', JSON.stringify({ v: 0, m: '2026-12' })], ['shape', '[1,2]'], ['last', JSON.stringify({ v: 1, m: '2026-11' })], ['same', JSON.stringify({ v: 1, m: '2026-12' })]]) {
  mem.clear(); mem.set('okazaki-go:sky', v);
  const b = boot('okazaki', { visits: V(1) }); b.run(120000);
  out[k] = [b.said.length, mem.get('okazaki-go:sky')];
}
""")
    good = json.dumps({"v": 1, "m": "2026-12"}, separators=(",", ":"))
    for k in ("junk", "old", "shape", "last"):
        assert r[k] == [1, good]
    assert r["same"] == [0, good]


# ---- ほかの 版・ほかの 部品 ----
@pytest.mark.parametrize("city", [*OTHERS, None, "okazaki2", ""])
def test_module_does_nothing_outside_the_three_city_pages(city):
    r = page(r"""
const c = process.argv[1] === 'None' ? null : process.argv[1];
mem.clear(); reads = 0; writes = 0;
jst(17.5, 1);
const b = boot(c, { visits: V(5) });
b.run(300000); out.rects = b.draw(16).length; out.said = b.said.length; out.io = [reads, writes]; out.used = b.used; out.st = b.S.state().ed;
""", str(city))
    assert r == {"rects": 0, "said": 0, "io": [0, 0], "used": [], "st": ""}


@pytest.mark.parametrize("city", CITIES)
def test_city_pages_load_the_module_once_before_the_engine(city):
    html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
    srcs = re.findall(r'<script[^>]*\ssrc="([^"]+)"', html)
    assert srcs.count("nishio-go/city-sky.js") == 1
    assert srcs.index("nishio-go/city-sky.js") < srcs.index("nishio-go/min/pixel.js")
    assert srcs.index(f"{city}-go/edition.js") < srcs.index("nishio-go/city-sky.js")     # NSG_EDITION が 先
    assert re.search(r'<script defer src="nishio-go/city-sky\.js"></script>', html)


@pytest.mark.parametrize("pg", [f"{c}-go.html" for c in OTHERS])
def test_nishio_and_town_pages_do_not_load_it(pg):
    assert "city-sky" not in (ROOT / pg).read_text(encoding="utf-8")


def test_engine_calls_the_module_in_one_guarded_line_only_in_city_editions():
    r = node(r"""
const fs = require('fs'), vm = require('vm');
const res = {};
for (const f of ['nishio-go/pixel.js', 'nishio-go/min/pixel.js']) {
  const src = fs.readFileSync(f, 'utf8'), lines = src.split('\n').filter(l => l.includes('nsgCitySky'));
  const one = lines.length === 1 ? lines[0].replace(/\/\/.*$/, '') : '';
  const prev = src.split('\n'); const i = prev.findIndex(l => l.includes('nsgCitySky'));
  const run = (rec, mod, city) => {
    const calls = [];
    const window = mod ? { nsgCitySky: { frame: (...a) => calls.push(a) } } : {};
    const ctx = vm.createContext({ window, rec, ctx: 'CTX', w: 780, h: 1688, dpr: 2, now: 1234, calmMotion: true, fpsMeter: { slow: false }, cityEd: () => city });
    vm.runInContext(one, ctx);
    return calls;
  };
  res[f] = { n: lines.length, after: i > 0 && /drawMorning\(w, h\)/.test(prev[i - 1]), city: run(null, true, true), nishio: run(null, true, false).length, rec: run({}, true, true).length, none: run(null, false, true).length };
}
console.log(JSON.stringify(res));
""")
    for f in ("nishio-go/pixel.js", "nishio-go/min/pixel.js"):
        k = r[f]
        assert k["n"] == 1 and k["after"] is True                             # 1行 だけ・夜と 朝の 色の すぐ あと（看板 より 前）
        assert k["city"] == [["CTX", 780, 1688, 2, 1234, True, False]]
        assert k["nishio"] == 0 and k["rec"] == 0 and k["none"] == 0          # 西尾・ほかの まち・3D で かく とき・読んで いない 版：呼ばない（止まらない）


def test_detour_is_not_held_back_by_the_greeting_toast():
    spec = importlib.util.spec_from_file_location("guide_tests", ROOT / "tests" / "test_city_guide_1213.py")
    gt = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(gt)
    r = gt.game("""
const open = async () => { const b = boot(); await flush(); b.tick(); b.pick('f-s4'); b.tick(); b.advance(8000); return b; };
// 季節の あいさつ が 出て いる 間に 寄り道の 名所に 着いた：待たずに 数える（着いた 知らせで 上書き して よい）
let b = await open(); b.window.nsgCitySky = { TEXT: '⛄ あいさつ' }; b.G().toast('⛄ あいさつ', 5000); b.move(1.0018, 1); out.sky = [b.visited(), b.shown().includes('いち')];
// あいさつ では ない 知らせ：今まで どおり 待つ（まだ あいさつを 出して いない＝TEXT が 空 の とき も）
b = await open(); b.window.nsgCitySky = { TEXT: '⛄ あいさつ' }; b.G().toast('べつの 知らせ', 3000); b.move(1.0018, 1); out.other = b.visited();
b = await open(); b.window.nsgCitySky = { TEXT: '' }; b.G().toast('べつの 知らせ', 3000); b.move(1.0018, 1); out.empty = b.visited();
""", "okazaki", "")
    assert r["sky"] == [["f-s1"], True]
    assert r["other"] == [] and r["empty"] == []


# ---- レビューの 直し（2026-12-14）----
@pytest.mark.parametrize("city", CITIES)
def test_new_player_sees_no_particles_until_a_minute_of_play_after_the_first_arrival(city):
    r = page(r"""
jst(12, 1);
const n = b => b.draw(250).length;
let b = boot(process.argv[1], { visits: {} });
let seen = 0; for (let t = 0; t < 5000; t += 250) seen += n(b);
b.visits['f-s0'] = { t: T };                                      // 5秒で 1か所めに 着いた
for (let t = 0; t < 58000; t += 250) seen += n(b);
out.firstMinute = seen;                                           // 開いて 63秒・着いて 58秒：まだ 0
b.run(3000); out.later = n(b);
// 着いた あと かくれて いた（こま が 無い）・窓が 開いて いた 間は 数えない
b = boot(process.argv[1], { visits: {} }); b.run(2000); b.visits['f-s0'] = { t: T }; b.run(10000); b.skip(600000); out.hidden = n(b);
b.document.dialog = true; b.run(120000); b.document.dialog = false; out.dialog = n(b); b.run(49000); out.notYet = n(b); b.run(3000); out.then = n(b);
// もどって きた 人（開く 前に めぐった 名所が ある）：はじめから 出る
b = boot(process.argv[1], { visits: V(1) }); b.draw(0); b.draw(250); out.returning = n(b);
// 名所の 表が まだ の 間は 決めない（前の 記録は 表の あとに 入る）
b = boot(process.argv[1], { visits: {}, late: true }); b.run(3000); out.undecided = [n(b), b.S.state().ret]; b.visits['f-s0'] = { t: T - 86400000 }; b.spots.push({ id: 'f-s0' }); b.run(1500); out.lateOld = n(b);
""", city)
    assert r["firstMinute"] == 0 and r["later"] > 0
    assert r["hidden"] == 0 and r["dialog"] == 0 and r["notYet"] == 0 and r["then"] > 0
    assert r["returning"] > 0
    assert r["undecided"] == [0, None] and r["lateOld"] > 0


def test_particles_fade_in_when_they_start_and_when_the_month_changes():
    r = page(r"""
jst(12, 1);
const b = boot('okazaki', { visits: V(1) });
b.draw(0);
const seq = []; for (let i = 0; i < 120; i++) { b.draw(16); const a = b.pa(); seq.push(a.length ? a[0] : 0); out.same = (out.same !== false) && new Set(a).size <= 1; }
out.first = seq[0]; out.mid = seq[45]; out.end = seq[119]; out.up = seq.every((a, i) => !i || a >= seq[i - 1]); out.fullAt = seq.findIndex(a => a === 1) * 16; out.back = b.g.globalAlpha;
b.S.force({ month: 4, hour: 12 }); b.draw(16); out.month = b.pa()[0]; b.run(2500); b.draw(16); out.monthEnd = b.pa()[0];
// 動きを へらす 設定：うすく も 出さない
const c = boot('okazaki', { visits: V(1), calm: true }); c.run(3000); out.calm = c.draw(16).length;
""")
    assert 0 < r["first"] < 0.05 and 0.3 < r["mid"] < 0.7 and r["end"] == 1 and r["up"] is True and r["same"] is True
    assert 1400 <= r["fullAt"] <= 1600                # 1.5秒 ほど
    assert r["back"] == 1                              # エンジンの こさ は もとに もどす
    assert 0 < r["month"] < 0.05 and r["monthEnd"] == 1
    assert r["calm"] == 0


def test_greeting_minute_is_visible_frame_time_not_wall_clock():
    r = page(r"""
mem.clear();
// 開いて すぐ かくした（10分）：時計は 進んだ が 遊んで いない。もどって すぐ には 出さない
let b = boot('okazaki', { visits: V(1) }); b.run(5000); b.skip(600000); b.run(5000); out.afterHidden = b.said.length; b.run(49000); out.at59 = b.said.length; b.run(2000); out.at61 = b.said.length;
// 📖 を 2分 読んで いた：その 間は 数えない
mem.clear(); b = boot('okazaki', { visits: V(1) }); b.run(30000); b.pxInfo.hidden = false; b.run(120000); b.pxInfo.hidden = true; b.run(28000); out.read = b.said.length; b.run(3000); out.readAfter = b.said.length;
// 時計が もどった（端末の 時刻 合わせ）：こま の 時間で 数える ので 止まらない
mem.clear(); b = boot('okazaki', { visits: V(1) }); b.run(30000); T -= 3600000; b.run(31000); out.clockBack = b.said.length;
""")
    assert r["afterHidden"] == 0 and r["at59"] == 0 and r["at61"] == 1
    assert r["read"] == 0 and r["readAfter"] == 1
    assert r["clockBack"] == 1


def test_no_second_greeting_when_the_saved_month_is_the_same_or_later():
    r = page(r"""
out.due = [b0('', '2026-12'), b0('2026-11', '2026-12'), b0('2026-12', '2026-12'), b0('2027-01', '2026-12'), b0('2025-12', '2026-01'), b0('2026-12', ''), b0('2026-12', 'x'), b0(null, '2026-12')];
function b0(a, m) { return boot('okazaki', {}).S.greetDue(a, m); }
for (const [k, v] of [['later', '2027-01'], ['same', '2026-12'], ['far', '2031-05'], ['before', '2026-11']]) {
  mem.clear(); mem.set('okazaki-go:sky', JSON.stringify({ v: 1, m: v }));
  const b = boot('okazaki', { visits: V(1) }); b.run(120000);
  out[k] = [b.said.length, JSON.parse(mem.get('okazaki-go:sky')).m];
}
""")
    assert r["due"] == [True, True, False, False, True, False, False, True]
    assert r["later"] == [0, "2027-01"] and r["far"] == [0, "2031-05"]     # 時計が もどった：出さない・覚えた 月も 書きかえない
    assert r["same"] == [0, "2026-12"] and r["before"] == [1, "2026-12"]


def test_evening_wash_is_skipped_while_the_engine_night_is_set_by_query():
    r = page(r"""
jst(17.5, 7);
let b = boot('okazaki', { visits: V(1), search: '?night=1' }); b.draw(0); out.q1 = b.draw(16).length;
b = boot('okazaki', { visits: V(1), search: '?night=0.5&x=1' }); b.draw(0); out.q05 = b.draw(16).length;
b = boot('okazaki', { visits: V(1), search: '?night=' }); b.draw(0); out.empty = b.draw(16).length;        // 空：エンジンも 見ない
b = boot('okazaki', { visits: V(1), search: '?sky=1' }); b.draw(0); out.other = b.draw(16).length;
b = boot('okazaki', { visits: V(1) }); delete b.window.location; b.draw(0); out.noloc = b.draw(16).length;
out.level = [[12, ''], [18.5, ''], [19, ''], [23.9, ''], [4.99, ''], [5.5, ''], [6, ''], [12, '1'], [21, '0.5']].map(([h, q]) => b.S.nightOf(h, q));
""")
    assert r["q1"] == 0 and r["q05"] == 0 and r["empty"] == 1 and r["other"] == 1 and r["noloc"] == 1
    assert r["level"] == [0, 0.5, 1, 1, 1, 0.5, 0, 1, 0.5]            # エンジンの nightLevel と 同じ 決まり


def test_snow_is_dimmer_during_the_engine_night_and_other_particles_are_not():
    r = page(r"""
const a = (h, m, o) => { jst(h, m); const b = boot('okazaki', Object.assign({ visits: V(1) }, o || {})); b.run(3000); b.draw(16); return [...new Set(b.pa())].concat([b.g.globalAlpha]); };
out.noon = a(12, 1); out.night = a(21, 1); out.small = a(3, 2); out.dusk = a(18.5, 12); out.petalNight = a(21, 4); out.leafNight = a(21, 11);
out.query = a(12, 1, { search: '?night=1' }); out.cap = boot('okazaki', {}).S.NIGHT_SNOW;
""")
    assert r["cap"] == 0.55
    assert r["noon"] == [1, 1] and r["dusk"] == [1, 1]
    assert r["night"] == [0.55, 1] and r["small"] == [0.55, 1] and r["query"] == [0.55, 1]   # こさ 0.55・かき おわったら もどす
    assert r["petalNight"] == [1, 1] and r["leafNight"] == [1, 1]


def test_particle_size_stays_6_to_8_css_px_on_non_integer_screens():
    r = node(PURE + r"""
const res = {};
for (const dpr of [1, 1.25, 1.5, 2, 2.625, 3]) {
  const sizes = [];
  for (const kind of ['petal', 'leaf', 'snow']) for (const v of S.scale(S.VAR[kind], dpr)) {
    const w = Math.max(...v.map(b => b[1] + b[3])), h = Math.max(...v.map(b => b[2] + b[4]));
    sizes.push(w / dpr, h / dpr);
    if (v.some(b => !Number.isInteger(b[1]) || !Number.isInteger(b[2]) || !Number.isInteger(b[3]) || !Number.isInteger(b[4]) || b[3] < 1 || b[4] < 1)) res.bad = dpr;
  }
  res[dpr] = [Math.min(...sizes), Math.max(...sizes)];
}
console.log(JSON.stringify(res));
""")
    assert "bad" not in r
    for dpr in ("1", "1.25", "1.5", "2", "2.625", "3"):
        lo, hi = r[dpr]
        assert 5.5 <= lo and hi <= 8.5, (dpr, lo, hi)


# ---- 前から 守って いる こと（直す 前の ファイル でも 通る）----
def test_no_new_window_sound_network_or_timer_in_the_module():
    src = MOD.read_text(encoding="utf-8") if MOD.exists() else ""
    code = re.sub(r"//.*", "", src)
    for bad in ("setInterval", "setTimeout", "requestAnimationFrame", "fetch(", "XMLHttpRequest", "AudioContext", "new Audio", "createElement", "addEventListener", "showModal", "Math.random", "sendBeacon", "http://", "https://"):
        assert bad not in code, bad


def test_other_modules_and_town_editions_are_untouched_by_name():
    for f in ("nishio-go/gotouchi-cards.js", "tools/playtest.js", "kome365/engine.js"):
        assert "nsgCitySky" not in (ROOT / f).read_text(encoding="utf-8")
