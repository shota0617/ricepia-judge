"""おかざきさんぽGO：運営者の 主な 名所の 表（2026-12-13）から 足した 2か所（ブラウザなし）。

おかざき世界子ども美術博物館・岡崎市美術博物館。説明は 開いて 確かめた 岡崎市観光協会の ページ、座標は nishio-go/osm-spots.json（OpenStreetMap）。
直す 前の spots.json では、足した 名所が 無い ので 落ちる。
"""
import json
import math
import re
import shutil
import subprocess
from pathlib import Path
from urllib.parse import urlparse

import pytest

ROOT = Path(__file__).resolve().parents[1]
SPOTS = json.loads((ROOT / "okazaki-go" / "spots.json").read_text(encoding="utf-8"))["spots"]
# id → 名前・座標の もと（OpenStreetMap の 番号）
NEW = {"okazaki-kodomo-museum": ("おかざき世界子ども美術博物館", "n1423946666"), "okazaki-museum": ("岡崎市美術博物館", "w464916193")}
OFFICIAL = {"okazaki-kanko.jp", "aichinow.pref.aichi.jp"}
# 足す 前から ある 名所（動かさない・名前を 変えない・消さない・並びも そのまま）
BEFORE = ["okazaki-castle", "okazaki-park", "okazaki-kakukyu", "okazaki-iga-hachimangu", "okazaki-daijuji", "okazaki-rokusho-jinja",
          "okazaki-takisanji", "okazaki-fujikawa-shuku", "okazaki-higashi-okazaki-sta", "okazaki-tatsuki-jinja", "okazaki-ieyasukan",
          "okazaki-sugo-jinja", "okazaki-maruya", "okazaki-ryukaiin", "okazaki-sakuranoshiro-bashi", "okazaki-kagoda-park",
          "okazaki-ieyasu-statue", "okazaki-shooji"]
START = {"lat": 34.955194, "lng": 137.158388}   # okazaki-go/edition.js の center
NEXT_FAR = 80


def metres(a, b):
    return 6371000 * math.hypot(math.radians(b["lng"] - a["lng"]) * math.cos(math.radians(a["lat"])), math.radians(b["lat"] - a["lat"]))


def by_id():
    return {s["id"]: s for s in SPOTS}


def test_new_spots_are_listed_after_the_old_ones():
    ids = [s["id"] for s in SPOTS]
    assert ids[:len(BEFORE)] == BEFORE, "前から ある 名所の 並びが 変わった"
    assert ids[len(BEFORE):] == list(NEW)
    for sid, (name, _) in NEW.items():
        assert by_id()[sid]["name"] == name
    assert len(set(ids)) == len(ids) and len({s["name"] for s in SPOTS}) == len(SPOTS)
    center = re.search(r"center: \[([\d.]+), ([\d.]+)\]", (ROOT / "okazaki-go" / "edition.js").read_text(encoding="utf-8"))
    assert [float(center[1]), float(center[2])] == [START["lat"], START["lng"]]   # はじまりの 場所は そのまま


def test_new_spots_have_an_official_page_as_source():
    for sid, (name, _) in NEW.items():
        s = by_id()[sid]
        assert set(s) - {"short"} == {"id", "name", "lat", "lng", "icon", "cat", "desc", "src"}, name
        assert s.get("short", name) in name   # 下の 案内が 1行に 入る 短い 名前（名前に 入って いる ことば だけ。tests/test_sheet_short_1211.py）
        url = urlparse(s["src"])
        assert url.scheme == "https" and url.hostname in OFFICIAL, (name, s["src"])
        assert [o["name"] for o in SPOTS if o["src"] == s["src"]] == [name], "1つの ページを 別の 名所に 使い回さない"
        assert 40 <= len(s["desc"]) <= 70 and s["desc"].endswith("。"), (name, len(s["desc"]))
        # 口コミの 点・営業時間・電話番号は 書かない
        assert not re.search(r"\d{2,4}-\d{2,4}-\d{3,4}|口コミ|クチコミ|評価|レビュー|営業時間|定休|[0-9０-９]{1,2}[:：][0-9０-９]{2}", s["desc"]), name


def test_new_positions_come_from_the_openstreetmap_data_in_the_repo():
    osm = (ROOT / "nishio-go" / "osm-spots.json").read_text(encoding="utf-8")
    for sid, (name, element) in NEW.items():
        s = by_id()[sid]
        row = re.search(r'\["%s","([^"]*)","[a-z]+",([\d.]+),([\d.]+),' % element, osm)
        assert row, element
        assert row[1].startswith(name), (name, row[1])   # 同じ 名前の 所（ほかの まちの 同じ 名前では ない）
        assert [float(row[2]), float(row[3])] == [s["lat"], s["lng"]], name
    # 西尾版の 名所の 表に 同じ id が ある ものは、名前と 座標が 同じ（西尾版の ほうは 動かさない）
    nishio = {s["id"]: s for s in json.loads((ROOT / "nishio-go" / "spots.json").read_text(encoding="utf-8"))["spots"]}
    m = by_id()["okazaki-museum"]
    assert [nishio["okazaki-museum"][k] for k in ("name", "lat", "lng")] == [m["name"], m["lat"], m["lng"]]


def test_new_names_do_not_collide_with_other_places():
    others = [s["name"] for s in SPOTS if s["id"] not in NEW]
    for city in ("anjo", "hekinan"):
        others += [s["name"] for s in json.loads((ROOT / f"{city}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]]
    bare = lambda n: re.sub(r"（[^）]*）", "", n)
    names = [name for name, _ in NEW.values()]
    for name in names:
        for other in others + [n for n in names if n != name]:
            assert bare(name) not in bare(other) and bare(other) not in bare(name), (name, other)


def test_new_spots_are_far_from_every_neighbour_and_from_the_start():
    for sid, (name, _) in NEW.items():
        s = by_id()[sid]
        assert min(metres(s, o) for o in SPOTS if o["id"] != sid) > 1000, name
        # はじまりの 場所から いちばん 遠い 2つ：近い 順の 行き先で、前から ある 名所より 先に ならない
        assert metres(START, s) > max(metres(START, by_id()[b]) for b in BEFORE if b not in ("okazaki-fujikawa-shuku", "okazaki-takisanji")), name


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_inside_the_play_region_and_goals_keep_their_order():
    script = r"""
const fs = require('fs'), vm = require('vm'), path = require('path'), root = process.argv[1];
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(root, 'nishio-go/region.js'), 'utf8'), ctx);
const city = ctx.NISHIO_REGION.cities.find(c => c.id === 'okazaki');
const inPlay = (lat, lng) => city.rings.some(ring => { let s = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [c, d] = ring[j];
    if ((a > lat) !== (c > lat) && lng < b + (d - b) * (lat - a) / (c - a)) s = !s; } return s; });
const win = {}; vm.runInContext(fs.readFileSync(path.join(root, 'nishio-go/edition-walk.js'), 'utf8'), vm.createContext({ window: win, URL, Date, Math, JSON }));
const W = win.nsgEditionWalk, NEW = JSON.parse(process.argv[2]), start = JSON.parse(process.argv[3]);
const all = JSON.parse(fs.readFileSync(path.join(root, 'okazaki-go/spots.json'), 'utf8')).spots, old = all.filter(s => !NEW.includes(s.id));
const dist = (a, b) => { const r = Math.PI / 180, h = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lng - a.lng) * r / 2) ** 2; return 12742000 * Math.asin(Math.min(1, Math.sqrt(h))); };
// はじまりから、着く たびに「つぎの 行き先」へ 進む 通し：足した 名所が ある とき と 無い ときで、前から ある 名所を めぐる 順が 同じか
const tour = spots => { const order = [], visits = {}; let me = start, id = W.firstGoal(spots, me, dist, visits);
  while (id) { const s = spots.find(x => x.id === id); order.push(id); visits[id] = { t: 1 }; me = s; id = W.firstGoal(spots, me, dist, visits, W.NEXT_FAR); }
  return order; };
const a = tour(all), b = tour(old);
process.stdout.write(JSON.stringify({ inside: NEW.map(id => { const s = all.find(x => x.id === id); return !!s && inPlay(s.lat, s.lng); }), first: a[0], n: a.length,
  newAt: NEW.map(id => a.indexOf(id)), sameOld: JSON.stringify(a.filter(id => !NEW.includes(id))) === JSON.stringify(b),
  beforeNew: a.slice(0, Math.min(...NEW.map(id => a.indexOf(id)))).length }));
"""
    done = subprocess.run(["node", "-e", script, str(ROOT), json.dumps(list(NEW)), json.dumps(START)], capture_output=True, text=True, timeout=60)
    assert done.returncode == 0, done.stderr[-600:]
    out = json.loads(done.stdout)
    assert out["inside"] == [True, True]
    assert out["first"] == "okazaki-castle" and out["n"] == len(SPOTS)   # はじめの 行き先は 岡崎城の まま
    assert out["sameOld"], "前から ある 名所を めぐる 順が 変わった"
    assert all(i >= 0 for i in out["newAt"]) and out["beforeNew"] >= 15, out   # 足した 2か所は、まちの 中の 名所を めぐった あと
