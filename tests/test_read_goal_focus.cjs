'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');

for (const bundle of ['pixel.js', 'min/pixel.js']) test(bundle + ' only gives the reading popup keyboard focus', () => {
  const file = path.join(process.env.PIXEL_BASE || path.join(__dirname, '..', 'nishio-go'), bundle);
  const js = fs.readFileSync(file, 'utf8');
  const begin = js.indexOf('if (window.ResizeObserver) { const ro = new ResizeObserver(pxInfoReplace);');
  const end = js.indexOf('G.onModeChange(updatePad);', begin);
  assert.ok(begin >= 0 && end > begin);
  const events = {};
  const doc = {activeElement: null, addEventListener(name, fn) {events[name] = fn;}};
  const button = match => ({
    isConnected: true, closest: s => s === match,
    getClientRects() {return [{}];},
    focus() {doc.activeElement = this;},
  });
  const book = button('#readGoal'), close = button('[data-close]'), source = button('a[href]');
  book.closest = s => s === '#readGoal' ? book : null;
  const body = {firstElementChild: null};
  const panel = {
    hidden: true, querySelector: () => close, querySelectorAll: () => [source, close],
    addEventListener(name, fn) {this.onclose = fn;},
    click() {this.onclose({target: this});},
  };
  const elements = {pxInfo: panel, pxInfoBody: body};
  vm.runInNewContext(js.slice(begin, end), {
    document: doc, window: {}, $: id => elements[id],
    mzArrive: {call: ''}, sight: {n: 0},
  });
  function openReader() {
    panel.hidden = false; body.firstElementChild = {};
    book.focus();
    events.click?.({target: book});
  }
  function key(key, shiftKey = false) {
    let prevented = false;
    events.keydown?.({key, shiftKey, preventDefault() {prevented = true;}, stopPropagation() {}});
    return prevented;
  }

  openReader();
  assert.equal(doc.activeElement, close);
  assert.equal(key('Tab'), true);
  assert.equal(doc.activeElement, source);
  assert.equal(key('Tab', true), true);
  assert.equal(doc.activeElement, close);
  assert.equal(key('Escape'), true);
  assert.equal(panel.hidden, true);
  assert.equal(doc.activeElement, book);

  openReader();
  panel.onclose({target: close});
  assert.equal(panel.hidden, true);
  assert.equal(doc.activeElement, book);

  openReader();
  body.firstElementChild = {};   // 地図側が別の名所の窓を出す
  source.focus();
  assert.equal(key('Escape'), false);
  assert.equal(panel.hidden, false);
  panel.click();
  assert.equal(doc.activeElement, source);
});
