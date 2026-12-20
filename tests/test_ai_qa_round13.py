"""Phase 7 Round 13：おやすみ、AIの記録だけ消す、キーボードで開いて Escape で戻る。"""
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
function cut(name) {
  const m = pageHtml.match(new RegExp('/\\* ' + name + ':start \\*/([\\s\\S]*?)/\\* ' + name + ':end \\*/'));
  assert.ok(m, name);
  return m[1];
}
const boot = cut('ai-stack') + '\n' + cut('ai-rest');
const files = ['ai-kotoba.js','ai-mekubase.js','ai-sakimawari.js','ai-aizuchi.js','ai-sanpocho.js','ai-narabe.js','ai-kirehashi.js','ai-otetsudai.js','ai-shiori.js','ai-kotoba-btn.js'];
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
  body{margin:0} header.bar{position:fixed;top:0;height:52px;left:0;right:0}
  .tabs{position:fixed;left:0;right:0;bottom:0;height:58px}
  #panel-log{position:fixed;top:52px;left:0;right:0;bottom:58px;overflow:auto;padding:8px}
  [hidden]{display:none!important}
  button:focus{outline:3px solid #c79100}
</style></head><body>
<header class="bar"></header>
<nav class="tabs"><button type="button" id="logTab" data-tab="log">きろく</button><button type="button" id="locateBtn">現在地</button></nav>
<section id="panel-log" class="panel"><h2>きろく</h2></section>
<div id="intro" hidden></div><div id="bootCover" class="off"></div><div id="reward"></div><div id="howto" hidden></div>
<script>
window.nishioGo = { me: { lat: 34.86, lng: 137.06 }, state: { visits: {} }, spots: [
  { id: 'castle', name: '西尾城址', lat: 34.861, lng: 137.061, featured: true, desc: '城址' }
] };
localStorage.setItem('nsg_state', '{"visits":{"a":1},"points":3}');
localStorage.setItem('nsg_text_more', '1');
localStorage.setItem('nsg_ai_kire_play', '{"v":1,"best":4}');
localStorage.setItem('nsg_ai_sanpo_week', '{"v":1,"days":{}}');
</script>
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
    await page.addInitScript(boot);
    page.on('pageerror', (err) => errors.push(String(err)));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('http://127.0.0.1:' + port + '/fixture.html', { waitUntil: 'load' });
    await page.waitForSelector('#aiRestBtn');
    const rest = await page.evaluate(() => {
      const state = localStorage.getItem('nsg_state');
      const btn = document.getElementById('aiRestBtn');
      const before = btn.getAttribute('aria-pressed');
      btn.click();
      const on = window.__nsgAiRest.on();
      const saved = localStorage.getItem('nsg_ai_rest');
      const stateAfter = localStorage.getItem('nsg_state');
      const sanpo = document.getElementById('aiSanpocho').hidden;
      document.getElementById('panel-log').hidden = true;
      const t = Date.now();
      window.nsgAiSakimawari.poke(t + 20000);
      window.NISHIO_AI_MEKUBASE.tick(t);
      window.NISHIO_AI_MEKUBASE.tick(t + 5000);
      window.NISHIO_AI_AIZUCHI.cheer('できた');
      const saki = document.getElementById('aiSakimawari');
      const meku = document.getElementById('aiMekubase');
      const ai = document.getElementById('nsgAiAizuchi');
      const quiet = {
        saki: !saki || saki.hidden,
        meku: !meku || meku.hidden,
        ai: !ai
      };
      btn.click();
      document.getElementById('panel-log').hidden = false;
      window.NISHIO_AI_SANPOCHO.refresh();
      window.nsgAiSakimawari.poke(Date.now() + 20000);
      return {
        before, on, saved, stateSame: state === stateAfter, sanpo, quiet,
        off: window.__nsgAiRest.on() === false,
        sanpoBack: document.getElementById('aiSanpocho').hidden === false,
        label: btn.textContent
      };
    });
    assert.equal(rest.before, 'false');
    assert.equal(rest.on, true);
    assert.equal(rest.saved, '1');
    assert.equal(rest.stateSame, true);
    assert.equal(rest.sanpo, true);
    assert.equal(rest.quiet.saki, true);
    assert.equal(rest.quiet.meku, true);
    assert.equal(rest.quiet.ai, true);
    assert.equal(rest.off, true);
    assert.equal(rest.sanpoBack, true);

    const reset = await page.evaluate(() => {
      const state = localStorage.getItem('nsg_state');
      const more = localStorage.getItem('nsg_text_more');
      document.getElementById('aiShioriOpen').click();
      document.getElementById('aiResetAsk').click();
      const asked = document.getElementById('aiResetRow').hidden === false;
      const still = localStorage.getItem('nsg_ai_kire_play');
      document.getElementById('aiResetNo').click();
      const cancelled = document.getElementById('aiResetRow').hidden === true && localStorage.getItem('nsg_ai_sanpo_week');
      document.getElementById('aiResetAsk').click();
      document.getElementById('aiResetYes').click();
      const left = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.indexOf('nsg_ai_') === 0) left.push(k);
      }
      document.getElementById('aiShioriClose').click();
      return {
        asked, still, cancelled: !!cancelled,
        left, state: localStorage.getItem('nsg_state') === state,
        more: localStorage.getItem('nsg_text_more') === more,
        shut: document.getElementById('aiShioriWin').hidden
      };
    });
    assert.equal(reset.asked, true);
    assert.ok(reset.still);
    assert.equal(reset.cancelled, true);
    assert.deepEqual(reset.left, []);
    assert.equal(reset.state, true);
    assert.equal(reset.more, true);

    await page.focus('#kireOpen');
    await page.keyboard.press('Enter');
    const kireOpen = await page.evaluate(() => document.getElementById('kireWin').hidden === false);
    await page.keyboard.press('Escape');
    const kireBack = await page.evaluate(() => document.activeElement && document.activeElement.id);
    await page.focus('#aiShioriOpen');
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    const tabbed = await page.evaluate(() => document.activeElement && document.activeElement.id);
    await page.keyboard.press('Escape');
    const shioriBack = await page.evaluate(() => ({
      hidden: document.getElementById('aiShioriWin').hidden,
      id: document.activeElement && document.activeElement.id
    }));
    await page.focus('#aiNarabeOpen');
    await page.keyboard.press(' ');
    const narabeOpen = await page.evaluate(() => document.getElementById('aiNarabePlay').hidden === false);
    await page.keyboard.press('Escape');
    const narabeBack = await page.evaluate(() => document.activeElement && document.activeElement.id);
    await page.evaluate(() => {
      ['kireWin', 'aiShioriWin', 'aiNarabePlay'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.hidden = true;
      });
      var open = document.getElementById('aiNarabeOpen');
      if (open) open.hidden = false;
    });
    await page.focus('#aiOtetsudai button.ai-role');
    await page.keyboard.press('Enter');
    const note = await page.evaluate(() => document.querySelector('#aiOtetsudai .ai-note').hidden === false);
    await page.keyboard.press('Escape');
    const roleBack = await page.evaluate(() => ({
      id: document.activeElement && document.activeElement.getAttribute('data-role'),
      hidden: document.querySelector('#aiOtetsudai .ai-note').hidden
    }));
    await page.evaluate(() => { document.getElementById('panel-log').hidden = true; window.nsgAiKotobaBtn.refresh(); });
    await page.focus('#nsgAiKotoba .kb-fab');
    await page.keyboard.press('Enter');
    const menu = await page.evaluate(() => document.querySelector('#nsgAiKotoba .kb-list').hidden === false);
    await page.keyboard.press('Escape');
    const fab = await page.evaluate(() => document.activeElement && document.activeElement.className);
    assert.equal(kireOpen, true);
    assert.equal(kireBack, 'kireOpen');
    assert.equal(tabbed, 'aiResetAsk');
    assert.equal(shioriBack.hidden, true);
    assert.equal(shioriBack.id, 'aiShioriOpen');
    assert.equal(narabeOpen, true);
    assert.equal(narabeBack, 'aiNarabeOpen');
    assert.equal(note, true);
    assert.equal(roleBack.hidden, true);
    assert.ok(roleBack.id);
    assert.equal(menu, true);
    assert.ok(String(fab).indexOf('kb-fab') >= 0);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ ok: true }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
"""


class AiQaRound13Tests(unittest.TestCase):
    def test_rest_reset_and_keyboard(self):
        env = os.environ.copy()
        env["NODE_PATH"] = env.get("NODE_PATH") or "/tmp/pwtest/node_modules"
        env["CHROMIUM_EXECUTABLE"] = env.get("CHROMIUM_EXECUTABLE") or env.get("CHROME") or shutil.which("google-chrome") or "/opt/google/chrome/chrome"
        proc = subprocess.run(["node", "-e", NODE, str(ROOT)], capture_output=True, text=True, env=env)
        self.assertEqual(proc.returncode, 0, proc.stderr[-2500:] + proc.stdout[-800:])
        data = json.loads([ln for ln in proc.stdout.splitlines() if ln.startswith("{")][-1])
        self.assertTrue(data["ok"])
