"""ならべかえの「たしかめ算」（nishio-go/ai-narabe.js）。

きろくの末尾の札、日付で決まる順番あて、入れかえ、解いた記録、
nsg_state を書き換えないこと、320×568 でボタンが切れないことを確かめる。
"""
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
SRC = (ROOT / "nishio-go" / "ai-narabe.js").read_text(encoding="utf-8")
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
const bag = { nsg_state: '{"pts":7,"visits":{"a":1},"walkDay":"2026-12-20"}' };
const sets = [];
const sandbox = {
  console, Date, Math, JSON, isFinite, Number, String, Object, Array,
  localStorage: {
    getItem(k) {
      if (k === 'boom') throw new Error('get');
      return Object.prototype.hasOwnProperty.call(bag, k) ? bag[k] : null;
    },
    setItem(k, v) {
      sets.push(k);
      if (k !== 'nsg_ai_narabe') throw new Error('forbidden write ' + k);
      bag[k] = String(v);
    }
  }
};
sandbox.globalThis = sandbox;
vm.runInNewContext(src, sandbox, { filename: 'ai-narabe.js' });
const api = sandbox.nsgAiNarabe;
assert.equal(api.KEY, 'nsg_ai_narabe');
assert.equal(api.dayKey(Date.UTC(2026, 11, 19, 15, 0, 0)), '2026-12-20');
assert.equal(api.dayKey(Date.UTC(2026, 11, 19, 14, 59, 59)), '2026-12-19');
const stateBefore = bag.nsg_state;
const puzzles = api.puzzles();
assert.ok(puzzles.length >= 4);
const ids = new Set();
for (let d = 1; d <= 28; d++) {
  const day = '2026-12-' + String(d).padStart(2, '0');
  const p = api.puzzleFor(day);
  ids.add(p.id);
  assert.ok(p.items.length === 3 || p.items.length === 4, day);
  assert.equal(new Set(p.items).size, p.items.length, day);
  const a = api.orderFor(day);
  const b = api.orderFor(day);
  assert.equal(JSON.stringify(a), JSON.stringify(b), day);
  assert.equal(api.correct(a, p.items), false, day);
  assert.equal(api.correct(p.items, p.items), true);
  assert.deepEqual(api.puzzleFor(day).id, p.id);
}
assert.ok(ids.size >= 2, '日付で問題が分かれる');
const empty = api.emptySave();
assert.deepEqual(api.parseSave(null), empty);
assert.deepEqual(api.parseSave('{'), empty);
assert.deepEqual(api.parseSave('{"v":2,"days":["2026-12-20"],"solved":3}'), empty);
const parsed = api.parseSave('{"v":1,"days":["nope","2026-12-20","2026-12-20","2026-02-31"],"solved":-1}');
assert.equal(JSON.stringify(parsed.days), JSON.stringify(['2026-12-20']));
assert.equal(parsed.solved, 1);
assert.equal(api.parseSave('{"v":1,"days":["2026-12-01"],"solved":2.9}').solved, 2);
let save = api.markDay(empty, '2026-12-20');
assert.equal(save.solved, 1);
assert.equal(JSON.stringify(save.days), JSON.stringify(['2026-12-20']));
assert.equal(empty.solved, 0);
assert.equal(api.markDay(save, '2026-12-20').solved, 1);
assert.equal(api.markDay(save, '2026-12-21').solved, 2);
assert.equal(save.solved, 1);
const day = '2026-12-20';
const puzzle = api.puzzleFor(day);
let state = { day, puzzle, order: api.orderFor(day).slice(), pick: -1, done: false };
const snap = state.order.slice();
const peeked = api.applyTap(state, 0);
assert.equal(state.pick, -1);
assert.deepEqual(state.order, snap);
assert.equal(peeked.solvedNow, false);
assert.equal(peeked.state.pick, 0);
let solvedNow = 0;
const answer = puzzle.items.slice();
let guard = 0;
let wrongChecked = false;
while (!state.done && guard++ < 8) {
  const i = state.order.findIndex((x, k) => x !== answer[k]);
  const j = state.order.indexOf(answer[i]);
  if (!wrongChecked) {
    let wi = 0, wj = 1;
    const trial = api.swap(state.order, wi, wj);
    if (api.correct(trial, answer) || wi === i && wj === j) { wi = 0; wj = state.order.length - 1; }
    const trial2 = api.swap(state.order, wi, wj);
    if (!api.correct(trial2, answer)) {
      let mid = api.applyTap(state, wi);
      assert.equal(mid.solvedNow, false);
      mid = api.applyTap(mid.state, wj);
      assert.equal(mid.solvedNow, false);
      state = mid.state;
      assert.equal(bag.nsg_ai_narabe, undefined);
      wrongChecked = true;
      continue;
    }
  }
  let step = api.applyTap(state, i);
  assert.equal(step.solvedNow, false);
  step = api.applyTap(step.state, j);
  if (step.solvedNow) solvedNow += 1;
  state = step.state;
}
assert.equal(wrongChecked, true);
assert.equal(state.done, true);
assert.equal(solvedNow, 1);
assert.deepEqual(state.order, answer);
assert.equal(api.writeSave(api.markDay(api.readSave(), day)), true);
assert.equal(bag.nsg_state, stateBefore);
assert.deepEqual(sets, ['nsg_ai_narabe']);
const stored = JSON.parse(bag.nsg_ai_narabe);
assert.deepEqual(Object.keys(stored), ['v', 'days', 'solved']);
assert.equal(stored.v, 1);
assert.deepEqual(stored.days, ['2026-12-20']);
assert.equal(stored.solved, 1);
const again = api.readSave();
assert.equal(again.solved, 1);
assert.equal(api.markDay(again, day).solved, 1);
const thrown = {
  getItem() { throw new Error('broken'); },
  setItem() { throw new Error('broken'); }
};
sandbox.localStorage = thrown;
assert.deepEqual(api.readSave(), api.emptySave());
assert.equal(api.writeSave(api.markDay(api.emptySave(), day)), false);
assert.equal(bag.nsg_state, stateBefore);
console.log(JSON.stringify({ ok: true, puzzles: puzzles.length, days: ids.size, solved: stored.solved }));
"""

PLAY_JS = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');
const root = process.argv[1];
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="/nishio-go/style.css"></head><body>
<header class="bar"></header>
<main id="map">地図</main>
<nav class="tabs" aria-label="メニュー"><button type="button" data-tab="map">マップ</button></nav>
<div class="intro" id="intro"><p>はじまり</p></div>
<section class="panel" id="panel-log" hidden>
  <h2>きろく</h2>
  <div style="height:900px">まえの きろく</div>
  <div id="idleCard"></div>
</section>
<script src="/nishio-go/ai-narabe.js"></script>
</body></html>`;
const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u === '/nishio-go/ai-narabe.js') {
    res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
    fs.createReadStream(path.join(root, 'nishio-go/ai-narabe.js')).pipe(res);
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
const external = [];
const errors = [];
(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const launch = { args: ['--no-sandbox', '--disable-dev-shm-usage'] };
  const chrome = ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/opt/google/chrome/chrome'].find((p) => fs.existsSync(p));
  if (chrome) launch.executablePath = chrome;
  const browser = await chromium.launch(launch);
  try {
    const page = await browser.newPage({
      viewport: { width: 320, height: 568 },
      isMobile: true,
      hasTouch: true,
      reducedMotion: 'reduce',
      deviceScaleFactor: 1
    });
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('request', (req) => {
      const u = req.url();
      if (!u.startsWith('http://127.0.0.1:' + port) && !u.startsWith('data:')) external.push(u);
    });
    await page.goto('http://127.0.0.1:' + port + '/fixture.html', { waitUntil: 'load' });
    await page.waitForSelector('#aiNarabe', { state: 'attached' });
    const hidden = await page.evaluate(() => {
      const el = document.getElementById('aiNarabe');
      const map = document.getElementById('map');
      const r = el.getBoundingClientRect();
      return {
        inLog: el.parentElement.id === 'panel-log' && el === document.getElementById('panel-log').lastElementChild,
        inMap: map.contains(el),
        w: r.width,
        h: r.height,
        live: document.querySelectorAll('#aiNarabe [aria-live], #aiNarabeStyle').length
      };
    });
    assert.equal(hidden.inLog, true);
    assert.equal(hidden.inMap, false);
    assert.equal(hidden.w, 0);
    assert.equal(hidden.h, 0);
    const styleText = await page.locator('#aiNarabeStyle').textContent();
    assert.match(styleText, /prefers-reduced-motion:\s*reduce/);
    assert.equal((styleText.match(/aria-live/g) || []).length, 0);
    const STATE = '{"pts":7,"visits":{"a":1},"walkDay":"2026-12-20"}';
    await page.evaluate((state) => {
      localStorage.setItem('nsg_state', state);
      const orig = localStorage.setItem.bind(localStorage);
      window.__sets = [];
      localStorage.setItem = function (k, v) { window.__sets.push(k); return orig(k, v); };
    }, STATE);
    await page.evaluate(() => {
      document.getElementById('intro').hidden = true;
      document.getElementById('panel-log').hidden = false;
    });
    async function box(sel) {
      const h = page.locator(sel);
      await h.scrollIntoViewIfNeeded();
      return h.evaluate((el) => {
        const r = el.getBoundingClientRect();
        const p = document.getElementById('panel-log').getBoundingClientRect();
        const cs = getComputedStyle(el);
        return {
          top: r.top, bottom: r.bottom, left: r.left, right: r.right,
          height: r.height, width: r.width,
          panelTop: p.top, panelBottom: p.bottom, panelLeft: p.left, panelRight: p.right,
          position: getComputedStyle(document.getElementById('aiNarabe')).position,
          animation: cs.animationName, transition: cs.transitionDuration,
          vw: window.innerWidth, vh: window.innerHeight
        };
      });
    }
    function fit(b, name) {
      assert.ok(b.height >= 44, name + ' height ' + b.height);
      assert.ok(b.top >= b.panelTop - 1, name + ' top');
      assert.ok(b.bottom <= b.panelBottom + 1, name + ' bottom ' + b.bottom + ' panel ' + b.panelBottom);
      assert.ok(b.left >= -1 && b.right <= b.vw + 1, name + ' x');
      assert.ok(b.top >= -1 && b.bottom <= b.vh + 1, name + ' y');
      assert.notEqual(b.position, 'fixed');
      assert.notEqual(b.position, 'absolute');
      assert.equal(b.animation, 'none');
      assert.equal(b.transition, '0s');
    }
    fit(await box('#aiNarabeOpen'), 'open');
    await page.locator('#aiNarabeOpen').tap();
    await page.waitForSelector('#aiNarabePlay:not([hidden])');
    const tiles = page.locator('#aiNarabeTiles button');
    const n = await tiles.count();
    assert.ok(n === 3 || n === 4);
    for (let i = 0; i < n; i++) fit(await box('#aiNarabeTiles button >> nth=' + i), 'tile' + i);
    fit(await box('#aiNarabeClose'), 'close');
    const answer = await page.evaluate(() => window.nsgAiNarabe.puzzleFor(window.nsgAiNarabe.dayKey()).items);
    async function labels() { return tiles.allTextContents(); }
    async function tapIndex(i) {
      const b = tiles.nth(i);
      await b.scrollIntoViewIfNeeded();
      await b.tap();
    }
    let cur = await labels();
    let wi = 0;
    let wj = 1;
    const swapped = cur.slice();
    const t = swapped[wi]; swapped[wi] = swapped[wj]; swapped[wj] = t;
    if (swapped.join('|') === answer.join('|')) wj = cur.length - 1;
    await tapIndex(wi);
    const hint = await page.locator('#aiNarabeHint').textContent();
    assert.equal(hint, 'もう 1枚');
    assert.equal(await page.locator('#aiNarabeMsg').textContent(), '');
    await tapIndex(wj);
    assert.equal(await page.evaluate((state) => localStorage.getItem('nsg_state'), STATE), STATE);
    assert.equal(await page.evaluate(() => localStorage.getItem('nsg_ai_narabe')), null);
    let guard = 0;
    while ((await labels()).join('|') !== answer.join('|') && guard++ < 8) {
      cur = await labels();
      const i = cur.findIndex((x, k) => x !== answer[k]);
      const j = cur.indexOf(answer[i]);
      await tapIndex(i);
      await tapIndex(j);
    }
    assert.equal((await labels()).join('|'), answer.join('|'));
    assert.equal(await page.locator('#aiNarabeMsg').textContent(), 'たしかめた！');
    const after = await page.evaluate((state) => ({
      state: localStorage.getItem('nsg_state'),
      save: localStorage.getItem('nsg_ai_narabe'),
      sets: window.__sets.slice(),
      live: document.querySelectorAll('[aria-live]').length,
      inMap: document.getElementById('map').contains(document.getElementById('aiNarabe'))
    }), STATE);
    assert.equal(after.state, STATE);
    assert.equal(after.inMap, false);
    assert.equal(after.live, 0);
    assert.deepEqual(after.sets, ['nsg_ai_narabe', 'nsg_ai_narabe_run']);
    const saved = JSON.parse(after.save);
    const today = await page.evaluate(() => window.nsgAiNarabe.dayKey());
    assert.equal(saved.v, 1);
    assert.deepEqual(saved.days, [today]);
    assert.equal(saved.solved, 1);
    await page.reload({ waitUntil: 'load' });
    await page.waitForSelector('#aiNarabe', { state: 'attached' });
    await page.evaluate(() => { document.getElementById('intro').hidden = true; document.getElementById('panel-log').hidden = false; });
    assert.equal(await page.locator('#aiNarabeLead').textContent(), 'きょうは たしかめた');
    const raw = await page.evaluate((state) => localStorage.getItem('nsg_ai_narabe') + '\n' + localStorage.getItem('nsg_state'), STATE);
    await page.locator('#aiNarabeOpen').tap();
    assert.equal(await page.locator('#aiNarabeMsg').textContent(), 'たしかめた！');
    const raw2 = await page.evaluate((state) => localStorage.getItem('nsg_ai_narabe') + '\n' + localStorage.getItem('nsg_state'), STATE);
    assert.equal(raw2, raw);
    assert.equal(JSON.parse(raw2.split('\n')[0]).solved, 1);
    assert.equal(raw2.split('\n')[1], STATE);
    assert.deepEqual(errors, []);
    assert.deepEqual(external, []);
    console.log(JSON.stringify({ ok: true, tiles: n, today, solved: saved.solved }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
"""


class AiNarabeTests(unittest.TestCase):
    def test_lazy_list_keeps_order_and_appends(self):
        names = lazy_names()
        self.assertEqual([n for n in names if n not in AI_TAIL], PREV_LAZY)
        self.assertEqual([n for n in names if n in AI_TAIL], AI_TAIL)
        self.assertEqual(names.count("ai-narabe"), 1)
        self.assertIn('var first = ["photodots", "gotouchi-cards"];', HTML)

    def test_source_is_offline_and_save_key_only(self):
        self.assertLess(len(SRC.encode("utf-8")), 16 * 1024)
        self.assertIn("たしかめた！", SRC)
        self.assertIn("🔢 ならべかえ", SRC)
        self.assertIn("nsg_ai_narabe", SRC)
        self.assertIn("prefers-reduced-motion", SRC)
        self.assertNotIn("nsg_state", SRC)
        self.assertNotIn("aria-live", SRC)
        self.assertNotIn("fetch(", SRC)
        self.assertNotIn("XMLHttpRequest", SRC)
        self.assertNotIn("WebSocket", SRC)
        self.assertNotIn("sessionStorage", SRC)
        self.assertNotIn("indexedDB", SRC)
        self.assertNotIn("geolocation", SRC)
        self.assertNotIn("getUserMedia", SRC)
        self.assertNotRegex(SRC, r"https?:")
        self.assertNotRegex(SRC, r"setItem\(\s*['\"]")
        for word in ("最高", "一番", "日本一", "世界一", "No.1", "任天堂", "カービィ", "カービー"):
            self.assertNotIn(word, SRC)
        subprocess.run(["node", "--check", str(ROOT / "nishio-go" / "ai-narabe.js")], check=True)

    def test_order_save_and_other_keys(self):
        out = subprocess.run(
            ["node", "-e", LOGIC_JS, str(ROOT / "nishio-go" / "ai-narabe.js")],
            capture_output=True, text=True, check=False, timeout=20,
        )
        self.assertEqual(out.returncode, 0, out.stderr or out.stdout)
        got = json.loads(out.stdout)
        self.assertTrue(got["ok"])
        self.assertGreaterEqual(got["puzzles"], 4)
        self.assertGreaterEqual(got["days"], 2)
        self.assertEqual(got["solved"], 1)

    def test_layout_swap_and_reload_at_320x568(self):
        env = dict(**{k: v for k, v in __import__("os").environ.items()})
        env["NODE_PATH"] = "/tmp/pwtest/node_modules"
        out = subprocess.run(
            ["node", "-e", PLAY_JS, str(ROOT)],
            capture_output=True, text=True, check=False, timeout=90, env=env,
        )
        self.assertEqual(out.returncode, 0, out.stderr or out.stdout)
        got = json.loads(out.stdout)
        self.assertTrue(got["ok"])
        self.assertIn(got["tiles"], (3, 4))
        self.assertEqual(got["solved"], 1)


if __name__ == "__main__":
    unittest.main()
