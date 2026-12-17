"""転がり方の なめらかさ：タップ・おまかせの 歩きは 行き先が 1歩ごとに 1マス とぶ。
絵（お米・地図）は その 間を 一定の 速さで すべる こと（直す 前は 同じ こまで 1マス とんだ）。"""
import json
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
FILES = {"src": ROOT / "nishio-go" / "pixel.js", "min": ROOT / "nishio-go" / "min" / "pixel.js"}
PX = FILES["src"].read_text(encoding="utf-8")


def run(which, script, auto=180):
    src = FILES[which].read_text(encoding="utf-8")
    i = src.index("const walkGlide = {")
    j = src.index("\n}\n", src.index("function walkGlideStep(", i))
    js = ("const TAP_STEP_MS = 180, G = { autoInterval: () => %d }; const rp = { x: 10, y: 10 }; let NOW = 1000;\n" % auto
          + "const step = () => { walkGlide.at = NOW; }, jump = (jx, jy) => { walkGlideJump(jx, jy, NOW); rp.x += jx; rp.y += jy; };\n"
          + src[i:j + 2] + script)
    out = subprocess.run(["node", "-e", js], capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout)


WALK = """
const dt = 1 / 60, xs = []; let t = 0, next = 0;
for (let f = 0; f < 120; f++) {
  if (STEPS > 0 && t >= next - 1e-9) { step(); jump(1, 0); next += walkGlideGap(); STEPS--; }
  walkGlideStep(dt, walkGlideGap()); xs.push(rp.x + walkGlide.x); t += dt; NOW += dt * 1000;
}
console.log(JSON.stringify(xs));
"""


@pytest.mark.parametrize("which", ["src", "min"])
@pytest.mark.parametrize("gap", [180, 160, 135])
def test_steps_glide_at_even_speed(which, gap):
    xs = run(which, "let STEPS = 6;" + WALK, gap)
    d = [b - a for a, b in zip(xs, xs[1:])]
    per = 1000 / gap / 60                      # 1こまの 進み（マス）
    assert max(d) < per * 2.1, max(d)          # 1こまで 1マス とばない
    assert min(d) >= -1e-9                     # もどらない
    mid = d[5:int(5 * gap / 1000 * 60)]        # 歩いて いる 間は 止まらない・ほぼ 同じ 速さ
    assert min(mid) > per * 0.5 and max(mid) < per * 1.5, (min(mid), max(mid), per)
    assert abs(xs[-1] - 16) < 1e-6             # 歩き おわったら 行き先に ぴたり
    lag = [10 + min(6, (f // (gap / 1000 * 60)) + 1) - x for f, x in enumerate(xs)]
    assert max(lag) < 1.3, max(lag)            # 絵は 行き先から 1マス ほど より おくれない（かどを 切らない）


@pytest.mark.parametrize("which", ["src", "min"])
def test_one_step_arrives_within_the_step_time(which):
    xs = run(which, "let STEPS = 1;" + WALK)
    assert abs(xs[12] - 11) < 1e-6, xs[:14]    # 0.2秒（12こま）で 1マス
    assert 10 < xs[3] < 11


@pytest.mark.parametrize("which", ["src", "min"])
def test_only_small_jumps_after_a_step_glide(which):
    r = run(which, """
jump(1, 0); const nostep = [walkGlide.x, walkGlide.y];                      // step の ない とび（置きなおし）
step(); jump(25, 3); const far = [walkGlide.x, walkGlide.y];                // ひとっとび
step(); jump(1, 0); const mid = walkGlide.x; NOW += 1000; jump(1, 0); const stale = [walkGlide.x, walkGlide.y];   // 古い step の あとの とび
step(); jump(1, 0); jump(1, 0); const two = walkGlide.x;                    // おそい 端末：2歩が 1こまに
let n = 0; while (walkGlide.x < -1e-9 && n < 200) { walkGlideStep(1 / 60, walkGlideGap()); n++; }
console.log(JSON.stringify({ nostep, far, mid, stale, two, n }));
""")
    assert r["nostep"] == [0, 0] and r["far"] == [0, 0] and r["stale"] == [0, 0], r
    assert r["mid"] == -1 and r["two"] == -2, r
    assert r["n"] < 21, r                      # 2マスの おくれは 2歩ぶん（0.36秒・21こま）より 早く 取りもどす


def test_picture_uses_the_glide():
    assert "if (rolling) { walkGlideStep(dt, walkGlideGap()); cam.x += walkGlide.x; cam.y += walkGlide.y; hp.x += walkGlide.x; hp.y += walkGlide.y; }" in PX
    assert "walkGlideJump(t.x - rp.x, t.y - rp.y, performance.now())" in PX
    body = PX[PX.index("function step(dir) {"):]
    assert "walkGlide.at = performance.now();" in body[:600]


def test_effects_around_the_rice_follow_the_picture():
    """描画時だけ絵の位置を使う。廃止したたいまつは描かず、視界と寄り道は絵に追従する。"""
    i = PX.index("  rpVOn();   // めいろの 絵は")
    # 地面を描く両経路は、迷路の演出用に座標を一時変更する前に済ませる。
    start = PX.index("function frame(now) {")
    assert start < PX.index("if (!drawGround(", start) < PX.index("drawTile(tx, ty, ox +", start) < i
    j = PX.index("  rpVOff();", i)
    block = PX[i:j] + "  rpVOff();"
    # 改行や字下げに依存せず、実際の描画順と座標を調べる。
    draws = sorted(set(re.findall(r"\b(draw\w+)\(", block)))
    assert "drawMzTorchFlame" not in draws
    context = """
const assert = require('node:assert/strict');
const rp = {x:10,y:20}, tx0=0,ty0=0,tx1=2,ty1=2,ox=0,oy=0,T=1,now=1;
const mazeOn=()=>true, mzHelpOn=()=>true, mzOn=()=>true,rec=false,ctx={},MZ_K=3;
const nakama={n:0},critterSprites={},calmMotion=false,mzHelp={dead:0};   // 行き止まりの ✕ を やめて mzHelp.dead = 0 だけ に なった（2026-12-16）
const window={nsgAdventure:{draw:()=>record('adventure')}};
const calls=[];
function record(name) {
  assert.deepEqual([rp.x,rp.y],[9.5,20.25],name);
  calls.push(name);
}
""" + "".join(f"const {name}=()=>record('{name}');\n" for name in draws)
    a = PX.index("const rpV = {")
    src = PX[a:PX.index("\n", PX.index("function rpVOff()", a)) + 1]
    check = context + src + """
rpV.x=-0.5;rpV.y=0.25;
{
  calls.length=0;
""" + block + """
  assert.equal(calls[0],'drawMzFogTint');
  assert.ok(calls.includes('drawMzHint'));
  assert.ok(calls.includes('drawMaze'));
  assert.deepEqual(calls.slice(-2),['drawMzSightRing','adventure']);
  assert.deepEqual([rp.x,rp.y],[10,20]);
  assert.equal(rpV.on,false);
}
"""
    subprocess.run(["node", "-e", check], check=True, timeout=30)
    js = "const rp = { x: 10.1, y: 20.3 };\n" + src + """
const out = [];
rpV.x = -0.7; rpV.y = 0.3; rpVOn(); rpVOn(); out.push([rp.x, rp.y]); rpVOff(); rpVOff(); out.push([rp.x, rp.y]);
rpV.x = 0; rpV.y = 0; rpVOn(); out.push(rpV.on); rpVOff();
rp.x = null; rpV.x = 1; rpVOn(); out.push(rp.x);
console.log(JSON.stringify(out));
"""
    out = subprocess.run(["node", "-e", js], capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr
    r = json.loads(out.stdout)
    assert abs(r[0][0] - 9.4) < 1e-9 and abs(r[0][1] - 20.6) < 1e-9, r
    assert r[1] == [10.1, 20.3] and r[2] is False and r[3] is None, r


@pytest.mark.parametrize("which", ["src", "min"])
@pytest.mark.parametrize("gap", [180, 160, 135])
def test_no_pulse_on_each_step(which, gap):
    """店主 2026-12-16「米粒が滑らかに転がるように」：1歩 ふむ たびに 速く なって すぐ おそく なる 波うちが ない こと。
    直す 前は 1マスごとに こまの 進みが 0.085 → 0.13 マス（1.5倍）に はね上がって いた。"""
    xs = run(which, "let STEPS = 12;" + WALK, gap)
    d = [b - a for a, b in zip(xs, xs[1:])]
    per = 1000 / gap / 60
    walk = d[int(2 * gap / 1000 * 60):int(11 * gap / 1000 * 60)]   # 2歩め から 11歩め まで（歩いて いる さいちゅう）
    assert max(walk) / min(walk) < 1.15, (min(walk), max(walk), per)   # 速さの ゆれは 15% まで
    assert all(abs(v - per) < per * 0.15 for v in walk), (min(walk), max(walk), per)
