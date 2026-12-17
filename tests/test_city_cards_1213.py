"""まちの 版（岡崎・安城・碧南）の「カード」の 足し（2026-12-13）。docs/city-cards.md

・いつ・どこで・何枚め：大きな カードの 下に「◯枚め（ぜんぶで ◯枚）・日・取った とき に いた 名所」。記録が 無い ものは 出さない（作らない）。
・めくる：大きな カードを 開いた まま、‹ ›・スワイプ（1本指 だけ）・矢印キーで 取った 順の 前・つぎ へ。
・なかま：ますの 名前の 所に 色と 小さな 絵。分け方は 名所の 表（spots.json）の 分類（cat）だけ。まだの カードには 出さない。
・地図の しるし：取った カードの 所に 小さな 札（近い 順に 8こ まで）。
・はじめての 場所：まだ 1枚も 無い 名所の カードを 取った とき、いつもの 知らせの 色と 字を 変える（長さ・大きさは そのまま）。
・保存が 無い・こわれて いる・古い ときも 動く。西尾と ほかの まちは 変えない。カードの 大きさ・枚数・区分・番号・もらえる 時は 変えない。
どれも node で 本物の ファイルを 動かして 確かめる（ブラウザは 使わない）。直す 前の ファイルでは 落ちる。
"""
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CITIES = ("okazaki", "anjo", "hekinan")
OTHERS = ("nishio", "gamagori", "takahama", "kota")
MOD = "nishio-go/city-cards.js"

# 小さな にせの 画面（部品の 木・クラス・かんたんな さがし方 だけ）
DOM = r"""
const fs = require('fs'), vm = require('vm');
class El {
  constructor(tag, cls) { this.tag = tag; this.children = []; this.className = cls || ''; this.hidden = false; this.disabled = false; this.ev = {}; this.attrs = {}; this.parentNode = null; this.dataset = {}; this.text = ''; this.nodeType = 1;
    this.vars = {}; this.style = { setProperty: (k, v) => { this.vars[k] = v; } };
    const self = this;
    this.classList = { add: c => { if (!self.has(c)) self.className = (self.className + ' ' + c).trim(); }, remove: c => { self.className = self.className.split(/\s+/).filter(x => x && x !== c).join(' '); },
      contains: c => self.has(c), toggle: (c, on) => { if (on === undefined ? !self.has(c) : on) self.classList.add(c); else self.classList.remove(c); } }; }
  has(c) { return this.className.split(/\s+/).includes(c); }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  insertBefore(c, ref) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; const i = ref ? this.children.indexOf(ref) : -1; this.children.splice(i < 0 ? this.children.length : i, 0, c); return c; }
  removeChild(c) { this.children = this.children.filter(x => x !== c); c.parentNode = null; return c; }
  get firstChild() { return this.children[0] || null; }
  get textContent() { return this.text + this.children.map(c => (c.nodeType === 3 ? c.nodeValue : c.textContent)).join(''); }
  set textContent(v) { this.children = []; this.text = String(v); }
  set innerHTML(v) { this.html = String(v); }
  get innerHTML() { return this.html || ''; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  addEventListener(k, f) { (this.ev[k] = this.ev[k] || []).push(f); }
  fire(k, e) { for (const f of this.ev[k] || []) f(Object.assign({ type: k, stopPropagation() {}, preventDefault() {} }, e || {})); }
  focus() { El.active = this; }
  match(sel) { sel = sel.trim().split(/\s+/).pop().replace(/^>/, ''); const m = /^([a-z]*)((?:\.[\w-]+)*)$/.exec(sel); if (!m) return false; return (!m[1] || m[1] === this.tag) && m[2].split('.').filter(Boolean).every(c => this.has(c)); }
  all(sel, out = []) { for (const c of this.children) { if (c.nodeType !== 1) continue; if (c.match(sel)) out.push(c); c.all(sel, out); } return out; }
  querySelector(sel) { return this.all(sel.split(',')[0].replace(/^.*?(footer>span)$/, 'span').replace(/#gcDex\s*/, ''))[0] || null; }
  querySelectorAll(sel) { return this.all(sel); }
  closest(sel) { for (let e = this; e; e = e.parentNode) if (sel.split(',').some(s => e.match && e.match(s.replace(/#gcDex\s*/, '')))) return e; return null; }
}
"""

# 部品を 版の ページの つもりで 動かす。mode：保存の ようす
HARNESS = DOM + r"""
const CITY = process.argv[2] || 'okazaki', MODE = process.argv[3] || 'ok';
const mem = new Map();
function boot(mode, edition) {
  const lis = {};
  const body = new El('body'), head = new El('head');
  const document = { body, head, readyState: 'complete', hidden: false, els: {}, lis, get activeElement() { return El.active || null; },
    getElementById(id) { return this.els[id] || null; }, createElement: t => new El(t), createTextNode: t => ({ nodeType: 3, nodeValue: String(t) }),
    addEventListener(k, f) { (lis[k] = lis[k] || []).push(f); } };
  const window = { addEventListener() {} };
  if (mode === 'throwstore') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no storage'); } });
  else if (mode === 'badstore') window.localStorage = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  else if (mode === 'nostore') window.localStorage = null;
  else window.localStorage = { getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)) };
  if (edition !== '') window.NSG_EDITION = { id: edition || CITY };
  // カードの 部品（gotouchi-cards.js）の つなぎ の 代わり
  const S = { cards: [], got: [], when: {}, file: null, back: false, shown: [] };
  window.nishioGotouchiCards = { placeKey: c => String((c && (c.full || c.name || c.file)) || ''),
    cityCards: { list: () => S.cards, got: () => S.got.slice(), when: f => S.when[f], view: () => ({ file: S.file, back: S.back }), show: f => { if (S.got.includes(f)) { S.file = f; S.shown.push(f); repaint(); } } } };
  const spots = JSON.parse(fs.readFileSync(CITY + '-go/spots.json', 'utf8')).spots.map(s => Object.assign({}, s, { id: 'f-' + s.id }));
  const dist = (a, b) => Math.hypot((a.lat - b.lat) * 111000, (a.lng - b.lng) * 91000);
  window.nishioGo = { spots, dist, me: { lat: spots[0].lat, lng: spots[0].lng } };
  // アルバムの 窓（#gcDex）の 骨組み。paintDex の ように、大きな カードの 中身は 開く たびに 作り直す
  const dex = new El('div', 'gd-city'), grid = new El('div', 'gd-grid'), det = new El('div', 'gd-detail'), foot = new El('footer');
  const hint = new El('span'), close = new El('button', 'gd-btn gd-close');
  det.hidden = true; foot.appendChild(hint); foot.appendChild(close); dex.appendChild(grid); dex.appendChild(det); dex.appendChild(foot);
  let observers = [];
  class MutationObserver { constructor(f) { this.f = f; observers.push(this); } observe() {} disconnect() { observers = observers.filter(o => o !== this); } takeRecords() { return []; } }
  function repaint() {   // paintDex の まね：大きな カード（表の ボタン・下の ボタンの 列・写真の 出どころ）を 作り直して、見はりを 呼ぶ
    det.children = [];
    if (S.file) { det.hidden = false; const face = new El('button', 'gd-face gd-flip'); const act = new El('div', 'gd-actions'); act.appendChild(new El('button', 'gd-btn gd-back')); act.appendChild(new El('p', 'gd-credit')); det.appendChild(face); det.appendChild(act); }
    else det.hidden = true;
    for (const o of observers.slice()) o.f([]);
  }
  const ctx = vm.createContext({ window, document, console, MutationObserver, performance: { now: () => T }, setTimeout: () => 0, Date });
  vm.runInContext(fs.readFileSync('nishio-go/city-cards.js', 'utf8'), ctx);
  const openDex = () => { document.els.gcDex = dex; body.appendChild(dex); for (const o of observers.slice()) o.f([]); };
  const fire = (k, e) => { let stopped = false, prevented = false; const ev = Object.assign({ type: k, isPrimary: true, pointerType: 'touch', button: 0, stopPropagation() { stopped = true; }, preventDefault() { prevented = true; } }, e); for (const f of lis[k] || []) f(ev); return { stopped, prevented }; };
  return { window, document, C: window.nsgCityCards, S, spots, dex, grid, det, foot, hint, close, head, openDex, repaint, fire, lis };
}
let T = 1000;
const card = (file, place, extra) => Object.assign({ file, name: place || file, full: place || file, disp: place || file, place: place || '', meisho: !!place, tile: { x: 10, y: 10 }, dx: 0, dy: 0 }, extra || {});
const pop = on => { const p = new El('div', on ? 'on' : ''); p.id = 'gcGet'; const rib = new El('div', 'gg-rib'); rib.textContent = '★ カード GET！ ★'; p.appendChild(rib); return p; };
(async () => {
  const out = {};
  SCENARIO
  console.log(JSON.stringify(out));
})().catch(e => { console.error(e); process.exit(1); });
"""

PURE = r"""
const fs = require('fs');
const window = {};
eval(fs.readFileSync('nishio-go/city-cards.js', 'utf8'));
const C = window.nsgCityCards;
const out = {};
SCENARIO
console.log(JSON.stringify(out));
"""


def node(js, *args):
    fd, tmp = tempfile.mkstemp(suffix=".js")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            fh.write(js)
        out = subprocess.run(["node", tmp, *args], cwd=ROOT, capture_output=True, text=True, timeout=30)
    finally:
        os.unlink(tmp)
    assert out.returncode == 0, out.stderr[-3000:]
    return json.loads(out.stdout.strip().splitlines()[-1])


def pure(scenario):
    return node(PURE.replace("SCENARIO", scenario))


def page(scenario, city="okazaki", mode="ok"):
    return node(HARNESS.replace("SCENARIO", scenario), city, mode)


# ---------- no.99 なかま（色と 小さな 絵）----------

WANT = {"station": "station", "shrine": "jisha", "temple": "jisha", "park": "park", "museum": "kan", "art": "kan"}


@pytest.mark.parametrize("city", CITIES)
def test_category_comes_only_from_the_cat_already_in_spots_json(city):
    spots = json.loads((ROOT / f"{city}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]
    r = pure(f"""
const spots = JSON.parse(fs.readFileSync('{city}-go/spots.json', 'utf8')).spots;
out.by = spots.map(s => C.catOf({{ place: s.name, meisho: true }}, spots));
out.place = spots.map(s => C.catOfPlace(s.name, spots));
out.none = [C.catOf({{ place: '' }}, spots), C.catOf({{ place: 'どこにも ない 場所' }}, spots), C.catOf(null, spots), C.catOf({{ place: spots[0].name }}, null), C.catOf({{ place: spots[0].name }}, [])];
out.nocat = C.catOf({{ place: 'x' }}, [{{ name: 'x' }}]);
""")
    assert r["by"] == [WANT.get(s["cat"], "other") for s in spots]
    assert r["place"] == r["by"]
    assert set(r["none"]) == {"none"}, "名所に 当たらない カードは 中立（作らない）"
    assert r["nocat"] == "other"


def test_icons_are_drawn_shapes_without_letters_and_each_group_has_its_own_colour():
    r = pure("""
out.ids = C.CATS.map(c => c.id);
out.svg = C.CATS.map(c => C.iconSVG(c.id));
out.colors = C.CATS.map(c => c.color);
out.bad = C.iconSVG('constructor') === C.iconSVG('none');
""")
    assert r["ids"] == ["station", "jisha", "park", "kan", "other", "none"]
    assert len(set(r["svg"])) == 6 and len(set(r["colors"])) == 6
    assert r["bad"]
    for svg in r["svg"]:
        assert svg.startswith("<svg") and "<text" not in svg and "<image" not in svg and "href" not in svg
        assert re.sub(r"<[^>]*>", "", svg) == "", "絵の 中に 字は 入れない"


def test_album_tiles_get_a_chip_only_for_collected_cards_and_a_legend():
    r = page("""
const B = boot('ok');
const sp = B.spots, st = sp.find(s => s.cat === 'park'), sh = sp.find(s => s.cat === 'shrine'), cs = sp.find(s => s.cat === 'castle');
B.S.cards = [card('a.png', st.name), card('b.png', sh.name), card('c.png', ''), card('d.png', cs.name), card('e.png', sh.name)];
B.S.got = ['a.png', 'c.png', 'd.png'];
const cell = (file, cls) => { const c = new El('button', 'gd-cell' + (cls ? ' ' + cls : '')); if (file) c.dataset.file = file; c.appendChild(new El('div', 'gc-card')); const no = new El('div', 'gc-no'); no.appendChild({ nodeType: 3, nodeValue: 'No.001' }); c.appendChild(no); B.grid.appendChild(c); return c; };
const cells = [cell('a.png'), cell('b.png'), cell('c.png'), cell('d.png'), cell('e.png', 'gd-place')];
const nocard = cell('', 'gd-nocard'); nocard.querySelector('.gc-no').children[0].nodeValue = sh.name;
B.openDex();
const chipOf = c => { const x = c.querySelector('.cc-cat'); return x ? x.className.replace('cc-cat cc-', '') : ''; };
out.chips = cells.map(chipOf); out.nocard = chipOf(nocard);
out.first = cells.map(c => { const f = c.querySelector('.gc-no').firstChild; return f.nodeType === 1 ? 'chip' : 'text'; });
out.tile = cells.map(c => c.has('cc-tile'));
out.colour = cells[0].vars['--cc'] === B.C.CATS.find(x => x.id === 'park').color;
out.html = cells[0].querySelector('.cc-cat').innerHTML === B.C.iconSVG('park');
out.hidden = cells[0].querySelector('.cc-cat').attrs['aria-hidden'];
const lg = B.grid.querySelector('.cc-legend');
out.legend = lg ? lg.textContent : null; out.legendFirst = B.grid.firstChild === lg;
B.C.decorate(); B.C.decorate();
out.once = cells.map(c => c.all('.cc-cat').length); out.legends = B.grid.all('.cc-legend').length;
""")
    assert r["chips"] == ["park", "", "none", "other", "jisha"], "まだの カード（b）には 出さない。めぐり帳の ます（e）は 名前が 見えて いる ので 出す"
    assert r["nocard"] == "jisha"
    assert r["first"] == ["chip", "text", "chip", "chip", "chip"] and r["tile"] == [True, False, True, True, True]
    assert r["colour"] and r["html"] and r["hidden"] == "true"
    assert r["legend"] == "駅寺社公園館ほかの 名所" and r["legendFirst"]
    assert r["once"] == [1, 0, 1, 1, 1] and r["legends"] == 1, "塗り直しても 2つ 付かない"


def test_no_chips_before_the_spot_table_arrives():
    r = page("""
const B = boot('ok');
B.window.nishioGo.spots = [];
B.S.cards = [card('a.png', 'どこか')]; B.S.got = ['a.png'];
const c = new El('button', 'gd-cell'); c.dataset.file = 'a.png'; c.appendChild(new El('div', 'gc-no')); B.grid.appendChild(c);
B.openDex();
out.n = c.all('.cc-cat').length; out.legend = !!B.grid.querySelector('.cc-legend');
""")
    assert r == {"n": 0, "legend": False}


# ---------- no.79 いつ・どこで・何枚め ----------

def test_taken_order_follows_the_record_and_never_wraps():
    r = pure("""
const known = ['a', 'b', 'c', 'd'];
out.order = C.takenOrder(['c', 'zz', 'a', 'c', 7, 'd'], known);
out.set = C.takenOrder(['d', 'a'], new Set(known));
out.bad = [C.takenOrder(null, known), C.takenOrder(['a'], null)];
out.mid = C.neighbors(['c', 'a', 'd'], 'a'); out.first = C.neighbors(['c', 'a', 'd'], 'c'); out.last = C.neighbors(['c', 'a', 'd'], 'd');
out.miss = C.neighbors(['c', 'a'], 'x'); out.one = C.neighbors(['a'], 'a');
""")
    assert r["order"] == ["c", "a", "d"] and r["set"] == ["d", "a"] and r["bad"] == [[], []]
    assert r["mid"] == {"no": 2, "n": 3, "prev": "c", "next": "d"}
    assert r["first"] == {"no": 1, "n": 3, "prev": "", "next": "a"} and r["last"] == {"no": 3, "n": 3, "prev": "a", "next": ""}
    assert r["miss"] == {"no": 0, "n": 2, "prev": "", "next": ""} and r["one"] == {"no": 1, "n": 1, "prev": "", "next": ""}


def test_old_cards_without_a_record_show_nothing_extra():
    r = pure("""
const nb = C.neighbors(['a', 'b', 'c'], 'b');
out.full = C.infoParts(nb, 20801, { s: '岡崎城', m: 104 });
out.at = C.infoParts(nb, 20801, { s: '岡崎城', m: 12 });
out.old = C.infoParts(nb, undefined, undefined);
out.junk = C.infoParts(nb, 'きのう', { s: '   ', m: 3 });
out.none = C.infoParts(C.neighbors(['a'], 'x'), 20801, { s: '岡崎城', m: 1 });
out.days = [C.dayText(20801), C.dayText(0), C.dayText(-3), C.dayText(NaN), C.dayText('20801'), C.dayText(null)];
out.where = [C.whereText(null), C.whereText({}), C.whereText({ s: 5 }), C.whereText({ s: '大樹寺' })];
""")
    assert r["full"] == ["2枚め", "（ぜんぶで 3枚）", "2026年12月14日", "岡崎城の ちかくで"]
    assert r["at"][3] == "岡崎城で"
    assert r["old"] == ["2枚め", "（ぜんぶで 3枚）", "", ""], "日・場所の 記録が 無い カードは 何枚め だけ（作らない）"
    assert r["junk"][2:] == ["", ""]
    assert r["none"] == ["", "", "", ""]
    assert r["days"] == ["2026年12月14日", "", "", "", "", ""]
    assert r["where"] == ["", "", "", "大樹寺の ちかくで"]


def test_where_is_the_nearest_spot_within_range_or_nothing():
    r = pure("""
const dist = (a, b) => Math.hypot((a.lat - b.lat) * 111000, (a.lng - b.lng) * 91000);
const spots = [{ name: 'とおい', lat: 1.01, lng: 1 }, { name: 'ちかい', lat: 1.001, lng: 1 }, { name: 'すぐ', lat: 1.0001, lng: 1 }, { name: '', lat: 1, lng: 1 }, { name: 'こわれ', lat: 'x', lng: 1 }, null];
out.near = C.nearestSpot({ lat: 1, lng: 1 }, spots, dist, C.NEAR_M);
out.only = C.nearestSpot({ lat: 1, lng: 1 }, spots.slice(0, 2), dist, C.NEAR_M);
out.far = C.nearestSpot({ lat: 1, lng: 1 }, spots.slice(0, 1), dist, C.NEAR_M);
out.bad = [C.nearestSpot(null, spots, dist, 200), C.nearestSpot({ lat: 1 }, spots, dist, 200), C.nearestSpot({ lat: 1, lng: 1 }, null, dist, 200), C.nearestSpot({ lat: 1, lng: 1 }, spots, null, 200)];
out.c = [C.NEAR_M, C.AT_M];
""")
    assert r["near"] == {"s": "すぐ", "m": 11} and r["only"] == {"s": "ちかい", "m": 111}
    assert r["far"] is None and r["bad"] == [None, None, None, None]
    assert r["c"] == [200, 40]


def test_saved_places_survive_missing_broken_and_stale_storage():
    r = pure("""
out.ok = C.cleanWhere(JSON.stringify({ v: 1, at: { 'a.png': { s: '岡崎城', m: 12.4 }, 'b.png': { s: ' 大樹寺 ' }, 'c.png': { s: '' }, 'd.png': 'x', 'e.png': null, 'f.png': { s: 'x'.repeat(61) }, 'g.png': { s: 'ひ', m: -4 } } }));
out.bad = [C.cleanWhere('{broken'), C.cleanWhere(''), C.cleanWhere(null), C.cleanWhere(undefined), C.cleanWhere('[]'), C.cleanWhere('7'), C.cleanWhere('{"at":[1,2]}'), C.cleanWhere('{"at":"x"}'), C.cleanWhere('{"where":{"a":{"s":"x"}}}')];
const big = { v: 1, at: {} }; for (let i = 0; i < 3200; i++) big.at['f' + i] = { s: 'x', m: 1 };
out.cap = Object.keys(C.cleanWhere(JSON.stringify(big))).length;
out.merge = C.mergeWhere({ a: { s: 'じぶん', m: 1 }, c: { s: 'じぶん', m: 4 } }, { a: { s: 'ほか', m: 2 }, b: { s: 'ほか', m: 3 } });
""")
    assert r["ok"] == {"a.png": {"s": "岡崎城", "m": 12}, "b.png": {"s": "大樹寺", "m": 200}, "g.png": {"s": "ひ", "m": 200}}
    assert all(x == {} for x in r["bad"])
    assert r["cap"] == 3000
    assert r["merge"] == {"a": {"s": "ほか", "m": 2}, "b": {"s": "ほか", "m": 3}, "c": {"s": "じぶん", "m": 4}}, "同じ カードは 保存に 先に あった ほうを のこす（2026-12-13 の 見直しで 向きを 直した）"


@pytest.mark.parametrize("mode", ["ok", "throwstore", "badstore", "nostore"])
def test_taking_a_card_records_where_even_without_storage(mode):
    r = page("""
const B = boot(MODE);
const sp = B.spots;
B.S.cards = [card('a.png', sp[0].name), card('b.png', '')];
B.S.got = ['a.png'];
out.r1 = B.C.took([B.S.cards[0]], null, {});
B.window.nishioGo.me = { lat: sp[0].lat + 0.05, lng: sp[0].lng + 0.05 };   // どの 名所 からも 遠い
B.S.got.push('b.png'); B.C.took([B.S.cards[1]], null, {});
out.where = B.C.state().where; out.spot = sp[0].name;
out.saved = mem.get(CITY + '-go:nsg_citycards') || null;
B.S.file = 'a.png'; B.openDex(); B.repaint();
out.info = (B.det.querySelector('.cc-info') || { textContent: null }).textContent;
""", mode=mode)
    assert r["r1"] == r["spot"]
    assert r["where"] == {"a.png": {"s": r["spot"], "m": 0}}, "近くに 名所が 無い ときは 記録しない"
    if mode == "ok":
        assert json.loads(r["saved"]) == {"v": 1, "at": r["where"]}
    else:
        assert r["saved"] is None
    assert r["info"] == f"1枚め（ぜんぶで 2枚）{r['spot']}で"


def test_junk_in_storage_does_not_stop_the_first_screen():
    r = page("""
mem.set(CITY + '-go:nsg_citycards', '{"v":1,"at":{"old.png":{"s":"むかし","m":3},"x":7}');   // とちゅうで 切れた 記録
const B1 = boot('ok'); out.broken = B1.C.state().where;
mem.set(CITY + '-go:nsg_citycards', JSON.stringify({ v: 0, places: ['a'], at: { 'old.png': { s: 'むかし', m: 3 }, 'junk': 5 } }));   // 古い 形が まざった 記録
const B2 = boot('ok'); out.stale = B2.C.state().where;
B2.S.cards = [card('n.png', B2.spots[0].name)]; B2.S.got = ['n.png']; B2.C.took([B2.S.cards[0]], null, {});
out.kept = Object.keys(JSON.parse(mem.get(CITY + '-go:nsg_citycards')).at).sort();
""")
    assert r["broken"] == {} and r["stale"] == {}, "v が 1 で ない 記録（古い 形）は 読まない（2026-12-13 の 見直し）"
    assert r["kept"] == ["n.png"], "古い 形の 記録は 新しい 形で 書き直す"


# ---------- no.98 めくる ----------

def test_big_card_gets_prev_next_buttons_and_the_record_line():
    r = page("""
const B = boot('ok');
B.S.cards = ['a', 'b', 'c', 'x'].map(f => card(f + '.png', ''));
B.S.got = ['b.png', 'gone.png', 'a.png', 'c.png']; B.S.when = { 'a.png': 20801 };
B.openDex();
out.list = { nav: !!B.foot.querySelector('.cc-nav'), flip: B.dex.has('cc-flip') };
B.S.file = 'a.png'; B.repaint();
const nav = B.foot.querySelector('.cc-nav'), prev = nav.querySelector('.cc-prev'), next = nav.querySelector('.cc-next');
out.open = { flip: B.dex.has('cc-flip'), cnt: nav.querySelector('b').textContent, order: B.foot.children.map(c => c.className || c.tag), pd: prev.disabled, nd: next.disabled, labels: [prev.attrs['aria-label'], next.attrs['aria-label']], type: [prev.attrs.type || prev.type, next.type] };
const info = B.det.querySelector('.cc-info');
out.info = info.textContent; out.infoIn = info.parentNode.className; out.beforeCredit = info.parentNode.children.indexOf(info) < info.parentNode.children.indexOf(info.parentNode.querySelector('.gd-credit'));
next.fire('click'); out.afterNext = { file: B.S.file, cnt: nav.querySelector('b').textContent, nd: next.disabled, info: B.det.querySelector('.cc-info').textContent, same: B.foot.querySelector('.cc-nav') === nav, navs: B.foot.all('.cc-nav').length };
next.fire('click'); out.atEnd = B.S.file;
prev.fire('click'); prev.fire('click'); out.afterPrev = { file: B.S.file, pd: prev.disabled };
prev.fire('click'); out.atStart = B.S.file;
B.S.file = 'x.png'; B.repaint(); out.locked = { nav: !!B.foot.querySelector('.cc-nav'), flip: B.dex.has('cc-flip'), info: !!B.det.querySelector('.cc-info') };
B.S.file = 'a.png'; B.repaint(); B.S.file = null; B.repaint(); out.back = { nav: !!B.foot.querySelector('.cc-nav'), flip: B.dex.has('cc-flip'), foot: B.foot.children.length };
out.css = /#gcDex footer \\.cc-nav button\\{[^}]*min-width:48px;min-height:44px/.test(B.head.children[0].textContent) && B.head.children[0].textContent.includes('#gcDex.cc-flip footer>span{display:none}');
""")
    assert r["list"] == {"nav": False, "flip": False}
    assert r["open"]["flip"] and r["open"]["cnt"] == "2/3" and not r["open"]["pd"] and not r["open"]["nd"]
    assert r["open"]["order"] == ["span", "cc-nav", "gd-btn gd-close"], "とじる の 左に 入れる"
    assert r["open"]["labels"] == ["前に 取った カード", "つぎに 取った カード"] and r["open"]["type"] == ["button", "button"]
    assert r["info"] == "2枚め（ぜんぶで 3枚）2026年12月14日" and r["infoIn"] == "gd-actions" and r["beforeCredit"]
    assert r["afterNext"] == {"file": "c.png", "cnt": "3/3", "nd": True, "info": "3枚め（ぜんぶで 3枚）", "same": True, "navs": 1}
    assert r["atEnd"] == "c.png", "はし では 回りこまない"
    assert r["afterPrev"] == {"file": "b.png", "pd": True} and r["atStart"] == "b.png"
    assert r["locked"] == {"nav": False, "flip": False, "info": False}, "まだの カード では 出さない"
    assert r["back"] == {"nav": False, "flip": False, "foot": 2}, "一覧に もどると 帯は もとの まま"
    assert r["css"], "押す 所は 48×44px 以上"


def test_on_a_low_landscape_screen_the_record_line_moves_to_the_bottom_bar():
    r = page("""
const B = boot('ok');
let low = true; B.window.matchMedia = q => ({ matches: low && /max-height:440px/.test(q) });
B.S.cards = ['a', 'b'].map(f => card(f + '.png', '')); B.S.got = ['a.png', 'b.png']; B.S.when = { 'a.png': 20801 };
B.openDex(); B.S.file = 'a.png'; B.repaint();
const where = () => { const i = B.dex.all('.cc-info'); return [i.length, i[0] ? i[0].parentNode.className : '', i[0] ? i[0].textContent : '']; };
out.low = where(); out.cnt = B.foot.querySelector('.cc-cnt').textContent;
B.foot.querySelector('.cc-next').fire('click'); out.lowNext = where();
low = false; B.C.decorate(); out.tall = where();
low = true; B.C.decorate(); out.lowAgain = where();
B.S.file = null; B.repaint(); out.list = [B.dex.all('.cc-info').length, B.foot.children.length];
B.window.matchMedia = () => { throw new Error('x'); }; B.S.file = 'a.png'; B.repaint(); out.throws = where()[1];
""")
    assert r["low"] == [1, "cc-nav", "1枚め（ぜんぶで 2枚）2026年12月14日"] and r["cnt"] == "1/2"
    assert r["lowNext"] == [1, "cc-nav", "2枚め（ぜんぶで 2枚）"]
    assert r["tall"][:2] == [1, "gd-actions"] and r["lowAgain"][:2] == [1, "cc-nav"], "回したら 置き場を 見直す（2つ 出さない）"
    assert r["list"] == [0, 2] and r["throws"] == "gd-actions"


def test_swipe_direction_rules():
    r = pure("""
out.v = [C.swipeDir(-90, 5, 200, false), C.swipeDir(90, -5, 200, false), C.swipeDir(-39, 0, 200, false), C.swipeDir(-90, 60, 200, false), C.swipeDir(-90, 0, 801, false), C.swipeDir(-90, 0, 200, true), C.swipeDir(0, -200, 100, false), C.swipeDir(-40, 22, 800, false), C.swipeDir(-90, 0, NaN, false)];
out.c = [C.SWIPE_MIN, C.SWIPE_MS];
""")
    assert r["v"] == [1, -1, 0, 0, 0, 0, 0, 1, 0]
    assert r["c"] == [40, 800]


def test_swipe_flips_only_with_one_finger_and_never_after_cancel():
    r = page("""
const B = boot('ok');
B.S.cards = ['a', 'b', 'c'].map(f => card(f + '.png', '')); B.S.got = ['a.png', 'b.png', 'c.png'];
B.openDex(); B.S.file = 'b.png'; B.repaint();
const face = () => B.det.querySelector('.gd-face');
const sw = (dx, dy, o = {}) => { T += 1000; const t = o.target || face();
  B.fire('pointerdown', { target: t, pointerId: 1, clientX: 200, clientY: 300, isPrimary: true, pointerType: o.type || 'touch', button: o.button || 0 });
  if (o.second) B.fire('pointerdown', { target: t, pointerId: 2, clientX: 250, clientY: 320, isPrimary: false });
  T += o.ms || 150;
  if (o.second === 'lift') B.fire('pointerup', { target: t, pointerId: 2, clientX: 250, clientY: 320, isPrimary: false });
  B.fire(o.cancel ? 'pointercancel' : 'pointerup', { target: t, pointerId: 1, clientX: 200 + dx, clientY: 300 + dy });
  if (o.second === true) B.fire('pointerup', { target: t, pointerId: 2, clientX: 250, clientY: 320, isPrimary: false });
  return B.S.file; };
out.left = sw(-90, 4);                       // 左へ はらう：つぎ（c）
out.end = sw(-90, 0);                        // はし：そのまま
out.right = sw(90, 0);                       // 右へ はらう：前（b）
out.vertical = sw(-10, 140);
out.short = sw(-30, 0);
out.slow = sw(-90, 0, { ms: 900 });
out.two = sw(-90, 0, { second: true });
out.twoLift = sw(-90, 0, { second: 'lift' }); // 2本め を 先に はなしても、その 回は 数えない
out.cancel = sw(-90, 0, { cancel: true });
out.rightBtn = sw(-90, 0, { type: 'mouse', button: 2 });
const link = new El('a'); B.det.appendChild(link); out.fromLink = sw(-90, 0, { target: link });
out.outside = sw(-90, 0, { target: B.foot });
out.afterAll = sw(-90, 0);                   // ここ まで の どれも 引きずらない：ふつうの はらい は また 効く（c）
// めくった すぐ あとの click（カードを 裏がえす ボタン）は 1回 だけ 止める
const c1 = B.fire('click', { target: face() }), c2 = B.fire('click', { target: face() });
out.click = [c1.stopped && c1.prevented, c2.stopped];
T += 1000; sw(90, 0); T += 500; out.lateClick = B.fire('click', { target: face() }).stopped;
// 取りこぼした 指（pointerup が 来なかった）が あっても、つぎの 主の 指で 数え直す
T += 1000; B.fire('pointerdown', { target: face(), pointerId: 7, clientX: 10, clientY: 10, isPrimary: true });
out.afterLost = sw(-90, 0);
// 窓を 閉じて いる 間は 何も しない
B.dex.hidden = true; out.closed = sw(90, 0); B.dex.hidden = false;
out.passive = true;
""")
    assert r["left"] == "c.png" and r["end"] == "c.png" and r["right"] == "b.png"
    for k in ("vertical", "short", "slow", "two", "twoLift", "cancel", "rightBtn", "fromLink", "outside"):
        assert r[k] == "b.png", k
    assert r["afterAll"] == "c.png"
    assert r["click"] == [True, False] and r["lateClick"] is False
    assert r["afterLost"] == "c.png" and r["closed"] == "c.png"


def test_arrow_keys_flip_and_do_not_reach_the_rice():
    r = page("""
const B = boot('ok');
B.S.cards = ['a', 'b', 'c'].map(f => card(f + '.png', '')); B.S.got = ['a.png', 'b.png', 'c.png'];
const key = (k, o) => { const e = B.fire('keydown', Object.assign({ key: k, target: B.close }, o || {})); return [B.S.file, e.stopped, e.prevented]; };
out.noDex = key('ArrowRight');
B.openDex(); out.list = key('ArrowRight');
B.S.file = 'b.png'; B.repaint();
out.right = key('ArrowRight'); out.end = key('ArrowRight'); out.left = key('ArrowLeft');
out.up = key('ArrowUp'); out.alt = key('ArrowLeft', { altKey: true });
const inp = new El('input'); out.typing = key('ArrowLeft', { target: inp });
B.S.file = null; B.repaint(); out.backToList = key('ArrowRight');
""")
    assert r["noDex"] == [None, False, False] and r["list"] == [None, False, False], "一覧の 間は いつもの キー"
    assert r["right"] == ["c.png", True, True]
    assert r["end"] == ["c.png", True, True], "はし でも お米は 動かさない"
    assert r["left"] == ["b.png", True, True]
    assert r["up"] == ["b.png", False, False] and r["alt"] == ["b.png", False, False] and r["typing"] == ["b.png", False, False]
    assert r["backToList"] == [None, False, False]


# ---------- no.94 地図の しるし ----------

def test_map_marks_are_capped_nearest_first_and_one_per_cell():
    r = pure("""
const list = []; for (let i = 0; i < 40; i++) list.push({ x: i, y: 0 });
list.push({ x: 2.2, y: 0.1 }, { x: 'x', y: 1 }, null, { x: 5, y: Infinity });
const got = C.pickMarks(list, 0, 0, C.MARK_R, C.MARK_CAP);
out.n = got.length; out.xs = got.map(m => m.x);
out.far = C.pickMarks([{ x: 31, y: 0 }, { x: 0, y: 30.5 }], 0, 0, C.MARK_R, C.MARK_CAP).length;
out.edge = C.pickMarks([{ x: 30, y: 0 }], 0, 0, C.MARK_R, C.MARK_CAP).length;
out.bad = [C.pickMarks(null, 0, 0, 30, 8).length, C.pickMarks(list, 0, 0, 30, 0).length, C.pickMarks(list, 0, 0, 30, -2).length];
out.c = [C.MARK_R, C.MARK_CAP];
""")
    assert r["n"] == 3 and r["xs"] == [0, 1, 2], "地図には 3こ まで（2026-12-13 の 見直しで 8 → 3）"
    assert r["far"] == 0 and r["edge"] == 1 and r["bad"] == [0, 0, 0]
    assert r["c"] == [30, 3]


def test_marks_are_drawn_only_for_collected_cards_and_never_break_the_frame():
    r = page("""
const B = boot('ok');
const cards = []; for (let i = 0; i < 20; i++) cards.push(card('c' + i + '.png', '', { tile: { x: 10 + i * 2, y: 10 } }));
cards.push(card('notile.png', '', { tile: null }));
B.S.cards = cards;
const calls = [];
const ctx = { canvas: { width: 2000, height: 1200 }, globalAlpha: 1, fillStyle: '', depth: 0, save() { this.depth++; }, restore() { this.depth--; }, beginPath() {}, moveTo() {}, lineTo() { calls.push('line'); }, stroke() { calls.push('stroke'); }, fill() { calls.push('fill'); },
  arc: (x, y, rad) => calls.push(['arc', x, y, rad]), fillRect() { calls.push('rect'); }, fillText() { calls.push('text'); }, strokeText() { calls.push('text'); }, drawImage() { calls.push('img'); } };
const P = { roll: { x: 10, y: 10 }, tileToClient: (x, y) => ({ x: x * 20, y: y * 20 }), toTile: (lat, lng) => ({ x: 500 + lat, y: 500 + lng }) };
const r = { left: 0, top: 0 };
out.none = B.C.draw(ctx, P, r, 2, 2, 20); out.noneCalls = calls.length;
B.S.got = cards.map(c => c.file); B.C.took([cards[0]], null, {});
out.n = B.C.draw(ctx, P, r, 2, 2, 20); out.arcs = calls.filter(c => c[0] === 'arc').length; out.strokes = calls.filter(c => c === 'stroke').length; out.text = calls.includes('text') || calls.includes('img') || calls.includes('rect'); out.alpha = ctx.globalAlpha; out.depth = ctx.depth;
out.maxR = Math.max(...calls.filter(c => c[0] === 'arc').map(c => c[3]));
out.state = [B.C.state().marks, B.C.state().markAll];
calls.length = 0; P.roll = { x: 200, y: 200 }; out.away = B.C.draw(ctx, P, r, 2, 2, 20);
out.tiny = B.C.draw(ctx, P, r, 2, 2, 1.5);
out.broken = [B.C.draw(ctx, { roll: { x: 10, y: 10 }, toTile: P.toTile, tileToClient() { throw new Error('x'); } }, r, 2, 2, 20), B.C.draw(null, P, r, 2, 2, 20), B.C.draw(ctx, null, r, 2, 2, 20), B.C.draw(ctx, { roll: { x: null, y: null } }, r, 2, 2, 20)];
out.alpha2 = ctx.globalAlpha;
delete B.window.nishioGotouchiCards.cityCards; out.noApi = B.C.draw(ctx, { roll: { x: 10, y: 10 }, tileToClient: P.tileToClient }, r, 2, 2, 20);
""")
    assert r["none"] == 0 and r["noneCalls"] == 0, "1枚も 無い 間は 何も 描かない"
    assert r["n"] == 3 and r["arcs"] == 3 and r["strokes"] == 3 and r["text"] is False and r["alpha"] == 1 and r["depth"] == 0, "うすい 丸に ✓ の 線（字・絵・札の 四角は 描かない。2026-12-13 の 見直しで 札の 形 から 変えた）"
    assert r["maxR"] <= 2 * 5.5, "小さな 丸（画面の 半径 5.5px まで）"
    assert r["state"] == [3, 20]
    assert r["away"] == 0 and r["tiny"] == 0
    assert r["broken"] == [0, 0, 0, 0] and r["alpha2"] == 1 and r["noApi"] == 0


# ---------- no.76 はじめての 場所 ----------

def test_first_card_from_a_new_place_is_marked_on_the_existing_notice():
    # 2026-12-13 の 見直し：頭は「✨ はじめて！」・知らせに 名前の 出る 1枚（list[0]）が はじめての 場所の とき だけ・取った 札（#gcGet）は さわらない
    r = page("""
const B = boot('ok');
const sp = B.spots;
const A = card('a.png', sp[0].name), A2 = card('a2.png', sp[0].name), Bc = card('b.png', sp[1].name), N = card('n.png', ''), Cc = card('c.png', sp[2].name), D = card('d.png', sp[3].name), E5 = card('e.png', sp[4].name), F6 = card('f.png', sp[5].name);
B.S.cards = [A, A2, Bc, N, Cc, D, E5, F6];
const take = (list, o) => { o = o || {}; for (const c of list) B.S.got.push(c.file); const p = pop(!o.maze); const note = new El('div');
  note.textContent = o.text || ('🎴 ' + list[0].disp + (list.length > 1 ? ' ほか' + (list.length - 1) + '枚' : '　' + B.S.got.length + '枚目')); if (o.stale) note.classList.add('cc-first'); if (o.hidden) note.hidden = true;
  const rib0 = p.querySelector('.gg-rib').textContent, cls0 = p.className;
  const place = B.C.took(list, p, { walking: !!o.walking, note: o.maze ? note : null });
  return { place, popSame: p.className === cls0 && p.querySelector('.gg-rib').textContent === rib0, note: note.textContent, noteFirst: note.has('cc-first') }; };
out.off = take([A]);                                   // めいろで ない：札は さわらない
out.a2 = take([A2], { maze: true });                   // 同じ 名所の 2枚め
out.n = take([N], { maze: true });                     // 名所で ない カード
out.maze = take([Cc], { maze: true });
out.mazeOld = take([card('a3.png', sp[0].name)], { maze: true, stale: true });
out.second = take([card('a4.png', sp[0].name), Bc], { maze: true });   // 2枚め だけ が はじめて：名前は 1枚め なので 出さない
out.lead = take([D, card('a5.png', sp[0].name)], { maze: true });      // 1枚め が はじめて
out.hidden = take([E5], { maze: true, hidden: true });               // かくれて いる 知らせ
out.staleText = take([F6], { maze: true, text: 'まえの 字' });         // 前の 字の まま の 知らせ
out.firstN = B.C.state().firstN; out.names = sp.slice(0, 6).map(x => x.name);
out.ribbon = B.C.FIRST_RIBBON === undefined; out.noteHead = B.C.FIRST_NOTE;
out.bad = [B.C.took(null, null, null), B.C.took([], null, {}), B.C.took([{}], null, {}), B.C.took([A], { classList: null }, {})];
out.css = B.head.children[0].textContent;
""")
    n = r["names"]
    assert r["off"] == {"place": n[0], "popSame": True, "note": f"🎴 {n[0]}　1枚目", "noteFirst": False}, "取った 札（#gcGet）は さわらない"
    assert r["a2"]["place"] == "" and r["a2"]["note"].startswith("🎴 ") and not r["a2"]["noteFirst"], "同じ 名所の 2枚めは いつもの まま"
    assert r["n"]["place"] == "" and r["n"]["note"].startswith("🎴 "), "名所で ない カードは いつもの まま"
    assert r["maze"] == {"place": n[2], "popSame": True, "note": f"✨ はじめて！ {n[2]}　4枚目", "noteFirst": True}
    assert r["mazeOld"]["noteFirst"] is False and r["mazeOld"]["note"].startswith("🎴 "), "前の「はじめて」の 色を のこさない"
    assert r["second"]["place"] == "" and r["second"]["note"] == f"🎴 {n[0]} ほか1枚" and not r["second"]["noteFirst"], "知らせに 名前の 出る 1枚 が はじめて で なければ 出さない"
    assert r["lead"]["note"] == f"✨ はじめて！ {n[3]} ほか1枚" and r["lead"]["noteFirst"]
    assert r["hidden"]["note"].startswith("🎴 ") and not r["hidden"]["noteFirst"], "かくれて いる 知らせは さわらない"
    assert r["staleText"]["note"] == "まえの 字" and not r["staleText"]["noteFirst"], "前の 字の まま の 知らせは さわらない"
    assert all(r[k]["popSame"] for k in ("off", "a2", "n", "maze", "mazeOld", "second", "lead", "hidden", "staleText"))
    assert r["firstN"] == 2 and r["bad"] == ["", "", "", ""]
    assert r["ribbon"] is True and r["noteHead"] == "✨ はじめて！ "
    assert "#gcGet" not in r["css"], "取った 札の 見た目は さわらない"
    first = [ln for ln in r["css"].splitlines() if "cc-first" in ln]
    assert len(first) == 1
    for ln in first:   # 色 だけ：大きさ・場所・動き・長さは 変えない
        assert not re.search(r"font-size|width|height|padding|zoom|transform|animation|transition|top:|left:", ln), ln


def test_first_place_rule_is_pure():
    r = pure("""
const c = (f, p, m) => ({ file: f, place: p, meisho: m !== false && !!p });
out.v = [C.firstPlace([c('a', 'しろ')], []), C.firstPlace([c('a', 'しろ')], [c('z', 'しろ')]), C.firstPlace([c('a', '')], []), C.firstPlace([c('a', 'しろ', false)], []),
  C.firstPlace([c('a', 'しろ'), c('b', 'てら')], [c('z', 'しろ')]), C.firstPlace(null, null), C.firstPlace([null, c('b', 'てら')], [null])];
out.note = [C.firstNote('🎴 岡崎城　1枚目'), C.firstNote('✨ はじめて！ 岡崎城　1枚目'), C.firstNote('なにか'), C.firstNote(null)];
out.lead = [C.firstLead([c('a', 'しろ'), c('b', 'てら')], []), C.firstLead([c('a', 'しろ'), c('b', 'てら')], [c('z', 'しろ')]), C.firstLead([c('n', ''), c('b', 'てら')], []), C.firstLead([], []), C.firstLead(null, null)];
""")
    assert r["v"] == ["しろ", "", "", "", "てら", "", "てら"]
    assert r["note"] == ["✨ はじめて！ 岡崎城　1枚目", "✨ はじめて！ 岡崎城　1枚目", "✨ はじめて！ なにか", "✨ はじめて！ "]
    assert r["lead"] == ["しろ", "", "", "", ""], "1枚め（知らせに 名前の 出る カード）だけ を 見る"



# ---------- 2026-12-13 の 見直し（PR #1640 の レビュー）で 足した 確かめ ----------

def test_where_is_recorded_only_at_the_cards_own_place_and_never_for_gifts():
    r = page("""
const B = boot('ok');
const sp = B.spots;
const own = card('own.png', sp[0].name), other = card('other.png', sp[1].name), none = card('none.png', ''), gift = card('gift.png', sp[0].name), walk = card('walk.png', sp[0].name), two = card('two.png', sp[0].name);
B.S.cards = [own, other, none, gift, walk, two]; B.S.got = B.S.cards.map(c => c.file);
B.C.took([other], null, {});                 // お米は sp[0] に いる：sp[1] の カードには 書かない
B.C.took([none], null, {});                  // 名所に 当たらない カード
B.C.took([gift], null, { gift: true });      // ゲームが わたす 1枚
B.C.took([walk], null, { walking: true });   // 歩いた ごほうび
B.C.took([own, card('x.png', sp[1].name)], null, {});
out.where = B.C.state().where; out.name = sp[0].name;
B.window.nishioGo.me = { lat: sp[0].lat + 0.0003, lng: sp[0].lng }; B.C.took([two], null, {});   // 33m：まだ この 名所が いちばん 近い
out.two = B.C.state().where['two.png'];
B.S.file = 'other.png'; B.openDex(); B.repaint();
out.info = B.det.querySelector('.cc-info').textContent;
B.C.took([{ file: '__proto__', place: sp[0].name, meisho: true }], null, {}); out.proto = ({}).s === undefined && Object.keys(B.C.state().where).sort();
""")
    assert r["where"] == {"own.png": {"s": r["name"], "m": 0}}, "カードの 名所と ちがう 名所・はじめの 1枚・歩いた ごほうび には 書かない"
    assert r["two"]["s"] == r["name"] and 0 < r["two"]["m"] <= 40
    assert r["info"].startswith("2枚め（ぜんぶで 6枚）") and "で" not in r["info"].split("）", 1)[1], "記録が 無い カードは 何枚め（と 日）だけ"
    assert r["proto"] == ["own.png", "two.png"]


def test_mouse_and_pen_drags_do_not_flip_but_touch_does():
    r = page("""
const B = boot('ok');
B.S.cards = ['a', 'b', 'c'].map(f => card(f + '.png', '')); B.S.got = ['a.png', 'b.png', 'c.png'];
B.openDex(); B.S.file = 'b.png'; B.repaint();
const drag = type => { T += 1000; const t = B.det.querySelector('.gd-face');
  B.fire('pointerdown', { target: t, pointerId: 1, clientX: 200, clientY: 300, isPrimary: true, pointerType: type, button: 0 }); T += 150;
  B.fire('pointerup', { target: t, pointerId: 1, clientX: 110, clientY: 302, pointerType: type }); return B.S.file; };
out.mouse = drag('mouse'); out.pen = drag('pen'); out.blank = drag(''); out.none = drag(undefined);
out.click = B.fire('click', { target: B.det.querySelector('.gd-face') }).stopped;   // マウスで 字を えらんだ あとの click は 止めない
out.touch = drag('touch');
// マウス・ペンは ボタン と ← → で めくれる
B.foot.querySelector('.cc-prev').fire('click'); out.btn = B.S.file;
B.fire('keydown', { key: 'ArrowRight', target: B.dex }); out.key = B.S.file;
""")
    assert [r["mouse"], r["pen"], r["blank"], r["none"]] == ["b.png"] * 4, "マウス・ペンの 引きずり（字を えらぶ 動き）では めくらない"
    assert r["click"] is False and r["touch"] == "c.png"
    assert r["btn"] == "b.png" and r["key"] == "c.png"


def test_held_arrow_key_flips_once_and_focus_stays_on_a_button():
    r = page("""
const B = boot('ok');
B.S.cards = ['a', 'b', 'c'].map(f => card(f + '.png', '')); B.S.got = ['a.png', 'b.png', 'c.png'];
B.openDex(); B.S.file = 'a.png'; B.repaint();
const cls = () => (B.document.activeElement ? B.document.activeElement.className : null);
const k1 = B.fire('keydown', { key: 'ArrowRight', target: B.dex }); out.first = [B.S.file, cls()];
const k2 = B.fire('keydown', { key: 'ArrowRight', target: B.dex, repeat: true }); out.repeat = [B.S.file, k2.prevented, k2.stopped];
B.fire('keydown', { key: 'ArrowRight', target: B.dex }); out.end = [B.S.file, cls()];       // はし：› は 押せない → もどる
B.fire('keydown', { key: 'ArrowLeft', target: B.dex }); out.back = [B.S.file, cls()];
T += 1000; const t = B.det.querySelector('.gd-face');
B.fire('pointerdown', { target: t, pointerId: 1, clientX: 200, clientY: 300 }); T += 150; B.fire('pointerup', { target: t, pointerId: 1, clientX: 290, clientY: 300 });
out.swipe = [B.S.file, cls()];                                                              // 右へ はらう：前（a）。‹ は 押せない → もどる
""")
    assert r["first"] == ["b.png", "gd-btn cc-next"]
    assert r["repeat"] == ["b.png", True, True], "押しっぱなし では めくり つづけない（お米へも 流さない）"
    assert r["end"] == ["c.png", "gd-btn gd-back"] and r["back"] == ["b.png", "gd-btn cc-prev"]
    assert r["swipe"] == ["a.png", "gd-btn gd-back"]


def test_day_text_rejects_broken_days():
    r = pure("""
const d = (y, m, dd) => Date.UTC(y, m - 1, dd) / 86400000;
out.v = [C.dayText(d(2024, 1, 1)), C.dayText(d(2100, 12, 31)), C.dayText(d(2023, 12, 31)), C.dayText(d(2101, 1, 1)), C.dayText(1), C.dayText(1e9), C.dayText(1e300), C.dayText(NaN), C.dayText(Infinity), C.dayText(-Infinity)];
out.parts = C.infoParts(C.neighbors(['a'], 'a'), 1e12, null);
""")
    assert r["v"] == ["2024年1月1日", "2100年12月31日", "", "", "", "", "", "", "", ""]
    assert "NaN" not in "".join(r["parts"]) and r["parts"][2] == ""


def test_stored_places_ignore_other_versions_and_unsafe_keys():
    r = pure("""
const at = { 'a.png': { s: 'しろ', m: 3 } };
out.v = [C.cleanWhere({ v: 1, at }), C.cleanWhere({ v: 2, at }), C.cleanWhere({ v: '1', at }), C.cleanWhere({ at }), C.cleanWhere(JSON.stringify({ v: 0, at }))];
const evil = C.cleanWhere('{"v":1,"at":{"__proto__":{"s":"わる","m":1},"constructor":{"s":"わる","m":1},"prototype":{"s":"わる","m":1},"ok.png":{"s":"てら","m":2}}}');
out.evil = [Object.keys(evil), ({}).s === undefined, Object.getPrototypeOf(evil) === null];
const m = C.mergeWhere(JSON.parse('{"__proto__":{"s":"わる","m":1},"mine.png":{"s":"じぶん","m":1},"both.png":{"s":"あと","m":9}}'), JSON.parse('{"constructor":{"s":"わる","m":1},"both.png":{"s":"さき","m":2}}'));
out.merge = [Object.keys(m).sort(), m['both.png'].s, Object.getPrototypeOf(m) === null, ({}).s === undefined];
out.empty = [Object.keys(C.mergeWhere(null, undefined)).length, Object.keys(C.mergeWhere('x', 7)).length];
""")
    assert r["v"] == [{"a.png": {"s": "しろ", "m": 3}}, {}, {}, {}, {}], "v が 1 で ない 記録は 読まない"
    assert r["evil"] == [["ok.png"], True, True]
    assert r["merge"] == [["both.png", "mine.png"], "さき", True, True], "同じ カードは 保存に 先に あった ほうを のこす"
    assert r["empty"] == [0, 0]


def test_marks_keep_one_tile_away_from_spots_and_the_goal():
    r = pure("""
const list = [{ x: 10, y: 10 }, { x: 11, y: 11 }, { x: 12, y: 10 }, { x: 20, y: 20 }, { x: 21.4, y: 19.6 }, { x: 22, y: 20 }, { x: 30, y: 30 }];
out.v = C.pickMarks(list, 10, 10, 60, 9, [{ x: 10.2, y: 9.8 }, { x: 20, y: 20 }, null, { x: 'x', y: 1 }]).map(m => m.x + ',' + m.y);
out.none = C.pickMarks(list, 10, 10, 60, 9).length; out.bad = C.pickMarks(list, 10, 10, 60, 9, 'x').length;
""")
    assert r["v"] == ["12,10", "22,20", "30,30"], "名所・行き先の マスと その となり（ななめ も）には 出さない"
    assert r["none"] == 7 and r["bad"] == 7


def test_drawn_marks_skip_spot_and_goal_tiles_and_need_the_tile_function():
    r = page("""
const B = boot('ok');
const sp = B.spots;
const cards = [card('s.png', '', { tile: { x: 10, y: 10 } }), card('g.png', '', { tile: { x: 14, y: 10 } }), card('f.png', '', { tile: { x: 18, y: 10 } })];
B.S.cards = cards; B.S.got = cards.map(c => c.file);
const arcs = [];
const ctx = { canvas: { width: 2000, height: 1200 }, globalAlpha: 1, save() {}, restore() {}, beginPath() {}, moveTo() {}, lineTo() {}, stroke() {}, fill() {}, arc: (x, y) => arcs.push(Math.round(x / 40 + 0.5)) };
const P = { roll: { x: 12, y: 10 }, tileToClient: (x, y) => ({ x: x * 20, y: y * 20 }), toTile: (lat, lng) => (lat === sp[0].lat && lng === sp[0].lng ? { x: 10, y: 11 } : lat === 1 && lng === 2 ? { x: 15, y: 10 } : { x: 900, y: 900 }) };
const r = { left: 0, top: 0 };
out.n1 = B.C.draw(ctx, P, r, 2, 2, 20); out.x1 = arcs.slice();          // sp[0] の マス（10,11）の となりの 10,10 は 出さない
B.window.nishioGo.guide = { lat: 1, lng: 2 }; arcs.length = 0;
out.n2 = B.C.draw(ctx, P, r, 2, 2, 20); out.x2 = arcs.slice();          // 行き先（15,10）の となりの 14,10 も 出さない（お米が 動かなくても すぐ）
const B2 = boot('ok'); B2.S.cards = cards; B2.S.got = cards.map(c => c.file);
out.noTile = B2.C.draw(ctx, { roll: P.roll, tileToClient: P.tileToClient }, r, 2, 2, 20);
""")
    assert r["n1"] == 2 and r["x1"] == [14, 18]
    assert r["n2"] == 1 and r["x2"] == [18]
    assert r["noTile"] == 0, "マスを 出せない 地図では 出さない（かぶるか 分からない）"


def _stay_harness():
    src = (ROOT / "tests" / "test_city_one_place_per_stay.py").read_text(encoding="utf-8")
    i = src.index("HARNESS = r\'\'\'") + len("HARNESS = r\'\'\'")
    return src[i:src.index("\'\'\'", i)]


def _real(pre, body):
    code = _stay_harness() + "\nseed([\"far_got.png\"]);\n" + pre + "\n" + GC + "\n(async () => { await tick(); run(300);\n" + body + "\nprocess.exit(0); })().catch(e => { console.error(e); process.exit(1); });"
    return node(code)


def test_real_card_part_still_awards_the_card_when_the_addon_throws():
    """カードの 部品（gotouchi-cards.js）を にせの 画面で 本当に 動かす。足し（took・draw）が こけても、カードは 取れる・こまは 回り つづける"""
    r = _real("const calls = { took: 0, draw: 0 }; window.nsgCityCards = { took() { calls.took++; throw new Error('took'); }, draw() { calls.draw++; throw new Error('draw'); } };", """
      const n0 = gotN(), boxes0 = G().tapBoxes().length;
      tapEki(0); run(4000); const n1 = gotN(), d1 = calls.draw;
      moveTo(90, 25); run(4000); const den = G().state().got.includes('den.png');
      run(1000);
      console.log(JSON.stringify({ n0, boxes0, n1, eki: ekiGot(), den, calls, more: calls.draw > d1 }));""")
    assert r["n0"] == 1 and r["boxes0"] >= 3, "カードの 印が 出て いる（draw が こけても 印は 描く。2026-12-17 から 印が 大きく、重なりすぎる 印は 出さない）"
    assert r["n1"] == 2 and r["eki"] == 1, "タップした カードは 取れる"
    assert r["den"] is True, "つぎの カードも 取れる"
    assert r["calls"]["took"] >= 2 and r["calls"]["draw"] >= 10 and r["more"], "足しは 呼ばれて いる（こけて いる）・こまは 回り つづける"


def test_real_card_part_awards_the_same_with_the_real_addon_loaded():
    mod = (ROOT / MOD).read_text(encoding="utf-8")
    body = """
      tapEki(0); run(4000); const n1 = gotN();
      moveTo(90, 25); run(4000);
      console.log(JSON.stringify({ n1, got: G().state().got.slice().sort(), cc: !!window.nsgCityCards && typeof window.nsgCityCards.state === 'function' ? window.nsgCityCards.state().where : null }));"""
    a = _real(mod, body)
    b = _real("", body)
    assert a["n1"] == 2 and a["got"] == b["got"] and "den.png" in a["got"], "足しが あっても 無くても、取れる カードは 同じ"
    assert a["cc"] == {} and b["cc"] is None, "名所の 表が 空の 間は 場所を 書かない"


# ---------- つなぎ（ページ・カードの 部品）と、変えて いない こと ----------

@pytest.mark.parametrize("city", CITIES)
def test_city_pages_load_the_module_once_right_after_the_cards(city):
    html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
    tag = f'<script defer src="{MOD}"></script>'
    assert html.count(tag) == 1
    assert html.index('<script defer src="nishio-go/gotouchi-cards.js"></script>') < html.index(tag)
    assert html.index(f'<script defer src="{city}-go/game.js"></script>') < html.index(tag)


@pytest.mark.parametrize("name", OTHERS)
def test_nishio_and_other_towns_do_not_load_it(name):
    assert "city-cards.js" not in (ROOT / f"{name}-go.html").read_text(encoding="utf-8")


def test_module_does_nothing_without_a_city_edition():
    r = page("""
const B = boot('ok', '');
out.styles = B.head.children.length; out.lis = Object.keys(B.lis).length; out.ed = B.C.state().ed;
B.openDex(); out.dex = B.foot.children.length;
""")
    assert r == {"styles": 0, "lis": 0, "ed": "", "dex": 2}


def test_module_makes_no_network_requests_and_no_sound():
    src = (ROOT / MOD).read_text(encoding="utf-8")
    code = re.sub(r"^\s*//.*$", "", src, flags=re.M)
    for bad in ("fetch(", "XMLHttpRequest", "new Image", "sendBeacon", "WebSocket", "http://", "https://", "AudioContext", "vibrate", "setInterval", "innerHTML +=", "eval("):
        assert bad not in code, bad
    assert code.count(".innerHTML = ") == 1 and "el.innerHTML = iconSVG(id)" in code, "字は textContent。innerHTML は 決まった 絵（SVG）だけ"


GC = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
STUB = """
const window = { addEventListener() {}, matchMedia: () => ({ matches: false }) }, document = { readyState: 'loading', addEventListener() {}, createElement: () => ({ style: {}, classList: { add() {} }, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, getElementById: () => null, querySelector: () => null, body: { appendChild() {} } };
const localStorage = { getItem: () => null, setItem() {} }, requestAnimationFrame = () => 0, fetch = () => new Promise(() => {});
"""


def test_card_part_offers_a_read_only_door_and_still_runs_alone():
    r = node(STUB + GC + """
const A = window.nishioGotouchiCards.cityCards;
A.show('x.png');   // 窓が 無い・持って いない カード：何も しない
console.log(JSON.stringify({ keys: Object.keys(A).sort(), list: A.list(), got: A.got(), when: A.when('x') === undefined, view: A.view(), max: window.nishioGotouchiCards.MARK_MAX }));
""")
    assert r == {"keys": ["got", "list", "show", "view", "when"], "list": [], "got": [], "when": True, "view": {"file": None, "back": False}, "max": 16}   # 店主 2026-12-16「ご当地カードはたくさん配置」：6 → 16


def test_hooks_are_single_guarded_lines_and_awarding_is_unchanged():
    lines = [ln for ln in GC.splitlines() if "nsgCityCards" in ln]
    assert len(lines) == 2, "カードの 部品への つなぎは 2行（取った とき・地図の こま）"
    for ln in lines:
        assert "ED.id && window.nsgCityCards" in ln, "まちの 版で・部品が ある とき だけ"
    i = GC.index("    function collect(P, take, gift) {")
    body = GC[i:GC.index("    const popHit = ", i)]
    took = body.index("window.nsgCityCards.took(")
    assert body.index("popCards(P, hits.slice(0, SHOW_MAX).map(h => h[1]));") < took, "札を 出した あと"
    assert body.index("if (onMaze()) announceCard('🎴 ' + earned);") < took, "知らせを 出した あと"
    assert body.index("for (const [, c] of hits) { gotSet.add(c.file); when[c.file] = dayNow; }") < took, "取る ことが 先（足しは 取る ことを 変えない）"
    assert "try { if (ED.id && window.nsgCityCards) window.nsgCityCards.took(" in body and "} catch (e) {" in body[took:took + 400]
    j = GC.index("    function frame() {")
    fr = GC[j:GC.index("    requestAnimationFrame(frame);\n  }", j)]
    assert fr.index("window.nsgCityCards.draw(ctx, P, r, kx, ky, T);") < fr.index("const marks = near.filter(m => !m[2])"), "カードの 印 より 下に 描く"
    # 変えて いない もの
    assert "const COLLECT_MAX = 3, COLLECT_LEAVE = 4;" in GC
    assert "hits = collectPick(all, COLLECT_MAX, first);" in body
    assert "if (ED.id) hits = onePerPlace(hits, first).keep;" in body
    assert "#gcGet .gg-c .gc-card{width:132px;zoom:var(--k)" in GC, "カードの 大きさは そのまま"
    src = (ROOT / MOD).read_text(encoding="utf-8")
    for bad in ("COLLECT_MAX", "SHOW_MS", ".take(", "gotSet", "stayMark", ".gc-card{"):
        assert bad not in src, bad


def test_docs_say_what_is_and_is_not_recorded():
    doc = (ROOT / "docs" / "city-cards.md").read_text(encoding="utf-8")
    for word in ("no.79", "no.98", "no.99", "no.94", "no.76", "nsg_citycards", "実機では 未確認", "運営者の 判断"):
        assert word in doc, word
