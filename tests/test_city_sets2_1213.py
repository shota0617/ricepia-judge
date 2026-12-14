"""まちの 版（岡崎・安城・碧南）の セットめぐりの 足し（2026-12-13）。docs/city-sets2.md

・「地図の はし めぐり」：名所の 表の 緯度・経度 だけ から その場で 作る セット（北・東・南・西）。ふつうの セットと 同じ に 動く。
・下の 案内の 右の 小さな 進み（行き先が 入って いる まだの セット 1つ だけ・3か所 めぐって から・入らない ときは 出さない）。
・「つづけて 3つ」の 知らせ（その 回に 1回・着いた 知らせに かぶせない）。
・ぜんぶの セットが そろったら 👑（めぐり帳の 見出し だけ。知らせの 字は 変えない）。
・そろった ときの 短い 音（🔇・さわる 前・かくれて いる 間は 鳴らさない。音の 出口は エンジンの ものを 借りる だけ）。
どれも node で 本物の ファイルを 動かして 確かめる（ブラウザは 使わない）。直す 前の ファイルでは 落ちる。
"""
import json
import re
from pathlib import Path

import pytest

from test_city_sets_1213 import CITIES, GAME, OTHERS, PURE, node
from test_city_guide_1213 import game as guide_game

ROOT = Path(__file__).resolve().parents[1]

_A = "  const window = { innerHeight: 844 };\n"
_B = "  if (mode !== 'nomodule') vm.runInContext(fs.readFileSync('nishio-go/city-sets.js', 'utf8'), ctx);\n"
assert GAME.count(_A) == 1 and GAME.count(_B) == 1
# 同じ 土台に、その 回（タブ）の 保存・音の 出口の まね・city-sets2.js を 足す
GAME2 = GAME.replace(_A, _A + "  if (typeof globalThis.PRE === 'function') globalThis.PRE(window, document, mode);\n").replace(
    _B, _B + "  if (mode !== 'nomodule' && !globalThis.NO_SETS2 && fs.existsSync('nishio-go/city-sets2.js')) vm.runInContext(fs.readFileSync('nishio-go/city-sets2.js', 'utf8'), ctx);\n")

PRELUDE = r"""
  // その 回の 保存（開き直しても 同じ 入れ物）と、音の 出口の まね（作った 音を 数える）
  const sess = new Map(); let SESS = 'ok';
  const audio = { asked: 0, osc: [], resumed: 0 };
  globalThis.PRE = (window, document) => {
    document.removeEventListener = (k, f) => { document.lis[k] = (document.lis[k] || []).filter(x => x !== f); };
    if (SESS === 'throw') Object.defineProperty(window, 'sessionStorage', { get() { throw new Error('no session storage'); } });
    else if (SESS === 'bad') window.sessionStorage = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
    else if (SESS !== 'none') window.sessionStorage = { getItem: k => (sess.has(k) ? sess.get(k) : null), setItem: (k, v) => sess.set(k, String(v)) };
    const ac = { state: 'running', currentTime: 10, destination: {}, resume() { audio.resumed++; },
      createOscillator() { const o = { type: '', frequency: { setValueAtTime(f, t) { o.f = f; o.at = t; } }, connect() {}, start(t) { o.t0 = t; }, stop(t) { o.t1 = t; } }; audio.osc.push(o); return o; },
      createGain() { return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; } };
    window.nishioPixel = { soundContext() { audio.asked++; return ac; } };
  };
  const touch = b => { for (const f of (b.document.lis.pointerdown || []).slice()) f({ type: 'pointerdown' }); };
  // 名所：まん中（はじまりの 北）と、北・東・南・西の はし
  const DIAMOND = [{ id: 'm', name: 'まんなか', lat: 1.005, lng: 1 }, { id: 'n', name: 'きた', lat: 1.010, lng: 1 }, { id: 'e', name: 'ひがし', lat: 1.004, lng: 1.006 },
    { id: 's', name: 'みなみ', lat: 1.002, lng: 1 }, { id: 'w', name: 'にし', lat: 1.004, lng: 0.994 }];
"""


def game2(city, lines, scenario, mode="ok"):
    return node(GAME2.replace("SCENARIO", PRELUDE + scenario), city, lines, mode)


def extremes(city):
    """Python で 数えた 北・東・南・西（1つに 決まらない ときは None）。"""
    spots = json.loads((ROOT / f"{city}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]
    out = []
    for f in (lambda s: s["lat"], lambda s: s["lng"], lambda s: -s["lat"], lambda s: -s["lng"]):
        best = max(f(s) for s in spots)
        hit = [s["id"] for s in spots if f(s) == best]
        out.append(hit[0] if len(hit) == 1 else None)
    return out


# ---- A：地図の はし めぐり ----
@pytest.mark.parametrize("city,_", CITIES)
def test_edge_set_is_the_four_extreme_spots_of_the_real_table(city, _):
    r = node(PURE + f"""
const data = JSON.parse(fs.readFileSync('{city}-go/spots.json', 'utf8')), sets = JSON.parse(fs.readFileSync('{city}-go/sets.json', 'utf8'));
const game = data.spots.map(s => ({{ ...s, id: 'f-' + s.id }}));
const e = S.edges(game), all = S.build(sets, game);
console.log(JSON.stringify({{ e: e && {{ id: e.id, name: e.name, ids: e.members.map(m => m.id) }}, n: all.length, json: S.clean(sets, game).length, last: all[all.length - 1].id,
  inJson: sets.sets.some(x => x.id === S.EDGE_ID || /はし/.test(x.name)) }}));
""")
    want = extremes(city)
    assert not r["inJson"]                                   # 表（sets.json）には 書かない
    assert None not in want
    uniq = list(dict.fromkeys(want))                         # 北・東・南・西の 順。同じ 名所は 1回 だけ
    assert len(uniq) >= 3
    assert r["e"] == {"id": "auto-edges", "name": "地図の はし めぐり", "ids": ["f-" + x for x in uniq]}
    assert r["n"] == r["json"] + 1 and r["last"] == "auto-edges"


def test_anjo_has_four_edges_and_okazaki_hekinan_three():
    r = node(PURE + """
const out = {};
for (const c of ['okazaki', 'anjo', 'hekinan']) out[c] = S.edges(JSON.parse(fs.readFileSync(c + '-go/spots.json', 'utf8')).spots).members.map(m => m.name);
console.log(JSON.stringify(out));
""")
    assert len(set(extremes("anjo"))) == 4 and len(set(extremes("okazaki"))) == 3 and len(set(extremes("hekinan"))) == 3
    assert r["okazaki"] == ["滝山寺", "藤川宿", "まるや八丁味噌"]                       # 東と 南が 同じ 藤川宿
    assert r["anjo"] == ["不乗森神社", "西心寺", "本證寺", "丈山苑"]
    assert len(r["hekinan"]) == 3 and r["hekinan"][1] == "応仁寺"                       # 南と 西が 同じ あおいパーク


def test_edge_set_is_not_made_from_ties_duplicates_or_too_few_spots():
    r = node(PURE + r"""
const P = (id, lat, lng) => ({ id, name: 'な' + id, lat, lng });
const dia = [P('m', 5, 5), P('n', 9, 5), P('e', 5, 9), P('s', 1, 5), P('w', 5, 1)];
const out = {};
out.ok = S.edges(dia).members.map(m => m.id);
out.order = S.edges(dia.slice().reverse()).members.map(m => m.id);
out.corner = S.edges([P('m', 5, 5), P('ne', 9, 9), P('s', 1, 5), P('w', 5, 1)]).members.map(m => m.id);   // 北と 東が 同じ 名所：3か所
out.sw = S.edges([P('n', 9, 5), P('e', 5, 9), P('m', 5, 5), P('sw', 1, 1)]).members.map(m => m.id);
out.two = S.edges([P('ne', 9, 9), P('m', 5, 5), P('m2', 6, 6), P('sw', 1, 1)]);                        // べつの 名所が 2か所 だけ
out.tie = S.edges([P('n1', 9, 4), P('n2', 9, 6), P('e', 5, 9), P('s', 1, 5), P('w', 5, 1)]);      // いちばん 北が 2つ
out.few = S.edges(dia.slice(1, 4));
out.line = S.edges([P('a', 1, 1), P('b', 2, 1), P('c', 3, 1), P('d', 4, 1)]);                     // たてに 1列（東西が 決まらない）
out.junk = [S.edges(null), S.edges('x'), S.edges([null, 7, { id: 'a' }, { id: 'b', lat: 'x', lng: 1 }])];
out.skipBad = S.edges(dia.concat([{ id: 'far', name: 'x', lat: NaN, lng: 99 }, { id: 'inf', name: 'x', lat: 99, lng: Infinity }, null, P('n', 99, 99)])).members.map(m => m.id);
out.clash = S.build({ sets: [{ id: S.EDGE_ID, name: 'おなじ 名前', spots: ['m', 'n', 'e'] }] }, dia).map(x => x.name);
out.after = S.build({ sets: [{ id: 'a', name: 'いち', spots: ['m', 'n', 'e'] }] }, dia).map(x => x.id);
out.noJson = S.build({ sets: [] }, dia).map(x => x.id);
out.html = S.html(S.progress(S.build({ sets: [] }, [P('m', 5, 5), P('n', 9, 5), P('<b>e', 5, 9), P('s', 1, 5), P('w', 5, 1)].map(s => ({ ...s, name: s.id }))), { n: { t: 1 } }));
console.log(JSON.stringify(out));
""")
    assert r["ok"] == ["n", "e", "s", "w"] and r["order"] == ["n", "e", "s", "w"]      # 北・東・南・西の 順（表の 並びに よらない）
    assert r["corner"] == ["ne", "s", "w"] and r["sw"] == ["n", "e", "sw"] and r["two"] is None
    assert r["tie"] is None and r["few"] is None and r["line"] is None
    assert r["junk"] == [None, None, None]
    assert r["skipBad"] == ["n", "e", "s", "w"]                                        # 場所の 無い 名所・同じ id の 2つめは 数えない
    assert r["clash"] == ["おなじ 名前"] and r["after"] == ["a", "auto-edges"] and r["noJson"] == ["auto-edges"]
    assert "地図の はし めぐり 1/4" in r["html"] and "<b>e" not in r["html"] and "&lt;b&gt;e" in r["html"]


@pytest.mark.parametrize("city,lines", CITIES)
def test_edge_set_plays_like_any_set_star_album_toast_and_album_crown(city, lines):
    r = game2(city, lines, r"""
  SPOTS.spots = DIAMOND; SETS.sets = [{ id: 'a', name: 'てすと めぐり', spots: ['m', 's', 'n'] }];
  const b = boot('ok'); await flush();
  out.rows0 = b.S().rows().map(x => [x.id, x.n, x.total]);
  out.album0 = b.S().albumHTML();
  b.go('f-s'); b.advance(9000); b.go('f-m'); b.advance(9000);
  b.go('f-n'); out.arr3 = b.shown(); b.advance(30000);                 // セット a が そろう（はし めぐりは 2/4：まだ ぜんぶ では ない）
  out.first = b.seenToasts.filter(t => /セット/.test(t));
  b.go('f-e'); b.advance(30000);                                       // はし めぐり 3/4：のこりの にし に ★
  out.rows3 = b.rows(); out.mark = [b.S().mark('f-w'), b.S().mark('f-e')];
  out.album3 = b.S().albumHTML(); out.n3 = b.seenToasts.filter(t => /セット/.test(t)).length;
  b.go('f-w'); out.arr5 = b.shown(); b.advance(4000); out.mid = b.shown(); b.advance(1500); out.after = b.shown(); b.advance(30000);
  out.sets = b.seenToasts.filter(t => /セット/.test(t)); out.album5 = b.S().albumHTML();
  const c = boot('ok'); await flush(); c.advance(60000);               // 開き直す：もう 知らせない・👑 は めぐり帳に のこる
  out.re = { toasts: c.seenToasts.slice(), album: c.S().albumHTML(), seen: c.S().state().seen.sort() };
""")
    assert r["rows0"] == [["a", 0, 3], ["auto-edges", 0, 4]]
    assert "セット めぐり 0/2</summary>" in r["album0"] and "地図の はし めぐり 0/4" in r["album0"] and "👑" not in r["album0"]
    assert r["first"] == ["✨ セット「てすと めぐり」が そろった！（3/3）"]           # ぜんぶ では ない：👑 なし
    assert any(t.startswith("★ にし") for t in r["rows3"]) and r["mark"] == [True, False]
    assert "地図の はし めぐり 3/4" in r["album3"] and "★ にし" in r["album3"] and "👑" not in r["album3"] and r["n3"] == 1
    assert "にし" in r["arr5"] and "セット" not in r["arr5"] and r["mid"] == r["arr5"]      # 着いた 知らせに かぶせない
    assert r["after"] == "✨ セット「地図の はし めぐり」が そろった！（4/4）"                 # 知らせの 字は 変えない（👑 は めぐり帳 だけ）
    assert r["sets"] == ["✨ セット「てすと めぐり」が そろった！（3/3）", r["after"]]
    assert "セット めぐり 2/2 👑</summary>" in r["album5"] and "✓ 地図の はし めぐり 4/4" in r["album5"]
    assert r["re"]["toasts"] == [] and "セット めぐり 2/2 👑</summary>" in r["re"]["album"] and r["re"]["seen"] == ["a", "auto-edges"]


# ---- D：ぜんぶ そろった 👑 ----
def test_crown_only_in_the_album_heading_when_every_set_is_done():
    r = node(PURE + r"""
const sets = S.clean({ sets: [{ id: 'a', name: 'いち', spots: ['s1', 's2', 's3'] }, { id: 'b', name: 'に', spots: ['s3', 's4', 's5'] }] }, spots);
const v = n => Object.fromEntries(spots.slice(0, n).map(s => [s.id, { t: 1 }]));
const out = { none: S.allDone(S.progress(sets, v(0))), one: S.allDone(S.progress(sets, v(3))), all: S.allDone(S.progress(sets, v(5))), empty: [S.allDone([]), S.allDone(null)],
  plain: S.line({ name: 'いち', total: 3 }), plain2: S.line({ name: 'いち', total: 3 }, 1), crown: S.line({ name: 'に', total: 3 }, true),
  hOne: S.html(S.progress(sets, v(3))), hAll: S.html(S.progress(sets, v(5))) };
console.log(JSON.stringify(out));
""")
    assert r["none"] is False and r["one"] is False and r["all"] is True and r["empty"] == [False, False]
    assert r["plain"] == r["plain2"] == "✨ セット「いち」が そろった！（3/3）"
    assert r["crown"] == "✨ セット「に」が そろった！（3/3）"                          # 知らせに 👑 は 付けない
    assert "セット めぐり 1/2</summary>" in r["hOne"] and "👑" not in r["hOne"]
    assert "セット めぐり 2/2 👑</summary>" in r["hAll"] and r["hAll"].count("👑") == 1


@pytest.mark.parametrize("city,lines", CITIES)
def test_two_sets_at_once_keep_their_plain_lines_and_crown_the_album(city, lines):
    r = game2(city, lines, r"""
  const b = boot('ok'); await flush();
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000); b.go('f-s4'); b.advance(9000);
  b.go('f-s3'); b.advance(40000);
  out.sets = b.seenToasts.filter(t => /セット/.test(t)); out.crowned = b.seenToasts.filter(t => /👑/.test(t)).length; out.album = b.S().albumHTML();
""")
    assert r["sets"] == ["✨ セット「てすと めぐり」が そろった！（3/3）", "✨ セット「ふたつめ めぐり」が そろった！（3/3）"]
    assert r["crowned"] == 0 and "セット めぐり 2/2 👑</summary>" in r["album"]


# ---- B：下の 案内の 進み ----
def test_goal_set_picks_one_unfinished_set_nearest_to_done():
    r = node(PURE + r"""
const sets = S.clean({ sets: [{ id: 'a', name: 'いち', spots: ['s1', 's2', 's3', 's4'] }, { id: 'b', name: 'に', spots: ['s1', 's5', 's6'] }, { id: 'c', name: 'さん', spots: ['s5', 's6', 's7'] }] }, spots);
const v = ids => Object.fromEntries(ids.map(i => ['f-' + i, { t: 1 }]));
const g = (ids, goal) => { const r = S.goalSet(S.progress(sets, v(ids)), goal); return r ? [r.id, S.badgeText(r), S.badgeText(r, true)] : null; };
console.log(JSON.stringify({ first: g([], 'f-s1'), near: g(['s5', 's6'], 'f-s1'), far: g(['s2', 's3', 's4'], 'f-s1'), done: g(['s5', 's6', 's7'], 'f-s7'), part: g(['s5', 's6', 's7'], 'f-s5'),
  none: [g([], 'f-zz'), g([], ''), S.goalSet(null, 'f-s1'), S.badgeText(null)] }));
""")
    assert r["first"] == ["b", "に 0/3", "セット 0/3"]             # 2つの セットに 入って いる：のこりの 少ない ほう（a は 4・b は 3）
    assert r["near"] == ["b", "に 2/3", "セット 2/3"]
    assert r["far"] == ["a", "いち 3/4", "セット 3/4"]
    assert r["done"] is None and r["part"] == ["b", "に 2/3", "セット 2/3"]   # そろった セットは 出さない
    assert r["none"] == [None, None, None, ""]


@pytest.mark.parametrize("city,lines", CITIES)
def test_status_badge_waits_for_three_visits_and_shows_one_set(city, lines):
    r = game2(city, lines, r"""
  const b = boot('ok'); await flush();
  const kids = () => b.status.children.filter(c => c.className === 'walk-setp').map(c => c.textContent);
  out.new0 = { kids: kids(), badge: b.S().state().badge, goal: b.G().guide.id, all: b.status.children.map(c => c.className) };
  b.go('f-s1'); b.advance(9000); out.v1 = kids();
  b.go('f-s2'); b.advance(9000); out.v2 = kids();
  b.go('f-s3'); b.advance(9000);                                    // 3か所め：つぎの 行き先は よん（ふたつめ めぐり 2/3）
  out.v3 = { kids: kids(), goal: b.G().guide.id, badge: b.S().state().badge };
  b.status.classList.add('has3'); out.has3 = b.S().goalBadge(b.status, 'f-s4'); out.has3kids = kids(); b.status.classList.remove('has3');
  out.back = b.S().goalBadge(b.status, 'f-s4');
  out.doneGoal = b.S().goalBadge(b.status, 'f-s1');                 // めぐった 名所を えらんだ：ふたつめ めぐり（まだ）に 入って いる ので 出る
  out.noGoal = b.S().goalBadge(b.status, ''); out.noGoalKids = kids();
  b.go('f-s4'); b.advance(30000); out.end = { kids: kids(), text: b.status.textContent };
""")
    assert r["new0"]["kids"] == [] and r["new0"]["badge"] == "" and "walk-setp" not in r["new0"]["all"]   # はじめての 人：何も 足さない
    assert r["v1"] == [] and r["v2"] == []
    assert r["v3"]["goal"] == "f-s4" and r["v3"]["kids"] == ["ふたつめ めぐり 2/3"] and r["v3"]["badge"] == "ふたつめ めぐり 2/3"
    assert r["has3"] == "" and r["has3kids"] == []                                                        # 「まず 3か所」の 札が ある 間は 出さない
    assert r["back"] == "ふたつめ めぐり 2/3" and r["doneGoal"] == "ふたつめ めぐり 2/3"
    assert r["noGoal"] == "" and r["noGoalKids"] == []
    assert r["end"]["kids"] == []                                                                         # ぜんぶ そろった：出さない


@pytest.mark.parametrize("city,lines", CITIES)
def test_status_badge_never_adds_a_line_short_form_or_nothing(city, lines):
    r = game2(city, lines, r"""
  const b = boot('ok'); await flush();
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000); b.go('f-s3'); b.advance(9000);
  const st = b.status; st.style = { paddingRight: '', position: '' };
  let limit = 99;   // この 字数 より 長い 札が 付くと 案内が 2行に なる 画面
  Object.defineProperty(st, 'offsetHeight', { get() { const k = st.children.find(c => c.className === 'walk-setp'); return k && k.textContent.length > limit ? 44 : 22; } });
  const kids = () => st.children.filter(c => c.className === 'walk-setp').map(c => c.textContent);
  const badge = () => made.filter(e => e.className === 'walk-setp')[0];
  out.wide = [b.S().goalBadge(st, 'f-s4'), kids(), st.offsetHeight];
  Object.defineProperty(badge(), 'offsetWidth', { get() { return this.textContent.length * 11 + 12; } });
  out.pad = [b.S().goalBadge(st, 'f-s4'), st.style.paddingRight, st.style.position];
  limit = 8; out.mid = [b.S().goalBadge(st, 'f-s4'), kids(), st.offsetHeight, st.style.paddingRight];
  limit = 3; out.narrow = [b.S().goalBadge(st, 'f-s4'), kids(), st.offsetHeight, st.style.paddingRight];
  limit = 99; for (const f of b.window.lis && b.window.lis.resize || []) f();
  out.n = made.filter(e => e.className === 'walk-setp').length;
""")
    assert r["wide"] == ["ふたつめ めぐり 2/3", ["ふたつめ めぐり 2/3"], 22]
    assert r["pad"] == ["ふたつめ めぐり 2/3", "152px", "relative"]            # 札の 幅 ＋ 8px を 案内の 右に あける
    assert r["mid"] == ["セット 2/3", ["セット 2/3"], 22, "97px"]                # 長い 字は 入らない：短い 字
    assert r["narrow"] == ["", [], 22, ""]                                       # どちらも 入らない：出さない（あけた 幅も もどす）
    assert r["n"] == 1                                                           # 札は 1つ だけ を 使い回す


def test_badge_and_say_do_nothing_outside_a_city_edition():
    r = node(PURE + r"""
const st = { children: [], appendChild(c) { this.children.push(c); }, classList: { contains: () => false } };
console.log(JSON.stringify({ badge: S.goalBadge(st, 'f-s1'), kids: st.children.length, say: S.say('x'), state: S.state() }));
""")
    assert r["badge"] == "" and r["kids"] == 0 and r["say"] is False and r["state"]["ed"] == "" and r["state"]["queued"] == 0


# ---- C：つづけて 3つ ----
SETS2 = r"""
const fs = require('fs');
const window = {};
eval(fs.readFileSync('nishio-go/city-sets2.js', 'utf8'));
const X = window.nsgCitySets2;
"""


def test_chain_counts_arrivals_within_fifteen_minutes():
    r = node(SETS2 + r"""
const M = 60000, G = X.GAP_MS;
const run = ts => { const mem = { t: [], done: false }; return ts.map(t => X.step(mem, t)); };
console.log(JSON.stringify({ need: X.NEED, gap: G / M, line: X.line(3),
  c: [X.chain([], G), X.chain([5], G), X.chain([0, 14 * M, 29 * M], G), X.chain([0, 15 * M, 30 * M], G), X.chain([0, 16 * M, 20 * M], G), X.chain([0, 5, 3], G), X.chain(null, G), X.chain([0, 'x', NaN, 9], G)],
  quick: run([0, M, 2 * M, 3 * M, 4 * M]), slow: run([0, 16 * M, 32 * M, 48 * M]), late: run([0, 16 * M, 17 * M, 18 * M]), edge: run([0, 15 * M, 30 * M]), over: run([0, 15 * M + 1, 30 * M]),
  back: run([100 * M, 99 * M, 100 * M, 101 * M, 102 * M]), bad: [X.step(null, 1), X.step({ t: [], done: false }, NaN)],
  parse: [X.parse('{broken'), X.parse('null'), X.parse('{"v":2,"t":[1]}'), X.parse('{"v":1,"t":"x"}'), X.parse('{"v":1,"t":[1,"a",2,3,4,null],"done":1}'), X.parse(undefined)] }));
""")
    assert r["need"] == 3 and r["gap"] == 15 and r["line"] == "👣 つづけて 3つ！"
    assert r["c"] == [0, 1, 3, 3, 2, 1, 0, 2]
    assert r["quick"] == [0, 0, 3, 0, 0]                 # 3つめで 1回 だけ
    assert r["slow"] == [0, 0, 0, 0]                     # 16分 おき：つづけて では ない
    assert r["late"] == [0, 0, 0, 3]                     # 間が あいた あと、そこから 3つ
    assert r["edge"] == [0, 0, 3] and r["over"] == [0, 0, 0]
    assert r["back"] == [0, 0, 0, 3, 0]                  # 時計が もどった ところで 切れる
    assert r["bad"] == [0, 0]
    empty = {"t": [], "done": False}
    assert r["parse"] == [empty, empty, empty, empty, {"t": [2, 3, 4], "done": True}, empty]


@pytest.mark.parametrize("city,lines", CITIES)
def test_streak_line_comes_once_after_the_arrival_toast(city, lines):
    r = game2(city, lines, r"""
  SETS.sets = [{ id: 'a', name: 'てすと めぐり', spots: ['s1', 's2', 's4'] }];
  const b = boot('ok'); await flush();
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000); out.before = b.seenToasts.filter(t => /つづけて/.test(t)).length;
  b.go('f-s3'); out.arr = b.shown(); out.q = b.S().state().queued; b.advance(4000); out.mid = b.shown();
  b.advance(1500); out.after = b.shown(); b.advance(3400); out.still = b.shown(); b.advance(1200); out.gone = b.shown();
  out.tail = b.seenToasts.slice(-2);
  out.saved = sess.get(CITY + '-go:streak'); out.keys = [...sess.keys()];
  b.go('f-s4'); b.advance(40000); out.all = b.seenToasts.filter(t => /つづけて/.test(t)); out.order = b.seenToasts.slice(-2);
  out.dialogs = made.filter(e => e.attrs && e.attrs.role === 'dialog').length; out.state = b.window.nsgCitySets2.state();
""")
    line = "👣 つづけて 3つ！"
    assert r["before"] == 0 and r["q"] == 1
    assert "さん" in r["arr"] and "つづけて" not in r["arr"] and r["mid"] == r["arr"]      # 着いた 知らせは そのまま・出て いる 間は 待つ
    assert r["after"] == line and r["still"] == line and r["gone"] == ""                     # 4.5秒 出す
    assert r["tail"] == [r["arr"], line]
    assert r["keys"] == [f"{city}-go:streak"] and json.loads(r["saved"])["done"] == 1
    assert r["all"] == [line]                                                                # 4つめ でも もう 出ない
    assert r["order"][1].startswith("✨ セット「てすと めぐり」")                            # セットの 知らせは いつもどおり
    assert r["dialogs"] == 0 and r["state"]["done"] is True


@pytest.mark.parametrize("city,lines", CITIES)
def test_streak_and_set_finishing_together_take_turns(city, lines):
    r = game2(city, lines, r"""
  SETS.sets = [{ id: 'a', name: 'てすと めぐり', spots: ['s1', 's2', 's3'] }];
  const b = boot('ok'); await flush();
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000); b.go('f-s3'); out.arr = b.shown(); out.q = b.S().state().queued; b.advance(60000);
  out.tail = b.seenToasts.slice(-3);
""")
    assert r["q"] == 2
    assert r["tail"] == [r["arr"], "✨ セット「てすと めぐり」が そろった！（3/3）", "👣 つづけて 3つ！"]


@pytest.mark.parametrize("city,lines", CITIES)
def test_streak_needs_each_arrival_within_fifteen_minutes_and_survives_a_reload(city, lines):
    r = game2(city, lines, r"""
  const b = boot('ok'); await flush();
  b.go('f-s1'); b.advance(16 * 60000); b.go('f-s2'); b.advance(9000); b.go('f-s3'); b.advance(60000);
  out.slow = b.seenToasts.filter(t => /つづけて/.test(t));           // いち → に が 16分：まだ 2つ
  const c = boot('ok'); await flush(); c.advance(5000);                // 開き直す（同じ タブ）：時刻は 覚えて いる
  out.reTimes = c.window.nsgCitySets2.state().times.length;
  c.go('f-s4'); c.advance(60000); out.re = c.seenToasts.filter(t => /つづけて/.test(t));
  const d = boot('ok'); await flush(); d.advance(5000); out.done = d.window.nsgCitySets2.state().done;
""")
    assert r["slow"] == [] and r["reTimes"] == 3
    assert r["re"] == ["👣 つづけて 3つ！"] and r["done"] is True


@pytest.mark.parametrize("city,lines", CITIES)
@pytest.mark.parametrize("mode", ["throw", "bad", "none", "junk"])
def test_streak_works_without_session_storage(city, lines, mode):
    r = game2(city, lines, r"""
  SESS = process.argv[4] === 'junk' ? 'ok' : process.argv[4];
  if (process.argv[4] === 'junk') sess.set(CITY + '-go:streak', '{"v":1,"t":{"x":1},"done":"yes"');
  const b = boot('ok'); await flush();
  out.ready = [!!b.G().guide, b.destination.disabled, b.status.textContent.length > 0];
  out.a = [b.go('f-s1'), (b.advance(9000), b.go('f-s2')), (b.advance(9000), b.go('f-s3'))]; b.advance(60000); b.go('f-s4'); b.advance(60000);
  out.lines = b.seenToasts.filter(t => /つづけて/.test(t)); out.visits = Object.keys(b.G().state.visits).length;
""".replace("process.argv[4]", json.dumps(mode)))
    assert r["ready"] == [True, False, True] and r["a"] == [True, True, True] and r["visits"] == 4
    assert r["lines"] == ["👣 つづけて 3つ！"]


# ---- E：そろった ときの 短い 音 ----
@pytest.mark.parametrize("city,lines", CITIES)
def test_jingle_plays_with_the_set_line_only_after_a_touch(city, lines):
    r = game2(city, lines, r"""
  SETS.sets = [{ id: 'a', name: 'てすと めぐり', spots: ['s1', 's2', 's3'] }, { id: 'b', name: 'ふたつめ めぐり', spots: ['s1', 's2', 's4'] }];
  const b = boot('ok'); await flush();
  out.boot = audio.asked;
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000);
  b.go('f-s3'); b.advance(40000);                                      // さわる 前に そろった：鳴らさない・音の 出口も 聞かない
  out.untouched = [audio.asked, audio.osc.length, b.seenToasts.filter(t => /セット/.test(t)).length];
  touch(b); out.touched = b.window.nsgCitySets2.state().touched;
  b.go('f-s4'); out.atArrive = audio.osc.length; b.advance(4000); out.mid = audio.osc.length; b.advance(1500);
  out.rung = { asked: audio.asked, n: audio.osc.length, f: audio.osc.map(o => o.f), type: [...new Set(audio.osc.map(o => o.type))],
    len: Math.max(...audio.osc.map(o => o.t1)) - Math.min(...audio.osc.map(o => o.t0)), shown: b.shown() };
  b.advance(60000); out.later = audio.osc.length;
""")
    assert r["boot"] == 0 and r["untouched"] == [0, 0, 1]
    assert r["touched"] is True and r["atArrive"] == 0 and r["mid"] == 0          # 着いた 知らせの 間は まだ（知らせと いっしょに 鳴る）
    assert r["rung"]["asked"] == 1 and 3 <= r["rung"]["n"] <= 4 and r["rung"]["shown"].startswith("✨ セット「ふたつめ めぐり」")
    assert r["rung"]["f"] == sorted(r["rung"]["f"]) and r["rung"]["type"] == ["sine"] and 0.3 < r["rung"]["len"] < 1.2
    assert r["later"] == r["rung"]["n"]                                           # 1回 だけ


@pytest.mark.parametrize("city,lines", CITIES)
@pytest.mark.parametrize("why", ["flag", "saved", "hidden", "noengine", "throws"])
def test_jingle_is_silent_when_muted_hidden_or_without_the_engine(city, lines, why):
    r = game2(city, lines, r"""
  const WHY = __WHY__;
  SETS.sets = [{ id: 'a', name: 'てすと めぐり', spots: ['s1', 's2', 's3'] }];
  if (WHY === 'saved') mem.set(CITY + '-go:bgm', '0');
  const b = boot('ok'); await flush(); touch(b);
  if (WHY === 'flag') b.window.NSG_SFX_OFF = true;
  if (WHY === 'noengine') delete b.window.nishioPixel;
  if (WHY === 'throws') b.window.nishioPixel = { soundContext() { throw new Error('no audio'); } };
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000); b.go('f-s3'); b.advance(40000);
  out.lines = b.seenToasts.filter(t => /セット/.test(t)).length;
  if (WHY === 'hidden') { b.document.hidden = true; out.direct = b.window.nsgCitySets2.jingle(); b.document.hidden = false; }
  out.osc = audio.osc.length; out.asked = audio.asked;
""".replace("__WHY__", json.dumps(why)))
    assert r["lines"] == 1                                 # 知らせは 出る（音 だけ 無い）
    if why == "hidden":
        assert r["direct"] is False and r["osc"] == 4      # かくれて いる 間は 鳴らさない（見えて いる ときの 1回 だけ）
    else:
        assert r["osc"] == 0 and (r["asked"] == 0 or why in ("noengine", "throws"))


def test_sets2_does_nothing_without_an_edition():
    r = node(SETS2 + r"""
let said = 0; window.nsgCitySets = { say() { said++; } }; window.nishioPixel = { soundContext() { said += 100; return null; } };
console.log(JSON.stringify({ a: [X.arrived('x'), X.arrived('y'), X.arrived('z')], j: X.jingle(), said, st: X.state() }));
""")
    assert r["a"] == [0, 0, 0] and r["j"] is False and r["said"] == 0 and r["st"]["ed"] == "" and r["st"]["times"] == []


# ---- ページと きまり ----
@pytest.mark.parametrize("city,_", CITIES)
def test_city_pages_load_sets2_once_and_ask_for_the_badge(city, _):
    html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
    assert html.count('<script defer src="nishio-go/city-sets2.js"></script>') == 1
    assert html.index('src="nishio-go/city-sets.js"') < html.index('src="nishio-go/city-sets2.js"') < html.index(f'src="{city}-go/game.js"')
    src = (ROOT / f"{city}-go" / "game.js").read_text(encoding="utf-8")
    assert src.count("window.nsgCitySets?.goalBadge?.(status, state.guide ? state.guide.id : '');") == 1
    assert src.index("first3.show(status, spots.filter") < src.index("nsgCitySets?.goalBadge")     # 「まず 3か所」の 札を 付けた あと


@pytest.mark.parametrize("name", OTHERS)
def test_nishio_and_the_other_towns_do_not_load_sets2(name):
    page = "nishio-go.html" if name == "nishio" else f"{name}-go.html"
    assert "city-sets2" not in (ROOT / page).read_text(encoding="utf-8")


def test_sets2_source_keeps_the_rules():
    src = (ROOT / "nishio-go" / "city-sets2.js").read_text(encoding="utf-8")
    assert "http://" not in src and "https://" not in src and "fetch(" not in src and "XMLHttpRequest" not in src
    assert "innerHTML" not in src and "AudioContext" not in src and "new Audio" not in src   # 音の 出口は 作らない（エンジンの ものを 借りる）
    assert "localStorage.setItem" not in src and "confirm(" not in src and "alert(" not in src
    assert re.search(r"const key = id => id \+ '-go:streak'", src)
    assert "prefers-reduced-motion" not in src and "matchMedia" not in src                     # 動きを へらす 設定で 何も 変えない
    sets = (ROOT / "nishio-go" / "city-sets.js").read_text(encoding="utf-8")
    assert "matchMedia" not in sets and sets.count("SHOW_MS = 4500") == 1


def test_doc_matches_the_data():
    doc = (ROOT / "docs" / "city-sets2.md").read_text(encoding="utf-8")
    for city, _ in CITIES:
        spots = {s["id"]: s["name"] for s in json.loads((ROOT / f"{city}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]}
        for sid in extremes(city):
            assert spots[sid] in doc
    assert "つづけて 3つ" in doc and "15分" in doc and "👑" in doc and "実機では 未確認" in doc


# ---- 見直し（2026-12-13）----
@pytest.mark.parametrize("city,lines", CITIES)
def test_streak_toast_does_not_hold_back_a_detour(city, lines):
    """「つづけて 3つ」が 出て いる 間も 寄り道は 数える（ほかの 知らせ なら 待つ）。"""
    r = guide_game("""
const open = async () => { const b = boot(); await flush(); b.tick(); b.pick('f-s4'); b.tick(); b.advance(8000); return b; };
const real = () => { const w2 = {}; new Function('window', fs.readFileSync('nishio-go/city-sets2.js', 'utf8'))(w2); return w2.nsgCitySets2; };
out.text = real().TEXT;
let b = await open(); b.window.nsgCitySets2 = real(); b.G().toast(out.text, 4500); b.move(1.0018, 1); b.tick(); out.streak = b.visited();
b = await open(); b.window.nsgCitySets2 = real(); b.G().toast(out.text + ' ', 4500); b.move(1.0018, 1); b.tick(); out.other = b.visited();
b = await open(); b.G().toast(out.text, 4500); b.move(1.0018, 1); b.tick(); out.nomodule = b.visited();
""", city, lines)
    assert r["text"] == "👣 つづけて 3つ！"
    assert r["streak"] == ["f-s1"]                 # 待たない
    assert r["other"] == [] and r["nomodule"] == []   # 字が ちがう・モジュールが 無い：いつもどおり 待つ


@pytest.mark.parametrize("city,lines", CITIES)
@pytest.mark.parametrize("state", ["suspended", "closed", "interrupted"])
def test_jingle_never_wakes_a_stopped_audio_context(city, lines, state):
    r = game2(city, lines, r"""
  SETS.sets = [{ id: 'a', name: 'てすと めぐり', spots: ['s1', 's2', 's3'] }];
  const b = boot('ok'); await flush(); touch(b);
  const made2 = { osc: 0, gain: 0, resumed: 0, asked: 0 };
  b.window.nishioPixel = { soundContext() { made2.asked++; return { state: __STATE__, currentTime: 1, destination: {}, resume() { made2.resumed++; }, createOscillator() { made2.osc++; return {}; }, createGain() { made2.gain++; return {}; } }; } };
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000); b.go('f-s3'); b.advance(40000);
  out.made = made2; out.lines = b.seenToasts.filter(t => /セット/.test(t)).length; out.rang = b.window.nsgCitySets2.state().rang; out.direct = b.window.nsgCitySets2.jingle();
""".replace("__STATE__", json.dumps(state)))
    assert r["lines"] == 1 and r["rang"] == 0 and r["direct"] is False
    assert r["made"]["osc"] == 0 and r["made"]["gain"] == 0 and r["made"]["resumed"] == 0


@pytest.mark.parametrize("city,lines", CITIES)
def test_running_context_is_used_without_resume_and_two_sets_ring_once(city, lines):
    r = game2(city, lines, r"""
  const b = boot('ok'); await flush(); touch(b);
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000); b.go('f-s4'); b.advance(9000);
  out.before = audio.osc.length;
  b.go('f-s3'); b.advance(60000);                                     // セットが 2つ いっしょに そろう
  out.lines = b.seenToasts.filter(t => /セット/.test(t)).length; out.osc = audio.osc.length; out.resumed = audio.resumed; out.rang = b.window.nsgCitySets2.state().rang;
  out.span = Math.max(...audio.osc.map(o => o.t1)) - Math.min(...audio.osc.map(o => o.t0));
""")
    assert r["before"] == 0 and r["lines"] == 2
    assert r["osc"] == 4 and r["rang"] == 1 and r["resumed"] == 0 and r["span"] < 1.2     # 知らせは 2行・音は 1回


@pytest.mark.parametrize("city,lines", CITIES)
def test_streak_is_remembered_when_shown_not_when_queued(city, lines):
    r = game2(city, lines, r"""
  const saved = () => JSON.parse(sess.get(CITY + '-go:streak') || '{}').done;
  SETS.sets = [];                                                     // セットは 無し（「つづけて」だけ を 見る）
  const b = boot('ok'); await flush();
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000); b.go('f-s3');
  out.queued = [b.S().state().queued, saved(), b.window.nsgCitySets2.state().said];   // 並べた だけ：まだ 覚えない
  b.advance(2000); out.waiting = [b.shown().includes('つづけて'), saved()];
  // 出る 前に 開き直した 人：まだ 見て いない ので、つぎに 着いた とき に 出る
  const c = boot('ok'); await flush(); c.advance(3000);
  out.re = [c.window.nsgCitySets2.state().done, c.window.nsgCitySets2.state().times.length, c.seenToasts.filter(t => /つづけて/.test(t)).length];
  c.go('f-s4'); out.reQueued = saved(); c.advance(4000); out.reMid = saved(); c.advance(1500);
  out.shown = [c.shown(), saved(), c.window.nsgCitySets2.state().said];
  c.advance(60000);
  const d = boot('ok'); await flush(); d.advance(3000); out.after = d.window.nsgCitySets2.state().done;
  out.other = d.window.nsgCitySets2.shown('ほかの 知らせ');
""")
    assert r["queued"] == [1, 0, False] and r["waiting"] == [False, 0]
    assert r["re"] == [False, 3, 0]
    assert r["reQueued"] == 0 and r["reMid"] == 0
    assert r["shown"] == ["👣 つづけて 3つ！", 1, True] and r["after"] is True and r["other"] is False


@pytest.mark.parametrize("city,lines", CITIES)
def test_set_line_waits_while_the_spot_window_is_open(city, lines):
    r = game2(city, lines, r"""
  SETS.sets = [{ id: 'a', name: 'てすと めぐり', spots: ['s1', 's2', 's3'] }];
  globalThis.NO_SETS2 = true;
  const b = boot('ok'); await flush();
  const info = b.document.els.pxInfo; info.hidden = true; info.hasAttribute = k => k === 'hidden' && info.hidden === true;   // 本物の 部品の ように hidden の 属性を 聞ける
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000); b.go('f-s3');
  info.hidden = false; b.advance(30000); out.open = [b.shown(), b.S().state().queued];     // 📖 を 読んで いる 間：出さない（列に のこる）
  info.hidden = true; b.advance(1000); out.closed = b.shown(); b.advance(3000); out.still = b.shown();
""")
    assert r["open"] == ["", 1]
    assert r["closed"] == "✨ セット「てすと めぐり」が そろった！（3/3）" and r["still"] == r["closed"]


@pytest.mark.parametrize("city,lines", CITIES)
def test_status_badge_is_hidden_from_screen_readers(city, lines):
    r = game2(city, lines, r"""
  const b = boot('ok'); await flush();
  b.go('f-s1'); b.advance(9000); b.go('f-s2'); b.advance(9000); b.go('f-s3'); b.advance(9000);
  out.attrs = made.filter(e => e.className === 'walk-setp').map(e => e.attrs['aria-hidden']);
""")
    assert r["attrs"] == ["true"]


def test_auto_set_is_named_after_the_map_not_the_town():
    r = node(PURE + "console.log(JSON.stringify({ name: S.EDGE_NAME }));")
    assert r["name"] == "地図の はし めぐり"
    for f in ("nishio-go/city-sets.js", "nishio-go/city-sets2.js", "docs/city-sets2.md"):
        assert "まちの はし" not in (ROOT / f).read_text(encoding="utf-8")
