"""Phase 3 Round 4：文の 増え方、描き直し、長い あそびと 日を またぐ。

名所の 名前や 数字は 足さない。nsg_state は 書きかえない。
"""
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BANNED = ["最安", "No.1", "日本一", "最大級", "唯一", "有数", "任天堂", "カービィ", "Kirby", "Nintendo"]

NODE = r"""
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const root = process.argv[1];
function load(name, extra) {
  const sb = Object.assign({
    console, Math, JSON, Object, Array, Number, String, parseInt, parseFloat, isFinite, Date,
    setTimeout(fn) { if (typeof fn === 'function') fn(); return 1; },
    clearTimeout() {}, setInterval() { return 1; }, clearInterval() {}
  }, extra || {});
  sb.globalThis = sb;
  sb.window = sb;
  sb.global = sb;
  vm.runInNewContext(fs.readFileSync(root + '/nishio-go/' + name, 'utf8'), sb, { filename: name });
  return sb;
}
const bag = { nsg_state: '{"visits":{},"points":4}' };
const wrote = [];
const storage = {
  getItem(k) { return Object.prototype.hasOwnProperty.call(bag, k) ? bag[k] : null; },
  setItem(k, v) { wrote.push(k); if (k === 'nsg_state') throw new Error('state'); bag[k] = String(v); }
};
const san = load('ai-sanpocho.js', { localStorage: storage });
const S = san.NISHIO_AI_SANPOCHO;
for (let i = 0; i < 50; i++) S.note(i % 2 ? 'kire' : 'narabe', '2026-12-20');
assert.strictEqual(S.note('narabe', '2026-12-20'), false);
const today = S.summary(null, [], null, '2026-12-20').lines.join('\n');
const next = S.summary(null, [], null, '2026-12-21').lines.join('\n');
assert.ok(today.indexOf('たしかめ算 できた') >= 0);
assert.ok(today.indexOf('きれはし もどした') >= 0);
assert.strictEqual(next.indexOf('たしかめ算 できた'), -1);
assert.strictEqual(JSON.stringify(S.summary(null, [], null, '2026-12-21').lines), JSON.stringify(['これから はじめよう']));
const saved = S.dismiss(storage, '2026-12-20');
assert.strictEqual(JSON.stringify(saved), JSON.stringify({ v: 1, closedDay: '2026-12-20' }));
assert.strictEqual(bag.nsg_state, '{"visits":{},"points":4}');
const again = load('ai-sanpocho.js', { localStorage: storage });
const back = again.NISHIO_AI_SANPOCHO.summary(null, [], null, '2026-12-20').lines.join('\n');
assert.ok(back.indexOf('たしかめ算 できた') >= 0);
assert.strictEqual(again.NISHIO_AI_SANPOCHO.loadClosed(storage).closedDay, '2026-12-20');

const kan = load('ai-kangaeru.js', { localStorage: storage });
const K = kan.NISHIO_AI_KANGAERU;
assert.ok(K.LIST.length >= 18);
const seen = [];
let mem = { ok: 0, tried: 0 };
for (let i = 0; i < 50; i++) {
  const item = K.pick(K.LIST, seen, () => (i % 7) / 7);
  let q = K.start(item, () => 0);
  q = K.hint(K.hint(q));
  q = K.answer(q, q.answer, mem);
  assert.strictEqual(K.view(q).say, 'そのとおり');
}
K.writeStore(storage, mem);
assert.strictEqual(bag.nsg_state, '{"visits":{},"points":4}');
assert.ok(bag.nsg_ai_kangaeru.indexOf('"tried"') >= 0);

const kire = load('ai-kirehashi.js');
for (let i = 0; i < 50; i++) {
  const order = kire.NISHIO_KIREHASHI.shuffle(5, () => 0.2);
  assert.strictEqual(order.length, 5);
  assert.strictEqual(kire.NISHIO_KIREHASHI.isSolved([0, 1, 2, 3, 4]), true);
  assert.strictEqual(kire.NISHIO_KIREHASHI.isSolved(order) || order.join() !== '0,1,2,3,4', true);
}

const oto = load('ai-otetsudai.js');
const ctx = { spots: [], areas: [], visits: {}, me: null, day: '2026-12-20' };
const first = JSON.stringify(oto.NSG_AI_OTETSUDDAI.ideas(ctx));
for (let i = 0; i < 50; i++) assert.strictEqual(JSON.stringify(oto.NSG_AI_OTETSUDDAI.ideas(ctx)), first);
const other = oto.NSG_AI_OTETSUDDAI.ideas(Object.assign({}, ctx, { day: '2026-06-01' }));
assert.strictEqual(other[2].id, 'yasumi');
assert.ok(other[2].text);

const ko = load('ai-kotoba.js', { localStorage: { getItem() { return null; }, setItem(k) { wrote.push(k); } } });
const words = new Set();
for (let i = 0; i < 50; i++) {
  ko.nsgAiKotoba.put && null;
  words.add(ko.nsgAiKotoba.tone('mekubase', i));
  words.add(ko.nsgAiKotoba.tone('saki', i));
  words.add(ko.nsgAiKotoba.tone('yasumi', i));
  words.add(ko.nsgAiKotoba.tone('sanpo', i));
  words.add(ko.nsgAiKotoba.tone('kanHit', i));
}
assert.ok(words.size >= 8);
assert.strictEqual(ko.nsgAiKotoba.more(), false);
assert.ok(ko.nsgAiKotoba.tone('saki', 0).indexOf('見に行く？') >= 0);
console.log(JSON.stringify({ ok: true, words: words.size, tried: mem.tried, writes: wrote.filter(k => k === 'nsg_state').length }));
"""


class AiQaRound4Tests(unittest.TestCase):
    def test_new_lines_stay_inside_the_rules(self):
        blob = "\n".join(
            (ROOT / "nishio-go" / name).read_text(encoding="utf-8")
            for name in (
                "ai-kotoba.js", "ai-mekubase.js", "ai-sakimawari.js", "ai-kangaeru.js",
                "ai-aizuchi.js", "ai-sanpocho.js", "ai-otetsudai.js",
            )
        )
        for word in BANNED:
            self.assertNotIn(word, blob, word)
        self.assertIn("お米を といだ あとは？", blob)
        self.assertIn("稲が 黄金色に なる ころは？", blob)
        self.assertIn("seasonLine", blob)
        self.assertIn("tone", blob)

    def test_long_play_keeps_saves_and_crosses_midnight(self):
        proc = subprocess.run(["node", "-e", NODE, str(ROOT)], capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, proc.stderr)
        data = json.loads(proc.stdout.strip().splitlines()[-1])
        self.assertTrue(data["ok"])
        self.assertGreaterEqual(data["words"], 8)
        self.assertEqual(data["tried"], 50)
        self.assertEqual(data["writes"], 0)

    def test_browser_repeats_fifty_actions_without_growing(self):
        script = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { ({ chromium } = require('playwright-core')); }
const root = process.argv[1];
const files = ['ai-kotoba.js','ai-kotoba-btn.js','ai-kangaeru.js','ai-narabe.js','ai-kirehashi.js','ai-otetsudai.js','ai-sanpocho.js'];
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
  body{margin:0} header.bar{position:fixed;top:0;left:0;right:0;height:52px}
  .tabs{position:fixed;left:0;right:0;bottom:0;height:58px}
  #panel-log{padding:60px 8px 70px} [hidden]{display:none!important}
</style></head><body>
<header class="bar"></header>
<input id="textToggle" type="checkbox">
<nav class="tabs"><button type="button" data-tab="log" id="logTab">きろく</button>
<button type="button" id="locateBtn">現在地</button></nav>
<section id="panel-log"></section>
<div id="intro" hidden></div><div id="bootCover" class="off"></div><div id="reward"></div>
${files.map(n => '<script src="/nishio-go/' + n + '"></script>').join('')}
</body></html>`;
const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u.indexOf('/nishio-go/') === 0 && files.indexOf(u.slice(11)) >= 0) {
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
    await page.addInitScript(() => {
      const raw = sessionStorage.getItem('nsg-bag');
      const bag = raw ? JSON.parse(raw) : { nsg_state: '{"points":4,"visits":{}}' };
      const save = () => sessionStorage.setItem('nsg-bag', JSON.stringify(bag));
      const mem = {
        getItem(k) { return Object.prototype.hasOwnProperty.call(bag, k) ? bag[k] : null; },
        setItem(k, v) { bag[k] = String(v); save(); },
        removeItem(k) { delete bag[k]; save(); }
      };
      Object.defineProperty(window, 'localStorage', { configurable: true, get() { return mem; } });
    });
    await page.goto('http://127.0.0.1:' + port + '/fixture.html', { waitUntil: 'load' });
    await page.waitForFunction(() => document.getElementById('kireOpen') && document.getElementById('aiNarabeOpen') && document.getElementById('aiOtetsudai'));
    const report = await page.evaluate(() => {
      const before = localStorage.getItem('nsg_state');
      const t0 = performance.now();
      let ops = 0;
      const roles = [...document.querySelectorAll('#aiOtetsudai button.ai-role')];
      for (let i = 0; i < 10; i++) {
        document.getElementById('kireOpen').click(); ops++;
        document.getElementById('kireClose').click(); ops++;
        document.getElementById('aiNarabeOpen').click(); ops++;
        document.getElementById('aiNarabeClose').click(); ops++;
        roles[i % roles.length].click(); ops++;
        document.querySelector('#nsgAiKotoba .kb-fab').click(); ops++;
        const box = document.getElementById('textToggle');
        box.checked = !box.checked;
        box.dispatchEvent(new Event('change', { bubbles: true }));
        ops++;
      }
      const ms = Math.round(performance.now() - t0);
      document.getElementById('kireOpen').click();
      return {
        ops, ms, before,
        state: localStorage.getItem('nsg_state'),
        strips: document.querySelectorAll('#kireBoard button').length,
        cards: ['aiNarabe', 'kireCard', 'aiOtetsudai', 'aiSanpocho', 'nsgAiKotoba', 'aiKangaeru'].map((id) => document.querySelectorAll('#' + id).length),
        nodes: document.querySelectorAll('*').length,
        line: (document.querySelector('#aiSanpocho .ai-sanpocho-line') || {}).textContent || ''
      };
    });
    assert.ok(report.ops >= 50, JSON.stringify(report));
    assert.ok(report.ms < 5000, 'slow ' + report.ms);
    assert.equal(report.state, report.before);
    assert.equal(report.strips, 5);
    assert.deepEqual(report.cards, [1, 1, 1, 1, 1, 1]);
    assert.ok(report.nodes < 400, 'nodes ' + report.nodes);
    assert.equal(errors.length, 0, errors.join('\n'));
    await page.evaluate(() => localStorage.setItem('nsg_ai_sanpo_note', '{"v":1,"day":"2026-12-20","narabe":1}'));
    await page.reload({ waitUntil: 'load' });
    const kept = await page.evaluate(() => ({
      state: localStorage.getItem('nsg_state'),
      note: localStorage.getItem('nsg_ai_sanpo_note')
    }));
    assert.equal(kept.state, report.before);
    assert.equal(kept.note, '{"v":1,"day":"2026-12-20","narabe":1}');
    console.log(JSON.stringify({ ok: true, ops: report.ops, ms: report.ms, nodes: report.nodes, strips: report.strips }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((err) => { console.error(err); process.exit(1); });
"""
        proc = subprocess.run(
            ["node", "-e", script, str(ROOT)],
            capture_output=True, text=True,
            env={
                **dict(**{k: v for k, v in __import__("os").environ.items()}),
            },
        )
        self.assertEqual(proc.returncode, 0, proc.stderr[-3000:] + proc.stdout[-1000:])
        data = json.loads(proc.stdout.strip().splitlines()[-1])
        self.assertTrue(data["ok"])
        self.assertGreaterEqual(data["ops"], 50)
