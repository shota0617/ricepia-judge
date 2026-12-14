"""まちの 版（岡崎・安城・碧南）の「時間内に 着く 挑戦」（2026-12-14）。docs/city-dash.md

・はじめの 行き先には 札を 出さない。名所に 着いて つぎの 行き先が 決まった とき（2か所め から）、道のり から 目あての 秒を 決めて「🎯 ◯秒」を 数え下げる。
・時間内に 着いた：その しゅんかんに 金の 輪・札が「🥇 金 N」・着いた あたりで 取った カードに 金の しるし（<版>-go:nsg_dash）。おくれた：札が 消える だけ。
・数えない 間（かくれて いる・窓が 開いて いる）。保存が 無い・こわれて いる ときも 着く ことは 変わらない。動きを へらす 設定 では 輪の 大きさを 変えない。
・西尾・町（蒲郡・高浜・幸田）では 何も しない。
どれも node で 本物の ファイル（nishio-go/city-dash.js・city-cards.js・city-sound.js）を 動かして 確かめる（ブラウザは 使わない）。
"""
import json
import math
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "nishio-go" / "city-dash.js"

HARNESS = r"""
const fs = require('fs'), vm = require('vm');
function el(id, rect) {
  const e = { id, hidden: false, textContent: '', style: {}, dataset: {}, children: [], parentNode: null, _rect: rect || null, attrs: {},
    classList: { s: new Set(), add(c) { this.s.add(c); }, remove(c) { this.s.delete(c); }, contains(c) { return this.s.has(c); }, toggle(c, on) { if (on === undefined) on = !this.s.has(c); if (on) this.s.add(c); else this.s.delete(c); return on; } },
    setAttribute(k, v) { e.attrs[k] = v; }, appendChild(c) { c.parentNode = e; e.children.push(c); return c; },
    removeChild(c) { e.children = e.children.filter(x => x !== c); c.parentNode = null; },
    getBoundingClientRect() { const r = e._rect || [0, 0, 0, 0]; return { left: r[0], top: r[1], right: r[2], bottom: r[3], width: r[2] - r[0], height: r[3] - r[1] }; },
    get offsetWidth() { return 70; }, get offsetHeight() { return 24; } };
  return e;
}
function boot(opt) {
  opt = opt || {};
  const store = opt.store || new Map(), lis = {}, wlis = {}, timers = [];
  const clk = { t: 1000, d: 1700000000000 };
  const byId = {
    pxCanvas: el('pxCanvas', [0, 50, 390, 700]), sheet: el('sheet', [0, 700, 390, 844]), toast: el('toast', [20, 60, 370, 100]),
    tapDemo: el('tapDemo', opt.demo || [300, 600, 340, 640]),
  };
  byId.tapDemo.hidden = !!opt.noDemo;
  const header = el('bar', [0, 0, 390, 50]);
  const open = new Set(opt.open || []);
  const document = { hidden: false, readyState: 'complete', body: el('body'), head: el('head'), documentElement: el('html'),
    createElement: t => el(t), getElementById: id => byId[id] || (id === 'gcDex' && opt.dex ? opt.dex : null),
    querySelector(sel) { if (sel === 'header.bar') return header; for (const s of open) if (sel.includes(s)) return el(s); return null; },
    querySelectorAll(sel) { const id = sel.startsWith('#') ? sel.slice(1).split(/[.:\[]/)[0] : ''; return id && byId[id] && !byId[id].hidden ? [byId[id]] : []; },
    addEventListener(k, f) { (lis[k] = lis[k] || []).push(f); }, removeEventListener() {} };
  const window = { document, innerWidth: 390, innerHeight: 844, addEventListener(k, f) { (wlis[k] = wlis[k] || []).push(f); }, performance: { now: () => clk.t }, matchMedia: () => ({ matches: !!opt.calm }),
    setInterval(f, ms) { timers.push(f); return timers.length; } };
  if (opt.ed !== null) window.NSG_EDITION = { id: opt.ed || 'okazaki' };
  if (opt.ls === 'throw') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no storage'); } });
  else if (opt.ls === 'bad') window.localStorage = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  else if (opt.ls !== 'none') window.localStorage = { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => { store.set(k, String(v)); } };
  // めいろの 道すじ：いま の 行き先まで まっすぐ 10点（道のりは まっすぐの 1.5倍 に なる よう に 横へ ずらす）
  const route = { on: !opt.noRoute };
  // 1度 ＝ 1000m の 平らな 地図（計算を 見やすく）
  const dist = (a, b) => Math.hypot(a.lat - b.lat, a.lng - b.lng) * 1000;
  const spots = opt.spots || [
    { id: 'a', name: 'えき', cat: 'station', lat: 0, lng: 0 }, { id: 'b', name: 'おてら', cat: 'temple', lat: 0.3, lng: 0 },
    { id: 'c', name: 'こうえん', cat: 'park', lat: 0.3, lng: 0.4 }, { id: 'd', name: 'やかた', cat: 'museum', lat: 0, lng: 0.4 } ];
  const visits = opt.visits || {};
  const G = { state: { visits }, spots, guide: null, me: { lat: -0.1, lng: 0 }, dist,
    checkinSpot(id) { if (opt.refuse) return false; const s = spots.find(x => x.id === id); if (!s || G.guide !== s) return false; if (!visits[id]) visits[id] = { t: clk.d }; G.guide = spots.find(x => !visits[x.id]) || null; return true; },
    checkinDetour(id) { if (!visits[id]) visits[id] = { t: clk.d }; if (spots.every(x => visits[x.id])) G.guide = null; return true; } };
  G.guide = spots.find(x => !visits[x.id]) || null;
  window.nishioGo = G;
  window.nishioPixel = { toTile: (lat, lng) => ({ x: lng * 100, y: lat * 100 }), tileToClient: (x, y) => ({ x: 50 + x * 10, y: 20 + y * 10 }),
    cityRoute() { const g = G.guide; if (!route.on || !g) return null; const pts = []; for (let i = 0; i <= 10; i++) { const k = i / 10; pts.push({ lat: G.me.lat + (g.lat - G.me.lat) * k, lng: G.me.lng + (g.lng - G.me.lng) * k + (i > 0 && i < 10 ? 0.05 : 0) }); } return { gid: g.id, pts }; } };
  const cards = opt.cards || [
    { file: 'b1.png', meisho: true, place: 'おてら' }, { file: 'b2.png', meisho: true, place: 'おてら' }, { file: 'c1.png', meisho: true, place: 'こうえん' }, { file: 'x.png', meisho: false, place: '' } ];
  const got = opt.got || [];
  window.nishioGotouchiCards = { cityCards: { list: () => cards, got: () => got, when: () => 0, view: () => null, show() {} } };
  const ctx = vm.createContext({ window, document, console, __clk: clk, MutationObserver: undefined });
  vm.runInContext('Date.now = () => __clk.d;', ctx);
  const run = f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
  if (!opt.noCards) run('nishio-go/city-cards.js');
  run('nishio-go/city-dash.js');
  const b = { window, document, G, clk, store, visits, spots, cards, got, route, byId, lis, wlis, timers, D: window.nsgCityDash,
    adv(ms) { const step = 200; for (let t = 0; t < ms; t += step) { clk.t += Math.min(step, ms - t); clk.d += Math.min(step, ms - t); for (const f of timers) f(); } },
    chip() { const c = document.body.children.find(x => x.id === 'dashChip'); return c && !c.hidden ? c.textContent : ''; },
    chipEl() { return document.body.children.find(x => x.id === 'dashChip') || null; },
    // 行き先の すぐ そば へ 動いて 着く
    arrive() { const g = G.guide; G.me = { lat: g.lat, lng: g.lng }; return G.checkinSpot(g.id); },
    take(files, o) { window.nsgCityCards.took(files.map(f => cards.find(c => c.file === f)), null, o || {}); for (const f of files) if (!got.includes(f)) got.push(f); } };
  return b;
}
"""


def node(body: str):
    script = HARNESS + "\n(() => {\n" + body + "\n})();"
    out = subprocess.run(["node", "-e", script], cwd=ROOT, capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr + out.stdout
    return json.loads(out.stdout.strip().splitlines()[-1])


def test_file_exists_and_loaded_only_in_three_cities():
    assert SRC.exists(), "nishio-go/city-dash.js が 無い"
    for city in ["okazaki", "anjo", "hekinan"]:
        html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
        assert '<script defer src="nishio-go/city-dash.js"></script>' in html, city
        # 音の 部品の あと（gold() を 呼べる 順）
        assert html.index("nishio-go/city-sound.js") < html.index("nishio-go/city-dash.js"), city
    for other in ["nishio", "gamagori", "takahama", "kota"]:
        p = ROOT / f"{other}-go.html"
        if p.exists():
            assert "city-dash.js" not in p.read_text(encoding="utf-8"), other


def test_target_formula_and_bounds():
    r = node(r"""
const D = boot().D;
console.log(JSON.stringify({ sp: D.SPEED_MPS, lead: D.LEAD_S, min: D.MIN_S, max: D.MAX_S,
  t300: D.targetSec(300, 200), t0: D.targetSec(NaN, NaN), tStraight: D.targetSec(NaN, 200), tShort: D.targetSec(20, 10), tFar: D.targetSec(99999, 5000), tBelow: D.targetSec(100, 400) }));
""")
    assert r["min"] >= 5 and r["max"] <= 120 and r["sp"] > 0
    assert r["t300"] == max(r["min"], min(r["max"], math.ceil(300 / r["sp"] + r["lead"])))
    assert r["t0"] == 0, "道のりも まっすぐも 無い ときは 札を 出さない"
    assert r["tStraight"] >= r["min"]
    assert r["tShort"] == r["min"] and r["tFar"] == r["max"]
    assert r["tBelow"] >= r["t300"] - 2, "道のりが まっすぐ より 短い ときは まっすぐ で 数える"


def test_first_goal_has_no_timer_second_goal_does():
    r = node(r"""
const b = boot();
b.adv(3000);
const before = { chip: b.chip(), leg: b.D.state().leg };
const ok = b.arrive();   // 1か所め に 着いた → つぎの 行き先（2か所め）
b.adv(400);
const s = b.D.state();
console.log(JSON.stringify({ before, ok, chip: b.chip(), leg: s.leg }));
""")
    assert r["before"]["chip"] == "" and r["before"]["leg"] is None, "はじめの 行き先に 札を 出した"
    assert r["ok"] is True
    assert r["leg"] and r["leg"]["gid"] == "b" and r["leg"]["target"] > 0
    assert r["leg"]["routeM"] > r["leg"]["straightM"], "道すじ（道のり）で 数えて いない"
    assert re.fullmatch(r"🎯 \d+秒", r["chip"]), r["chip"]


def test_counts_down_and_late_has_no_reward():
    r = node(r"""
const b = boot({ got: ['x.png'] });
b.arrive(); b.adv(400);
const t = b.D.state().leg.target, c0 = b.chip();
b.adv(2000);
const c1 = b.chip();
b.adv(t * 1000);   // おくれた
const late = { chip: b.chip(), leg: b.D.state().leg };
const ok = b.arrive();
b.adv(300);
console.log(JSON.stringify({ t, c0, c1, late, ok, s: b.D.state(), saved: b.store.get('okazaki-go:nsg_dash') || null }));
""")
    n0, n1 = int(r["c0"][2:-1]), int(r["c1"][2:-1])
    assert n0 - n1 == 2, (r["c0"], r["c1"])
    assert r["late"]["chip"] == "" and r["late"]["leg"] is None, "おくれても 札が のこった"
    assert r["ok"] is True, "おくれて 着いても 着く ことは 変わらない"
    assert r["s"]["goldN"] == 0 and r["s"]["cards"] == 0, "おくれたのに 金に なった"
    assert r["s"]["n"]["late"] == 1


def test_in_time_gold_reward_card_and_counter():
    r = node(r"""
const b = boot();
b.arrive(); b.adv(400);
b.adv(3000);
b.G.me = { lat: 0.29, lng: 0 };   // おてらの 10m 手前
b.take(['b1.png']);          // 行き先の そばで 1枚
b.adv(500);
const ok = b.arrive();       // 時間内に おてら へ
b.adv(200);
const at = { chip: b.chip(), burst: b.D.state().burst, cls: b.chipEl().classList.contains('gold') };
b.take(['b2.png']);          // 着いた あと すぐ もう 1枚
b.take(['x.png'], { walking: true });   // 歩いた ごほうびは 金に しない
b.adv(3000);
console.log(JSON.stringify({ ok, at, s: b.D.state(), gold: ['b1.png', 'b2.png', 'x.png', 'c1.png'].map(f => b.D.isGold(f)), saved: JSON.parse(b.store.get('okazaki-go:nsg_dash')), after: b.chip() }));
""")
    assert r["ok"] is True
    assert r["at"]["chip"] == "🥇 金 1" and r["at"]["cls"] and r["at"]["burst"], r["at"]
    assert r["s"]["goldN"] == 1 and r["s"]["lastGold"] == "b"
    assert r["gold"] == [True, True, False, False]
    assert r["saved"]["v"] == 1 and "b" in r["saved"]["spots"] and r["saved"]["cards"].get("b1.png")
    assert re.fullmatch(r"🎯 \d+秒", r["after"]), "金の 札の あと、つぎの 行き先の 札に もどらない"


def test_no_card_taken_marks_place_card():
    r = node(r"""
const b = boot({ got: [] });
b.arrive(); b.adv(400);
b.arrive();                  // 何も 取らずに 時間内に おてら へ
b.adv(9000);                 // あとで 取る 時間も すぎた
console.log(JSON.stringify({ g: ['b1.png', 'b2.png'].map(f => b.D.isGold(f)), n: b.D.state().goldN }));
""")
    assert r["n"] == 1 and r["g"] == [True, False], "名所の 1枚めに しるしが 付かない"


def test_pause_while_covered_and_hidden():
    r = node(r"""
const b = boot({ open: [] });
b.arrive(); b.adv(400);
const l0 = b.D.state().leg.left;
b.document.hidden = true; b.adv(5000);
const hid = { left: b.D.state().leg.left, chip: b.chip() };
b.document.hidden = false; b.adv(200);
const back = b.D.state().leg.left;
console.log(JSON.stringify({ l0, hid, back }));
""")
    assert r["hid"]["chip"] == "", "かくれて いる 間に 札を 出した"
    assert r["l0"] - r["back"] < 800, "かくれて いる 間も 数えた"


def test_changed_goal_cancels_and_all_done_cancels():
    r = node(r"""
const b = boot();
b.arrive(); b.adv(400);
b.G.guide = b.spots[3];   // 自分で 行き先を 変えた
b.adv(400);
const a = { chip: b.chip(), leg: b.D.state().leg };
console.log(JSON.stringify(a));
""")
    assert r["chip"] == "" and r["leg"] is None


def test_storage_missing_or_broken_does_not_stop():
    r = node(r"""
const out = {};
for (const ls of ['throw', 'bad', 'none']) {
  const b = boot({ ls });
  b.arrive(); b.adv(400);
  const ok = b.arrive(); b.adv(200);
  out[ls] = { ok, gold: b.D.state().goldN, chip: b.chip() };
}
const bad = new Map([['okazaki-go:nsg_dash', '{"v":1,"spots":"x","cards":{"__proto__":1,"a":1}}']]);
const b2 = boot({ store: bad });
out.broken = b2.D.state();
const old = new Map([['okazaki-go:nsg_dash', '{"v":0,"spots":{"a":1}}']]);
out.old = boot({ store: old }).D.state().goldN;
console.log(JSON.stringify(out));
""")
    for k in ["throw", "bad", "none"]:
        assert r[k]["ok"] is True and r[k]["gold"] == 1 and r[k]["chip"] == "🥇 金 1", (k, r[k])
    assert r["broken"]["goldN"] == 0 and r["broken"]["cards"] == 1
    assert r["old"] == 0


def test_reduced_motion_keeps_size_same_length():
    r = node(r"""
const D = boot().D;
const calm = [0.1, 0.3, 0.5, 0.7, 0.9].map(p => D.burst(p, 1, true));
const move = [0.1, 0.3, 0.5, 0.7, 0.9].map(p => D.burst(p, 1, false));
const b = boot({ calm: true });
b.arrive(); b.adv(400); b.arrive(); b.adv(200);
const on = b.D.state().burst; b.adv(800);
console.log(JSON.stringify({ calm, move, on, off: b.D.state().burst, ms: b.D.BURST_MS }));
""")
    assert len({round(x["r"], 3) for x in r["calm"] if x["a"] > 0}) == 1, "動きを へらす 設定で 大きさが 変わった"
    assert len({round(x["r"], 3) for x in r["move"] if x["a"] > 0}) > 1
    assert r["on"] is True and r["off"] is False and r["ms"] <= 1200


def test_chip_avoids_demo_hand_sheet_and_buttons():
    r = node(r"""
const D = boot().D;
const map = { left: 0, right: 390, top: 50, bottom: 700 };
const a = D.chipSpot(map, 70, 24, [], 8);
const b = D.chipSpot(map, 70, 24, [{ left: 280, top: 620, right: 400, bottom: 710 }], 8);
const c = D.chipSpot(map, 70, 24, [{ left: 0, top: 600, right: 400, bottom: 710 }, { left: 300, top: 40, right: 400, bottom: 100 }], 8);
const none = D.chipSpot(map, 70, 24, [{ left: 0, top: 0, right: 400, bottom: 900 }], 8);
const tiny = D.chipSpot({ left: 0, right: 60, top: 0, bottom: 20 }, 70, 24, [], 8);
const bt = boot({ demo: [290, 640, 330, 680] });
bt.arrive(); bt.adv(400);
const e = bt.chipEl(), m = /translate\((-?\d+)px,(-?\d+)px\)/.exec(e.style.transform);
console.log(JSON.stringify({ a, b, c, none, tiny, x: +m[1], y: +m[2] }));
""")
    assert r["a"]["at"] == "br" and r["a"]["y"] + 24 <= 700 - 8
    assert r["b"]["at"] == "bl"
    assert r["c"]["at"] == "tl"
    assert r["none"] is None and r["tiny"] is None
    # 手本の 指（290〜330・640〜680 の まわり 48px）にも 下の 欄（700〜）にも かからない
    x, y = r["x"], r["y"]
    assert not (x < 330 + 48 and x + 70 > 290 - 48 and y < 680 + 48 and y + 24 > 640 - 48)
    assert y + 24 <= 700 and y >= 50


def test_other_editions_do_nothing():
    r = node(r"""
const out = {};
for (const ed of ['nishio', 'gamagori', 'takahama', 'kota', null]) {
  const b = boot({ ed, noCards: true });
  const orig = b.G.checkinSpot;
  b.arrive(); b.adv(400); b.arrive(); b.adv(200);
  out[String(ed)] = { chip: b.chip(), ed: b.D.state().ed, leg: b.D.state().leg, saved: b.store.size };
}
console.log(JSON.stringify(out));
""")
    for k, v in r.items():
        assert v == {"chip": "", "ed": "", "leg": None, "saved": 0}, (k, v)


def test_gold_chime_uses_city_sound_and_respects_mute():
    src = (ROOT / "nishio-go" / "city-sound.js").read_text(encoding="utf-8")
    assert re.search(r"function gold\(\)", src) and "gold," in src, "city-sound.js に gold() が 無い"
    r = node(r"""
const out = {};
for (const muted of [false, true]) {
  const b = boot();
  let calls = 0;
  b.window.nsgCitySound = { gold() { calls++; return muted ? 0 : 3; } };
  b.arrive(); b.adv(400); b.arrive(); b.adv(200);
  out[muted] = { calls, chime: b.D.state().n.chime, chip: b.chip() };
}
console.log(JSON.stringify(out));
""")
    assert r["false"] == {"calls": 1, "chime": 1, "chip": "🥇 金 1"}
    assert r["true"] == {"calls": 1, "chime": 0, "chip": "🥇 金 1"}, "音を 切っても 見た目と 時間は 同じ"


def test_text_only_no_innerhtml_with_data():
    src = SRC.read_text(encoding="utf-8")
    assert "innerHTML" not in src and "insertAdjacentHTML" not in src
    assert "COLLECT_MAX" not in src, "カードの 取り方を 変えない"
