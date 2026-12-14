"""にしおさんぽGO：開いた だけで 近くの 写真を 百枚 以上 読まない（実プレイ検証 #141・#013）。

前は 写真ドットの 層（photodots.js）が、お米から 80マス 以内の 写真を ぜんぶ 読みはじめて いた。
西尾駅の まわり では 開いて 20秒で 134枚・5.8MB（出すのは その 中の 1枚 だけ。ご当地カードの 印が 出て いる 間は 1枚も 出さない）。
いまは 近い 順に 8枚 まで。カードの 印が 出て いる 間は 読みはじめない。カードの 部品が 来る とちゅうは 少し 待つ。
出す 1枚の えらび方（いちばん 近い 写真）は 変えない。
"""
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "nishio-go" / "photodots.js"

HARNESS = r"""
const fs = require('fs'), vm = require('vm');
const code = fs.readFileSync(process.argv[2], 'utf8');
// 写真 60枚：お米（0,0）から x = 1..60 マスに 1枚ずつ（みんな 80マス 以内）。場所は 1枚ずつ ちがう（かさねない）
const list = [], pre = [];
for (let i = 1; i <= 60; i++) { list.push({ file: 'p' + i + '_dot.png', name: '場所' + i }); pre.push([i - 1, 34.8 + i * 0.001, 137.05]); }
function run(opt) {
  let now = 0;
  const loads = [], draws = [], frames = [];
  class Image { constructor() { this.complete = false; this.naturalWidth = 0; } addEventListener() {} set src(v) { this._s = v; loads.push(v); this.complete = true; this.naturalWidth = 8; } get src() { return this._s; } }
  const ctx = { clearRect() {}, fillRect() {}, drawImage(im) { draws.push(im.src); }, set fillStyle(v) {}, set imageSmoothingEnabled(v) {} };
  const mkEl = () => ({ style: {}, width: 390, height: 844, setAttribute() {}, after() {}, getContext: () => ctx, getBoundingClientRect: () => ({ left: 0, top: 0, width: 390, height: 844 }) });
  const base = mkEl();
  const window = Object.assign({
    nishioPixel: { worldMode: false, roll: { x: 0, y: 0 }, toTile: (lat) => ({ x: Math.round((lat - 34.8) * 1000), y: 0 }), tileToClient: (x, y) => ({ x: 195 + x * 24, y: 422 + y * 24 }) },
  }, opt.win || {});
  const document = { hidden: false, getElementById: id => (id === 'pxCanvas' ? base : id === 'pxView' ? mkEl() : null), createElement: mkEl };
  const fetch = u => Promise.resolve({ ok: true, json: () => Promise.resolve(/photodots\.json$/.test(u) ? list : /photodot-pins\.json$/.test(u) ? { sig: SIG.v, pins: pre } : null) });
  const SIG = { v: '' };
  const sandbox = { window, document, fetch, Image, JSON, Promise, Map, Set, Math, Date, isFinite, performance: { now: () => now }, requestAnimationFrame: f => { frames.push(f); return 1; }, console };
  // 照合の 作りおき（photodot-pins.json）の しるしを、この 入力で 計算して おく（本物と 同じ 道を 通す）
  const probe = { window: {}, document: { getElementById: () => null }, fetch, Image, JSON, Promise, Map, Set, Math, Date, isFinite, performance: { now: () => 0 }, requestAnimationFrame() {} };
  vm.runInNewContext(code, probe);
  SIG.v = probe.window.nishioPhotoDotsMap.pinSig(list, null, null, null, null);
  vm.runInNewContext(code, sandbox);
  const step = (ms) => { now = ms; const f = frames.shift(); if (f) f(); };
  return new Promise(res => setTimeout(async () => {
    const out = [];
    for (const [ms, patch] of opt.steps) { Object.assign(window, patch || {}); step(ms); out.push({ loads: loads.length, files: loads.slice(), drawn: draws.slice(-1)[0] || null }); }
    res({ out, api: Object.keys(window.nishioPhotoDotsMap) });
  }, 20));
}
(async () => {
  const r = {};
  r.plain = await run({ steps: [[0], [16], [32]] });
  r.cardsOn = await run({ win: { nsgCardsOn: true }, steps: [[0], [16]] });
  r.coming = await run({ win: { __nsgWarm: {} }, steps: [[0], [1000], [2999], [3001]] });
  r.comingThenOn = await run({ win: { __nsgWarm: {} }, steps: [[0], [500, { nsgCardsOn: true }], [4000]] });
  r.lazyDone = await run({ win: { __nsgWarm: {}, __nsgLazyDone: true }, steps: [[0]] });
  r.cardsLoaded = await run({ win: { nishioGotouchiCards: {} }, steps: [[0], [3001]] });
  // 純粋関数
  const w = {}; vm.runInNewContext(code, { window: w, document: { getElementById: () => null }, requestAnimationFrame() {}, performance: { now: () => 0 } });
  const M = w.nishioPhotoDotsMap;
  r.pick = M.preloadPick ? { max: M.PRELOAD_MAX, got: M.preloadPick([[9, 'c'], [1, 'a'], [4, 'b']]), many: M.preloadPick(Array.from({ length: 30 }, (_, i) => [30 - i, i])).length, empty: M.preloadPick(null) } : null;
  process.stdout.write(JSON.stringify(r));
})();
"""


def _run(src=SRC):
    fd, tmp = tempfile.mkstemp(suffix=".js")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            fh.write(HARNESS)
        done = subprocess.run(["node", tmp, str(src)], capture_output=True, text=True, cwd=ROOT, timeout=60)
    finally:
        os.unlink(tmp)
    assert done.returncode == 0, done.stderr
    return json.loads(done.stdout)


def test_only_the_nearest_few_photos_are_requested():
    got = _run()
    first = got["plain"]["out"][0]
    assert 1 <= first["loads"] <= 8, first["loads"]                       # 前は 60枚（80マス 以内 ぜんぶ）
    assert first["files"] == [f"nishio-go/photodots-s/p{i}_dot.webp" for i in range(1, 9)]   # 近い 順に 8枚・小さい 絵
    assert got["plain"]["out"][2]["loads"] == first["loads"]              # 同じ 場所に いる 間は ふやさない
    assert first["drawn"] == "nishio-go/photodots-s/p1_dot.webp"          # 出すのは いちばん 近い 1枚（今まで どおり）


def test_nothing_is_requested_while_card_marks_are_shown():
    got = _run()
    assert [s["loads"] for s in got["cardsOn"]["out"]] == [0, 0]          # 前は 60枚 読んで 1枚も 出さなかった
    assert got["cardsOn"]["out"][1]["drawn"] is None


def test_waits_a_moment_for_the_card_layer_then_shows_photos_anyway():
    got = _run()
    coming = got["coming"]["out"]
    assert [s["loads"] for s in coming[:3]] == [0, 0, 0]                  # カードの 部品が 来る とちゅう：3秒 までは 待つ
    assert coming[3]["loads"] == 8 and coming[3]["drawn"] == "nishio-go/photodots-s/p1_dot.webp"   # 来なければ 今まで どおり 写真を 出す
    assert [s["loads"] for s in got["comingThenOn"]["out"]] == [0, 0, 0]  # 待つ 間に 印が 出た：1枚も 読まない
    assert got["lazyDone"]["out"][0]["loads"] == 8                        # 部品を 読みおえて いて カードが 無い：待たない
    assert [s["loads"] for s in got["cardsLoaded"]["out"]] == [0, 8]      # カードの 部品は 来たが 印が 出ない：3秒 あとに 出す


def test_preload_pick_is_nearest_first_and_capped():
    pick = _run()["pick"]
    assert pick is not None, "preloadPick が 無い"
    assert pick["max"] == 8 and pick["got"] == ["a", "b", "c"] and pick["many"] == 8 and pick["empty"] == []


def _cache_for(path):
    conf = json.loads((ROOT / "vercel.json").read_text(encoding="utf-8"))
    out = None
    for h in conf["headers"]:
        if re.fullmatch(h["source"], path):
            for kv in h["headers"]:
                if kv["key"] == "Cache-Control":
                    out = kv["value"]
    return out


def test_small_pictures_of_nishio_are_cached_for_a_day():
    # 前は きまりが 無く、来る たびに 1枚ずつ 確かめ直して いた（#013）。岡崎の 小さい 絵と 同じ 長さ
    pic = sorted(p.name for p in (ROOT / "nishio-go" / "photodots-s").iterdir() if p.suffix == ".webp")[0]
    assert _cache_for(f"/nishio-go/photodots-s/{pic}") == "public, max-age=86400, stale-while-revalidate=604800"
    # もとの 絵は 名前が 同じ まま 差しかわる ことが ある ので、長くは 持たせない（3市版と 同じ 考え）。表（JSON）と ページも すぐ 新しく なる まま
    assert _cache_for("/nishio-go/photodots/x_dot.png") is None
    for path in ("/nishio-go/photodots.json", "/nishio-go/photodot-pins.json", "/nishio-go/spots.json", "/nishio-go.html", "/nishio-go/min/game.js"):
        assert _cache_for(path) is None, path


def test_wait_is_counted_from_the_first_visible_frame():
    # うらの タブで 開いた とき：絵は 動かない のに 時計 だけ 進む。待つ 3秒は「見えて いる 最初の こま」から 数える
    src = SRC.read_text(encoding="utf-8")
    i = src.index("function frame() {", src.index("CARDS_WAIT_MS = 3000"))
    body = src[i:src.index("const pick = nearestPin(", i)]
    hidden = body.index("document.hidden) return;")
    assert "const born = performance.now()" not in src
    assert hidden < body.index("if (born < 0) born = performance.now();") < body.index("const quiet =")
