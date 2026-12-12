"""まちの 版（安城・碧南・岡崎）：はじめの 行き先は、はじまりの すぐ そばの 駅・城に する（実プレイ検証 #011・#085・最初の ごほうびを 早く）。

前は 150m より 近い 名所を とばして いた。はじまりの 所から 安城駅 100m・碧南駅 93m・岡崎城 104m は とばされ、
安城は 1つめが 650m 先の 市役所（手本どおりに タップして 着く まで 約 55秒）だった。
着いたかの 判定（40 + 34 = 74m）の 外 で あれば よい ので、90m に した。
あわせて：読む だけ の 名所の 窓が 開いて いても、止まって いれば 手本を 出す（まちの 版 だけ）。
"""
import json
import math
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
WANT = {"anjo": "安城駅（JR）", "hekinan": "碧南駅", "okazaki": "岡崎城"}


def first_goal(city):
    edition = (ROOT / f"{city}-go/edition.js").read_text(encoding="utf-8")
    m = re.search(r"center: \[([\d.]+), ([\d.]+)\]", edition)
    js = r"""
const fs = require('fs'); const window = {};
eval(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'));
const W = window.nsgEditionWalk, spots = JSON.parse(fs.readFileSync(process.argv[1] + '-go/spots.json', 'utf8')).spots;
const me = { lat: +process.argv[2], lng: +process.argv[3] };
const dist = (a, b) => { const R = 6371000, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
const id = W.firstGoal(spots, me, dist, {}), s = spots.find(x => x.id === id);
console.log(JSON.stringify({ name: s.name, d: dist(me, s), first: W.FIRST_FAR, far: W.FAR, next: W.NEXT_FAR }));
"""
    out = subprocess.run(["node", "-e", js, city, m.group(1), m.group(2)], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


@pytest.mark.parametrize("city", sorted(WANT))
def test_first_goal_is_the_landmark_next_to_the_start(city):
    got = first_goal(city)
    assert got["name"] == WANT[city]
    assert 74 < got["d"] < 150          # 着いたかの 判定の 外（さわらずに 着かない）・すぐ そば
    assert 74 < got["first"] <= 90 and got["far"] == 150 and got["next"] == 80


def test_demo_shows_while_a_read_only_window_is_open_in_city_editions():
    for f in ("nishio-go/pixel.js", "nishio-go/min/pixel.js"):
        s = (ROOT / f).read_text(encoding="utf-8")
        assert "const edRead = typeof window !== 'undefined' && !!(window.NSG_EDITION && window.NSG_EDITION.id) && !$('pxInfo').hidden && pxInfoReadOnly();" in s, f
        assert "howtoEl.hidden && !mapCovered(false, edRead) && !tapS.goal" in s, f
    # mapCovered の free は 話の 窓（#pxInfo）だけ を のぞく。西尾（版の 名前 なし）は edRead が false ＝ 前と 同じ
    js = r"""
const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync('nishio-go/pixel.js', 'utf8');
const a = src.indexOf('function mapCovered(soft, free) {'), b = src.indexOf('\n}\n', a) + 3;
const asked = [];
const ctx = { document: { body: { classList: { contains: () => false } }, querySelector: q => { asked.push(q); return null; } } };
vm.runInNewContext(src.slice(a, b) + '\nmapCovered(false, true); mapCovered(false, false);', ctx);
console.log(JSON.stringify(asked.map(q => q.includes('#pxInfo'))));
"""
    out = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, check=True)
    assert json.loads(out.stdout) == [False, True]
