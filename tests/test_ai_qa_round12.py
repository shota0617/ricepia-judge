"""Phase 6 Round 12：戻るキーは上のモーダルを1枚、さんぽ帳のメモは端末の中だけ。"""
import json
import os
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

NODE = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { ({ chromium } = require('playwright-core')); }
const root = process.argv[1];
const pageHtml = fs.readFileSync(path.join(root, 'nishio-go.html'), 'utf8');
const stack = (pageHtml.match(/\/\* ai-stack:start \*\/([\s\S]*?)\/\* ai-stack:end \*\//) || [])[1];
assert.ok(stack && stack.includes('__nsgCloseTopAiModal'), 'stack');
assert.ok(pageHtml.includes('?v=ai12'), 'ai cache key');
assert.ok(pageHtml.includes("r=1"), 'retry once');
assert.equal(pageHtml.includes('serviceWorker.register'), false);
const field = fs.readFileSync(path.join(root, 'nishio-go/godot/field.js'), 'utf8');
assert.ok(field.includes("serviceWorker: ''"));
const bridge = fs.readFileSync(path.join(root, 'android-nishio-go/app/src/main/assets/nishiogo-bridge.js'), 'utf8');
const backAt = bridge.indexOf('__nsgCloseTopAiModal');
const scanAt = bridge.indexOf("querySelectorAll('#share");
assert.ok(backAt >= 0 && backAt < scanAt, 'bridge asks the stack first');
const kt = fs.readFileSync(path.join(root, 'android-nishio-go/app/src/main/java/jp/ricepia/nishiogo/MainActivity.kt'), 'utf8');
assert.ok(kt.indexOf('__nishiogoOnBack()') < kt.indexOf('canGoBack()'));

const files = ['ai-kotoba.js','ai-sanpocho.js','ai-narabe.js','ai-kirehashi.js','ai-otetsudai.js','ai-shiori.js','ai-kotoba-btn.js'];
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
  body{margin:0} header.bar{position:fixed;top:0;left:0;right:0;height:52px}
  .tabs{position:fixed;left:0;right:0;bottom:0;height:58px}
  #panel-log{position:fixed;top:52px;left:0;right:0;bottom:58px;overflow:auto;padding:8px}
  [hidden]{display:none!important}
</style></head><body>
<header class="bar"></header>
<nav class="tabs"><button type="button" data-tab="log" id="logTab">きろく</button><button type="button" id="locateBtn">現在地</button></nav>
<section id="panel-log" class="panel"><h2>きろく</h2></section>
<div id="intro" hidden></div><div id="bootCover" class="off"></div><div id="reward"></div><div id="howto" hidden></div>
${files.map(n => '<script src="/nishio-go/' + n + '"></script>').join('')}
</body></html>`;
const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u.indexOf('/nishio-go/') === 0) {
    res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
    fs.createReadStream(path.join(root, 'nishio-go', u.slice(11))).pipe(res);
    return;
  }
  if (u === '/fixture.html') { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(html); return; }
  res.statusCode = 404; res.end('no');
});
const candidates = [process.env.CHROMIUM_EXECUTABLE, process.env.CHROMIUM, process.env.CHROME, '/opt/google/chrome/chrome'].filter(Boolean);
const executable = candidates.find((p) => fs.existsSync(p));

(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const browser = await chromium.launch({ headless: true, executablePath: executable || undefined, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const errors = [];
  try {
    const page = await browser.newPage();
    await page.addInitScript(stack);
    page.on('pageerror', (err) => errors.push(String(err)));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('http://127.0.0.1:' + port + '/fixture.html', { waitUntil: 'load' });
    await page.waitForSelector('#aiSanpoCopy');
    const memo = await page.evaluate(async () => {
      const order = [];
      window.__nsgAiStack.shut('sanpocho');
      window.__nsgAiStack.open('low', function () { order.push('low'); }, 10);
      window.__nsgAiStack.open('high', function () { order.push('high'); }, 100);
      const first = window.__nsgCloseTopAiModal();
      const second = window.__nsgCloseTopAiModal();
      const none = window.__nsgCloseTopAiModal();
      const copy = document.getElementById('aiSanpoCopy');
      const lightLabel = copy.textContent;
      function setClip(value) {
        Object.defineProperty(navigator, 'clipboard', { configurable: true, value: value });
      }
      setClip({});
      copy.click();
      const box = document.getElementById('aiSanpoCopyBox');
      const fallback = box.hidden ? '' : box.textContent;
      setClip({ writeText: function () { return Promise.reject(new Error('no')); } });
      copy.click();
      await new Promise(function (r) { setTimeout(r, 30); });
      const rejected = box.hidden ? '' : box.textContent;
      let sent = '';
      setClip({ writeText: function (t) { sent = t; return Promise.resolve(); } });
      copy.click();
      await new Promise(function (r) { setTimeout(r, 30); });
      localStorage.setItem('nsg_text_more', '1');
      window.NISHIO_AI_SANPOCHO.refresh();
      const moreLabel = copy.textContent;
      const moreText = window.NISHIO_AI_SANPOCHO.memoText();
      return {
        order, first, second, none, lightLabel, fallback, rejected, sent, moreLabel, moreText,
        hiddenAfter: box.hidden, state: localStorage.getItem('nsg_state')
      };
    });
    assert.deepEqual(memo.order, ['high', 'low']);
    assert.equal(memo.first, true);
    assert.equal(memo.second, true);
    assert.equal(memo.none, false);
    assert.equal(memo.lightLabel, 'コピー');
    assert.ok(memo.fallback.indexOf('きょうの さんぽ\n') === 0, memo.fallback);
    assert.ok(memo.rejected.indexOf('きょうの さんぽ') === 0, memo.rejected);
    assert.equal(memo.sent, memo.rejected);
    assert.equal(memo.hiddenAfter, true);
    assert.equal(memo.moreLabel, 'メモをコピー');
    assert.ok(memo.moreText.indexOf('きょうの さんぽ帳\n') === 0, memo.moreText);
    assert.equal(memo.state, null);

    const closed = await page.evaluate(() => {
      window.NISHIO_AI_SANPOCHO.refresh();
      const out = [];
      document.getElementById('kireOpen').click();
      out.push(['kire-open', document.getElementById('kireWin').hidden]);
      window.__nsgCloseTopAiModal();
      out.push(['kire', document.getElementById('kireWin').hidden]);
      document.getElementById('aiShioriOpen').click();
      out.push(['shiori-open', document.getElementById('aiShioriWin').hidden]);
      window.__nsgCloseTopAiModal();
      out.push(['shiori', document.getElementById('aiShioriWin').hidden]);
      document.getElementById('aiNarabeOpen').click();
      document.querySelector('#aiOtetsudai button.ai-role').click();
      const noteOpen = document.querySelector('#aiOtetsudai .ai-note').hidden === false;
      window.__nsgCloseTopAiModal();
      const narabeShut = document.getElementById('aiNarabePlay').hidden === true;
      const noteStill = document.querySelector('#aiOtetsudai .ai-note').hidden === false;
      window.__nsgCloseTopAiModal();
      const noteShut = document.querySelector('#aiOtetsudai .ai-note').hidden === true;
      const pressed = document.querySelector('#aiOtetsudai button.ai-role').getAttribute('aria-pressed');
      const sanpoStill = document.getElementById('aiSanpocho').hidden === false;
      window.__nsgCloseTopAiModal();
      const sanpoShut = document.getElementById('aiSanpocho').hidden === true;
      const again = window.__nsgCloseTopAiModal();
      document.getElementById('panel-log').hidden = true;
      window.nsgAiKotobaBtn.open();
      const menu = document.querySelector('#nsgAiKotoba .kb-list').hidden === false;
      const menuShut = window.__nsgCloseTopAiModal() === true && document.querySelector('#nsgAiKotoba .kb-list').hidden === true;
      return { out, noteOpen, narabeShut, noteStill, noteShut, pressed, sanpoStill, sanpoShut, again, menu, menuShut };
    });
    assert.deepEqual(closed.out, [['kire-open', false], ['kire', true], ['shiori-open', false], ['shiori', true]]);
    assert.equal(closed.noteOpen, true);
    assert.equal(closed.narabeShut, true);
    assert.equal(closed.noteStill, true);
    assert.equal(closed.noteShut, true);
    assert.equal(closed.pressed, 'false');
    assert.equal(closed.sanpoStill, true);
    assert.equal(closed.sanpoShut, true);
    assert.equal(closed.again, false);
    assert.equal(closed.menu, true);
    assert.equal(closed.menuShut, true);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ ok: true }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
"""


class AiQaRound12Tests(unittest.TestCase):
    def test_back_closes_one_modal_and_memo_stays_on_device(self):
        env = os.environ.copy()
        env["NODE_PATH"] = env.get("NODE_PATH") or "/tmp/pwtest/node_modules"
        env["CHROMIUM_EXECUTABLE"] = env.get("CHROMIUM_EXECUTABLE") or env.get("CHROME") or shutil.which("google-chrome") or "/opt/google/chrome/chrome"
        proc = subprocess.run(["node", "-e", NODE, str(ROOT)], capture_output=True, text=True, env=env)
        self.assertEqual(proc.returncode, 0, proc.stderr[-2500:] + proc.stdout[-500:])
        data = json.loads([ln for ln in proc.stdout.splitlines() if ln.startswith("{")][-1])
        self.assertTrue(data["ok"])
