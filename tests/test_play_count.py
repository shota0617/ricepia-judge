"""遊んだ 人の 数（安城・碧南・岡崎さんぽGO・米づくり365。運営者 2026-12-05「プレイ人数計測」）。

nishio-go/play-count.js が、トラクター・検査ゲームと 同じ 名前（play_open・play_first_touch・
play_minute・play_end）を window.nsgTrack（nishio-go/analytics.js）へ 送る。
ここでは 本物の ファイルを Node で にせの 時計つきで 動かす。ブラウザの 確かめは tools/playtest-play-count.js。
"""
import json
import re
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "nishio-go" / "play-count.js"
PAGES = {"anjo-go": "anjo-go.html", "hekinan-go": "hekinan-go.html", "okazaki-go": "okazaki-go.html", "kome365": "kome365/index.html"}
pytestmark = pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")

HARNESS = r"""
const fs = require('fs'), vm = require('vm');
function boot(opts = {}) {
  let now = 0, wall = 1e12, timers = [], seq = 0;
  const docL = {}, winL = {}, calls = [];
  const store = Object.assign({}, opts.store || {});
  const document = { hidden: !!opts.hidden, currentScript: opts.game === null ? null : { dataset: { game: opts.game === undefined ? 'anjo-go' : opts.game } },
    addEventListener(t, f) { (docL[t] = docL[t] || []).push(f); }, removeEventListener(t, f) { docL[t] = (docL[t] || []).filter(x => x !== f); } };
  const window = { addEventListener(t, f) { (winL[t] = winL[t] || []).push(f); },
    localStorage: { getItem: k => { if (opts.brokenStore) throw new Error('x'); return k in store ? store[k] : null; } } };
  if (!opts.noTrack) window.nsgTrack = (n, p) => calls.push([n, p]);
  const ctx = vm.createContext({ window, document, performance: { now: () => now }, Date: { now: () => wall }, Math,
    setTimeout: (f, ms) => { const id = ++seq; timers.push({ id, at: now + ms, f }); return id; }, clearTimeout: id => { timers = timers.filter(t => t.id !== id); } });
  vm.runInContext(fs.readFileSync(process.argv[1], 'utf8'), ctx);
  const advance = ms => { const end = now + ms; for (;;) { timers.sort((a, b) => a.at - b.at); const t = timers[0]; if (!t || t.at > end) break; timers.shift(); wall += t.at - now; now = t.at; t.f(); } wall += end - now; now = end; };
  const fire = (L, t, e) => (L[t] || []).slice().forEach(f => f(e));
  return { calls, window, advance, names: () => calls.map(c => c[0]),
    hide: h => { document.hidden = h; fire(docL, 'visibilitychange'); }, pagehide: () => fire(winL, 'pagehide'), load: () => fire(winL, 'load'),
    touch: (type, trusted) => fire(docL, type, { isTrusted: trusted }), listeners: t => (docL[t] || []).length };
}
"""


def node(script):
    done = subprocess.run(["node", "-e", HARNESS + script, str(SRC)], capture_output=True, text=True, check=True)
    return json.loads(done.stdout)


def test_open_minute_and_end_count_only_visible_time():
    out = node(r"""
const g = boot();
const r = { open: g.calls.slice() };
g.advance(30000); g.hide(true);
r.end1 = g.calls.at(-1);
g.pagehide();                                   // 同じ 中身を すぐ 2回 送らない
r.ends = g.names().filter(n => n === 'play_end').length;
g.advance(120000);                              // かくれて いる 間は 数えない
r.minuteWhileHidden = g.names().includes('play_minute');
g.hide(false); g.advance(29000);
r.minuteAt59 = g.names().includes('play_minute');
g.advance(1000);
r.minuteAt60 = g.names().filter(n => n === 'play_minute').length;
g.advance(300000);
r.minuteLater = g.names().filter(n => n === 'play_minute').length;
g.hide(true);
r.end2 = g.calls.at(-1);
console.log(JSON.stringify(r));
""")
    assert out["open"] == [["play_open", {"game": "anjo-go"}]]
    assert out["end1"] == ["play_end", {"game": "anjo-go", "secs": 30, "touched": 0, "transport_type": "beacon"}]
    assert out["ends"] == 1
    assert out["minuteWhileHidden"] is False and out["minuteAt59"] is False
    assert out["minuteAt60"] == 1 and out["minuteLater"] == 1
    assert out["end2"][1]["secs"] == 360


def test_first_touch_is_counted_once_and_only_for_a_real_person():
    out = node(r"""
const g = boot({ game: 'kome365' });
g.advance(1500); g.touch('pointerdown', false);   // 自動の 手本・合成の クリック
const fake = g.names().includes('play_first_touch');
g.advance(700); g.touch('pointerdown', true); g.touch('keydown', true); g.touch('pointerdown', true);
g.hide(true);
console.log(JSON.stringify({ fake, touches: g.calls.filter(c => c[0] === 'play_first_touch'), left: g.listeners('pointerdown') + g.listeners('keydown'), end: g.calls.at(-1) }));
""")
    assert out["fake"] is False
    assert out["touches"] == [["play_first_touch", {"game": "kome365", "secs": 2.2}]]
    assert out["left"] == 0, "数えた あとは 聞くのを やめる"
    assert out["end"][1]["touched"] == 1


def test_switch_off_and_broken_storage():
    out = node(r"""
const off = boot({ store: { nsg_noanalytics: '1' } }); off.advance(70000); off.touch('pointerdown', true); off.hide(true);
const broken = boot({ brokenStore: true }); broken.advance(1000);
console.log(JSON.stringify({ off: off.calls.length, broken: broken.names() }));
""")
    assert out["off"] == 0, "「送らない」に した 人からは 何も 送らない"
    assert out["broken"] == ["play_open"], "保存が こわれて いても 止まらない"


def test_waits_for_the_tracker_and_never_grows_without_limit():
    out = node(r"""
const g = boot({ noTrack: true });
g.touch('pointerdown', true); g.advance(61000);
const before = g.window.nsgPlayCount.queued;
for (let i = 0; i < 60; i++) { g.hide(true); g.advance(3000); g.hide(false); g.advance(1000); }
const capped = g.window.nsgPlayCount.queued;
const got = []; g.window.nsgTrack = (n, p) => got.push(n); g.load();
console.log(JSON.stringify({ before, capped, got: got.slice(0, 3), after: g.window.nsgPlayCount.queued }));
""")
    assert out["before"] == 3 and out["capped"] == 20
    assert out["got"] == ["play_open", "play_first_touch", "play_minute"] and out["after"] == 0


def test_only_the_four_games_start_it():
    out = node(r"""
const r = {};
for (const game of ['anjo-go', 'hekinan-go', 'okazaki-go', 'kome365', 'nishio-go', '', null]) { const g = boot({ game }); r[String(game)] = g.names(); }
console.log(JSON.stringify(r));
""")
    for game in PAGES:
        assert out[game] == ["play_open"]
    assert out["nishio-go"] == [] and out[""] == [] and out["null"] == []


def test_pages_load_the_tracker_then_the_counter():
    for game, page in PAGES.items():
        text = (ROOT / page).read_text(encoding="utf-8")
        prefix = "../" if "/" in page else ""
        a = text.find(f'<script defer src="{prefix}nishio-go/analytics.js"></script>')
        b = text.find(f'<script defer src="{prefix}nishio-go/play-count.js" data-game="{game}"></script>')
        assert 0 <= a < b, page
        assert text.count("play-count.js") == 1 and text.count("nishio-go/analytics.js") == 1, page
    for other in ("nishio-go.html", "tractor.html", "kensa.html", "mishin.html"):
        assert "play-count.js" not in (ROOT / other).read_text(encoding="utf-8"), "ほかの ゲームは 自分の 数え方の まま"


def test_counter_only_listens_and_sends_no_place_or_text():
    text = SRC.read_text(encoding="utf-8")
    assert "preventDefault" not in text and "stopPropagation" not in text and "stopImmediatePropagation" not in text
    assert "passive: true" in text
    assert not re.search(r"geolocation|latlng|\.lat\b|\.lng\b|\.value\b|innerText|textContent|cookie", text)
    assert "game_start" not in text, "広告の 入札に 使う 名前（game_start）は 送らない"
    assert not re.search(r"https?://", text), "外の サイトへ じかに つながない（analytics.js に まかせる）"
