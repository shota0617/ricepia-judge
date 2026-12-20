"""さきまわりの ひとこと（nishio-go/ai-sakimawari.js）。

1回の遊びで1回、見る／あとで、あとでは同じ名所をその日は出さない、
行き先・ポイント・nsg_state を変えない、おかえりと休憩カードに重ならない、
320×568 でボタンが切れないことを確かめる。
"""
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
SRC = (ROOT / "nishio-go" / "ai-sakimawari.js").read_text(encoding="utf-8")
PREV_LAZY = [
    "komebanashi", "michikusa", "otomo", "nimotsu", "yume", "deai", "kobore", "otedama", "kasa", "meguri",
    "tsun", "kage", "nedoko", "yuami", "horidashi", "chasetsu", "shimatabi", "isshiki", "chochinyoru", "hazusanpo",
    "kawabe", "tombolo", "mangekyo", "youkoso", "shirushi", "monosashi", "okaeri", "furusato", "jokamachi",
    "chatsumi", "tsutsumi", "kiri", "shopmap", "shomai", "idlecard",
    "movie", "dots", "photodots", "dotlike", "godot-field", "gotouchi-cards",
]
# 10機能を 同時に 読む。前の 並びは そのまま、うしろに この 順で 足す。
AI_TAIL = [
    "ai-narabe", "ai-mekubase", "ai-sakimawari", "ai-kotoba", "ai-kotoba-btn",
    "ai-kangaeru", "ai-aizuchi", "ai-sanpocho", "ai-kirehashi", "ai-otetsudai", "ai-shiori",
]


def lazy_names():
    m = re.search(r"var files = \[([^\]]*)\]", HTML)
    return re.findall(r'"([\w-]+)"', m.group(1))


LOGIC_JS = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const src = fs.readFileSync(process.argv[1], 'utf8');
const bag = { nsg_state: '{"points":3,"visits":{"f-old":{"n":1}},"guide":{"id":"f-guide"}}' };
const sets = [];
const sandbox = {
  console, Date, Math, JSON, isFinite, Number, String, Object, Array, Promise,
  localStorage: {
    getItem(k) {
      if (k === 'boom') throw new Error('get');
      return Object.prototype.hasOwnProperty.call(bag, k) ? bag[k] : null;
    },
    setItem(k, v) {
      sets.push(k);
      if (k !== 'nsg_ai_sakimawari') throw new Error('forbidden write ' + k);
      bag[k] = String(v);
    }
  }
};
sandbox.globalThis = sandbox;
vm.runInNewContext(src, sandbox, { filename: 'ai-sakimawari.js' });
const api = sandbox.nsgAiSakimawari;
assert.equal(api.KEY, 'nsg_ai_sakimawari');
assert.equal(api.IDLE_MS, 8000);
assert.ok(api.QUIET_MS >= 5500);
assert.equal(api.dayKey(Date.UTC(2026, 11, 19, 15, 0, 0)), '2026-12-20');
assert.equal(api.dayKey(Date.UTC(2026, 11, 19, 14, 59, 59)), '2026-12-19');
const stateBefore = bag.nsg_state;
const spots = api.fromSpots([
  { id: 'f-shop', name: 'らいすぴあ', lat: 34.866, lng: 137.047, shop: true, featured: true, desc: '店' },
  { id: 'f-guide', name: '案内の 所', lat: 34.8662, lng: 137.0476, featured: true, desc: 'いまの 行き先' },
  { id: 'f-old', name: '行った 所', lat: 34.866, lng: 137.048, featured: true, desc: 'もう 行った' },
  { id: 'f-castle', name: '西尾城跡', lat: 34.867, lng: 137.049, featured: true, desc: '城の あと' },
  { id: 'f-island', name: '佐久島', lat: 34.72, lng: 137.02, featured: true, desc: '島' },
  { id: 'plain', name: 'ふつう', lat: 34.866, lng: 137.047, featured: false, desc: '対象 外' }
], true);
assert.equal(JSON.stringify(spots.map(s => s.id)), JSON.stringify(['f-guide', 'f-old', 'f-castle', 'f-island']));
const me = { lat: 34.8661, lng: 137.0475 };
const visited = { 'f-old': { n: 1 } };
const first = api.pick(spots, { me, visited, guideId: 'f-guide', later: [] });
assert.equal(first.id, 'f-castle');
assert.equal(api.line(first.name), '🍚 つぎは 西尾城跡 を 見に行く？');
assert.equal(api.shortName('近藤米穀店 本店（米津町）'), '近藤米穀店 本店');
const held = api.pick(spots, { me, visited, guideId: 'f-guide', later: ['nishio-castle', 'castle'] });
assert.equal(held.id, 'f-island');
assert.equal(api.pick(spots, { me, visited, guideId: 'f-guide', later: ['castle', 'island'] }), null);
assert.equal(api.pick([], {}), null);
const empty = api.emptySave();
assert.deepEqual(api.parseSave(null), empty);
assert.deepEqual(api.parseSave('{'), empty);
assert.deepEqual(api.parseSave('{"v":2,"lastDay":"2026-12-20","later":["castle"]}'), empty);
const parsed = api.parseSave('{"v":1,"lastDay":"2026-02-31","later":["nope no","castle","castle","f-island"]}');
assert.equal(parsed.lastDay, '');
assert.equal(JSON.stringify(parsed.later), JSON.stringify(['castle', 'island']));
assert.equal(JSON.stringify(api.heldIds(parsed, '2026-12-20')), '[]');
let save = api.pushLater(empty, 'f-castle', '2026-12-20');
assert.equal(JSON.stringify(save.later), JSON.stringify(['castle']));
assert.equal(save.lastDay, '2026-12-20');
assert.equal(JSON.stringify(empty.later), '[]');
assert.equal(JSON.stringify(api.heldIds(save, '2026-12-20')), JSON.stringify(['castle']));
assert.equal(JSON.stringify(api.heldIds(save, '2026-12-21')), '[]');
const next = api.pushLater(save, 'f-island', '2026-12-21');
assert.equal(JSON.stringify(next.later), JSON.stringify(['island']));
assert.equal(api.decide({ offered: false, spot: first, logOpen: true, hardBlocked: false, mapBlocked: true, idleMs: 0, quietMs: 0 }).where, 'log');
assert.equal(api.decide({ offered: false, spot: first, logOpen: false, hardBlocked: false, mapBlocked: false, idleMs: 7999, quietMs: 9000 }).show, false);
assert.equal(api.decide({ offered: false, spot: first, logOpen: false, hardBlocked: false, mapBlocked: false, idleMs: 8000, quietMs: 6000 }).where, 'map');
assert.equal(api.decide({ offered: false, spot: first, logOpen: false, hardBlocked: true, mapBlocked: false, idleMs: 9000, quietMs: 9000 }).show, false);
assert.equal(api.decide({ offered: true, spot: first, logOpen: true, hardBlocked: false, mapBlocked: false, idleMs: 9000, quietMs: 9000 }).show, false);
assert.equal(api.decide({ offered: false, spot: null, logOpen: true }).show, false);
assert.equal(api.writeSave(save), true);
assert.equal(bag.nsg_state, stateBefore);
assert.deepEqual(sets, ['nsg_ai_sakimawari']);
const stored = JSON.parse(bag.nsg_ai_sakimawari);
assert.deepEqual(Object.keys(stored).sort(), ['lastDay', 'later', 'v']);
assert.equal(stored.v, 1);
assert.deepEqual(stored.later, ['castle']);
const again = api.readSave();
assert.equal(JSON.stringify(again.later), JSON.stringify(['castle']));
sandbox.localStorage = { getItem() { throw new Error('broken'); }, setItem() { throw new Error('broken'); } };
assert.deepEqual(api.readSave(), api.emptySave());
assert.equal(api.writeSave(save), false);
assert.equal(bag.nsg_state, stateBefore);
console.log(JSON.stringify({ ok: true, first: first.id, later: stored.later }));
"""

PLAY_JS = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright-core');
const root = process.argv[1];
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="/nishio-go/style.css">
<style>#tapDemo{position:fixed;left:40px;top:180px;width:60px;height:40px;z-index:40}</style>
</head><body>
<header class="bar"></header>
<main id="map">地図</main>
<div class="px-zoom" id="pxZoom"></div>
<div id="tapDemo" hidden>手本</div>
<div id="intro" hidden>はじまり</div>
<section class="sheet" id="sheet"><p>した</p></section>
<nav class="tabs" aria-label="メニュー">
  <button type="button" data-tab="map">マップ</button>
  <button type="button" data-tab="log">きろく</button>
</nav>
<section class="panel" id="panel-log" hidden>
  <h2>きろく</h2>
  <div id="idleCard"><button type="button" class="btn" id="idleLike">♥ いいね</button></div>
</section>
<div class="px-info" id="pxInfo" hidden><div class="dq"><div id="pxInfoBody"></div></div></div>
<script>
window.__touch = { setGuide: 0, checkin: 0, focus: 0 };
window.__state = { points: 3, visits: { 'f-old': { n: 1 } }, guide: { id: 'f-guide' } };
window.nishioGo = {
  spots: [
    { id: 'f-shop', name: 'らいすぴあ', lat: 34.8661, lng: 137.0475, shop: true, featured: true, desc: '店' },
    { id: 'f-guide', name: '案内の 所', lat: 34.8662, lng: 137.0476, featured: true, desc: 'いまの 行き先' },
    { id: 'f-old', name: '行った 所', lat: 34.866, lng: 137.048, featured: true, desc: 'もう 行った' },
    { id: 'f-castle', name: '西尾城跡', lat: 34.867, lng: 137.049, featured: true, desc: '城の あと' },
    { id: 'f-island', name: '佐久島', lat: 34.72, lng: 137.02, featured: true, desc: '島' }
  ],
  get state() { return window.__state; },
  get me() { return { lat: 34.8661, lng: 137.0475 }; },
  popupHtml: function (s) {
    return '<div class="popup"><h4>' + s.name + '</h4><p>' + (s.desc || '') + '</p>'
      + '<button type="button" data-move="' + s.id + '">ここへ</button>'
      + '<button type="button" data-search="' + s.id + '">しらべる</button>'
      + '<a href="https://example.invalid/out">外</a></div>';
  },
  setGuide: function () { window.__touch.setGuide++; },
  checkin: function () { window.__touch.checkin++; },
  focusSpot: function () { window.__touch.focus++; }
};
document.querySelectorAll('.tabs button').forEach(function (b) {
  b.addEventListener('click', function () {
    document.getElementById('panel-log').hidden = b.getAttribute('data-tab') !== 'log';
  });
});
</script>
<script src="/nishio-go/ai-sakimawari.js"></script>
</body></html>`;
const STATE = '{"points":3,"visits":{"f-old":{"n":1}},"guide":{"id":"f-guide"}}';
const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u === '/nishio-go/ai-sakimawari.js') {
    res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
    fs.createReadStream(path.join(root, 'nishio-go/ai-sakimawari.js')).pipe(res);
    return;
  }
  if (u === '/nishio-go/style.css') {
    res.setHeader('Content-Type', 'text/css; charset=utf-8');
    fs.createReadStream(path.join(root, 'nishio-go/style.css')).pipe(res);
    return;
  }
  if (u === '/fixture.html') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(html);
    return;
  }
  res.statusCode = 404;
  res.end('no');
});
function hit(a, b) {
  if (!a || !b || a.width <= 0 || a.height <= 0 || b.width <= 0 || b.height <= 0) return false;
  return a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1;
}
(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || '/opt/google/chrome/chrome',
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });
  const errors = [];
  const external = [];
  try {
    async function open() {
      const context = await browser.newContext({
        viewport: { width: 320, height: 568 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 1
      });
      await context.addInitScript((state) => {
        localStorage.setItem('nsg_state', state);
        const orig = localStorage.setItem.bind(localStorage);
        window.__sets = [];
        localStorage.setItem = function (k, v) { window.__sets.push(String(k)); return orig(k, v); };
      }, STATE);
      const page = await context.newPage();
      await page.emulateMedia({ reducedMotion: 'reduce' });
      page.on('pageerror', (e) => errors.push(String(e)));
      page.on('request', (req) => {
        const u = req.url();
        if (!u.startsWith('http://127.0.0.1:' + port) && !u.startsWith('data:')) external.push(u);
      });
      await page.goto('http://127.0.0.1:' + port + '/fixture.html', { waitUntil: 'load' });
      await page.waitForFunction(() => window.nsgAiSakimawari && window.nsgAiSakimawari.poke);
      return { context, page };
    }
    async function box(page, sel) {
      return page.locator(sel).evaluate((el) => {
        const r = el.getBoundingClientRect();
        return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, width: r.width, height: r.height, vw: innerWidth, vh: innerHeight };
      });
    }
    const log = await open();
    const page = log.page;
    await page.evaluate(() => { document.getElementById('intro').hidden = false; });
    await page.evaluate((t) => window.nsgAiSakimawari.poke(t), Date.now() + 30000);
    assert.equal(await page.locator('#aiSakimawari').count(), 0);
    await page.evaluate(() => {
      document.getElementById('intro').hidden = true;
      document.getElementById('tapDemo').hidden = false;
    });
    await page.evaluate((t) => window.nsgAiSakimawari.poke(t), Date.now() + 40000);
    assert.equal(await page.locator('#aiSakimawari').count(), 0);
    await page.evaluate(() => {
      document.getElementById('tapDemo').hidden = true;
      document.getElementById('panel-log').hidden = false;
      window.__nsgOkaeriOn = true;
    });
    await page.evaluate((t) => window.nsgAiSakimawari.poke(t), Date.now() + 41000);
    assert.equal(await page.locator('#aiSakimawari').count(), 0, 'okaeri');
    await page.evaluate(() => { window.__nsgOkaeriOn = false; });
    await page.evaluate((t) => window.nsgAiSakimawari.poke(t), Date.now() + 42000);
    await page.waitForSelector('#aiSakimawari:not([hidden])');
    const placed = await page.evaluate(() => {
      const el = document.getElementById('aiSakimawari');
      const idle = document.getElementById('idleCard').getBoundingClientRect();
      const card = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return {
        parent: el.parentElement.id,
        afterH2: el.previousElementSibling && el.previousElementSibling.tagName === 'H2',
        inMap: document.getElementById('map').contains(el),
        text: document.getElementById('aiSakimawariText').textContent,
        pos: style.position,
        anim: style.animationName,
        trans: style.transitionDuration,
        live: document.querySelectorAll('[aria-live]').length,
        overlap: card.left < idle.right && card.right > idle.left && card.top < idle.bottom && card.bottom > idle.top,
        see: document.getElementById('aiSakimawariSee').textContent,
        later: document.getElementById('aiSakimawariLater').textContent
      };
    });
    assert.equal(placed.parent, 'panel-log');
    assert.equal(placed.afterH2, true);
    assert.equal(placed.inMap, false);
    assert.equal(placed.text, '🍚 つぎは 西尾城跡 を 見に行く？');
    assert.equal(placed.pos, 'static');
    assert.equal(placed.anim, 'none');
    assert.equal(placed.trans, '0s');
    assert.equal(placed.live, 0);
    assert.equal(placed.overlap, false);
    assert.equal(placed.see, '見る');
    assert.equal(placed.later, 'あとで');
    const panel = await page.locator('#panel-log').evaluate((el) => el.getBoundingClientRect());
    for (const sel of ['#aiSakimawariSee', '#aiSakimawariLater']) {
      const b = await box(page, sel);
      assert.ok(b.height >= 44, sel + ' ' + b.height);
      assert.ok(b.width >= 44, sel);
      assert.ok(b.top >= panel.top - 1 && b.bottom <= panel.bottom + 1, sel);
      assert.ok(b.left >= -1 && b.right <= b.vw + 1 && b.top >= -1 && b.bottom <= b.vh + 1, sel);
    }
    const snap = await page.evaluate(() => JSON.stringify(window.__state));
    await page.locator('#aiSakimawariSee').tap();
    const seen = await page.evaluate((state) => ({
      infoHidden: document.getElementById('pxInfo').hidden,
      html: document.getElementById('pxInfoBody').innerHTML,
      text: document.getElementById('pxInfoBody').textContent,
      cardHidden: document.getElementById('aiSakimawari').hidden,
      logHidden: document.getElementById('panel-log').hidden,
      state: JSON.stringify(window.__state),
      saveState: localStorage.getItem('nsg_state'),
      save: localStorage.getItem('nsg_ai_sakimawari'),
      sets: window.__sets.slice(),
      touch: window.__touch
    }), STATE);
    assert.equal(seen.infoHidden, false);
    assert.equal(seen.cardHidden, true);
    assert.equal(seen.logHidden, true);
    assert.equal((seen.html.match(/<button/g) || []).length, 0);
    assert.equal((seen.html.match(/<a /g) || []).length, 0);
    assert.equal(seen.html.includes('data-move'), false);
    assert.equal(seen.html.includes('data-search'), false);
    assert.ok(seen.text.includes('西尾城跡'));
    assert.ok(seen.text.includes('城の あと'));
    assert.equal(seen.state, snap);
    assert.equal(seen.saveState, STATE);
    assert.equal(seen.save, null);
    assert.deepEqual(seen.sets, []);
    assert.deepEqual(seen.touch, { setGuide: 0, checkin: 0, focus: 0 });
    await page.evaluate(() => { document.getElementById('pxInfo').hidden = true; document.getElementById('panel-log').hidden = false; });
    await page.evaluate((t) => window.nsgAiSakimawari.poke(t), Date.now() + 50000);
    assert.equal(await page.locator('#aiSakimawari').evaluate((el) => el.hidden), true);
    await log.context.close();

    const map = await open();
    const page2 = map.page;
    const t0 = Date.now();
    await page2.evaluate((t) => window.nsgAiSakimawari.poke(t), t0);
    assert.equal(await page2.locator('#aiSakimawari').count(), 0);
    await page2.evaluate((t) => window.nsgAiSakimawari.poke(t), t0 + 9000);
    await page2.waitForSelector('#aiSakimawari.is-map:not([hidden])');
    const flo = await page2.evaluate(() => {
      const el = document.getElementById('aiSakimawari');
      const card = el.getBoundingClientRect();
      const sheet = document.getElementById('sheet').getBoundingClientRect();
      const zoom = document.getElementById('pxZoom').getBoundingClientRect();
      function hit(a, b) {
        if (a.width <= 0 || b.width <= 0) return false;
        return a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1;
      }
      return {
        parent: el.parentElement === document.body,
        inMap: document.getElementById('map').contains(el),
        inLog: document.getElementById('panel-log').contains(el),
        text: document.getElementById('aiSakimawariText').textContent,
        pos: getComputedStyle(el).position,
        sheet: hit(card, sheet),
        zoom: hit(card, zoom),
        top: card.top, bottom: card.bottom, left: card.left, right: card.right,
        vw: innerWidth, vh: innerHeight
      };
    });
    assert.equal(flo.parent, true);
    assert.equal(flo.inMap, false);
    assert.equal(flo.inLog, false);
    assert.equal(flo.text, '🍚 つぎは 西尾城跡 を 見に行く？');
    assert.equal(flo.pos, 'fixed');
    assert.equal(flo.sheet, false);
    assert.equal(flo.zoom, false);
    assert.ok(flo.top >= -1 && flo.left >= -1 && flo.right <= flo.vw + 1 && flo.bottom <= flo.vh + 1);
    for (const sel of ['#aiSakimawariSee', '#aiSakimawariLater']) {
      const b = await box(page2, sel);
      assert.ok(b.height >= 44 && b.width >= 44, sel + ' ' + b.height + 'x' + b.width);
      assert.ok(b.bottom <= b.vh + 1 && b.right <= b.vw + 1, sel);
    }
    const before = await page2.evaluate(() => JSON.stringify(window.__state));
    await page2.locator('#aiSakimawariLater').tap();
    const later = await page2.evaluate((state) => ({
      hidden: document.getElementById('aiSakimawari').hidden,
      state: JSON.stringify(window.__state),
      saveState: localStorage.getItem('nsg_state'),
      save: localStorage.getItem('nsg_ai_sakimawari'),
      sets: window.__sets.slice(),
      touch: window.__touch,
      info: document.getElementById('pxInfo').hidden
    }), STATE);
    assert.equal(later.hidden, true);
    assert.equal(later.info, true);
    assert.equal(later.state, before);
    assert.equal(later.saveState, STATE);
    assert.deepEqual(later.sets, ['nsg_ai_sakimawari']);
    assert.deepEqual(later.touch, { setGuide: 0, checkin: 0, focus: 0 });
    const saved = JSON.parse(later.save);
    assert.equal(saved.v, 1);
    assert.deepEqual(saved.later, ['castle']);
    await page2.reload({ waitUntil: 'load' });
    await page2.waitForFunction(() => window.nsgAiSakimawari && window.nsgAiSakimawari.poke);
    await page2.evaluate(() => { document.getElementById('panel-log').hidden = false; });
    await page2.evaluate((t) => window.nsgAiSakimawari.poke(t), Date.now());
    await page2.waitForSelector('#aiSakimawari:not([hidden])');
    const again = await page2.evaluate((state) => ({
      text: document.getElementById('aiSakimawariText').textContent,
      saveState: localStorage.getItem('nsg_state'),
      points: window.__state.points,
      guide: window.__state.guide.id
    }), STATE);
    assert.equal(again.text, '🍚 つぎは 佐久島 を 見に行く？');
    assert.equal(again.saveState, STATE);
    assert.equal(again.points, 3);
    assert.equal(again.guide, 'f-guide');
    await map.context.close();
    assert.deepEqual(errors, []);
    assert.deepEqual(external, []);
    console.log(JSON.stringify({ ok: true, seen: '西尾城跡', later: '佐久島' }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
"""


class AiSakimawariTests(unittest.TestCase):
    def test_lazy_list_keeps_order_and_appends(self):
        names = lazy_names()
        self.assertEqual([n for n in names if n not in AI_TAIL], PREV_LAZY)
        self.assertEqual([n for n in names if n in AI_TAIL], AI_TAIL)
        self.assertEqual(names.count("ai-sakimawari"), 1)
        self.assertIn('var first = ["photodots", "gotouchi-cards"];', HTML)

    def test_source_is_offline_and_save_key_only(self):
        self.assertLess(len(SRC.encode("utf-8")), 20 * 1024)
        self.assertIn("見る", SRC)
        self.assertIn("あとで", SRC)
        self.assertIn("見に行く？", SRC)
        self.assertIn("nsg_ai_sakimawari", SRC)
        self.assertIn("prefers-reduced-motion", SRC)
        self.assertIn("nishio-go/spots.json", SRC)
        self.assertNotIn("nsg_state", SRC)
        self.assertNotIn("aria-live", SRC)
        self.assertNotIn("setGuide", SRC)
        self.assertNotIn("checkin", SRC)
        self.assertNotIn("focusSpot", SRC)
        self.assertNotIn("gainPoints", SRC)
        self.assertNotIn("XMLHttpRequest", SRC)
        self.assertNotIn("WebSocket", SRC)
        self.assertNotIn("sessionStorage", SRC)
        self.assertNotIn("geolocation", SRC)
        self.assertNotIn("getUserMedia", SRC)
        self.assertNotRegex(SRC, r"https?://")
        self.assertNotRegex(SRC, r"setItem\(\s*['\"]")
        for word in ("最高", "一番", "日本一", "世界一", "No.1", "任天堂", "カービィ", "カービー", "西尾市公式"):
            self.assertNotIn(word, SRC)
        subprocess.run(["node", "--check", str(ROOT / "nishio-go" / "ai-sakimawari.js")], check=True)

    def test_pick_later_and_other_keys(self):
        out = subprocess.run(
            ["node", "-e", LOGIC_JS, str(ROOT / "nishio-go" / "ai-sakimawari.js")],
            capture_output=True, text=True, check=False, timeout=20,
        )
        self.assertEqual(out.returncode, 0, out.stderr or out.stdout)
        got = json.loads(out.stdout)
        self.assertTrue(got["ok"])
        self.assertEqual(got["first"], "f-castle")
        self.assertEqual(got["later"], ["castle"])

    def test_layout_once_and_buttons_at_320x568(self):
        env = dict(**{k: v for k, v in __import__("os").environ.items()})
        env["NODE_PATH"] = "/tmp/pwtest/node_modules"
        env["CHROME_PATH"] = "/opt/google/chrome/chrome"
        out = subprocess.run(
            ["node", "-e", PLAY_JS, str(ROOT)],
            capture_output=True, text=True, check=False, timeout=90, env=env,
        )
        self.assertEqual(out.returncode, 0, out.stderr or out.stdout)
        got = json.loads(out.stdout)
        self.assertTrue(got["ok"])
        self.assertEqual(got["seen"], "西尾城跡")
        self.assertEqual(got["later"], "佐久島")


if __name__ == "__main__":
    unittest.main()
