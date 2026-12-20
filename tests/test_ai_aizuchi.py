"""お米のあいづち（ai-aizuchi.js）。間隔・窓・読み上げ・セーブを確かめる。"""
import json
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JS = ROOT / "nishio-go" / "ai-aizuchi.js"
HTML = (ROOT / "nishio-go.html").read_text(encoding="utf-8")

NODE = r"""
const fs = require('fs');
const vm = require('vm');
const src = fs.readFileSync(process.argv[1], 'utf8');
const window = {};
vm.runInNewContext(src, { window, Math, Date, isFinite, isNaN }, { filename: process.argv[1] });
const A = window.NISHIO_AI_AIZUCHI;
if (!A) throw new Error('api missing');

function go(s, ev) {
  const r = A.step(s, ev);
  return r;
}
const base = { near: false, started: true, covered: false };
let s = A.fresh();
s = go(s, Object.assign({ t: 0, speed: 2, head: 0 }, base)).state;
const turn1 = go(s, Object.assign({ t: 1000, speed: 2, head: 90 }, base));
const tooSoon = go(turn1.state, Object.assign({ t: 8999, speed: 2, head: 200 }, base));
const exactly = go(turn1.state, Object.assign({ t: 9000, speed: 2, head: 200 }, base));
const gradual = [0, 20, 40, 70].map(h => ({ h }));
let gs = A.fresh();
const gradualMarks = [];
gradual.forEach((p, i) => {
  const r = go(gs, Object.assign({ t: i * 200, speed: 2, head: p.h }, base));
  gs = r.state;
  if (r.mark) gradualMarks.push({ t: i * 200, reason: r.reason, mark: r.mark });
});
let ws = A.fresh();
const wobble = [];
[0, 30, 0, 30].forEach((h, i) => {
  const r = go(ws, Object.assign({ t: i * 300, speed: 2, head: h }, base));
  ws = r.state;
  if (r.mark) wobble.push(r.reason);
});
let ss = A.fresh();
const stopMarks = [];
[[0, 2, 0], [100, 0, null], [800, 0, null]].forEach(row => {
  const r = go(ss, Object.assign({ t: row[0], speed: row[1], head: row[2] }, base));
  ss = r.state;
  if (r.mark) stopMarks.push({ t: row[0], reason: r.reason, mark: r.mark });
});
let ns = A.fresh();
const firstInside = go(ns, { t: 0, speed: 0, head: null, near: true, started: true, covered: false });
ns = go(firstInside.state, { t: 100, speed: 0, head: null, near: false, started: true, covered: false }).state;
const nearEnter = go(ns, { t: 200, speed: 0, head: null, near: true, started: true, covered: false });
ns = go(nearEnter.state, { t: 400, speed: 0, head: null, near: false, started: true, covered: false }).state;
const nearSoon = go(ns, { t: 200 + 7999, speed: 0, head: null, near: true, started: true, covered: false });
const nearAgain = go(ns, { t: 200 + 8000, speed: 0, head: null, near: true, started: true, covered: false });
let cs = A.fresh();
cs = go(cs, Object.assign({ t: 0, speed: 2, head: 0 }, base)).state;
const covered = go(cs, Object.assign({}, base, { t: 1000, speed: 2, head: 90, covered: true }));
const afterCover = go(covered.state, Object.assign({}, base, { t: 2000, speed: 2, head: 90 }));
const notStarted = go(cs, Object.assign({}, base, { t: 1000, speed: 2, head: 90, started: false }));
let ts = A.fresh();
const tapStop = [];
[[0, true], [200, false], [700, false]].forEach(row => {
  const r = go(ts, { t: row[0], speed: null, head: null, near: null, tap: row[1], started: true, covered: false });
  ts = r.state;
  if (r.mark) tapStop.push({ t: row[0], reason: r.reason, mark: r.mark });
});
const tapIgnored = go(A.fresh(), { t: 0, speed: 0, head: null, near: false, tap: true, started: true, covered: false });
const empty = go(A.fresh(), {});
const box = { left: 0, top: 0, right: 320, bottom: 568 };
function inside(p) {
  return p.x >= box.left + 4 && p.y >= box.top + 4 && p.x + p.size <= box.right - 4 && p.y + p.size <= box.bottom - 4;
}
const corner = A.place(300, 540, box, 28, []);
const top = A.place(10, 10, box, 28, []);
const mid = A.place(160, 280, box, 28, []);
const midRect = { left: mid.x, top: mid.y, right: mid.x + mid.size, bottom: mid.y + mid.size };
const riceInMid = midRect.left <= 160 && 160 <= midRect.right && midRect.top <= 280 && 280 <= midRect.bottom;
const blocked = A.place(160, 280, box, 28, [{ left: 170, top: 240, right: 220, bottom: 290 }]);
const roll = A.readMotion({ nishioPixel: { roll: { x: 3, y: 4, vx: 2, vy: 0, v: 2 } } }, null, 0, 1000);
const rollN = A.readMotion({ nishioPixel: { roll: { x: 3, y: 4, vx: 0, vy: 2, v: 2 } } }, null, 0, 1000);
const me1 = { lat: 35, lng: 137 };
const me2 = { lat: 35, lng: 137.001 };
const moved = A.readMotion({ nishioGo: { me: me2 } }, me1, 0, 1000);
const nearFar = A.nearNow({ nishioGo: { me: me1, guide: { lat: 35.01, lng: 137 }, dist: () => 200, guideRadius: () => 40 } });
const nearClose = A.nearNow({ nishioGo: { me: me1, guide: { lat: 35, lng: 137 }, dist: () => 40, guideRadius: () => 40 } });
const noGuide = A.nearNow({ nishioGo: { me: me1, guide: null, dist: () => 1 } });

function fakeEl(id, opt) {
  opt = opt || {};
  const node = {
    id, hidden: !!opt.hidden, children: [], childElementCount: opt.kids || 0, style: {}, attrs: {}, className: '',
    parentNode: null, text: opt.text || '',
    classList: { contains(c) { return (opt.cls || []).indexOf(c) >= 0; } },
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'aria-live') this.live = true; },
    getAttribute(k) { return this.attrs[k]; },
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    removeChild(c) { c.parentNode = null; this.children = this.children.filter(x => x !== c); }
  };
  if (opt.rect) node.getBoundingClientRect = () => opt.rect;
  Object.defineProperty(node, 'textContent', {
    get() { return this.text; },
    set(v) { this.text = v; if (id === 'ptsNum') node.ptsSets = (node.ptsSets || 0) + 1; }
  });
  return node;
}
const saved = '{"points":7,"visits":{"a":1}}';
const sets = [];
const timeouts = [];
let now = 10000;
const intro = fakeEl('intro', { hidden: true });
const px = fakeEl('pxView', { rect: { left: 0, top: 40, right: 320, bottom: 500, width: 320, height: 460 } });
const pts = fakeEl('ptsNum', { text: '12' });
pts.ptsSets = 0;
const nodes = { intro, pxView: px, ptsNum: pts };
const body = fakeEl('body');
const head = fakeEl('head');
const doc = {
  hidden: false, body, head,
  getElementById(id) { return nodes[id] || null; },
  querySelector() { return doc._hit || null; },
  createElement() { return fakeEl('new'); },
  addEventListener() {}
};
body.appendChild = function (c) { c.parentNode = body; body.children.push(c); if (c.id) nodes[c.id] = c; return c; };
head.appendChild = body.appendChild;
const state = { points: 7, visits: { a: 1 } };
const stateJson = JSON.stringify(state);
let rollVx = 2, rollVy = 0;
const win = {
  document: doc,
  Date: { now() { return now; } },
  innerWidth: 320, innerHeight: 568,
  localStorage: {
    getItem(k) { if (k === 'nsg_state') return saved; return null; },
    setItem(k) { sets.push(k); }
  },
  nishioGo: { state, me: { lat: 35, lng: 137 }, guide: null, dist() { return 100; } },
  nishioPixel: {
    roll: { x: 10, y: 12, vx: 2, vy: 0, v: 2 },
    tileToClient() { return { x: 140, y: 220 }; },
    mapCovered() { return !!win._covered; }
  },
  matchMedia() { return { matches: !!win._reduce }; },
  setTimeout(fn, ms) { timeouts.push(ms); return timeouts.length; },
  clearTimeout() {},
  setInterval() { return 1; }
};
Object.defineProperty(win.nishioPixel.roll, 'vx', { get() { return rollVx; }, set(v) { rollVx = v; } });
Object.defineProperty(win.nishioPixel.roll, 'vy', { get() { return rollVy; }, set(v) { rollVy = v; } });
A.install(win);
A.tick();
now = 11000;
rollVx = 0; rollVy = 2;
win.nishioPixel.roll.v = 2;
A.tick();
const shown = nodes.nsgAiAizuchi;
const bubble = shown ? { text: shown.textContent, hidden: shown.attrs['aria-hidden'], live: !!shown.attrs['aria-live'], cls: shown.className } : null;
win._reduce = true;
now = 20000;
rollVx = 2; rollVy = 0;
A.tick();
now = 30000;
rollVx = 0; rollVy = -2;
const beforeReduce = timeouts.length;
A.tick();
const reduceBubble = nodes.nsgAiAizuchi;
doc._hit = { id: 'panel' };
now = 40000;
rollVx = 2; rollVy = 2;
A.tick();
const whilePanel = nodes.nsgAiAizuchi && nodes.nsgAiAizuchi.parentNode === body;

console.log(JSON.stringify({
  gap: A.GAP_MS, show: A.SHOW_MS, turnDeg: A.TURN_DEG,
  turn1: { mark: turn1.mark, reason: turn1.reason },
  tooSoon: tooSoon.mark, exactly: { mark: exactly.mark, reason: exactly.reason, dt: 8000 },
  gradualMarks, wobble, stopMarks,
  firstInside: firstInside.mark, nearEnter: { mark: nearEnter.mark, reason: nearEnter.reason },
  nearSoon: nearSoon.mark, nearAgain: { mark: nearAgain.mark, reason: nearAgain.reason },
  covered: covered.mark, afterCover: afterCover.mark, notStarted: notStarted.mark,
  tapStop, tapIgnored: tapIgnored.mark, empty: empty.mark,
  insideCorner: inside(corner), insideTop: inside(top), riceInMid, blockedX: blocked.x,
  rollHead: roll.head, rollSpeed: roll.speed, rollN: rollN.head,
  movedSpeed: moved.speed, movedHead: moved.head,
  nearFar, nearClose, noGuide,
  cssReduce: A.CSS.indexOf('prefers-reduced-motion:reduce') >= 0 && A.CSS.indexOf('#nsgAiAizuchi.still{animation:none') >= 0,
  bubble,
  reduceDelay: timeouts[beforeReduce],
  reduceCls: reduceBubble ? reduceBubble.className : '',
  whilePanel, ptsSets: pts.ptsSets, ptsText: pts.textContent,
  sets, stateSame: JSON.stringify(state) === stateJson, saved
}));
"""


class AizuchiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.src = JS.read_text(encoding="utf-8")

    def test_file_is_offline_and_quiet(self):
        self.assertTrue(JS.exists())
        subprocess.run(["node", "--check", str(JS)], check=True)
        self.assertLess(JS.stat().st_size, 16000)
        for bad in ("localStorage", "sessionStorage", "nsg_state", "fetch(", "XMLHttpRequest",
                    "WebSocket", "aria-live", "ptsNum", "http://", "https://", "geolocation",
                    "最高", "一番", "日本一", "カービィ", "任天堂"):
            self.assertNotIn(bad, self.src, bad)
        self.assertIn('aria-hidden', self.src)
        self.assertIn('"ai-aizuchi"', HTML)
        files = HTML.split("var files = [", 1)[1].split("]", 1)[0]
        self.assertGreater(files.rindex('"ai-aizuchi"'), files.rindex('"gotouchi-cards"'))
        self.assertNotIn("nishio-go/pixel.js", self.src)
        self.assertIn("prefers-reduced-motion:reduce", self.src)

    @unittest.skipUnless(shutil.which("node"), "node がない")
    def test_gap_place_and_dom(self):
        out = subprocess.run(["node", "-e", NODE, str(JS)], capture_output=True, text=True, check=True, timeout=10)
        o = json.loads(out.stdout)
        self.assertEqual(o["gap"], 8000)
        self.assertEqual(o["show"], 1000)
        self.assertGreaterEqual(o["turnDeg"], 55)
        self.assertEqual(o["turn1"], {"mark": "♪", "reason": "turn"})
        self.assertIsNone(o["tooSoon"])
        self.assertEqual(o["exactly"]["mark"], "♪")
        self.assertEqual(o["exactly"]["dt"], 8000)
        self.assertEqual(o["gradualMarks"], [{"t": 600, "reason": "turn", "mark": "♪"}])
        self.assertEqual(o["wobble"], [])
        self.assertEqual(o["stopMarks"], [{"t": 800, "reason": "stop", "mark": "！"}])
        self.assertIsNone(o["firstInside"])
        self.assertEqual(o["nearEnter"], {"mark": "♪", "reason": "near"})
        self.assertIsNone(o["nearSoon"])
        self.assertEqual(o["nearAgain"], {"mark": "♪", "reason": "near"})
        self.assertIsNone(o["covered"])
        self.assertIsNone(o["afterCover"])
        self.assertIsNone(o["notStarted"])
        self.assertEqual(o["tapStop"], [{"t": 700, "reason": "stop", "mark": "！"}])
        self.assertIsNone(o["tapIgnored"])
        self.assertIsNone(o["empty"])
        self.assertTrue(o["insideCorner"])
        self.assertTrue(o["insideTop"])
        self.assertFalse(o["riceInMid"])
        self.assertLess(o["blockedX"], 160)
        self.assertEqual(o["rollHead"], 0)
        self.assertEqual(o["rollSpeed"], 2)
        self.assertEqual(o["rollN"], 90)
        self.assertGreater(o["movedSpeed"], 1)
        self.assertLess(abs(o["movedHead"]), 5)
        self.assertIs(o["nearFar"], False)
        self.assertIs(o["nearClose"], True)
        self.assertIsNone(o["noGuide"])
        self.assertTrue(o["cssReduce"])
        self.assertEqual(o["bubble"]["text"], "♪")
        self.assertEqual(o["bubble"]["hidden"], "true")
        self.assertFalse(o["bubble"]["live"])
        self.assertEqual(o["bubble"]["cls"], "")
        self.assertEqual(o["reduceDelay"], 1000)
        self.assertEqual(o["reduceCls"], "still")
        self.assertFalse(o["whilePanel"])
        self.assertEqual(o["ptsSets"], 0)
        self.assertEqual(o["ptsText"], "12")
        self.assertEqual(o["sets"], [])
        self.assertTrue(o["stateSame"])
        self.assertEqual(o["saved"], '{"points":7,"visits":{"a":1}}')


if __name__ == "__main__":
    unittest.main()
