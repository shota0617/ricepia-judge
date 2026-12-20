"""Phase 8 Round 16：しおりの達成、おやすみ中は静かに、記録消しは nsg_ai_* だけ。"""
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
const files = ['ai-kotoba.js','ai-mekubase.js','ai-sakimawari.js','ai-aizuchi.js','ai-sanpocho.js','ai-narabe.js','ai-kirehashi.js','ai-otetsudai.js','ai-kangaeru.js','ai-shiori.js','ai-kotoba-btn.js'];
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
  body{margin:0} header.bar{position:fixed;top:0;left:0;right:0;height:52px}
  .tabs{position:fixed;left:0;right:0;bottom:0;height:58px}
  #panel-log{position:fixed;top:52px;left:0;right:0;bottom:58px;overflow:auto;padding:8px;box-sizing:border-box}
  [hidden]{display:none!important}
</style></head><body>
<header class="bar"></header>
<nav class="tabs"><button type="button" id="logTab" data-tab="log">きろく</button></nav>
<section id="panel-log" class="panel"><h2>きろく</h2></section>
<div id="intro" hidden></div><div id="bootCover" class="off"></div><div id="reward"></div><div id="howto" hidden></div>
<script>
window.nishioGo = { me:{lat:34.86,lng:137.06}, state:{visits:{}}, spots:[
  {id:'castle', name:'西尾城址', lat:34.861, lng:137.061, featured:true, desc:'城址'}
]};
localStorage.setItem('nsg_state', '{"visits":{"a":1},"points":9}');
localStorage.setItem('nsg_text_more', '1');
</script>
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
const candidates = [process.env.CHROMIUM_EXECUTABLE, process.env.CHROME, '/opt/google/chrome/chrome'].filter(Boolean);
const executable = candidates.find((p) => fs.existsSync(p));
(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  const browser = await chromium.launch({ headless: true, executablePath: executable || undefined, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const errors = [];
  try {
    const page = await browser.newPage();
    await page.addInitScript(boot);
    page.on('pageerror', (err) => errors.push(String(err)));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('http://127.0.0.1:' + port + '/fixture.html', { waitUntil: 'load' });
    await page.waitForSelector('#aiShioriOpen');
    const quiet = await page.evaluate(() => {
      const state = localStorage.getItem('nsg_state');
      window.__nsgAiRest.set(true);
      localStorage.removeItem('nsg_ai_played');
      document.getElementById('panel-log').hidden = true;
      const t = Date.now();
      window.nsgAiSakimawari.poke(t + 20000);
      window.NISHIO_AI_MEKUBASE.tick(t);
      window.NISHIO_AI_MEKUBASE.tick(t + 5000);
      const cheered = window.NISHIO_AI_AIZUCHI.cheer('できた');
      window.nsgAiKotobaBtn.open();
      window.nsgAiKotobaBtn.refresh();
      document.getElementById('panel-log').hidden = false;
      window.NISHIO_AI_SANPOCHO.refresh();
      const saki = document.getElementById('aiSakimawari');
      const meku = document.getElementById('aiMekubase');
      const btn = document.getElementById('nsgAiKotoba');
      const raw = localStorage.getItem('nsg_ai_played');
      return {
        saki: !saki || saki.hidden,
        meku: !meku || meku.hidden,
        ai: !document.getElementById('nsgAiAizuchi'),
        cheered: cheered === false,
        menu: !btn || btn.hidden || document.querySelector('#nsgAiKotoba .kb-list').hidden,
        sanpo: document.getElementById('aiSanpocho').hidden,
        played: !raw,
        state: localStorage.getItem('nsg_state') === state
      };
    });
    assert.equal(quiet.saki && quiet.meku && quiet.ai && quiet.cheered && quiet.menu && quiet.sanpo && quiet.played && quiet.state, true, JSON.stringify(quiet));

    const guide = await page.evaluate(() => {
      window.__nsgAiRest.set(false);
      document.getElementById('panel-log').hidden = false;
      window.__nsgPlay.ids.forEach((id) => window.__nsgPlay(id));
      document.getElementById('aiShioriOpen').click();
      const marks = document.querySelectorAll('#aiShioriWin .ai-played').length;
      const full = document.getElementById('aiShioriProg').textContent;
      localStorage.removeItem('nsg_ai_played');
      ['narabe', 'mekubase', 'sakimawari'].forEach((id) => window.__nsgPlay(id));
      const part = document.getElementById('aiShioriProg').textContent;
      const partMarks = document.querySelectorAll('#aiShioriWin .ai-played').length;
      return { marks, full, part, partMarks };
    });
    assert.equal(guide.marks, 10);
    assert.equal(guide.full, 'あそんだ 10 / 10');
    assert.equal(guide.part, 'あそんだ 3 / 10');
    assert.equal(guide.partMarks, 3);

    const overflow = [];
    for (const [w, h] of [[320, 568], [568, 320]]) {
      await page.setViewportSize({ width: w, height: h });
      const bad = await page.evaluate(({ w, h }) => {
        const win = document.getElementById('aiShioriWin');
        const out = [];
        function see(el, name) {
          if (!el) { out.push(name + ' missing'); return; }
          const r = el.getBoundingClientRect();
          if (r.left < -1 || r.right > w + 1 || r.width < 1) out.push(name + ' ' + Math.round(r.left) + ',' + Math.round(r.right));
        }
        see(document.getElementById('aiShioriProg'), 'prog');
        see(document.getElementById('aiShioriClose'), 'close');
        document.querySelectorAll('#aiShioriWin li').forEach((li, i) => see(li, 'li' + (i + 1)));
        document.querySelectorAll('#aiShioriWin .ai-played').forEach((m, i) => see(m, 'mark' + i));
        const ten = document.querySelectorAll('#aiShioriWin li')[9];
        if (ten) {
          const lr = ten.parentElement.getBoundingClientRect();
          const cs = getComputedStyle(ten, '::marker');
          const label = (cs.content && cs.content !== 'normal' && cs.content !== 'none') ? cs.content.replace(/["']/g, '') : '10.';
          const probe = document.createElement('span');
          probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font:' + getComputedStyle(ten).font;
          probe.textContent = label;
          document.body.appendChild(probe);
          const markerLeft = ten.getBoundingClientRect().left - probe.getBoundingClientRect().width;
          probe.remove();
          if (markerLeft < lr.left - 1) out.push('10. ' + Math.round(markerLeft));
        }
        const close = document.getElementById('aiShioriClose').getBoundingClientRect();
        if (close.top < -1 || close.bottom > h + 1) out.push('close-y');
        return out;
      }, { w, h });
      bad.forEach((b) => overflow.push(w + 'x' + h + ' ' + b));
    }
    assert.deepEqual(overflow, []);

    const wiped = await page.evaluate(() => {
      const state = localStorage.getItem('nsg_state');
      const more = localStorage.getItem('nsg_text_more');
      localStorage.setItem('nsg_ai_kire_play', '{"v":1,"best":3}');
      localStorage.setItem('nsg_ai_rest', '1');
      window.__nsgPlay('kire');
      document.getElementById('aiResetAsk').click();
      document.getElementById('aiResetYes').click();
      const left = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.indexOf('nsg_ai_') === 0) left.push(k);
      }
      const prog = document.getElementById('aiShioriProg').textContent;
      return {
        left, state: localStorage.getItem('nsg_state') === state,
        more: localStorage.getItem('nsg_text_more') === more,
        prog
      };
    });
    assert.deepEqual(wiped.left, []);
    assert.equal(wiped.state, true);
    assert.equal(wiped.more, true);
    assert.equal(wiped.prog, 'あそんだ 0 / 10');
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ ok: true }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
"""


class AiQaRound16Tests(unittest.TestCase):
    def test_played_marks_rest_and_reset(self):
        env = os.environ.copy()
        env["NODE_PATH"] = env.get("NODE_PATH") or "/tmp/pwtest/node_modules"
        env["CHROMIUM_EXECUTABLE"] = env.get("CHROMIUM_EXECUTABLE") or "/opt/google/chrome/chrome"
        proc = subprocess.run(["node", "-e", NODE, str(ROOT)], capture_output=True, text=True, env=env)
        self.assertEqual(proc.returncode, 0, proc.stderr[-2500:] + proc.stdout[-800:])
        data = json.loads([ln for ln in proc.stdout.splitlines() if ln.startswith("{")][-1])
        self.assertTrue(data["ok"])
