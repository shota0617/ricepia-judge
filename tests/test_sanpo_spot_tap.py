"""同じ名所でも、案内の道の上は歩き、道を外れた絵は説明を開く。"""
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]


def test_maze_landmark_and_guided_paths():
    subprocess.run(['node', '-e', r"""
const assert = require('node:assert/strict');
const src = require('node:fs').readFileSync('nishio-go/pixel.js', 'utf8');
const start = src.indexOf('function fieldHit(');
const end = src.indexOf('\n}', start);
assert.ok(start >= 0 && end > start);
const fieldHit = eval('(' + src.slice(start, end + 2) + ')');
const cv = { width: 640, getBoundingClientRect: () => ({width: 320}) };
const fieldCy = 400, fieldT = () => 32, camTile = () => ({x: 4.5, y: 4.5});
const npcAt = () => null, rivalTile = () => null, giantHits = [];
const bigOf = () => false, spriteOf = () => null, bigSpotSize = () => 112;
const toTile = camTile, spot = {featured: true}, G = {spots: [spot]};
const MZ_K = 3, mzRt = {path: [[0, 1], [1, 1]]};
let puzzle = 'maze', maze = true;
const window = {devicePixelRatio: 2, nsgMazePuzzle: {guide: () => puzzle}};
const mazeOn = () => maze;
// 同じ絵が上下のマスにまたがる。画面の1マスは96点、境界はy=352。
assert.equal(fieldHit(320, 400), null);
assert.equal(fieldHit(320, 352), null);
assert.equal(fieldHit(320, 348).spot, spot);
puzzle = [[1, 1], [1, 0]];
assert.equal(fieldHit(320, 348), null);
window.nsgMazePuzzle = undefined;
assert.equal(fieldHit(320, 348).spot, spot);
spot.featured = false;
assert.equal(fieldHit(320, 348), null);
maze = false;
assert.equal(fieldHit(320, 400).spot, spot);
"""], cwd=ROOT, check=True)
