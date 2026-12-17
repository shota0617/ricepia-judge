"""4つの さんぽGO の ゲーム の 中 の A/B を ふやす（2026-12-17 運営者「他にもABテストをゲームの中に入れて」。docs/ab-more-1217.md）

・nishio-go/ab.js：自動の ブラウザ（navigator.webdriver が true）からは 送らない（本番 の 記録 に 試験 の 開き が まざって いた）。
・xl（4つ とも。style rich だけ 効く）：on＝地図 で 特大 が 全画面 で 開く（いま。取って 止まって 2.5秒・印 の タップ）／
  off＝地図 から は 開かない（印 の タップ で カード を 取る の は 同じ。アルバム・「大きく 見る」は 今 の まま。shared/card-boot.js・gotouchi-cards.js）。
・cheer（4つ とも）：off＝いま／ on＝はじめて 地図 に さわった とき お米 に 小さな きらめき と もとから ある やさしい 音（nishio-go/ab-cheer.js）。
どれも 1つめ の 組 が いま。node で 本物 の ファイル を 動かす（ブラウザ は 使わない）。この 変更 より 前 には どれ も 無い ので 落ちる。
"""
import json
import re
import subprocess
from pathlib import Path

from test_uiux_1216 import AB_BOOT, DOM, node

ROOT = Path(__file__).resolve().parents[1]
AB = (ROOT / "nishio-go" / "ab.js").read_text(encoding="utf-8")
BOOT = (ROOT / "shared" / "card-boot.js").read_text(encoding="utf-8")
CARDS = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
CSS = (ROOT / "nishio-go" / "style.css").read_text(encoding="utf-8")
MINCSS = (ROOT / "nishio-go" / "min" / "style.css").read_text(encoding="utf-8")
PIX = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")
MINPIX = (ROOT / "nishio-go" / "min" / "pixel.js").read_text(encoding="utf-8")
CHEER_FILE = ROOT / "nishio-go" / "ab-cheer.js"
CITIES = ("okazaki", "anjo", "hekinan")
EDS = ("nishio",) + CITIES

# ab.js の 起動 に navigator.webdriver を 足せる ように する（テスト だけ。ab.js 自身 は 変えない）
WD_BOOT = AB_BOOT.replace("const navigator = { sendBeacon(", "const navigator = { webdriver: opt.webdriver, sendBeacon(", 1)
assert WD_BOOT != AB_BOOT


# ===== 1. 自動 の ブラウザ からは 送らない =====
def test_ab_does_not_send_from_automated_browsers_but_still_plays_and_splits():
    o = node(WD_BOOT + r"""
const res = {};
for (const [name, wd] of Object.entries({ person: undefined, no: false, bot: true, str: 'true' })) {
  const b = bootAB({ r: 0.1, webdriver: wd });
  b.clk.t = 2000; b.fire('pointerdown', { isTrusted: true });
  b.AB.record('card');
  b.clk.t = 9000; b.wfire('pagehide');
  res[name] = { n: b.beacons.length, can: b.AB.canSend(), arm: b.AB.arm('rice'), cheer: b.AB.arm('cheer') };
}
console.log(JSON.stringify(res));
""")
    assert o["person"]["n"] == 1 and o["person"]["can"] is True
    assert o["no"]["n"] == 1 and o["no"]["can"] is True
    assert o["bot"]["n"] == 0 and o["bot"]["can"] is False          # Playwright・Selenium など：送らない
    assert o["str"]["n"] == 1                                       # true（真偽）だけ を 見る
    for k in o:
        assert o[k]["arm"] == "heavy" and o[k]["cheer"] == "off"    # 組 は 今 の まま 決まる（送らない だけ）
    assert "navigator.webdriver === true" in AB


# ===== 2. 実験 の 表 =====
def test_new_experiments_are_listed_with_todays_arm_first_and_split_independently():
    o = node(AB_BOOT + r"""
const ex = bootAB({}).AB.EXPERIMENTS;
const pairs = {}, share = { xl: 0, cheer: 0 };
for (let i = 0; i < 1200; i++) {
  const A = bootAB({ store: new Map(), r: undefined }).AB;
  const k = A.arm('xl') + '/' + A.arm('cheer') + '/' + A.arm('rice');
  pairs[k] = (pairs[k] || 0) + 1;
  if (A.arm('xl') === 'off') share.xl++; if (A.arm('cheer') === 'on') share.cheer++;
}
const res = { names: Object.keys(ex), ex: { xl: ex.xl, cheer: ex.cheer }, pairs: Object.keys(pairs).length, min: Math.min(...Object.values(pairs)), share };
for (const ed of ['nishio', 'okazaki', 'anjo', 'hekinan']) {
  const A = bootAB({ ed, search: '?ab=xl:off,cheer:on' }).AB;
  res[ed] = { xl: A.arm('xl'), c: A.arm('cheer'), arms: Object.keys(A.arms()) };
}
console.log(JSON.stringify(res));
""")
    assert o["ex"]["xl"] == {"arms": ["on", "off"]}
    assert o["ex"]["cheer"] == {"arms": ["off", "on"]}
    assert o["names"] == ["rice", "hedge", "dash", "xl", "cheer"]
    for k in ("xl", "cheer"):
        assert 0.44 <= o["share"][k] / 1200 <= 0.56, (k, o["share"])       # 50:50
    assert o["pairs"] == 8 and o["min"] >= 80                                 # べつべつ の くじ（8とおり ぜんぶ 出る）
    for ed in EDS:
        r = o[ed]
        assert r["xl"] == "off" and r["c"] == "on"                            # ?ab= で 決められる
        assert "xl" in r["arms"] and "cheer" in r["arms"]                     # ab_expose・送る arms に 入る（みんな に 記録。見る とき に style＝rich に しぼる）


# ===== 3. xl：地図 から の 特大 =====
def _xl(arm, style):
    i = BOOT.index("  const plain = () =>")
    src = BOOT[i:BOOT.index("  function tapButton() {", i)]
    return node(r"""
const q = [];
const nsgAB = %s;
const window = { nsgStyle: %s, nsgAB, nsgCardXl: { queue: c => q.push(c.file) },
  nishioGotouchiCards: { cityCards: { got: () => got.slice(), list: () => got.map(f => ({ file: f })) } } };
let got = ['a'];
(() => {
%s
watchGot(); got.push('b'); watchGot(); got.push('c'); watchGot();
console.log(JSON.stringify({ q }));
})();
""" % (_ab(arm), _style(style), src))


def _ab(arm):
    return "null" if arm is None else "{ arm: n => (n === 'xl' ? %s : '') }" % json.dumps(arm)


def _style(style):
    return "null" if style is None else "{ simple: %s, rich: %s }" % ("true" if style == "simple" else "false", "true" if style == "rich" else "false")


def _tap(arm, style):
    # gotouchi-cards.js の こま の 中 の 2行（印 を タップ → 特大 → 取る）を そのまま 動かす
    i = CARDS.index("        if (tapFile && window.nsgCardXl && !(window.nsgStyle && window.nsgStyle.simple)) {")
    j = CARDS.index("\n", CARDS.index("\n", i) + 1)
    lines = CARDS[i:j]
    k = CARDS.index("  const xlOff = () =>")
    off = CARDS[k:CARDS.index("\n", k)]
    return node(r"""
const opened = [], took = [];
const window = { nsgStyle: %s, nsgAB: %s, nsgCardXl: { open: (c, o) => opened.push(c.file + ':' + o.reason) } };
const cards = [{ file: 'x' }, { file: 'y' }], gotSet = new Set(), P = {};
const collect = (p, f) => { took.push(f); gotSet.add(f); };
let tapFile = '';
(() => {
%s
for (const f of ['x', 'y']) { tapFile = f;
%s
}
console.log(JSON.stringify({ opened, took }));
})();
""" % (_style(style), _ab(arm), off, lines))


def test_xl_off_opens_no_full_screen_card_from_the_map_but_still_collects_on_tap():
    # 取って 止まって 2.5秒
    assert _xl("on", "rich")["q"] == ["b", "c"]       # いま
    assert _xl(None, None)["q"] == ["b", "c"]         # ab.js が 無い：いま の まま
    assert _xl("off", "rich")["q"] == []              # off：ひとりでに 開かない
    assert _xl("on", "simple")["q"] == [] and _xl("off", "simple")["q"] == []   # simple は もとから 出さない
    # 地図 の 印 を タップ
    assert _tap("on", "rich") == {"opened": ["x:tap", "y:tap"], "took": ["x", "y"]}   # いま：特大 ＋ 取る
    assert _tap(None, None) == {"opened": ["x:tap", "y:tap"], "took": ["x", "y"]}
    assert _tap("off", "rich") == {"opened": [], "took": ["x", "y"]}                   # off：特大 なし・取る の は 同じ
    assert _tap("on", "simple") == {"opened": [], "took": ["x", "y"]}
    # 「大きく 見る」の ボタン・アルバム は 組 を 見ない（今 の まま）
    tap = BOOT[BOOT.index("  function tapButton() {"):BOOT.index("  function dexLink() {")]
    assert "xlOff" not in tap and "window.nsgCardXl.open(c, { reason: 'tap' })" in tap
    assert "if (card && window.nsgCardXl && b.closest && b.closest('.gd-grid, .gd-today, .gd-stamps')) {" in CARDS


# ===== 5. cheer：はじめて さわった とき の きらめき =====
CHEER_BOOT = r"""
function bootCheer(opt) {
  opt = opt || {};
  const dl = {}, later = [], body = El('body'), byId = {};
  const demo = El('div'); demo.id = 'tapDemo'; demo.hidden = !opt.demo; demo.rect = opt.demo || [0, 0, 0, 0]; byId.tapDemo = demo;
  const document = { body, getElementById: id => byId[id] || null, createElement: t => { const e = El(t); e.style.setProperty = (k, v) => { e.style[k] = v; }; e.remove = () => body.removeChild(e); return e; },
    addEventListener(k, f) { (dl[k] = dl[k] || []).push(f); }, removeEventListener(k, f) { dl[k] = (dl[k] || []).filter(x => x !== f); } };
  let sounds = 0;
  const window = { document, nsgAB: opt.arm === null ? undefined : { arm: n => (n === 'cheer' ? (opt.arm || 'on') : '') },
    matchMedia: q => ({ matches: !!opt.calm && q.includes('reduce') }),
    nishioPixel: { roll: { x: 10, y: 20 }, tileToClient: (x, y) => ({ x: 195 + (x - 9.5) * 16, y: 400 + (y - 19.5) * 16 }), cheerSound: () => { sounds++; } } };
  const ctx = vm.createContext({ window, document, console, Math, Object, Array, Number, String, JSON, setTimeout: f => later.push(f) });
  vm.runInContext(fs.readFileSync('nishio-go/ab-cheer.js', 'utf8'), ctx, { filename: 'ab-cheer.js' });
  const map = El('canvas'); map.id = 'pxCanvas'; map.closest = () => null;
  const btn = El('button'); btn.closest = () => btn;
  return { C: window.nsgCheer, body, later, dl, map, btn, sounds: () => sounds,
    tick() { const fs0 = later.splice(0); for (const f of fs0) f(); },   // いま 待って いる タイマー を 1回 ぶん すすめる
    fire(k, ev) { for (const f of (dl[k] || []).slice()) f(Object.assign({ type: k }, ev)); },
    sparkle() { return body.children.find(c => c.id === 'nsgCheer') || null; } };
}
"""


def _cheer(body):
    return node(CHEER_BOOT + body)


def test_cheer_on_sparkles_once_on_the_first_real_touch_with_the_soft_sound():
    o = _cheer(r"""
const res = {};
const b = bootCheer({});
b.fire('pointerdown', { isTrusted: false, target: b.map });          // 自動 の 手本：数えない
res.auto = !!b.sparkle();
b.fire('pointerdown', { isTrusted: true, target: b.btn });           // ボタン：地図 に さわった こと に しない
res.btn = !!b.sparkle();
b.fire('keydown', { isTrusted: true, key: 'Enter' });
res.enter = !!b.sparkle();
b.fire('pointerdown', { isTrusted: true, target: b.map });
res.press = { s: !!b.sparkle(), n: b.sounds(), timers: b.later.length };   // 押した しゅんかん：まだ 何も しない（お米 の のび の こま を じゃま しない）
b.tick();                                                             // 0.22秒 後
const s = b.sparkle();
res.on = !!s; res.dots = s ? s.children.length : 0; res.cls = s ? [...s.classList.s] : []; res.hidden = s ? s.attrs['aria-hidden'] : '';
res.text = s ? s.textContent + s.children.map(c => c.textContent).join('') : '';
res.center = s ? s.children.map(c => [parseFloat(c.style.left), parseFloat(c.style.top)]) : [];
res.sounds = b.sounds();
b.fire('pointerdown', { isTrusted: true, target: b.map });           // 2回め：何も しない
res.again = b.body.children.filter(c => c.id === 'nsgCheer').length; res.sounds2 = b.sounds();
b.tick();                                                             // 0.65秒 後：消える
res.gone = !b.sparkle();
const k = bootCheer({}); k.fire('keydown', { isTrusted: true, key: 'ArrowUp' }); k.tick(); res.key = !!k.sparkle();
const c = bootCheer({ calm: true }); c.fire('pointerdown', { isTrusted: true, target: c.map }); c.tick(); res.calm = c.sparkle() ? [...c.sparkle().classList.s] : [];
console.log(JSON.stringify(res));
""")
    assert o["auto"] is False and o["btn"] is False and o["enter"] is False
    assert o["press"] == {"s": False, "n": 0, "timers": 1}                # 押した こま は 今 と 同じ（きらめき・音 は あと）
    assert o["on"] is True and o["dots"] == 6 and o["hidden"] == "true"
    assert o["cls"] == ["nsg-cheer"] and o["calm"] == ["nsg-cheer", "calm"]
    assert o["text"] == ""                                            # 字 は 足さない
    xs = [p[0] + 3.5 for p in o["center"]]; ys = [p[1] + 3.5 for p in o["center"]]
    assert abs(sum(xs) / 6 - 195) <= 1 and abs(sum(ys) / 6 - 400) <= 1   # お米 の まわり
    assert o["sounds"] == 1 and o["sounds2"] == 1 and o["again"] == 1
    assert o["gone"] is True and o["key"] is True


def test_cheer_off_or_no_ab_does_nothing_and_never_covers_the_tap_demo():
    o = _cheer(r"""
const res = {};
for (const [k, arm] of Object.entries({ off: 'off', none: null })) {
  const b = bootCheer({ arm }); b.fire('pointerdown', { isTrusted: true, target: b.map }); b.tick();
  res[k] = { s: !!b.sparkle(), n: b.sounds(), lis: (b.dl.pointerdown || []).length };
}
const d = bootCheer({ demo: [180, 380, 224, 430] }); d.fire('pointerdown', { isTrusted: true, target: d.map }); d.tick();
res.demo = { s: !!d.sparkle(), n: d.sounds(), why: d.C.state().skipped };
const far = bootCheer({ demo: [10, 700, 54, 750] }); far.fire('pointerdown', { isTrusted: true, target: far.map }); far.tick();
res.far = !!far.sparkle();
console.log(JSON.stringify(res));
""")
    assert o["off"] == {"s": False, "n": 0, "lis": 0} and o["none"] == {"s": False, "n": 0, "lis": 0}   # いま の まま（聞き も しない）
    assert o["demo"] == {"s": False, "n": 1, "why": "demo"}            # 「タップ！」の 手本 に かかる：きらめき は 出さない（音 だけ）
    assert o["far"] is True


def test_cheer_is_fade_only_under_reduced_motion_and_keeps_nishio_owner_rules():
    for css in (CSS, MINCSS):
        assert ".nsg-cheer{position:fixed;left:0;top:0;width:0;height:0;z-index:25;pointer-events:none}" in css
        assert "@keyframes nsgCheerFade{0%{opacity:0}25%{opacity:1}100%{opacity:0}}" in css
        assert "@media (prefers-reduced-motion:reduce){.nsg-cheer i{animation-name:nsgCheerFade}}" in css
        assert ".nsg-cheer.calm i{animation-name:nsgCheerFade}" in css
    for src in (PIX, MINPIX):
        assert "window.nishioPixel = { soundContext, cheerSound: grainSound," in src   # もとから ある「ちりん」を 使う（新しい 音 を 作らない）
    js = CHEER_FILE.read_text(encoding="utf-8")
    # きらめき・音 は お米 の タップ の のび（RICE_TAP_MS）が すんで から（playtest の riceTapPre：押した 2こま 以内 に 3 css px）
    tap_ms = int(re.search(r"const RICE_TAP_MS = (\d+),", PIX).group(1))
    after = int(re.search(r"const AFTER_MS = (\d+);", js).group(1))
    assert tap_ms < after <= 300 and "setTimeout(cheer, AFTER_MS);" in js
    # 窓・始まり の 画面・着いた とき の カード・字 を 作らない。傾き の 許可・click・時間 に さわらない
    assert not re.search(r"innerHTML|textContent|setAttribute\('role'|aria-modal|requestPermission|addEventListener\('click'|preventDefault|stopPropagation|setInterval", js)
    for ed in EDS:
        html = (ROOT / ("nishio-go.html" if ed == "nishio" else f"{ed}-go.html")).read_text(encoding="utf-8")
        assert '<script defer src="nishio-go/style-think.js"></script>\n<script defer src="nishio-go/ab-cheer.js"></script>' in html, ed
    nishio = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
    assert "var BOOT_N = 33," in nishio                               # 同期 の 読みこみ は ふやさない（defer）


def test_docs_explain_the_new_tests_and_the_bot_filter():
    doc = (ROOT / "docs" / "ab-more-1217.md").read_text(encoding="utf-8")
    for w in ("`xl`", "cheer", "webdriver", "style"):
        assert w in doc, w


# ===== 4. 広告 の 印（utm_content → ad・utm_source → src）=====
def test_ad_tags_from_utm_go_into_arms_only_when_valid_and_never_past_eight():
    o = node(AB_BOOT + r"""
const res = {};
const run = (search, ed, extra) => {
  const b = bootAB({ r: 0.1, ed: ed || 'okazaki', search });
  if (extra) for (const n of extra) b.AB.define(n, ['a', 'b']);
  b.clk.t = 2000; b.fire('pointerdown', { isTrusted: true });
  b.clk.t = 9000; b.wfire('pagehide');
  return { arms: b.AB.arms(), sent: b.items().map(i => i.arms), store: [...b.store.keys()] };
};
res.ok = run('?utm_content=Spring_Ad01&utm_source=instagram');
res.nishio = run('?utm_source=line&utm_content=rich_menu', 'nishio');
res.bad = run('?utm_content=' + encodeURIComponent('Bad Value!') + '&utm_source=' + 'a'.repeat(30));
res.long = run('?utm_content=' + 'b'.repeat(24) + '&utm_source=' + 'c'.repeat(25));
res.none = run('');
res.withAb = run('?ab=rice:light&utm_content=v2');
res.full = run('?utm_content=x1&utm_source=y1', 'okazaki', ['e6', 'e7']);      // 実験 が 7つ：src を 先に 外す
res.fuller = run('?utm_content=x1&utm_source=y1', 'okazaki', ['e6', 'e7', 'e8']); // 実験 が 8つ：どちら も 外す
console.log(JSON.stringify(res));
""")
    ok = o["ok"]
    assert ok["arms"]["ad"] == "spring_ad01" and ok["arms"]["src"] == "instagram"     # 小文字 に する
    for a in ok["sent"]:
        assert a["ad"] == "spring_ad01" and a["src"] == "instagram" and len(a) <= 8
    assert not any(k.endswith(("ad", "src", "utm_content", "utm_source")) for k in ok["store"])   # 保存 しない（くじ も 引かない）
    assert o["nishio"]["arms"]["ad"] == "rich_menu" and o["nishio"]["arms"]["src"] == "line"
    assert "ad" not in o["bad"]["arms"] and "src" not in o["bad"]["arms"]           # 字 が ちがう・30字：送らない
    assert all("ad" not in a and "src" not in a for a in o["bad"]["sent"])
    assert o["long"]["arms"]["ad"] == "b" * 24 and "src" not in o["long"]["arms"]  # 24字 まで
    assert "ad" not in o["none"]["arms"] and "src" not in o["none"]["arms"]
    assert o["withAb"]["arms"]["rice"] == "light" and o["withAb"]["arms"]["ad"] == "v2"
    full = o["full"]["arms"]
    assert len([v for v in full.values() if re.fullmatch(r"[a-z0-9_]{1,24}", v)]) == 8 and full["ad"] == "x1" and "src" not in full
    assert "ad" not in o["fuller"]["arms"] and "src" not in o["fuller"]["arms"]
    for a in o["full"]["sent"] + o["fuller"]["sent"]:
        assert len(a) <= 8
    priv = (ROOT / "nishio-go" / "privacy.html").read_text(encoding="utf-8")
    assert "どの 広告・リンクから 来たか（広告の 名前の 印）" in priv
