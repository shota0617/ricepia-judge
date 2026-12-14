#!/usr/bin/env node
// まちの 版の「地図で 取れない カード」の 置き場の 案を 出す・今の 配置を 確かめる 道具。
// 2026-12-14：案の 7枚（岡崎）は 置いて いない（運営者の 2026-12-12 の 表が ちょうど この 7枚を 入れて いない ので、保留。店主の 判断 待ち）。
// --write を はっきり 付けた とき だけ 座標の 表 <版>-go/photodot-places.json に 行を 足す（付けなければ 何も 書かない）。
// 運営者の きまり：今 ある 配置は へらさない・動かさない／同じ 名前の 施設が ほかの 市に ある とき 部分一致で 広げない／迷う 写真は 置かない（保留）／
// 「厳密な位置にこだわる必要はないので、カードは重ならないように」。新しい 事実・通信は 使わない（台帳と 名所の 表に もう ある こと だけ）。
//
//   見る だけ：node tools/place-city-cards.js --city=okazaki            … 取れない カードの 数・置ける 分・置き場の 案を 出す（何も 書かない）
//   書く　　：node tools/place-city-cards.js --city=okazaki --write    … 置ける 分を 座標の 表に 足す（今 ある 行は 1字も 変えない。もう 表に ある 写真は さわらない）
//   確かめる：node tools/place-city-cards.js --city=okazaki --check    … 今の 表で、カードが 重ならない・表の 写真が 台帳に ある・1枚 だけ の 置き場に はじまりの 場所から 着ける を 見る（だめ なら 1 で 終わる）
//
// 置く のは RULES に 書いた 名前の 写真 だけ（名前が ぴったり 同じ。部分一致は しない）：
//   その 名前の ほかの 写真が もう 同じ 名所に 置かれて いる（運営者 2026-12-12 の 表）か、「<名所の 名前>周辺」と いう 名前で 台帳に 入って いる 写真。
// 置き場の 決め方（どれも 本物の 部品を 読んで 計算する。数は ここに 写さない）：
//   ・名所の いちばん 近くの「道の マス」（nishio-go/pixel.js の めいろの 1マス＝3×3マス の うち 道が ROAD_MIN マス 以上）の まん中。
//     はじまりの 場所から めいろの 通路を たどって 着ける マス だけ（pixel.js の mzBuild の かべ。名所の 参道・近道の 戸 は 数えない＝ゲーム より きびしい）
//   ・今 ある カードの 置き場（nishio-go/gotouchi-cards.js の spreadPiles。日ごとに 回る ので DAYS 日ぶん ぜんぶ）と、はば GAP_W・高さ GAP_H より 近く ならない
//     （部品の「重なる」の きまりは はば SPREAD_W＝1.7・高さ SPREAD_H＝2.2 マス。それより 広く あける ので、今 ある カードは 1枚も 動かない）
//   ・1枚 ごとに ちがう 座標（1枚 だけ の 山は 広げられない ので、日が 変わっても 同じ 場所）
//   ・駅から EKI_M（300m）より 遠い（駅 ごとの 制覇の 枚数を 変えない：そろえた 駅が そろって いない ことに ならない）
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');

const RULES = {
  okazaki: [
    { name: '岡崎城周辺', spot: '岡崎城' },
    { name: '岡崎城周辺の門', spot: '岡崎城' },
    { name: '八丁味噌の蔵周辺', spot: '八丁味噌の蔵（カクキュー）' },
  ],
  anjo: [], hekinan: [],
};
const DAY0 = 20800, DAYS = 800;      // 置き場を 見る 日（日本時間の 日の 番号。2026-12-13 から）
const GAP_W = 2.6, GAP_H = 3.2;      // 今 ある カード・新しい カードどうし の あき（マス）。部品の きまり（1.7・2.2）より 広い
const ROAD_MIN = 3, SEARCH = 24;     // 道の マスの 数・さがす 広さ（めいろの マス）
const REACH_PAD = 12;                // 着けるか を さがす 四角の ふち（めいろの マス）

const line = (src, start) => { const i = src.indexOf('\n' + start); if (i < 0) throw new Error('pixel.js に ' + start + ' が 無い'); return src.slice(i + 1, src.indexOf('\n', i + 1)); };
const block = (src, start, end) => { const i = src.indexOf('\n' + start); if (i < 0) throw new Error('pixel.js に ' + start + ' が 無い'); return src.slice(i + 1, src.indexOf(end, i) + end.length); };

// 座標の 表を 読む。ファイルが 無ければ {}。ある のに 読めない・JSON で ない・{ 名前: [緯度, 経度] } の 形で ない ときは 止める（空の 表 と して 進めて、あとで 上書き しない ため）
function tableOf(file) {
  if (!fs.existsSync(file)) return {};
  let t;
  try { t = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { throw new Error('座標の 表が 読めない（こわれて いる）：' + file + '　' + e.message); }
  if (!t || typeof t !== 'object' || Array.isArray(t)) throw new Error('座標の 表の 形が ちがう：' + file);
  return t;
}

// 本物の 部品（地図の マス・めいろの マス・置き場の 照合・カードの 山を ほぐす）を root の ファイルから 読む
function lib(root, city) {
  const read = f => fs.readFileSync(path.join(root, f), 'utf8');
  const J = f => { try { return JSON.parse(read(f)); } catch (e) { return null; } };
  const pix = read('nishio-go/pixel.js');
  const chunks = new Map();
  const map = vm.createContext({ Math, Set, Map, Uint8Array, Int32Array, parseInt, G: { CFG: {} } });
  vm.runInContext(['const TILE_M', 'const CHUNK', 'const ORG_LAT', 'const M_LAT', 'const toTile', 'const toLatLng', 'const C = ', 'const MZ_K'].map(s => line(pix, s)).join('\n')
    + '\n' + block(pix, 'const unrle', '\n};') + '\nlet codeAt = null;\n' + block(pix, 'function mzCell(', '\n}') + '\n' + block(pix, 'function mzLinkRaw(', '\n}') + '\n' + block(pix, 'function mzBuild(', '\n}')
    + '\nconst areas = new Map(), area = (cx, cy) => { const rx = Math.floor(cx / MZ_R), ry = Math.floor(cy / MZ_R), k = rx + "_" + ry; if (!areas.has(k)) areas.set(k, mzBuild(rx, ry)); return areas.get(k); };'
    // めいろの さかい（pixel.js の mzOpen の うち、通路どうし の きまり だけ。名所の 参道・近道の 戸 は 入れない＝ゲーム より きびしい。ここで 着ける なら ゲームでも 着ける）
    + '\nconst open = (cx, cy, dx, dy) => { const A = area(cx, cy), B = area(cx + dx, cy + dy), ia = (cy - A.y0) * MZ_R + cx - A.x0, ib = (cy + dy - B.y0) * MZ_R + cx + dx - B.x0; if (A.t[ia] !== 1 || B.t[ib] !== 1) return false; return A === B ? (dx ? A.er : A.ed)[dx + dy > 0 ? ia : ib] === 1 : true; };'
    + '\nconst roadN = (cx, cy) => { let n = 0; for (let j = 0; j < MZ_K; j++) for (let i = 0; i < MZ_K; i++) if (MZ_PATH.has(codeAt(cx * MZ_K + i, cy * MZ_K + j))) n++; return n; };'
    + '\nthis.api = { toTile, toLatLng, unrle, mzCell, roadN, open, MZ_K, CHUNK, C, setCode: f => { codeAt = f; } };', map);
  const P = map.api;
  P.setCode((tx, ty) => {
    const cx = Math.floor(tx / P.CHUNK), cy = Math.floor(ty / P.CHUNK), k = cx + '_' + cy;
    if (!chunks.has(k)) { const j = J('nishio-go/chunks/' + k + '.json'); chunks.set(k, j && typeof j.d === 'string' ? P.unrle(j.d) : null); }
    const g = chunks.get(k);
    return g ? g[(ty - cy * P.CHUNK) * P.CHUNK + (tx - cx * P.CHUNK)] & 31 : P.C.X;
  });
  const window = { addEventListener() {}, matchMedia: () => ({ matches: false }), NSG_EDITION: { id: city } };
  const document = { readyState: 'loading', addEventListener() {}, createElement: () => ({ style: {}, classList: { add() {} }, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} }, getElementById: () => null, querySelector: () => null };
  const ctx = vm.createContext({ window, document, localStorage: { getItem: () => null, setItem() {} }, requestAnimationFrame: () => 0, fetch: () => new Promise(() => {}), console, setTimeout, clearTimeout });
  ctx.globalThis = ctx;
  for (const f of ['nishio-go/region.js', 'nishio-go/edition-photodots.js', 'nishio-go/gotouchi-cards.js']) vm.runInContext(read(f), ctx);
  const E = window.nsgEditionPhotoDots, G = window.nishioGotouchiCards;
  const region = ctx.NISHIO_REGION.cities.find(c => c.id === city);
  const inPlay = (lat, lng) => region.rings.some(ring => {   // <版>-go/game.js の inPlay と 同じ 形（まちの 形の 中か）
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [c, d] = ring[j]; if ((a > lat) !== (c > lat) && lng < b + (d - b) * (lat - a) / (c - a)) inside = !inside; }
    return inside;
  });
  const dir = city + '-go/';
  const sfx = /citySuffix:\s*(\/.*?\/)\s*[,}]/.exec(read(dir + 'photodots.js')), ctr = /center:\s*\[\s*([\d.]+)\s*,\s*([\d.]+)\s*\]/.exec(read(dir + 'edition.js'));
  if (!sfx || !ctr) throw new Error(dir + ' の 設定（citySuffix・center）が 読めない');
  const citySuffix = vm.runInContext(sfx[1], ctx), start = P.toTile(+ctr[1], +ctr[2]);
  const list = J(dir + 'photodots.json') || [], spots = (J(dir + 'spots.json') || {}).spots || [], table0 = tableOf(path.join(root, dir + 'photodot-places.json'));
  // 置けた 写真（file → { lat, lng }）。table：座標の 表（わたさなければ 今の 表）
  const pins = table => E.matchPhotos(list, spots, inPlay, 0, { citySuffix, places: table || table0, all: true });
  // その 日の 地図の 上の カードの 場所（file → { x, y, ox, oy }。ゲームの initCards と 同じ 順：照合 → その日 ならべる 写真 → 山を ほぐす）
  function layout(day, table) {
    const t = table || table0, all = pins(t), by = new Map(E.matchPhotos(list, spots, inPlay, day, { citySuffix, places: t, all: false }).map(p => [p.file, p]));
    const cards = G.buildCards(list, all, { spots }).map(c => { const p = by.get(c.file); return Object.assign(c, { dx: p ? p.dx : 0, dy: p ? p.dy : 0, laid: !!p, tile: null }); });
    for (const c of cards) if (typeof c.lat === 'number' && typeof c.lng === 'number') c.tile = P.toTile(c.lat, c.lng);
    G.spreadPiles(cards, start);
    const pos = {};
    for (const c of cards) if (c.tile) pos[c.file] = { x: c.tile.x + c.dx, y: c.tile.y + c.dy, ox: c.tile.x, oy: c.tile.y };
    return pos;
  }
  const cards = table => G.buildCards(list, pins(table), { spots });
  return { root, city, P, E, G, inPlay, list, spots, table: table0, pins, layout, cards, start };
}

const hit = (a, b, w, h) => Math.abs(a.x - b.x) < w && Math.abs(a.y - b.y) < h;
// はじまりの 場所から、めいろの 通路を たどって 着ける マス（'cx,cy' → 歩数）。points（マス）を ぜんぶ つつむ 四角 ＋ pad の 中 だけ を さがす
function reach(L, points, pad) {
  const K = L.P.MZ_K, cell = p => [Math.floor(p.x / K), Math.floor(p.y / K)], s = cell(L.start), m = pad || REACH_PAD;
  let x0 = s[0], x1 = s[0], y0 = s[1], y1 = s[1];
  for (const p of points) { const c = cell(p); x0 = Math.min(x0, c[0]); x1 = Math.max(x1, c[0]); y0 = Math.min(y0, c[1]); y1 = Math.max(y1, c[1]); }
  x0 -= m; x1 += m; y0 -= m; y1 += m;
  const seen = new Map([[s[0] + ',' + s[1], 0]]), q = [s];
  for (let i = 0; i < q.length; i++) {
    const [x, y] = q[i], n = seen.get(x + ',' + y);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (nx < x0 || nx > x1 || ny < y0 || ny > y1 || seen.has(k) || !L.P.open(x, y, dx, dy)) continue;
      seen.set(k, n + 1); q.push([nx, ny]);
    }
  }
  return seen;
}
// DAYS 日の 間に カードが 置かれる 場所 ぜんぶ
function occupied(L, table, days) {
  const occ = new Map();
  for (let d = DAY0; d < DAY0 + (days || DAYS); d++) for (const p of Object.values(L.layout(d, table))) occ.set(p.x.toFixed(3) + ',' + p.y.toFixed(3), { x: p.x, y: p.y });
  return [...occ.values()];
}
// 置ける 写真（RULES の 名前・まだ 置かれて いない）と、その 置き場の 案
function plan(L, days) {
  const placed = new Set(L.pins().map(p => p.file)), rules = RULES[L.city] || [], occ = occupied(L, null, days), taken = [], out = [];
  for (const r of rules) {
    const spot = L.spots.find(s => s && s.name === r.spot && Number.isFinite(s.lat) && Number.isFinite(s.lng));
    const want = L.list.filter(p => p && p.name === r.name && !placed.has(p.file) && !Object.prototype.hasOwnProperty.call(L.table, p.file)).map(p => p.file).sort();
    if (!spot || !want.length) continue;
    const t = L.P.toTile(spot.lat, spot.lng), c0 = [Math.floor(t.x / L.P.MZ_K), Math.floor(t.y / L.P.MZ_K)], cand = [];
    const ok = reach(L, [{ x: (c0[0] - SEARCH) * L.P.MZ_K, y: (c0[1] - SEARCH) * L.P.MZ_K }, { x: (c0[0] + SEARCH) * L.P.MZ_K, y: (c0[1] + SEARCH) * L.P.MZ_K }]);   // はじまりの 場所から 着ける マス
    for (let dy = -SEARCH; dy <= SEARCH; dy++) for (let dx = -SEARCH; dx <= SEARCH; dx++) {
      const cx = c0[0] + dx, cy = c0[1] + dy;
      if (L.P.mzCell(cx, cy).t !== 1 || L.P.roadN(cx, cy) < ROAD_MIN || !ok.has(cx + ',' + cy)) continue;
      const ll = L.P.toLatLng((cx + 0.5) * L.P.MZ_K, (cy + 0.5) * L.P.MZ_K), lat = +ll.lat.toFixed(6), lng = +ll.lng.toFixed(6), q = L.P.toTile(lat, lng);
      if (!L.inPlay(lat, lng) || L.G.ekiOf(lat, lng) || occ.some(o => hit(o, q, GAP_W, GAP_H))) continue;
      cand.push({ lat, lng, x: q.x, y: q.y, d: Math.hypot(q.x - t.x, q.y - t.y) });
    }
    cand.sort((a, b) => a.d - b.d || a.y - b.y || a.x - b.x);
    for (const file of want) {
      const c = cand.find(k => !taken.some(o => hit(o, k, GAP_W, GAP_H)));
      if (!c) { out.push({ file, name: r.name, spot: r.spot, at: null }); continue; }   // あいた 道の マスが 無い：置かない（保留）
      taken.push(c);
      out.push({ file, name: r.name, spot: r.spot, at: [c.lat, c.lng], tiles: +c.d.toFixed(1) });
    }
  }
  return out;
}
// 今の 表の 確かめ：{ ok, cards, takeable, minGap, bad: [...] }
function check(L, days) {
  const bad = [], solo = [], pins = L.pins(), by = new Map(pins.map(p => [p.file, p])), files = new Set(L.list.map(p => p.file));
  for (const f of Object.keys(L.table)) if (!files.has(f)) bad.push('台帳に 無い 写真：' + f);
  let worst = Infinity;
  for (let d = DAY0; d < DAY0 + (days || DAYS); d++) {
    const pos = Object.entries(L.layout(d));
    for (let i = 0; i < pos.length; i++) for (let j = i + 1; j < pos.length; j++) {
      const a = pos[i][1], b = pos[j][1];
      if (hit(a, b, L.G.SPREAD_W, L.G.SPREAD_H)) { bad.push('重なる（日 ' + d + '）：' + pos[i][0] + ' と ' + pos[j][0]); if (bad.length > 20) return { ok: false, bad }; }
      worst = Math.min(worst, Math.max(Math.abs(a.x - b.x) / L.G.SPREAD_W, Math.abs(a.y - b.y) / L.G.SPREAD_H));
    }
  }
  for (const [f, at] of Object.entries(L.table)) {
    const p = by.get(f);
    if (!p) { if (files.has(f)) bad.push('表に あるのに 置かれない（まちの 外・名前で 決まった）：' + f); continue; }
    if (p.lat !== at[0] || p.lng !== at[1]) continue;   // 名前で 決まった 写真（表は 使われない）
    const t = L.P.toTile(p.lat, p.lng), alone = pins.filter(q => q.lat === p.lat && q.lng === p.lng).length === 1;
    if (!alone) continue;   // 名所と 同じ 座標の 山は、名所の マスで 取れる（広げた 先が 歩けなくても もとの 1点で 取れる）
    solo.push({ file: f, x: t.x, y: t.y });
  }
  const seen = solo.length ? reach(L, solo) : new Map(), steps = {};
  for (const p of solo) {
    const k = Math.floor(p.x / L.P.MZ_K) + ',' + Math.floor(p.y / L.P.MZ_K);
    if (!seen.has(k)) bad.push('はじまりの 場所から 着けない マスに 1枚 だけ：' + p.file); else steps[p.file] = seen.get(k);
  }
  const cards = L.cards();
  return { ok: !bad.length, cards: cards.length, takeable: cards.filter(c => c.placed).length, minGap: +worst.toFixed(3), solo: solo.length, steps, bad };
}

function main(argv) {
  const opt = n => { const a = argv.find(x => x.startsWith('--' + n + '=')); return a ? a.slice(n.length + 3) : ''; };
  const city = opt('city') || 'okazaki', root = path.resolve(opt('root') || path.join(__dirname, '..')), write = argv.includes('--write'), days = +opt('days') || DAYS;
  if (!Object.prototype.hasOwnProperty.call(RULES, city)) { console.error('版の 名前が ちがう：' + city); return 1; }
  // 書く ときは 見る 日数を へらさせない（少ない 日数で 見て 重なる 場所に 書かない ため）
  if (write && days < DAYS) { console.error('--write の ときは --days を ' + DAYS + ' より 小さく できない（' + days + '）'); return 1; }
  let L;
  try { L = lib(root, city); } catch (e) { console.error(String(e && e.message || e)); return 1; }
  if (argv.includes('--check')) { const r = check(L, days); console.log(JSON.stringify(r, null, 1)); return r.ok ? 0 : 1; }
  const before = L.cards(), rows = plan(L, days), add = rows.filter(r => r.at);
  console.log(JSON.stringify({ city, cards: before.length, takeable: before.filter(c => c.placed).length, untakeable: before.filter(c => !c.placed).length, canPlace: add.length, noRoom: rows.length - add.length, rows }, null, 1));
  if (write && add.length) {
    const table = Object.assign({}, L.table);   // 今 ある 行は その まま（順も 値も）。足す 行は うしろへ
    for (const r of add) table[r.file] = r.at;
    fs.writeFileSync(path.join(root, city + '-go/photodot-places.json'), JSON.stringify(table, null, 2) + '\n');
    console.log('書いた：' + city + '-go/photodot-places.json に ' + add.length + '行');
  }
  return 0;
}

module.exports = { main, tableOf, RULES, DAY0, DAYS, GAP_W, GAP_H, ROAD_MIN, lib, occupied, plan, check, reach, hit };
if (require.main === module) process.exit(main(process.argv.slice(2)));
