"""Phase 4 Round 7：文字の 入れ方、壊れた 保存、横向きの とじる。"""
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

NODE = r"""
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const root = process.argv[1];
const sb = {
  console, Math, JSON, Object, Array, Number, String, parseInt, parseFloat, isFinite, Date,
  setTimeout() { return 1; }, clearTimeout() {}, setInterval() { return 1; }, clearInterval() {}
};
const bag = {};
sb.localStorage = {
  getItem(k) { return Object.prototype.hasOwnProperty.call(bag, k) ? bag[k] : null; },
  setItem(k, v) { if (k === 'nsg_state') throw new Error('state'); bag[k] = String(v); }
};
sb.globalThis = sb; sb.window = sb; sb.global = sb;
function load(name) {
  vm.runInNewContext(fs.readFileSync(root + '/nishio-go/' + name, 'utf8'), sb, { filename: name });
}
['ai-sanpocho.js', 'ai-shiori.js', 'ai-narabe.js', 'ai-kirehashi.js', 'ai-sakimawari.js'].forEach(load);
const files = fs.readdirSync(root + '/nishio-go').filter(n => n.indexOf('ai-') === 0 && n.endsWith('.js'));
files.forEach(n => assert.strictEqual(fs.readFileSync(root + '/nishio-go/' + n, 'utf8').indexOf('innerHTML'), -1, n));
bag.nsg_ai_sanpo_week = '{';
assert.strictEqual(sb.nsgAiShiori.week('2026-12-20').items.length, 0);
bag.nsg_ai_sanpo_week = JSON.stringify({
  v: 1,
  days: {
    nope: { walk: 5 },
    '2026-12-20': { walk: 99999, narabe: 2, kire: 0, tetsudai: 0, evil: '<img onerror="x">' }
  }
});
const row = sb.nsgAiShiori.week('2026-12-20').items[0].row;
assert.strictEqual(row.walk, 9999);
assert.strictEqual(row.narabe, 1);
assert.strictEqual(JSON.stringify(row).indexOf('img'), -1);
bag.nsg_ai_otetsudai_help = '{';
assert.strictEqual(JSON.stringify(sb.nsgAiShiori.helps()), JSON.stringify({ v: 1, chikaku: 0, kiroku: 0, yasumi: 0 }));
bag.nsg_ai_otetsudai_help = JSON.stringify({ v: 1, chikaku: -3, kiroku: 1e12, yasumi: 'x' });
const help = sb.nsgAiShiori.helps();
assert.strictEqual(help.chikaku, 0);
assert.strictEqual(help.kiroku, 1000000);
assert.strictEqual(help.yasumi, 0);
bag.nsg_ai_kire_play = JSON.stringify({ v: 1, best: 1e15, last: 1 });
const play = sb.NISHIO_KIREHASHI.recordPlay(sb.localStorage, 10);
assert.strictEqual(play.best, 10);
assert.strictEqual(play.last, 10);
const raw = '{"v":1,"lastDay":"2026-12-20","later":["ok","<script>","@@@","' + 'x'.repeat(90) + '"]}';
const badLater = JSON.parse(JSON.stringify(sb.nsgAiSakimawari.parseSave(raw)));
assert.strictEqual(JSON.stringify(badLater.later), JSON.stringify(['ok']));
console.log(JSON.stringify({ ok: true, files: files.length }));
"""


class AiQaRound7Tests(unittest.TestCase):
    def test_corrupt_saves_and_no_inner_html(self):
        proc = subprocess.run(["node", "-e", NODE, str(ROOT)], capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, proc.stderr)
        data = json.loads(proc.stdout.strip().splitlines()[-1])
        self.assertTrue(data["ok"])
        self.assertGreaterEqual(data["files"], 11)

    def test_landscape_close_stays_on_screen(self):
        script = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { ({ chromium } = require('playwright-core')); }
const root = process.argv[1];
const files = ['ai-kotoba-btn.js', 'ai-narabe.js', 'ai-kirehashi.js', 'ai-otetsudai.js', 'ai-sanpocho.js', 'ai-shiori.js'];
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
  :root{--bar-h:52px;--tabs-h:58px;--safe-b:0px}
  body{margin:0}
  header.bar{position:fixed;top:0;left:0;right:0;height:52px}
  .tabs{position:fixed;left:0;right:0;bottom:0;height:58px}
  #panel-log{position:fixed;top:52px;left:0;right:0;bottom:58px;overflow:auto;padding:8px}
  [hidden]{display:none!important}
  h2{margin:8px 0}
</style></head><body>
<header class="bar"></header>
<nav class="tabs">
  <button type="button" data-tab="log" id="logTab">きろく</button>
  <button type="button" data-tab="album" id="albumTab">アルバム</button>
  <button type="button" data-tab="settings" id="settingsTab">せってい</button>
  <button type="button" id="locateBtn">現在地</button>
</nav>
<section id="panel-log"><h2>きろく</h2></section>
<div id="intro" hidden></div><div id="bootCover" class="off"></div><div id="reward"></div>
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
const candidates = [process.env.CHROMIUM_EXECUTABLE, process.env.CHROMIUM, '/opt/google/chrome/chrome', '/usr/bin/google-chrome'].filter(Boolean);
const executable = candidates.find((p) => fs.existsSync(p));
(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const browser = await chromium.launch({ headless: true, executablePath: executable || undefined, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const errors = [];
  const sizes = [[568, 320], [667, 375]];
  try {
    const page = await browser.newPage();
    page.on('pageerror', (err) => errors.push(String(err)));
    await page.goto('http://127.0.0.1:' + port + '/fixture.html', { waitUntil: 'load' });
    await page.waitForSelector('#kireOpen');
    for (const [w, h] of sizes) {
      await page.setViewportSize({ width: w, height: h });
      const fit = await page.evaluate(async ({ w, h }) => {
        function box(el) {
          const r = el.getBoundingClientRect();
          return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, height: r.height, width: r.width };
        }
        function onScreen(b) {
          return b.height >= 44 && b.top >= -1 && b.bottom <= innerHeight + 1 && b.left >= -1 && b.right <= innerWidth + 1;
        }
        function shut() {
          const kw = document.getElementById('kireWin');
          if (kw) kw.hidden = true;
          const sw = document.getElementById('aiShioriWin');
          if (sw) sw.hidden = true;
          const play = document.getElementById('aiNarabePlay');
          if (play) play.hidden = true;
          const menu = document.querySelector('#nsgAiKotoba .kb-list');
          if (menu) menu.hidden = true;
        }
        shut();
        document.getElementById('kireOpen').click();
        const kire = box(document.getElementById('kireClose'));
        shut();
        document.getElementById('aiShioriOpen').click();
        const shiori = box(document.getElementById('aiShioriClose'));
        shut();
        document.getElementById('aiNarabeOpen').click();
        document.getElementById('aiNarabeClose').scrollIntoView({ block: 'nearest' });
        const narabe = box(document.getElementById('aiNarabeClose'));
        const roles = [...document.querySelectorAll('#aiOtetsudai button.ai-role')];
        roles.forEach(el => el.scrollIntoView({ block: 'nearest' }));
        const roleOk = roles.every(el => onScreen(box(el)));
        shut();
        document.querySelector('#nsgAiKotoba .kb-fab').click();
        const acts = [...document.querySelectorAll('#nsgAiKotoba .kb-act')];
        const actOk = [];
        for (const el of acts) {
          el.scrollIntoView({ block: 'nearest' });
          actOk.push(onScreen(box(el)));
        }
        return {
          w, h, iw: innerWidth, ih: innerHeight,
          kire: onScreen(kire), shiori: onScreen(shiori), narabe: onScreen(narabe),
          roleOk, actOk, acts: acts.length, narabeBox: narabe
        };
      }, { w, h });
      assert.equal(fit.iw, w);
      assert.equal(fit.ih, h);
      assert.equal(fit.kire, true, JSON.stringify(fit));
      assert.equal(fit.shiori, true, JSON.stringify(fit));
      assert.equal(fit.narabe, true, JSON.stringify(fit));
      assert.equal(fit.roleOk, true, JSON.stringify(fit));
      assert.ok(fit.acts >= 4);
      assert.ok(fit.actOk.every(Boolean), JSON.stringify(fit));
    }
    assert.equal(errors.length, 0, errors.join('\n'));
    console.log(JSON.stringify({ ok: true, sizes: sizes.length }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((err) => { console.error(err); process.exit(1); });
"""
        proc = subprocess.run(["node", "-e", script, str(ROOT)], capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, proc.stderr[-3000:] + proc.stdout[-800:])
        data = json.loads(proc.stdout.strip().splitlines()[-1])
        self.assertTrue(data["ok"])
