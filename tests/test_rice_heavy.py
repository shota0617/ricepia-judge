"""米つぶの 重さ（運営者 2026-12-14「もっと転がる米粒に重量感を持たせたい」「物理学の法則を取り入れて」。docs/rice-physics.md）。
平地の 転がりを rollStep で 動かして、惰性が 長く・いちばん 速い 速さ と 動きだしは これまで どおり・かべの 力積・どすんの 手ごたえ（動きを へらす 設定・🔇 を 守る）を 確かめる。"""
import json
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
FILES = {"src": ROOT / "nishio-go" / "pixel.js", "min": ROOT / "nishio-go" / "min" / "pixel.js"}


def node(js):
    out = subprocess.run(["node", "-e", js], capture_output=True, text=True, timeout=60, cwd=ROOT)
    assert out.returncode == 0, out.stderr[-2000:]
    return json.loads(out.stdout.strip().splitlines()[-1])


FLAT = r"""
const fs = require('fs'), src = fs.readFileSync(%r, 'utf8');
const window = {}; new Function('window', fs.readFileSync('nishio-go/rollsync.js', 'utf8'))(window);
const cut = (a, b) => { const i = src.indexOf(a); return i < 0 ? '' : src.slice(i, src.indexOf(b, i)); };
const phys = cut('const RICE_PHYS', 'function tiltCurve(');
const begin = src.indexOf('function rollStep(dt)'), end = src.indexOf('  const mz = mazeOn(), rb =', begin);
const document = { body: { classList: { contains: () => false } } };
const rp = {}, tiltG = {}, rk = { right: 0, left: 0, up: 0, down: 0 }, KP = {}, mzSoft = { on: false }, roll = { idle: 1, sq: 0, sqv: 0 };
const G = { notePlayInput() {} }, WX_ROLL = {}, ROLL_CRR = .9, ROLL_ACC = 7, ROLL_MAX = 4.2, ROLL_LIN = .28, ROLL_AIR = .12, calmMotion = false;
const mazeOn = () => false, sightBusy = () => false, mapCovered = () => false, npcSend = false, rollAreaAt = () => '';
const targetTile = () => rp, idleTouch = () => {}, mzDentStep = () => {}, wxKind = () => '';
const groundAt = () => ({ crr: 1, drag: 1 }), slopeAt = () => ({ x: 0, y: 0 }), idleRollForce = () => null, tapWalkTilt = () => 1, holdRollForce = () => null;
const step = eval(phys.replace(/^const tiltG[^\n]*\n/m, '') + cut('function ricePhysStart(', 'let kotoCtx') + src.slice(src.indexOf('function tiltBrake('), begin) + src.slice(begin, end) + '}\nrollStep');
const dt = 1 / 120, o = {};
Object.assign(rp, { x: 0, y: 0, vx: 0, vy: 0 }); Object.assign(tiltG, { x: 1, y: 0 });
let t = 0, d = 0; o.t4 = null; o.sq1 = null;
for (; t < 3; t += dt) { step(dt); d += rp.vx * dt; if (o.sq1 === null) o.sq1 = roll.sq; if (o.t4 === null && rp.vx >= 4) o.t4 = t; }
o.top = Math.hypot(rp.vx, rp.vy); o.d3 = d;
tiltG.x = 0; o.coastSec = 0; o.coastDist = 0;
while (Math.hypot(rp.vx, rp.vy) > 0 && o.coastSec < 20) { step(dt); o.coastDist += rp.vx * dt; o.coastSec += dt; }
console.log(JSON.stringify(o));
"""


@pytest.mark.parametrize("which", ["src", "min"])
def test_heavy_grain_coasts_longer_with_the_same_top_speed(which):
    """③ 重い つぶは 惰性が 長い（手を はなして から 4.6 マス より 先まで・3.5秒 より 長く。前は 3.8マス・3.1秒）。
    ② いちばん 速い 速さ（4.2）と 動きだし（4 マス/秒 まで 0.95秒 以内。前は 0.84秒）は これまで どおり。動きだしの こまで つぶれる（ためる）"""
    o = node(FLAT % str(FILES[which]))
    assert abs(o["top"] - 4.2) < 1e-9, o
    assert o["t4"] is not None and o["t4"] <= 0.95, o
    assert o["coastDist"] > 4.6 and o["coastSec"] > 3.5, o
    assert o["coastSec"] < 6, o                      # だらだら すべりつづけない
    assert o["sq1"] > 0.04, o                       # 動きだし：1こめ から ぐっと つぶれる


PURE = r"""
const fs = require('fs'), src = fs.readFileSync(%r, 'utf8');
const i = src.indexOf('const RICE_PHYS'), j = src.indexOf('function tiltCurve(', i);
eval(src.slice(i, j).replace(/^const tiltG[^\n]*\n/m, '') + ';globalThis.P = { RICE_PHYS, ricePhysTurn, ricePhysSlide, riceHedgeOut };');
const { RICE_PHYS: R, ricePhysTurn: turn, ricePhysSlide: slide, riceHedgeOut: out } = P;
console.log(JSON.stringify({ acc: R.g * R.kRoll, turn42: turn(4.2), turn1: turn(1), glance: slide(4, 0.8, 0.25), head: slide(0.3, 4, 0.25), neg: slide(-4, 0.8, 0.25), e: R.eHedge, out4: out(4), out0: out(0) }));
"""


@pytest.mark.parametrize("which", ["src", "min"])
def test_laws_have_the_textbook_shape(which):
    o = node(PURE % str(FILES[which]))
    assert abs(o["acc"] - 7) < 1e-9, o                       # ② (5/7)·g ＝ ROLL_ACC
    assert abs(o["turn42"] * 4.2 - 7) < 1e-9 and o["turn1"] > 3.8, o   # ⑤ ω ≤ μg/v：速いと 大回り・おそいと 上限 TURN_PER_SEC の まま
    assert 3.6 < o["glance"] < 4 and o["neg"] == -o["glance"], o   # ④ かすった：ほとんど すべって いく（前は 0.85 倍 ＝ 3.4）
    assert o["head"] == 0, o                                 # ④ 正面：横の 速さは 摩擦で 止まる（前は 0.255 のこった）
    assert 0.2 <= o["e"] <= 0.3, o
    assert abs(o["out4"] - 4 * o["e"]) < 1e-9 and o["out0"] == 0.5, o   # ④ 生け垣から 出る 速さ ≤ e·v_n（おそい 当たりも うもれない）


THUD = r"""
const fs = require('fs'), src = fs.readFileSync(%r, 'utf8');
const i = src.indexOf('const RICE_HIT'), j = src.indexOf('function setRoll(', i);
let vib = [], thuds = 0, mzHitStop = 0, NOW = 1000;
const performance = { now: () => NOW }, navigator = { vibrate: ms => vib.push(ms) }, roll = { last: { x: 5, y: 5 }, dust: [] };
const thudSound = v => { thuds++; };
const out = {};
for (const calmMotion of [false, true]) {
  vib = []; thuds = 0; mzHitStop = 0; roll.dust = [];
  const api = eval(src.slice(i, j) + ';({ riceThud, riceNudgeAt })');
  api.riceThud(0.8, 1, 0, '1,2,3'); const weak = { vib: vib.length, thuds, dust: roll.dust.length };
  api.riceThud(4, 1, 0, '1,2,3');
  const peak = api.riceNudgeAt(NOW + 40).x, gone = api.riceNudgeAt(NOW + 220).x;
  out[calmMotion ? 'calm' : 'move'] = { weak, vib: vib.slice(), thuds, dust: roll.dust.length, peak, gone, stop: mzHitStop - NOW };
}
console.log(JSON.stringify(out));
"""


@pytest.mark.parametrize("which", ["src", "min"])
def test_impact_thud_respects_reduced_motion(which):
    """④⑥ どすん：弱い 当たり では 何も しない。強い 当たり は 低い 音・ほこり・1回 だけ 寄る 画面・短い ヒットストップ・10〜20ms の ふるえ。
    動きを へらす 設定 では 寄らない・止めない・ふるわせない（音と ほこりは のこす）"""
    o = node(THUD % str(FILES[which]))
    m, c = o["move"], o["calm"]
    assert m["weak"] == {"vib": 0, "thuds": 0, "dust": 0}, m
    assert m["thuds"] == 1 and m["dust"] >= 3 and len(m["vib"]) == 1 and 10 <= m["vib"][0] <= 20, m
    assert m["peak"] > 0.1 and m["gone"] == 0 and 0 < m["stop"] <= 60, m
    assert c["thuds"] == 1 and c["vib"] == [] and c["peak"] == 0 and c["stop"] <= 0, c


def test_thud_sound_stays_silent_when_muted():
    """🔇（NSG_SFX_OFF）・音の 設定オフ では どすんも 鳴らさない"""
    src = FILES["src"].read_text(encoding="utf-8")
    i = src.index("function kotoSound(")
    j = src.index("\n}\n", i) + 3
    o = node("""
let made = 0; const ctxA = { state: 'running', currentTime: 0, destination: {}, createOscillator() { made++; return { frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {}, start() {}, stop() {} }; }, createGain() { return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; } };
let kotoCtx = ctxA; const soundContext = () => kotoCtx, document = { hidden: false }; let store = {};
const localStorage = { getItem: k => store[k] ?? null }; const window = {};
""" + src[i:j] + """
const r = [];
window.NSG_SFX_OFF = true; kotoSound(1, true, true); r.push(made);
window.NSG_SFX_OFF = false; store.nsg_bgm = 'false'; kotoSound(1, true, true); r.push(made);
store = {}; kotoSound(1, true, true); r.push(made, window.__riceThudN || 0);
console.log(JSON.stringify(r));""")
    assert o == [0, 0, 1, 1], o


def test_wired_into_play():
    src = FILES["src"].read_text(encoding="utf-8")
    assert "const shk = roll.shake > 0 && !calmMotion ?" in src            # 前から ある ゆれ も 動きを へらす 設定では なし
    assert "+ shk + Math.round(ndg.x * T)" in src
    assert "if (imp > 3) riceThud(imp * 0.6, 0, 1, groundBit(g));" in src  # ⑥ 着地
    assert src.count("riceThud(hard, horiz ? Math.sign(rp.vx) : 0") == 2  # かべ・生け垣
    assert "if (navigator.vibrate && !calmMotion) navigator.vibrate(6);" in src
    assert "vn2 = Math.max(vn2, -riceHedgeOut(mzSoft.vin));" in src         # ④ 生け垣の はね返り係数（ばねが 押しもどす 間 も）
    assert "lim = riceHedgeOut(mzSoft.vin);" in src
    assert "const ROLL_ACC = 7, ROLL_MAX = 4.2, ROLL_BOUNCE = 0.25, ROLL_STICK = 0.6;" in src
