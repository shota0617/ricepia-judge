"""下の 案内を しまう（7つの さんぽGO）。

しまった ときは 次の 行き先（名前・距離・矢印）と つまみ だけ。
旬・ほかの 行き先・たんけん・コースは ひらいた とき だけ。
地図の タップは 案内を しまうが、その タップ自体は 止めない。
保存は 書かない。特大カードは 歩いている あいだ出さず、止まって 2.5秒で 出すまま。

この 確かめは、しまう 前の city-pr.js では 落ちる（nsgSheetFold が 無い）。
"""
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CSS = (ROOT / "nishio-go" / "style.css").read_text(encoding="utf-8")
MIN = (ROOT / "nishio-go" / "min" / "style.css").read_text(encoding="utf-8")
SRC = (ROOT / "nishio-go" / "city-pr.js").read_text(encoding="utf-8")
XL = (ROOT / "nishio-go" / "card-xl.js").read_text(encoding="utf-8")


def _fold_css(text):
    a = text.find("/* sheet-fold:")
    b = text.find("/* sheet-fold-end */")
    assert a >= 0 and b > a
    return text[a:b]


def test_collapsed_sheet_css_caps_height_and_hides_the_extra_rows():
    block = _fold_css(CSS)
    assert "max-height:20vh" in block and "max-height:20dvh" in block
    for sel in ("#prNow", "#prCourses", "#komeTalk", "#status:not(.sheet-keep)", ".guide .alts", ".guide .glamps", "#courseNext"):
        assert sel in block
    assert "#sheet.sheet-open .guide .alts{display:flex}" in block
    assert "#e3a42b" in block and "#f6f4ec" in block and "#2f5d3a" in block
    for banned in ("#1f2a5a", "#ffd85a", "#173559", "#162b46"):
        assert banned not in block
    # 配る 用の 写しにも 同じ 上限と しまう 印が ある（コメントは ぬける）
    assert "max-height:20vh" in MIN and "#sheetFold" in MIN and "#sheet.sheet-open .guide .alts{display:flex}" in MIN


def test_fold_does_not_write_storage_or_change_the_big_card():
    assert "setItem" not in SRC
    assert "stopPropagation" not in SRC
    assert ".innerHTML" not in SRC
    assert "const STILL_MS = 2500" in XL
    assert "reason === 'still' && (walking() || mazeOn())" in XL


def test_sheet_starts_closed_and_a_map_tap_collapses_without_swallowing_it():
    subprocess.run(["node", "--check", "nishio-go/city-pr.js"], cwd=ROOT, check=True)
    subprocess.run(["node", "-e", r"""
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const src = fs.readFileSync('nishio-go/city-pr.js', 'utf8');

function El(tag) {
  this.tag = tag; this.id = ''; this.className = ''; this.children = []; this.parentNode = null;
  this.attrs = {}; this.dataset = {}; this.hidden = false; this.disabled = false; this.textContent = '';
  this.type = ''; this.listeners = {};
  const el = this;
  this.classList = {
    contains(c) { return el.className.split(/\s+/).filter(Boolean).includes(c); },
    toggle(c, on) {
      const has = this.contains(c);
      const next = on === undefined ? !has : !!on;
      const set = new Set(el.className.split(/\s+/).filter(Boolean));
      if (next) set.add(c); else set.delete(c);
      el.className = [...set].join(' ');
      return next;
    },
    add(c) { this.toggle(c, true); },
    remove(c) { this.toggle(c, false); },
  };
}
Object.defineProperty(El.prototype, 'firstChild', { get() { return this.children[0] || null; } });
El.prototype.setAttribute = function(k, v) { this.attrs[k] = String(v); if (k === 'id') this.id = String(v); };
El.prototype.appendChild = function(n) {
  if (n.parentNode) n.parentNode.children = n.parentNode.children.filter(c => c !== n);
  n.parentNode = this; this.children.push(n); return n;
};
El.prototype.insertBefore = function(n, ref) {
  if (n.parentNode) n.parentNode.children = n.parentNode.children.filter(c => c !== n);
  n.parentNode = this;
  const i = ref ? this.children.indexOf(ref) : -1;
  if (!ref || i < 0) this.children.push(n);
  else this.children.splice(i, 0, n);
  return n;
};
El.prototype.addEventListener = function(type, fn) { (this.listeners[type] || (this.listeners[type] = [])).push(fn); };
function one(el, s) {
  if (s.startsWith('#')) return el.id === s.slice(1);
  if (s.startsWith('.')) return el.classList.contains(s.slice(1));
  const role = s.match(/^\[role="([^"]+)"\]$/);
  if (role) return el.attrs.role === role[1];
  if (s.startsWith('[') && s.endsWith(']')) return Object.prototype.hasOwnProperty.call(el.attrs, s.slice(1, -1));
  return el.tag === s;
}
El.prototype.closest = function(sel) {
  let n = this;
  while (n && n.closest) {
    if (sel.split(',').some(s => one(n, s.trim()))) return n;
    n = n.parentNode;
  }
  return null;
};
function fire(el, type) {
  const ev = { target: el, defaultPrevented: false, cancelBubble: false,
    preventDefault() { this.defaultPrevented = true; }, stopPropagation() { this.cancelBubble = true; } };
  const path = [];
  let n = el;
  while (n) { path.push(n); n = n.parentNode; }
  for (const node of path) {
    for (const fn of (node.listeners[type] || [])) { fn(ev); if (ev.cancelBubble) return ev; }
  }
  for (const fn of (docListeners[type] || [])) { fn(ev); if (ev.cancelBubble) return ev; }
  return ev;
}
const docListeners = {};
function tree(el, fn) {
  if (fn(el)) return el;
  for (const c of el.children || []) { const r = tree(c, fn); if (r) return r; }
  return null;
}

function boot(kind) {
  const body = new El('body'), head = new El('head'), sheet = new El('section');
  sheet.id = 'sheet'; body.appendChild(sheet);
  const status = new El('div'); status.id = 'status'; sheet.appendChild(status);
  const canvas = new El('canvas'); canvas.id = 'pxCanvas'; body.appendChild(canvas);
  const map = new El('div'); map.id = 'map'; map.className = 'leaflet-container'; body.appendChild(map);
  const dialog = new El('div'); dialog.setAttribute('role', 'dialog'); body.appendChild(dialog);
  let guide = null, dest = null, lab = null, retry = null;
  if (kind === 'nishio') {
    guide = new El('div'); guide.id = 'guide'; sheet.appendChild(guide);
  } else {
    lab = new El('label'); lab.setAttribute('for', 'destination'); lab.textContent = '行き先'; sheet.appendChild(lab);
    dest = new El('select'); dest.id = 'destination'; dest.disabled = true; sheet.appendChild(dest);
    retry = new El('button'); retry.id = 'spotsRetry'; retry.hidden = true; sheet.appendChild(retry);
  }
  const document = {
    readyState: 'complete', body, head,
    createElement: tag => new El(tag),
    createTextNode: t => ({ textContent: t }),
    getElementById: id => tree(body, el => el.id === id),
    querySelector: sel => tree(body, el => sel === 'label[for="destination"]' && el.tag === 'label' && el.attrs.for === 'destination'),
    addEventListener(type, fn) { (docListeners[type] || (docListeners[type] = [])).push(fn); },
  };
  for (const k of Object.keys(docListeners)) docListeners[k] = [];
  const writes = [];
  const window = {
    NSG_EDITION: { id: kind === 'nishio' ? 'nishio' : 'anjo' },
    document,
    localStorage: { getItem: () => null, setItem: (k, v) => { writes.push(k); }, removeItem() {} },
    nishioGo: { me: { lat: 34.86, lng: 137.05 }, guide: { lat: 34.86, lng: 137.08 } },
  };
  vm.runInNewContext(src, { window, document, fetch: () => Promise.resolve({ ok: false }), setInterval() {}, Date, Map, Set, Object, Array, Promise, JSON, Math, isFinite, Number, String });
  return { window, sheet, guide, dest, lab, status, canvas, map, dialog, writes, retry };
}

const n = boot('nishio');
const fold = n.window.nsgSheetFold;
assert.ok(fold, 'nsgSheetFold');
assert.equal(fold.isOpen(), false);
assert.equal(n.sheet.classList.contains('sheet-open'), false);
const handle = n.window.document.getElementById('sheetFold');
assert.equal(handle.attrs['aria-expanded'], 'false');
assert.equal(handle.attrs['aria-label'], 'ほかの 名所を さがす');   // 店主 2026-12-17：つまみの 字は だれにも 同じ
assert.equal(n.window.document.getElementById('sheetDir'), null);
assert.equal(fold.dirMark({ lat: 34.8, lng: 137 }, { lat: 34.9, lng: 137 }), '↑');
assert.equal(fold.dirMark({ lat: 34.8, lng: 137 }, { lat: 34.8, lng: 137.1 }), '→');
assert.equal(fold.tankenOnly('たんけん 51/100'), true);
assert.equal(fold.tankenOnly('👣 たんけん 3/100'), true);
assert.equal(fold.tankenOnly(''), true);
assert.equal(fold.tankenOnly('GPSの誤差が大きめです'), false);

fire(handle, 'click');
assert.equal(fold.isOpen(), true);
assert.equal(handle.attrs['aria-label'], '案内を とじる');
fire(handle, 'click');
assert.equal(fold.isOpen(), false);

fire(n.guide, 'click');
assert.equal(fold.isOpen(), true, '行き先の 行でも ひらく');
fire(n.guide, 'click');
assert.equal(fold.isOpen(), true, 'ひらいた 行を 押しても しまわない');
let altRan = false;
const alt = new El('button'); alt.setAttribute('data-alt', '1'); n.guide.appendChild(alt);
alt.addEventListener('click', () => { altRan = true; });
const altEv = fire(alt, 'click');
assert.equal(altRan, true);
assert.equal(altEv.defaultPrevented, false);
assert.equal(altEv.cancelBubble, false);

let after = false;
n.window.document.addEventListener('click', () => { after = true; });
const mapEv = fire(n.canvas, 'click');
assert.equal(fold.isOpen(), false, '地図の タップで しまう');
assert.equal(after, true, 'うしろの 処理も 走る');
assert.equal(mapEv.defaultPrevented, false);
assert.equal(mapEv.cancelBubble, false);
fold.setOpen(true);
fire(n.map, 'click');
assert.equal(fold.isOpen(), false);
fold.setOpen(true);
fire(n.dialog, 'click');
assert.equal(fold.isOpen(), true, '窓の タップでは しまわない');
fire(handle, 'click');
assert.equal(fold.isOpen(), false);
assert.equal(n.writes.length, 0);

n.status.textContent = 'たんけん 51/100';
fold.tick();
assert.equal(n.status.classList.contains('sheet-keep'), false);
n.status.textContent = 'GPSの誤差が大きめです（約30m）';
fold.tick();
assert.equal(n.status.classList.contains('sheet-keep'), true);

const c = boot('anjo');
const cf = c.window.nsgSheetFold;
assert.equal(cf.isOpen(), false);
assert.equal(c.sheet.classList.contains('sheet-busy'), true, '表が まだ 押せない あいだは 読みこみの 文を 残す');
const dir = c.window.document.getElementById('sheetDir');
assert.ok(dir);
assert.equal(dir.parentNode, c.lab);
cf.tick();
assert.equal(dir.textContent, '→');
c.dest.disabled = false;
cf.tick();
assert.equal(c.sheet.classList.contains('sheet-busy'), false);
c.window.nishioGo.guide = null;
cf.tick();
assert.equal(dir.textContent, '');
assert.equal(c.writes.length, 0);
"""], cwd=ROOT, check=True)
