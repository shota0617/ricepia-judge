"""まちの 版（岡崎・安城・碧南）の「名所が いきいき」（2026-12-13）。

・行った 回数で 名所の よこに 小さな かざり（1回め＝旗・3回め＝花の 木・5回め＝あかり）。回数は <版>-go:spotn に 覚える。
・着いた とき、その 名所の 所で 1.2秒 だけ 動く（窓・字・音なし。動きを へらす 設定では こさ だけ で 同じ 1.2秒）。
・アルバムの めぐり帳の いちばん 下に、閉じた 欄「名所の 説明の 出典」（名前と src を 字で）。
・保存が 無い・こわれて いる・古い ときも 止まらない。西尾と ほかの まちは 変えない。
どれも node で 本物の ファイルを 動かして 確かめる（ブラウザは 使わない）。直す 前の ファイルでは 落ちる。
"""
import json
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CITIES = ("okazaki", "anjo", "hekinan")
OTHERS = ("nishio", "gamagori", "takahama", "kota")
MOD = ROOT / "nishio-go" / "city-spots.js"
GUARD = "typeof window !== 'undefined' && window.nsgCitySpots && typeof window.nsgCitySpots.spot === 'function' && typeof cityEd === 'function' && cityEd()"
CALL = "window.nsgCitySpots.spot(ctx, s.id, sx, sy, size, T, dpr, giant ? 1 : 0, w, h);"
HOOK = "if (!rec && " + GUARD + ") " + CALL
EDGE = "if (!rec && (sx > w || sy > h || sx + size < 0 || sy + size < 0) && " + GUARD + ") " + CALL   # 名所の 絵が 画面の 外：かざり だけ


def node(js, *args):
    out = subprocess.run(["node", "-e", js, *args], cwd=ROOT, capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr[-3000:]
    return json.loads(out.stdout.strip().splitlines()[-1])


PURE = r"""
const fs = require('fs');
const window = {};
eval(fs.readFileSync('nishio-go/city-spots.js', 'utf8'));
const S = window.nsgCitySpots;
// にせの 絵：fillRect だけ を 持つ（字を かく 命令は 無い ので、呼べば 落ちる）
const mk = () => { const rects = []; return { rects, globalAlpha: 1, fillStyle: '', fillRect(x, y, w, h) { rects.push([this.fillStyle, x, y, w, h, this.globalAlpha]); } }; };
const colors = name => Object.values(S.ART[name].pal);
"""

# 版の ページの つもり：にせの 保存・時計・ゲーム（着いたら 知らせを 出して true を 返す）
PAGE = r"""
const fs = require('fs'), vm = require('vm');
const mem = new Map();
let T = 1765600000000, writes = 0, reads = 0;
function boot(city, mode, visits, calm) {
  const window = {}, log = [], timers = [];
  const good = { getItem: k => { reads++; return mem.has(k) ? mem.get(k) : null; }, setItem: (k, v) => { writes++; mem.set(k, String(v)); } };
  if (mode === 'throwstore') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no storage'); } });
  else if (mode === 'nostore') window.localStorage = undefined;
  else if (mode === 'badstore') window.localStorage = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  else if (mode === 'full') window.localStorage = { getItem: good.getItem, setItem() { writes++; throw new Error('QuotaExceededError'); } };
  else window.localStorage = good;
  if (city !== null) window.NSG_EDITION = { id: city };
  if (calm !== undefined) window.matchMedia = q => ({ matches: calm === 'throw' ? (() => { throw new Error('mm'); })() : !!calm && /prefers-reduced-motion/.test(q) });
  const state = { visits: visits || {}, guide: null };
  const G = window.nishioGo = { state, spots: [], reach: new Set(),
    toast(m) { log.push('toast:' + m); },
    checkinSpot(id) { if (!this.reach.has(id)) return false; if (!state.visits[id]) { state.visits[id] = { t: T }; log.push('next'); } this.toast('着いた ' + id); return true; },
    checkinDetour(id, slack) { if (!this.reach.has(id) || state.visits[id]) return false; state.visits[id] = { t: T }; this.toast('寄り道 ' + id + (slack ? ' ゆるめ' : '')); return true; } };
  const orig = [G.checkinSpot, G.checkinDetour];
  class FakeDate extends Date { static now() { return T; } }
  const ctx = vm.createContext({ window, console, Date: FakeDate,
    setTimeout: (f, ms) => { timers.push(['timeout', ms]); return timers.length; }, setInterval: (f, ms) => { timers.push(['interval', ms]); return timers.length; },
    requestAnimationFrame: f => { timers.push(['raf']); return timers.length; } });
  vm.runInContext(fs.readFileSync('nishio-go/city-spots.js', 'utf8'), ctx);
  const S = window.nsgCitySpots;
  const rects = [];
  const g = { globalAlpha: 1, fillStyle: '', fillRect(x, y, w, h) { rects.push([this.fillStyle, x, y, w, h, this.globalAlpha]); } };
  // 名所の 絵（左上 200,300・大きさ 96・1マス 32px・dpr 2）を 1こま 描く
  const at = (id, giant) => { rects.length = 0; const n = S.spot(g, id, 200, 300, 96, 32, 2, giant ? 1 : 0); return { n, rects: rects.slice() }; };
  const go = id => { G.reach.add(id); const r = G.checkinSpot(id); G.reach.delete(id); return r; };
  return { S, G, window, log, timers, orig, at, go };
}
const SPARK = '#ffd54f';
const has = (rects, col) => rects.some(r => r[0] === col);
const out = {};
SCENARIO
console.log(JSON.stringify(out));
"""


def page(scenario, *args):
    return node(PAGE.replace("SCENARIO", scenario), *args)


# ---- 計算 ----
def test_decorations_grow_at_the_first_third_and_fifth_visit():
    r = node(PURE + r"""
console.log(JSON.stringify({ steps: S.STEPS, lv: [0, 1, 2, 3, 4, 5, 6, 50, 999].map(S.level) }));
""")
    assert r["steps"] == [1, 3, 5]
    assert r["lv"] == [0, 1, 1, 2, 2, 3, 3, 3, 3]


def test_each_step_adds_one_decoration_and_nothing_is_drawn_before_a_visit():
    r = node(PURE + r"""
const res = {};
for (const n of [0, 1, 2, 3, 4, 5, 9]) {
  const g = mk(), k = S.draw(g, n, 200, 300, 96, 32, 2, 0, null), cs = new Set(g.rects.map(x => x[0]));
  res[n] = { k, rects: g.rects.length, pole: colors('pole').every(c => cs.has(c)), flag: colors('flag').every(c => cs.has(c)), tree: colors('tree').some(c => cs.has(c)), lamp: colors('lamp').some(c => cs.has(c)), alpha: g.globalAlpha };
}
console.log(JSON.stringify(res));
""")
    assert r["0"] == {"k": 0, "rects": 0, "pole": False, "flag": False, "tree": False, "lamp": False, "alpha": 1}
    for n in ("1", "2"):
        assert r[n]["k"] == 1 and r[n]["pole"] and r[n]["flag"] and not r[n]["tree"] and not r[n]["lamp"]
    for n in ("3", "4"):
        assert r[n]["k"] == 2 and r[n]["flag"] and r[n]["tree"] and not r[n]["lamp"]
    for n in ("5", "9"):
        assert r[n]["k"] == 3 and r[n]["flag"] and r[n]["tree"] and r[n]["lamp"]
    assert r["1"]["rects"] < r["3"]["rects"] < r["5"]["rects"] < 200        # こま ごとの 四角は 少し だけ
    assert all(v["alpha"] == 1 for v in r.values())                       # こさを もとに もどす


def test_decorations_stand_beside_the_picture_not_on_it_or_on_the_check_mark():
    r = node(PURE + r"""
const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
let bad = [], seen = 0, minU = 99;
for (const dpr of [1, 2, 3]) for (const T of [12, 16, 24, 32, 48]) for (const k of [1.5, 2, 3, 4, 6, 9]) for (const giant of [0, 1]) {
  const size = Math.round(T * k), sx = 300.4, sy = 200.6, L = S.layout(sx, sy, size, T, giant, dpr), u = L.u;
  minU = Math.min(minU, u);
  const box = (at, name) => [at.x, at.y, at.x + S.SIZE[name][0] * u, at.y + S.SIZE[name][1] * u];
  const flag = box(L.flag, 'flag'), tree = box(L.tree, 'tree'), lamp = box(L.lamp, 'lamp');
  // 名所の 絵の まん中（よこ 8%〜92%）と、めぐった 印の ✓（pixel.js の drawCollectedMark と 同じ 式。右上）
  const pic = [sx + size * 0.08, sy, sx + size * 0.92, sy + size];
  const r = Math.min(Math.max(3 * dpr, size * 0.18), 15 * dpr), cx = Math.round(sx + size - r * 0.6), cy = Math.round(sy + r * 0.6), mark = [cx - r - dpr, cy - r - dpr, cx + r + dpr, cy + r + dpr];
  seen++;
  for (const [n, b] of [['flag', flag], ['tree', tree], ['lamp', lamp]]) {
    if (hit(b, pic)) bad.push([n, 'pic', T, k, giant]);
    if (hit(b, mark)) bad.push([n, 'mark', T, k, giant]);
    if (b[3] > Math.round(sy + size) + 1) bad.push([n, 'below', T, k, giant]);          // 絵の 下の はし より 下へ 出ない（下の 札・道に かけない）
    if (!b.every(Number.isInteger)) bad.push([n, 'frac', T, k, giant]);
  }
  if (hit(flag, lamp) || hit(flag, tree) || hit(lamp, tree)) bad.push(['each', T, k, giant]);
  if (flag[2] - lamp[0] > T * 2.6 || tree[2] - tree[0] > T * 1.4) bad.push(['big', T, k, giant]);   // 小さい（旗＋あかりで 2.6マス まで・木は 1.4マス まで）
}
console.log(JSON.stringify({ seen, bad: bad.slice(0, 8), n: bad.length, minU }));
""")
    assert r["seen"] == 180 and r["n"] == 0, r["bad"]
    assert r["minU"] >= 2                                                    # 小さな 画面でも 1つぶ 2px 以上（見える）


def test_decorations_are_plain_shapes_without_words():
    src = MOD.read_text(encoding="utf-8")
    assert "fillText" not in src and "strokeText" not in src and ".font" not in src and "new Image" not in src
    assert src.count("drawImage(") == 1 and "ctx.drawImage(c.cv," in src        # 絵を はる のは 自分で 作った 作りおき だけ
    r = node(PURE + r"""
console.log(JSON.stringify(Object.fromEntries(Object.entries(S.ART).map(([k, a]) => [k, { rows: a.rows.length, w: Math.max(...a.rows.map(x => x.length)), ok: a.rows.every(x => /^[.A-Za-z]+$/.test(x) && [...x].every(c => c === '.' || a.pal[c])) }]))));
""")
    assert set(r) == {"pole", "flag", "tree", "lamp"}                        # どの 名所にも 同じ 4つの 絵 だけ
    assert all(v["ok"] and v["rows"] <= 10 and v["w"] <= 7 for v in r.values())


def test_arrival_motion_lasts_1200ms_and_eases_the_flag_up():
    r = node(PURE + r"""
const ps = [0, 0.1, 0.3, 0.6, 0.9, 1];
console.log(JSON.stringify({ dur: S.DUR, move: ps.map(p => S.pose(p, 0, 1, false)), calm: ps.map(p => S.pose(p, 0, 1, true)), same: S.pose(0.5, 2, 2, false).fresh, up: [S.pose(0.5, 1, 2, false).fresh, S.pose(0.5, 2, 3, true).fresh] }));
""")
    assert r["dur"] == 1200
    rise = [m["rise"] for m in r["move"]]
    assert rise[0] == 1 and rise[-1] == 0 and rise == sorted(rise, reverse=True)        # 旗は 下から 上へ
    assert r["move"][0]["spark"] < 0.01 and r["move"][-1]["spark"] < 0.01 and r["move"][2]["spark"] > 0.5   # きらきらは 出て 消える
    assert all(m["fade"] == 1 for m in r["move"])
    assert r["same"] == 0 and r["up"] == [2, 3]                                       # 新しく 出た かざり だけ が 育つ
    # 動きを へらす：場所・大きさは 動かさない（こさ だけ が 0 → 1）
    assert all(c["rise"] == 0 and c["grow"] == 1 and c["spread"] == r["calm"][0]["spread"] for c in r["calm"])
    fade = [c["fade"] for c in r["calm"]]
    assert fade[0] == 0 and fade[-1] == 1 and fade == sorted(fade)
    assert [c["spark"] for c in r["calm"]] == [m["spark"] for m in r["move"]]           # こさの 流れ（長さ）は 同じ


def test_reduced_motion_changes_only_opacity_never_place_or_size():
    r = node(PURE + r"""
const geo = (n, a) => { const g = mk(); S.draw(g, n, 200, 300, 96, 32, 2, 0, a); return g.rects; };
const key = rs => JSON.stringify(rs.map(x => x.slice(0, 5)));
const still = geo(3, null);
const calm = [0.02, 0.2, 0.5, 0.8, 0.98].map(p => geo(3, { p, from: 1, to: 2, calm: true }));
const move = [0.02, 0.2, 0.5].map(p => geo(3, { p, from: 1, to: 2, calm: false }));
const body = rs => rs.slice(0, still.length);
const spark = rs => rs.slice(still.length);
console.log(JSON.stringify({
  calmBody: calm.map(rs => key(body(rs)) === key(still)),                       // かざりは 止まった 絵と 同じ 場所・大きさ
  calmSpark: new Set(calm.map(rs => key(spark(rs)))).size,                      // きらきらも 動かない
  calmSparkN: calm.map(rs => spark(rs).length),
  calmAlpha: calm.map(rs => [Math.min(...rs.map(x => x[5])), Math.max(...spark(rs).map(x => x[5]))]),
  moveBody: move.map(rs => key(body(rs)) === key(still)),
  moveSpark: new Set(move.map(rs => key(spark(rs)))).size }));
""")
    assert r["calmBody"] == [True] * 5
    assert r["calmSpark"] == 1 and all(n == 30 for n in r["calmSparkN"])       # 十字 6つ（ふち 2 ＋ 色 2 ＋ まん中 1 の 四角）
    assert r["calmAlpha"][0][0] < 0.1 and r["calmAlpha"][2][0] > 0.8           # 新しい かざりは うすい → こい
    assert r["calmAlpha"][2][1] > 0.9 and r["calmAlpha"][4][1] < 0.1           # きらきらは こい → うすい
    assert r["moveBody"] == [False] * 3 and r["moveSpark"] == 3                # ふつうの 設定では 動く


def test_counting_rules():
    r = node(PURE + r"""
const M = 60000, t0 = 1765600000000;
const m = new Map(), log = [];
const step = (id, was, now, first) => { const ch = S.bump(m, id, was, now, first); log.push([ch, (m.get(id) || [0])[0]]); };
step('f-a', false, t0);                 // はじめて
step('f-a', true, t0 + 1 * M);          // 1分 あと：数えない
step('f-a', true, t0 + 9.9 * M);        // 10分 たつ 前：数えない
step('f-a', true, t0 + 10 * M);         // 10分：2回め
step('f-a', true, t0 + 10.5 * M);       // 数えた 時から 10分 たって いない
step('f-a', true, t0 + 20 * M);         // 3回め
step('f-b', true, t0, t0 - 30 * M);     // 記録の 無い めぐった 名所（さんぽの 記録に 30分 前）：2回め
step('f-c', true, t0, t0 - 2 * M);      // 2分 前に はじめて 着いた：まだ 1回
step('f-d', true, t0, NaN);             // さんぽの 記録の 時刻が こわれて いる：2回め
m.set('f-e', [5, t0 - 99 * M]); step('f-e', false, t0);        // さんぽの 記録が 消えた あとの はじめて：1回 から
m.set('f-f', [999, 0]); step('f-f', true, t0);                 // 上限
m.set('f-g', [2, t0 + 99 * M]); step('f-g', true, t0);         // 記録が 先の 時刻：数えずに 時刻を いまに 直す
step('__proto__', false, t0); step('f-h', false, NaN); step(7, false, t0);
console.log(JSON.stringify({ gap: S.GAP_MS, log, keys: [...m.keys()], count: [S.countOf(m, 'f-a', true), S.countOf(m, 'f-a', false), S.countOf(m, 'f-zz', true), S.countOf(m, 'f-zz', false)] }));
""")
    assert r["gap"] == 600000
    assert r["log"] == [[True, 1], [False, 1], [False, 1], [True, 2], [False, 2], [True, 3], [True, 2], [False, 1], [True, 2], [True, 1], [True, 999], [False, 2],
                        [False, 0], [False, 0], [False, 0]]
    assert "__proto__" not in r["keys"] and "f-h" not in r["keys"]
    assert r["count"] == [3, 0, 1, 0]                 # めぐって いない 名所は 0・めぐった 名所は 記録が 無くても 1


def test_saved_counts_survive_garbage_stale_and_other_shapes():
    r = node(PURE + r"""
const good = S.pack(new Map([['f-a', [3, 1765600000000]], ['f-b', [1, 5]]]));
const cases = { good, empty: '', nul: null, junk: '{broken', arr: '[1,2]', num: '5', str: '"x"', ver: good.replace('"v":1', '"v":2'), nov: '{"n":{"f-a":[3,1]}}', narr: '{"v":1,"n":[1,2]}', nstr: '{"v":1,"n":"x"}',
  mixed: JSON.stringify({ v: 1, n: { 'f-ok': [2, 9], 'f-neg': [-1, 9], 'f-zero': [0, 9], 'f-frac': [1.5, 9], 'f-str': ['3', 9], 'f-not': 3, 'f-nan': [3, null], 'F-UP': [3, 9], 'a b': [3, 9], '<img>': [3, 9], 'f-big': [1e9, 9], 'f-t': [3, -5] } }),
  proto: '{"v":1,"n":{"__proto__":[9,9],"constructor":[9,9],"f-a":[1,1]}}', many: JSON.stringify({ v: 1, n: Object.fromEntries(Array.from({ length: 900 }, (_, i) => ['f-' + i, [1, 1]])) }) };
const res = {};
for (const k of Object.keys(cases)) { const m = S.unpack(cases[k]); res[k] = Object.fromEntries(m); res[k + 'N'] = m.size; }
const a = S.merge(new Map([['f-a', [2, 10]], ['f-b', [4, 30]]]), new Map([['f-a', [3, 5]], ['f-c', [1, 7]]]));
console.log(JSON.stringify({ res, good, merged: Object.fromEntries(a), ver: S.VER }));
""")
    res = r["res"]
    assert res["good"] == {"f-a": [3, 1765600000000], "f-b": [1, 5]} and json.loads(r["good"])["v"] == r["ver"] == 1
    for k in ("empty", "nul", "junk", "arr", "num", "str", "ver", "nov", "narr", "nstr"):
        assert res[k + "N"] == 0, k                                           # こわれて いる・古い：空から（止まらない）
    assert res["mixed"] == {"f-ok": [2, 9], "f-big": [999, 9]}               # 読める 名所 だけ・回数は 上限 まで
    assert res["proto"] == {"constructor": [9, 9], "f-a": [1, 1]} or res["proto"] == {"f-a": [1, 1]}
    assert res["manyN"] == 400
    assert r["merged"] == {"f-a": [3, 10], "f-b": [4, 30], "f-c": [1, 7]}    # 多い ほうの 回数・新しい ほうの 時刻


# ---- 出典の 一覧 ----
def test_source_rows_are_plain_text_and_link_only_through_the_allow_list():
    r = node(PURE + r"""
const spots = [{ id: 'f-a', name: 'あ<b>城</b>', src: 'https://example.jp/a?x=1&y=<2>' }, { id: 'f-b', name: 'い', src: 'javascript:alert(1)' }, { id: 'f-c', name: 'う', src: 'https://ok.example/p' },
  { id: 'f-d', name: 'え' }, { id: 'f-e', name: '', src: 'https://x.example/' }, { id: 'f-f', name: 'お\u0000\n 寺', src: '  本の 名前 \u2028 1999  ' }, null, 5, { id: 'f-g', name: 'か', src: 7 }, { id: 'f-h', name: 'き'.repeat(99), src: 'x'.repeat(999) }];
const allow = u => (u === 'https://ok.example/p' ? u : '');
console.log(JSON.stringify({ none: S.sourceRows(spots, null), some: S.sourceRows(spots, allow), evil: S.sourceRows(spots, u => 'https://evil.example/'), boom: S.sourceRows(spots, () => { throw new Error('x'); }),
  bad: [S.sourceRows(null), S.sourceRows({}), S.sourceRows('x')], title: S.SRC_TITLE }));
""")
    none = r["none"]
    assert [x["name"] for x in none] == ["あ<b>城</b>", "い", "う", "お 寺", "き" * 60]           # 名前と 出典が そろった 名所 だけ・字は そのまま（HTML に しない）
    assert none[0]["text"] == "https://example.jp/a?x=1&y=<2>" and none[1]["text"] == "javascript:alert(1)" and none[3]["text"] == "本の 名前 1999"
    assert len(none[4]["text"]) == 300
    assert all(x["href"] == "" for x in none)                                 # 決まりが 無ければ ぜんぶ 字 だけ
    assert [x["href"] for x in r["some"]] == ["", "", "https://ok.example/p", "", ""]
    assert all(x["href"] == "" for x in r["evil"]) and all(x["href"] == "" for x in r["boom"])   # 決まりが ちがう 字を 返す・こける：リンクに しない
    assert r["bad"] == [[], [], []]
    assert r["title"] == "名所の 説明の 出典"


@pytest.mark.parametrize("city", CITIES)
def test_real_spot_sources_are_all_listed_and_none_becomes_a_link(city):
    # リンクに して よい サイトの 決まりは カードの 部品（gotouchi-cards.js の safeSource）を そのまま 使う
    cards = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
    m = re.search(r"  const CREDIT_HOSTS = \[.*?\];\n", cards, re.S)
    f = re.search(r"  function safeSource\(u\) \{.*?\n  \}\n", cards, re.S)
    assert m and f
    r = node(PURE + m.group(0) + f.group(0) + r"""
const spots = JSON.parse(fs.readFileSync(process.argv[1] + '-go/spots.json', 'utf8')).spots;
const rows = S.sourceRows(spots, safeSource);
console.log(JSON.stringify({ n: spots.length, rows: rows.length, same: rows.every((x, i) => x.name === spots[i].name && x.text === spots[i].src), links: rows.filter(x => x.href).length, long: Math.max(...rows.map(x => x.text.length)) }));
""", city)
    assert r["rows"] == r["n"] >= 20 and r["same"] is True
    assert r["links"] == 0                                                   # 名所の 出典の サイトは 許した 表に 無い：字 だけ
    assert r["long"] <= 300
    assert "safeSource" in MOD.read_text(encoding="utf-8")


DOM = r"""
// にせの 画面：要る 所 だけ。innerHTML に 書いたら 落ちる（字は textContent で 入れる）
const made = [];
function el(tag) {
  const e = { tag, children: [], parentNode: null, className: '', style: {}, hidden: false, open: false, _t: '',
    appendChild(c) { if (c.parentNode) c.parentNode.children.splice(c.parentNode.children.indexOf(c), 1); c.parentNode = this; this.children.push(c); return c; },
    get lastChild() { return this.children[this.children.length - 1] || null; },
    set textContent(v) { this._t = String(v); }, get textContent() { return this._t + this.children.map(c => c.textContent).join(''); },
    set innerHTML(v) { throw new Error('innerHTML'); },
    querySelector(q) { const hitc = c => q.split(',').some(s => s.trim().startsWith('.') && (' ' + c.className + ' ').includes(' ' + s.trim().slice(1) + ' ')); for (const c of this.children) { if (hitc(c)) return c; const d = c.querySelector(q); if (d) return d; } return null; } };
  made.push(e); return e;
}
const obs = [];
function bootDom(city, spots, safe) {
  const dex = el('div'), grid = el('div'); grid.className = 'gd-grid'; dex.appendChild(grid); dex.hidden = true;
  const body = el('body'), head = el('head');
  const document = { readyState: 'interactive', body, head, documentElement: head, createElement: el, getElementById: id => (id === 'gcDex' ? dex : null), addEventListener() {} };
  const window = { NSG_EDITION: { id: city }, localStorage: { getItem: () => null, setItem() {} }, nishioGo: { state: { visits: {} }, spots }, nishioGotouchiCards: safe ? { safeSource: safe } : undefined };
  class MutationObserver { constructor(f) { this.f = f; obs.push(this); } observe(t) { this.t = t; } takeRecords() { return []; } disconnect() { this.off = true; } }
  const ctx = vm.createContext({ window, document, console, Date, MutationObserver });
  vm.runInContext(fs.readFileSync('nishio-go/city-spots.js', 'utf8'), ctx);
  const place = () => { const c = el('button'); c.className = 'gd-cell gd-place'; return c; };
  const repaint = cells => { grid.children.length = 0; for (let i = 0; i < cells; i++) grid.appendChild(place()); for (const o of obs) if (!o.off && o.t === dex) o.f(); };
  return { S: window.nsgCitySpots, dex, grid, head, repaint, fire: () => { for (const o of obs) if (!o.off && o.t === dex) o.f(); } };
}
"""


def test_source_list_sits_closed_at_the_bottom_of_the_place_book_only():
    r = node("const fs = require('fs'), vm = require('vm');" + DOM + r"""
const spots = [{ id: 'f-a', name: '岡崎城', src: 'https://example.jp/a' }, { id: 'f-b', name: '<i>寺</i>', src: 'https://ok.example/p' }, { id: 'f-c', name: '駅' }];
const P = bootDom('okazaki', spots, u => (u === 'https://ok.example/p' ? u : ''));
const out = {};
const srcs = () => P.grid.children.filter(c => c.className === 'gd-srcs');
out.hidden = [P.S.mount(), srcs().length];                       // アルバムが 閉じて いる 間は 作らない
P.dex.hidden = false; P.repaint(0); out.otherTab = srcs().length;   // めぐり帳で ない 切りかえ（ます が 無い）
P.repaint(3);
const d = srcs()[0];
out.book = { n: srcs().length, last: P.grid.lastChild === d, tag: d.tag, open: d.open, summary: d.children[0].tag + ':' + d.children[0].textContent,
  rows: d.children[1].children.map(li => li.children.map(c => c.tag + ':' + c.textContent + (c.href ? '→' + c.href + ' ' + c.target + ' ' + c.rel : ''))) };
d.open = true; P.repaint(3);                                    // アルバムが 中身を 作り直した：同じ 欄を 付け直す（開いた まま）
out.again = { n: srcs().length, same: srcs()[0] === d, open: srcs()[0].open, last: P.grid.lastChild === d };
P.fire(); P.fire(); out.stable = srcs().length;
P.grid.style.display = 'none'; P.grid.children.length = 0; P.grid.appendChild(d); out.detail = P.S.mount();   // 大きな カードの 間は さわらない
out.css = P.head.children.length === 1 && /gd-srcs/.test(P.head.children[0].textContent);
console.log(JSON.stringify(out));
""")
    assert r["hidden"] == [False, 0] and r["otherTab"] == 0
    b = r["book"]
    assert b["n"] == 1 and b["last"] is True and b["tag"] == "details" and b["open"] is False
    assert b["summary"] == "summary:名所の 説明の 出典"
    assert b["rows"] == [["b:岡崎城", "span:https://example.jp/a"], ["b:<i>寺</i>", "a:https://ok.example/p→https://ok.example/p _blank noopener"]]
    assert r["again"] == {"n": 1, "same": True, "open": True, "last": True}
    assert r["stable"] == 1 and r["detail"] is False and r["css"] is True


def test_source_list_is_not_made_outside_the_three_cities_or_without_spots():
    r = node("const fs = require('fs'), vm = require('vm');" + DOM + r"""
const out = {};
for (const city of ['nishio', 'gamagori', 'takahama', 'kota']) { const n0 = obs.length; const P = bootDom(city, [{ id: 'f-a', name: 'あ', src: 'https://example.jp/a' }]); P.dex.hidden = false; P.repaint(3); out[city] = [obs.length - n0, P.grid.children.filter(c => c.className === 'gd-srcs').length, P.head.children.length, P.S.mount()]; }
const E = bootDom('anjo', []); E.dex.hidden = false; E.repaint(3); out.empty = E.grid.children.filter(c => c.className === 'gd-srcs').length;
const N = bootDom('anjo', [{ id: 'f-a', name: 'あ', src: 'https://example.jp/a' }], null); N.dex.hidden = false; N.repaint(2);   // カードの 部品が 無い：字 だけ
out.nosafe = N.grid.lastChild.children[1].children[0].children.map(c => c.tag);
console.log(JSON.stringify(out));
""")
    for name in OTHERS:
        assert r[name] == [0, 0, 0, False], name
    assert r["empty"] == 0 and r["nosafe"] == ["b", "span"]


# ---- ページの 中（着く・覚える・描く）----
@pytest.mark.parametrize("city", CITIES)
def test_arrival_counts_once_saves_and_keeps_the_game_reply(city):
    r = page(r"""
const city = process.argv[1], P = boot(city, 'ok');
out.wrapped = [P.G.checkinSpot !== P.orig[0], P.G.checkinDetour !== P.orig[1], P.S.state().wrapped];
out.far = [P.G.checkinSpot('f-x'), P.S.state().counts, P.S.state().anim, writes];           // とどかない：もとの 返事（false）の まま・数えない
out.first = [P.go('f-x'), P.log.slice(), P.S.state().counts['f-x'], writes];
out.saved = [...mem.keys()].map(k => [k, JSON.parse(mem.get(k))]);
out.flag = P.at('f-x').n;
P.G.reach.add('f-y'); out.detour = [P.G.checkinDetour('f-y', true), P.log[P.log.length - 1], P.S.state().counts['f-y']];
out.detourAgain = [P.G.checkinDetour('f-y', true), P.S.state().counts['f-y']];              // もう めぐった：もとの 返事（false）
out.timers = P.timers.length;
""", city)
    assert r["wrapped"] == [True, True, True]
    assert r["far"] == [False, {}, None, 0]
    assert r["first"] == [True, ["next", "toast:着いた f-x"], 1, 1]            # 行き先の えらび直し・知らせは もとの 順の まま（この 部品は 知らせを 出さない）
    assert r["saved"] == [[f"{city}-go:spotn", {"v": 1, "n": {"f-x": [1, 1765600000000]}}]]
    assert r["flag"] == 1
    assert r["detour"] == [True, "toast:寄り道 f-y ゆるめ", 1] and r["detourAgain"] == [False, 1]
    assert r["timers"] == 0                                                 # 予約・くり返しは 作らない（待たせる ものが 無い）


def test_revisits_grow_the_place_only_after_the_gap_and_reach_the_lantern():
    r = page(r"""
const P = boot('okazaki', 'ok'), M = 60000, seen = [];
const lamp = Object.values(P.S.ART.lamp.pal), tree = Object.values(P.S.ART.tree.pal);
for (let i = 0; i < 6; i++) { P.go('f-x'); T += 2000; const a = P.at('f-x'); seen.push([P.S.state().counts['f-x'], a.n, tree.some(c => has(a.rects, c)), lamp.some(c => has(a.rects, c))]); if (i === 1) { P.go('f-x'); P.go('f-x'); } T += 10 * M; }
out.seen = seen; out.writes = writes; out.saved = JSON.parse(mem.get('okazaki-go:spotn')).n['f-x'][0];
// 開き直す：回数を 読む
const Q = boot('okazaki', 'ok', { 'f-x': { t: 1 } }); out.back = [Q.S.state().counts, Q.at('f-x').n, Q.at('f-other').n];
// さんぽの 記録に だけ ある 名所（回数の 記録は 無い）：旗 1本
const R = boot('okazaki', 'ok', { 'f-old': { t: 1 } }); out.old = [R.at('f-old').n, R.S.state().counts['f-old'] || 0];
// 回数の 記録は ある のに さんぽの 記録に 無い 名所：出さない（めぐって いない 名所に かざりは 出ない）
out.gone = Q.at('f-x').n && (delete Q.G.state.visits['f-x'], Q.at('f-x').n);
""")
    assert r["seen"] == [[1, 1, False, False], [2, 1, False, False], [3, 2, True, False], [4, 2, True, False], [5, 3, True, True], [6, 3, True, True]]
    assert r["writes"] == 6 and r["saved"] == 6                              # 数えた とき だけ 書く（こま ごと には 書かない）
    assert r["back"] == [{"f-x": 6}, 3, 0]
    assert r["old"] == [1, 0]
    assert r["gone"] == 0


def test_arrival_animation_plays_for_1200ms_then_leaves_the_still_decoration():
    r = page(r"""
const P = boot('anjo', 'ok', undefined, process.argv[1] === 'calm' ? true : process.argv[1] === 'throw' ? 'throw' : false);
P.go('f-x');
out.calm = P.S.state().anim.calm;
out.other = P.at('f-other').rects.length;             // ほかの 名所は 動かない
const frames = [];
for (const ms of [0, 100, 400, 800, 1100, 1199, 1200, 1300, 5000]) { const t = T; T += ms; const a = P.at('f-x'); frames.push([ms, a.n, has(a.rects, SPARK), !!P.S.state().anim]); T = t; }
out.frames = frames;
T += 1300; P.at('f-x'); out.done = P.S.state().anim;
// 5回 つづけて こま を 描いても 保存は ふえない
const w = writes; for (let i = 0; i < 50; i++) P.at('f-x'); out.frameWrites = writes - w;
""", "move")
    f = {x[0]: x[1:] for x in r["frames"]}
    assert f[0][0] == 1 and f[100] == [1, True, True] and f[400] == [1, True, True] and f[800] == [1, True, True] and f[1100] == [1, True, True]
    assert f[1199] == [1, False, True]                                       # きらきらは さいごに 消える（動きは 1.2秒 まで）
    assert f[1200] == [1, False, False] and f[1300] == [1, False, False] and f[5000] == [1, False, False]   # 1.2秒で おわり、旗 だけ が のこる
    assert r["calm"] is False and r["other"] == 0 and r["done"] is None and r["frameWrites"] == 0


@pytest.mark.parametrize("mode", ["calm", "throw"])
def test_reduced_motion_keeps_the_same_1200ms(mode):
    r = page(r"""
const P = boot('hekinan', 'ok', undefined, process.argv[1] === 'calm' ? true : 'throw');
P.go('f-x');
out.calm = P.S.state().anim && P.S.state().anim.calm;
const frames = [];
for (const ms of [100, 600, 1100, 1199, 1200]) { const t = T; T += ms; const a = P.at('f-x'); frames.push([ms, has(a.rects, SPARK), !!P.S.state().anim, JSON.stringify(a.rects.filter(x => x[0] !== SPARK).slice(0, 12).map(x => x.slice(1, 5)))]); T = t; }
out.frames = frames;
T += 5000; out.still = JSON.stringify(P.at('f-x').rects.slice(0, 12).map(x => x.slice(1, 5)));
""", mode)
    fr = r["frames"]
    assert [x[:3] for x in fr] == [[100, True, True], [600, True, True], [1100, True, True], [1199, False, True], [1200, False, False]]   # 縮めない（きらきらは さいごに 消えて、1.2秒で おわる）
    if mode == "calm":
        assert r["calm"] is True
        assert all(x[3] == r["still"] for x in fr)                          # 旗は はじめから おわりの 場所・大きさ
    else:
        assert r["calm"] is False                                           # 設定が 読めない：ふつうの 動き（止まらない）


@pytest.mark.parametrize("mode", ["throwstore", "nostore", "badstore", "full"])
def test_storage_trouble_never_stops_arrival_or_drawing(mode):
    r = page(r"""
const P = boot('okazaki', process.argv[1]);
out.boot = [P.S.state().ed, P.S.state().wrapped];
out.go = [P.go('f-x'), P.log.slice(), P.S.state().counts];
out.draw = P.at('f-x').n; out.anim = !!P.S.state().anim;
T += 11 * 60000; out.go2 = [P.go('f-x'), P.S.state().counts['f-x']];
out.st = [P.S.state().kept, P.S.state().failed];
""", mode)
    assert r["boot"] == ["okazaki", True]
    assert r["go"] == [True, ["next", "toast:着いた f-x"], {"f-x": 1}]        # 着く こと・知らせは 今まで どおり
    assert r["draw"] == 1 and r["anim"] is True
    assert r["go2"] == [True, 2]                                            # 開いて いる 間は 覚える
    assert r["st"] == ([True, True] if mode == "full" else [False, False])


def test_broken_or_old_saved_counts_start_clean_and_get_replaced():
    r = page(r"""
const res = {};
for (const [name, raw] of [['junk', '{broken'], ['old', '{"v":0,"n":{"f-x":[9,1]}}'], ['shape', '{"v":1,"n":[3]}'], ['other', '{"v":1,"n":{"f-z":[4,7],"bad id":[4,7]}}']]) {
  mem.clear(); mem.set('okazaki-go:spotn', raw);
  const P = boot('okazaki', 'ok', { 'f-x': { t: T - 3600000 }, 'f-z': { t: 1 } });
  const before = [P.S.state().counts, P.at('f-x').n];
  P.go('f-x');
  res[name] = [before, P.S.state().counts, JSON.parse(mem.get('okazaki-go:spotn'))];
}
// ほかの タブが 先に 書いた 回数は 消さない（多い ほうを のこす）
mem.clear();
const A = boot('okazaki', 'ok'), B = boot('okazaki', 'ok');
A.go('f-a'); T += 11 * 60000; A.go('f-a'); B.go('f-b');
out.tabs = JSON.parse(mem.get('okazaki-go:spotn')).n;
// はじめて 着いた 名所は 保存に 多い 回数が 残って いても 1回 から
mem.set('okazaki-go:spotn', '{"v":1,"n":{"f-q":[5,1]}}');
const C = boot('okazaki', 'ok'); C.go('f-q'); out.fresh = [C.S.state().counts['f-q'], JSON.parse(mem.get('okazaki-go:spotn')).n['f-q'][0], C.at('f-q').n];
out.res = res;
""")
    for name in ("junk", "old", "shape"):
        before, after, saved = r["res"][name]
        assert before == [{}, 1] and after == {"f-x": 2} and saved["v"] == 1 and list(saved["n"]) == ["f-x"], name
    before, after, saved = r["res"]["other"]
    assert before == [{"f-z": 4}, 1] and after == {"f-z": 4, "f-x": 2} and set(saved["n"]) == {"f-z", "f-x"}
    assert {k: v[0] for k, v in r["tabs"].items()} == {"f-a": 2, "f-b": 1}
    assert r["fresh"] == [1, 1, 1]


@pytest.mark.parametrize("name", list(OTHERS) + ["none", "shop"])
def test_nishio_and_the_other_towns_are_untouched(name):
    r = page(r"""
const id = process.argv[1] === 'none' ? null : process.argv[1];
mem.set(id + '-go:spotn', '{"v":1,"n":{"f-x":[5,1]}}');
const r0 = reads, w0 = writes;
const P = boot(id, 'ok', { 'f-x': { t: 1 } });
out.same = [P.G.checkinSpot === P.orig[0], P.G.checkinDetour === P.orig[1]];
out.go = [P.go('f-x'), P.log.slice()];
out.draw = [P.at('f-x').n, P.at('f-x').rects.length, P.S.arrived('f-x', true), P.S.state().anim, P.S.wrap() && P.G.checkinSpot !== P.orig[0]];
out.io = [reads - r0, writes - w0]; out.ed = P.S.state().ed;
""", name)
    assert r["same"] == [True, True]                                        # ゲームの「着いた」は さわらない
    assert r["go"] == [True, ["toast:着いた f-x"]]
    assert r["draw"][:4] == [0, 0, False, None]
    assert r["io"] == [0, 0] and r["ed"] == ""


def test_a_failing_canvas_or_game_never_throws_into_the_engine():
    r = page(r"""
const P = boot('okazaki', 'ok', { 'f-x': { t: 1 } });
const bad = { get globalAlpha() { throw new Error('ctx'); }, fillRect() { throw new Error('ctx'); } };
out.bad = [P.S.spot(bad, 'f-x', 0, 0, 96, 32, 2, 0), P.S.spot(null, 'f-x', 0, 0, 96, 32, 2, 0), P.S.spot({ fillRect() {} }, undefined, NaN, NaN, NaN, NaN, NaN, 0), P.S.spot({ fillRect() {} }, '__proto__', 0, 0, 96, 32, 2, 0)];
P.window.nishioGo = null; out.nogame = P.at('f-x').n;
// ゲームが あとから 来た とき（読む 順が ちがう）：はじめの こま で つなぐ
const Q = boot('anjo', 'ok'); const G = Q.window.nishioGo; out.late0 = Q.S.state().wrapped;
// 着いた とき に 部品が こけても、着いた ことは 変わらない
const R = boot('hekinan', 'ok'); R.window.localStorage.setItem = () => { throw new Error('quota'); }; R.window.matchMedia = () => { throw new Error('mm'); };
out.boom = [R.go('f-x'), R.log.slice(), R.at('f-x').n];
out.args = (() => { const S = boot('okazaki', 'ok'); let got = null; const o = S.G.checkinDetour; S.G.reach.add('f-d'); return [S.G.checkinDetour('f-d', true), S.log[0]]; })();
""")
    assert r["bad"] == [0, 0, 0, 0] and r["nogame"] == 0 and r["late0"] is True
    assert r["boom"] == [True, ["next", "toast:着いた f-x"], 1]
    assert r["args"] == [True, "toast:寄り道 f-d ゆるめ"]                    # 2つめの 引数（ゆるめ）も そのまま わたす


def test_game_loaded_after_the_module_is_hooked_on_the_first_frame():
    r = node(r"""
const fs = require('fs'), vm = require('vm');
const window = { NSG_EDITION: { id: 'okazaki' }, localStorage: { getItem: () => null, setItem() {} } };
vm.runInContext(fs.readFileSync('nishio-go/city-spots.js', 'utf8'), vm.createContext({ window, console, Date }));
const S = window.nsgCitySpots, before = S.state().wrapped;
const state = { visits: {} };
window.nishioGo = { state, checkinSpot(id) { state.visits[id] = { t: 1 }; return true; } };
const orig = window.nishioGo.checkinSpot;
S.spot({ globalAlpha: 1, fillRect() {} }, 'f-x', 0, 0, 96, 32, 2, 0);
const r = window.nishioGo.checkinSpot('f-x');
console.log(JSON.stringify({ before, after: S.state().wrapped, wrapped: window.nishioGo.checkinSpot !== orig, r, n: S.state().counts['f-x'] }));
""")
    assert r == {"before": False, "after": True, "wrapped": True, "r": True, "n": 1}


# ---- つなぎ目（ほかの ファイル）----
@pytest.mark.parametrize("city", CITIES)
def test_city_pages_load_the_module_after_the_game_and_before_the_engine(city):
    html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
    tag = '<script defer src="nishio-go/city-spots.js"></script>'
    assert html.count(tag) == 1 and html.count("city-spots") == 1
    assert html.index(f'<script defer src="{city}-go/game.js"></script>') < html.index(tag) < html.index('<script defer src="nishio-go/min/pixel.js"></script>')
    assert '<script defer src="nishio-go/city-trail.js"></script>' in html and '<script defer src="nishio-go/city-cards.js"></script>' in html   # 前から ある 行は そのまま


@pytest.mark.parametrize("name", OTHERS)
def test_nishio_and_the_other_towns_do_not_load_the_module(name):
    assert "city-spots" not in (ROOT / f"{name}-go.html").read_text(encoding="utf-8")


def test_module_keeps_to_itself():
    src = MOD.read_text(encoding="utf-8")
    assert "http://" not in src and "fetch(" not in src and "XMLHttpRequest" not in src and "sendBeacon" not in src and "WebSocket" not in src
    assert "Audio" not in src and "innerHTML" not in src and "outerHTML" not in src and "insertAdjacentHTML" not in src and "navigator." not in src
    assert "alert(" not in src and "confirm(" not in src and "showModal" not in src and "role=\"dialog\"" not in src
    assert "setTimeout" not in src and "setInterval" not in src and "requestAnimationFrame" not in src   # 自分の 時計は 持たない（エンジンの こま に のる だけ）
    assert ".toast(" not in src and "selectGoal" not in src and "preventDefault" not in src and "stopPropagation" not in src
    assert re.findall(r"https://[^\s'\"/]*", src) == ["https://"] * src.count("https://")    # サイトの 名前は 書かない（^https:// の 確かめ だけ）
    assert "sessionStorage" not in src and "-go:walk" not in src.replace("（<版>-go:walk）", "")      # さんぽの 記録は 書きかえない


@pytest.mark.parametrize("path", ["nishio-go/pixel.js", "nishio-go/min/pixel.js"])
def test_engine_calls_the_module_only_in_city_editions(path):
    src = (ROOT / path).read_text(encoding="utf-8")
    assert src.count(HOOK) == 1 and src.count(EDGE) == 1 and src.count("nsgCitySpots") == 6   # つなぎは 2行 だけ（1行に 3回 ずつ 名前が 出る）
    i = src.index(HOOK)
    cull = "if (sx > w || sy > h || sx + size < 0 || sy + size < 0) continue;"
    e = src.index(EDGE)
    assert src[e + len(EDGE):src.index(cull, e)].split("\n", 1)[1].strip() == ""   # はしの つなぎは「画面の 外なら とばす」の すぐ 前
    mark = "if (collectedOf(s, G.state && G.state.visits)) { if (giant) collectedMarks.push([sx, sy, size, dpr]); else drawCollectedMark(sx, sy, size, dpr, !s.shop); }"
    j = src.rindex(mark, 0, i)
    assert src[j + len(mark):i].strip() == ""                                # 名所の 絵・✓ の 印の すぐ あと（画面に 入る 名所 だけ）
    assert src.rindex("if (sx > w || sy > h || sx + size < 0 || sy + size < 0) continue;", 0, i) > src.rindex("for (const s of spots) {", 0, i)


def test_min_copy_is_in_step():
    out = subprocess.run(["node", "tools/strip-nishio.js", "--check"], cwd=ROOT, capture_output=True, text=True, timeout=120)
    assert out.returncode == 0, out.stdout[-2000:] + out.stderr[-2000:]


@pytest.mark.parametrize("city", CITIES)
def test_city_game_files_still_offer_the_calls_the_module_hooks(city):
    src = (ROOT / f"{city}-go" / "game.js").read_text(encoding="utf-8")
    assert "    checkinSpot(id) {" in src and "    checkinDetour(id, slack) {" in src and "city-spots" not in src and "nsgCitySpots" not in src
    assert "state.visits[id] = { t: Date.now() };" in src                    # めぐった 名所の 記録の 形（回数は 持って いない）


def test_doc_is_written():
    doc = (ROOT / "docs" / "city-spots.md").read_text(encoding="utf-8")
    for word in ("city-spots.js", "spotn", "実機では 未確認", "運営者の 判断", "名所の 説明の 出典"):
        assert word in doc


# ---- 見直し（PR #1645）----
def test_a_saved_time_in_the_future_does_not_switch_off_the_ten_minute_gap():
    r = page(r"""
const M = 60000;
mem.set('okazaki-go:spotn', JSON.stringify({ v: 1, n: { 'f-x': [1, T + 365 * 24 * 60 * M] } }));   // 保存の 時刻が 1年 先
const P = boot('okazaki', 'ok', { 'f-x': { t: T - 60 * M } });
const seen = [];
for (let i = 0; i < 4; i++) { P.go('f-x'); seen.push([P.S.state().counts['f-x'], JSON.parse(mem.get('okazaki-go:spotn')).n['f-x'][1] - T]); T += 1000; }   // つづけて 4回 着く
out.seen = seen;
T += 10 * M; P.go('f-x'); out.after = [P.S.state().counts['f-x'], JSON.parse(mem.get('okazaki-go:spotn')).n['f-x'][0]];
// 開き直しても 直した 時刻の まま（先の 時刻に もどらない）
const Q = boot('okazaki', 'ok', { 'f-x': { t: 1 } }); Q.go('f-x'); out.again = Q.S.state().counts['f-x'];
""")
    assert [x[0] for x in r["seen"]] == [1, 1, 1, 1]                        # 先の 時刻の 記録が あっても、つづけて 着いて ふえない
    assert r["seen"][0][1] == 0 and all(x[1] <= 0 for x in r["seen"])       # 1回めで 時刻を いまに 直して 書く（保存の 先の 時刻が 勝たない）
    assert r["after"] == [2, 2] and r["again"] == 2                         # 直した 時刻から 10分 で 数える


def test_setting_the_clock_back_after_a_count_does_not_farm_visits():
    r = page(r"""
const M = 60000, P = boot('anjo', 'ok');
P.go('f-x'); T += 11 * M; P.go('f-x');               // 2回
const t2 = T;
T -= 24 * 60 * M;                                    // 時計を 1日 もどす
const seen = [];
for (let i = 0; i < 4; i++) { P.go('f-x'); seen.push(P.S.state().counts['f-x']); T += 1000; }
out.seen = seen; out.saved = JSON.parse(mem.get('anjo-go:spotn')).n['f-x']; out.back = out.saved[1] < t2;
T += 10 * M; P.go('f-x'); out.later = P.S.state().counts['f-x'];
""")
    assert r["seen"] == [2, 2, 2, 2] and r["saved"][0] == 2 and r["back"] is True
    assert r["later"] == 3


def test_decorations_are_drawn_while_any_part_is_on_screen_even_if_the_picture_is_off():
    r = page(r"""
const P = boot('okazaki', 'ok', { 'f-x': { t: 1 } });
mem.set('okazaki-go:spotn', '{"v":1,"n":{"f-x":[5,1]}}');
const Q = boot('okazaki', 'ok', { 'f-x': { t: 1 } }), S = Q.S, W = 780, H = 1688, size = 96, TL = 32;
const rects = [], g = { globalAlpha: 1, fillStyle: '', fillRect(x, y, w, h) { rects.push([x, y, w, h]); } };
const at = (sx, sy) => { rects.length = 0; const n = S.spot(g, 'f-x', sx, sy, size, TL, 2, 0, W, H); return [n, rects.length, rects.some(r => r[0] < W && r[1] < H && r[0] + r[2] > 0 && r[1] + r[3] > 0)]; };
const box = S.reach(0, 0, size, TL, 0, 2, false), boxA = S.reach(0, 0, size, TL, 0, 2, true);
out.box = box; out.wider = boxA[0] <= box[0] && boxA[2] > box[2] && boxA[1] < box[1];
out.mid = at(300, 300);
out.left1 = at(-size - 1, 300);                       // 名所の 絵は 左の 外（エンジンは 絵を とばす）：右の 木は まだ 見える
out.left2 = at(-box[2] - 1, 300);                     // 木も 外
out.right1 = at(W + 1, 300);                          // 絵は 右の 外：左の 旗・あかりは まだ 見える
out.right2 = at(W - box[0] + 1, 300);
out.top = at(300, -size - 10); out.bottom1 = at(300, H - box[3] + 5); out.bottom2 = at(300, H - box[1] + 1);
out.nobounds = at(-5000, -5000)[0] === 0 && (rects.length = 0, S.spot(g, 'f-x', -5000, -5000, size, TL, 2, 0) === 3);   // 画面の 大きさを もらわない ときは 自分では とばさない
// 着いた ときの きらきらは もっと 広い
Q.go('f-x'); const far = -boxA[2] + 5; out.sparkEdge = [at(far, 300)[0] > 0, far < -box[2]];
out.seen = [S.seen([0, 0, 10, 10], 100, 100), S.seen([-20, 0, -1, 10], 100, 100), S.seen([100, 0, 120, 10], 100, 100), S.seen([0, 100, 10, 120], 100, 100), S.seen([0, -20, 10, 0], 100, 100), S.seen([500, 500, 600, 600], undefined, undefined)];
""")
    assert r["box"][0] < 0 and r["box"][2] > 96 and r["wider"] is True          # かざりは 絵の 左右の 外に 出る
    assert r["mid"] == [3, r["mid"][1], True]
    assert r["left1"][0] == 3 and r["left1"][2] is True and r["left2"] == [0, 0, False]
    assert r["right1"][0] == 3 and r["right1"][2] is True and r["right2"] == [0, 0, False]
    assert r["top"] == [0, 0, False]                                           # 上の 外：かざりは 絵の 足もと なので 見えない
    assert r["bottom1"][0] == 3 and r["bottom2"] == [0, 0, False]
    assert r["nobounds"] is True and r["sparkEdge"] == [True, True]
    assert r["seen"] == [True, False, False, False, False, True]


def test_drawing_never_leaks_colour_or_opacity_into_the_map():
    r = page(r"""
const P = boot('okazaki', 'ok', { 'f-x': { t: 1 } });
const mk = boom => { const log = []; let depth = 0; return { log, get depth() { return depth; }, globalAlpha: 1, fillStyle: '#map', save() { depth++; log.push('save'); }, restore() { depth--; log.push('restore'); }, fillRect() { if (boom) throw new Error('ctx'); log.push('r'); } }; };
const a = mk(false); out.ok = [P.S.spot(a, 'f-x', 200, 300, 96, 32, 2, 0, 780, 1688), a.log[0], a.log[a.log.length - 1], a.depth, a.log.filter(x => x === 'save').length];
const b = mk(true); out.boom = [P.S.spot(b, 'f-x', 200, 300, 96, 32, 2, 0, 780, 1688), b.log, b.depth];           // 描く とちゅうで こけても もどす
const c = mk(false); out.none = [P.S.spot(c, 'f-none', 200, 300, 96, 32, 2, 0, 780, 1688), c.log.length];          // 描かない 名所では save も しない
const d = mk(false); out.off = [P.S.spot(d, 'f-x', -5000, 300, 96, 32, 2, 0, 780, 1688), d.log.length];
P.go('f-x'); const e = mk(false); P.S.spot(e, 'f-x', 200, 300, 96, 32, 2, 0, 780, 1688); out.anim = [e.log[0], e.log[e.log.length - 1], e.depth];
""")
    assert r["ok"] == [1, "save", "restore", 0, 1]
    assert r["boom"] == [0, ["save", "restore"], 0]
    assert r["none"] == [0, 0] and r["off"] == [0, 0]
    assert r["anim"] == ["save", "restore", 0]


def test_still_decorations_are_pasted_from_a_made_once_picture():
    r = node(PURE.replace("const window = {};", "const window = { NSG_EDITION: { id: 'okazaki' }, localStorage: { getItem: () => '{\"v\":1,\"n\":{' + [0,1,2,3,4,5,6,7].map(i => '\"f-s' + i + '\":[5,1]').join(',') + '}}', setItem() {} }, nishioGo: { state: { visits: Object.fromEntries([0,1,2,3,4,5,6,7].map(i => ['f-s' + i, { t: 1 }])) }, spots: [] } };") + r"""
let made = 0, inner = 0;
const count = () => { const c = { fill: 0, img: 0, imgs: [], globalAlpha: 1, fillStyle: '', save() {}, restore() {}, fillRect() { c.fill++; }, drawImage(cv, x, y) { c.img++; c.imgs.push([cv.width, cv.height, x, y]); } }; return c; };
const frame = () => { const c = count(); let n = 0; for (let i = 0; i < 8; i++) n += S.spot(c, 'f-s' + i, 40.3 + i * 90, 300.7, i % 2 ? 96 : 192, 32, 2, i % 2 ? 0 : 1, 780, 1688); return [c.fill, c.img, n, c.imgs]; };
const before = frame();                                            // 作りおき なし（じかに 描く）
S.setCanvas((w, h) => { made++; return { width: w, height: h, getContext: () => ({ fillStyle: '', fillRect() { inner++; } }) }; });
const first = frame(), again = frame(), third = frame();
// 作りおきと じかに 描く 絵は 同じ 場所（左上の かど）
const direct = (() => { S.setCanvas(null); const xs = []; const c = { globalAlpha: 1, fillStyle: '', fillRect(x, y) { xs.push([x, y]); } }; S.spot(c, 'f-s1', 130.3, 300.7, 96, 32, 2, 0, 780, 1688); return [Math.min(...xs.map(p => p[0])), Math.min(...xs.map(p => p[1]))]; })();
// 動いて いる 間は じかに 描く
S.setCanvas((w, h) => ({ width: w, height: h, getContext: () => ({ fillStyle: '', fillRect() {} }) }));
S.arrived('f-s0', true); const mv = count(); S.spot(mv, 'f-s0', 40, 300, 192, 32, 2, 1, 780, 1688);
// 作れない 画面：じかに 描く（止まらない）
S.setCanvas(() => { throw new Error('no canvas'); }); const fb = count(); const fbn = S.spot(fb, 'f-s1', 130, 300, 96, 32, 2, 0, 780, 1688);
S.setCanvas(() => ({ getContext: () => null })); const fb2 = count(); S.spot(fb2, 'f-s1', 130, 300, 96, 32, 2, 0, 780, 1688);
// 大きさが つぎつぎ 変わっても 作りおきは ふえ つづけない
S.setCanvas((w, h) => ({ width: w, height: h, getContext: () => ({ fillStyle: '', fillRect() {} }) })); for (let i = 0; i < 300; i++) S.spot(count(), 'f-s1', 130, 300, 40 + i, 32, 2, 0, 780, 1688);
console.log(JSON.stringify({ before: before.slice(0, 3), first: first.slice(0, 3), again: again.slice(0, 3), third: third.slice(0, 3), made, inner, imgs: again[3].slice(0, 2), direct, mv: [mv.fill > 50, mv.img], fb: [fbn, fb.fill > 50, fb.img, fb2.fill > 50, fb2.img], cache: S.cacheSize() }));
""")
    assert r["before"][1] == 0 and r["before"][0] > 600 and r["before"][2] == 24     # 前：8か所で fillRect 600回 より 多い／こま
    assert r["first"][:2] == [0, 8] and r["again"] == [0, 8, 24] and r["third"] == [0, 8, 24]   # 後：8か所で drawImage 8回・fillRect 0回
    assert r["made"] == 2 and r["inner"] == r["before"][0] // 4                       # 絵の 大きさ 2とおり ぶん だけ 作る（1回 だけ）
    assert r["imgs"][1][2:] == [r["direct"][0], r["direct"][1]]                       # はる 場所は じかに 描く ときの 左上と 同じ
    assert r["mv"] == [True, 0]
    assert r["fb"] == [3, True, 0, True, 0]
    assert r["cache"] <= 24


def test_saved_counts_reject_object_keys_cap_on_write_and_prune_unknown_places():
    r = node(PURE + r"""
const m = S.unpack('{"v":1,"n":{"constructor":[9,9],"prototype":[9,9],"__proto__":[9,9],"f-a":[1,1]}}');
const big = new Map(Array.from({ length: 900 }, (_, i) => ['f-' + i, [1, i]]));
const packed = JSON.parse(S.pack(big)).n, keys = Object.keys(packed);
const map = new Map([['f-a', [2, 1]], ['f-gone', [3, 1]], ['constructor', [3, 1]]]);
console.log(JSON.stringify({ keys: [...m.keys()], bump: [S.bump(new Map(), 'constructor', false, 5), S.bump(new Map(), 'prototype', false, 5)], n: keys.length, oldest: Math.min(...keys.map(k => packed[k][1])), 
  packBad: Object.keys(JSON.parse(S.pack(map)).n), pruned: [...S.prune(map, [{ id: 'f-a' }, { id: 'f-b' }, null, { id: 7 }]).keys()], keep: [S.prune(map, []).size, S.prune(map, null).size, S.prune(map, 'x').size] }));
""")
    assert r["keys"] == ["f-a"] and r["bump"] == [False, False]
    assert r["n"] == 400 and r["oldest"] == 500                              # 書く ときも 400か所 まで（新しい ほうを のこす）
    assert r["packBad"] == ["f-a", "f-gone"]
    assert r["pruned"] == ["f-a"] and r["keep"] == [3, 3, 3]                 # 表が 無い・空の ときは すてない


def test_saving_drops_places_that_left_the_spot_table_once_it_is_known():
    r = page(r"""
mem.set('okazaki-go:spotn', '{"v":1,"n":{"f-old":[4,1],"f-keep":[2,1]}}');
const P = boot('okazaki', 'ok', { 'f-keep': { t: 1 } });
P.go('f-x'); out.unknown = Object.keys(JSON.parse(mem.get('okazaki-go:spotn')).n).sort();     // 名所の 表が まだ：すてない
P.G.spots = [{ id: 'f-keep' }, { id: 'f-x' }, { id: 'f-y' }];
P.go('f-y'); out.known = Object.keys(JSON.parse(mem.get('okazaki-go:spotn')).n).sort(); out.counts = P.S.state().counts;
""")
    assert r["unknown"] == ["f-keep", "f-old", "f-x"]
    assert r["known"] == ["f-keep", "f-x", "f-y"] and r["counts"] == {"f-keep": 2, "f-x": 1, "f-y": 1}
