'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const SRC = fs.readFileSync(path.join(__dirname, '..', 'okazaki-go/game.js'), 'utf8');
const DATA = {spots: [{id: 'okazaki-castle', name: '岡崎城', lat: 34.95, lng: 137.16}]};
const ok = () => ({ok: true, json: async () => DATA});
const FAILED = '名所を 読みこめませんでした';
const flush = () => new Promise(resolve => setImmediate(resolve));

function load(answers, useAbortController = true) {
  const timers = [], calls = [], notices = [];
  const node = () => ({addEventListener() {}, classList: {add() {}, remove() {}}});
  const destination = {...node(), options: [], add(o) {this.options.push(o);}};
  const status = {set textContent(value) {notices.push(value);}};
  const byId = {destination, walkStatus: status, toast: node()};
  const window = {NSG_EDITION: {center: [34.95, 137.16], region: {rings: [], bbox: []}}};
  vm.runInNewContext(SRC, {
    window, document: {getElementById: id => byId[id], createElement: node},
    Option: function (name, value) {Object.assign(this, {name, value});},
    AbortController: useAbortController ? AbortController : undefined,
    setTimeout(fn, ms) {const timer = {fn, ms, active: true}; timers.push(timer); return timer;},
    clearTimeout(timer) {if (timer) timer.active = false;},
    fetch(url, opts = {}) {
      assert.equal(url, 'okazaki-go/spots.json');
      const answer = answers[calls.length];
      calls.push(opts);
      return typeof answer === 'function' ? Promise.resolve().then(() => answer(opts)) : Promise.resolve(answer);
    },
  });
  async function tick(ms) {
    await flush();
    const timer = timers.find(t => t.active && t.ms === ms);
    assert.ok(timer, 'expected timer ' + ms);
    timer.active = false;
    timer.fn();
    await flush();
  }
  return {calls, destination, notices, timers, tick, window};
}

function assertGoal(g) {
  assert.equal(g.destination.options.length, 1);
  assert.equal(g.destination.value, 'f-okazaki-castle');
  assert.equal(g.destination.disabled, false);
  assert.equal(g.window.nishioGo.guide.name, '岡崎城');
  assert.equal(g.notices.includes(FAILED), false);
}

test('ordinary success makes one request and one destination', async () => {
  const g = load([ok]);
  await flush();
  assertGoal(g);
  assert.equal(g.calls.length, 1);
});

for (const [name, first] of [
  ['HTTP failure', {ok: false}],
  ['empty list', {ok: true, json: async () => ({spots: []})}],
  ['invalid JSON', {ok: true, json: async () => {throw new Error('invalid JSON');}}],
]) test(name + ' retries quietly with renewed cache', async () => {
  const g = load([first, ok]);
  await g.tick(800);
  assert.equal(g.calls.length, 2);
  assert.equal(g.calls[1].cache, 'reload');
  assertGoal(g);
});

for (const withAbort of [true, false]) test('a hung request or JSON body cannot stall the page: abort=' + withAbort, async () => {
  let resolveLate;
  const late = new Promise(resolve => {resolveLate = resolve;});
  const first = withAbort ? {ok: true, json: () => late} : () => late;
  const g = load([first, ok], withAbort);
  await g.tick(6000);
  if (withAbort) assert.equal(g.calls[0].signal.aborted, true);
  await g.tick(800);
  assert.equal(g.calls.length, 2);
  assertGoal(g);
  resolveLate(withAbort ? DATA : ok());
  await flush();
  assertGoal(g);
});

test('failure appears once only after three attempts', async () => {
  const g = load([{ok: false}, {ok: false}, {ok: false}]);
  await g.tick(800);
  assert.equal(g.notices.includes(FAILED), false);
  await g.tick(2400);
  assert.equal(g.calls.length, 3);
  assert.equal(g.notices.filter(value => value === FAILED).length, 1);
  assert.equal(g.destination.options.length, 0);
  assert.equal(g.destination.disabled, true);
  assert.equal(g.timers.filter(t => t.active).length, 0);
});
