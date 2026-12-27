"""碧南：下部UIを押しやすく、めぐった名所へいつでも戻れる（2026-12-10）。

前はボタン・セレクト36px、状態文とひとこと13px。到着するとその行き先は無効になり、
全24か所めぐるとセレクト自体が無効になった。無効化をやめる方向の最小変更で、
訪問記録は初回のまま消さず・上書きしない。sitemap-go.xml にも載せる
（「試作」表記は店主判断事項なので消さない）。
"""
import json
import re
import shutil
import subprocess
import textwrap
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]

CODE = textwrap.dedent(r"""
  const fs = require('fs'), vm = require('vm');
  const el = () => ({ textContent: '', classList: { add() {}, remove() {} }, listeners: {},
                      addEventListener(k, fn) { this.listeners[k] = fn; } });
  const destination = { ...el(), options: [], value: '', disabled: false,
                        add(o) { this.options.push(o); } };
  Object.defineProperty(destination, 'selectedOptions',
    { get() { return this.options.filter(o => o.id === this.value); } });
  const status = el(), toast = el();
  const els = { destination, walkStatus: status, toast, komeTalk: el() };
  const win = {
    NSG_EDITION: { center: [1, 1], region: { rings: [[[0, 0], [0, 10], [10, 10], [10, 0]]], bbox: {} } },
    HEKINAN_LINES: { loading: 'LOADING', failed: 'FAILED', done: 'DONE', goal: n => 'GOAL ' + n,
                     arrive: n => 'ARRIVE ' + n, idle: ['x'], howto: [],
                     festival: () => '', festivalNow: () => '', festivalHere: () => '' },
  };
  const ctx = vm.createContext({
    window: win, console,
    document: { getElementById: id => els[id] || null, querySelectorAll: () => [],
                createElement: () => el(), hidden: false },
    Option: class { constructor(name, id) { this.name = name; this.id = id; this.disabled = false; } },
    setInterval: () => 0, setTimeout: () => 0, clearTimeout: () => {},
    fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve({ spots: [
      { id: 'hekinan-station', name: '碧南駅', lat: 1, lng: 1 },
      { id: 'hekinan-port', name: '港', lat: 1.01, lng: 1 },
    ] }) }),
  });
  vm.runInContext(fs.readFileSync('hekinan-go/game.js', 'utf8'), ctx);
  (async () => {
    for (let i = 0; i < 10; i++) await new Promise(r => setImmediate(r));
    const g = win.nishioGo, out = {};
    const choose = id => { destination.value = id; destination.listeners.change(); };
    out.loaded = { guide: g.guide && g.guide.id, disabled: destination.disabled };
    out.first = g.checkinSpot('f-hekinan-station');
    g.state.visits['f-hekinan-station'].t = 123;   // 上書きされたら分かるように
    out.afterFirst = { guide: g.guide && g.guide.id,
                       optionDisabled: destination.options[0].disabled };
    choose('f-hekinan-station');                    // 訪問済みを選び直す
    out.rechosen = g.guide && g.guide.id;
    out.again = g.checkinSpot('f-hekinan-station');
    out.afterAgain = { t: g.state.visits['f-hekinan-station'].t,
                       guide: g.guide && g.guide.id, toast: toast.textContent,
                       visits: Object.keys(g.state.visits).length };
    choose('f-hekinan-port');
    g.moveTo(1.01, 1);
    out.last = g.checkinSpot('f-hekinan-port');
    out.done = { guide: g.guide, disabled: destination.disabled, status: status.textContent,
                 anyOptionDisabled: destination.options.some(o => o.disabled) };
    choose('f-hekinan-station');                    // 全完了後も選べる
    out.afterDone = { guide: g.guide && g.guide.id, disabled: destination.disabled };
    console.log(JSON.stringify(out));
  })();
""")


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_visited_spots_can_be_chosen_again():
    r = subprocess.run(["node", "-e", CODE], cwd=ROOT, capture_output=True, text=True, timeout=60)
    assert r.returncode == 0, r.stderr[-500:]
    out = json.loads(r.stdout)
    assert out["loaded"] == {"guide": "f-hekinan-station", "disabled": False}
    assert out["first"] is True
    assert out["afterFirst"] == {"guide": "f-hekinan-port", "optionDisabled": False}
    assert out["rechosen"] == "f-hekinan-station"
    assert out["again"] is True
    # 記録は初回のまま・二重化なし・自分で選んで戻った人を勝手に次へ送らない
    assert out["afterAgain"] == {"t": 123, "guide": "f-hekinan-station",
                                 "toast": "ARRIVE 碧南駅", "visits": 1}
    assert out["last"] is True
    assert out["done"] == {"guide": None, "disabled": False, "status": "DONE",
                           "anyOptionDisabled": False}
    assert out["afterDone"] == {"guide": "f-hekinan-station", "disabled": False}


def test_touch_targets_and_text_are_big_enough():
    css = (ROOT / "hekinan-go" / "style.css").read_text(encoding="utf-8")

    def block(sel):
        return re.search(re.escape(sel) + r"\s*\{([^}]*)\}", css).group(1)

    for sel in (".bar button", "#destination"):
        assert int(re.search(r"min-height:\s*(\d+)px", block(sel)).group(1)) >= 44, sel
    for sel in ("#walkStatus", "#komeTalk"):
        size = int(re.search(r"font-size:\s*(\d+)px", block(sel)).group(1))
        assert 15 <= size <= 16, sel


def test_hekinan_is_out_of_sitemap_while_closed_and_still_marked_trial():   # 店主 2026-12-27「西尾の 2D と 3D だけ 公開」
    sitemap = (ROOT / "sitemap-go.xml").read_text(encoding="utf-8")
    assert "https://go.ricepia.jp/hekinan-go.html" not in sitemap
    assert "試作版" in (ROOT / "hekinan-go.html").read_text(encoding="utf-8")
