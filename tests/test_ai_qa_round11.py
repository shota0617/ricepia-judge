"""Phase 6 Round 11：4サイズで AI の枠からはみ出さない。番号の左切れも見る。"""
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
const files = ['ai-narabe.js','ai-mekubase.js','ai-sakimawari.js','ai-kotoba.js','ai-kotoba-btn.js','ai-kangaeru.js','ai-aizuchi.js','ai-sanpocho.js','ai-kirehashi.js','ai-otetsudai.js','ai-shiori.js'];
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>
  :root{--bar-h:52px;--tabs-h:58px}
  body{margin:0;font:16px/1.4 sans-serif}
  header.bar{position:fixed;top:0;left:0;right:0;height:52px}
  .tabs{position:fixed;left:0;right:0;bottom:0;height:58px;display:flex}
  #panel-log{position:fixed;top:52px;left:0;right:0;bottom:58px;overflow:auto;padding:8px;box-sizing:border-box}
  .card,.btn,button{box-sizing:border-box;max-width:100%}
  h2{margin:8px 0}
  [hidden]{display:none!important}
</style></head><body>
<header class="bar"></header>
<nav class="tabs">
  <button type="button" data-tab="log" id="logTab">きろく</button>
  <button type="button" data-tab="album" id="albumTab">アルバム</button>
  <button type="button" data-tab="settings" id="settingsTab">せってい</button>
  <button type="button" id="locateBtn">現在地</button>
</nav>
<section id="panel-log" class="panel" hidden><h2>きろく</h2></section>
<div id="intro" hidden></div><div id="bootCover" class="off"></div><div id="reward"></div>
<div id="howto" hidden><div class="howto-box"></div></div>
<script>
window.__nsgAiSay = (function () {
  var holder = null, lose = {};
  return {
    claim: function (kind, pri) {
      pri = +pri || 0;
      if (holder && holder.kind !== kind && holder.pri >= pri) return false;
      var prev = holder && holder.kind !== kind ? holder.kind : '';
      holder = { kind: kind, pri: pri };
      if (prev && lose[prev]) { try { lose[prev](); } catch (e) {} }
      return true;
    },
    release: function (kind) { if (holder && holder.kind === kind) holder = null; },
    onLose: function (kind, fn) { lose[kind] = fn; },
    holder: function () { return holder ? holder.kind : ''; }
  };
})();
window.nishioGo = { me: { lat: 34.86, lng: 137.06 }, state: { visits: {} }, spots: [
  { id: 'castle', name: '西尾城址', lat: 34.861, lng: 137.061, featured: true, desc: '城址' }
] };
</script>
${files.map(n => '<script src="/nishio-go/' + n + '"></script>').join('')}
</body></html>`;
const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u.indexOf('/nishio-go/') === 0) {
    const file = path.join(root, 'nishio-go', u.slice(11));
    if (!fs.existsSync(file)) { res.statusCode = 404; res.end('no'); return; }
    res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
    fs.createReadStream(file).pipe(res);
    return;
  }
  if (u === '/fixture.html') { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(html); return; }
  res.statusCode = 404; res.end('no');
});
const candidates = [process.env.CHROMIUM_EXECUTABLE, process.env.CHROMIUM, process.env.CHROME, '/opt/google/chrome/chrome', '/usr/bin/google-chrome'].filter(Boolean);
const executable = candidates.find((p) => fs.existsSync(p));

function scanSource() {
  const roots = ['#aiShioriWin', '#kireWin', '#aiNarabe', '#aiKangaeru', '#aiOtetsudai', '#aiSanpocho', '#aiKotoba', '#aiSakimawari', '#nsgAiKotoba', '#aiMekubase', '#nsgAiAizuchi', '#aiShioriDays'];
  const issues = [];
  function shown(el) {
    if (!el || el.hidden) return false;
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden') return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 || r.height > 0;
  }
  function nameOf(el) {
    const id = el.id ? '#' + el.id : '';
    const cls = typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    const text = (el.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 16);
    return (id || cls || el.tagName.toLowerCase()) + (text ? '「' + text + '」' : '');
  }
  function push(kind, el, extra) {
    issues.push(Object.assign({ kind: kind, name: nameOf(el), w: innerWidth, h: innerHeight }, extra));
  }
  function clipsX(st) {
    return st.overflowX === 'hidden' || st.overflowX === 'clip' || st.overflowX === 'auto' || st.overflowX === 'scroll';
  }
  roots.forEach(function (sel) {
    const root = document.querySelector(sel);
    if (!shown(root)) return;
    const nodes = [root].concat(Array.from(root.querySelectorAll('button,a,li,ol,ul,p,h2,b,span,div')));
    nodes.forEach(function (el) {
      if (!shown(el)) return;
      const st = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      if (r.left < -1 || r.right > innerWidth + 1) push('viewport-x', el, { left: Math.round(r.left), right: Math.round(r.right) });
      const offY = r.top < -1 || r.bottom > innerHeight + 1;
      if (offY && (el.tagName === 'BUTTON' || el.id === 'aiShioriWin' || el.id === 'kireWin')) {
        let n = el.parentElement, scrollable = false;
        while (n && n !== document.body) {
          const ps = getComputedStyle(n);
          if ((ps.overflowY === 'auto' || ps.overflowY === 'scroll') && n.scrollHeight > n.clientHeight + 1) {
            const nr = n.getBoundingClientRect();
            if (r.left >= nr.left - 1 && r.right <= nr.right + 1) { scrollable = true; break; }
          }
          n = n.parentElement;
        }
        if (!scrollable) push('viewport-y', el, { top: Math.round(r.top), bottom: Math.round(r.bottom) });
      }
      const buttonLike = el.tagName === 'BUTTON';
      const clipsText = st.overflowX === 'hidden' || st.overflowX === 'clip' || buttonLike;
      if (clipsText && el.scrollWidth > el.clientWidth + 1 && st.textOverflow !== 'ellipsis') {
        push('text-x', el, { scroll: el.scrollWidth, client: el.clientWidth });
      }
      if ((st.overflowY === 'hidden' || st.overflowY === 'clip' || buttonLike) && el.scrollHeight > el.clientHeight + 1 && st.textOverflow !== 'ellipsis') {
        push('text-y', el, { scroll: el.scrollHeight, client: el.clientHeight });
      }
      let p = el.parentElement;
      while (p && p !== document.documentElement) {
        const ps = getComputedStyle(p);
        if (clipsX(ps)) {
          const pr = p.getBoundingClientRect();
          const bl = parseFloat(ps.borderLeftWidth) || 0;
          const br = parseFloat(ps.borderRightWidth) || 0;
          if (r.left < pr.left + bl - 1 || r.right > pr.right - br + 1) {
            push('parent-x', el, { left: Math.round(r.left), right: Math.round(r.right), parent: p.id || p.className || p.tagName });
          }
          break;
        }
        p = p.parentElement;
      }
    });
    root.querySelectorAll('ol > li').forEach(function (li, i) {
      const list = li.parentElement;
      const lr = list.getBoundingClientRect();
      const marker = getComputedStyle(li, '::marker');
      let label = marker.content && marker.content !== 'normal' && marker.content !== 'none'
        ? marker.content.replace(/^["']|["']$/g, '') : ((i + 1) + '.');
      const probe = document.createElement('span');
      const font = getComputedStyle(li);
      probe.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;white-space:pre;font:' + font.font;
      probe.textContent = label;
      document.body.appendChild(probe);
      const mw = probe.getBoundingClientRect().width;
      probe.remove();
      const markerLeft = li.getBoundingClientRect().left - mw;
      if (markerLeft < lr.left - 1) push('marker', li, { label: label, markerLeft: Math.round(markerLeft), listLeft: Math.round(lr.left) });
    });
  });
  const seen = {};
  return issues.filter(function (it) {
    const k = it.kind + it.name + it.w + it.h + (it.label || '');
    if (seen[k]) return false;
    seen[k] = 1;
    return true;
  }).slice(0, 24);
}

(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const browser = await chromium.launch({ headless: true, executablePath: executable || undefined, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const errors = [];
  const sizes = [[320, 568], [360, 640], [390, 844], [568, 320]];
  const found = [];
  try {
    const page = await browser.newPage();
    page.on('pageerror', (err) => errors.push(String(err)));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('http://127.0.0.1:' + port + '/fixture.html', { waitUntil: 'load' });
    await page.waitForSelector('#kireOpen', { state: 'attached' });
    for (const [w, h] of sizes) {
      await page.setViewportSize({ width: w, height: h });
      const prep = await page.evaluate(async () => {
        function shut(id) { const el = document.getElementById(id); if (el) el.hidden = true; }
        ['aiShioriWin', 'kireWin', 'aiNarabePlay', 'aiShioriDays'].forEach(shut);
        const log = document.getElementById('panel-log');
        log.hidden = true;
        const t = Date.now();
        if (window.nsgAiSakimawari && window.nsgAiSakimawari.poke) window.nsgAiSakimawari.poke(t + 20000);
        if (window.NISHIO_AI_MEKUBASE) { window.NISHIO_AI_MEKUBASE.tick(t); window.NISHIO_AI_MEKUBASE.tick(t + 5000); }
        if (window.nsgAiKotobaBtn) window.nsgAiKotobaBtn.open();
        if (window.NISHIO_AI_AIZUCHI && window.NISHIO_AI_AIZUCHI.cheer) window.NISHIO_AI_AIZUCHI.cheer('できた');
        return {
          saki: !!(document.getElementById('aiSakimawari') && !document.getElementById('aiSakimawari').hidden),
          meku: !!(document.getElementById('aiMekubase') && !document.getElementById('aiMekubase').hidden),
          btn: !!(document.querySelector('#nsgAiKotoba .kb-list') && !document.querySelector('#nsgAiKotoba .kb-list').hidden),
          ai: !!document.getElementById('nsgAiAizuchi')
        };
      });
      let issues = await page.evaluate(scanSource);
      issues.forEach((it) => found.push(Object.assign({ size: w + 'x' + h, phase: 'map', prep: prep }, it)));
      await page.evaluate(() => {
        const log = document.getElementById('panel-log');
        log.hidden = false;
        if (window.nsgAiKotobaBtn) window.nsgAiKotobaBtn.close();
        if (window.NISHIO_AI_MEKUBASE) window.NISHIO_AI_MEKUBASE.hide();
        if (window.NISHIO_AI_AIZUCHI && window.NISHIO_AI_AIZUCHI.hide) window.NISHIO_AI_AIZUCHI.hide();
        if (window.nsgAiSakimawari && window.nsgAiSakimawari.poke) window.nsgAiSakimawari.poke(Date.now() + 20000);
        document.getElementById('logTab').click();
      });
      await page.evaluate(() => {
        function fire(id) {
          const el = document.getElementById(id);
          if (el) el.click();
        }
        fire('aiNarabeOpen');
        fire('aiShioriWeek');
        const hint = document.querySelector('#aiKangaeru button.btn');
        if (hint) hint.click();
        const role = document.querySelector('#aiOtetsudai button.ai-role');
        if (role) role.click();
        fire('kireOpen');
        const kire = document.getElementById('kireWin');
        if (kire) kire.hidden = true;
        fire('aiShioriOpen');
      });
      issues = await page.evaluate(scanSource);
      issues.forEach((it) => found.push(Object.assign({ size: w + 'x' + h, phase: 'log' }, it)));
      await page.evaluate(() => {
        document.getElementById('aiShioriWin').hidden = true;
        document.getElementById('kireWin').hidden = true;
        const play = document.getElementById('aiNarabePlay');
        if (play) play.hidden = true;
        const open = document.getElementById('aiNarabeOpen');
        if (open) open.hidden = false;
      });
      await page.evaluate(() => { document.getElementById('kireWin').hidden = false; });
      issues = await page.evaluate(scanSource);
      issues.forEach((it) => found.push(Object.assign({ size: w + 'x' + h, phase: 'kire' }, it)));
      await page.evaluate(() => { document.getElementById('kireWin').hidden = true; });
    }
    const opened = await page.evaluate(() => ({
      shiori: document.querySelectorAll('#aiShioriWin li').length,
      kire: !!document.getElementById('kireBoard'),
      narabe: !!document.getElementById('aiNarabeTiles')
    }));
    console.log(JSON.stringify({ ok: found.length === 0, errors: errors, found: found, opened: opened }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
"""


class AiQaRound11Tests(unittest.TestCase):
    def test_boxes_stay_inside_four_sizes(self):
        env = os.environ.copy()
        node_path = env.get("NODE_PATH") or "/tmp/pwtest/node_modules"
        env["NODE_PATH"] = node_path
        chrome = env.get("CHROMIUM_EXECUTABLE") or env.get("CHROME") or shutil.which("google-chrome") or "/opt/google/chrome/chrome"
        env["CHROMIUM_EXECUTABLE"] = chrome
        proc = subprocess.run(["node", "-e", NODE, str(ROOT)], capture_output=True, text=True, env=env)
        self.assertEqual(proc.returncode, 0, proc.stderr[-2000:])
        line = [ln for ln in proc.stdout.splitlines() if ln.startswith("{")][-1]
        data = json.loads(line)
        self.assertEqual(data["errors"], [], data["errors"])
        self.assertGreaterEqual(data["opened"]["shiori"], 10)
        self.assertTrue(data["opened"]["kire"])
        self.assertTrue(data["opened"]["narabe"])
        self.assertEqual(data["found"], [], json.dumps(data["found"], ensure_ascii=False)[:2000])

    def test_android_webview_keeps_storage_and_back(self):
        src = (ROOT / "android-nishio-go/app/src/main/java/jp/ricepia/nishiogo/MainActivity.kt").read_text(encoding="utf-8")
        bridge = (ROOT / "android-nishio-go/app/src/main/assets/nishiogo-bridge.js").read_text(encoding="utf-8")
        self.assertIn("javaScriptEnabled = true", src)
        self.assertIn("domStorageEnabled = true", src)
        self.assertIn("__nishiogoOnBack()", src)
        self.assertIn("OnBackPressedCallback", src)
        self.assertNotIn("override fun onBackPressed(", src)
        self.assertIn("window.__nishiogoOnBack", bridge)
        self.assertIn("localStorage", bridge)
