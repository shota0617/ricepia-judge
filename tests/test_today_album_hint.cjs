'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const src = fs.readFileSync(path.join(__dirname, '..', 'nishio-go/gotouchi-cards.js'), 'utf8');

test('uncollected daily detail keeps the same direction and distance as its list', () => {
  const from = src.indexOf('  function todayHintHTML(');
  const to = src.indexOf('  function paintDex(', from);
  assert.ok(from >= 0 && to > from);
  const hint = vm.runInNewContext(src.slice(from, to) + '\ntodayHintHTML', {
    esc: value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'),
  });
  const card = {file: 'chosen.png'};
  const today = {items: [{file: 'other.png', where: '南へ やく 40m'}, {
    file: card.file, where: '北へ やく 70m', got: false,
  }]};
  assert.match(hint(card, today), /地図での目安：北へ やく 70m/);
  assert.doesNotMatch(hint(card, today), /南へ/);
  assert.equal(hint({file: 'not-today.png'}, today), '');
  today.items[1].where = '';
  assert.equal(hint(card, today), '');
  today.items[1].where = '<北>';
  assert.match(hint(card, today), /&lt;北&gt;/);
  today.items[1].got = true;
  assert.equal(hint(card, today), '');
  const detail = src.slice(to, src.indexOf('    } else {', to));
  assert.ok(detail.includes('${todayHintHTML(c, tv)}'));
});

test('both collection entry points explain tapping a visible card', () => {
  assert.match(src, /<footer><span>地図に 見えている カードは タップで 取れます/);
  assert.match(src, /const empty[^\n]*地図に 見えている カードは タップで 取れます/);
});
