"""まちの 版（安城・碧南・岡崎）：行き先 までの 距離・行き先の 表・着いた ときの 知らせ（2026-12-12 店主の 通し遊び）。

店主が PC で 遊んで 見つけた こと：
・同じ 名所への 距離が 画面の 所 ごとに ちがう（札「あと 230m」・表「（250m）」）。矢印キーを 10回 押しても 表の 数が 変わらない。
  → 表は 開く 前と 着いた あと しか 書き直して いなかった。えらんで いる 行は、札と 同じ 時に 同じ 数へ 書き直す。
・表が「距離の 順に なって いない」→ まだの 名所（近い 順）の 下に めぐった 名所（近い 順）が 見出し なしで つづいて いた。見出しを 入れる。
・岡崎城の あと 龍城神社を えらんだ だけで 着いた ことに なり、行き先が つぎへ とんだ → 着いた ことに する のは そのまま、「すぐ そば だった」と 知らせる。
・お米の そばの「△21m」（⛰ の 字が 無い 端末の 形）は 標高。まちの 版 では「標高21m」と 字で 書く（西尾は そのまま）。
"""
import json
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CITIES = (("anjo", "ANJO_LINES"), ("hekinan", "HEKINAN_LINES"), ("okazaki", ""))
MIKAWA = re.compile(r"じゃん|だら|りん(?:$|[。、 ])|のん(?:$|[。、 ])|まい(?:$|[。、 ])|とる|どる|でね|んかった|ええ")

# えらぶ 所（select）の まね：並べ直し・見出しの 出し入れが 本物と 同じ ように 動く
DOM = r"""
const fs = require('fs'), vm = require('vm');
const made = [];
class El {
  constructor(tag) { this.tag = tag; this.children = []; this.textContent = ''; this.className = ''; this.disabled = false; this.hidden = false; this.ev = {}; this.attrs = {}; this.parentNode = null;
    this.classList = { add() {}, remove() {}, toggle() {}, contains: () => false }; made.push(this); }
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
const mkSel = ids => { const s = new El('select'); s.ownerDocument = document; s.value = ''; for (const v of ids) { const o = new El('option'); o.value = v; o.textContent = v; s.appendChild(o); } return s; };
"""

GAME = DOM + r"""
const CITY = process.argv[1], LINES = process.argv[2];
const flush = async () => { for (let i = 0; i < 10; i++) await new Promise(r => setImmediate(r)); };
const destination = new El('select'); destination.ownerDocument = document; destination.value = ''; destination.after = () => {};
const status = new El('p'); status.after = () => {};
const toast = new El('div'), label = new El('label');
Object.assign(document.els, { destination, walkStatus: status, toast, komeTalk: new El('p'), pxInfo: new El('div'), pxInfoBody: new El('div') });
document.querySelector = q => (/label/.test(q) ? label : null);
const mem = new Map();
window.localStorage = { getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, v), removeItem: k => mem.delete(k) };
window.NSG_EDITION = { id: CITY, center: [1, 1], region: { rings: [[[0, 0], [0, 10], [10, 10], [10, 0]]], bbox: {} } };
// いち：はじまりの 北 222m・に：いちの 北 56m（着いた あつかいの 74m の 中）・さん：いちの 北 445m
const SPOTS = { spots: [{ id: 's1', name: 'いち', lat: 1.002, lng: 1 }, { id: 's2', name: 'に', lat: 1.0025, lng: 1 }, { id: 's3', name: 'さん', lat: 1.006, lng: 1 }] };
let T = 1e12; const timers = [];
class FakeDate extends Date { static now() { return T; } }
const ctx = vm.createContext({ window, console, URL, document, AbortController, Date: FakeDate, fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve(SPOTS) }),
  Option: class extends El { constructor(name, id) { super('option'); this.textContent = name; this.value = id; } }, setInterval: () => 0, setTimeout: (f, ms) => { timers.push([f, ms]); return timers.length; }, clearTimeout: n => { if (timers[n - 1]) timers[n - 1][0] = null; } });
if (LINES) vm.runInContext(fs.readFileSync(CITY + '-go/lines.js', 'utf8'), ctx);
vm.runInContext(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'), ctx);
vm.runInContext(fs.readFileSync(CITY + '-go/game.js', 'utf8'), ctx);
const badge = () => { const e = made.find(x => x.className === 'walk-dist'); return e ? e.textContent : null; };
const picked = () => { const o = destination.options.find(x => x.value === destination.value); return o ? o.textContent : null; };
const num = t => { const m = /([\d.]+k?m)\D*$/.exec(t || ''); return m ? m[1] : null; };
const runTimers = () => { for (const t of timers.splice(0)) if (t[0] && t[1] < 1000) t[0](); };
(async () => {
  await flush();
  const G = window.nishioGo, out = {};
  SCENARIO
  console.log(JSON.stringify(out));
})().catch(e => { console.error(e); process.exit(1); });
"""


def node(js, *args):
    out = subprocess.run(["node", "-e", js, *args], cwd=ROOT, capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout)


def game(city, lines, scenario):
    return node(GAME.replace("SCENARIO", scenario), city, lines)


def test_goal_text_rewrites_only_the_selected_row_with_the_badge_number():
    r = node(WALK + r"""
const spots = [{ id: 'a', name: 'A', x: 500 }, { id: 'b', name: 'B', x: 100 }], dist = (m, s) => Math.abs(s.x - m.x);
const sel = mkSel(['a', 'b']); sel.value = 'a';
const b = W.distBadge(document), rows = [];
for (const x of [0, 6, 14, 250, 494, 495, 496, 1500, -494, -504, -549, -551, -2000]) {
  const t = W.goalText(sel, spots, { x }, dist, {}); b.set(dist({ x }, spots[0]));
  rows.push([t, b.el.textContent, sel.options.map(o => o.value).join(), sel.options[1].textContent]);
}
sel.value = 'a'; const visited = W.goalText(sel, spots, { x: 0 }, dist, { a: { t: 1 } });
sel.value = ''; const none = W.goalText(sel, spots, { x: 0 }, dist, {});
sel.value = 'zz'; const unknown = W.goalText(sel, spots, { x: 0 }, dist, {});
console.log(JSON.stringify({ rows, visited, none, unknown, nul: W.goalText(null, spots, { x: 0 }, dist, {}) }));
""")
    for text, badge, order, other in r["rows"]:
        m = re.fullmatch(r"A（([\d.]+k?m)）", text)
        assert m and badge == "あと " + m.group(1), (text, badge)   # 札と 表は いつも 同じ 数
        assert order == "a,b" and other == "b"                        # 並びと ほかの 行は さわらない
    assert [x[0] for x in r["rows"][:4]] == ["A（500m）", "A（490m）", "A（490m）", "A（250m）"]
    assert r["rows"][-1][0] == "A（2.5km）"
    assert r["visited"] == "✓ A（500m）"
    assert r["none"] == "" and r["unknown"] == "" and r["nul"] == ""


def test_visited_heading_sits_between_the_two_groups_and_is_never_doubled():
    r = node(WALK + r"""
const spots = [{ id: 'a', name: 'A', x: 500 }, { id: 'b', name: 'B', x: 100 }, { id: 'c', name: 'C', x: 50 }, { id: 'd', name: 'D', x: 300 }], dist = (m, s) => Math.abs(s.x - m.x);
const sel = mkSel(['a', 'b', 'c', 'd']); sel.value = 'a';
const go = v => { W.sortGoals(sel, spots, { x: 0 }, dist, v); const made = W.goalSep(sel, v); return { made, rows: sel.options.map(o => [o.value, o.textContent, !!o.disabled]), value: sel.value }; };
const out = { none: go({}), some: go({ c: { t: 1 }, d: { t: 1 } }), again: go({ c: { t: 1 }, d: { t: 1 } }), more: go({ c: { t: 1 }, d: { t: 1 }, b: { t: 1 } }) };
sel.value = ''; out.all = go({ a: { t: 1 }, b: { t: 1 }, c: { t: 1 }, d: { t: 1 } });
sel.value = 'b'; out.back = go({});
out.sep = W.SEP;
console.log(JSON.stringify(out));
""")
    sep = r["sep"]
    assert sep and r["none"]["made"] is False and [x[0] for x in r["none"]["rows"]] == ["c", "b", "d", "a"]
    for k in ("some", "again"):   # 並べ直しを くり返しても 見出しは 1つ・まだの 名所と めぐった 名所の 間
        assert r[k]["made"] is True and [x[0] for x in r[k]["rows"]] == ["b", "a", sep, "c", "d"], r[k]
        head = r[k]["rows"][2]
        assert head[2] is True and "めぐった" in head[1]          # えらべない 1行
        assert r[k]["rows"][3][1] == "✓ C（50m）" and r[k]["value"] == "a"
    assert [x[0] for x in r["more"]["rows"]] == ["a", sep, "c", "b", "d"]
    assert r["all"]["made"] is False and [x[0] for x in r["all"]["rows"]] == ["", "c", "b", "d", "a"]   # ぜんぶ めぐった：見出しは 出さない
    assert r["back"]["made"] is False and [x[0] for x in r["back"]["rows"]] == ["c", "b", "d", "a"]


def test_near_note_says_it_was_right_there():
    r = node(WALK + "console.log(JSON.stringify([W.nearNote('龍城神社', 60.4), W.nearNote('龍城神社', NaN)]));")
    assert r[0] == "🏁 龍城神社は すぐ そば（60m）。もう ついて いたよ"
    assert "（" not in r[1] and "龍城神社" in r[1]


@pytest.mark.parametrize("city,lines", CITIES)
def test_selected_row_follows_the_rice_like_the_badge(city, lines):
    r = game(city, lines, r"""
  out.goal = G.guide.id; out.start = [badge(), picked()];
  out.steps = [];
  for (const lat of [1.0001, 1.0003, 1.0006, 1.001, 1.0006, 1.0002]) { T += 600; G.moveTo(lat, 1); out.steps.push([badge(), picked()]); }
  // 0.5秒の 間引きの 中の さいごの 1歩：止まった あと（予約した 書き直し）で 追いつく
  T += 600; G.moveTo(1.0002, 1); T += 100; G.moveTo(1.0012, 1); out.mid = [badge(), picked()];
  runTimers(); out.settled = [badge(), picked()];
  out.order = destination.options.map(o => o.value);
""")
    assert r["goal"] == "f-s1"
    assert r["start"] == ["あと 220m", "いち（220m）"]
    want = ["210m", "190m", "160m", "110m", "160m", "200m"]
    assert [b for b, _ in r["steps"]] == ["あと " + w for w in want], r["steps"]
    assert [p for _, p in r["steps"]] == ["いち（%s）" % w for w in want], r["steps"]   # 前は「いち（220m）」の まま だった
    assert r["mid"] == ["あと 200m", "いち（200m）"]                      # 0.1秒 あとの 1歩は まだ（間引き）
    assert r["settled"] == ["あと 90m", "いち（90m）"]                    # 止まった あと、札も 表も さいごの 場所の 数
    assert r["order"] == ["f-s1", "f-s2", "f-s3"]                         # 動いて いる 間に 並びは 変えない


@pytest.mark.parametrize("city,lines", CITIES)
def test_picking_a_spot_already_in_reach_explains_itself(city, lines):
    r = game(city, lines, r"""
  T += 600; G.moveTo(1.002, 1);                         // いち に 着く
  out.first = G.checkinSpot('f-s1'); out.next = G.guide.id; out.toast1 = toast.textContent;
  // 表を 開く だけ・的が 入る だけ では 着かない・行き先も 変わらない
  destination.fire('pointerdown'); destination.fire('focus');
  out.openOnly = [G.checkinSpot('f-s2'), G.guide.id, Object.keys(G.state.visits).length];
  out.rows = destination.options.map(o => [o.value, o.textContent, !!o.disabled]);
  // に（56m 先）を えらぶ → 0.3秒 ごとの 見回りが 着いたかを 聞く
  destination.value = 'f-s2'; destination.fire('change');
  out.pickedGoal = G.guide.id; out.pickedRow = [badge(), picked()];
  out.near = G.checkinSpot('f-s2'); out.toast2 = toast.textContent; out.after = [G.guide.id, badge(), picked(), Object.keys(G.state.visits).length];
  // 遠い 名所は ふつう：えらんで、歩いて、着く
  T += 600; G.moveTo(1.004, 1); destination.value = 'f-s3'; destination.fire('change'); out.farNow = G.checkinSpot('f-s3');
  T += 600; G.moveTo(1.006, 1); out.far = G.checkinSpot('f-s3'); out.toast3 = toast.textContent;
""")
    assert r["first"] is True and r["next"] == "f-s3"            # となり（に）は とばして つぎは さん
    assert "すぐ そば" not in r["toast1"] and "いち" in r["toast1"]
    assert r["openOnly"] == [False, "f-s3", 1]
    values = [x[0] for x in r["rows"]]
    assert values[:2] == ["f-s2", "f-s3"] and values[3] == "f-s1" and r["rows"][2][2] is True   # まだ（近い 順）・見出し・めぐった
    assert r["rows"][0][1] == "に（60m）" and r["rows"][3][1].startswith("✓ いち（")
    assert r["pickedGoal"] == "f-s2" and r["pickedRow"] == ["あと 60m", "に（60m）"]
    assert r["near"] is True
    assert "に" in r["toast2"] and "すぐ そば（60m）" in r["toast2"], r["toast2"]     # 前は ふつうの「着いた」だけで、押し まちがいに 見えた
    assert "（2/3）" in r["toast2"] and "さん" in r["toast2"]                         # つぎの 行き先も 知らせる
    assert r["after"][0] == "f-s3" and r["after"][3] == 2
    assert num_of(r["after"][1]) == num_of(r["after"][2])
    assert r["farNow"] is False and r["far"] is True
    assert "すぐ そば" not in r["toast3"] and "さん" in r["toast3"] and "（3/3）" in r["toast3"]
    if lines:
        assert MIKAWA.search(r["toast2"]), r["toast2"]


def num_of(text):
    m = re.search(r"([\d.]+k?m)\D*$", text or "")
    return m.group(1) if m else None


@pytest.mark.parametrize("city,lines", CITIES)
def test_walking_into_a_picked_near_spot_after_leaving_is_a_normal_arrival(city, lines):
    r = game(city, lines, r"""
  T += 600; G.moveTo(1.002, 1); G.checkinSpot('f-s1');
  destination.value = 'f-s2'; destination.fire('change');
  T += 600; G.moveTo(1.0005, 1);                         // 見回りの 前に 220m はなれた
  out.away = G.checkinSpot('f-s2');
  T += 600; G.moveTo(1.0025, 1); out.back = G.checkinSpot('f-s2'); out.toast = toast.textContent;
""")
    assert r["away"] is False and r["back"] is True
    assert "すぐ そば" not in r["toast"] and "に" in r["toast"]


@pytest.mark.parametrize("name", ["anjo", "hekinan"])
def test_near_line_is_mikawa_dialect(name):
    r = node(DOM + "eval(fs.readFileSync(process.argv[1] + '-go/lines.js', 'utf8')); const L = window[process.argv[1].toUpperCase() + '_LINES']; console.log(JSON.stringify(L.arriveNear('宝珠寺', '60m')));", name)
    assert "宝珠寺" in r and "すぐ そば（60m）" in r and MIKAWA.search(r)
    assert not re.search(r"ぼく|ボク|僕|わたし|私|おれ|オレ|俺", r)


@pytest.mark.parametrize("path", ["nishio-go/pixel.js", "nishio-go/min/pixel.js"])
def test_height_board_is_spelled_out_in_city_editions_only(path):
    # お米の そばの 札を かく 3行を そのまま 動かす（board に わたす 字を 見る）
    js = r"""
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync(process.argv[1], 'utf8').split('\n');
const i = src.findIndex(l => l.trim().startsWith('const cityEd = typeof window'));
const j = src.findIndex((l, k) => k > i && l.trim().startsWith('board('));
if (i < 0 || j < 0 || j - i > 8) throw new Error('lines not found');
const code = src.slice(i, j + 1).join('\n');
const set = src.find(l => l.startsWith('const CITY_EDS = '));
const xs = {};
const run = (id, hm, arrow, noWindow) => { const got = []; const c = { board: (x, y, t) => { got.push(t); xs[id + (noWindow ? '-nw' : '')] = x; }, Math, Array, w: 0, cy: 0, T: 64, fs: 30, pad: 9, heroScr: { x: 0, y: 0 }, hm, arrow };
  if (!noWindow) c.window = { NSG_EDITION: id === null ? undefined : { id } };
  vm.runInNewContext(set + '\n{' + code + '}', c); return got[0]; };
console.log(JSON.stringify({ anjo: run('anjo', 21.4, ''), hekinan: run('hekinan', 3.26, ''), okazaki: run('okazaki', 21, ' ↘5%'), shop: run('shop', 21.4, ''), city: run('city', 21.4, ' ↘5%'), none: run(null, 21.4, ''), noWindow: run('anjo', 21.4, '', true), xs }));
"""
    r = node(js, path)
    assert r["anjo"] == "標高21m" and r["hekinan"] == "標高3.3m"
    assert r["okazaki"] == "標高21m 坂↘5%"
    assert r["shop"] == "⛰21m" and r["city"] == "⛰21m ↘5%" and r["none"] == "⛰21m"   # 西尾は 前と 同じ
    assert r["noWindow"] == "⛰21m"                                                     # window の 無い 所（テストの 取り出し）でも 止まらない
    # スマホ（390×844・dpr 3：1マス 64px・字 30px・余白 9px）で、まちの 版の 札の 左の はしが お米の 箱（右の はし ＝ 64px）に かからない。
    # まん中 合わせ（1.9マス ＝ 122px）の まま だと「標高21m」（3.5字 ＝ 105px）の 左の はしは 122 − 52.5 − 9 − 1 ＝ 59.5px で 箱に かかり、札が 出なかった
    for k, chars in (("anjo", 3.5), ("okazaki", 7.0)):
        assert r["xs"][k] - chars * 30 / 2 - 9 - 1 >= 64, (k, r["xs"][k])
    assert r["xs"]["shop"] == 122 and r["xs"]["anjo-nw"] == 122                         # 西尾の 札の 場所は 前と 同じ
