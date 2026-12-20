"""第2弾 #16〜#20（ai2-mode / tasuki / tejun / furikaeri / issei）。

表示・操作、壊れた JSON、nsg_state を書かないこと、320×568 で見切れないことを見る。
ブラウザが無いときは落とす（スキップして通したことにはしない）。
"""
import json
import os
from pathlib import Path
import shutil
import subprocess
import unittest


NAMES = ['ai2-mode', 'ai2-tasuki', 'ai2-tejun', 'ai2-furikaeri', 'ai2-issei']
BANNED = ['最安', 'No.1', '日本一', '最大級', '唯一', '有数', '任天堂', 'カービィ', '懸賞', '賞品']

BROWSER_JS = r"""
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
function loadPw() {
  try { return require('playwright'); } catch (e) {}
  try { return require('playwright-core'); } catch (e) {}
  const extra = process.env.PW_CORE;
  if (extra) return require(extra);
  const cached = path.join(os.homedir(), '.cache', 'ricepia-flow', 'playwright-core');
  return require(cached);
}
const { chromium } = loadPw();
const { leafletDir } = require('./.claude/skills/ricepia-flow/scripts/env.js');
const root = process.argv[1];
const executable = process.argv[2] || process.env.CHROMIUM || '/usr/local/bin/google-chrome';
const leaflet = leafletDir();
const origin = 'http://nishio.test';
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css',
  '.json':'application/json','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml',
  '.mp3':'audio/mpeg','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.webmanifest':'application/manifest+json'};
const sentinel = JSON.stringify({ v: 1, points: 7, visits: { 'f-shokoso': { n: 1, name: '尚古荘' } } });
const harness = `<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="/nishio-go/style.css"></head><body>
<section class="panel" id="panel-log"><h2>きろく</h2></section>
<script>
localStorage.setItem('nsg_state', ${JSON.stringify(sentinel)});
localStorage.setItem('nsg_state_city', '{');
localStorage.setItem('nsg_ai2_mode', '{{{');
localStorage.setItem('nsg_ai2_tasuki', 'null');
localStorage.setItem('nsg_ai2_tejun', '[]');
localStorage.setItem('nsg_ai2_furikaeri', '"x"');
localStorage.setItem('nsg_ai2_issei', '42');
window.__dialogs = 0;
window.alert = () => { window.__dialogs++; };
window.confirm = () => { window.__dialogs++; return false; };
window.prompt = () => { window.__dialogs++; return null; };
</script>
<script src="/nishio-go/ai2-mode.js"></script>
<script src="/nishio-go/ai2-tasuki.js"></script>
<script src="/nishio-go/ai2-tejun.js"></script>
<script src="/nishio-go/ai2-furikaeri.js"></script>
<script src="/nishio-go/ai2-issei.js"></script>
</body></html>`;

function clipReport(expectCount) {
  const want = expectCount || 5;
  const problems = [];
  const panel = document.getElementById('panel-log');
  const w = window.innerWidth;
  const doc = document.documentElement;
  if (doc.scrollWidth > doc.clientWidth + 1) problems.push('doc ' + doc.scrollWidth + '>' + doc.clientWidth);
  if (!panel) { problems.push('no panel'); return { problems, w, cards: [] }; }
  if (panel.scrollWidth > panel.clientWidth + 1) problems.push('panel ' + panel.scrollWidth + '>' + panel.clientWidth);
  const cards = [...document.querySelectorAll('#panel-log .ai2-card')];
  if (cards.length !== want) problems.push('cards ' + cards.length);
  for (const card of cards) {
    card.scrollIntoView({ block: 'center', inline: 'nearest' });
    const r = card.getBoundingClientRect();
    if (r.width < 40) problems.push(card.id + ' width ' + Math.round(r.width));
    if (r.left < -1 || r.right > w + 1) problems.push(card.id + ' x ' + Math.round(r.left) + ',' + Math.round(r.right));
    if (card.scrollWidth > card.clientWidth + 2) problems.push(card.id + ' inner ' + card.scrollWidth + '>' + card.clientWidth);
    card.querySelectorAll('button,input').forEach(el => {
      const b = el.getBoundingClientRect();
      if (b.width < 1 || b.height < 1) return;
      if (b.left < -1 || b.right > w + 1) problems.push((card.id || '') + ' ctrl ' + Math.round(b.left) + ',' + Math.round(b.right));
      if (el.tagName === 'BUTTON' && b.height < 40) problems.push((card.id || '') + ' short ' + Math.round(b.height));
    });
  }
  return { problems, w, h: window.innerHeight, cards: cards.map(c => c.id) };
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: executable || undefined,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
  });
  const errors = [];
  try {
    const context = await browser.newContext({
      viewport: { width: 320, height: 568 },
      isMobile: true, hasTouch: true, serviceWorkers: 'block'
    });
    await context.route('**/*', async route => {
      const u = new URL(route.request().url());
      if (u.origin === origin && u.pathname === '/ai2-harness.html') {
        return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: harness });
      }
      let base = null, rel = null;
      if (u.origin === origin) { base = root; rel = u.pathname; }
      else if (u.origin === 'https://unpkg.com' && u.pathname.startsWith('/leaflet@1.9.4/dist/')) {
        base = leaflet; rel = u.pathname.slice('/leaflet@1.9.4/dist'.length);
      } else return route.fulfill({ status: 204, body: '' });
      const file = path.resolve(base, '.' + decodeURIComponent(rel));
      if (!file.startsWith(path.resolve(base) + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile())
        return route.fulfill({ status: 404, body: '' });
      return route.fulfill({
        status: 200,
        contentType: types[path.extname(file)] || 'application/octet-stream',
        body: fs.readFileSync(file)
      });
    });
    const page = await context.newPage();
    page.on('pageerror', e => errors.push(String(e)));
    await page.goto(origin + '/ai2-harness.html', { waitUntil: 'load', timeout: 30000 });
    await page.waitForSelector('#ai2-issei', { timeout: 10000, state: 'attached' });
    const early = await page.evaluate(() => {
      const ids = [...document.querySelectorAll('#ai2-mode-list li')].map(li => li.getAttribute('data-id'));
      const live = [...document.querySelectorAll('#ai2-furikaeri-live p')].map(p => p.textContent);
      return {
        dialogs: window.__dialogs,
        ids,
        mode: NSG_AI2_MODE.load(),
        stars: NSG_AI2_FURIKAERI.score(),
        live,
        note: document.getElementById('ai2-furikaeri-note').textContent,
        cards: [...document.querySelectorAll('#panel-log .ai2-card')].map(c => c.id),
        state: localStorage.getItem('nsg_state'),
        broken: localStorage.getItem('nsg_state_city')
      };
    });
    await page.click('#ai2-mode [data-mode="jikkuri"]');
    const clipJikkuri = await page.evaluate(clipReport);
    const jikkuri = await page.evaluate(() => ({
      mode: NSG_AI2_MODE.load().mode,
      n: document.querySelectorAll('#ai2-mode-list li').length,
      facts: [...document.querySelectorAll('#ai2-mode-list li .ai2-note')].filter(n => n.textContent.trim()).length,
      pressed: document.querySelector('#ai2-mode [data-mode="jikkuri"]').getAttribute('aria-pressed')
    }));
    await page.click('#ai2-mode-prune');
    await page.click('#ai2-mode [data-mode="saku"]');
    const prunedOff = await page.evaluate(() => ({
      prune: NSG_AI2_MODE.load().pruneVisited,
      ids: [...document.querySelectorAll('#ai2-mode-list li')].map(li => li.getAttribute('data-id'))
    }));
    await page.click('[data-preset="水辺で ひと息"]');
    const tasukiOn = await page.evaluate(() => ({
      text: document.getElementById('ai2-tasuki-current').textContent,
      saved: NSG_AI2_TASUKI.load()
    }));
    await page.click('#ai2-tasuki-receive');
    await page.fill('#ai2-tasuki-input', 'あ'.repeat(31));
    await page.click('#ai2-tasuki-save');
    const tasukiDone = await page.evaluate(() => NSG_AI2_TASUKI.load());
    await page.click('#ai2-tejun [data-goal="ocha"]');
    for (const i of [0, 1, 2]) await page.click('#ai2-tejun [data-step="' + i + '"]');
    const tejunDone = await page.evaluate(() => ({
      data: NSG_AI2_TEJUN.load(),
      msg: document.getElementById('ai2-tejun-msg').textContent,
      dialogs: window.__dialogs
    }));
    await page.click('#ai2-tejun [data-goal="hajime"]');
    const tejunReset = await page.evaluate(() => NSG_AI2_TEJUN.load());
    await page.click('#ai2-issei [data-kind="dir"][data-val="s"]');
    await page.click('#ai2-issei [data-kind="theme"][data-val="mizube"]');
    const filtered = await page.evaluate(() => [...document.querySelectorAll('#ai2-issei-list li')].map(li => ({
      id: li.getAttribute('data-id'), dir: li.getAttribute('data-dir'), theme: li.getAttribute('data-theme')
    })));
    await page.click('#ai2-issei-start');
    const quiz = [];
    for (let n = 0; n < 3; n++) {
      const pick = await page.evaluate(wantOk => {
        const id = NSG_AI2_ISSEI.peek();
        const buttons = [...document.querySelectorAll('#ai2-issei-choices [data-spot]')];
        const el = wantOk ? buttons.find(b => b.getAttribute('data-spot') === id) : buttons.find(b => b.getAttribute('data-spot') !== id);
        return el ? el.getAttribute('data-spot') : '';
      }, n !== 1);
      await page.click('#ai2-issei-choices [data-spot="' + pick + '"]');
      quiz.push(await page.evaluate(() => NSG_AI2_ISSEI.load()));
    }
    const kept = await page.evaluate(() => {
      for (let i = 0; i < 6; i++) document.getElementById('ai2-furikaeri-keep').click();
      return NSG_AI2_FURIKAERI.load().logs.length;
    });
    const clip = await page.evaluate(clipReport);
    const beforeQuota = await page.evaluate(() => ({
      state: localStorage.getItem('nsg_state'),
      broken: localStorage.getItem('nsg_state_city'),
      dialogs: window.__dialogs
    }));
    await page.evaluate(() => {
      const proto = Object.getPrototypeOf(localStorage);
      const setItem = proto.setItem, getItem = proto.getItem;
      proto.setItem = function (k, v) {
        if (String(k).indexOf('nsg_ai2_') === 0) throw new DOMException('quota', 'QuotaExceededError');
        return setItem.call(this, k, v);
      };
      proto.getItem = function (k) {
        if (String(k).indexOf('nsg_ai2_') === 0) throw new DOMException('denied', 'SecurityError');
        return getItem.call(this, k);
      };
    });
    await page.click('#ai2-mode [data-mode="jikkuri"]');
    const quota = await page.evaluate(() => ({
      mode: NSG_AI2_MODE.load().mode,
      pressed: document.querySelector('#ai2-mode [data-mode="jikkuri"]').getAttribute('aria-pressed'),
      state: localStorage.getItem('nsg_state'),
      broken: localStorage.getItem('nsg_state_city')
    }));
    await context.close();

    const real = await browser.newContext({
      viewport: { width: 320, height: 568 },
      isMobile: true, hasTouch: true, serviceWorkers: 'block'
    });
    await real.route('**/*', async route => {
      const u = new URL(route.request().url());
      let base = null, rel = null;
      if (u.origin === origin) { base = root; rel = u.pathname; }
      else if (u.origin === 'https://unpkg.com' && u.pathname.startsWith('/leaflet@1.9.4/dist/')) {
        base = leaflet; rel = u.pathname.slice('/leaflet@1.9.4/dist'.length);
      } else return route.fulfill({ status: 204, body: '' });
      const file = path.resolve(base, '.' + decodeURIComponent(rel));
      if (!file.startsWith(path.resolve(base) + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile())
        return route.fulfill({ status: 404, body: '' });
      return route.fulfill({
        status: 200,
        contentType: types[path.extname(file)] || 'application/octet-stream',
        body: fs.readFileSync(file)
      });
    });
    await real.addInitScript(() => { try { localStorage.setItem('nsg_noauto', '1'); } catch (e) {} });
    const realPage = await real.newPage();
    const realErrors = [];
    realPage.on('pageerror', e => realErrors.push(String(e)));
    await realPage.goto(origin + '/nishio-go.html', { waitUntil: 'load', timeout: 45000 });
    await realPage.waitForSelector('#ai2-issei', { timeout: 45000, state: 'attached' });
    await realPage.evaluate(() => {
      const panel = document.getElementById('panel-log');
      if (panel) panel.hidden = false;
      try { if (window.nishioGo && nishioGo.openTab) nishioGo.openTab('log'); } catch (e) { window.__openTabErr = String(e); }
      if (panel) panel.hidden = false;
    });
    const realClip = await realPage.evaluate(clipReport, 10);
    const ai2Errors = realErrors.filter(e => /ai2-|NSG_AI2/.test(e));
    console.log(JSON.stringify({
      errors, early, jikkuri, clipJikkuri, prunedOff, tasukiOn, tasukiDone, tejunDone, tejunReset,
      filtered, quiz, kept, clip, beforeQuota, quota, realClip, ai2Errors, sentinel
    }));
  } finally { await browser.close(); }
})().catch(e => { console.error(String(e && e.stack || e)); process.exitCode = 1; });
"""


class Ai2BatchB(unittest.TestCase):
    def test_source_rules(self):
        root = Path(__file__).resolve().parents[1]
        html = (root / 'nishio-go.html').read_text(encoding='utf-8')
        block = html.split('var files = [', 1)[1].split('function warm', 1)[0]
        positions = []
        for name in NAMES:
            self.assertIn('"%s"' % name, block, name)
            path = root / 'nishio-go' / (name + '.js')
            self.assertTrue(path.is_file(), str(path))
            positions.append(block.find('"%s"' % name))
            text = path.read_text(encoding='utf-8')
            for word in BANNED:
                self.assertNotIn(word, text, '%s has %s' % (name, word))
            for bad in ('innerHTML', 'insertAdjacentHTML', 'outerHTML', 'getUserMedia', 'DeviceOrientation', 'webkitSpeech'):
                self.assertNotIn(bad, text, '%s has %s' % (name, bad))
            self.assertNotRegex(text, r'fetch\s*\(')
            for line in text.splitlines():
                if 'setItem' in line or 'removeItem' in line:
                    self.assertNotIn('nsg_state', line, line)
            self.assertIn("const KEY = 'nsg_%s'" % name.replace('ai2-', 'ai2_'), text)
        self.assertEqual(positions, sorted(positions))
        for frozen in ('nishio-go/pixel.js', 'nishio-go/game.js', 'nishio-go/meiro.js', 'nishio-go/style.css'):
            self.assertTrue((root / frozen).is_file())

    def test_browser_cards(self):
        root = Path(__file__).resolve().parents[1]
        node = shutil.which('node')
        self.assertIsNotNone(node, 'node が 無い')
        executable = (os.environ.get('CHROMIUM_EXECUTABLE') or os.environ.get('CHROMIUM')
                      or shutil.which('google-chrome') or shutil.which('chromium') or '/usr/local/bin/google-chrome')
        self.assertTrue(Path(executable).exists() or shutil.which(executable), 'ブラウザが 無い: ' + executable)
        env = dict(os.environ)
        pw = Path.home() / '.cache' / 'ricepia-flow' / 'playwright-core'
        if pw.is_dir():
            env['NODE_PATH'] = str(pw) + os.pathsep + env.get('NODE_PATH', '')
            env['PW_CORE'] = str(pw)
        run = subprocess.run([node, '-e', BROWSER_JS, str(root), executable], cwd=root,
                             capture_output=True, text=True, timeout=180, env=env)
        self.assertEqual(run.returncode, 0, (run.stderr or '')[-4000:] + '\n' + (run.stdout or '')[-2000:])
        line = [ln for ln in run.stdout.splitlines() if ln.startswith('{')][-1]
        data = json.loads(line)
        self.assertEqual(data['errors'], [], data['errors'])
        self.assertEqual(data['early']['dialogs'], 0)
        self.assertEqual(data['early']['cards'], ['ai2-mode', 'ai2-tasuki', 'ai2-tejun', 'ai2-furikaeri', 'ai2-issei'])
        self.assertEqual(data['early']['mode']['mode'], 'saku')
        self.assertTrue(data['early']['mode']['pruneVisited'])
        self.assertEqual(len(data['early']['ids']), 2)
        self.assertNotIn('shokoso', data['early']['ids'])
        self.assertEqual(data['early']['stars']['stars'], [3, 2, 1])
        self.assertEqual(data['early']['stars']['snap']['spots'], 1)
        self.assertIn('のんびり ★★★', data['early']['live'][0])
        self.assertIn('名所 1 か所', data['early']['note'])
        self.assertEqual(data['early']['state'], data['sentinel'])
        self.assertEqual(data['early']['broken'], '{')
        self.assertEqual(data['jikkuri']['mode'], 'jikkuri')
        self.assertEqual(data['jikkuri']['pressed'], 'true')
        self.assertEqual(data['jikkuri']['n'], 4)
        self.assertEqual(data['jikkuri']['facts'], 4)
        self.assertEqual(data['clipJikkuri']['problems'], [], data['clipJikkuri'])
        self.assertFalse(data['prunedOff']['prune'])
        self.assertIn('shokoso', data['prunedOff']['ids'])
        self.assertEqual(data['tasukiOn']['text'], '水辺で ひと息')
        self.assertEqual(data['tasukiOn']['saved']['current']['text'], '水辺で ひと息')
        self.assertEqual(data['tasukiDone']['passedCount'], 1)
        text = (data['tasukiDone'].get('current') or {}).get('text') or ''
        self.assertEqual(len(text), 30)
        self.assertEqual(set(text), {'あ'})
        self.assertEqual(data['tejunDone']['dialogs'], 0)
        self.assertEqual(data['tejunDone']['msg'], '3つ そろった。')
        self.assertEqual(data['tejunDone']['data']['doneCount'], 1)
        self.assertEqual(data['tejunDone']['data']['checked'], [True, True, True])
        self.assertEqual(data['tejunReset']['goalId'], 'hajime')
        self.assertEqual(data['tejunReset']['checked'], [False, False, False])
        self.assertEqual(data['tejunReset']['doneCount'], 1)
        self.assertGreaterEqual(len(data['filtered']), 2)
        self.assertTrue(all(row['dir'] == 's' and row['theme'] == 'mizube' for row in data['filtered']))
        self.assertEqual(data['quiz'][0]['cleared'], 1)
        self.assertEqual(data['quiz'][0]['bestStreak'], 1)
        self.assertEqual(data['quiz'][1]['cleared'], 1)
        self.assertEqual(data['quiz'][1]['bestStreak'], 1)
        self.assertEqual(data['quiz'][2]['cleared'], 2)
        self.assertEqual(data['quiz'][2]['bestStreak'], 1)
        self.assertEqual(data['kept'], 5)
        self.assertEqual(data['clip']['problems'], [], data['clip'])
        self.assertEqual(data['clip']['w'], 320)
        self.assertEqual(data['beforeQuota']['state'], data['sentinel'])
        self.assertEqual(data['beforeQuota']['broken'], '{')
        self.assertEqual(data['beforeQuota']['dialogs'], 0)
        self.assertEqual(data['quota']['mode'], 'jikkuri')
        self.assertEqual(data['quota']['pressed'], 'true')
        self.assertEqual(data['quota']['state'], data['sentinel'])
        self.assertEqual(data['quota']['broken'], '{')
        self.assertEqual(data['ai2Errors'], [], data['ai2Errors'])
        self.assertEqual(data['realClip']['problems'], [], data['realClip'])
        self.assertEqual(data['realClip']['w'], 320)


if __name__ == '__main__':
    unittest.main()
