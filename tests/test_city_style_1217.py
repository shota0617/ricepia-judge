"""4つの さんぽGO の A/B「style」（2026-12-17 運営者「ゲームの画面がシンプル、ゲームの操作性がシンプル、そういう方向性とリッチなカード、リッチなゲーム、リッチな操作性、それを B 組」。docs/city-style.md）

・nishio-go/ab-style.js：実験 style（simple／rich・50:50・ほかの 実験 と べつべつ）。dash は style に したがう（simple → off・rich → on）。
・simple：時間の 挑戦・おかえり の 帯・地図の リッチカード（→ 小さな 印・名前 なし）・取った カード の 光と はじけ を 外す。
・rich：今 の もの ＋ 考える ミニゲーム（nishio-go/style-think.js）・取った カード を 大きく・お米を はじく 操作（pixel.js の riceFlick）。
・西尾 の 運営者が 決めた こと は どちらの 組 でも 同じ。送る 中身 に 名前・座標 は 入らない。
どれも node で 本物の ファイルを 動かす（ブラウザは 使わない）。この 変更 より 前 には ab-style.js・style-think.js・riceFlick が 無いので 落ちる。
"""
import json
import re
import subprocess
from pathlib import Path

from test_uiux_1216 import AB_BOOT, BACK_BOOT, DASH, DASH_PLAY, DOM, node

ROOT = Path(__file__).resolve().parents[1]
PIX = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")
MINPIX = (ROOT / "nishio-go" / "min" / "pixel.js").read_text(encoding="utf-8")
CARDS = (ROOT / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")
CSS = (ROOT / "nishio-go" / "style.css").read_text(encoding="utf-8")
MINCSS = (ROOT / "nishio-go" / "min" / "style.css").read_text(encoding="utf-8")
THINK_FILE = ROOT / "nishio-go" / "style-think.js"
THINK = THINK_FILE.read_text(encoding="utf-8") if THINK_FILE.exists() else ""   # 無い（この 変更 より 前）ときは 下の 確かめ が 落ちる
EDS = ("nishio", "okazaki", "anjo", "hekinan")

# ab.js の 起動 に ab-style.js を 足す（opt.style が ある とき）
STYLE_BOOT = AB_BOOT.replace(
    "  vm.runInContext(fs.readFileSync('nishio-go/ab.js', 'utf8'), ctx, { filename: 'ab.js' });\n",
    "  document.documentElement = El('html');\n"
    "  vm.runInContext(fs.readFileSync('nishio-go/ab.js', 'utf8'), ctx, { filename: 'ab.js' });\n"
    "  if (opt.style) vm.runInContext(fs.readFileSync('nishio-go/ab-style.js', 'utf8'), ctx, { filename: 'ab-style.js' });\n", 1)
assert STYLE_BOOT != AB_BOOT


def test_style_split_is_even_independent_and_overridable_and_dash_follows_it():
    o = node(STYLE_BOOT + r"""
let simple = 0; const pairs = {};
for (let i = 0; i < 2000; i++) { const b = bootAB({ style: true, store: new Map() }); const a = b.AB.arm('style'); if (a === 'simple') simple++; const k = a + '/' + b.AB.arm('rice'); pairs[k] = (pairs[k] || 0) + 1; }
const res = { share: simple / 2000, pairs };
for (const ed of ['nishio', 'okazaki', 'anjo', 'hekinan']) for (const arm of ['simple', 'rich']) {
  const b = bootAB({ ed, style: true, search: '?ab=style:' + arm });
  res[ed + ':' + arm] = { style: b.AB.arm('style'), dash: b.AB.arm('dash'), arms: b.AB.arms(), cls: [...b.window.document.documentElement.classList.s], g: b.window.nsgStyle.arm };
}
const store = new Map();
res.s1 = bootAB({ style: true, r: 0.9, store }).AB.arm('style');
res.s2 = bootAB({ style: true, r: 0.1, store }).AB.arm('style');   // くじが ちがっても おぼえた 組
res.saved = store.get('nsg_ab:style');
res.dashOverride = bootAB({ style: true, search: '?ab=style:simple,dash:on' }).AB.arm('dash');   // ためし の ?ab=dash: は そのまま 効く
res.noAb = (() => { const w = { document: {} }; const ctx = vm.createContext({ window: w, console }); vm.runInContext(fs.readFileSync('nishio-go/ab-style.js', 'utf8'), ctx); return { arm: w.nsgStyle.arm, simple: w.nsgStyle.simple, rich: w.nsgStyle.rich }; })();
console.log(JSON.stringify(res));
""")
    assert 0.45 <= o["share"] <= 0.55
    assert len(o["pairs"]) == 4 and min(o["pairs"].values()) >= 350, o["pairs"]   # rice と べつべつの くじ
    for ed in EDS:
        for arm in ("simple", "rich"):
            r = o[f"{ed}:{arm}"]
            assert r["style"] == arm and r["g"] == arm and f"nsg-style-{arm}" in r["cls"]
            assert r["arms"]["style"] == arm and "dash" not in r["arms"]   # dash は 組の 記録 に 入れない（style で 決まる）
            if ed == "nishio":
                assert r["dash"] == ""
            else:
                assert r["dash"] == ("off" if arm == "simple" else "on")
    assert o["s1"] == o["s2"] == o["saved"] == "rich"
    assert o["dashOverride"] == "on"
    assert o["noAb"] == {"arm": "", "simple": False, "rich": False}   # ab.js が 無い：今 と 同じ（何も 外さない・足さない）


def _dash(body, ab):   # tests/test_uiux_1216.py の _dash と 同じ（ab.js の あと に ab-style.js も 読む）
    h = DASH.HARNESS.replace("  window.nishioGo = G;\n", "  window.nishioGo = G;\n  if (opt.ab) window.nsgAB = opt.ab;\n", 1)
    assert "if (opt.ab)" in h
    script = DOM + STYLE_BOOT + h.replace("const fs = require('fs'), vm = require('vm');", "", 1) + "\nconst AB = %s;\n(() => {\n%s\n})();" % (ab, body)
    r = subprocess.run(["node", "-e", script], cwd=ROOT, capture_output=True, text=True, timeout=60)
    assert r.returncode == 0, r.stderr[-3000:]
    return json.loads(r.stdout.strip().splitlines()[-1])


def test_simple_turns_the_dash_challenge_off_and_rich_keeps_it():
    simple = _dash(DASH_PLAY, "bootAB({ style: true, search: '?ab=style:simple' }).AB")
    rich = _dash(DASH_PLAY, "bootAB({ style: true, search: '?ab=style:rich' }).AB")
    assert simple["off"] is True and simple["chip"] == "" and simple["el"] is False
    assert rich["off"] is False and re.fullmatch(r"🎯 \d+秒", rich["chip"]) and rich["leg"]


def test_simple_hides_the_welcome_back_strip_and_rich_shows_it():
    boot = BACK_BOOT.replace("  vm.runInContext(fs.readFileSync('nishio-go/city-back.js'", "  if (opt.style) window.nsgStyle = opt.style;\n  vm.runInContext(fs.readFileSync('nishio-go/city-back.js'", 1)
    assert boot != BACK_BOOT
    o = node(boot + r"""
const DAY = 86400000, now = Date.UTC(2026, 11, 16, 3), res = {};
for (const [name, style] of [['simple', { simple: true, rich: false }], ['rich', { simple: false, rich: true }]]) for (const ed of ['okazaki', 'anjo', 'hekinan']) {
  const b = bootBack({ ed, style, store: new Map([[ed + '-go:nsg_back', JSON.stringify({ v: 1, last: now - 3 * DAY, first: now - 10 * DAY })]]) });
  b.play(4); b.adv(600);
  res[name + ':' + ed] = { strip: !!b.strip(), off: !!(b.window.nsgCityBack.state && b.window.nsgCityBack.state.off), saved: !!b.store.get(ed + '-go:nsg_back') };
}
console.log(JSON.stringify(res));
""")
    for ed in ("okazaki", "anjo", "hekinan"):
        assert o[f"simple:{ed}"] == {"strip": False, "off": True, "saved": True}
        assert o[f"rich:{ed}"]["strip"] is True and o[f"rich:{ed}"]["off"] is False


def _plan(body):
    i = CARDS.index("  function markOverlap(a, b) {")
    j = CARDS.index("  window.nishioGotouchiCards = {", i)
    return node(CARDS[i:j] + body)


def test_simple_map_cards_are_small_and_plain_rich_cards_grow_near_the_rice():
    o = _plan(r"""
const items = [0.5, 3, 8, 20].map((d, i) => ({ file: 'c' + i, d2: d * d, cx: 40 + i * 110, cy: 400 + i * 120, c: {}, star: false, goal: i === 0 }));
const view = { w: 390, h: 844 };
const rich = richMarkPlan(items, view), plain = richMarkPlan(items, Object.assign({ plain: true }, view)), none = richMarkPlan(items, Object.assign({ plain: false }, view));
console.log(JSON.stringify({ rich: rich.map(p => Math.round(p.w)), plain: plain.map(p => Math.round(p.w)), same: JSON.stringify(rich) === JSON.stringify(none), P: RICH_MARK_PLAIN, MIN: RICH_MARK_MIN }));
""")
    assert len(o["rich"]) == len(o["plain"]) == 4
    assert o["same"] is True                               # rich・組 なし は main の まま（plain が 無い・false なら 同じ 置き方）
    assert set(o["plain"]) == {o["P"]} and o["P"] <= 64    # simple：近くても・ゴール でも 大きく しない（みな 同じ 小さな 印）
    assert max(o["plain"]) < o["MIN"] <= min(o["rich"])    # rich の カード は どれ も simple の 印 より 大きい
    assert o["rich"][0] > o["rich"][3]
    # simple は 組 から 読み、印 に gc-mm-plain を つけて 名前・番号 を 出さない（絵 だけ）
    assert "const plainMarks = !!(window.nsgStyle && window.nsgStyle.simple);" in CARDS
    # 運営者の声（2026-12-21「緑の枠をやめて、ガムカードのように」「1画面にカードは3枚くらいまで」）：地図では どちらの 組も ガムの カード（gum）。plain の 置き方 は richMarkPlan に のこる
    assert "avoid, plain: plainMarks, gum: true });" in CARDS
    assert "el.classList.toggle('gc-mm-plain', !!m.plain);" in CARDS
    assert ".gc-mm.gc-mm-plain .gr-top,.gc-mm.gc-mm-plain .gr-title,.gc-mm.gc-mm-plain .gr-bottom{visibility:hidden}" in CARDS
    # simple：取った カード を 全画面の 特大 で 出さない・「大きく 見る」も 出さない（shared/card-boot.js）
    boot = (ROOT / "shared" / "card-boot.js").read_text(encoding="utf-8")
    assert "const plain = () => { try { return !!(window.nsgStyle && window.nsgStyle.simple); }" in boot
    assert "if (tapFile && window.nsgCardXl && !(window.nsgStyle && window.nsgStyle.simple)) {" in CARDS   # 地図の 印 を タップ して も 特大 に しない（取る のは 今 の まま）
    assert "if (c && !plain()) X.queue(c);" in boot and "if (!on || plain()) { if (btn) btn.hidden = true; return; }" in boot


def test_card_get_css_simple_is_plain_and_rich_is_bigger_and_calm_with_reduced_motion():
    for text in (CSS, MINCSS):
        assert "html.nsg-style-simple #gcGet .gg-flash,html.nsg-style-simple #gcGet .gg-burst,html.nsg-style-simple #gcGet .gg-c::after{display:none}" in text
        assert re.search(r"html\.nsg-style-simple #gcGet \.gg-fan\{transform:scale\(\.8\d?\)", text)
        assert re.search(r"html\.nsg-style-rich #gcGet \.gg-fan\{transform:scale\(1\.1\d\)", text)
        assert "@media (prefers-reduced-motion:reduce){html.nsg-style-rich #gcGet.on .gg-fan{animation:none}" in text   # 動きを へらす：大きさ だけ（動き なし）
        rule = re.search(r"\.nsg-think\{[^}]*\}", text).group(0)
        assert "pointer-events:none" in rule and "position:fixed" in rule   # 札は さわれない（ボタン だけ）
        assert re.search(r"\.nsg-think \.nt-b\{pointer-events:auto", text)
        assert "@keyframes nsgThinkIn{0%{opacity:0}100%{opacity:1}}" in text   # 出かた は こさ だけ


# ===== 考える ミニゲーム（style-think.js）=====
THINK_BOOT = r"""
function bootThink(opt) {
  opt = opt || {};
  const store = opt.store || new Map(), counts = [], dl = {}, wl = {}, timers = [];
  const clk = { t: 0 };
  const byId = {};
  const mk = (tag) => {
    const e = El(tag);
    e.offsetWidth = 220; e.offsetHeight = 90;
    e.querySelectorAll = sel => { const out = []; const walk = n => { for (const c of n.children) { if (sel === 'button' && c.tagName === 'BUTTON') out.push(c); walk(c); } }; walk(e); return out; };
    e.contains = t => { let n = t; while (n) { if (n === e) return true; n = n.parentNode; } return false; };
    const ac = e.appendChild; e.appendChild = c => { ac(c); if (c.id) byId[c.id] = c; return c; };
    e.click = () => { for (const f of e.lis.click || []) f({ target: e }); };
    return e;
  };
  const body = mk('body'), cv = mk('canvas'), sheet = mk('section'), bar = mk('header');
  cv.rect = [0, 52, 390, 844]; sheet.rect = [0, 730, 390, 844]; bar.rect = [0, 0, 390, 52];
  byId.pxCanvas = cv; byId.sheet = sheet;
  const blockers = opt.blockers || {};
  const document = { hidden: false, readyState: 'complete', body, createElement: t => mk(t), getElementById: id => byId[id] || null,
    querySelector: sel => (sel === 'header.bar' ? bar : opt.covered && sel.includes('#howto') ? El('div') : null),
    querySelectorAll: sel => (blockers[sel] || []).map(r => { const e = El('div'); e.rect = r; return e; }),
    addEventListener(k, f) { (dl[k] = dl[k] || []).push(f); }, removeEventListener(k, f) { dl[k] = (dl[k] || []).filter(x => x !== f); } };
  const R = 6371000, rad = Math.PI / 180;
  const dist = (a, b) => 2 * R * Math.asin(Math.sqrt(Math.sin((b.lat - a.lat) * rad / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin((b.lng - a.lng) * rad / 2) ** 2));
  const spots = opt.spots || [
    { id: 's1', name: '近い寺', lat: 34.9010, lng: 137.1000 },     // 約 111m
    { id: 's2', name: '中くらいの城', lat: 34.9040, lng: 137.1000 }, // 約 445m
    { id: 's3', name: '遠い公園', lat: 34.9150, lng: 137.1000 },     // 約 1668m
    { id: 's0', name: 'いまの名所', lat: 34.9000, lng: 137.1003 },   // めぐった
  ];
  const visits = { s0: 0 };
  const G = { me: { lat: 34.9, lng: 137.1 }, spots, dist, state: { visits }, guide: spots[0] };
  const window = { document, innerWidth: 390, innerHeight: 844, nishioGo: G, performance: { now: () => clk.t },
    addEventListener(k, f) { (wl[k] = wl[k] || []).push(f); }, setInterval(f) { timers.push(f); return timers.length; },
    nsgAB: { edNow: () => opt.ed || 'okazaki' },
    nsgStyle: opt.arm === null ? undefined : { arm: opt.arm || 'rich', simple: opt.arm === 'simple', rich: (opt.arm || 'rich') === 'rich', count: ev => { counts.push(ev); return true; } } };
  if (opt.sound) window.nsgCitySound = { gold: () => { counts.push('chime'); return true; } };
  if (opt.ls === 'throw') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no'); } });
  else window.localStorage = { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)) };
  const mos = [];
  const MO = opt.mo ? class { constructor(f) { this.f = f; this.on = false; mos.push(this); } observe(t, o) { this.on = true; this.o = o || {}; } disconnect() { this.on = false; } } : undefined;
  const ctx = vm.createContext({ window, document, console, Uint32Array, JSON, Math, Object, Array, Set, Number, String, MutationObserver: MO });
  vm.runInContext(fs.readFileSync('nishio-go/style-think.js', 'utf8'), ctx, { filename: 'style-think.js' });
  const T = window.nsgStyleThink;
  return { T, window, document, body, G, visits, store, counts, clk, dl, wl, blockers, mos,
    touch() { for (const f of (dl.pointerdown || []).slice()) f({ isTrusted: true }); },
    arrive(id) { visits[id || 's0'] = 1; if (id) delete visits.s0; visits['x' + Object.keys(visits).length] = 1; },
    adv(ms) { for (let t = 0; t < ms; t += 100) { clk.t += 100; for (const f of timers) f(); } },
    chip() { return body.children.find(c => c.id === 'nsgThink') || null; },
    buttons() { const c = body.children.find(c => c.id === 'nsgThink'); return c ? c.querySelectorAll('button') : []; } };
}
"""


def think(body):
    return node(THINK_BOOT + body)


def test_simple_or_no_arm_has_no_think_dom_and_no_events_in_all_4_games():
    o = think(r"""
const res = {};
for (const ed of ['nishio', 'okazaki', 'anjo', 'hekinan']) for (const arm of ['simple', null]) {
  const b = bootThink({ ed, arm });
  b.adv(2000); b.touch(); b.arrive('s9'); b.adv(20000);
  res[ed + ':' + arm] = { dom: b.body.children.length, counts: b.counts, on: b.T.state().on, saved: [...b.store.keys()] };
}
console.log(JSON.stringify(res));
""")
    for ed in EDS:
        for arm in ("simple", "null"):
            assert o[f"{ed}:{arm}"] == {"dom": 0, "counts": [], "on": False, "saved": []}, (ed, arm)


def test_rich_question_waits_for_first_arrival_and_10s_and_picks_the_nearer_spot():
    o = think(r"""
const res = {};
for (const ed of ['nishio', 'okazaki', 'anjo', 'hekinan']) {
  const b = bootThink({ ed, sound: ed !== 'nishio' });
  b.adv(12000); const before = !!(b.chip() && !b.chip().hidden);      // 着く まで は 出さない（10秒 すぎ ても）
  b.touch(); b.arrive('s9'); b.adv(2900); const early = !!(b.chip() && !b.chip().hidden);   // 着いて すぐ は 出さない（3秒 後）
  b.adv(300);
  const st = b.T.state(), chip = b.chip();
  const btns = b.buttons().map(x => ({ id: x.dataset.id, text: x.children[1].textContent }));
  const right = b.buttons().find(x => x.dataset.id === st.q.answer);
  right.click();
  const after = b.T.state();
  res[ed] = { before, early, shown: st.shown, kind: st.q.kind, answer: st.q.answer, ids: st.q.ids, btns, q: chip.children[0].textContent, result: after.result, res: chip.children[2].textContent,
    counts: b.counts.slice(), mem: after.mem, saved: b.store.get(ed === 'nishio' ? 'nsg_think' : ed + '-go:nsg_think') || null, role: chip.attrs.role, visits: Object.keys(b.visits).length, guide: b.G.guide.id };
  b.adv(1700); res[ed].gone = !!(b.chip() && !b.chip().hidden);
}
// 早い 1か所め（開いて 2秒）でも 10秒 まで 待つ
const e = bootThink({}); e.touch(); e.adv(1000); e.arrive('s9'); e.adv(4000); const at4 = !!(e.chip() && !e.chip().hidden); e.adv(5100); res.early10 = { at4, at10: !!(e.chip() && !e.chip().hidden), t: e.clk.t };
// さわる 前 に ふえた 記録（保存 から 読んだ）は 着いた こと に しない
const f = bootThink({}); f.adv(500); f.arrive('s9'); f.adv(15000); res.noTouch = !!f.chip();
console.log(JSON.stringify(res));
""")
    for ed in EDS:
        r = o[ed]
        assert r["before"] is False and r["early"] is False and r["shown"] is True
        assert r["kind"] == "pair" and r["q"] == "まっすぐ だと どっちが 近い？"
        assert sorted(r["ids"]) in (["s1", "s2"], ["s1", "s3"], ["s2", "s3"])
        near = min(r["ids"], key=lambda i: {"s1": 1, "s2": 2, "s3": 3}[i])
        assert r["answer"] == near                                  # 近い ほう が 正しい（座標 から 計算）
        names = {"s1": "近い寺", "s2": "中くらいの城", "s3": "遠い公園"}
        assert [b["text"] for b in r["btns"]] == [names[i] for i in r["ids"]]   # 名前 は ゲームの データ の まま（textContent）
        assert r["result"] == "ok" and r["res"].startswith("○")
        assert r["counts"][:2] == ["think_show", "think_ok"] and ("chime" in r["counts"]) == (ed != "nishio")
        assert r["mem"]["ok"] == 1 and json.loads(r["saved"])["ok"] == 1
        assert r["role"] == "group"                                 # 窓（dialog）では ない
        assert r["guide"] == "s1"                                   # ゲーム の 行き先 は 変えない
        assert r["gone"] is False                                   # ○ は 1.6秒 で 消える
    assert o["early10"]["at4"] is False and o["early10"]["at10"] is True
    assert o["noTouch"] is False


def test_rich_wrong_answer_shows_the_right_one_and_skip_is_counted_on_next_arrival():
    o = think(r"""
const b = bootThink({});
b.touch(); b.adv(10000); b.arrive('s9'); b.adv(3200);
const q = b.T.state().q, wrong = b.buttons().find(x => x.dataset.id !== q.answer);
wrong.click();
const r1 = { result: b.T.state().result, text: b.chip().children[2].textContent, right: b.buttons().filter(x => x.classList.contains('right')).map(x => x.dataset.id), counts: b.counts.slice() };
b.adv(2000);
// つぎ（ならべる）：答えない まま つぎの 名所 に 着く → think_skip
b.arrive('s8'); b.adv(3200);
const q2 = b.T.state().q;
b.arrive('s7'); b.adv(200);
console.log(JSON.stringify({ q, r1, q2kind: q2 && q2.kind, counts: b.counts, after: b.T.state().q }));
""")
    assert o["r1"]["result"] == "ng" and o["r1"]["text"].startswith("✗ こたえ：") and o["r1"]["right"] == [o["q"]["answer"]]
    assert o["r1"]["counts"] == ["think_show", "think_ng"]
    assert o["q2kind"] == "order"                                   # かわりばんこ：つぎ は ならべる
    assert o["counts"] == ["think_show", "think_ng", "think_show", "think_skip"]
    assert o["after"] is None


def test_puzzle_order_is_near_to_far_and_partial_taps_are_judged_step_by_step():
    o = think(r"""
const T = bootThink({}).T;
const R = 6371000, rad = Math.PI / 180, dist = (a, b) => 2 * R * Math.asin(Math.sqrt(Math.sin((b.lat - a.lat) * rad / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin((b.lng - a.lng) * rad / 2) ** 2));
const me = { lat: 35, lng: 137 }, res = { trials: [] };
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let n = 0; n < 200; n++) {
  const spots = Array.from({ length: 9 }, (_, i) => ({ id: 'p' + i, name: 'P' + i, lat: 35 + (rnd() - 0.5) * 0.04, lng: 137 + (rnd() - 0.5) * 0.05 }));
  const list = T.nearList(me, spots, { p0: 1 }, dist, 10);
  const q = T.makeOrder(list, rnd), p = T.makePair(list.slice(0, 8), rnd);
  if (!q || !p) { res.trials.push(null); continue; }
  const d = id => dist(me, spots.find(s => s.id === id));
  const ds = q.answer.map(d);
  res.trials.push({ ok: ds[0] * 1.3 <= ds[1] && ds[1] * 1.3 <= ds[2], shuffled: q.ids.join() !== q.answer.join(), same: [...q.ids].sort().join() === [...q.answer].sort().join(),
    pair: d(p.answer) * 1.5 <= d(p.ids.find(i => i !== p.answer)), visited: q.ids.includes('p0') || p.ids.includes('p0') });
}
const q = { kind: 'order', answer: ['a', 'b', 'c'] };
res.steps = [T.judge(q, [], 'a'), T.judge(q, ['a'], 'b'), T.judge(q, ['a', 'b'], 'c'), T.judge(q, [], 'b'), T.judge(q, ['a'], 'c')];
res.none = T.makeOrder([{ id: 'a', name: 'a', d: 100 }, { id: 'b', name: 'b', d: 110 }, { id: 'c', name: 'c', d: 120 }], rnd);   // 差が 小さい：出さない
res.nonePair = T.makePair([{ id: 'a', name: 'a', d: 100 }, { id: 'b', name: 'b', d: 120 }], rnd);
// 画面：正しい 順 に 押す → ○ と 🧠
const b = bootThink({}); b.touch(); b.adv(10000); b.arrive('s9'); b.adv(3200); b.buttons()[0].click(); b.adv(2000);
b.arrive('s8'); b.adv(3200);
const st = b.T.state();
for (const id of st.q.answer) b.buttons().find(x => x.dataset.id === id).click();
res.ui = { kind: st.q.kind, result: b.T.state().result, text: b.chip().children[2].textContent, nums: b.buttons().map(x => x.children[0].textContent), mem: b.T.state().mem, q: b.chip().children[0].textContent };
console.log(JSON.stringify(res));
""")
    trials = [t for t in o["trials"] if t]
    assert len(trials) >= 150
    for t in trials:
        assert t["ok"] and t["shuffled"] and t["same"] and t["pair"] and not t["visited"], t
    assert o["steps"] == ["next", "next", "ok", "ng", "ng"]
    assert o["none"] is None and o["nonePair"] is None
    ui = o["ui"]
    assert ui["kind"] == "order" and ui["q"] == "近い 順に 3つ タップ" and ui["result"] == "ok"
    assert ui["text"] == "○ せいかい！ 🧠 1" and sorted(ui["nums"]) == ["1", "2", "3"] and ui["mem"]["order"] == 1


def test_think_chip_is_non_blocking_and_avoids_the_demo_hand_dash_and_welcome_back():
    o = think(r"""
const res = {};
// 置き場：上の すみ が 手本の 指・時間の 札 で ふさがる → 下の すみ。どこも ふさがる → 出さない
const T = bootThink({}).T, map = { left: 0, top: 52, right: 390, bottom: 730 };
res.free = T.spotFor(map, 220, 90, [], 8).at;
res.keep = T.spotFor(map, 220, 90, [], 8, 'bl').at;   // いま の すみ が あいて いれば 動かさない
res.dodge = T.spotFor(map, 220, 90, [{ left: 150, top: 52, right: 390, bottom: 200 }, { left: 0, top: 52, right: 160, bottom: 160 }], 8).at;
res.none = T.spotFor(map, 220, 90, [{ left: 0, top: 0, right: 390, bottom: 844 }], 8);
res.tiny = T.spotFor({ left: 0, top: 52, right: 200, bottom: 120 }, 220, 90, [], 8);
const b = bootThink({ blockers: { '#tapDemo': [[250, 60, 300, 110]], '#dashChip': [[10, 60, 90, 86]], '#nsgBack': [[100, 560, 290, 600]] } });
b.touch(); b.adv(10000); b.arrive('s9'); b.adv(3200);
const c = b.chip();
res.at = b.T.state().at; res.tf = c.style.transform;
// ボタンの pointerdown は 地図の 指の 動き に しない（window の capture で 止める）。札の 外 は 止めない
let stopped = 0; const ev = t => ({ target: t, stopPropagation() { stopped++; } });
for (const f of b.wl.pointerdown || []) { f(ev(b.buttons()[0])); f(ev(b.body)); }
res.stopped = stopped;
// 窓が 開いた → かくす（答えて いなくても 止まらない）
const c2 = bootThink({ covered: true }); c2.touch(); c2.adv(10000); c2.arrive('s9'); c2.adv(4000); res.covered = !!(c2.chip() && !c2.chip().hidden);
// 保存が こわれて いる・使えない ときも 止まらない
const d = bootThink({ store: new Map([['okazaki-go:nsg_think', '{oops']]) }); d.touch(); d.adv(10000); d.arrive('s9'); d.adv(3200); res.broken = d.T.state().shown;
const e = bootThink({ ls: 'throw' }); e.touch(); e.adv(10000); e.arrive('s9'); e.adv(3200); res.throws = e.T.state().shown;
console.log(JSON.stringify(res));
""")
    assert o["keep"] == "bl"
    assert o["free"] == "tr" and o["dodge"] == "br" and o["none"] is None and o["tiny"] is None
    # 手本の 指（＋48px）・時間の 札（左上）で 上は ふさがる → 下 右（おかえり の 帯 は 下 中央 で、右 下の すみ は 空く ことを 確かめる）
    assert o["at"] in ("br", "bl")
    m = re.match(r"translate\((\d+)px,(\d+)px\)", o["tf"])
    x, y = int(m.group(1)), int(m.group(2))
    for r in ([250 - 48, 60 - 48, 300 + 48, 110 + 48], [10, 60, 90, 86], [100, 560, 290, 600]):
        assert x + 220 <= r[0] or x >= r[2] or y + 90 <= r[1] or y >= r[3], (x, y, r)
    assert y + 90 <= 730                                             # 下の 案内 に かからない
    assert o["stopped"] == 1
    assert o["covered"] is False
    assert o["broken"] is True and o["throws"] is True
    # ゲームの 関数 を 呼ばない・包まない（読む だけ）。窓・始まりの 画面 に なる もの を 作らない
    assert "W.requestAnimationFrame(follow)" in THINK   # 出て いる 間 は こま ごと に よけ直す
    assert not re.search(r"nishioGo\.\w+\s*=|G\.\w+\s*=|checkinSpot|moveTo\(|aria-modal|'dialog'", THINK.split("/* ===== 画面")[1])
    assert "innerHTML" not in THINK and "insertAdjacentHTML" not in THINK



def test_think_chip_is_invisible_in_any_frame_where_it_would_cover_the_demo_dash_back_header_or_sheet():
    o = think(r"""
const res = {};
const T = bootThink({}).T;
res.clash = [T.clash({ left: 0, top: 0, right: 10, bottom: 10 }, [{ left: 9, top: 9, right: 20, bottom: 20 }]),
             T.clash({ left: 0, top: 0, right: 10, bottom: 10 }, [{ left: 10, top: 0, right: 20, bottom: 10 }]), T.clash(null, [])];
res.never = T.NEVER;
const b = bootThink({ mo: true, blockers: {} });
b.touch(); b.adv(10000); b.arrive('s9'); b.adv(3200);
const c = b.chip();
c.getBoundingClientRect = () => { const m = /translate\((-?\d+)px,(-?\d+)px\)/.exec(c.style.transform) || [0, 0, 0]; const x = +m[1], y = +m[2]; return { left: x, top: y, right: x + 220, bottom: y + 90, width: 220, height: 90 }; };
res.shown0 = !c.hidden && c.style.visibility !== 'hidden';
const r = c.getBoundingClientRect();
const fire = t => { for (const m of b.mos) if (m.on && m.o.subtree) m.f([{ target: t }]); };
for (const sel of ['#tapDemo', '#dashChip', '#nsgBack', 'header.bar', '#sheet', '#gcGet.on']) {
  b.blockers[sel] = [[r.left + 5, r.top + 5, r.left + 40, r.top + 30]];   // ほか の もの が 札 の 上 に 出た（同じ こま、絵 を かく 前）
  fire({});
  res[sel] = c.style.visibility;
  delete b.blockers[sel]; fire({});
  res[sel + ':back'] = c.style.visibility;
}
// 札 の 中 の 変化 では 見なおさない（自分 で 自分 を 呼ばない）
b.blockers['#dashChip'] = [[r.left + 5, r.top + 5, r.left + 40, r.top + 30]];
fire(c); res.self = c.style.visibility;
console.log(JSON.stringify(res));
""")
    assert o["clash"] == [True, False, True]
    assert o["never"] == ["#tapDemo", "#dashChip", "#nsgBack", "header.bar", "#sheet", "#gcGet.on"]
    assert o["shown0"] is True
    for sel in o["never"]:
        assert o[sel] == "hidden", sel
        assert o[sel + ":back"] == "", sel
    assert o["self"] == ""
    # 置く とき は 先 に 見えなく して から 決める（出た しゅんかん に かからない）
    i = THINK.index("function place() {")
    body = THINK[i:THINK.index("\n  }", i)]
    assert body.index("visibility = 'hidden'") < body.index("el.hidden = false") < body.index("guard()")


# ===== はじく（pixel.js の riceFlick）=====
def _flick(script, arm="rich"):
    i = PIX.index("const RICE_FLICK_NEAR = ")
    src = PIX[i:PIX.index("function swipeBegin(e, second) {", i)]
    stub = """
const counts = [], window = { nsgStyle: %s };
const ROLL_MAX = 4.2; let driving = false, rollOn = true, stops = 0, inputs = 0, T = 1000;
const performance = { now: () => T };
const rp = { x: 100, y: 200, vx: 0, vy: 0 };
const tapS = { goal: null }, tapWalkStop = () => { stops++; tapS.goal = null; };
const G = { notePlayInput() { inputs++; } }, idleTouch = () => {};
const tileClient = (tx, ty) => ({ x: 195 + (tx + 0.5 - 100) * 16, y: 352 + (ty + 0.5 - 200) * 16 });
const swipeAt = (cx, cy) => ({ x: 100 + (cx - 195) / 16, y: 200 + (cy - 352) / 16, k: 1 / 16 });
const flick = (x0, y0, x1, y1, ms, more) => { const d = Object.assign({ id: 1, x: x0, y: y0, ex: x1, ey: y1, key: '', second: false, t: T }, more || {}); T += ms; return riceFlick(d, { clientX: x1, clientY: y1 }); };
""" % ("null" if arm is None else "{ rich: %s, simple: %s, count: ev => { counts.push(ev); return true; } }" % ("true" if arm == "rich" else "false", "true" if arm == "simple" else "false"))
    r = subprocess.run(["node", "-e", stub + src + script], capture_output=True, text=True, timeout=30)
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout)


def test_flick_on_the_rice_pushes_it_in_the_flick_direction_in_rich_only():
    script = """
const out = {};
const go = (name, ...a) => { rp.vx = 0; rp.vy = 0; const ok = flick(...a); out[name] = { ok, vx: +rp.vx.toFixed(3), vy: +rp.vy.toFixed(3) }; };
go('right', 195, 352, 295, 352, 150);
go('up', 197, 350, 197, 250, 120);
go('diag', 195, 352, 255, 412, 150);
go('slow', 195, 352, 295, 352, 600);          // ゆっくり：なぞり（今 の まま）
go('short', 195, 352, 205, 352, 80);          // 短い：タップ（今 の まま）
go('far', 300, 352, 400, 352, 150);           // お米 の 上 から で ない
go('walked', 195, 352, 295, 352, 150, { key: '3,4' });   // なぞりで もう 歩きだした 指
go('second', 195, 352, 295, 352, 150, { second: true });
tapS.goal = { x: 1 }; go('stopWalk', 195, 352, 295, 352, 150); out.stops = stops;
rp.vx = 4; rp.vy = 0; flick(195, 352, 295, 352, 100); out.cap = +Math.hypot(rp.vx, rp.vy).toFixed(3);
out.counts = counts; out.inputs = inputs;
out.vec = riceFlickVec(100, 0, 100);
console.log(JSON.stringify(out));"""
    r = _flick(script)
    assert r["right"]["ok"] and r["right"]["vx"] > 1.5 and r["right"]["vy"] == 0
    assert r["up"]["ok"] and r["up"]["vy"] < -1.5 and r["up"]["vx"] == 0
    assert r["diag"]["ok"] and abs(r["diag"]["vx"] - r["diag"]["vy"]) < 1e-3 and r["diag"]["vx"] > 1
    for k in ("slow", "short", "far", "walked", "second"):
        assert r[k] == {"ok": False, "vx": 0, "vy": 0}, k
    assert r["stopWalk"]["ok"] and r["stops"] == 1                # 歩いて いた ら 止めて はじく
    assert r["cap"] <= 4.2 + 1e-9                                   # いちばん 速い 速さ は 今 の まま
    assert r["counts"].count("gesture_flick") == 5 and r["inputs"] == 5
    for arm in ("simple", None):
        s = _flick("rp.vx = 0; const ok = flick(195, 352, 295, 352, 150); console.log(JSON.stringify({ ok, vx: rp.vx, counts }));", arm)
        assert s == {"ok": False, "vx": 0, "counts": []}, arm      # simple・組 なし：はじかない（今 の なぞり の まま）


def test_tap_and_tilt_paths_are_unchanged_in_both_arms():
    for src in (PIX, MINPIX):
        up = src[src.index("cv.addEventListener('pointerup', e => {\n  const d = swipeS.down;"):]
        up = up[:up.index("}, { passive: true });")]
        tap = up.index("if (!d.key && Math.hypot(e.clientX - d.x, e.clientY - d.y) < SWIPE_MIN) {")
        fl = up.index("riceFlick(d, e)")
        assert tap < fl                                              # タップ（動かない 指）は はじき より 先 に 決まる：今 の まま
        assert "if (holdRollEnd()" in up[:fl] or "holdRollEnd === 'function' && holdRollEnd()" in up[:fl]
        assert "dispatchEvent" not in src[src.index("function riceFlick("):src.index("function swipeBegin(")]   # click を 作らない（傾きの 許可 は click で だけ）
    # 西尾 の 運営者 の 決まり（傾き・最初の 本当の タップ で 許可・1回の タップ で 2回 聞かない・手本・止まって いる 間 の 手本）
    assert "document.addEventListener('click', tiltFirstTouch, { capture: true, passive: true });" in PIX
    assert "if (tiltAsk.ev === event || performance.now() - (tiltAsk.at || -1e9) < 250) return;" in PIX
    assert "if ((tiltG.asked && !tiltG.retry) || !tiltBtnWanted()) return;" in PIX
    assert "const DEMO_IDLE_MS = 2000;" in PIX
    # style は 西尾 でも 組 だけ。始まりの 画面・着いた ときの カード に なる もの は 足さない
    html = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
    body = html[html.index("<body>"):]
    sync = re.findall(r'<script src="([^"]+)"(?![^>]*\b(?:async|defer)\b)[^>]*></script>', body)
    assert sync[:2] == ["nishio-go/ab.js", "nishio-go/ab-style.js"]
    assert int(re.search(r"var BOOT_N = (\d+)", html).group(1)) == len(sync)
    assert '<script defer src="nishio-go/style-think.js"></script>' in html
    style = (ROOT / "nishio-go" / "ab-style.js").read_text(encoding="utf-8")
    for w in ("createElement", "innerHTML", "showReward(", 'id="intro"', "requestPermission", "tiltG"):
        assert w not in style, w
    for city in ("okazaki", "anjo", "hekinan"):
        h = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
        defer = re.findall(r'<script defer src="([^"]+)"', h)
        assert defer[:3] == ["nishio-go/ab.js", "nishio-go/city-load.js", "nishio-go/ab-style.js"], city
        for later in ("nishio-go/min/pixel.js", "nishio-go/gotouchi-cards.js", "nishio-go/city-dash.js", "nishio-go/city-back.js", "nishio-go/style-think.js"):
            assert defer.index("nishio-go/ab-style.js") < defer.index(later), (city, later)


def test_payload_has_only_the_agreed_fields_with_style_and_no_names_or_coords():
    o = node(STYLE_BOOT + r"""
const b = bootAB({ style: true, search: '?ab=style:rich', r: 0.1 });
b.fire('pointerdown', { isTrusted: true });
for (const ev of ['think_show', 'think_ok', 'think_ng', 'think_skip', 'gesture_flick', 'gesture_hold']) b.window.nsgStyle.count(ev);
for (let i = 0; i < 30; i++) b.window.nsgStyle.count('gesture_flick');
const bad = b.window.nsgStyle.count('岡崎城 34.95,137.16');
b.wfire('pagehide');
console.log(JSON.stringify({ items: b.items(), bad, ga: b.ga }));
""")
    items = o["items"]
    evs = [i["ev"] for i in items]
    assert evs[:2] == ["ab_expose", "first_move"]
    for ev in ("think_show", "think_ok", "think_ng", "think_skip", "gesture_hold"):
        assert evs.count(ev) == 1, ev
    assert evs.count("gesture_flick") == 20                          # 1回の 開きで 20 まで
    assert o["bad"] is False
    for i in items:
        assert set(i) == {"ed", "sid", "ev", "ms", "arms"}
        assert i["arms"] == {"rice": "heavy", "hedge": "firm", "style": "rich", "xl": "on", "cheer": "off"}   # style が 入る・dash は 入らない（style で 決まる）。fold_label は 店主 2026-12-17「そろえてから 入れる」で おわり（20b74271）
        text = json.dumps(i, ensure_ascii=False)
        assert not re.search(r"\d+\.\d{3,}", text) and not re.search(r"[\u3040-\u30ff\u4e00-\u9fff]", text)   # 座標・名前（日本語）は 無い
    # 送る 名前 は 決まった もの だけ（style-think.js・pixel.js からの 数え）
    assert set(re.findall(r"count\('([a-z_]+)'\)", THINK)) == {"think_ok", "think_ng", "think_skip", "think_show"}
    assert set(re.findall(r"nsgStyle\.count\('([a-z_]+)'\)|S\.count\('([a-z_]+)'\)", PIX)) <= {("gesture_hold", ""), ("", "gesture_flick")}
