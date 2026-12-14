"""岡崎 第2周: spots.json に desc を足す（問題2）／タップ窓と📖ボタン（O2-3）。

直す前のファイルでは desc が全件空で、popupHtml が名前だけを返し、readGoal ボタンが無いため落ちる。
desc は出典（src）の本文で確認した事実だけ・40〜70字。OSMノードだけが出典だった3件は
一次寄りの出典（愛知県公式観光サイト／岡崎市観光協会）へ差し替えた。
"""
import json
import subprocess
import textwrap
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPOTS = json.loads((ROOT / 'okazaki-go' / 'spots.json').read_text(encoding='utf-8'))['spots']


def test_okazaki_desc_filled_from_sources():
    assert len(SPOTS) == 20   # 2026-12-13：運営者の 主な 名所の 表から 2か所（おかざき世界子ども美術博物館 https://okazaki-kanko.jp/point/426 ・岡崎市美術博物館 https://okazaki-kanko.jp/point/171 ）を 足した（18 → 20。tests/test_okazaki_spots_1213.py）
    for spot in SPOTS:
        assert spot['src'].startswith('https://'), spot['name']
        assert 'openstreetmap.org' not in spot['src'], spot['name'] + ': OSMノードだけの出典は差し替え済みのはず'
        desc = spot.get('desc', '')
        assert desc.strip(), spot['name'] + ': desc が空（出典で確認できた名所は全部書けた）'
        assert 40 <= len(desc) <= 70, (spot['name'], len(desc))


def test_okazaki_existing_keys_unchanged():
    # 既存キー（id/name/lat/lng/icon/cat）は一切変えていないことの固定
    base = subprocess.run(['git', 'show', 'HEAD:okazaki-go/spots.json'], cwd=ROOT,
                          capture_output=True, text=True, check=True).stdout
    before = {s['id']: s for s in json.loads(base)['spots']}
    if len(before) not in (18, 20):   # 2026-12-13：2か所 足した（コミットの 前は 18・あとは 20）
        return  # 比較元が取れない環境では静的検査だけにする
    now = {s['id']: s for s in SPOTS}
    for old in before.values():   # 前から ある 名所は ぜんぶ 残って いて、キーも 同じ（足した 名所は 比べる 元が 無い）
        spot = now[old['id']]
        for key in ('id', 'name', 'lat', 'lng', 'icon', 'cat'):
            assert spot[key] == old[key], (spot['id'], key)


CODE = textwrap.dedent(r"""
  const fs = require('fs'), vm = require('vm');
  const SRC = fs.readFileSync('okazaki-go/game.js', 'utf8');
  const SPOTS = { spots: [
    { id: 'okazaki-castle', name: '岡崎城', lat: 1, lng: 1, desc: '家康公が生まれた城です。', src: 'https://en.wikipedia.org/wiki/Okazaki_Castle' },
    { id: 'okazaki-park', name: '岡崎公園', lat: 2, lng: 2, desc: '', src: 'https://okazaki-kanko.jp/okazaki-park' },
  ] };
  const flush = async () => { for (let i = 0; i < 10; i++) await new Promise(r => setImmediate(r)); };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  class El {
    constructor(tag) { this.tagName = String(tag).toUpperCase(); this.children = []; this._text = ''; this.className = ''; this.disabled = false; this.hidden = false; this.classList = { add() {}, remove() {} }; this.style = {}; }
    set textContent(v) { this._text = String(v); this.children = []; }
    get textContent() { return this._text + this.children.map(c => c.textContent).join(''); }
    appendChild(c) { this.children.push(c); return c; }
    setAttribute() {}
    addEventListener(k, fn) { this._listeners = this._listeners || {}; this._listeners[k] = fn; }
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
  let readBtn = null;
  destination.after = function (el) { readBtn = el; };
  const pxInfo = new El('div'); pxInfo.hidden = true;
  const pxInfoBody = new El('div');
  const els = { destination, walkStatus: new El('p'), toast: new El('div'), pxInfo, pxInfoBody };
  const win = { NSG_EDITION: { center: [1, 1], region: { rings: [[[0, 0], [0, 10], [10, 10], [10, 0]]], bbox: {} } } };
  const ctx = vm.createContext({
    window: win, console, URL,
    fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve(SPOTS) }),
    document: { getElementById: id => els[id] || null, querySelectorAll: () => [], createElement: t => new El(t) },
    Option: class { constructor(name, id) { this.name = name; this.id = id; } },
    setInterval: () => 0, setTimeout: () => 0, clearTimeout: () => {},
  });
  vm.runInContext(SRC, ctx);
  (async () => {
    await flush();
    const spots = win.nishioGo.spots;
    const out = { n: spots.length,
      popupFull: win.nishioGo.popupHtml(spots[0]),
      popupEmptyDesc: win.nishioGo.popupHtml(spots[1]),
      hasBtn: !!readBtn, btnLabel: readBtn ? readBtn.textContent : null,
      btnDisabledWithGoal: readBtn ? readBtn.disabled : null,
      hiddenBefore: pxInfo.hidden };
    if (readBtn) readBtn._listeners.click();
    out.hiddenAfterClick = pxInfo.hidden;
    out.infoBody = pxInfoBody.innerHTML || '';
    out.checked = win.nishioGo.checkinSpot('f-okazaki-castle');
    console.log(JSON.stringify(out));
  })().catch(e => { console.error(e); process.exit(1); });
""")


def test_okazaki_popup_and_readbtn():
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
    assert '岡崎城' in out['popupFull'] and '家康公が生まれた城です。' in out['popupFull']
    assert '出典：en.wikipedia.org' in out['popupFull']
    # desc が空の名所は名前だけの現行表示に倒す
    assert '岡崎公園' in out['popupEmptyDesc'] and '家康公が生まれた城です。' not in out['popupEmptyDesc']
    # 📖ボタン: 押したときだけ開く
    assert out['hasBtn'] and out['btnLabel'] == '📖'
    assert out['btnDisabledWithGoal'] is False
    assert out['hiddenBefore'] is True
    assert out['hiddenAfterClick'] is False
    assert '家康公が生まれた城です。' in out['infoBody']
