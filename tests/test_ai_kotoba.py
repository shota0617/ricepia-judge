"""かるい ことば：短い 案内と、せってい「文字を多めに出す」の 切り替え。

nsg_text_more が オフなら 短い 文、オンなら 少し 足した 文。
遅延読み込みは 既存の ならびの うしろ。nsg_state は 読まない・書かない。
"""
import json
import os
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JS = ROOT / 'nishio-go' / 'ai-kotoba.js'
HTML = (ROOT / 'nishio-go.html').read_text(encoding='utf-8')
SRC = JS.read_text(encoding='utf-8')
BANNED = ['最高', '一番', 'いちばん', '日本一', '世界一', 'No.1', '最安', '最強', '最大', '唯一', '有数',
          '任天堂', 'カービィ', 'マリオ', '公式ロゴ', '西尾市公式']
# 10機能を 同時に 読む。前の 並びは そのまま、うしろに この 順で 足す。
AI_TAIL = [
    'ai-narabe', 'ai-mekubase', 'ai-sakimawari', 'ai-kotoba', 'ai-kotoba-btn',
    'ai-kangaeru', 'ai-aizuchi', 'ai-sanpocho', 'ai-kirehashi', 'ai-otetsudai', 'ai-shiori',
]
PREV_LAZY = [
    'komebanashi', 'michikusa', 'otomo', 'nimotsu', 'yume', 'deai', 'kobore', 'otedama', 'kasa', 'meguri',
    'tsun', 'kage', 'nedoko', 'yuami', 'horidashi', 'chasetsu', 'shimatabi', 'isshiki', 'chochinyoru', 'hazusanpo',
    'kawabe', 'tombolo', 'mangekyo', 'youkoso', 'shirushi', 'monosashi', 'okaeri', 'furusato', 'jokamachi',
    'chatsumi', 'tsutsumi', 'kiri', 'shopmap', 'shomai', 'idlecard',
    'movie', 'dots', 'photodots', 'dotlike', 'godot-field', 'gotouchi-cards',
]


def node(code, timeout=30):
    env = os.environ.copy()
    extra = Path('/tmp/nsg-pw/node_modules')
    if extra.exists():
        env['NODE_PATH'] = str(extra) + (os.pathsep + env['NODE_PATH'] if env.get('NODE_PATH') else '')
    out = subprocess.run(['node', '-e', code], cwd=ROOT, capture_output=True, text=True, timeout=timeout, env=env)
    assert out.returncode == 0, out.stderr[-1200:]
    return json.loads(out.stdout.strip().splitlines()[-1])


class AiKotobaTests(unittest.TestCase):
    def test_file_is_small_and_loads_after_existing_features(self):
        size = JS.stat().st_size
        self.assertLessEqual(size, 10 * 1024, 'ai-kotoba.js は %d バイト' % size)
        self.assertGreater(size, 500)
        m = re.search(r'var files = \[([^\]]*)\]', HTML)
        self.assertTrue(m)
        names = re.findall(r'"([\w-]+)"', m.group(1))
        self.assertEqual([n for n in names if n not in AI_TAIL], PREV_LAZY)
        self.assertEqual([n for n in names if n in AI_TAIL], AI_TAIL)
        self.assertLess(names.index('gotouchi-cards'), names.index('ai-kotoba'))
        loader, = [s for s in re.findall(r'<script>(.*?)</script>', HTML, re.S) if 'var files = [' in s]
        run = r"""
const assert = require('node:assert/strict'), vm = require('node:vm'), fs = require('node:fs');
const paths = [], pending = [];
let load;
const window = { addEventListener(event, fn) { assert.equal(event, 'load'); load = fn; } };
const document = { readyState: 'loading', createElement() { return {}; },
  body: { appendChild(el) { paths.push(el.src); pending.push(el); } } };
vm.runInNewContext(%s, {window, document}, {timeout: 1000});
load();
while (pending.length) { const el = pending.shift(); if (paths.length === 1) el.onerror(); else el.onload(); }
console.log(JSON.stringify(paths));
""" % json.dumps(loader)
        paths = node(run)
        first = ['photodots', 'gotouchi-cards']
        order = first + [n for n in names if n not in first]
        want = []
        for n in order:
            src = 'nishio-go/%s.js' % n
            if n.startswith('ai-'):
                src += '?v=ai12'
            if not want:
                want.append(src)
                want.append(src + ('&r=1' if '?' in src else '?r=1'))
            else:
                want.append(src)
        want += [
            'nishio-go/ai2-tsunagari.js', 'nishio-go/ai2-tenohira.js', 'nishio-go/ai2-rensa.js',
            'nishio-go/ai2-waza.js', 'nishio-go/ai2-houiban.js',
        ]
        self.assertEqual(paths, want)
        self.assertLess(paths.index('nishio-go/idlecard.js'), paths.index('nishio-go/ai-kotoba.js?v=ai12'))
        self.assertLess(paths.index('nishio-go/gotouchi-cards.js'), paths.index('nishio-go/ai-kotoba.js?v=ai12'))

    def test_source_stays_local_and_plain(self):
        for word in BANNED:
            self.assertNotIn(word, SRC, word)
        for bad in ('setItem', 'removeItem', 'nsg_state', 'nsg_ai_', 'fetch(', 'XMLHttpRequest', 'WebSocket',
                    'sendBeacon', 'aria-live', 'getUserMedia', 'webkitSpeech', 'geolocation'):
            self.assertNotIn(bad, SRC, bad)
        self.assertIn('nsg_text_more', SRC)
        self.assertIn('prefers-reduced-motion', SRC)
        css = SRC[SRC.index('var CSS'):SRC.index('].join')]
        for sel in ('.simple', 'body', '.tx', '.tabs', '.brand'):
            self.assertNotIn(sel, css, sel)
        # 配る 用の 見た目（style.css の body.simple）は この 機能では 変えない
        self.assertNotIn('ai-kotoba', (ROOT / 'nishio-go' / 'style.css').read_text(encoding='utf-8'))
        self.assertNotIn('aiKotoba', (ROOT / 'nishio-go' / 'game.js').read_text(encoding='utf-8'))

    def test_short_when_off_and_longer_when_on(self):
        r = node(DOM + r"""
const before = bag.nsg_state;
const off = K.text('walk');
bag.nsg_text_more = '1';
const on = K.text('walk');
bag.nsg_text_more = '0';
const back = K.text('walk');
const line = K.line('walk');
const ids = K.ids();
const lens = {};
ids.forEach(id => { const row = K.line(id); lens[id] = [Array.from(row.short).length, Array.from(row.long).length, row.long.startsWith(row.short)]; });
console.log(JSON.stringify({ off, on, back, line, lens, state: bag.nsg_state === before, writes, cls: document.body.className }));
""")
        self.assertEqual(r['off'], r['line']['short'])
        self.assertEqual(r['on'], r['line']['long'])
        self.assertEqual(r['back'], r['line']['short'])
        self.assertGreater(len(r['on']), len(r['off']))
        self.assertTrue(r['on'].startswith(r['off']))
        self.assertEqual(r['lens']['walk'][0], 20)
        for id, (short_n, long_n, prefix) in r['lens'].items():
            self.assertGreaterEqual(short_n, 16, id)
            self.assertLessEqual(short_n, 24, id)
            self.assertGreater(long_n, short_n, id)
            self.assertLessEqual(long_n, 48, id)
            self.assertTrue(prefix, id)
        self.assertTrue(r['state'])
        self.assertEqual(r['writes'], [])
        self.assertEqual(r['cls'], 'simple extra')

    def test_toggle_broken_storage_intro_and_dialog(self):
        r = node(DOM + r"""
const state0 = bag.nsg_state;
const introCard = !!document.getElementById('aiKotoba');
intro.hidden = true;
K.place();
const card = document.getElementById('aiKotoba');
const short = document.getElementById('aiKotobaLine').textContent;
box.checked = true;
(box.listeners.change || []).forEach(fn => fn({ target: box }));
const long = document.getElementById('aiKotobaLine').textContent;
const parent = card.parentNode && card.parentNode.id;
dialog.hidden = false;
K.place();
const hiddenByDialog = card.hidden === true;
dialog.hidden = true;
K.place();
const shownAgain = card.hidden === false;
(document.getElementById('aiKotobaClose').listeners.click || []).forEach(fn => fn({}));
const closed = card.hidden === true;
K.place();
const stays = card.hidden === true;
throwGet = true;
let threw = false;
try { K.text('walk'); } catch (e) { threw = true; }
const brokenShort = K.text('narabe');
console.log(JSON.stringify({
  introCard, has: !!card, short, long, parent, hiddenByDialog, shownAgain, closed, stays, threw,
  brokenShort, state: bag.nsg_state === state0, writes, cls: document.body.className,
  pos: (document.getElementById('aiKotobaCss').textContent.indexOf('position:static') >= 0),
  min: /min-height:48px/.test(K.css), live: K.css.indexOf('aria-live') < 0
}));
""")
        self.assertFalse(r['introCard'])
        self.assertTrue(r['has'])
        self.assertIn('近くの 道を ゆっくり 歩こう', r['short'])
        self.assertNotIn('いそがなくて', r['short'])
        self.assertIn('いそがなくて いいよ', r['long'])
        self.assertEqual(r['parent'], 'panel-log')
        self.assertTrue(r['hiddenByDialog'] and r['shownAgain'] and r['closed'] and r['stays'])
        self.assertFalse(r['threw'])
        # 押した あとに 保存が こわれても、いま 選んだ 文は のこる（書きもどしは しない）
        self.assertEqual(r['brokenShort'], 'じゅんばんを タップで いれかえよう。まちがえても そのまま')
        self.assertTrue(r['state'])
        self.assertEqual(r['writes'], [])
        self.assertEqual(r['cls'], 'simple extra')
        self.assertTrue(r['pos'] and r['min'] and r['live'])

    def test_loading_and_boot_cover_hold_the_card(self):
        r = node(DOM + r"""
intro.hidden = true;
document.readyState = 'loading';
K.place();
const duringLoad = !!document.getElementById('aiKotoba');
document.readyState = 'complete';
const boot = el('div'); boot.id = 'bootCover'; boot.className = '';
K.place();
const duringBoot = !!document.getElementById('aiKotoba');
boot.className = 'off';
K.place();
console.log(JSON.stringify({ duringLoad, duringBoot, after: !!document.getElementById('aiKotoba'), writes }));
""")
        self.assertFalse(r['duringLoad'])
        self.assertFalse(r['duringBoot'])
        self.assertTrue(r['after'])
        self.assertEqual(r['writes'], [])

    def test_unreadable_storage_starts_with_the_short_line(self):
        src = DOM.replace('let throwGet = false;', 'let throwGet = true;')
        r = node(src + r"""
intro.hidden = true;
K.place();
console.log(JSON.stringify({ line: document.getElementById('aiKotobaLine').textContent, writes, state: bag.nsg_state }));
""")
        self.assertEqual(r['line'], 'きょうは 近くの 道を ゆっくり 歩こう')
        self.assertEqual(r['writes'], [])
        self.assertEqual(r['state'], '{"pts":3,"visits":[]}')

    def test_put_is_memory_only(self):
        r = node(DOM + r"""
const ok = K.put('mine', 'あたらしい 短い 文です', 'あたらしい 短い 文です。すこし 足した');
const bad = K.put('mine', '短い', 'べつの 文');
bag.nsg_text_more = '1';
console.log(JSON.stringify({ ok, bad, on: K.text('mine'), offKey: Object.keys(bag), writes }));
""")
        self.assertTrue(r['ok'])
        self.assertFalse(r['bad'])
        self.assertEqual(r['on'], 'あたらしい 短い 文です。すこし 足した')
        self.assertNotIn('nsg_ai_kotoba', r['offKey'])
        self.assertEqual(r['writes'], [])

    @unittest.skipUnless(Path('/usr/bin/google-chrome-stable').exists() or Path('/usr/bin/google-chrome').exists(), 'Chrome が ない')
    def test_layout_on_a_small_phone_and_simple_look_stays(self):
        r = node(LAYOUT, timeout=60)
        self.assertTrue(r.get('ok'), r.get('skip') or r)
        self.assertGreaterEqual(r['h'], 44, r)
        self.assertLessEqual(r['right'], 320.5, r)
        self.assertGreaterEqual(r['left'], -0.5)
        self.assertLessEqual(r['bottom'], r['panelBottom'] + 1)
        self.assertGreaterEqual(r['top'], r['panelTop'] - 1)
        self.assertEqual(r['pos'], 'static')
        self.assertEqual(r['tx'], 'none')
        self.assertEqual(r['cls'], 'simple')
        self.assertEqual(r['state'], '{"pts":7,"visits":[1]}')
        self.assertEqual(r['http'], [])
        self.assertEqual(r['short'], 'きょうは 近くの 道を ゆっくり 歩こう')
        self.assertIn('いそがなくて いいよ', r['long'])
        self.assertEqual(r['anim'], 'none')
        self.assertFalse(r['live'])
        self.assertEqual(r['hiddenBox'], None)


DOM = r"""
const fs = require('fs'), vm = require('vm');
const bag = { nsg_state: '{"pts":3,"visits":[]}', nsg_text_more: '0' };
const writes = [];
let throwGet = false;
const localStorage = {
  getItem(k) { if (throwGet) throw new Error('broken'); return Object.prototype.hasOwnProperty.call(bag, k) ? bag[k] : null; },
  setItem(k, v) { writes.push(k); bag[k] = String(v); },
  removeItem(k) { writes.push('rm:' + k); delete bag[k]; }
};
const nodes = {};
function el(tag) {
  const n = { tag, children: [], hidden: false, checked: false, className: '', textContent: '', type: '', parentNode: null, listeners: {}, role: '' };
  let id = '';
  Object.defineProperty(n, 'id', { get() { return id; }, set(v) { if (id && nodes[id] === n) delete nodes[id]; id = String(v); nodes[id] = n; } });
  n.classList = { contains(c) { return n.className.split(/\s+/).indexOf(c) >= 0; } };
  n.addEventListener = (t, fn) => { (n.listeners[t] = n.listeners[t] || []).push(fn); };
  n.appendChild = (ch) => { n.children.push(ch); ch.parentNode = n; return ch; };
  n.setAttribute = (k, val) => { if (k === 'id') n.id = val; else n[k] = val; };
  return n;
}
const document = {
  readyState: 'complete',
  head: el('head'),
  body: el('body'),
  getElementById(id) { return nodes[id] || null; },
  createElement: el,
  querySelectorAll(sel) { return sel === '[role="dialog"]' ? Object.values(nodes).filter(n => n.role === 'dialog') : []; },
  addEventListener() {}
};
document.documentElement = document.head;
document.body.className = 'simple extra';
const intro = el('div'); intro.id = 'intro'; intro.hidden = false;
const log = el('section'); log.id = 'panel-log'; log.hidden = true;
const box = el('input'); box.id = 'textToggle'; box.checked = false;
const dialog = el('div'); dialog.id = 'howto'; dialog.role = 'dialog'; dialog.hidden = true;
const window = {};
vm.runInContext(fs.readFileSync('nishio-go/ai-kotoba.js', 'utf8'), vm.createContext({ window, document, localStorage, console, setInterval, clearInterval }), { filename: 'ai-kotoba.js' });
const K = window.nsgAiKotoba;
"""


LAYOUT = r"""
const fs = require('fs');
let chromium;
try { chromium = require('playwright').chromium; }
catch (e) { try { chromium = require('playwright-core').chromium; } catch (e2) { console.log(JSON.stringify({ skip: 'playwright なし' })); process.exit(0); } }
(async () => {
  const opts = { headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] };
  const chrome = fs.existsSync('/usr/bin/google-chrome-stable') ? '/usr/bin/google-chrome-stable' : (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : '');
  if (chrome) opts.executablePath = chrome;
  const browser = await chromium.launch(opts);
  const page = await browser.newPage({ viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const hits = [];
  page.on('request', req => {
    const u = req.url();
    if (/^https?:/i.test(u) && u.indexOf('http://127.0.0.1:') !== 0) hits.push(u);
  });
  const html = `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"/><style>
    body{margin:0}.simple .tx{display:none}.simple .brand .tx{display:inline}
    #panel-log{position:fixed;top:52px;left:0;right:0;bottom:58px;overflow-y:auto;padding:16px 16px 32px;box-sizing:border-box}
    .card{background:#fff;border:1px solid #ddd;border-radius:12px;padding:12px;margin-bottom:10px}
    .filler{height:90px}
  </style></head><body class="simple">
    <span class="tx" id="sampleTx">サンプル</span>
    <div id="intro" hidden></div>
    <section id="panel-log" hidden><div class="filler"></div><div class="filler"></div><div class="filler"></div><div class="filler"></div><div class="filler"></div><div class="filler"></div><div class="filler"></div><div class="filler"></div></section>
    <input id="textToggle" type="checkbox"/>
  </body></html>`;
  const http = require('http');
  const server = http.createServer((req, res) => { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(html); });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('http://127.0.0.1:' + server.address().port + '/');
  await page.setViewportSize({ width: 320, height: 568 });
  await page.evaluate(s => { localStorage.setItem('nsg_state', s); localStorage.setItem('nsg_text_more', '0'); }, '{"pts":7,"visits":[1]}');
  const hiddenBox = await page.evaluate(async (src) => {
    const s = document.createElement('script'); s.text = src; document.body.appendChild(s);
    const b = document.getElementById('aiKotobaClose');
    if (!b) return 'missing';
    const r = b.getBoundingClientRect();
    return (r.width === 0 && r.height === 0) ? null : { w: r.width, h: r.height };
  }, fs.readFileSync('nishio-go/ai-kotoba.js', 'utf8'));
  await page.evaluate(() => { document.getElementById('panel-log').hidden = false; });
  await page.locator('#aiKotobaClose').scrollIntoViewIfNeeded();
  const box = await page.locator('#aiKotobaClose').boundingBox();
  const info = await page.evaluate(() => {
    const p = document.getElementById('panel-log').getBoundingClientRect();
    const card = document.getElementById('aiKotoba');
    return {
      panelTop: p.top, panelBottom: p.bottom, panelRight: p.right, panelWidth: p.width,
      inner: window.innerWidth, pos: getComputedStyle(card).position,
      tx: getComputedStyle(document.getElementById('sampleTx')).display,
      cls: document.body.className, anim: getComputedStyle(card).animationName,
      live: !!document.querySelector('[aria-live]'),
      short: document.getElementById('aiKotobaLine').textContent,
      state: localStorage.getItem('nsg_state')
    };
  });
  await page.evaluate(() => {
    const box = document.getElementById('textToggle');
    box.checked = true;
    box.dispatchEvent(new Event('change'));
  });
  const after = await page.evaluate(() => ({
    long: document.getElementById('aiKotobaLine').textContent,
    cls: document.body.className,
    tx: getComputedStyle(document.getElementById('sampleTx')).display,
    state: localStorage.getItem('nsg_state')
  }));
  await browser.close();
  server.close();
  console.log(JSON.stringify({ ok: true, hiddenBox, h: box.height, left: box.x, right: box.x + box.width, top: box.y, bottom: box.y + box.height, http: hits, ...info, ...after }));
})().catch(e => { console.log(JSON.stringify({ ok: false, skip: String(e && e.message || e) })); process.exit(0); });
"""


if __name__ == '__main__':
    unittest.main()
