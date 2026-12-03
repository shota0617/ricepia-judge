// tests/test_edition_photodots_shared.py から 呼ぶ：共通の 写真ドット（nishio-go/edition-photodots.js）を ブラウザなしで 動かして、結果を JSON で 出す
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const json = file => JSON.parse(read(file));

function load(file, extra = {}) {
  const win = { ...extra };
  const ctx = vm.createContext({ window: win, document: { getElementById: () => null, createElement: () => ({}) }, console, Date, Math, Map, Set, JSON, fetch: undefined, Image: function () {} });
  try { vm.runInContext(read(file), ctx); } catch (error) { if (!Object.keys(win).length) throw error; }
  return win;
}
const shared = load('nishio-go/edition-photodots.js').nsgEditionPhotoDots;
const nishio = load('nishio-go/photodots.js').nishioPhotoDotsMap;
const all = () => true;
const out = { editions: {} };

for (const [id, city] of [['anjo', '安城市'], ['hekinan', '碧南市'], ['okazaki', '岡崎市']]) {
  const list = json(id + '-go/photodots.json'), spots = json(id + '-go/spots.json').spots;
  const citySuffix = new RegExp('(?:（' + city + '）|\\(' + city + '\\))$');
  const shown = new Set(), perDay = [];
  for (let day = 0; day < 120; day++) {
    const pins = shared.matchPhotos(list, spots, all, day, { citySuffix, places: json(id + '-go/photodot-places.json') });
    perDay.push(pins.length);
    for (const pin of pins) shown.add(pin.file);
  }
  // 版の ファイルが 渡す 設定を、にせの start で 受けとる
  let config = null;
  load(id + '-go/photodots.js', { NSG_EDITION: { id }, nsgEditionPhotoDots: { start: c => { config = c; } } });
  let other = 'not called';
  load(id + '-go/photodots.js', { NSG_EDITION: { id: 'nishio' }, nsgEditionPhotoDots: { start: () => { other = 'called'; } } });
  out.editions[id] = { ledger: list.length, placed: shown.size,
    galleryOnly: list.filter(photo => !shown.has(photo.file)).map(photo => photo.file),
    maxPerDay: Math.max(...perDay),
    config: config && { id: config.id, directory: config.directory, suffix: config.citySuffix.source }, other };
}

// 座標の 表・ファイル名・1か所の 枚数
const spots = [{ name: 'ためしの寺（安城市）', lat: 35, lng: 137 }, { name: '同じ名前', lat: 35.1, lng: 137 }, { name: '同じ名前', lat: 35.2, lng: 137 }];
const inPlay = (lat, lng) => lat > 34.9 && lat < 35.5 && lng > 136.9 && lng < 137.5;
const table = { 'b_dot.png': [35.3, 137.1], 'a_dot.png': [35.4, 137.4], 'far_dot.png': [10, 10], 'bad_dot.png': ['35', 137], 'two_dot.png': [35.25, 137.2] };
const pins = shared.matchPhotos([
  { file: 'a_dot.png', name: 'ためしの寺' }, { file: 'b_dot.png', name: 'どこにも ない 名前' }, { file: 'far_dot.png', name: 'とおい 所' },
  { file: 'bad_dot.png', name: 'こわれた 座標' }, { file: 'none_dot.png', name: '表にも ない' }, { file: 'two_dot.png', name: '同じ名前' },
  { file: 'Anjō 駅.png', name: 'ためしの寺' }, { file: '../x.png', name: 'ためしの寺' }, { file: '.hidden.png', name: 'ためしの寺' },
  { file: 'a\\b.png', name: 'ためしの寺' }, { file: 'note.txt', name: 'ためしの寺' }, { file: 'a_dot.png', name: 'ためしの寺' },
], spots, inPlay, 0, { places: table });
out.table = pins.map(pin => [pin.file, pin.lat, pin.lng]);
out.noTable = shared.matchPhotos([{ file: 'b_dot.png', name: 'どこにも ない 名前' }, { file: 'a_dot.png', name: 'ためしの寺' }], spots, inPlay, 0).map(pin => pin.file);
out.url = shared.fileURL('anjo-go/', 'Anjō 駅.png');
out.asciiUrl = shared.fileURL('anjo-go/', 'anjo_station_1_dot.png');

// 西尾版と そろって いるか：1か所の 枚数・写真の 大きさ・日ごとの 回し方・名前の ならし方
const six = Array.from({ length: 6 }, (_, i) => ({ file: 'p' + i + '.png', name: 'ためしの寺', lat: 35, lng: 137 }));
out.same = { stackShared: shared.STACK_MAX, stackNishio: nishio.STACK_MAX, tilesShared: shared.PHOTO_TILES, tilesNishio: nishio.photoPx(10, 1, 1, 1e9, 1e9).w / 10, days: [] };
for (const day of [0, 1, 5, 6, 7, 20000, 20426]) {
  out.same.days.push([day, shared.matchPhotos(six, spots, inPlay, day).map(pin => pin.file), nishio.layoutPins(six, day).map(pin => pin.file)]);
}
// 8番：同時に 出すのは いちばん 近い 1枚・大きさの 上限・手本の 指と 札に かぶる 間は 出さない
const el = (rect, classes, hidden = false) => ({ hidden, getBoundingClientRect: () => ({ left: rect[0], top: rect[1], right: rect[2], bottom: rect[3], width: rect[2] - rect[0], height: rect[3] - rect[1] }), classList: { contains: name => classes.includes(name) } });
const near = [{ file: 'a', tile: { x: 10, y: 10 }, dx: 0, dy: 0 }, { file: 'b', tile: { x: 10, y: 10 }, dx: 3, dy: 0 }, { file: 'c', tile: { x: 30, y: 10 }, dx: 0, dy: 0 }, { file: 'no-tile' }];
out.one = shared.nearestPin && {
  picks: [[9, 10], [14, 10], [25, 10], [1000, 1000]].map(([x, y]) => [shared.nearestPin(near, x, y).file, nishio.nearestPin(near, x, y).file]),
  none: [shared.nearestPin([], 0, 0), shared.nearestPin(null, 0, 0)],
  sizes: [[16, 2, 2, 780, 1688], [16, 2, 2, 1688, 780], [40, 1, 1, 320, 568], [8, 3, 3, 2460, 3540]].map(a => [shared.photoPx(...a), nishio.photoPx(...a)]),
  demo: {
    none: [shared.demoBox(null), shared.demoBox(el([100, 100, 144, 138], ['first'], true)), shared.demoBox(el([0, 0, 0, 0], ['first']))],
    plain: shared.demoBox(el([100, 100, 144, 138], [])),
    below: shared.demoBox(el([100, 100, 144, 138], ['first'])),
    above: shared.demoBox(el([100, 100, 144, 138], ['first', 'dn'])),
    right: shared.demoBox(el([100, 100, 144, 138], ['first', 'lr'])),
    left: shared.demoBox(el([100, 100, 160, 156], ['first', 'big', 'll'])),
  },
  overlaps: [shared.overlaps([0, 0, 10, 10], [5, 5, 20, 20]), shared.overlaps([0, 0, 10, 10], [10, 0, 20, 10]), shared.overlaps([0, 0, 10, 10], [0, 11, 10, 20])],
};
console.log(JSON.stringify(out));
