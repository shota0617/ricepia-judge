"""まちの 版（岡崎・安城・碧南）の 音の 足し（2026-12-13）。docs/city-sound.md

・着いた ときの 短い 音（名所の なかま ごとに 5つ。寄り道では 鳴らさない）・ぜんぶ めぐった ふし（まちに 1回）・カードには 何も 足さない（もとの 音と 重ねない だけ）・
  音の かわりの 小さな 輪（0.6秒）・かくれて いる 間は 鳴らさない／並べた 音を 取り消す。
・音の 出口は エンジンの ものを 借りる だけ（BGM が 動いて いる とき に だけ 聞く・起こさない）。🔇・さわる 前・かくれて いる 間・出口が 止まって いる 間は 鳴らさない。
どれも node で 本物の ファイル（nishio-go/city-sound.js・city-cards.js・city-sets2.js）を 動かして 確かめる（ブラウザは 使わない）。
音の 出口は まね（作った 音・止めた 音を 数える）。
"""
import json
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CITIES = ["okazaki", "anjo", "hekinan"]
SRC = ROOT / "nishio-go" / "city-sound.js"
# city-cards.js の 色分けと 同じ 組（ここに 無い 分類は other）
GROUPS = {"station": "station", "shrine": "jisha", "temple": "jisha", "park": "park", "museum": "kan", "art": "kan"}

HARNESS = r"""
const fs = require('fs'), vm = require('vm');
function boot(opt) {
  opt = opt || {};
  const store = opt.store || new Map(), lis = {}, wlis = {};
  const clk = { t: 1000, d: 1700000000000 };
  const audio = { asked: 0, made: 0, osc: [], gains: [], resumed: 0, state: opt.state || 'running', t: 10, sl: [], boom: false };
  const ac = { get state() { return audio.state; }, get currentTime() { return audio.t; }, destination: {}, resume() { audio.resumed++; return Promise.resolve(); },
    addEventListener(k, f) { if (k === 'statechange') audio.sl.push(f); },
    createOscillator() {
      if (audio.boom) throw new Error('no audio');
      const o = { by: audio.by || 'sound', type: '', f: 0, t0: null, stops: [], cut: false, frequency: { setValueAtTime(f) { o.f = f; } }, connect(g) { o.g = g; }, disconnect() { o.cut = true; }, start(t) { o.t0 = t; }, stop(t) { o.stops.push(t); } };
      audio.osc.push(o); return o;
    },
    createGain() {
      const g = { peak: 0, cut: false, faded: null, held: null, cancelled: 0, gain: { setValueAtTime() {}, exponentialRampToValueAtTime(v) { g.peak = Math.max(g.peak, v); }, cancelScheduledValues() { g.cancelled++; }, setTargetAtTime(v, t) { g.faded = t; } }, connect() {}, disconnect() { g.cut = true; } };
      if (opt.hold) g.gain.cancelAndHoldAtTime = t => { g.held = t; };
      audio.gains.push(g); return g;
    } };
  const document = { hidden: false, readyState: 'complete',
    addEventListener(k, f, o) { (lis[k] = lis[k] || []).push(f); document.opts.push(o); }, removeEventListener(k, f) { lis[k] = (lis[k] || []).filter(x => x !== f); }, opts: [] };
  const window = { document, addEventListener(k, f) { (wlis[k] = wlis[k] || []).push(f); }, performance: { now: () => clk.t }, matchMedia: () => ({ matches: !!opt.calm }) };
  if (opt.ed !== null) window.NSG_EDITION = { id: opt.ed || 'okazaki' };
  const ed = opt.ed || 'okazaki';
  if (opt.ls === 'throw') Object.defineProperty(window, 'localStorage', { get() { throw new Error('no storage'); } });
  else if (opt.ls === 'bad') window.localStorage = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  else if (opt.ls !== 'none') window.localStorage = { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => { store.set(k, String(v)); } };
  function AC() { audio.made++; return ac; }
  window.AudioContext = AC; window.webkitAudioContext = AC;
  if (opt.bgm !== 'none') window.nsgEditionMatsuri = { state: { running: opt.bgm !== false } };   // BGM の 部品の まね（音の 出口を 動かして いる）
  window.nishioPixel = { soundContext() { audio.asked++; return opt.noCtx ? null : ac; }, roll: { x: 7, y: 9 }, toTile: (lat, lng) => ({ x: lng * 100, y: lat * 100 }), tileToClient: (x, y) => ({ x: 50 + x * 10, y: 20 + y * 10 }) };
  const visits = opt.visits || {}, spots = opt.spots || [];
  const calls = [];
  const hit = function (id) { calls.push(id); if (opt.refuse) return false; if (b.onCheck) b.onCheck(id); if (!visits[id]) visits[id] = { t: clk.d }; return true; };
  window.nishioGo = { state: { visits }, spots, checkinSpot: hit, checkinDetour: function (id) { return hit(id); } };
  const cards = opt.cards || [], got = opt.got || [];
  window.nishioGotouchiCards = { cityCards: { list: () => cards, got: () => got, when: () => 0, view: () => null, show() {} } };
  const ctx = vm.createContext({ window, document, console, __clk: clk });
  vm.runInContext('Date.now = () => __clk.d;', ctx);
  const run = f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
  const b = { window, document, audio, ac, clk, store, visits, spots, cards, got, calls, lis, wlis, ctx, onCheck: null,
    fire(k) { for (const f of (lis[k] || []).slice()) f({ type: k, preventDefault() { b.prevented = (b.prevented || 0) + 1; } }); },
    wfire(k) { for (const f of (wlis[k] || []).slice()) f({ type: k }); },
    touch() { b.fire('pointerdown'); },
    adv(sec) { audio.t += sec; clk.t += sec * 1000; clk.d += sec * 1000; },   // 音の 出口の 時計・ページの 時計・日づけの 時計を いっしょに 進める
    setState(s) { audio.state = s; for (const f of audio.sl.slice()) f({ type: 'statechange' }); },
    mine() { return audio.osc.filter(o => o.by === 'sound'); },
    freqs() { return b.mine().map(o => Math.round(o.f * 100) / 100); } };
  if (!opt.noSets2) run('nishio-go/city-sets2.js');
  if (!opt.noCards) run('nishio-go/city-cards.js');
  if (opt.realSpots) run('nishio-go/city-spots.js');
  if (opt.before) opt.before(b);
  if (!opt.noSound) run('nishio-go/city-sound.js');
  b.S = window.nsgCitySound;
  return b;
}
const real = city => JSON.parse(fs.readFileSync(city + '-go/spots.json', 'utf8')).spots;
const SPOTS = [
  { id: 'st', name: 'えき', cat: 'station', lat: 1, lng: 1 }, { id: 'te', name: 'おてら', cat: 'temple', lat: 1.1, lng: 1 }, { id: 'sh', name: 'じんじゃ', cat: 'shrine', lat: 1.2, lng: 1 },
  { id: 'pa', name: 'こうえん', cat: 'park', lat: 1.3, lng: 1 }, { id: 'mu', name: 'やかた', cat: 'museum', lat: 1.4, lng: 1 }, { id: 'ar', name: 'びじゅつ', cat: 'art', lat: 1.5, lng: 1 },
  { id: 'ca', name: 'おしろ', cat: 'castle', lat: 1.6, lng: 1 }, { id: 'no', name: 'なし', lat: 1.7, lng: 1 }];
const out = v => console.log(JSON.stringify(v));
"""


def node(script):
    r = subprocess.run(["node", "-e", HARNESS + script], cwd=ROOT, capture_output=True, text=True, timeout=120)
    assert r.returncode == 0, r.stderr[-3000:]
    return json.loads(r.stdout.strip().splitlines()[-1])


def spots_of(city):
    return json.loads((ROOT / f"{city}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]


# ---- 土台：どの ページで 動くか ----
@pytest.mark.parametrize("ed", ["null", "'nishio'", "'gamagori'", "'takahama'", "'kota'"])
def test_does_nothing_outside_the_three_cities(ed):
    r = node(f"""
const b = boot({{ ed: {ed}, spots: SPOTS }});
const f0 = b.window.nishioGo.checkinSpot, t0 = b.window.nsgCityCards.took, j0 = b.window.nsgCitySets2.jingle;
b.S.wrap(); b.touch();
const ok = b.window.nishioGo.checkinSpot('st');
out({{ ed: b.S.state().ed, same: b.window.nishioGo.checkinSpot === f0 && b.window.nsgCityCards.took === t0 && b.window.nsgCitySets2.jingle === j0,
  ok, osc: b.audio.osc.length, asked: b.audio.asked, rip: b.S.state().ripples.length, wlis: Object.keys(b.wlis).length, a: b.S.arrived('st', false), store: [...b.store.keys()] }});
""")
    assert r == {"ed": "", "same": True, "ok": True, "osc": 0, "asked": 0, "rip": 0, "wlis": 0, "a": "", "store": []}


@pytest.mark.parametrize("city", CITIES)
def test_wraps_the_three_hooks_and_keeps_their_results(city):
    r = node(f"""
const b = boot({{ ed: '{city}', spots: SPOTS }});
const G = b.window.nishioGo;
const a = G.checkinSpot('st'), d = G.checkinDetour('te');
const b2 = boot({{ ed: '{city}', spots: SPOTS, refuse: true }});
const no = b2.window.nishioGo.checkinSpot('st'); b2.touch(); const no2 = b2.window.nishioGo.checkinDetour('te');
out({{ ed: b.S.state().ed, wrapped: b.S.state().wrapped, a, d, calls: b.calls, no, no2, oscNo: b2.audio.osc.length, ripNo: b2.S.state().ripples.length,
  took: b.window.nsgCityCards.took([], null, {{}}), drawn: b.window.nsgCityCards.draw(null, null, null, 1, 1, 10), jingle: b.window.nsgCitySets2.jingle() }});
""")
    assert r["ed"] == city and r["wrapped"] == {"game": True, "cards": True, "sets": True}
    assert r["a"] is True and r["d"] is True and r["calls"] == ["st", "te"]
    assert r["no"] is False and r["no2"] is False and r["oscNo"] == 0 and r["ripNo"] == 0   # 着いて いない：音も 輪も 無い
    assert r["took"] == "" and r["drawn"] == 0 and r["jingle"] is False                      # もとの 返す 値の まま


def test_late_modules_are_wrapped_when_they_arrive():
    r = node("""
const b = boot({ spots: SPOTS, noCards: true, noSets2: true });
const w0 = b.S.state().wrapped;
b.window.nsgCityCards = { took() { return 'x'; }, draw() { return 3; } };
b.window.nsgCitySets2 = { jingle() { return true; } };
b.wfire('load');
const w1 = b.S.state().wrapped, f = b.window.nsgCityCards.took;
b.S.wrap();
out({ w0, w1, once: b.window.nsgCityCards.took === f, took: b.window.nsgCityCards.took([], null, {}), draw: b.window.nsgCityCards.draw(), j: b.window.nsgCitySets2.jingle() });
""")
    assert r["w0"] == {"game": True, "cards": False, "sets": False} and r["w1"] == {"game": True, "cards": True, "sets": True}
    assert r["once"] is True and r["took"] == "x" and r["draw"] == 3 and r["j"] is True


# ---- A：着いた ときの 音（名所の なかま ごと）----
def test_tables_are_short_soft_and_all_different():
    r = node("""
const b = boot({ spots: SPOTS }), S = b.S;
out({ motif: S.MOTIF, tune: S.TUNE, dur: Object.fromEntries(Object.keys(S.MOTIF).map(k => [k, S.dur(S.MOTIF[k])])), wait: [S.WAIT, S.WAIT_TUNE, S.CARD_S], hasCoda: 'CODA' in S || 'situation' in S || 'took' in S,
  tuneDur: S.dur(S.TUNE), jingle: b.window.nsgCitySets2.NOTES, kinds: S.KINDS });
""")
    assert sorted(r["motif"]) == sorted(r["kinds"]) == ["jisha", "kan", "other", "park", "station"]
    seqs, shapes = set(), set()
    for k, m in r["motif"].items():
        fs = [n[0] for n in m["notes"]]
        assert 2 <= len(fs) <= 4, k
        assert 0 < r["dur"][k] <= 0.9, k
        assert m["peak"] <= 0.05 and m["wave"] in ("sine", "triangle"), k
        assert all(200 <= f <= 2000 for f in fs), k
        seqs.add(tuple(fs))
        shapes.add((m["wave"], tuple(round(b / a, 3) for a, b in zip(fs, fs[1:]))))
    assert len(seqs) == 5 and len(shapes) == 5   # 音の 高さの 並びも、形（音色と 音の 間）も 5つ とも ちがう
    assert r["hasCoda"] is False                      # カードの 足しの 音は 無い
    assert r["wait"] == [0.45, 2.5, 1.4]              # 着いた 音は 0.45秒 より 待つ なら 鳴らさない・カードの 音（1.36秒で 止まる）は 1.4秒と 見る
    assert 6 <= len(r["tune"]["notes"]) <= 9 and 0 < r["tuneDur"] <= 2.5 and r["tune"]["peak"] <= 0.05
    # もう ある 音（セットが そろった 音・カードを 取った 音・金の 米つぶ）と 同じ 並びに しない
    old = [tuple(round(f) for f in r["jingle"]), (784, 988, 1319), (784, 988, 1319, 1568), (1320, 1980)]
    for spec in list(r["motif"].values()) + [r["tune"]]:
        assert tuple(round(n[0]) for n in spec["notes"]) not in old


@pytest.mark.parametrize("city", CITIES)
def test_every_real_spot_maps_to_the_same_group_as_the_card_chips(city):
    spots = spots_of(city)
    r = node(f"""
const b = boot({{ ed: '{city}', spots: real('{city}') }}), S = b.S, C = b.window.nsgCityCards;
out(b.spots.map(s => [s.id, S.catOf(s.cat), S.catOf(s.cat, C.CATS), C.catOfPlace(s.name, b.spots)]));
""")
    assert len(r) == len(spots) >= 20
    for (sid, alone, with_table, chip), s in zip(r, spots):
        want = GROUPS.get(s.get("cat"), "other")
        assert alone == with_table == chip == want, (sid, s.get("cat"))
    assert {row[1] for row in r} == {"station", "jisha", "park", "kan", "other"}   # 3つの まち とも 5つの なかまが ぜんぶ ある


@pytest.mark.parametrize("city", CITIES)
def test_arrival_plays_the_group_motif_once_for_real_spots(city):
    r = node(f"""
const rows = [];
for (const s of real('{city}')) {{
  const b = boot({{ ed: '{city}', spots: real('{city}') }});
  b.touch();
  const ok = b.window.nishioGo.checkinSpot(s.id);
  rows.push({{ id: s.id, ok, f: b.freqs(), want: b.S.MOTIF[b.S.catOf(s.cat)].notes.map(n => n[0]), wave: [...new Set(b.mine().map(o => o.type))], gains: b.audio.gains.length,
    peak: Math.max(...b.audio.gains.map(g => g.peak)), t0: Math.min(...b.mine().map(o => o.t0)), end: Math.max(...b.mine().map(o => o.stops[0])), n: b.S.state().n, resumed: b.audio.resumed, made: b.audio.made }});
}}
out(rows);
""")
    assert len(r) == len(spots_of(city))
    for row in r:
        assert row["ok"] is True and row["f"] == row["want"] and 2 <= len(row["f"]) <= 4, row["id"]
        assert row["gains"] == len(row["f"]) and row["peak"] <= 0.05 and len(row["wave"]) == 1
        assert 10 < row["t0"] <= 10.05 and row["end"] - row["t0"] <= 0.9   # すぐ 鳴り、0.9秒 までに 終わる
        assert row["n"]["motif"] == 1 and row["n"]["tune"] == 0 and row["resumed"] == 0 and row["made"] == 0


def test_revisit_plays_but_same_spot_is_not_repeated_within_ten_seconds():
    r = node("""
const b = boot({ spots: SPOTS, visits: { te: { t: 1 } } }), G = b.window.nishioGo;
b.touch();
G.checkinSpot('pa'); const a = b.mine().length;
b.adv(5); G.checkinSpot('pa'); const again = b.mine().length;          // 5秒 あと に 同じ 名所：鳴らし直さない
b.adv(6); G.checkinSpot('pa'); const later = b.mine().length;          // 11秒 あと：鳴る
b.adv(5); G.checkinSpot('te'); const back = b.mine().length;           // 前に めぐった 名所へ もどった：鳴る
out({ a, again, later, back, n: b.S.state().n });
""")
    assert (r["a"], r["again"], r["later"], r["back"]) == (3, 3, 6, 8)
    assert r["n"]["motif"] == 3 and r["n"]["ripple"] == 3


def test_detour_makes_no_motif_and_no_ripple():
    r = node("""
const b = boot({ spots: SPOTS }), G = b.window.nishioGo;
b.touch();
const ok = G.checkinDetour('pa'), ok2 = G.checkinDetour('st');
const quiet = { osc: b.audio.osc.length, rip: b.S.state().ripples.length, n: b.S.state().n };
b.adv(1); G.checkinSpot('te');                                          // ふつうに 着いた：鳴る（寄り道が 道を ふさいで いない）
out({ ok, ok2, quiet, after: b.freqs(), visits: Object.keys(b.visits).sort() });
""")
    assert r["ok"] is True and r["ok2"] is True and r["visits"] == ["pa", "st", "te"]
    assert r["quiet"]["osc"] == 0 and r["quiet"]["rip"] == 0 and r["quiet"]["n"]["motif"] == 0 and r["quiet"]["n"]["skip"] == 0
    assert r["after"] == [440, 659.25]


def test_real_city_spots_wrapper_and_this_wrapper_both_fire():
    r = node("""
const b = boot({ spots: SPOTS, realSpots: true }), G = b.window.nishioGo, X = b.window.nsgCitySpots;
b.touch();
const ok = G.checkinSpot('st'), st = X.state();
const d = G.checkinDetour('pa'), st2 = X.state();
out({ ed: st.ed, wrappedSpots: st.wrapped, wrapped: b.S.state().wrapped, ok, d, anim: st.anim && st.anim.id, anim2: st2.anim && st2.anim.id, counts: st2.counts, f: b.freqs(), calls: b.calls, rip: b.S.state().ripples.length });
""")
    assert r["ed"] == "okazaki" and r["wrappedSpots"] is True and r["wrapped"]["game"] is True
    assert r["ok"] is True and r["d"] is True and r["calls"] == ["st", "pa"]            # もとの 関数は 1回ずつ
    assert r["anim"] == "st" and r["anim2"] == "pa" and r["counts"] == {"st": 1, "pa": 1}   # 名所の かざり（city-spots.js）も 動いた
    assert r["f"] == [783.99, 1046.5] and r["rip"] == 1                                 # 着いた 音は 1回 だけ・寄り道は 音なし


def test_game_is_marked_wrapped_only_when_a_function_was_wrapped():
    r = node("""
const b = boot({ spots: SPOTS, before: x => { x.keep = { a: x.window.nishioGo.checkinSpot, d: x.window.nishioGo.checkinDetour }; x.window.nishioGo.checkinSpot = null; x.window.nishioGo.checkinDetour = undefined; } });
const w0 = b.S.state().wrapped.game;
b.window.nishioGo.checkinSpot = b.keep.a; b.window.nishioGo.checkinDetour = b.keep.d;
b.wfire('load'); b.touch();
const w1 = b.S.state().wrapped.game, ok = b.window.nishioGo.checkinSpot('st');
out({ w0, w1, ok, f: b.freqs() });
""")
    assert r == {"w0": False, "w1": True, "ok": True, "f": [783.99, 1046.5]}


# ---- 音を 出さない とき（🔇・さわる 前・止まった 出口・かくれて いる）と、音の かわりの 輪 ----
@pytest.mark.parametrize("case,ripples", [
    ("untouched", 1), ("flag", 1), ("bgm0", 1), ("sfxfalse", 1), ("suspended", 1), ("closed", 1), ("nopixel", 1), ("hidden", 0),
    ("bgmoff", 1), ("nomatsuri", 1), ("ctxnull", 1)])
def test_silent_cases_never_ask_create_or_resume(case, ripples):
    r = node(f"""
const store = new Map(), c = '{case}';
if (c === 'bgm0') store.set('okazaki-go:bgm', '0');
if (c === 'sfxfalse') store.set('okazaki-go:nsg_bgm', 'false');
const b = boot({{ spots: SPOTS, store, state: c === 'suspended' ? 'suspended' : c === 'closed' ? 'closed' : 'running', bgm: c === 'bgmoff' ? false : c === 'nomatsuri' ? 'none' : true, noCtx: c === 'ctxnull' }});
if (c === 'flag') b.window.NSG_SFX_OFF = true;
if (c === 'nopixel') b.window.nishioPixel.soundContext = null;
if (c !== 'untouched') b.touch();
if (c === 'hidden') b.document.hidden = true;
const ok = b.window.nishioGo.checkinSpot('st');
out({{ ok, osc: b.audio.osc.length, asked: b.audio.asked, resumed: b.audio.resumed, made: b.audio.made, rip: b.S.state().ripples.length, muted: b.S.muted() }});
""")
    assert r["ok"] is True and r["osc"] == 0 and r["resumed"] == 0 and r["made"] == 0
    assert r["rip"] == ripples
    if case in ("untouched", "flag", "bgm0", "sfxfalse", "hidden", "nopixel", "bgmoff", "nomatsuri"):
        assert r["asked"] == 0   # 音の 出口を 聞き も しない（聞くと 無い ときに 作られる）。BGM が 動いて いない 間も 聞かない
    assert r["muted"] is (case in ("flag", "bgm0", "sfxfalse"))


def test_mute_toggle_is_read_at_each_arrival():
    r = node("""
const b = boot({ spots: SPOTS }), G = b.window.nishioGo;
b.touch();
b.window.NSG_SFX_OFF = true; b.store.set('okazaki-go:bgm', '0'); G.checkinSpot('st'); const off = b.mine().length;
b.window.NSG_SFX_OFF = false; b.store.set('okazaki-go:bgm', '1'); G.checkinSpot('pa'); const on = b.mine().length;
out({ off, on, keys: [...b.store.keys()].sort() });
""")
    assert r["off"] == 0 and r["on"] == 3
    assert r["keys"] == ["okazaki-go:bgm"]   # 🔊／🔇 の 保存は 読む だけ（書かない）


@pytest.mark.parametrize("ls", ["throw", "bad", "none"])
def test_works_without_storage(ls):
    r = node(f"""
const b = boot({{ spots: SPOTS.slice(0, 2), ls: '{ls}' }}), G = b.window.nishioGo;
b.touch();
G.checkinSpot('st'); const first = b.freqs();
b.adv(5); G.checkinSpot('te'); const all = b.freqs().slice(first.length);
out({{ first, all, tune: b.S.TUNE.notes.map(n => n[0]), st: b.S.state() }});
""")
    assert r["first"] == [783.99, 1046.5] and r["all"] == r["tune"]
    assert r["st"]["all"] is True and r["st"]["n"]["tune"] == 1


def test_audio_errors_never_change_the_game_result():
    r = node("""
const b = boot({ spots: SPOTS, cards: [{ file: 'a.png', place: 'えき', meisho: 1 }], got: ['a.png'], visits: { te: { t: 1 } } }), G = b.window.nishioGo;
b.touch(); b.audio.boom = true;
const a = G.checkinSpot('st'), d = G.checkinDetour('pa'), t = b.window.nsgCityCards.took([b.cards[0]], null, {});
b.window.nishioPixel.soundContext = () => { throw new Error('x'); };
const a2 = G.checkinSpot('mu');
b.window.nishioPixel = null;
const a3 = G.checkinSpot('ca');
out({ a, d, t, a2, a3, visits: Object.keys(b.visits).sort() });
""")
    assert r["a"] is True and r["d"] is True and r["a2"] is True and r["a3"] is True and r["t"] == "えき"
    assert r["visits"] == ["ca", "mu", "pa", "st", "te"]


# ---- 重ねない：セットが そろった 音・カードの 音・自分の 音 ----
def test_motif_is_skipped_when_the_set_jingle_of_the_same_arrival_is_sounding():
    r = node("""
const b = boot({ spots: SPOTS }), G = b.window.nishioGo;
b.touch();
b.onCheck = () => { b.audio.by = 'jingle'; b.rang = b.window.nsgCitySets2.jingle(); b.audio.by = 'sound'; };   // 着いた 中で そろった 音が 鳴った
const ok = G.checkinSpot('st');
b.onCheck = null;
const J = b.audio.osc.filter(o => o.by === 'jingle'), jEnd = Math.max(...J.map(o => o.stops[0]));
const first = { m: b.mine().length, n: b.S.state().n, rip: b.S.state().ripples.length };
b.adv(0.4); G.checkinSpot('pa'); const still = b.mine().length;       // そろった 音の のこり 0.53秒：待たずに やめる
b.adv(0.2); G.checkinSpot('mu');                                       // のこり 0.33秒（＋ 間 0.08）：待って 鳴らす
const M = b.mine();
out({ ok, rang: b.rang, j: J.length, first, still, m: M.length, jEnd, mStart: Math.min(...M.map(o => o.t0)), now: b.audio.t, n: b.S.state().n });
""")
    assert r["ok"] is True and r["rang"] is True and r["j"] == 4
    assert r["first"]["m"] == 0 and r["first"]["n"]["skip"] == 1 and r["first"]["rip"] == 1   # 音は やめて 輪 だけ
    assert r["still"] == 0 and r["m"] == 3 and r["n"]["skip"] == 2 and r["n"]["motif"] == 1
    assert r["mStart"] >= r["jEnd"] and r["mStart"] - r["now"] <= 0.45 + 1e-9                 # そろった 音が 終わって から・待つ のは 0.45秒 まで


@pytest.mark.parametrize("hold", [True, False])
def test_jingle_that_fires_while_the_motif_sounds_cuts_the_motif(hold):
    r = node(f"""
const b = boot({{ spots: SPOTS, hold: {str(hold).lower()} }}), G = b.window.nishioGo;
b.touch();
G.checkinSpot('ca');                       // 4音（0・0.11・0.22・0.33秒）
b.adv(0.15);                                // 2音が 鳴って いる・2音は まだ
b.audio.by = 'jingle'; const rang = b.window.nsgCitySets2.jingle(); b.audio.by = 'sound';
const tj = b.audio.t, M = b.mine();
out({{ rang, tj, m: M.map(o => ({{ t0: o.t0, cut: !!(o.g && o.g.cut), faded: o.g.faded, held: o.g.held, cancelled: o.g.cancelled, last: o.stops[o.stops.length - 1] }})), st: b.S.state() }});
""")
    assert r["rang"] is True and len(r["m"]) == 4
    for o in r["m"]:
        assert o["cancelled"] == 0                                          # 予定を 消す だけ（大きさが 山へ もどる）は しない
        if o["t0"] > r["tj"]:
            assert o["cut"] is True and o["last"] == 0                      # まだの 音：鳴らさない
        elif hold:
            assert o["held"] == r["tj"] and o["faded"] == r["tj"] and o["last"] <= r["tj"] + 0.05 + 1e-9   # いまの 大きさ から 0.05秒で 消す
        else:
            assert o["cut"] is True and o["faded"] is None and o["last"] <= r["tj"] + 0.05 + 1e-9          # それが できない 出口：すぐ 外す
    assert r["st"]["live"] == 0 and r["st"]["n"]["cut"] == 1


def test_own_sounds_do_not_overlap_and_skip_when_the_wait_is_over_045():
    r = node("""
const b = boot({ spots: SPOTS }), G = b.window.nishioGo;
b.touch();
G.checkinSpot('te');                        // 2音・0.88秒
G.checkinSpot('pa'); const same = b.mine().length;          // 同じ しゅんかん：0.45秒 より 待つ ので 鳴らさない
b.adv(0.4); G.checkinSpot('sh'); const mid = b.mine().length;   // のこり 0.51秒：鳴らさない
b.adv(0.2); G.checkinSpot('mu');                              // のこり 0.31秒（＋ 間 0.08）：待って 鳴らす
const M = b.mine();
out({ same, mid, n: M.length, spans: M.map(o => [o.t0, o.stops[0]]), now: b.audio.t, st: b.S.state() });
""")
    assert r["same"] == 2 and r["mid"] == 2 and r["n"] == 5
    assert r["st"]["n"]["motif"] == 2 and r["st"]["n"]["skip"] == 2 and r["st"]["n"]["ripple"] == 4   # 鳴らさなかった 着きにも 輪は 出る
    first_end = max(s[1] for s in r["spans"][:2])
    assert min(s[0] for s in r["spans"][2:]) >= first_end and min(s[0] for s in r["spans"][2:]) - r["now"] <= 0.45 + 1e-9


# ---- B：カードには 何も 足さない（もとの 音と 重ねない だけ）----
CARDS = """
const CARDS = [{ file: 'e1.png', place: 'えき', meisho: 1, tile: { x: 12, y: 8 }, dx: 0.5, dy: 0.25 }, { file: 'e2.png', place: 'えき', meisho: 1, tile: { x: 12, y: 8 } },
  { file: 't1.png', place: 'おてら', meisho: 1, tile: { x: 3, y: 4 } }, { file: 'x1.png', place: '', tile: { x: 1, y: 1 } }, { file: 'y1.png', place: 'みち', tile: { x: 2, y: 2 } }];
const card = f => CARDS.find(c => c.file === f);
"""


@pytest.mark.parametrize("take,got,opt", [
    (["e1.png"], ["e1.png"], "{}"),                       # その 名所の はじめての 1枚
    (["e2.png"], ["e1.png", "e2.png"], "{}"),             # その 名所の カードが そろった 1枚
    (["t1.png"], ["t1.png"], "{}"),
    (["x1.png"], ["x1.png"], "{}"),
    (["e1.png"], ["e1.png"], "{ gift: true }"),
    (["e1.png"], ["e1.png"], "{ walking: true }"),
])
def test_card_pickup_adds_no_sound_and_no_ripple(take, got, opt):
    r = node(CARDS + f"""
const b = boot({{ spots: SPOTS, cards: CARDS, got: {json.dumps(got)}, visits: {{ te: {{ t: 1 }} }} }});
b.touch();
const res = b.window.nsgCityCards.took({json.dumps(take)}.map(card), null, {opt});
b.adv(3);
out({{ osc: b.audio.osc.length, asked: b.audio.asked, rip: b.S.state().ripples.length, n: b.S.state().n, resType: typeof res }});
""")
    assert r["osc"] == 0 and r["asked"] == 0 and r["rip"] == 0 and r["resType"] == "string"
    assert r["n"] == {"motif": 0, "tune": 0, "skip": 0, "cut": 0, "ripple": 0}


@pytest.mark.parametrize("hold", [True, False])
def test_card_pickup_cuts_a_sounding_motif(hold):
    r = node(CARDS + f"""
const b = boot({{ spots: SPOTS, cards: CARDS, got: ['x1.png'], hold: {str(hold).lower()} }}), G = b.window.nishioGo;
b.touch();
G.checkinSpot('ca'); b.adv(0.15);
b.window.nsgCityCards.took([card('x1.png')], null, {{}});            // もとの カードの 音が 鳴りだす
const tc = b.audio.t, A = b.mine().map(o => ({{ t0: o.t0, cut: !!(o.g && o.g.cut), held: o.g.held, last: o.stops[o.stops.length - 1] }}));
out({{ tc, A, n: b.S.state().n, live: b.S.state().live }});
""")
    assert len(r["A"]) == 4 and r["n"]["cut"] == 1 and r["live"] == 0
    for o in r["A"]:
        if o["t0"] > r["tc"]:
            assert o["cut"] and o["last"] == 0
        else:
            assert (o["held"] == r["tc"] if hold else o["cut"]) and o["last"] <= r["tc"] + 0.05 + 1e-9


@pytest.mark.parametrize("after,plays", [(0.0, False), (0.5, False), (0.9, False), (1.1, True), (1.5, True)])
def test_arrival_after_a_card_pickup_plays_only_when_the_wait_is_at_most_045(after, plays):
    # カードの 音は 取って から 1.4秒。着いた とき の のこり ＋ 間 0.08秒 が 0.45秒 より 長ければ 鳴らさない（輪 だけ）
    r = node(CARDS + f"""
const b = boot({{ spots: SPOTS, cards: CARDS, got: ['x1.png'] }}), G = b.window.nishioGo;
b.touch();
b.window.nsgCityCards.took([card('x1.png')], null, {{}});
const tc = b.audio.t;
b.adv({after}); const ok = G.checkinSpot('st');
const M = b.mine();
out({{ ok, tc, now: b.audio.t, f: b.freqs(), t0: M.length ? Math.min(...M.map(o => o.t0)) : null, n: b.S.state().n, rip: b.S.state().ripples.length }});
""")
    assert r["ok"] is True and r["rip"] == 1
    if plays:
        assert r["f"] == [783.99, 1046.5] and r["t0"] >= r["tc"] + 1.4 and r["t0"] - r["now"] <= 0.45 + 1e-9 and r["n"]["skip"] == 0
    else:
        assert r["f"] == [] and r["n"]["skip"] == 1 and r["n"]["motif"] == 0


def test_first_tap_gift_card_is_remembered_before_the_bgm_runs():
    # はじめの タップ：カードの 音が 先に 鳴りだし、BGM は その あと に 動きだす。0.5秒 あと に 着いても 重ねない
    r = node(CARDS + """
const b = boot({ spots: SPOTS, cards: CARDS, got: ['e1.png'], bgm: false }), G = b.window.nishioGo;
b.touch();
b.window.nsgCityCards.took([card('e1.png')], null, { gift: true });
const asked = b.audio.asked;
b.window.nsgEditionMatsuri.state.running = true;
b.adv(0.5); G.checkinSpot('st'); const early = b.mine().length;
b.adv(0.6); G.checkinSpot('pa');
out({ asked, early, f: b.freqs(), n: b.S.state().n });
""")
    assert r["asked"] == 0 and r["early"] == 0 and r["f"] == [659.25, 783.99, 987.77] and r["n"]["skip"] == 1


# ---- C：ぜんぶ めぐった ふし（まちに 1回）----
@pytest.mark.parametrize("city", CITIES)
def test_all_visited_tune_plays_once_ever_for_the_real_table(city):
    r = node(f"""
const store = new Map(), spots = real('{city}');
let b = boot({{ ed: '{city}', spots, store }}), G = b.window.nishioGo;
b.touch();
const tunes = [];
for (const s of spots) {{ b.adv(30); const k = b.mine().length; G.checkinSpot(s.id); tunes.push(b.S.state().n.tune); b.lastN = b.mine().length - k; }}
const M = b.mine().slice(-b.lastN), lastF = M.map(o => Math.round(o.f * 100) / 100);
const saved = store.get('{city}-go:snd'), keys = [...store.keys()];
// 開き直す：記録を 消して もう 1回 ぜんぶ めぐっても、ふしは 鳴らさない（まちに 1回）
const b2 = boot({{ ed: '{city}', spots, store }}); b2.touch();
for (const s of spots) {{ b2.adv(30); b2.window.nishioGo.checkinSpot(s.id); }}
out({{ n: spots.length, tunes, lastF, want: b.S.TUNE.notes.map(x => x[0]), span: Math.max(...M.map(o => o.stops[0])) - Math.min(...M.map(o => o.t0)), motifs: b.S.state().n.motif,
  saved, keys, again: b2.S.state().n, all2: b2.S.state().all }});
""")
    assert r["tunes"] == [0] * (r["n"] - 1) + [1]           # さいごの 1か所で だけ
    assert r["lastF"] == r["want"] and 6 <= len(r["lastF"]) <= 9 and r["span"] <= 2.5
    assert r["motifs"] == r["n"] - 1                         # その 着きでは なかまの 音は 鳴らさない（ふし だけ）
    assert json.loads(r["saved"]) == {"v": 1, "all": 1} and r["keys"] == [f"{city}-go:snd"]
    assert r["again"]["tune"] == 0 and r["again"]["motif"] == r["n"] and r["all2"] is True


@pytest.mark.parametrize("case", ["muted", "hidden", "suspended", "untouched", "bgmoff", "ctxnull"])
def test_all_visited_moment_is_marked_even_when_silent_and_never_plays_late(case):
    r = node(f"""
const store = new Map(), spots = SPOTS.slice(0, 3), c = '{case}';
const opt = {{ spots, store, visits: {{ st: {{ t: 1 }}, te: {{ t: 1 }} }}, state: c === 'suspended' ? 'suspended' : 'running', bgm: c !== 'bgmoff', noCtx: c === 'ctxnull' }};
const b = boot(opt), G = b.window.nishioGo;
if (c !== 'untouched') b.touch();
if (c === 'muted') b.window.NSG_SFX_OFF = true;
if (c === 'hidden') b.document.hidden = true;
G.checkinSpot('sh');
const at = {{ osc: b.audio.osc.length, saved: store.get('okazaki-go:snd'), all: b.S.state().all }};
// あとで 音が 出せる ように なって から 着いても、ふしは 鳴らさない
b.window.NSG_SFX_OFF = false; b.document.hidden = false; b.audio.state = 'running'; b.window.nsgEditionMatsuri.state.running = true; opt.noCtx = false; b.touch();
b.adv(60); G.checkinSpot('st');
out({{ at, later: b.freqs(), n: b.S.state().n }});
""")
    assert r["at"]["osc"] == 0 and json.loads(r["at"]["saved"]) == {"v": 1, "all": 1} and r["at"]["all"] is True
    assert r["later"] == [783.99, 1046.5] and r["n"]["tune"] == 0


def test_all_visited_needs_a_first_visit_of_the_last_spot_and_tolerates_bad_storage():
    r = node("""
const rows = {};
for (const [name, text] of [['empty', null], ['broken', '{oops'], ['old', '{"v":0,"all":1}'], ['shape', '[1]'], ['done', '{"v":1,"all":1}']]) {
  const store = new Map(); if (text !== null) store.set('okazaki-go:snd', text);
  const b = boot({ spots: SPOTS.slice(0, 2), store, visits: { st: { t: 1 } } });
  b.touch(); b.window.nishioGo.checkinSpot('te');
  rows[name] = b.S.state().n.tune;
}
// もう ぜんぶ めぐって いた 人（この 部品が 入る 前から）：もどって 着いても ふしは 鳴らさない・「鳴らした」とも 書かない
const store = new Map(), b = boot({ spots: SPOTS.slice(0, 2), store, visits: { st: { t: 1 }, te: { t: 1 } } });
b.touch(); b.window.nishioGo.checkinSpot('te');
const p = b.S.parse, av = b.S.allVisited;
out({ rows, old: [b.S.state().n.tune, b.S.state().n.motif, store.size], parse: [p('{"v":1,"all":1}').all, p('').all, p('{"v":1,"all":"1"}').all, p('null').all],
  av: [av([], {}), av(null, {}), av([{ id: 'a' }], { a: 1 }), av([{ id: 'a' }, { id: 'b' }], { a: 1 }), av([{ id: 'constructor' }], {}), av([{ id: 'a' }], null)] });
""")
    assert r["rows"] == {"empty": 1, "broken": 1, "old": 1, "shape": 1, "done": 0}
    assert r["old"] == [0, 1, 0]
    assert r["parse"] == [True, False, False, False]
    assert r["av"] == [False, False, True, False, False, False]


@pytest.mark.parametrize("by", ["card", "jingle"])
@pytest.mark.parametrize("hold", [True, False])
def test_the_once_ever_tune_is_not_cut_by_a_card_pickup_or_a_set_jingle(by, hold):
    r = node(CARDS + f"""
const b = boot({{ spots: SPOTS, cards: CARDS, got: ['x1.png'], visits: Object.fromEntries(SPOTS.slice(1).map(s => [s.id, {{ t: 1 }}])), hold: {str(hold).lower()} }}), G = b.window.nishioGo;
b.touch();
G.checkinSpot(SPOTS[0].id);                                   // さいごの 1か所：ふし
const k = b.mine().length; b.adv(0.4);
if ('{by}' === 'card') b.window.nsgCityCards.took([card('x1.png')], null, {{}});
else {{ b.audio.by = 'jingle'; b.window.nsgCitySets2.jingle(); b.audio.by = 'sound'; }}
const M = b.mine();
out({{ k, want: b.S.TUNE.notes.length, m: M.map(o => ({{ cut: !!o.cut || !!(o.g && o.g.cut), held: o.g.held, faded: o.g.faded, cancelled: o.g.cancelled, stops: o.stops.length }})), st: b.S.state() }});
""")
    assert r["k"] == r["want"] and r["st"]["n"]["tune"] == 1 and r["st"]["n"]["cut"] == 0
    assert r["st"]["live"] >= r["want"] - 2 and r["st"]["all"] is True   # 鳴り おわった 音 だけ 片づいて いる
    for o in r["m"]:
        assert o["cut"] is False and o["held"] is None and o["faded"] is None and o["cancelled"] == 0 and o["stops"] == 1


def test_tune_waits_for_a_card_sound_longer_than_a_motif_would():
    r = node(CARDS + """
const b = boot({ spots: SPOTS, cards: CARDS, got: ['x1.png'], visits: Object.fromEntries(SPOTS.slice(1).map(s => [s.id, { t: 1 }])) }), G = b.window.nishioGo;
b.touch();
b.window.nsgCityCards.took([card('x1.png')], null, {});
const tc = b.audio.t; G.checkinSpot(SPOTS[0].id);
const M = b.mine();
out({ tc, n: M.length, want: b.S.TUNE.notes.length, t0: Math.min(...M.map(o => o.t0)), st: b.S.state().n });
""")
    assert r["n"] == r["want"] and r["st"]["tune"] == 1 and r["st"]["skip"] == 0
    assert r["tc"] + 1.4 <= r["t0"] <= r["tc"] + 2.5


def test_second_tab_does_not_replay_the_tune_after_the_first_tab_played_it():
    # 2つの タブ：どちらも 鳴らす 前に 開いて いる。1つめで ふしが 鳴った あと、2つめで ぜんぶ めぐっても 鳴らさない（着いた ときに 記録を 読み直す）
    r = node("""
const store = new Map(), rest = Object.fromEntries(SPOTS.slice(1).map(s => [s.id, { t: 1 }]));
const a = boot({ spots: SPOTS, store, visits: Object.assign({}, rest) }), b = boot({ spots: SPOTS, store, visits: Object.assign({}, rest) });
a.touch(); b.touch();
const before = b.S.state().all;
a.window.nishioGo.checkinSpot(SPOTS[0].id);
b.adv(20); const ok = b.window.nishioGo.checkinSpot(SPOTS[0].id);
out({ before, ok, a: a.S.state().n, b: b.S.state().n, ball: b.S.state().all, f: b.audio.osc.map(o => o.f), saved: store.get('okazaki-go:snd') });
""")
    assert r["before"] is False and r["ok"] is True
    assert r["a"]["tune"] == 1 and r["b"]["tune"] == 0 and r["b"]["motif"] == 1 and r["ball"] is True
    assert json.loads(r["saved"]) == {"v": 1, "all": 1}


def test_detour_that_completes_the_town_plays_the_tune_and_other_detours_stay_silent():
    r = node("""
const b = boot({ spots: SPOTS, visits: Object.fromEntries(SPOTS.slice(2).map(s => [s.id, { t: 1 }])) }), G = b.window.nishioGo;
b.touch();
G.checkinDetour(SPOTS[0].id); const one = { osc: b.audio.osc.length, rip: b.S.state().ripples.length };
b.adv(5); G.checkinDetour(SPOTS[1].id);
const st = b.S.state();
b.adv(30); G.checkinDetour(SPOTS[0].id);
out({ one, n: st.n, rip: st.ripples.length, m: b.mine().length, want: b.S.TUNE.notes.length, after: b.S.state().n });
""")
    assert r["one"] == {"osc": 0, "rip": 0}
    assert r["n"]["tune"] == 1 and r["n"]["motif"] == 0 and r["rip"] == 1 and r["m"] == r["want"]
    assert r["after"]["tune"] == 1 and r["after"]["motif"] == 0 and r["after"]["ripple"] == 1   # ふしの あとの 寄り道は また 静か


# ---- E：かくれて いる 間 ----
def test_nothing_starts_while_hidden_and_nothing_piles_up_for_the_return():
    r = node(CARDS + """
const b = boot({ spots: SPOTS, cards: CARDS, got: ['e1.png'], visits: { no: { t: 1 } } }), G = b.window.nishioGo;
b.touch();
b.document.hidden = true; b.fire('visibilitychange'); b.setState('suspended');
for (const s of SPOTS.slice(0, 5)) { b.clk.d += 1000; G.checkinSpot(s.id); }
b.window.nsgCityCards.took([card('e1.png')], null, {});
const hidden = { osc: b.audio.osc.length, rip: b.S.state().ripples.length, live: b.S.state().live };
b.document.hidden = false; b.fire('visibilitychange'); b.setState('running');
b.audio.t += 0.5;
out({ hidden, back: { osc: b.audio.osc.length, rip: b.S.state().ripples.length, live: b.S.state().live }, resumed: b.audio.resumed });
""")
    assert r["hidden"] == {"osc": 0, "rip": 0, "live": 0} and r["back"] == {"osc": 0, "rip": 0, "live": 0} and r["resumed"] == 0


@pytest.mark.parametrize("how", ["hidden", "suspended", "pagehide", "mute_suspends"])
def test_scheduled_notes_are_cancelled_when_the_page_hides_or_the_outlet_stops(how):
    r = node(f"""
const b = boot({{ spots: SPOTS.slice(0, 3), visits: {{ st: {{ t: 1 }}, te: {{ t: 1 }} }} }}), G = b.window.nishioGo, h = '{how}';
b.touch();
G.checkinSpot('sh');                     // ぜんぶ めぐった ふし（8音・2.2秒）
b.audio.t += 0.4;                         // 3音は 鳴りはじめた・5音は まだ
const before = b.S.state().live;
if (h === 'hidden') {{ b.document.hidden = true; b.fire('visibilitychange'); }}
if (h === 'suspended') b.setState('suspended');
if (h === 'pagehide') b.wfire('pagehide');
if (h === 'mute_suspends') {{ b.window.NSG_SFX_OFF = true; b.setState('suspended'); }}   // 🔇 を 押した：edition-matsuri.js が 出口を 止める
const M = b.mine().map(o => ({{ cut: !!(o.g && o.g.cut), last: o.stops[o.stops.length - 1] }}));
out({{ before, M, live: b.S.state().live, resumed: b.audio.resumed }});
""")
    assert r["before"] == 8 and len(r["M"]) == 8 and r["live"] == 0 and r["resumed"] == 0
    assert all(o["cut"] and o["last"] == 0 for o in r["M"])   # 8音 とも 出口から 外して 止めた：もどっても 鳴らない


def test_no_timers_frames_network_or_new_outlets_in_the_source():
    src = SRC.read_text(encoding="utf-8")
    code = "\n".join(line.split("//")[0] for line in src.splitlines())
    for word in ["setTimeout", "setInterval", "requestAnimationFrame", "fetch(", "XMLHttpRequest", "new Audio", "AudioContext", ".resume(", "preventDefault", "stopPropagation",
                 ".loop", "createBufferSource", "vibrate", "createElement", "innerHTML", "fillText", "strokeText", "await ", "async "]:
        assert word not in code, word
    # 版の ページ だけ・聞く だけの さわり（passive）
    assert "passive: true" in code and "['okazaki', 'anjo', 'hekinan']" in code


def test_gesture_listeners_only_listen():
    r = node("""
const b = boot({ spots: SPOTS });
const kinds = Object.keys(b.lis).sort(), before = b.S.state().touched;
b.prevented = 0; b.fire('touchend');
const left = ['pointerdown', 'keydown', 'touchend'].map(k => (b.lis[k] || []).length);
out({ kinds, before, after: b.S.state().touched, prevented: b.prevented, left, asked: b.audio.asked, opts: b.document.opts.map(o => (o === undefined ? null : o)) });
""")
    assert r["before"] is False and r["after"] is True and r["prevented"] == 0 and r["asked"] == 0
    assert {"pointerdown", "keydown", "touchend", "visibilitychange"} <= set(r["kinds"]) and "click" not in r["kinds"]
    assert r["left"] == [0, 0, 0]   # 聞き口は 1回で 外す（city-sets2.js の もの も 同じ）
    assert all(o is None or o is True or (o.get("passive") is True and o.get("capture") is True) for o in r["opts"])


# ---- D：音の かわりの 小さな 輪 ----
CANVAS = """
function canvas() {
  const c = { arcs: [], text: 0, saves: 0, restores: 0, globalAlpha: 1, lineWidth: 0, strokeStyle: '', strokes: [],
    save() { c.saves++; c.keep = c.globalAlpha; }, restore() { c.restores++; c.globalAlpha = c.keep; }, beginPath() {}, arc(x, y, r) { c.arcs.push([x, y, r, c.globalAlpha]); }, stroke() { c.strokes.push([c.lineWidth, c.strokeStyle]); },
    fillText() { c.text++; }, strokeText() { c.text++; }, fillRect() { c.text++; }, drawImage() { c.text++; } };
  return c;
}
const RECT = { left: 50, top: 20, width: 390, height: 600 };
"""


@pytest.mark.parametrize("calm", [False, True])
def test_ripple_is_two_small_rings_for_six_tenths_of_a_second(calm):
    r = node(CANVAS + f"""
const b = boot({{ spots: SPOTS, calm: {str(calm).lower()} }}), G = b.window.nishioGo, C = b.window.nsgCityCards, P = b.window.nishioPixel;
b.window.NSG_SFX_OFF = true;            // 🔇 でも 輪は 出る
G.checkinSpot('st');                    // lat 1, lng 1 → マス (100,100) → 画面 (50+995, 20+995) → 絵 (995*2, 995*2)
const frames = [];
for (const ms of [0, 100, 200, 300, 450, 590, 600, 700]) {{
  b.clk.t = 1000 + ms; const c = canvas();
  const res = C.draw(c, P, RECT, 2, 2, 16);
  frames.push({{ ms, res, arcs: c.arcs, text: c.text, saves: c.saves, restores: c.restores, alpha: c.globalAlpha, strokes: c.strokes.length, widths: [...new Set(c.strokes.map(s => s[0]))] }});
}}
out({{ frames, osc: b.audio.osc.length, left: b.S.state().ripples.length, direct: b.S.paint(canvas(), P, RECT, 2, 2, 16) }});
""")
    assert r["osc"] == 0 and r["left"] == 0 and r["direct"] == 0
    f = {x["ms"]: x for x in r["frames"]}
    assert all(x["res"] == 0 and x["text"] == 0 and x["saves"] == x["restores"] and x["alpha"] == 1 for x in r["frames"])   # もとの 返す 値・字や 絵は 描かない・こさを 残さない
    assert len(f[300]["arcs"]) == 2 and len(f[100]["arcs"]) == 1 and f[600]["arcs"] == [] and f[700]["arcs"] == []        # 2重の 輪・0.6秒で 消える
    for x in r["frames"]:
        for cx, cy, rad, a in x["arcs"]:
            assert (cx, cy) == (1990, 1990) and 0 < rad <= 16 * 0.9 * 2 + 1e-9 and 0 < a <= 0.85   # 名所の 所・1マス より 小さい 半径
        assert x["strokes"] == 2 * len(x["arcs"])
    inner = [f[ms]["arcs"][0][2] for ms in (100, 200, 300)]            # 内がわの 輪（0.45秒 まで）
    if calm:
        assert len(set(inner)) == 1 and len({a[2] for x in r["frames"] for a in x["arcs"]}) == 2   # 動きを へらす：大きさは 変えない（内と 外の 2つの 大きさ だけ）
        assert f[100]["arcs"][0][3] < f[200]["arcs"][0][3] and f[450]["arcs"][0][3] > f[590]["arcs"][0][3]   # こさ だけ（出て 消える）
        assert f[300]["arcs"][1][2] > f[300]["arcs"][0][2]
    else:
        assert inner == sorted(inner) and inner[0] < inner[-1]          # 広がる
        assert f[100]["arcs"][0][3] > f[300]["arcs"][0][3]              # うすく なる


def test_ripple_shapes_and_limits():
    r = node(CANVAS + """
const b = boot({ spots: SPOTS }), S = b.S, P = b.window.nishioPixel;
b.window.nishioGo.checkinSpot('st');
const bad = [S.paint(null, P, RECT, 2, 2, 16), S.paint(canvas(), null, RECT, 2, 2, 16), S.paint(canvas(), P, null, 2, 2, 16), S.paint(canvas(), P, RECT, 2, 2, 1)];
const c = canvas(); c.arc = () => { throw new Error('x'); };
b.clk.t += 200; const boom = S.paint(c, P, RECT, 2, 2, 16);
for (const s of SPOTS) { b.clk.d += 1; b.window.nishioGo.checkinSpot(s.id); }
out({ bad, boom, restored: c.saves === c.restores, many: S.state().ripples.length,
  ring: [S.ring(0, 0, false), S.ring(0.1, 1, false), S.ring(1, 0, false), S.ring(0.5, 0, true), S.ring(0.5, 1, true), S.ring(-1, 0, false), S.ring(NaN, 0, true)] });
""")
    assert r["bad"] == [0, 0, 0, 0] and r["boom"] == 0 and r["restored"] is True and r["many"] == 6
    assert r["ring"][0] == {"r": 0, "a": 0} and r["ring"][1] == {"r": 0, "a": 0} and r["ring"][2] == {"r": 0, "a": 0}
    assert r["ring"][3]["r"] == 0.6 and r["ring"][4]["r"] == 1 and r["ring"][5] == {"r": 0, "a": 0} and r["ring"][6] == {"r": 0, "a": 0}


# ---- ページ ----
def test_script_tag_only_in_the_three_city_pages():
    tag = '<script defer src="nishio-go/city-sound.js"></script>'
    for city in CITIES:
        html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
        assert html.count(tag) == 1 and html.count("city-sound") == 1
        assert html.index("nishio-go/city-cards.js") < html.index(tag) and html.index("nishio-go/city-sets2.js") < html.index(tag) and html.index(f"{city}-go/game.js") < html.index(tag)
    for other in ["nishio-go.html", "gamagori-go.html", "takahama-go.html", "kota-go.html", "index.html"]:
        assert "city-sound" not in (ROOT / other).read_text(encoding="utf-8"), other
    # エンジン・ほかの 部品の ファイルは この 部品を 知らない（外から 包む だけ）
    for f in ["nishio-go/pixel.js", "nishio-go/gotouchi-cards.js", "nishio-go/edition-matsuri.js", "nishio-go/city-cards.js", "nishio-go/city-sets2.js", "nishio-go/city-spots.js", "tools/playtest.js"]:
        assert "nsgCitySound" not in (ROOT / f).read_text(encoding="utf-8"), f


def test_doc_exists_and_lists_the_note_tables():
    doc = (ROOT / "docs" / "city-sound.md").read_text(encoding="utf-8")
    for word in ["783.99", "1046.5", "659.25", "1479.98", "-go:snd", "実機では 未確認", "耳では 確かめて いない"]:
        assert word in doc, word
