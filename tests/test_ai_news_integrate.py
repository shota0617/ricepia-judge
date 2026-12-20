"""10機能を 同時に 読んだ ときの 結合。

ならべかえ・めくばせ・さきまわり・かるい ことば・ことばの ボタン・かんがえる・
あいづち・さんぽ帳・きれはし・おてつだい が 1つの ページに 乗る。
コンソールの エラーと ページの エラーは 0、320×568 で 横にはみ出さない、
nsg_state は この 10個が 書き換えない。
"""
import json
import os
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
AI_TAIL = [
    "ai-narabe", "ai-mekubase", "ai-sakimawari", "ai-kotoba", "ai-kotoba-btn",
    "ai-kangaeru", "ai-aizuchi", "ai-sanpocho", "ai-kirehashi", "ai-otetsudai", "ai-shiori",
]
STATE = '{"pts":7,"visits":{"a":1},"walkDay":"2026-12-20"}'
GLOBALS = [
    "nsgAiNarabe", "NISHIO_AI_MEKUBASE", "nsgAiSakimawari", "nsgAiKotoba", "nsgAiKotobaBtn",
    "NISHIO_AI_KANGAERU", "NISHIO_AI_AIZUCHI", "NISHIO_AI_SANPOCHO", "NISHIO_KIREHASHI", "NSG_AI_OTETSUDDAI",
]

BROWSER = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright-core');

const root = process.argv[1];
const chrome = process.argv[2];
const state = process.argv[3];
const leaflet = path.join(root, 'ios-nishio-go/vendor/leaflet');
const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2'
};
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  const rel = u === '/' ? 'nishio-go.html' : u.replace(/^\/+/, '');
  const file = path.join(root, rel);
  if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.statusCode = 404; res.end('no'); return;
  }
  res.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});

function overlap(a, b) {
  const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
  const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
  return w > 1 && h > 1;
}

(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const browser = await chromium.launch({
    headless: true, executablePath: chrome,
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });
  const views = [[320, 568], [390, 844], [768, 1024]];
  const report = [];
  try {
    for (const [w, h] of views) {
      const context = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: 1 });
      const page = await context.newPage();
      const errors = [], pageErrors = [], leaked = [];
      page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
      page.on('pageerror', (err) => pageErrors.push(String(err)));
      await page.route('**/*', async (route) => {
        const u = route.request().url();
        const local = u.startsWith('http://127.0.0.1') || u.startsWith('http://localhost');
        if (local) return route.continue();
        if (u.includes('leaflet@1.9.4/dist/leaflet.js')) {
          return route.fulfill({ path: path.join(leaflet, 'leaflet.js'), contentType: 'text/javascript' });
        }
        if (u.includes('leaflet@1.9.4/dist/leaflet.css')) {
          return route.fulfill({ path: path.join(leaflet, 'leaflet.css'), contentType: 'text/css' });
        }
        if (u.includes('leaflet@1.9.4/dist/images/')) {
          const name = u.split('/images/')[1].split('?')[0];
          const img = path.join(leaflet, 'images', name);
          if (fs.existsSync(img)) return route.fulfill({ path: img });
        }
        // 外には 出さない。手元の 空の 返事で 止める（通信そのものは しない）
        return route.fulfill({ status: 200, contentType: 'text/plain', body: '' });
      });
      await page.addInitScript((saved) => {
        localStorage.setItem('nsg_state', saved);
        window.__aiStateWrites = [];
        const orig = localStorage.setItem.bind(localStorage);
        localStorage.setItem = function (k, v) {
          const key = String(k);
          if (key === 'nsg_state' || key.indexOf('nsg_state_') === 0) {
            const stack = (new Error()).stack || '';
            if (/ai-[a-z0-9-]+\.js/.test(stack)) window.__aiStateWrites.push(key + ' ' + stack.split('\n')[1]);
          }
          return orig(k, v);
        };
      }, state);
      await page.goto('http://127.0.0.1:' + port + '/nishio-go.html', { waitUntil: 'load', timeout: 60000 });
      await page.waitForFunction(() => window.__nsgLazyDone === true, null, { timeout: 45000 });
      await page.waitForTimeout(900);
      const shot = await page.evaluate((names) => {
        const doc = document.documentElement;
        const missing = names.filter((n) => !window[n]);
        const fixedIds = ['aiMekubase', 'aiSakimawari', 'nsgAiAizuchi', 'nsgAiKotoba', 'kireWin'];
        function box(el) {
          if (!el || el.hidden) return null;
          const s = getComputedStyle(el);
          if (s.display === 'none' || s.visibility === 'hidden') return null;
          const r = el.getBoundingClientRect();
          if (r.width < 1 || r.height < 1) return null;
          return { id: el.id, top: r.top, left: r.left, right: r.right, bottom: r.bottom, w: r.width, h: r.height, pos: s.position };
        }
        const fixed = fixedIds.map((id) => box(document.getElementById(id))).filter(Boolean);
        const buttons = [...document.querySelectorAll('#nsgAiKotoba button, #aiSakimawari button, #aiMekubase button, #kireCard button, #aiNarabe button, #aiKangaeru button, #aiSanpocho button, #aiOtetsudai button, #aiKotoba button')]
          .filter((el) => !el.hidden && el.offsetParent)
          .map((el) => ({ id: el.id || el.textContent.slice(0, 12), h: el.getBoundingClientRect().height, w: el.getBoundingClientRect().width }));
        return {
          missing, fixed, buttons,
          scrollW: doc.scrollWidth, clientW: doc.clientWidth,
          bodyW: document.body.scrollWidth,
          writes: window.__aiStateWrites.slice(),
          holder: window.__nsgAiSay && window.__nsgAiSay.holder(),
          say: !!window.__nsgAiSay,
          state: localStorage.getItem('nsg_state')
        };
      }, GLOBALS_JSON);
      const say = await page.evaluate(() => {
        const s = window.__nsgAiSay;
        ['aizuchi', 'mekubase', 'sakimawari'].forEach((k) => s.release(k));
        const steps = [];
        steps.push(['aizuchi', s.claim('aizuchi', 10), s.holder()]);
        steps.push(['mekubase', s.claim('mekubase', 20), s.holder()]);
        steps.push(['aizuchi-again', s.claim('aizuchi', 10), s.holder()]);
        steps.push(['sakimawari', s.claim('sakimawari', 30), s.holder()]);
        steps.push(['mekubase-again', s.claim('mekubase', 20), s.holder()]);
        s.release('sakimawari');
        return steps;
      });
      await page.evaluate(() => { document.getElementById('panel-log').hidden = false; });
      await page.waitForTimeout(300);
      const logFit = await page.evaluate(() => {
        const panel = document.getElementById('panel-log');
        const pr = panel.getBoundingClientRect();
        const sel = '#aiNarabe button, #aiKotoba button, #aiKangaeru button, #aiSanpocho button, #aiOtetsudai button, #kireCard button, #aiSakimawari button';
        const buttons = [...panel.querySelectorAll(sel)].filter((el) => el.offsetParent).map((el) => {
          const r = el.getBoundingClientRect();
          return { id: el.id || el.textContent.slice(0, 12), h: r.height, w: r.width, top: r.top, bottom: r.bottom, right: r.right, left: r.left };
        });
        const toast = document.querySelector('.toast.show');
        const tr = toast ? toast.getBoundingClientRect() : null;
        const toastHit = (tr && tr.width > 2) ? buttons.filter((b) => b.left < tr.right - 2 && tr.left < b.right - 2 && b.top < tr.bottom - 2 && tr.top < b.bottom - 2).map((b) => b.id) : [];
        return {
          scrollW: panel.scrollWidth, clientW: panel.clientWidth, right: pr.right,
          buttons,
          spill: buttons.filter((b) => b.right > pr.right + 2 || b.left < pr.left - 2).map((b) => b.id),
          toastHit
        };
      });
      await page.waitForTimeout(200);
      const after = await page.evaluate(() => {
        function live(id) {
          const el = document.getElementById(id);
          if (!el || el.hidden) return false;
          const r = el.getBoundingClientRect();
          return r.width > 1 && r.height > 1 && getComputedStyle(el).display !== 'none';
        }
        const on = ['aiMekubase', 'aiSakimawari', 'nsgAiAizuchi'].filter(live);
        return { on, writes: window.__aiStateWrites.slice() };
      });
      report.push({
        w, h, missing: shot.missing, fixed: shot.fixed, buttons: shot.buttons, logFit,
        scrollW: shot.scrollW, clientW: shot.clientW, bodyW: shot.bodyW,
        writes: shot.writes.concat(after.writes), say, bubbles: after.on,
        errors, pageErrors, external: leaked, stateOk: typeof shot.state === 'string' && shot.state.charAt(0) === '{'
      });
      await context.close();
    }
    console.log(JSON.stringify({ ok: true, report }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
""".replace("GLOBALS_JSON", json.dumps(GLOBALS))


class AiNewsIntegrateTests(unittest.TestCase):
    def test_tail_order_and_sources_do_not_write_state(self):
        m = re.search(r"var files = \[([^\]]*)\]", HTML)
        self.assertTrue(m)
        names = re.findall(r'"([\w-]+)"', m.group(1))
        self.assertEqual(names[names.index("gotouchi-cards") + 1:], AI_TAIL)
        self.assertIn("window.__nsgAiSay", HTML)
        self.assertIn("claim: function (kind, pri)", HTML)
        for name in AI_TAIL:
            src = (ROOT / "nishio-go" / (name + ".js")).read_text(encoding="utf-8")
            self.assertNotIn("setItem('nsg_state'", src)
            self.assertNotIn('setItem("nsg_state"', src)
            self.assertNotIn("setItem( 'nsg_state'", src)
            for word in ("getUserMedia", "webkitSpeech", "microphone"):
                self.assertNotIn(word, src, name)
            for word in ("最高", "日本一", "世界一", "任天堂", "カービィ"):
                self.assertNotIn(word, src, name)
        self.assertIn("nsgAiKotobaBtn", (ROOT / "nishio-go" / "ai-kotoba-btn.js").read_text(encoding="utf-8"))
        self.assertIn("window.nsgAiKotoba", (ROOT / "nishio-go" / "ai-kotoba.js").read_text(encoding="utf-8"))

    def test_say_priority_in_the_loader(self):
        loader, = [s for s in re.findall(r"<script>(.*?)</script>", HTML, re.S) if "var files = [" in s]
        run = r"""
const vm = require('node:vm');
let load;
const window = { addEventListener(event, fn) { if (event === 'load') load = fn; } };
const document = { readyState: 'loading', createElement() { return {}; }, body: { appendChild() {} } };
vm.runInNewContext(%s, { window, document }, { timeout: 1000 });
const s = window.__nsgAiSay;
const lost = [];
s.onLose('aizuchi', () => lost.push('aizuchi'));
s.onLose('mekubase', () => lost.push('mekubase'));
s.onLose('sakimawari', () => lost.push('sakimawari'));
const out = {
  a: s.claim('aizuchi', 10) && s.holder() === 'aizuchi',
  m: s.claim('mekubase', 20) && s.holder() === 'mekubase' && lost.indexOf('aizuchi') >= 0,
  blocked: s.claim('aizuchi', 10) === false && s.holder() === 'mekubase',
  saki: s.claim('sakimawari', 30) && s.holder() === 'sakimawari',
  m2: s.claim('mekubase', 20) === false
};
s.release('sakimawari');
out.free = s.holder() === '' && s.claim('aizuchi', 10) && s.holder() === 'aizuchi';
console.log(JSON.stringify(out));
""" % json.dumps(loader)
        out = subprocess.run(["node", "-e", run], capture_output=True, text=True, timeout=10)
        self.assertEqual(out.returncode, 0, out.stderr)
        got = json.loads(out.stdout.strip().splitlines()[-1])
        self.assertTrue(all(got.values()), got)

    def test_page_loads_all_ten_without_errors_or_overflow(self):
        chrome = os.environ.get("CHROME") or os.environ.get("CHROMIUM") or "/opt/google/chrome/chrome"
        self.assertTrue(Path(chrome).exists(), chrome)
        env = os.environ.copy()
        env["NODE_PATH"] = "/tmp/pwtest/node_modules" + (os.pathsep + env["NODE_PATH"] if env.get("NODE_PATH") else "")
        out = subprocess.run(
            ["node", "-e", BROWSER, str(ROOT), chrome, STATE],
            cwd=ROOT, capture_output=True, text=True, timeout=180, env=env,
        )
        self.assertEqual(out.returncode, 0, out.stdout[-2000:] + "\n" + out.stderr[-2000:])
        line = [x for x in out.stdout.splitlines() if x.startswith("{")][-1]
        data = json.loads(line)
        self.assertTrue(data["ok"])
        for view in data["report"]:
            label = "%dx%d" % (view["w"], view["h"])
            self.assertEqual(view["missing"], [], label)
            self.assertEqual(view["errors"], [], label)
            self.assertEqual(view["pageErrors"], [], label)
            self.assertEqual(view["external"], [], label)
            self.assertLessEqual(view["scrollW"], view["clientW"] + 1, label)
            self.assertLessEqual(view["bodyW"], view["clientW"] + 1, label)
            self.assertEqual(view["writes"], [], label)
            self.assertTrue(view["stateOk"], label)
            self.assertLessEqual(len(view["bubbles"]), 1, label + " " + str(view["bubbles"]))
            steps = view["say"]
            self.assertEqual(steps[0], ["aizuchi", True, "aizuchi"])
            self.assertEqual(steps[1], ["mekubase", True, "mekubase"])
            self.assertEqual(steps[2], ["aizuchi-again", False, "mekubase"])
            self.assertEqual(steps[3], ["sakimawari", True, "sakimawari"])
            self.assertEqual(steps[4], ["mekubase-again", False, "sakimawari"])
            for b in view["buttons"] + view["logFit"]["buttons"]:
                self.assertGreaterEqual(b["h"], 44, label + " " + str(b))
                self.assertGreaterEqual(b["w"], 44, label + " " + str(b))
            self.assertLessEqual(view["logFit"]["scrollW"], view["logFit"]["clientW"] + 1, label)
            self.assertEqual(view["logFit"]["spill"], [], label)
            self.assertEqual(view["logFit"]["toastHit"], [], label)
            iw, ih = view["w"], view["h"]
            for box in view["fixed"]:
                if box["pos"] != "fixed":
                    continue
                self.assertGreaterEqual(box["left"], -1, label + " " + str(box))
                self.assertGreaterEqual(box["top"], -1, label + " " + str(box))
                self.assertLessEqual(box["right"], iw + 1, label + " " + str(box))
                self.assertLessEqual(box["bottom"], ih + 1, label + " " + str(box))
            for i, a in enumerate(view["fixed"]):
                for b in view["fixed"][i + 1:]:
                    self.assertFalse(overlap_py(a, b), label + " " + a["id"] + " " + b["id"])


def overlap_py(a, b):
    w = min(a["right"], b["right"]) - max(a["left"], b["left"])
    h = min(a["bottom"], b["bottom"]) - max(a["top"], b["top"])
    return w > 1 and h > 1


if __name__ == "__main__":
    unittest.main()
