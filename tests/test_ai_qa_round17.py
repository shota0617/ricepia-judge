"""Phase 9 Round 17：10個のスタンプと、起動・開閉の時間。"""
import json
import os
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
function cut(name) {
  const m = pageHtml.match(new RegExp('/\\* ' + name + ':start \\*/([\\s\\S]*?)/\\* ' + name + ':end \\*/'));
  assert.ok(m, name);
  return m[1];
}
const boot = cut('ai-stack') + '\n' + cut('ai-rest') + '\n' + cut('ai-play');
const files = ['ai-kotoba.js','ai-sanpocho.js','ai-narabe.js','ai-kirehashi.js','ai-otetsudai.js','ai-kangaeru.js','ai-shiori.js','ai-kotoba-btn.js'];
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
  body{margin:0} #panel-log{position:fixed;inset:52px 0 58px 0;overflow:auto;padding:8px}
  header.bar{position:fixed;top:0;left:0;right:0;height:52px}
  .tabs{position:fixed;left:0;right:0;bottom:0;height:58px}
  [hidden]{display:none!important}
</style></head><body>
<header class="bar"></header>
<nav class="tabs"><button type="button" id="logTab">きろく</button></nav>
<section id="panel-log" class="panel"><h2>きろく</h2></section>
<div id="intro" hidden></div><div id="bootCover" class="off"></div><div id="reward"></div>
${files.map((n) => '<script src="/nishio-go/' + n + '"></script>').join('')}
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
const executable = [process.env.CHROMIUM_EXECUTABLE, process.env.CHROME, '/opt/google/chrome/chrome'].filter(Boolean).find((p) => fs.existsSync(p));
(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  const browser = await chromium.launch({ headless: true, executablePath: executable || undefined, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const errors = [];
  try {
    const page = await browser.newPage();
    await page.addInitScript(boot);
    page.on('pageerror', (err) => errors.push(String(err)));
    const t0 = Date.now();
    await page.goto('http://127.0.0.1:' + port + '/fixture.html', { waitUntil: 'load' });
    await page.waitForSelector('#aiShioriOpen');
    const readyMs = Date.now() - t0;
    const nodes0 = await page.evaluate(() => document.getElementsByTagName('*').length);
    async function lap(openSel, closeSel) {
      const a = Date.now();
      await page.click(openSel);
      const openMs = Date.now() - a;
      const b = Date.now();
      await page.click(closeSel);
      return { openMs, closeMs: Date.now() - b };
    }
    const shiori = await lap('#aiShioriOpen', '#aiShioriClose');
    const nodes1 = await page.evaluate(() => document.getElementsByTagName('*').length);
    const n0 = Date.now();
    await page.click('#aiNarabeOpen');
    const narabe = { openMs: Date.now() - n0 };
    const n1 = Date.now();
    await page.click('#aiNarabeClose');
    narabe.closeMs = Date.now() - n1;
    const k0 = Date.now();
    await page.click('#kireOpen');
    const kireOpen = Date.now() - k0;
    const k1 = Date.now();
    await page.click('#kireClose');
    const kireClose = Date.now() - k1;
    const stamp = await page.evaluate(() => {
      window.__nsgPlay.ids.forEach((id) => window.__nsgPlay(id));
      document.getElementById('aiShioriOpen').click();
      const el = document.getElementById('aiShioriStamp');
      const say = el.querySelector('.ai-stamp-say').textContent;
      const seal = el.querySelector('.ai-seal').textContent;
      const prog = document.getElementById('aiShioriProg').textContent;
      const hidden = el.hidden;
      localStorage.setItem('nsg_text_more', '1');
      localStorage.removeItem('nsg_ai_played');
      window.__nsgPlay.ids.forEach((id) => window.__nsgPlay(id));
      const long = document.getElementById('aiShioriStamp').querySelector('.ai-stamp-say').textContent;
      document.getElementById('aiResetAsk').click();
      document.getElementById('aiResetYes').click();
      return {
        say, seal, prog, hidden, long,
        after: document.getElementById('aiShioriStamp').hidden,
        prog0: document.getElementById('aiShioriProg').textContent,
        http: document.getElementById('aiShioriStyle').textContent.indexOf('http') < 0
      };
    });
    const fit = [];
    for (const [w, h] of [[320, 568], [568, 320]]) {
      await page.setViewportSize({ width: w, height: h });
      await page.evaluate(() => {
        localStorage.removeItem('nsg_ai_played');
        window.__nsgPlay.ids.forEach((id) => window.__nsgPlay(id));
      });
      const bad = await page.evaluate(({ w, h }) => {
        const el = document.getElementById('aiShioriStamp');
        const r = el.getBoundingClientRect();
        const out = [];
        if (el.hidden || r.left < -1 || r.right > w + 1 || r.top < -1 || r.bottom > h + 1) out.push('stamp');
        const close = document.getElementById('aiShioriClose').getBoundingClientRect();
        if (close.top < -1 || close.bottom > h + 1 || close.height < 44) out.push('close');
        return out;
      }, { w, h });
      bad.forEach((b) => fit.push(w + 'x' + h + ' ' + b));
    }
    const reduce = await page.evaluate(async () => {
      const el = document.getElementById('aiShioriStamp');
      return getComputedStyle(el).animationName;
    });
    const perf = {
      readyMs, shiori, narabe, kireOpen, kireClose,
      nodes0, nodes1, added: nodes1 - nodes0
    };
    assert.equal(stamp.say, 'ぜんぶ あそんだよ！');
    assert.equal(stamp.seal, '✓');
    assert.equal(stamp.prog, 'あそんだ 10 / 10');
    assert.equal(stamp.hidden, false);
    assert.equal(stamp.long, 'ぜんぶ あそんだよ。10個 そろった');
    assert.equal(stamp.after, true);
    assert.equal(stamp.prog0, 'あそんだ 0 / 10');
    assert.equal(stamp.http, true);
    assert.deepEqual(fit, []);
    assert.ok(readyMs < 5000, 'ready ' + readyMs);
    assert.ok(shiori.openMs < 400 && shiori.closeMs < 400, JSON.stringify(shiori));
    assert.ok(narabe.openMs < 400 && narabe.closeMs < 400, JSON.stringify(narabe));
    assert.ok(kireOpen < 400 && kireClose < 400, kireOpen + '/' + kireClose);
    assert.ok(perf.added < 120, 'dom ' + perf.added);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ ok: true, perf: perf, reduce: reduce }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
"""


class AiQaRound17Tests(unittest.TestCase):
    def test_stamp_and_timings(self):
        env = os.environ.copy()
        env["NODE_PATH"] = env.get("NODE_PATH") or "/tmp/pwtest/node_modules"
        env["CHROMIUM_EXECUTABLE"] = env.get("CHROMIUM_EXECUTABLE") or "/opt/google/chrome/chrome"
        proc = subprocess.run(["node", "-e", NODE, str(ROOT)], capture_output=True, text=True, env=env)
        self.assertEqual(proc.returncode, 0, proc.stderr[-2500:] + proc.stdout[-1000:])
        data = json.loads([ln for ln in proc.stdout.splitlines() if ln.startswith("{")][-1])
        self.assertTrue(data["ok"])
        self.assertLess(data["perf"]["readyMs"], 5000)
        print(json.dumps(data["perf"], ensure_ascii=False))
