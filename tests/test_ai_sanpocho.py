"""きょうの さんぽ帳（nishio-go/ai-sanpocho.js）。

きろくを 開いた ときだけ、この 端末の nsg_state を 読む だけで 短く まとめる。
閉じた 日は nsg_ai_sanpocho に だけ 残し、nsg_state の 文字列は 変えない。
外へは 送らない。320×568 で とじる ボタンが 画面の 中に 収まる。
"""
import json
import os
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC_PATH = ROOT / 'nishio-go' / 'ai-sanpocho.js'
HTML_PATH = ROOT / 'nishio-go.html'

FILES_BEFORE = [
    'komebanashi', 'michikusa', 'otomo', 'nimotsu', 'yume', 'deai', 'kobore', 'otedama',
    'kasa', 'meguri', 'tsun', 'kage', 'nedoko', 'yuami', 'horidashi', 'chasetsu', 'shimatabi',
    'isshiki', 'chochinyoru', 'hazusanpo', 'kawabe', 'tombolo', 'mangekyo', 'youkoso', 'shirushi',
    'monosashi', 'okaeri', 'furusato', 'jokamachi', 'chatsumi', 'tsutsumi', 'kiri', 'shopmap',
    'shomai', 'idlecard', 'movie', 'dots', 'photodots', 'dotlike', 'godot-field', 'gotouchi-cards',
]
# 10機能を 同時に 読む。前の 並びは そのまま、うしろに この 順で 足す。
AI_TAIL = [
    'ai-narabe', 'ai-mekubase', 'ai-sakimawari', 'ai-kotoba', 'ai-kotoba-btn',
    'ai-kangaeru', 'ai-aizuchi', 'ai-sanpocho', 'ai-kirehashi', 'ai-otetsudai', 'ai-shiori',
]

LOGIC_JS = r"""
const fs = require('fs');
const path = process.argv[1];
const src = fs.readFileSync(path, 'utf8');
const fails = [];
function eq(a, b, msg) { if (JSON.stringify(a) !== JSON.stringify(b)) fails.push(msg + ' got=' + JSON.stringify(a)); }
global.window = global;
require(path);
const M = global.NISHIO_AI_SANPOCHO;
const jst = (y, m, d, h, min) => Date.UTC(y, m - 1, d, h - 9, min || 0);
eq(M.ymd(jst(2026, 12, 20, 0, 30)), '2026-12-20', 'jst midnight');
eq(M.ymd(jst(2026, 12, 19, 23, 30)), '2026-12-19', 'before jst midnight');
eq(M.summary(null, [], null, '2026-12-20').lines, ['これから はじめよう'], 'empty');
eq(M.summary({ visits: {}, walkDay: { date: '', pts: 0 } }, [], null, '2026-12-20').kind, 'start', 'fresh state');
eq(M.summary('{', [], null, '2026-12-20').lines, ['これから はじめよう'], 'broken value');
const today = '2026-12-20';
const state = {
  v: 1, points: 10,
  visits: {
    'f-a': { last: jst(2026, 12, 20, 12), name: '城' },
    'f-old': { last: jst(2026, 12, 18, 12), name: '昔' },
    skip: null,
    notime: true
  },
  walkDay: { date: '2026-12-20', pts: 98765 }
};
const spots = [
  { id: 'f-a', name: '行った城', lat: 34.86, lng: 137.05 },
  { id: 'f-shop', name: 'お店', lat: 34.8601, lng: 137.0501, shop: true },
  { id: 'npc1', name: '人', lat: 34.8602, lng: 137.0502, kind: 'npc' },
  { id: 'f-b', name: '近い公園', lat: 34.862, lng: 137.052 },
  { id: 'f-far', name: '遠い浜', lat: 34.95, lng: 137.2 },
  { id: 'plain', name: '同じ場所', lat: 34.862, lng: 137.052 }
];
const me = { lat: 34.86, lng: 137.05 };
const sum = M.summary(state, spots, me, today);
eq(sum.todayN, 1, 'today count');
eq(sum.lines[0], 'きょう 行った 名所 1か所', 'count line');
eq(sum.near && sum.near.id, 'f-b', 'nearest unvisited');
eq(sum.lines[1], 'まだの 近い 名所 近い公園', 'near line');
eq(JSON.stringify(sum).includes('98765'), false, 'points stay out of the text');
eq(M.summary(state, spots, null, today).lines.length, 1, 'no place means no near line');
eq(M.summary({ visits: {}, walkDay: { date: '2026-12-01', pts: 4 } }, spots, me, today).lines[0], 'きょう 行った 名所 0か所', 'walk only');
eq(M.nearest(spots, { 'f-a': { t: 1 }, 'f-b': { t: 1 }, plain: 1, 'f-far': 1 }, me), null, 'all visited');
const beenVisits = { 'castle': { last: 1 } };
eq(M.nearest([{ id: 'f-castle', name: '城', lat: 1, lng: 1 }], beenVisits, { lat: 1, lng: 1 }), null, 'f- prefix counts as visited');
const longName = 'あ'.repeat(40);
const named = M.nearest([{ id: 'x', name: longName, lat: 1, lng: 1 }], {}, { lat: 1, lng: 1 });
eq(named.name.length, 29, 'long name is shortened');
eq(M.closedToday(null, today), false, 'no save');
eq(M.closedToday({ v: 1, closedDay: today }, today), true, 'closed today');
eq(M.closedToday({ v: 1, closedDay: '2026-12-19' }, today), false, 'closed yesterday');
eq(M.shouldShow({ logOpen: true, covered: false, today: today, closed: null }), true, 'show in log');
eq(M.shouldShow({ logOpen: false, covered: false, today: today }), false, 'map stays clear');
eq(M.shouldShow({ logOpen: true, covered: true, today: today }), false, 'intro or dialog');
eq(M.shouldShow({ logOpen: true, today: today, sessionDay: today }), false, 'closed this session');
eq(M.shouldShow({ logOpen: true, today: today, closed: { v: 1, closedDay: today } }), false, 'closed on disk');
eq(M.shouldShow({ logOpen: true, today: today, sessionDay: '2026-12-19', closed: { v: 1, closedDay: '2026-12-19' } }), true, 'next day');

const RAW = JSON.stringify(state);
const bag = { nsg_state: RAW, nsg_mode: JSON.stringify('real') };
const sets = [];
const storage = {
  getItem(k) { if (k === 'explode') throw new Error('get'); return Object.prototype.hasOwnProperty.call(bag, k) ? bag[k] : null; },
  setItem(k, v) { sets.push(k); if (k !== 'nsg_ai_sanpocho') throw new Error('bad key ' + k); bag[k] = String(v); }
};
const before = bag.nsg_state;
const read = M.readState(storage);
eq(read.key, 'nsg_state', 'shop key');
eq(read.raw, RAW, 'raw read');
M.summary(read.state, spots, me, today);
eq(bag.nsg_state, before, 'summary does not write');
const saved = M.dismiss(storage, today);
eq(saved, { v: 1, closedDay: today }, 'save shape');
eq(bag.nsg_state, before, 'dismiss keeps nsg_state');
eq(sets, ['nsg_ai_sanpocho'], 'only the new key');
eq(M.loadClosed(storage).closedDay, today, 'load closed');
bag.nsg_ai_sanpocho = '{';
eq(M.loadClosed(storage), null, 'broken save');
global.nishioGo = { stateKey: 'nsg_state_city' };
eq(M.pickKey(storage), 'nsg_state_city', 'game key');
delete global.nishioGo;
bag.nsg_mode = JSON.stringify('demo');
eq(M.pickKey(storage), 'nsg_state_demo', 'demo key');
global.NSG_EDITION = { id: 'city', shops: false };
eq(M.pickKey(storage), 'nsg_state_demo_city', 'demo city key');
bag.nsg_mode = JSON.stringify('real');
bag.nsg_started = JSON.stringify(false);
eq(M.pickKey(storage), 'nsg_state_city', 'city key');
delete global.NSG_EDITION;
const bad = { getItem() { throw new Error('no storage'); }, setItem() { throw new Error('no storage'); } };
eq(M.readState(bad).state, null, 'throwing read');
eq(M.summary(M.readState(bad).state, null, null, today).kind, 'start', 'throwing read still starts');
let threw = false;
try { M.dismiss(bad, today); } catch (e) { threw = true; }
eq(threw, false, 'throwing write does not escape');
eq(src.includes('fetch('), false, 'no fetch');
eq(src.includes('XMLHttpRequest'), false, 'no xhr');
eq(src.includes('WebSocket'), false, 'no websocket');
eq(src.includes('sendBeacon'), false, 'no beacon');
eq(src.includes('geolocation'), false, 'no geo request');
eq(src.includes('aria-live'), false, 'no live region');
console.log(JSON.stringify({ fails: fails, bytes: Buffer.byteLength(src) }));
"""

BROWSER_JS = r"""
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const jsPath = process.argv[1];
const chromeBin = process.argv[2];
const fails = [];
function eq(cond, msg, extra) { if (!cond) fails.push(msg + (extra ? ' ' + extra : '')); }

const RAW_STATE = JSON.stringify({
  v: 1, points: 10,
  visits: { 'f-a': { last: Date.now(), name: '行った城' }, 'f-old': { last: Date.now() - 3 * 86400000, name: '昔' } },
  walkDay: { date: '1999-01-01', pts: 98765 }
});
const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<style>
:root{--bar-h:52px;--tabs-h:58px;--bg:#f6f4ec;--card:#fff;--line:#e3e0d3;--green:#2f5d3a}
*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden}
header.bar{position:fixed;top:0;left:0;right:0;height:52px;background:#2f5d3a}
.tabs{position:fixed;left:0;right:0;bottom:0;height:58px;background:#fff}
.panel{position:fixed;top:52px;left:0;right:0;bottom:58px;overflow-y:auto;background:#f6f4ec;padding:16px 16px 32px}
.panel>*{max-width:640px;margin-left:auto;margin-right:auto}
[hidden]{display:none!important}
#map{position:fixed;top:52px;left:0;right:0;bottom:58px}
</style></head><body>
<header class="bar"></header><div id="map"></div>
<div id="intro" hidden></div><div id="bootCover" class="off" hidden></div>
<div id="howto" hidden></div><div id="pxInfo" hidden></div>
<section class="panel" id="panel-log"><h2>きろく</h2></section>
<nav class="tabs"></nav>
<script>
const RAW = ${JSON.stringify(RAW_STATE)};
const orig = localStorage.setItem.bind(localStorage);
window.__sets = [];
localStorage.setItem = function (k, v) { window.__sets.push(k); return orig(k, v); };
localStorage.setItem('nsg_state', RAW);
window.__raw = RAW;
window.nishioGo = { stateKey: 'nsg_state', me: { lat: 34.86, lng: 137.05 }, spots: [
  { id: 'f-a', name: '行った城', lat: 34.86, lng: 137.05 },
  { id: 'f-shop', name: 'お店', lat: 34.8601, lng: 137.0501, shop: true },
  { id: 'f-b', name: '近い公園', lat: 34.862, lng: 137.052 },
  { id: 'f-far', name: '遠い浜', lat: 34.95, lng: 137.2 }
] };
</script>
<script src="/nishio-go/ai-sanpocho.js"></script>
</body></html>`;

function listen(server) {
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server.address().port)));
}
function getJson(url, method) {
  return new Promise((resolve, reject) => {
    const req = http.request(url, { method: method || 'GET' }, res => {
      let b = ''; res.on('data', c => { b += c; }); res.on('end', () => {
        try { resolve(JSON.parse(b)); } catch (e) { reject(new Error(b.slice(0, 200))); }
      });
    });
    req.on('error', reject); req.end();
  });
}
function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let n = 0; const pending = new Map();
  ws.addEventListener('message', ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const p = pending.get(msg.id); pending.delete(msg.id);
      if (msg.error) p.reject(new Error(JSON.stringify(msg.error))); else p.resolve(msg.result || {});
    }
  });
  return {
    open: new Promise((res, rej) => { ws.addEventListener('open', res); ws.addEventListener('error', rej); }),
    send(method, params, sessionId) {
      const id = ++n;
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        const body = { id, method, params: params || {} };
        if (sessionId) body.sessionId = sessionId;
        ws.send(JSON.stringify(body));
      });
    },
    close() { try { ws.close(); } catch (e) {} }
  };
}

(async () => {
  const hits = [];
  const server = http.createServer((req, res) => {
    const u = req.url.split('?')[0];
    hits.push(u);
    if (u === '/nishio-go/ai-sanpocho.js') {
      res.setHeader('content-type', 'text/javascript; charset=utf-8');
      fs.createReadStream(jsPath).pipe(res); return;
    }
    if (u === '/' || u === '/index.html') {
      res.setHeader('content-type', 'text/html; charset=utf-8'); res.end(html); return;
    }
    res.statusCode = 404; res.end('no');
  });
  const port = await listen(server);
  const userDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sanpocho-'));
  const debug = await new Promise(resolve => {
    const probe = http.createServer();
    probe.listen(0, '127.0.0.1', () => { const p = probe.address().port; probe.close(() => resolve(p)); });
  });
  const chrome = spawn(chromeBin, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
    '--no-first-run', '--disable-background-networking', '--disable-sync',
    '--remote-debugging-port=' + debug, '--user-data-dir=' + userDir, '--window-size=320,568', 'about:blank'
  ], { stdio: 'ignore' });
  let browser;
  try {
    let ver = null;
    for (let i = 0; i < 40 && !ver; i++) {
      try { ver = await getJson('http://127.0.0.1:' + debug + '/json/version'); } catch (e) { await new Promise(r => setTimeout(r, 100)); }
    }
    if (!ver) throw new Error('chrome debug port did not open');
    browser = cdp(ver.webSocketDebuggerUrl);
    await browser.open;
    const created = await browser.send('Target.createTarget', { url: 'about:blank' });
    const session = (await browser.send('Target.attachToTarget', { targetId: created.targetId, flatten: true })).sessionId;
    const send = (method, params) => browser.send(method, params, session);
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 320, height: 568, deviceScaleFactor: 1, mobile: true, screenWidth: 320, screenHeight: 568 });
    await send('Page.navigate', { url: 'http://127.0.0.1:' + port + '/' });
    const look = (expr) => send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }).then(r => {
      if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
      return r.result && r.result.value;
    });
    let first = null;
    for (let i = 0; i < 40; i++) {
      await new Promise(r => setTimeout(r, 100));
      try { first = await look(`document.getElementById('aiSanpocho') ? 'yes' : ''`); } catch (e) { first = ''; }
      if (first === 'yes') break;
    }
    eq(first === 'yes', true, 'card mounted');
    first = await look(`(() => {
      const card = document.getElementById('aiSanpocho');
      const btn = card && [...card.querySelectorAll('button')].find((b) => b.textContent === 'とじる');
      const r = btn ? btn.getBoundingClientRect() : null;
      const lines = card ? [...card.querySelectorAll('.ai-sanpocho-line')].filter(p => !p.hidden).map(p => p.textContent) : [];
      return {
        inLog: !!(card && card.closest('#panel-log')),
        inMap: !!(card && card.closest('#map')),
        hidden: !card || card.hidden,
        title: card && card.querySelector('b') ? card.querySelector('b').textContent : '',
        lines, live: !!(card && (card.getAttribute('aria-live') || card.querySelector('[aria-live]'))),
        box: r && { h: r.height, top: r.top, bottom: r.bottom, left: r.left, right: r.right, vw: innerWidth, vh: innerHeight },
        sets: window.__sets.slice(), state: localStorage.getItem('nsg_state'), raw: window.__raw,
        errors: window.__errs || []
      };
    })()`);
    eq(first && first.inLog && !first.inMap, true, 'card stays in the log', JSON.stringify(first));
    eq(first && first.hidden === false, true, 'log open shows the card', JSON.stringify(first));
    eq(first && first.title, '📒 きょうの さんぽ帳', 'title', JSON.stringify(first && first.title));
    eq(first && first.lines && first.lines[0] === 'きょう 行った 名所 1か所', true, 'today line', JSON.stringify(first && first.lines));
    eq(first && first.lines && first.lines[1] === 'まだの 近い 名所 近い公園', true, 'near line', JSON.stringify(first && first.lines));
    eq(first && first.live === false, true, 'no aria-live', '');
    eq(first && first.state === first.raw, true, 'nsg_state string unchanged', '');
    eq(first && first.sets.length === 1 && first.sets[0] === 'nsg_state', true, 'no write before close', JSON.stringify(first && first.sets));
    const box = first && first.box;
    eq(box && box.vw === 320 && box.vh === 568, 'viewport 320x568', JSON.stringify(box));
    eq(box && box.h >= 44, true, 'button at least 44px', JSON.stringify(box));
    eq(box && box.left >= 0 && box.right <= box.vw + 0.5, true, 'button inside width', JSON.stringify(box));
    eq(box && box.top >= 52 && box.bottom <= box.vh - 58 + 0.5, true, 'button not under the header or tabs', JSON.stringify(box));

    const covered = await look(`(() => {
      const M = window.NISHIO_AI_SANPOCHO, card = document.getElementById('aiSanpocho');
      document.getElementById('intro').hidden = false; M.refresh();
      const intro = card.hidden;
      document.getElementById('intro').hidden = true; M.refresh();
      const back = card.hidden;
      document.getElementById('howto').hidden = false; M.refresh();
      const how = card.hidden;
      document.getElementById('howto').hidden = true; M.refresh();
      const panel = document.getElementById('panel-log');
      panel.hidden = true; M.refresh();
      const closedPanel = card.hidden;
      panel.hidden = false; M.refresh();
      const reopened = card.hidden;
      document.getElementById('bootCover').className = ''; M.refresh();
      const boot = card.hidden;
      document.getElementById('bootCover').className = 'off'; M.refresh();
      return { intro, back, how, closedPanel, reopened, boot, afterBoot: card.hidden };
    })()`);
    eq(covered && covered.intro && covered.back === false, true, 'intro hides the card', JSON.stringify(covered));
    eq(covered && covered.how, true, 'dialog hides the card', JSON.stringify(covered));
    eq(covered && covered.closedPanel && covered.reopened === false, true, 'map does not show the card', JSON.stringify(covered));
    eq(covered && covered.boot && covered.afterBoot === false, true, 'loading cover hides the card', JSON.stringify(covered));

    const empty = await look(`(() => {
      localStorage.removeItem('nsg_state');
      document.getElementById('aiSanpocho').remove();
      window.NISHIO_AI_SANPOCHO.mount(document);
      const card = document.getElementById('aiSanpocho');
      const lines = [...card.querySelectorAll('.ai-sanpocho-line')].filter(p => !p.hidden).map(p => p.textContent);
      localStorage.setItem('nsg_state', '{');
      card.remove(); window.NISHIO_AI_SANPOCHO.mount(document);
      const broken = [...document.querySelectorAll('#aiSanpocho .ai-sanpocho-line')].filter(p => !p.hidden).map(p => p.textContent);
      const raw = localStorage.getItem('nsg_state');
      localStorage.setItem('nsg_state', window.__raw);
      document.getElementById('aiSanpocho').remove();
      window.NISHIO_AI_SANPOCHO.mount(document);
      return { lines, broken, raw };
    })()`);
    eq(empty && empty.lines[0] === 'これから はじめよう', true, 'new device', JSON.stringify(empty));
    eq(empty && empty.broken[0] === 'これから はじめよう' && empty.raw === '{', true, 'broken save still starts', JSON.stringify(empty));

    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    const motion = await look(`(() => {
      const card = document.getElementById('aiSanpocho');
      const btn = [...card.querySelectorAll('button')].find((b) => b.textContent === 'とじる');
      btn.click();
      const r = btn.getBoundingClientRect();
      return {
        hidden: card.hidden,
        sets: window.__sets.filter(k => k !== 'nsg_state'),
        state: localStorage.getItem('nsg_state') === window.__raw,
        save: localStorage.getItem('nsg_ai_sanpocho'),
        anim: getComputedStyle(card).animationName,
        trans: getComputedStyle(btn).transitionDuration,
        h: r.height
      };
    })()`);
    eq(motion && motion.hidden, true, 'close hides', JSON.stringify(motion));
    eq(motion && motion.sets.length === 1 && motion.sets[0] === 'nsg_ai_sanpocho', true, 'close writes only the new key', JSON.stringify(motion && motion.sets));
    eq(motion && motion.state, true, 'close keeps nsg_state', '');
    let save = {};
    try { save = JSON.parse(motion.save); } catch (e) { save = {}; }
    eq(save.v === 1 && /^\d{4}-\d{2}-\d{2}$/.test(save.closedDay || ''), true, 'closed day saved', motion && motion.save);
    eq(motion && motion.anim === 'none', true, 'reduced motion stops animation', JSON.stringify(motion));
    eq(motion && (motion.trans === '0s' || motion.trans === '0s, 0s'), true, 'reduced motion stops transition', JSON.stringify(motion));
    const again = await look(`document.getElementById('aiSanpocho').hidden`);
    eq(again === true, true, 'stays closed the same day', String(again));
    const extra = hits.filter(u => u !== '/' && u !== '/index.html' && u !== '/nishio-go/ai-sanpocho.js' && u !== '/favicon.ico');
    eq(extra.length === 0, true, 'no other requests', JSON.stringify(extra));
    console.log(JSON.stringify({ fails: fails, hits: hits }));
  } finally {
    if (browser) browser.close();
    chrome.kill('SIGKILL');
    server.close();
    fs.rmSync(userDir, { recursive: true, force: true });
  }
})().catch(e => { console.log(JSON.stringify({ fails: ['browser crashed: ' + String(e && e.stack || e)] })); process.exit(0); });
"""


class SanpochoTests(unittest.TestCase):
    def test_source_rules(self):
        src = SRC_PATH.read_text(encoding='utf-8')
        html = HTML_PATH.read_text(encoding='utf-8')
        # 目安は 10KB。メモのコピーと戻る束を足したので、上限は 20KB。
        self.assertLess(len(src.encode('utf-8')), 20 * 1024, 'ファイルが 大きい')
        for word in ('最高', '一番', '日本一', 'No.1', '任天堂', 'カービィ', 'Kirby', 'Nintendo'):
            self.assertNotIn(word, src)
        for needle in ('fetch(', 'XMLHttpRequest', 'WebSocket', 'sendBeacon', 'geolocation', 'getUserMedia', 'aria-live', 'http://', 'https://'):
            self.assertNotIn(needle, src)
        self.assertIn('nsg_ai_sanpocho', src)
        self.assertIn('min-height:44px', src)
        self.assertIn('prefers-reduced-motion:reduce', src)
        self.assertNotIn("setItem('nsg_state'", src)
        self.assertNotIn('setItem("nsg_state"', src)
        import re
        lazy = re.search(r'var files = \[(.*?)\];', html, re.S)
        self.assertIsNotNone(lazy)
        names = re.findall(r'"([a-z0-9-]+)"', lazy.group(1))
        self.assertEqual([n for n in names if n not in AI_TAIL], FILES_BEFORE)
        self.assertEqual([n for n in names if n in AI_TAIL], AI_TAIL)
        self.assertEqual(names.count('ai-sanpocho'), 1)
        first = re.search(r'var first = \[(.*?)\];', html, re.S)
        self.assertIsNotNone(first)
        self.assertNotIn('ai-sanpocho', first.group(1))
        node = shutil.which('node')
        self.assertIsNotNone(node)
        check = subprocess.run([node, '--check', str(SRC_PATH)], capture_output=True, text=True)
        self.assertEqual(check.returncode, 0, check.stderr)

    def test_summary_does_not_rewrite_state(self):
        node = shutil.which('node')
        self.assertIsNotNone(node)
        run = subprocess.run([node, '-e', LOGIC_JS, str(SRC_PATH)], capture_output=True, text=True, timeout=30)
        self.assertEqual(run.returncode, 0, run.stderr[-2000:])
        data = json.loads(run.stdout.strip().splitlines()[-1])
        self.assertEqual(data['fails'], [], json.dumps(data, ensure_ascii=False))
        self.assertLess(data['bytes'], 20 * 1024)

    def test_layout_and_close_in_browser(self):
        node = shutil.which('node')
        chrome = os.environ.get('CHROMIUM_EXECUTABLE') or os.environ.get('CHROME') or shutil.which('google-chrome') or shutil.which('chromium') or ''
        if not node or not chrome or not Path(chrome).exists() and not shutil.which(chrome):
            self.skipTest('chrome が 無い')
        run = subprocess.run([node, '-e', BROWSER_JS, str(SRC_PATH), chrome], capture_output=True, text=True, timeout=60)
        self.assertEqual(run.returncode, 0, (run.stdout + run.stderr)[-4000:])
        line = [x for x in run.stdout.splitlines() if x.startswith('{')][-1]
        data = json.loads(line)
        self.assertEqual(data['fails'], [], json.dumps(data, ensure_ascii=False))


if __name__ == '__main__':
    unittest.main()
