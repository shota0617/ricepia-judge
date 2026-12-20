"""Phase 4 Round 8：朝昼夕夜、きれはしの 1手ヒント、控えめな 達成。"""
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BANNED = ["最安", "No.1", "日本一", "最大級", "唯一", "有数", "一番", "いちばん"]

NODE = r"""
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const root = process.argv[1];
const sb = { console, Math, JSON, Object, Array, Number, String, isFinite, Date,
  setTimeout() { return 1; }, clearTimeout() {}, setInterval() { return 1; }, clearInterval() {} };
sb.globalThis = sb; sb.window = sb; sb.global = sb;
vm.runInNewContext(fs.readFileSync(root + '/nishio-go/ai-shiori.js', 'utf8'), sb, { filename: 'ai-shiori.js' });
vm.runInNewContext(fs.readFileSync(root + '/nishio-go/ai-kirehashi.js', 'utf8'), sb, { filename: 'ai-kirehashi.js' });
const S = sb.nsgAiShiori;
function at(month, hour) { return new Date(2026, month - 1, 15, hour, 0, 0); }
const cases = [
  [4, 8, '朝', '春'],
  [7, 13, '昼', '夏'],
  [10, 17, '夕', '秋'],
  [1, 22, '夜', '冬']
];
cases.forEach((row) => {
  const x = S.mood(at(row[0], row[1]));
  assert.strictEqual(x.part, row[2], row.join('-'));
  assert.strictEqual(x.season, row[3], row.join('-'));
  const long = S.moodLine(at(row[0], row[1]), false);
  const short = S.moodLine(at(row[0], row[1]), true);
  assert.ok(long.indexOf(row[2]) >= 0 && long.indexOf(row[3]) >= 0, long);
  assert.strictEqual(short, row[2] + 'の ' + row[3]);
  assert.ok(short.length < long.length);
});
const pair = S.NISHIO_KIREHASHI ? null : sb.NISHIO_KIREHASHI.hintMove([1, 0, 2, 3, 4]);
assert.deepStrictEqual(JSON.parse(JSON.stringify(sb.NISHIO_KIREHASHI.hintMove([1, 0, 2, 3, 4]))), [0, 1]);
assert.strictEqual(sb.NISHIO_KIREHASHI.hintMove([0, 1, 2, 3, 4]), null);
console.log(JSON.stringify({ ok: true, night: S.moodLine(at(1, 22), false) }));
"""


class AiQaRound8Tests(unittest.TestCase):
    def test_day_part_season_and_one_move_hint(self):
        blob = "\n".join((ROOT / "nishio-go" / n).read_text(encoding="utf-8")
                         for n in ("ai-shiori.js", "ai-sakimawari.js", "ai-aizuchi.js", "ai-sanpocho.js", "ai-kirehashi.js"))
        for word in BANNED:
            self.assertNotIn(word, blob, word)
        self.assertIn("prefers-reduced-motion:reduce", (ROOT / "nishio-go" / "ai-shiori.js").read_text(encoding="utf-8").replace(" ", ""))
        proc = subprocess.run(["node", "-e", NODE, str(ROOT)], capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, proc.stderr)
        data = json.loads(proc.stdout.strip().splitlines()[-1])
        self.assertTrue(data["ok"])
        self.assertIn("夜", data["night"])
        self.assertIn("冬", data["night"])

    def test_hint_button_and_still_celebration(self):
        script = r"""
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { ({ chromium } = require('playwright-core')); }
const root = process.argv[1];
const files = ['ai-kirehashi.js', 'ai-shiori.js', 'ai-narabe.js', 'ai-kangaeru.js'];
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><style>
  body{margin:0} header.bar{position:fixed;top:0;left:0;right:0;height:52px}
  .tabs{position:fixed;left:0;right:0;bottom:0;height:58px}
  #panel-log{position:fixed;top:52px;left:0;right:0;bottom:58px;overflow:auto}
  [hidden]{display:none!important} h2{margin:8px}
</style></head><body>
<header class="bar"></header>
<nav class="tabs"><button type="button">きろく</button></nav>
<section id="panel-log"><h2>きろく</h2></section>
<div id="intro" hidden></div><div id="bootCover" class="off"></div><div id="reward"></div>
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
    await page.waitForSelector('#kireOpen');
    for (const [w, h] of [[320, 568], [568, 320]]) {
      await page.setViewportSize({ width: w, height: h });
      const fit = await page.evaluate(() => {
        document.getElementById('kireOpen').click();
        document.getElementById('kireHintBtn').click();
        const b = document.getElementById('kireHintBtn').getBoundingClientRect();
        const c = document.getElementById('kireClose').getBoundingClientRect();
        return {
          label: document.getElementById('kireHintBtn').getAttribute('aria-label'),
          hints: document.querySelectorAll('#kireBoard .is-hint').length,
          bh: b.height, bt: b.top, bb: b.bottom, bl: b.left, br: b.right,
          ct: c.top, cb: c.bottom, iw: innerWidth, ih: innerHeight
        };
      });
      assert.equal(fit.label, '1手ヒント');
      assert.equal(fit.hints, 2);
      assert.ok(fit.bh >= 44, JSON.stringify(fit));
      assert.ok(fit.bt >= -1 && fit.bb <= fit.ih + 1 && fit.bl >= -1 && fit.br <= fit.iw + 1, JSON.stringify(fit));
      assert.ok(fit.ct >= -1 && fit.cb <= fit.ih + 1, JSON.stringify(fit));
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const still = await page.evaluate(() => {
      document.getElementById('kireDone').className = 'is-yay';
      document.getElementById('kireDone').hidden = false;
      const cs = getComputedStyle(document.getElementById('kireDone'));
      return { anim: cs.animationName, text: document.getElementById('kireDone').textContent };
    });
    assert.equal(still.text, 'そろった');
    assert.ok(still.anim === 'none' || still.anim === '', JSON.stringify(still));
    assert.equal(errors.length, 0, errors.join('\n'));
    console.log(JSON.stringify({ ok: true, anim: still.anim }));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((err) => { console.error(err); process.exit(1); });
"""
        proc = subprocess.run(["node", "-e", script, str(ROOT)], capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, proc.stderr[-2500:] + proc.stdout[-600:])
        data = json.loads(proc.stdout.strip().splitlines()[-1])
        self.assertTrue(data["ok"])
