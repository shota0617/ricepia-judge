"""Phase 10 Round 19：壊れた保存、連打、本編、10個の印。"""
import json
import os
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

NODE = r"""
const assert = require('node:assert/strict');
const fs = require('fs');
const http = require('http');
const path = require('path');
const vm = require('vm');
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
const guardCtx = { window: {}, localStorage: null };
guardCtx.window = guardCtx;
vm.runInNewContext(cut('ai-store'), guardCtx);
const bag = {};
const raw = {
  getItem(k) {
    if (k === 'sec') throw new Error('SecurityError');
    return Object.prototype.hasOwnProperty.call(bag, k) ? bag[k] : null;
  },
  setItem(k, v) {
    if (String(k).indexOf('nsg_ai_') === 0 && String(v).length > 8) throw new Error('QuotaExceededError');
    bag[k] = String(v);
  },
  removeItem(k) {
    if (k === 'nsg_ai_rest') throw new Error('SecurityError');
    delete bag[k];
  },
  key(i) { return Object.keys(bag)[i] || null; },
  get length() { return Object.keys(bag).length; }
};
const ls = guardCtx.window.__nsgGuardStorage(raw);
assert.equal(ls.__nsgSafe, 1);
assert.doesNotThrow(() => ls.setItem('nsg_state', 'KEEP'));
assert.equal(ls.getItem('nsg_state'), 'KEEP');
assert.doesNotThrow(() => ls.setItem('nsg_ai_big', '0123456789'));
assert.equal(ls.getItem('nsg_ai_big'), '0123456789');
assert.equal(bag.nsg_state, 'KEEP');
assert.equal(bag.nsg_ai_big, undefined);
assert.doesNotThrow(() => ls.setItem('nsg_ai_rest', '1'));
assert.doesNotThrow(() => ls.removeItem('nsg_ai_rest'));
assert.equal(ls.getItem('nsg_state'), 'KEEP');
assert.equal(ls.getItem('sec'), null);
const host = {};
function boom() { throw new Error('SecurityError'); }
const frozen = {};
['getItem', 'setItem', 'removeItem'].forEach((name) => {
  Object.defineProperty(frozen, name, { configurable: false, writable: false, value: boom });
});
host.localStorage = frozen;
const safeLs = guardCtx.window.__nsgGuardStorage(frozen, host);
assert.equal(host.localStorage, safeLs);
assert.doesNotThrow(() => host.localStorage.setItem('nsg_ai_mem', 'ok'));
assert.equal(host.localStorage.getItem('nsg_ai_mem'), 'ok');
assert.doesNotThrow(() => host.localStorage.removeItem('nsg_ai_mem'));
assert.equal(host.localStorage.getItem('nsg_state'), null);

const boot = cut('ai-store') + '\n' + cut('ai-stack') + '\n' + cut('ai-rest') + '\n' + cut('ai-play');
const files = ['ai-kotoba.js','ai-sanpocho.js','ai-narabe.js','ai-kirehashi.js','ai-otetsudai.js','ai-kangaeru.js','ai-sakimawari.js','ai-shiori.js','ai-kotoba-btn.js'];
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  body{margin:0} #panel-log{position:fixed;inset:0;overflow:auto;padding:8px} [hidden]{display:none!important}
</style></head><body>
<section id="panel-log" class="panel"><h2>きろく</h2></section>
<div id="intro" hidden></div><div id="bootCover" class="off"></div><div id="reward"></div>
${files.map((n) => '<script src="/nishio-go/' + n + '"></script>').join('')}
</body></html>`;
const leafletJs = path.join(root, 'ios-nishio-go/vendor/leaflet/leaflet.js');
const leafletCss = path.join(root, 'ios-nishio-go/vendor/leaflet/leaflet.css');
const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u.indexOf('/nishio-go/') === 0 || u.indexOf('/shared/') === 0 || u.indexOf('/ios-nishio-go/') === 0) {
    const file = path.join(root, u.slice(1));
    if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.statusCode = 404; res.end('no'); return; }
    const ext = path.extname(file);
    const types = { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.html': 'text/html' };
    if (types[ext]) res.setHeader('Content-Type', types[ext]);
    fs.createReadStream(file).pipe(res);
    return;
  }
  if (u === '/nishio-go.html') { res.setHeader('Content-Type', 'text/html; charset=utf-8'); fs.createReadStream(path.join(root, 'nishio-go.html')).pipe(res); return; }
  if (u === '/fixture.html') { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(html); return; }
  if (u === '/leaflet.js') { res.setHeader('Content-Type', 'text/javascript'); fs.createReadStream(leafletJs).pipe(res); return; }
  if (u === '/leaflet.css') { res.setHeader('Content-Type', 'text/css'); fs.createReadStream(leafletCss).pipe(res); return; }
  res.statusCode = 404; res.end('no');
});
const executable = [process.env.CHROMIUM_EXECUTABLE, process.env.CHROME, '/opt/google/chrome/chrome'].filter(Boolean).find((p) => fs.existsSync(p));
(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  const browser = await chromium.launch({ headless: true, executablePath: executable || undefined, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const errors = [];
  try {
    const page = await browser.newPage();
    await page.addInitScript(boot);
    page.on('pageerror', (err) => errors.push(String(err)));
    await page.goto('http://127.0.0.1:' + port + '/fixture.html', { waitUntil: 'load' });
    await page.waitForSelector('#aiShioriOpen');
    const broken = await page.evaluate(() => {
      const bad = ['{', '', '[]', '123', '"x"', 'null'];
      const out = { narabe: [], saki: [], kan: [], kire: [] };
      bad.forEach((raw) => {
        out.narabe.push(window.nsgAiNarabe.parseSave(raw).v);
        out.saki.push(window.nsgAiSakimawari.parseSave(raw).v);
        out.kan.push(window.NISHIO_AI_KANGAERU.parse(raw).ok);
        localStorage.setItem('nsg_ai_kirehashi', raw);
        out.kire.push(window.NISHIO_KIREHASHI.readSolved(localStorage));
      });
      const state = 'POINTS';
      localStorage.setItem('nsg_state', state);
      const orig = localStorage.setItem;
      localStorage.setItem = function (k, v) {
        if (String(k).indexOf('nsg_ai_') === 0) throw new Error('QuotaExceededError');
        return orig.call(localStorage, k, v);
      };
      let threw = false;
      try { window.nsgAiNarabe.parseSave('{'); window.__nsgPlay('narabe'); } catch (e) { threw = true; }
      const kept = localStorage.getItem('nsg_state');
      localStorage.setItem = orig;
      return { out, threw, kept, state };
    });
    assert.deepEqual(broken.out.narabe, [1, 1, 1, 1, 1, 1]);
    assert.deepEqual(broken.out.saki, [1, 1, 1, 1, 1, 1]);
    assert.deepEqual(broken.out.kan, [0, 0, 0, 0, 0, 0]);
    assert.deepEqual(broken.out.kire, [0, 0, 0, 0, 0, 0]);
    assert.equal(broken.threw, false);
    assert.equal(broken.kept, broken.state);

    const rapid = await page.evaluate(() => {
      const errs = [];
      function hit(id, n) {
        const el = document.getElementById(id);
        for (let i = 0; i < n; i++) { try { el.click(); } catch (e) { errs.push(id + ':' + e.message); } }
      }
      hit('aiShioriOpen', 21);
      hit('aiShioriClose', 5);
      hit('aiNarabeOpen', 8);
      hit('aiNarabeClose', 8);
      hit('kireOpen', 6);
      hit('kireClose', 6);
      hit('aiRestBtn', 10);
      document.getElementById('aiShioriOpen').click();
      hit('aiResetAsk', 4);
      hit('aiResetNo', 4);
      hit('aiResetYes', 2);
      document.querySelector('#aiOtetsudai button.ai-role').click();
      document.querySelector('#aiOtetsudai button.ai-role').click();
      const fab = document.querySelector('#nsgAiKotoba .kb-fab');
      if (fab) { fab.click(); fab.click(); fab.click(); }
      const sanpo = window.NISHIO_AI_SANPOCHO;
      if (sanpo) { for (let i = 0; i < 12; i++) { sanpo.mount(document); sanpo.refresh(); } }
      return {
        errs,
        shiori: document.querySelectorAll('#aiShioriWin').length,
        sanpo: document.querySelectorAll('#aiSanpocho').length,
        narabe: document.querySelectorAll('#aiNarabe').length,
        kire: document.querySelectorAll('#kireWin').length,
        ote: document.querySelectorAll('#aiOtetsudai').length,
        rest: document.getElementById('aiRestBtn').getAttribute('aria-pressed'),
        state: localStorage.getItem('nsg_state')
      };
    });
    assert.deepEqual(rapid.errs, []);
    assert.equal(rapid.shiori, 1);
    assert.equal(rapid.sanpo, 1);
    assert.equal(rapid.narabe, 1);
    assert.equal(rapid.kire, 1);
    assert.equal(rapid.ote, 1);
    assert.equal(rapid.rest, 'false');
    assert.equal(rapid.state, 'POINTS');

    const fit = [];
    for (const [w, h] of [[320, 568], [360, 640]]) {
      await page.setViewportSize({ width: w, height: h });
      const bad = await page.evaluate(({ w, h }) => {
        localStorage.removeItem('nsg_ai_played');
        window.__nsgPlay.ids.forEach((id) => window.__nsgPlay(id));
        const win = document.getElementById('aiShioriWin');
        if (win.hidden) document.getElementById('aiShioriOpen').click();
        const stamp = document.getElementById('aiShioriStamp');
        const say = stamp.querySelector('.ai-stamp-say');
        const close = document.getElementById('aiShioriClose');
        const sr = stamp.getBoundingClientRect();
        const cr = close.getBoundingClientRect();
        const yr = say.getBoundingClientRect();
        const out = [];
        if (stamp.hidden) out.push('hidden');
        if (say.textContent !== 'ぜんぶ あそんだよ！') out.push('text ' + say.textContent);
        [sr, cr, yr].forEach((r, i) => {
          if (r.left < -1 || r.right > w + 1 || r.top < -1 || r.bottom > h + 1) out.push('box' + i);
        });
        const overlap = sr.left < cr.right - 1 && sr.right > cr.left + 1 && sr.top < cr.bottom - 1 && sr.bottom > cr.top + 1;
        if (overlap) out.push('overlap');
        if (say.scrollWidth > say.clientWidth + 1) out.push('clip');
        return out;
      }, { w, h });
      bad.forEach((b) => fit.push(w + 'x' + h + ' ' + b));
    }
    assert.deepEqual(fit, []);

    const gamePage = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    const gameErr = [];
    const consoleErr = [];
    gamePage.on('pageerror', (err) => gameErr.push(String(err)));
    gamePage.on('console', (msg) => { if (msg.type() === 'error') consoleErr.push(msg.text()); });
    await gamePage.addInitScript(() => { localStorage.setItem('nsg_state', '{"v":1,"probe":"round19"}'); });
    await gamePage.route('https://unpkg.com/leaflet@1.9.4/dist/**', (route) => {
      const u = route.request().url();
      if (u.endsWith('.css')) return route.fulfill({ path: leafletCss, contentType: 'text/css' });
      return route.fulfill({ path: leafletJs, contentType: 'text/javascript' });
    });
    await gamePage.route('https://*.tile.openstreetmap.org/**', (route) => route.abort());
    await gamePage.route('https://fonts.googleapis.com/**', (route) => route.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    await gamePage.route('https://fonts.gstatic.com/**', (route) => route.abort());
    await gamePage.goto('http://127.0.0.1:' + port + '/nishio-go.html', { waitUntil: 'domcontentloaded', timeout: 45000 });
    await gamePage.waitForFunction(() => window.__nsgLazyDone === true && !!document.getElementById('aiShioriOpen'), null, { timeout: 25000 });
    const game = await gamePage.evaluate(() => {
      const before = localStorage.getItem('nsg_state');
      document.getElementById('aiShioriOpen').click();
      const win = document.getElementById('aiShioriWin');
      return {
        before,
        after: localStorage.getItem('nsg_state'),
        map: !!document.getElementById('map'),
        canvas: !!document.getElementById('pxCanvas'),
        shiori: !!(win && !win.hidden),
        features: ['nsgAiNarabe', 'nsgAiKotoba', 'nsgAiSakimawari', 'NISHIO_KIREHASHI', 'NSG_AI_OTETSUDDAI', 'NISHIO_AI_KANGAERU'].filter((k) => !window[k]).concat(['aiShioriOpen', 'kireOpen', 'aiNarabeOpen', 'aiOtetsudai', 'nsgAiKotoba', 'aiSanpocho', 'aiMekubase'].filter((id) => !document.getElementById(id)))
      };
    });
    assert.equal(game.map, true);
    assert.equal(game.canvas, true);
    assert.equal(game.shiori, true);
    assert.deepEqual(game.features, []);
    assert.equal(game.after, game.before);
    assert.equal(game.after, '{"v":1,"probe":"round19"}');
    assert.deepEqual(gameErr, []);
    assert.deepEqual(consoleErr, []);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ ok: true, gameErrors: gameErr.length, consoleErrors: consoleErr.length }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
"""


class AiQaRound19Tests(unittest.TestCase):
    def test_storage_rapid_and_stamp(self):
        env = os.environ.copy()
        env["NODE_PATH"] = env.get("NODE_PATH") or "/tmp/pwtest/node_modules"
        env["CHROMIUM_EXECUTABLE"] = env.get("CHROMIUM_EXECUTABLE") or "/opt/google/chrome/chrome"
        # The node script references leafletCss/leafletJs. Define them by patching is unnecessary:
        # they are assigned in the script. Verify the names exist in NODE.
        self.assertIn("leafletJs", NODE)
        proc = subprocess.run(["node", "-e", NODE, str(ROOT)], capture_output=True, text=True, env=env)
        self.assertEqual(proc.returncode, 0, proc.stderr[-3000:] + proc.stdout[-800:])
