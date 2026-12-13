"""まちの 版（岡崎・安城・碧南）の「アルバム」の 足し（2026-12-13。運営者の 500案の no.107・113・118・123）。

・ここへ 行く（107）：アルバムの 中の 名所を 行き先に して アルバムを とじる。行き先の 表を えらんだ とき と 同じ 道（change）。お米は 動かさない。行き先に できない 場所には 出さない。
・あと 少し（113）：あと 1枚で そろう 名所を 3か所 まで。無ければ 出さない。
・きょう・この 7日（118）：カードの 記録と さんぽの 記録から 数える 1行。新しい 保存は 持たない。
・ぜんぶ 集めた 証（123）：ぜんぶ 持って いる とき だけ、アルバムの いちばん 上に。
どれも node で 本物の ファイル（city-album.js・各版の game.js・edition-walk.js・spots.json）を 動かして 確かめる（ブラウザは 使わない）。直す 前の ファイルでは 落ちる。
"""
import json
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CITIES = (("okazaki", ""), ("anjo", "ANJO_LINES"), ("hekinan", "HEKINAN_LINES"))
OTHERS = ("nishio", "gamagori", "takahama", "kota")
MOD = "nishio-go/city-album.js"

# 小さな にせの 画面（部品の 木・クラス・かんたんな さがし方 だけ）
DOM = r"""
const fs = require('fs'), vm = require('vm');
let muts = 0;
class El {
  constructor(tag, cls) { this.tag = tag; this.children = []; this.nodes = []; this.textContent = ''; this.className = cls || ''; this.disabled = false; this.hidden = false; this.ev = {}; this.attrs = {}; this.parentNode = null; this.nodeType = 1; this.style = {};
    const cls2 = new Set(); this.cls = cls2;
    this.classList = { add: c => { muts++; cls2.add(c); }, remove: c => cls2.delete(c), toggle() {}, contains: c => this.has(c) }; }
  has(c) { return this.cls.has(c) || String(this.className).split(/\s+/).includes(c); }
  appendChild(c) { muts++; if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  insertBefore(c, ref) { muts++; if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; const i = ref ? this.children.indexOf(ref) : -1; this.children.splice(i < 0 ? this.children.length : i, 0, c); return c; }
  removeChild(c) { muts++; this.children = this.children.filter(x => x !== c); c.parentNode = null; return c; }
  get firstChild() { return this.children[0] || null; }
  get firstElementChild() { return this.children[0] || null; }
  get childNodes() { return this.nodes.concat(this.children); }
  get options() { return this.children; }
  add(o) { this.appendChild(o); }
  setAttribute(k, v) { muts++; this.attrs[k] = String(v); }
  getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; }
  addEventListener(k, f) { (this.ev[k] = this.ev[k] || []).push(f); }
  fire(k, e) { for (const f of this.ev[k] || []) f(e || { type: k }); }
  dispatchEvent(e) { this.fired = (this.fired || 0) + 1; this.fire(e.type, e); return true; }
  focus() { El.active = this; }
  contains(x) { for (let e = x; e; e = e.parentNode) if (e === this) return true; return false; }
  get outerHTML() { return '<' + this.tag + '>' + this.textContent + '</' + this.tag + '>'; }
  get text() { return this.textContent + this.nodes.map(n => n.nodeValue).join('') + this.children.map(c => c.text).join(' '); }
  match(sel) { return sel.split(',').some(s => { s = s.trim().split(/\s+/).pop(); const m = /^([a-z]*)((?:\.[\w-]+)*)$/.exec(s); return !!m && (!m[1] || m[1] === this.tag) && m[2].split('.').filter(Boolean).every(c => this.has(c)); }); }
  all(sel, out = []) { for (const c of this.children) { if (c.match(sel)) out.push(c); c.all(sel, out); } return out; }
  querySelector(sel) { return this.all(sel)[0] || null; }
  querySelectorAll(sel) { return this.all(sel); }
  closest(sel) { for (let e = this; e; e = e.parentNode) if (e.match && e.match(sel)) return e; return null; }
}
// 本物の 部品が 作った HTML の 字を、にせの 部品の 木に する（タグ・class・ほかの 属性・字 だけ）
const dec = t => String(t).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
function parseInto(parent, html) {
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>|([^<]+)/g, VOID = new Set(['br', 'img', 'input', 'hr', 'path', 'rect', 'circle', 'line', 'polygon', 'polyline', 'ellipse', 'use', 'stop']);
  let cur = parent, m;
  while ((m = re.exec(html))) {
    if (m[4] !== undefined) { if (m[4].trim()) cur.nodes.push({ nodeType: 3, nodeValue: dec(m[4]) }); continue; }
    if (!m[2]) continue;
    const tag = m[2].toLowerCase();
    if (m[1]) { let e = cur; while (e !== parent && e.tag !== tag) e = e.parentNode; if (e !== parent) cur = e.parentNode; continue; }
    const e = new El(tag), ar = /([\w:-]+)(?:="([^"]*)")?/g; let a;
    while ((a = ar.exec(m[3]))) { if (a[1] === 'class') e.className = a[2] || ''; else if (a[1] === 'hidden') e.hidden = true; else if (a[1] === 'disabled') e.disabled = true; else e.attrs[a[1]] = dec(a[2] || ''); }
    cur.appendChild(e);
    if (!VOID.has(tag) && !/\/\s*$/.test(m[3])) cur = e;
  }
  return parent;
}
"""

# 版の game.js・edition-walk.js・名所の 表（spots.json）を 本物の まま 動かし、アルバム（#gcDex）は 骨組み だけ まねる（paintDex の ように 塗り直す たびに 中身を 作り直す）
HARNESS = DOM + r"""
const CITY = process.argv[1], LINES = process.argv[2], MODE = process.argv[3] || 'ok';
const flush = async () => { for (let i = 0; i < 12; i++) await new Promise(r => setImmediate(r)); };
const REAL = JSON.parse(fs.readFileSync(CITY + '-go/spots.json', 'utf8'));
let T = Date.UTC(2026, 11, 13, 3, 0, 0);   // 日本の 2026年12月13日 正午
const TODAY = Math.floor((T + 9 * 3600e3) / 86400000);
async function boot(mode, edition) {
  El.active = null;
  const lis = {}, body = new El('body'), head = new El('head');
  const document = { title: 'T｜x', body, head, hidden: false, els: {}, lis, get activeElement() { return El.active; }, getElementById(id) { return this.els[id] || null; }, querySelectorAll: () => [], querySelector: () => null,
    createElement: t => new El(t), createTextNode: t => ({ nodeType: 3, nodeValue: String(t) }), addEventListener(k, f) { (lis[k] = lis[k] || []).push(f); } };
  const destination = new El('select'); destination.ownerDocument = document; destination.value = ''; destination.after = () => {};
  const status = new El('p'); status.after = () => {};
  const toast = new El('div'), label = new El('label');
  Object.assign(document.els, { destination, walkStatus: status, toast, komeTalk: new El('p'), pxInfo: new El('div'), pxInfoBody: new El('div') });
  document.querySelector = q => (/label/.test(q) ? label : null);
  const window = { innerHeight: 844 };
  const mem = new Map();
  if (mode === 'throwstore') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no storage'); } });
  else if (mode === 'junkstore') { mem.set(CITY + '-go:walk', '{broken'); mem.set(CITY + '-go:nsg_gotouchi', '{broken'); mem.set(CITY + '-go:nsg_cityalbum', '{broken'); window.localStorage = { getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, v), removeItem: k => mem.delete(k) }; }
  else window.localStorage = { getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, v), removeItem: k => mem.delete(k) };
  const s0 = REAL.spots[0];
  if (edition !== '') window.NSG_EDITION = { id: edition || CITY, center: [s0.lat + 0.002, s0.lng], region: { name: 'てすと市', rings: [[[30, 130], [30, 140], [40, 140], [40, 130]]], bbox: {} } };
  class FakeDate extends Date { static now() { return T; } }
  const fetch = () => (mode === 'nospots' ? Promise.reject(new Error('offline')) : Promise.resolve({ ok: true, json: () => Promise.resolve(JSON.parse(JSON.stringify(REAL))) }));
  let observers = [];
  const frames = [];
  class MutationObserver { constructor(f) { this.f = f; observers.push(this); } observe() {} disconnect() { observers = observers.filter(o => o !== this); } takeRecords() { return []; } }
  const ctx = vm.createContext({ window, console, URL, document, AbortController, Date: FakeDate, fetch, MutationObserver,
    Option: class extends El { constructor(name, id) { super('option'); this.textContent = name; this.value = id; } }, setInterval: () => 0, setTimeout: () => 0, clearTimeout() {}, requestAnimationFrame: f => { frames.push(f); return frames.length; } });
  // カードの 部品（gotouchi-cards.js）の つなぎ の 代わり
  const S = { cards: [], got: [], when: {}, file: null, tab: 'book', closed: 0, drill: false, nocard: [] };
  window.nishioGotouchiCards = { cityCards: { list: () => S.cards, got: () => S.got.slice(), when: f => S.when[f], view: () => ({ file: dex.hidden ? null : S.file, back: false }) }, state: () => ({ tab: S.tab }), close: () => { S.closed++; dex.hidden = true; } };
  if (edition !== '' && mode !== 'nogame') {
    if (LINES) vm.runInContext(fs.readFileSync(CITY + '-go/lines.js', 'utf8'), ctx);
    vm.runInContext(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'), ctx);
    vm.runInContext(fs.readFileSync(CITY + '-go/game.js', 'utf8'), ctx);
  }
  vm.runInContext(fs.readFileSync('nishio-go/city-album.js', 'utf8'), ctx);
  await flush();
  // アルバムの 窓（#gcDex）の 骨組み
  const dex = new El('div', 'gd-city'), grid = new El('div', 'gd-grid'), det = new El('div', 'gd-detail'), foot = new El('footer');
  det.hidden = true; dex.hidden = true; dex.appendChild(grid); dex.appendChild(det); dex.appendChild(foot);
  const notify = () => { for (const o of observers.slice()) o.f([]); };
  function paint() {   // paintDex の まね：ますの 一覧 か 大きな カードを 作り直して、見はりを 呼ぶ
    for (const c of grid.children.slice()) grid.removeChild(c);
    for (const c of det.children.slice()) det.removeChild(c);
    if (S.file) {
      grid.style.display = 'none'; det.hidden = false;
      const act = new El('div', 'gd-actions'); act.appendChild(new El('button', 'gd-btn gd-back')); act.appendChild(new El('button', 'gd-btn gd-flip')); act.appendChild(new El('p', 'gd-credit'));
      det.appendChild(new El('button', 'gd-face gd-flip')); det.appendChild(act);
    } else {
      grid.style.display = ''; det.hidden = true;
      if (S.drill) grid.appendChild(new El('button', 'gd-btn gd-ekiback gd-placeback'));
      grid.appendChild(new El('div', 'gd-note'));
      for (const name of S.nocard) { const cell = new El('div', 'gd-cell gd-place gd-nocard'), no = new El('div', 'gc-no'); no.nodes.push({ nodeType: 3, nodeValue: name }); no.appendChild(new El('br')); no.nodes.push({ nodeType: 3, nodeValue: 'カードは まだ' }); cell.appendChild(new El('div', 'gd-ekino')); cell.appendChild(no); grid.appendChild(cell); }
    }
    notify();
  }
  const open = () => { document.els.gcDex = dex; if (!dex.parentNode) body.appendChild(dex); dex.hidden = false; S.file = null; notify(); paint(); };
  // 押す：document の click（つかむ 段）を 起こす。返り値：ほかへ わたさなかった か
  const click = (target, extra) => { let stopped = false; const ev = Object.assign({ type: 'click', target, defaultPrevented: false, stopPropagation() { stopped = true; }, preventDefault() {} }, extra || {}); for (const f of lis.click || []) f(ev); return stopped; };
  const frame = () => { const fs2 = frames.splice(0); for (const f of fs2) f(0); return fs2.length; };   // つぎの こま
  const key = (type, extra) => { for (const f of lis[type] || []) f(Object.assign({ type, key: 'Enter', repeat: false }, extra || {})); };
  // 本物の 部品が 作った HTML で 塗る（paintDex の 中身 その まま）
  const paintHTML = (gridHTML, detHTML) => {
    for (const c of grid.children.slice()) grid.removeChild(c);
    for (const c of det.children.slice()) det.removeChild(c);
    grid.nodes = []; det.nodes = [];
    if (detHTML) { grid.style.display = 'none'; det.hidden = false; parseInto(det, detHTML); } else { grid.style.display = ''; det.hidden = true; parseInto(grid, gridHTML); }
    notify();
  };
  const G = () => window.nishioGo;
  const top = () => grid.querySelector('.ca-top');
  const gos = root => (root || dex).querySelectorAll('.ca-go').map(b => ({ id: b.getAttribute('data-ca-spot'), t: b.textContent, label: b.getAttribute('aria-label'), type: b.type, tag: b.tag }));
  return { window, document, destination, status, toast, head, body, dex, grid, det, S, G, A: window.nsgCityAlbum, open, paint, paintHTML, frame, key, notify, click, top, gos, lis, mem, observers: () => observers.length };
}
const card = (file, place, extra) => Object.assign({ file, name: place || file, place: place || '', meisho: !!place, tile: { x: 10, y: 10 } }, extra || {});
// 名所 ごとに total 枚の カードを 作り、はじめの got 枚を 持って いる ことに する
function deal(B, rows) {
  B.S.cards = []; B.S.got = []; B.S.when = {};
  rows.forEach(([place, total, got, day], k) => { for (let i = 0; i < total; i++) { const f = 'c' + k + '-' + i + '.webp'; B.S.cards.push(card(f, place)); if (i < got) { B.S.got.push(f); if (day !== null) B.S.when[f] = day === undefined ? TODAY : day; } } });
}
(async () => {
  const out = {};
  SCENARIO
  console.log(JSON.stringify(out));
})().catch(e => { console.error(e); process.exit(1); });
"""

PURE = r"""
const fs = require('fs');
const window = {};
eval(fs.readFileSync('nishio-go/city-album.js', 'utf8'));
const A = window.nsgCityAlbum;
const spots = ['いち', 'に', 'さん', 'よん', 'ご'].map((name, i) => ({ id: 'f-s' + (i + 1), name, lat: 1 + i * 0.001, lng: 1 }));
const card = (file, place, extra) => Object.assign({ file, name: place || file, place: place || '', meisho: !!place, tile: { x: 10, y: 10 } }, extra || {});
const dist = (a, b) => Math.abs(a.lat - b.lat) * 111000;
const out = {};
SCENARIO
console.log(JSON.stringify(out));
"""


def node(js, *args):
    out = subprocess.run(["node", "-e", js, *args], cwd=ROOT, capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr[-3000:]
    return json.loads(out.stdout.strip().splitlines()[-1])


def run(city, lines, scenario, mode="ok"):
    return node(HARNESS.replace("SCENARIO", scenario), city, lines, mode)


def pure(scenario):
    return node(PURE.replace("SCENARIO", scenario))


# ---- no.107 ここへ 行く ----
@pytest.mark.parametrize("city,lines", CITIES)
def test_go_button_sets_the_goal_through_the_select_and_closes_the_album(city, lines):
    """押すと 行き先の 表が その 名所に なり、change が 1回 起きて（＝game.js の selectGoal）、案内の 文が 変わり、アルバムが とじる。お米は 動かない。"""
    r = run(city, lines, r"""
const B = await boot(MODE), G = B.G(), sp = G.spots;
const target = sp.find(s => !G.guide || s.id !== G.guide.id && s !== sp[0]);
deal(B, [[target.name, 3, 2]]);
let moved = 0; const mv = G.moveTo; G.moveTo = function () { moved++; return mv.apply(this, arguments); };
const me0 = JSON.stringify(G.me), before = G.guide ? G.guide.id : ''; out.status0 = B.status.textContent;
B.open();
const btn = B.top().querySelector('.ca-go');
out.before = before; out.want = target.id; out.btn = btn.getAttribute('data-ca-spot');
out.stopped = B.click(btn);
out.after = G.guide ? G.guide.id : ''; out.sel = B.destination.value; out.fired = B.destination.fired || 0;
out.status = B.status.textContent; out.name = target.name; out.closed = B.S.closed; out.hidden = B.dex.hidden;
out.me = JSON.stringify(G.me) === me0; out.moved = moved; out.goN = B.A.state().goN;
out.focusNow = B.document.activeElement === B.destination; out.frames = B.frame(); out.focus = B.document.activeElement === B.destination;
out.saved = JSON.parse(B.mem.get(CITY + '-go:walk') || '{}').guide || '';
""", "ok")
    assert r["before"] != r["want"] and r["btn"] == r["want"]
    assert r["after"] == r["want"] and r["sel"] == r["want"] and r["fired"] == 1
    assert r["status"].startswith("🏁 ") and "へ" in r["status"] and r["status"] != r["status0"]   # 案内の 文も 表で えらんだ とき と 同じに 変わる
    assert r["closed"] == 1 and r["hidden"] is True and r["stopped"] is True
    assert r["me"] is True and r["moved"] == 0, "お米を 動かして いる"
    assert r["focusNow"] is False and r["frames"] == 1, "フォーカスは つぎの こま で 移す（すぐ には 移さない）"
    assert r["focus"] is True, "とじた あとの フォーカスが 行き先の 表に 無い"
    assert r["goN"] == 1 and r["saved"] == r["want"]            # さんぽの 記録にも 行き先が 残る（表で えらんだ とき と 同じ）


def test_go_to_the_current_goal_only_closes():
    r = run("okazaki", "", r"""
const B = await boot(MODE), G = B.G();
out.ok = B.A.goTo(G.guide.id); out.fired = B.destination.fired || 0; out.closed = B.S.closed; out.guide = G.guide.id === B.destination.value;
""")
    assert r == {"ok": True, "fired": 0, "closed": 1, "guide": True}


def test_go_refuses_unknown_places_and_a_select_that_is_not_ready():
    """名所の 表に 無い id・表が まだ 使えない・その 行が 無い：行き先を 変えない・アルバムも とじない（こけない）。"""
    r = run("anjo", "ANJO_LINES", r"""
const B = await boot(MODE), G = B.G(), g0 = G.guide.id, other = G.spots.find(s => s.id !== g0);
out.unknown = B.A.goTo('f-nowhere'); out.empty = B.A.goTo(''); out.proto = B.A.goTo('__proto__');
B.destination.disabled = true; out.disabled = B.A.goTo(other.id); B.destination.disabled = false;
const row = B.destination.options.find(o => o.value === other.id); B.destination.removeChild(row);
out.norow = B.A.goTo(other.id); out.toast = B.toast.textContent;
out.guide = G.guide.id === g0; out.closed = B.S.closed; out.fired = B.destination.fired || 0;
const N = await boot('nospots');   // 名所の 表が 来なかった：ボタンは 出ない
deal(N, [['安城駅', 3, 2]]); N.open(); out.nospots = N.gos().length; out.nospotsGo = N.A.goTo('f-anjo-station');
""")
    assert r["unknown"] is False and r["empty"] is False and r["proto"] is False and r["disabled"] is False and r["norow"] is False
    assert r["guide"] is True and r["closed"] == 0 and r["fired"] == 0
    assert "変えられません" in r["toast"]
    assert r["nospots"] == 0 and r["nospotsGo"] is False


def test_pick_uses_the_select_like_a_person_would():
    """pick：しぼりで 外して ある 行は もどして から えらぶ。見出しの 行（押せない 行）・無い 行・使えない 表は えらばない。"""
    r = pure(r"""
function sel(ids, disabledIds) {
  const s = { disabled: false, options: ids.map(v => ({ value: v, disabled: (disabledIds || []).includes(v) })), _v: ids[0], fired: [], dispatchEvent(e) { this.fired.push(e.type + ':' + this._v); } };
  Object.defineProperty(s, 'value', { get() { return this._v; }, set(v) { if (this.options.some(o => o.value === v)) this._v = v; } });   // 本物の 表と 同じ：無い 値は 入らない
  return s;
}
const a = sel(['x', 'y', '-visited-'], ['-visited-']);
out.ok = A.pick(a, 'y'); out.okFired = a.fired;
out.missing = A.pick(a, 'z'); out.sep = A.pick(a, '-visited-'); out.blank = A.pick(a, ''); out.num = A.pick(a, 5); out.none = A.pick(null, 'x');
a.disabled = true; out.disabled = A.pick(a, 'x'); out.count = a.fired.length; out.value = a.value;
const b = sel(['x']), stash = [{ value: 'q', disabled: false }];
out.ensured = A.pick(b, 'q', { ensure(s, id) { const i = stash.findIndex(o => o.value === id); if (i >= 0) s.options.push(stash.splice(i, 1)[0]); } }); out.bFired = b.fired;
const c = sel(['x', 'y']);
out.badGuide = A.pick(c, 'y', { ensure() { throw new Error('boom'); } });
""")
    assert r["ok"] is True and r["okFired"] == ["change:y"]
    assert r["missing"] is False and r["sep"] is False and r["blank"] is False and r["num"] is False and r["none"] is False and r["disabled"] is False
    assert r["count"] == 1 and r["value"] == "y"
    assert r["ensured"] is True and r["bFired"] == ["change:q"]
    assert r["badGuide"] is True


def test_big_card_shows_go_only_for_places_the_player_may_know_and_can_go_to():
    r = pure(r"""
const cards = [card('a1', 'いち'), card('a2', 'いち'), card('b1', 'に'), card('x1', 'どこか'), card('n1', '')];
out.owned = A.showGo(cards[0], cards, ['a1'], spots, 'got');
out.sibling = A.showGo(cards[1], cards, ['a1'], spots, 'all');       // まだの カード だが、同じ 名所の カードを 持って いる
out.locked = A.showGo(cards[2], cards, ['a1'], spots, 'all');        // まだの 名所の カード：名前を 明かさない
out.book = A.showGo(cards[2], cards, ['a1'], spots, 'book');         // めぐり帳は 名前が 見えて いる
out.notSpot = A.showGo(cards[3], cards, ['x1'], spots, 'book');      // 行き先の 表に 無い 場所
out.noPlace = A.showGo(cards[4], cards, ['n1'], spots, 'got');
out.junk = [A.showGo(null, cards, [], spots, 'book'), A.showGo({ file: 'z', place: 5 }, null, null, null, 'book'), A.showGo(cards[0], cards, ['a1'], [], 'book')];
""")
    assert r["owned"] == "f-s1" and r["sibling"] == "f-s1" and r["book"] == "f-s2"
    assert r["locked"] == "" and r["notSpot"] == "" and r["noPlace"] == "" and r["junk"] == ["", "", ""]


@pytest.mark.parametrize("city,lines", CITIES)
def test_big_card_and_cardless_place_cells_get_the_button(city, lines):
    """大きな カード：もどる・裏を 見る の うしろ・出どころ の 前に 1つ。一覧に もどると 消える。カードの 無い 名所の ます：名所の 表に ある 名前 だけ。"""
    r = run(city, lines, r"""
const B = await boot(MODE), sp = B.G().spots;
deal(B, [[sp[1].name, 2, 1], ['どこか', 2, 1]]);
B.S.nocard = [sp[2].name, 'ない 場所', sp[3].name];
B.open();
out.cells = B.grid.querySelectorAll('.gd-nocard').map(c => B.gos(c).map(x => x.id)); out.want = [[sp[2].id], [], [sp[3].id]];
out.cellHas = B.grid.querySelectorAll('.gd-nocard').map(c => c.has('ca-has'));
B.paint(); B.paint(); out.again = B.grid.querySelectorAll('.gd-nocard').map(c => B.gos(c).length);
B.S.file = 'c0-0.webp'; B.paint();
const act = B.det.querySelector('.gd-actions');
out.order = act.children.map(c => c.className.split(' ').pop()); out.detId = B.gos(B.det).map(x => x.id); out.spot1 = sp[1].id;
B.paint(); out.once = B.gos(B.det).length;
B.S.file = 'c1-0.webp'; B.paint(); out.notSpot = B.gos(B.det).length;     // 行き先に できない 場所の カード
B.S.file = 'c0-1.webp'; B.paint(); out.sibling = B.gos(B.det).map(x => x.id);
B.S.file = null; B.paint(); out.back = B.gos(B.det).length;
const g = B.gos(B.grid.querySelector('.gd-nocard'))[0]; out.type = g.type; out.tag = g.tag; out.label = g.label; out.text = g.t;
""")
    assert r["cells"] == r["want"] and r["cellHas"] == [True, False, True] and r["again"] == [1, 0, 1]
    assert r["order"] == ["gd-back", "gd-flip", "ca-go", "gd-credit"] and r["detId"] == [r["spot1"]] and r["once"] == 1
    assert r["notSpot"] == 0 and r["sibling"] == [r["spot1"]] and r["back"] == 0
    assert r["type"] == "button" and r["tag"] == "button" and "行き先" in r["label"] and "ここへ 行く" in r["text"]


# ---- no.113 あと 少し ----
def test_nearly_lists_places_one_card_short_nearest_first_up_to_three():
    r = pure(r"""
const cards = [], got = [];
const put = (place, total, n, meisho) => { for (let i = 0; i < total; i++) { const f = place + i; cards.push(card(f, place, meisho === false ? { meisho: false } : {})); if (i < n) got.push(f); } };
put('ご', 3, 2); put('いち', 2, 1); put('に', 1, 0); put('さん', 2, 2); put('よん', 5, 4); put('どこか', 2, 1); put('', 4, 3);
out.all = A.nearly(cards, got, spots, 9, { lat: 1.0044, lng: 1 }, dist).map(r => [r.place, r.got, r.total, r.id]);
out.cap = A.nearly(cards, got, spots, A.NEAR_CAP, { lat: 1, lng: 1 }, dist).map(r => r.place);
out.two = A.nearly(cards, got, spots, 2, { lat: 1, lng: 1 }, dist).map(r => r.place);
out.noPos = A.nearly(cards, got, spots, 9).map(r => r.place);                       // 場所が 分からない：名所の 表の 順
out.badDist = A.nearly(cards, got, spots, 9, { lat: 1, lng: 1 }, () => { throw new Error('x'); }).map(r => r.place);
put('に', 1, 1); out.single = A.nearly(cards, got, spots, 9).some(r => r.place === 'に');
const c2 = [card('p0', 'いち', { meisho: false }), card('p1', 'いち', { meisho: false })];
out.notMeisho = A.nearly(c2, ['p0'], spots, 9).length;                              // 名所カード で ない カードは 数えない（めぐり帳と 同じ 数え方）
out.junk = [A.nearly(null, null, null).length, A.nearly([null, 5, {}, { file: 'x', place: 7, meisho: true }], ['x'], spots).length, A.nearly(cards, 'いち0', spots, 9).length];
out.capConst = A.NEAR_CAP;
""")
    assert r["all"] == [["ご", 2, 3, "f-s5"], ["よん", 4, 5, "f-s4"], ["いち", 1, 2, "f-s1"]]
    assert r["cap"] == ["いち", "よん", "ご"] and r["two"] == ["いち", "よん"] and r["capConst"] == 3
    assert r["noPos"] == ["いち", "よん", "ご"] and r["badDist"] == ["いち", "よん", "ご"]
    assert r["single"] is False and r["notMeisho"] == 0 and r["junk"] == [0, 0, 0]


@pytest.mark.parametrize("city,lines", CITIES)
def test_nearly_section_shows_names_counts_and_buttons_and_hides_when_empty(city, lines):
    r = run(city, lines, r"""
const B = await boot(MODE), G = B.G(), sp = G.spots;
B.open(); out.newTop = !!B.top(); out.newGo = B.gos().length;                         // はじめての 人：何も 出ない
deal(B, [[sp[5].name, 3, 2, null], [sp[1].name, 2, 1, null], [sp[2].name, 1, 0], [sp[3].name, 2, 2, null], [sp[4].name, 4, 3, null], [sp[6].name, 2, 1, null], ['どこか', 2, 1, null]]);
B.paint();
const near = B.top().querySelector('.ca-near');
out.first = B.grid.firstElementChild === B.top();
out.head = near.querySelector('b').textContent; out.group = near.getAttribute('role') + '|' + near.getAttribute('aria-label');
out.btns = B.gos(near).map(x => [x.id, x.t]);
const pool = [[sp[5], 2, 3], [sp[1], 1, 2], [sp[4], 3, 4], [sp[6], 1, 2]].map(([s, g, t]) => ({ s, g, t, m: Math.round(G.dist(G.me, s)) })).sort((a, b) => a.m - b.m || sp.indexOf(a.s) - sp.indexOf(b.s)).slice(0, 3);
out.want = pool.map(p => [p.s.id, '🏁 ' + p.s.name + ' ' + p.g + '/' + p.t + '枚']);
out.recent = !!B.top().querySelector('.ca-recent');                                   // 日の 記録が 無い・着いて いない：1行は 出ない
deal(B, [[sp[3].name, 2, 2, null], [sp[2].name, 1, 0]]); B.paint(); out.goneTop = !!B.top();
""")
    assert r["newTop"] is False and r["newGo"] == 0
    assert r["first"] is True and "あと 1枚" in r["head"] and r["group"] == "group|あと 少し"
    assert r["btns"] == r["want"] and len(r["btns"]) == 3
    assert r["recent"] is False and r["goneTop"] is False


def test_top_section_survives_repaints_and_steps_aside_inside_a_place():
    """塗り直しの たびに 同じ 欄を 置き直す（ふやさない）。何も 変わって いなければ 画面を さわらない。1つの 場所の 中（← もどる）では 出さない。"""
    r = run("hekinan", "HEKINAN_LINES", r"""
const B = await boot(MODE), sp = B.G().spots;
deal(B, [[sp[1].name, 2, 1]]);
B.open(); const t0 = B.top();
B.paint(); B.paint(); out.same = B.top() === t0; out.count = B.grid.querySelectorAll('.ca-top').length; out.first = B.grid.firstElementChild === t0;
const m0 = muts; for (const f of [1, 2, 3]) B.A.decorate(); out.idle = muts - m0;      // 見はりが 何度 呼ばれても 何も 足さない
B.S.drill = true; B.paint(); out.drill = !!B.top(); out.drillFirst = B.grid.firstElementChild.className;
B.S.drill = false; B.paint(); out.back = B.top() === t0 && B.grid.firstElementChild === t0;
B.dex.hidden = true; deal(B, []); B.paint(); out.hiddenKept = true;
""")
    assert r["same"] is True and r["count"] == 1 and r["first"] is True and r["idle"] == 0
    assert r["drill"] is False and "gd-ekiback" in r["drillFirst"] and r["back"] is True


@pytest.mark.parametrize("city,lines", CITIES)
def test_top_section_only_in_the_meguri_tab(city, lines):
    """上の 欄（あと 少し・1行・証）は めぐり帳 だけ。ほかの 切りかえ では 出さない（大きな カードの「ここへ 行く」は どの 切りかえ でも）。"""
    r = run(city, lines, r"""
const B = await boot(MODE), sp = B.G().spots;
deal(B, [[sp[1].name, 2, 1, TODAY]]);
B.open(); const t0 = B.top(); out.book = !!t0 && !!t0.querySelector('.ca-near') && !!t0.querySelector('.ca-recent');
out.other = {};
for (const tab of ['got', 'meisho', 'eki', 'all', '']) { B.S.tab = tab; B.paint(); out.other[tab] = !!B.top() || B.grid.querySelectorAll('.ca-near').length + B.grid.querySelectorAll('.ca-recent').length + B.grid.querySelectorAll('.ca-cert').length > 0; }
B.S.tab = 'got'; B.S.file = 'c0-0.webp'; B.paint(); out.detail = B.gos(B.det).length; B.S.file = null;
deal(B, [[sp[1].name, 2, 2, TODAY]]); B.paint(); out.certOther = B.grid.querySelectorAll('.ca-cert').length;
B.S.tab = 'book'; B.paint(); out.certBook = B.grid.querySelectorAll('.ca-cert').length; out.first = B.grid.firstElementChild === B.top();
B.window.nishioGotouchiCards.state = () => { throw new Error('x'); }; B.paint(); out.broken = !!B.top();
""")
    assert r["book"] is True
    assert r["other"] == {"got": False, "meisho": False, "eki": False, "all": False, "": False}
    assert r["detail"] == 1 and r["certOther"] == 0 and r["certBook"] == 1 and r["first"] is True
    assert r["broken"] is False                                         # 切りかえが 分からない ときは 出さない


def test_focus_goes_to_the_goal_select_only_when_it_can_take_it():
    r = run("hekinan", "HEKINAN_LINES", r"""
const B = await boot(MODE), G = B.G(), a = G.spots.find(s => s.id !== G.guide.id);
B.destination.focus = undefined; out.noFocus = B.A.goTo(a.id); out.active0 = B.document.activeElement === null;
const b = G.spots.find(s => s.id !== G.guide.id);
B.destination.focus = () => { throw new Error('x'); }; out.throws = B.A.goTo(b.id);
out.bad = B.A.goTo('f-nowhere'); out.active1 = B.document.activeElement === null; out.closed = B.S.closed;
""")
    assert r == {"noFocus": True, "active0": True, "throws": True, "bad": False, "active1": True, "closed": 2}


# ---- no.118 きょう・この 7日 ----
def test_recent_counts_cards_by_their_day_and_places_by_arrival_time():
    r = pure(r"""
const D = 20800, ms = d => d * 86400000 - 9 * 3600e3 + 3600e3;   // その 日の 日本の 1時
const cards = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map(f => card(f, 'いち'));
const when = { a: D, b: D, c: D - 1, d: D - 6, e: D - 7, f: D + 1, h: D, zz: D };   // g：日の 記録なし・h：持って いない・zz：表に 無い
const visits = { 'f-s1': { t: ms(D) }, 'f-s2': { t: ms(D) + 22 * 3600e3 }, 'f-s3': { t: ms(D - 6) }, 'f-s4': { t: ms(D - 7) }, 'f-s5': { t: ms(D + 1) }, 'f-gone': { t: ms(D) } };
out.r = A.recent(cards, ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'zz', 'a'], when, visits, spots, D);
out.fn = A.recent(cards, ['a', 'c'], f => when[f], {}, spots, D);
out.parts = A.recentParts(out.r); out.zero = A.recentParts(A.recent(cards, [], when, {}, spots, D)); out.none = A.recentParts(null);
out.onlyOld = A.recentParts(A.recent(cards, ['e'], when, { 'f-s4': { t: ms(D - 7) } }, spots, D));
out.day = [A.jstDay(Date.UTC(2026, 11, 13, 14, 59)), A.jstDay(Date.UTC(2026, 11, 13, 15, 0))];   // 日本の 23:59 と つぎの 日の 0:00
""")
    assert r["r"] == {"cardsToday": 2, "cardsWeek": 4, "placesToday": 2, "placesWeek": 3}
    assert r["fn"] == {"cardsToday": 1, "cardsWeek": 2, "placesToday": 0, "placesWeek": 0}
    assert r["parts"] == ["きょう：カード 2枚・名所 2か所", "この 7日：カード 4枚・名所 3か所"]
    assert r["zero"] == [] and r["none"] == [] and r["onlyOld"] == []
    assert r["day"][1] == r["day"][0] + 1


def test_recent_tolerates_missing_broken_and_old_records():
    r = pure(r"""
const D = 20800, cards = [card('a', 'いち'), card('b', 'に')];
const zero = { cardsToday: 0, cardsWeek: 0, placesToday: 0, placesWeek: 0 };
const same = x => JSON.stringify(x) === JSON.stringify(zero);
out.a = same(A.recent(null, null, null, null, null, D));
out.b = same(A.recent(cards, ['a', 'b'], { a: 'きょう', b: NaN }, { 'f-s1': 5, 'f-s2': { t: 'x' }, 'f-s3': null, 'f-s4': { t: -1 }, 'f-s5': { t: Infinity } }, spots, D));
out.c = same(A.recent(cards, ['a'], () => { throw new Error('x'); }, 'junk', spots, D));
out.d = same(A.recent(cards, ['a'], { a: D }, {}, spots, NaN));
out.e = same(A.recent('cards', 'got', 7, 7, 'spots', D));
out.f = same(A.recent([card('__proto__', 'いち')], ['__proto__'], JSON.parse('{"__proto__":' + D + '}'), JSON.parse('{"__proto__":{"t":1}}'), [{ id: '__proto__', name: 'x' }], D));
""")
    assert all(r.values()), r


@pytest.mark.parametrize("city,lines", CITIES)
def test_recent_line_reads_card_days_and_real_arrivals(city, lines):
    """本物の game.js で 着いた 名所（着いた 時刻つき）と、カードの あつめた日 から 1行が 出る。字は 部品の 字（textContent）。"""
    r = run(city, lines, r"""
const B = await boot(MODE), G = B.G(), sp = G.spots;
// 本物の 着き方：行き先に えらんで、その 場所で checkinSpot
const arrive = s => { B.destination.value = s.id; B.destination.fire('change'); T += 600; G.moveTo(s.lat, s.lng); return G.checkinSpot(s.id); };
out.arr = [arrive(sp[1]), arrive(sp[2])];
T += 3 * 86400000; out.arr.push(arrive(sp[3]));                                       // 3日 あと に もう 1か所
deal(B, [[sp[1].name, 2, 2, TODAY], [sp[2].name, 3, 1, TODAY + 3], [sp[3].name, 2, 1, TODAY - 30], [sp[4].name, 2, 1, null]]);
B.open();
const p = B.top().querySelector('.ca-recent');
out.spans = p.children.map(c => [c.tag, c.textContent]); out.tag = p.tag;
""")
    assert r["arr"] == [True, True, True]
    assert r["tag"] == "p" and r["spans"] == [["span", "きょう：カード 1枚・名所 1か所"], ["span", "この 7日：カード 3枚・名所 3か所"]]


# ---- no.123 ぜんぶ 集めた 証 ----
def test_complete_needs_every_card_and_only_dates_what_was_recorded():
    r = pure(r"""
const cards = [card('a', 'いち'), card('b', ''), card('c', 'に')];
out.done = A.complete(cards, ['c', 'a', 'b', 'old'], { a: 20790, b: 20800, c: 20795 });
out.short = A.complete(cards, ['a', 'b'], { a: 1, b: 2 });
out.noDate = A.complete(cards, ['a', 'b', 'c'], { a: 20790, b: 20800 });              // 1枚 日の 記録が 無い：日は 出さない（作らない）
out.badDate = A.complete(cards, ['a', 'b', 'c'], { a: 20790, b: 20800, c: 9e9 });
out.empty = [A.complete([], [], {}), A.complete(null, null, null), A.complete([null, {}], ['x'], {})].map(x => x.done);
out.dup = A.complete([card('a', 'いち'), card('a', 'いち')], ['a'], { a: 20800 });
out.parts = A.certParts('てすと市', out.done); out.partsNoDate = A.certParts('てすと市', out.noDate); out.partsNot = A.certParts('てすと市', out.short);
out.noCity = A.certParts('', out.done)[1]; out.dayText = [A.dayText(20800), A.dayText(0), A.dayText('x'), A.dayText(9e9)];
""")
    assert r["done"] == {"done": True, "n": 3, "day": 20800}
    assert r["short"]["done"] is False
    assert r["noDate"] == {"done": True, "n": 3, "day": 0} and r["badDate"]["day"] == 0
    assert r["empty"] == [False, False, False] and r["dup"] == {"done": True, "n": 1, "day": 20800}
    assert r["parts"] == ["ぜんぶ 集めた 証", "てすと市の ご当地カード", "ぜんぶで 3枚", "2026年12月13日に そろいました"]
    assert r["partsNoDate"][3] == "" and r["partsNot"] == [] and r["noCity"] == "ご当地カード"
    assert r["dayText"] == ["2026年12月13日", "", "", ""]


@pytest.mark.parametrize("city,lines", CITIES)
def test_certificate_block_only_when_complete_and_only_inside_the_album(city, lines):
    r = run(city, lines, r"""
const B = await boot(MODE), sp = B.G().spots;
deal(B, [[sp[1].name, 2, 1, TODAY - 2], [sp[2].name, 1, 1, TODAY - 5]]);
B.open(); out.before = !!B.grid.querySelector('.ca-cert'); out.nearBefore = B.gos(B.top()).length;
deal(B, [[sp[1].name, 2, 2, TODAY - 2], [sp[2].name, 1, 1, TODAY - 5]]); B.S.cards.push(card('loose.webp', '')); B.S.got.push('loose.webp'); B.S.when['loose.webp'] = TODAY - 1;
B.paint();
const c = B.grid.querySelector('.ca-cert');
out.first = B.grid.firstElementChild === B.top() && B.top().firstElementChild === c;
out.lines = c.children.map(x => x.textContent); out.tags = c.children.map(x => x.tag).join(','); out.role = c.getAttribute('role') + '|' + c.getAttribute('aria-label');
out.near = !!B.top().querySelector('.ca-near');
out.outside = B.body.children.filter(x => x !== B.dex).length + B.head.children.filter(x => x.tag !== 'style').length;   // 窓・札を ページに 足して いない
delete B.S.when['loose.webp']; B.paint(); out.noDate = B.grid.querySelector('.ca-cert').children.map(x => x.textContent);
B.S.cards.push(card('new.webp', sp[3].name)); B.paint(); out.after = !!B.grid.querySelector('.ca-cert');                 // カードが ふえた：もう「ぜんぶ」では ない
""")
    assert r["before"] is False and r["nearBefore"] == 1
    assert r["first"] is True and r["role"] == "group|ぜんぶ 集めた 証" and r["tags"] == "b,span,span,span"
    assert r["lines"] == ["🏅 ぜんぶ 集めた 証", "てすと市の ご当地カード", "ぜんぶで 4枚", "2026年12月12日に そろいました"]
    assert r["near"] is False and r["outside"] == 0
    assert r["noDate"] == ["🏅 ぜんぶ 集めた 証", "てすと市の ご当地カード", "ぜんぶで 4枚"]
    assert r["after"] is False


def test_nothing_is_added_while_the_album_is_closed():
    """遊んで いる 間（アルバムが とじて いる）は 何も 足さない：証も 欄も ボタンも 作らない。"""
    r = run("okazaki", "", r"""
const B = await boot(MODE), sp = B.G().spots;
deal(B, [[sp[1].name, 2, 2, TODAY]]);
const m0 = muts;
B.document.els.gcDex = B.dex; B.body.appendChild(B.dex); const m1 = muts; B.dex.hidden = true; B.S.nocard = [sp[2].name];
B.paint(); B.A.decorate();
out.top = !!B.top(); out.go = B.gos().length; out.body = B.body.children.length; out.toast = B.toast.textContent; out.status = B.status.textContent.includes('証');
""")
    assert r == {"top": False, "go": 0, "body": 1, "toast": "", "status": False}


# ---- 字・保存・ほかの 版 ----
def test_names_are_written_as_text_not_markup():
    r = run("okazaki", "", r"""
const B = await boot(MODE), G = B.G(), sp = G.spots;
sp[1].name = '<img src=x onerror=alert(1)>&"\''; sp[2].name = '<b>x</b>';
deal(B, [[sp[1].name, 2, 1, TODAY]]); B.S.nocard = [sp[2].name];
B.open();
const all = []; const walk = e => { all.push(e); e.children.forEach(walk); }; walk(B.dex);
out.html = all.filter(e => e.html !== undefined || e.innerHTML !== undefined).length;
out.btn = B.gos(B.top())[0].t; out.label = B.gos(B.top())[0].label; out.cell = B.gos(B.grid.querySelector('.gd-nocard'))[0].label; out.name1 = sp[1].name; out.name2 = sp[2].name;
out.tags = [...new Set(all.filter(e => e.closest('.ca-top') || e.has('ca-go')).map(e => e.tag))].sort();
""")
    assert r["html"] == 0
    assert r["name1"] in r["btn"] and r["name1"] in r["label"] and r["name2"] in r["cell"]
    assert r["tags"] == ["b", "button", "div", "p", "span"]            # リンク（a）・絵（img）・script は 作らない
    src = (ROOT / MOD).read_text(encoding="utf-8")
    code = "\n".join(line.split("//")[0] for line in src.splitlines())
    for bad in ("innerHTML", "outerHTML", "insertAdjacentHTML", "document.write", "createElement('a')", "href", "fetch(", "XMLHttpRequest", "sendBeacon", "new Image", "localStorage", "sessionStorage", "indexedDB", "setInterval"):
        assert bad not in code, bad                                     # 字は textContent だけ・通信なし・保存なし・くり返しの 予約なし
    assert code.count("requestAnimationFrame(") == 1 and code.count("setTimeout(") == 1   # フォーカスを つぎの こま で 移す 1か所 だけ（こま ごとの 仕事は 無い）


@pytest.mark.parametrize("mode", ["throwstore", "junkstore", "nospots", "nogame"])
def test_missing_or_broken_storage_and_a_missing_game_never_stop_the_page(mode):
    r = run("hekinan", "HEKINAN_LINES", r"""
const B = await boot(MODE);
deal(B, [['碧南駅', 3, 2, TODAY]]);
B.open(); B.paint();
out.ed = B.A.state().ed; out.go = B.A.goTo('f-x'); out.fns = typeof B.A.nearly + typeof B.A.recent + typeof B.A.complete;
out.spots = B.G() ? B.G().spots.length : -1; out.btns = B.gos().length; out.keys = [...B.mem.keys()].filter(k => /album/.test(k) && B.mem.get(k) !== '{broken').length;
""", mode)
    assert r["ed"] == "hekinan" and r["go"] is False and r["fns"] == "functionfunctionfunction"
    assert r["keys"] == 0                                               # 自分の 保存は 作らない
    if mode in ("nospots", "nogame"):
        assert r["btns"] == 0                                           # 行き先の 表が 使えない 間は ボタンを 出さない
    else:
        assert r["spots"] > 0 and r["btns"] >= 1


@pytest.mark.parametrize("edition", ["", "nishio", "gamagori", "takahama", "kota"])
def test_module_does_nothing_outside_the_three_cities(edition):
    r = run("okazaki", "", r"""
const B = await boot('nogame', %s);
deal(B, [['岡崎城', 2, 1, TODAY]]); B.S.nocard = ['岡崎城'];
B.open(); B.paint();
out.ed = B.A.state().ed; out.style = B.head.children.length; out.click = (B.lis.click || []).length; out.obs = B.observers(); out.top = !!B.top(); out.go = B.gos().length;
""" % json.dumps(edition))
    assert r == {"ed": "", "style": 0, "click": 0, "obs": 0, "top": False, "go": 0}


@pytest.mark.parametrize("city,_", CITIES)
def test_city_pages_load_the_module_after_the_card_parts(city, _):
    html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
    tags = re.findall(r'<script defer src="([^"]+)"', html)
    assert tags.count("nishio-go/city-album.js") == 1
    i = tags.index("nishio-go/city-album.js")
    assert tags.index("nishio-go/gotouchi-cards.js") < tags.index("nishio-go/city-cards.js") < i
    assert tags.index(f"{city}-go/game.js") < i


@pytest.mark.parametrize("name", OTHERS)
def test_other_pages_do_not_load_the_module(name):
    assert "city-album.js" not in (ROOT / f"{name}-go.html").read_text(encoding="utf-8")


def test_buttons_are_big_enough_and_the_section_cannot_widen_the_album():
    src = (ROOT / MOD).read_text(encoding="utf-8")
    css = src.split("const CSS = `", 1)[1].split("`;", 1)[0]
    go = re.search(r"#gcDex button\.ca-go\{([^}]*)\}", css).group(1)
    assert "min-height:44px" in go and "min-width:44px" in go and "max-width:100%" in go and "white-space:normal" in go
    top = re.search(r"#gcDex \.ca-top\{([^}]*)\}", css).group(1)
    assert "grid-column:1/-1" in top and "min-width:0" in top
    assert "animation" not in css and "transition" not in css and "url(" not in css and "position:fixed" not in css   # 動かない・外の 絵なし・窓では ない
    assert "@import" not in css and "http" not in css


@pytest.mark.parametrize("city,_", CITIES)
def test_real_spot_names_are_unique_so_a_card_place_maps_to_one_goal(city, _):
    spots = json.loads((ROOT / f"{city}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]
    names = [s["name"] for s in spots]
    assert len(set(names)) == len(names)


# ---- 2026-12-13 PR #1644 の レビューを うけた 直し ----
def test_nearly_skips_places_whose_last_card_cannot_be_taken_on_the_map():
    """のこりの 1枚が 地図に 置かれない カード（tile も lat・lng も 無い）の 名所は 出さない（行っても そろわない）。"""
    r = pure(r"""
const off = { tile: null }, ll = { tile: null, lat: 1.001, lng: 1 }, junk = { tile: { x: 'a', y: 2 } }, nul = { tile: null, lat: null, lng: null };
const cards = [card('a0', 'いち'), card('a1', 'いち', off),          // のこり a1：置き場 なし → 出さない
  card('b0', 'に', off), card('b1', 'に'),                             // のこり b1：取れる（持って いる b0 が 置き場 なし でも よい）
  card('c0', 'さん'), card('c1', 'さん', ll),                          // のこり c1：まだ マスは 無い が 場所（lat・lng）が ある → 取れる
  card('d0', 'よん'), card('d1', 'よん', junk),                        // のこり d1：こわれた 置き場 → 出さない
  card('e0', 'ご'), card('e1', 'ご', nul)];                            // のこり e1：lat・lng が null（まだ 配置されて いない カード）→ 出さない
out.near = A.nearly(cards, ['a0', 'b0', 'c0', 'd0', 'e0'], spots, 9).map(r => r.place);
out.flip = A.nearly(cards, ['a1', 'b1', 'c1', 'd1', 'e1'], spots, 9).map(r => r.place);   // 逆：置き場の 無い ほうを 持って いる
out.take = [A.takeable({ tile: { x: 1, y: 2 } }), A.takeable({ lat: 34.9, lng: 137.1 }), A.takeable({ tile: { x: NaN, y: 1 } }), A.takeable({ lat: '34', lng: 137 }), A.takeable({}), A.takeable(null)];
out.miss = A.placeCounts(cards, ['a0']).find(r => r.place === 'いち').miss.file;
""")
    assert r["near"] == ["に", "さん"]
    assert r["flip"] == ["いち", "さん", "よん", "ご"]   # に：のこりの b0 に 置き場が 無い
    assert r["take"] == [True, True, False, False, False, False] and r["miss"] == "a1"


def test_nearly_puts_places_without_a_distance_last_and_stays_in_table_order():
    r = pure(r"""
const cards = [], got = [];
for (const s of spots) { cards.push(card(s.name + 0, s.name), card(s.name + 1, s.name)); got.push(s.name + 0); }
// いち：分からない・に：300・さん：分からない・よん：100・ご：300
const d = { 'f-s1': NaN, 'f-s2': 300, 'f-s3': undefined, 'f-s4': 100, 'f-s5': 300 };
const run = sp => A.nearly(cards, got, sp, 9, { lat: 1, lng: 1 }, (a, b) => d[b.id]).map(r => [r.place, r.m]);
out.a = run(spots);
out.rev = run(spots.slice().reverse()).map(r => r[0]);                                 // 表の 順が 逆 でも、距離の ある ものが 先
out.cap = A.nearly(cards, got, spots, 3, { lat: 1, lng: 1 }, (a, b) => d[b.id]).map(r => r.place);
const th = { 'f-s2': 1 }; out.throwing = A.nearly(cards, got, spots, 9, { lat: 1, lng: 1 }, (a, b) => { if (!th[b.id]) throw new Error('x'); return 5; }).map(r => r.place);
""")
    assert r["a"] == [["よん", 100], ["に", 300], ["ご", 300], ["いち", -1], ["さん", -1]]
    assert r["rev"] == ["よん", "ご", "に", "さん", "いち"]
    assert r["cap"] == ["よん", "に", "ご"] and r["throwing"] == ["に", "いち", "さん", "よん", "ご"]


def test_completion_date_in_the_future_is_not_shown():
    r = pure(r"""
const cards = [card('a', 'いち'), card('b', 'に')];
out.future = A.complete(cards, ['a', 'b'], { a: 20790, b: 20801 }, 20800);
out.today = A.complete(cards, ['a', 'b'], { a: 20790, b: 20800 }, 20800);
out.noToday = A.complete(cards, ['a', 'b'], { a: 20790, b: 20801 });
out.parts = A.certParts('てすと市', out.future);
""")
    assert r["future"] == {"done": True, "n": 2, "day": 0} and r["parts"][3] == "" and len(r["parts"]) == 4
    assert r["today"]["day"] == 20800 and r["noToday"]["day"] == 20801
    d = run("anjo", "ANJO_LINES", r"""
const B = await boot(MODE), sp = B.G().spots;
deal(B, [[sp[1].name, 2, 2, TODAY + 1]]); B.open();
out.lines = B.grid.querySelector('.ca-cert').children.map(x => x.textContent);
deal(B, [[sp[1].name, 2, 2, TODAY]]); B.paint(); out.ok = B.grid.querySelector('.ca-cert').children.length;
""")
    assert d["lines"] == ["🏅 ぜんぶ 集めた 証", "てすと市の ご当地カード", "ぜんぶで 2枚"] and d["ok"] == 4


def test_click_already_cancelled_by_another_part_is_ignored():
    r = run("okazaki", "", r"""
const B = await boot(MODE), G = B.G(), sp = G.spots, g0 = G.guide.id, t = sp.find(s => s.id !== g0 && s !== sp[0]);
deal(B, [[t.name, 2, 1]]); B.open();
const btn = B.top().querySelector('.ca-go');
out.stopped = B.click(btn, { defaultPrevented: true }); out.same = G.guide.id === g0; out.closed = B.S.closed; out.fired = B.destination.fired || 0; out.frames = B.frame();
out.stopped2 = B.click(btn); out.changed = G.guide.id === t.id; out.closed2 = B.S.closed;
""")
    assert r == {"stopped": False, "same": True, "closed": 0, "fired": 0, "frames": 0, "stopped2": True, "changed": True, "closed2": 1}


def test_focus_waits_for_the_key_to_be_released_and_skips_a_held_key():
    """Enter で 押した：はなす まで フォーカスを 移さない。押しっぱなし（くり返し）で 押された ときは 移さない。また 開いて いたら 移さない。"""
    r = run("hekinan", "HEKINAN_LINES", r"""
const B = await boot(MODE), G = B.G(), sp = G.spots;
const other = () => sp.find(s => s.id !== G.guide.id && s !== sp[0]);
const on = () => B.document.activeElement === B.destination;
const btnFor = () => { const t = other(); deal(B, [[t.name, 2, 1]]); B.open(); return B.top().querySelector('.ca-go'); };
// 1) Enter を 押して（まだ はなして いない）click
let b = btnFor(); B.key('keydown'); B.click(b); out.held = [B.S.closed, B.frame(), on()];
B.key('keyup'); out.afterUpNow = on(); out.afterUp = [B.frame(), on()];
// 2) 押しっぱなし：くり返しの keydown の あとの click
El.active = null; b = btnFor(); B.key('keydown'); B.key('keydown', { repeat: true }); B.click(b); out.rep = [B.S.closed, B.frame(), on()];
B.key('keyup'); out.repUp = [B.frame(), on()];
// 3) Space（はなした ときに click）：ふつうに つぎの こま
b = btnFor(); B.key('keydown', { key: ' ' }); B.key('keyup', { key: ' ' }); B.click(b); out.space = [on(), B.frame(), on()];
// 4) こま の 前に アルバムが また 開いた
El.active = null; b = btnFor(); B.click(b); B.dex.hidden = false; out.reopened = [B.frame(), on()];
// 5) ほかの キー（矢印）は 数えない
B.dex.hidden = true; b = btnFor(); B.key('keydown', { key: 'ArrowDown', repeat: true }); B.click(b); out.arrow = [B.frame(), on()];
""")
    assert r["held"] == [1, 0, False] and r["afterUpNow"] is False and r["afterUp"] == [1, True]
    assert r["rep"] == [2, 0, False] and r["repUp"] == [0, False]
    assert r["space"] == [False, 1, True]
    assert r["reopened"] == [1, False] and r["arrow"] == [1, True]


def test_one_paint_reads_the_album_state_once():
    r = run("okazaki", "", r"""
const B = await boot(MODE), sp = B.G().spots, C = B.window.nishioGotouchiCards;
deal(B, [[sp[1].name, 2, 1, TODAY]]); B.S.nocard = [sp[2].name]; B.open();
let nState = 0, nList = 0, nGot = 0; const st = C.state, li = C.cityCards.list, go = C.cityCards.got;
C.state = () => { nState++; return st(); }; C.cityCards.list = () => { nList++; return li(); }; C.cityCards.got = () => { nGot++; return go(); };
B.A.decorate(); out.list = [nState, nList, nGot];
nState = nList = nGot = 0; B.S.file = 'c0-0.webp'; B.paint(); out.detail = [nState, nList, nGot]; out.btn = B.gos(B.det).length;
""")
    assert r["list"] == [1, 1, 1] and r["detail"] == [1, 1, 1] and r["btn"] == 1


# 本物の カードの 部品（gotouchi-cards.js）を にせの 画面で 動かし、めぐり帳と 大きな カードの 本物の HTML を 取り出す（その まちの 本物の photodots.json・spots.json）
REALGC = r"""
async function realAlbum(city, pickGot) {
  let CLOCK = 1000, RAF = null;
  const made = [], store = {};
  function Fake(tag) {
    const kids = {}, cls = new Set(), hs = {};
    const el = { tagName: tag, style: {}, dataset: {}, hidden: false, innerHTML: '', textContent: '', width: 2000, height: 2000, handlers: hs, kids,
      classList: { add: c => cls.add(c), remove: c => cls.delete(c), contains: c => cls.has(c), toggle: (c, on) => (on ? cls.add(c) : cls.delete(c)) },
      setAttribute() {}, appendChild() {}, after() {}, before() {}, remove() {}, focus() {}, click() {},
      addEventListener: (t, f) => { (hs[t] = hs[t] || []).push(f); },
      getContext: () => new Proxy({}, { get: (o, k) => (k in o ? o[k] : () => {}), set: (o, k, v) => { o[k] = v; return true; } }),
      getBoundingClientRect: () => ({ left: 0, top: 0, right: 2000, bottom: 2000, width: 2000, height: 2000 }),
      querySelector: s => (kids[s] = kids[s] || Fake(s)),
      querySelectorAll: s => (s === '.gd-tab' ? ['got', 'meisho', 'book', 'eki', 'all'].map(t => { const k = el.querySelector('tab:' + t); k.dataset.tab = t; return k; }) : []),
      get firstChild() { return el.querySelector(':first'); } };
    return el;
  }
  const DATA = {};
  for (const f of ['photodots.json', 'spots.json', 'photodot-places.json']) DATA[city + '-go/' + f] = JSON.parse(fs.readFileSync(city + '-go/' + f, 'utf8'));
  const spotsJ = DATA[city + '-go/spots.json'], byName = new Map(spotsJ.spots.map(s => [s.name, s]));
  const gspots = spotsJ.spots.map(s => Object.assign({}, s, { id: 'f-' + s.id }));
  async function once(got) {
    made.length = 0; for (const k of Object.keys(store)) delete store[k];
    if (got) store[city + '-go:nsg_gotouchi'] = JSON.stringify({ got, when: {} });
    const base = Fake('canvas');
    const document = { readyState: 'complete', hidden: false, head: Fake('head'), body: Fake('body'), addEventListener() {}, createElement: t => { const e = Fake(t); made.push(e); return e; }, getElementById: id => (id === 'pxCanvas' ? base : null), querySelector: () => null };
    const window = { addEventListener() {}, matchMedia: () => ({ matches: false }), innerWidth: 2000, innerHeight: 2000, NSG_EDITION: { id: city, center: [spotsJ.spots[0].lat, spotsJ.spots[0].lng] },
      localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
      nishioGo: { inPlay: () => true, toast() {}, spots: gspots, state: { visits: {} } },
      // 置き場の 照合（edition-photodots.js）の 代わり：名所の 表と 同じ 名前の 写真を その 名所の 所に 置く
      nsgEditionPhotoDots: { small: false, config: { citySuffix: '市' }, fileURL: (d, f) => d + 'photodots/' + f, nearestPin: () => null, photoPx: () => ({ w: 170, h: 170 }),
        matchPhotos: (list, spots, inPlay, day, o) => (o && o.all ? list.filter(p => byName.has(p.name)).map(p => ({ file: p.file, lat: byName.get(p.name).lat, lng: byName.get(p.name).lng, name: p.name, dx: 0, dy: 0 })) : []) },
      nishioPixel: { worldMode: false, roll: { x: 25, y: 25 }, riceBox: null, floatText() {}, tileToClient: (x, y) => ({ x: x * 20, y: y * 20 }), toTile: (lat, lng) => ({ x: Math.round(lng * 1e4), y: Math.round(lat * 1e4) }), toLatLng: (x, y) => ({ lat: y / 1e4, lng: x / 1e4 }) } };
    const ctx = vm.createContext({ window, document, localStorage: window.localStorage, navigator: {}, console, performance: { now: () => CLOCK }, Image: class { set src(v) { this.complete = true; this.naturalWidth = 8; } },
      requestAnimationFrame: f => { RAF = f; return 1; }, fetch: u => Promise.resolve({ ok: u in DATA, json: () => Promise.resolve(DATA[u]) }), setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, URL });
    vm.runInContext(fs.readFileSync('nishio-go/gotouchi-cards.js', 'utf8'), ctx);
    await flush();
    for (let t = 0; t < 300; t += 50) { CLOCK += 50; if (RAF) RAF(CLOCK); }
    return window.nishioGotouchiCards;
  }
  let G = await once(null);
  const names = new Set(spotsJ.spots.map(s => s.name));
  const mine = pickGot(G.cityCards.list().filter(c => c.meisho && names.has(c.place)));
  G = await once([mine.file]);
  G.open();
  const dex = made.find(e => e.id === 'gcDex');
  const click = ds => { const b = { dataset: ds, classList: { contains: () => false } }; for (const f of dex.handlers.click) f({ target: { closest: () => b } }); };
  click({ tab: 'book' });
  const gridHTML = dex.kids['.gd-grid'].innerHTML, tab = G.state().tab;
  click({ file: mine.file });
  const detHTML = dex.kids['.gd-detail'].innerHTML;
  const cards = G.cityCards.list().map(c => ({ file: c.file, place: c.place, meisho: c.meisho, tile: c.tile || null, lat: c.lat, lng: c.lng }));
  return { gridHTML, detHTML, tab, cards, got: G.cityCards.got(), mine: mine.file, place: mine.place };
}
"""


@pytest.mark.parametrize("city,lines", CITIES)
def test_real_album_html_from_the_card_part_gets_the_buttons(city, lines):
    """gotouchi-cards.js が 本当に 作る めぐり帳と 大きな カードの HTML に、足しを かける。ますの 形（.gd-nocard・.gc-no）・ボタンの 列（.gd-actions・.gd-credit）が 変わったら ここで 落ちる。"""
    r = node((HARNESS.replace("(async () => {", REALGC + "\n(async () => {", 1)).replace("SCENARIO", r"""
const R = await realAlbum(CITY, list => list.find(c => list.filter(x => x.place === c.place).length >= 2));
const B = await boot(MODE), sp = B.G().spots;
out.tab = R.tab; out.raw = { nocard: (R.gridHTML.match(/gd-nocard/g) || []).length, place: (R.gridHTML.match(/gd-cell gd-place/g) || []).length, spots: sp.length,
  actions: (R.detHTML.match(/class="gd-actions"/g) || []).length, credit: (R.detHTML.match(/class="gd-credit"/g) || []).length, flip: /gd-btn gd-flip/.test(R.detHTML) };
B.S.cards = R.cards; B.S.got = R.got; B.S.tab = R.tab; B.S.file = null;
B.document.els.gcDex = B.dex; B.body.appendChild(B.dex); B.dex.hidden = false; B.notify();
B.paintHTML(R.gridHTML, '');
const withCards = new Set(R.cards.filter(c => c.meisho && c.place).map(c => c.place));
out.want = sp.filter(s => !withCards.has(s.name)).map(s => s.id);                       // カードが まだ 無い 名所
out.cells = B.grid.querySelectorAll('.gd-nocard').map(c => B.gos(c).map(x => x.id).join('+'));
out.last = B.grid.querySelectorAll('.gd-nocard').map(c => c.children[c.children.length - 1].has('ca-go') && c.has('ca-has'));
out.inButtons = B.grid.querySelectorAll('button.gd-place').filter(c => c.querySelector('.ca-go')).length;   // ボタンの ますの 中には 置かない
out.top = !B.top() || B.grid.firstElementChild === B.top(); out.placeId = sp.find(s => s.name === R.place).id;
B.S.file = R.mine; B.paintHTML('', R.detHTML);
const act = B.det.querySelector('.gd-actions'), kinds = act.children.map(c => (c.has('ca-go') ? 'go' : c.has('gd-credit') ? 'credit' : c.has('gd-back') ? 'back' : c.has('gd-flip') ? 'flip' : 'x'));
out.kinds = kinds.filter(k => k !== 'x'); out.goId = B.gos(B.det).map(x => x.id);
out.before = kinds[kinds.indexOf('go') + 1];
""", 1), city, lines, "ok")
    assert r["tab"] == "book"
    assert r["raw"]["nocard"] == len(r["want"]) > 0 and r["raw"]["place"] == r["raw"]["spots"]   # 本物の めぐり帳：名所 ぜんぶ の ます
    assert r["raw"]["actions"] == 1 and r["raw"]["credit"] == 1 and r["raw"]["flip"] is True
    assert r["cells"] == r["want"] and all(r["last"]) and r["inButtons"] == 0
    assert r["top"] is True
    assert r["kinds"] == ["back", "flip", "go", "credit"] and r["before"] == "credit" and r["goId"] == [r["placeId"]]
