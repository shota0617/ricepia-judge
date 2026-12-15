"""2026-12-15 オーナー指示：7市町へ名所を足す。

入れる候補だけを、各版の spots.json と西尾版の名所表へ足した。
直す前の spots.json には、この id が無いので落ちる。
座標は国土地理院の番地・字の代表点（approx: true）か、リポジトリの osm-spots.json で名前が一致した地物。
"""
import json
import math
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
# id, 名前, 緯度, 経度, 代表点なら True（岩津城跡と竜美ヶ丘公園だけ OpenStreetMap）
NEW = {
    "nishio": [
        ("imagawa-hassho", "今川氏発祥の地", 34.855762, 137.06871, False),
        ("kifune-jinja", "貴布彌神社", 34.883675, 137.051468, True),
        ("yonezu-jinja", "米津神社", 34.894932, 137.057343, True),
    ],
    "hekinan": [
        ("hekinan-aburagafuchi", "油ヶ淵水辺公園（碧南側）", 34.906998, 137.011002, True),
        ("hekinan-teishoin", "貞照院", 34.88287, 137.001907, True),
        ("hekinan-yahashira", "八柱神社（棚尾）", 34.868843, 136.988983, True),
        ("hekinan-yamagami", "山神社", 34.899265, 136.98584, True),
        ("hekinan-kasumiura", "霞浦神社", 34.875874, 136.996048, True),
    ],
    "anjo": [
        ("anjo-aburagafuchi-eco", "油ヶ淵水辺公園 自然ふれあい生態園（安城側）", 34.899818, 137.018463, True),
        ("anjo-ooka-hakusan", "大岡白山神社", 34.959591, 137.106598, True),
        ("anjo-higashio-hachiman", "八幡社（東尾八幡社）", 34.944885, 137.09787, True),
    ],
    "okazaki": [
        ("okazaki-tenmangu", "岡崎天満宮", 34.959469, 137.17691, True),
        ("okazaki-tokuo-inari", "徳王稲荷社金刀比羅社", 34.956978, 137.1754, True),
        ("okazaki-iwazu-castle", "岩津城跡", 35.004728, 137.174812, False),
        ("okazaki-shinden-hakusan", "新田白山神社", 34.958065, 137.157425, True),
        ("okazaki-nukata-hall", "旧額田郡公会堂", 34.95327, 137.176361, True),
        ("okazaki-tatsumi-park", "竜美ヶ丘公園", 34.940801, 137.174781, False),
    ],
    "gamagori": [
        ("gamagori-katahara", "形原神社", 34.803211, 137.17511, True),
        ("gamagori-kaminogo", "上ノ郷城跡", 34.842419, 137.225067, True),
        ("gamagori-classic-hotel", "蒲郡クラシックホテル", 34.816612, 137.233994, True),
        ("gamagori-hoki", "寳喜神社", 34.820602, 137.180283, True),
    ],
    "takahama": [
        ("takahama-morimae", "森前公園", 34.924313, 136.982056, True),
        ("takahama-yoshihama-shinmei", "吉浜神明社", 34.94141, 136.984741, True),
        ("takahama-onimichi", "鬼みち", 34.921608, 136.988525, True),
    ],
    "kota": [
        ("kota-sarutahiko", "猿田彦三河神社", 34.871674, 137.20253, True),
        ("kota-fukozu-jinja", "深溝神社", 34.843044, 137.178528, True),
    ],
}
# 未配置・重複・保留。名所の名前に出てはいけない
ABSENT = ["龍宮神社", "前島石丁場", "岩上神社", "松島", "メタセコイア", "つばきの小径", "深溝断層", "青塚古墳", "古井町の古墳", "水神社", "坂崎城", "殉国七士"]
# はじめの行き先（出発点から 80m より遠くて、いちばん近い名所）
FIRST = {
    "hekinan": "hekinan-station",
    "anjo": "anjo-station",
    "okazaki": "okazaki-castle",
    "gamagori": "gamagori-station",
    "takahama": "takahama-minato-station",
    "kota": "kota-station",
}
CITY_ID = {"nishio": "nishio-city", "okazaki": "okazaki", "anjo": "anjo", "hekinan": "hekinan", "gamagori": "gamagori", "takahama": "takahama", "kota": "kota"}


def metres(a, b):
    rad = math.pi / 180
    dlat = (b[0] - a[0]) * rad
    dlng = (b[1] - a[1]) * rad
    h = math.sin(dlat / 2) ** 2 + math.cos(a[0] * rad) * math.cos(b[0] * rad) * math.sin(dlng / 2) ** 2
    return 12742000 * math.asin(min(1, math.sqrt(h)))


def load(city):
    return json.loads((ROOT / f"{city}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]


def test_new_spots_match_the_list_and_the_nishio_copy():
    master = {s["id"]: s for s in load("nishio")}
    for city, rows in NEW.items():
        by = {s["id"]: s for s in load(city)}
        for sid, name, lat, lng, approx in rows:
            s = by[sid]
            assert s["name"] == name
            assert [s["lat"], s["lng"]] == [lat, lng]
            assert s["approx"] is approx
            assert s["desc"].endswith("。") and "松並木" not in s["desc"]
            assert s["src"].startswith("http://") or s["src"].startswith("https://")
            m = master[sid]
            assert [m["name"], m["lat"], m["lng"], m["src"], m["approx"]] == [name, lat, lng, s["src"], approx]
            assert m["area"] == ("nishio" if city == "nishio" else city)
            assert m.get("normal") is not True


def test_left_out_names_are_not_spots():
    names = []
    for city in NEW:
        names += [s["name"] for s in load(city)]
    blob = "\n".join(names)
    for word in ABSENT:
        assert word not in blob, word
    assert [s["id"] for s in load("takahama") if s["name"] == "大山緑地"] == ["takahama-oyama"]


def test_new_spots_stay_inside_their_city_and_clear_of_neighbours():
    script = r"""
const fs = require('fs'), vm = require('vm');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('nishio-go/region.js','utf8'), ctx);
const cities = ctx.NISHIO_REGION.cities;
const inside = (id, lat, lng) => {
  const c = cities.find(x => x.id === id);
  const hit = (lat0, lng0) => c.rings.some(ring => { let s = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [a,b] = ring[i], [c0,d] = ring[j];
      if ((a > lat0) !== (c0 > lat0) && lng0 < b + (d - b) * (lat0 - a) / (c0 - a)) s = !s;
    } return s; });
  return hit(lat, lng);
};
const rows = JSON.parse(process.argv[1]);
process.stdout.write(JSON.stringify(rows.map(r => inside(r[0], r[1], r[2]))));
"""
    rows = [[CITY_ID[c], lat, lng] for c, items in NEW.items() for _, _, lat, lng, _ in items]
    done = subprocess.run(["node", "-e", script, json.dumps(rows)], cwd=ROOT, capture_output=True, text=True, timeout=30)
    assert done.returncode == 0, done.stderr[-400:]
    assert json.loads(done.stdout) == [True] * len(rows)
    # 40m より近い既存名所の上には置かない。八幡社は安祥城址から約65m（着いた判定の端に入ることがある）
    master = load("nishio")
    new_ids = {sid for items in NEW.values() for sid, *_ in items}
    close = []
    for items in NEW.values():
        for sid, name, lat, lng, _ in items:
            for o in master:
                if o["id"] == sid or not isinstance(o.get("lat"), (int, float)):
                    continue
                d = metres((lat, lng), (o["lat"], o["lng"]))
                if d < 40:
                    close.append((name, round(d), o["name"]))
    assert close == [], close
    by = {s["id"]: s for s in master}
    assert 60 < metres((by["anjo-higashio-hachiman"]["lat"], by["anjo-higashio-hachiman"]["lng"]), (by["anjo-castle"]["lat"], by["anjo-castle"]["lng"])) < 80
    assert 80 < metres((by["takahama-onimichi"]["lat"], by["takahama-onimichi"]["lng"]), (by["takahama-minato-station"]["lat"], by["takahama-minato-station"]["lng"])) < 100
    assert 150 < metres((by["okazaki-iwazu-castle"]["lat"], by["okazaki-iwazu-castle"]["lng"]), (by["okazaki-iwazu-tenmangu"]["lat"], by["okazaki-iwazu-tenmangu"]["lng"])) < 220


def test_osm_names_back_the_two_spots_without_an_address_point():
    osm = (ROOT / "nishio-go" / "osm-spots.json").read_text(encoding="utf-8")
    assert '["n4622007452","岩津城址","historic",35.004728,137.174812,' in osm
    assert '["w435594564","竜美ヶ丘公園","park",34.940801,137.174781,' in osm


def test_first_goal_from_the_start_does_not_change():
    for city, first in FIRST.items():
        spots = load(city)
        start = {
            "hekinan": (34.8733, 136.9844),
            "anjo": (34.9593, 137.0873),
            "okazaki": (34.955194, 137.158388),
            "gamagori": (34.82223, 137.225906),
            "takahama": (34.920282, 136.98932),
            "kota": (34.85917, 137.1644),
        }[city]
        far = [(s["id"], metres(start, (s["lat"], s["lng"]))) for s in spots]
        far = [x for x in far if x[1] > 80]
        far.sort(key=lambda x: x[1])
        assert far[0][0] == first, (city, far[:3])
