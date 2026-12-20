# 第2弾の 前半（#11〜#15）。表示・操作・こわれた JSON・nsg_state を 変えないこと・320×568 で 見切れないこと。
import json
import os
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GO = ROOT / 'nishio-go'
HTML = ROOT / 'nishio-go.html'

FEATURES = [
    ('ai2-tsunagari', 'nsg_ai2_tsunagari'),
    ('ai2-tenohira', 'nsg_ai2_tenohira'),
    ('ai2-rensa', 'nsg_ai2_rensa'),
    ('ai2-waza', 'nsg_ai2_waza'),
    ('ai2-houiban', 'nsg_ai2_houiban'),
]

BANNED_TOKENS = [
    'innerHTML', 'insertAdjacentHTML', 'outerHTML', 'document.write',
    'fetch(', 'XMLHttpRequest', 'WebSocket', 'geolocation', 'getUserMedia',
    'DeviceOrientation', 'DeviceMotion', 'mediaDevices',
]
BANNED_WORDS = ['最安', 'No.1', '日本一', '最大級', '唯一', '有数', '任天堂', 'カービィ', '懸賞', '賞品', '西尾市公式']

RUNNER = r'''
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

const root = process.env.AI2_ROOT;
const chromeBin = process.env.AI2_CHROME || '/usr/local/bin/google-chrome';
const files = ['ai2-tsunagari', 'ai2-tenohira', 'ai2-rensa', 'ai2-waza', 'ai2-houiban'];

function harness() {
  const tags = files.map(n => '<script src="/nishio-go/' + n + '.js"></script>').join('');
  return '<!doctype html><html><head><meta charset="utf-8">'
    + '<style>html,body{margin:0;padding:0}#panel-log{padding:8px;box-sizing:border-box}</style></head><body>'
    + '<section id="panel-log"><h2>きろく</h2></section>' + tags + '</body></html>';
}

function serve(harnessFile) {
  return new Promise((resolve) => {
    const s = http.createServer((req, res) => {
      try {
        const u = decodeURIComponent((req.url || '/').split('?')[0]);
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

const SEED_STATE = '{"v":1,"points":7,"visits":{"nishio-castle":1},"marker":"keep"}';
const SEED_DEMO = '{"v":1,"points":3,"marker":"demo"}';

function seedSource(extra) {
  return 'window.__ai2Errors=[];window.addEventListener("error",function(e){window.__ai2Errors.push(String(e&&e.message||e));});'
    + 'try{localStorage.clear();'
    + 'localStorage.setItem("nsg_state",' + JSON.stringify(SEED_STATE) + ');'
    + 'localStorage.setItem("nsg_state_demo",' + JSON.stringify(SEED_DEMO) + ');'
    + (extra || '') + '}catch(e){}';
}

async function openPage(client, url, extra, width, height) {
  const created = await client.send('Target.createTarget', { url: 'about:blank' });
  const attached = await client.send('Target.attachToTarget', { targetId: created.targetId, flatten: true });
  const sessionId = attached.sessionId;
  await client.send('Page.enable', {}, sessionId);
  await client.send('Runtime.enable', {}, sessionId);
  await client.send('Page.addScriptToEvaluateOnNewDocument', { source: seedSource(extra) }, sessionId);
  const loaded = waitLoad(client, sessionId);
  await client.send('Page.navigate', { url }, sessionId);
  await loaded;
  const win = await client.send('Browser.getWindowForTarget', { targetId: created.targetId });
  let ww = width, wh = height + 90;
  for (let i = 0; i < 6; i++) {
    await client.send('Browser.setWindowBounds', {
      windowId: win.windowId,
      bounds: { width: Math.max(200, ww), height: Math.max(200, wh), windowState: 'normal' }
    });
    await new Promise(r => setTimeout(r, 80));
    const got = await ev(client, sessionId, '({w:innerWidth,h:innerHeight})');
    if (got && got.w === width && got.h === height) break;
    ww += width - got.w;
    wh += height - got.h;
  }
  await ev(client, sessionId, `(() => {
    const orig = localStorage.setItem.bind(localStorage);
    window.__ai2RawSet = orig;
    window.__ai2Sets = [];
    localStorage.setItem = function(k, v) { window.__ai2Sets.push(String(k)); return orig(k, v); };
  })()`);
  return { sessionId, targetId: created.targetId };
}

async function main() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ai2-'));
  const harnessFile = path.join(dir, 'harness.html');
  fs.writeFileSync(harnessFile, harness());
  const server = await serve(harnessFile);
  const port = server.address().port;
  const url = 'http://127.0.0.1:' + port + '/harness.html';
  const userDir = path.join(dir, 'chrome');
  const proc = spawn(chromeBin, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
    '--remote-debugging-port=0', '--user-data-dir=' + userDir,
    '--window-size=320,568', '--force-device-scale-factor=1',
    '--no-first-run', '--no-default-browser-check', 'about:blank'
  ], { stdio: ['ignore', 'pipe', 'pipe'] });
  let cdp;
  try {
    const dbg = await chromePort(proc);
    const ver = await fetch('http://127.0.0.1:' + dbg + '/json/version').then(r => r.json());
    cdp = await connect(ver.webSocketDebuggerUrl);
    const out = { errors: [], scenarios: {} };
    out.scenarios.main = await runMain(cdp, url);
    out.scenarios.corrupt = await runCorrupt(cdp, url);
    out.scenarios.quota = await runQuota(cdp, url);
    out.scenarios.security = await runSecurity(cdp, url);
    process.stdout.write(JSON.stringify(out));
  } finally {
    try { if (cdp) cdp.close(); } catch (e) { /* noop */ }
    try { proc.kill('SIGKILL'); } catch (e) { /* noop */ }
    try { server.close(); } catch (e) { /* noop */ }
    try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }); } catch (e) { /* chrome の 後始末が 遅れても 結果は 出す */ }
  }
}

async function layout(client, sessionId) {
  return ev(client, sessionId, `(() => {
    const iw = window.innerWidth;
    const ih = window.innerHeight;
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    const sw = document.documentElement.scrollWidth;
    const bad = [];
    document.querySelectorAll('body *').forEach((el) => {
      if (el.closest && el.closest('[hidden]')) return;
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return;
      if (r.right > iw + 1.5 || r.left < -1.5) {
        bad.push({ id: el.id || '', cls: String(el.className && el.className.baseVal || el.className || '').slice(0, 60), left: Math.round(r.left), right: Math.round(r.right) });
      }
    });
    const b = document.querySelector('.ai2-modal:not([hidden]) .ai2-close');
    let close = null;
    if (b) {
      const r = b.getBoundingClientRect();
      close = { top: r.top, bottom: r.bottom, left: r.left, right: r.right, h: r.height, iw, ih };
    }
    return { iw, ih, vw, vh, sw, bad: bad.slice(0, 8), close };
  })()`);
}

async function runMain(client, url) {
  const page = await openPage(client, url, '', 320, 568);
  const sid = page.sessionId;
  const report = {};
  report.cards = await ev(client, sid, `[
    'ai2-tsunagari-open','ai2-tenohira-open','ai2-rensa-open','ai2-waza-open','ai2-houiban-open'
  ].map(id => !!document.getElementById(id))`);
  report.brand = await ev(client, sid, `document.body.textContent.indexOf('近藤米穀店らいすぴあ制作・非公式') >= 0`);
  await ev(client, sid, `document.getElementById('ai2-houiban-open').click()`);
  report.houiban = await ev(client, sid, `(() => {
    const dirs = {};
    document.querySelectorAll('.ai2-dir').forEach(n => { dirs[n.getAttribute('data-dir')] = n.textContent; });
    return {
      anchor: document.getElementById('ai2-houiban-anchor').textContent,
      toggle: document.getElementById('ai2-houiban-toggle').textContent,
      dirs,
      checks: JSON.parse(localStorage.getItem('nsg_ai2_houiban')).checks
    };
  })()`);
  report.houibanLayout = await layout(client, sid);
  await ev(client, sid, `document.getElementById('ai2-houiban-toggle').click()`);
  report.houibanAll = await ev(client, sid, `document.getElementById('ai2-houiban-toggle').textContent`);
  await ev(client, sid, `document.getElementById('ai2-houiban-toggle').click()`);
  const visits = {};
  const spotIds = await ev(client, sid, `window.nsgAi2Houiban.spots.map(s => s.id)`);
  spotIds.forEach((id) => { if (id !== 'koromozaki') visits[id] = 1; });
  const marker = JSON.stringify({ v: 1, points: 7, visits, marker: 'keep' });
  await ev(client, sid, `window.__ai2RawSet('nsg_state', ${JSON.stringify(marker)})`);
  await ev(client, sid, `document.querySelector('#ai2-houiban-modal .ai2-close').click(); document.getElementById('ai2-houiban-open').click();`);
  report.houibanFar = await ev(client, sid, `(() => {
    const dirs = {};
    document.querySelectorAll('.ai2-dir').forEach(n => { dirs[n.getAttribute('data-dir')] = n.textContent; });
    return { dirs, state: localStorage.getItem('nsg_state') };
  })()`);
  await ev(client, sid, `window.__ai2RawSet('nsg_state', ${JSON.stringify(SEED_STATE)})`);
  await ev(client, sid, `document.querySelector('#ai2-houiban-modal .ai2-close').click()`);

  await ev(client, sid, `document.getElementById('ai2-tsunagari-open').click()`);
  await ev(client, sid, `document.querySelector('[data-theme="ocha"]').click()`);
  await ev(client, sid, `document.querySelector('[data-id="konoe-tei"]').click()`);
  report.tsunagari = await ev(client, sid, `(() => {
    const saved = JSON.parse(localStorage.getItem('nsg_ai2_tsunagari'));
    return {
      count: document.querySelectorAll('.ai2-nodebtn').length,
      next: document.getElementById('ai2-tsunagari-next').textContent,
      ids: window.nsgAi2Tsunagari.neighborIds('konoe-tei', 'ocha'),
      saved
    };
  })()`);
  report.tsunagariLayout = await layout(client, sid);
  await ev(client, sid, `document.querySelector('#ai2-tsunagari-modal .ai2-close').click()`);

  await ev(client, sid, `document.getElementById('ai2-tenohira-open').click()`);
  await ev(client, sid, `(() => {
    const q = document.getElementById('ai2-tenohira-q');
    q.value = '城';
    q.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
  report.tenohiraSearch = await ev(client, sid, `[...document.querySelectorAll('[data-spot]')].map(n => n.getAttribute('data-spot'))`);
  await ev(client, sid, `(() => {
    const q = document.getElementById('ai2-tenohira-q');
    q.value = '';
    q.dispatchEvent(new Event('input', { bubbles: true }));
    document.querySelector('[data-spot="konoe-tei"] [data-sticker="ocha"]').click();
    document.querySelector('[data-filter="ocha"]').click();
  })()`);
  report.tenohira = await ev(client, sid, `(() => ({
    spots: [...document.querySelectorAll('[data-spot]')].map(n => n.getAttribute('data-spot')),
    saved: JSON.parse(localStorage.getItem('nsg_ai2_tenohira'))
  }))()`);
  report.tenohiraLayout = await layout(client, sid);
  await ev(client, sid, `document.querySelector('#ai2-tenohira-modal .ai2-close').click()`);

  await ev(client, sid, `document.getElementById('ai2-rensa-open').click()`);
  await ev(client, sid, `document.getElementById('ai2-rensa-go').click()`);
  await ev(client, sid, `document.querySelector('.ai2-rensa-choice').click()`);
  report.rensaAnswer = await ev(client, sid, `document.getElementById('ai2-rensa-answer') && document.getElementById('ai2-rensa-answer').textContent`);
  await ev(client, sid, `document.getElementById('ai2-rensa-next').click()`);
  await ev(client, sid, `document.querySelector('.ai2-rensa-phrase').click()`);
  report.rensa = await ev(client, sid, `(() => ({
    stamp: document.getElementById('ai2-rensa-stamp').textContent,
    saved: JSON.parse(localStorage.getItem('nsg_ai2_rensa'))
  }))()`);
  report.rensaLayout = await layout(client, sid);
  await ev(client, sid, `document.querySelector('#ai2-rensa-modal .ai2-close').click(); document.getElementById('ai2-rensa-open').click();`);
  report.rensaAgain = await ev(client, sid, `(() => ({
    stamp: document.getElementById('ai2-rensa-stamp').textContent,
    chains: JSON.parse(localStorage.getItem('nsg_ai2_rensa')).totalChains
  }))()`);
  await ev(client, sid, `document.querySelector('#ai2-rensa-modal .ai2-close').click()`);

  async function playCombo(ids) {
    await ev(client, sid, `document.getElementById('ai2-waza-reset').click()`);
    for (const id of ids) {
      await ev(client, sid, `document.querySelector('[data-waza="${id}"]').click()`);
    }
    await ev(client, sid, `document.getElementById('ai2-waza-play').click()`);
    const start = Date.now();
    while (Date.now() - start < 5000) {
      const busy = await ev(client, sid, `document.getElementById('ai2-waza-stage').dataset.busy`);
      if (busy !== '1') return;
      await new Promise(r => setTimeout(r, 40));
    }
    throw new Error('waza timeout');
  }
  await ev(client, sid, `document.getElementById('ai2-waza-open').click()`);
  await playCombo(['aruku', 'pyon', 'miru']);
  await playCombo(['ojigi', 'aruku', 'pyon']);
  report.waza = await ev(client, sid, `(() => ({
    badge: document.getElementById('ai2-waza-badge').textContent,
    now: document.getElementById('ai2-waza-now').textContent,
    saved: JSON.parse(localStorage.getItem('nsg_ai2_waza'))
  }))()`);
  report.wazaLayout = await layout(client, sid);
  await client.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }]
  }, sid);
  await ev(client, sid, `document.getElementById('ai2-waza-reset').click()`);
  await ev(client, sid, `document.querySelector('[data-waza="aruku"]').click()`);
  await ev(client, sid, `document.querySelector('[data-waza="pyon"]').click()`);
  await ev(client, sid, `document.querySelector('[data-waza="miru"]').click()`);
  await ev(client, sid, `document.getElementById('ai2-waza-play').click()`);
  report.wazaReduce = await ev(client, sid, `(() => {
    const rice = document.getElementById('ai2-waza-rice');
    return { now: document.getElementById('ai2-waza-now').textContent, cls: rice.className, anim: getComputedStyle(rice).animationName };
  })()`);
  const start = Date.now();
  while (Date.now() - start < 5000) {
    const busy = await ev(client, sid, `document.getElementById('ai2-waza-stage').dataset.busy`);
    if (busy !== '1') break;
    await new Promise(r => setTimeout(r, 40));
  }
  report.wazaReduceDone = await ev(client, sid, `document.getElementById('ai2-waza-now').textContent`);
  await ev(client, sid, `document.querySelector('#ai2-waza-modal .ai2-close').click()`);

  await ev(client, sid, `document.getElementById('ai2-houiban-open').click()`);
  report.houibanAfter = await ev(client, sid, `document.getElementById('ai2-houiban-anchor').textContent`);
  report.errors = await ev(client, sid, `window.__ai2Errors`);
  report.sets = await ev(client, sid, `window.__ai2Sets`);
  report.states = await ev(client, sid, `({ state: localStorage.getItem('nsg_state'), demo: localStorage.getItem('nsg_state_demo') })`);
  await client.send('Target.closeTarget', { targetId: page.targetId });
  return report;
}

async function runCorrupt(client, url) {
  const extra = 'localStorage.setItem("nsg_ai2_tsunagari","{");'
    + 'localStorage.setItem("nsg_ai2_tenohira","null");'
    + 'localStorage.setItem("nsg_ai2_rensa","[]");'
    + 'localStorage.setItem("nsg_ai2_waza","\\"x\\"");'
    + 'localStorage.setItem("nsg_ai2_houiban","{v:1");';
  const page = await openPage(client, url, extra, 320, 568);
  const sid = page.sessionId;
  await ev(client, sid, `document.getElementById('ai2-tsunagari-open').click()`);
  await ev(client, sid, `document.querySelector('#ai2-tsunagari-modal [data-theme="mizu"]').click()`);
  await ev(client, sid, `document.querySelector('#ai2-tsunagari-modal .ai2-close').click()`);
  await ev(client, sid, `document.getElementById('ai2-tenohira-open').click()`);
  await ev(client, sid, `document.querySelector('[data-sticker="kome"]').click()`);
  await ev(client, sid, `document.querySelector('#ai2-tenohira-modal .ai2-close').click()`);
  await ev(client, sid, `document.getElementById('ai2-rensa-open').click()`);
  await ev(client, sid, `document.getElementById('ai2-rensa-go').click()`);
  await ev(client, sid, `document.querySelector('#ai2-rensa-modal .ai2-close').click()`);
  await ev(client, sid, `document.getElementById('ai2-waza-open').click()`);
  await ev(client, sid, `['aruku','pyon','miru'].forEach(id => document.querySelector('[data-waza="'+id+'"]').click())`);
  await ev(client, sid, `document.getElementById('ai2-waza-play').click()`);
  const start = Date.now();
  while (Date.now() - start < 5000) {
    const busy = await ev(client, sid, `document.getElementById('ai2-waza-stage').dataset.busy`);
    if (busy !== '1') break;
    await new Promise(r => setTimeout(r, 40));
  }
  await ev(client, sid, `document.querySelector('#ai2-waza-modal .ai2-close').click()`);
  await ev(client, sid, `document.getElementById('ai2-houiban-open').click()`);
  const saved = await ev(client, sid, `(() => {
    function read(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return { bad: localStorage.getItem(k) }; } }
    return {
      tsunagari: read('nsg_ai2_tsunagari'),
      tenohira: read('nsg_ai2_tenohira'),
      rensa: read('nsg_ai2_rensa'),
      waza: read('nsg_ai2_waza'),
      houiban: read('nsg_ai2_houiban'),
      state: localStorage.getItem('nsg_state'),
      errors: window.__ai2Errors
    };
  })()`);
  await client.send('Target.closeTarget', { targetId: page.targetId });
  return saved;
}

async function runQuota(client, url) {
  const extra = 'var _set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(String(k).indexOf("nsg_ai2_")===0){throw new DOMException("quota","QuotaExceededError");}return _set.call(this,k,v);};';
  const page = await openPage(client, url, extra, 320, 568);
  const sid = page.sessionId;
  await ev(client, sid, `document.getElementById('ai2-tsunagari-open').click()`);
  await ev(client, sid, `document.querySelector('[data-theme="kome"]').click()`);
  const got = await ev(client, sid, `(() => ({
    on: document.querySelector('[data-theme="kome"]').className.indexOf('ai2-on') >= 0,
    stored: localStorage.getItem('nsg_ai2_tsunagari'),
    state: localStorage.getItem('nsg_state'),
    errors: window.__ai2Errors,
    sets: window.__ai2Sets
  }))()`);
  await client.send('Target.closeTarget', { targetId: page.targetId });
  return got;
}

async function runSecurity(client, url) {
  const extra = 'var _get=Storage.prototype.getItem;Storage.prototype.getItem=function(k){if(String(k).indexOf("nsg_")===0){throw new DOMException("denied","SecurityError");}return _get.call(this,k);};';
  const page = await openPage(client, url, extra, 320, 568);
  const sid = page.sessionId;
  const ids = ['ai2-tsunagari-open', 'ai2-tenohira-open', 'ai2-rensa-open', 'ai2-waza-open', 'ai2-houiban-open'];
  for (const id of ids) await ev(client, sid, `document.getElementById(${JSON.stringify(id)}).click()`);
  const got = await ev(client, sid, `({
    cards: ${JSON.stringify(ids)}.filter(id => document.getElementById(id)).length,
    errors: window.__ai2Errors,
    sets: window.__ai2Sets
  })`);
  await client.send('Target.closeTarget', { targetId: page.targetId });
  return got;
}

main().catch((e) => {
  process.stderr.write(String(e && e.stack || e));
  process.exit(1);
});
'''


class Ai2BatchATests(unittest.TestCase):
    def test_source_rules(self):
        html = HTML.read_text(encoding='utf-8')
        for name, key in FEATURES:
            src = (GO / (name + '.js')).read_text(encoding='utf-8')
            self.assertEqual(subprocess.run(['node', '--check', str(GO / (name + '.js'))]).returncode, 0, name)
            self.assertIn('"nishio-go/%s.js"' % name, html)
            self.assertIn('files.push(name)', html)
            self.assertLess(html.index('"gotouchi-cards"'), html.index('"nishio-go/%s.js"' % name))
            self.assertIn("var KEY = '%s';" % key, src)
            self.assertEqual(src.count('localStorage.setItem'), 1, name)
            self.assertIn('localStorage.setItem(KEY, text)', src)
            self.assertNotIn('removeItem', src)
            self.assertIn('近藤米穀店らいすぴあ制作・非公式', src)
            self.assertIn('min-height:44px', src)
            self.assertIn('100svh', src)
            self.assertIn("indexOf('nsg_state')", src) if name in ('ai2-tsunagari', 'ai2-tenohira', 'ai2-houiban') else None
            for token in BANNED_TOKENS:
                self.assertNotIn(token, src, '%s has %s' % (name, token))
            for word in BANNED_WORDS:
                self.assertNotIn(word, src, '%s has %s' % (name, word))
        for frozen in ('pixel.js', 'game.js', 'meiro.js', 'style.css'):
            self.assertNotIn('ai2-tsunagari', (GO / frozen).read_text(encoding='utf-8'))
        self.assertIn('nsg_ai2_tsunagari', (ROOT / 'docs' / 'ai2-batch2.md').read_text(encoding='utf-8'))

    @unittest.skipUnless(shutil.which('google-chrome') or os.path.exists('/usr/local/bin/google-chrome'), 'chrome がない')
    def test_browser_flows(self):
        env = os.environ.copy()
        env['AI2_ROOT'] = str(ROOT)
        env['AI2_CHROME'] = shutil.which('google-chrome') or '/usr/local/bin/google-chrome'
        proc = subprocess.run(['node', '-e', RUNNER], cwd=str(ROOT), env=env, capture_output=True, text=True, timeout=120)
        self.assertEqual(proc.returncode, 0, proc.stderr[-2000:] + proc.stdout[-500:])
        data = json.loads(proc.stdout)
        main = data['scenarios']['main']
        self.assertEqual(main['cards'], [True, True, True, True, True])
        self.assertTrue(main['brand'])
        self.assertEqual(main['houiban']['anchor'], '基準は 西尾駅')
        self.assertEqual(main['houiban']['toggle'], '未訪問だけ')
        self.assertIn('岩瀬', main['houiban']['dirs']['N'])
        self.assertIn('八ツ面', main['houiban']['dirs']['E'])
        self.assertIn('八幡', main['houiban']['dirs']['S'])
        self.assertIn('近衛邸', main['houiban']['dirs']['W'])
        for d in main['houiban']['dirs'].values():
            self.assertIn('だいたい', d)
        self.assertGreaterEqual(main['houiban']['checks'], 1)
        self.assertEqual(main['houibanAll'], 'ぜんぶ表示')
        far_hits = [t for t in main['houibanFar']['dirs'].values() if '衣崎' in t]
        self.assertEqual(len(far_hits), 1)
        for t in main['houibanFar']['dirs'].values():
            if '衣崎' not in t:
                self.assertIn('もう 行ったよ', t)
        far_state = json.loads(main['houibanFar']['state'])
        self.assertEqual(far_state['marker'], 'keep')
        self.assertEqual(far_state['points'], 7)
        self.assertNotIn('koromozaki', far_state['visits'])
        self.assertIn('nishio-station', far_state['visits'])

        self.assertEqual(main['tsunagari']['count'], 4)
        self.assertEqual(main['tsunagari']['ids'], ['inariyama-chaen', 'jissoji', 'kojuin'])
        self.assertIn('茶園', main['tsunagari']['next'])
        self.assertIn('実相寺', main['tsunagari']['next'])
        self.assertIn('紅樹院', main['tsunagari']['next'])
        self.assertEqual(main['tsunagari']['saved']['pinnedTheme'], 'ocha')
        self.assertIn('konoe-tei', main['tsunagari']['saved']['viewedIds'])

        self.assertEqual(main['tenohiraSearch'], ['nishio-castle'])
        self.assertEqual(main['tenohira']['spots'], ['konoe-tei'])
        self.assertEqual(main['tenohira']['saved']['stickers']['konoe-tei'], 'ocha')

        self.assertIn('こたえは', main['rensaAnswer'])
        self.assertEqual(main['rensa']['stamp'], 'きょうの 3れんさ達成')
        self.assertEqual(main['rensa']['saved']['totalChains'], 1)
        day = next(iter(main['rensa']['saved']['days']))
        self.assertEqual(main['rensa']['saved']['days'][day], 3)
        self.assertEqual(main['rensaAgain']['stamp'], 'きょうの 3れんさ達成')
        self.assertEqual(main['rensaAgain']['chains'], 1)

        self.assertEqual(main['waza']['badge'], 'うごき上手')
        self.assertEqual(main['waza']['now'], 'できた')
        self.assertEqual(sorted(main['waza']['saved']['tried']), ['aruku', 'miru', 'ojigi', 'pyon'])
        self.assertGreaterEqual(main['waza']['saved']['combosPlayed'], 2)
        self.assertEqual(main['wazaReduce']['now'], 'とことこ歩く')
        self.assertNotIn('ai2-mv-', main['wazaReduce']['cls'])
        self.assertEqual(main['wazaReduceDone'], 'できた')

        self.assertEqual(main['houibanAfter'], '基準は 近衛邸')
        self.assertEqual(main['errors'], [])
        for key in main['sets']:
            self.assertTrue(key.startswith('nsg_ai2_'), key)
        self.assertEqual(main['states']['state'], '{"v":1,"points":7,"visits":{"nishio-castle":1},"marker":"keep"}')
        self.assertEqual(main['states']['demo'], '{"v":1,"points":3,"marker":"demo"}')

        for part in ('houibanLayout', 'tsunagariLayout', 'tenohiraLayout', 'rensaLayout', 'wazaLayout'):
            box = main[part]
            self.assertEqual(box['iw'], 320, part)
            self.assertEqual(box['ih'], 568, part)
            self.assertLessEqual(box['sw'], box['iw'] + 1, part)
            self.assertEqual(box['bad'], [], part)
            close = box['close']
            self.assertIsNotNone(close, part)
            self.assertGreaterEqual(close['h'], 44, part)
            self.assertGreaterEqual(close['top'], -1, part)
            self.assertLessEqual(close['bottom'], close['ih'] + 1, part)
            self.assertGreaterEqual(close['left'], -1, part)
            self.assertLessEqual(close['right'], close['iw'] + 1, part)

        corrupt = data['scenarios']['corrupt']
        self.assertEqual(corrupt['errors'], [])
        self.assertEqual(corrupt['state'], '{"v":1,"points":7,"visits":{"nishio-castle":1},"marker":"keep"}')
        self.assertEqual(corrupt['tsunagari']['v'], 1)
        self.assertEqual(corrupt['tsunagari']['pinnedTheme'], 'mizu')
        self.assertEqual(corrupt['tenohira']['v'], 1)
        self.assertTrue(corrupt['tenohira']['stickers'])
        self.assertEqual(corrupt['rensa']['v'], 1)
        self.assertEqual(list(corrupt['rensa']['days'].values()), [1])
        self.assertEqual(corrupt['waza']['v'], 1)
        self.assertGreaterEqual(corrupt['waza']['combosPlayed'], 1)
        self.assertEqual(corrupt['houiban']['v'], 1)
        self.assertGreaterEqual(corrupt['houiban']['checks'], 1)

        quota = data['scenarios']['quota']
        self.assertEqual(quota['errors'], [])
        self.assertTrue(quota['on'])
        self.assertIsNone(quota['stored'])
        self.assertEqual(quota['state'], '{"v":1,"points":7,"visits":{"nishio-castle":1},"marker":"keep"}')
        for key in quota['sets']:
            self.assertTrue(key.startswith('nsg_ai2_'), key)

        security = data['scenarios']['security']
        self.assertEqual(security['errors'], [])
        self.assertEqual(security['cards'], 5)
        for key in security['sets']:
            self.assertTrue(key.startswith('nsg_ai2_'), key)


if __name__ == '__main__':
    unittest.main()
