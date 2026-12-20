"""Phase 4 Round 6：しおり、7日の ふりかえり、手数、つづけて、おてつだいの 回数。"""
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

NODE = r"""
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const root = process.argv[1];
const sb = {
  console, Math, JSON, Object, Array, Number, String, parseInt, parseFloat, isFinite, Date,
  setTimeout() { return 1; }, clearTimeout() {}, setInterval() { return 1; }, clearInterval() {}
};
const bag = { nsg_state: JSON.stringify({ visits: { a: { last: Date.parse('2026-12-20T03:00:00Z') } }, points: 3 }) };
sb.localStorage = {
  getItem(k) { return Object.prototype.hasOwnProperty.call(bag, k) ? bag[k] : null; },
  setItem(k, v) { if (k === 'nsg_state') throw new Error('state'); bag[k] = String(v); }
};
sb.globalThis = sb; sb.window = sb; sb.global = sb;
function load(name) {
  vm.runInNewContext(fs.readFileSync(root + '/nishio-go/' + name, 'utf8'), sb, { filename: name });
}
load('ai-sanpocho.js');
load('ai-shiori.js');
load('ai-narabe.js');
load('ai-kirehashi.js');
const S = sb.NISHIO_AI_SANPOCHO;
const Sh = sb.nsgAiShiori;
assert.strictEqual(S.note('narabe', '2026-12-20'), true);
assert.strictEqual(S.note('narabe', '2026-12-20'), false);
const days = ['2026-12-14','2026-12-15','2026-12-16','2026-12-17','2026-12-18','2026-12-19','2026-12-20','2026-12-21'];
days.forEach((d, i) => Sh.keep(i % 2 ? 'kire' : 'tetsudai', d));
const book = JSON.parse(bag.nsg_ai_sanpo_week);
assert.strictEqual(Object.keys(book.days).length, 7);
assert.ok(!book.days['2026-12-14']);
assert.ok(book.days['2026-12-21']);
const view = S.week('2026-12-21');
assert.strictEqual(view.yesterday, '2026-12-20');
assert.strictEqual(Sh.lineOf(view.items[0], view.today, view.yesterday).indexOf('きょう') >= 0, true);
const y = view.items.find(it => it.day === '2026-12-20');
assert.ok(Sh.lineOf(y, view.today, view.yesterday).indexOf('きのう') >= 0);
assert.strictEqual(bag.nsg_state.indexOf('"points":3') >= 0, true);
const h1 = S.help('chikaku');
const h2 = S.help('chikaku');
const h3 = S.help('yasumi');
assert.strictEqual(h2.chikaku, 2);
assert.strictEqual(h3.yasumi, 1);
assert.strictEqual(h3.kiroku, 0);
assert.strictEqual(JSON.stringify(S.helps()), JSON.stringify(h3));
const N = sb.nsgAiNarabe;
assert.strictEqual(N.bumpRun('2026-12-20'), 1);
assert.strictEqual(N.bumpRun('2026-12-20'), 1);
assert.strictEqual(N.bumpRun('2026-12-21'), 2);
assert.strictEqual(N.bumpRun('2026-12-23'), 1);
const K = sb.NISHIO_KIREHASHI;
const first = K.recordPlay(sb.localStorage, 8);
const better = K.recordPlay(sb.localStorage, 5);
const worse = K.recordPlay(sb.localStorage, 9);
assert.strictEqual(first.best, 8);
assert.strictEqual(better.best, 5);
assert.strictEqual(worse.best, 5);
assert.strictEqual(worse.last, 9);
assert.deepEqual(K.KINDS, [5, 4, 6]);
assert.strictEqual(Sh.guideText(Sh.GUIDE[0]).indexOf('順番') >= 0, true);
sb.nsgAiKotoba = { more() { return false; } };
assert.ok(Sh.guideText(Sh.GUIDE[0]).length < Sh.GUIDE[0][2].length);
console.log(JSON.stringify({ ok: true, days: Object.keys(book.days).length, streak: N.readRun(), helps: h3.chikaku }));
"""


class AiQaRound6Tests(unittest.TestCase):
    def test_week_streak_best_and_help_counts(self):
        proc = subprocess.run(["node", "-e", NODE, str(ROOT)], capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, proc.stderr)
        data = json.loads(proc.stdout.strip().splitlines()[-1])
        self.assertTrue(data["ok"])
        self.assertEqual(data["days"], 7)
        self.assertEqual(data["streak"], 1)
        self.assertEqual(data["helps"], 2)

    def test_guide_fits_the_small_phone(self):
        script = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { ({ chromium } = require('playwright-core')); }
const root = process.argv[1];
const files = ['ai-sanpocho.js', 'ai-shiori.js'];
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
  body{margin:0} header.bar{position:fixed;top:0;left:0;right:0;height:52px}
  .tabs{position:fixed;left:0;right:0;bottom:0;height:58px}
  #panel-log{padding:60px 8px 80px} [hidden]{display:none!important}
  h2{margin:8px}
</style></head><body>
<header class="bar"></header>
<nav class="tabs"><button type="button">きろく</button></nav>
<section id="panel-log"><h2>きろく</h2></section>
<div id="howto"><div class="howto-box"></div></div>
<div id="intro" hidden></div><div id="bootCover" class="off"></div>
${files.map(n => '<script src="/nishio-go/' + n + '"></script>').join('')}
</body></html>`;
const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u.indexOf('/nishio-go/') === 0) {
    res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
    fs.createReadStream(path.join(root, 'nishio-go', u.slice(11))).pipe(res);
    return;
  }
  if (u === '/fixture.html') { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(html); return; }
  res.statusCode = 404; res.end('no');
});
const candidates = [process.env.CHROMIUM_EXECUTABLE, process.env.CHROMIUM, '/opt/google/chrome/chrome', '/usr/bin/google-chrome'].filter(Boolean);
const executable = candidates.find((p) => fs.existsSync(p));
(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const browser = await chromium.launch({ headless: true, executablePath: executable || undefined, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 568 } });
    page.on('pageerror', (err) => errors.push(String(err)));
    await page.goto('http://127.0.0.1:' + port + '/fixture.html', { waitUntil: 'load' });
    await page.waitForSelector('#aiShioriOpen');
    const opened = await page.evaluate(() => {
      document.getElementById('aiShioriOpen').click();
      const win = document.getElementById('aiShioriWin');
      const close = document.getElementById('aiShioriClose');
      const r = close.getBoundingClientRect();
      const names = [...win.querySelectorAll('li b')].map(b => b.textContent);
      return {
        dialog: win.getAttribute('role'),
        modal: win.getAttribute('aria-modal'),
        label: close.getAttribute('aria-label'),
        names,
        box: { top: r.top, bottom: r.bottom, left: r.left, right: r.right, h: r.height, w: r.width },
        overflow: document.documentElement.scrollWidth > 321,
        pad: parseFloat(getComputedStyle(win.querySelector('ol')).paddingLeft),
        help: !!document.getElementById('aiShioriHelp'),
        week: !!document.getElementById('aiShioriWeek')
      };
    });
    assert.equal(opened.dialog, 'dialog');
    assert.equal(opened.modal, 'true');
    assert.equal(opened.label, 'とじる');
    assert.equal(opened.names.length, 10);
    assert.ok(opened.names.indexOf('さんぽ帳') >= 0);
    assert.ok(opened.box.h >= 44);
    assert.ok(opened.box.top >= 0 && opened.box.bottom <= 568.5);
    assert.ok(opened.box.left >= -0.5 && opened.box.right <= 320.5);
    assert.equal(opened.overflow, false);
    assert.ok(opened.pad >= 36, '10番の 番号が 切れない 余白');
    assert.equal(opened.help, true);
    assert.equal(opened.week, true);
    await page.evaluate(() => document.getElementById('aiShioriWeek').click());
    const days = await page.evaluate(() => {
      const box = document.getElementById('aiShioriDays');
      return { hidden: box.hidden, text: box.textContent };
    });
    assert.equal(days.hidden, false);
    assert.ok(days.text.indexOf('まだ') >= 0);
    assert.equal(errors.length, 0, errors.join('\n'));
    console.log(JSON.stringify({ ok: true, names: opened.names.length }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((err) => { console.error(err); process.exit(1); });
"""
        proc = subprocess.run(["node", "-e", script, str(ROOT)], capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, proc.stderr[-2500:] + proc.stdout[-800:])
        data = json.loads(proc.stdout.strip().splitlines()[-1])
        self.assertTrue(data["ok"])
        self.assertEqual(data["names"], 10)
