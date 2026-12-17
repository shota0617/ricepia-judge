"""さんぽ鉄道の新しい3版と、7市町共通の絵パズル。"""
from pathlib import Path
import json
import subprocess

ROOT = Path(__file__).resolve().parents[1]


def test_landmark_cards():
    source = json.loads((ROOT / "nishio-go/spots.json").read_text())["spots"]
    for town, count in [("gamagori", 3), ("takahama", 8), ("kota", 10)]:
        folder = ROOT / f"{town}-go"
        spots = json.loads((folder / "spots.json").read_text())["spots"]
        cards = json.loads((folder / "photodots.json").read_text())
        assert len(cards) == count and len(spots) >= count
        assert len({c["file"] for c in cards}) == count
        for s, c in zip(spots[:count], cards):
            old = next(t for t in source if t["id"] == s["id"])
            assert old["area"] == town
            assert (s["name"], s["lat"], s["lng"]) == (old["name"], old["lat"], old["lng"])
            assert c["name"] == s["name"] and c["source"] == old["src"]
            assert c["artist"] and c["license"]
            assert (folder / "photodots" / c["file"]).read_bytes().startswith(b"\x89PNG")
        only = {
            "gamagori": {"gamagori-seida-okusu", "gamagori-palm-beach"},
            "takahama": set(),
            "kota": {"kota-jodoji", "kota-shokokaikan"},
        }[town]
        for s in spots[count:]:
            old = next((t for t in source if t["id"] == s["id"]), None)
            if old is None:
                assert s["id"] in only, s["id"]
                assert s["src"].startswith("https://") and s["desc"].strip()
                continue
            assert old["area"] == town
            assert (s["name"], s["lat"], s["lng"], s["src"]) == (old["name"], old["lat"], old["lng"], old["src"])


def test_seven_passports_and_puzzles():
    subprocess.run(["node", "-e", r"""
const assert = require("node:assert/strict"), vm = require("node:vm"), fs = require("node:fs");
const src = fs.readFileSync("nishio-go/adventure.js","utf8");
for (const id of ["nishio","anjo","hekinan","okazaki","gamagori","takahama","kota"]) {
  const window = { NSG_EDITION:{id}, matchMedia:()=>({matches:false}), addEventListener(){} };
  vm.runInNewContext(src, {window});
  assert.equal(window.nsgAdventure.state().city,id);
  const html = fs.readFileSync(id+"-go.html","utf8");
  assert.equal(html.match(/<script defer src="nishio-go\/path-puzzle\.js">/g)?.length, 1, id);
  assert.ok(!html.includes("nishio-go/card-puzzle.js"), id);
  assert.ok(!html.includes("nishio-go/landmark-puzzle.css"), id);
  assert.ok(!html.includes("名所パズル"), id);
}
"""], cwd=ROOT, check=True)


def test_puzzle_ui_is_absent_and_save_keys_stay():
    boot = (ROOT / "shared" / "card-boot.js").read_text(encoding="utf-8")
    assert "card-puzzle.js" not in boot
    assert "landmark-puzzle.js" not in boot
    assert "nsg_puzzle" not in boot and "nsg_landmark_v1" not in boot
    assert "removeItem" not in boot
    for city in ("nishio", "okazaki", "anjo", "hekinan", "gamagori", "takahama", "kota"):
        page = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
        album = (ROOT / f"{city}-go" / "cards.html").read_text(encoding="utf-8")
        assert "card-puzzle.js" not in album and "名所パズル" not in album
        assert "lmToggle" not in page


def test_takeshima_bridge_and_landing():
    """橋の曲がりと上陸地点を含む経路。隣の海は開けない。"""
    subprocess.run(["node", "-e", r"""
const assert = require("node:assert/strict");
global.window = global;
require("./nishio-go/region.js");
require("./gamagori-go/edition.js");
const {bridgeCell,bridgeCorner} = NSG_EDITION;
const path = [[1270,856],[1270,857],[1270,858],[1269,858],[1269,859],[1269,860],
  [1269,861],[1268,861],[1268,862],[1268,863],[1267,863],[1267,864],[1267,865],
  [1266,865],[1266,866],[1266,867],[1265,867],[1265,868],[1265,869],[1264,869],
  [1263,869],[1263,870],[1263,871],[1263,872],[1263,873],[1262,873],[1262,874]];
for (const [x,y] of path) assert.ok(bridgeCell(x,y),x+','+y);
assert.deepEqual(path.filter(([x,y])=>bridgeCorner(x,y)),[[1269,858]]);
for (const x of [1268,1271]) assert.equal(bridgeCell(x,858),false);
assert.equal(bridgeCell(1264,868),false);
"""], cwd=ROOT, check=True)
