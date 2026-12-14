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
CITIES = ["okazaki", "anjo", "hekinan", "gamagori", "takahama", "kota"]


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


def test_city_eds_are_the_six_towns():
    out = node(CITY_EDS + "console.log(JSON.stringify([...CITY_EDS].sort()))")
    assert out == sorted(CITIES)


def test_edge_arrow_tap_never_opens_world_in_city_editions():
    """まちの 版：縁の 矢印の 上の タップは いつも「矢印より 地図の タップを 先に」（道すじの 上で なくても・矢印の まん中でも）。西尾は これまでどおり"""
    js = CITY_EDS + CITY_ED + WITH_ED + """
let driving = false;
const G = { demo: true }, mzMap = { pin: [700, 200, 40, 0] }, mzRt = { path: [[33, 66], [34, 66], [35, 66], [36, 65]] }, cv = { width: 780 }, MZ_K = 3, fieldCy = 600;
const fieldT = () => 32, camTile = () => ({ x: 100, y: 200 });
""" + fn(PIX, "arrowYields") + """
const at = ed => withEd(ed, () => ({ off: arrowYields(600, 500), pin: arrowYields(690, 210), route: arrowYields(600, 540) }));
const out = {};
for (const ed of ['okazaki', 'anjo', 'hekinan', 'gamagori', 'takahama', 'kota', 'shop', 'city', '']) out[String(ed)] = at(ed);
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


CITY_ED = fn(PIX, "cityEd")   # 直す 前は 無い（''）
AIM = line(PIX, "const MZ_AIM_AHEAD = ") + line(PIX, "const MZ_AIM_EASE_MS = ") + line(PIX, "const mzAimS = ") + fn(PIX, "mzAimCell") + fn(PIX, "mzAimPoint") + fn(PIX, "mzAimPrev") + fn(PIX, "mzAimEase") + fn(PIX, "mzRouteAim")   # mzAimCell：直す 前（07081f0a）の 形でも 動かして、値で 落とす
# 道すじ：右へ 4マス → 上へ 2マス → 左へ（角が 2つ）。お米を 道すじに そって 動かし、いる マスから 先 だけを 道すじに して 向きを 聞く
WALK = CITY_EDS + CITY_ED + WITH_ED + AIM + """
if (typeof mzRouteAim !== 'function') { console.log(JSON.stringify({ missing: true })); process.exit(0); }
const MZ_K = 3, T = 16, FULL = [[10, 10], [11, 10], [12, 10], [13, 10], [14, 10], [14, 9], [14, 8], [13, 8], [12, 8], [11, 8], [10, 8], [9, 8], [8, 8]];
const rp = { x: 0, y: 0 }, mzRt = { gid: 'f-x', path: null }, gt = { id: 'f-x' };
// お米（めいろの マスの 単位 cx・cy）の 向き。cam：画面の まん中が お米から どれだけ ずれて いるか（マス。カメラの 先読み・手本の 寄せ）
function aimAt(cx, cy, cam, ed) {
  const k = FULL.findIndex(c => c[0] === Math.floor(cx) && c[1] === Math.floor(cy));
  mzRt.path = FULL.slice(k); rp.x = cx * MZ_K; rp.y = cy * MZ_K;
  const sx = 400, sy = 300, ox = sx - (rp.x + (cam ? cam[0] : 0)) * T, oy = sy - (rp.y + (cam ? cam[1] : 0)) * T;
  return withEd(ed === undefined ? 'okazaki' : ed, () => (mzRouteAim.length <= 2 ? mzRouteAim(gt) : mzRouteAim(gt, sx, sy, ox, oy, T)));   // 直す 前（07081f0a）は 画面の 点を 受けとる 形   // 直す 前は 画面の 点（sx…T）から、直した あとは お米（rp）から
}
const diff = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
"""


def test_city_ed_helper_is_safe_everywhere():
    """cityEd：まちの 版の 6つ だけ true。window が 無い・CITY_EDS が 無い（関数 だけ 切りだす テスト）でも 止まらず false"""
    js = WITH_ED + CITY_ED + """
if (typeof cityEd !== 'function') { console.log(JSON.stringify({ missing: true })); process.exit(0); }
const out = { noSet: withEd('okazaki', () => cityEd()), noWindow: withEd(null, () => cityEd()) };
""" + CITY_EDS + """
for (const ed of ['okazaki', 'anjo', 'hekinan', 'gamagori', 'takahama', 'kota', 'shop', 'city', '', null]) out[String(ed)] = withEd(ed, () => cityEd());
console.log(JSON.stringify(out));
"""
    # CITY_EDS は const なので、宣言より 前に 呼ぶと 止まる（TDZ）。無い 場合は 別の プロセスで 確かめる
    out = node(WITH_ED + CITY_ED + "console.log(JSON.stringify(typeof cityEd !== 'function' ? { missing: true } : { noSet: withEd('okazaki', () => cityEd()), noWindow: withEd(null, () => cityEd()) }))")
    assert not out.get("missing"), "cityEd が 無い（直す 前）"
    assert out == {"noSet": False, "noWindow": False}
    out = node(CITY_EDS + WITH_ED + CITY_ED + "const out = {}; for (const ed of ['okazaki', 'anjo', 'hekinan', 'gamagori', 'takahama', 'kota', 'shop', 'city', '', null]) out[String(ed)] = withEd(ed, () => cityEd()); console.log(JSON.stringify(out));")
    assert out == {"okazaki": True, "anjo": True, "hekinan": True, "gamagori": True, "takahama": True, "kota": True, "shop": False, "city": False, "": False, "null": False}


def test_arrow_yields_alone_with_window_but_no_city_set():
    """arrowYields だけを 切りだし、window は ある が CITY_EDS・cityEd は 無い 所（tests/test_maze_loop4_206.py の 形）でも 止まらず、西尾の 答えを 返す"""
    js = """
globalThis.window = { devicePixelRatio: 2, NSG_EDITION: { id: 'okazaki' } };
let driving = false;
const G = { demo: true }, mzMap = { pin: [700, 200, 40, 0] }, mzRt = { path: [[33, 66], [34, 66], [35, 66], [36, 65]] }, cv = { width: 780 }, MZ_K = 3, fieldCy = 600;
const fieldT = () => 32, camTile = () => ({ x: 100, y: 200 });
""" + fn(PIX, "arrowYields") + """
let out;
try { out = { off: arrowYields(600, 500), route: arrowYields(600, 540), pin: arrowYields(690, 210) }; } catch (e) { out = { error: String(e) }; }
console.log(JSON.stringify(out));
"""
    assert node(js) == {"off": False, "route": True, "pin": False}


def test_aim_point_moves_smoothly_along_the_route():
    js = AIM + """
if (typeof mzAimPoint !== 'function') { console.log(JSON.stringify({ missing: true })); process.exit(0); }
const K = 3, P = [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [3, 2], [4, 2]];
const at = (cx, cy, path, prev) => mzAimPoint(path || P, cx * K, cy * K, 2, K, prev || null);
console.log(JSON.stringify({ ahead: MZ_AIM_AHEAD, mid: at(0.5, 0.5), before: at(0.999, 0.5), after: at(1.001, 0.5, P.slice(1), [0, 0]), afterNoPrev: at(1.001, 0.5, P.slice(1)), offBefore: at(0.999, 0.7), offAfter: at(1.001, 0.7, P.slice(1), [0, 0]), cornerBefore: at(2.5, 0.999, P.slice(2), [1, 0]), cornerAfter: at(2.5, 1.001, P.slice(3), [2, 0]), corner: at(2.5, 0.5, P.slice(2)),
  endClamp: at(0.5, 0.5, P.slice(0, 3)), two: at(0.5, 0.5, P.slice(0, 2)), one: at(0.5, 0.5, P.slice(0, 1)), none: mzAimPoint(null, 1, 1, 2, K), bad: at(0.5, 0.5, [[0, 0], [1, 0], [NaN, 0]]), noRice: mzAimPoint(P, null, undefined, 2, K) }));
"""
    out = node(js)
    assert not out.get("missing"), "mzAimPoint が 無い（直す 前）"
    assert 1 <= out["ahead"] <= 3
    assert out["mid"] == [7.5, 1.5], "マスの まん中：ちょうど 2マス先の まん中（地図の マス）"
    for a, b in zip(out["before"], out["after"]):   # さかいの 手前 と 向こうで 同じ 点
        assert abs(a - b) < 0.02, (out["before"], out["after"])
    for a, b in list(zip(out["offBefore"], out["offAfter"])) + list(zip(out["cornerBefore"], out["cornerAfter"])):   # よこに ずれた お米・角の あとの さかい でも
        assert abs(a - b) < 0.02, out
    assert out["afterNoPrev"] == [7.5, 4.5], "1つ前の マスを 知らなければ 先頭の まん中から 数える"
    assert out["corner"] == [7.5, 7.5], "角の マスの まん中から 2マス先（下へ 2）"
    assert out["endClamp"] == [7.5, 1.5], "足りなければ 道すじの おわり"
    assert out["two"] is None and out["one"] is None and out["none"] is None and out["bad"] is None and out["noRice"] is None


def test_edge_arrow_aims_along_route_only_in_city_editions():
    """まちの 版：矢印の 向きは 道すじの 少し 先（ゴールは 上・道すじは 右へ 出る 形で 右を 指す）。西尾・道すじが 別の ゴールの もの・道すじ なし は null（＝ まっすぐ）"""
    js = WALK + """
const out = {};
for (const ed of ['okazaki', 'anjo', 'hekinan', 'gamagori', 'takahama', 'kota', 'shop', 'city', '', null]) out[String(ed)] = aimAt(10.5, 10.5, null, ed);
gt.id = 'f-y'; out.otherGoal = aimAt(10.5, 10.5); gt.id = 'f-x';
out.shortPath = (() => { aimAt(10.5, 10.5); mzRt.path = mzRt.path.slice(0, 2); return withEd('okazaki', () => (mzRouteAim.length <= 2 ? mzRouteAim(gt) : mzRouteAim(gt, 400, 300, 400 - 31.5 * 16, 300 - 31.5 * 16, 16))); })();
out.noPath = (() => { mzRt.path = null; return withEd('okazaki', () => (mzRouteAim.length <= 2 ? mzRouteAim(gt) : mzRouteAim(gt, 400, 300, 400 - 31.5 * 16, 300 - 31.5 * 16, 16))); })();
console.log(JSON.stringify(out));
"""
    out = node(js)
    assert not out.get("missing"), "mzRouteAim が 無い（直す 前）"
    for ed in CITIES:
        assert out[ed] is not None and abs(out[ed]) < 0.01, (ed, out[ed])   # 右（0）。まっすぐ なら 上（-π/2）
    for ed in ["shop", "city", "", "null"]:
        assert out[ed] is None, (ed, out[ed])
    assert out["otherGoal"] is None and out["shortPath"] is None and out["noPath"] is None


def test_arrow_is_measured_from_the_rice_not_the_screen_centre():
    """カメラが お米から ずれて いても（先読み・手本の 寄せで 画面の まん中が 道すじの 3マス先に ある）、矢印は 道すじの 向き（右）。うしろ（左）を 指さない"""
    out = node(WALK + """
console.log(JSON.stringify({ centred: aimAt(10.5, 10.5, [0, 0]), lead3: aimAt(10.5, 10.5, [9, 0]), leadUp: aimAt(10.5, 10.5, [6, -6]), leadBack: aimAt(10.5, 10.5, [-9, 3]) }));
""")
    assert not out.get("missing"), "mzRouteAim が 無い（直す 前）"
    for k in ["centred", "lead3", "leadUp", "leadBack"]:
        assert out[k] is not None and abs(out[k]) < 0.01, (k, out[k])


def test_arrow_does_not_jump_at_cell_boundaries():
    """お米が 道すじに そって 進む 間（角 2つ）、向きは 少しずつ しか 変わらない。さかいを 行ったり 来たり しても 同じ 向き"""
    out = node(WALK + """
// 道すじの まん中の 線の 上を 0.02マス きざみで 進む（(10.5,10.5) → (14.5,10.5) → (14.5,8.5) → (11.5,8.5)）
const pts = [];
for (let x = 10.5; x < 14.5; x += 0.02) pts.push([x, 10.5]);
for (let y = 10.5; y > 8.5; y -= 0.02) pts.push([14.5, y]);
for (let x = 14.5; x > 11.5; x -= 0.02) pts.push([x, 8.5]);
let maxStep = 0, prev = null, nulls = 0;
for (const [x, y] of pts) { const a = aimAt(x, y); if (a === null) { nulls++; continue; } if (prev !== null) maxStep = Math.max(maxStep, diff(a, prev)); prev = a; }
// さかい（x = 11）の 手前 と 向こう・よこに ずれた お米でも
const flick = Math.max(diff(aimAt(10.999, 10.5), aimAt(11.001, 10.5)), diff(aimAt(10.999, 10.62), aimAt(11.001, 10.62)), diff(aimAt(12.999, 10.4), aimAt(13.001, 10.4)));
// 角の さかい（(14,10) → (14,9)：y = 10）
const cornerFlick = diff(aimAt(14.5, 10.001), aimAt(14.5, 9.999));
console.log(JSON.stringify({ maxStep, flick, cornerFlick, nulls, n: pts.length }));
""")
    assert not out.get("missing"), "mzRouteAim が 無い（直す 前）"
    assert out["nulls"] == 0 and out["n"] > 400
    assert out["maxStep"] < 0.12, out      # 0.02マスで 7度 より 小さい（直す 前：さかいで 27〜45度 とぶ）
    assert out["flick"] < 0.02 and out["cornerFlick"] < 0.02, out


def test_zigzag_inside_corner_is_eased():
    """1マスごとに 曲がる ジグザグの 道を、タップの 歩き（0.18秒ごとに 地図の 1マス＝めいろの 1/3マス）で 角の 内がわを 通る：その 場所の 向き そのものは 1歩で 45度 より 大きく 動く ことが あるが
    （2026-12-12 に はかった：手本を たどる 60秒で 90度の とびが 3回）、出す 矢印は 0.1秒で 45度 より 小さく しか 回らず、止まれば 0.8秒で 追いつく。
    0.5秒 より 長く 出て いなかった あと・ゴールが かわった あとは すぐ その 向き。1つ前の マスを おぼえる のは となりへ 動いた とき だけ"""
    out = node(CITY_EDS + CITY_ED + WITH_ED + AIM + """
if (typeof mzAimPrev !== 'function' || typeof mzAimEase !== 'function') { console.log(JSON.stringify({ missing: true })); process.exit(0); }
const MZ_K = 3, rp = { x: 0, y: 0 }, mzRt = { gid: 'f-x', path: null }, gt = { id: 'f-x' };
const zig = [[10, 10], [10, 9], [11, 9], [11, 10], [12, 10], [12, 9], [13, 9], [13, 10], [14, 10]];
const diff = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
const ask = (cx, cy, now) => { const k = zig.findIndex(c => c[0] === Math.floor(cx) && c[1] === Math.floor(cy)); mzRt.path = zig.slice(k); rp.x = cx * MZ_K; rp.y = cy * MZ_K; return withEd('okazaki', () => mzRouteAim(gt, now)); };
const walk = [[10.5, 10.5], [10.83, 10.5], [10.83, 10.17], [10.83, 9.83], [10.83, 9.5], [11.17, 9.5], [11.17, 9.83], [11.17, 10.17], [11.5, 10.17], [11.83, 10.17], [12.17, 10.17], [12.17, 9.83]];
// 0.1秒 ごとに 見る・0.2秒 ごとに 1歩
let prev = null, maxStep = 0, nulls = 0, t = 1000, last = null;
for (const [x, y] of walk) for (let k = 0; k < 2; k++, t += 100) { const a = ask(x, y, t); if (a === null) { nulls++; continue; } if (prev !== null) maxStep = Math.max(maxStep, diff(a, prev)); prev = a; last = [x, y]; }
const rawSteps = walk.map(([x, y]) => ask(x, y)).map((a, i, as) => (i ? diff(a, as[i - 1]) : 0));
const out = { maxStep, nulls, rawMax: Math.max(...rawSteps) };
mzAimS.a = prev; mzAimS.t = t - 100; const raw = ask(last[0], last[1]);
for (let k = 0; k < 8; k++, t += 100) prev = ask(last[0], last[1], t);
out.settle = diff(prev, raw);
out.afterGap = diff(ask(10.83, 10.17, t + 600), ask(10.83, 10.17));
gt.id = mzRt.gid = 'f-z'; out.newGoal = diff(ask(11.17, 9.83, t + 650), ask(11.17, 9.83));
out.wrap = diff(mzAimEase(3.0, -3.0, 100, 180), 3.0); out.wrapSide = Math.abs(mzAimEase(3.0, -3.0, 100, 180)) > 3.0;
out.noPrev = mzAimEase(null, 1.2, 100, 180); out.badDt = mzAimEase(0.3, 1.2, NaN, 180); out.tau = MZ_AIM_EASE_MS;
const st = { c0: null, prev: null, gid: '' };
out.first = mzAimPrev(st, [[5, 5], [6, 5], [7, 5]], 'g'); out.next = mzAimPrev(st, [[6, 5], [7, 5], [8, 5]], 'g'); out.same = mzAimPrev(st, [[6, 5], [7, 5], [8, 5]], 'g');
out.warp = mzAimPrev(st, [[20, 5], [21, 5], [22, 5]], 'g'); out.step = mzAimPrev(st, [[21, 5], [22, 5], [23, 5]], 'g'); out.goal = mzAimPrev(st, [[22, 5], [23, 5], [24, 5]], 'h'); out.none = mzAimPrev(st, null, 'h');
out.backward = mzAimPoint([[5, 5], [6, 5], [7, 5]], 5.4 * 3, 5.5 * 3, 2, 3, [6, 5]);   // うしろへ もどった（prev が 道すじの 次の マス）：うしろの 線は 使わない
console.log(JSON.stringify(out));
""")
    assert not out.get("missing"), "mzAimPrev・mzAimEase が 無い（直す 前）"
    assert out["nulls"] == 0
    assert out["rawMax"] > math.pi / 4, out       # その 場所の 向き そのものは とぶ（この テストが 見て いる 形）
    assert out["maxStep"] < math.pi / 4, out      # 出す 矢印は 0.1秒で 45度 より 小さく
    assert out["settle"] < 0.05 and out["afterGap"] < 1e-9 and out["newGoal"] < 1e-9, out
    assert 0 < out["wrap"] < 0.2 and out["wrapSide"] is True, out
    assert out["noPrev"] == 1.2 and out["badDt"] == 1.2 and 100 <= out["tau"] <= 300
    assert out["first"] is None and out["next"] == [5, 5] and out["same"] == [5, 5]
    assert out["warp"] is None and out["step"] == [20, 5] and out["goal"] is None and out["none"] is None
    assert out["backward"] == [22.5, 16.5], out


def test_demo_hand_may_point_onto_the_arrow_in_city_editions():
    """手本の 置き場：まちの 版では 縁の 矢印の 四角の 中でも 歩ける 点（矢印の タップも 歩く）。西尾は これまでどおり 矢印の 上を さける"""
    js = CITY_EDS + CITY_ED + WITH_ED + """
const cv = { width: 780, getBoundingClientRect: () => ({ left: 0, top: 0, width: 390 }) };
const document = { elementFromPoint: () => cv }, shopHits = [], fieldHit = () => false;
const mzMap = { arrow: [500, 500, 700, 700] };   // キャンバスの 点（画面の 250〜350）
""" + line(PIX, "const DEMO_SLOP = ") + fn(PIX, "tapDemoWalks") + """
const at = (ed, q, slop) => withEd(ed, () => { if (globalThis.window) globalThis.window.innerWidth = 390; return tapDemoWalks(q, slop, []); });
const out = {};
for (const ed of ['okazaki', 'anjo', 'hekinan', 'gamagori', 'takahama', 'kota', 'shop', 'city', '']) out[ed] = { on: at(ed, { x: 300, y: 300 }, 18), edge: at(ed, { x: 240, y: 300 }, 18), off: at(ed, { x: 100, y: 100 }, 18) };
mzMap.arrow = null; out.noArrow = at('shop', { x: 300, y: 300 }, 18);
console.log(JSON.stringify(out));
"""
    out = node(js)
    for ed in CITIES:
        assert out[ed] == {"on": True, "edge": True, "off": True}, (ed, out[ed])
    for ed in ["shop", "city", ""]:
        assert out[ed] == {"on": False, "edge": False, "off": True}, (ed, out[ed])
    assert out["noArrow"] is True


def test_draw_goal_uses_aim_and_keeps_straight_fallback():
    g = fn(PIX, "drawMzGoal")
    assert "const aim = mzRouteAim(gt, now);" in g
    assert "aim === null ? Math.atan2(ey - cy, ex - w / 2) : aim" in g
    assert "[qx, qy] = mzArrowClear(qx, qy, w, cy, vh, U, m, mt, a);" in g
    for name in ["mzRouteAim", "mzAimPoint", "MZ_AIM_AHEAD", "function cityEd()"]:   # 配る ファイル（min）にも 入って いる
        assert name in MIN, name


def test_route_end_cell_is_inside_arrival_radius():
    """番人：道すじは「マスの いちばん 近い 所が 近さ（reach×0.8）に 入る マス」で おわる。その マスの いちばん 遠い かど に いても 着いたかの 判定に 入る"""
    K = int(re.search(r"const MZ_K = (\d+)", PIX).group(1))
    tile_m = float(re.search(r"\bTILE_M = ([\d.]+)", PIX).group(1))
    factor = float(re.search(r"near = rch \* ([\d.]+) / TILE_M", PIX).group(1))
    for city in CITIES:
        source = "nishio-go/town-walk.js" if city in ("gamagori", "takahama", "kota") else city + "-go/game.js"
        game = (ROOT / source).read_text(encoding="utf-8")
        reach = float(re.search(r"const reach = ([\d.]+);", game).group(1))
        slack = float(re.search(r"const ARRIVE_SLACK = ([\d.]+);", game).group(1))
        assert "dist(position, spot) > reach + ARRIVE_SLACK" in game, city
        worst = reach * factor + math.hypot(K * tile_m, K * tile_m)
        assert worst <= reach + slack, (city, worst, reach + slack)


def test_reach_tool_fails_on_unreachable():
    tool = (ROOT / "tools" / "playtest-city-reach.js").read_text(encoding="utf-8")
    assert "process.exitCode = bad ? 1 : 0" in tool
    assert "if (fail.length || !rs.length) bad++;" in tool and "if (!a.ok) bad++;" in tool
    assert "if (!all.rows.length) bad++;" in tool, "--only= が 何にも 当たらない とき"
    for city in CITIES:
        assert city in tool
