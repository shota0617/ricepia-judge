"""まちの 版（安城・碧南・岡崎・蒲郡・高浜・幸田）にも こよみ（季節）。

なおす 前：まちの 版の ページは nishio-go/season.js を 読んで いなかった ので、田んぼは 12月でも 緑の 青田（かかし つき）、桜・紅葉の 色も 出なかった。
小物の 表には 版の 見分けが 無く、西尾の 事実に もとづく 小物（吉良の赤馬・うなぎのぼり など）が ほかの まちにも 出て いた。
🔇 は <id>-go:bgm だけ 書き、エンジンの 効果音（<id>-go:nsg_bgm を 見る）は 鳴り つづけて いた。
ここは node で 動かして 確かめる（ブラウザは 使わない）。天気（weather.js＝外への 通信）は 入れない。
"""
import json
import re
import shutil
import subprocess
import tempfile
import os
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
CITIES = ("anjo", "hekinan", "okazaki", "gamagori", "takahama", "kota")
SOUND_CITIES = ("anjo", "hekinan", "okazaki")   # 🔊／🔇（edition-matsuri.js）が ある 版
NISHIO_ONLY = ("akauma", "unaginobori", "nodate", "daichouchin", "norihibi", "carnation", "chatsumi", "suisha")
pytestmark = pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")

# pixel.js から 使う 所 だけ を 切りだす（行は 書きかえない。無い 部品は 空に して、動きの 確かめで 落とす）
PRELUDE = r"""
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2], SRC = fs.readFileSync(path.join(root, 'nishio-go/pixel.js'), 'utf8');
const cut = (a, b) => { const i = SRC.indexOf(a); if (i < 0) return ''; const j = SRC.indexOf(b, i); if (j < 0) throw new Error('終わりが 無い：' + b); return SRC.slice(i, j); };
const line = a => { const i = SRC.indexOf(a); return i < 0 ? '' : SRC.slice(i, SRC.indexOf('\n', i) + 1); };
const scriptsOf = page => [...fs.readFileSync(path.join(root, page), 'utf8').matchAll(/<script([^>]*)\ssrc="([^"]+)"/g)].map(m => ({ src: m[2], defer: /\bdefer\b/.test(m[1]) }));
// ページが 読む 順に、エンジン（min/pixel.js）より 前の こよみ だけ を 本当に 動かす（読んで いない ページでは window.NISHIO_SEASON は 無い まま）
function seasonWindow(page, win) {
  for (const s of scriptsOf(page)) {
    if (/nishio-go\/min\/pixel\.js$/.test(s.src)) break;
    if (/nishio-go\/season\.js$/.test(s.src)) vm.runInContext(fs.readFileSync(path.join(root, s.src), 'utf8'), vm.createContext({ window: win }));
  }
  return win;
}
const CITY = line('const CITY_EDS = new Set(') + line('function cityEd() {');
const fixedDate = (y, m, d) => { const R = Date, t = new R(y, m - 1, d, 12).getTime(); return class extends R { constructor(...a) { if (a.length) super(...a); else super(t); } static now() { return t; } }; };
"""


def node(script):
    fd, tmp = tempfile.mkstemp(suffix=".js")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            fh.write(PRELUDE + script)
        done = subprocess.run(["node", tmp, str(ROOT)], capture_output=True, text=True)
        assert done.returncode == 0, done.stderr[-2000:]
        return json.loads(done.stdout)
    finally:
        os.unlink(tmp)


def scripts(page):
    html = (ROOT / page).read_text(encoding="utf-8")
    return [(m.group(2), "defer" in m.group(1).split()) for m in re.finditer(r'<script([^>]*)\ssrc="([^"]+)"', html)]


@pytest.mark.parametrize("city", CITIES)
def test_city_page_loads_calendar_before_engine(city):
    tags = scripts(city + "-go.html")
    srcs = [s for s, _ in tags]
    assert srcs.count("nishio-go/season.js") == 1, city + "：こよみを 1回 読む"
    assert srcs.index("nishio-go/season.js") < srcs.index("nishio-go/min/pixel.js"), city + "：エンジンより 前に 読む"
    # まちの 版の スクリプトは ぜんぶ defer（書いた 順に 動く）。こよみ だけ defer で ない と 順が 変わり、画面を 止める
    assert dict(tags)["nishio-go/season.js"] is True and dict(tags)["nishio-go/min/pixel.js"] is True, city
    assert "nishio-go/weather.js" not in srcs, city + "：本物の 天気（外への 通信）は 入れない"


def test_nishio_page_order_is_unchanged():
    srcs = [s for s, _ in scripts("nishio-go.html")]
    assert srcs.index("nishio-go/season.js") < srcs.index("nishio-go/min/pixel.js")
    assert srcs.count("nishio-go/season.js") == 1


SEASON = r"""
function stage(page, y, m, d) {
  const win = seasonWindow(page, {});
  const ctx = vm.createContext({ window: win, Date: fixedDate(y, m, d) });
  vm.runInContext(cut('const KO = window.NISHIO_SEASON;', 'let seasonKey = seasonNow();') + 'seasonNow();', ctx);
  return vm.runInContext('[PADDY_TILE, KOYO, SAKURA, PADDY_COL]', ctx);
}
"""


@pytest.mark.parametrize("city", CITIES)
def test_december_fields_are_not_summer_in_city(city):
    out = node(SEASON + "console.log(JSON.stringify([1, 4, 5, 6, 8, 10, 12].map(m => stage('%s-go.html', 2026, m, 13))));" % city)
    tiles = [r[0] for r in out]
    assert tiles[-1] == "stubble", city + "：12月の 田んぼは 刈田（緑の 青田では ない）"
    assert tiles == ["stubble", "soil", "flooded", "flooded", "green", "gold", "stubble"], city
    assert out[-1][3] != out[4][3], "色も 夏と ちがう"


def test_city_calendar_matches_nishio_every_month_and_blossoms():
    out = node(SEASON + """
const days = []; for (let m = 1; m <= 12; m++) days.push([m, 13]); days.push([4, 1], [11, 20], [12, 10], [12, 11], [3, 24]);
console.log(JSON.stringify(days.map(([m, d]) => [stage('nishio-go.html', 2026, m, d), stage('anjo-go.html', 2026, m, d), stage('kota-go.html', 2026, m, d)])));""")
    for nishio, anjo, kota in out:
        assert anjo == nishio and kota == nishio, "まちの 版も 西尾と 同じ こよみ"
    assert out[12][1][2] is True and out[13][1][1] is True, "4/1 は 桜・11/20 は 紅葉"
    assert out[14][1][1] is True and out[15][1][1] is False and out[16][1][2] is False


DECO = r"""
function lists(id, month, tile) {
  const win = id === undefined ? {} : { NSG_EDITION: { id } };
  const ctx = vm.createContext({ window: win, Date, Math, Map, Set, document: { getElementById: () => null } });
  vm.runInContext(line('const C = { G: 0, F: 1,') + 'let PADDY_TILE = ' + JSON.stringify(tile || 'green') + ';' + cut('const DECO = { img: null', 'function loadDeco() {') + cut('const decoLists = new Map();', '// てん茶の 覆い') + CITY, ctx);
  vm.runInContext('DECO.m = ' + month + ';', ctx);
  return vm.runInContext('Object.fromEntries(Object.keys(C).map(k => [k, (decoList(C[k]) || [0, []])[1]]))', ctx);
}
"""


@pytest.mark.parametrize("city", CITIES)
def test_nishio_only_props_never_appear_in_city(city):
    out = node(DECO + "const o = []; for (let m = 1; m <= 12; m++) for (const t of ['green', 'gold', 'flooded', 'soil', 'stubble']) o.push(lists('%s', m, t)); console.log(JSON.stringify(o));" % city)
    for by_code in out:
        for code, names in by_code.items():
            hit = [n for n in names if n in NISHIO_ONLY]
            assert not hit, "%s：%s の マスに 西尾 だけ の 小物 %s" % (city, code, hit)


def test_generic_seasonal_props_stay_in_city_and_order_is_kept():
    out = node(DECO + "console.log(JSON.stringify({ c: [1, 3, 5, 6, 8, 9, 10, 12].map(m => lists('okazaki', m)), n: [1, 3, 5, 6, 8, 9, 10, 12].map(m => lists(undefined, m)) }));")
    months = dict(zip([1, 3, 5, 6, 8, 9, 10, 12], out["c"]))
    assert "kadomatsu" in months[1]["T"] and "tako" in months[1]["G"]
    assert "nanohana" in months[3]["G"] and "tsukushi" in months[3]["G"]
    assert "koinobori" in months[5]["T"] and "ajisai" in months[6]["G"]
    assert "himawari" in months[8]["G"] and "higanbana" in months[9]["G"]
    assert "kosumosu" in months[10]["G"] and "kaki" in months[10]["G"] and "xmas" in months[12]["T"]
    for city, nishio in zip(out["c"], out["n"]):
        for code in nishio:
            assert city[code] == [n for n in nishio[code] if n not in NISHIO_ONLY], code + "：ほかの 小物と 並びは 西尾と 同じ"


def test_nishio_keeps_its_own_props():
    out = node(DECO + "console.log(JSON.stringify([lists(undefined, 8), lists('shop', 5), lists('city', 12), lists(undefined, 5)]));")
    assert {"akauma", "unaginobori", "nodate", "daichouchin"} <= set(out[0]["T"]), "西尾（8月）の まち"
    assert out[0]["N"] == ["carnation"] and "chatsumi" in out[1]["E"], "西尾の 版（shop）も 西尾の あつかい"
    assert "norihibi" in out[2]["A"] and "chatsumi" in out[3]["E"]


def test_calendar_does_not_change_city_movement():
    out = node(r"""
function ground(id, tile) {
  const win = id === undefined ? {} : { NSG_EDITION: { id } };
  const ctx = vm.createContext({ window: win, Math });
  vm.runInContext(line('const C = { G: 0, F: 1,') + 'let PADDY_TILE = ' + JSON.stringify(tile) + '; const codeAt = () => C.F;' + cut('const GROUND = {', '// いまの天気') + cut('function groundAt(x, y) {', '// ころころコンボ') + CITY, ctx);
  return vm.runInContext('(() => { const g = groundAt(3, 4); return [Object.keys(GROUND).find(k => GROUND[k] === g), g.drag, g.crr]; })()', ctx);
}
const tiles = ['green', 'gold', 'flooded', 'soil', 'stubble'];
console.log(JSON.stringify({ city: ['anjo', 'hekinan', 'okazaki', 'gamagori', 'takahama', 'kota'].map(id => tiles.map(t => ground(id, t))), nishio: tiles.map(t => ground(undefined, t)) }));""")
    for rows in out["city"]:
        assert all(r == rows[0] for r in rows), "まちの 版：田んぼの 転がり方は 月で 変わらない"
        assert rows[0][0] == "grass", "いままで（青田の 草）と 同じ 地面"
    assert [r[0] for r in out["nishio"]] == ["grass", "grass", "water", "mud", "grass"], "西尾は いままで どおり（水の 田は ぱしゃぱしゃ・田おこしは どろ）"


SOUND = r"""
// 本物に 近い 形：<版>-go/edition.js の 保存の 名前空間 → エンジンの 効果音の 所 → edition-matsuri.js
function page(id, store, opt = {}) {
  const made = [];
  const any = () => new Proxy(function () {}, { get: (t, k) => (k === 'then' ? undefined : k === Symbol.toPrimitive ? () => 0 : any()), apply: () => any(), set: () => true });
  class AC {
    constructor() { this.osc = 0; this.src = 0; this.state = 'running'; this.currentTime = 0; this.sampleRate = 8; this.destination = {}; this.gains = []; made.push(this); }
    createOscillator() { this.osc++; return any(); }
    createBufferSource() { this.src++; return any(); }
    createGain() { const g = { gain: { value: 1, target: null, setValueAtTime() {}, exponentialRampToValueAtTime() {}, setTargetAtTime(v) { this.target = v; } }, connect() {} }; this.gains.push(g); return g; }
    createBiquadFilter() { return { frequency: { value: 0, setTargetAtTime() {} }, Q: { value: 0 }, connect() {} }; }
    createBuffer(c, n) { return { getChannelData: () => new Float32Array(n) }; }
    resume() { return Promise.resolve(); } suspend() { return Promise.resolve(); }
  }
  const listeners = {}, buttons = [];
  const el = tag => ({ tag, style: {}, hidden: false, attrs: {}, on: {}, setAttribute(k, v) { this.attrs[k] = v; }, addEventListener(t, f) { this.on[t] = f; }, getContext: () => any(), after() {}, append() {}, getBoundingClientRect: () => ({ width: 0, height: 0, left: 0, top: 0, right: 0 }) });
  const ls = {
    getItem(k) { if (opt.noRead) throw new Error('読めない'); return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { if (opt.noWrite) throw new Error('書けない'); store[k] = String(v); },
    removeItem(k) { delete store[k]; },
  };
  const document = { hidden: false, body: { append(b) { buttons.push(b); } }, createElement: el, getElementById: () => null, querySelector: () => null, addEventListener(t, f) { (listeners[t] = listeners[t] || []).push(f); }, removeEventListener() {} };
  const win = { AudioContext: AC, localStorage: ls, NISHIO_REGION: { cities: [{ id }] }, document };
  const ctx = vm.createContext({ window: win, document, Math, JSON, Promise, Object, String, Number, Float32Array, Date, console,
    requestAnimationFrame: () => 0, setInterval: () => 1, clearInterval() {}, setTimeout: () => 0, clearTimeout() {}, navigator: {},
    fetch: () => (opt.slow ? new Promise(() => {}) : Promise.resolve({ ok: true, json: async () => ({ spots: [] }) })) });
  vm.runInContext(fs.readFileSync(path.join(root, id + '-go/edition.js'), 'utf8'), ctx);
  vm.runInContext('const WX_ROLL = {}, wxKind = () => "";' + cut('let kotoCtx = null;', '// 転がり方のバリエーション') + cut('const rumble = { g: null, f: null };', '{   // 転がる音が 初回から'), ctx);
  vm.runInContext(fs.readFileSync(path.join(root, id + '-go/matsuri.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(root, 'nishio-go/edition-matsuri.js'), 'utf8'), ctx);
  const sfx = () => made.find(a => a === vm.runInContext('kotoCtx', ctx));
  return {
    store, buttons, settle: () => new Promise(r => setImmediate(() => setImmediate(() => setImmediate(r)))),
    // 効果音を ひととおり 鳴らして、作られた 音の もと（オシレーター）の 数と、ころころの 音の 大きさを 返す
    play() {
      const before = sfx() ? sfx().osc : 0;
      vm.runInContext('kotoSound(1); boingSound(1); kotoSound(1, true); var __a = sfxCtx(); if (__a) __a.createOscillator();', ctx);
      const a = sfx(); let rumbleVol = null;
      if (a) { vm.runInContext('rumbleTick(5, { snd: 1, hz: 900 })', ctx); rumbleVol = vm.runInContext('rumble.g ? rumble.g.gain.target : null', ctx); }
      return { made: (a ? a.osc : 0) - before, rumble: rumbleVol };
    },
    click() { const b = buttons[0]; b.on.click(); return b.attrs['aria-pressed']; },
    label: () => (buttons[0] ? buttons[0].textContent : ''),
  };
}
"""


@pytest.mark.parametrize("city", SOUND_CITIES)
def test_mute_button_silences_generated_effects_and_persists(city):
    out = node(SOUND + """
(async () => {
  const id = '%s', store = {}, o = {};
  const a = page(id, store); await a.settle();
  o.first = a.play(); o.label0 = a.label();
  o.pressed = a.click(); o.muted = a.play(); o.label1 = a.label(); o.store1 = { ...store };
  const b = page(id, store); await b.settle();          // 開き直す
  o.reload = b.play(); o.label2 = b.label();
  o.pressed2 = b.click(); o.back = b.play(); o.store2 = { ...store };
  const c = page(id, store); await c.settle();          // 🔊 に もどした あと 開き直す
  o.reload2 = c.play();
  console.log(JSON.stringify(o));
})();""" % city)
    assert out["first"]["made"] == 5 and out["first"]["rumble"] > 0, "はじめは 鳴る（コトン・ぽよん〈2つ〉・低い コトン・ほかの 効果音・ころころ）"
    assert out["label0"] == "🔊" and out["label1"] == "🔇" and out["pressed"] == "false"
    assert out["muted"] == {"made": 0, "rumble": 0}, "🔇：その場で 作る 効果音は 1つも 作らない・ころころの 音は 0"
    assert out["store1"][city + "-go:bgm"] == "0" and out["store1"][city + "-go:nsg_bgm"] == "false"
    assert out["label2"] == "🔇" and out["reload"]["made"] == 0, "開き直しても 🔇 の まま"
    assert out["pressed2"] == "true" and out["back"]["made"] == 5 and out["back"]["rumble"] > 0, "🔊 で もどる"
    assert out["store2"][city + "-go:bgm"] == "1" and out["store2"][city + "-go:nsg_bgm"] == "true"
    assert out["reload2"]["made"] == 5


def test_mute_from_before_the_fix_and_slow_spots_are_respected():
    out = node(SOUND + """
(async () => {
  const o = {};
  const a = page('anjo', { 'anjo-go:bgm': '0' }); await a.settle();                      // 直す 前に 🔇 に した 人
  o.old = a.play(); o.oldStore = a.store;
  const b = page('hekinan', { 'hekinan-go:bgm': '0' }, { slow: true }); await b.settle();  // 名所の 読みこみが ずっと 来ない
  o.slow = b.play(); o.slowButton = b.buttons.length;
  console.log(JSON.stringify(o));
})();""")
    assert out["old"]["made"] == 0 and out["oldStore"]["anjo-go:nsg_bgm"] == "false"
    assert out["slow"]["made"] == 0, "読みこみを 待たずに 切って おく"


def test_missing_or_broken_storage_does_not_break_the_first_screen():
    out = node(SOUND + """
(async () => {
  const o = {};
  const a = page('okazaki', { 'okazaki-go:bgm': '{こわれた', 'okazaki-go:nsg_bgm': 'x' }); await a.settle();   // こわれた 値：鳴らす（はじめの 形）
  o.broken = a.play(); o.brokenLabel = a.label();
  const b = page('okazaki', {}, { noWrite: true }); await b.settle();                 // 書けない 端末：その 回の 🔇 は 効く
  o.nw0 = b.play(); b.click(); o.nw1 = b.play(); b.click(); o.nw2 = b.play();
  const c = page('okazaki', {}, { noRead: true, noWrite: true }); await c.settle();   // 読めも 書けも しない：止まらず ボタンが 出る
  o.none = c.buttons.length; o.noneLabel = c.label();
  console.log(JSON.stringify(o));
})();""")
    assert out["broken"]["made"] == 5 and out["brokenLabel"] == "🔊"
    assert out["nw0"]["made"] == 5 and out["nw1"] == {"made": 0, "rumble": 0} and out["nw2"]["made"] == 5
    assert out["none"] == 1 and out["noneLabel"] == "🔊"


def test_sound_switch_only_touches_sound():
    src = (ROOT / "nishio-go" / "edition-matsuri.js").read_text(encoding="utf-8")
    body = src[src.index("function syncSfx(id) {"):src.index("function startSound(config, festivals) {")]
    for word in ("setTimeout", "setInterval", "requestAnimationFrame", "nishioPixel", "roll"):
        assert word not in body, "音の 切りかえは 時間・動きを さわらない：" + word
    pixel = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")
    assert pixel.count("localStorage.getItem('nsg_bgm') === 'false'") == 4, "西尾の 🔊 の 見かた は そのまま"
