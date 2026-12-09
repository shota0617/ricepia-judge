#!/usr/bin/env node
// 照合の 作りおき：nishio-go/photodots.js の matchAll の 答えを 前もって 作る（nishio-go/photodot-pins.json）。
// 運営者 2026-12-09「西尾のカードが出るまでの時間を短くして」。スマホで 数秒 かかる 計算を、開いた ときに しなくて すむ ように。
//
//   作る：node tools/make-photodot-pins.js
//   見る：node tools/make-photodot-pins.js --check   （今の 登録・場所の 表で 作り直した もの と 同じか。ちがえば 1 で 終わる）
//
// 入力：nishio-go/photodots.json・spots.json・osm-spots.json・landmarks.json・photodot-places.json。どれかを 変えたら 作り直す。
// 作り直し わすれても、ゲームは しるし（sig）が 合わない のを 見て その場で 計算する（置き場所は まちがえない。おそく なる だけ）。
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const OUT = 'nishio-go/photodot-pins.json';

function build() {
  const win = {};
  const ctx = vm.createContext({ window: win, document: { getElementById: () => null, createElement: () => ({}) }, console, Date, Math, Map, Set, JSON, fetch: undefined, Image: function () {} });
  try { vm.runInContext(read('nishio-go/photodots.js'), ctx); } catch (e) { if (!win.nishioPhotoDotsMap) throw e; }
  const M = win.nishioPhotoDotsMap;
  const args = ['photodots', 'spots', 'osm-spots', 'landmarks', 'photodot-places'].map(n => JSON.parse(read('nishio-go/' + n + '.json')));
  const list = args[0], pins = M.matchAllSlow(...args);
  const index = new Map(list.map((it, i) => [it && it.file, i]));
  const rows = pins.map(p => [index.get(p.file), p.lat, p.lng]);
  const pre = { sig: M.pinSig(...args), pins: rows };
  // 作りおき から もどした 答えが、計算した 答えと 1字も ちがわない こと
  const back = M.matchAll(...args, JSON.parse(JSON.stringify(pre)));
  if (JSON.stringify(back) !== JSON.stringify(pins)) throw new Error('作りおき から もどした 答えが 計算と ちがう');
  return '{"sig":' + JSON.stringify(pre.sig) + ',"pins":[\n' + rows.map(r => JSON.stringify(r)).join(',\n') + '\n]}\n';
}

const text = build();
if (process.argv.includes('--check')) {
  const now = fs.existsSync(path.join(root, OUT)) ? read(OUT) : '';
  if (now !== text) { console.log('✗ ' + OUT + ' が 古い。node tools/make-photodot-pins.js で 作り直す'); process.exit(1); }
  console.log('○ ' + OUT + ' は 今の 登録と 合って いる');
} else {
  fs.writeFileSync(path.join(root, OUT), text);
  console.log('作った：' + OUT + '（' + text.length + ' 字）');
}
