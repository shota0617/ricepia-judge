"""まちの 版（岡崎・安城・碧南）：「ゴールに 着けない」（2026-12-12 外の 人の 500件の 指摘の いちばん 重い もの）。
ブラウザで ぜんぶの 名所を 確かめた（tools/playtest-city-reach.js）ところ、名所への 道すじ は どれも 出て、たどれば 着く。着けなく なる のは 次の 2つ：
(1) 縁の 矢印（ゴールが 画面の 外の とき の 黄色い 矢印）を タップすると せかいちずが 開き、まちの 版には もどる ボタン（👣）が 無いので めいろに もどれない。
(2) 縁の 矢印は かべの 向こうの ゴールを まっすぐ 指し、水色の 道すじと 向きが ちがう（矢印の とおりに 進むと 行き止まり）。
直し：まちの 版 だけ、矢印の タップは 地図の タップ（その 所へ 歩く）に し、矢印は 道すじの 少し 先を 指す。西尾（NSG_EDITION.id が 'shop'・'city'・無い）は 変えない。
どの テストも pixel.js から 関数を 切りだして 動かし、直す 前の ファイルでは ふるまいで 落ちる（新しい 関数が 無い ときは「無い」と いう 値で 落ちる）。
さいごの 1つは 番人：道すじの おわりの マスの どこに いても、着いたかの 判定（reach＋ARRIVE_SLACK）に 入る こと（数を 変えた 人が 気づく ように）。"""
import json
import math
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PIX = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")
MIN = (ROOT / "nishio-go" / "min" / "pixel.js").read_text(encoding="utf-8")
CITIES = ["okazaki", "anjo", "hekinan"]


def fn(src, name, missing=""):
    m = re.search(r"function %s\(" % re.escape(name), src)
    if not m:
        return missing
    return src[m.start():src.index("\n}\n", m.start()) + 2]


def line(src, start, missing=""):
    if start not in src:
        return missing
    i = src.index(start)
    return src[i:src.index("\n", i) + 1]


def node(js):
    r = subprocess.run(["node", "-e", js], capture_output=True, text=True, timeout=60)
    assert r.returncode == 0, r.stderr[-2000:]
    return json.loads(r.stdout.strip().splitlines()[-1])


CITY_EDS = line(PIX, "const CITY_EDS = ")
# window を 入れかえて 同じ 関数を 動かす（ed：NSG_EDITION.id。null は window が 無い・'' は NSG_EDITION が 無い）
WITH_ED = """
function withEd(ed, f) {
  const had = Object.prototype.hasOwnProperty.call(globalThis, 'window'), old = globalThis.window;
  if (ed === null) delete globalThis.window; else globalThis.window = ed === '' ? {} : { NSG_EDITION: { id: ed } };
  try { return f(); } finally { if (had) globalThis.window = old; else delete globalThis.window; }
}
"""


def test_city_eds_are_the_three_towns():
    out = node(CITY_EDS + "console.log(JSON.stringify([...CITY_EDS].sort()))")
    assert out == sorted(CITIES)


def test_edge_arrow_tap_never_opens_world_in_city_editions():
    """まちの 版：縁の 矢印の 上の タップは いつも「矢印より 地図の タップを 先に」（道すじの 上で なくても・矢印の まん中でも）。西尾は これまでどおり"""
    js = CITY_EDS + WITH_ED + """
let driving = false;
const G = { demo: true }, mzMap = { pin: [700, 200, 40, 0] }, mzRt = { path: [[33, 66], [34, 66], [35, 66], [36, 65]] }, cv = { width: 780 }, MZ_K = 3, fieldCy = 600;
const fieldT = () => 32, camTile = () => ({ x: 100, y: 200 });
""" + fn(PIX, "arrowYields") + """
const at = ed => withEd(ed, () => ({ off: arrowYields(600, 500), pin: arrowYields(690, 210), route: arrowYields(600, 540) }));
const out = {};
for (const ed of ['okazaki', 'anjo', 'hekinan', 'shop', 'city', '']) out[String(ed)] = at(ed);
mzRt.path = null; out.cityNoPath = withEd('anjo', () => arrowYields(600, 500)); out.nishioNoPath = withEd('shop', () => arrowYields(600, 500));
out.noWindow = withEd(null, () => arrowYields(600, 500));   // window が 無い（関数 だけ 切りだす テスト）でも 止まらない
console.log(JSON.stringify(out));
"""
    out = node(js)
    for ed in CITIES:
        assert out[ed] == {"off": True, "pin": True, "route": True}, (ed, out[ed])
    for ed in ["shop", "city", ""]:   # 西尾：道すじの マス だけ ゆずる・矢印の 絵の 上は せかいちず
        assert out[ed] == {"off": False, "pin": False, "route": True}, (ed, out[ed])
    assert out["cityNoPath"] is True and out["nishioNoPath"] is False and out["noWindow"] is False


AIM = line(PIX, "const MZ_AIM_AHEAD = ") + fn(PIX, "mzAimCell") + fn(PIX, "mzRouteAim")


def test_aim_cell_is_a_few_cells_ahead():
    js = AIM + """
if (typeof mzAimCell !== 'function') { console.log(JSON.stringify({ missing: true })); process.exit(0); }
const P = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [3, 2], [4, 2]];
console.log(JSON.stringify({ ahead: MZ_AIM_AHEAD, far: mzAimCell(P, MZ_AIM_AHEAD), short: mzAimCell(P.slice(0, 3), MZ_AIM_AHEAD), two: mzAimCell(P.slice(0, 2), MZ_AIM_AHEAD), one: mzAimCell(P.slice(0, 1), MZ_AIM_AHEAD), none: mzAimCell(null, MZ_AIM_AHEAD), bad: mzAimCell([[0, 0], [1, 0], [NaN, 0]], 9) }));
"""
    out = node(js)
    assert not out.get("missing"), "mzAimCell が 無い（直す 前）"
    assert 2 <= out["ahead"] <= 8
    assert out["far"] == [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [3, 2], [4, 2]][out["ahead"]]
    assert out["short"] == [2, 0], "足りなければ おわりの マス"
    assert out["two"] is None and out["one"] is None and out["none"] is None, "のこり 2マス 以下は まっすぐ（null）"
    assert out["bad"] is None


def test_edge_arrow_aims_along_route_only_in_city_editions():
    """まちの 版：矢印の 向きは 道すじの 少し 先（ゴールは 上・道すじは 右へ 出る 形で 右を 指す）。西尾・道すじが 別の ゴールの もの・道すじ なし は null（＝ まっすぐ）"""
    js = CITY_EDS + WITH_ED + AIM + """
if (typeof mzRouteAim !== 'function') { console.log(JSON.stringify({ missing: true })); process.exit(0); }
const MZ_K = 3, T = 16, mzRt = { gid: 'f-x', path: [[10, 10], [11, 10], [12, 10], [13, 10], [14, 10], [14, 9], [14, 8], [13, 8], [12, 8], [11, 8], [10, 8], [10, 7]] };
// お米は (10,10) の まん中 ＝ 画面の まん中 (400, 300)。ox・oy は マス (0,0) の 左上の 画面の 点
const sx = 400, sy = 300, ox = sx - 10.5 * MZ_K * T, oy = sy - 10.5 * MZ_K * T, gt = { id: 'f-x' };
const aim = ed => withEd(ed, () => mzRouteAim(gt, sx, sy, ox, oy, T));
const out = { straight: Math.atan2(-3, 0) };
for (const ed of ['okazaki', 'anjo', 'hekinan', 'shop', 'city', '', null]) out[String(ed)] = aim(ed);
out.otherGoal = withEd('okazaki', () => mzRouteAim({ id: 'f-y' }, sx, sy, ox, oy, T));
mzRt.path = mzRt.path.slice(0, 2); out.shortPath = aim('okazaki');
mzRt.path = null; out.noPath = aim('okazaki');
console.log(JSON.stringify(out));
"""
    out = node(js)
    assert not out.get("missing"), "mzRouteAim が 無い（直す 前）"
    for ed in CITIES:
        assert out[ed] is not None and abs(out[ed]) < 0.01, (ed, out[ed])   # 右（0）。まっすぐ なら 上（-π/2）
    assert abs(out["straight"] + math.pi / 2) < 1e-9
    for ed in ["shop", "city", "", "null"]:
        assert out[ed] is None, (ed, out[ed])
    assert out["otherGoal"] is None and out["shortPath"] is None and out["noPath"] is None


def test_draw_goal_uses_aim_and_keeps_straight_fallback():
    g = fn(PIX, "drawMzGoal")
    assert "mzRouteAim(gt, w / 2, cy, ox, oy, T)" in g
    assert "aim === null ? Math.atan2(ey - cy, ex - w / 2) : aim" in g
    assert "[qx, qy] = mzArrowClear(qx, qy, w, cy, vh, U, m, mt, a);" in g
    for name in ["mzRouteAim", "mzAimCell", "MZ_AIM_AHEAD"]:   # 配る ファイル（min）にも 入って いる
        assert name in MIN, name


def test_route_end_cell_is_inside_arrival_radius():
    """番人：道すじは「マスの いちばん 近い 所が 近さ（reach×0.8）に 入る マス」で おわる。その マスの いちばん 遠い かど に いても 着いたかの 判定に 入る"""
    K = int(re.search(r"const MZ_K = (\d+)", PIX).group(1))
    tile_m = float(re.search(r"\bTILE_M = ([\d.]+)", PIX).group(1))
    factor = float(re.search(r"near = rch \* ([\d.]+) / TILE_M", PIX).group(1))
    for city in CITIES:
        game = (ROOT / (city + "-go") / "game.js").read_text(encoding="utf-8")
        reach = float(re.search(r"const reach = ([\d.]+);", game).group(1))
        slack = float(re.search(r"const ARRIVE_SLACK = ([\d.]+);", game).group(1))
        assert "dist(position, spot) > reach + ARRIVE_SLACK" in game, city
        worst = reach * factor + math.hypot(K * tile_m, K * tile_m)
        assert worst <= reach + slack, (city, worst, reach + slack)


def test_reach_tool_fails_on_unreachable():
    tool = (ROOT / "tools" / "playtest-city-reach.js").read_text(encoding="utf-8")
    assert "process.exitCode = bad ? 1 : 0" in tool
    assert "if (fail.length || !rs.length) bad++;" in tool and "if (!a.ok) bad++;" in tool
    for city in CITIES:
        assert city in tool
