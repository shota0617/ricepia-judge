"""旧名所パズルの出典を保ち、7市町では迷路の中でだけパズルを進める。"""
import json
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]


def test_all_landmarks_have_a_local_image_and_credit():
    script = (ROOT / "nishio-go/landmark-puzzle.js").read_text()
    cities = ("nishio", "okazaki", "anjo", "hekinan")
    for city in (*cities, "gamagori", "takahama", "kota"):
        html = (ROOT / f"{city}-go.html").read_text()
        assert html.index("nishio-go/adventure.js") < html.index("nishio-go/path-puzzle.js")
        assert "nishio-go/landmark-puzzle.js" not in html
        assert "landmark-puzzle.css" not in html
        assert "名所パズル" not in html
    for city in cities:
        folder = ROOT / f"{city}-go"
        photos = {v["file"]: v for v in json.loads((folder / "photodots.json").read_text())}
        assert (folder / "photodots.html").is_file()
        rows = script.split(f"    {city}: [", 1)[1].split("\n    ],", 1)[0]
        pairs = re.findall(r'\["([^"]+)", "([^"]+)"\]', rows)
        assert len(pairs) == len(dict(pairs)) == len({file for name, file in pairs}) == 6
        for name, file in pairs:
            item = photos[file]
            assert item["artist"] and item["license"] and item["source"].startswith("https://")
            image = folder / "photodots" / file
            if city in ("nishio", "okazaki"):
                image = (folder / "photodots-s" / file).with_suffix(".webp")
            assert image.is_file(), (city, name)


def test_only_real_moves_earn_a_stamp_and_reset_clears_the_maze_puzzle():
    subprocess.run(["node", "-e", r"""
const assert = require('node:assert/strict');
const moves = [];
global.window = {
  nsgLandmarkPuzzle: { step:cell=>moves.push(cell), reset:()=>moves.push('reset') },
  nsgMazePuzzle: { reset:()=>moves.push('maze-reset') },
  matchMedia:()=>({matches:false}), addEventListener(){}
};
require('./nishio-go/adventure.js');
const a=window.nsgAdventure;
const walk=x=>a.step(x,0,3,null,()=>{});
walk(1); walk(2);
assert.equal(a.state().stamp, false);
walk(3); walk(4);
assert.equal(a.state().stamp, true);
a.reset(false);
walk(4); walk(60);
a.step(null,null,3,null,()=>{}); walk(61);
assert.equal(a.state().stamp, false);
walk(63);
assert.equal(a.state().stamp, true);
a.reset(false); walk(64);
assert.deepEqual(moves, []);
a.reset();
assert.deepEqual(moves,['maze-reset']);
"""], cwd=ROOT, check=True)
