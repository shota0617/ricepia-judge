"""あんじょうさんぽGO：運営者の 主な 名所の 表（2026-12-13。「名所の 3分の1が 駅」#322）から 足した 名所（ブラウザなし）。

足した のは 安城七夕神社 だけ。説明と 座標は、開いて 確かめた 公式の 観光ページ（愛知県の 観光サイト）から。
見送り：安城神社・アンフォーレ（座標は nishio-go/osm-spots.json に あるが、説明を 確かめられる 公式の 観光ページが 無い）。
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
SPOTS = json.loads((ROOT / "anjo-go" / "spots.json").read_text(encoding="utf-8"))["spots"]
NEW = {"anjo-tanabata-jinja": "安城七夕神社"}
# 説明の 出典に して よい 公式の 観光サイト（ページを 開いて 確かめた もの だけ を 書く）
OFFICIAL = {"aichinow.pref.aichi.jp", "kanko.anjo-tanabata.jp"}
# 足す 前から ある 名所（動かさない・名前を 変えない・消さない・並びも そのまま）
BEFORE = ["anjo-station", "anjo-mikawa-anjo-station", "anjo-denpark", "anjo-jozanen", "anjo-honshoji", "anjo-castle", "anjo-horiuchi-park",
          "anjo-futago-kofun", "anjo-park", "anjo-museum", "anjo-himeogawa-kofun", "anjo-minami-anjo-station", "anjo-cityhall",
          "anjo-shin-anjo-station", "anjo-sakurai-station", "anjo-minami-sakurai-station", "anjo-meijigawa-jinja", "anjo-sakurai-jinja",
          "anjo-norazunomori-jinja", "anjo-kita-anjo-station", "anjo-gymnasium", "anjo-saishinji", "anjo-hekikai-furui-station",
          "anjo-horiuchi-koen-station", "anjo-rensenji", "anjo-enkoji", "anjo-bodaiji"]
REACH = 40        # anjo-go/game.js の reach（着いたかの 判定の もと。m）
NEXT_FAR = 80     # nishio-go/edition-walk.js：着いた あと、これより 近い となりは つぎの 行き先に しない


def metres(a, b):
    return 6371000 * math.hypot(math.radians(b["lng"] - a["lng"]) * math.cos(math.radians(a["lat"])), math.radians(b["lat"] - a["lat"]))


def by_id():
    return {s["id"]: s for s in SPOTS}


def test_new_spots_are_listed_after_the_old_ones():
    ids = [s["id"] for s in SPOTS]
    assert ids[:len(BEFORE)] == BEFORE, "前から ある 名所の 並びが 変わった"
    for sid, name in NEW.items():
        assert sid in ids, f"{name} が 無い"
        assert by_id()[sid]["name"] == name
    assert len(set(ids)) == len(ids) and len({s["name"] for s in SPOTS}) == len(SPOTS)


def test_new_spots_have_an_official_page_as_source():
    for sid, name in NEW.items():
        s = by_id()[sid]
        assert set(s) == {"id", "name", "lat", "lng", "icon", "cat", "desc", "src"}, name
        url = urlparse(s["src"])
        assert url.scheme == "https" and url.hostname in OFFICIAL, (name, s["src"])
        assert [o["name"] for o in SPOTS if o["src"] == s["src"]] == [name], "1つの ページを 別の 名所に 使い回さない"
        assert 10 <= len(s["desc"]) <= 90 and s["desc"].endswith("。"), name
        # 口コミの 点・営業時間・電話番号は 書かない
        assert not re.search(r"\d{2,4}-\d{2,4}-\d{3,4}|口コミ|クチコミ|評価|レビュー|営業時間|定休|[0-9０-９]{1,2}[:：][0-9０-９]{2}", s["desc"]), name
    # 西尾版の 名所の 表と 同じ 中身（片方 だけ 直して ずれない）
    nishio = {s["id"]: s for s in json.loads((ROOT / "nishio-go" / "spots.json").read_text(encoding="utf-8"))["spots"]}
    for sid in NEW:
        for key in ("name", "lat", "lng", "icon", "cat", "desc", "src"):
            assert nishio[sid][key] == by_id()[sid][key], (sid, key)
        assert nishio[sid]["area"] == "anjo" and nishio[sid].get("normal") is True and "match" not in nishio[sid]   # 西尾版では 注目に しない・名前で さがさない（すぐ となりの 安城神社を 消さない・作りおきの 問い合わせを 変えない）


def test_new_names_do_not_collide_with_other_places():
    # 名前の 一部が ほかの 名所・ほかの まちの 名所と かぶらない（部分一致で 別の 所の 写真・カードが 当たらない）
    others = [s["name"] for s in SPOTS if s["id"] not in NEW]
    for city in ("okazaki", "hekinan"):
        others += [s["name"] for s in json.loads((ROOT / f"{city}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]]
    bare = lambda n: re.sub(r"（[^）]*）", "", n)
    for name in NEW.values():
        for other in others:
            assert bare(name) not in bare(other) and bare(other) not in bare(name), (name, other)


def test_new_spots_do_not_sit_on_top_of_a_neighbour():
    for sid, name in NEW.items():
        s = by_id()[sid]
        near = sorted((round(metres(s, o)), o["name"]) for o in SPOTS if o["id"] != sid and metres(s, o) < NEXT_FAR)
        assert all(d > REACH for d, _ in near), (name, near)
        # 80m より 近い となりは 安城公園 だけ（約70m。着いた あとの つぎの 行き先は 80m より 近い 所を とばす ので 続けては 着かない）。
        # 安城神社（約15m）の ような、もっと 近い 名所を あとから 足すと ここで 落ちる
        assert [n for _, n in near] == ["安城公園"], (name, near)


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_new_spots_are_inside_the_play_region_and_next_goal_skips_the_neighbour():
    script = r"""
const fs = require('fs'), vm = require('vm'), path = require('path'), root = process.argv[1];
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(root, 'nishio-go/region.js'), 'utf8'), ctx);
const anjo = ctx.NISHIO_REGION.cities.find(c => c.id === 'anjo');
const inPlay = (lat, lng) => anjo.rings.some(ring => { let s = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [c, d] = ring[j];
    if ((a > lat) !== (c > lat) && lng < b + (d - b) * (lat - a) / (c - a)) s = !s; } return s; });
const win = {}; vm.runInContext(fs.readFileSync(path.join(root, 'nishio-go/edition-walk.js'), 'utf8'), vm.createContext({ window: win, URL, Date, Math, JSON }));
const W = win.nsgEditionWalk;
const spots = JSON.parse(fs.readFileSync(path.join(root, 'anjo-go/spots.json'), 'utf8')).spots;
const dist = (a, b) => { const r = Math.PI / 180, h = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lng - a.lng) * r / 2) ** 2; return 12742000 * Math.asin(Math.min(1, Math.sqrt(h))); };
const out = { inside: {}, next: [] };
for (const id of JSON.parse(process.argv[2])) {
  const s = spots.find(x => x.id === id); out.inside[id] = !!s && inPlay(s.lat, s.lng);
  // この 名所か、その となり（安城公園）に 着いた ところ：着いたかの 判定（40＋34m）の ふちを ぐるっと 16か所。つぎの 行き先は 74m より 遠い こと
  for (const at of [s, spots.find(x => x.id === 'anjo-park')]) for (let k = 0; k < 16; k++) for (const r of [0, 37, 73]) {
    const me = { lat: at.lat + r * Math.cos(k * Math.PI / 8) / 111195, lng: at.lng + r * Math.sin(k * Math.PI / 8) / (111195 * Math.cos(at.lat * Math.PI / 180)) };
    const next = spots.find(x => x.id === W.firstGoal(spots, me, dist, { [at.id]: { t: 1 } }, W.NEXT_FAR));
    out.next.push(Math.round(dist(me, next)));
  }
}
process.stdout.write(JSON.stringify({ inside: out.inside, min: Math.min(...out.next), n: out.next.length, far: W.NEXT_FAR }));
"""
    done = subprocess.run(["node", "-e", script, str(ROOT), json.dumps(list(NEW))], capture_output=True, text=True, timeout=60)
    assert done.returncode == 0, done.stderr[-600:]
    out = json.loads(done.stdout)
    assert out["inside"] == {sid: True for sid in NEW}
    assert out["far"] == NEXT_FAR and out["n"] == 96 * len(NEW)
    assert out["min"] > REACH + 34, out   # 続けて 着かない
