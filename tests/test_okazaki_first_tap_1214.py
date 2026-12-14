"""岡崎（安城・碧南）：はじめての 人の 1回めの タップは、いつ 押しても 手本の 指す 所（着く マス）へ 歩く（2026-12-14「最初の 1分」）。

はかった（岡崎 390×844・直す 前）：手本は「着く マス」（城の そば・道すじの 5マスめ）を 指す。形合わせの ピースは お米が 出て 約0.9秒 あとに 置かれる。
  ピースが 置かれる 前の タップ：手本の マスへ 歩いて 1回の タップ・約2.8秒で 着く。
  ピースが 置かれた あとの タップ：手本は 同じ 所を 指した まま なのに、click が ピースの マス（2マス先）へ 行き先を すりかえ、
  つぎの 見回りで 手本も ピースへ 動く。3回の タップ・5.5〜8秒。
直し：着く マスを 指せる 間は、手本も 手本の タップも ゴールへの 道すじの まま（nishio-go/pixel.js の demoFarOn）。
ほか（西尾・蒲郡・高浜・幸田・2つめ から・着く マスが 3マス 以内）は これまでどおり ピースへ。

node で pixel.js の 本物の tapDemoTick・tapDemoTouch・tapDemoSpot・demoFarPath・demoFarPick・demoTapWalk・地図の click を 動かす（ブラウザは 使わない）。
直す 前の ファイルでは ふるまいで 落ちる（手本が ピースへ 動く・タップが ピースへ 行く）。
"""
import json
import re
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
PIX = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")
MIN = (ROOT / "nishio-go" / "min" / "pixel.js").read_text(encoding="utf-8")


def fn(src, name, missing=None):
    m = re.search(r"function %s\(" % re.escape(name), src)
    if not m:
        if missing is not None:
            return missing
        raise AssertionError("no function " + name)
    return src[m.start():src.index("\n}\n", m.start()) + 2]


def line(src, start):
    i = src.index(start)
    return src[i:src.index("\n", i) + 1]


def click_body(src):
    a = "cv.addEventListener('click', e => {"
    i = src.index(a)
    return "const onClick = e => {" + src[i + len(a):src.index("\n});\n", i)] + "\n};\n"


def node(js):
    out = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr[-3000:]
    return json.loads(out.stdout.strip().splitlines()[-1])


# 道すじは 右へ まっすぐ 10マス（マス i の まん中は 画面の x = 100 + i*30・y = 300）。行き先は マス GOAL（1マス 24m）。
# 着いた あつかい（40 + 34m）の 1タイル 内がわ に 入る はじめの マスは GOAL - 2（GOAL = 7 なら マス 5：岡崎の 城と 同じ 形）。
# 形合わせの ピースは マス 2（道すじの 上）。PLACED を 立てる までは まだ 置かれて いない。聞く 端末（iPhone の つもり：tiltBtnWanted が true）
STUB = r"""
let T = 1000;
const performance = { now: () => T };
const MZ_K = 3, TILE_M = 8, DEMO_SLOP_PX = 18, DEMO_NEAR_PX = 40, DEMO_HAND_TAP = 20, DEMO_CELLS = [0, -1, 1, -2, 2, 3, 4], DEMO_TILES = [[1, 1]], SWIPE_MIN = 12;
let ED = 'okazaki', VISITS = {}, GOAL = 7, PLACED = false, WANT = true;
const mkEl = () => ({ hidden: true, style: {}, classList: { s: new Set(), contains(c) { return this.s.has(c); }, toggle(c, on) { if (on === undefined ? !this.s.has(c) : on) this.s.add(c); else this.s.delete(c); }, add(c) { this.s.add(c); }, remove(...c) { c.forEach(x => this.s.delete(x)); } }, setAttribute() {}, getBoundingClientRect: () => ({ left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 }) });
const document = { hidden: false, createElement: () => mkEl(), body: { appendChild() {} }, querySelectorAll: () => [] };
const PIECE = [2, 0], TRAIL = [[0, 0], [1, 0], [2, 0]];
const window = { innerWidth: 390, get NSG_EDITION() { return ED ? { id: ED } : undefined; },
  nsgMazePuzzle: { guide: forHand => (PLACED ? TRAIL : null), state: () => ({ hidden: false, assist: PLACED ? 'puzzle' : '', path: PLACED ? TRAIL : [], target: PLACED ? PIECE : null }), hit: () => undefined } };
const rp = { x: 1.5, y: 1.5, vx: 0, vy: 0 };
const cv = { width: 390, getBoundingClientRect: () => ({ left: 0, top: 0, right: 390, bottom: 700, width: 390, height: 700 }) };
const info = { hidden: true, click() {} }, $ = id => (id === 'pxInfo' ? info : null), tiltBtn = null;
const mk = n => Array.from({ length: n + 1 }, (_, i) => [i, 0]);
const tiltG = { on: false, asked: false, x: 0, y: 0 }, tapS = { goal: null }, mzRt = { path: mk(10) }, swipeS = { at: -1e9 };
const howtoEl = { hidden: true }, demoLead = { x: 0, y: 0, tx: 0, ty: 0 }, mzMap = { pin: null, arrow: null }, heroScr = { x: -1e4, y: -1e4 }, shopHits = [];
const active = true, meiroPause = false, worldMode = false, rollOn = true, driving = false, dragMoved = false, fieldCy = 300;
const toLatLng = (x, y) => ({ lat: y, lng: x }), toTile = () => ({ x: 0, y: 0 }), camTile = () => ({ x: 10.5, y: 1 }), fieldT = () => 10;
const G = { demo: true, spots: [], get guide() { return { id: 'g', kind: 'spot', lat: 1.5, lng: GOAL * MZ_K + 1.5 }; }, get state() { return { visits: VISITS }; },
  dist: (a, b) => Math.hypot(a.lng - b.lng, a.lat - b.lat) * TILE_M, reachOf: () => 40, toast() {} };
const tileClient = (x, y) => ({ x: 100 + (x - 1) / MZ_K * 30, y: 300 + (y - 1) * 10 });
const swipeTile = (cx, cy) => [Math.floor((cx - 100) / 10 + 1), Math.floor((cy - 300) / 10 + 1)];
const cellOf = x => Math.round((x - 100) / 30);
let SLOPOK = true;
const tapDemoLayout = () => ({ up: false, side: '' }), tapDemoWalks = (q, slop) => SLOPOK || !slop, tapDemoGoalSpot = () => null, demoWinAt = () => false, demoLabelAt = () => false;
const cityEd = () => CITY_EDS.has(ED), demoFarEd = () => ['anjo', 'hekinan', 'okazaki'].includes(ED);
const tiltBtnSync = () => {}, tiltBtnWanted = () => WANT, mazeOn = () => true, mapCovered = () => false, demoLeadAim = () => {}, firstWalk = () => true, mzGoalsDone = () => Object.keys(VISITS).length;
const swipeEats = () => false, pxInfoReadOnly = () => true, nazoTap = () => false, tsunTap = () => false, fieldHit = () => null, mzGoalOnCanvas = () => null, arrowYields = () => true;
const walks = [];
const tapWalk = (x, y) => { walks.push(Math.floor(x / MZ_K)); return true; };
const DEMO_HAND = { h: 38, move: 14, pad: 2, w: 44 }, DEMO_HAND1 = DEMO_HAND;
const tiltAsk = {};
"""


def code(src, run):
    return (STUB + line(src, "const CITY_EDS = ") + line(src, "const DEMO_FAR_MAX = ") + line(src, "const DEMO_IDLE_MS = ") + line(src, "const DEMO_WORLD_MS = ")
            + line(src, "const DEMO_TAP_MS = ") + line(src, "const DEMO_FIRST_WALK_MS = ") + line(src, "const DEMO_MOVE = ") + line(src, "const DEMO_TAP_R = ")
            + line(src, "const tapDemo = {") + line(src, "const DEMO_FAST_MS = ")
            + fn(src, "demoFarPath") + fn(src, "demoFarPick") + fn(src, "demoFarOn", "") + fn(src, "tapDemoSpot")
            + fn(src, "tapDemoFresh") + fn(src, "tapDemoTouch") + line(src, "function tapDemoHide() {") + fn(src, "tapDemoTick") + fn(src, "demoTapWalk") + click_body(src)
            + r"""
const hand = () => (tapDemo.el && !tapDemo.el.hidden ? cellOf(parseFloat(tapDemo.el.style.left)) : null);
const tick = ms => { T += ms; tapDemoTick(); return hand(); };
// 本物の 指：pointerdown（手本が 消える）→ 0.1秒 あとに click。x・y は 画面の 点
const tap = (x, y) => { walks.length = 0; const e = { target: cv, clientX: x, clientY: y, isTrusted: true }; tapDemoTouch(e); T += 100; onClick(e); return walks.slice(); };
const tapHand = () => { const x = parseFloat(tapDemo.el.style.left), y = parseFloat(tapDemo.el.style.top); return tap(x + 4, y - 3); };
""" + run)


BOTH = pytest.mark.parametrize("src", [PIX, MIN], ids=["pixel.js", "min/pixel.js"])


@BOTH
def test_hand_stays_on_the_arrival_cell_when_the_puzzle_piece_appears(src):
    r = node(code(src, r"""
const out = { before: tick(250) };
PLACED = true;                       // 0.9秒 あと：形合わせの ピースが 置かれる（道すじの マス 2）
out.after = [tick(250), tick(250), tick(2000)];
out.first = tapDemo.el.classList.contains('first');
console.log(JSON.stringify(out));
"""))
    assert r["before"] == 5                      # 着く マス（前から）
    assert r["after"] == [5, 5, 5], r["after"]   # ピースが 置かれても 手本は 動かない（直す 前：マス 2 へ 動く）
    assert r["first"] is True                    # 「タップ！」の 札つきの まま


@BOTH
def test_first_tap_on_the_hand_walks_to_the_arrival_cell_at_any_time(src):
    r = node(code(src, r"""
const out = {};
tick(250); out.early = tapHand();                                   // ピースが 置かれる 前
tapDemo.fresh = true; tapDemo.last = null; tick(250);
PLACED = true; out.race = tapHand();                                // 置かれた すぐ あと（手本は まだ 見回って いない）
tapDemo.fresh = true; tapDemo.last = null; tick(250); tick(250);
out.late = tapHand();                                               // 置かれて 見回った あと
tapDemo.fresh = true; tapDemo.last = null; tick(250); tiltG.asked = true; tick(250);
out.asked = [hand(), tapHand()];                                    // 許可を 聞いた あと（札なしの 手本）も 着く マス
console.log(JSON.stringify(out));
"""))
    assert r["early"] == [5]
    assert r["race"] == [5], r["race"]     # 直す 前：[2]（ピースの マスへ すりかえ）
    assert r["late"] == [5], r["late"]     # 直す 前：[2]
    assert r["asked"] == [5, [5]], r["asked"]


@BOTH
def test_a_tap_on_the_piece_itself_still_walks_to_the_piece(src):
    r = node(code(src, r"""
PLACED = true; tick(250);
window.nsgMazePuzzle.hit = () => PIECE;                              // ピースの 印・上の 帯「◆ を タップ」を 押した
const p = tileClient(PIECE[0] * MZ_K + 1, 1);
console.log(JSON.stringify({ hand: hand(), walk: tap(p.x, p.y) }));
"""))
    assert r == {"hand": 5, "walk": [2]}


@BOTH
def test_other_cases_keep_pointing_at_the_piece(src):
    r = node(code(src, r"""
const out = {};
const run = set => { tapDemo.el = null; tapDemo.fresh = true; tapDemo.last = null; tapDemo.n = 0; tiltG.asked = false; PLACED = true; ED = 'okazaki'; VISITS = {}; GOAL = 7; set(); const h = tick(250); return [h, tapHand()]; };
out.visited = run(() => { VISITS = { a: { t: 1 } }; });                // 2つめ から
out.near = run(() => { GOAL = 5; });                                  // 着く マスが 3マス 以内（安城・碧南の ふつう）：前から 1回で 着く
out.farGoal = run(() => { GOAL = 30; });                              // 遠い 行き先
out.towns = ['gamagori', 'takahama', 'kota'].map(id => run(() => { ED = id; }));
out.nishio = ['shop', 'city', undefined].map(id => run(() => { ED = id; }));
out.anjo = ['anjo', 'hekinan'].map(id => run(() => { ED = id; }));    // 安城・碧南も 着く マスが 4〜8マス先 なら 岡崎と 同じ
console.log(JSON.stringify(out));
"""))
    piece = [2, [2]]                     # 手本は ピースの マス・タップも ピースへ（形合わせの 決まり どおり）
    assert r["visited"] == piece and r["near"] == piece and r["farGoal"] == piece, r
    assert r["towns"] == [piece] * 3 and r["nishio"] == [piece] * 3, r
    assert r["anjo"] == [[5, [5]]] * 2, r["anjo"]


@BOTH
def test_tap_before_the_hand_shows_is_helped_toward_the_same_cell(src):
    # 手本が まだ 出て いない（歩いた すぐ あと など）ときの 助け（demoTapWalk）も、出る はずの 手本（着く マス）で 見る。
    # ぎりぎりの 置き場（18px ずれると 歩けない）の そばの タップ：出る はずの 手本の マスへ 歩く
    r = node(code(src, r"""
PLACED = true; SLOPOK = false;
const p = tileClient(5 * MZ_K + 1, 1);
const ok = demoTapWalk(p.x + 5, p.y);
console.log(JSON.stringify({ ok, walks }));
"""))
    assert r == {"ok": True, "walks": [5]}, r      # 直す 前：ピースへの 道すじ で 見る ので 助けない（false・歩かない）


def test_the_fix_does_not_touch_the_tilt_permission_code():
    for src in (PIX, MIN):
        ask, first = fn(src, "tiltAsk"), fn(src, "tiltFirstTouch")
        assert "demoFar" not in ask and "demoFar" not in first
        assert "if (event.type === 'touchend') return;" in ask                       # 聞くのは click で だけ
        assert "if (tiltAsk.ev === event || performance.now() - (tiltAsk.at || -1e9) < 250) return;" in ask   # 1回の タップで 2回 聞かない
        assert "document.addEventListener('click', tiltFirstTouch, { capture: true, passive: true });" in src
        far = fn(src, "demoFarOn")
        assert "tiltG" not in far and "localStorage" not in far
        # 手本を 出す 条件・待ち時間は さわらない
        assert "(fresh || earlyWalkDemo || now - tapDemo.at >= (first ? 0 : tapDemo.walked ? DEMO_TAP_MS : DEMO_IDLE_MS))" in fn(src, "tapDemoTick")
