# 第2弾 #11〜#20 を 同時に 読んだ とき。窓の 重なり、横はみ出し、nsg_state、こわれた 保存。
import json
import os
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GO = ROOT / 'nishio-go'
HTML = ROOT / 'nishio-go.html'
NAMES = [
    'ai2-tsunagari', 'ai2-tenohira', 'ai2-rensa', 'ai2-waza', 'ai2-houiban',
    'ai2-mode', 'ai2-tasuki', 'ai2-tejun', 'ai2-furikaeri', 'ai2-issei',
]
OPENS = [
    'ai2-tsunagari-open', 'ai2-tenohira-open', 'ai2-rensa-open', 'ai2-waza-open', 'ai2-houiban-open',
]
CARDS = [
    'ai2-tsunagari-card', 'ai2-tenohira-card', 'ai2-rensa-card', 'ai2-waza-card', 'ai2-houiban-card',
    'ai2-mode', 'ai2-tasuki', 'ai2-tejun', 'ai2-furikaeri', 'ai2-issei',
]
VIEWPORTS = [(320, 568), (360, 640), (390, 844), (568, 320)]

RUNNER = r'''
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

const root = process.env.AI2_ROOT;
const chromeBin = process.env.AI2_CHROME || '/usr/local/bin/google-chrome';
const files = ['ai2-tsunagari', 'ai2-tenohira', 'ai2-rensa', 'ai2-waza', 'ai2-houiban', 'ai2-mode', 'ai2-tasuki', 'ai2-tejun', 'ai2-furikaeri', 'ai2-issei'];
const opens = ['ai2-tsunagari-open', 'ai2-tenohira-open', 'ai2-rensa-open', 'ai2-waza-open', 'ai2-houiban-open'];
const cards = ['ai2-tsunagari-card', 'ai2-tenohira-card', 'ai2-rensa-card', 'ai2-waza-card', 'ai2-houiban-card', 'ai2-mode', 'ai2-tasuki', 'ai2-tejun', 'ai2-furikaeri', 'ai2-issei'];
const viewports = [[320, 568], [360, 640], [390, 844], [568, 320]];
const SENTINEL = '{"v":1,"points":7,"visits":{"nishio-castle":1},"marker":"keep"}';
const DEMO = '{"v":1,"points":3,"marker":"demo"}';

function harness() {
  const tags = files.map(n => '<script src="/nishio-go/' + n + '.js"></script>').join('');
  return '<!doctype html><html><head><meta charset="utf-8">'
    + '<meta name="viewport" content="width=device-width, initial-scale=1">'
    + '<style>html,body{margin:0;padding:0}#panel-log{box-sizing:border-box;padding:8px;max-width:100%}</style></head><body>'
    + '<section id="panel-log"><h2>きろく</h2></section>' + tags + '</body></html>';
}

function serve(harnessFile) {
  return new Promise((resolve) => {
    const s = http.createServer((req, res) => {
      try {
        const u = decodeURIComponent((req.url || '/').split('?')[0]);
        if (u === '/favicon.ico') { res.writeHead(204); res.end(); return; }
        let file = u === '/harness.html' ? harnessFile : path.normalize(path.join(root, u.replace(/^\/+/, '')));
        if (file !== harnessFile && file !== root && !file.startsWith(root + path.sep)) {
          res.writeHead(403); res.end('no'); return;
        }
        const buf = fs.readFileSync(file);
        const ext = path.extname(file);
        const type = ext === '.js' ? 'text/javascript' : 'text/html';
        res.writeHead(200, { 'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(buf);
      } catch (e) { res.writeHead(404); res.end('missing'); }
    });
    s.listen(0, '127.0.0.1', () => resolve(s));
  });
}

function chromePort(proc) {
  return new Promise((resolve, reject) => {
    let buf = '';
    const timer = setTimeout(() => reject(new Error('chrome port timeout: ' + buf.slice(-500))), 20000);
    function onData(d) {
      buf += d.toString();
      const m = buf.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//);
      if (m) { clearTimeout(timer); resolve(Number(m[1])); }
    }
    proc.stderr.on('data', onData);
    proc.stdout.on('data', onData);
    proc.on('exit', (code) => { clearTimeout(timer); reject(new Error('chrome exit ' + code + ' ' + buf.slice(-500))); });
  });
}

function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let seq = 0;
  const pending = new Map();
  const listeners = [];
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const p = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) p.reject(new Error(JSON.stringify(msg.error)));
      else p.resolve(msg.result);
    } else if (msg.method) listeners.forEach((fn) => fn(msg));
  });
  return new Promise((resolve, reject) => {
    ws.addEventListener('open', () => resolve({
      send(method, params, sessionId) {
        const id = ++seq;
        return new Promise((res, rej) => {
          pending.set(id, { resolve: res, reject: rej });
          const payload = { id, method, params: params || {} };
          if (sessionId) payload.sessionId = sessionId;
          ws.send(JSON.stringify(payload));
        });
      },
      on(fn) { listeners.push(fn); },
      close() { try { ws.close(); } catch (e) { /* noop */ } }
    }));
    ws.addEventListener('error', () => reject(new Error('websocket error')));
  });
}

function waitLoad(client, sessionId) {
  return new Promise((resolve) => {
    const fn = (msg) => {
      if (msg.method === 'Page.loadEventFired' && msg.sessionId === sessionId) resolve();
    };
    client.on(fn);
  });
}

async function ev(client, sessionId, expression) {
  const r = await client.send('Runtime.evaluate', {
    expression, returnByValue: true, awaitPromise: true
  }, sessionId);
  if (r.exceptionDetails) {
    const d = r.exceptionDetails;
    throw new Error((d.exception && d.exception.description) || d.text || 'eval failed');
  }
  return r.result ? r.result.value : null;
}

function bootSource(mode) {
  const broken = files.map((n, i) => {
    const junk = ['{', 'null', '[]', '"x"', '42', '{', 'null', '[]', '"x"', '42'][i];
    return 'localStorage.setItem("nsg_ai2_' + n.slice(4).replace(/-/g, '_') + '",' + JSON.stringify(junk) + ');';
  }).join('');
  return `
    window.__ai2Errors = [];
    window.__writes = [];
    window.addEventListener('error', function (e) { window.__ai2Errors.push(String(e && e.message || e)); });
    window.addEventListener('unhandledrejection', function (e) { window.__ai2Errors.push(String(e && e.reason || e)); });
    var origSet = Storage.prototype.setItem;
    var origGet = Storage.prototype.getItem;
    Storage.prototype.setItem = function (k, v) {
      window.__writes.push(String(k));
      if (${JSON.stringify(mode)} === 'quota' && String(k).indexOf('nsg_ai2_') === 0) {
        throw new DOMException('quota', 'QuotaExceededError');
      }
      return origSet.call(this, k, v);
    };
    try {
      localStorage.setItem('nsg_state', ${JSON.stringify(SENTINEL)});
      localStorage.setItem('nsg_state_demo', ${JSON.stringify(DEMO)});
      localStorage.setItem('nsg_state_city', '{');
      ${mode === 'corrupt' ? broken : ''}
    } catch (e) { window.__ai2Errors.push('seed ' + e); }
    window.__stateSnap = origGet.call(localStorage, 'nsg_state');
    window.__demoSnap = origGet.call(localStorage, 'nsg_state_demo');
    if (${JSON.stringify(mode)} === 'security') {
      Storage.prototype.getItem = function (k) {
        if (String(k).indexOf('nsg_') === 0) throw new DOMException('denied', 'SecurityError');
        return origGet.call(this, k);
      };
    }
  `;
}

async function openPage(client, url, mode, width, height) {
  const created = await client.send('Target.createTarget', { url: 'about:blank' });
  const attached = await client.send('Target.attachToTarget', { targetId: created.targetId, flatten: true });
  const sessionId = attached.sessionId;
  await client.send('Page.enable', {}, sessionId);
  await client.send('Runtime.enable', {}, sessionId);
  client.on((msg) => {
    if (msg.sessionId !== sessionId) return;
    if (msg.method === 'Runtime.exceptionThrown') {
      const ex = msg.params && msg.params.exceptionDetails;
      const text = (ex && ex.exception && ex.exception.description) || (ex && ex.text) || 'exception';
      client._errs = client._errs || {};
      client._errs[sessionId] = client._errs[sessionId] || [];
      client._errs[sessionId].push(String(text).slice(0, 300));
    }
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params && msg.params.type === 'error') {
      const args = (msg.params.args || []).map(a => a.value || a.description || '').join(' ');
      client._errs = client._errs || {};
      client._errs[sessionId] = client._errs[sessionId] || [];
      client._errs[sessionId].push(String(args).slice(0, 300));
    }
  });
  await client.send('Page.addScriptToEvaluateOnNewDocument', { source: bootSource(mode) }, sessionId);
  const loaded = waitLoad(client, sessionId);
  await client.send('Page.navigate', { url }, sessionId);
  await loaded;
  await fit(client, created.targetId, sessionId, width, height);
  await ev(client, sessionId, `new Promise(r => setTimeout(r, 30))`);
  return { sessionId, targetId: created.targetId };
}

async function fit(client, targetId, sessionId, width, height) {
  const win = await client.send('Browser.getWindowForTarget', { targetId });
  let ww = width, wh = height + 88;
  for (let i = 0; i < 8; i++) {
    await client.send('Browser.setWindowBounds', {
      windowId: win.windowId,
      bounds: { width: Math.max(200, Math.round(ww)), height: Math.max(200, Math.round(wh)), windowState: 'normal' }
    });
    await new Promise(r => setTimeout(r, 60));
    const got = await ev(client, sessionId, '({w:innerWidth,h:innerHeight})');
    if (got && got.w === width && got.h === height) return got;
    ww += width - got.w;
    wh += height - got.h;
  }
  return ev(client, sessionId, '({w:innerWidth,h:innerHeight})');
}

async function measure(client, sid) {
  return ev(client, sid, `(() => {
    const iw = innerWidth, ih = innerHeight;
    const doc = document.documentElement;
    const bad = [];
    document.querySelectorAll('body *').forEach((el) => {
      if (el.closest && el.closest('[hidden]')) return;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return;
      if (r.right > iw + 1.5 || r.left < -1.5) {
        bad.push({ id: el.id || '', cls: String(el.className && el.className.baseVal || el.className || '').slice(0, 80), left: Math.round(r.left), right: Math.round(r.right) });
      }
    });
    const ids = [];
    const dup = [];
    document.querySelectorAll('[id]').forEach((el) => {
      if (!el.id) return;
      if (ids.indexOf(el.id) >= 0) dup.push(el.id);
      else ids.push(el.id);
    });
    const cardEls = ${JSON.stringify(cards)}.map(id => document.getElementById(id));
    const cardBoxes = cardEls.filter(Boolean).map(el => el.getBoundingClientRect());
    const overlap = [];
    for (let i = 0; i < cardBoxes.length; i++) {
      for (let j = i + 1; j < cardBoxes.length; j++) {
        const a = cardBoxes[i], b = cardBoxes[j];
        if (a.bottom > b.top + 1 && b.bottom > a.top + 1 && a.right > b.left + 1 && b.right > a.left + 1) {
          overlap.push([cardEls[i].id, cardEls[j].id]);
        }
      }
    }
    const b = document.querySelector('.ai2-modal:not([hidden]) .ai2-close');
    let close = null;
    if (b) {
      const r = b.getBoundingClientRect();
      close = { top: r.top, bottom: r.bottom, left: r.left, right: r.right, h: r.height, w: r.width };
    }
    const openModals = [...document.querySelectorAll('.ai2-modal')].filter(m => !m.hidden).map(m => m.id);
    const dockBg = getComputedStyle(document.getElementById('ai2-tsunagari-card')).backgroundColor;
    const homeBg = getComputedStyle(document.getElementById('ai2-mode')).backgroundColor;
    return {
      iw, ih, sw: doc.scrollWidth, cw: doc.clientWidth,
      bad: bad.slice(0, 8), dup, overlap,
      cards: cardEls.map(el => !!el),
      close, openModals, dockBg, homeBg
    };
  })()`);
}

async function click(client, sid, id) {
  const ok = await ev(client, sid, `(() => { const n = document.getElementById(${JSON.stringify(id)}); if (!n) return false; n.click(); return true; })()`);
  if (!ok) throw new Error('missing ' + id);
}

async function hide(client, sid) {
  await ev(client, sid, `(() => { const b = document.querySelector('.ai2-modal:not([hidden]) .ai2-close'); if (b) b.click(); })()`);
  await ev(client, sid, `new Promise(r => setTimeout(r, 20))`);
}

async function runMain(client, url) {
  const page = await openPage(client, url, 'plain', 320, 568);
  const sid = page.sessionId;
  const views = [];
  for (const [w, h] of viewports) {
    const size = await fit(client, page.targetId, sid, w, h);
    await hide(client, sid);
    const cardsBox = await measure(client, sid);
    const modals = [];
    for (const id of opens) {
      await click(client, sid, id);
      const box = await measure(client, sid);
      modals.push({ id, openModals: box.openModals, close: box.close, bad: box.bad, sw: box.sw, cw: box.cw, iw: box.iw, ih: box.ih });
      await hide(client, sid);
    }
    await click(client, sid, 'ai2-tsunagari-open');
    await click(client, sid, 'ai2-tenohira-open');
    const exclusive = await ev(client, sid, `[...document.querySelectorAll('.ai2-modal')].filter(m => !m.hidden).map(m => m.id)`);
    await hide(client, sid);
    await click(client, sid, 'ai2-rensa-open');
    await ev(client, sid, `document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))`);
    const afterEsc = await ev(client, sid, `document.getElementById('ai2-rensa-modal').hidden`);
    await click(client, sid, 'ai2-waza-open');
    await ev(client, sid, `document.dispatchEvent(new KeyboardEvent('keydown', { key: 'BrowserBack', bubbles: true, cancelable: true }))`);
    const afterKey = await ev(client, sid, `document.getElementById('ai2-waza-modal').hidden`);
    await click(client, sid, 'ai2-houiban-open');
    const afterHist = await ev(client, sid, `new Promise((resolve) => {
      history.back();
      const start = Date.now();
      (function tick() {
        const el = document.getElementById('ai2-houiban-modal');
        if (el && el.hidden) return resolve(true);
        if (Date.now() - start > 600) return resolve(false);
        setTimeout(tick, 20);
      })();
    })`);
    views.push({ size, cards: cardsBox, modals, exclusive, afterEsc, afterKey, afterHist });
  }
  await ev(client, sid, `document.querySelector('#ai2-mode [data-mode="jikkuri"]').click()`);
  await ev(client, sid, `document.querySelector('#ai2-tasuki [data-preset]').click()`);
  await ev(client, sid, `document.querySelector('#ai2-tejun [data-goal="ocha"]').click()`);
  const tail = await ev(client, sid, `({
    state: window.__stateSnap && localStorage.getItem('nsg_state'),
    demo: localStorage.getItem('nsg_state_demo'),
    snap: window.__stateSnap,
    errors: window.__ai2Errors,
    stateWrites: window.__writes.filter(k => k === 'nsg_state' || k.indexOf('nsg_state_') === 0),
    globals: ['NSG_AI2_SHELL','nsgAi2Tsunagari','nsgAi2Tenohira','nsgAi2Rensa','nsgAi2Waza','nsgAi2Houiban','NSG_AI2_MODE','NSG_AI2_TASUKI','NSG_AI2_TEJUN','NSG_AI2_FURIKAERI','NSG_AI2_ISSEI'].filter(k => !window[k])
  })`);
  tail.cdp = (client._errs && client._errs[sid]) || [];
  await client.send('Target.closeTarget', { targetId: page.targetId });
  return { views, tail };
}

async function runMode(client, url, mode) {
  const page = await openPage(client, url, mode, 320, 568);
  const sid = page.sessionId;
  const box = await measure(client, sid);
  if (mode !== 'security') {
    await click(client, sid, 'ai2-houiban-open');
    await hide(client, sid);
    await ev(client, sid, `document.querySelector('#ai2-mode [data-mode="jikkuri"]').click()`);
  }
  const got = await ev(client, sid, `({
    cards: ${JSON.stringify(cards)}.filter(id => document.getElementById(id)).length,
    errors: window.__ai2Errors,
    state: (function () { try { return localStorage.getItem('nsg_state'); } catch (e) { return window.__stateSnap; } })(),
    snap: window.__stateSnap,
    demo: window.__demoSnap,
    stateWrites: window.__writes.filter(k => k === 'nsg_state' || k.indexOf('nsg_state_') === 0)
  })`);
  got.bad = box.bad;
  got.dup = box.dup;
  got.cdp = (client._errs && client._errs[sid]) || [];
  await client.send('Target.closeTarget', { targetId: page.targetId });
  return got;
}

async function main() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ai2-int-'));
  const harnessFile = path.join(dir, 'harness.html');
  fs.writeFileSync(harnessFile, harness());
  const server = await serve(harnessFile);
  const port = server.address().port;
  const url = 'http://127.0.0.1:' + port + '/harness.html';
  const userDir = path.join(dir, 'chrome');
  const proc = spawn(chromeBin, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
    '--remote-debugging-port=0', '--user-data-dir=' + userDir,
    '--window-size=390,844', '--force-device-scale-factor=1',
    '--no-first-run', '--no-default-browser-check', 'about:blank'
  ], { stdio: ['ignore', 'pipe', 'pipe'] });
  let cdp;
  try {
    const dbg = await chromePort(proc);
    const ver = await fetch('http://127.0.0.1:' + dbg + '/json/version').then(r => r.json());
    cdp = await connect(ver.webSocketDebuggerUrl);
    const out = {};
    out.main = await runMain(cdp, url);
    out.corrupt = await runMode(cdp, url, 'corrupt');
    out.quota = await runMode(cdp, url, 'quota');
    out.security = await runMode(cdp, url, 'security');
    process.stdout.write(JSON.stringify(out));
  } finally {
    try { if (cdp) cdp.close(); } catch (e) { /* noop */ }
    try { proc.kill('SIGKILL'); } catch (e) { /* noop */ }
    try { server.close(); } catch (e) { /* noop */ }
    try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }); } catch (e) { /* noop */ }
  }
}

main().catch((e) => {
  process.stderr.write(String(e && e.stack || e));
  process.exit(1);
});
'''


class Ai2IntegrationTests(unittest.TestCase):
    def test_source_rules(self):
        html = HTML.read_text(encoding='utf-8')
        self.assertNotIn('<<<<<<<', html)
        block = html.split('var files = [', 1)[1].split('function warm', 1)[0]
        positions = []
        for name in NAMES:
            self.assertEqual(block.count('"%s"' % name), 1, name)
            positions.append(block.find('"%s"' % name))
            src = (GO / (name + '.js')).read_text(encoding='utf-8')
            self.assertEqual(subprocess.run(['node', '--check', str(GO / (name + '.js'))]).returncode, 0, name)
        self.assertEqual(positions, sorted(positions))
        shell = (GO / 'ai2-tsunagari.js').read_text(encoding='utf-8')
        self.assertIn('window.NSG_AI2_SHELL', shell)
        self.assertIn("history.pushState", shell)
        self.assertIn('BrowserBack', shell)
        for name in OPENS:
            src = (GO / (name.replace('-open', '') + '.js')).read_text(encoding='utf-8')
            self.assertIn('NSG_AI2_SHELL.claim', src, name)
            self.assertIn('NSG_AI2_SHELL.release', src, name)
        for frozen in ('pixel.js', 'game.js', 'meiro.js', 'style.css'):
            self.assertNotIn('ai2-tsunagari', (GO / frozen).read_text(encoding='utf-8'))

    @unittest.skipUnless(shutil.which('google-chrome') or os.path.exists('/usr/local/bin/google-chrome'), 'chrome がない')
    def test_browser_flows(self):
        env = os.environ.copy()
        env['AI2_ROOT'] = str(ROOT)
        env['AI2_CHROME'] = shutil.which('google-chrome') or '/usr/local/bin/google-chrome'
        proc = subprocess.run(
            ['node', '-e', RUNNER], cwd=str(ROOT), env=env,
            capture_output=True, text=True, timeout=180,
        )
        self.assertEqual(proc.returncode, 0, proc.stderr[-2000:] + proc.stdout[-500:])
        data = json.loads(proc.stdout)
        main = data['main']
        self.assertEqual(main['tail']['errors'], [], main['tail']['errors'])
        self.assertEqual(main['tail']['cdp'], [], main['tail']['cdp'])
        self.assertEqual(main['tail']['globals'], [])
        self.assertEqual(main['tail']['state'], main['tail']['snap'])
        self.assertEqual(main['tail']['snap'], '{"v":1,"points":7,"visits":{"nishio-castle":1},"marker":"keep"}')
        self.assertEqual(main['tail']['demo'], '{"v":1,"points":3,"marker":"demo"}')
        self.assertEqual(main['tail']['stateWrites'], ['nsg_state', 'nsg_state_demo', 'nsg_state_city'])
        self.assertEqual(len(main['views']), len(VIEWPORTS))
        for view, (w, h) in zip(main['views'], VIEWPORTS):
            label = '%sx%s' % (w, h)
            self.assertEqual(view['size'], {'w': w, 'h': h}, label)
            cards = view['cards']
            self.assertEqual(cards['cards'], [True] * 10, label)
            self.assertEqual(cards['dup'], [], label)
            self.assertEqual(cards['overlap'], [], label)
            self.assertEqual(cards['bad'], [], label)
            self.assertLessEqual(cards['sw'], cards['cw'] + 1, label)
            self.assertNotEqual(cards['dockBg'], cards['homeBg'], label)
            self.assertEqual(view['exclusive'], ['ai2-tenohira-modal'], label)
            self.assertTrue(view['afterEsc'], label)
            self.assertTrue(view['afterKey'], label)
            self.assertTrue(view['afterHist'], label)
            self.assertEqual(len(view['modals']), 5, label)
            for modal in view['modals']:
                self.assertEqual(modal['openModals'], [modal['id'].replace('-open', '-modal')], modal['id'])
                self.assertEqual(modal['bad'], [], modal)
                self.assertLessEqual(modal['sw'], modal['cw'] + 1, modal['id'])
                close = modal['close']
                self.assertIsNotNone(close, modal['id'])
                self.assertGreaterEqual(close['h'], 44, modal['id'])
                self.assertGreaterEqual(close['top'], -1, modal['id'])
                self.assertLessEqual(close['bottom'], h + 1, modal['id'])
                self.assertGreaterEqual(close['left'], -1, modal['id'])
                self.assertLessEqual(close['right'], w + 1, modal['id'])
        for key in ('corrupt', 'quota', 'security'):
            part = data[key]
            self.assertEqual(part['errors'], [], part['errors'])
            self.assertEqual(part['cdp'], [], part['cdp'])
            self.assertEqual(part['cards'], 10, key)
            self.assertEqual(part['dup'], [], key)
            self.assertEqual(part['bad'], [], key)
            self.assertEqual(part['state'], part['snap'], key)
            self.assertEqual(part['snap'], '{"v":1,"points":7,"visits":{"nishio-castle":1},"marker":"keep"}', key)
            self.assertEqual(part['demo'], '{"v":1,"points":3,"marker":"demo"}', key)
            self.assertEqual(part['stateWrites'], ['nsg_state', 'nsg_state_demo', 'nsg_state_city'], key)


if __name__ == '__main__':
    unittest.main()
