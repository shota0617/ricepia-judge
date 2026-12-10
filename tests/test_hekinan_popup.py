"""碧南 第2周 H2-2: タップ窓に説明＋出典を出す。

直す前のファイルでは popupHtml が名前だけを返すため落ちる。
偽DOM（最小限）で game.js を VM 実行して確かめる。
"""
import json
import subprocess
import textwrap
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

CODE = textwrap.dedent(r"""
  const fs = require('fs'), vm = require('vm');
  const SRC = fs.readFileSync('hekinan-go/game.js', 'utf8');
  const SPOTS = { spots: [
    { id: 'hekinan-station', name: '碧南駅', lat: 1, lng: 1, desc: '碧南の玄関口の駅です。', src: 'https://aichinow.pref.aichi.jp/spots/detail/2/' },
    { id: 'mugaen', name: '無我苑', lat: 2, lng: 2 },
  ] };
  const flush = async () => { for (let i = 0; i < 10; i++) await new Promise(r => setImmediate(r)); };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  class El {
    constructor(tag) { this.tagName = String(tag).toUpperCase(); this.children = []; this._text = ''; this.className = ''; this.disabled = false; this.hidden = false; this.classList = { add() {}, remove() {} }; this.style = {}; }
    set textContent(v) { this._text = String(v); this.children = []; }
    get textContent() { return this._text + this.children.map(c => c.textContent).join(''); }
    appendChild(c) { this.children.push(c); return c; }
    setAttribute() {}
    addEventListener() {}
    get outerHTML() {
      const attrs = [];
      if (this.className) attrs.push('class="' + esc(this.className) + '"');
      if (this.href) attrs.push('href="' + esc(this.href) + '"');
      if (this.target) attrs.push('target="' + esc(this.target) + '"');
      if (this.rel) attrs.push('rel="' + esc(this.rel) + '"');
      const inner = this.children.length ? this.children.map(c => c.outerHTML).join('') : esc(this._text);
      const t = this.tagName.toLowerCase();
      return '<' + t + (attrs.length ? ' ' + attrs.join(' ') : '') + '>' + inner + '</' + t + '>';
    }
  }
  const destination = new El('select');
  destination.options = []; destination.value = ''; destination.selectedOptions = [{}];
  destination.add = function (o) { this.options.push(o); };
  const els = { destination, walkStatus: new El('p'), toast: new El('div'), komeTalk: new El('p') };
  const win = {
    NSG_EDITION: { center: [1, 1], region: { rings: [[[0, 0], [0, 10], [10, 10], [10, 0]]], bbox: {} } },
    HEKINAN_LINES: { loading: 'LOADING', failed: 'FAILED', done: 'DONE', goal: n => 'GOAL ' + n,
                     arrive: n => 'ARRIVE ' + n, idle: ['x'], howto: [],
                     festival: () => '', festivalNow: () => '', festivalHere: () => '' },
  };
  const ctx = vm.createContext({
    window: win, console, URL,
    fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve(SPOTS) }),
    AbortController,
    document: { getElementById: id => els[id] || null, querySelectorAll: () => [], createElement: t => new El(t) },
    Option: class { constructor(name, id) { this.name = name; this.id = id; } },
    setInterval: () => 0, setTimeout: () => 0, clearTimeout: () => {},
  });
  vm.runInContext(SRC, ctx);
  (async () => {
    await flush();
    const spots = win.nishioGo.spots;
    console.log(JSON.stringify({
      n: spots.length,
      popupFull: win.nishioGo.popupHtml(spots[0]),
      popupBare: win.nishioGo.popupHtml(spots[1]),
      popupHttp: win.nishioGo.popupHtml({ name: 'x', desc: 'd', src: 'http://example.com/' }),
    }));
  })().catch(e => { console.error(e); process.exit(1); });
""")


def test_hekinan_popup():
    import os, tempfile
    fd, tmp = tempfile.mkstemp(suffix='.js')
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as fh:
            fh.write(CODE)
        r = subprocess.run(['node', tmp], cwd=ROOT, capture_output=True, text=True, check=True)
    finally:
        os.unlink(tmp)
    out = json.loads(r.stdout)
    assert out['n'] == 2
    assert '碧南駅' in out['popupFull']
    assert '碧南の玄関口の駅です。' in out['popupFull']
    assert '出典：aichinow.pref.aichi.jp' in out['popupFull']
    assert 'href="https://aichinow.pref.aichi.jp/spots/detail/2/"' in out['popupFull']
    assert '無我苑' in out['popupBare'] and '<p>' not in out['popupBare']
    assert '<a ' not in out['popupHttp']
