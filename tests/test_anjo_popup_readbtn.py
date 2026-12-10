"""安城 第2周: A2-1 タップ窓に説明＋出典／A2-4 📖ボタンは押したときだけ開く。

直す前のファイルでは popupHtml が名前だけを返し、readGoal ボタンが無いため落ちる。
偽DOM（最小限の createElement/outerHTML）で game.js を VM 実行して確かめる。
"""
import json
import subprocess
import textwrap
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

CODE = textwrap.dedent(r"""
  const fs = require('fs'), vm = require('vm');
  const SRC = fs.readFileSync('anjo-go/game.js', 'utf8');
  const SPOTS = { spots: [
    { id: 'anjo-station', name: '安城駅', lat: 1, lng: 1, desc: '安城の玄関口の駅です。', src: 'https://aichinow.pref.aichi.jp/spots/detail/1/' },
    { id: 'anjo-park', name: '安城公園', lat: 2, lng: 2 },
  ] };
  const flush = async () => { for (let i = 0; i < 10; i++) await new Promise(r => setImmediate(r)); };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  class El {
    constructor(tag) { this.tagName = String(tag).toUpperCase(); this.children = []; this._text = ''; this.className = ''; this.disabled = false; this.hidden = false; this._listeners = {}; this.classList = { add() {}, remove() {} }; this.style = {}; }
    set textContent(v) { this._text = String(v); this.children = []; }
    get textContent() { return this._text + this.children.map(c => c.textContent).join(''); }
    appendChild(c) { this.children.push(c); return c; }
    setAttribute() {}
    addEventListener(k, fn) { this._listeners[k] = fn; }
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
  const els = { destination, walkStatus: new El('p'), toast: new El('div'), komeTalk: new El('p'), pxInfo, pxInfoBody };
  const win = {
    NSG_EDITION: { center: [1, 1], region: { rings: [[[0, 0], [0, 10], [10, 10], [10, 0]]], bbox: {} } },
    ANJO_LINES: { loading: 'LOADING', failed: 'FAILED', done: 'DONE', goal: n => 'GOAL ' + n,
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
    const out = {};
    const spots = win.nishioGo.spots;
    out.n = spots.length;
    out.popupFull = win.nishioGo.popupHtml(spots[0]);
    out.popupBare = win.nishioGo.popupHtml(spots[1]);
    out.popupHttp = win.nishioGo.popupHtml({ name: 'x', desc: 'd', src: 'http://example.com/' });
    out.hasBtn = !!readBtn;
    out.btnLabel = readBtn ? readBtn.textContent : null;
    out.btnDisabledWithGoal = readBtn ? readBtn.disabled : null;
    out.infoHiddenBefore = pxInfo.hidden;
    if (readBtn) readBtn._listeners.click();
    out.infoHiddenAfterClick = pxInfo.hidden;
    out.infoBody = pxInfoBody.innerHTML || '';
    // 行き先を変えても窓は開き直さない
    pxInfo.hidden = true;
    win.nishioGo.popupHtml; // noop
    destination.value = 'f-anjo-park';
    // selectGoal は公開されていないので change イベント相当を直接は叩けない。代わりに到着でも開かないことを見る
    out.infoHiddenAfterGoalChange = pxInfo.hidden;
    // 到着（checkinSpot）でも窓は開かない: guide は安城駅のまま、現在地は中心=駅
    out.checked = win.nishioGo.checkinSpot('f-anjo-station');
    out.infoHiddenAfterArrive = pxInfo.hidden;
    console.log(JSON.stringify(out));
  })().catch(e => { console.error(e); process.exit(1); });
""")


def run_vm():
    import os, tempfile
    fd, tmp = tempfile.mkstemp(suffix='.js')
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as fh:
            fh.write(CODE)
        r = subprocess.run(['node', tmp], cwd=ROOT, capture_output=True, text=True, check=True)
    finally:
        os.unlink(tmp)
    return json.loads(r.stdout)


def test_anjo_popup_and_readbtn():
    out = run_vm()
    assert out['n'] == 2
    # A2-1: 名前＋desc＋出典ホスト名が窓に出る
    assert '安城駅' in out['popupFull']
    assert '安城の玄関口の駅です。' in out['popupFull']
    assert '出典：aichinow.pref.aichi.jp' in out['popupFull']
    assert 'href="https://aichinow.pref.aichi.jp/spots/detail/1/"' in out['popupFull']
    # desc・src が無い spot は名前だけでエラーにならない
    assert '安城公園' in out['popupBare'] and '<p>' not in out['popupBare']
    # https でない src はリンクにしない
    assert '<a ' not in out['popupHttp']
    # A2-4: ボタンは📖1つ、行き先がある間は押せる
    assert out['hasBtn'] and out['btnLabel'] == '📖'
    assert out['btnDisabledWithGoal'] is False
    # 自動では開かない（読み込み直後・到着時）
    assert out['infoHiddenBefore'] is True
    assert out['infoHiddenAfterArrive'] is True
    # 押したときだけ開き、今の行き先の説明が入る
    assert out['infoHiddenAfterClick'] is False
    assert '安城の玄関口の駅です。' in out['infoBody']
