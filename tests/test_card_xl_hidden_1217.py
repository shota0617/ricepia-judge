"""特大カード（card-xl.js）を とじた あと、地図が ふさがった まま に ならない。

pixel.js の mapCovered() は [role="dialog"]:not([hidden]) を 見る。
直す 前の card-xl.js は とじても .on を 外す だけで hidden に しないので、
一度 開いて とじた あと ずっと「ふさがって いる」と 見られ、タップで 歩けず 手本も 出ない。
この 確かめは、小さな DOM の まね で open → close を 動かし、直す 前の ファイルで 落ちる。
"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

CODE = r"""
function El(tag) {
  const cls = new Set(); const attrs = {};
  const el = { tagName: tag, id: '', hidden: false, children: [], style: {},
    classList: { add: c => cls.add(c), remove: c => cls.delete(c), contains: c => cls.has(c), toggle(c, on) { (on === undefined ? !cls.has(c) : on) ? cls.add(c) : cls.delete(c); } },
    setAttribute(k, v) { attrs[k] = String(v); }, getAttribute(k) { return k in attrs ? attrs[k] : null; },
    removeAttribute(k) { delete attrs[k]; },
    addEventListener() {}, removeEventListener() {}, appendChild(c) { this.children.push(c); return c; },
    querySelector() { return El('x'); }, querySelectorAll() { return []; }, focus() {}, remove() {},
    set innerHTML(v) { this._h = v; }, get innerHTML() { return this._h || ''; },
    set textContent(v) { this._t = v; }, get textContent() { return this._t || ''; } };
  return el;
}
const body = El('body'); const head = El('head'); const made = [];
global.window = global;
global.localStorage = { getItem() { return null; }, setItem() {}, removeItem() {} };
global.document = { body, head, readyState: 'complete', addEventListener() {}, removeEventListener() {},
  createElement(t) { const e = El(t); made.push(e); return e; }, getElementById() { return null; },
  querySelector() { return null; }, querySelectorAll() { return []; } };
global.addEventListener = () => {}; global.matchMedia = () => ({ matches: false, addEventListener() {} });
global.requestAnimationFrame = f => setTimeout(f, 0);
require(process.argv[1]);
const X = window.nsgCardXl;
X.open({ id: 'a', name: 'てすと', file: 'a' });
const root = made.find(e => e.id === 'gcXl');
// mapCovered の 見かた：role=dialog で hidden で ない もの が あれば ふさがって いる
const covered = () => !!(root && root.getAttribute('role') === 'dialog' && !root.hidden);
const openNow = covered();
X.close();
console.log(JSON.stringify({ openNow, afterClose: covered(), on: root && root.classList.contains('on') }));
process.exit(0);   // card-xl.js の タイマーで node が 終わらない のを 止める
"""


def test_closed_xl_card_does_not_cover_the_map():
    out = subprocess.run(["node", "-e", CODE, str(ROOT / "nishio-go" / "card-xl.js")],
                         capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr[-800:]
    r = json.loads(out.stdout.strip().splitlines()[-1])
    assert r["openNow"] is True          # 開いて いる 間は ふさぐ（歩きを 止める のは 今の まま）
    assert r["on"] is False
    assert r["afterClose"] is False      # とじたら 地図は あく
