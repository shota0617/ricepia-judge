// にしおさんぽGO の ご当地カード（nishio-go/gotouchi-cards.js）を ブラウザなしで 動かし、
// カードの一覧と テーマ・モチーフの まとめを JSON で 出す。tests/test_nishio_gotouchi_cards.py が 使う
//   node tests/nishio_gotouchi_cards.cjs
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(__dirname, '..', 'nishio-go');
function load(file) {
  const win = { addEventListener() {} };
  const doc = { readyState: 'loading', addEventListener() {}, getElementById: () => null, querySelector: () => null, createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} } };
  const ctx = vm.createContext({ window: win, document: doc, fetch: () => new Promise(() => {}), console, setTimeout, requestAnimationFrame() {}, localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, Image: function () {} });
  try { vm.runInContext(fs.readFileSync(path.join(dir, file), 'utf8'), ctx); }
  catch (e) { /* 公開された 純粋関数が 取れていれば よい */ }
  return win;
}
const photoWin = load('photodots.js');
const cardWin = load('gotouchi-cards.js');
const M = photoWin.nishioPhotoDotsMap, G = cardWin.nishioGotouchiCards;
if (!M || !G) { process.stderr.write('module not loaded\n'); process.exit(1); }
const J = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const list = J('photodots.json');
const placesJ = fs.existsSync(path.join(dir, 'photodot-places.json')) ? J('photodot-places.json') : null;
const pins = M.matchAll(list, J('spots.json'), J('osm-spots.json'), J('landmarks.json'), placesJ);
const cards = G.buildCards(list, pins, J('spots.json'));
const themes = {};
for (const c of cards) themes[c.theme] = (themes[c.theme] || 0) + 1;
const motifs = {};
for (const t of G.THEMES) {
  const m = G.MOTIFS[t.key];
  motifs[t.key] = m ? { hatRows: (m.hat || m.frame).length, hatCols: Math.max(...(m.hat || m.frame).map(r => r.length)), belt: !!m.belt, frame: !!m.frame, under: !!m.under, pal: Object.keys(m.pal).length } : null;
}
// 変身パーツが 描かれる 大きさ（箱の はば 260 に 対して 塗られた はばの わりあい）と ふちどりの 有無
const motifPaint = {};
const motifOutline = {};
for (const t of G.THEMES) {
  const rects = [];
  const stub = { fillStyle: '', fillRect(x, y, w, h) { rects.push([x, y, w, h, this.fillStyle]); } };
  G.drawMotif(stub, t.key, [0, 0, 260, 240]);
  if (rects.length) {
    const px0 = Math.min(...rects.map(r => r[0])), px1 = Math.max(...rects.map(r => r[0] + r[2]));
    motifPaint[t.key] = { w: (px1 - px0) / 260 };
  } else motifPaint[t.key] = { w: 0 };
  motifOutline[t.key] = rects.some(r => r[4] === '#2a2d34');
}
// 変身の しゅんかんの はずみ（pop=1.5）で 描いた はば（寺社で 測る）
const motifPaintPop = {};
{
  const rects = [];
  const stub = { fillStyle: '', fillRect(x, y, w, h) { rects.push([x, y, w, h]); } };
  G.drawMotif(stub, 'jinja', [0, 0, 260, 240], 1.5);
  const px0 = Math.min(...rects.map(r => r[0])), px1 = Math.max(...rects.map(r => r[0] + r[2]));
  motifPaintPop.jinja = { w: (px1 - px0) / 260 };
}
const castle = cards.find(c => c.file === 'Nishio-Castle-2_dot.png') || null;
const placedCards = cards.filter(c => c.placed === true);
const unplacedCards = cards.filter(c => c.placed !== true);
process.stdout.write(JSON.stringify({
  pins: pins.length, cards: cards.length, themes, motifs, motifPaint, motifPaintPop, motifOutline,
  list: list.length, listFiles: list.map(it => it.file),
  placed: placedCards.length, placedFiles: placedCards.map(c => c.file),
  unplaced: unplacedCards.length,
  unplacedNoPos: unplacedCards.filter(c => c.lat === null && c.lng === null).length,
  unplacedSample: unplacedCards.length ? { file: unplacedCards[0].file, disp: unplacedCards[0].disp, theme: unplacedCards[0].theme, lat: unplacedCards[0].lat, placed: unplacedCards[0].placed === true } : null,
  themeKeys: G.THEMES.map(t => t.key),
  castle: castle && { no: castle.no, noLabel: castle.noLabel, disp: castle.disp, theme: castle.theme, furi: G.furiganaOf(castle.disp), back: G.cardBackFields(castle) },
  first: cards.length ? { noLabel: cards[0].noLabel, theme: cards[0].theme } : null,
  nos: cards.map(c => c.no),
  files: cards.map(c => c.file),
}));
