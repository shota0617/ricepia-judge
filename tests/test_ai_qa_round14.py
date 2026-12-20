"""Phase 7 Round 14：選択は色だけでなく印でも分かる。狭い画面でもはみ出さない。"""
import json
import os
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

NODE = r"""
const assert = require('node:assert/strict');
const fs = require('fs');
const http = require('http');
const path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { ({ chromium } = require('playwright-core')); }
const root = process.argv[1];
const pageHtml = fs.readFileSync(path.join(root, 'nishio-go.html'), 'utf8');
const rest = (pageHtml.match(/\/\* ai-rest:start \*\/([\s\S]*?)\/\* ai-rest:end \*\//) || [])[1];
const files = ['ai-narabe.js', 'ai-kirehashi.js', 'ai-otetsudai.js', 'ai-shiori.js'];
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
  body{margin:0;font:16px/1.45 sans-serif}
  #panel-log{position:fixed;top:0;left:0;right:0;bottom:0;overflow:auto;padding:8px;box-sizing:border-box}
  [hidden]{display:none!important}
</style></head><body>
<section id="panel-log" class="panel"><h2>きろく</h2></section>
<div id="intro" hidden></div><div id="bootCover" class="off"></div><div id="reward"></div>
${files.map(n => '<script src="/nishio-go/' + n + '"></script>').join('')}
</body></html>`;
const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u.indexOf('/nishio-go/') === 0) {
    res.setHeader('Content-Type', 'text/javascript');
    fs.createReadStream(path.join(root, 'nishio-go', u.slice(11))).pipe(res);
    return;
  }
  if (u === '/fixture.html') { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(html); return; }
  res.statusCode = 404; res.end('no');
});
const candidates = [process.env.CHROMIUM_EXECUTABLE, process.env.CHROME, '/opt/google/chrome/chrome'].filter(Boolean);
const executable = candidates.find((p) => fs.existsSync(p));
function mark(el, pseudo) {
  const c = getComputedStyle(el, pseudo).content;
  return c && c !== 'none' && c !== 'normal' ? c.replace(/^["']|["']$/g, '') : '';
}
(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  const browser = await chromium.launch({ headless: true, executablePath: executable || undefined, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const found = [];
  try {
    const page = await browser.newPage();
    if (rest) await page.addInitScript(rest);
    await page.goto('http://127.0.0.1:' + port + '/fixture.html', { waitUntil: 'load' });
    await page.waitForSelector('#aiRestBtn');
    for (const [w, h] of [[320, 568], [360, 640]]) {
      await page.setViewportSize({ width: w, height: h });
      const row = await page.evaluate(({ w }) => {
        document.getElementById('aiNarabeOpen').click();
        const tile0 = document.querySelector('#aiNarabeTiles button');
        if (tile0.getAttribute('aria-pressed') !== 'true') tile0.click();
        document.getElementById('kireOpen').click();
        const strip0 = document.querySelector('#kireBoard .kire-strip');
        if (strip0.getAttribute('aria-pressed') !== 'true') strip0.click();
        document.getElementById('kireHintBtn').click();
        document.querySelector('#aiOtetsudai button.ai-role').click();
        const rest = document.getElementById('aiRestBtn');
        const off = rest.textContent;
        rest.click();
        const on = rest.textContent;
        rest.click();
        function mark(el, pseudo) {
          const c = getComputedStyle(el, pseudo).content;
          return c && c !== 'none' && c !== 'normal' ? c.replace(/^["']|["']$/g, '') : '';
        }
        function box(el) {
          const r = el.getBoundingClientRect();
          const st = getComputedStyle(el);
          return {
            left: r.left, right: r.right, size: parseFloat(st.fontSize),
            line: parseFloat(st.lineHeight) / parseFloat(st.fontSize)
          };
        }
        const tile = document.querySelector('#aiNarabeTiles button[aria-pressed="true"]') || document.querySelector('#aiNarabeTiles button');
        tile.classList.add('is-ok');
        const strip = document.querySelector('#kireBoard .kire-strip[aria-pressed="true"]') || document.querySelector('#kireBoard .kire-strip');
        const hint = document.querySelector('#kireBoard .kire-strip.is-hint') || strip;
        const role = document.querySelector('#aiOtetsudai button.ai-role[aria-pressed="true"]');
        const bits = [tile, role, rest].map(box);
        const stripBox = box(strip);
        return {
          pick: mark(tile, '::before'),
          ok: mark(tile, '::after'),
          play: mark(strip, '::after'),
          hint: mark(hint, '::before'),
          role: mark(role, '::before'),
          roleText: role.textContent,
          off, on,
          bits, stripRight: stripBox.right
        };
        function foundPush() {}
      }, { w });
      const bad = row.bits.filter((b) => b.left < -1 || b.right > w + 1 || b.size < 16 || !(b.line >= 1.2));
      if (row.pick.indexOf('▶') < 0) found.push(w + ' narabe-pick ' + row.pick);
      if (row.ok.indexOf('✓') < 0) found.push(w + ' narabe-ok ' + row.ok);
      if (!row.play || row.play.indexOf('▶') < 0) found.push(w + ' kire-pick ' + row.play);
      if (!row.hint || row.hint.indexOf('ヒント') < 0) found.push(w + ' kire-hint ' + row.hint);
      if (row.role.indexOf('▶') < 0) found.push(w + ' role ' + row.role);
      if (row.roleText !== 'ちかく係') found.push(w + ' role-text ' + row.roleText);
      if (row.off.indexOf('OFF') < 0 || row.on.indexOf('ON') < 0) found.push(w + ' rest ' + row.off + '/' + row.on);
      if (row.stripRight > w + 1) found.push(w + ' strip ' + row.stripRight);
      bad.forEach((b) => found.push(w + ' box ' + JSON.stringify(b)));
      await page.evaluate(() => {
        document.getElementById('kireWin').hidden = true;
        document.getElementById('aiNarabePlay').hidden = true;
        document.getElementById('aiNarabeOpen').hidden = false;
      });
    }
    console.log(JSON.stringify({ ok: found.length === 0, found: found }));
    if (found.length) process.exit(1);
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
"""


class AiQaRound14Tests(unittest.TestCase):
    def test_states_are_not_color_only(self):
        env = os.environ.copy()
        env["NODE_PATH"] = env.get("NODE_PATH") or "/tmp/pwtest/node_modules"
        env["CHROMIUM_EXECUTABLE"] = env.get("CHROMIUM_EXECUTABLE") or "/opt/google/chrome/chrome"
        proc = subprocess.run(["node", "-e", NODE, str(ROOT)], capture_output=True, text=True, env=env)
        self.assertEqual(proc.returncode, 0, proc.stderr[-2000:] + proc.stdout[-800:])
        data = json.loads([ln for ln in proc.stdout.splitlines() if ln.startswith("{")][-1])
        self.assertEqual(data["found"], [])
