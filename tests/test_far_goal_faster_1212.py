"""まちの 版：行き先が 遠い ほど、タップの 歩きを 速く する（実プレイ検証 #011）。

前は どこでも 1歩 0.18秒。安城は 2つめ（市役所 650m）まで 手本どおりの タップで 約 45秒 かかった。
近く（150m まで）は 今と 同じ。600m より 先は 2倍の 速さ（1歩 0.09秒。エンジンの 下限 0.06秒 より おそい）。
"""
import json
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]


def test_step_gap_shrinks_with_distance():
    js = r"""const fs = require('fs'); const window = {}; eval(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'));
const W = window.nsgEditionWalk; console.log(JSON.stringify([0, 74, 150, 151, 375, 600, 5000, NaN, Infinity, -1].map(m => W.stepGap(m))));"""
    got = json.loads(subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    assert got[:3] == [180, 180, 180]             # 近くは 今と 同じ
    assert 179 <= got[3] <= 180 and got[4] == 135 and got[5] == 90 and got[6] == 90
    assert got[7:] == [180, 180, 180]             # 距離が 分からない ときは 今と 同じ
    assert all(60 < g <= 180 for g in got)        # エンジンの 下限（TAP_STEP_MIN 60ms）より おそい
    assert all(a >= b for a, b in zip(got[:7], got[1:7]))


@pytest.mark.parametrize("city", ["anjo", "hekinan", "okazaki"])
def test_city_game_tells_the_engine(city):
    # game.js の autoInterval を そのまま 動かす：行き先までの 距離で 決まり、行き先が 無い・部品が 無い ときは 180
    src = (ROOT / f"{city}-go/game.js").read_text(encoding="utf-8")
    line = next(l for l in src.splitlines() if l.strip().startswith("autoInterval: "))
    body = line.strip()[len("autoInterval: "):].split(",   //")[0]
    js = "const f = (WALK, state, position, dist) => (" + body + ")();\n" + r"""
const W = { stepGap: m => (Number.isFinite(m) ? 1000 + m : -1) }, dist = (a, b) => Math.abs(a.x - b.x);
console.log(JSON.stringify([f(W, { guide: { x: 700 } }, { x: 0 }, dist), f(W, { guide: null }, { x: 0 }, dist), f(null, { guide: { x: 700 } }, { x: 0 }, dist), f({}, { guide: { x: 1 } }, { x: 0 }, dist)]));"""
    got = json.loads(subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    assert got == [1700, -1, 180, 180]
    pixel = (ROOT / "nishio-go/pixel.js").read_text(encoding="utf-8")
    assert "gap = G.autoInterval ? Math.min(TAP_STEP_MS, G.autoInterval()) : TAP_STEP_MS;" in pixel   # エンジンは 速く する 向き だけ 受けとる
