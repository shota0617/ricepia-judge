"""お米の めくばせ。止まって 約 3 秒で 近くの まだ 行っていない 名所を 見る。カメラは 使わない。"""
import json
import os
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JS = ROOT / 'nishio-go' / 'ai-mekubase.js'
HTML = ROOT / 'nishio-go.html'
NODE_PATH = os.environ.get('MEKUBASE_NODE_PATH', '/tmp/pw-mekubase/node_modules')
CHROME = os.environ.get('CHROME') or os.environ.get('CHROMIUM') or '/usr/bin/google-chrome'
AI_TAIL = [
    'ai-narabe', 'ai-mekubase', 'ai-sakimawari', 'ai-kotoba', 'ai-kotoba-btn',
    'ai-kangaeru', 'ai-aizuchi', 'ai-sanpocho', 'ai-kirehashi', 'ai-otetsudai', 'ai-shiori',
]

LOGIC = r"""
global.window = global;
require(process.argv[1]);
const M = window.NISHIO_AI_MEKUBASE;
const assert = require('assert');
const me = { lat: 34.866111, lng: 137.0475 };
const spots = M.fromSpots([
  { id: 'old', name: '行った城', lat: 34.8662, lng: 137.0476 },
  { id: 'shop', name: 'お店', lat: 34.86612, lng: 137.04752, shop: true },
  { id: 'konoe', name: '旧近衛邸', lat: 34.866653, lng: 137.048111 },
  { id: 'far', name: '遠い島', lat: 35.5, lng: 138.2 },
]);
assert.strictEqual(spots.some(s => s.name === 'お店'), false);
const vis = { 'f-old': true };
assert.strictEqual(M.seen(spots.find(s => s.id === 'old'), vis), true);
let d = M.decide({ now: 2999, idleSince: 0, me, spots, visited: vis, started: true });
assert.strictEqual(d.show, false);
d = M.decide({ now: 3000, idleSince: 0, me, spots, visited: vis, started: true });
assert.strictEqual(d.show, true);
assert.strictEqual(d.spot.name, '旧近衛邸');
assert.strictEqual(M.decide({ now: 9000, idleSince: 0, me, spots, visited: vis, blocked: true }).show, false);
assert.strictEqual(M.decide({ now: 9000, idleSince: 0, me, spots, visited: vis, moving: true }).show, false);
assert.strictEqual(M.decide({ now: 9000, idleSince: 0, me, spots, visited: vis, started: false }).show, false);
const east = { lat: 35, lng: 137.01 }, here = { lat: 35, lng: 137 };
assert.strictEqual(M.arrow(here, east), '→');
const g = M.glance(here, east);
assert.ok(g.x > 2 && Math.abs(g.y) < 0.2);
const north = M.glance(here, { lat: 35.01, lng: 137 });
assert.ok(north.y < -2 && Math.abs(north.x) < 0.2);
assert.strictEqual(M.arrow(here, { lat: 35.01, lng: 137 }), '↑');
assert.strictEqual(M.shortName('西尾市歴史公園（西尾城跡）'), '西尾市歴史公園');
const long = M.shortName('とてもながい名所のなまえです');
assert.ok(long.length <= 12 && long.endsWith('…'));
const lms = M.fromLandmarks([[34.8662, 137.0476, 'library', 'としょかん']]);
const onlyFar = M.fromSpots([{ id: 'far', name: '遠い島', lat: 35.5, lng: 138.2 }]);
assert.strictEqual(M.pick(me, onlyFar, lms, {}).name, 'としょかん');
const nearSpot = M.fromSpots([{ id: 'konoe', name: '旧近衛邸', lat: 34.866653, lng: 137.048111 }]);
assert.strictEqual(M.pick(me, nearSpot, lms, {}).src, 'spot');
const clamped = M.place(
  { left: 10, top: 520, right: 40, bottom: 560 },
  { w: 160, h: 44 },
  { left: 8, top: 60, right: 312, bottom: 500 }
);
assert.ok(clamped.top >= 60 && clamped.top + 44 <= 500);
assert.ok(clamped.left >= 8 && clamped.left + 160 <= 312);
assert.strictEqual(M.STILL_MS, 3000);
console.log('logic ok');
"""

BROWSER = r"""
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const root = process.argv[1];
const chrome = process.argv[2];
const html = `<!doctype html><html><head><meta charset="utf-8">
<style>
  html,body{margin:0;width:320px;height:568px}
  header.bar{position:fixed;top:0;left:0;right:0;height:52px;background:#264}
  nav.tabs{position:fixed;left:0;right:0;bottom:0;height:58px;background:#fff}
  #pxView{position:fixed;top:52px;left:0;right:0;bottom:58px}
  #pxCanvas{width:100%;height:100%;display:block}
  .panel{position:fixed;inset:52px 0 58px 0;background:#eee}
</style></head><body>
<header class="bar"></header>
<div id="bootCover" class="off"></div>
<div id="intro" hidden></div>
<section id="pxView"><canvas id="pxCanvas" width="320" height="458"></canvas></section>
<section class="panel" id="panel-log" hidden></section>
<div id="nazoWin" hidden role="dialog"></div>
<div id="pxInfo" hidden></div>
<nav class="tabs"></nav>
<script src="/ai-mekubase.js"></script>
</body></html>`;
(async () => {
  const browser = await chromium.launch({
    executablePath: chrome, headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
  });
  const errors = [];
  try {
    const context = await browser.newContext({ viewport: { width: 320, height: 568 }, hasTouch: true });
    const page = await context.newPage();
    page.on('pageerror', e => errors.push(String(e)));
    await page.addInitScript(() => {
      window.__fetches = [];
      window.__media = 0;
      window.__guided = false;
      const ask = () => { window.__media++; return Promise.reject(new Error('no')); };
      navigator.mediaDevices = { getUserMedia: ask, enumerateDevices: ask };
      navigator.getUserMedia = ask;
      window.fetch = (url) => { window.__fetches.push(String(url)); return Promise.reject(new Error('no fetch')); };
      const raw = '{"v":1,"points":7,"visits":{"f-old":{"n":1}},"guide":{"id":"keep"}}';
      localStorage.setItem('nsg_state', raw);
      localStorage.setItem('nsg_state_demo', raw);
      window.__snap = { state: localStorage.getItem('nsg_state'), demo: localStorage.getItem('nsg_state_demo') };
      const sets = [];
      const orig = localStorage.setItem.bind(localStorage);
      localStorage.setItem = (k, v) => { sets.push(String(k)); return orig(k, v); };
      window.__sets = sets;
      window.nishioGo = {
        started: true,
        me: { lat: 34.866111, lng: 137.0475 },
        spots: [
          { id: 'f-old', name: '行った城', lat: 34.8662, lng: 137.0476 },
          { id: 'f-shop', name: 'お店', lat: 34.86612, lng: 137.04752, shop: true },
          { id: 'f-konoe', name: '旧近衛邸', lat: 34.866653, lng: 137.048111 },
          { id: 'f-far', name: '遠い島', lat: 35.5, lng: 138.2 }
        ],
        state: { v: 1, points: 7, visits: { 'f-old': { n: 1 } }, guide: { id: 'keep' } },
        setGuide: () => { window.__guided = true; window.nishioGo.state.guide = { id: 'changed' }; window.nishioGo.state.points = 0; }
      };
      window.nishioPixel = { maze: { roll: { idle: 0, vx: 0, vy: 0, kind: 'stop', x: 10, y: 10 }, riceBox: [120, 180, 180, 240] } };
    });
    await page.route('**/*', route => {
      const u = route.request().url();
      if (u.includes('ai-mekubase.js')) {
        return route.fulfill({ contentType: 'text/javascript; charset=utf-8', body: fs.readFileSync(path.join(root, 'nishio-go/ai-mekubase.js')) });
      }
      return route.fulfill({ contentType: 'text/html; charset=utf-8', body: html });
    });
    await page.goto('http://mekubase.test/index.html', { waitUntil: 'load' });
    const early = await page.evaluate(() => document.getElementById('aiMekubase').hidden);
    if (!early) throw new Error('札が すぐ 出た');
    await page.waitForTimeout(1100);
    const mid = await page.evaluate(() => document.getElementById('aiMekubase').hidden);
    if (!mid) throw new Error('1秒で 札が 出た');
    await page.waitForTimeout(2500);
    const shown = await page.evaluate(() => {
      const wrap = document.getElementById('aiMekubase');
      const btn = wrap.querySelector('button');
      const r = btn.getBoundingClientRect();
      const tabs = document.querySelector('nav.tabs').getBoundingClientRect();
      const bar = document.querySelector('header.bar').getBoundingClientRect();
      return {
        hidden: wrap.hidden,
        text: btn.textContent,
        id: btn.getAttribute('data-id'),
        live: document.querySelectorAll('#aiMekubase [aria-live], #aiMekubase[aria-live]').length,
        dialog: wrap.getAttribute('role'),
        h: btn.offsetHeight,
        box: { top: r.top, bottom: r.bottom, left: r.left, right: r.right, height: r.height, iw: innerWidth, ih: innerHeight, style: wrap.style.cssText },
        tabsTop: tabs.top, barBottom: bar.bottom,
        fetches: window.__fetches.slice(),
        media: window.__media,
        sets: window.__sets.slice(),
        state: localStorage.getItem('nsg_state'),
        demo: localStorage.getItem('nsg_state_demo'),
        guided: window.__guided,
        points: window.nishioGo.state.points,
        guide: window.nishioGo.state.guide.id
      };
    });
    if (shown.hidden) throw new Error('3秒後も 札が 出ない');
    if (!shown.text.includes('旧近衛邸')) throw new Error('名前が ちがう ' + shown.text);
    if (shown.text.includes('お店') || shown.text.includes('行った') || shown.text.includes('遠い')) throw new Error('違う 名所 ' + shown.text);
    if (shown.id !== 'f-konoe') throw new Error('id ' + shown.id);
    if (shown.live !== 0) throw new Error('aria-live が ある');
    if (shown.dialog) throw new Error('dialog に した');
    if (shown.h < 44 || shown.box.height < 44) throw new Error('ボタンが 44px 未満 ' + shown.h);
    if (shown.box.top < shown.barBottom - 1) throw new Error('ヘッダに かぶった');
    if (shown.box.bottom > shown.tabsTop + 1) throw new Error('タブに かぶった');
    if (shown.box.left < 0 || shown.box.right > 320 || shown.box.bottom > 568) throw new Error('画面の 外 ' + JSON.stringify(shown.box));
    if (shown.fetches.length) throw new Error('通信した ' + shown.fetches.join(','));
    if (shown.media) throw new Error('カメラを 聞いた');
    if (shown.sets.length) throw new Error('保存した ' + shown.sets.join(','));
    if (shown.guided || shown.points !== 7 || shown.guide !== 'keep') throw new Error('行き先か ポイントが 変わった');
    const snap = await page.evaluate(() => window.__snap);
    if (shown.state !== snap.state || shown.demo !== snap.demo) throw new Error('nsg_state が 変わった');
    await page.click('#aiMekubase button');
    const afterClick = await page.evaluate(() => ({
      look: document.querySelector('#aiMekubase button').getAttribute('data-look'),
      guided: window.__guided,
      points: window.nishioGo.state.points,
      guide: window.nishioGo.state.guide.id,
      state: localStorage.getItem('nsg_state'),
      sets: window.__sets.slice()
    }));
    if (afterClick.look !== '1') throw new Error('押した しるしが ない');
    if (afterClick.guided || afterClick.points !== 7 || afterClick.guide !== 'keep') throw new Error('押すと 行き先が 変わった');
    if (afterClick.state !== snap.state || afterClick.sets.length) throw new Error('押すと 保存が 変わった');
    await page.evaluate(() => {
      window.nishioGo.me = { lat: 34.90, lng: 137.10 };
      window.nishioPixel.maze.roll = { idle: 0, vx: 1.2, vy: 0, kind: 'tumble', x: 12, y: 10 };
    });
    await page.waitForTimeout(500);
    const moved = await page.evaluate(() => document.getElementById('aiMekubase').hidden);
    if (!moved) throw new Error('動いても 札が 残った');
    await page.evaluate(() => {
      window.nishioGo.me = { lat: 34.866111, lng: 137.0475 };
      window.nishioPixel.maze.roll = { idle: 0, vx: 0, vy: 0, kind: 'stop', x: 10, y: 10 };
      document.getElementById('panel-log').hidden = false;
      window.NISHIO_AI_MEKUBASE.tick(Date.now() + 20000);
    });
    const panel = await page.evaluate(() => document.getElementById('aiMekubase').hidden);
    if (!panel) throw new Error('きろくを 開いても 札が 出た');
    await page.evaluate(() => {
      document.getElementById('panel-log').hidden = true;
      document.getElementById('nazoWin').hidden = false;
      window.NISHIO_AI_MEKUBASE.tick(Date.now() + 40000);
    });
    const nazo = await page.evaluate(() => document.getElementById('aiMekubase').hidden);
    if (!nazo) throw new Error('なぞとき一覧の あいだ で 出た');
    await page.evaluate(() => {
      document.getElementById('nazoWin').hidden = true;
      document.getElementById('intro').hidden = false;
      window.NISHIO_AI_MEKUBASE.tick(Date.now() + 60000);
    });
    const intro = await page.evaluate(() => document.getElementById('aiMekubase').hidden);
    if (!intro) throw new Error('はじめの 画面に 出た');
    await page.evaluate(() => {
      document.getElementById('intro').hidden = true;
      window.nishioPixel.maze.riceBox = [8, 430, 48, 456];
      window.NISHIO_AI_MEKUBASE.tick(Date.now() + 90000);
    });
    const low = await page.evaluate(() => {
      const btn = document.querySelector('#aiMekubase button');
      const r = btn.getBoundingClientRect();
      const tabs = document.querySelector('nav.tabs').getBoundingClientRect();
      return { hidden: document.getElementById('aiMekubase').hidden, top: r.top, bottom: r.bottom, left: r.left, right: r.right, h: r.height, tabsTop: tabs.top };
    });
    if (low.hidden) throw new Error('下の ほうで 札が 出ない');
    if (low.h < 44 || low.bottom > low.tabsTop + 1 || low.top < 52 || low.left < 0 || low.right > 320) throw new Error('下端が 切れた ' + JSON.stringify(low));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const calm = await page.evaluate(() => {
      window.NISHIO_AI_MEKUBASE.tick(Date.now() + 120000);
      const eyes = document.querySelector('#aiMekubase .eyes');
      const cs = getComputedStyle(eyes);
      return { transform: cs.transform, transition: cs.transitionDuration, animation: cs.animationName };
    });
    if (calm.transform !== 'none') throw new Error('動きを 減らす 設定でも 目が 動く ' + calm.transform);
    const broken = await page.evaluate(() => {
      const orig = Object.getOwnPropertyDescriptor(Storage.prototype, 'getItem');
      Storage.prototype.getItem = function () { throw new Error('broken storage'); };
      let threw = false;
      try { window.NISHIO_AI_MEKUBASE.tick(Date.now() + 130000); } catch (e) { threw = true; }
      if (orig) Object.defineProperty(Storage.prototype, 'getItem', orig);
      return { threw, sets: window.__sets.slice(), state: null };
    });
    if (broken.threw) throw new Error('保存が こわれると 止まった');
    if (errors.length) throw new Error('pageerror ' + errors.join('\n'));
    console.log(JSON.stringify({ ok: true, text: shown.text }));
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e && e.stack || e); process.exit(1); });
"""


class MekubaseTests(unittest.TestCase):
    def test_source_rules(self):
        src = JS.read_text(encoding='utf-8')
        html = HTML.read_text(encoding='utf-8')
        names = []
        import re
        m = re.search(r'var files = \[([\s\S]*?)\];', html)
        self.assertTrue(m)
        names = re.findall(r'"([a-z0-9-]+)"', m.group(1))
        self.assertEqual(names[names.index('gotouchi-cards') + 1:], AI_TAIL)
        self.assertLess(names.index('gotouchi-cards'), names.index('ai-mekubase'))
        for banned in ('getUserMedia', 'mediaDevices', 'setItem', 'removeItem', 'setGuide', 'decideGuide', 'aria-live', 'https://', 'http://', '最高', '一番', '日本一', '任天堂', 'カービィ'):
            self.assertNotIn(banned, src, banned)
        self.assertIn('prefers-reduced-motion', src)
        self.assertIn('min-height:44px', src)
        self.assertIn('nishio-go/spots.json', src)
        self.assertIn('nishio-go/landmarks.json', src)
        self.assertIn('STILL_MS = 3000', src)
        subprocess.run(['node', '--check', str(JS)], check=True)

    @unittest.skipUnless(shutil.which('node'), 'node がない')
    def test_logic(self):
        r = subprocess.run(['node', '-e', LOGIC, str(JS)], capture_output=True, text=True, timeout=30)
        self.assertEqual(r.returncode, 0, r.stderr or r.stdout)
        self.assertIn('logic ok', r.stdout)

    @unittest.skipUnless(shutil.which('node'), 'node がない')
    def test_browser(self):
        self.assertTrue(Path(CHROME).exists(), 'Chrome が ない: ' + CHROME)
        pw = Path(NODE_PATH) / 'playwright'
        self.assertTrue(pw.exists(), 'playwright が ない: ' + str(pw))
        env = os.environ.copy()
        env['NODE_PATH'] = NODE_PATH
        r = subprocess.run(['node', '-e', BROWSER, str(ROOT), CHROME], capture_output=True, text=True, timeout=60, env=env)
        self.assertEqual(r.returncode, 0, r.stderr or r.stdout)
        self.assertIn('"ok":true', r.stdout)


if __name__ == '__main__':
    unittest.main()
