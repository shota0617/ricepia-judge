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
        assert len(spots) == len(cards) == count
        assert len({c["file"] for c in cards}) == count
        for s, c in zip(spots, cards):
            old = next(t for t in source if t["id"] == s["id"])
            assert old["area"] == town
            assert (s["name"], s["lat"], s["lng"]) == (old["name"], old["lat"], old["lng"])
            assert c["name"] == s["name"] and c["source"] == old["src"]
            assert c["artist"] and c["license"]
            assert (folder / "photodots" / c["file"]).read_bytes().startswith(b"\x89PNG")


def test_seven_passports_and_puzzles():
    subprocess.run(["node", "-e", r"""
const assert = require("node:assert/strict"), vm = require("node:vm"), fs = require("node:fs");
const src = fs.readFileSync("nishio-go/adventure.js","utf8");
for (const id of ["nishio","anjo","hekinan","okazaki","gamagori","takahama","kota"]) {
  const window = { NSG_EDITION:{id}, matchMedia:()=>({matches:false}), addEventListener(){} };
  vm.runInNewContext(src, {window});
  assert.equal(window.nsgAdventure.state().city,id);
  assert.ok(fs.readFileSync(id+"-go.html","utf8").includes("nishio-go/card-puzzle.js"));
}
"""], cwd=ROOT, check=True)


def test_puzzle_saves_and_reset_only_current_town():
    subprocess.run(["node", "-e", r"""
const assert = require("node:assert/strict"), vm = require("node:vm"), fs = require("node:fs");
const src = fs.readFileSync("nishio-go/card-puzzle.js","utf8");
const store = new Map([["nsg_puzzle_v1:kota",'["a.png","a.png",42,"b.png"]'],
                       ["nsg_puzzle_v1:takahama","{"],["nsg_puzzle_v1:gamagori",'["c.png"]']]);
const window = {localStorage:{getItem:k=>store.get(k),removeItem:k=>store.delete(k)},addEventListener(){}};
vm.runInNewContext(src,{window});
const p = window.nsgCardPuzzle;
assert.equal(p.count("kota"),2);
assert.equal(p.count("takahama"),0);
p.reset("kota");
assert.equal(p.count("kota"),0);
assert.equal(p.count("gamagori"),1);
Object.defineProperty(window,"localStorage",{get(){throw new Error("保存不可")}});
assert.equal(p.count("gamagori"),1);
assert.equal(p.count("anjo"),0);
"""], cwd=ROOT, check=True)
