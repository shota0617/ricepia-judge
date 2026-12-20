"""ことばの ボタン（nishio-go/ai-kotoba-btn.js）。

地図のすみの 💬 から、きろく・アルバム・せってい・いまの場所のまわりを、
画面に元からあるボタンの click() だけで開く。マイク・保存・外部通信は使わない。
"""
import os
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
SRC = (ROOT / "nishio-go" / "ai-kotoba-btn.js").read_text(encoding="utf-8")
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
BANNED = ["最高", "一番", "日本一", "世界一", "No.1", "任天堂", "カービィ", "Kirby", "Nintendo"]
NET = ["fetch(", "XMLHttpRequest", "WebSocket", "sendBeacon", "EventSource", "getUserMedia",
       "mediaDevices", "SpeechRecognition", "webkitSpeechRecognition", "MediaRecorder", "microphone"]


def lazy_names():
    m = re.search(r"var files = \[([^\]]*)\]", HTML)
    return re.findall(r'"([\w-]+)"', m.group(1))


class KotobaBtnTests(unittest.TestCase):
    def test_syntax_and_size(self):
        r = subprocess.run(["node", "--check", str(ROOT / "nishio-go" / "ai-kotoba-btn.js")], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stderr)
        # 戻る束の登録を足した。10KB の目安から 11KB まで。
        self.assertLess((ROOT / "nishio-go" / "ai-kotoba-btn.js").stat().st_size, 11 * 1024)

    def test_lazy_list_appends_without_reordering(self):
        names = lazy_names()
        self.assertEqual([n for n in names if n not in AI_TAIL], PREV_LAZY)
        self.assertEqual([n for n in names if n in AI_TAIL], AI_TAIL)
        self.assertEqual(names.count("ai-kotoba-btn"), 1)
        self.assertIn('var first = ["photodots", "gotouchi-cards"]', HTML)
        self.assertNotIn('src="nishio-go/ai-kotoba-btn.js"', HTML)
        self.assertNotIn("nsg_state", SRC)
        self.assertNotIn("localStorage", SRC)
        self.assertNotIn("sessionStorage", SRC)
        self.assertNotIn("aria-live", SRC)

    def test_actions_only_click_existing_buttons(self):
        for label, sel in (
            ("きろくを ひらく", ".tabs [data-tab=\"log\"]"),
            ("アルバムを ひらく", ".tabs [data-tab=\"album\"]"),
            ("せっていを ひらく", ".tabs [data-tab=\"settings\"]"),
            ("いまの 場所の まわり", "#locateBtn"),
        ):
            self.assertIn(label, SRC)
            self.assertIn(sel, SRC)
        self.assertIn(".click()", SRC.replace(" ", ""))
        self.assertNotIn("openTab", SRC)
        self.assertIn("prefers-reduced-motion:reduce", SRC.replace(" ", ""))
        self.assertIn("min-height:44px", SRC.replace(" ", ""))
        self.assertIn("近藤米穀店らいすぴあ制作・非公式", SRC)
        for word in BANNED + NET:
            self.assertNotIn(word, SRC, word)

    def test_browser_clicks_existing_buttons_and_fits(self):
        script = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { ({ chromium } = require('playwright-core')); }
const root = process.argv[1];
const candidates = [process.env.CHROMIUM_EXECUTABLE, process.env.CHROMIUM, '/opt/google/chrome/chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].filter(Boolean);
const executable = candidates.find((p) => fs.existsSync(p));
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8">
<style>
  :root { --bar-h: 52px; --tabs-h: 58px; --sheet-h: 72px; --safe-b: 0px; }
  * { box-sizing: border-box; }
  body { margin: 0; }
  header.bar { position: fixed; top: 0; left: 0; right: 0; height: var(--bar-h); }
  #pxView { position: fixed; top: var(--bar-h); left: 0; right: 0; bottom: calc(var(--tabs-h) + var(--safe-b)); }
  .nazo-fab { position: absolute; left: 8px; top: 8px; min-width: 44px; min-height: 44px; }
  .px-zoom { position: absolute; top: 10px; right: 10px; display: flex; flex-direction: column; gap: 6px; }
  .px-zoom button { width: 40px; height: 40px; }
  .px-pad { position: absolute; left: 12px; bottom: max(176px, calc(var(--sheet-h, 0px) + 48px)); }
  .px-pad button { width: 42px; height: 42px; }
  .sheet { position: fixed; left: 10px; right: 10px; bottom: calc(var(--tabs-h) + 10px); height: var(--sheet-h); }
  .tabs { position: fixed; left: 0; right: 0; bottom: 0; height: var(--tabs-h); }
  #pxInfo, #nazoWin { position: fixed; inset: 0; }
  [hidden] { display: none !important; }
</style></head><body class="px">
<header class="bar"></header>
<section id="pxView">
  <button type="button" class="nazo-fab" id="nazoFab">🔎 なぞ 0/4</button>
  <div class="px-zoom"><button type="button" id="pxWorld">図</button><button type="button">＋</button><button type="button">－</button></div>
  <div class="px-pad" id="pxPad"><button type="button" id="padBtn">歩</button></div>
  <div class="px-info" id="pxInfo" hidden><div class="dq">名所</div></div>
</section>
<nav class="tabs">
  <button type="button" data-tab="map" id="mapTab">マップ</button>
  <button type="button" data-tab="album" id="albumTab">アルバム</button>
  <button type="button" data-tab="log" id="logTab">きろく</button>
  <button type="button" data-tab="settings" id="settingsTab">せってい</button>
</nav>
<button type="button" id="locateBtn" style="position:fixed;right:12px;bottom:220px;width:48px;height:48px">現在地</button>
<section class="panel" id="panel-log" hidden></section>
<section class="panel" id="panel-settings" hidden></section>
<div id="nazoWin" hidden></div>
<div class="intro" id="intro" hidden></div>
<div id="reward"></div>
<div class="sheet" id="sheet"></div>
<script src="/nishio-go/ai-kotoba-btn.js"></script>
</body></html>`;
const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u === '/nishio-go/ai-kotoba-btn.js') {
    res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
    fs.createReadStream(path.join(root, 'nishio-go/ai-kotoba-btn.js')).pipe(res);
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
function overlap(a, b) {
  const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
  const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
  return w > 0.5 && h > 0.5;
}
(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const browser = await chromium.launch({
    headless: true,
    executablePath: executable || undefined,
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });
  const hits = { log: 0, album: 0, settings: 0, here: 0, fetch: 0, mic: 0, speech: 0 };
  try {
    const context = await browser.newContext({ viewport: { width: 320, height: 568 }, hasTouch: true, deviceScaleFactor: 1 });
    const page = await context.newPage();
    await page.addInitScript(() => {
      const bag = { nsg_state: '{"pts":4,"visits":{"x":1}}' };
      const mem = {
        getItem(k) { return Object.prototype.hasOwnProperty.call(bag, k) ? bag[k] : null; },
        setItem(k, v) { bag[k] = String(v); },
        removeItem(k) { delete bag[k]; },
        key(i) { return Object.keys(bag)[i] || null; },
        get length() { return Object.keys(bag).length; }
      };
      Object.defineProperty(window, 'localStorage', { configurable: true, get() { return mem; } });
      window.fetch = () => { window.__kotobaNet = (window.__kotobaNet || 0) + 1; return Promise.reject(new Error('offline')); };
      navigator.mediaDevices = { getUserMedia() { window.__kotobaMic = 1; return Promise.reject(new Error('mic')); } };
      window.SpeechRecognition = function () { window.__kotobaSpeech = 1; };
      window.webkitSpeechRecognition = window.SpeechRecognition;
    });
    const net = [];
    page.on('request', (req) => { if (!req.url().startsWith('http://127.0.0.1')) net.push(req.url()); });
    await page.goto('http://127.0.0.1:' + port + '/fixture.html', { waitUntil: 'load' });
    await page.waitForFunction(() => window.nsgAiKotobaBtn && document.getElementById('nsgAiKotoba'));
    await page.evaluate(() => {
      document.getElementById('logTab').addEventListener('click', () => { window.__hits.log += 1; document.getElementById('panel-log').hidden = false; });
      document.getElementById('albumTab').addEventListener('click', () => { window.__hits.album += 1; });
      document.getElementById('settingsTab').addEventListener('click', () => { window.__hits.settings += 1; document.getElementById('panel-settings').hidden = false; });
      document.getElementById('locateBtn').addEventListener('click', () => { window.__hits.here += 1; });
      window.__hits = { log: 0, album: 0, settings: 0, here: 0 };
    });
    const before = await page.evaluate(() => localStorage.getItem('nsg_state'));
    const closed = await page.evaluate(() => {
      const box = document.getElementById('nsgAiKotoba');
      const list = box.querySelector('.kb-list');
      return { boxHidden: box.hidden, listHidden: list.hidden, covered: window.nsgAiKotobaBtn.covered() };
    });
    assert.equal(closed.boxHidden, false);
    assert.equal(closed.listHidden, true);
    assert.equal(closed.covered, false);
    await page.click('#nsgAiKotoba .kb-fab');
    const fit = await page.evaluate(() => {
      const buttons = [...document.querySelectorAll('#nsgAiKotoba .kb-act, #nsgAiKotoba .kb-fab')];
      const rects = buttons.map((el) => {
        const r = el.getBoundingClientRect();
        return { t: el.textContent, top: r.top, left: r.left, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
      });
      const obstacles = ['#nazoFab', '.px-zoom', '#pxPad', '#sheet', '.tabs'].map((sel) => {
        const el = document.querySelector(sel);
        const r = el.getBoundingClientRect();
        return { sel, top: r.top, left: r.left, right: r.right, bottom: r.bottom };
      });
      return { rects, obstacles, iw: innerWidth, ih: innerHeight };
    });
    assert.equal(fit.iw, 320);
    assert.equal(fit.ih, 568);
    assert.ok(fit.rects.length >= 5);
    for (const r of fit.rects) {
      assert.ok(r.height >= 44, r.t + ' h ' + r.height);
      assert.ok(r.top >= -0.5 && r.left >= -0.5 && r.right <= fit.iw + 0.5 && r.bottom <= fit.ih + 0.5, JSON.stringify(r));
      assert.ok(r.bottom <= fit.ih - 58 + 0.5, 'tabs ' + JSON.stringify(r));
      for (const o of fit.obstacles) {
        const w = Math.min(r.right, o.right) - Math.max(r.left, o.left);
        const h = Math.min(r.bottom, o.bottom) - Math.max(r.top, o.top);
        assert.ok(!(w > 0.5 && h > 0.5), r.t + ' overlaps ' + o.sel);
      }
    }
    async function tap(label) {
      await page.locator('#nsgAiKotoba .kb-act', { hasText: label }).click();
    }
    await tap('きろくを ひらく');
    let afterLog = await page.evaluate(() => ({
      hits: window.__hits,
      boxHidden: document.getElementById('nsgAiKotoba').hidden,
      panel: document.getElementById('panel-log').hidden,
      state: localStorage.getItem('nsg_state')
    }));
    assert.equal(afterLog.hits.log, 1);
    assert.equal(afterLog.panel, false);
    assert.equal(afterLog.boxHidden, true);
    assert.equal(afterLog.state, before);
    await page.evaluate(() => { document.getElementById('panel-log').hidden = true; window.nsgAiKotobaBtn.refresh(); });
    await page.click('#nsgAiKotoba .kb-fab');
    await tap('せっていを ひらく');
    let afterSet = await page.evaluate(() => window.__hits.settings);
    assert.equal(afterSet, 1);
    await page.evaluate(() => { document.getElementById('panel-settings').hidden = true; window.nsgAiKotobaBtn.refresh(); });
    await page.click('#nsgAiKotoba .kb-fab');
    await tap('アルバムを ひらく');
    await page.click('#nsgAiKotoba .kb-fab');
    await tap('いまの 場所の まわり');
    const counts = await page.evaluate(() => window.__hits);
    assert.deepEqual(counts, { log: 1, album: 1, settings: 1, here: 1 });
    await page.click('#logTab');
    const direct = await page.evaluate(() => window.__hits.log);
    assert.equal(direct, 2);
    await page.evaluate(() => { document.getElementById('panel-log').hidden = true; window.nsgAiKotobaBtn.refresh(); window.nsgAiKotobaBtn.open(); });
    await page.evaluate(() => { document.getElementById('nazoWin').hidden = false; window.nsgAiKotobaBtn.refresh(); });
    const nazo = await page.evaluate(() => document.getElementById('nsgAiKotoba').hidden);
    assert.equal(nazo, true);
    await page.evaluate(() => { document.getElementById('nazoWin').hidden = true; document.getElementById('pxInfo').hidden = false; window.nsgAiKotobaBtn.refresh(); });
    const info = await page.evaluate(() => document.getElementById('nsgAiKotoba').hidden);
    assert.equal(info, true);
    await page.evaluate(() => { document.getElementById('pxInfo').hidden = true; document.getElementById('intro').hidden = false; window.nsgAiKotobaBtn.refresh(); });
    assert.equal(await page.evaluate(() => document.getElementById('nsgAiKotoba').hidden), true);
    await page.evaluate(() => {
      document.getElementById('intro').hidden = true;
      const b = document.createElement('div');
      b.id = 'bootCover';
      document.body.appendChild(b);
      window.nsgAiKotobaBtn.refresh();
    });
    assert.equal(await page.evaluate(() => document.getElementById('nsgAiKotoba').hidden), true);
    await page.evaluate(() => { document.getElementById('bootCover').classList.add('off'); window.nsgAiKotobaBtn.refresh(); });
    assert.equal(await page.evaluate(() => document.getElementById('nsgAiKotoba').hidden), false);
    const quiet = await page.evaluate(() => ({
      state: localStorage.getItem('nsg_state'),
      keys: Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i)),
      net: window.__kotobaNet || 0,
      mic: window.__kotobaMic || 0,
      speech: window.__kotobaSpeech || 0,
      live: document.querySelectorAll('[aria-live]').length
    }));
    assert.equal(quiet.state, before);
    assert.deepEqual(quiet.keys, ['nsg_state']);
    assert.equal(quiet.net, 0);
    assert.equal(quiet.mic, 0);
    assert.equal(quiet.speech, 0);
    assert.equal(quiet.live, 0);
    assert.deepEqual(net, []);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const motion = await page.evaluate(() => {
      const s = getComputedStyle(document.querySelector('#nsgAiKotoba .kb-fab'));
      return { transition: s.transitionProperty, duration: s.transitionDuration, animation: s.animationName };
    });
    assert.ok(motion.duration === '0s' || motion.transition === 'none', JSON.stringify(motion));
    assert.ok(motion.animation === 'none' || motion.duration === '0s');
    console.log(JSON.stringify({ ok: true, buttons: fit.rects.length }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
"""
        np = [os.environ.get("NODE_PATH", ""), str(ROOT / "node_modules"), "/opt/node-tools/node_modules"]
        env = dict(os.environ, NODE_PATH=os.pathsep.join(p for p in np if p))
        r = subprocess.run(["node", "-e", script, str(ROOT)], cwd=ROOT, capture_output=True, text=True, timeout=90, env=env)
        self.assertEqual(r.returncode, 0, r.stdout + "\n" + r.stderr)
        self.assertIn('"ok":true', r.stdout)


if __name__ == "__main__":
    unittest.main()
