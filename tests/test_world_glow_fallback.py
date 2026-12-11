"""せかいちずの 時限の光が無い版でも、地図の描画を止めない。"""
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]


def check_world_draws_with_or_without_edition_glows(bundle):
    js = (ROOT / "nishio-go" / bundle).read_text(encoding="utf-8")
    start = js.index("  { const pu = (Math.sin(now / 260)")
    stop = js.index("  const gl = mazeBack()", start)
    draw_glow = js[start:stop]
    run = """
const assert = require('node:assert/strict');
const vm = require('node:vm');
const block = process.argv[1];
for (const [G, count] of [
  [{}, 0],                                  // 安城・碧南・岡崎
  [{ glowNear: [] }, 0],
  [{ glowGoal: {lat: 5, lng: 7}, glowNear: [{lat: 8, lng: 10}] }, 4]
]) {
  const arcs = [];
  const llToW = (lat, lng) => ({x: lat, y: lng});
  const ctx = {beginPath() {}, stroke() {}, arc(...v) {arcs.push(v);}};
  vm.runInNewContext(block + '\\nnextLayer();', {
    G, llToW, ctx, now: 0, ox: 0, oy: 0, T: 1, w: 40, h: 40, dpr: 1,
    nextLayer() { assert.equal(arcs.length, count); }
  });
}
"""
    result = subprocess.run(["node", "-e", run, draw_glow], capture_output=True, text=True)
    assert result.returncode == 0, result.stderr


def test_world_glow_source():
    check_world_draws_with_or_without_edition_glows("pixel.js")


def test_world_glow_served_bundle():
    check_world_draws_with_or_without_edition_glows("min/pixel.js")


if __name__ == "__main__":
    import unittest
    suite = unittest.TestSuite(unittest.FunctionTestCase(test) for test in (
        test_world_glow_source, test_world_glow_served_bundle,
    ))
    if not unittest.TextTestRunner(verbosity=2).run(suite).wasSuccessful():
        raise SystemExit(1)
