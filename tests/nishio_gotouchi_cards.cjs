// にしおさんぽGO の ご当地カード（nishio-go/gotouchi-cards.js）を ブラウザなしで 動かし、
// カードの一覧と テーマの まとめを JSON で 出す。tests/test_nishio_gotouchi_cards.py が 使う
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
const castle = cards.find(c => c.file === 'Nishio-Castle-2_dot.png') || null;
const placedCards = cards.filter(c => c.placed === true);
const unplacedCards = cards.filter(c => c.placed !== true);
// アルバムの 見せ方（albumView）：あつめた 順・テーマ・少しずつ 出す
const album = (() => {
  if (typeof G.albumView !== 'function') return null;
  const pick = [cards[40], cards[3], cards[cards.length - 1], cards[700]].map(c => c.file);   // あつめた 順
  const files = v => v.shown.map(c => c.file);
  const none = G.albumView(cards, [], {}), some = G.albumView(cards, pick, {}), all = G.albumView(cards, pick, { tab: 'all' });
  const t0 = cards[3].theme, themed = G.albumView(cards, pick, { tab: 'got', theme: t0 }), more = G.albumView(cards, pick, { tab: 'all', limit: G.ALBUM_PAGE * 2 });
  const lone = G.albumView(cards, pick, { tab: 'got', theme: G.THEMES.map(t => t.key).find(k => !pick.some(f => cards.find(c => c.file === f).theme === k) && cards.some(c => c.theme === k)) });
  return {
    page: G.ALBUM_PAGE, pick,
    none: { tab: none.tab, gotN: none.gotN, shown: none.shown.length, rest: none.rest, total: none.total },
    some: { tab: some.tab, gotN: some.gotN, files: files(some), rest: some.rest },
    all: { tab: all.tab, shown: all.shown.length, rest: all.rest, firstNos: all.shown.slice(0, 5).map(c => c.no), items: all.items.length },
    themed: { theme: themed.theme, files: files(themed), want: pick.filter(f => cards.find(c => c.file === f).theme === t0).reverse() },
    more: { shown: more.shown.length, rest: more.rest },
    lone: { items: lone.items.length, gotN: lone.gotN },
    themes: some.themes, bad: G.albumView(null, null, { tab: 'x', theme: 'x', limit: -5 }),
    dup: G.albumView(cards, [pick[0], pick[0], 'no-such-file.png'], {}).gotN,
    untouched: cards.map(c => c.no).join() === nosBefore,
  };
});
const nosBefore = cards.map(c => c.no).join();
const longCards = cards.filter(c => c.full && c.full.length > 14);
const names = {
  hasShort: typeof G.shortName === 'function', long: longCards.length, max: Math.max(...cards.map(c => c.disp.length)),
  atBreak: longCards.filter(c => c.disp.length <= 14 && '・／。、「（※のとにをでへ'.includes(c.full[c.disp.length])).length,
  hardCut: longCards.filter(c => !'・／。、「（※のとにをでへ'.includes(c.full[c.disp.length])).map(c => c.full),
  hardCutWithBreak: longCards.filter(c => !'・／。、「（※のとにをでへ'.includes(c.full[c.disp.length]) && /[・／。、「（※]/.test(c.full.slice(2, 15))).length,
  shortest: Math.min(...longCards.map(c => c.disp.length)),
  fullKept: cards.every(c => typeof c.full === 'string' && c.full.startsWith(c.disp)), empty: cards.filter(c => !c.disp).length,
  samples: typeof G.shortName === 'function' ? [G.shortName('現在の国森町二丁目・並んだ長屋', 14), G.shortName('三河湾リゾートリンクスの花柄の皿', 14), G.shortName('西尾城', 14), G.shortName('桜町・鶴城小学校と東側の街区を上空から', 14), G.shortName('名鉄西尾線新安城駅の起点0キロポスト', 14), G.shortName('あいうえおかきくけこさしすせそた', 14), G.shortName(null, 14)] : [],
};
// きょうの 3枚（todayPick・todayView）：近い 順・名所が ちがう・まだの カード だけ・日が 変わると 空
const today = (() => {
  if (typeof G.todayPick !== 'function' || typeof G.todayView !== 'function') return null;
  const tiled = cards.map(c => Object.assign({}, c, { dx: 0, dy: 0, tile: c.placed ? { x: (c.lng - 137) * 11000, y: (35 - c.lat) * 13800 } : null }));
  const start = tiled.find(c => c.file === 'Nishio-Castle-2_dot.png') || tiled.find(c => c.tile);
  const from = { x: start.tile.x + 0.5, y: start.tile.y + 0.5 };
  const dist = f => { const c = tiled.find(x => x.file === f); return Math.hypot(c.tile.x - from.x, c.tile.y - from.y); };
  const name = f => G.coreOf(tiled.find(x => x.file === f).name);
  const pick = G.todayPick(tiled, [], from, 3);
  const tileOf = f => tiled.find(x => x.file === f).tile;
  const others = tiled.filter(c => c.tile && !pick.includes(c.file) && !pick.some(f => name(f) === G.coreOf(c.name) || Math.hypot(tileOf(f).x - c.tile.x, tileOf(f).y - c.tile.y) < G.TODAY_GAP));
  const nearestOther = Math.min(...others.map(c => dist(c.file)).filter(d => d >= G.TODAY_MIN));
  const pick2 = G.todayPick(tiled, [pick[0]], from, 3);
  const v0 = G.todayView(tiled, [], { day: 7, files: pick }, 7, from);
  const v1 = G.todayView(tiled, [pick[1]], { day: 7, files: pick }, 7, from);
  const v3 = G.todayView(tiled, pick, { day: 7, files: pick }, 7, from);
  return {
    n: G.TODAY_N, min: G.TODAY_MIN, pick, dists: pick.map(dist), names: pick.map(name), nearestOther,
    gap: G.TODAY_GAP, apart: Math.min(...pick.flatMap((f, i) => pick.slice(i + 1).map(g => { const p = tiled.find(x => x.file === f).tile, q = tiled.find(x => x.file === g).tile; return Math.hypot(p.x - q.x, p.y - q.y); }))),
    again: G.todayPick(tiled, [], from, 3), pick2,
    noFrom: G.todayPick(tiled, [], null, 3), noCards: G.todayPick(null, null, from, 3), unplacedOnly: G.todayPick(tiled.filter(c => !c.tile), [], from, 3),
    allGot: G.todayPick(tiled, tiled.map(c => c.file), from, 3),
    v0: { n: v0.n, gotN: v0.gotN, done: v0.done, where: v0.items.map(it => it.where), names: v0.items.map(it => it.name) },
    v1: { gotN: v1.gotN, done: v1.done, got: v1.items.map(it => it.got), where: v1.items.map(it => it.where) },
    v3: { gotN: v3.gotN, done: v3.done },
    stale: G.todayView(tiled, [], { day: 6, files: pick }, 7, from), bad: G.todayView(tiled, [], { day: 7, files: 'x' }, 7, from), none: G.todayView(null, null, null, 7, null),
    unknown: G.todayView(tiled, [], { day: 7, files: ['no-such.png', pick[0], pick[0]] }, 7, null),
    dirs: [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1], [0, 0]].map(d => G.dirLabel(d[0], d[1])),
    untouched: cards.every(c => !('tile' in c)),
  };
})();
const show = typeof G.showAt !== 'function' ? null : {
  ms: G.SHOW_MS, max: G.SHOW_MAX,
  at: [0, 80, 160, 1000, 1599, 1800, 1999, 2000, -1, NaN].map(t => G.showAt(t, false)),
  calm: [0, 80, 160, 1000, 1800, 1999, 2000].map(t => G.showAt(t, true)),
};
// 名所カード（店主 2026-12-06「名所カードを分けて」）
const meisho = (() => {
  if (!cards.some(c => 'meisho' in c)) return null;
  const ms = cards.filter(c => c.meisho), metaOf = new Map(list.map(x => [x.file, x]));
  const got = [ms[0].file, ms[5].file, cards.find(c => !c.meisho).file];
  const v = G.albumView(cards, got, { tab: 'meisho' }), plain = G.albumView(cards, got, {});
  const tiled = cards.map(c => Object.assign({}, c, { dx: 0, dy: 0, tile: c.placed ? { x: (c.lng - 137) * 11000, y: (35 - c.lat) * 13800 } : null }));
  const far = tiled.filter(c => c.tile).sort((a, b) => a.tile.y - b.tile.y)[0], from = { x: far.tile.x + 0.5, y: far.tile.y + 0.5 };
  const dist = f => { const c = tiled.find(x => x.file === f); return Math.hypot(c.tile.x - from.x, c.tile.y - from.y); };
  const st = tiled.find(c => c.file === 'Nishio-Castle-2_dot.png'), fromC = { x: st.tile.x + 0.5, y: st.tile.y + 0.5 };
  const pickP = G.todayPick(tiled, [], fromC, 3, { prefer: c => c.meisho, far: G.TODAY_MEISHO_FAR }), pick0 = G.todayPick(tiled, [], fromC, 3);
  const none = G.todayPick(tiled, [], from, 3, { prefer: () => false, far: 75 }), plainFar = G.todayPick(tiled, [], from, 3);
  const tiny = G.todayPick(tiled, [], fromC, 3, { prefer: c => c.meisho, far: 0.5 });
  return {
    n: ms.length, places: new Set(ms.map(c => c.place)).size, aerial: cards.filter(c => c.aerial).length,
    aerialMeisho: ms.filter(c => c.aerial).length, noPlace: ms.filter(c => !c.place).length,
    aerialOk: cards.filter(c => c.aerial).every(c => metaOf.get(c.file).artist === '国土地理院' || /cyberjapandata/.test(metaOf.get(c.file).source || '')),
    castle: cards.find(c => c.file === 'Nishio-Castle-2_dot.png').meisho,
    view: { tab: v.tab, items: v.items.length, allMeisho: v.items.every(c => c.meisho), nos: v.items.slice(0, 4).map(c => c.no), meishoN: v.meishoN, meishoGot: v.meishoGot, placeN: v.placeN, placeGot: v.placeGot, total: v.total, gotN: v.gotN, themeSum: v.themes.reduce((n, t) => n + t.total, 0), themeGot: v.themes.reduce((n, t) => n + t.got, 0), plainThemeSum: plain.themes.reduce((n, t) => n + t.total, 0) },
    plainTab: plain.tab, noMeisho: G.albumView(cards.map(c => Object.assign({}, c, { meisho: false, place: '' })), [], { tab: 'meisho' }).tab,
    pickP, pickPMeisho: pickP.map(f => tiled.find(c => c.file === f).meisho), pickPDist: pickP.map(f => Math.hypot(tiled.find(c => c.file === f).tile.x - fromC.x, tiled.find(c => c.file === f).tile.y - fromC.y)),
    pick0, same: JSON.stringify(none) === JSON.stringify(plainFar), tinySame: JSON.stringify(tiny) === JSON.stringify(pick0), far: G.TODAY_MEISHO_FAR,
    nosSame: cards.map(c => c.no).join() === nosBefore,
  };
})();
process.stdout.write(JSON.stringify({
  meisho,
  place: typeof G.placeOfHits !== 'function' ? null : (() => {
    const ms = cards.find(c => c.meisho), non = cards.find(c => !c.meisho && !c.aerial);
    return { meisho: G.placeOfHits([non, ms]), meishoWant: ms.place, non: G.placeOfHits([non]), nonWant: G.coreOf(non.name), empty: G.placeOfHits([]), bad: G.placeOfHits(null), long: G.placeOfHits([{ name: 'あ'.repeat(90) }]).length };
  })(),
  done: typeof G.todayDoneView !== 'function' ? null : (() => {
    const items = [{ file: 'a_dot.png', name: '西尾城' }, { file: 'b_dot.png', name: '西尾駅 & 広場' }, { file: 'c_dot.png', name: '一色さかな村' }];
    const v = G.todayDoneView({ items, n: 3, gotN: 3, done: true });
    const u = new URL(v.line);
    return { v, host: u.origin + u.pathname, url: u.searchParams.get('url'), text: u.searchParams.get('text'),
      notDone: G.todayDoneView({ items, n: 3, gotN: 2, done: false }), none: G.todayDoneView(null), empty: G.todayDoneView({ items: [], n: 0, gotN: 0, done: true }),
      delay: G.DONE_DELAY, ms: G.DONE_MS, showMs: G.SHOW_MS };
  })(),
  credit: typeof G.creditOf !== 'function' ? null : (() => {
    const by = k => cards.find(c => c.license === k), all = cards.map(c => G.creditOf(c));
    const evil = G.creditOf({ license: 'CC BY 4.0', artist: '<img src=x onerror=alert(1)>\u0000"\n', source: 'javascript:alert(1)' });
    return {
      sa: G.creditOf(by('CC BY-SA 4.0')), cc0: G.creditOf(by('CC0')), gsi: G.creditOf(cards.find(c => c.artist === '国土地理院')),
      okN: all.filter(k => k.ok).length, noLic: cards.filter(c => !c.license).length, linkN: all.filter(k => k.href).length, needN: cards.filter(c => /^CC BY/.test(c.license)).length,
      needShown: cards.filter(c => /^CC BY/.test(c.license)).every(c => { const k = G.creditOf(c); return k.ok && k.text.includes(c.license) && (k.href || c.artist); }),
      noArtist: cards.filter(c => c.license && !c.artist).map(c => G.creditOf(c).text),
      evil, none: G.creditOf(null), nolic: G.creditOf({ artist: 'x', source: 'https://commons.wikimedia.org/wiki/File:a.jpg' }),
      src: ['https://commons.wikimedia.org/wiki/File:a.jpg', 'http://commons.wikimedia.org/wiki/File:a.jpg', 'https://evil.example/x', 'https://commons.wikimedia.org.evil.example/x', 'javascript:alert(1)', 'https://commons.wikimedia.org/"onmouseover="x', 'https://commons.wikimedia.org/a b', '//commons.wikimedia.org/x', 'https://user@commons.wikimedia.org/x', 7, null].map(u => G.safeSource(u)),
      page: G.CREDIT_PAGE,
    };
  })(),
  major: typeof G.isMajor !== 'function' ? null : (() => {
    const tiled = cards.map(c => Object.assign({}, c, { dx: 0, dy: 0, tile: c.placed ? { x: (c.lng - 137) * 11000, y: (35 - c.lat) * 13800 } : null }));
    const mj = cards.filter(c => c.major), by = f => tiled.find(c => c.file === f);
    const pickAt = (lat, lng, opt) => { const from = { x: (lng - 137) * 11000 + 0.5, y: (35 - lat) * 13800 + 0.5 }; return G.todayPick(tiled, [], from, 3, opt).map(f => { const c = by(f); return { name: c.disp, major: c.major, aerial: c.aerial, d: Math.hypot(c.tile.x - from.x, c.tile.y - from.y) }; }); };
    const opt = { prefer: c => c.major, far: G.TODAY_MAJOR_FAR, avoid: c => c.aerial };
    return {
      n: mj.length, aerial: mj.filter(c => c.aerial).length, noLic: mj.filter(c => !c.license).length,
      temples: [...new Set(mj.filter(c => /寺|院|神社|観音/.test(c.place) && !/憩の農園|さかな広場|こどもの国|岡ノ山/.test(c.name)).map(c => c.place))],
      train: mj.filter(c => /名鉄/.test(c.name + c.subject) && c.category === '乗り物').length,
      jokenji: cards.filter(c => c.place === '浄賢寺').some(c => c.major), castle: cards.find(c => c.file === 'Nishio-Castle-2_dot.png').major,
      station: pickAt(34.863889, 137.057778, opt), town: pickAt(34.8672, 137.05, opt), yonezu: pickAt(34.892935, 137.061038, opt),
      farK: G.TODAY_MAJOR_FAR,
      is: [G.isMajor(null), G.isMajor({ name: '憩の農園', license: 'CC0' }), G.isMajor({ name: '憩の農園', license: '' }), G.isMajor({ name: 'x', place: '浄賢寺', license: 'CC0' }), G.isMajor({ name: 'x', place: '華蔵寺（吉良）', license: 'CC0' }), G.isMajor({ name: 'x', place: '西尾市岩瀬文庫', license: 'CC0', aerial: true }), G.isMajor({ name: '名鉄西尾線', subject: '赤い電車', category: '乗り物', license: 'CC0' }), G.isMajor({ name: 'どこかの 店', license: 'CC0' })],
    };
  })(),
  show,
  today,
  names,
  album: album(),
  hasTransform: typeof G.drawMotif === 'function' || !!G.MOTIFS,
  pins: pins.length, cards: cards.length, themes,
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
