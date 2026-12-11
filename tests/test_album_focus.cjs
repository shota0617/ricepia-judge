'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const src = fs.readFileSync(process.env.ALBUM_SOURCE || path.join(__dirname, '..', 'nishio-go/gotouchi-cards.js'), 'utf8');
const block = (start, end) => {
  const from = src.indexOf(start);
  const to = src.indexOf(end, from + start.length);
  assert.ok(from >= 0 && to > from);
  return src.slice(from, to);
};

function fixture() {
  const handlers = {}, dexHandlers = {};
  let controls = [], gained = false;
  const doc = {activeElement: null, addEventListener: (name, fn) => {handlers[name] = fn;}};
  const control = (css, dataset = {}) => ({
    dataset, classList: {contains: x => css.split(' ').includes(x)},
    isConnected: true, getClientRects() {return this.disabled || this.hidden ? [] : [{}];},
    focus() {doc.activeElement = this;},
    closest() {return this;},
  });
  const opener = control('album');
  const outside = control('home');
  const close = control('gd-close');
  const tab = control('gd-tab on', {tab: 'all'});
  const map = {...control('map'), click() {}};
  const dex = {
    hidden: true, setAttribute() {}, addEventListener(name, fn) {dexHandlers[name] = fn;},
    contains(el) {return controls.includes(el);},
    querySelectorAll(sel) {
      if (sel === '.gd-grid .gd-cell') return controls.filter(el => el.classList.contains('gd-cell'));
      return controls.filter(el => !el.disabled);
    },
    querySelector(sel) {if (sel === '.gd-close') return close; throw new Error(sel);},
  };
  doc.createElement = () => dex;
  doc.querySelector = sel => sel.includes('data-tab="map"') ? map : sel.includes('data-tab="album"') ? opener : null;
  doc.body = {appendChild() {}};
  doc.activeElement = outside;
  const context = {
    document: doc, ALBUM_PAGE: 60,
    paint(detail) {
      if (doc.activeElement !== tab && doc.activeElement !== close) doc.activeElement = outside;
      if (!detail) {
        controls = [tab, control('gd-tcard', {file:'locked'}), control('gd-cell', {file:'owned'}), close];
      } else {
        const face = control('gd-face gd-flip');
        const back = control('gd-back');
        face.disabled = detail === 'locked' || !gained;
        controls = [tab, face, back, close];
      }
    }
  };
  vm.runInNewContext(
    `let dex = null, detailFile = null, detailBack = false, dexTab, dexEki, dexTheme, dexLimit;
     function paintDex() { paint(detailFile); }
     ` + block('  function buildDex()', '  function paintCount()') +
    block('  function openDex(', '  window.nishioGotouchiCards.open =') +
    'this.open = openDex; this.close = closeDex;', context);
  const click = el => dexHandlers.click({target: el});
  const key = (key, shiftKey = false) => {
    let prevented = false;
    handlers.keydown({key, shiftKey, preventDefault: () => {prevented = true;}, stopPropagation() {}});
    return prevented;
  };
  return {doc, dex, opener, close, outside, tab, click, key,
    open() {context.open({currentTarget: opener});},
    gain() {gained = true;},
    active() {return doc.activeElement;},
    from(cls) {return controls.find(el => el.classList.contains(cls));},
  };
}

test('Tab wraps in both directions and Escape restores the triggering control', () => {
  const f = fixture();
  f.open();
  assert.equal(f.active(), f.tab);
  f.close.focus();
  assert.equal(f.key('Tab'), true);
  assert.equal(f.active(), f.tab);
  assert.equal(f.key('Tab', true), true);
  assert.equal(f.active(), f.close);
  f.outside.focus();
  assert.equal(f.key('Tab'), true);
  assert.equal(f.active(), f.tab);
  assert.equal(f.key('Escape'), true);
  assert.equal(f.dex.hidden, true);
  assert.equal(f.active(), f.opener);
});

test('locked detail focuses its Back button and returns to the same daily card', () => {
  const f = fixture();
  f.open();
  f.from('gd-tcard').focus();
  f.click(f.from('gd-tcard'));
  assert.equal(f.active(), f.from('gd-back'));
  f.click(f.from('gd-back'));
  assert.equal(f.active(), f.from('gd-tcard'));
});

test('owned card keeps focus through a flip, then returns focus to its tile', () => {
  const f = fixture();
  f.gain();
  f.open();
  f.from('gd-cell').focus();
  f.click(f.from('gd-cell'));
  assert.equal(f.active(), f.from('gd-face'));
  f.click(f.from('gd-face'));
  assert.equal(f.active(), f.from('gd-face'));
  f.click(f.from('gd-back'));
  assert.equal(f.active(), f.from('gd-cell'));
});
