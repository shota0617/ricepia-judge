"""Phase 3 Round 1：3画面の 実操作で 見つかった 粗の 回帰。

きろくの 知らせが 札の ボタンに かぶらない。きれはしは きろくを 閉じたら しまう。
壊れた 保存や 書けない 保存でも 落ちない。係の ボタンは 44px より 細く ならない。
"""
import json
import os
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
AI = [
    "ai-narabe", "ai-mekubase", "ai-sakimawari", "ai-kotoba", "ai-kotoba-btn",
    "ai-kangaeru", "ai-aizuchi", "ai-sanpocho", "ai-kirehashi", "ai-otetsudai", "ai-shiori",
]
BANNED = ["最安", "No.1", "Ｎｏ．１", "日本一", "最大級", "唯一", "有数", "世界一", "任天堂", "カービィ"]

KIRE = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright-core');
const root = process.argv[1];
const chrome = process.argv[2];
const html = `<!doctype html><html><head><meta charset="utf-8"></head><body>
<section class="panel" id="panel-log"><h2>きろく</h2></section>
<script src="/nishio-go/ai-kirehashi.js"></script>
</body></html>`;
const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u === '/nishio-go/ai-kirehashi.js') {
    res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
    fs.createReadStream(path.join(root, 'nishio-go/ai-kirehashi.js')).pipe(res);
    return;
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(html);
});
(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const browser = await chromium.launch({ headless: true, executablePath: chrome, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const page = await browser.newPage({ viewport: { width: 320, height: 568 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('http://127.0.0.1:' + server.address().port + '/', { waitUntil: 'load' });
  await page.waitForSelector('#kireOpen');
  await page.click('#kireOpen');
  await page.waitForSelector('#kireWin:not([hidden])');
  const opened = await page.evaluate(() => !document.getElementById('kireWin').hidden);
  await page.evaluate(() => { document.getElementById('panel-log').hidden = true; });
  await page.waitForFunction(() => document.getElementById('kireWin').hidden);
  await page.evaluate(() => { document.getElementById('panel-log').hidden = false; });
  await page.click('#kireOpen');
  await page.waitForSelector('#kireWin:not([hidden])');
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.getElementById('kireWin').hidden);
  await page.evaluate(() => { document.getElementById('panel-log').hidden = false; });
  await page.click('#kireOpen');
  await page.waitForSelector('#kireWin:not([hidden])');
  await page.evaluate(() => { document.body.classList.add('pxw'); });
  await page.waitForFunction(() => document.getElementById('kireWin').hidden);
  const strips = await page.evaluate(() => document.querySelectorAll('#kireBoard .kire-strip').length);
  console.log(JSON.stringify({ ok: true, opened, strips, errors }));
  await browser.close();
  server.close();
})().catch((e) => { console.error(e); process.exit(1); });
"""

STORE = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = process.argv[1];
function bag() {
  const mem = {
    nsg_ai_narabe: '{',
    nsg_ai_sakimawari: 'not-json',
    nsg_ai_kangaeru: '{',
    nsg_ai_kirehashi: '[]',
    nsg_ai_sanpocho: '{"v":1,"day":"x"}',
    nsg_state: '{"points":3,"visits":{}}'
  };
  return {
    getItem(k) { if (k === 'boom') throw new Error('no'); return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },
    setItem(k) { if (String(k).indexOf('nsg_ai_') === 0) throw new Error('quota'); mem[k] = 'x'; },
    removeItem() {},
    key() { return null; },
    get length() { return 0; }
  };
}
const store = bag();
const document = {
  readyState: 'complete', hidden: false, head: {}, body: { classList: { contains() { return false; } } },
  getElementById() { return null; }, createElement() { return { style: {}, appendChild() {} }; },
  addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; }
};
document.documentElement = document.head;
const window = { document, localStorage: store, addEventListener() {}, setInterval() { return 0; }, clearInterval() {} };
window.window = window;
const ctx = vm.createContext(window);
for (const name of ['ai-narabe.js', 'ai-sakimawari.js', 'ai-kangaeru.js', 'ai-kirehashi.js', 'ai-sanpocho.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, 'nishio-go', name), 'utf8'), ctx, { filename: name });
}
assert.equal(window.nsgAiNarabe.readSave().v, 1);
assert.equal(window.nsgAiNarabe.writeSave(window.nsgAiNarabe.emptySave()), false);
assert.equal(JSON.stringify(window.nsgAiSakimawari.readSave().later), '[]');
assert.equal(window.nsgAiSakimawari.writeSave(window.nsgAiSakimawari.emptySave()), false);
assert.equal(JSON.stringify(window.NISHIO_AI_KANGAERU.readStore(store)), '{"ok":0,"tried":0}');
assert.equal(window.NISHIO_AI_KANGAERU.writeStore(store, { ok: 1, tried: 1 }), false);
assert.equal(window.NISHIO_KIREHASHI.readSolved(store), 0);
assert.doesNotThrow(() => window.NISHIO_KIREHASHI.writeSolved(store));
const summary = window.NISHIO_AI_SANPOCHO.summary('{', [], null, '2026-12-20');
assert.ok(summary && summary.lines);
assert.equal(store.getItem('nsg_state'), '{"points":3,"visits":{}}');
console.log(JSON.stringify({ ok: true }));
"""


class AiQaRound1Tests(unittest.TestCase):
    def test_words_and_tap_rules(self):
        for name in AI:
            src = (ROOT / "nishio-go" / (name + ".js")).read_text(encoding="utf-8")
            for word in BANNED:
                self.assertNotIn(word, src, name + " " + word)
            self.assertNotIn("setItem('nsg_state'", src)
            self.assertNotIn('setItem("nsg_state"', src)
        oto = (ROOT / "nishio-go" / "ai-otetsudai.js").read_text(encoding="utf-8")
        self.assertIn("min-width:44px", oto)
        self.assertIn("flex-wrap:wrap", oto)
        san = (ROOT / "nishio-go" / "ai-sanpocho.js").read_text(encoding="utf-8")
        self.assertIn("body:has(#panel-log:not([hidden])) .toast.show", san)
        self.assertIn("paddingTop", san)
        kire = (ROOT / "nishio-go" / "ai-kirehashi.js").read_text(encoding="utf-8")
        self.assertIn("logPanel.hidden) hide()", kire)
        self.assertIn("Escape", kire)
        self.assertIn("pxw", kire)

    def test_broken_storage_does_not_throw_or_touch_state(self):
        out = subprocess.run(["node", "-e", STORE, str(ROOT)], capture_output=True, text=True, timeout=20)
        self.assertEqual(out.returncode, 0, out.stderr[-1500:] or out.stdout[-500:])
        self.assertIn('"ok":true', out.stdout)

    def test_kire_closes_when_the_log_or_the_world_takes_over(self):
        chrome = os.environ.get("CHROME") or "/opt/google/chrome/chrome"
        if not Path(chrome).exists():
            self.skipTest("chrome が ない")
        env = os.environ.copy()
        env["NODE_PATH"] = "/tmp/pwtest/node_modules" + (os.pathsep + env["NODE_PATH"] if env.get("NODE_PATH") else "")
        out = subprocess.run(
            ["node", "-e", KIRE, str(ROOT), chrome],
            cwd=ROOT, capture_output=True, text=True, timeout=40, env=env,
        )
        self.assertEqual(out.returncode, 0, out.stdout[-800:] + "\n" + out.stderr[-800:])
        data = json.loads([ln for ln in out.stdout.splitlines() if ln.startswith("{")][-1])
        self.assertTrue(data["ok"])
        self.assertTrue(data["opened"])
        self.assertEqual(data["errors"], [])
        self.assertEqual(data["strips"], 5)


if __name__ == "__main__":
    unittest.main()
