"""押して いる 間 ころがる（店主 2026-12-06「はい」）。

自分で 遊んで 分かった（390×844）：地図を 押しっぱなしに しても、指を はなす まで お米は 動かなかった（2秒 押せば 2秒 何も 起きない）。
直し：動かさずに 0.3秒 押したら、お米から 指の ある 向きへ 転がす 力を 入れつづける。はなすと 止める。
"""
import json
import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
PIX = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")


def block(head, tail):
    i = PIX.index(head)
    return PIX[i:PIX.index(tail, i)]


def run(script):
    src = block("const HOLD_ROLL_MS = ", "function swipeBegin(e, second) {")
    stub = """
let worldMode = false, driving = false, covered = false, stops = 0, T = 0; const timers = [];
const G = { demo: true }, howtoEl = { hidden: true }, mapCovered = () => covered, rp = { x: 100, y: 200 }, SWIPE_MIN = 12;
const swipeS = { down: null, at: -Infinity, timer: null }, tapS = { goal: null }, tapWalkStop = () => { stops++; tapS.goal = null; }, tapRing = { t0: 1 };
const tileClient = (tx, ty) => ({ x: 195 + (tx + 0.5 - 100) * 16, y: 352 + (ty + 0.5 - 200) * 16 });
const setTimeout = (f, ms) => { timers.push({ f, at: T + ms }); return timers.length; }, clearTimeout = id => { if (id) timers[id - 1] = null; };
const adv = ms => { T += ms; timers.forEach((t, i) => { if (t && t.at <= T) { timers[i] = null; t.f(); } }); };
const down = (x, y, second) => { swipeS.down = { id: 1, x, y, ex: x, ey: y, key: '', second: !!second }; holdRollArm(!!second); };
"""
    r = subprocess.run(["node", "-e", stub + src + script], capture_output=True, text=True, timeout=30)
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout)


def test_force_points_from_rice_to_finger():
    r = run("""
console.log(JSON.stringify({ near: holdRollVec(5, 5), right: holdRollVec(100, 0), up: holdRollVec(0, -40), diag: holdRollVec(30, 30), edge: holdRollVec(19, 0) }));""")
    assert r["near"] == {"x": 0, "y": 0}, "お米の 真上（18px より 近い）は 力なし"
    assert r["right"] == {"x": 1, "y": 0}, "はなれれば いっぱい の 力"
    assert r["up"]["x"] == 0 and -1 < r["up"]["y"] <= -0.65
    assert abs(r["diag"]["x"] - r["diag"]["y"]) < 1e-9 and 0.45 < r["diag"]["x"] < 0.72
    assert 0.65 <= r["edge"]["x"] < 0.7, "小さな 傾きと 同じ 0.65 から 始まる（ころがり抵抗を こえる）"


def test_hold_starts_after_300ms_and_ends_on_release():
    r = run("""
const out = {};
down(295, 352); adv(250); out.early = holdRollForce(); adv(60); out.on = holdS.on; out.f = holdRollForce();
swipeS.down.ex = 195; swipeS.down.ey = 252; out.moved = holdRollForce();   // 指を 動かす と 向きが かわる
out.end = holdRollEnd(); out.after = holdRollForce(); out.end2 = holdRollEnd();
console.log(JSON.stringify(out));""")
    assert r["early"] is None and r["on"] is True
    assert r["f"] == {"x": 1, "y": 0}
    assert r["moved"]["x"] == 0 and r["moved"]["y"] == -1
    assert r["end"] is True and r["after"] is None and r["end2"] is False


def test_hold_does_not_start_when_it_should_not():
    r = run("""
const out = {}, tryIt = (name, pre, post) => { holdRollEnd(); swipeS.down = null; pre && pre(); down(295, 352, name === 'second'); post && post(); adv(400); out[name] = holdS.on; };
tryIt('plain');
tryIt('moved', null, () => { swipeS.down.ex = 310; });            // なぞった 指
tryIt('walking', null, () => { swipeS.down.key = '1,2'; });        // もう 歩きだした 指
tryIt('second');                                                    // あとから ついた 指（2本め）
tryIt('lifted', null, () => { swipeS.down = null; });              // 0.3秒 より 前に はなした（ふつうの タップ）
worldMode = true; tryIt('world'); worldMode = false;
G.demo = false; tryIt('walkMode'); G.demo = true;
driving = true; tryIt('driving'); driving = false;
howtoEl.hidden = false; tryIt('howto'); howtoEl.hidden = true;
covered = true; tryIt('covered'); covered = false;
// 転がして いる とちゅうで 窓が 出た・指が かわった：やめる
tryIt('x'); covered = true; out.coveredMid = [holdRollForce(), holdS.on]; covered = false;
tryIt('y'); swipeS.down = { id: 2, x: 0, y: 0, ex: 0, ey: 0, key: '' }; out.otherFinger = [holdRollForce(), holdS.on];
// 歩いて いる とちゅう の 長押し：歩きを 止める。歩いて いなければ 止める 呼び出し は しない
stops = 0; tryIt('z'); out.stopsIdle = stops; tapS.goal = { x: 1 }; tryIt('w'); out.stopsWalking = stops;
console.log(JSON.stringify(out));""")
    assert r["plain"] is True
    for k in ("moved", "walking", "second", "lifted", "world", "walkMode", "driving", "howto", "covered"):
        assert r[k] is False, k
    assert r["coveredMid"] == [None, False] and r["otherFinger"] == [None, False]
    assert r["stopsIdle"] == 0 and r["stopsWalking"] == 1


def test_wired_into_roll_and_fingers():
    roll = block("function rollStep(dt) {", "\nfunction ", ) if False else PIX[PIX.index("function rollStep(dt) {"):PIX.index("function rollStep(dt) {") + 6000]
    assert "const hr = typeof holdRollForce === 'function' ? holdRollForce() : null;" in roll
    assert "if (hr && (hr.x || hr.y)) { fx += hr.x * acc; fy += hr.y * acc; G.notePlayInput(); idleTouch(); }" in roll
    assert "  const ax = tiltG.x * tk + rk.right - rk.left, ay = tiltG.y * tk + rk.down - rk.up;" in roll, "傾き・矢印キーの 入り方は そのまま"
    assert "if (typeof holdRollArm === 'function') holdRollArm(second);" in PIX
    cancel = PIX[PIX.index("function swipeCancel() {"):PIX.index("function swipeEats(e) {")]
    assert "holdRollEnd();" in cancel, "2本指・とりけし・画面が かくれた とき も やめる"
    assert "if (typeof holdRollEnd === 'function' && holdRollEnd()) { swipeS.at = performance.now(); return; }" in PIX, "はなした あとの click では 歩かない"
    hold = block("const HOLD_ROLL_MS = ", "function swipeBegin(e, second) {")
    assert "tiltAsk" not in hold and "requestPermission" not in hold, "傾きの 許可には さわらない（click で だけ 聞く）"
    assert "const ROLL_ACC = 7, ROLL_MAX = 4.2" in PIX, "速さの 決まり は 変えない"
