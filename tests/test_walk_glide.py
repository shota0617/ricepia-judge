"""転がり方の なめらかさ：タップ・おまかせの 歩きは 行き先が 1歩ごとに 1マス とぶ。
絵（お米・地図）は その 間を 一定の 速さで すべる こと（直す 前は 同じ こまで 1マス とんだ）。"""
import json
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
    """めいろの 絵（たいまつ・ばねの わ・見える はんい など）は 絵の 上の お米の 位置で 描く。描く 間 だけ rp を ずらし、おわったら きっちり もどす。"""
    i = PX.index("  rpVOn();   // めいろの 絵は")
    j = PX.index("  rpVOff();", i)
    mid = PX[i:j].split("\n")
    assert len(mid) == 3 and mid[1].startswith("  if (mazeOn()) { drawMzFogTint(") and "drawMzTorchFlame(ox, oy, T, now)" in mid[1], mid[1][:80]
    a = PX.index("const rpV = {")
    src = PX[a:PX.index("\n", PX.index("function rpVOff()", a)) + 1]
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
