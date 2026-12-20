# おてつだい チーム（きろくの 3つの 係）。見る だけで、nsg_state は 変えない。
import json
import os
import re
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / 'nishio-go.html').read_text(encoding='utf-8')
SRC = (ROOT / 'nishio-go' / 'ai-otetsudai.js').read_text(encoding='utf-8')
OLD_FILES = [
    'komebanashi', 'michikusa', 'otomo', 'nimotsu', 'yume', 'deai', 'kobore', 'otedama', 'kasa',
    'meguri', 'tsun', 'kage', 'nedoko', 'yuami', 'horidashi', 'chasetsu', 'shimatabi', 'isshiki',
    'chochinyoru', 'hazusanpo', 'kawabe', 'tombolo', 'mangekyo', 'youkoso', 'shirushi', 'monosashi',
    'okaeri', 'furusato', 'jokamachi', 'chatsumi', 'tsutsumi', 'kiri', 'shopmap', 'shomai', 'idlecard',
    'movie', 'dots', 'photodots', 'dotlike', 'godot-field', 'gotouchi-cards',
]
# 10機能を 同時に 読む。前の 並びは そのまま、うしろに この 順で 足す。
AI_TAIL = [
    'ai-narabe', 'ai-mekubase', 'ai-sakimawari', 'ai-kotoba', 'ai-kotoba-btn',
    'ai-kangaeru', 'ai-aizuchi', 'ai-sanpocho', 'ai-kirehashi', 'ai-otetsudai', 'ai-shiori',
]
BANNED = ('最高', '一番', 'いちばん', 'No.1', 'Ｎｏ．１', '日本一', '任天堂', 'カービィ', '公式')


def files_array():
    m = re.search(r'var files = \[(.*?)\];', HTML, re.S)
    if not m:
        return []
    return re.findall(r'"([a-z0-9-]+)"', m.group(1))


class AiOtetsudaiTests(unittest.TestCase):
    def test_lazy_list_appends_only(self):
        names = files_array()
        self.assertEqual([n for n in names if n not in AI_TAIL], OLD_FILES)
        self.assertEqual([n for n in names if n in AI_TAIL], AI_TAIL)
        self.assertEqual(names.count('ai-otetsudai'), 1)
        self.assertIn('nishio-go/ai-otetsudai.js', str(ROOT / 'nishio-go' / 'ai-otetsudai.js'))
        self.assertTrue((ROOT / 'nishio-go' / 'ai-otetsudai.js').is_file())

    def test_source_keeps_save_and_network_alone(self):
        self.assertNotIn('localStorage', SRC)
        self.assertNotIn('sessionStorage', SRC)
        self.assertNotIn('setItem', SRC)
        self.assertNotIn('removeItem', SRC)
        self.assertNotIn('fetch(', SRC)
        self.assertNotIn('XMLHttpRequest', SRC)
        self.assertNotIn('WebSocket', SRC)
        self.assertNotIn('sendBeacon', SRC)
        self.assertNotIn('aria-live', SRC)
        self.assertNotRegex(SRC, r'https?://')
        self.assertNotIn('<img', SRC)
        for word in BANNED:
            self.assertNotIn(word, SRC)
        self.assertIn('min-height:44px', SRC)
        self.assertIn('@media (prefers-reduced-motion:reduce)', SRC)
        self.assertIn('animation:none', SRC)
        self.assertNotIn('ai-otetsudai', (ROOT / 'nishio-go' / 'game.js').read_text(encoding='utf-8'))
        self.assertNotIn('ai-otetsudai', (ROOT / 'nishio-go' / 'pixel.js').read_text(encoding='utf-8'))
        self.assertNotIn('aiOtetsudai', (ROOT / 'nishio-go' / 'style.css').read_text(encoding='utf-8'))
        settings = HTML.split('id="panel-settings"', 1)[1].split('</section>', 1)[0]
        self.assertNotIn('おてつだい', settings)
        self.assertNotIn('aiOtetsudai', settings)

    def test_syntax(self):
        subprocess.run(['node', '--check', str(ROOT / 'nishio-go' / 'ai-otetsudai.js')], check=True)

    def test_ideas_do_not_touch_records(self):
        node = r'''
const path = process.argv[1];
require(path);
const A = globalThis.NSG_AI_OTETSUDDAI;
const spots = [
  { id: 'f-shop', name: 'らいすぴあ', featured: true, shop: true, lat: 34.86605, lng: 137.05, icon: '🍚', area: 'nishio' },
  { id: 'f-near', name: '西尾城跡', featured: true, lat: 34.867, lng: 137.051, icon: '🏯', area: 'nishio' },
  { id: 'f-far', name: '佐久島', featured: true, lat: 34.73, lng: 137.04, icon: '🏝️', area: 'sakushima' },
  { id: 'f-k1', name: '黄金堤', featured: true, lat: 34.82, lng: 137.08, icon: '🌾', area: 'kira' },
  { id: 'f-k2', name: '吉良温泉', featured: true, lat: 34.81, lng: 137.09, icon: '♨️', area: 'kira' },
  { id: 'f-o1', name: '岡崎城', featured: true, lat: 34.95, lng: 137.17, icon: '🏯', area: 'okazaki' }
];
const areas = [
  { id: 'nishio', name: '西尾', catch: '城下町と抹茶のまち', icon: '🍵' },
  { id: 'kira', name: '吉良', catch: '塩と温泉', icon: '♨️' },
  { id: 'sakushima', name: '佐久島', catch: '黒壁とアートの島', icon: '🏝️' },
  { id: 'okazaki', name: '岡崎', catch: 'となり', near: true, icon: '🏯' }
];
const visits = { 'f-near': { t: 1 }, 'f-far': { t: 1 } };
const before = JSON.stringify({ visits, spots, areas });
const me = { lat: 34.866, lng: 137.05 };
const day = '2026-12-20';
const got = A.ideas({ spots, areas, visits, me, day });
const again = A.ideas({ spots, areas, visits, me, day });
const noMe = A.ideas({ spots, areas, visits, me: null, day });
const doneVisits = { 'f-shop': { t: 1 }, 'f-near': { t: 1 }, 'f-far': { t: 1 }, 'f-k1': { t: 1 }, 'f-k2': { t: 1 } };
const done = A.ideas({ spots, areas, visits: doneVisits, me, day });
const onlyShop = A.ideas({
  spots: [{ id: 'f-shop', name: 'らいすぴあ', featured: true, shop: true, lat: 34.86, lng: 137.05, area: 'nishio' }],
  areas, visits: {}, me, day
});
const empty = A.ideas({});
const boom = new Proxy({}, { get() { throw new Error('boom'); } });
const bad = A.ideas({ spots: boom, areas: boom, visits: boom, me: { lat: 1, lng: 2 }, day });
const names = spots.map(s => s.name).concat(areas.map(a => a.name));
console.log(JSON.stringify({
  ids: got.map(x => x.id),
  names: got.map(x => x.name),
  texts: got.map(x => x.text),
  same: JSON.stringify(got) === JSON.stringify(again),
  untouched: JSON.stringify({ visits, spots, areas }) === before,
  noMe: noMe[0].text,
  noMeHasSpot: names.some(n => noMe[0].text.includes(n)),
  done: done[1].text,
  onlyShop: onlyShop[0].text,
  empty: empty.map(x => x.id),
  bad: bad.map(x => x.text),
  fmt: [A.fmtM(400), A.fmtM(1500), A.fmtM(10500)],
  zero: A.distM(me, me),
  day: A.dayKey(new Date('2026-12-20T15:00:00Z'))
}));
'''
        out = subprocess.run(['node', '-e', node, str(ROOT / 'nishio-go' / 'ai-otetsudai.js')],
                             check=True, capture_output=True, text=True)
        data = json.loads(out.stdout)
        self.assertEqual(data['ids'], ['chikaku', 'kiroku', 'yasumi'])
        self.assertEqual(data['names'], ['ちかく係', 'きろく係', 'やすみ係'])
        self.assertTrue(data['same'])
        self.assertTrue(data['untouched'])
        self.assertIn('西尾城跡', data['texts'][0])
        self.assertNotIn('らいすぴあ', data['texts'][0])
        self.assertIn('吉良', data['texts'][1])
        self.assertNotIn('岡崎', data['texts'][1])
        self.assertNotIn('佐久島', data['texts'][1])
        self.assertTrue(data['texts'][2])
        self.assertIn('場所が 分かると', data['noMe'])
        self.assertFalse(data['noMeHasSpot'])
        self.assertIn('ひととおり', data['done'])
        self.assertNotIn('岡崎', data['done'])
        self.assertIn('らいすぴあ', data['onlyShop'])
        self.assertEqual(data['empty'], ['chikaku', 'kiroku', 'yasumi'])
        self.assertEqual(len(data['bad']), 3)
        for text in data['bad']:
            self.assertTrue(text)
        self.assertEqual(data['fmt'], ['400m', '1.5km', '11km'])
        self.assertEqual(data['zero'], 0)
        self.assertEqual(data['day'], '2026-12-21')  # 15:00 UTC は 日本では 翌日
        blob = '\n'.join(data['texts'] + [data['noMe'], data['done'], data['onlyShop']])
        for word in BANNED:
            self.assertNotIn(word, blob)

    def test_layout_320_and_state_untouched(self):
        chrome = os.environ.get('CHROMIUM_EXECUTABLE') or shutil.which('google-chrome') or shutil.which('chromium') or '/usr/local/bin/google-chrome'
        self.assertTrue(os.path.exists(chrome), 'ブラウザが ない: ' + chrome)
        runner = r'''
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const chrome = process.argv[1];
const repo = process.argv[2];
const harness = `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"/>
<link rel="stylesheet" href="/nishio-go/min/style.css"/>
</head><body>
<header class="bar"></header>
<section class="panel" id="panel-log" hidden>
  <h2>きろく <button type="button" class="btn mini share-btn">シェア</button></h2>
</section>
<nav class="tabs"><button type="button">マップ</button></nav>
<div id="intro" hidden>はじまり</div>
<div id="bootCover" class="off"></div>
<div id="dlg" role="dialog" hidden>まど</div>
<script>
localStorage.setItem('nsg_state', '{"v":1,"points":7,"visits":{"f-near":{"t":1}}}');
localStorage.setItem('nsg_state_demo', '{"v":1,"points":3}');
localStorage.setItem('nsg_state_city', '{"v":1,"points":1}');
localStorage.setItem('nsg_state_demo_city', '{"v":1,"points":2}');
window.__saved = ['nsg_state','nsg_state_demo','nsg_state_city','nsg_state_demo_city'].map(k => localStorage.getItem(k));
window.nishioGo = {
  spots: [
    { id: 'f-shop', name: 'らいすぴあ', featured: true, shop: true, lat: 34.86605, lng: 137.05, icon: '🍚', area: 'nishio' },
    { id: 'f-near', name: '西尾城跡', featured: true, lat: 34.867, lng: 137.051, icon: '🏯', area: 'nishio' },
    { id: 'f-far', name: '佐久島', featured: true, lat: 34.73, lng: 137.04, icon: '🏝️', area: 'sakushima' },
    { id: 'f-k1', name: '黄金堤', featured: true, lat: 34.82, lng: 137.08, icon: '🌾', area: 'kira' },
    { id: 'f-k2', name: '吉良温泉', featured: true, lat: 34.81, lng: 137.09, icon: '♨️', area: 'kira' }
  ],
  areas: [
    { id: 'nishio', name: '西尾', catch: '城下町と抹茶のまち', icon: '🍵' },
    { id: 'kira', name: '吉良', catch: '塩と温泉', icon: '♨️' },
    { id: 'okazaki', name: '岡崎', catch: 'となり', near: true, icon: '🏯' }
  ],
  _s: { points: 12, checkins: 4, visits: { 'f-near': { t: 1 } }, log: [] },
  get state() { return this._s; },
  me: { lat: 34.866, lng: 137.05 }
};
window.__state0 = JSON.stringify(window.nishioGo._s);
</script>
<script src="/nishio-go/ai-otetsudai.js"></script>
</body></html>`;

function cdp(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let id = 0;
    const pending = new Map();
    const waits = [];
    ws.addEventListener('message', ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const p = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) p.reject(new Error(JSON.stringify(msg.error)));
        else p.resolve(msg.result);
      } else if (msg.method) {
        for (let i = waits.length - 1; i >= 0; i--) {
          if (waits[i].method === msg.method) {
            const w = waits.splice(i, 1)[0];
            w.resolve(msg.params);
          }
        }
      }
    });
    ws.addEventListener('open', () => resolve({
      send(method, params) {
        const my = ++id;
        return new Promise((res, rej) => {
          pending.set(my, { resolve: res, reject: rej });
          ws.send(JSON.stringify({ id: my, method, params: params || {} }));
        });
      },
      once(method, timeout) {
        return new Promise((res, rej) => {
          const t = setTimeout(() => rej(new Error('timeout ' + method)), timeout || 15000);
          waits.push({ method, resolve: params => { clearTimeout(t); res(params); } });
        });
      },
      close() { try { ws.close(); } catch (e) { /* noop */ } }
    }));
    ws.addEventListener('error', () => reject(new Error('ws error ' + wsUrl)));
  });
}

const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (u === '/' || u === '/index.html') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(harness);
    return;
  }
  const file = path.normalize(path.join(repo, u));
  if (!file.startsWith(repo + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404); res.end(); return;
  }
  const types = { '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

(async () => {
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), 'otetsudai-chrome-'));
  let child = null, browser = null, page = null;
  try {
    const port = await new Promise((resolve, reject) => {
      server.listen(0, '127.0.0.1', () => resolve(server.address().port));
      server.on('error', reject);
    });
    child = spawn(chrome, [
      '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
      '--disable-background-networking', '--remote-debugging-port=0',
      '--user-data-dir=' + userData, 'about:blank'
    ], { stdio: 'ignore' });
    let debugPort = 0;
    for (let i = 0; i < 50; i++) {
      const f = path.join(userData, 'DevToolsActivePort');
      if (fs.existsSync(f)) {
        debugPort = Number(fs.readFileSync(f, 'utf8').split('\n')[0]);
        if (debugPort) break;
      }
      await sleep(100);
    }
    if (!debugPort) throw new Error('DevTools の ポートが 来ない');
    const ver = await fetch('http://127.0.0.1:' + debugPort + '/json/version').then(r => r.json());
    browser = await cdp(ver.webSocketDebuggerUrl);
    const created = await browser.send('Target.createTarget', { url: 'about:blank' });
    const list = await fetch('http://127.0.0.1:' + debugPort + '/json/list').then(r => r.json());
    const info = list.find(t => t.id === created.targetId);
    if (!info) throw new Error('page target が ない');
    page = await cdp(info.webSocketDebuggerUrl);
    await page.send('Page.enable');
    await page.send('Emulation.setDeviceMetricsOverride', {
      width: 320, height: 568, deviceScaleFactor: 1, mobile: false
    });
    const loaded = page.once('Page.loadEventFired', 15000);
    await page.send('Page.navigate', { url: 'http://127.0.0.1:' + port + '/' });
    await loaded;
    await page.send('Emulation.setDeviceMetricsOverride', {
      width: 320, height: 568, deviceScaleFactor: 1, mobile: false
    });
    await sleep(50);
    const expr = `(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const card = () => document.getElementById('aiOtetsudai');
      const log = document.getElementById('panel-log');
      const intro = document.getElementById('intro');
      const boot = document.getElementById('bootCover');
      const dlg = document.getElementById('dlg');
      const hidden = () => !!(card() && card().hidden);
      if (!card()) return { error: 'card missing' };
      const atLoad = hidden();
      log.hidden = false;
      await wait(40);
      const afterOpen = hidden();
      intro.hidden = false;
      await wait(40);
      const onIntro = hidden();
      intro.hidden = true;
      await wait(40);
      const introGone = hidden();
      dlg.hidden = false;
      await wait(40);
      const onDialog = hidden();
      dlg.hidden = true;
      await wait(40);
      const dialogGone = hidden();
      boot.classList.remove('off');
      await wait(40);
      const onBoot = hidden();
      boot.classList.add('off');
      await wait(40);
      const bootGone = hidden();
      const texts = [];
      const buttons = [...document.querySelectorAll('#aiOtetsudai button.ai-role')];
      for (const b of buttons) { b.click(); texts.push(document.querySelector('#aiOtetsudai .ai-note').textContent); }
      const panel = log.getBoundingClientRect();
      const rects = buttons.map(b => {
        const r = b.getBoundingClientRect();
        return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, h: r.height, w: r.width };
      });
      const note = document.querySelector('#aiOtetsudai .ai-note');
      const nr = note.getBoundingClientRect();
      const pressed = buttons.map(b => b.getAttribute('aria-pressed'));
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i));
      keys.sort();
      return {
        iw: innerWidth, ih: innerHeight,
        atLoad, afterOpen, onIntro, introGone, onDialog, dialogGone, onBoot, bootGone,
        labels: buttons.map(b => b.textContent),
        texts, pressed,
        rects,
        panel: { top: panel.top, bottom: panel.bottom, left: panel.left, right: panel.right },
        note: { top: nr.top, bottom: nr.bottom, h: nr.height, hidden: note.hidden },
        anim: getComputedStyle(note).animationName,
        stateSame: JSON.stringify(window.nishioGo._s) === window.__state0,
        points: window.nishioGo._s.points,
        storageSame: JSON.stringify(['nsg_state','nsg_state_demo','nsg_state_city','nsg_state_demo_city'].map(k => localStorage.getItem(k))) === JSON.stringify(window.__saved),
        keys,
        place: card() && card().parentElement && card().parentElement.id,
        afterH2: !!(card() && card().previousElementSibling && card().previousElementSibling.tagName === 'H2')
      };
    })()`;
    const ev = await page.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (ev.exceptionDetails) throw new Error(JSON.stringify(ev.exceptionDetails));
    const data = ev.result.value;
    await page.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }]
    });
    const ev2 = await page.send('Runtime.evaluate', {
      expression: `(() => {
        const note = document.querySelector('#aiOtetsudai .ai-note');
        note.classList.remove('on');
        void note.offsetWidth;
        note.classList.add('on');
        const cs = getComputedStyle(note);
        return { reduced: matchMedia('(prefers-reduced-motion: reduce)').matches, anim: cs.animationName, text: note.textContent, h: note.getBoundingClientRect().height };
      })()`,
      returnByValue: true
    });
    if (ev2.exceptionDetails) throw new Error(JSON.stringify(ev2.exceptionDetails));
    data.reduced = ev2.result.value;
    process.stdout.write(JSON.stringify(data));
  } finally {
    if (page) page.close();
    if (browser) browser.close();
    if (child) { try { child.kill('SIGKILL'); } catch (e) { /* noop */ } }
    server.close();
    try { fs.rmSync(userData, { recursive: true, force: true }); } catch (e) { /* noop */ }
  }
})().then(() => process.exit(0), e => { console.error(e && e.stack || e); process.exit(1); });
'''
        out = subprocess.run(['node', '-e', runner, chrome, str(ROOT)],
                             capture_output=True, text=True, timeout=60)
        self.assertEqual(out.returncode, 0, out.stderr[-2000:] + '\n' + out.stdout[-500:])
        data = json.loads(out.stdout)
        self.assertEqual(data['iw'], 320)
        self.assertEqual(data['ih'], 568)
        self.assertTrue(data['atLoad'])
        self.assertFalse(data['afterOpen'])
        self.assertTrue(data['onIntro'])
        self.assertFalse(data['introGone'])
        self.assertTrue(data['onDialog'])
        self.assertFalse(data['dialogGone'])
        self.assertTrue(data['onBoot'])
        self.assertFalse(data['bootGone'])
        self.assertEqual(data['place'], 'panel-log')
        self.assertTrue(data['afterH2'])
        self.assertEqual(data['labels'], ['ちかく係', 'きろく係', 'やすみ係'])
        self.assertEqual(len(data['texts']), 3)
        self.assertIn('西尾城跡', data['texts'][0])
        self.assertIn('吉良', data['texts'][1])
        self.assertTrue(data['texts'][2])
        self.assertNotEqual(data['texts'][0], data['texts'][1])
        self.assertEqual(data['pressed'], ['false', 'false', 'true'])
        self.assertTrue(data['stateSame'])
        self.assertEqual(data['points'], 12)
        self.assertTrue(data['storageSame'])
        self.assertEqual(data['keys'], ['nsg_state', 'nsg_state_city', 'nsg_state_demo', 'nsg_state_demo_city'])
        panel = data['panel']
        self.assertGreaterEqual(panel['left'], -0.5)
        self.assertLessEqual(panel['right'], 320.5)
        self.assertLess(panel['bottom'], 568)
        for rect in data['rects']:
            self.assertGreaterEqual(rect['h'], 44)
            self.assertGreater(rect['w'], 40)
            self.assertGreaterEqual(rect['top'], panel['top'] - 0.5)
            self.assertLessEqual(rect['bottom'], panel['bottom'] + 0.5)
            self.assertGreaterEqual(rect['left'], panel['left'] - 0.5)
            self.assertLessEqual(rect['right'], panel['right'] + 0.5)
            self.assertGreaterEqual(rect['top'], 0)
            self.assertLessEqual(rect['bottom'], 568)
        self.assertFalse(data['note']['hidden'])
        self.assertGreater(data['note']['h'], 0)
        self.assertLessEqual(data['note']['bottom'], panel['bottom'] + 0.5)
        self.assertTrue(data['reduced']['reduced'])
        self.assertEqual(data['reduced']['anim'], 'none')
        self.assertEqual(data['reduced']['text'], data['texts'][2])
        self.assertGreater(data['reduced']['h'], 0)


if __name__ == '__main__':
    unittest.main()
