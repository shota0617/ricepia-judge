"""まちの 版（安城・碧南・岡崎）：はじめの 行き先は、はじまりの すぐ そばの 駅・城に する（実プレイ検証 #011・#085・最初の ごほうびを 早く）。

前は 150m より 近い 名所を とばして いた。はじまりの 所から 安城駅 100m・碧南駅 93m・岡崎城 104m は とばされ、
安城は 1つめが 650m 先の 市役所（手本どおりに タップして 着く まで 約 55秒）だった。
着いたかの 判定（40 + 34 = 74m）の 外 で あれば よい ので、80m に した（1マス 8m ずれても 同じ 行き先）。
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


def first_goal(city, north=0, east=0):
    edition = (ROOT / f"{city}-go/edition.js").read_text(encoding="utf-8")
    m = re.search(r"center: \[([\d.]+), ([\d.]+)\]", edition)
    js = r"""
const fs = require('fs'); const window = {};
eval(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'));
const W = window.nsgEditionWalk, spots = JSON.parse(fs.readFileSync(process.argv[1] + '-go/spots.json', 'utf8')).spots;
const me = { lat: +process.argv[2] + (+process.argv[4]) / 111000, lng: +process.argv[3] + (+process.argv[5]) / 91300 };
const dist = (a, b) => { const R = 6371000, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
const id = W.firstGoal(spots, me, dist, {}), s = spots.find(x => x.id === id);
console.log(JSON.stringify({ name: s.name, d: dist(me, s), first: W.FIRST_FAR, far: W.FAR, next: W.NEXT_FAR }));
"""
    out = subprocess.run(["node", "-e", js, city, m.group(1), m.group(2), str(north), str(east)], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


@pytest.mark.parametrize("city", sorted(WANT))
def test_first_goal_is_the_landmark_next_to_the_start(city):
    got = first_goal(city)
    assert got["name"] == WANT[city]
    assert 74 < got["d"] < 150          # 着いたかの 判定の 外（さわらずに 着かない）・すぐ そば
    assert 74 < got["first"] <= 80 and got["far"] == 150 and got["next"] == 80
    # 読みこみの 間に 1マス（8m）ずれて いても 同じ 行き先（碧南駅は 93m で、90m の 下限 では 2.6m の 余裕 しか なかった）
    for north, east in ((8, 0), (-8, 0), (0, 8), (0, -8)):
        assert first_goal(city, north, east)["name"] == WANT[city], (north, east)


def test_demo_shows_while_a_read_only_window_is_open_in_city_editions_only():
    # 手本の 見回り（tapDemoTick）の はじめの 判定を そのまま 動かす：まちの 版 3つ だけ 窓を のぞく。西尾（edition.js が id 'shop'・'city' を 入れる）は 前と 同じ
    js = r"""
const fs = require('fs'), vm = require('vm');
const out = {};
for (const f of ['nishio-go/pixel.js', 'nishio-go/min/pixel.js']) {
  const src = fs.readFileSync(f, 'utf8');
  const set = src.match(/const CITY_EDS = new Set\(\[[^\]]*\]\);/)[0];
  const line = src.split('\n').find(l => l.trim().startsWith('const edRead = '));
  const run = (id, hidden, ro) => vm.runInNewContext(set + line + '\nedRead', { window: { NSG_EDITION: id === null ? undefined : { id } }, $: () => ({ hidden }), pxInfoReadOnly: () => ro });
  out[f] = { anjo: run('anjo', false, true), hekinan: run('hekinan', false, true), okazaki: run('okazaki', false, true), shop: run('shop', false, true), city: run('city', false, true), none: run(null, false, true),
    closed: run('anjo', true, true), form: run('anjo', false, false),
    uses: src.includes('howtoEl.hidden && !mapCovered(false, edRead) && !tapS.goal'), noPhone: src.includes('if (edRead && !tapDemo.ph.hidden) tapDemo.ph.hidden = true;'),
    closes: /demoTapWalk\(e\.clientX, e\.clientY\)\) \{ if \(CITY_EDS\.has\(window\.NSG_EDITION && window\.NSG_EDITION\.id\) && !\$\('pxInfo'\)\.hidden && pxInfoReadOnly\(\)\) \$\('pxInfo'\)\.click\(\); return; \}/.test(src) };
}
const src = fs.readFileSync('nishio-go/pixel.js', 'utf8');
const a = src.indexOf('function mapCovered(soft, free) {'), b = src.indexOf('\n}\n', a) + 3, asked = [];
vm.runInNewContext(src.slice(a, b) + '\nmapCovered(false, true); mapCovered(false, false);', { document: { body: { classList: { contains: () => false } }, querySelector: q => { asked.push(q); return null; } } });
out.covered = asked.map(q => q.includes('#pxInfo'));
console.log(JSON.stringify(out));
"""
    got = json.loads(subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    assert got["covered"] == [False, True]
    for f in ("nishio-go/pixel.js", "nishio-go/min/pixel.js"):
        r = got[f]
        assert r["anjo"] is True and r["hekinan"] is True and r["okazaki"] is True, f
        assert r["shop"] is False and r["city"] is False and r["none"] is False, f      # 西尾は 変えない
        assert r["closed"] is False and r["form"] is False, f                          # 窓が 無い・書きかけ の 窓
        assert r["uses"] and r["noPhone"] and r["closes"], f
