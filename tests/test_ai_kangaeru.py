"""きろくの「かんがえる なぞなぞ」。答える前は正解を出さない。ヒントは押したときだけ。"""
import json
import os
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JS = ROOT / "nishio-go" / "ai-kangaeru.js"
HTML = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
SRC = JS.read_text(encoding="utf-8")

BANNED = ["最高", "一番", "いちばん", "日本一", "世界一", "最大", "唯一", "有数", "任天堂", "カービィ", "Kirby", "Nintendo", "No.1"]
AI_TAIL = [
    "ai-narabe", "ai-mekubase", "ai-sakimawari", "ai-kotoba", "ai-kotoba-btn",
    "ai-kangaeru", "ai-aizuchi", "ai-sanpocho", "ai-kirehashi", "ai-otetsudai", "ai-shiori",
]

LOGIC = r"""
const assert = require('node:assert/strict');
global.window = {};
require(process.argv[1]);
const K = window.NISHIO_AI_KANGAERU;
assert.equal(K.KEY, 'nsg_ai_kangaeru');
assert.equal(K.VER, 1);
assert.ok(K.LIST.length >= 8);
const ids = new Set();
for (const item of K.LIST) {
  assert.equal(item.a !== item.b, true, item.id);
  assert.equal(item.hints.length, 2, item.id);
  ids.add(item.id);
  for (const h of item.hints) {
    assert.equal(h.includes(item.a), false, item.id + ' hint leaks a');
    assert.equal(h.includes(item.b), false, item.id + ' hint leaks b');
  }
}
assert.equal(ids.size, K.LIST.length);

const item = K.LIST[0];
const right = K.start(item, () => 0.8);
assert.deepEqual(right.choices, [item.a, item.b]);
assert.equal(right.answer, 0);
const left = K.start(item, () => 0);
assert.deepEqual(left.choices, [item.b, item.a]);
assert.equal(left.answer, 1);
const shown = K.view(right);
assert.deepEqual(Object.keys(shown).sort(), ['choices', 'done', 'hints', 'hit', 'id', 'q', 'say']);
assert.equal(shown.say, '');
assert.equal(shown.done, false);
assert.equal(shown.hit, null);
assert.deepEqual(shown.hints, []);
assert.equal(JSON.stringify(shown).includes('"answer"'), false);

K.hint(right);
assert.deepEqual(K.view(right).hints, [item.hints[0]]);
assert.equal(K.view(right).say, '');
K.hint(right);
assert.deepEqual(K.view(right).hints, item.hints);
K.hint(right);
assert.equal(K.view(right).hints.length, 2);

const mem = { ok: 0, tried: 0 };
K.answer(right, 1, mem);
assert.deepEqual(mem, { ok: 0, tried: 1 });
assert.equal(K.view(right).say, 'こたえは ' + item.a);
assert.equal(K.view(right).hit, false);
const step = right.step;
K.hint(right);
K.answer(right, 0, mem);
assert.equal(right.step, step);
assert.deepEqual(mem, { ok: 0, tried: 1 });

const okq = K.start(item, () => 0.8);
const mem2 = { ok: 0, tried: 0 };
K.answer(okq, 0, mem2);
assert.deepEqual(mem2, { ok: 1, tried: 1 });
assert.equal(K.view(okq).say, 'そのとおり');
assert.equal(K.view(okq).say.includes(item.a), false);

const seen = [];
const got = [];
for (let i = 0; i < K.LIST.length; i++) got.push(K.pick(K.LIST, seen, () => 0).id);
assert.equal(new Set(got).size, K.LIST.length);
const again = K.pick(K.LIST, seen, () => 0);
assert.equal(seen.length, 1);
assert.equal(again.id, K.LIST[0].id);

const bag = { nsg_state: '{"points":4,"visits":{"a":1}}', nsg_state_demo: 'same' };
const store = {
  getItem(k) { return Object.prototype.hasOwnProperty.call(bag, k) ? bag[k] : null; },
  setItem(k, v) { if (String(k).indexOf('nsg_state') === 0) throw new Error('state write ' + k); bag[k] = String(v); }
};
assert.deepEqual(K.readStore(store), { ok: 0, tried: 0 });
assert.equal(K.writeStore(store, { ok: 2, tried: 5, extra: 9 }), true);
assert.equal(bag.nsg_state, '{"points":4,"visits":{"a":1}}');
assert.equal(bag.nsg_state_demo, 'same');
assert.deepEqual(JSON.parse(bag[K.KEY]), { v: 1, ok: 2, tried: 5 });
assert.deepEqual(Object.keys(JSON.parse(bag[K.KEY])), ['v', 'ok', 'tried']);
bag[K.KEY] = '{';
assert.deepEqual(K.readStore(store), { ok: 0, tried: 0 });
bag[K.KEY] = '{"v":2,"ok":3,"tried":3}';
assert.deepEqual(K.readStore(store), { ok: 0, tried: 0 });
bag[K.KEY] = '{"v":1,"ok":9,"tried":2}';
assert.deepEqual(K.readStore(store), { ok: 2, tried: 2 });
bag[K.KEY] = '{"v":1,"ok":-3,"tried":1.9}';
assert.deepEqual(K.readStore(store), { ok: 0, tried: 1 });
const bad = { getItem() { throw new Error('no'); }, setItem() { throw new Error('no'); } };
assert.deepEqual(K.readStore(bad), { ok: 0, tried: 0 });
assert.equal(K.writeStore(bad, { ok: 1, tried: 1 }), false);
assert.equal(K.writeStore(null, { ok: 1, tried: 1 }), false);

function fake(extra, hidden) {
  const map = Object.assign({
    bootCover: { classList: { contains: (c) => c === 'off' } },
    intro: { hidden: true },
    'panel-log': { hidden: false },
    howto: { hidden: true }, share: { hidden: true }, coupon: { hidden: true },
    pxInfo: { hidden: true }, nazoWin: { hidden: true }, reward: { hidden: true }
  }, extra || {});
  return { hidden: !!hidden, getElementById: (id) => (Object.prototype.hasOwnProperty.call(map, id) ? map[id] : null) };
}
assert.equal(K.blocked(fake()), false);
assert.equal(K.blocked(fake(null, true)), true);
assert.equal(K.blocked(fake({ intro: { hidden: false } })), true);
assert.equal(K.blocked(fake({ 'panel-log': { hidden: true } })), true);
assert.equal(K.blocked(fake({ bootCover: { classList: { contains: () => false } } })), true);
assert.equal(K.blocked(fake({ reward: { hidden: false } })), true);
assert.equal(K.blocked(fake({ howto: { hidden: false } })), true);
assert.equal(K.blocked({ hidden: false, getElementById() { throw new Error('x'); } }), true);
console.log('ok');
"""

BROWSER = r"""
const fs = require('node:fs');
const [jsPath, executable] = process.argv.slice(1);
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { console.log(JSON.stringify({ skip: 'Playwright unavailable', detail: String(e) })); process.exit(0); }
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;height:100%}
[hidden]{display:none !important}
#panel-log{position:fixed;top:52px;left:0;right:0;bottom:58px;overflow-y:auto;padding:16px 16px 32px;background:#f6f4ec}
.btn{border:0;border-radius:10px;padding:8px 14px;background:#2f5d3a;color:#fff;font-weight:700;white-space:nowrap}
#intro{position:fixed;inset:0}
</style></head><body>
<div id="bootCover" class="off"></div>
<div id="intro"></div>
<section id="panel-log" hidden><div style="height:900px"></div></section>
<div id="howto" hidden></div>
<div id="reward" hidden></div>
<script src="/nishio-go/ai-kangaeru.js"></script>
</body></html>`;
const js = fs.readFileSync(jsPath);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  let browser;
  try {
    try {
      browser = await chromium.launch({ executablePath: executable || undefined, timeout: 20000, headless: true,
        args: ['--no-sandbox', '--disable-background-networking', '--disable-dev-shm-usage'] });
    } catch (e) { console.log(JSON.stringify({ skip: 'Chromium unavailable', detail: String(e) })); return; }
    const out = [];
    for (const [w, h, reduced] of [[320, 568, false], [320, 568, true], [390, 844, false]]) {
      const leaks = [];
      const context = await browser.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true,
        reducedMotion: reduced ? 'reduce' : 'no-preference', serviceWorkers: 'block' });
      await context.addInitScript(() => {
        const state = '{"points":7,"visits":{"a":1}}';
        localStorage.setItem('nsg_state', state);
        localStorage.setItem('nsg_state_demo', 'keep');
        const g = localStorage.getItem.bind(localStorage);
        const s = localStorage.setItem.bind(localStorage);
        const reads = [], writes = [];
        localStorage.getItem = (k) => { reads.push(String(k)); return g(k); };
        localStorage.setItem = (k, v) => { writes.push(String(k)); return s(k, v); };
        window.__aiStore = { reads, writes, state };
      });
      await context.route('**/*', async (route) => {
        const u = new URL(route.request().url());
        if (u.origin !== 'http://kan.test') { leaks.push(u.href); return route.abort(); }
        if (u.pathname === '/') return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: html });
        if (u.pathname === '/nishio-go/ai-kangaeru.js') return route.fulfill({ status: 200, contentType: 'text/javascript; charset=utf-8', body: js });
        leaks.push(u.pathname); return route.abort();
      });
      const errors = [];
      const page = await context.newPage();
      page.on('pageerror', (e) => errors.push(String(e)));
      await page.goto('http://kan.test/', { waitUntil: 'load', timeout: 20000 });
      await page.waitForSelector('#aiKangaeru', { state: 'attached' });
      await sleep(500);
      const beforeOpen = await page.locator('#aiKangaeru').isHidden();
      await page.evaluate(() => { document.getElementById('panel-log').hidden = false; });
      await sleep(500);
      const duringIntro = await page.locator('#aiKangaeru').isHidden();
      await page.evaluate(() => { document.getElementById('intro').hidden = true; });
      await page.waitForSelector('#aiKangaeru:not([hidden])', { timeout: 2000 });
      const look = () => page.evaluate(() => {
        const card = document.getElementById('aiKangaeru');
        const q = card.querySelector('.ai-kan-q').textContent;
        const item = window.NISHIO_AI_KANGAERU.LIST.find((x) => x.q === q);
        const reads = window.__aiStore.reads.slice();
        const writes = window.__aiStore.writes.slice();
        const say = card.querySelector('.ai-kan-say');
        const buttons = [...card.querySelectorAll('button')].map((b) => ({
          t: b.textContent, hidden: b.hidden, h: Math.round(b.getBoundingClientRect().height), cls: b.className
        }));
        const panel = document.getElementById('panel-log').getBoundingClientRect();
        const cs = getComputedStyle(card);
        const btnCs = getComputedStyle(card.querySelector('button'));
        return {
          q, a: item.a, b: item.b, h0: item.hints[0], h1: item.hints[1],
          say: say.textContent, sayHidden: say.hidden, hints: card.querySelector('.ai-kan-hints').textContent,
          buttons, parent: card.parentElement.id, pos: cs.position,
          anim: cs.animationName, trans: btnCs.transitionDuration,
          live: card.querySelectorAll('[aria-live]').length,
          panel: { top: panel.top, bottom: panel.bottom, left: panel.left, right: panel.right },
          vw: innerWidth, vh: innerHeight,
          state: localStorage.getItem('nsg_state'), demo: localStorage.getItem('nsg_state_demo'),
          saved: localStorage.getItem('nsg_ai_kangaeru'),
          writes, reads
        };
      });
      const fit = async () => {
        const texts = await page.locator('#aiKangaeru button:visible').allTextContents();
        const boxes = [];
        for (const t of texts) {
          const loc = page.locator('#aiKangaeru button', { hasText: t }).first();
          await loc.scrollIntoViewIfNeeded();
          boxes.push(await page.evaluate((label) => {
            const b = [...document.querySelectorAll('#aiKangaeru button')].find((x) => x.textContent === label && !x.hidden);
            const r = b.getBoundingClientRect();
            const p = document.getElementById('panel-log').getBoundingClientRect();
            return { t: label, top: r.top, bottom: r.bottom, left: r.left, right: r.right, h: r.height,
              panel: { top: p.top, bottom: p.bottom, left: p.left, right: p.right }, vw: innerWidth, vh: innerHeight };
          }, t));
        }
        return boxes;
      };
      const openFit = await fit();
      const open = await look();
      const tap = async (text) => {
        const loc = page.locator('#aiKangaeru button', { hasText: text }).first();
        await loc.scrollIntoViewIfNeeded();
        const box = await loc.boundingBox();
        await page.touchscreen.tap(box.x + box.width / 2, box.y + Math.min(box.height / 2, 22));
      };
      await tap('ヒント');
      const hint1 = await look();
      await tap('ヒント');
      const hint2 = await look();
      await tap(open.b);
      const wrong = await look();
      await tap('つぎ');
      const next = await look();
      await tap(next.a);
      const right = await look();
      const fittedBoxes = await fit();
      const fitted = await look();
      await page.evaluate(() => { const r = document.getElementById('reward'); r.hidden = false; r.classList.add('show'); });
      await sleep(500);
      const covered = await page.locator('#aiKangaeru').isHidden();
      await page.reload({ waitUntil: 'load' });
      const kept = await page.evaluate(() => localStorage.getItem('nsg_ai_kangaeru'));
      const state2 = await page.evaluate(() => localStorage.getItem('nsg_state'));
      out.push({ size: w + 'x' + h, reduced, errors, leaks, beforeOpen, duringIntro, open, openFit, hint1, hint2, wrong, next, right, fitted, fittedBoxes, covered, kept, state2 });
      await context.close();
    }
    console.log(JSON.stringify(out));
  } finally { if (browser) await browser.close(); }
})().catch((e) => { console.error(String(e.stack || e)); process.exitCode = 1; });
"""


def inside(box, panel, vw, vh):
    return (box["h"] >= 44 and box["top"] >= panel["top"] - 1 and box["bottom"] <= panel["bottom"] + 1
            and box["left"] >= panel["left"] - 1 and box["right"] <= panel["right"] + 1
            and box["right"] <= vw + 1 and box["bottom"] <= vh + 1 and box["top"] >= -1)


class AiKangaeruTests(unittest.TestCase):
    def test_source_stays_local_and_quiet(self):
        self.assertLess(JS.stat().st_size, 12000)
        self.assertEqual(subprocess.run(["node", "--check", str(JS)], cwd=ROOT).returncode, 0)
        for word in ("fetch(", "XMLHttpRequest", "WebSocket", "sendBeacon", "http://", "https://", "aria-live", "innerHTML", "nsg_state"):
            self.assertNotIn(word, SRC, word)
        self.assertIn("nsg_ai_kangaeru", SRC)
        self.assertIn("prefers-reduced-motion:reduce", SRC)
        self.assertIn("min-height:44px", SRC)
        self.assertIn("🤔 かんがえる なぞなぞ", SRC)
        self.assertEqual(SRC.count("setItem("), 1)
        self.assertIn("setItem(KEY,", SRC)
        for word in BANNED:
            self.assertNotIn(word, SRC, word)
        for name in ("nazonazo.js", "nazotoki.js", "game.js", "pixel.js"):
            self.assertNotIn("ai-kangaeru", (ROOT / "nishio-go" / name).read_text(encoding="utf-8"))
        m = __import__("re").search(r"var files = \[([^\]]*)\]", HTML)
        names = __import__("re").findall(r'"([\w-]+)"', m.group(1))
        self.assertEqual(names[names.index("gotouchi-cards") + 1:], AI_TAIL)
        self.assertLess(names.index("gotouchi-cards"), names.index("ai-kangaeru"))
        self.assertNotIn('"ai-kangaeru"', HTML[:HTML.index("var files = [")])

    def test_answer_stays_hidden_until_press(self):
        run = subprocess.run(["node", "-e", LOGIC, str(JS)], cwd=ROOT, capture_output=True, text=True, timeout=20)
        self.assertEqual(run.returncode, 0, run.stderr[-2000:])
        self.assertIn("ok", run.stdout)

    def test_screen_hides_the_answer_and_fits(self):
        node = shutil.which("node")
        if not node:
            self.skipTest("node がない")
        executable = os.environ.get("CHROMIUM_EXECUTABLE") or os.environ.get("CHROMIUM") or shutil.which("google-chrome") or "/opt/google/chrome/chrome"
        if not os.path.exists(executable):
            executable = ""
        env = os.environ.copy()
        extra = os.environ.get("NODE_PATH")
        env["NODE_PATH"] = "/tmp/pw-ai/node_modules" + ((":" + extra) if extra else "")
        run = subprocess.run([node, "-e", BROWSER, str(JS), executable], cwd=ROOT, capture_output=True, text=True, timeout=180, env=env)
        self.assertEqual(run.returncode, 0, run.stderr[-4000:])
        data = json.loads(run.stdout.strip().splitlines()[-1])
        if isinstance(data, dict) and data.get("skip"):
            self.skipTest(data["skip"] + " " + data.get("detail", "")[:240])
        for c in data:
            why = json.dumps({k: c[k] for k in ("size", "reduced", "errors", "leaks", "beforeOpen", "duringIntro", "covered")}, ensure_ascii=False)
            self.assertFalse(c["errors"], why)
            self.assertFalse(c["leaks"], why)
            self.assertTrue(c["beforeOpen"], why)
            self.assertTrue(c["duringIntro"], why)
            self.assertTrue(c["covered"], why)
            self.assertEqual(c["open"]["parent"], "panel-log")
            self.assertNotEqual(c["open"]["pos"], "fixed")
            self.assertEqual(c["open"]["live"], 0)
            self.assertEqual(c["open"]["say"], "")
            self.assertTrue(c["open"]["sayHidden"])
            self.assertEqual(c["open"]["hints"], "")
            self.assertNotIn("こたえは", c["open"]["say"])
            self.assertNotIn("そのとおり", "".join(b["t"] for b in c["open"]["buttons"]))
            self.assertTrue(any(b["t"] == c["open"]["a"] for b in c["open"]["buttons"]))
            self.assertTrue(any(b["t"] == c["open"]["b"] for b in c["open"]["buttons"]))
            self.assertGreaterEqual(len(c["openFit"]), 3)
            for box in c["openFit"]:
                self.assertTrue(inside(box, box["panel"], box["vw"], box["vh"]), box)
            self.assertEqual(c["hint1"]["hints"], c["open"]["h0"])
            self.assertNotIn(c["open"]["h1"], c["hint1"]["hints"])
            self.assertEqual(c["hint1"]["say"], "")
            self.assertEqual(c["hint2"]["hints"], c["open"]["h0"] + "\n" + c["open"]["h1"])
            self.assertEqual(c["hint2"]["say"], "")
            self.assertEqual(c["wrong"]["say"], "こたえは " + c["open"]["a"])
            self.assertFalse(c["wrong"]["sayHidden"])
            self.assertEqual(c["next"]["say"], "")
            self.assertTrue(c["next"]["sayHidden"])
            self.assertNotEqual(c["next"]["q"], c["open"]["q"])
            self.assertEqual(c["right"]["say"], "そのとおり")
            saved = json.loads(c["right"]["saved"])
            self.assertEqual(saved, {"v": 1, "ok": 1, "tried": 2})
            self.assertEqual(list(saved.keys()), ["v", "ok", "tried"])
            self.assertEqual(c["right"]["state"], '{"points":7,"visits":{"a":1}}')
            self.assertEqual(c["right"]["demo"], "keep")
            self.assertEqual(c["right"]["writes"], ["nsg_ai_kangaeru", "nsg_ai_kangaeru"])
            self.assertEqual(c["open"]["reads"], ["nsg_ai_kangaeru"])
            self.assertEqual(c["fitted"]["anim"], "none")
            self.assertEqual(c["fitted"]["trans"], "0s")
            self.assertGreaterEqual(len(c["fittedBoxes"]), 4)
            for box in c["fittedBoxes"]:
                self.assertTrue(inside(box, box["panel"], box["vw"], box["vh"]), box)
            self.assertEqual(json.loads(c["kept"]), {"v": 1, "ok": 1, "tried": 2})
            self.assertEqual(c["state2"], '{"points":7,"visits":{"a":1}}')


if __name__ == "__main__":
    unittest.main()
