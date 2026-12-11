"""転がり方の なめらかさ：タップ・矢印キー・おまかせの 歩きは 行き先が 1歩ごとに 1マス とぶ。
絵（お米・地図）は その 間を 一定の 速さで すべる こと（直す 前は 同じ こまで 1マス とんだ）。"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PX = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")


def run(script):
    i = PX.index("const walkGlide = {")
    j = PX.index("\n}\n", PX.index("function walkGlideStep(", i))
    js = "const TAP_STEP_MS = 180; const rp = { x: 10, y: 10 };\n" + PX[i:j + 2] + "walkGlideStep(1 / 60);   // 前の こまの 位置を おぼえる\n" + script
    out = subprocess.run(["node", "-e", js], capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout)


WALK = """
const dt = 1 / 60, xs = []; let t = 0, next = 0;
for (let f = 0; f < 120; f++) {
  if (STEPS > 0 && t >= next - 1e-9) { rp.x += 1; next += 0.18; STEPS--; }
  walkGlideStep(dt); xs.push(rp.x + walkGlide.x); t += dt;
}
console.log(JSON.stringify(xs));
"""


def test_steps_glide_at_even_speed():
    xs = run("let STEPS = 6;" + WALK)
    d = [b - a for a, b in zip(xs, xs[1:])]
    assert max(d) < 0.2, max(d)            # 1こまで 1マス とばない（60こま/秒で 1こま 0.093マス ほど）
    assert min(d) >= -1e-9                 # もどらない
    mid = d[5:55]                          # 歩いて いる 間は 止まらない・ほぼ 同じ 速さ
    assert min(mid) > 0.05 and max(mid) < 0.13, (min(mid), max(mid))
    assert abs(xs[-1] - 16) < 1e-6         # 歩き おわったら 行き先に ぴたり


def test_one_step_arrives_within_the_step_time():
    xs = run("let STEPS = 1;" + WALK)
    assert abs(xs[11] - 11) < 1e-6, xs[:13]   # 0.18秒（11こま）で 1マス
    assert 10 < xs[3] < 11


def test_rolling_and_far_jumps_do_not_glide():
    r = run("""
rp.x += 0.07; walkGlideStep(1 / 60); walkGlideStep(1 / 60); const roll = [walkGlide.x, walkGlide.y];   // 転がし：1こまの 進み
rp.x += 25; rp.y += 3; walkGlideStep(1 / 60); const far = [walkGlide.x, walkGlide.y];                 // ひとっとび
rp.x += 1; walkGlideStep(1 / 60); rp.x += 30; walkGlideStep(1 / 60); const cut = [walkGlide.x, walkGlide.y];   // すべる とちゅうの ひとっとび
console.log(JSON.stringify({ roll, far, cut }));
""")
    assert r == {"roll": [0, 0], "far": [0, 0], "cut": [0, 0]}, r


def test_late_frames_catch_up():
    r = run("""
for (let i = 0; i < 3; i++) { rp.x += 1; walkGlideStep(0.001); }   // おそい 端末：絵が 3マス おくれた
const lag0 = -walkGlide.x; let n = 0; while (walkGlide.x < -1e-9 && n < 200) { walkGlideStep(1 / 60); n++; }
console.log(JSON.stringify({ lag0, n }));
""")
    assert r["lag0"] > 2.9 and r["n"] < 26, r   # 3マスの おくれを 0.54秒（32こま）より 早く 取りもどす


def test_picture_uses_the_glide():
    assert "cam.x = rp.x + walkGlide.x + camLead.x + demoLead.x" in PX
    assert "const hp = rolling ? { x: rp.x + walkGlide.x, y: rp.y + walkGlide.y }" in PX
    assert "walkGlide" in (ROOT / "nishio-go" / "min" / "pixel.js").read_text(encoding="utf-8")
