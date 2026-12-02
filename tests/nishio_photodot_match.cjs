// にしおさんぽGO の 写真ドットの 名前照合（nishio-go/photodots.js の matchAll）を ブラウザなしで 動かし、
// 地図に 置かれる 写真を {ファイル名: [緯度, 経度]} の JSON で 出す。tests/test_nishio_photodots.py が 使う
//   node tests/nishio_photodot_match.cjs [photodots.js の 場所]
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(__dirname, '..', 'nishio-go');
const win = { addEventListener() {} };
const doc = { readyState: 'loading', addEventListener() {}, getElementById: () => null, querySelector: () => null };
const ctx = vm.createContext({ window: win, document: doc, fetch: () => new Promise(() => {}), console, setTimeout, requestAnimationFrame() {} });
try { vm.runInContext(fs.readFileSync(process.argv[2] || path.join(dir, 'photodots.js'), 'utf8'), ctx); }
catch (e) { if (!win.nishioPhotoDotsMap) throw e; }
const J = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const placesJ = fs.existsSync(path.join(dir, 'photodot-places.json')) ? J('photodot-places.json') : null;
const pins = win.nishioPhotoDotsMap.matchAll(J('photodots.json'), J('spots.json'), J('osm-spots.json'), J('landmarks.json'), placesJ);
const out = {};
for (const p of pins) out[p.file] = [p.lat, p.lng];
process.stdout.write(JSON.stringify(out));
