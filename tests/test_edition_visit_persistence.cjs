'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const editions = [
  ['anjo', 'anjo-station'],
  ['hekinan', 'hekinan-station'],
  ['okazaki', 'okazaki-castle'],
];

async function boot(city, first, data, storageDenied = false) {
  const select = { options: [], value: '', selectedOptions: [],
    add(option) { this.options.push(option); },
    set value(id) { this.selectedOptions = this.options.filter(o => o.value === id); this._value = id; },
    get value() { return this._value; },
    addEventListener(name, fn) { this[name] = fn; }
  };
  const element = () => ({ classList: { add() {}, remove() {} }, addEventListener() {} });
  const byId = { destination: select, walkStatus: element(), toast: element() };
  const document = { getElementById(id) { return byId[id]; }, createElement: element, querySelectorAll() {return [];} };
  const lines = { idle: [], howto: [], goal: name => name, arrive: name => name };
  const window = { NSG_EDITION: { center: [35, 137], region: { bbox: {}, rings: [
    [[34, 136], [34, 138], [36, 138], [36, 136]]
  ] } }, ANJO_LINES: lines, HEKINAN_LINES: lines };
  const localStorage = {
    getItem(key) { if (storageDenied) throw new Error('denied'); return data.get(key) ?? null; },
    setItem(key, value) { if (storageDenied) throw new Error('denied'); data.set(key, value); }
  };
  const file = path.join(__dirname, '..', city + '-go', 'game.js');
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), {
    document, window, localStorage, Date,
    Option: function (name, value) { Object.assign(this, { name, value, disabled: false }); },
    setInterval() {}, setTimeout() {}, clearTimeout() {},
    fetch: async () => ({ ok: true, json: async () => {
      return { spots: [
        { id: first, name: first, lat: 35, lng: 137 },
        { id: 'second', name: 'Second', lat: 35.01, lng: 137 },
      ] };
    } }),
  }, { filename: file });
  // Let all fetch, JSON and optional retry-wrapper microtasks settle.
  await new Promise(resolve => setImmediate(resolve));
  return { g: window.nishioGo, select };
}

for (const [city, first] of editions) test(city + ' visits survive reload without rewriting album data', async () => {
  const key = 'nsg_state_' + city + '_visits';
  const data = new Map([['nsg_cards_' + city, 'album-marker']]);
  const one = await boot(city, first, data);
  assert.equal(one.g.guide.id, 'f-' + first);
  assert.equal(one.g.checkinSpot('f-' + first), true);
  const time = one.g.state.visits['f-' + first].t;
  const two = await boot(city, first, data);
  assert.equal(two.g.state.visits['f-' + first]?.t, time);
  assert.equal(two.g.guide.id, 'f-second');
  assert.equal(two.select.options[0].disabled, false);
  assert.equal(data.get('nsg_cards_' + city), 'album-marker');
  const firstSave = data.get(key);
  two.select.value = 'f-' + first;
  two.select.change();
  assert.equal(two.g.checkinSpot('f-' + first), true);
  assert.equal(two.g.guide.id, 'f-' + first);
  assert.equal(two.g.state.visits['f-' + first].t, time);
  assert.equal(Object.keys(two.g.state.visits).length, 1);
  assert.equal(data.get(key), firstSave);
  two.select.value = 'f-second';
  two.select.change();
  two.g.moveTo(35.01, 137);
  assert.equal(two.g.checkinSpot('f-second'), true);
  const three = await boot(city, first, data);
  assert.equal(three.g.guide, null);
  assert.equal(three.select.disabled, false);
  assert.equal(Object.keys(three.g.state.visits).length, 2);
  three.select.value = 'f-' + first;
  three.select.change();
  assert.equal(three.g.checkinSpot('f-' + first), true);
  assert.equal(three.g.guide.id, 'f-' + first);
  assert.equal(three.g.state.visits['f-' + first].t, time);
  assert.deepEqual([...data.keys()], ['nsg_cards_' + city, key]);

  const corrupt = await boot(city, first, new Map([[key, '{bad']]));
  assert.equal(corrupt.g.guide.id, 'f-' + first);
  const foreign = await boot(city, first, new Map([[key, JSON.stringify({
    'f-removed': {t: 1}, ['f-' + first]: {t: 'bad'}, 'f-second': {t: 0}
  })]]));
  assert.equal(Object.keys(foreign.g.state.visits).length, 0);
  const denied = await boot(city, first, new Map(), true);
  assert.equal(denied.g.checkinSpot('f-' + first), true);
  assert.equal(denied.g.guide.id, 'f-second');
});
