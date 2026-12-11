"""碧南・岡崎・安城の 版：さんぽの 記録を 残す・最初の 行き先を 出発点と 同じ 名所に しない・着いた 知らせに 数と つぎの 行き先（通し遊びの 指摘 15・16・17・30）。"""
import json
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
WALK = (ROOT / "nishio-go" / "edition-walk.js").read_text(encoding="utf-8")
CITIES = ["hekinan", "anjo", "okazaki"]


def node(js):
    out = subprocess.run(["node", "-e", "const window = {};\n" + WALK + "\nconst W = window.nsgEditionWalk;\n" + js], capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout)


def test_first_goal_is_not_where_you_stand():
    r = node("""
const dist = (a, b) => Math.abs(a.x - b.x), me = { x: 0 };
const spots = [{ id: 'here', x: 10 }, { id: 'near', x: 200 }, { id: 'far', x: 900 }];
console.log(JSON.stringify([
  W.firstGoal(spots, me, dist, {}), W.firstGoal(spots, me, dist, { near: { t: 1 } }), W.firstGoal(spots.slice(0, 1), me, dist, {}),
  W.firstGoal(spots, me, dist, { here: { t: 1 }, near: { t: 1 }, far: { t: 1 } }), W.firstGoal([], me, dist, {}), W.FAR > 40 + 34,
]));""")
    assert r == ["near", "far", "here", "", "", True], r


def test_save_and_restore_survive_bad_data():
    r = node("""
const mem = {}, st = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = v; } };
const bad = { getItem: () => { throw new Error('x'); }, setItem: () => { throw new Error('x'); } };
const spots = [{ id: 'a' }, { id: 'b' }], inPlay = (lat) => lat > 0;
W.save('hekinan', st, { visits: { a: { t: 5 }, gone: { t: 6 }, b: { t: 'x' } }, guide: 'b', pos: { lat: 1, lng: 2 } });
const ok = W.restore(W.load('hekinan', st), spots, inPlay);
mem[W.key('anjo')] = '{broken';
mem[W.key('okazaki')] = JSON.stringify({ v: 1, visits: 'x', guide: 7, pos: { lat: -1, lng: 2 } });
console.log(JSON.stringify([ok, W.key('hekinan'), W.load('anjo', st), W.restore(W.load('okazaki', st), spots, inPlay), W.load('hekinan', bad), W.save('hekinan', bad, {}), W.restore(null, spots, inPlay)]));""")
    empty = {"visits": {}, "guide": "", "pos": None}
    assert r == [{"visits": {"a": {"t": 5}}, "guide": "b", "pos": {"lat": 1, "lng": 2}}, "hekinan-go:walk", None, empty, None, False, empty], r


def test_arrive_note():
    r = node("console.log(JSON.stringify([W.arriveNote(1, 24, '藤井達吉現代美術館'), W.arriveNote(24, 24, ''), W.arriveNote(3, 24, '')]));")
    assert r == ["（1/24） つぎは 藤井達吉現代美術館", "（24/24） ぜんぶ めぐったよ", "（3/24）"], r


@pytest.mark.parametrize("city", CITIES)
def test_city_uses_it_and_still_runs_without_it(city):
    js = (ROOT / f"{city}-go" / "game.js").read_text(encoding="utf-8")
    html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
    assert html.index('src="nishio-go/edition-walk.js"') < html.index(f'src="{city}-go/game.js"')
    assert "const WALK = window.nsgEditionWalk || null;" in js          # 読みこめなかった ときは 今まで どおり
    assert f"WALK.load('{city}', store)" in js and f"WALK.save('{city}', store," in js
    assert "WALK.firstGoal(spots, position, dist, state.visits)" in js
    assert "WALK.arriveNote(doneN, spots.length," in js
    assert "try { store = window.localStorage || null; } catch { store = null; }" in js   # 保存が 使えない 端末で 止まらない
