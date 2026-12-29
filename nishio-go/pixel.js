/* にしおさんぽGO — ドット絵（ドラクエ風）表示
 * OpenStreetMap の地図データ（道・建物・田畑・森・川・海など）を 8m 四方のマスに塗り分け、
 * 16×16 のドット絵タイルで描きます。航空写真は使いません。地図データ © OpenStreetMap contributors（ODbL）。 */
(() => {
'use strict';
// 第4弾サイクル77 参考ゲーム「スナフキン：ムーミン谷のメロディ」：ばねで はね返った 直後に 急いで とっても ゆっくり とっても 同じ 通常の 反応だけ（急がせない）
// 第4弾サイクル76 参考ゲーム「あつまれ どうぶつの森」：同じ ことを くりかえしても 音も 反応も 段階的に 大きく ならず、いつも 同じ おだやかな 反応。集めた ものは 静かに 持っている 記録として 残り、過去の 自分とは 比べない
const G = window.nishioGo;
if (!G) return;
const $ = id => document.getElementById(id);

/* ---------- 座標 → マス ---------- */
const TILE_M = 8;          // 1マス = 8m
const SIMPLE = () => document.body.classList.contains('simple');
const BTN_ART = { globe: 'btn-globe', feet: 'stat-feet', car: 'btn-car', walker: 'btn-walker', compass: 'btn-compass', flag: 'stat-flag', book: 'stat-book', map: 'tab-map', pixmap: 'pixmap' };   // Blender で作った 32×32 の絵（tools/blender/pixel-art.py）
const ICO = (n, emoji, alt) => (BTN_ART[n] ? `<img class="pi art" src="nishio-go/art/${BTN_ART[n]}.png" alt="${alt}" width="32" height="32"/>`
  : window.NSG_ICONS && NSG_ICONS.ART[n] ? NSG_ICONS.html(n, alt) : emoji);   // ボタンの絵（ドット絵。なければ絵文字）   // 文字を少なく（せってい の「文字を多めに出す」がオフ）
const TATE = window.NISHIO_TATE || null;   // 縦長の 一本の 町（nishio-go/tate/tate.js。いつもは null）
const CHUNK = 128;         // 1区画 = 128×128マス（約1km四方）ごとに地図データを取得
const ORG_LAT = 35.0, ORG_LNG = 136.9;
const M_LAT = 110950, M_LNG = 111320 * Math.cos(34.86 * Math.PI / 180);
const toTile = (lat, lng) => ({ x: (lng - ORG_LNG) * M_LNG / TILE_M, y: (ORG_LAT - lat) * M_LAT / TILE_M });
const toLatLng = (x, y) => ({ lat: ORG_LAT - y * TILE_M / M_LAT, lng: ORG_LNG + x * TILE_M / M_LNG });
const chunkBox = (cx, cy) => {
  const nw = toLatLng(cx * CHUNK, cy * CHUNK), se = toLatLng((cx + 1) * CHUNK, (cy + 1) * CHUNK);
  return { s: se.lat, w: nw.lng, n: nw.lat, e: se.lng };
};

/* ---------- 地形 ---------- */
// G草原 F田んぼ T町 W森 P公園 A水 S砂浜 B建物 R道 H大きな道 L線路 D小道 X未読込 M山 K丘 E茶畑 V畑 I工場 J境内 Y墓地 N温室 U農地（作物不明） Q住宅地
const C = { G: 0, F: 1, T: 2, W: 3, P: 4, A: 5, S: 6, B: 7, R: 8, H: 9, L: 10, D: 11, X: 12, M: 13, K: 14, E: 15, V: 16, I: 17, J: 18, Y: 19, N: 20, U: 21, Q: 22 };
const UNSET = 255;
// こよみ（season.js）：田畑の色は月で（田おこし・田植え・青田・稲刈り・刈田）、森は紅葉のころ、公園は桜のころに変わる
// 日付が変わったら seasonNow() で計算し直し、田畑・森・公園のタイルとせかいちずの色を作り直す（refreshSeason）
const KO = window.NISHIO_SEASON;
const PADDY_COLS = { green: '#86b54c', gold: '#cfae4a', flooded: '#8fbfd8', soil: '#8a6a44', stubble: '#a89a6a' };
let PADDY_TILE = 'green', KOYO = false, SAKURA = false, PADDY_COL = PADDY_COLS.green;
function seasonNow() {
  const d = new Date();
  PADDY_TILE = KO ? KO.paddy(d).tile : 'green';
  KOYO = !!KO && KO.inRange(d, [11, 1], [12, 10]); SAKURA = !!KO && KO.inRange(d, [3, 25], [4, 10]);
  PADDY_COL = PADDY_COLS[PADDY_TILE] || PADDY_COLS.green;
  return PADDY_TILE + KOYO + SAKURA;
}
let seasonKey = seasonNow();
let groundRevision = 0, groundMask = 0;

/* ---------- 土地利用（nishio-go/landuse.json：国土数値情報「土地利用細分メッシュ」100m、国土交通省） ----------
 * OpenStreetMap に何も描かれていない所を、実際の土地利用で塗る（田んぼと市街地の場所を実際の地図に合わせる）。
 * a 田・b その他の農用地・c 森林・d 荒地・e 建物用地・f 道路・g 鉄道・h その他の用地・i 河川地及び湖沼・j 海浜・k 海水域・l ゴルフ場 */
let LU = null;
const luReady = fetch('nishio-go/landuse.json').then(r => (r.ok ? r.json() : null)).then(j => {
  if (!j || !Array.isArray(j.rows) || j.rows.length !== j.h) return;
  const g = new Uint8Array(j.w * j.h);
  j.rows.forEach((row, y) => { let x = 0; for (const part of row.split(',')) { if (!part) continue; const c = part.charCodeAt(0), n = parseInt(part.slice(1), 36); g.fill(c, y * j.w + x, y * j.w + x + n); x += n; } });
  LU = { lat0: j.lat0, lng0: j.lng0, dLat: j.dLat, dLng: j.dLng, w: j.w, h: j.h, g };
}).catch(() => { /* 土地利用なしで続ける */ });
function luAt(lat, lng) {   // その場所の土地利用（1文字）。表の外・読めていないときは ''
  if (!LU) return '';
  const y = LU.h - 1 - Math.floor((lat - LU.lat0) / LU.dLat), x = Math.floor((lng - LU.lng0) / LU.dLng);
  return x < 0 || y < 0 || x >= LU.w || y >= LU.h ? '' : String.fromCharCode(LU.g[y * LU.w + x]);
}
if (TATE) { const f = luAt; luAt = (a, b) => { const q = TATE.realLL(a, b); return f(q.lat, q.lng); }; }   // 縦長の 町：土地利用は 本物の 場所で しらべる
const BLOCK = new Set([C.A, C.B, C.M, C.X]);    // デモで歩けないマス（水・建物・山・まだ読み込んでいない所）
const HILL_M = 35, MOUNTAIN_M = 110;        // 標高（m）：これ以上の草地は丘、さらに高い所（幡豆の尾根・茶臼山・三ヶ根山）は山

function classify(t, closed) {
  if (t.building && closed) return { a: 1, c: t.building === 'greenhouse' ? C.N : C.B, p: 30 };
  if (t.natural === 'coastline') return { coast: 1 };
  if (t.highway) {
    const h = t.highway;
    if (/^(proposed|construction|platform|bus_stop|elevator|corridor)$/.test(h)) return null;
    if (t.area === 'yes' && closed) return { a: 1, c: C.T, p: 11 };
    if (/^(motorway|trunk|primary|secondary)/.test(h)) return { a: 0, c: C.H, w: 2, p: 46 };
    if (/^(tertiary|unclassified|residential|living_street|service|pedestrian|road)/.test(h)) return { a: 0, c: C.R, w: h.startsWith('tertiary') ? 2 : 1, p: 44 };
    return { a: 0, c: C.D, w: 1, p: 42 };             // 歩道・小道・農道
  }
  if (t.railway) return { a: 0, c: C.L, w: 1, p: 40 };
  if (t.waterway && t.waterway !== 'riverbank') return { a: 0, c: C.A, w: t.waterway === 'river' ? 3 : t.waterway === 'canal' ? 2 : 1, p: 22 };
  if (!closed) return null;
  if (t.natural === 'water' || t.waterway === 'riverbank' || t.landuse === 'reservoir' || t.landuse === 'basin') return { a: 1, c: C.A, p: 20 };
  if (t.natural === 'beach' || t.natural === 'sand') return { a: 1, c: C.S, p: 19 };
  if (t.natural === 'wood' || t.landuse === 'forest' || t.natural === 'scrub') return { a: 1, c: C.W, p: 16 };
  if (t.natural === 'wetland') return { a: 1, c: /^(tidalflat|saltmarsh)$/.test(t.wetland || '') ? C.S : C.P, p: 19 };   // 干潟は砂浜。海の判定のあとに塗る
  const lu = t.landuse || '';
  if (/^(aquaculture|salt_pond)$/.test(lu)) return { a: 1, c: C.A, p: 20 };   // 一色の養鰻池・塩田
  if (/^(harbour|port)$/.test(lu)) return null;                               // 港は水面を覆うことがあるので塗らない
  if (lu === 'religious') return { a: 1, c: C.J, p: 13 };                     // 境内
  if (lu === 'cemetery' || t.amenity === 'grave_yard') return { a: 1, c: C.Y, p: 14 };
  if (t.amenity === 'place_of_worship') return { a: 1, c: C.J, p: 13 };          // 神社・お寺の境内
  if (t.leisure || /^(grass|recreation_ground|village_green)$/.test(lu)) return { a: 1, c: C.P, p: 14 };
  if (lu === 'greenhouse_horticulture') return { a: 1, c: C.N, p: 12 };
  const tea = /tea/.test(`${t.crop || ''} ${t.trees || ''} ${t.produce || ''}`);
  if (tea && /^(farmland|orchard|plant_nursery)$/.test(lu)) return { a: 1, c: C.E, p: 12 };   // 茶畑（西尾の抹茶）
  if (lu === 'paddy' || /rice/.test(t.crop || '')) return { a: 1, c: C.F, p: 12 };   // 田んぼは paddy か crop=rice のときだけ
  if (lu === 'farmland' && !t.crop) return { a: 1, c: C.U, p: 12 };                  // 作物の分からない農地
  if (/^(farmland|orchard|vineyard|plant_nursery|allotments)$/.test(lu)) return { a: 1, c: C.V, p: 12 };
  if (lu === 'meadow') return { a: 1, c: C.G, p: 12 };
  if (lu === 'industrial') return { a: 1, c: C.I, p: 10 };
  if (lu || t.amenity) return { a: 1, c: C.T, p: 10 };
  return null;
}

// 主要な建物（ドット絵のアイコンで描く。チェックインはできない）
const POI_LABEL = { townhall: '🏛️ 市役所・支所', hospital: '🏥 病院', school: '🏫 学校', library: '📚 図書館', police: '👮 警察・交番',
  fire: '🚒 消防署', post: '〒 郵便局', shop: '🛒 お店', station: '🚉 駅',
  konbini: '🏪 コンビニ', super: '🛒 スーパー・ショッピングセンター', home: '🔨 ホームセンター・家具', drug: '💊 ドラッグストア・薬局', fuel: '⛽ ガソリンスタンド',
  bank: '🏦 銀行', food: '🍜 飲食店', cafe: '☕ カフェ・パン・お菓子', store: '🛍️ お店' };
// 街並みの目印（tools/bake-spots.js が OpenStreetMap から作った nishio-go/landmarks.json）：[マスx, マスy, 種類, 名前]
let landmarks = [];
// 目印・絵の一覧は転がり始めには要らないので、ページの読みこみが終わって手があいてから取る（区画の読みこみと帯域・CPUを取り合わない）
function afterLoad(fn) {
  const go = () => { if (window.requestIdleCallback) requestIdleCallback(fn, { timeout: 3000 }); else setTimeout(fn, 1000); };
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
}
afterLoad(() => fetch('nishio-go/landmarks.json').then(r => (r.ok ? r.json() : null)).then(j => {
  if (!j || !Array.isArray(j.items)) return;
  landmarks = j.items.filter(m => POI_LABEL[m[2]]).map(([lat, lng, kind, name]) => { const q = toTile(lat, lng); return [+q.x.toFixed(2), +q.y.toFixed(2), kind, name, 'lm']; });
  if (TATE) landmarks = landmarks.flatMap(m => { const q = TATE.fake(m[0], m[1]); return q ? [[+q[0].toFixed(2), +q[1].toFixed(2), ...m.slice(2)]] : []; });
  poiCache.key = ''; dirty = true;
}).catch(() => { /* 目印なしで続行 */ }));
// 町名（せかいちずの地名のうち町・字。world.json の l の 'tw'）：[マスx, マスy, 名前, 市町名（7市町と まわりの市町。どこでもなければ ''）]。歩く地図に町名の札を出し、いまいる町を左上に出す
let towns = [], townsLoad = null, townsRetry = 0;
function loadTowns() {
  if (towns.length || townsLoad || Date.now() < townsRetry) return;
  // まちの 版（安城・碧南・岡崎）は 町名の 表を 読まない：町名を 出す 所（こよみの 札・せかいちず・西尾の 名物の ひと言）が 無い のに、開く たびに world.json（417KB）を 取って いた（500件の 通し遊び #027）
  if (typeof cityEd === 'function' && cityEd()) return;
  const use = l => {
    towns = (l || []).filter(x => x[4] === 'tw' && x[2]).map(x => { const ll = wToLL(x[0], x[1]), q = toTile(ll.lat, ll.lng), c = (G.placeAt || G.cityAt)(ll.lat, ll.lng); return [q.x, q.y, String(x[2]), c ? c.name : '']; });
    dirty = true;
  };
  if (worldLabels.some(x => x[4] === 'tw')) { use(worldLabels); return; }
  townsRetry = Date.now() + 60000;   // 取れなかったら1分おいて試し直す
  townsLoad = worldJson().then(j => use(j && j.l)).catch(() => {}).finally(() => { townsLoad = null; });   // せかいちずと 同じ 1回の 読みこみを 使う（にしおサイクル128）
}
// いまいる町（いちばん近い町名。約1.2km以内）と、町が変わったときの知らせ（RPG の地名の出しかた）
const here = { town: '', city: '', banner: '', bannerAt: 0, at: 0 };   // at：町名を最後に確かめた時刻（歩く地図を描いている間だけ更新される）
function toastFoot() {   // 画面の 上に 出て いる 知らせの 下の はし（キャンバスの 画素。出て いない・下に 出て いる ときは 0）
  const el = document.getElementById('toast');
  if (!el || !el.classList.contains('show')) return 0;
  const r = el.getBoundingClientRect(), c = cv.getBoundingClientRect();
  if (!c.height || r.top > c.top + c.height / 2) return 0;
  return (r.bottom - c.top) * (cv.width / c.width);
}
function updateHere() {
  const t = targetTile(), me = G.me, c = me && (G.placeAt || G.cityAt)(me.lat, me.lng), city = c ? c.name : '';
  if (TATE) [t.x, t.y] = TATE.real(t.x, t.y);
  // 同じ市町の町名だけから選ぶ（境のそばで「西尾市 金平町（蒲郡市）」のようにならないように）
  let best = null, bd = 150;
  for (const x of towns) { if (x[3] !== city) continue; const d = Math.hypot(x[0] - t.x, x[1] - t.y); if (d < bd) { bd = d; best = x; } }
  const town = best ? best[2] : '';
  if (town && here.town && town !== here.town) { here.banner = town; here.bannerAt = performance.now(); here.waited = 0; here.lastT = 0; if (G.onTownEnter) G.onTownEnter(town, city); }   // waited：前の 町名の 待ちを 引きつがない（Codex の 指摘）
  here.town = town;   // 近くに町名がない（田畑や山の中）ときは消す
  here.at = performance.now();
  here.city = city;
  if (G.setPlace) G.setPlace(city, town);   // 左上の こよみ の札に「📍町名」として出す
}
// 看板の色（お店の種類ごと。よく知られた店は、その店らしい色に）。白い字で名前を書く
const SIGN_KIND = { konbini: '#2a7d4f', super: '#c0392b', home: '#8a5a2b', drug: '#2a6fb0', fuel: '#5a5a5a', bank: '#1d4f91', post: '#d7000f', food: '#a0522d', cafe: '#7b4b2a', store: '#555',
  townhall: '#2f4f4f', hospital: '#b03030', school: '#3b6e3b', library: '#6a4c93', police: '#1f3f7a', fire: '#c0392b', shop: '#c0392b', station: '#2f4f4f' };
const SIGN_BRAND = [[/ファミリーマート|ファミマ/, '#0b8f3c'], [/セブン/, '#ef6c1a'], [/ローソン/, '#1474c4'], [/ミニストップ/, '#0b3c8c'], [/デイリーヤマザキ|ヤマザキ/, '#d7000f'],
  [/アオキ/, '#d40f1e'], [/アピタ|ピアゴ/, '#e64a19'], [/カネスエ/, '#0068b7'], [/ヤマナカ|フランテ/, '#d6002a'], [/バロー/, '#d7000f'], [/フィール/, '#2e8b57'], [/イオン|マックスバリュ/, '#b0127a'],
  [/スギ薬局/, '#0067b0'], [/スギヤマ/, '#e0457b'], [/ゲンキー/, '#e0a800'], [/ウエルシア/, '#e4007f'], [/コメリ/, '#e05a00'], [/カインズ/, '#00843d'], [/エディオン/, '#e60012'],
  [/信用金庫|信金|銀行/, '#1d4f91'], [/郵便局/, '#d7000f'], [/マクドナルド/, '#d52b1e'], [/コメダ/, '#7a4a1f'], [/スターバックス/, '#00704a'], [/すき家/, '#d7000f'], [/吉野家/, '#f08300']];
const signColor = (kind, name) => { for (const [re, c] of SIGN_BRAND) if (re.test(name)) return c; return SIGN_KIND[kind] || '#555'; };
const MAJOR_SIGN = new Set(['super', 'konbini', 'home', 'drug', 'fuel', 'bank', 'townhall', 'hospital', 'station', 'post', 'shop']);   // 重なるときは、こちらの看板を先に出す
const WORLD_POI = new Set(['townhall', 'hospital', 'library', 'fire', 'shop']);   // せかいちずに出す大きな建物
function poiKind(t) {
  const a = t.amenity;
  if (a === 'townhall') return 'townhall';
  if (a === 'hospital') return 'hospital';
  if (/^(school|kindergarten|university|college)$/.test(a || '')) return 'school';
  if (a === 'library') return 'library';
  if (a === 'police') return 'police';
  if (a === 'fire_station') return 'fire';
  if (a === 'post_office') return 'post';
  if (/^(mall|department_store|supermarket)$/.test(t.shop || '')) return 'shop';
  return null;
}
function elCenter(el) {
  if (el.lat != null) return { lat: el.lat, lon: el.lon };
  if (el.center) return el.center;
  const pts = el.geometry || (el.members || []).flatMap(m => m.geometry || []);
  if (!pts.length) return null;
  return { lat: pts.reduce((a, p) => a + p.lat, 0) / pts.length, lon: pts.reduce((a, p) => a + p.lon, 0) / pts.length };
}
// 同じ種類・同じ名前で近いもの（建物の輪郭と点の両方がある等）は1つに
function dedupePois(list, near) {
  const out = [];
  for (const p of list) if (!out.some(q => q[2] === p[2] && q[3] === p[3] && Math.hypot(q[0] - p[0], q[1] - p[1]) < near)) out.push(p);
  return out;
}

// 多角形を塗る（偶奇規則。マルチポリゴンの部品がつながっていなくても、辺の集合で正しく塗れる）
function fillPoly(g, rings, code, W = CHUNK, H = CHUNK) {
  let minY = Infinity, maxY = -Infinity, n = 0;
  for (const r of rings) for (const p of r) { if (p[1] < minY) minY = p[1]; if (p[1] > maxY) maxY = p[1]; }
  const ys = Math.max(0, Math.floor(minY)), ye = Math.min(H - 1, Math.ceil(maxY));
  const xs = [];
  for (let cy = ys; cy <= ye; cy++) {
    const sy = cy + 0.5;
    xs.length = 0;
    for (const r of rings) for (let i = 0; i < r.length - 1; i++) {
      const y1 = r[i][1], y2 = r[i + 1][1];
      if ((y1 <= sy) !== (y2 <= sy)) xs.push(r[i][0] + (sy - y1) * (r[i + 1][0] - r[i][0]) / (y2 - y1));
    }
    if (xs.length < 2) continue;
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const a = Math.max(0, Math.ceil(xs[i] - 0.5)), b = Math.min(W - 1, Math.floor(xs[i + 1] - 0.5));
      for (let cx = a; cx <= b; cx++) { g[cy * W + cx] = code; n++; }
    }
  }
  return n;
}

// 線を引く（w マス幅）。mask を渡すと地形ではなく mask に印を付ける
function strokeLine(g, pts, code, w, mask, W = CHUNK, H = CHUNK, keep) {
  const r = (w - 1) / 2;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    if (Math.max(x1, x2) < -w || Math.min(x1, x2) > W + w || Math.max(y1, y2) < -w || Math.min(y1, y2) > H + w) continue;
    const n = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 0.35));
    for (let s = 0; s <= n; s++) {
      const x = x1 + (x2 - x1) * s / n, y = y1 + (y2 - y1) * s / n;
      for (let cy = Math.floor(y - r); cy <= Math.floor(y + r); cy++) {
        if (cy < 0 || cy >= H) continue;
        for (let cx = Math.floor(x - r); cx <= Math.floor(x + r); cx++) {
          if (cx < 0 || cx >= W) continue;
          const j = cy * W + cx;
          if (mask) mask[j] = 1; else if (!keep || !keep.has(g[j])) g[j] = code;
        }
      }
    }
  }
}

// 海岸線（OSMでは進行方向の右側が海）から海を決める。
// 海岸線で区切られた「まだ何もないマス」のかたまりごとに、線の左右に置いた点で投票し（右＝海に＋、左＝陸に−）、
// 海の票が多いかたまりだけを海にする（狭い入江や鋭い切れ込みで陸が丸ごと海になるのを防ぐ）。
// 海岸線そのものは海と陸の境目として使うだけ（砂浜は natural=beach で別に描く）
function seaFill(g, coasts) {
  const N = CHUNK * CHUNK, bar = new Uint8Array(N);
  for (const line of coasts) strokeLine(g, line, 0, 1, bar);
  const comp = new Int32Array(N).fill(-1), stack = [];
  const open = j => comp[j] === -1 && !bar[j] && g[j] === UNSET;
  let nc = 0;
  for (let s = 0; s < N; s++) {
    if (!open(s)) continue;
    comp[s] = nc;
    stack.push(s);
    while (stack.length) {
      const i = stack.pop(), x = i % CHUNK;
      for (const j of [x > 0 ? i - 1 : -1, x < CHUNK - 1 ? i + 1 : -1, i - CHUNK, i + CHUNK]) {
        if (j >= 0 && j < N && open(j)) { comp[j] = nc; stack.push(j); }
      }
    }
    nc++;
  }
  const vote = new Float64Array(nc);
  for (const line of coasts) for (let i = 0; i < line.length - 1; i++) {
    const [x1, y1] = line[i], [x2, y2] = line[i + 1];
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    if (!len || Math.max(x1, x2) < -2 || Math.min(x1, x2) > CHUNK + 2 || Math.max(y1, y2) < -2 || Math.min(y1, y2) > CHUNK + 2) continue;
    const nx = -dy / len, ny = dx / len;   // 画面座標（y下向き）での右手方向
    const n = Math.max(1, Math.ceil(len));
    for (let s = 0; s < n; s++) {
      const t = (s + 0.5) / n, px = x1 + dx * t, py = y1 + dy * t;
      for (const side of [1, -1]) {
        // 線から外へ少しずつ離れ、海岸線のマスを抜けた最初のマスに投票する
        for (const d of [0.6, 1.1, 1.6, 2.1]) {
          const sx = Math.floor(px + nx * d * side), sy = Math.floor(py + ny * d * side);
          if (sx < 0 || sy < 0 || sx >= CHUNK || sy >= CHUNK) break;
          const j = sy * CHUNK + sx;
          if (bar[j]) continue;
          if (comp[j] >= 0) vote[comp[j]] += side;
          break;
        }
      }
    }
  }
  for (let i = 0; i < N; i++) if (comp[i] >= 0 && vote[comp[i]] > 0) g[i] = C.A;
}

// 標高は区画のまわり1マスを含む (CHUNK+2)² で持つ（区画の境目でも陰影が途切れないように）。
// NaN＝海（データなし）、UNK＝不明（取得失敗・異常値）
const DB = CHUNK + 2, UNK = -32768;

// OpenStreetMap に何もないマスを土地利用で塗る：田→田んぼ、その他の農用地→畑、森林→森、建物用地→家並み（道に面したマスは家、ほかは4マスに3つが家）、
// その他の用地・道路・鉄道→町の地面、ゴルフ場→芝生、海浜→砂浜、それ以外（荒地・川・海）→草地。作物の分からない農地（OSM）は、田なら田んぼ、その他の農用地なら畑
function fillLanduse(g, cx, cy, real) {
  const x0 = cx * CHUNK, y0 = cy * CHUNK, lats = [], lngs = [];
  for (let k = 0; k < CHUNK; k++) { lats.push(toLatLng(x0, y0 + k + 0.5).lat); lngs.push(toLatLng(x0 + k + 0.5, y0).lng); }
  const road = i => { const c = g[i]; return c === C.R || c === C.H; };
  for (let y = 0; y < CHUNK; y++) for (let x = 0; x < CHUNK; x++) {
    const i = y * CHUNK + x, c = g[i];
    if (c !== UNSET && c !== C.U) continue;
    const u = LU ? luAt(lats[y], lngs[x]) : '';
    if (c === C.U) { if (u === 'a') g[i] = C.F; else if (u === 'b') g[i] = C.V; continue; }
    if (u === 'a') g[i] = C.F;
    else if (u === 'b') g[i] = C.V;
    else if (u === 'c') g[i] = C.W;
    else if (u === 'e') {
      const front = (x > 0 && road(i - 1)) || (x < CHUNK - 1 && road(i + 1)) || (y > 0 && road(i - CHUNK)) || (y < CHUNK - 1 && road(i + CHUNK));
      const h = (((x0 + x) * 73856093) ^ ((y0 + y) * 19349663)) >>> 0;
      g[i] = !real && (front || h % 4) ? C.Q : C.T;   // 国土地理院の建物があるときは、本当の家だけを建てる
    } else if (u === 'h' || u === 'f' || u === 'g') g[i] = C.T;
    else if (u === 'l') g[i] = C.P;
    else if (u === 'j') g[i] = C.S;
    else g[i] = C.G;
  }
  g.lu = !!LU;
}
// bld：国土地理院の建物（tools/gsi-buildings.js。区画を用意するときだけ）。あれば OpenStreetMap の建物の代わりに使い、
// 小さい建物（家）は中心のマスに家の絵、大きい建物は形どおりに屋根を塗る。g.rf に、空中写真で見た屋根の色（マスごと）を入れる
const HOUSE_M2 = 250, SHED_M2 = 30;
function rasterize(elements, cx, cy, dem, bld) {
  const g = new Uint8Array(CHUNK * CHUNK).fill(UNSET);
  const x0 = cx * CHUNK, y0 = cy * CHUNK, real = Array.isArray(bld);
  const ops = [], coasts = [], pois = [];
  for (const el of elements) {
    const kind = poiKind(el.tags || {});
    if (kind) {
      const c = elCenter(el), q = c && toTile(c.lat, c.lon);
      if (q && q.x >= x0 && q.y >= y0 && q.x < x0 + CHUNK && q.y < y0 + CHUNK) pois.push([+q.x.toFixed(2), +q.y.toFixed(2), kind, String(el.tags.name || '').slice(0, 40)]);
    }
    let rings;
    if (el.type === 'way' && el.geometry) rings = [el.geometry];
    else if (el.type === 'relation' && el.members) rings = el.members.filter(m => m.type === 'way' && m.geometry).map(m => m.geometry);
    else continue;
    if (!rings.length || !rings[0].length) continue;
    const f = rings[0][0], l = rings[0][rings[0].length - 1];
    const closed = el.type === 'relation' || (rings[0].length > 3 && f.lat === l.lat && f.lon === l.lon);
    const k = classify(el.tags || {}, closed);
    if (!k || (real && k.c === C.B)) continue;
    const pts = rings.map(r => r.map(p => { const q = toTile(p.lat, p.lon); return [q.x - x0, q.y - y0]; }));
    if (k.coast) coasts.push(...pts); else ops.push({ k, pts });
  }
  if (real) {
    g.rf = new Uint8Array(CHUNK * CHUNK);
    for (const b of bld) {
      const r = b.r.map(([lat, lon]) => { const q = toTile(lat, lon); return [q.x - x0, q.y - y0]; });
      let a = 0;
      for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] - r[i][0]) * (r[j][1] + r[i][1]);
      const m2 = Math.abs(a) / 2 * TILE_M * TILE_M;
      if (m2 < SHED_M2 || (b.f === 3111 && m2 < HOUSE_M2)) continue;   // 物置・車庫・小さな屋根だけの小屋は描かない
      if (r[0][0] !== r[r.length - 1][0] || r[0][1] !== r[r.length - 1][1]) r.push(r[0]);
      ops.push({ k: { a: 1, c: m2 <= HOUSE_M2 && b.f !== 3103 ? C.Q : C.B, p: 30, rc: b.c | 0 }, pts: [r] });
    }
  }
  g.pois = dedupePois(pois, 4);
  const dh = (x, y) => dem[(y + 1) * DB + (x + 1)];
  ops.sort((a, b) => a.k.p - b.k.p);
  let seaDone = false;
  const sea = () => { if (!seaDone) { seaDone = true; if (coasts.length) seaFill(g, coasts); } };   // 海は海岸線で決める
  for (const o of ops) {
    if (o.k.p >= 18) sea();
    if (o.k.a) {
      // 家（国土地理院の小さい建物）は中心のマスだけ。1マスより小さい建物も、中心のマスだけは塗る
      const center = () => {
        const r = o.pts[0], m = r.reduce((s, p) => [s[0] + p[0] / r.length, s[1] + p[1] / r.length], [0, 0]);
        const mx = Math.floor(m[0]), my = Math.floor(m[1]);
        if (mx >= 0 && my >= 0 && mx < CHUNK && my < CHUNK) { g[my * CHUNK + mx] = o.k.c; if (g.rf) g.rf[my * CHUNK + mx] = o.k.rc; }
      };
      if (o.k.c === C.Q) center();
      else if (!fillPoly(g, o.pts, o.k.c)) { if (o.k.c === C.B) center(); }
      else if (o.k.rc && g.rf) fillPoly(g.rf, o.pts, o.k.rc);
    } else for (const line of o.pts) strokeLine(g, line, o.k.c, o.k.w);
  }
  sea();
  // 海岸線が通らない区画は、まるごと陸かまるごと海。地図データが何もなく、
  // さらに標高データも大半が「データなし」（標高がなければ三河湾側の南）のときだけ海とみなす
  if (!coasts.length && g.every(v => v === UNSET)) {
    let na = 0, known = 0;
    if (dem) for (let y = 0; y < CHUNK; y++) for (let x = 0; x < CHUNK; x++) { const h = dh(x, y); if (Number.isNaN(h)) { na++; known++; } else if (h > UNK) known++; }
    const isSea = known > CHUNK * CHUNK / 2 ? na > known * 0.9 : toLatLng((cx + 0.5) * CHUNK, (cy + 0.5) * CHUNK).lat < 34.82;
    if (isSea) g.fill(C.A);
  }
  fillLanduse(g, cx, cy, real);
  if (real) {   // 家のまわりは庭（草と植木）か、駐車場や通路（町の地面）
    const isQ = (x, y) => x >= 0 && y >= 0 && x < CHUNK && y < CHUNK && g[y * CHUNK + x] === C.Q;
    for (let y = 0; y < CHUNK; y++) for (let x = 0; x < CHUNK; x++) {
      const i = y * CHUNK + x;
      if (g[i] !== C.T || ((((x0 + x) * 73856093) ^ ((y0 + y) * 19349663)) >>> 0 & 3) === 0) continue;
      if (isQ(x - 1, y) || isQ(x + 1, y) || isQ(x, y - 1) || isQ(x, y + 1) || isQ(x - 1, y - 1) || isQ(x + 1, y - 1) || isQ(x - 1, y + 1) || isQ(x + 1, y + 1)) g[i] = C.G;
    }
  }
  if (!dem) { for (let i = 0; i < g.length; i++) g[i] |= 2 << 5; return g; }
  const ok = h => Number.isFinite(h) && h > UNK;
  for (let y = 0; y < CHUNK; y++) for (let x = 0; x < CHUNK; x++) {
    const i = y * CHUNK + x, h = dh(x, y), c = g[i];
    // 高い所の草地・森は丘や山に
    if (ok(h) && h >= HILL_M) {
      if (h >= MOUNTAIN_M && (c === C.G || c === C.W || c === C.P)) g[i] = C.M;
      else if (c === C.G || c === C.P) g[i] = C.K;
    }
    // 斜面の陰影（北西から光が当たる）。0暗い〜2平ら〜4明るい を上位ビットに入れる
    let sh = 2;
    const a = dh(x - 1, y - 1), b = dh(x + 1, y + 1);
    if (c !== C.A && ok(a) && ok(b)) {
      const sl = (b - a) / (2 * Math.SQRT2 * TILE_M);   // 南東へ上る斜面（北西向き）ほど明るい
      sh = sl > 0.12 ? 4 : sl > 0.04 ? 3 : sl < -0.12 ? 0 : sl < -0.04 ? 1 : 2;
    }
    g[i] |= sh << 5;
  }
  return g;
}

// 町なかの草原を住宅地に。西尾の OpenStreetMap は家がまだ一部しか描かれておらず、道が細かく通った住宅街まで草原に見える。
// まわり7×7マスに道や建物が多い草原（田畑・公園などは除く）だけを、道に面したマスは家・奥は家と庭に塗り替える。
// 区画を読み込むたびに行う（道・建物の数だけで決めるので、何度行っても同じ結果）
const TOWN_R = 3, TOWN_MIN = 13;
function townify(g) {
  const N = CHUNK, W1 = N + 1, S = new Int32Array(W1 * W1);
  for (let y = 0; y < N; y++) {
    let row = 0;
    for (let x = 0; x < N; x++) {
      const c = g[y * N + x] & 31;
      row += c === C.R || c === C.H ? 1 : c === C.B ? 2 : 0;
      S[(y + 1) * W1 + x + 1] = S[y * W1 + x + 1] + row;
    }
  }
  const road = (x, y) => { if (x < 0 || y < 0 || x >= N || y >= N) return false; const c = g[y * N + x] & 31; return c === C.R || c === C.H; };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x;
    if ((g[i] & 31) !== C.G) continue;
    const x0 = Math.max(0, x - TOWN_R), y0 = Math.max(0, y - TOWN_R), x1 = Math.min(N, x + TOWN_R + 1), y1 = Math.min(N, y + TOWN_R + 1);
    const n = S[y1 * W1 + x1] - S[y0 * W1 + x1] - S[y1 * W1 + x0] + S[y0 * W1 + x0];
    if (n * 49 < TOWN_MIN * (x1 - x0) * (y1 - y0)) continue;
    const front = road(x - 1, y) || road(x + 1, y) || road(x, y - 1) || road(x, y + 1);
    const h = ((x * 73856093) ^ (y * 19349663)) >>> 0;
    g[i] = (g[i] & ~31) | (front || h % 3 ? C.Q : C.T);
  }
  return g;
}

/* ---------- 標高（国土地理院 標高タイル dem_png、ズーム14＝約8m） ---------- */
const DEM_Z = 14;
const demCache = new Map();
const merc = (lat, lng, z = DEM_Z) => { const n = 256 * 2 ** z, r = lat * Math.PI / 180; return { x: (lng + 180) / 360 * n, y: (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n }; };
function demTile(x, y, z = DEM_Z) {
  const k = z + '/' + x + '/' + y;
  if (!demCache.has(k)) {
    demCache.set(k, (async () => {
      const res = await fetch(`https://cyberjapandata.gsi.go.jp/xyz/dem_png/${z}/${x}/${y}.png`);
      if (res.status === 404) return 'sea';        // タイルがない＝陸地がない（海）
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const bmp = await createImageBitmap(await res.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
      const c = document.createElement('canvas');
      c.width = c.height = 256;
      const x2 = c.getContext('2d', { willReadFrequently: true });
      x2.drawImage(bmp, 0, 0);
      const d = x2.getImageData(0, 0, 256, 256).data, h = new Float32Array(65536);
      for (let i = 0; i < 65536; i++) {
        const v = d[i * 4] * 65536 + d[i * 4 + 1] * 256 + d[i * 4 + 2];
        if (v === 8388608) { h[i] = NaN; continue; }                 // 2^23 は「データなし」
        const m = (v < 8388608 ? v : v - 16777216) * 0.01;
        h[i] = m < -100 || m > 1000 ? UNK : m;   // 指紋対策で画素が乱れたときなどの異常値は「不明」に
      }
      return h;
    })().catch(e => { demCache.delete(k); throw e; }));
  }
  return demCache.get(k);
}
// 区画（＋まわり1マス）の標高。取れなかったタイルの所は「不明」（海にはしない）。全部不明なら null
async function demFor(cx, cy) {
  const pts = [], need = new Map();
  for (let j = -1; j <= CHUNK; j++) for (let i = -1; i <= CHUNK; i++) {
    const ll = toLatLng(cx * CHUNK + i + 0.5, cy * CHUNK + j + 0.5), m = merc(ll.lat, ll.lng);
    const tx = Math.floor(m.x / 256), ty = Math.floor(m.y / 256);
    pts.push([tx + '/' + ty, Math.min(255, Math.floor(m.x - tx * 256)) + Math.min(255, Math.floor(m.y - ty * 256)) * 256]);
    need.set(tx + '/' + ty, [tx, ty]);
  }
  const got = new Map();
  await Promise.all([...need].map(async ([k, [tx, ty]]) => got.set(k, await demTile(tx, ty).catch(() => null))));
  const partial = [...got.values()].some(t => t === null);
  if ([...got.values()].every(t => t === null)) return null;
  const h = new Float32Array(DB * DB);
  pts.forEach(([k, off], i) => { const t = got.get(k); h[i] = t === 'sea' ? NaN : t ? t[off] : UNK; });
  return { h, partial };
}

// いまいる所の まわりの標高（転がる坂・等高線に使う）。タイルを読みこんだら同期で読める（読めていない所は null）
const demLive = new Map();   // タイル番号 → 標高（Float32Array）・'sea'・読みこみ中は null
let demGen = 0, heightFn = null;   // demGen：タイルが届くたびに増える（等高線を描きなおす）。heightFn：確かめるときに差しかえる標高
function demPx(X, Y) {   // ズーム14の画素の標高（m）。海は 0、読めていない・不明は null
  const tx = Math.floor(X / 256), ty = Math.floor(Y / 256), k = tx * 65536 + ty;
  if (!demLive.has(k)) {
    demLive.set(k, null);
    demTile(tx, ty).then(t => { demLive.set(k, t); demGen++; dirty = true; }, () => setTimeout(() => demLive.delete(k), 30000));   // 取れなければ 30秒後に もう一度
  }
  const t = demLive.get(k);
  if (t == null) return null;
  if (t === 'sea') return 0;
  const v = t[(Y - ty * 256) * 256 + (X - tx * 256)];
  return Number.isNaN(v) ? 0 : v <= UNK ? null : v;
}
function heightAt(x, y) {   // マスの座標 → 標高（m。となりの画素となめらかに まぜる）
  if (heightFn) return heightFn(x, y);
  return TATE ? TATE.height(x, y, demAt) : demAt(x, y);
}
function demAt(x, y) {
  const ll = toLatLng(x, y), m = merc(ll.lat, ll.lng), px = m.x - 0.5, py = m.y - 0.5, X = Math.floor(px), Y = Math.floor(py), fx = px - X, fy = py - Y;
  const a = demPx(X, Y), b = demPx(X + 1, Y), c = demPx(X, Y + 1), d = demPx(X + 1, Y + 1);
  if (a === null || b === null || c === null || d === null) return null;
  return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
}
// 坂：その場所の傾き（となりの マスとの標高の差。勾配 g：1なら 45度）と、下る向きへの加速（マス/秒²）。
// 西尾の平野は ほとんど平ら（0.1%くらい）で、碧海台地のへり（段丘の崖）や 幡豆の山・八ツ面山で急になる。ゲームでは本当より強く転がす
const SLOPE_K = 45, SLOPE_MIN = 0.015, SLOPE_MAXA = 12;   // 勾配1あたりの加速・これより ゆるい坂では止まっていられる・いちばん強い加速
function slopeAt(x, y) {
  const e = heightAt(x + 1, y), w = heightAt(x - 1, y), so = heightAt(x, y + 1), n = heightAt(x, y - 1);
  if (e === null || w === null || so === null || n === null) return { x: 0, y: 0, g: 0, known: false };
  const gx = (e - w) / (2 * TILE_M), gy = (so - n) / (2 * TILE_M), g = Math.hypot(gx, gy);
  if (g < SLOPE_MIN) return { x: 0, y: 0, g, known: true };
  const a = Math.min(SLOPE_MAXA, (g - SLOPE_MIN) * SLOPE_K);
  return { x: -gx / g * a, y: -gy / g * a, g, known: true };
}
// 等高線の段：30mまでは 2mごと、150mまでは 10mごと、それより上は 25mごと（平野の小さな高低差も、山の急な坂も 見やすく）
const contourLvl = h => (h < 30 ? Math.floor(h / 2) : h < 150 ? 15 + Math.floor((h - 30) / 10) : 27 + Math.floor((h - 150) / 25));
const contourMajor = l => (l < 15 ? l % 5 === 0 : l < 27 ? (l - 15) % 5 === 2 : (l - 27) % 2 === 0);   // 計曲線（10m・50mごと）は こく
const contour = { key: '', L: null };
const CONTOUR_COL = ['', 'rgba(92,52,18,.42)', 'rgba(92,52,18,.62)'];   // 1：ふつうの線（1点）・2：計曲線（2点）
function drawContours(tx0, ty0, tx1, ty1, ox, oy, T) {   // 等高線（半マスごとに標高の段を調べ、段が変わる さかいに 点の線）
  const S = 2, nx = (tx1 - tx0) * S, ny = (ty1 - ty0) * S, key = `${tx0},${ty0},${tx1},${ty1},${demGen},${heightFn ? 1 : 0}`;
  if (contour.key !== key) {
    const L = new Int16Array(nx * ny);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const x = tx0 + (i + 0.5) / S, y = ty0 + (j + 0.5) / S, c = codeAt(Math.floor(x), Math.floor(y));
      const h = c === C.A || c === C.B || c === C.X ? null : heightAt(x, y);
      L[j * nx + i] = h === null ? -1 : contourLvl(Math.max(0, h));
    }
    contour.key = key; contour.L = L;
  }
  const L = contour.L, u = Math.max(1, Math.round(T / 16)), half = T / S;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const a = L[j * nx + i];
    if (a < 0) continue;
    const X = Math.round(ox + (tx0 + i / S) * T), Y = Math.round(oy + (ty0 + j / S) * T);
    const r = i + 1 < nx ? L[j * nx + i + 1] : -1, d = j + 1 < ny ? L[(j + 1) * nx + i] : -1;
    if (r >= 0 && r !== a) { const k = contourMajor(Math.max(a, r)) ? 2 : 1; ctx.fillStyle = CONTOUR_COL[k]; ctx.fillRect(Math.round(X + half - u * k / 2), Y, u * k, Math.ceil(half)); }
    if (d >= 0 && d !== a) { const k = contourMajor(Math.max(a, d)) ? 2 : 1; ctx.fillStyle = CONTOUR_COL[k]; ctx.fillRect(X, Math.round(Y + half - u * k / 2), Math.ceil(half), u * k); }
  }
}

/* ---------- 地図データの取得と保存 ---------- */
const PX_KEY = 'nsg_px7_', PX_IDX = 'nsg_px7_idx', PX_DAYS = 30, PX_KEEP = 60;
const store = {
  get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* noop */ } },
};
const enc = g => String.fromCharCode(...g.map(c => 48 + c));
const dec = s => Uint8Array.from(s, ch => ch.charCodeAt(0) - 48);
const encode = g => { let s = ''; for (let i = 0; i < g.length; i += 4096) s += enc(g.subarray(i, i + 4096)); return s; };

function saveChunk(k, g, days) {
  const idx = (store.get(PX_IDX) || []).filter(x => x !== k);
  idx.push(k);
  while (idx.length > PX_KEEP) store.del(PX_KEY + idx.shift());
  if (!store.set(PX_KEY + k, { t: Date.now(), d: encode(g), p: g.pois || [], days, lu: !!g.lu })) {
    // 保存領域がいっぱいなら古い区画から消してもう一度
    while (idx.length > 1) { store.del(PX_KEY + idx.shift()); if (store.set(PX_KEY + k, { t: Date.now(), d: encode(g), p: g.pois || [], days, lu: !!g.lu })) break; }
  }
  store.set(PX_IDX, idx);
}

const chunks = new Map();   // "cx_cy" → { g, state: 'ok'|'queued'|'loading'|'fail'|'out', t }
const queue = [];
let pumping = false;
const nb = G.CFG.nishioBounds;

function chunkState(cx, cy) { const c = chunks.get(cx + '_' + cy); return c ? c.state : 'none'; }
function rawAt(tx, ty) {   // 下位5bit＝地形、上位＝陰影
  const cx = Math.floor(tx / CHUNK), cy = Math.floor(ty / CHUNK);
  const c = chunks.get(cx + '_' + cy);
  if (!c || !c.g) return C.X | (2 << 5);
  return c.g[(ty - cy * CHUNK) * CHUNK + (tx - cx * CHUNK)];
}
const codeAt = (tx, ty) => rawAt(tx, ty) & 31;
// 線路・道・水べの絵は まわりのマスを見て決めるので、マスごとに覚えておく（nbrLook。地図のまとまりを読みこむたびに忘れる）。
// せかいちず（1マス100m）でも同じ決め方を使う：描くあいだだけ gridAt と覚えておく場所を せかいちずのものにする（drawWorld）
const nbrCache = new Map(), worldNbr = new Map();
let gridAt = codeAt, nbrCur = nbrCache;

// 区画を作るか：西尾市の範囲（佐久島を含む長方形）にかかるか、となりの市町（region.js）の境界から約300m以内にかかるもの
function chunkInPlay(cx, cy) {
  if (TATE) return cx === Math.floor(TATE.x / CHUNK) && cy >= 0 && cy < TATE.h / CHUNK;
  const b = chunkBox(cx, cy);
  if (!(b.n < nb[0][0] - 0.01 || b.s > nb[1][0] + 0.01 || b.e < nb[0][1] - 0.01 || b.w > nb[1][1] + 0.01)) return true;
  // 本店から半径15km（＋約300m）の円にかかる区画（区画の中で本店にいちばん近い点で調べる）
  const h = G.CFG.home, la = Math.min(Math.max(h.lat, b.s), b.n), lo = Math.min(Math.max(h.lng, b.w), b.e);
  if (Math.hypot((la - h.lat) * 111320, (lo - h.lng) * 111320 * Math.cos(h.lat * Math.PI / 180)) <= h.r + 300) return true;
  const pad = 0.003, s = b.s - pad, n = b.n + pad, w = b.w - pad, e = b.e + pad;
  for (const c of G.REGION) {
    if (n < c.bbox[0][0] || s > c.bbox[1][0] || e < c.bbox[0][1] || w > c.bbox[1][1]) continue;
    // 境界の点が区画に入っているか、区画の中の5×5の点のどれかが市町の中か
    if (c.rings.some(r => r.some(p => p[0] >= s && p[0] <= n && p[1] >= w && p[1] <= e))) return true;
    for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) {
      const q = G.cityAt(s + (n - s) * i / 4, w + (e - w) * j / 4);
      if (q && q.id === c.id) return true;
    }
  }
  return false;
}

// 読めなかった 区画を すぐ 読みなおす（2026-12-29 に ためして 見つけた：ひらいた ときに 電波が 少し 途切れると、つぎに 読みなおす 60秒後まで 1歩も 動けず、知らせを おしても 何も 起きなかった）。
// 読みなおすのは、知らせを おした とき と、電波が もどった とき だけ（ひとりでに 何度も 取りに いかない）
function chunksAgain() {
  let n = 0;
  for (const [k, c] of chunks) if (c.state === 'fail') { chunks.delete(k); n++; }
  if (n) { dirty = true; mzRt.key = ''; }   // 道すじも さがしなおす
  return n;
}
window.addEventListener('online', () => chunksAgain());
if (TATE) overpass = () => Promise.reject(new Error('縦長の 町は 用意した 区画だけ'));   // 読めない ときに 別の 土地で うめない（1分 おいて 取りなおす）
function ensureChunk(cx, cy) {
  const k = cx + '_' + cy;
  const c = chunks.get(k);
  if (c && !(c.state === 'fail' && Date.now() - c.t > 60000)) return;
  if (!chunkInPlay(cx, cy)) { chunks.set(k, { state: 'out' }); return; }
  // 用意した区画（chunks/区画.json）を先に確かめたいので、端末の保存分はここでは使わず pump() で使う
  chunks.set(k, { state: 'queued' });
  queue.push([cx, cy]);
  bakedAhead();   // サイクル211b：用意した 区画の ファイルは 列に 入れた ときに 先に 取りに いく（下の bakedAhead。近い 順・上限つき）
  pump();
}

function chunkQuery(b) {
  const p = 0.0005, q = 0.03;   // 森は区画をすっぽり包むことがあるので、約3km広い範囲で取る
  const big = `(${(b.s - q).toFixed(5)},${(b.w - q).toFixed(5)},${(b.n + q).toFixed(5)},${(b.e + q).toFixed(5)})`;
  return `[out:json][timeout:90][bbox:${(b.s - p).toFixed(5)},${(b.w - p).toFixed(5)},${(b.n + p).toFixed(5)},${(b.e + p).toFixed(5)}];
(
  way["building"];
  way["highway"];
  way["railway"~"^(rail|light_rail|narrow_gauge)$"];
  way["waterway"~"^(river|canal|stream|riverbank)$"];
  way["natural"="coastline"];
  wr["natural"~"^(water|wood|beach|sand|scrub|wetland)$"];
  wr["natural"="wood"]${big};
  wr["landuse"="forest"]${big};
  wr["landuse"];
  wr["leisure"~"^(park|garden|pitch|playground|golf_course|recreation_ground|sports_centre)$"];
  wr["amenity"~"^(school|parking|university|college|hospital|kindergarten|place_of_worship|grave_yard)$"];
  nwr["amenity"~"^(townhall|hospital|school|kindergarten|university|college|library|police|fire_station|post_office)$"];
  nwr["shop"~"^(mall|department_store|supermarket)$"];
);
out geom qt;`;
}

// 用意しておいた区画（GitHub Actions の tools/bake-chunks.js が実際の地図データと標高から作った nishio-go/chunks/区画.json）
// 中身は「値の文字＋個数（36進）＋.」のくり返し（ランレングス）。なければ null（ブラウザで地図データを取る）
const unrle = s => {
  const g = new Uint8Array(CHUNK * CHUNK);
  let i = 0;
  for (const m of s.matchAll(/([\s\S])([0-9a-z]+)\./g)) { const n = parseInt(m[2], 36); if (i + n > g.length) return null; g.fill(m[1].charCodeAt(0) - 48, i, i + n); i += n; }
  return i === g.length ? g : null;
};
// サイクル211b（はじめの 1分・おそい 回線）：区画を 作る ワーカは 3つ（PUMP_PAR）で、ワーカが 区画の ファイルを 取りに いく ので、取りに いく のも 3つずつ だった。
// おそい 回線（3G ほど：往復 0.3秒・1.6Mbps）では 1つの 区画（gzip で 5〜11KB）に 0.8〜1.3秒 かかり、そのうち ほとんどが 待ち（往復）。
// はかった（390×844・本番と 同じ gzip・区画の ファイルを 0.4秒 おくらせる）：お米が 出て（5.9秒）から 手本（11.6秒）まで 5.7秒、その 間 区画 18個を 3つずつ 6回 待った。
// 直し：区画を 列に 入れた とき（ensureChunk）に、列の 区画の ファイルを 現在地に 近い 順に 先に 取りに いく（同時に BAKED_PAR まで・使う 前の ぶんは BAKED_KEEP まで）。区画を 作る（ほどく・塗る）の は これまでどおり 3つずつ・近い 順。
// 取る 区画・数は かえない（列に 入った 区画 だけ。地図データ（Overpass）からは 取らない）。取れなかった ときは これまでどおり null（保存分・地図データへ）
const BAKED_PAR = 8;
const BAKED_KEEP = 12;   // 先に 取って まだ 使って いない ファイルの 数の 上限（列が 長くても、ためこむ のは ここまで）
const bakedPre = new Map(), bakedWait = [];
let bakedLive = 0;
function bakedNext() {   // あいた 枠で、待って いる ファイルを 現在地に 近い 順に 取りはじめる（列に 入れた 順では なく）
  const here = camTile(), d = e => Math.hypot(e.cx - here.x / CHUNK, e.cy - here.y / CHUNK);
  for (let i = bakedWait.length - 1; i >= 0; i--) if (bakedWait[i].on) bakedWait.splice(i, 1);
  bakedWait.sort((a, b) => d(a) - d(b));
  while (bakedLive < BAKED_PAR && bakedWait.length) bakedWait.shift().go();
}
function bakedFetch(cx, cy, now) {   // 区画の ファイルの 約束（json か null）。同じ 区画は 1回 だけ 取る。now：ワーカが えらんだ 区画は 枠を 待たずに すぐ 取る（これまでどおり）
  const k = cx + '_' + cy;
  if (BAKE) return Promise.resolve(null);
  let e = bakedPre.get(k);
  if (!e) {
    e = { cx, cy, on: false };
    e.p = new Promise(res => {
      e.go = () => {
        if (e.on) return;
        e.on = true; bakedLive++;
        fetch(`nishio-go/chunks/${k}.json`).then(r => (r.ok ? r.json() : null)).catch(() => null).then(j => { bakedLive--; res(j); bakedNext(); });
      };
    });
    bakedPre.set(k, e); bakedWait.push(e);
  }
  if (now) e.go(); else bakedNext();
  return e.p;
}
function bakedAhead() {   // 列の 区画の うち 現在地に 近い ものから、BAKED_KEEP まで 先に 取りに いく
  if (BAKE || bakedPre.size >= BAKED_KEEP) return;
  const here = camTile(), d = q => Math.hypot(q[0] - here.x / CHUNK, q[1] - here.y / CHUNK);
  for (const q of queue.slice().sort((a, b) => d(a) - d(b))) {
    if (bakedPre.size >= BAKED_KEEP) break;
    if (!bakedPre.has(q[0] + '_' + q[1])) bakedFetch(q[0], q[1]);
  }
}
async function bakedChunk(cx, cy) {
  if (BAKE) return null;
  try {
    const j = await bakedFetch(cx, cy, true);
    bakedPre.delete(cx + '_' + cy);   // 使ったら 手ばなす（あとで 読みなおす ときは もう 1回 取る）
    bakedAhead();   // あいた ぶん だけ、次に 近い 区画の ファイルを 取りに いく
    const g = j && typeof j.d === 'string' ? unrle(j.d) : null;
    if (!g) return null;
    g.pois = Array.isArray(j.p) ? j.p : [];
    g.lu = (j.cv || 1) >= 2;   // 版2からは土地利用で塗ってある
    if (typeof j.r === 'string') g.rf = unrle(j.r);   // 版3から：屋根の色（国土地理院の建物と空中写真）
    return g;
  } catch (e) { return null; }
}

// 海の 道（2026-12-29 に 遊んで 見つけた：前島と 竹島は どこへも 道が つながらず、行き先の 点線が 出なくて 島から 出られなかった）。
// ・前島：本物の「トンボロ」（潮が 引くと、海の 中に 前島まで 歩ける 砂の 道が 出る。出典は docs/dots-nishio.md の「幡豆の海と沖の島」）を、東幡豆の 浜まで 地図の マスに 書く。まん中は 歩ける 土の 道・両がわは 砂
// ・竹島：橋は 地図に あるが、ななめの かどの 1マスだけ 切れて いたので つなぐ
// かえるのは 海の マスと、道が 通る 森・浜・草の マス だけ（建物・もとの 道は そのまま）。まちの 版（蒲郡 など）は 自分の 橋の きまりが あるので さわらない
let umiTiles = null;
function umiMichi(g, cx, cy) {
  if (window.NSG_EDITION && window.NSG_EDITION.id && window.NSG_EDITION.id !== 'shop') return;
  if (!umiTiles) {
    umiTiles = new Map();
    const put = (x, y, c) => { const k = x + ',' + y; if (c === C.D || c === C.R || !umiTiles.has(k)) umiTiles.set(k, [x, y, c]); };
    let px = 2803, py = 3064;   // 前島の 道の はし → 東幡豆の 浜（ゆるい まがり）
    const naka = [[px, py]];
    for (let i = 1; i <= 160; i++) {
      const t = i / 160, q = 1 - t, x = Math.round(q * q * 2803 + 2 * q * t * 2806 + t * t * 2830), y = Math.round(q * q * 3064 + 2 * q * t * 3022 + t * t * 2995);
      while (px !== x || py !== y) { if (px !== x) px += Math.sign(x - px); else py += Math.sign(y - py); naka.push([px, py]); }   // 上下左右だけで つなぐ（ななめは めいろで 切れる）
    }
    for (const [x, y] of naka) put(x, y, C.D);
    for (const [x, y] of naka) for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) + Math.abs(j) < 4) put(x + i, y + j, C.S);
    put(1269 * MZ_K + 2, 858 * MZ_K + 2, C.R);   // 竹島の 橋
  }
  for (const [x, y, c] of umiTiles.values()) {
    if (Math.floor(x / CHUNK) !== cx || Math.floor(y / CHUNK) !== cy) continue;
    const i = (y - cy * CHUNK) * CHUNK + (x - cx * CHUNK);
    const o = g[i] & 31;
    if (o === C.A || (c === C.D && (o === C.S || o === C.W || o === C.G))) g[i] = (g[i] & ~31) | c;   // 道の まん中 だけは、島の 森・浜も 通す（島の 中の 道まで とどかせる）
  }
}

const PUMP_PAR = 3;   // 区画を同時に読む数
async function loadChunk(cx, cy) {   // 区画1つ：用意した区画 → 端末の保存分 → 地図データから作る。どの段で失敗しても fail にしてワーカは止めない（並行数の上限と queue の消化を保つ）
  const k = cx + '_' + cy;
  chunks.set(k, { state: 'loading' });
  try {
  // 1) 用意した区画（いつも最新を使う。ブラウザのHTTPキャッシュが効くので2回目からは軽い。端末には保存しない）
  const pre = await bakedChunk(cx, cy);
  if (pre && typeof umiMichi === 'function') umiMichi(pre, cx, cy);   // 前島の 砂の 道・竹島の 橋の 切れ目
  if (pre) {
    // 土地利用で塗ってある区画（版2から）はそのまま。古い区画だけ、道の多い草地に家を並べる
    chunks.set(k, { state: 'ok', g: pre.lu ? pre : townify(pre), pois: pre.pois }); nbrCache.clear(); groundRevision++;
    dirty = true;
    return;
  }
  // 2) 用意した区画がなければ、前にブラウザで作って端末に保存した区画
  const saved = store.get(PX_KEY + k);
  if (saved && saved.d && saved.d.length === CHUNK * CHUNK && Date.now() - saved.t < (saved.days || PX_DAYS) * 864e5) {
    chunks.set(k, { state: 'ok', g: saved.lu ? dec(saved.d) : townify(dec(saved.d)), pois: saved.p || [] }); nbrCache.clear(); groundRevision++;
    dirty = true;
    return;
  }
  // 3) それもなければ、ブラウザで地図データと標高を取って作る
  try {
    // 地図データと標高を同時に取得（標高が取れなくても地図は作る）
    const [json, dem] = await Promise.all([overpass(chunkQuery(chunkBox(cx, cy))), demFor(cx, cy).catch(() => null), luReady]);
    const g = rasterize(json.elements || [], cx, cy, dem && dem.h);
    saveChunk(k, g, dem && !dem.partial ? PX_DAYS : 1);   // 標高が欠けた区画は1日で取り直す
    chunks.set(k, { state: 'ok', g: BAKE || g.lu ? g : townify(g), pois: g.pois || [] }); nbrCache.clear(); groundRevision++;
  } catch (e) {
    chunks.set(k, { state: 'fail', t: Date.now() });
  }
  } catch (e) {   // 用意した区画・保存分の変換などで失敗したときも、loading のまま残さない
    chunks.set(k, { state: 'fail', t: Date.now() });
  }
  dirty = true;
}

// サイクル210（はじめの 1分：開いて から 手本まで）：区画は 3つ 同時に 読む はずが、はじめは 1つずつ しか 読んで いなかった
// （区画は 1つずつ 足される。足された とき 読んで いる 間なら pump() は 何も せず、のこりの ワーカは 列が からで もう 終わって いた。
//  はかった：390×844 で 開いて、区画の 取りに 行く 時刻が 617・781・840・874・1014ms…と 1つずつ。道すじ（1.18秒）の 前に 5つ ぶん つながって 待つ）。
// 直し：読んで いる ワーカの 数（pumpLive）を 数え、読んで いる 間に 足されても PUMP_PAR まで ワーカを ふやす。同時に 読む 数の 上限（3）・読む 区画・近い 順は かえない
let pumpLive = 0;
async function pump() {
  if (pumping) { while (pumpLive < PUMP_PAR && queue.length) pumpWorker(); return; }   // サイクル210：読んで いる 間に 足された：あいて いる ぶん だけ ワーカを ふやす
  pumping = true;
  try {
    await Promise.all(Array.from({ length: PUMP_PAR }, pumpWorker));
  } finally { pumping = false; }
  if (queue.length) pump();   // 終わるまぎわに足された区画があれば読み直す
}

async function pumpWorker() {
  if (pumpLive >= PUMP_PAR) return;
  pumpLive++;
  try {
    while (queue.length) {
      // 現在地に近い区画から
      const here = camTile();
      queue.sort((a, b) => Math.hypot(a[0] - here.x / CHUNK, a[1] - here.y / CHUNK) - Math.hypot(b[0] - here.x / CHUNK, b[1] - here.y / CHUNK));
      const [cx, cy] = queue.shift();
      await loadChunk(cx, cy);
    }
  } finally { pumpLive--; }
}

async function overpass(query) {
  let last;
  for (const url of G.CFG.overpass) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), BAKE ? 200000 : 90000);
    try {
      const res = await fetch(url, { method: 'POST', body: 'data=' + encodeURIComponent(query),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, signal: ctl.signal });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      // Overpass は時間切れなどでも HTTP 200 で、remark に error を入れて途中までのデータを返すことがある
      if (json.remark && /error|runtime/i.test(json.remark)) throw new Error(json.remark);
      return json;
    } catch (e) { last = e; } finally { clearTimeout(timer); }
  }
  throw last || new Error('取得失敗');
}

/* ---------- 西尾市全体のドット絵マップ（せかいちず）：1マス＝100m ----------
 * ふだんは GitHub Actions で実際の地図データ（OpenStreetMap・地理院の標高）から作っておいた nishio-go/world.json を読む。
 * 読めないときだけ、ブラウザで地図データを取って作る（軽い問い合わせだけ）。
 * NSG_BAKE（tools/bake-world.js）のときは、田んぼ・茶畑・工場・公園なども取って細かく作る */
const BAKE = !!window.NSG_BAKE;
const WB = { s: 34.68, w: 136.86, n: 35.05, e: 137.43 }, WT = 100;   // 西尾市と となりの市町（岡崎・安城・碧南・幸田・蒲郡・高浜。region.js の範囲を含む）と、本店から15km（西は半田・武豊まで）
const WW = Math.ceil((WB.e - WB.w) * M_LNG / WT), WH = Math.ceil((WB.n - WB.s) * M_LAT / WT);
const llToW = (lat, lng) => ({ x: (lng - WB.w) * M_LNG / WT, y: (WB.n - lat) * M_LAT / WT });

/* ---------- あしあと（歩いた道を地図に残す） ----------
 * 歩いたマス（8m）を、区画（128×128マス）ごとのビット列で覚える。ゲームの記録とは別の localStorage（記録のかぎ＋_trail。大きくなるので）。
 * 歩く地図では歩いたマスに足あと、せかいちずでは歩いたマスのある100mのマスに色をつける。数えるのは歩いた分だけ（game.js の trackWalk から trailWalk）
 * 記録は「あるいて移動」と「操作して移動」で別（版ごとにも別） */
const TRAIL = { key: '', map: new Map(), world: new Set(), dirty: 0, timer: 0 };
const TRAIL_BYTES = CHUNK * CHUNK / 8;
function trailWorldAdd(tx, ty) { const ll = toLatLng(tx + 0.5, ty + 0.5), w = llToW(ll.lat, ll.lng), wx = Math.floor(w.x), wy = Math.floor(w.y); if (wx >= 0 && wy >= 0 && wx < WW && wy < WH) TRAIL.world.add(wy * WW + wx); }
function trailLoad() {
  const key = G.stateKey + '_trail';
  if (key === TRAIL.key) return;
  trailSave();
  TRAIL.key = key; TRAIL.map = new Map(); TRAIL.world = new Set(); groundRevision++;
  const raw = store.get(key) || {};
  for (const [k, b64] of Object.entries(raw)) {
    const m = /^(-?\d+)_(-?\d+)$/.exec(k);
    if (!m || typeof b64 !== 'string') continue;
    let bin;
    try { bin = atob(b64); } catch (e) { continue; }
    if (bin.length !== TRAIL_BYTES) continue;
    const a = new Uint8Array(TRAIL_BYTES);
    for (let i = 0; i < TRAIL_BYTES; i++) a[i] = bin.charCodeAt(i);
    TRAIL.map.set(k, a);
    const cx = +m[1], cy = +m[2];
    for (let i = 0; i < TRAIL_BYTES; i++) if (a[i]) for (let j = 0; j < 8; j++) if (a[i] & (1 << j)) { const n = i * 8 + j; trailWorldAdd(cx * CHUNK + n % CHUNK, cy * CHUNK + Math.floor(n / CHUNK)); }
  }
  dirty = true;
}
function trailSave() {
  clearTimeout(TRAIL.timer); TRAIL.timer = 0;
  if (!TRAIL.key || !TRAIL.dirty) return;
  const out = {};
  for (const [k, a] of TRAIL.map) { let bin = ''; for (let i = 0; i < a.length; i += 4096) bin += String.fromCharCode.apply(null, a.subarray(i, i + 4096)); out[k] = btoa(bin); }
  if (store.set(TRAIL.key, out)) { TRAIL.dirty = 0; return; }
  // 保存領域がいっぱい：読みなおせる地図の区画のとっておきを古いものから消して、もう一度（あしあとは消えると戻せないので先にとる）
  const idx = store.get(PX_IDX) || [];
  while (idx.length) {
    store.del(PX_KEY + idx.shift());
    if (store.set(TRAIL.key, out)) { store.set(PX_IDX, idx); TRAIL.dirty = 0; return; }
  }
  store.set(PX_IDX, idx);
  if (!TRAIL.warned) { TRAIL.warned = true; G.toast('このブラウザに あしあとを 保存できませんでした。スマホの 空きや、ブラウザの 設定（プライベート モード など）を 見てみてね。'); }
}
// 記録を消す（せってい）：いまのモードのあしあとを、保存したものごと消す
function trailClear() {
  if (G.demo) window.nsgAdventure?.reset();
  trailLoad();
  clearTimeout(TRAIL.timer); TRAIL.timer = 0; TRAIL.dirty = 0;
  TRAIL.map = new Map(); TRAIL.world = new Set(); groundRevision++;
  store.del(TRAIL.key);
  dirty = true;
}
function trailHas(tx, ty) {
  const cx = Math.floor(tx / CHUNK), cy = Math.floor(ty / CHUNK), a = TRAIL.map.get(cx + '_' + cy);
  if (!a) return false;
  const n = (ty - cy * CHUNK) * CHUNK + (tx - cx * CHUNK);
  return !!(a[n >> 3] & (1 << (n & 7)));
}
function trailSet(tx, ty) {   // はじめて歩いたマスなら true
  const cx = Math.floor(tx / CHUNK), cy = Math.floor(ty / CHUNK), k = cx + '_' + cy;
  let a = TRAIL.map.get(k);
  if (!a) { a = new Uint8Array(TRAIL_BYTES); TRAIL.map.set(k, a); }
  const n = (ty - cy * CHUNK) * CHUNK + (tx - cx * CHUNK);
  if (a[n >> 3] & (1 << (n & 7))) return false;
  a[n >> 3] |= 1 << (n & 7);
  trailWorldAdd(tx, ty);
  terrain?.invalidate(tx, ty);
  return true;
}
// 2つの位置のあいだを歩いた：あいだのマスをぜんぶ足あとにして、はじめて歩いたマスの数を返す（GPS は数十mおきなので、線でつなぐ）
// each(x, y)：あいだのマスごとに呼ぶ（あるいて移動の生きもの。true を返したら、その回はもう呼ばない）
function trailWalk(lat1, lng1, lat2, lng2, each) {
  trailLoad();
  const a = toTile(lat1, lng1), b = toTile(lat2, lng2);
  let x = Math.floor(a.x), y = Math.floor(a.y);
  const x2 = Math.floor(b.x), y2 = Math.floor(b.y), dx = Math.abs(x2 - x), dy = -Math.abs(y2 - y), sx = x < x2 ? 1 : -1, sy = y < y2 ? 1 : -1;
  if (Math.hypot(dx, dy) > 80) return 0;   // 640m より遠い1歩は数えない（ワープ・GPS の飛び。ななめも まっすぐの距離で）
  let err = dx + dy, fresh = 0, stop = !each;
  for (;;) {
    if (trailSet(x, y)) fresh++;
    if (!stop && each(x, y)) stop = true;
    if (x === x2 && y === y2) break;
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x += sx; }
    if (e2 <= dx) { err += dx; y += sy; }
  }
  if (fresh) {
    TRAIL.dirty += fresh; dirty = true;
    if (TRAIL.dirty >= 40) trailSave(); else if (!TRAIL.timer) TRAIL.timer = setTimeout(trailSave, 8000);
  }
  return fresh;
}
addEventListener('pagehide', trailSave);
document.addEventListener('visibilitychange', () => { if (document.hidden) trailSave(); });
// 足あとの絵：マスごとに向きと位置を少しずらした2つの足（地面の色に合わせて、明るい地面にはこげ茶・暗い地面には白っぽく）
const TRAIL_DARK = new Set([C.H, C.A, C.W, C.M, C.L, C.B]);
function drawFoot(code, tx, ty, X, Y, T) {
  const u = T / 16, h = ((tx * 73856093) ^ (ty * 19349663)) >>> 0, ox = (h % 5) - 2, oy = ((h >>> 3) % 5) - 2, flip = (h >>> 6) & 1;
  ctx.fillStyle = TRAIL_DARK.has(code) ? 'rgba(255,248,230,.55)' : 'rgba(70,45,25,.5)';
  for (const [fx, fy] of flip ? [[5, 4], [9, 8]] : [[9, 4], [5, 8]]) {
    ctx.fillRect(X + Math.round((fx + ox) * u), Y + Math.round((fy + oy) * u), Math.ceil(2 * u), Math.ceil(3 * u));
    ctx.fillRect(X + Math.round((fx + ox) * u), Y + Math.round((fy + oy - 1.5) * u), Math.ceil(2 * u), Math.ceil(u));   // つま先
  }
}
const wToLL = (x, y) => ({ lat: WB.n - y * WT / M_LAT, lng: WB.w + x * WT / M_LNG });
// 名前の表の中身（川・町名）を変えたら番号を上げる。古い番号の保存分は消して、新しい地図を取り直してもらう
const WORLD_KEY = 'nsg_world8', WORLD_FILE = 'nishio-go/world.json';
// world.json は 1回だけ 読む（にしおサイクル128：町名の 表 loadTowns と せかいちず buildWorld が べつべつに fetch して、遅い 回線（1.5Mbps）で 417KB を 2回 読み、地図が 動きだすのが おくれていた）。
//   読んでいる 間は 同じ 約束を 返す。終わったら 手ばなす（取れなかった ときの やりなおし・作り直しの 読みなおしは これまでどおり。ブラウザの HTTP キャッシュの 確かめだけで 軽い）
let worldJsonP = null;
function worldJson() {
  if (!worldJsonP) worldJsonP = fetch(WORLD_FILE, { cache: 'no-cache' }).then(r => (r.ok ? r.json() : null)).catch(() => null).finally(() => { worldJsonP = null; });
  return worldJsonP;
}
for (let i = 1; i <= 7; i++) store.del('nsg_world' + i);
let world = null, worldPois = [], worldLabels = [], worldImg = null, worldState = 'none';   // none | building | ok | fail

// サイクル98：未読込（C.X）は 黒い穴ではなく 淡い霧。Sky の 物差し（見えない所は 柔らかい光の霧で、暗闇に しない）
const UNREAD_BG = '#c9d6c0';
const UNREAD_DOT = '#aebfa5';

// 引いて見るときの地図の色（ドット絵タイルの代表色。道は目立つように明るく）
const WCOL = { [C.G]: '#3f9b3c', [C.F]: PADDY_COL, [C.T]: '#d8ccaa', [C.W]: '#1f6528', [C.P]: '#55b650', [C.A]: '#2a62c9', [C.S]: '#e7cf8c',
  [C.B]: '#b4472f', [C.R]: '#f1e6c4', [C.H]: '#f6c34a', [C.L]: '#4a3a2a', [C.D]: '#c9a66b', [C.X]: UNREAD_BG, [C.M]: '#8d6e4f', [C.K]: '#6cc35a',
  [C.E]: '#2f7a34', [C.V]: '#9a6b3f', [C.I]: '#a3a8ab', [C.J]: '#e4dfd2', [C.Y]: '#4a9a46', [C.N]: '#dfe9ee', [C.U]: PADDY_COL, [C.Q]: '#c9a27a' };
function makeWorldImg() {
  worldNbr.clear();   // せかいちずが変わったら、つながる向きの絵を決め直す
  if (!world) return;
  const c = document.createElement('canvas');
  c.width = WW; c.height = WH;
  const x = c.getContext('2d'), img = x.createImageData(WW, WH);
  const rgb = {};
  for (const [k, v] of Object.entries(WCOL)) rgb[k] = [parseInt(v.slice(1, 3), 16), parseInt(v.slice(3, 5), 16), parseInt(v.slice(5, 7), 16)];
  for (let i = 0; i < world.length; i++) { const [r, g, b] = rgb[world[i]] || rgb[C.X]; img.data[i * 4] = r; img.data[i * 4 + 1] = g; img.data[i * 4 + 2] = b; img.data[i * 4 + 3] = 255; }
  x.putImageData(img, 0, 0);
  worldImg = c;
}

// 地図データは、軽い「名前」の問い合わせと、範囲を4×4に分けた「線と面」の問い合わせに分けて取る
// （市全体を1回で取ると、無料の Overpass サーバーでは時間切れになるため）。届いた所から順に地図に反映する
const WSPLIT = BAKE ? 8 : 4;
function worldNamesQuery() {
  return `[out:json][timeout:60][bbox:${WB.s},${WB.w},${WB.n},${WB.e}];
node["place"~"^(city|town|village|suburb|quarter|neighbourhood|hamlet)$"]["name"];
out qt;
nwr["place"="island"]["name"];
out center qt;
node["railway"="station"]["name"];
out qt;
nwr["amenity"~"^(townhall|hospital|library|fire_station)$"];
out center qt;
nwr["shop"~"^(mall|department_store)$"];
out center qt;`;
}
function worldPartQuery(s, w, n, e) {
  const rich = BAKE ? `
  wr["natural"="water"];
  wr["natural"~"^(beach|sand|wetland|scrub)$"];
  wr["landuse"~"^(farmland|paddy|orchard|vineyard|plant_nursery|greenhouse_horticulture|meadow|grass|recreation_ground|cemetery|religious|aquaculture|salt_pond|reservoir|basin)$"];
  wr["leisure"~"^(park|golf_course|pitch|sports_centre|stadium|nature_reserve)$"];
  wr["amenity"~"^(school|university|college|hospital|place_of_worship|grave_yard)$"];` : '';
  return `[out:json][timeout:${BAKE ? 180 : 90}][bbox:${s.toFixed(4)},${w.toFixed(4)},${n.toFixed(4)},${e.toFixed(4)}];
(
  way["waterway"~"^(river|canal)$"];
  wr["natural"="water"]["water"~"^(river|lake|reservoir|pond|canal)$"];
  way["railway"="rail"];
  way["highway"~"^(motorway|trunk|primary|secondary|tertiary)$"];
  wr["natural"="wood"];
  wr["landuse"~"^(forest|residential|commercial|retail|industrial)$"];${rich}
);
out geom qt;`;
}
// 地名の大きさ。町名（quarter / neighbourhood / hamlet）は寄ったときだけ出す
// 名前の表は [x, y, 名前, 大きさ, 種類]。種類は st=駅、tw=町名、rv=川（古いデータで種類がなければ、大きさ1は駅）
const RANK = { city: 4, town: 3, island: 3, village: 2, suburb: 2, quarter: 1, neighbourhood: 1, hamlet: 1 };
const TOWN_PLACE = new Set(['quarter', 'neighbourhood', 'hamlet']);
function parseWorldNames(elements) {
  const wp = [], wl = [];
  for (const el of elements) {
    const tg = el.tags || {}, kind = poiKind(tg), c = elCenter(el), q = c && llToW(c.lat, c.lon);
    if (!q || q.x < 0 || q.y < 0 || q.x >= WW || q.y >= WH) continue;
    if (kind && WORLD_POI.has(kind)) wp.push([+q.x.toFixed(2), +q.y.toFixed(2), kind, String(tg.name || '').slice(0, 40)]);
    else if ((RANK[tg.place] || (tg.railway === 'station' && tg.station !== 'miniature')) && tg.name) {   // 遊園地の豆汽車の駅は除く
      let name = String(tg.name).slice(0, 12);
      const st = !tg.place && tg.railway === 'station';
      if (st && !name.endsWith('駅')) name += '駅';
      wl.push([+q.x.toFixed(2), +q.y.toFixed(2), name, RANK[tg.place] || 1, st ? 'st' : TOWN_PLACE.has(tg.place) ? 'tw' : undefined]);
    }
  }
  return [dedupePois(wp, 1.5), wl.filter((l, i) => !wl.slice(0, i).some(m => m[2] === l[2] && Math.hypot(m[0] - l[0], m[1] - l[1]) < 5))];
}
function addWorldFeatures(elements, L) {
  for (const el of elements) {
    let rings;
    if (el.type === 'way' && el.geometry) rings = [el.geometry];
    else if (el.type === 'relation' && el.members) rings = el.members.filter(m => m.type === 'way' && m.geometry).map(m => m.geometry);
    else continue;
    if (!rings.length || !rings[0].length) continue;
    const t = el.tags || {}, pts = rings.map(r => r.map(p => { const q = llToW(p.lat, p.lon); return [q.x, q.y]; }));
    if (t.waterway) {
      if (t.waterway === 'river') { L.lines.push([pts, C.A, 30]); if (t.name) addRiver(L, String(t.name).slice(0, 12), pts); }
    }   // 用水路（canal）は1マス100mだと町じゅうが水に見えるので描かない（幅のある水面は natural=water で描く）
    else if (t.railway) L.lines.push([pts, C.L, 40]);
    else if (t.highway) L.lines.push(/^(motorway|trunk|primary)/.test(t.highway) ? [pts, C.H, 42] : [pts, C.R, 41]);
    else {   // 面は歩く地図と同じ分け方（田んぼ・茶畑・工場・境内・墓地・公園…）。重なりは優先度の高いものを上に
      const k = classify(t, true);
      if (k && k.a && k.c !== C.B) L.areas.push([pts, k.c, k.p]);
    }
  }
}
// 区切った問い合わせの境目にかかる川は同じ線が何度も届くので、線の形（すべての点）がまったく同じものは1回だけ数える。
// 川のリレーションと、その中の線そのものの両方が届いたときも同じ形なので重ならない
function addRiver(L, name, pts) {
  const seen = L.riverSeen || (L.riverSeen = new Set());
  const keep = pts.filter(line => {
    const k = name + '|' + line.map(p => p[0].toFixed(3) + ',' + p[1].toFixed(3)).join(';');
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  if (keep.length) (L.rivers = L.rivers || []).push([name, keep]);
}
// 川の名前：OSM では1本の川がいくつもの線に分かれていることが多いので、同じ名前でつながっている線を1本にしてから、
// 長い川には40マス（4km）ごとに名前を置く（短い川は出さない。同じ名前どうしは30マス以上はなす）
function joinLines(lines) {
  const eq = (a, b) => Math.abs(a[0] - b[0]) < 0.05 && Math.abs(a[1] - b[1]) < 0.05;
  const out = lines.map(l => l.slice());
  for (let merged = true; merged;) {
    merged = false;
    for (let i = 0; i < out.length && !merged; i++) for (let j = i + 1; j < out.length && !merged; j++) {
      const a = out[i], b = out[j];
      let m = null;
      if (eq(a[a.length - 1], b[0])) m = a.concat(b.slice(1));
      else if (eq(b[b.length - 1], a[0])) m = b.concat(a.slice(1));
      else if (eq(a[a.length - 1], b[b.length - 1])) m = a.concat(b.slice(0, -1).reverse());
      else if (eq(a[0], b[0])) m = a.slice().reverse().concat(b.slice(1));
      if (m) { out[i] = m; out.splice(j, 1); merged = true; }
    }
  }
  return out;
}
function riverLabels(L) {
  const byName = new Map();
  for (const [name, pts] of L.rivers || []) { if (!byName.has(name)) byName.set(name, []); byName.get(name).push(...pts); }
  const chains = [];
  for (const [name, lines] of byName) for (const line of joinLines(lines)) {
    let len = 0;
    for (let i = 1; i < line.length; i++) len += Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
    if (len >= 8) chains.push([name, line, len]);
  }
  chains.sort((a, b) => b[2] - a[2]);
  const at = (line, dist) => {
    for (let i = 1; i < line.length; i++) {
      const d = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
      if (dist <= d) { const t = d ? dist / d : 0; return [line[i - 1][0] + (line[i][0] - line[i - 1][0]) * t, line[i - 1][1] + (line[i][1] - line[i - 1][1]) * t]; }
      dist -= d;
    }
    return line[line.length - 1];
  };
  const out = [];
  for (const [name, line, len] of chains) {
    const n = Math.max(1, Math.floor(len / 40));
    for (let k = 0; k < n; k++) {
      const [x, y] = at(line, (k + 0.5) * len / n);
      if (x < 0 || y < 0 || x >= WW || y >= WH) continue;
      if (out.some(l => l[2] === name && Math.hypot(l[0] - x, l[1] - y) < 30)) continue;
      out.push([+x.toFixed(2), +y.toFixed(2), name, 2, 'rv']);
    }
  }
  return out;
}
// 標高から作った下地（海・山・丘・平地=UNSET）に、地図データの面と線を重ねる
function combineWorld(base, L) {
  const g = base.slice(), ag = new Uint8Array(g.length).fill(UNSET);
  L.areas.slice().sort((a, b) => a[2] - b[2]).forEach(([pts, code]) => fillPoly(ag, pts, code, WW, WH));
  for (let i = 0; i < g.length; i++) {
    const c = g[i], a = ag[i];
    if (a === UNSET || c === C.M) continue;   // 山はそのまま
    g[i] = a;   // 海でも地図データで田畑・町なみなどがある所は陸（埋め立て地）。丘も土地利用で塗る
  }
  // 地図データで塗られていない所（と丘）は、土地利用（100mメッシュ＝せかいちずの1マスとほぼ同じ大きさ）で塗る
  if (LU) for (let i = 0; i < g.length; i++) {
    if (g[i] !== UNSET && g[i] !== C.K) continue;
    const q = wToLL(i % WW + 0.5, Math.floor(i / WW) + 0.5), u = luAt(q.lat, q.lng);
    const c = { a: C.F, b: C.V, c: C.W, e: C.T, h: C.T, f: C.T, g: C.T, l: C.P, j: C.S, k: C.A, i: C.A }[u];
    if (c !== undefined && !(g[i] === C.K && (c === C.A || c === C.T))) g[i] = c;
  }
  const keepSeaMt = new Set([C.A, C.M]), keepMt = new Set([C.M]);
  L.lines.slice().sort((a, b) => a[2] - b[2]).forEach(([pts, code]) => pts.forEach(line => strokeLine(g, line, code, 1, null, WW, WH, code === C.A ? keepMt : keepSeaMt)));
  for (let i = 0; i < g.length; i++) if (g[i] === UNSET) g[i] = C.G;
  return g;
}

let worldProgress = '';
async function buildWorld(force) {
  if (worldState === 'building' || worldState === 'enriching' || (worldState === 'ok' && !force)) return;
  if (BAKE) await luReady;   // 作るときは土地利用の表を待つ
  worldState = 'building';
  // 1) 用意しておいた地図（実際の地図データから作ったもの）をいつも先に見る。作り直されたら（土地利用の更新など）すぐ新しい地図に。
  //    変わっていなければブラウザの HTTP キャッシュの確かめだけで軽い
  if (!BAKE) {
    try {
      const b = await worldJson();   // 町名の 表と 同じ 1回の 読みこみ（にしおサイクル128）
      if (b && b.w === WW && b.h === WH && typeof b.d === 'string' && b.d.length === WW * WH) {
        world = dec(b.d); worldPois = b.p || []; worldLabels = b.l || []; makeWorldImg(); worldState = 'ok';
        // 名前の表が古い形（川・町名の種類がない）なら、作り直しが届くまでの仮として1日だけ保存する
        const days = worldLabels.some(l => l[4]) ? 7 : 1;
        if (!store.set(WORLD_KEY, { t: Date.now(), w: WW, h: WH, d: b.d, p: worldPois, l: worldLabels, days })) store.del(WORLD_KEY);
        return;
      }
    } catch (e) { /* 取れなければ（オフラインなど）端末に保存した地図か、ブラウザで作る */ }
  }
  // 2) 端末に保存した地図（用意した地図が取れないときと、ブラウザで作った地図）
  const saved = !force && store.get(WORLD_KEY);
  if (saved && saved.w === WW && saved.h === WH && saved.d && saved.d.length === WW * WH && Date.now() - saved.t < (saved.days || PX_DAYS) * 864e5) {
    world = dec(saved.d); worldPois = saved.p || []; worldLabels = saved.l || []; makeWorldImg(); worldState = 'ok'; return;
  }
  try {
    const N = WW * WH, base = new Uint8Array(N).fill(UNSET);
    // 1) 標高（ズーム12＝約31m）から海・平地・丘・山。1マスに5点ずつ調べる
    const DZ = 12, PTS = [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]];
    const keys = new Array(N * 5), offs = new Int32Array(N * 5), need = new Map();
    for (let y = 0; y < WH; y++) for (let x = 0; x < WW; x++) PTS.forEach(([dx, dy], s) => {
      const ll = wToLL(x + dx, y + dy), m = merc(ll.lat, ll.lng, DZ), tx = Math.floor(m.x / 256), ty = Math.floor(m.y / 256);
      const k = tx + '/' + ty, i = (y * WW + x) * 5 + s;
      keys[i] = k; offs[i] = Math.min(255, Math.floor(m.x - tx * 256)) + Math.min(255, Math.floor(m.y - ty * 256)) * 256;
      need.set(k, [tx, ty]);
    });
    const got = new Map();
    await Promise.all([...need].map(async ([k, [tx, ty]]) => got.set(k, await demTile(tx, ty, DZ).catch(() => null))));
    const partial = [...got.values()].some(t => t === null);
    for (let i = 0; i < N; i++) {
      let na = 0, sum = 0, n = 0;
      for (let s = 0; s < 5; s++) {
        const t = got.get(keys[i * 5 + s]);
        if (!t) continue;
        const v = t === 'sea' ? NaN : t[offs[i * 5 + s]];
        if (Number.isNaN(v)) na++; else if (v > UNK) { sum += v; n++; }
      }
      // この縮尺では海岸線を使えないので、標高データのない所を海とみなす（街の詳しい地図は海岸線で判定）
      if (na >= 3) base[i] = C.A;
      else if (n) { const h = sum / n; base[i] = h >= MOUNTAIN_M ? C.M : h >= HILL_M ? C.K : UNSET; }
    }
    const L = { areas: [], lines: [] };
    world = combineWorld(base, L); makeWorldImg();
    worldState = 'enriching';   // まず地形を見せて、地図データは届いた所から足していく
    // 2) 地名・駅名・大きな建物（軽い）
    let namesOk = true;
    for (let tries = BAKE ? 5 : 1, k = 1; k <= tries; k++) {
      try { [worldPois, worldLabels] = parseWorldNames((await overpass(worldNamesQuery())).elements || []); namesOk = true; break; } catch (e) {
        namesOk = false;
        if (BAKE) console.log(`[bake] names try ${k} failed: ${e.message}`);
        if (k < tries) await new Promise(r => setTimeout(r, 30000 * k));
      }
    }
    // 3) 川・道・線路・森・町なみ（4×4に分けて、自分のいる所から近い順に）
    const here = G.me ? llToW(G.me.lat, G.me.lng) : llToW(34.825, 137.07);
    const parts = [];
    for (let j = 0; j < WSPLIT; j++) for (let i = 0; i < WSPLIT; i++) parts.push([i, j]);
    parts.sort((a, b) => Math.hypot((a[0] + 0.5) * WW / WSPLIT - here.x, (a[1] + 0.5) * WH / WSPLIT - here.y) - Math.hypot((b[0] + 0.5) * WW / WSPLIT - here.x, (b[1] + 0.5) * WH / WSPLIT - here.y));
    let ok = 0, done = 0;
    for (const [i, j] of parts) {
      worldProgress = `ちずを くわしくしています… ${done}/${parts.length}`;
      const w = WB.w + (WB.e - WB.w) * i / WSPLIT, e = WB.w + (WB.e - WB.w) * (i + 1) / WSPLIT;
      const n = WB.n - (WB.n - WB.s) * j / WSPLIT, s = WB.n - (WB.n - WB.s) * (j + 1) / WSPLIT;
      // 作るとき（NSG_BAKE）は、混んでいて断られても少し待って取り直す
      for (let tries = BAKE ? 5 : 1, k = 1; k <= tries; k++) {
        const t0 = Date.now();
        try {
          const els = (await overpass(worldPartQuery(s, w, n, e))).elements || [];
          addWorldFeatures(els, L);
          ok++;
          world = combineWorld(base, L); makeWorldImg();
          if (BAKE) console.log(`[bake] part ${i},${j}: ${els.length} elements, ${Math.round((Date.now() - t0) / 1000)}s`);
          break;
        } catch (e2) {   // ふだんは、この区域は地形だけ
          if (BAKE) console.log(`[bake] part ${i},${j} try ${k} failed after ${Math.round((Date.now() - t0) / 1000)}s: ${e2.message}`);
          if (k < tries) await new Promise(r => setTimeout(r, 30000 * k));
        }
      }
      done++;
    }
    worldProgress = '';
    worldLabels = worldLabels.concat(riverLabels(L));
    worldState = 'ok';
    const days = partial || !namesOk || ok < parts.length ? 1 : PX_DAYS;   // 欠けたら1日で作り直す
    if (!store.set(WORLD_KEY, { t: Date.now(), w: WW, h: WH, d: encode(world), p: worldPois, l: worldLabels, days })) store.del(WORLD_KEY);
  } catch (e) {
    worldProgress = '';
    worldState = world ? 'ok' : 'fail';
  }
}

/* ---------- ドット絵 ---------- */
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function makeTile(draw, seed, frame) {
  const c = document.createElement('canvas');
  c.width = c.height = 16;
  const x = c.getContext('2d');
  const px = (col, a, b, w = 1, h = 1) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
  draw(px, rng(seed), frame || 0);
  return c;
}
const speckle = (px, r, base, dots, n) => { px(base, 0, 0, 16, 16); for (let i = 0; i < n; i++) px(dots[(r() * dots.length) | 0], (r() * 16) | 0, (r() * 16) | 0); };
const grassBase = (px, r) => {
  speckle(px, r, '#3f9b3c', ['#2f7f2e', '#56b552'], 10);
  for (let i = 0; i < 3; i++) { const a = (r() * 13) | 0, b = 3 + ((r() * 11) | 0); px('#2a6f29', a, b); px('#2a6f29', a + 2, b); px('#2a6f29', a + 1, b - 1); }
};
// 田畑のマス：こよみの田んぼのようす（PADDY_TILE）で描き分ける
function paddyArt(px, r) {
  if (PADDY_TILE === 'gold') {            // 稲刈りのころ：黄金色の稲穂
    px('#cfae4a', 0, 0, 16, 16);
    for (let y = 1; y < 16; y += 4) { px('#b08a2a', 0, y, 16, 2); for (let x = (r() * 3) | 0; x < 16; x += 3) px('#f2d36b', x, y - 1); }
  } else if (PADDY_TILE === 'flooded') {  // 田植えのころ：水をはった田に小さな苗
    px('#8fbfd8', 0, 0, 16, 16);
    for (let i = 0; i < 3; i++) px('#cfe9f7', (r() * 13) | 0, (r() * 15) | 0, 3, 1);
    for (let y = 2; y < 16; y += 4) for (let x = 1 + ((y / 4) % 2); x < 16; x += 4) px('#4f9a35', x, y, 1, 2);
  } else if (PADDY_TILE === 'soil') {     // 田おこしのころ：たがやした土
    px('#8a6a44', 0, 0, 16, 16);
    for (let y = 2; y < 16; y += 4) px('#6e5233', 0, y, 16, 1);
    for (let i = 0; i < 6; i++) px('#a3815a', (r() * 15) | 0, (r() * 15) | 0, 2, 1);
  } else if (PADDY_TILE === 'stubble') {  // 刈田：稲の株とわら
    px('#a89a6a', 0, 0, 16, 16);
    for (let y = 2; y < 16; y += 4) for (let x = 1 + ((y / 4) % 2) * 2; x < 16; x += 4) { px('#7d6f48', x, y, 1, 2); px('#cdbf8e', x + 1, y); }
    for (let i = 0; i < 2; i++) px('#dccc96', (r() * 12) | 0, (r() * 15) | 0, 4, 1);
  } else {                                // 青田：緑の稲の列
    px('#86b54c', 0, 0, 16, 16);
    for (let y = 1; y < 16; y += 4) { px('#6a9a36', 0, y, 16, 2); for (let x = (r() * 3) | 0; x < 16; x += 4) px('#a3cc66', x, y - 1); }
  }
  px('#7a6a46', 0, 15, 16, 1);
}
const TILE_ART = {
  [C.G]: grassBase,
  [C.F]: (px, r) => { paddyArt(px, r); px('#6b5a3a', 15, 0, 1, 16); },   // 田んぼ（あぜ道つき）
  [C.U]: (px, r) => paddyArt(px, r),   // 農地（作物不明）：西尾では多くが田んぼなので、こよみの田んぼのようすで描く
  [C.V]: (px, r) => {            // 畑
    px('#9a6b3f', 0, 0, 16, 16);
    for (let y = 2; y < 16; y += 4) { px('#7a512c', 0, y + 1, 16, 1); for (let x = (r() * 3) | 0; x < 16; x += 3) px('#6ab04c', x, y, 1, 1); }
  },
  [C.E]: (px) => {               // 茶畑（丸く刈り込んだ茶の木の列）
    px('#7a5a3a', 0, 0, 16, 16);
    for (const y of [1, 9]) { px('#2f7a34', 1, y, 14, 6); px('#2f7a34', 0, y + 1, 16, 4); px('#56a64a', 2, y, 12, 1); px('#1f5a25', 1, y + 5, 14, 1); px('#78c060', 4, y + 1, 2, 1); px('#78c060', 10, y + 1, 2, 1); }
  },
  [C.N]: (px) => {               // ビニールハウス
    px('#dfe9ee', 0, 0, 16, 16);
    for (let x = 0; x < 16; x += 4) px('#b3c4cd', x, 0, 1, 16);
    px('#ffffff', 1, 1, 14, 1); px('#8fa3ad', 0, 15, 16, 1);
  },
  [C.I]: (px, r) => { speckle(px, r, '#9aa0a3', ['#8b9194', '#a9afb2'], 10); px('#80868a', 0, 7, 16, 1); px('#80868a', 7, 0, 1, 16); },   // 工場の敷地
  [C.J]: (px, r) => speckle(px, r, '#e4dfd2', ['#c9c2b0', '#f2eee4', '#b9b19d'], 30),   // 境内の砂利
  [C.Y]: (px, r) => {            // 墓地
    speckle(px, r, '#4a9a46', ['#3d863a'], 8);
    for (const [a, b] of [[2, 3], [9, 2], [5, 9], [11, 10]]) { px('#a5a5a5', a, b, 3, 4); px('#d0d0d0', a, b, 3, 1); px('#5f5f5f', a, b + 4, 3, 1); }
  },
  [C.K]: (px, r) => {            // 丘
    grassBase(px, r);
    for (let y = 5; y <= 13; y++) { const w = Math.round(Math.sqrt(1 - ((y - 13) / 8) ** 2) * 7); px('#5fb853', 8 - w, y, w * 2, 1); }
    px('#7fd06e', 5, 7, 4, 1); px('#7fd06e', 4, 8, 2, 1);
    for (let y = 5; y <= 13; y++) { const w = Math.round(Math.sqrt(1 - ((y - 13) / 8) ** 2) * 7); px('#2a6f29', 8 - w - 1, y, 1, 1); px('#2a6f29', 8 + w, y, 1, 1); }
    px('#2a6f29', 1, 14, 14, 1);
  },
  [C.M]: (px, r) => {            // 山
    grassBase(px, r);
    for (let y = 2; y <= 14; y++) {
      const hw = Math.round((y - 2) * 7 / 12);
      px('#b08a62', 8 - hw, y, hw, 1); px('#7a5c40', 8, y, hw + 1, 1);
      px('#3a2a1a', 8 - hw - 1, y, 1, 1); px('#3a2a1a', 8 + hw + 1, y, 1, 1);
    }
    px('#3a2a1a', 7, 1, 2, 1); px('#d8c3a5', 7, 3, 1, 2); px('#3a2a1a', 1, 15, 15, 1);
  },
  [C.T]: (px, r) => speckle(px, r, '#cdbf9e', ['#b8aa88', '#ddd1b4'], 14),   // 町なかの地面
  [C.W]: (px, r) => {            // 森
    grassBase(px, r);
    const ox = ((r() * 3) | 0) - 1;
    // 紅葉のころ（11月〜12月上旬）は、木の葉の色が赤・だいだい・黄色まじりになる
    const [leaf, hi] = KOYO ? [['#c8641e', '#e08a3a'], ['#b03a24', '#d0563c'], ['#c99a1e', '#e6c040'], ['#1d5e26', '#2e8a38']][(r() * 4) | 0] : ['#1d5e26', '#2e8a38'];
    px('#5b3a1e', 7 + ox, 11, 2, 4);
    px(leaf, 3 + ox, 3, 10, 8); px(leaf, 4 + ox, 2, 8, 10); px(leaf, 2 + ox, 5, 12, 4);
    px(hi, 5 + ox, 3, 4, 3); px(hi, 4 + ox, 5, 2, 2);
    px('#123f19', 4 + ox, 10, 8, 1);
  },
  [C.P]: (px, r) => {            // 公園・芝生
    speckle(px, r, '#4fb24b', ['#45a242', '#66c461'], 12);
    const cols = ['#ff8fb1', '#fff176', '#ffffff'];
    for (let i = 0; i < 3; i++) { const a = 1 + ((r() * 13) | 0), b = 1 + ((r() * 13) | 0); px(cols[i % 3], a, b); px('#2f8f2c', a, b + 1); }
    if (SAKURA && r() < 0.6) {   // 桜のころは、公園に桜の木
      const a = 3 + ((r() * 6) | 0), b = 2 + ((r() * 4) | 0);
      px('#6b4a2e', a + 3, b + 6, 2, 4); px('#f7b6cc', a, b, 8, 6); px('#f7b6cc', a + 1, b - 1, 6, 8); px('#fde0ea', a + 2, b + 1, 3, 2); px('#e48aa8', a + 1, b + 6, 6, 1);
    }
  },
  [C.A]: (px, r, f) => {         // 水（2コマで波が動く）
    px('#2a62c9', 0, 0, 16, 16);
    for (let i = 0; i < 4; i++) {
      const a = ((r() * 12) | 0) + (f ? 2 : 0), b = 2 + i * 4 + ((r() * 2) | 0);
      px('#6fa3ff', a % 14, b, 3, 1); px('#6fa3ff', (a + 3) % 14, b - 1, 2, 1);
    }
  },
  [C.S]: (px, r) => speckle(px, r, '#e7cf8c', ['#d2b56a', '#f3e2ae'], 16),
  [C.B]: (px, r) => {            // 屋根
    const roofs = [['#b4472f', '#8c3320', '#d06a4f'], ['#5d6c8c', '#45516b', '#7b8bad'], ['#8a5a3c', '#6b432b', '#a7774f'], ['#7f8a87', '#636c69', '#a0aaa7']];
    const [m, d, h] = roofs[(r() * roofs.length) | 0];
    px(m, 0, 0, 16, 16);
    for (let y = 3; y < 16; y += 4) px(d, 0, y, 16, 1);
    for (let y = 0; y < 16; y += 4) for (let x = (y / 4 % 2) * 4; x < 16; x += 8) px(d, x, y, 1, 3);
    px(h, 0, 0, 16, 1); px('#3a2a20', 0, 15, 16, 1);
  },
  [C.R]: (px, r) => speckle(px, r, '#a9a9a4', ['#989893', '#b9b9b4'], 10),   // 道（アスファルト）
  [C.H]: (px, r) => { speckle(px, r, '#7e7e7c', ['#6e6e6c', '#8e8e8c'], 12); },   // 大きな道（白線と黄色の線は frame で描く）
  [C.Q]: (px, r) => {            // 住宅地の家（瓦屋根・壁・戸口と、庭の木）
    speckle(px, r, '#cdbf9e', ['#b8aa88', '#ddd1b4'], 8);
    const roofs = [['#4f5763', '#3c434d', '#6b7480'], ['#8c3d2a', '#6e2e1f', '#a85a44'], ['#5d6c8c', '#45516b', '#7b8bad'], ['#6b5a4a', '#524436', '#86735f'], ['#3f4a44', '#2f3833', '#5a665f'], ['#9a8f84', '#7d746a', '#b3aa9f']];
    const [m, d, h] = roofs[(r() * roofs.length) | 0], ox = (r() * 2) | 0, oy = (r() * 2) | 0;
    px('#2a2420', 1 + ox, 1 + oy, 13, 12);
    px(m, 2 + ox, 2 + oy, 11, 6); px(h, 2 + ox, 2 + oy, 11, 1); px(d, 2 + ox, 5 + oy, 11, 1);
    px('#efe6d2', 2 + ox, 8 + oy, 11, 4); px('#5c4030', 7 + ox, 9 + oy, 2, 3); px('#86b8e0', 3 + ox, 9 + oy, 2, 1); px('#86b8e0', 10 + ox, 9 + oy, 2, 1);
    if (r() < 0.6) { px('#2e8a38', 13, 12, 3, 3); px('#56b552', 13, 12, 1, 1); }
  },
  [C.L]: (px) => { px('#8a7f72', 0, 0, 16, 16); for (let y = 1; y < 16; y += 4) px('#5a4632', 1, y, 14, 2); px('#d0d0d0', 4, 0, 1, 16); px('#d0d0d0', 11, 0, 1, 16); },
  [C.D]: (px, r) => speckle(px, r, '#c9a66b', ['#b08a50', '#dcbd88'], 12),
  [C.X]: (px, r, f) => { px(UNREAD_BG, 0, 0, 16, 16); px(UNREAD_DOT, (f * 8) % 16, 7, 2, 2); },
};
const SHADE = ['rgba(0,0,0,.32)', 'rgba(0,0,0,.16)', '', 'rgba(255,250,220,.12)', 'rgba(255,250,220,.24)'];
const tiles = {};   // code → [variant][frame]
function buildTiles(codes) {
  for (const [code, draw] of Object.entries(TILE_ART)) {
    if (codes && !codes.includes(+code)) continue;
    tiles[code] = (+code === C.Q ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2]).map(v => [makeTile(draw, code * 97 + v * 31 + 7, 0), makeTile(draw, code * 97 + v * 31 + 7, 1)]);
  }
}
buildTiles();
/* ---------- Blender で描いた地図の家と木（tools/blender/maptiles.py → nishio-go/maptiles/ のシート） ----------
   家：50の立体 × 屋根の色10 × 壁の色5 ＝ 2500通りを季節ごとに（4季節で1万マス）。場所ごとにちがう家になる
   木（森のマス）：10の立体 × 葉の色3。2コマで、風で葉がゆれる。シートが読めないあいだは、上の描き方のまま
   公園・ビニールハウス・墓地・工場の敷地・丘・山：6つの立体 × 色5 ＝ 30通りずつ（misc シートの行の順）
   茶畑・畑・砂浜・境内の砂利・草地：12通りずつ（field シート）
   田んぼ：こよみの田んぼのようすごとに9通り。青田と黄金色の稲は2コマで風にゆれる。となりのマスとすきまなくつながる */
const MT = { s: -1, p: '', house: null, tree: null, misc: null, field: null, town: null, water: null, waterReq: false, sprites: null, spriteReq: false, roofs: null, roofReq: false, paddyU: null, paddyF: null };
const MISC_ROWS = [C.P, C.N, C.Y, C.I, C.K, C.M];
const FIELD_ROWS = [C.E, C.V, C.S, C.J, C.G];   // field シート：茶畑・畑・砂浜・境内の砂利・草地（12通りずつ。草地は2コマで草がゆれる）
function mapSeason() {   // 0 桜のころ・1 ふだん（緑）・2 紅葉のころ・3 冬（12月〜2月）。こよみ（season.js）の見ごろに合わせる
  if (KOYO) return 2;
  if (SAKURA) return 0;
  const m = new Date().getMonth() + 1;
  return m === 12 || m <= 2 ? 3 : 1;
}
function sliceSheet(img, cols, rows) {   // 16×16 の canvas に切り分ける（ほかのマスと同じ形）
  const out = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const c = document.createElement('canvas');
    c.width = c.height = 16;
    c.getContext('2d').drawImage(img, x * 16, y * 16, 16, 16, 0, 0, 16, 16);
    out.push(c);
  }
  return out;
}
// サイクル202（おそい スマホ）：家の シート（50×50＝2500マス）は、使う マスだけを 使う ときに 切りだす。
//   ぜんぶを 先に 切ると、地図が 出る 前に canvas を 2500枚 作って いた（開いてから 地図が 出るまでの 仕事の 1割ほど。はじめの 画面で 使うのは 数十マス）。
//   返す ものは これまでと 同じ形（長さ cols×rows・中身は [canvas, canvas]）。切った マスは おぼえて おく
//   houseCut：切りだした マスの 数（確かめ用）
let houseCut = 0;
function sliceSheetLazy(img, cols, rows) {
  const out = new Array(cols * rows);
  for (let i = 0; i < out.length; i++) {
    Object.defineProperty(out, i, {
      configurable: true, enumerable: true,
      get() {
        const c = document.createElement('canvas');
        c.width = c.height = 16;
        c.getContext('2d').drawImage(img, (i % cols) * 16, Math.floor(i / cols) * 16, 16, 16, 0, 0, 16, 16);
        const pair = [c, c];
        Object.defineProperty(out, i, { value: pair, writable: true, configurable: true, enumerable: true });
        houseCut++;
        return pair;
      },
    });
  }
  return out;
}
function applyMapTiles() {
  groundRevision++;
  if (MT.house) tiles[C.Q] = MT.house;
  if (MT.tree) tiles[C.W] = MT.tree;
  if (MT.misc) MISC_ROWS.forEach((code, i) => { tiles[code] = MT.misc[i]; });
  if (MT.field) FIELD_ROWS.forEach((code, i) => { tiles[code] = MT.field[i]; });
  if (MT.water) tiles[C.A] = MT.water;
  if (MT.town) tiles[C.T] = MT.town;
  if (MT.roofs) tiles[C.B] = MT.roofs;
  if (MT.sprites) {   // 軽トラ（上・右・下・左）と、地図のたからばこ
    ['up', 'right', 'down', 'left'].forEach((d, i) => { carSprites[d] = MT.sprites[i]; });
    if (spotSprites.treasure) spotSprites.treasure[0] = MT.sprites[4];
  }
  if (MT.paddyU) { tiles[C.U] = MT.paddyU; tiles[C.F] = MT.paddyF; }
  dirty = true;
}
function loadMapTiles() {
  const get = (file, ok, fn) => {
    const img = new Image();
    img.onload = () => { if (ok()) { fn(img); applyMapTiles(); } };
    img.onerror = () => { if (ok()) setTimeout(() => { if (ok()) get(file, ok, fn); }, 15000); };   // 読めなければ、しばらくしてもう一度
    img.src = `nishio-go/maptiles/${file}.png`;
  };
  const s = mapSeason(), pt = PADDY_TILE;
  if (s !== MT.s) {
    MT.s = s;
    const ok = () => MT.s === s;
    get(`house-${s}`, ok, img => { MT.house = sliceSheetLazy(img, 50, 50); });
    get(`tree-${s}`, ok, img => { const a = sliceSheet(img, 30, 2); MT.tree = a.slice(0, 30).map((c, i) => [c, a[30 + i]]); });
    get(`misc-${s}`, ok, img => { const a = sliceSheet(img, 30, MISC_ROWS.length); MT.misc = MISC_ROWS.map((_, r) => a.slice(r * 30, r * 30 + 30).map(c => [c, c])); });
    get(`town-${s}`, ok, img => {   // 町なかの地面：小物（マンホール・植木鉢・自販機・電柱・自転車）は8マスに1つくらい
      const a = sliceSheet(img, 12, 1).map(c => [c, c]), plain = a.slice(0, 2), deco = a.slice(2);
      MT.town = [...Array(35).fill(plain).flat(), ...deco];
    });
    get(`field-${s}`, ok, img => { const a = sliceSheet(img, 12, FIELD_ROWS.length * 2); MT.field = FIELD_ROWS.map((_, r) => a.slice(r * 24, r * 24 + 12).map((c, i) => [c, a[r * 24 + 12 + i]])); });
  }
  if (!MT.roofReq) {   // 建物の屋根（瓦・金属・陸屋根。季節で変わらないので1回だけ）
    MT.roofReq = true;
    get('roofs', () => true, img => { MT.roofs = sliceSheet(img, 32, 1).map(c => [c, c]); });
  }
  if (!MT.spriteReq) {   // 地図の上を動くもの（Blender の軽トラ・たからばこ）
    MT.spriteReq = true;
    get('sprites', () => true, img => { MT.sprites = sliceSheet(img, 6, 1); });
  }
  if (!MT.railReq) {   // 線路（Blender の枕木・レール・バラスト。つながる向きの絵41枚（rail.png。railIndex）。季節で変わらない）
    MT.railReq = true;
    get('rail', () => true, img => { MT.rail = sliceSheet(img, 41, 1); });
  }
  if (!MT.roadReq) {   // 道（Blender のアスファルト・縁石・側溝・白線、小道の土と草のへり。roadIndex。季節で変わらない）
    MT.roadReq = true;
    get('road', () => true, img => { const a = sliceSheet(img, 32, 3); MT.road = [0, 1, 2].map(r => a.slice(r * 32, r * 32 + 32)); });
    get('rankan', () => true, img => { MT.rankan = sliceSheet(img, 4, 1); });
    get('kawakado', () => true, img => { const a = sliceSheet(img, 4, 3); MT.kawakado = [a.slice(0, 4), a.slice(4, 8), a.slice(8, 12)]; });
    get('kado', () => true, img => { const a = sliceSheet(img, 4, 3); MT.kado = [0, 1, 2].map(r => a.slice(r * 4, r * 4 + 4)); });
    get('facade', () => true, img => { const a = sliceSheet(img, 6, 5); MT.facade = [0, 1, 2, 3, 4].map(r => a.slice(r * 6, r * 6 + 6)); });   // 建物の前の壁（drawWall）
  }
  if (!MT.shoreReq) {   // 水べ（Blender の護岸・草の土手・浜の浅瀬と波。shoreIndex。季節で変わらない）
    MT.shoreReq = true;
    get('shore', () => true, img => { const a = sliceSheet(img, 32, 3); MT.shore = [0, 1, 2].map(r => a.slice(r * 32, r * 32 + 32)); });
  }
  if (!MT.vehReq) {   // 町を走る乗り物（Blender の赤い電車の先頭・なか、漁船、乗用車5色。4方向ずつ）
    MT.vehReq = true;
    get('vehicles', () => true, img => {
      const a = sliceSheet(img, 4, 8), row = r => a.slice(r * 4, r * 4 + 4);
      MT.veh = { train: [row(0), row(1)], boat: row(2), car: [3, 4, 5, 6, 7].map(row) };
    });
  }
  if (!MT.waterReq) {   // 水（さざ波が2コマで動く）。季節で変わらないので1回だけ
    MT.waterReq = true;
    get('water', () => true, img => { const a = sliceSheet(img, 3, 2); MT.water = a.slice(0, 3).map((c, i) => [c, a[3 + i]]); });
  }
  if (pt !== MT.p) {   // 田んぼは、こよみの田んぼのようす（青田・黄金色・田植え・田おこし・刈田）ごとのシート
    MT.p = pt;
    get(`paddy-${pt}`, () => MT.p === pt, img => {
      const a = sliceSheet(img, 9, 4);
      MT.paddyU = a.slice(0, 9).map((c, i) => [c, a[9 + i]]);
      MT.paddyF = a.slice(18, 27).map((c, i) => [c, a[27 + i]]);
    });
  }
}
loadMapTiles();
/* ---------- 地図の小物（tools/blender/deco.py → nishio-go/deco/ のシート。題材130、ちがう絵で99840枚） ----------
   生きもの・道ばたの物・水辺や浜の物・西尾らしい物（茶つみ・うなぎ池の水車・大ちょうちん・赤馬・海苔ひび・カーネーション・野点 など）を、
   マスの種類に合わせて、ところどころに置く（場所ごとに決まった物・向き・色）
   季節（春・夏・秋・冬のシート）と月（ひまわりは夏、コスモスは秋 など）で、置く物が変わる。生きものは2つのポーズで少し動く */
const DECO = { img: null, s: -1, idx: null, cols: 96, m: new Date().getMonth() + 1 };   // m：いまの月（refreshSeason で1分ごとに確かめる）
const DECO_PLACE = {   // マスの種類 → 何マスに1つ置くか と、置く物（名前@月-月 は、その月だけ。名前#rain は、いま雨のときだけ）
  [C.G]: [12, ['kotori', 'karasu', 'neko', 'inu', 'choucho@4-10', 'jizo', 'hokora', 'douhyou', 'hana@3-10', 'ajisai@6-7', 'himawari@7-8', 'kosumosu@9-10',
    'kinoko@6-11', 'iwa', 'kaki@10-11', 'tako@1-1', 'sakura@3-4', 'momiji@11-12', 'tsukimi@9-9', 'kiji', 'usagi', 'tsubame@4-7', 'hotaru@6-6', 'sanpo', 'jogger',
    'mujin', 'sudebako', 'tanukiy', 'kasahito#rain', 'kitsune', 'tonbi', 'mogura', 'nanohana@3-4', 'higanbana@9-9', 'ume@2-3', 'ichou@11-11',
    'susuki@9-11', 'mushitori@7-8', 'tsukushi@3-4', 'hanami@4-4', 'semi@7-8', 'kabutomushi@7-8']],
  [C.P]: [12, ['kotori', 'karasu', 'hana@3-10', 'choucho@4-10', 'tsubame@4-7', 'kiji', 'usagi', 'tonbi']],   // 芝生のマスは公園のほか湿地・運動場・ゴルフ場も同じなので、どこにいてもおかしくない物だけ
  [C.T]: [11, ['neko', 'neko', 'inu', 'jitensha', 'jihanki', 'ueki', 'gomi', 'tanuki', 'chouchin', 'kodomo', 'sanrinsha', 'bench', 'karasu', 'kotori',
    'akauma', 'unaginobori', 'nodate', 'daichouchin@8-8', 'yatai@7-7', 'koinobori@4-5', 'kadomatsu@1-1', 'tsukimi@9-9',
    'monohoshi', 'fuusen', 'basutei', 'bonsai', 'sanpo', 'jogger', 'tsubame@4-7',
    'keicar', 'keicar', 'scooter', 'cyclist', 'cart', 'randoseru', 'onigokko', 'kasahito#rain', 'kasahito#rain', 'kasahito#rain',
    'tanabata@7-7', 'bonodori@8-8', 'xmas@12-12', 'halloween@10-10', 'yakiimo@11-2', 'kakigori@7-8', 'cone', 'takuhai', 'yukata@7-8', 'kingyo@7-8']],
  [C.A]: [28, ['kamo', 'kamo', 'fune', 'boto', 'bui', 'hasu@6-9', 'kamome', 'suisha', 'norihibi@11-3', 'kame@4-10', 'koi', 'hakuchou@12-2', 'yacht',
    'kayak@5-10', 'swanboat', 'jetski@6-9']],
  [C.S]: [9, ['kamome', 'kani', 'sunashiro@4-10', 'kasa@7-8', 'tsuri', 'boto', 'kame@4-10', 'suika@7-8', 'tetrapod', 'beachball@6-9', 'surfer', 'kaigara@4-9']],
  [C.N]: [8, ['carnation']],
  [C.W]: [14, ['kinoko@6-11', 'kotori', 'iwa', 'hokora', 'jizo', 'fukurou', 'risu', 'usagi', 'hiker', 'tanukiy', 'itachi', 'sudebako', 'kitsune',
    'semi@7-8', 'kabutomushi@7-8', 'tonbi']],
  [C.J]: [10, ['tourou', 'jizo', 'hokora', 'neko', 'komainu', 'ema', 'omikuji']],
  [C.E]: [16, ['noufu', 'kotori', 'chatsumi@4-6', 'kiji', 'hachibako']],
  [C.V]: [12, ['noufu', 'kakashi', 'karasu', 'kotori', 'choucho@4-10', 'hachibako', 'kiji', 'mujin', 'hatakehito', 'sprinkler@5-9', 'niwatori', 'ushi', 'mogura']],
};
const DECO_PADDY = {   // 田んぼは、こよみの田んぼのようすで置く物を変える
  flooded: ['sagi', 'sagi', 'kamo', 'kaeru', 'karasu', 'suimon', 'tsubame@4-7', 'taue@5-6', 'taue@5-6', 'zarigani@5-9'], green: ['sagi', 'kaeru', 'kakashi', 'noufu', 'karasu', 'choucho', 'suimon', 'tsubame@4-7'],
  gold: ['kakashi', 'kakashi', 'karasu', 'kotori', 'noufu', 'sagi', 'combine', 'inekari', 'tonbi'],
  stubble: ['hazakake', 'warazuka', 'warazuka', 'karasu', 'sagi', 'kotori', 'tonbi'],
  soil: ['sagi', 'karasu', 'noufu', 'kotori', 'suimon', 'tractor', 'tractor', 'kiji'],
};
// まちの 版（岡崎・安城・碧南・蒲郡・高浜・幸田）では 置かない 物：西尾の 事実に もとづく 小物（吉良の赤馬・一色の うなぎのぼり と 大ちょうちん・抹茶の 野点・茶つみ・
// 海苔ひび・カーネーションの 温室）。ほかの まちに ある と いう 出典を 持って いない ので、季節の 小物（菜の花・ひまわり・彼岸花・鯉のぼり・門松 など）だけ 残す。西尾では いままで どおり
const DECO_NISHIO = new Set(['akauma', 'unaginobori', 'nodate', 'daichouchin', 'norihibi', 'carnation', 'chatsumi', 'suisha']);
const DECO_ANIM = new Set(['sagi', 'kotori', 'kamo', 'kamome', 'neko', 'inu', 'kaeru', 'choucho', 'karasu', 'noufu', 'kodomo', 'tsuri', 'kiji', 'tsubame', 'usagi',
  'hotaru', 'koi', 'hakuchou', 'jogger', 'sanpo', 'risu', 'fukurou', 'cyclist', 'cart', 'randoseru', 'onigokko', 'tanukiy', 'itachi', 'kasahito', 'hiker', 'hatakehito',
  'kitsune', 'tonbi', 'niwatori', 'ushi', 'zarigani', 'taue', 'inekari', 'mushitori', 'yukata']);
// 水のマスは海も川も池も同じ種類なので、置く物で場所をえらぶ：池のもの（鯉・水車・はす・白鳥のボート）は岸が2マス以内にある水だけ、
// ヨット・漁船・水上バイクは岸が1マス以内にない（細い川ではない）水だけ。沖に水車、小川にヨット、とちぐはぐにならないように
const DECO_POND = new Set(['koi', 'suisha', 'hasu', 'swanboat']), DECO_OPEN = new Set(['yacht', 'fune', 'jetski']);
const landNear = (tx, ty, r) => { for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const c = codeAt(tx + dx, ty + dy); if (c !== C.A && c !== C.X) return true; } return false; };
const decoSeason = () => { const m = new Date().getMonth() + 1; return m >= 3 && m <= 5 ? 0 : m >= 6 && m <= 8 ? 1 : m >= 9 && m <= 11 ? 2 : 3; };
function loadDeco() {
  // はじめの画面のあいだは読まない（約0.5MB。見るだけで帰る人の通信を減らす）。遊び始めて はじめの画面が閉じたら読む
  const intro = document.getElementById('intro');
  if (intro && !intro.hidden) {
    if (!loadDeco.wait) {
      loadDeco.wait = new MutationObserver(() => { if (intro.hidden) { loadDeco.wait.disconnect(); loadDeco.wait = null; loadDeco(); } });
      loadDeco.wait.observe(intro, { attributes: true, attributeFilter: ['hidden'] });
    }
    return;
  }
  if (!DECO.go) return;   // にしおサイクル129：地図が 動きだす（お米の 絵が できて こまが 回る）まで 読まない（遅い 回線で 0.5MB が 先に 流れて、動きだしが 2.5秒 おくれていた）。こまの 中で DECO.go を 立てて 呼びなおす
  const s = decoSeason();
  if (s === DECO.s) return;
  DECO.s = s;
  if (!DECO.idx) fetch('nishio-go/deco/deco.json').then(r => r.json()).then(j => { DECO.idx = new Map(j.subjects.map((n, i) => [n, i])); DECO.cols = j.cols; dirty = true; }).catch(() => { DECO.s = -1; });
  const img = new Image();
  img.onload = () => { if (DECO.s === s) { DECO.img = img; groundRevision++; decoCache.clear(); dirty = true; } };
  img.onerror = () => { if (DECO.s === s) DECO.s = -1; };   // つぎに季節を確かめるとき、もう一度
  img.src = `nishio-go/deco/deco-${s}.webp`;   // 劣化しない WebP（PNG の4割ほどの大きさ）
}
const decoLists = new Map();   // その月に置ける物の表（月が替わったら作りなおす）
function decoList(code) {
  const wx = window.NISHIO_WEATHER && window.NISHIO_WEATHER.current, rain = !!(wx && wx.kind === 'rain');
  const m = DECO.m, key = code + ':' + m + ':' + rain + ':' + (code === C.U || code === C.F ? PADDY_TILE : '');
  if (decoLists.has(key)) return decoLists.get(key);
  const place = code === C.U || code === C.F ? [14, DECO_PADDY[PADDY_TILE] || DECO_PADDY.green] : DECO_PLACE[code];
  const inMonths = (a, b) => (a <= b ? m >= a && m <= b : m >= a || m <= b);   // 11-3 のように年をまたぐ月も
  const list = !place ? null : [place[0], place[1].filter(e => {
    if (e.endsWith('#rain')) return rain;
    const [, r] = e.split('@'); if (!r) return true; const [a, b] = r.split('-').map(Number); return inMonths(a, b);
  }).map(e => e.split(/[@#]/)[0])];
  if (list && typeof DECO_NISHIO !== 'undefined' && typeof cityEd === 'function' && cityEd()) list[1] = list[1].filter(n => !DECO_NISHIO.has(n));   // typeof：decoList だけを 取りだす テストでも 止まらない
  decoLists.set(key, list);
  return list;
}
// てん茶の 覆い（朝の 改善 10。運営者の声「西尾らしく」・「文字は減らして素朴なかわいさと平和さを散りばめる」）：「西尾の抹茶」は、4月ごろ 新芽が のびはじめてから
// 25日 以上、茶棚の 上に 遮光資材を 広げて 覆う 棚式の 覆い下栽培（愛知県「西尾の抹茶」栽培法の 定義）。4月15日〜5月20日ごろ、茶畑の マスに 柱と こい 灰色の 覆いの 棚。文字は なし
function kabuseOn(t = Date.now()) {
  const d = new Date(t + 9 * 3600000), md = (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
  return md >= 415 && md <= 520;
}
function drawKabuse(tx, ty, X, Y, T) {
  if (typeof cityEd === 'function' && cityEd()) return;   // まちの 版：「西尾の抹茶」の 栽培法の 絵 なので、ほかの まちの 茶畑には かけない
  const p = Math.max(1, Math.round(T / 16));
  ctx.fillStyle = 'rgba(38,42,46,0.68)'; ctx.fillRect(X, Y, T, T);   // 覆い（下の 茶の 列が うっすら すける）
  ctx.fillStyle = 'rgba(120,128,134,0.35)';
  for (let i = 2; i < 16; i += 4) { ctx.fillRect(X + i * p, Y, p, T); ctx.fillRect(X, Y + i * p, T, p); }   // あみの 目
  const n = codeAt(tx, ty + 1) !== C.E, w = codeAt(tx - 1, ty) !== C.E, e = codeAt(tx + 1, ty) !== C.E;
  ctx.fillStyle = '#7a5a3a';
  if (n && w) ctx.fillRect(X + p, Y + 12 * p, p, 4 * p);   // 棚の はしの 柱（茶畑の 南の へりの 角）
  if (n && e) ctx.fillRect(X + 14 * p, Y + 12 * p, p, 4 * p);
  if (n) { ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(X, Y + 15 * p, T, p); }   // 南の へりの 影
}
// 茶畑の 白い 茶の花（運営者の声「文字は減らして素朴なかわいさと平和さを散りばめる」・夜の 改善 1）：茶の花は 秋（9〜11月）に 咲く
// （埼玉県「茶の実」・横浜市の 食育資料）。西尾の 抹茶の 茶畑の うねに、白い 5まいの 花びらと 黄色い しべを ぽつぽつ。文字は なし
const chaHanaOn = () => DECO.m >= 9 && DECO.m <= 11;
function drawChaHana(tx, ty, X, Y, T) {
  const h = Math.imul(tx, 73856093) ^ Math.imul(ty, 19349663), u = (h ^ (h >>> 13)) >>> 0;
  if (u % 3 === 0) return;   // 3マスに 1つは 咲いて いない（ぽつぽつ）
  const p = Math.max(1, Math.round(T / 16));
  for (let i = 0, n = 1 + (u >>> 3) % 2; i < n; i++) {   // 1〜2りん。茶の木の 列（上 1〜6・下 9〜14）の 上に
    const r = u >>> (6 + i * 7), cx = 2 + r % 12, cy = (i & 1 ? 10 : 2) + (r >>> 4) % 3, x = X + cx * p, y = Y + cy * p;
    ctx.fillStyle = '#fbfaf2'; ctx.fillRect(x, y - p, p, p * 3); ctx.fillRect(x - p, y, p * 3, p);   // 花びら（十字）
    ctx.fillStyle = '#f2c94c'; ctx.fillRect(x, y, p, p);   // しべ
  }
}
function drawDeco(code, tx, ty, X, Y, T, now) {
  if (typeof flat3d !== 'undefined' && flat3d) return;   // 小物は 立てる（deco3d）
  if (!DECO.img || !DECO.idx) return;
  const L = decoList(code);
  if (!L || !L[1].length) return;
  const h = Math.imul(tx, 2654435761) ^ Math.imul(ty, 40503) ^ 0x5bd1e995, u = (h ^ (h >>> 15)) >>> 0;
  if (u % L[0]) return;
  if (code === C.T && tiles[C.T].length === 80 && tileVar(code, tx, ty) % 80 >= 70) return;   // 町なかの地面に自販機や電柱がもう描いてあるマスには置かない
  const name = L[1][(u >>> 4) % L[1].length], si = DECO.idx.get(name);
  if (si === undefined) return;
  if (code === C.A && (DECO_POND.has(name) ? !landNear(tx, ty, 2) : DECO_OPEN.has(name) && landNear(tx, ty, 1))) return;
  let k = (u >>> 9) % 6;
  if (DECO_ANIM.has(name)) {
    groundMask |= 16;
    k = (k & 6) | ((Math.floor(now / 650) + (u >>> 20)) & 1);
  }   // 生きものは2つのポーズをいったりきたり
  ctx.drawImage(decoCanvas(((si * 6 + k) * 4 + (u >>> 13) % 4) * 8 + (u >>> 16) % 8), X, Y, T, T);
}
// 小物の絵：シートから使う分だけ 16×16 の canvas に切り出してとっておく（Godot で地図を描くときも、ほかのマスと同じ5つの引数で描けるように）
const decoCache = new Map();
function decoCanvas(i) {
  let c = decoCache.get(i);
  if (c) return c;
  c = document.createElement('canvas');
  c.width = c.height = 16;
  c.getContext('2d').drawImage(DECO.img, (i % DECO.cols) * 16, Math.floor(i / DECO.cols) * 16, 16, 16, 0, 0, 16, 16);
  decoCache.set(i, c);
  return c;
}
loadDeco();
const tileFrame = (code, f, tx, ty, now) => code === C.A || code === C.X ? f
  : code === C.W ? (Math.floor(now / 700) + (tx >> 1) + (ty >> 2)) & 1   // 森は、風がわたるように少しずつずれてゆれる
  : code === C.U || code === C.F ? (Math.floor(now / 900) + ((tx + ty) >> 2)) & 1   // 田んぼの稲は、ななめに風の波がわたる
  : code === C.G ? (Math.floor(now / 800) + ((tx - ty) >> 2)) & 1 : 0;   // 草地の草も、風でそよぐ
// マスの絵のえらび方：ふつうはマスごと。畑は8×8マスのまとまりで同じ作物にする（マスごとにちがう野菜だと、つぎはぎに見えるので）
const tileVar = (code, x, y) => code === C.V ? (((x >> 3) * 73856093) ^ ((y >> 3) * 19349663)) >>> 0 : code === C.B && tiles[C.B].length === 32 ? roofVar(x, y) : ((x * 73856093) ^ (y * 19349663)) >>> 0;
// 建物の屋根：4×4マスのまとまりごとに、同じ屋根（瓦5色・金属5色・陸屋根3色のどれか）にする（ひとつの建物がつぎはぎにならないように）。
// 陸屋根のマスだけは、ところどころに室外機・給水タンク・屋上の出入り口
const blockHash = (x, y) => (Math.imul(x >> 2, 374761393) ^ Math.imul(y >> 2, 668265263) ^ 0x27d4eb2d) >>> 0;
function roofVar(x, y) {
  const b = blockHash(x, y), group = b % 13, geo = (b >>> 5) & 1;
  if (group < 5) return group * 2 + geo;
  if (group < 10) return 10 + (group - 5) * 2 + geo;
  const t = ((x * 73856093) ^ (y * 19349663)) >>> 0;
  return 20 + (group - 10) * 4 + (t % 10 < 7 ? 0 : 1 + ((t >>> 4) % 3));
}
// 国土地理院の建物で作った区画では、空中写真で見た屋根の色（g.rf：色の番号1〜13＋形×16）で絵をえらぶ（歩く地図だけ）
const rfAt = (tx, ty) => { const cx = Math.floor(tx / CHUNK), cy = Math.floor(ty / CHUNK), c = chunks.get(cx + '_' + cy); return c && c.g && c.g.rf ? c.g.rf[(ty - cy * CHUNK) * CHUNK + (tx - cx * CHUNK)] : 0; };
const HOUSE_ROOF = [0, 0, 7, 3, 2, 1, 2, 9, 8, 5, 6, 5, 5, 5];   // 色の番号 → 家の屋根の色（maptiles-sheets.py の ROOFS）
// 線路のマスの絵（rail.png の番号）。0〜15：上下左右のどの線路のマスとつながるか（1 上・2 右・4 下・8 左）
// 16〜25：45度くらいの線路で、マスが角だけで接するとき（ななめのとなりが線路で、そのあいだの2マスはどちらも線路でない）
//   16 左下から右上・17 左上から右下、18〜25 辺のまん中から反対側の角（上→右下・上→左下・右→左上・右→左下・下→右上・下→左上・左→右上・左→右下）。tools/blender/maptiles.py の RAIL_EXTRA と同じ順
// 26〜33：まん中から1つの端へ向かう部品（上・右・下・左・右上・右下・左下・左上。背景なし）、34：バラストだけ、35〜40：複線の帯のななめ（railBandSpill）
// どの1枚にもあてはまらない つながり（角が2つ以上の分かれ道など）は、端の番号の配列を返し、34 の上に部品を重ねて描く
const RAIL_PAIR = { '4,6': 16, '5,7': 17, '0,5': 18, '0,6': 19, '1,7': 20, '1,6': 21, '2,4': 22, '2,7': 23, '3,4': 24, '3,5': 25 };
// 複線・駅の構内のように線路のマスが2〜3マスの帯になっている所（2×2 がぜんぶ線路）では、上下左右のつながりで選ぶと分かれ道だらけになる。
// そこは まわり5×5の線路のマスの並ぶ向きから、横・縦・ななめ のまっすぐな線路を描く（となりのマスと平行な線路になり、複線に見える）
function railBandRaw(x, y) {
  const L = (a, b) => gridAt(a, b) === C.L;
  if (![[0, 0], [-1, 0], [0, -1], [-1, -1]].some(([a, b]) => L(x + a, y + b) && L(x + a + 1, y + b) && L(x + a, y + b + 1) && L(x + a + 1, y + b + 1))) return -1;
  let n = 0, sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
  for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (L(x + i, y + j)) { n++; sx += i; sy += j; sxx += i * i; syy += j * j; sxy += i * j; }
  const cxx = sxx / n - (sx / n) ** 2, cyy = syy / n - (sy / n) ** 2, cxy = sxy / n - (sx / n) * (sy / n);
  if (Math.abs(cxx - cyy) < 0.05 && Math.abs(cxy) < 0.05) return -1;   // 向きが決まらない（かたまり）
  const deg = ((Math.atan2(2 * cxy, cxx - cyy) / 2) * 180 / Math.PI + 180) % 180;   // 0 横・90 縦・45 右下がり・135 右上がり（画面の下が y の正）
  return deg < 22.5 || deg >= 157.5 ? 10 : deg < 67.5 ? 17 : deg < 112.5 ? 5 : 16;
}
// 帯の向きは、線の両端のマスが線路で、そのマスも同じ向きの帯か ふつうの線路のときだけ使う（帯が曲がる所で、横の線と ななめの線が切れて並ばないように）。
// 使えないマスは、ふつうの線路と同じく まわりへの部品を重ねて描く（railIndex）
const BAND_ENDS = { 10: [[-1, 0], [1, 0]], 5: [[0, -1], [0, 1]], 16: [[1, -1], [-1, 1]], 17: [[-1, -1], [1, 1]] };
function railBandIndex(x, y) {
  const d = railBandRaw(x, y);
  if (d < 0) return -1;
  return BAND_ENDS[d].every(([a, b]) => { if (gridAt(x + a, y + b) !== C.L) return false; const e = railBandRaw(x + a, y + b); return e === d || e < 0; }) ? d : -1;
}
// 帯のななめの線路は角を通るので、となりのマスの平行な線路のレールが このマスの角をかすめる。となりも同じ向きの帯なら、その分も描いた絵（35〜40）にする
function railBandSpill(x, y, band) {
  const same = (a, b) => railBandIndex(a, b) === band;
  if (band === 16) { const nw = same(x - 1, y) || same(x, y - 1), se = same(x + 1, y) || same(x, y + 1); return nw && se ? 37 : se ? 36 : nw ? 35 : 16; }
  const ne = same(x + 1, y) || same(x, y - 1), sw = same(x - 1, y) || same(x, y + 1);
  return ne && sw ? 40 : sw ? 39 : ne ? 38 : 17;
}
function nbrLook(x, y, fn) {
  const key = x * 1048576 + y;   // 数のかぎ（文字列を作るより速い。マスの番号は ±50万より小さい）
  let r = nbrCur.get(key);
  if (r === undefined) { r = fn(x, y); nbrCur.set(key, r); }
  return r;
}
const railIndex = (x, y) => nbrLook(x, y, railIndexOf);
// 道のマスに描くもの：[道の絵の列, 角の縁石（kado.png の番号）, 踏切のレール（rail.png の番号）, 橋の欄干（rankan.png の番号）]
function roadLookOf(x, y) {
  const code = gridAt(x, y), ri = roadIndex(code, x, y), rm = ri >> 1;
  const kado = ROAD_CORNERS.flatMap(([s1, s2, a, b], i) => (rm & s1) && (rm & s2) && ROAD_ROW[gridAt(x + a, y + b)] === undefined ? [i] : []);
  const rankan = code === C.D ? [] : [[0, -1], [1, 0], [0, 1], [-1, 0]].flatMap(([a, b], i) => gridAt(x + a, y + b) === C.A ? [i] : []);
  return [ri, kado, railCrossing(x, y) || [], rankan];
}
function railIndexOf(x, y) {
  const band = railBandIndex(x, y);
  if (band === 16 || band === 17) return railBandSpill(x, y, band);
  if (band >= 0) return band;
  const L = (a, b) => gridAt(a, b) === C.L, up = L(x, y - 1), rt = L(x + 1, y), dn = L(x, y + 1), lf = L(x - 1, y);
  const m = (up ? 1 : 0) | (rt ? 2 : 0) | (dn ? 4 : 0) | (lf ? 8 : 0);
  // ななめのとなりが帯のななめの線路で、その線がこのマスの角へ来ているときも、その角へつなぐ
  const toMe = (a, b) => { const d = railBandIndex(x + a, y + b); return (d === 16 && a === -b) || (d === 17 && a === b); };
  const ports = [up, rt, dn, lf, (!up && !rt && L(x + 1, y - 1)) || toMe(1, -1), (!dn && !rt && L(x + 1, y + 1)) || toMe(1, 1), (!dn && !lf && L(x - 1, y + 1)) || toMe(-1, 1), (!up && !lf && L(x - 1, y - 1)) || toMe(-1, -1)]
    .flatMap((on, i) => on ? [i] : []);
  const corners = ports.filter(i => i >= 4);
  if (!corners.length) return m;
  if (ports.length === 1) return corners[0] === 4 || corners[0] === 6 ? 16 : 17;   // 角が1つだけ：まっすぐ反対の角へ
  return RAIL_PAIR[ports.join()] || ports;
}
// 踏切：道に上書きされて線路のマスが切れている所（道が3マス以内で、両がわに同じ向きへ続く線路がある）は、道の上にレールを重ねる。
// 返すのは rail.png の「まん中から端へ」の部品2つ（26〜33）。平行に走る線路のあいだの道に はしごを描かないよう、線路がその向きへ続くことも確かめる
const RAIL_X_DIRS = [[0, 1, 26, 28], [1, 0, 27, 29], [1, -1, 30, 32], [1, 1, 31, 33]];   // [dx, dy, 端の部品（-dy がわ… 上・右・右上・右下）, 反対がわ]
function railCrossing(x, y) {
  const L = (a, b) => gridAt(a, b) === C.L, Rd = (a, b) => ROAD_ROW[gridAt(a, b)] !== undefined;
  for (const [dx, dy, pa, pb] of RAIL_X_DIRS) {
    const end = s => {   // s の向きへ道をたどり、線路に着いたら道の数を返す（着かなければ -1）
      const fx = dx * s, fy = dy * s, fwd = fx && fy ? [[fx, fy], [fx, 0], [0, fy]] : [[fx, fy], [fx - fy, fy + fx], [fx + fy, fy - fx]];   // その先へ続く向き（まっすぐ・45度まで）
      for (let k = 1; k <= 3; k++) {
        const a = x + dx * s * k, b = y + dy * s * k;
        if (L(a, b)) return fwd.some(([u, v]) => L(a + u, b + v)) ? k - 1 : -1;
        if (!Rd(a, b)) return -1;
      }
      return -1;
    };
    const f = end(-1), g = f < 0 ? -1 : end(1);
    if (g >= 0 && f + g + 1 <= 3) return [pa, pb];
  }
  return null;
}
// 道のマスの絵（road.png の 行・列）。行：0 ふつうの道・1 大きな道・2 小道。列：となりの道（どの道でも）へつながる向き（1 上・2 右・4 下・8 左）× 2 ＋ 小物
// 線路のマスは、このマスが その向きの踏切（railCrossing）のときだけ つながっているとみなす（線路と並んで走る道の ふちが消えないように）
// 小物（マンホール・補修のあと）は8マスに1つくらい、小道の水たまりは24マスに1つくらい。つながっていない辺に縁石・側溝・白線・草のへりが描いてある
const ROAD_ROW = { [C.R]: 0, [C.H]: 1, [C.D]: 2 };
// 水べのマスの絵（shore.png の 行・列）。陸と接する辺（1 上・2 右・4 下・8 左）が1つもなければ -1（ふつうの水の絵）。
// 行：砂浜と接していれば 2 浜、町なか（家・建物・町・工場・道・線路）と接していれば 0 護岸、ほか（田畑・草地・森）は 1 土手
const SHORE_TOWN = new Set([C.T, C.Q, C.B, C.I, C.R, C.H, C.L]);
function shoreIndex(x, y) {
  let m = 0, row = 1;
  [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([a, b], i) => {
    const c = gridAt(x + a, y + b);
    if (c === C.A || c === C.X) return;
    m |= 1 << i;
    if (c === C.S) row = 2; else if (row === 1 && SHORE_TOWN.has(c)) row = 0;
  });
  return m ? [row, m * 2] : null;
}
// 道の角の縁石（kado.png）：となり合う2辺がつながっていて、そのあいだのななめのマスが道でない角。[辺, 辺, ななめのマス]。右上・右下・左下・左上
const ROAD_CORNERS = [[1, 2, 1, -1], [2, 4, 1, 1], [4, 8, -1, 1], [8, 1, -1, -1]];
function roadIndex(code, x, y) {
  let xr;
  const R = (a, b, arm) => {
    const c = gridAt(a, b);
    if (c !== C.L) return ROAD_ROW[c] !== undefined;
    if (xr === undefined) xr = railCrossing(x, y);
    return !!xr && xr.includes(arm);
  };
  const m = (R(x, y - 1, 26) ? 1 : 0) | (R(x + 1, y, 27) ? 2 : 0) | (R(x, y + 1, 28) ? 4 : 0) | (R(x - 1, y, 29) ? 8 : 0);
  const h = (Math.imul(x, 668265263) ^ Math.imul(y, 374761393)) >>> 0;
  return m * 2 + ((h >>> 13) % (code === C.D ? 24 : 8) === 0 ? 1 : 0);
}
function tileVarAt(code, x, y) {
  const rc = code === C.Q || code === C.B ? rfAt(x, y) : 0, k = rc & 15, t = ((x * 73856093) ^ (y * 19349663)) >>> 0;
  if (!k || k > 13) return tileVar(code, x, y);
  if (code === C.B) {
    if (tiles[C.B].length !== 32) return tileVar(code, x, y);
    const geo = (rc >> 4) & 1;
    return k <= 5 ? (k - 1) * 2 + geo : k <= 10 ? 10 + (k - 6) * 2 + geo : 20 + (k - 11) * 4 + (t % 10 < 7 ? 0 : 1 + ((t >>> 4) % 3));
  }
  if (tiles[C.Q].length !== 2500) return tileVar(code, x, y);
  let gi = t % 50;                                     // 家の形（形5 × 庭の小物5 × 向き2）
  if (k === 13) gi = 30 + gi % 10; else if (gi >= 30 && gi < 40) gi -= 10;   // 白い屋根は陸屋根の家、ほかは屋根のある家（明るい灰色は銀色の屋根）
  return gi * 50 + HOUSE_ROOF[k] * 5 + (t >>> 8) % 5;
}
// 建物の前の壁の形（facade.png の列）：0 窓・1 戸口と窓・2 シャッターと看板・3 ガラスの店先と日よけ・4 アパートの手すり・5 倉庫の戸。
// 4×4マスのまとまりごとに形を決める（ひとつの建物が つぎはぎにならないように）。道に面していれば お店が多め。窓の壁には ところどころ戸口
function facadeType(x, y) {
  const b = blockHash(x, y) >>> 7, onRoad = isRoad(codeAt(x, y + 1));
  const t = (onRoad ? [2, 3, 2, 0, 4] : [0, 0, 4, 5, 0])[b % 5];
  return t === 0 && ((Math.imul(x, 2654435761) ^ y) >>> 0) % 4 === 0 ? 1 : t;
}
// 建物のふち：下のマスが建物でなければ、窓のある壁（前の面）を描き、左右と上にかげをつける（建物が立って見えるように）
const WALLS = ['#e8e0d0', '#f0ece4', '#d8c8a8', '#c8ccd0', '#b8a080'];
function drawWall(tx, ty, X, Y, T) {
  const u = T / 16, below = codeAt(tx, ty + 1) !== C.B;
  if (codeAt(tx - 1, ty) !== C.B) { ctx.fillStyle = 'rgba(30,24,20,.45)'; ctx.fillRect(X, Y, Math.ceil(u), T); }
  if (codeAt(tx + 1, ty) !== C.B) { ctx.fillStyle = 'rgba(30,24,20,.3)'; ctx.fillRect(X + T - Math.ceil(u), Y, Math.ceil(u), T); }
  if (codeAt(tx, ty - 1) !== C.B) { ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(X, Y, T, Math.ceil(u)); }
  if (!below) return;
  if (MT.facade) { ctx.drawImage(MT.facade[blockHash(tx, ty) % WALLS.length][facadeType(tx, ty)], X, Y, T, T); return; }
  const wall = WALLS[blockHash(tx, ty) % WALLS.length], wy = Y + Math.round(10 * u);
  ctx.fillStyle = 'rgba(30,24,20,.55)'; ctx.fillRect(X, wy - Math.ceil(u), T, Math.ceil(u));   // のきのかげ
  ctx.fillStyle = wall; ctx.fillRect(X, wy, T, T - (wy - Y));
  ctx.fillStyle = '#5a7a9a';
  for (let wx = 2; wx < 16; wx += 5) ctx.fillRect(X + Math.round(wx * u), wy + Math.round(1.5 * u), Math.round(2 * u), Math.round(2 * u));   // 窓
  ctx.fillStyle = 'rgba(30,24,20,.6)'; ctx.fillRect(X, Y + T - Math.ceil(u), T, Math.ceil(u));   // 足もとの線
}
// 季節が変わったら（月が替わる・紅葉や桜のころに入る）、田畑・森・公園のタイルとせかいちずの色を作り直す。1分ごとに確かめる
let seasonCheckT = 0;
function refreshSeason(now) {
  if (now - seasonCheckT < 60000) return;
  seasonCheckT = now;
  const k = seasonNow();
  loadMapTiles();
  loadDeco();
  DECO.m = new Date().getMonth() + 1;   // 家と森のシートは、こよみの見ごろのほかに月でも替わる（2月→3月で冬からふだんへ）ので、ここで毎回確かめる
  if (k === seasonKey) return;
  seasonKey = k;
  WCOL[C.U] = WCOL[C.F] = PADDY_COL;
  buildTiles([C.U, C.F, C.W, C.P]);
  applyMapTiles();   // Blender の森・公園の絵を使っていれば、そのまま（季節のシートは上の loadMapTiles が読む）
  makeWorldImg();
  dirty = true;
}

// 文字で描くスプライト（16×16）
const PAL = { k: '#000000', w: '#ffffff', r: '#d23a2e', R: '#8e1c1c', g: '#a8a8a8', G: '#686868', y: '#f2c230', Y: '#b88a12',
  b: '#2b5fd9', B: '#1a3a8a', n: '#8d5524', N: '#5d3a1a', s: '#f4c58f', l: '#43a047', o: '#ff9800' };
function sprite(rows, gray, pal = PAL) {
  const c = document.createElement('canvas');
  c.width = c.height = 16;
  const x = c.getContext('2d');
  rows.forEach((row, y) => [...row].forEach((ch, i) => {
    if (ch === '.' || !pal[ch]) return;
    let col = pal[ch];
    if (gray) { const v = Math.round(0.3 * parseInt(col.slice(1, 3), 16) + 0.59 * parseInt(col.slice(3, 5), 16) + 0.11 * parseInt(col.slice(5, 7), 16)); col = `rgb(${v},${v},${v})`; }
    x.fillStyle = col; x.fillRect(i, y, 1, 1);
  }));
  return c;
}
const ART = {
  castle: ['................', '...r........r...', '...rr......rr...', '...k........k...', '..kgk.kkkk.kgk..', '..kgkkggggkkgk..', '..kgggGggGgggk..',
    '..kgGgggggggGk..', '..kggggkkggggk..', '..kgGgkNNkgGgk..', '..kggkNNNNkggk..', '..kgGkNNNNkGgk..', '..kggkNNNNkggk..', '..kkkkkkkkkkkk..', '................', '................'],
  torii: ['................', '................', '.kkkkkkkkkkkkkk.', '.krrrrrrrrrrrrk.', '..kkkkkkkkkkkk..', '...krk....krk...', '.kkkrkkkkkkrkkk.', '.krrrrrrrrrrrrk.',
    '.kkkrkkkkkkrkkk.', '...krk....krk...', '...krk....krk...', '...krk....krk...', '...krk....krk...', '..kkrkk..kkrkk..', '..kkkkk..kkkkk..', '................'],
  temple: ['................', '.......kk.......', '......kGGk......', '....kkGGGGkk....', '..kkGGGGGGGGkk..', '.kGGGGGGGGGGGGk.', 'kkkkkkkkkkkkkkkk', '..knnnnnnnnnnk..',
    '..knwwknnkwwnk..', '..knwwknnkwwnk..', '..knnnnnnnnnnk..', '..knnnkNNknnnk..', '..knnnkNNknnnk..', '.kkkkkkkkkkkkkk.', '.kggggggggggggk.', '.kkkkkkkkkkkkkk.'],
  town: ['................', '......kkkk......', '.....krrrrk.....', '....krrrrrrk....', '...krrrrrrrrk...', '..krrrrrrrrrrk..', '.kkkkkkkkkkkkkk.', '..kwwwwwwwwwwk..',
    '..kwbbwwwwbbwk..', '..kwbbwwwwbbwk..', '..kwwwwkkwwwwk..', '..kwwwwkNkwwwk..', '..kwwwwkNkwwwk..', '..kkkkkkkkkkkk..', '................', '................'],
  treasure: ['................', '................', '...kkkkkkkkkk...', '..kyrrrrrrrryk..', '..krrrrrrrrrrk..', '..kyrrrrrrrryk..', '..kkkkkkkkkkkk..', '..kyyyyyyyyyyk..', '..kRRRRkkRRRRk..', '..kRrrkyykrrRk..', '..kRrrrkkrrrRk..', '..kRrrrrrrrrRk..', '..kyyyyyyyyyyk..', '..kkkkkkkkkkkk..', '................', '................'],   // 道ばたのたからばこ（赤と金）
  chest: ['................', '................', '................', '...kkkkkkkkkk...', '..knnnnnnnnnnk..', '..knNNNNNNNNnk..', '..knnnnnnnnnnk..', '..kkkkkyykkkkk..',
    '..knnnkyyknnnk..', '..knnnnkknnnnk..', '..knNNNNNNNNnk..', '..knnnnnnnnnnk..', '..kkkkkkkkkkkk..', '................', '................', '................'],
};
// 主要な建物のドット絵
const BUILDING_ART = {
  townhall: ['......k.........', '......krr.......', '......krrr......', '......k.........', '...kkkkkkkkkk...', '...kggggggggk...', '.kkkkkkkkkkkkkk.', '.kwwwwwyywwwwwk.',
    '.kwbbwwyywwbbwk.', '.kwbbwwwwwwbbwk.', '.kwwwwwwwwwwwwk.', '.kwbbwwkkwwbbwk.', '.kwbbwwkkwwbbwk.', '.kwwwwwkkwwwwwk.', 'kkkkkkkkkkkkkkkk', 'kggggggggggggggk'],
  hospital: ['................', '................', '..kkkkkkkkkkkk..', '..kwwwwwwwwwwk..', '..kwwwwrrwwwwk..', '..kwwrrrrrrwwk..', '..kwwrrrrrrwwk..', '..kwwwwrrwwwwk..',
    '..kwwwwwwwwwwk..', '..kbbwbbwbbwbk..', '..kwwwwwwwwwwk..', '..kbbwbbwbbwbk..', '..kwwwwkkwwwwk..', '..kwwwwkkwwwwk..', '.kkkkkkkkkkkkkk.', '................'],
  school: ['.......kk.......', '......kwwk......', '......kwwk......', '...kkkkkkkkkk...', '..knnnnnnnnnnk..', '.knnnnnnnnnnnnk.', '.kkkkkkkkkkkkkk.', '.kwwwwwwwwwwwwk.',
    '.kwbbwbbwbbwbbk.', '.kwbbwbbwbbwbbk.', '.kwwwwwwwwwwwwk.', '.kwbbwwkkwwbbwk.', '.kwbbwwkkwwbbwk.', '.kwwwwwkkwwwwwk.', 'kkkkkkkkkkkkkkkk', 'kllllllllllllllk'],
  library: ['................', '................', '..kkkkkkkkkkkk..', '.kGGGGGGGGGGGGk.', 'kkkkkkkkkkkkkkkk', '.kwwwwwwwwwwwwk.', '.kwwrrwbbwyywwk.', '.kwwrrwbbwyywwk.',
    '.kwwrrwbbwyywwk.', '.kwwwwwwwwwwwwk.', '.kggggggggggggk.', '.kwwwwwkkwwwwwk.', '.kwwwwwkkwwwwwk.', '.kwwwwwkkwwwwwk.', 'kkkkkkkkkkkkkkkk', '................'],
  police: ['................', '.......kk.......', '.......rr.......', '....kkkkkkkk....', '...kBBBBBBBBk...', '..kBBBBBBBBBBk..', '..kkkkkkkkkkkk..', '..kwwwwwwwwwwk..',
    '..kwbbwwwwbbwk..', '..kwbbwwwwbbwk..', '..kwwwwkkwwwwk..', '..kwwwwkkwwwwk..', '..kwwwwkkwwwwk..', '.kkkkkkkkkkkkkk.', '................', '................'],
  fire: ['................', '......krrk......', '..kkkkkkkkkkkk..', '..krrrrrrrrrrk..', '..krrrrwwrrrrk..', '..kkkkkkkkkkkk..', '..kwwwwwwwwwwk..', '..kGGGGwGGGGwk..',
    '..kGggGwGggGwk..', '..kGGGGwGGGGwk..', '..kGggGwGggGwk..', '..kGGGGwGGGGwk..', '.kkkkkkkkkkkkkk.', '................', '................', '................'],
  post: ['................', '................', '..kkkkkkkkkkkk..', '..krrrrrrrrrrk..', '..kkkkkkkkkkkk..', '..kwwwwwwwwwwk..', '..kwwkkkkkkwwk..', '..kwwwwwwwwwwk..',
    '..kwwkkkkkkwwk..', '..kwwwwkkwwwwk..', '..kwwwwkkwwwwk..', '..kwwwwwwwwwwk..', '.kkkkkkkkkkkkkk.', '................', '................', '................'],
  ricestore: ['................', '.kkkkkkkkkkkkkk.', 'kNNNNNNNNNNNNNNk', 'kNnNnNnNnNnNnNNk', 'kkkkkkkkkkkkkkkk', '.kwwwwwwwwwwwwk.', '.kwwwwwkwwwwwwk.', '.kwwwkwkwkwwwwk.', '.kwwwkkkkkwwwwk.', '.kwwwwkkkwwwwwk.', '.kwwwkwkwkwwwwk.', '.kkkkkkkkkkkkkk.', '.krrrkrrrrkrrrk.', '.krrrkrrrrkrrrk.', '.ksskNNNNNNkssk.', 'kkkkkkkkkkkkkkkk'],   // 当店（米屋：のれんと「米」の看板）
  shop: ['................', '................', '..kkkkkkkkkkkk..', '..kwwwwwwwwwwk..', '..kwyyyyyyyywk..', '..kwwwwwwwwwwk..', '.krwrwrwrwrwrwk.', '.krwrwrwrwrwrwk.',
    '..kbbbbbbbbbbk..', '..kbbbbkkbbbbk..', '..kbbbbkkbbbbk..', '..kbbbbkkbbbbk..', '.kkkkkkkkkkkkkk.', '................', '................', '................'],
  konbini: ['................', '................', '.kkkkkkkkkkkkkk.', '.kwwwwwwwwwwwwk.', '.kllllllllllllk.', '.kbbbbbbbbbbbbk.', '.kkkkkkkkkkkkkk.', '.kwbbbbwwbbbbwk.',
    '.kwbbbbwwbbbbwk.', '.kwbbbbwwbbbbwk.', '.kwwwwwkkwwwwwk.', '.kwwwwwkkwwwwwk.', 'kkkkkkkkkkkkkkkk', 'gggggggggggggggg', '................', '................'],
  super: ['................', '.kkkkkkkkkkkkkk.', '.kooooooooooook.', '.kowwwwwwwwwwok.', '.kooooooooooook.', 'kkkkkkkkkkkkkkkk', '.kwwwwwwwwwwwwk.', '.kwbbbwbbwbbbwk.',
    '.kwbbbwbbwbbbwk.', '.kwwwwwwwwwwwwk.', '.kwbbwkkkkwbbwk.', '.kwbbwkkkkwbbwk.', '.kwwwwkkkkwwwwk.', 'kkkkkkkkkkkkkkkk', 'gggggggggggggggg', '................'],
  home: ['................', '................', '.......kk.......', '.....kkookk.....', '...kkoooooookk..', '.kkoooooooooookk', 'kkkkkkkkkkkkkkkk', '.knnnnnnnnnnnnk.',
    '.knwwwwwwwwwwnk.', '.knwyyyyyyyywnk.', '.knwwwwwwwwwwnk.', '.knnnnkkkknnnnk.', '.knnnnkGGknnnnk.', '.knnnnkGGknnnnk.', 'kkkkkkkkkkkkkkkk', '................'],
  drug: ['................', '................', '.kkkkkkkkkkkkkk.', '.kwwwwwllwwwwwk.', '.kwwwllllllwwwk.', '.kwwwwwllwwwwwk.', '.kkkkkkkkkkkkkk.', '.kwbbbbwwbbbbwk.',
    '.kwbbbbwwbbbbwk.', '.kwwwwwwwwwwwwk.', '.kwwwwwkkwwwwwk.', '.kwwwwwkkwwwwwk.', 'kkkkkkkkkkkkkkkk', 'gggggggggggggggg', '................', '................'],
  fuel: ['................', 'kkkkkkkkkkkkkkkk', 'krrrrrrrrrrrrrrk', 'kwwwwwwwwwwwwwwk', 'kkkkkkkkkkkkkkkk', '..k..........k..', '..k...kkkk...k..', '..k...krrk...k..',
    '..k...kwwk...k..', '..k...krrk...k..', '..k...krrk...k..', '..k...krrk...k..', '..k..kkkkkk..k..', '..k..........k..', 'gggggggggggggggg', '................'],
  bank: ['................', '.......kk.......', '.....kkggkk.....', '...kkggggggkk...', '.kkggggggggggkk.', 'kkkkkkkkkkkkkkkk', '.kwwkwwkwwkwwk..', '.kwwkwwkwwkwwk..',
    '.kwwkwwkwwkwwk..', '.kwwkwwkwwkwwk..', '.kwwkwwkwwkwwk..', '.kwwkwwkwwkwwk..', 'kkkkkkkkkkkkkkkk', 'kggggggggggggggk', 'kkkkkkkkkkkkkkkk', '................'],
  food: ['................', '................', '..kkkkkkkkkkkk..', '.knnnnnnnnnnnnk.', 'kkkkkkkkkkkkkkkk', '.krrkrrkrrkrrk..', '.krrkrrkrrkrrk..', '.kwwwwwwwwwwwwk.',
    '.kwwwwwwwwwwwwk.', '.kwbbwwkkwwbbwk.', '.kwbbwwkkwwbbwk.', '.kwwwwwkkwwwwwk.', 'kkkkkkkkkkkkkkkk', '................', '................', '................'],
  cafe: ['................', '................', '..kkkkkkkkkkkk..', '.kNNNNNNNNNNNNk.', 'kkkkkkkkkkkkkkkk', '.kwnwnwnwnwnwnk.', '.kwwwwwwwwwwwwk.', '.kwwwkkkkkwwwwk.',
    '.kwwwkwwwkkwwwk.', '.kwwwkwwwkwkwwk.', '.kwwwkwwwkkwwwk.', '.kwwwwkkkwwwwwk.', 'kkkkkkkkkkkkkkkk', '................', '................', '................'],
  station: ['................', '................', '................', '................', '.kkkkkkkkkkkkkk.', '.kGGGGGGGGGGGGk.', 'kkkkkkkkkkkkkkkk', '.kwwwwwwwwwwwwk.',
    '.kwbbwbbwbbwbbk.', '.kwwwwwkkwwwwwk.', '.kwwwwwkkwwwwwk.', 'kkkkkkkkkkkkkkkk', 'gggggggggggggggg', 'kkkkkkkkkkkkkkkk', 'nknknknknknknknk', 'kkkkkkkkkkkkkkkk'],
};
const HERO_TOP = ['................', '.....kkkkkk.....', '....kyyyyyyk....', '...kyyyyyyyyk...'];
const LEGS_A = ['....kBBkkBBk....', '....knnk.knnk...', '.....kk...kk....'];
const LEGS_B = ['....kBBkkBBk....', '...knnk..knnk...', '....kk....kk....'];
const HERO = {
  down: ['...kyykkkkyyk...', '...kyksssskyk...', '....kskssksk....', '....kskssksk....', '...kkbkkkkbkk...', '..kssbbbbbbssk..', '..kssbbyybbssk..', '...kkbbbbbbkk...', '....kbbbbbbk....'],
  up: ['...kyyyyyyyyk...', '...kyyyyyyyyk...', '....kyyyyyyk....', '....kssssssk....', '...kkbkkkkbkk...', '..kssbbbbbbssk..', '..kssbbbbbbssk..', '...kkbbbbbbkk...', '....kbbbbbbk....'],
  right: ['...kyyyykkkkk...', '...kyyyksssk....', '...kyyksskssk...', '....kksssksk....', '....kkbbbbkk....', '....kbbbbsssk...', '....kbbbbsssk...', '....kbbbbbbk....', '....kbbbbbbk....'],
};
const mirror = rows => rows.map(r => [...r].reverse().join(''));
// 西尾の人たち（npcs.js）：同じ形で（目はポケモンの歩く人と同じ 黒・横1×縦2）、髪・服・ズボンの色を変える（h 髪、c 服、p ズボン、a 小物）
const NPC_ROWS = ['................', '.....kkkkkk.....', '....khhhhhhk....', '...khhhhhhhhk...', '...khsssssshk...', '...kssksskssk...', '....kskssksk....', '.....kssssk.....',
  '....kkcccckk....', '...kccccccccak..', '..ksccccccccsk..', '..ksccccccccsk..', '...kcccccccck...', '....kppppppk....', '....kppkkppk....', '....kkk..kkk....'];
const NPC_COLORS = {
  elder:   { h: '#c8c8c8', c: '#6d5a44', p: '#4a4a4a', a: '#6d5a44' },
  granny:  { h: '#eeeeee', c: '#8e5a9e', p: '#5b3f66', a: '#8e5a9e' },
  man:     { h: '#2b2018', c: '#3f7fbf', p: '#2d3a55', a: '#3f7fbf' },
  woman:   { h: '#5a3418', c: '#e57373', p: '#6b4b3a', a: '#e57373' },
  kid:     { h: '#2b2018', c: '#ffb300', p: '#3b6fd1', a: '#ffb300' },
  student: { h: '#1d1d1d', c: '#203a63', p: '#203a63', a: '#ffffff' },
  fisher:  { h: '#ffffff', c: '#3a7bd5', p: '#2a2a2a', a: '#ffcc00' },
  staff:   { h: '#3b2a1a', c: '#2e7d32', p: '#3e3e3e', a: '#ffffff' },
  guide:   { h: '#3b2a1a', c: '#f2c230', p: '#4a4a4a', a: '#d23a2e' },
  monk:    { h: '#f4c58f', c: '#2b2b2b', p: '#2b2b2b', a: '#b88a12' },
};
// さんぽ仲間のライバル（game.js の rivalSay）：赤い服の男の子。people.png の並びに入れないよう、NPC_COLORS とは別に作る
const RIVAL_PAL = { ...PAL, h: '#2b2018', c: '#e53935', p: '#1e3a8a', a: '#e53935' };
const rivalSprites = [sprite(NPC_ROWS, false, RIVAL_PAL), sprite(NPC_ROWS.map((r, i) => i === 9 ? r.replace('a', 'c') : r), false, RIVAL_PAL)];
const rivalTile = () => { const r = G.rival; return r ? npcTile({ id: 'rival:' + r.at, lat: r.lat, lng: r.lng }) : null; };
function rivalTalk() {   // ライバルをタップする：ひとこと（先回りした所の名前で）。おまかせ歩き・タップで歩く道をふさがないよう、ぶつかっても止めない
  const r = G.rival;
  if (r) G.toast(`🏃 ${G.RIVAL}「ここで 会えたね。${r.name}、ゆっくり 見ていこまい」`);
}
// 生きもの（game.js の CRITTERS）：歩く地図の田んぼ・水べを歩いていると、ときどき出会う。16×16 の手描き
const CRITTER_ROWS = {
  sagi: ['................', '........kkk.....', '.......kwwwk....', '.......kwkwkyyy.', '.......kwwwkkk..', '........kwk.....', '........kwk.....', '.......kwwk.....', '.....kkwwwwk....', '....kwwwwwwwk...', '...kwwwwwwwwk...', '....kkwwwwwk....', '......kkkkk.....', '.......k.k......', '.......k.k......', '......kk.kk.....'],
  kaeru: ['................', '................', '................', '................', '....kkk..kkk....', '...kwkkllkkwk...', '...kllllllllk...', '..kllllllllllk..', '..kllkkkkkkllk..', '.kllllllllllllk.', '.kllGllllllGllk.', 'kllkkllllllkkllk', 'kllk.kkkkkk.kllk', '.kk..........kk.', '................', '................'],
  tonbo: ['................', '.......kk.......', '......kRRk......', '.gggg.kRRk.gggg.', 'gwwwwgkrrkgwwwwg', 'gwwwwwgrrgwwwwwg', '.ggggggrrgggggg.', 'gwwwwwgrrgwwwwwg', 'gwwwwgkrrkgwwwwg', '.gggg.krrk.gggg.', '.......rr.......', '.......rr.......', '.......rr.......', '.......rr.......', '.......kk.......', '................'],
  kamo: ['................', '................', '................', '................', '................', '..........kkk...', '.........knnnk..', '.........knknkyy', '.........knnnk..', '...kkkkkkknnk...', '..knnNnnNnnnnk..', '.knnnnnnnnnnnk..', '..kknnnnnnnkk...', 'bbbbkkkkkkkbbbbb', '.bbbbbbbbbbbbbb.', '................'],
  sakana: ['................', '................', '................', '................', '................', '................', '....kkkkkk..k...', '..kkggggggkkgk..', '.kwkggggggggggk.', '.kgggggggggkgk..', '..kkwwwwwwkk.k..', '....kkkkkk......', '................', '.b..b.....b..b..', '..bb.bb..bb.bb..', '................'],
  kani: ['................', '................', '................', '................', '................', '................', '..kk........kk..', '.krrk......krrk.', '.krrk.k..k.krrk.', '..kk.kwkkwk.kk..', '...kkrrrrrrkk...', '..krrrrrrrrrrk..', '..krrrrrrrrrrk..', '...kkkkkkkkkk...', '..k.k.k..k.k.k..', '................'],
  keri: ['................', '.....ggg........', '....ggggg.......', 'kyygrgggg.......', '....ggggg.......', '.....ggg........', '.....kkkk.......', '....wkkknnnn....', '....wwnnnnnnnn..', '....wwwnnnnnnnnk', '.....wwwwnnnnk..', '.......y.y......', '.......y.y......', '.......y.y......', '.......y.y......', '......yy.yy.....'],
  seitaka: ['................', '....kk..........', '...kwwk.........', 'kkkkwkwk........', '...kwwwk........', '....kwwk........', '....kwwwkkkk....', '...kwwwwkkkkkk..', '...kwwwwwkkkkkkk', '....kwwwwkkkkk..', '.....kkkkkkk....', '.......r.r......', '.......r.r......', '.......r.r......', '.......r.r......', '......rr.rr.....'],
  suzugamo: ['................', '................', '................', '................', '...kkk..........', '..kkkkk.........', 'ggkykkk.........', '..kkkkk.........', '...kkkkkkkkkkk..', '..kkkwwwwwgwgkk.', '..kkwwwwwwwwgkkk', '...kwwwwwwwwwkk.', '....kkkkkkkkkk..', 'bbbbbbbbbbbbbbbb', '.bbbbbbbbbbbbbb.', '................'],
  asari: ['................', '................', '................', '................', '................', '................', '................', '......kkkk......', '....kknnnnkk....', '...knnNnnNnnk...', '..knNnnNNnnNnk..', '..knnnNnnNnnnk..', '...kkkkkkkkkk...', '.ssssssssssssss.', 'ssssssssssssssss', '................'],
  medaka: ['................', '................', '................', '................', '................', '................', '................', '................', '....kkkkkkk.....', '..kkgggggggkk.k.', '.kwkgggggggggkkk', '..kkwwwwwwwkk.k.', '....kkkkkkk.....', '.b..b.....b..b..', '..bb.bb..bb.bb..', '................'],
  dojo: ['................', '................', '................', '................', '................', '................', '................', '................', '..kk............', '.knnkkk.....kk..', '.kwnnnnkk..knnk.', '..kkknnnnkknnk..', '......kknnnnk...', '........kkkk....', '.b..b.....b..b..', '..bb.bb..bb.bb..'],
  ishigame: ['................', '................', '................', '................', '................', '................', '................', '................', '......kkkkk.....', '....kkNNnNNkk...', '...kNnNnNnNnNk..', '.kkkNNnNNnNNNkk.', 'ksskkkkkkkkkk...', '.kk.kk....kk.kk.', '.b..b.....b..b..', '..bb.bb..bb.bb..'],
  akaza: ['................', '................', '................', '................', '................', '................', '................', '................', '....kkkkkkk.....', '..kkGGGGGGGkk.k.', '.kwkGGGGGGGGGkkk', 'kk.kggggggggkk.k', '.k.kkkkkkkkk....', '.b..b.....b..b..', '..bb.bb..bb.bb..', '................'],
  kamatsuka: ['................', '................', '................', '................', '................', '................', '................', '................', '...kkkkkkkk.....', '.kkssnssnssskk.k', 'kwkssssssssssskk', '.kkswwwwwwwskk.k', '...kkkkkkkk.....', '.b..b.....b..b..', '..bb.bb..bb.bb..', '................'],
  misago: ['................', '................', '................', '.......kkk......', '......kwwwk.....', '......kwkNky....', '......kwwwkk....', 'kkkNNNNkwkNNNNkk', 'kNNNNNNkwkNNNNNk', '.kNNNNNkwwkNNNk.', '..kkNNNkwwkNNkk.', '....kkkkwwkkkk..', '.......kwwk.....', '.......kkkk.....', '................', '................'],
  kochidori: ['................', '................', '................', '................', '................', '................', '.......kkk......', '......knnnk.....', '......kkwkkkk...', '....kknnnnk.....', '...knnnnnnnk....', '..knnnnwwwwwk...', '...kkwwwwwwk....', '.....kkkkk......', '......y..y......', '.ssssssssssssss.'],
  shijimi: ['................', '................', '................', '................', '................', '................', '................', '......kkkk......', '....kkNNNNkk....', '...kNNGNNGNNk...', '..kNGNNGGNNGNk..', '..kNNNGNNGNNNk..', '...kkkkkkkkkk...', '.ssssssssssssss.', 'ssssssssssssssss', '................'],
  uminina: ['................', '................', '................', '................', '.......kk.......', '......kNNk......', '......kNnk......', '.....kNnNnk.....', '.....kNnnNk.....', '....kNnNnNnk....', '....kNnnNnNk....', '...kknnNnnNkk...', '....kkkkkkkk....', '.ssssssssssssss.', 'ssssssssssssssss', '................'],
};
const critterSprites = {};
for (const [k, r] of Object.entries(CRITTER_ROWS)) critterSprites[k] = sprite(r);
// 田んぼ（となりも）・水べ（となりが水）を歩いた歩数を数え、25歩をこえたら 1/40 で出会う（1日の数は game.js が決める）。出会ったら、となりに3秒出す
const critterS = { steps: 0, show: null, where: '', told: {} };
// 田んぼや 草地の すずめ（運営者の声「西尾の素朴なかわいさを随所に散りばめて」2026-10-28）：お米の まわりの 田んぼ・畑・草地・公園に ときどき 2〜3羽 おりて ついばみ、
// お米が 転がって 近づくと「ちゅん」と とびたつ。見る だけ（ポイントは つけない・ぶつからない・道を ふさがない）
const SUZUME_MAX = 3, SUZUME_LIFE = 14000, SUZUME_NEAR = 2.2;   // いちどに 3羽まで・14秒で とびさる・お米が 2.2マスより 近くで 転がると とびたつ
const suzume = { list: [], next: 0, visit: 0, met: false };
const SUZUME_VISIT = 18;   // お米が 18秒 じっと して いる（ねむそうな 顔の あと）と、そばに すずめが おりて くる
const SUZUME_AT = () => [C.F, C.U, C.V, C.G, C.P];   // おりる 所：田んぼ・農地・畑・草地・公園（町なかでも 公園や 草地に いる）
function suzumeSpawn(x, y, now) {   // x, y：おりる マス
  const n = Math.random() < 0.5 ? 2 : 3;
  for (let i = 0; i < n && suzume.list.length < SUZUME_MAX; i++) suzume.list.push({ x: x + 0.5 + (i - (n - 1) / 2) * 0.7 + (Math.random() - 0.5) * 0.2, y: y + 0.5 + (Math.random() - 0.5) * 0.4,   // ならんで おりる（重ならない ように）
    t0: now + i * 180, fly: 0, dir: Math.random() < 0.5 ? -1 : 1, seed: Math.random() * 1000 });
  suzume.met = true;
}
function drawSuzume(x, y, u, dir, pose) {   // pose：0 立つ・1 ついばむ（頭を 下げる）・2 はばたく。dir：1 右むき・-1 左むき
  if (typeof v3Pos !== 'undefined' && v3Pos) [x, y] = v3Pos(x, y);
  const hy = pose === 1 ? 1 : 0, parts = [
    [-4, 1, 1, 2, '#6b4320'],   // しっぽ
    [-3, 1, 5, 3, '#9a6630'],   // からだ
    [-3, 3, 4, 1, '#ead9b4'],   // おなか
    [1, -1 + hy, 3, 3, '#7a4422'],   // あたま（茶色い ぼうし）
    [1, 0 + hy, 2, 2, '#ffffff'],   // 白い ほっぺ
    [1, 1 + hy, 1, 1, '#1a1a1a'],   // ほっぺの 黒い てん
    [3, 0 + hy, 1, 1, '#1a1a1a'],   // 目
    [4, 1 + hy, 1, 1, '#e0a83a'],   // くちばし
    pose === 2 ? [-2, -2, 3, 3, '#5a3818'] : [-2, 1, 3, 1, '#5a3818'],   // はね
  ];
  if (pose !== 2) parts.push([-1, 4, 1, 1, '#d08a40'], [1, 4, 1, 1, '#d08a40']);   // あし
  const px = (cx, cy, cw, ch, c) => { ctx.fillStyle = c; ctx.fillRect(dir > 0 ? x + cx * u : x - (cx + cw) * u, y + cy * u, cw * u, ch * u); };
  for (const [cx, cy, cw, ch] of parts) px(cx - 1, cy - 1, cw + 2, ch + 2, '#2b1a0c');   // こい ふち（草や 生け垣の 上でも すずめの 形が 見える ように）
  for (const [cx, cy, cw, ch, c] of parts) px(cx, cy, cw, ch, c);
}
function chunSound() {   // ちゅん：すずめが とびたつ（小さく 短く 2回）
  const a = sfxCtx();
  if (!a) return;
  try {
    const t = a.currentTime;
    for (const d of [0, 0.09]) {
      const o = a.createOscillator(), g = a.createGain();
      o.type = 'square'; o.frequency.setValueAtTime(3200, t + d); o.frequency.exponentialRampToValueAtTime(2200, t + d + 0.05);
      g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.02, t + d + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.06);
      o.connect(g); g.connect(a.destination); o.start(t + d); o.stop(t + d + 0.07);
    }
  } catch (e) { /* 音が 出ない 端末 */ }
}
// 道ばたで ひるねする ねこ（運営者の声「西尾の素朴なかわいさを随所に散りばめて」2026-10-28）：家の ならぶ 町の 道ばたに ときどき 1匹、まるく なって ねて いる。
// お米が 近くを 転がると 目を さまして「にゃ」と 顔を あげ、しばらく したら また ねる。見る だけ（ポイントは つけない・ぶつからない・道を ふさがない）
const NEKO_LIFE = 40000, NEKO_NEAR = 2.4, NEKO_AWAKE = 2600;   // 40秒 いる・お米が 2.4マスより 近くを 転がると おきる・2.6秒 おきて いる
const neko = { cat: null, next: 0, met: false };
const NEKO_COLS = [['#f2a65a', '#c97a32'], ['#f4f0e6', '#9a9a9a'], ['#555555', '#2f2f2f']];   // 茶とら・白ねこ・黒ねこ
function drawNeko(x, y, u, dir, awake, col, now) {   // まるく ねて いる（awake で 顔を あげて 耳が たつ）
  if (typeof v3Pos !== 'undefined' && v3Pos) [x, y] = v3Pos(x, y);
  const [c1, c2] = col, parts = [
    [-3, -1, 5, 1, c1], [-4, 0, 7, 3, c1],   // からだ（まるい）
    [-4, 3, 7, 1, c2],   // おなかの かげ
    [-6, 2, 2, 1, c2], [-6, 3, 1, 1, c2],   // しっぽ
  ];
  if (awake) parts.push([2, -3, 4, 3, c1], [2, -4, 1, 1, c1], [5, -4, 1, 1, c1], [3, -2, 1, 1, '#1a1a1a'], [5, -2, 1, 1, '#1a1a1a'], [4, -1, 1, 1, '#e88a9a']);   // 顔を あげる（耳・まるい 目・はな）
  else parts.push([2, -1, 4, 3, c1], [2, -2, 1, 1, c1], [5, -2, 1, 1, c1], [3, 0, 1, 1, '#3a2a1a'], [5, 0, 1, 1, '#3a2a1a']);   // 顔を ふせて ねる（耳と とじた 目）
  const px = (cx, cy, cw, ch, c) => { ctx.fillStyle = c; ctx.fillRect(dir > 0 ? x + cx * u : x - (cx + cw) * u, y + cy * u, cw * u, ch * u); };
  for (const [cx, cy, cw, ch] of parts) px(cx - 1, cy - 1, cw + 2, ch + 2, '#2b1a0c');   // こい ふち
  for (const [cx, cy, cw, ch, c] of parts) px(cx, cy, cw, ch, c);
  if (!awake) { const k = Math.floor(now / 700) % 3; for (let i = 0; i <= k; i++) px(6 + i * 2, -4 - i * 2, 2, 1, '#ffffff'); }   // すやすや（白い てんが 1つずつ ふえる）
}
function nyaSound() {   // にゃ：ねこが おきる（小さく 1回）
  const a = sfxCtx();
  if (!a) return;
  try {
    const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(620, t); o.frequency.linearRampToValueAtTime(900, t + 0.08); o.frequency.exponentialRampToValueAtTime(520, t + 0.28);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.32);
  } catch (e) { /* 音が 出ない 端末 */ }
}
// 出かたの 調整（朝の 改善 11。運営者の声「文字は減らして素朴なかわいさと平和さを散りばめる」・まれで 小さく）：すずめ・ねこ・虫・カエル・作物・どんぐりは
// 画面に 2種類まで。2種類 いる 間は、つぎの 種類は 出ない（通しで 60秒 転がして はかると、すずめ 3羽と 赤とんぼが いっしょに いる 時間が 長く、3種類 出る ことも あった）。
// ねて いる お米に おりる すずめ（suzumeVisit）・テストの put は べつ
const AMB_MAX = 2;
const AMB_BOOT = performance.now(), AMB_FIRST_MS = 60000;   // サイクル101：この画面を 開いた 時刻・最初の1分
const ambFirstRetry = (now, met) => !met && Number.isFinite(now) && now - AMB_BOOT < AMB_FIRST_MS;   // まだ 一度も 出ていない 種類は、最初の1分の あいだだけ 試行の 間隔を 短く する
const ambN = () => (suzume.list.length ? 1 : 0) + (neko.cat ? 1 : 0) + (mushi.m ? 1 : 0) + (kaeru.list.length ? 1 : 0) + (nakama.n ? 1 : 0) + (donguri.d ? 1 : 0);
function nekoStep(now, ox, oy, T, w, h, dpr) {
  if (worldMode || driving || rp.x === null) { neko.cat = null; return; }
  if (!neko.cat && now > neko.next && !mapCovered() && ambN() < AMB_MAX) {   // 20〜40秒に 1回、まわり 3〜7マスの 家の となりの 地面（画面の 中）を さがす
    neko.next = now + (ambFirstRetry(now, neko.met) ? 4000 + Math.random() * 3000 : 20000 + Math.random() * 20000);
    for (let k = 0; k < 16; k++) {
      const a = Math.random() * Math.PI * 2, r = 3 + Math.random() * 4, x = Math.floor(rp.x + Math.cos(a) * r), y = Math.floor(rp.y + Math.sin(a) * r);
      const sx = ox + x * T, sy = oy + y * T;
      if (sx < T || sy < T * 2 || sx > w - 2 * T || sy > h - 3 * T) continue;
      const c = codeAt(x, y), q = mazeOn() && mzNear(x + 0.5, y + 0.5), home = [C.Q, C.B].some(k2 => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => codeAt(x + dx, y + dy) === k2));
      if (home && ![C.B, C.Q, C.A, C.W, C.X].includes(c) && (!mazeOn() || (q && q.d > 1.15 && q.d < 1.9))) { neko.cat = { x: x + 0.5, y: y + 0.6, t0: now, awake: 0, dir: Math.random() < 0.5 ? -1 : 1, col: NEKO_COLS[Math.floor(Math.random() * NEKO_COLS.length)] }; neko.met = true; break; }   // 家の となり（町の ねこ）。めいろでは すずめと 同じく 道の すぐ わき
    }
  }
  const n = neko.cat;
  if (!n) return;
  if (now - n.t0 > NEKO_LIFE && now - n.awake > NEKO_AWAKE) { neko.cat = null; return; }
  const sp = Math.hypot(rp.vx || 0, rp.vy || 0), near = Math.hypot(n.x - rp.x, n.y - rp.y) < NEKO_NEAR;
  if (sp > 0.8 && near && now - n.awake > NEKO_AWAKE) { n.awake = now; n.dir = rp.x > n.x ? 1 : -1; nyaSound(); }   // お米の ほうを 見て「にゃ」
  const u = Math.max(Math.round(2 * dpr), Math.round(T / 16));
  drawNeko(Math.round(ox + n.x * T), Math.round(oy + n.y * T), u, n.dir, now - n.awake < NEKO_AWAKE, n.col, now);
  dirty = true;
}
// 季節の 小さな 虫（運営者の声「文字は減らして素朴なかわいさと平和さを散りばめる」2026-10-28）：秋（8〜10月）は 赤とんぼ、春（3〜6月）は ちょうちょが 1匹、
// お米の まわりを のんびり とぶ（ときどき 空中で とまる）。お米が 近くを 転がると すっと はなれる。文字は 出さない・ポイントは つけない・ぶつからない
const MUSHI_LIFE = 15000, MUSHI_NEAR = 1.8;
const mushi = { m: null, next: 0 };
const mushiKind = () => { const mo = new Date().getMonth() + 1; return mo >= 8 && mo <= 10 ? 'tonbo' : mo >= 3 && mo <= 6 ? 'chocho' : ''; };   // 冬と 夏の はじめは 出ない
function drawMushi(x, y, u, kind, now, dir) {
  if (typeof v3Pos !== 'undefined' && v3Pos) [x, y] = v3Pos(x, y);
  const flap = Math.floor(now / (kind === 'tonbo' ? 70 : 170)) % 2, px = (cx, cy, cw, ch, c) => { ctx.fillStyle = c; ctx.fillRect(dir > 0 ? x + cx * u : x - (cx + cw) * u, y + cy * u, cw * u, ch * u); };
  const draw = parts => { for (const [cx, cy, cw, ch] of parts) px(cx - 1, cy - 1, cw + 2, ch + 2, '#2b1a0c'); for (const [cx, cy, cw, ch, c] of parts) px(cx, cy, cw, ch, c); };   // こい ふちを つけて 描く
  if (kind === 'tonbo') {   // 赤とんぼ：すきとおった 4枚の はね（ぱたぱた）と 赤い からだ
    const wy = flap ? -1 : 0;
    draw([[-2, -4 + wy, 2, 3, '#e6f2ff'], [2, -4 + wy, 2, 3, '#e6f2ff'], [-2, 3 - wy, 2, 3, '#e6f2ff'], [2, 3 - wy, 2, 3, '#e6f2ff']]);   // 前と うしろの はね（あいだを あけて 4枚に 見える ように）
    draw([[-8, 0, 11, 2, '#e0442c'], [3, -1, 3, 4, '#9a2a18'], [-8, 0, 1, 2, '#8a2414']]);   // ほそながい 赤い からだ・あたま・しっぽの 先
  } else {   // ちょうちょ（もんしろ）：上の はねは 大きく、下は 小さく。ひらいたり とじたり
    const o = flap ? 0 : 1;
    draw([[-4 + o, -4, 3 - o, 3, '#fbfbf2'], [1, -4, 3 - o, 3, '#fbfbf2'], [-3 + o, -1, 2 - o, 2, '#fbfbf2'], [1, -1, 2 - o, 2, '#fbfbf2'], [0, -4, 1, 5, '#3a2a1a']]);
    px(-3 + o, -3, 1, 1, '#3a3a3a'); px(2, -3, 1, 1, '#3a3a3a');   // はねの 黒い てん
  }
}
// 田んぼの あぜの カエル（運営者の声「文字は減らして素朴なかわいさと平和さを散りばめる」2026-10-29）：4〜10月、田んぼの へり（となりが 田んぼで ない マス）に
// ときどき 1〜2匹 すわって いて、ときどき のどを ふくらませる。お米が 近くを 転がると ぴょんと 田んぼへ とびこんで「ぽちゃ」。文字・ポイントは なし
const KAERU_MAX = 2, KAERU_LIFE = 20000, KAERU_NEAR = 2.0;
const kaeru = { list: [], next: 0 };
const kaeruSeason = () => { const mo = new Date().getMonth() + 1; return mo >= 4 && mo <= 10; };
function drawKaeru(x, y, u, dir, pose) {   // pose：0 すわる・1 のどを ふくらませる・2 とぶ（足を のばす）
  if (typeof v3Pos !== 'undefined' && v3Pos) [x, y] = v3Pos(x, y);
  const parts = pose === 2
    ? [[-3, -1, 5, 3, '#5cb85c'], [1, -2, 2, 1, '#5cb85c'], [-5, 1, 2, 1, '#3f8f3f'], [-6, 2, 2, 1, '#3f8f3f']]   // とぶ：からだ・目の もりあがり・のばした 足
    : [[-3, 0, 6, 3, '#5cb85c'], [-3, -1, 2, 1, '#5cb85c'], [1, -1, 2, 1, '#5cb85c'], [-4, 2, 2, 1, '#3f8f3f'], [2, 2, 2, 1, '#3f8f3f']];   // すわる：まるい からだ・目の もりあがり・足
  const px = (cx, cy, cw, ch, c) => { ctx.fillStyle = c; ctx.fillRect(dir > 0 ? x + cx * u : x - (cx + cw) * u, y + cy * u, cw * u, ch * u); };
  for (const [cx, cy, cw, ch] of parts) px(cx - 1, cy - 1, cw + 2, ch + 2, '#1e2a14');   // こい ふち
  for (const [cx, cy, cw, ch, c] of parts) px(cx, cy, cw, ch, c);
  if (pose !== 2) { px(-3, -1, 1, 1, '#ffffff'); px(-2, -1, 1, 1, '#1a1a1a'); px(1, -1, 1, 1, '#ffffff'); px(2, -1, 1, 1, '#1a1a1a'); px(-2, 2, 4, 1, '#cfe8a0'); }   // 白目と 黒目・おなか
  if (pose === 1) { px(-1, 2, 2, 2, '#f2f7d8'); }   // のどを ぷくっと
}
function potyaSound() {   // ぽちゃ：カエルが 田んぼに とびこむ（小さく やわらかく）
  const a = sfxCtx();
  if (!a) return;
  try {
    const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(180, t + 0.12);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.18);
  } catch (e) { /* 音が 出ない 端末 */ }
}
// 農作物も ころころ（運営者の声「農作物もコロコロしてる」2026-10-29。JA西三河の 農産物マップより）：お米が 畑・温室・農地の そばを 転がると、季節の 作物が 1つ
// ころんと 出て きて、しばらく お米の あとを ころころ ついて くる（止まると ぴょんと はねて 消える）。文字・ポイントは なし・ぶつからない
// 作物は 西尾・西三河の 主な もの と その 季節（愛知県・東海農政局の 資料）：いちご（西三河で 県内 出荷の 約3割・冬〜春）、
// なす（西三河の ハウスの「とげなし美茄子」・10〜6月）、大豆（西尾が 県の 主な 産地・フクユタカを 12月に かりとる）。7〜9月は 出ない
const NAKAMA_FOLLOW = 6000, NAKAMA_CD = 40000;
const nakama = { n: null, next: 0 };
const firstWalk = () => { try { return !(Number(lsGet('nsg_mzgoals', '0')) >= 3); } catch (e) { return false; } };   // はじめてのさんぽ（3ゴールまで）の 間か（nsg_mzgoals は mzGoalsDone と 同じ 鍵。読めなければ これまでどおり 出す）
const otomo = { next: 0, last: '' };   // 町の おとも（otomo.js）：60〜100秒に 1回まで。同じ おともを つづけない
const NAKAMA_MONTHS = { ichigo: [12, 1, 2, 3, 4, 5], nasu: [10, 11, 12, 1, 2, 3, 4, 5, 6], daizu: [12] };
const nakamaKinds = () => { const mo = new Date().getMonth() + 1; return Object.keys(NAKAMA_MONTHS).filter(k => NAKAMA_MONTHS[k].includes(mo)); };
const nakamaKind = () => { const a = nakamaKinds(); return a.length ? a[Math.floor(Math.random() * a.length)] : ''; };   // その 月の 作物から 1つ（なければ ''）
// ころころ 仲間（いちご・なす・大豆）と どんぐりの 絵は Blender で 焼いた シート（tools/blender/korokoro-art.py → nishio-go/art/ev/korokoro.png。32×32 が 横に 4こ）。
// 読めたら その 絵を ころがる 向きに 回して 描く（1点を 画面の 整数倍に）。読めるまでは 手描き（drawNakama・drawDonguri）。
// drawNakama は ほかの 名物（うなぎ・茶わん など）を 小さく 描く ときにも 使うので、Blender の 絵は ついて くる ころころ 仲間（nakamaStep）と どんぐり だけ
const KORO_ART = ['ichigo', 'nasu', 'daizu', 'donguri'], koroArt = { img: null };
function koroReady() { if (!koroArt.img) { koroArt.img = new Image(); koroArt.img.src = 'nishio-go/art/ev/korokoro.png'; } return koroArt.img.complete && koroArt.img.naturalWidth > 0; }
function drawKoroArt(x, y, u, kind, ang) {
  const i = KORO_ART.indexOf(kind);
  if (i < 0 || !koroReady()) return false;
  const k = Math.max(1, Math.round(u / 2)), S = 32 * k, sm = ctx.imageSmoothingEnabled;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.imageSmoothingEnabled = false;
  ctx.drawImage(koroArt.img, i * 32, 0, 32, 32, -S / 2, -S / 2, S, S);
  ctx.imageSmoothingEnabled = sm; ctx.restore();
  return true;
}
function drawNakama(x, y, u, kind, ang, noFace) {   // ang：ころがる 回り（四角の 絵を まるごと 回す）。noFace：目を 描かない（かさ）
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const px = (cx, cy, cw, ch, c) => { ctx.fillStyle = c; ctx.fillRect(cx * u, cy * u, cw * u, ch * u); };
  const draw = parts => { for (const [cx, cy, cw, ch] of parts) px(cx - 1, cy - 1, cw + 2, ch + 2, '#2b1a0c'); for (const [cx, cy, cw, ch, c] of parts) px(cx, cy, cw, ch, c); };
  if (kind === 'ichigo') {   // いちご：赤い からだ・緑の へた・つぶつぶ
    draw([[-3, -2, 6, 3, '#e8384a'], [-2, 1, 4, 1, '#e8384a'], [-1, 2, 2, 1, '#e8384a'], [-2, -3, 4, 1, '#3f9b3c'], [-1, -4, 2, 1, '#3f9b3c']]);
    for (const [cx, cy] of [[-2, -2], [1, -2], [-2, 1], [1, 1]]) px(cx, cy, 1, 1, '#ffe08a');   // 目の となりは あける
  } else if (kind === 'nasu') {   // なす：むらさきの まるい からだ・緑の へた
    draw([[-3, -1, 6, 4, '#5a2a7a'], [-2, 3, 4, 1, '#5a2a7a'], [-2, -2, 4, 1, '#3f9b3c'], [-1, -3, 2, 1, '#3f9b3c']]);
    px(-2, 0, 1, 2, '#9a6ac0');   // てかり
  } else if (kind === 'unagi') {   // うなぎ（一色）：ほそ長い こい青ねずみの からだ・おなかは うすい 黄
    draw([[-4, -1, 8, 3, '#3d4552'], [-3, 2, 6, 1, '#d9c88a'], [2, -2, 2, 1, '#3d4552']]);
  } else if (kind === 'ebisen') {   // えびせんべい（一色）：だいだい色の まるい せんべい・えびの つぶつぶ
    draw([[-3, -2, 6, 4, '#f0a050'], [-2, -3, 4, 1, '#f0a050'], [-2, 2, 4, 1, '#f0a050']]);
    for (const [cx, cy] of [[-2, -2], [2, -2], [-2, 1], [1, 1]]) px(cx, cy, 1, 1, '#d8602c');
  } else if (kind === 'tencha') {   // てん茶の 葉（西尾）：あざやかな 緑の 葉・まん中に こい 緑の すじ
    draw([[-3, -1, 6, 3, '#4e9a3a'], [-2, -2, 4, 1, '#4e9a3a'], [-2, 2, 4, 1, '#4e9a3a'], [-1, -3, 2, 1, '#2f7a2a']]);
    px(-3, 2, 1, 1, '#2f7a2a');
  } else if (kind === 'inaho') {   // 金色の 稲穂（吉良）：こがね色の もみ
    draw([[-2, -2, 4, 4, '#e8b830'], [-3, -1, 6, 2, '#e8b830'], [-1, -3, 2, 1, '#c89a20']]);
    px(-2, -2, 1, 1, '#fff0a0'); px(1, 1, 1, 1, '#b8860b');
  } else if (kind === 'asari') {   // アサリ（海べ）：茶色い すじの ある 貝
    draw([[-3, -1, 6, 3, '#c9a77a'], [-2, -2, 4, 1, '#c9a77a'], [-2, 2, 4, 1, '#c9a77a']]);
    for (const cx of [-3, 2]) px(cx, -1, 1, 3, '#8a6a44');
  } else if (kind === 'chawan') {   // 抹茶わん（西尾）：うすい 茶色の わん・上に あわだつ 抹茶の 緑
    draw([[-3, -1, 6, 3, '#c98a5a'], [-2, 2, 4, 1, '#c98a5a'], [-2, -2, 4, 1, '#7fc04a']]);
    px(-2, 0, 1, 1, '#e8b890');
  } else if (kind === 'chochin') {   // 提灯（一色）：赤い まるい ちょうちん・上下の 黒い ふた
    draw([[-3, -2, 6, 4, '#d8302c'], [-2, -3, 4, 1, '#d8302c'], [-2, 2, 4, 1, '#d8302c'], [-2, -4, 4, 1, '#3a2a1a'], [-2, 3, 4, 1, '#3a2a1a']]);
    px(-3, 0, 6, 1, '#f0b040');
  } else if (kind === 'carnation') {   // カーネーション（幡豆）：ピンクの 花びらと 緑の くき
    draw([[-3, -2, 6, 3, '#f06a9a'], [-2, -3, 4, 1, '#f06a9a'], [-1, 1, 2, 1, '#3f9b3c'], [-1, 2, 2, 1, '#3f9b3c']]);
    px(-1, -1, 2, 1, '#ffd0e0');
  } else if (kind === 'unadon') {   // うな丼（一色）：赤い どんぶり・上に 照りの ある うなぎ
    draw([[-3, 0, 6, 3, '#b03a2a'], [-2, 3, 4, 1, '#b03a2a'], [-3, -2, 6, 2, '#6a3a1a'], [-2, -3, 4, 1, '#6a3a1a']]);
    px(-2, -2, 2, 1, '#a8642a');
  } else if (kind === 'parfait') {   // 抹茶パフェ（西尾）：ガラスの 器・抹茶の 緑と クリームの 白
    draw([[-2, 0, 4, 3, '#e8f4f0'], [-1, 3, 2, 1, '#e8f4f0'], [-3, -2, 6, 2, '#7fc04a'], [-2, -3, 4, 1, '#fff4e0']]);
    px(-2, 1, 4, 1, '#a8d878');
  } else if (kind === 'kakigori') {   // かき氷（西尾）：氷の 山に 抹茶の 緑の みつ
    draw([[-3, -1, 6, 3, '#e8f4f0'], [-2, -2, 4, 1, '#e8f4f0'], [-2, 2, 4, 1, '#9ab8c8']]);
    px(-2, -2, 4, 1, '#7fc04a'); px(-3, -1, 2, 1, '#a8d878');
  } else if (kind === 'chasoba') {   // 茶そば（西尾）：茶色い せいろ・緑の めん
    draw([[-3, 1, 6, 2, '#6a4a2a'], [-3, -1, 6, 2, '#8fbf6a'], [-2, -2, 4, 1, '#8fbf6a']]);
    px(-1, -1, 1, 1, '#4e9a3a');
  } else {   // 大豆：うす黄色の まるい つぶ
    draw([[-2, -2, 4, 4, '#e8d08a'], [-3, -1, 6, 2, '#e8d08a']]);
    px(-1, -1, 1, 1, '#fff4c8'); px(1, 1, 1, 1, '#b89a50');
  }
  if (noFace) { /* かさは 目なし */ } else if (kind !== 'daizu') { const e = kind === 'nasu' || kind === 'unagi' ? '#fff4e0' : '#1a1a1a'; px(-1, 0, 1, 1, e); px(1, 0, 1, 1, e); } else { px(-1, -1, 1, 1, '#1a1a1a'); px(1, -1, 1, 1, '#1a1a1a'); }   // にこっと した 目（なすは 色が こいので 白い 目）
  ctx.restore();
}
// お米つぶの にもつ（nimotsu.js）：着いた 名所の 名物を、転がって いる お米の あたまに のせる（絵は おともと 同じ drawNakama。
// お米が はねると いっしょに ぽよんと 動き、ねむって いる ときは 蝶と ぶつかるので 描かない）
function drawNimotsu(hx, by, u, now, sleepy) {
  const kind = window.nishioGo && window.nishioGo.nimotsu;
  if (!kind || sleepy) return;
  const bob = Math.sin(now / 420) * 0.35 * u;
  drawNakama(Math.round(hx), Math.round(by - 12.5 * u + bob), Math.max(1, Math.round(u * 0.8)), kind, 0);
}
// お米つぶの ゆめ（yume.js）：ねむって いる あいだ、いる 町の 名物を 頭の 左うえの ゆめの 吹き出しに 見る。おきると、見た ゆめを ひと言。
// 町と 月で ねむり はじめに 1つ きめる（前と 同じ ゆめは つづけない）。西尾市の 外では 見ない。ねむり はじめた ときだけ さがす
const yume = { cur: null, last: '', t0: 0, drawn: 0 };   // drawn：描いた 数（テスト用）
function yumeFind() {
  if (!window.NISHIO_YUME || !LU || rp.x === null || worldMode) return null;
  const ll = toLatLng(rp.x, rp.y);
  let near = '';
  for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) near += luAt(ll.lat + a * LU.dLat, ll.lng + b * LU.dLng);   // まわり100mメッシュ9つ
  return window.NISHIO_YUME.pick({ city: here.city, town: here.town, near, month: new Date().getMonth() + 1 }, yume.last);
}
function yumeStep(hx, by, u, now, sleepy) {
  if (sleepy && !yume.cur) {   // ねむり はじめ
    const y = yumeFind();
    if (!y) return;
    yume.cur = y; yume.last = y.id; yume.t0 = now;
    if (G.track) G.track('kome_yume', { id: y.id });
  } else if (!sleepy && yume.cur) {   // おきた：見た ゆめを ひと言
    const y = yume.cur; yume.cur = null;
    if (!mapCovered()) riceSay(y.say, 2600, 'happy');
    return;
  }
  if (!sleepy || !yume.cur) return;
  const k = Math.min(1, (now - yume.t0) / 700), bob = calmMotion ? 0 : Math.sin(now / 900) * 0.5 * u, q = Math.max(1, Math.round(u * 0.8));
  const cx = hx - 15 * u, cy = by - 19 * u + bob;   // 頭の 左うえ（Z は 右うえ）
  ctx.save(); ctx.globalAlpha = k;
  ctx.fillStyle = '#fffdf3'; ctx.strokeStyle = '#2a2420'; ctx.lineWidth = Math.max(1, Math.round(u * 0.5));
  const puff = (x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); };
  puff(hx - 8 * u, by - 12 * u, 0.9 * u); puff(hx - 10.5 * u, by - 14.5 * u, 1.4 * u);   // 頭から ゆめへ つづく 小さな まる
  for (const [dx, dy, r] of [[-3.5, 0, 4.5], [3.5, 0, 4.5], [0, -3, 5], [0, 3, 4.5]]) puff(cx + dx * u, cy + dy * u, r * u);
  for (const [dx, dy, r] of [[-3.5, 0, 4.5], [3.5, 0, 4.5], [0, -3, 5], [0, 3, 4.5]]) { ctx.beginPath(); ctx.arc(cx + dx * u, cy + dy * u, r * u - ctx.lineWidth, 0, Math.PI * 2); ctx.fill(); }   // ふちの 内がわを ぬりつぶして 1つの くもに
  ctx.restore();
  ctx.save(); ctx.globalAlpha = k;
  drawNakama(Math.round(cx), Math.round(cy), q, yume.cur.id, 0);
  ctx.restore();
  yume.drawn++; dirty = true;
}
// お米つぶの ねどこ（nedoko.js）：ねむって いる あいだ、いる 町と 月に 合った 名物が お米の 下に ならんで ねどこに なる。しき おわると お米が ひと言。おきると 消える。
// ねむり はじめに 1つ きめる（前と 同じ ものは つづけない）。西尾市の 外・ゲームボーイの4色では 出さない。お米の うしろ（下）に 描く
const nedoko = { cur: null, last: '', t0: 0, said: false, drawn: 0 };   // drawn：描いた 数（テスト用）
function nedokoStep(hx, by, u, now, sleepy) {
  const n = nedoko;
  if (!sleepy || !window.NISHIO_NEDOKO || gbOn || worldMode || driving || rp.x === null) { n.cur = null; n.said = false; return; }
  if (!n.cur) {   // ねむり はじめ
    const c = kasaFind(), d = c ? window.NISHIO_NEDOKO.pick(Object.assign(c, { month: new Date().getMonth() + 1 }), n.last) : null;
    if (!d) return;
    n.cur = d; n.last = d.id; n.t0 = now; n.said = false;
    if (G.track) G.track('kome_nedoko', { id: d.id });
  }
  const age = now - n.t0, k = Math.min(1, age / window.NISHIO_NEDOKO.SETTLE);
  if (!n.said && k >= 1 && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(n.cur.say, 2600, 'happy'); n.said = true; }
  const q = Math.max(1, Math.round(u * 0.8)), bob = calmMotion ? 0 : Math.sin(now / 900) * 0.3 * u;
  ctx.globalAlpha = k;
  [[-15, 0], [-6, 1], [6, 1], [15, 0]].forEach(([dx, dy]) => drawNakama(Math.round(hx + dx * u), Math.round(by + (10.5 + dy) * u + bob), q, n.cur.id, 0, true));   // 4つ ならべて ふとんに（目は 描かない）
  ctx.globalAlpha = 1;
  n.drawn++; dirty = true;
}
// お米つぶの ゆあみ（yuami.js）：吉良で 止まって じっと すると、お米の まわりに 湯が わいて 吉良温泉に つかる（湯けむりが のぼる）。海べなら 波と うきわで 吉良ワイキキビーチ。
// つかった とき お米が ひと言。動くか ねむりだすと 消える。西尾市の 吉良の 中だけ・ゲームボーイの4色では 出さない。お米の うしろに 描く
const yuami = { cur: null, t0: 0, still0: 0, said: false, chk: 0, drawn: 0 };   // drawn：描いた 数（テスト用）
function yuamiStep(hx, by, u, now) {
  const y = yuami, still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (!window.NISHIO_YUAMI || !still || gbOn || rp.x === null || roll.idle > 12 || tsutsumi.cur || tsutsumi.done) { y.cur = null; y.said = false; y.chk = 0; return; }
  if (!y.cur) {
    if (roll.idle < window.NISHIO_YUAMI.STILL || now < y.chk) return;
    y.chk = now + 2000;   // 2秒に 1回 町を しらべる
    const c = kasaFind(), d = c ? window.NISHIO_YUAMI.pick(c) : null;
    if (!d) return;
    y.cur = d; y.t0 = now; y.said = false;
    if (G.track) G.track('kome_yuami', { id: d.id });
  }
  const age = now - y.t0, k = Math.min(1, age / window.NISHIO_YUAMI.SETTLE);
  if (!y.said && k >= 1 && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(y.cur.say, 2600, 'happy'); y.said = true; }
  if (k >= 1) roll.happyT = Math.max(roll.happyT, 0.3);   // つかって いる あいだは にこにこ顔
  const q = Math.max(1, Math.round(u * 0.8)), px = (cx, cy, cw, ch, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(hx + cx * u), Math.round(by + cy * u), Math.max(1, Math.round(cw * u)), Math.max(1, Math.round(ch * u))); };
  const t = calmMotion ? 0 : now / 1000;
  ctx.globalAlpha = k;
  if (y.cur.id === 'onsen') {   // 湯：岩の ふちに 白っぽい 湯。湯けむりが ゆらゆら のぼる
    px(-17, 5, 34, 9, '#6b5a4a'); px(-16, 6, 32, 7, '#8fd3e0'); px(-14, 7, 6, 1, '#d8f4f8'); px(5, 9, 8, 1, '#d8f4f8');
    for (let i = 0; i < 3; i++) {
      const ph = (t * 0.5 + i / 3) % 1;
      ctx.globalAlpha = k * (1 - ph) * 0.7;
      px(-10 + i * 10 + Math.sin(t * 2 + i * 2) * 1.5, -13 - ph * 12, 4, 2.5, '#ffffff');
    }
  } else {   // ビーチ：波の しま・うきわ（赤と 白）
    px(-18, 8, 36, 6, '#4aa8d8'); px(-18, 8, 36, 1, '#bfe8f6');
    const w = Math.sin(t * 2) * 1.5;
    px(-15 + w, 10, 6, 1, '#bfe8f6'); px(7 - w, 12, 6, 1, '#bfe8f6');
    px(-17, 6, 4, 4, '#e8384a'); px(13, 6, 4, 4, '#e8384a'); px(-13, 7, 26, 3, '#fff7e6'); px(-5, 7, 4, 3, '#e8384a'); px(5, 7, 4, 3, '#e8384a');
  }
  ctx.globalAlpha = 1;
  y.drawn++; dirty = true;
}
// お米つぶの ほりだし（horidashi.js）：一色・幡豆の 海べで 止まって じっと すると、お米が 砂を ほり（砂が とぶ）、干潟の 貝を ほり当てる。貝が 砂から 顔を 出し、お米が ひと言。
// 7秒ごとに つぎの 貝。動くか ねむりだすと 消える。西尾市の 中だけ・ゲームボーイの4色では 出さない・ゆあみ〈吉良〉が 出ている ときは 出さない。お米の うしろに 描く
const horidashi = { cur: null, last: '', t0: 0, chk: 0, said: false, drawn: 0 };   // drawn：描いた 数（テスト用）
function horidashiStep(hx, by, u, now) {
  const h = horidashi, still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (!window.NISHIO_HORIDASHI || !still || gbOn || rp.x === null || roll.idle > 12 || yuami.cur || shimatabi.cur || tombolo.cur || tsutsumi.cur || tsutsumi.done) { h.cur = null; h.said = false; h.chk = 0; return; }
  const H = window.NISHIO_HORIDASHI;
  if (!h.cur || now - h.t0 >= H.CYCLE) {
    if (!h.cur && (roll.idle < H.STILL || now < h.chk)) return;
    h.chk = now + 2000;   // 2秒に 1回 町を しらべる
    const c = kasaFind(), d = c ? H.pick(c, h.last) : null;
    if (!d) { h.cur = null; return; }
    h.cur = d; h.last = d.id; h.t0 = now; h.said = false;
    if (G.track) G.track('kome_horidashi', { id: d.id });
  }
  const age = now - h.t0, dig = Math.min(1, age / H.DIG), t = calmMotion ? 0 : now / 1000;
  const px = (cx, cy, cw, ch, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(hx + cx * u), Math.round(by + cy * u), Math.max(1, Math.round(cw * u)), Math.max(1, Math.round(ch * u))); };
  px(-18, 11, 36, 4, '#e8cf94'); px(-16, 12, 8, 1, '#c9ad70'); px(4, 13, 10, 1, '#c9ad70');   // 干潟の 砂
  if (dig < 1) {   // ほっている：砂が ぱっぱっと とぶ
    for (let i = 0; i < 6; i++) {
      const ph = (t * 2.2 + i / 6) % 1, sd = i % 2 ? 1 : -1;
      ctx.globalAlpha = 1 - ph;
      px(sd * (10 + ph * 8) - 1, 10 - Math.sin(ph * Math.PI) * 9, 2.5, 2.5, i % 3 ? '#e8cf94' : '#c9ad70');
    }
    ctx.globalAlpha = 1;
    px(-11, 10, 5, 2, '#c9ad70'); px(7, 10, 5, 2, '#c9ad70');   // ほった あとの もりあがり
  } else {   // ほり当てた：貝が 砂から ぴょこっと 顔を 出す
    if (!h.said && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(h.cur.say, 2600, 'happy'); h.said = true; }
    roll.happyT = Math.max(roll.happyT, 0.3);   // にこにこ顔
    const up = Math.min(1, (age - H.DIG) / 400), s = Math.round(u * 1.2 * 16), bob = calmMotion ? 0 : Math.sin(t * 5) * 0.8;
    px(8, 11, 14, 3, '#e8cf94');
    ctx.drawImage(critterSprites[h.cur.id], Math.round(hx + 7 * u), Math.round(by + (-2 - bob - (1 - up) * -8) * u), s, s);
    px(7, 12, 16, 3, '#e8cf94');   // 砂から 半分 出て いる ように 手前を 砂で かくす
  }
  h.drawn++; dirty = true;
}
// お米つぶの つつみづくり（tsutsumi.js）：西尾市の 吉良の 田んぼで 止まって じっと すると、お米の うしろで 領民に まじって 土を はこび、堤が 少しずつ 高く なる。
// 「長さ180m・高さ4m」の 黄金堤が できたら、田の 稲穂が 金色に かわる。そのつど お米が ひと言。動くか ねむりだすと 消える。ひと通り おわったら 動くまで くりかえさない
// 吉良の 田んぼの 中だけ・ゲームボーイの4色では 出さない。お米の うしろに 描く（ゆあみ・ほりだしより 先に 出る）
const tsutsumi = { cur: null, t0: 0, chk: 0, n: 0, done: false, drawn: 0 };   // n：言った ひと言の 数。drawn：描いた 数（テスト用）
function tsutsumiStep(hx, by, u, now) {
  const m = tsutsumi, still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (!window.NISHIO_TSUTSUMI || !still || gbOn || rp.x === null || roll.idle > 12) { m.cur = null; m.n = 0; m.done = false; m.chk = 0; return; }
  const T = window.NISHIO_TSUTSUMI;
  if (!m.cur) {
    if (m.done || roll.idle < T.STILL || now < m.chk) return;
    m.chk = now + 2000;   // 2秒に 1回 場所を しらべる
    const f = kasaFind(), d = f ? T.pick(f) : null;
    if (!d) return;
    m.cur = d; m.t0 = now; m.n = 0;
    if (G.track) G.track('kome_tsutsumi', { id: d.id });
  }
  const age = now - m.t0, t = calmMotion ? 0 : now / 1000;
  const k = Math.min(1, age / T.BUILD), g = Math.max(0, Math.min(1, (age - T.BUILD) / T.GOLD));
  const px = (cx, cy, cw, ch, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(hx + cx * u), Math.round(by + cy * u), Math.max(1, Math.round(cw * u)), Math.max(1, Math.round(ch * u))); };
  ctx.globalAlpha = Math.min(1, age / 400);
  for (let i = 0; i < 13; i++) {   // 田の 稲穂：はじめは 緑、できあがると 金色に かわり ゆらゆら
    const sw = Math.sin(t * 2 + i) * 0.8 * g, x = -26 + i * 4;
    px(x, 11, 0.8, 5, '#7fae45'); px(x + sw, 9.5, 1.6, 2.5, g > 0.5 ? '#e8b923' : '#9dc94f');
  }
  const h = 14 * k;   // 堤：土の 色の 台に 草の 帽子。上へ 少しずつ のびる
  px(-24, 15 - h, 48, h, '#8a6a43'); px(-24, 15 - h, 48, Math.min(1.5, h), g > 0.5 ? '#d9b44a' : '#6fa04a');
  if (age < T.BUILD) {   // 領民：土を かついで 堤に むかって ならぶ
    for (let i = 0; i < 3; i++) {
      const x = -22 + i * 18 + (calmMotion ? 0 : Math.sin(t * 3 + i * 2) * 1.5), y = 13 - h + Math.abs(Math.sin(t * 6 + i)) * (calmMotion ? 0 : 0.8);
      px(x, y - 5, 2, 2, '#e6c9a0'); px(x, y - 3, 2, 3, '#5b6f8a'); px(x + 2, y - 4, 2.5, 2, '#a07a4c');
    }
  }
  ctx.globalAlpha = 1;
  roll.happyT = Math.max(roll.happyT, 0.3);   // にこにこ顔
  const at = [600, T.BUILD + 200, T.BUILD + T.GOLD], say = [m.cur.say, m.cur.done, m.cur.gold];
  if (m.n < 3 && age >= at[m.n] && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(say[m.n], 2800, 'happy'); m.n++; }
  if (m.n >= 3 && age > T.BUILD + T.GOLD + T.HOLD) { m.cur = null; m.done = true; return; }   // ひと通り おわり：動くまで くりかえさない
  m.drawn++; dirty = true;
}
// お米つぶの しまたび（shimatabi.js）：西尾市の 佐久島で 止まって じっと すると、お米の うしろが 島の ひとこまに なる。アート作品の 台座・黒壁の 集落・一色港からの 高速船が 7秒ごとに かわり、かわるたび お米が ひと言。
// 動くか ねむりだすと 消える。前と 同じ 場面は つづけない・西尾市の 佐久島の 中だけ・ゲームボーイの4色では 出さない。お米の うしろに 描く（ほりだし・ゆあみより 先に 出る）
const shimatabi = { cur: null, last: '', t0: 0, chk: 0, said: false, drawn: 0 };   // drawn：描いた 数（テスト用）
function shimatabiStep(hx, by, u, now) {
  const m = shimatabi, still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (!window.NISHIO_SHIMATABI || !still || gbOn || rp.x === null || roll.idle > 12) { m.cur = null; m.said = false; m.chk = 0; return; }
  const S = window.NISHIO_SHIMATABI;
  if (!m.cur || now - m.t0 >= S.CYCLE) {
    if (!m.cur && (roll.idle < S.STILL || now < m.chk)) return;
    m.chk = now + 2000;   // 2秒に 1回 町を しらべる
    const c = kasaFind(), d = c ? S.pick(c, m.last) : null;
    if (!d) { m.cur = null; return; }
    m.cur = d; m.last = d.id; m.t0 = now; m.said = false;
    if (G.track) G.track('kome_shimatabi', { id: d.id });
  }
  const age = now - m.t0, t = calmMotion ? 0 : now / 1000;
  const px = (cx, cy, cw, ch, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(hx + cx * u), Math.round(by + cy * u), Math.max(1, Math.round(cw * u)), Math.max(1, Math.round(ch * u))); };
  ctx.globalAlpha = Math.min(1, age / 500);
  if (m.cur.id === 'art') {   // 作品の 台座：石の 台に 名札。まわりに 赤い ポールと ロープ
    px(-14, 11, 28, 4, '#b8b2a4'); px(-14, 11, 28, 1, '#d8d3c6'); px(-14, 14, 28, 1, '#8c8678'); px(-4, 12.5, 8, 1.5, '#4a4a4a');
    px(-18, 8, 2, 7, '#c0392b'); px(16, 8, 2, 7, '#c0392b'); px(-16, 9, 4, 1, '#e6d3a3'); px(12, 9, 4, 1, '#e6d3a3');
  } else if (m.cur.id === 'kurokabe') {   // 黒壁：黒い 板壁に 銀ねずの 瓦の ひさし
    px(-22, -8, 44, 23, '#2b2f36'); for (let i = 0; i < 11; i++) px(-22 + i * 4, -6, 0.6, 21, '#1d2026');
    px(-24, -11, 48, 3, '#7a7f86'); px(-24, -8, 48, 1, '#5b5f66'); px(12, -2, 7, 6, '#161a1f'); px(13, -1, 5, 4, '#e0c070');
  } else {   // 高速船：海の 帯を 白い 船が ゆっくり 横ぎる
    px(-24, 12, 48, 3, '#4a8fc2'); px(-24, 12, 48, 1, '#7db5dc');
    for (let i = 0; i < 4; i++) px(-20 + i * 12 + Math.sin(t * 2 + i) * 2, 13.5, 4, 0.8, '#e8f3fb');
    const sx = calmMotion ? -6 : -22 + ((age / 7000) % 1) * 34;
    px(sx, 8, 14, 3, '#f4f4f4'); px(sx, 11, 14, 1.5, '#2f6fb0'); px(sx + 4, 5, 6, 3, '#f4f4f4'); px(sx + 5, 6, 4, 1, '#222');
  }
  ctx.globalAlpha = 1;
  roll.happyT = Math.max(roll.happyT, 0.3);   // にこにこ顔
  if (!m.said && age > 600 && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(m.cur.say, 2800, 'happy'); m.said = true; }
  m.drawn++; dirty = true;
}
// お米つぶの ちょうちんよる（chochinyoru.js）：夜に 西尾市の 一色の 町なかで 止まって じっと すると、お米の うしろに 提灯の あかりが ともる。大提灯の あかり・提灯の れつ・大提灯を 見あげる が 7秒ごとに かわり、かわるたび お米が ひと言。
// 動くか ねむりだすと 消える。前と 同じ 場面は つづけない・夜の 一色の 町なか（佐久島の 外・まわりに 海が ない 所）の 中だけ・ゲームボーイの4色では 出さない。いっしきさんぽ・めぐりの 輪に 先んじる。お米の うしろに 描く
const chochinyoru = { cur: null, last: '', t0: 0, chk: 0, said: false, drawn: 0 };   // drawn：描いた 数（テスト用）
function chochinyoruStep(hx, by, u, now) {
  const m = chochinyoru, still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (!window.NISHIO_CHOCHINYORU || !still || gbOn || rp.x === null || roll.idle > 12 || !nightOn || nightLevel() < 1) { m.cur = null; m.said = false; m.chk = 0; return; }
  const S = window.NISHIO_CHOCHINYORU;
  if (!m.cur || now - m.t0 >= S.CYCLE) {
    if (!m.cur && (roll.idle < S.STILL || now < m.chk)) return;
    m.chk = now + 2000;   // 2秒に 1回 町を しらべる
    const c = kasaFind(), d = c ? S.pick(Object.assign(c, { night: true }), m.last) : null;
    if (!d) { m.cur = null; return; }
    m.cur = d; m.last = d.id; m.t0 = now; m.said = false;
    if (G.track) G.track('kome_chochinyoru', { id: d.id });
  }
  const age = now - m.t0, t = calmMotion ? 0 : now / 1000, id = m.cur.id, fade = Math.min(1, age / 500);
  const px = (cx, cy, cw, ch, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(hx + cx * u), Math.round(by + cy * u), Math.max(1, Math.round(cw * u)), Math.max(1, Math.round(ch * u))); };
  const glow = (cx, cy, r, al) => { for (let k = 3; k >= 1; k--) { ctx.globalAlpha = fade * al * (4 - k) / 3 * 0.5; px(cx - r * k / 3, cy - r * k / 3, r * 2 * k / 3, r * 2 * k / 3, '#ffb040'); } ctx.globalAlpha = fade; };
  const lantern = (cx, cy, w, h) => {   // 赤い 丸い 提灯：上下の 黒い ふた・まんなかの 金の すじ
    px(cx - w / 2, cy, w, h, '#d8302c'); px(cx - w / 2 + 1, cy - 1, w - 2, 1, '#d8302c'); px(cx - w / 2 + 1, cy + h, w - 2, 1, '#d8302c');
    px(cx - w / 4, cy - 2, w / 2, 1.5, '#3a2a1a'); px(cx - w / 4, cy + h + 0.5, w / 2, 1.5, '#3a2a1a');
    px(cx - w / 2, cy + h / 2, w, 1, '#f0b040'); px(cx - w / 2 + 1, cy + 1, 1, h - 2, '#ff7a60');
  };
  ctx.globalAlpha = fade;
  const pulse = calmMotion ? 1 : 0.85 + Math.sin(t * 3) * 0.15;
  if (id === 'tomoru') {   // 大提灯の あかり：お米の よこ上に 大きな 提灯が ぽうっと ともる
    glow(14, -12, 14 * pulse, 0.8); lantern(14, -18, 14, 14);
  } else if (id === 'narabu') {   // 提灯の れつ：ひもに 5つ ならんで ゆらゆら
    px(-22, -16, 44, 1, '#3a2a1a');
    for (let i = 0; i < 5; i++) { const sw = calmMotion ? 0 : Math.sin(t * 2 + i * 0.9) * 1.5; glow(-18 + i * 9 + sw, -10, 5 * pulse, 0.8); lantern(-18 + i * 9 + sw, -14, 6, 7); }
  } else {   // 大提灯を 見あげる：お米の 真上に 大きく どーんと
    glow(0, -28, 20 * pulse, 0.7); lantern(0, -38, 22, 22);
  }
  ctx.globalAlpha = 1;
  roll.happyT = Math.max(roll.happyT, 0.3);   // にこにこ顔
  if (!m.said && age > 600 && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(m.cur.say, 2800, 'happy'); m.said = true; }
  m.drawn++; dirty = true;
}
// お米つぶの かわべさんぽ（kawabe.js）：西尾市の 川・池・用水の そば（海べでは ない 所）で 止まって じっと すると、お米の うしろが 水べの ひとこまに なる。矢作川が 三河湾へ・メダカ・アカザと イチモンジタナゴ・ミサゴ・ニホンイシガメが 7秒ごとに かわり、かわるたび お米が ひと言。
// 動くか ねむりだすと 消える。前と 同じ 場面は つづけない・西尾市の 水べの 中だけ・ゲームボーイの4色では 出さない。ほかの 場所・町の 場面が 出て いる 間は 譲り、ちゃせきには 先んじる。お米の うしろに 描く
const kawabe = { cur: null, last: '', t0: 0, chk: 0, said: false, drawn: 0 };   // drawn：描いた 数（テスト用）
function kawabeStep(hx, by, u, now) {
  const m = kawabe, still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (!window.NISHIO_KAWABE || !still || gbOn || rp.x === null || roll.idle > 12 || tsutsumi.cur || chochinyoru.cur || isshiki.cur || shimatabi.cur || yuami.cur || horidashi.cur || hazusanpo.cur || tombolo.cur || jokamachi.cur || mangekyo.cur || chatsumi.cur) { m.cur = null; m.said = false; m.chk = 0; return; }
  const S = window.NISHIO_KAWABE;
  if (!m.cur || now - m.t0 >= S.CYCLE) {
    if (!m.cur && (roll.idle < S.STILL || now < m.chk)) return;
    m.chk = now + 2000;   // 2秒に 1回 場所を しらべる
    const c = kasaFind(), d = c ? S.pick(c, m.last) : null;
    if (!d) { m.cur = null; return; }
    m.cur = d; m.last = d.id; m.t0 = now; m.said = false;
    if (G.track) G.track('kome_kawabe', { id: d.id });
  }
  const age = now - m.t0, t = calmMotion ? 0 : now / 1000, id = m.cur.id, fade = Math.min(1, age / 500);
  const px = (cx, cy, cw, ch, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(hx + cx * u), Math.round(by + cy * u), Math.max(1, Math.round(cw * u)), Math.max(1, Math.round(ch * u))); };
  const spr = (k, cx, cy, sc) => { if (critterSprites[k]) ctx.drawImage(critterSprites[k], Math.round(hx + cx * u), Math.round(by + cy * u), Math.round(u * sc * 16), Math.round(u * sc * 16)); };
  const water = (y, h) => { px(-20, y, 40, h, '#4a8fc4'); px(-20, y, 40, 1, '#8cc4e8'); for (let i = 0; i < 3; i++) { const sh = calmMotion ? 0 : Math.sin(t * 2 + i * 2) * 2; px(-14 + i * 12 + sh, y + 2, 5, 1, '#a8d4ee'); } };
  ctx.globalAlpha = fade;
  if (id === 'yahagi') {   // 矢作川が 三河湾へ：細い 川が 右へ ひろがって 海に 注ぐ
    px(-20, 4, 22, 5, '#4a8fc4'); px(-20, 4, 22, 1, '#8cc4e8'); px(-2, 2, 14, 9, '#3f84bc'); px(10, -2, 12, 17, '#2f6ea8');
    for (let i = 0; i < 3; i++) { const sh = calmMotion ? 0 : ((t * 6 + i * 8) % 24); px(-20 + sh, 6, 3, 1, '#d6ecf8'); }
    px(-20, 9, 22, 2, '#b99c5e'); px(-20, 2, 22, 2, '#7ba04a');
  } else if (id === 'medaka') {   // メダカ：水の 中を すいすい
    water(4, 12); const sw = calmMotion ? 0 : Math.sin(t * 1.6) * 6;
    spr('medaka', -10 + sw, 2, 1); spr('medaka', 6 - sw, 6, 0.8);
  } else if (id === 'uo') {   // アカザと イチモンジタナゴ：川の 底と なかほど
    water(2, 14); px(-20, 14, 40, 2, '#7a6a4a'); const sw = calmMotion ? 0 : Math.sin(t * 1.4) * 5;
    spr('akaza', -14 + sw, 2, 1); spr('sakana', 4 - sw, -2, 0.9);
  } else if (id === 'misago') {   // ミサゴ：空から 水面を 見おろす
    water(8, 8); const fly = calmMotion ? 0 : Math.sin(t * 1.2) * 8;
    spr('misago', -6 + fly, -16, 1.3);
  } else {   // ニホンイシガメ：田んぼの あぜで ひなたぼっこ
    water(8, 8); px(-12, 4, 24, 5, '#b99c5e'); px(-12, 4, 24, 1, '#7ba04a');
    for (let i = 0; i < 5; i++) px(-10 + i * 5, 1 + (i % 2), 1.5, 3, '#e0c030');   // 稲穂
    spr('ishigame', -7, -6, 1.1);
  }
  ctx.globalAlpha = 1;
  roll.happyT = Math.max(roll.happyT, 0.3);   // にこにこ顔
  if (!m.said && age > 600 && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(m.cur.say, 2800, 'happy'); m.said = true; }
  m.drawn++; dirty = true;
}
// お米つぶの いっしきさんぽ（isshiki.js）：西尾市の 一色の 町なかで 止まって じっと すると、お米の うしろが 一色の ひとこまに なる。えびせんべい焼き・うなぎ約2割・養鰻・さかな広場が 7秒ごとに かわり、かわるたび お米が ひと言。
// 動くか ねむりだすと 消える。前と 同じ 場面は つづけない・西尾市の 一色の 町なか（佐久島の 外・まわりに 海が ない 所）の 中だけ・ゲームボーイの4色では 出さない。お米の うしろに 描く
const isshiki = { cur: null, last: '', t0: 0, chk: 0, said: false, drawn: 0 };   // drawn：描いた 数（テスト用）
function isshikiStep(hx, by, u, now) {
  const m = isshiki, still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (!window.NISHIO_ISSHIKI || !still || gbOn || rp.x === null || roll.idle > 12 || chochinyoru.cur) { m.cur = null; m.said = false; m.chk = 0; return; }
  const S = window.NISHIO_ISSHIKI;
  if (!m.cur || now - m.t0 >= S.CYCLE) {
    if (!m.cur && (roll.idle < S.STILL || now < m.chk)) return;
    m.chk = now + 2000;   // 2秒に 1回 町を しらべる
    const c = kasaFind(), d = c ? S.pick(c, m.last) : null;
    if (!d) { m.cur = null; return; }
    m.cur = d; m.last = d.id; m.t0 = now; m.said = false;
    if (G.track) G.track('kome_isshiki', { id: d.id });
  }
  const age = now - m.t0, t = calmMotion ? 0 : now / 1000;
  const px = (cx, cy, cw, ch, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(hx + cx * u), Math.round(by + cy * u), Math.max(1, Math.round(cw * u)), Math.max(1, Math.round(ch * u))); };
  ctx.globalAlpha = Math.min(1, age / 500);
  if (m.cur.id === 'ebisen') {   // えびせんべい焼き：鉄の 台の 上で せんべいが じゅうじゅう。けむりが ゆらゆら
    px(-16, 11, 32, 3, '#4a4a4e'); px(-16, 11, 32, 1, '#76767c'); px(-14, 14, 3, 1.5, '#2e2e32'); px(11, 14, 3, 1.5, '#2e2e32');
    for (let i = 0; i < 3; i++) { const fl = !calmMotion && Math.sin(t * 3 + i) > 0.6; drawNakama(Math.round(hx + (-9 + i * 9) * u), Math.round(by + (9 - (fl ? 2 : 0)) * u), Math.max(1, Math.round(u * 0.8)), 'ebisen', 0, true); }
    for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i / 3) % 1; ctx.globalAlpha = Math.min(1, age / 500) * 0.5 * (1 - ph); px(-10 + i * 9 + Math.sin(ph * 6 + i) * 2, 6 - ph * 8, 2, 2, '#eeeeee'); }
  } else if (m.cur.id === 'unagi2') {   // 約2割：10この まるの うち 2つが うなぎ（のこりは 色を うすく）
    for (let i = 0; i < 10; i++) {
      const gx = -18 + (i % 5) * 8, gy = 6 + Math.floor(i / 5) * 6;
      if (i < 2) drawNakama(Math.round(hx + (gx + 3) * u), Math.round(by + (gy + 2) * u), Math.max(1, Math.round(u * 0.8)), 'unagi', 0, true);
      else { ctx.globalAlpha = Math.min(1, age / 500) * 0.45; px(gx, gy, 5, 4, '#9fb0c0'); ctx.globalAlpha = Math.min(1, age / 500); }
    }
  } else if (m.cur.id === 'yoman') {   // 養鰻：池に うなぎが くねくね。たて札
    px(-20, 10, 40, 5, '#3e86a8'); px(-20, 10, 40, 1, '#8cc8de'); px(-20, 15, 40, 1, '#2b5f78');
    const w = calmMotion ? 0 : Math.sin(t * 2) * 6;
    drawNakama(Math.round(hx + (-4 + w) * u), Math.round(by + 12.5 * u), Math.max(1, Math.round(u * 0.8)), 'unagi', 0, true);
    px(14, 3, 1, 8, '#7a4a22'); px(11, 1, 7, 4, '#e6d3a3'); px(12, 2, 5, 1, '#7a4422'); px(12, 3.5, 3, 1, '#7a4422');
  } else {   // さかな広場：木の 台に 魚が ならぶ。のぼり
    px(-18, 11, 36, 4, '#a9763f'); px(-18, 11, 36, 1, '#c9955a'); px(-18, 14, 36, 1, '#7a4f26');
    for (let i = 0; i < 4; i++) { const fx = -14 + i * 8; px(fx, 8.5, 6, 2.5, i % 2 ? '#e8e8ee' : '#9fc0d8'); px(fx + 5.5, 9, 2, 1.5, i % 2 ? '#e8e8ee' : '#9fc0d8'); px(fx + 1, 9, 1, 1, '#2a2a30'); }
    px(17, -2, 1, 13, '#7a4a22'); px(18, -2, 5, 7, '#d8302c'); px(19, 0, 3, 1, '#fff7e6');
  }
  ctx.globalAlpha = 1;
  roll.happyT = Math.max(roll.happyT, 0.3);   // にこにこ顔
  if (!m.said && age > 600 && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(m.cur.say, 2800, 'happy'); m.said = true; }
  m.drawn++; dirty = true;
}
// お米つぶの はずさんぽ（hazusanpo.js）：西尾市の 幡豆の 町なか（海べでは ない 所）で 止まって じっと すると、お米の うしろが 幡豆の ひとこまに なる。三ヶ根山の 山並み・スカイライン・カーネーション・あじさいと ひまわり畑が 7秒ごとに かわり、かわるたび お米が ひと言。
// 動くか ねむりだすと 消える。前と 同じ 場面は つづけない・西尾市の 幡豆の 中だけ・ゲームボーイの4色では 出さない。海べは ほりだしが 先。お米の うしろに 描く
const hazusanpo = { cur: null, last: '', t0: 0, chk: 0, said: false, drawn: 0 };   // drawn：描いた 数（テスト用）
function hazusanpoStep(hx, by, u, now) {
  const m = hazusanpo, still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (!window.NISHIO_HAZUSANPO || !still || gbOn || rp.x === null || roll.idle > 12 || tombolo.cur) { m.cur = null; m.said = false; m.chk = 0; return; }
  const S = window.NISHIO_HAZUSANPO;
  if (!m.cur || now - m.t0 >= S.CYCLE) {
    if (!m.cur && (roll.idle < S.STILL || now < m.chk)) return;
    m.chk = now + 2000;   // 2秒に 1回 町を しらべる
    const c = kasaFind(), d = c ? S.pick(c, m.last) : null;
    if (!d) { m.cur = null; return; }
    m.cur = d; m.last = d.id; m.t0 = now; m.said = false;
    if (G.track) G.track('kome_hazusanpo', { id: d.id });
  }
  const age = now - m.t0, t = calmMotion ? 0 : now / 1000, id = m.cur.id;
  const px = (cx, cy, cw, ch, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(hx + cx * u), Math.round(by + cy * u), Math.max(1, Math.round(cw * u)), Math.max(1, Math.round(ch * u))); };
  const fade = Math.min(1, age / 500);
  ctx.globalAlpha = fade;
  if (id === 'yamanami') {   // 三ヶ根山の 山並み：段々の 山が 3つ かさなる
    px(-20, 14, 40, 1, '#4a6a3a'); px(-20, 11, 14, 3, '#7aa06a'); px(-17, 8, 8, 3, '#7aa06a'); px(-15, 6, 4, 2, '#7aa06a');
    px(-6, 10, 26, 4, '#5a8a4c'); px(0, 7, 14, 3, '#5a8a4c'); px(4, 4, 6, 3, '#5a8a4c'); px(6, 2, 2, 2, '#5a8a4c');
    px(8, 11, 12, 3, '#3e6e3a'); px(11, 9, 6, 2, '#3e6e3a');
  } else if (id === 'skyline') {   // スカイライン：山を ジグザグに のぼる 道と 小さな 車
    px(-18, 14, 36, 1, '#4a6a3a'); px(-14, 10, 28, 4, '#5a8a4c'); px(-9, 6, 18, 4, '#5a8a4c'); px(-4, 2, 8, 4, '#5a8a4c');
    px(-12, 12, 24, 1, '#d8d4c8'); px(-8, 9, 16, 1, '#d8d4c8'); px(-3, 5, 8, 1, '#d8d4c8'); px(6, 9, 2, 3, '#d8d4c8'); px(-9, 6, 2, 3, '#d8d4c8');
    const ph = calmMotion ? 0.4 : (t * 0.25) % 1;
    px(-10 + ph * 20, 10.5, 3, 1.5, '#d8302c'); px(-9.5 + ph * 20, 10, 1.5, 0.8, '#fff7e6');
  } else if (id === 'carnation') {   // カーネーション：くきを のばした ピンクの 花が ならぶ
    px(-18, 14, 36, 1, '#6e5a3a');
    for (let i = 0; i < 5; i++) {
      const fx = -15 + i * 7, sw = calmMotion ? 0 : Math.sin(t * 1.5 + i) * 0.6, top = 5 + (i % 2) * 2;
      px(fx + 1, top + 2, 1, 12 - (top - 5), '#3e8a3c'); px(fx - 1 + sw, top, 5, 3, i % 2 ? '#f08ab0' : '#e85a8a'); px(fx + sw, top - 1, 3, 1, '#f8c0d4'); px(fx + 1 + sw, top + 1, 1, 1, '#fff0f4');
    }
  } else {   // あじさいと ひまわり畑：左に あじさい、右に ひまわり
    px(-18, 14, 36, 1, '#6e5a3a');
    px(-17, 8, 8, 6, '#6a86d8'); px(-15, 6, 6, 3, '#8aa0e8'); px(-19, 10, 4, 4, '#a07ad8'); px(-12, 11, 5, 3, '#a07ad8'); px(-16, 9, 1, 1, '#c8d4f8'); px(-12, 9, 1, 1, '#c8d4f8');
    for (let i = 0; i < 2; i++) {
      const fx = 4 + i * 9, sw = calmMotion ? 0 : Math.sin(t * 1.2 + i * 2) * 0.6, top = 3 + i * 2;
      px(fx + 2, top + 3, 1, 14 - top - 3, '#3e8a3c'); px(fx + sw, top, 5, 5, '#f2c230'); px(fx + 1 + sw, top + 1, 3, 3, '#6a4220'); px(fx - 1 + sw, top + 2, 1, 1, '#f2c230'); px(fx + 5 + sw, top + 2, 1, 1, '#f2c230');
    }
  }
  ctx.globalAlpha = 1;
  roll.happyT = Math.max(roll.happyT, 0.3);   // にこにこ顔
  if (!m.said && age > 600 && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(m.cur.say, 2800, 'happy'); m.said = true; }
  m.drawn++; dirty = true;
}
// お米つぶの じょうかまちさんぽ（jokamachi.js）：西尾城の あと（西尾市歴史公園・旧近衛邸・尚古荘）の そばで 止まって じっと すると、お米の うしろが 城下町の ひとこまに なる。丑寅櫓・鍮石門・西条城・6万石・旧近衛邸の 抹茶・尚古荘・祇園祭・三河の小京都が 7秒ごとに かわり、かわるたび お米が ひと言。
// 動くか ねむりだすと 消える。前と 同じ 場面は つづけない・西尾市の 西尾城の あとの そばの 中だけ・ゲームボーイの4色では 出さない。ちゃせきより 先に 出る（ちゃせきは 譲る）。お米の うしろに 描く
const jokamachi = { cur: null, last: '', t0: 0, chk: 0, said: false, drawn: 0 };   // drawn：描いた 数（テスト用）
function jokamachiStep(hx, by, u, now) {
  const m = jokamachi, still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (!window.NISHIO_JOKAMACHI || !still || gbOn || rp.x === null || roll.idle > 12) { m.cur = null; m.said = false; m.chk = 0; return; }
  const S = window.NISHIO_JOKAMACHI;
  if (!m.cur || now - m.t0 >= S.CYCLE) {
    if (!m.cur && (roll.idle < S.STILL || now < m.chk)) return;
    m.chk = now + 2000;   // 2秒に 1回 場所を しらべる
    const ll = toLatLng(rp.x, rp.y), d = S.pick({ city: here.city, near: S.nearKeys(G.spots, ll.lat, ll.lng) }, m.last);
    if (!d) { m.cur = null; return; }
    m.cur = d; m.last = d.id; m.t0 = now; m.said = false;
    if (G.track) G.track('kome_jokamachi', { id: d.id });
  }
  const age = now - m.t0, t = calmMotion ? 0 : now / 1000, id = m.cur.id;
  const px = (cx, cy, cw, ch, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(hx + cx * u), Math.round(by + cy * u), Math.max(1, Math.round(cw * u)), Math.max(1, Math.round(ch * u))); };
  ctx.globalAlpha = Math.min(1, age / 500);
  if (id === 'ushitora') {   // 本丸丑寅櫓：石垣の 上に 白い 壁と かわらの 屋根
    px(-14, 11, 28, 4, '#8a8a84'); px(-14, 11, 28, 1, '#b0b0aa'); px(-10, 4, 20, 7, '#f1ede0'); px(-10, 4, 20, 1, '#d8d2c0');
    px(-13, 1, 26, 3, '#3a3c44'); px(-8, -2, 16, 3, '#3a3c44'); px(-4, 6, 3, 3, '#4a3a2a'); px(2, 6, 3, 3, '#4a3a2a');
  } else if (id === 'yuseki') {   // 鍮石門：2本の 柱に 屋根の 門
    px(-12, 4, 3, 11, '#6e4a2a'); px(9, 4, 3, 11, '#6e4a2a'); px(-15, 1, 30, 3, '#3a3c44'); px(-13, -1, 26, 2, '#4a4c54'); px(-9, 4, 18, 2, '#8a5a30');
  } else if (id === 'shijo') {   // 西条城の はじまり：石垣と 旗
    px(-16, 10, 32, 5, '#8a8a84'); px(-16, 10, 32, 1, '#b0b0aa'); for (let i = 0; i < 3; i++) px(-16 + i * 11, 12.5, 10, 1, '#6b6b66');
    px(10, -4, 1, 14, '#7a4a22'); px(11, -4, 6, 4, '#d8302c'); px(12, -3, 4, 1, '#fff7e6');
  } else if (id === 'rokuman') {   // 6万石：米俵が 6つ（下に 3つ、上に 2つ、てっぺんに 1つ）
    const bale = (x, y) => { px(x, y, 8, 5, '#c9a55a'); px(x, y, 8, 1, '#e0c27a'); px(x + 2, y, 1, 5, '#8a6a2a'); px(x + 5, y, 1, 5, '#8a6a2a'); };
    bale(-13, 10); bale(-4, 10); bale(5, 10); bale(-8.5, 5); bale(0.5, 5); bale(-4, 0);
  } else if (id === 'konoe') {   // 旧近衛邸の 抹茶：畳の 上の 茶わん
    px(-16, 12, 32, 3, '#9fb36a'); px(-16, 12, 32, 1, '#b9ca86'); px(-16, 14, 32, 1, '#6e4a2a');
    drawNakama(Math.round(hx + 14 * u), Math.round(by + 9 * u), Math.max(1, Math.round(u * 0.9)), 'chawan', 0, true);
  } else if (id === 'shokoso') {   // 尚古荘の 庭：松と 石どうろう
    px(-14, 14, 28, 1, '#5d7a3a'); px(-12, 6, 2, 8, '#6e4a2a'); px(-17, 1, 12, 4, '#2f6a3a'); px(-15, -2, 8, 3, '#2f6a3a');
    px(8, 12, 6, 2, '#8a8a84'); px(9, 8, 4, 4, '#b0b0aa'); px(8, 6, 6, 2, '#8a8a84'); px(10, 9, 2, 2, '#f2c84b');
  } else if (id === 'gion') {   // 西尾祇園祭：提灯を つるした 山車（だし）。提灯が ゆれる
    px(-14, 9, 28, 6, '#a8362c'); px(-14, 9, 28, 1, '#d8584a'); px(-12, 5, 24, 4, '#6e4a2a'); px(-15, 3, 30, 2, '#3a3c44');
    for (let i = 0; i < 5; i++) { const sw = calmMotion ? 0 : Math.sin(t * 2 + i) * 0.8; px(-11 + i * 5.5 + sw, 6, 2.5, 3, '#f0d070'); px(-10.5 + i * 5.5 + sw, 6, 1.5, 3, '#e8481c'); }
    px(-16, 13, 4, 4, '#2a2a30'); px(12, 13, 4, 4, '#2a2a30');
  } else {   // 三河の小京都：お寺の 屋根と 本堂
    px(-14, 11, 28, 4, '#8a8a84'); px(-9, 4, 18, 7, '#f1ede0'); px(-13, 0, 26, 4, '#3a3c44'); px(-9, -3, 18, 3, '#4a4c54');
    px(-2, 6, 4, 5, '#7a4a22'); px(-1, -5, 2, 2, '#d8a82c');
  }
  ctx.globalAlpha = 1;
  roll.happyT = Math.max(roll.happyT, 0.3);   // にこにこ顔
  if (!m.said && age > 600 && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(m.cur.say, 2800, 'happy'); m.said = true; }
  m.drawn++; dirty = true;
}
// お米つぶの ちゃつみ（chatsumi.js）：稲荷山茶園公園の そばで 止まって じっと すると、お米の うしろが 茶畑の ひとこまに なる。茶畑の 一望・茶摘み（4〜5月）・てん茶の 産地・川霧と 土の 場面が 7秒ごとに かわり、かわるたび お米が ひと言。
// 動くか ねむりだすと 消える。前と 同じ 場面は つづけない・西尾市の 稲荷山茶園公園の そばの 中だけ・ゲームボーイの4色では 出さない。ちゃせきより 先に 出る（ちゃせきは 譲る）。お米の うしろに 描く
const chatsumi = { cur: null, last: '', t0: 0, chk: 0, said: false, drawn: 0 };   // drawn：描いた 数（テスト用）
function chatsumiStep(hx, by, u, now) {
  const m = chatsumi, still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (!window.NISHIO_CHATSUMI || !still || gbOn || rp.x === null || roll.idle > 12) { m.cur = null; m.said = false; m.chk = 0; return; }
  const S = window.NISHIO_CHATSUMI;
  if (!m.cur || now - m.t0 >= S.CYCLE) {
    if (!m.cur && (roll.idle < S.STILL || now < m.chk)) return;
    m.chk = now + 2000;   // 2秒に 1回 場所を しらべる
    const ll = toLatLng(rp.x, rp.y), d = S.pick({ city: here.city, near: S.near(G.spots, ll.lat, ll.lng), month: new Date().getMonth() + 1 }, m.last);
    if (!d) { m.cur = null; return; }
    m.cur = d; m.last = d.id; m.t0 = now; m.said = false;
    if (G.track) G.track('kome_chatsumi', { id: d.id });
  }
  const age = now - m.t0, t = calmMotion ? 0 : now / 1000, id = m.cur.id;
  const px = (cx, cy, cw, ch, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(hx + cx * u), Math.round(by + cy * u), Math.max(1, Math.round(cw * u)), Math.max(1, Math.round(ch * u))); };
  const row = (x, y, w) => { px(x, y, w, 4, '#2f7a3a'); px(x + 1, y - 1, w - 2, 1, '#4a9a4c'); px(x, y + 3, w, 1, '#1f5a2c'); };   // 茶の うね（かまぼこ形の 緑）
  ctx.globalAlpha = Math.min(1, age / 500);
  if (id === 'ichibo') {   // 茶畑の 一望：高台から 奥へ ひろがる うね
    px(-17, 14, 34, 1, '#6e5a3a'); row(-16, 10, 32); row(-13, 6, 26); row(-10, 2, 20); row(-7, -2, 14);
  } else if (id === 'tsumi') {   // 茶摘み：うねの 横に 竹かご、新芽が 光る
    row(-16, 9, 32); px(-16, 14, 32, 1, '#6e5a3a');
    px(8, 5, 8, 6, '#c9a55a'); px(8, 5, 8, 1, '#e0c27a'); px(9, 7, 6, 1, '#8a6a2a'); px(9, 9, 6, 1, '#8a6a2a');
    for (let i = 0; i < 4; i++) { const tw = calmMotion ? 1 : (Math.sin(t * 3 + i * 1.7) > 0.3 ? 1 : 0.4); px(-13 + i * 6, 7, 1.5, 2, tw >= 1 ? '#c8f06a' : '#8ac04a'); }
  } else if (id === 'tencha') {   // てん茶の 産地：てん茶の 葉の 山と ふくろ
    px(-16, 14, 32, 1, '#6e5a3a'); px(-14, 9, 28, 5, '#4a9a4c'); px(-10, 5, 20, 4, '#4a9a4c'); px(-6, 2, 12, 3, '#6ab45a'); px(-12, 9, 24, 1, '#7ac06a');
    px(11, 6, 5, 8, '#e8dcb8'); px(11, 6, 5, 1, '#c8b890'); px(12, 9, 3, 2, '#2f7a3a');
  } else {   // 川霧と 土：うねの 上を 白い もやが ながれる
    px(-16, 14, 32, 1, '#6e4a2a'); row(-16, 10, 32); row(-12, 5, 24);
    for (let i = 0; i < 3; i++) { const dx = calmMotion ? 0 : Math.sin(t * 0.8 + i * 2) * 3; ctx.globalAlpha = Math.min(1, age / 500) * 0.55; px(-15 + i * 10 + dx, 3 + i * 3.5, 14, 2.5, '#ffffff'); }
  }
  ctx.globalAlpha = 1;
  roll.happyT = Math.max(roll.happyT, 0.3);   // にこにこ顔
  if (!m.said && age > 600 && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(m.cur.say, 2800, 'happy'); m.said = true; }
  m.drawn++; dirty = true;
}
// お米つぶの トンボロさんぽ（tombolo.js）：トンボロ干潟の そばで 止まって じっと すると、お米の うしろが 干潟の ひとこまに なる。満ちた 海・潮が 引く・海の 道（トンボロ現象）・干潟の 生きものが 7秒ごとに かわり、かわるたび お米が ひと言。
// 動くか ねむりだすと 消える。前と 同じ 場面は つづけない・西尾市の トンボロ干潟の そばの 中だけ・ゲームボーイの4色では 出さない。ほりだし・はずさんぽより 先に 出る（それらは 譲る）。お米の うしろに 描く
const tombolo = { cur: null, last: '', t0: 0, chk: 0, said: false, drawn: 0 };   // drawn：描いた 数（テスト用）
function tomboloStep(hx, by, u, now) {
  const m = tombolo, still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (!window.NISHIO_TOMBOLO || !still || gbOn || rp.x === null || roll.idle > 12) { m.cur = null; m.said = false; m.chk = 0; return; }
  const S = window.NISHIO_TOMBOLO;
  if (!m.cur || now - m.t0 >= S.CYCLE) {
    if (!m.cur && (roll.idle < S.STILL || now < m.chk)) return;
    m.chk = now + 2000;   // 2秒に 1回 場所を しらべる
    const ll = toLatLng(rp.x, rp.y), d = S.pick({ city: here.city, near: S.near(G.spots, ll.lat, ll.lng) }, m.last);
    if (!d) { m.cur = null; return; }
    m.cur = d; m.last = d.id; m.t0 = now; m.said = false;
    if (G.track) G.track('kome_tombolo', { id: d.id });
  }
  const age = now - m.t0, t = calmMotion ? 0 : now / 1000, id = m.cur.id;
  const px = (cx, cy, cw, ch, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(hx + cx * u), Math.round(by + cy * u), Math.max(1, Math.round(cw * u)), Math.max(1, Math.round(ch * u))); };
  const wave = (x, y, w, i) => { const dx = calmMotion ? 0 : Math.sin(t * 1.4 + i * 2) * 1.5; px(x + dx, y, w, 1, '#d8ecf8'); };   // 波の 白い すじ
  ctx.globalAlpha = Math.min(1, age / 500);
  if (id === 'mitsu') {   // 満ちた 海：一面の 海に 小さな 島の かげ
    px(-18, 6, 36, 9, '#4a8ac8'); px(-18, 6, 36, 1, '#6aa6dc'); wave(-14, 9, 6, 0); wave(2, 11, 7, 1); wave(-6, 13, 5, 2);
    px(8, 3, 9, 3, '#4a7a3a'); px(10, 1, 5, 2, '#4a7a3a'); px(8, 6, 9, 1, '#e8cf94');
  } else if (id === 'hiku') {   // 潮が 引く：海が 左右へ しりぞき、まんなかに 砂の 道が 見えはじめる
    px(-18, 6, 36, 9, '#4a8ac8'); px(-18, 6, 36, 1, '#6aa6dc');
    const open = calmMotion ? 6 : Math.min(6, 1 + age / 1200);
    px(-open, 6, open * 2, 9, '#e8cf94'); px(-open + 1, 9, open * 2 - 2, 1, '#c9ad70');
    wave(-14, 9, 6, 0); wave(8, 12, 6, 1); px(8, 3, 9, 3, '#4a7a3a'); px(10, 1, 5, 2, '#4a7a3a'); px(8, 6, 9, 1, '#e8cf94');
  } else if (id === 'michi') {   // 海の 道：島へ のびる 砂の 道、両がわは 海
    px(-18, 6, 36, 9, '#4a8ac8'); px(-18, 6, 36, 1, '#6aa6dc');
    px(-18, 9, 28, 4, '#e8cf94'); px(-18, 9, 28, 1, '#f4e2b0'); px(-12, 11, 6, 1, '#c9ad70'); px(0, 12, 6, 1, '#c9ad70');
    wave(-14, 7, 6, 0); wave(2, 7, 7, 1); wave(-8, 14, 6, 2);
    px(8, 3, 9, 3, '#4a7a3a'); px(10, 1, 5, 2, '#4a7a3a'); px(8, 6, 10, 4, '#e8cf94');
  } else {   // 干潟の 生きもの：ひろい 砂の 上に アサリと ウミニナ
    px(-18, 11, 36, 4, '#e8cf94'); px(-16, 12, 8, 1, '#c9ad70'); px(4, 13, 10, 1, '#c9ad70'); px(-18, 8, 36, 3, '#c8e0ec'); wave(-12, 9, 6, 0);
    const bob = calmMotion ? 0 : Math.sin(t * 2) * 0.6;
    for (const [sx, sy, k] of [[-14, -4, 'asari'], [2, -4, 'uminina']]) if (critterSprites[k]) ctx.drawImage(critterSprites[k], Math.round(hx + sx * u), Math.round(by + (sy + bob) * u), Math.round(u * 1.2 * 16), Math.round(u * 1.2 * 16));
  }
  ctx.globalAlpha = 1;
  roll.happyT = Math.max(roll.happyT, 0.3);   // にこにこ顔
  if (!m.said && age > 600 && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(m.cur.say, 2800, 'happy'); m.said = true; }
  m.drawn++; dirty = true;
}
// お米つぶの まんげきょう（mangekyo.js）：三河工芸ガラス美術館の そばで 止まって じっと すると、お米の うしろが ガラス工芸の ひとこまに なる。美術館・巨大な 万華鏡・万華鏡を のぞく が 7秒ごとに かわり、かわるたび お米が ひと言。
// 動くか ねむりだすと 消える。前と 同じ 場面は つづけない・西尾市の ガラス美術館の そばの 中だけ・ゲームボーイの4色では 出さない。ちゃせきより 先に 出る（ちゃせきは 譲る）。お米の うしろに 描く
const mangekyo = { cur: null, last: '', t0: 0, chk: 0, said: false, drawn: 0 };   // drawn：描いた 数（テスト用）
function mangekyoStep(hx, by, u, now) {
  const m = mangekyo, still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (!window.NISHIO_MANGEKYO || !still || gbOn || rp.x === null || roll.idle > 12) { m.cur = null; m.said = false; m.chk = 0; return; }
  const S = window.NISHIO_MANGEKYO;
  if (!m.cur || now - m.t0 >= S.CYCLE) {
    if (!m.cur && (roll.idle < S.STILL || now < m.chk)) return;
    m.chk = now + 2000;   // 2秒に 1回 場所を しらべる
    const ll = toLatLng(rp.x, rp.y), d = S.pick({ city: here.city, near: S.near(G.spots, ll.lat, ll.lng) }, m.last);
    if (!d) { m.cur = null; return; }
    m.cur = d; m.last = d.id; m.t0 = now; m.said = false;
    if (G.track) G.track('kome_mangekyo', { id: d.id });
  }
  const age = now - m.t0, t = calmMotion ? 0 : now / 1000, id = m.cur.id;
  const px = (cx, cy, cw, ch, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(hx + cx * u), Math.round(by + cy * u), Math.max(1, Math.round(cw * u)), Math.max(1, Math.round(ch * u))); };
  const COL = ['#e0527a', '#f0b840', '#4aa8d8', '#6ac060', '#a068d0'];
  ctx.globalAlpha = Math.min(1, age / 500);
  if (id === 'bijutsu') {   // ガラス工芸美術館：たなに ならんだ ガラスの 器が きらり
    px(-16, 14, 32, 1, '#6b5a4a'); px(-14, 8, 28, 1, '#8a7258');
    for (let i = 0; i < 4; i++) {
      const x = -13 + i * 7, c = COL[i], sp = calmMotion || Math.sin(t * 3 + i * 1.6) > 0.5;
      px(x + 1, 3, 3, 5, c); px(x, 5, 5, 3, c); px(x + 1, 4, 1, 3, '#ffffff');
      if (sp) { px(x + 5, 2, 1, 1, '#ffffff'); px(x + 4, 1, 3, 1, '#ffffff'); }
    }
  } else if (id === 'kyodai') {   // 巨大な 万華鏡：大きな 筒の 先に、色ガラスの 模様が まわる
    px(-18, 11, 22, 4, '#7a5a3a'); px(-18, 11, 22, 1, '#a07a50'); px(-12, 4, 18, 7, '#8a8a92'); px(-12, 4, 18, 1, '#b4b4bc');
    const cx = 14, cy = 7, n = 6;
    px(cx - 6, cy - 6, 12, 12, '#1c1c2a');
    for (let i = 0; i < n; i++) {
      const a = (calmMotion ? 0 : t * 0.9) + i * Math.PI * 2 / n, r = 3.4 + (calmMotion ? 0 : Math.sin(t * 1.3 + i) * 0.8);
      px(cx + Math.cos(a) * r - 1, cy + Math.sin(a) * r - 1, 2, 2, COL[i % 5]);
    }
    px(cx - 0.5, cy - 0.5, 1, 1, '#ffffff');
  } else {   // 万華鏡を のぞく：まるい 窓の なかに 模様が 6方向へ ひろがる
    px(-20, 1, 40, 14, '#1c1c2a');
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3 + (calmMotion ? 0 : t * 0.5);
      for (let j = 1; j <= 4; j++) { const r = j * 3.2; px(Math.cos(a) * r - 1, 8 + Math.sin(a) * r * 0.9 - 1, 2, 2, COL[(k + j) % 5]); }
    }
    px(-1, 7, 2, 2, '#ffffff');
  }
  ctx.globalAlpha = 1;
  roll.happyT = Math.max(roll.happyT, 0.3);   // にこにこ顔
  if (!m.said && age > 600 && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(m.cur.say, 2800, 'happy'); m.said = true; }
  m.drawn++; dirty = true;
}
// お米つぶの ちゃせき（chasetsu.js）：西尾地区で 止まって じっと すると、お米の よこに 石臼が 出て てん茶を ひき（くるくる）、茶わんに 抹茶を 点てて（茶せんが しゃかしゃか）、お米が ひと言。
// 動くか ねむりだすと 消える。ひと席 おわったら 動くまで くりかえさない。西尾市の 西尾地区の 中だけ・ゲームボーイの4色では 出さない。お米の うしろに 描く
const chasetsu = { cur: null, t0: 0, chk: 0, said: false, done: false, drawn: 0 };   // drawn：描いた 数（テスト用）
function chasetsuStep(hx, by, u, now) {
  const c = chasetsu, still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (!window.NISHIO_CHASETSU || !still || gbOn || rp.x === null || roll.idle > 12 || jokamachi.cur || chatsumi.cur || mangekyo.cur || kawabe.cur) { c.cur = null; c.said = false; c.done = false; c.chk = 0; return; }
  const C = window.NISHIO_CHASETSU;
  if (!c.cur) {
    if (c.done || roll.idle < C.STILL || now < c.chk) return;
    c.chk = now + 2000;   // 2秒に 1回 町を しらべる
    const f = kasaFind(), d = f ? C.pick(f, new Date().getMonth() + 1) : null;
    if (!d) return;
    c.cur = d; c.t0 = now; c.said = false;
    if (G.track) G.track('kome_chasetsu', { id: d.id });
  }
  const age = now - c.t0, t = calmMotion ? 0 : now / 1000, ate = age >= C.MILL + C.WHISK;
  const px = (cx, cy, cw, ch, col) => { ctx.fillStyle = col; ctx.fillRect(Math.round(hx + cx * u), Math.round(by + cy * u), Math.max(1, Math.round(cw * u)), Math.max(1, Math.round(ch * u))); };
  ctx.globalAlpha = Math.min(1, age / 400);
  if (age < C.MILL) {   // 石臼：下の 臼に 上の 臼。取っ手が くるくる まわり、緑の 粉が ふちから おちる
    px(11, 9, 14, 4, '#8a8a86'); px(12, 5, 12, 4, '#b3b3ad'); px(12, 5, 12, 1, '#d6d6d0'); px(10, 13, 16, 1, '#6b6b66');
    const a = t * 5, hxp = 18 + Math.cos(a) * 4;
    px(hxp, 4, 2, 2, '#7a4422'); px(hxp + (hxp > 18 ? -3 : 1), 3, 1, 1, '#7a4422');
    for (let i = 0; i < 3; i++) { const ph = (t * 1.5 + i / 3) % 1; ctx.globalAlpha = Math.min(1, age / 400) * (1 - ph); px(10 + i * 0.5 - ph * 2, 10 + ph * 3, 1.5, 1.5, '#6fa85a'); }
  } else {   // 茶わんに 点てる：茶せんが 左右に しゃかしゃか。できたら 抹茶の あわだつ 緑
    drawNakama(Math.round(hx + 18 * u), Math.round(by + 8 * u), Math.max(1, Math.round(u * 0.9)), 'chawan', 0, true);
    if (!ate) { const w = Math.sin(now / 55) * 2.5; px(17 + w, -2, 1, 6, '#e6d3a3'); px(16 + w, 3, 3, 1, '#e6d3a3'); px(17 + w, -3, 1, 1, '#7a4422'); }
  }
  ctx.globalAlpha = 1;
  if (age >= C.MILL) roll.happyT = Math.max(roll.happyT, 0.3);   // 点てている あいだは にこにこ顔
  if (ate && !c.said && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(c.cur.say, 2800, 'happy'); c.said = true; }
  if (ate && c.said && now - c.t0 > C.MILL + C.WHISK + 3500) { c.cur = null; c.done = true; return; }   // ひと席 おわり：動くまで くりかえさない
  c.drawn++; dirty = true;
}
// お米つぶの ごちそう（gochiso.js）：止まった お米の 目の 前に、いる 町と 月に 合った 西尾の 名物食が 出る。「いただきます」→ もぐもぐ → 「ごちそうさま」。
// 150〜240秒に 1回まで（はじめは 止まって 約3秒で）・西尾市の 中だけ・前と 同じ ものは つづけない。動き出すか ねむりかけたら やめる
const GOCHISO_MS = 6500;
const gochiso = { cur: null, last: '', next: 0, t0: 0, drawn: 0 };   // drawn：描いた 数（テスト用）
function gochisoMunch(now) {   // もぐもぐ：からだが ぷるぷる ちぢむ（0〜0.05）
  const age = now - gochiso.t0;
  return !gochiso.cur || calmMotion || age < 900 || age > GOCHISO_MS - 600 ? 0 : Math.abs(Math.sin(age / 150)) * 0.05;
}
function gochisoStep(hx, by, u, now) {
  const g = gochiso;
  const still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (g.cur && !still) { g.cur = null; return; }   // 動き出した：食べかけで おしまい
  if (!g.cur) {
    if (!still || roll.idle < 1 || roll.idle > 5 || !window.NISHIO_GOCHISO || rp.x === null || mapCovered() || !howtoEl.hidden || sightBusy() || now < riceBub.until + 1500) return;
    if (!g.next) g.next = now + 2000;   // はじめは 止まって 約3秒で（サイクル103：最初の1分で西尾のごちそうが出る）
    if (now < g.next) return;
    const d = window.NISHIO_GOCHISO.pick({ city: here.city, town: here.town, month: new Date().getMonth() + 1 }, g.last);
    if (!d) return;
    g.cur = d; g.last = d.id; g.t0 = now; g.next = now + 150000 + Math.random() * 90000;
    riceSay('いただきます', 1500, 'happy');
    if (G.track) G.track('kome_gochiso', { id: d.id });
  }
  const age = now - g.t0;
  if (age > GOCHISO_MS) {   // ごちそうさま：ここで おなかいっぱい（すぐ ねむらない）
    const d = g.cur; g.cur = null; roll.idle = 0;
    if (!mapCovered()) riceSay(d.say, 2400, 'happy');
    return;
  }
  if (age < GOCHISO_MS - 1500) roll.happyT = Math.max(roll.happyT, 0.3);   // 食べている あいだは にこにこ顔
  const eat = Math.max(0, Math.min(1, (age - 900) / (GOCHISO_MS - 1500))), q = Math.max(1, Math.round(u * 0.9 * (1 - 0.75 * eat)));   // だんだん へる
  ctx.globalAlpha = Math.min(1, age / 400);
  drawNakama(Math.round(hx + 17 * u), Math.round(by + 13 * u - 4 * q), q, g.cur.id, 0);
  ctx.globalAlpha = 1;
  g.drawn++; dirty = true;
}
// お米つぶの おてだま（otedama.js）：お米が ぴょんと とびはねた とき、いる 町と 月に 合った 西尾の 名物を あたまの 上に ぽーんと ほうりなげ、おちて きたら キャッチして ひと言。
// 30〜50秒に 1回まで（はじめの とびはねから）・西尾市の 中だけ・前と 同じ ものは つづけない。ほうっている あいだも お米の あたまの 上に ついてくる
const OTEDAMA_MS = 1300;
const otedama = { cur: null, last: '', next: 0, prevH: 0, t0: 0, drawn: 0 };   // drawn：描いた 数（テスト用）
function otedamaStart(now) {   // ほうる：町と 月に 合う ものを 1つ。ほうれなければ false
  if (!window.NISHIO_OTEDAMA || !LU || rp.x === null) return false;
  const ll = toLatLng(rp.x, rp.y);
  let near = '';
  for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) near += luAt(ll.lat + a * LU.dLat, ll.lng + b * LU.dLng);   // まわり100mメッシュ9つ
  const d = window.NISHIO_OTEDAMA.pick({ city: here.city, town: here.town, near, month: new Date().getMonth() + 1 }, otedama.last);
  if (!d) return false;
  otedama.cur = d; otedama.last = d.id; otedama.t0 = now;
  if (G.track) G.track('kome_otedama', { id: d.id });
  return true;
}
function otedamaStep(hx, by, u, now) {
  const o = otedama, up = roll.h > 0 && o.prevH <= 0;   // とびはね はじめ
  o.prevH = roll.h;
  if (worldMode || driving || rp.x === null) { o.cur = null; return; }
  if (!o.cur) {
    if (firstWalk()) return;   // はじめてのさんぽの間は ほうらない（予約も 立てない）
    if (!up || mapCovered() || !howtoEl.hidden || sightBusy() || now < riceBub.until) return;
    if (!o.next) o.next = now;   // はじめの とびはねから（サイクル104：最初の1分で西尾の名物をほうる）
    if (now < o.next || !otedamaStart(now)) return;
    o.next = now + 30000 + Math.random() * 20000;
  }
  const age = now - o.t0, s = age / OTEDAMA_MS;
  if (s >= 1) {   // キャッチ
    const d = o.cur; o.cur = null;
    if (!mapCovered()) riceSay(d.say, 1800, 'happy');
    return;
  }
  const rise = (calmMotion ? 0.5 : 4 * s * (1 - s)) * 9 * u, q = Math.max(1, Math.round(u * 0.8));   // 山なりに あがって おりる（うごきを へらす 設定では 少しだけ）
  ctx.globalAlpha = Math.min(1, age / 150);
  drawNakama(Math.round(hx), Math.round(by - 12.5 * u - rise), q, o.cur.id, calmMotion ? 0 : s * Math.PI * 4);
  ctx.globalAlpha = 1;
  o.drawn++; dirty = true;
}
// お米つぶの かさ（kasa.js）：西尾市で 雨が 降って いる あいだ（weather.js）、いる 町の 名物を おおきな かさに して あたまの 上に さす。さした とき・やんだ とき お米が ひと言。
// 町が かわって 合わなく なったら さしかえる・西尾市の 外では 出さない。2秒に 1回 まちを しらべる
const kasa = { cur: null, last: '', said: false, chk: 0, drawn: 0 };   // drawn：描いた 数（テスト用）
function kasaFind() {
  if (!window.NISHIO_KASA || !LU || rp.x === null) return null;
  const ll = toLatLng(rp.x, rp.y);
  let near = '';
  for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) near += luAt(ll.lat + a * LU.dLat, ll.lng + b * LU.dLng);   // まわり100mメッシュ9つ
  return { near, land: luAt(ll.lat, ll.lng), city: here.city, town: here.town };
}
function kasaStep(hx, by, u, now) {
  const k = kasa, rain = wxKind() === 'rain' && !worldMode && !driving && rp.x !== null;
  if (!rain) {   // やんだ（か、遊びかたが かわった）：たたむ
    if (k.cur && wxKind() !== 'rain' && !worldMode && !driving && k.said && !mapCovered()) riceSay(window.NISHIO_KASA.END, 1800, 'happy');
    k.cur = null; k.said = false; k.chk = 0;
    return;
  }
  if (now >= k.chk) {   // 2秒に 1回：町に 合う かさか たしかめる
    k.chk = now + 2000;
    const c = kasaFind(), mine = c ? window.NISHIO_KASA.candidates(c) : [];
    if (!mine.length) k.cur = null;
    else if (!k.cur || !mine.some(x => x.id === k.cur.id)) {
      const d = window.NISHIO_KASA.pick(c, k.last);
      k.cur = d; k.last = d.id;
      if (G.track) G.track('kome_kasa', { id: d.id });
      if (!k.said && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(d.say, 2200, 'happy'); k.said = true; }
    }
  }
  if (!k.cur) return;
  const sway = calmMotion ? 0 : Math.sin(now / 700) * 0.5 * u, q = Math.max(2, Math.round(u * 1.5));
  drawNakama(Math.round(hx + sway), Math.round(by - 12.5 * u - 6 * u), q, k.cur.id, 0, true);
  k.drawn++; dirty = true;
}
// お米つぶの かわぎり（kiri.js）：あさ（日本時間の5時〜8時前）に 西尾市の 川・池・用水の そばを 通ると、川霧が お米の まわりに たちこめる。出た とき・はれた とき お米が ひと言。
// 町が かわれば 話も かわる・西尾市の 外では 出さない・ゲームボーイの4色でも 出す（白い もやだけ）。2秒に 1回 場所を しらべる（見つけかたは kasaFind と 同じ）
const kiri = { cur: null, t0: 0, chk: 0, said: false, drawn: 0 };   // drawn：描いた 数（テスト用）
function kiriHour() {
  const q = new URLSearchParams(location.search).get('kiri');
  if (q) return +q;   // 確かめ用（?kiri=6 で 6時の あさ）
  return new Date(Date.now() + 9 * 3600000).getUTCHours();
}
function kiriStep(hx, by, u, now) {
  const k = kiri, K = window.NISHIO_KIRI, on = K && !worldMode && !driving && rp.x !== null && K.morning(kiriHour());
  if (!on) {   // 霧の 時間が おわった（か、遊びかたが かわった）：はれる
    if (k.cur && k.said && K && !worldMode && !driving && !mapCovered()) riceSay(k.cur.end, 1800, 'happy');
    k.cur = null; k.said = false; k.chk = 0;
    return;
  }
  if (now >= k.chk) {   // 2秒に 1回：川・池の そばか たしかめる
    k.chk = now + K.EVERY;
    const c = kasaFind(), d = c ? K.pick(c) : null;
    if (d && !k.cur) {
      k.cur = d; k.t0 = now; k.said = false;
      if (G.track) G.track('kome_kiri', { id: d.id });
    } else if (!d && k.cur) {   // 水べを はなれた：はれる
      if (k.said && !mapCovered()) riceSay(k.cur.end, 1800, 'happy');
      k.cur = null; k.said = false;
    } else if (d) k.cur = d;
    if (k.cur && !k.said && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(k.cur.say, 2800, 'happy'); k.said = true; }
  }
  if (!k.cur) return;
  const t = calmMotion ? 0 : now / 1000, fade = Math.min(1, (now - k.t0) / 1500);
  for (let i = 0; i < 6; i++) {   // 霧：うすい 白い もやが 横に ゆっくり ながれる
    const x = hx + (((i * 9 + t * 3) % 54) - 27) * u, y = by + (i % 3 - 1) * 5 * u + 3 * u, w = (14 + (i % 2) * 6) * u, h = 3.2 * u;
    ctx.globalAlpha = fade * 0.28;
    ctx.fillStyle = '#f2f6f8';
    ctx.fillRect(Math.round(x - w / 2), Math.round(y - h / 2), Math.round(w), Math.max(1, Math.round(h)));
  }
  ctx.globalAlpha = 1;
  k.drawn++; dirty = true;
}
// お米つぶの めぐり（meguri.js）：夜に なると、いる 町の 名物が お米の まわりを ゆっくり めぐる（お月さまの ように）。輪に なった とき・朝に なった とき お米が ひと言。
// 町が かわれば 輪も かわる・西尾市の 外では 出さない。2秒に 1回 町を しらべる（見つけかたは kasaFind と 同じ）
const meguri = { items: [], key: '', said: false, chk: 0, t0: 0, drawn: 0 };   // drawn：描いた 数（テスト用）
function meguriStep(hx, by, u, now) {
  const m = meguri, night = window.NISHIO_MEGURI && nightOn && !worldMode && !driving && rp.x !== null && nightLevel() >= 1;
  if (!night) {   // 朝に なった（か、遊びかたが かわった）：消える
    if (m.said && window.NISHIO_MEGURI && nightLevel() < 1 && !worldMode && !driving && !mapCovered()) riceSay(window.NISHIO_MEGURI.END, 1800, 'happy');
    m.items = []; m.key = ''; m.said = false; m.chk = 0;
    return;
  }
  if (now >= m.chk) {   // 2秒に 1回：町に 合う 名物を たしかめる
    m.chk = now + 2000;
    const c = kasaFind(), items = c ? window.NISHIO_MEGURI.ring(Object.assign(c, { month: new Date().getMonth() + 1 })) : [], key = items.map(x => x.id).join();
    if (key !== m.key) {
      m.items = items; m.key = key; m.t0 = now;
      if (items.length) {
        if (G.track) G.track('kome_meguri', { ids: key });
        if (!m.said && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(window.NISHIO_MEGURI.say(items), 2600, 'happy'); m.said = true; }
      }
    }
  }
  const n = m.items.length;
  if (!n || chochinyoru.cur) return;   // 夜の 一色で 提灯の あかりが 出て いる 間は 輪を 休む
  const q = Math.max(1, Math.round(u * 0.7)), spin = calmMotion ? 0 : now / 3200, fade = Math.min(1, (now - m.t0) / 800);
  const pos = m.items.map((it, i) => { const a = spin + i * Math.PI * 2 / n; return { it, x: Math.cos(a) * 19 * u, y: Math.sin(a) * 6 * u, z: Math.sin(a) }; }).sort((a, b) => a.z - b.z);   // 手前（z が 大きい）を あとから 描く
  for (const p of pos) {
    ctx.globalAlpha = fade * (p.z < 0 ? 0.55 : 1);   // 奥は うすく
    drawNakama(Math.round(hx + p.x), Math.round(by + 2 * u + p.y), p.z < 0 ? Math.max(1, q - 1) : q, p.it.id, 0);
  }
  ctx.globalAlpha = 1;
  m.drawn++; dirty = true;
}
// お米つぶの つんつん（tsun.js）：お米を タップすると、ぴょんと はねて、いる 町と 月に 合った 西尾の 名物が あたまの 上に ぽんと 飛び出し、ふわっと のぼって 消える。お米が ひと言。
// つづけて タップすると その 町の 名物が じゅんばんに 出る。西尾市の 外では 何も 出さない。0.9秒より 早い タップは 数えない
const tsun = { cur: null, last: '', t0: 0, lock: 0, drawn: 0 };   // drawn：描いた 数（テスト用）
function tsunTap(now) {   // タップが お米に 当たった：出せたら true
  if (!window.NISHIO_TSUN || !LU || rp.x === null || worldMode || driving || now < tsun.lock) return false;
  const ll = toLatLng(rp.x, rp.y);
  let near = '';
  for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) near += luAt(ll.lat + a * LU.dLat, ll.lng + b * LU.dLng);   // まわり100mメッシュ9つ
  const d = window.NISHIO_TSUN.next({ city: here.city, town: here.town, near, month: new Date().getMonth() + 1 }, tsun.last);
  if (!d) return false;
  tsun.cur = d; tsun.last = d.id; tsun.t0 = now; tsun.lock = now + 900;
  if (roll.h <= 0) { roll.hv = 2; roll.h = 0.001; }   // ぴょん
  roll.happyT = Math.max(roll.happyT, 1.6);
  riceSay(d.say, 2200, 'happy');
  if (G.track) G.track('kome_tsun', { id: d.id });
  return true;
}
function tsunStep(hx, by, u, now) {
  const t = tsun;
  if (!t.cur) return;
  const age = now - t.t0, s = age / window.NISHIO_TSUN.MS;
  if (worldMode || driving || s >= 1) { t.cur = null; return; }
  const rise = (calmMotion ? 0.4 : Math.sqrt(s)) * 10 * u, q = Math.max(1, Math.round(u * 0.9));   // ぽんと 出て、だんだん ゆっくり のぼる
  ctx.globalAlpha = Math.min(1, age / 120) * (s > 0.75 ? (1 - s) * 4 : 1);
  drawNakama(Math.round(hx), Math.round(by - 13 * u - rise), q, t.cur.id, calmMotion ? 0 : Math.sin(age / 140) * 0.25);
  ctx.globalAlpha = 1;
  t.drawn++; dirty = true;
}
// お米つぶの なぞなぞ（nazonazo.js）：止まって しばらく（約4.5秒）じっと して いると、お米が いる 地区に 合った 西尾の なぞなぞを 吹き出しで 出し、お米の したに 答えの 札が 2つ ならぶ。
// 札を タップすると、あたりは「そのとおり」、はずれは ほんとうの 答えを お米が おしえる。ひとめぐり するまで 同じ なぞなぞは 出さない（nsg_nazonazo）。
// 120〜210秒に 1回まで（はじめは 40秒あそんでから）・西尾市の 中だけ・動くか ねむりだす（12秒）と ひっこむ・ゲームボーイの4色では 出さない
const NAZO_KEY = 'nsg_nazonazo';
const nazo = { cur: null, flip: false, seen: null, next: 0, t0: 0, btn: null, drawn: 0 };   // btn：札の 当たり [[x0,y0,x1,y1] 左, 右]。drawn：描いた 数（テスト用）
function nazoStep(hx, by, u, now) {
  nazo.cur = null; nazo.btn = null; return;   // 11/2 吹き出し廃止：問いを 出さない
  const n = nazo, N = window.NISHIO_NAZONAZO, still = !worldMode && !driving && roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2;
  if (!N || !still || gbOn || rp.x === null || roll.idle > N.SHOW || mapCovered()) { n.cur = null; n.btn = null; return; }
  if (!n.cur) {
    if (roll.idle < N.STILL || !howtoEl.hidden || sightBusy() || now < riceBub.until || gochiso.cur || tsun.cur) return;
    if (!n.next) n.next = now + N.FIRST;   // はじめは 40秒 あそんでから
    if (now < n.next) return;
    if (!n.seen) { try { n.seen = JSON.parse(localStorage.getItem(NAZO_KEY)) || []; } catch (e) { n.seen = []; } }
    const r = N.pick({ city: here.city, town: here.town }, n.seen);
    if (!r) { n.next = now + 10000; return; }
    n.cur = r.item; n.flip = r.flip; n.t0 = now; n.seen = r.seen;
    try { localStorage.setItem(NAZO_KEY, JSON.stringify(r.seen)); } catch (e) { /* noop */ }
    riceSay(r.item.q, Math.max(3000, (N.SHOW - roll.idle) * 1000));
    if (G.track) G.track('kome_nazonazo', { id: r.item.id, step: 'ask' });
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 3), fz = Math.round(FLOAT_PX * dpr * 0.9), pad = Math.round(fz * 0.5), bh = Math.round(fz * 1.9), y = Math.round(by + 19 * u);
  const labels = n.flip ? [n.cur.b, n.cur.a] : [n.cur.a, n.cur.b];
  ctx.save();
  ctx.globalAlpha = Math.min(1, (now - n.t0) / 300);
  ctx.font = `bold ${fz}px "DotGothic16", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const bw = Math.round(Math.max(...labels.map(t => ctx.measureText(t).width)) + pad * 2), gap = Math.round(fz * 0.6);
  n.btn = [];
  labels.forEach((t, i) => {
    const x = Math.round(hx + (i ? gap / 2 : -gap / 2 - bw)), bob = calmMotion ? 0 : Math.round(Math.sin(now / 400 + i * 2) * fz * 0.08);
    n.btn.push([x, y, x + bw, y + bh]);
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y + bob, bw, bh, Math.round(bh * 0.3)) : ctx.rect(x, y + bob, bw, bh);
    ctx.fillStyle = '#fffdf3'; ctx.fill(); ctx.lineWidth = Math.max(2, Math.round(dpr * 1.5)); ctx.strokeStyle = '#2a2420'; ctx.stroke();
    ctx.fillStyle = '#2a2420'; ctx.fillText(t, x + bw / 2, y + bob + bh / 2 + 1);
  });
  ctx.restore();
  n.drawn++; dirty = true;
}
function nazoTap(x, y, now) {   // 11/2 吹き出し廃止：札は 出ないので いつも false
  return false;
  const n = nazo, N = window.NISHIO_NAZONAZO;
  if (!N || !n.cur || !n.btn) return false;
  const side = n.btn.findIndex(b => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3]);
  if (side < 0) return false;
  const ok = N.judge(n.flip, side), d = n.cur;
  n.cur = null; n.btn = null; n.next = now + N.GAP[0] + Math.random() * N.GAP[1];
  roll.idle = 0;   // 答えたあとは ねむらない
  if (ok) { roll.hv = 2; roll.h = 0.001; }   // あたり：ぴょん
  riceSay(ok ? d.yes : d.no, 3600, ok ? 'happy' : '');
  if (G.track) G.track('kome_nazonazo', { id: d.id, step: ok ? 'yes' : 'no' });
  return true;
}
// お米つぶの ようこそ（youkoso.js）：転がって 西尾市の 地区（西尾・一色・吉良・幡豆・佐久島）の 境を こえると、お米の 足もとに その地区の 名物の 絵が ついた 旗が すっと 立ち、お米が ひと言。
// 約4.5秒で 消える・45秒に 1回まで・遊びはじめの 一歩目と 同じ 地区の 町名がわりでは 出ない（町名の 札は 別）・西尾市の 外では 出さない・ゲームボーイの4色では 旗を 描かない
const youkoso = { area: null, cur: null, last: '', t0: 0, next: 0, drawn: 0 };   // area：いま いる 地区（まだ 見ていない＝null、西尾市の 外＝''）。drawn：描いた 数（テスト用）
function youkosoStep(hx, by, u, now) {
  const y = youkoso, Y = window.NISHIO_YOUKOSO;
  if (!Y || worldMode || driving || rp.x === null) { y.cur = null; return; }
  const inCity = /西尾/.test(here.city || ''), a = !inCity ? '' : Y.areaOf(here.city, here.town);   // 西尾市の 外＝''。町名が ない 田畑・山の 中（null）では 前の 地区の まま
  if (a !== null && a !== y.area) {
    const was = y.area;
    y.area = a;
    if (Y.entered(was, a) && now >= y.next && !mapCovered() && howtoEl.hidden) {
      const d = Y.pick(a, new Date().getMonth() + 1, y.last);
      if (d) {
        y.cur = d; y.last = d.id; y.t0 = now; y.next = now + Y.COOL;
        riceSay(d.say, 3200, 'happy');
        if (G.track) G.track('kome_youkoso', { id: d.id, area: a });
      }
    }
  }
  if (!y.cur) return;
  const age = now - y.t0;
  if (age > Y.SHOW) { y.cur = null; return; }
  if (gbOn) return;
  const rise = Math.min(1, age / 350), fade = Math.min(1, (Y.SHOW - age) / 600), q = Math.max(1, Math.round(u)), poleX = Math.round(hx - 17 * u), foot = Math.round(by + 8 * u), top = Math.round(foot - 22 * u * rise);
  const wave = calmMotion ? 0 : Math.sin(now / 260) * u * 0.8, cw = Math.round(10 * u), ch = Math.round(8 * u);
  ctx.save(); ctx.globalAlpha = fade;
  ctx.fillStyle = '#2b1a0c'; ctx.fillRect(poleX - q, top - q, 2 * q + q, foot - top + q);   // さお（ふち）
  ctx.fillStyle = '#8a5a2b'; ctx.fillRect(poleX, top, q, foot - top);
  if (rise >= 1) {
    const fx = poleX + q, fy = top + q, fw = cw + Math.round(wave);
    ctx.fillStyle = '#2b1a0c'; ctx.fillRect(fx - q, fy - q, fw + 2 * q, ch + 2 * q);   // 旗（ふち）
    ctx.fillStyle = '#fffdf3'; ctx.fillRect(fx, fy, fw, ch);
    drawNakama(Math.round(fx + fw / 2), Math.round(fy + ch / 2), Math.max(1, Math.round(u * 0.6)), y.cur.id, 0, true);
  }
  ctx.restore();
  y.drawn++; dirty = true;
}
// お米つぶの たびのしるし（shirushi.js）：西尾市の 地区に はじめて 入ると、その 地区の 小さな 旗が お米の 右がわに ならんで ずっと のこる（5つまで）。
// 新しい 旗は ぽんと 立ち、境の 旗（ようこそ）の ひと言の あとに お米が ひと言。5つ そろうと 「ぜんぶ そろったよ」。この 端末に おぼえる（nsg_shirushi）。
// 西尾市の 中だけで 増える・ねむって いる あいだ・ゲームボーイの4色では 描かない
const shirushi = { list: null, pop: '', t0: 0, say: null, drawn: 0 };   // pop：ぽんと 立てる 旗の 地区。say：[言う 時刻, ことば]。drawn：描いた 数（テスト用）
function shirushiStep(hx, by, u, now, asleep) {
  const s = shirushi, S = window.NISHIO_SHIRUSHI, Y = window.NISHIO_YOUKOSO;
  if (!S || !Y || worldMode || driving || rp.x === null) return;
  if (!s.list) { try { s.list = S.clean(JSON.parse(localStorage.getItem(S.KEY))); } catch (e) { s.list = []; } }
  if (/西尾/.test(here.city || '')) {
    const a = Y.areaOf(here.city, here.town), r = a ? S.add(s.list, a) : null;
    if (r && r.added) {
      s.list = r.list; s.pop = a; s.t0 = now;
      try { localStorage.setItem(S.KEY, JSON.stringify(s.list)); } catch (e) { /* noop */ }
      s.say = [now + S.DELAY, S.say(s.list.length, a)];
      if (G.track) G.track('kome_shirushi', { area: a, n: s.list.length });
    }
  }
  if (s.say && now >= s.say[0] && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(s.say[1], 3000, 'happy'); s.say = null; }
  if (!s.list.length || gbOn || asleep) return;
  const q = Math.max(1, Math.round(u * 0.35)), step = Math.round(6.5 * u), x0 = Math.round(hx + 15 * u), foot = Math.round(by + 8 * u);
  S.AREAS.filter(a => s.list.includes(a.id)).forEach((a, i) => {
    const pop = a.id === s.pop ? Math.min(1, (now - s.t0) / S.POP) : 1, bounce = pop < 1 ? Math.sin(pop * Math.PI) * 5 * u : 0;
    const px = x0 + i * step, top = Math.round(foot - 11 * u * Math.min(1, pop * 2) - bounce), fw = Math.round(5 * u), fh = Math.round(4.5 * u);
    ctx.fillStyle = '#2b1a0c'; ctx.fillRect(px - q, top - q, 2 * q, foot - top + q);   // さお（ふち）
    ctx.fillStyle = '#8a5a2b'; ctx.fillRect(px - q + Math.round(q / 2), top, Math.max(1, q - 1), foot - top);
    if (pop < 0.5) return;
    const fx = px + q, fy = top + q;
    ctx.fillStyle = '#2b1a0c'; ctx.fillRect(fx - q, fy - q, fw + 2 * q, fh + 2 * q);   // 旗（ふち）
    ctx.fillStyle = a.color; ctx.fillRect(fx, fy, fw, fh);
    drawNakama(Math.round(fx + fw / 2), Math.round(fy + fh / 2), Math.max(1, Math.round(u * 0.3)), a.emblem, 0, true);
  });
  s.drawn++; dirty = true;
}
// お米つぶの ものさし（monosashi.js）：西尾市の 中を 転がった 道のり（roll.d）を 黄金堤の 長さ（180m）で はかる。お米の 左よこに 小さな 堤の めもりが 出て、転がるほど 金色に たまり、180mごとに ひと言。
// 道のりは この 端末に おぼえる（nsg_monosashi）。転がるのを やめて 4秒で 消える・ねむって いる あいだと ゲームボーイの4色では 描かない・西尾市の 外では 数えない
const monosashi = { total: null, lastD: null, last: 0, saved: 0, show: 0, pop: 0, say: null, drawn: 0 };   // total：m。lastD：前の roll.d。pop：1本 できた 時刻。drawn：描いた 数（テスト用）
function monosashiStep(hx, by, u, now, asleep) {
  const m = monosashi, M = window.NISHIO_MONOSASHI;
  if (!M || worldMode || driving || rp.x === null) { m.lastD = null; return; }
  if (m.total === null) { try { m.total = M.clean(JSON.parse(localStorage.getItem(M.KEY))); } catch (e) { m.total = 0; } }
  const dd = m.lastD === null ? 0 : roll.d - m.lastD;
  m.lastD = roll.d;
  if (dd > 0 && /西尾/.test(here.city || '')) {
    const r = M.add(m.total, dd * TILE_M);
    m.total = r.total; m.show = now + M.SHOW;
    if (r.born > 0) {
      m.pop = now; m.show = now + M.SHOW + M.POP;
      m.say = [now + 600, M.say(M.gauge(m.total).n)];
      if (G.track) G.track('kome_monosashi', { n: M.gauge(m.total).n });
    }
    if (now - m.saved > 5000 || r.born > 0) { m.saved = now; try { localStorage.setItem(M.KEY, String(Math.round(m.total * 10) / 10)); } catch (e) { /* noop */ } }
  }
  if (m.say && now >= m.say[0] && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(m.say[1], 3000, 'happy'); m.say = null; }
  if (gbOn || asleep || now > m.show || !m.total) return;
  const g = M.gauge(m.total), q = Math.max(1, Math.round(u * 0.35)), w = Math.round(13 * u), h = Math.round(4 * u), x0 = Math.round(hx - 15 * u - w), foot = Math.round(by + 8 * u);
  const lit = m.pop && now - m.pop < M.POP ? Math.sin((now - m.pop) / M.POP * Math.PI * 3) > 0 : false;   // できた ばかりは ぴかぴか
  ctx.globalAlpha = Math.min(1, (m.show - now) / 400);
  ctx.fillStyle = '#2b1a0c'; ctx.fillRect(x0 - q, foot - h - q, w + 2 * q, h + 2 * q);   // 堤の ふち
  ctx.fillStyle = '#c9b48a'; ctx.fillRect(x0, foot - h, w, h);   // 堤の 土
  ctx.fillStyle = lit ? '#fff3a0' : '#e0b030'; ctx.fillRect(x0, foot - h, Math.round(w * (m.pop && now - m.pop < M.POP ? 1 : g.frac)), h);   // 金色が 左から たまる
  ctx.fillStyle = '#fff'; ctx.font = `bold ${Math.round(3.4 * u)}px "DotGothic16", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
  ctx.fillText(g.n ? '堤' + g.n + '本' : '堤', x0 + w / 2, foot - h - 2 * q);
  ctx.globalAlpha = 1;
  m.drawn++; dirty = true;
}
// お米つぶの おかえり（okaeri.js）：しばらく あいだを あけて もどると、西尾市に 入った とき お米が「おかえり。3日ぶりだね」と むかえ、いる 地区の 名物が お米の よこに ぴょこんと 出て ひと言。ひと回の あそびに 1回だけ。
// 最後に あそんだ 日は この 端末に おぼえる（nsg_okaeri）。名物と 地区の 名前は ようこそ（youkoso.js）・たびのしるし（shirushi.js）を 共用。ゲームボーイの4色・ねむって いる あいだは 名物を 描かない
const okaeri = { prev: null, saved: 0, done: false, cur: null, t0: 0, drawn: 0 };   // prev：前に あそんだ 時刻（まだ 読んでいない＝null）。cur：出して いる 名物。drawn：描いた 数（テスト用）
function okaeriStep(hx, by, u, now, asleep) {
  const o = okaeri, K = window.NISHIO_OKAERI, Y = window.NISHIO_YOUKOSO, S = window.NISHIO_SHIRUSHI;
  if (!K || !Y || !S || worldMode || driving || rp.x === null) return;
  const wall = Date.now();
  if (o.prev === null) { try { o.prev = K.clean(JSON.parse(localStorage.getItem(K.KEY))); } catch (e) { o.prev = 0; } }
  if (now - o.saved > K.SAVE) { o.saved = now; try { localStorage.setItem(K.KEY, String(wall)); } catch (e) { /* noop */ } }
  if (!o.done && /西尾/.test(here.city || '')) {
    const a = Y.areaOf(here.city, here.town), n = K.days(o.prev, wall);
    if (!n) { if (a) o.done = true; }   // はじめて・同じ日は むかえない（ひと回の あそびで 1回だけ しらべる）
    else if (a && !asleep && !mapCovered() && howtoEl.hidden && now >= riceBub.until) {
      const d = Y.pick(a, new Date().getMonth() + 1, ''), ar = S.AREAS.find(x => x.id === a);
      o.done = true;
      if (d && ar) {
        o.cur = d; o.t0 = now;
        riceSay(K.say(n, ar.name, d.name), 4000, 'happy');
        if (G.track) G.track('kome_okaeri', { area: a, days: n });
      }
    }
  }
  if (!o.cur) return;
  const age = now - o.t0;
  if (age > K.SHOW) { o.cur = null; return; }
  if (gbOn || asleep) return;
  const pop = Math.min(1, age / 500), hop = calmMotion ? 0 : Math.abs(Math.sin(now / 240)) * 2.5 * u, fade = Math.min(1, (K.SHOW - age) / 600);
  ctx.globalAlpha = fade;
  drawNakama(Math.round(hx + 16 * u), Math.round(by + 4 * u - hop - Math.sin(pop * Math.PI) * 4 * u), Math.max(1, Math.round(u * 0.9)), o.cur.id, 0, false);
  ctx.globalAlpha = 1;
  o.drawn++; dirty = true;
}
// お米つぶの ふるさと（furusato.js）：転がって 西尾市の 外（となりの 市町）に 出ると、お米の よこに 西尾の 方角を さす 矢じるしが 名物を かかえて 出て、お米が「岡崎市に 来たよ。西尾は あっちだよ」と ひと言。
// 方角は いちばん 近い 地区の 中心（G.areas）。西尾市に もどるか 1分たつと 消える・出した あとは 2分は くりかえさない。ゲームボーイの4色・ねむって いる あいだは 描かない
const furusato = { out0: 0, shown0: 0, last: -1e9, cur: null, said: false, drawn: 0 };   // out0：外に 出た 時刻（0＝中）。cur：{ item, ang }。drawn：描いた 数（テスト用）
function furusatoStep(hx, by, u, now, asleep) {
  const f = furusato, K = window.NISHIO_FURUSATO;
  if (!K || worldMode || driving || rp.x === null || !K.outside(here.city)) {   // 西尾市の 中（か 遊びかたが かわった）：しまう
    f.out0 = 0; f.cur = null; f.said = false;
    return;
  }
  if (!f.out0) f.out0 = now;
  if (!f.cur && now - f.out0 >= K.WAIT && now - f.last >= K.COOL && !asleep && !mapCovered()) {
    const ll = toLatLng(rp.x, rp.y), n = K.nearest(ll.lat, ll.lng, G.areas), item = n && K.pick(n.area);
    if (item) {
      f.cur = { item, ang: n.ang }; f.shown0 = now; f.last = now; f.said = false;
      if (G.track) G.track('kome_furusato', { area: n.area });
    }
  }
  if (!f.cur) return;
  if (now - f.shown0 > K.SHOW) { f.cur = null; return; }
  if (!f.said && howtoEl.hidden && now >= riceBub.until && !asleep && !mapCovered()) { riceSay(K.say(here.city, f.cur.item), 3500, 'happy'); f.said = true; }
  if (gbOn || asleep) return;
  const ll = toLatLng(rp.x, rp.y), n = K.nearest(ll.lat, ll.lng, G.areas);
  if (n) f.cur.ang = n.ang;   // 転がると 方角も かわる
  const a = f.cur.ang, r = 17 * u, bob = calmMotion ? 0 : Math.sin(now / 320) * 1.2 * u;
  const cx = Math.round(hx + Math.cos(a) * r), cy = Math.round(by + Math.sin(a) * r * 0.8 + bob);
  const fade = Math.min(1, (now - f.shown0) / 500, (K.SHOW - (now - f.shown0)) / 800);
  ctx.globalAlpha = Math.max(0, fade);
  const q = Math.max(1, Math.round(u * 0.5)), tip = [cx + Math.cos(a) * 5 * u, cy + Math.sin(a) * 5 * u], nx = -Math.sin(a), ny = Math.cos(a);
  ctx.fillStyle = '#2b1a0c';   // 矢じるし：ふち → 金色
  for (const [grow, col] of [[q, '#2b1a0c'], [0, '#e0b030']]) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(tip[0] + Math.cos(a) * grow, tip[1] + Math.sin(a) * grow);
    ctx.lineTo(cx + nx * (3 * u + grow), cy + ny * (3 * u + grow));
    ctx.lineTo(cx - nx * (3 * u + grow), cy - ny * (3 * u + grow));
    ctx.closePath(); ctx.fill();
  }
  drawNakama(Math.round(cx - Math.cos(a) * 5 * u), Math.round(cy - Math.sin(a) * 5 * u), Math.max(1, Math.round(u * 0.9)), f.cur.item.id, 0, false);   // 名物は 矢じるしの うしろ
  ctx.globalAlpha = 1;
  f.drawn++; dirty = true;
}
// お米つぶの かげえ（kage.js）：じっと 止まって いると、足もとの 影の となりに、いる 町と 月に 合った 名物の 影が すうっと のびる。7秒ごとに つぎの 影。動くと すっと 消える。
// 影は drawNakama を 小さな 絵に 描いて 黒く ぬり、ひらたく のばして 貼る（絵は 1つずつ しまっておく）。ゲームボーイの4色・夜（めぐりの 時間）・ねむって いる間は 出さない
const kage = { cur: null, last: '', still0: 0, t0: 0, chk: 0, said: false, drawn: 0, pics: {} };   // drawn：描いた 数（テスト用）
function kagePic(id, q) {   // 名物の 黒い 影の 絵（16×16 の 点を q 倍に したもの）
  const key = id + q;
  if (kage.pics[key]) return kage.pics[key];
  const c = document.createElement('canvas'); c.width = c.height = 16 * q;
  const k = ctx, g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  ctx = g;
  try { drawNakama(8 * q, 8 * q, q, id, 0, true); } finally { ctx = k; }
  g.globalCompositeOperation = 'source-in'; g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
  return (kage.pics[key] = c);
}
function kageDraw(hx, sy, shw, u, now, still) {   // sy：影の 高さ。shw：影の はば
  const k = kage;
  if (!window.NISHIO_KAGE || !still || gbOn || worldMode || driving || rp.x === null || nightLevel() >= 1 || roll.idle > 12) { k.cur = null; k.still0 = 0; k.said = false; return; }
  if (!k.still0) k.still0 = now;
  if (now - k.still0 < window.NISHIO_KAGE.STILL) return;
  if (now >= k.chk) {   // 0.5秒に 1回：町に 合う 影を たしかめる（7秒たったら つぎの 影）
    k.chk = now + 500;
    if (!k.cur || now - k.t0 >= window.NISHIO_KAGE.EACH) {
      const c = kasaFind(), d = c ? window.NISHIO_KAGE.next(Object.assign(c, { month: new Date().getMonth() + 1 }), k.last) : null;
      if (!d) { k.cur = null; return; }
      k.cur = d; k.last = d.id; k.t0 = now;
      if (G.track) G.track('kome_kage', { id: d.id });
      if (!k.said && !mapCovered() && howtoEl.hidden && now >= riceBub.until) { riceSay(d.say, 2400, 'happy'); k.said = true; }
    }
  }
  if (!k.cur) return;
  const q = Math.max(1, Math.round(u * 0.9)), age = now - k.t0, fade = Math.min(1, age / 700) * Math.min(1, (window.NISHIO_KAGE.EACH - age) / 500 + 0.0001);
  const pic = kagePic(k.cur.id, q), dw = 16 * q * 1.3, dh = 16 * q * 0.38, grow = calmMotion ? 1 : Math.min(1, 0.3 + age / 700);   // すうっと のびる
  ctx.globalAlpha = 0.26 * Math.max(0, fade);
  ctx.drawImage(pic, Math.round(hx + shw * 0.45), Math.round(sy - dh * 0.5), Math.round(dw * grow), Math.round(dh));
  ctx.globalAlpha = 1;
  k.drawn++; dirty = true;
}
function nakamaStep(now, ox, oy, T, w, h, dpr) {
  if (worldMode || driving || rp.x === null) { nakama.n = null; return; }
  const sp = Math.hypot(rp.vx || 0, rp.vy || 0);
  if (!nakama.n && now > otomo.next && sp > 1.5 && !mapCovered() && window.NISHIO_OTOMO && !firstWalk() && LU && howtoEl.hidden && !sightBusy() && now > riceBub.until + 2000) {   // 町の おとも（otomo.js）
    if (!otomo.next) otomo.next = now + 6000;   // はじめは 6秒 転がってから（サイクル102。サイクル145で はじめてのさんぽの後へずらした：ゲート解除後の初回待ち）
    else {
      const ll = toLatLng(rp.x, rp.y);
      let near = '';
      for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) near += luAt(ll.lat + a * LU.dLat, ll.lng + b * LU.dLng);   // まわり100mメッシュ9つ
      const o = window.NISHIO_OTOMO.pick({ city: here.city, town: here.town, near, month: new Date().getMonth() + 1 }, otomo.last);
      if (!o) otomo.next = now + 8000;
      else {
        otomo.next = now + 60000 + Math.random() * 40000; otomo.last = o.id; nakama.next = now + NAKAMA_CD;
        const bx = rp.vx >= 0 ? -1.5 : 1.5;   // お米の うしろから ころんと 出て くる
        nakama.n = { kind: o.id, x: rp.x + bx, y: rp.y, t0: now, last: now, ang: 0, stop: 0 };
        riceSay(o.say, 2400, 'happy');
        if (G.track) G.track('kome_otomo', { id: o.id });
      }
    }
  }
  if (!nakama.n && now > nakama.next && sp > 1.5 && !mapCovered() && nakamaKinds().length && ambN() < AMB_MAX) {   // 畑・温室・農地の となりを 転がって いる とき
    const x = Math.floor(rp.x), y = Math.floor(rp.y), farm = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([dx, dy]) => [C.V, C.N, C.U].includes(codeAt(x + dx, y + dy)));
    if (farm) { nakama.next = now + NAKAMA_CD + Math.random() * NAKAMA_CD; nakama.n = { kind: nakamaKind(), x: x + 0.5 + farm[0], y: y + 0.5 + farm[1], t0: now, last: now, ang: 0, stop: 0 }; }
  }
  const n = nakama.n;
  if (!n) return;
  const dt = Math.min(0.1, (now - n.last) / 1000); n.last = now;
  if (n.stop) { if (now - n.stop > 700) { nakama.n = null; return; } }
  else if (now - n.t0 > NAKAMA_FOLLOW) n.stop = now;
  else {   // お米の すこし うしろへ ころころ（はなれすぎたら はやく）
    const dx = rp.x - n.x, dy = rp.y - n.y, d = Math.hypot(dx, dy), want = Math.max(0, d - 1.1), v = Math.min(6, want * 3);
    if (d > 0.01) { n.x += dx / d * v * dt; n.y += dy / d * v * dt; n.ang += (dx >= 0 ? 1 : -1) * v * dt / 0.45; }
  }
  const hop = n.stop ? Math.sin(Math.min(1, (now - n.stop) / 700) * Math.PI) * T * 0.5 : 0;
  ctx.globalAlpha = n.stop ? Math.max(0, 1 - (now - n.stop) / 700) : 1;
  { const [X, Y] = typeof v3At === 'function' ? v3At(Math.round(ox + n.x * T), Math.round(oy + n.y * T - hop)) : [Math.round(ox + n.x * T), Math.round(oy + n.y * T - hop)], u = Math.max(Math.round(2 * dpr), Math.round(T / 16)); if (!drawKoroArt(X, Y, u, n.kind, n.ang)) drawNakama(X, Y, u, n.kind, n.ang); }   // Blender の 絵（読めるまでは 手描き）
  ctx.globalAlpha = 1;
  dirty = true;
}
// お米つぶの であい（deai.js）：転がって いる 最中、いる 所に 合った 西尾の 生きものが お米の 前に 姿を 見せる。お米は にこにこ顔で ひと言、
// 生きものは ぴょこぴょこ して、しばらくして はねて いなくなる。80〜140秒に 1回まで（はじめは 25秒後）・前と 同じ 生きものは つづけない・西尾市の 中だけ
const DEAI_STAY = 4200, DEAI_GO = 600;
const deai = { next: 0, last: '', d: null, drawn: 0 };   // drawn：描いた 数（テスト用）
function deaiStep(now, ox, oy, T) {
  if (worldMode || driving || rp.x === null) { deai.d = null; return; }
  const sp = Math.hypot(rp.vx || 0, rp.vy || 0);
  if (!deai.d && now > deai.next && sp > 1.5 && !mapCovered() && window.NISHIO_DEAI && !firstWalk() && LU && howtoEl.hidden && !sightBusy() && !nakama.n && now > riceBub.until + 2500) {
    if (!deai.next) deai.next = now + 10000;   // はじめは 10秒 転がってから（サイクル102。サイクル145で はじめてのさんぽの後へずらした：ゲート解除後の初回待ち）
    else {
      const ll = toLatLng(rp.x, rp.y);
      let near = '';
      for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) near += luAt(ll.lat + a * LU.dLat, ll.lng + b * LU.dLng);   // まわり100mメッシュ9つ
      const e = window.NISHIO_DEAI.pick({ city: here.city, town: here.town, land: luAt(ll.lat, ll.lng), near, month: new Date().getMonth() + 1 }, deai.last);
      if (!e) deai.next = now + 8000;
      else {
        deai.next = now + 80000 + Math.random() * 60000; deai.last = e.id;
        const m = sp || 1, fx = rp.vx / m, fy = rp.vy / m;   // お米の 進む 先の すこし 前（動いて いない ときは 右）
        deai.d = { id: e.id, x: rp.x + (sp ? fx : 1) * 2.6, y: rp.y + (sp ? fy : 0) * 2.6, t0: now };
        riceSay(e.say, 2600, 'happy');
        if (G.track) G.track('kome_deai', { id: e.id });
      }
    }
  }
  const d = deai.d;
  if (!d) return;
  const age = now - d.t0;
  if (age > DEAI_STAY + DEAI_GO) { deai.d = null; return; }
  const out = age > DEAI_STAY ? (age - DEAI_STAY) / DEAI_GO : 0;   // いなくなる：ぴょんと はねて うすく なる
  const hop = out ? Math.sin(out * Math.PI) * T * 0.7 : calmMotion ? 0 : Math.round(Math.max(0, Math.sin(age / 380)) * T * 0.12);
  ctx.globalAlpha = Math.min(1, age / 300) * (1 - out);
  const dq = typeof v3At === 'function' ? v3At(ox + d.x * T, oy + d.y * T) : [ox + d.x * T, oy + d.y * T];
  ctx.drawImage(critterSprites[d.id], Math.round(dq[0] - T / 2), Math.round(dq[1] - T / 2 - hop), T, T);
  ctx.globalAlpha = 1;
  deai.drawn++; dirty = true;
}
// お米つぶの こぼれもの（kobore.js）：転がって いる 最中、いる 町と 月に 合った 西尾の 名物を、お米が 道に ぽろぽろ こぼす。小さく ふわっと 舞って 消える。
// 1.4〜2.6秒に 1つ・同時に 3つまで・西尾市の 中だけ（ことばは なし。おとも・にもつ・ゆめとは ちがい、転がる 動きの 跡）
const KOBORE_LIFE = 2200, KOBORE_MAX = 3;
const kobore = { list: [], next: 0, drawn: 0 };   // drawn：描いた 数（テスト用）
function koboreStep(now, ox, oy, T, dpr) {
  if (worldMode || driving || rp.x === null || !window.NISHIO_KOBORE || !LU) { kobore.list.length = 0; return; }
  const sp = Math.hypot(rp.vx || 0, rp.vy || 0);
  if (now > kobore.next && sp > 1.5 && kobore.list.length < KOBORE_MAX && !mapCovered()) {
    kobore.next = now + 1400 + Math.random() * 1200;
    const ll = toLatLng(rp.x, rp.y);
    let near = '';
    for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) near += luAt(ll.lat + a * LU.dLat, ll.lng + b * LU.dLng);   // まわり100mメッシュ9つ
    const k = window.NISHIO_KOBORE.pick({ city: here.city, town: here.town, near, month: new Date().getMonth() + 1 });
    if (k) {
      kobore.list.push({ id: k.id, x: rp.x + (Math.random() - 0.5) * 0.6, y: rp.y - 0.5, t0: now, side: Math.random() < 0.5 ? -1 : 1 });
      if (G.track) G.track('kome_kobore', { id: k.id });
    }
  }
  kobore.list = kobore.list.filter(p => now - p.t0 < KOBORE_LIFE);
  const q = Math.max(1, Math.round(Math.max(Math.round(2 * dpr), Math.round(T / 16)) * 0.5));
  for (const p of kobore.list) {
    const t = (now - p.t0) / KOBORE_LIFE, sway = calmMotion ? 0 : Math.sin(t * 5) * 0.25 * p.side;
    ctx.globalAlpha = Math.min(1, t * 6) * (1 - t * t);
    const kq = typeof v3At === 'function' ? v3At(Math.round(ox + (p.x + sway) * T), Math.round(oy + (p.y + t * 1.1) * T)) : [Math.round(ox + (p.x + sway) * T), Math.round(oy + (p.y + t * 1.1) * T)];
    drawNakama(kq[0], kq[1], q, p.id, calmMotion ? 0 : t * 4 * p.side);
    kobore.drawn++;
  }
  ctx.globalAlpha = 1;
  if (kobore.list.length) dirty = true;
}
// 物干しの せんたくもの（夜の 改善 6。運営者の声「文字は減らして素朴なかわいさと平和さを散りばめる」）：昼（日本時間 8〜16時）、雨・雪で ない 日は、
// 家の マス（住宅地・町）に ところどころ（29マスに 1つほど）物干しが 出て、タオル・シャツ・くつしたが 風に ゆらゆら。めいろでは 道と 生け垣から はなれた 所だけ。文字は なし
const sentaku = { n: 0 };
function sentakuOn(wx = window.NISHIO_WEATHER && window.NISHIO_WEATHER.current) {
  if (wx && (wx.kind === 'rain' || wx.kind === 'snow')) return false;
  const hr = new Date(Date.now() + 9 * 3600000).getUTCHours();
  return hr >= 8 && hr < 16 && !(nightOn && nightLevel() > 0);
}
function drawSentaku(X, Y, p, now, seed) {   // (X, Y) を 左上に、16×14 点の 物干し（2本の 柱・1本の ひも・3まいの ほしもの）。p は 1点の 大きさ
  if (typeof v3Pos !== 'undefined' && v3Pos) [X, Y] = v3Pos(X, Y);
  const px = (x, y, w0, h0, c) => { ctx.fillStyle = c; ctx.fillRect(X + x * p, Y + y * p, w0 * p, h0 * p); };
  px(1, 3, 1, 11, '#6b5a48'); px(14, 3, 1, 11, '#6b5a48'); px(1, 4, 14, 1, '#e8e4dc');   // 柱と ひも
  const items = [[3, ['#ffffff', '#d8dde6'], 3, 5], [7, ['#9cc8f0', '#6fa4d6'], 4, 4], [12, ['#f4b8c8', '#d890a6'], 2, 3]];   // タオル・シャツ・くつした
  items.forEach(([x, [c, sh], w0, h0], i) => {
    const sway = Math.round(Math.sin(now / 520 + i * 1.7 + seed) * 1);   // 下の はしが 風で 左右に
    px(x, 5, w0, h0 - 1, c); px(x + sway, 5 + h0 - 1, w0, 1, sh);
    if (i === 1) { px(x - 1, 5, 1, 2, c); px(x + w0, 5, 1, 2, c); }   // シャツの そで
    px(x, 4, 1, 1, '#c8a040'); px(x + w0 - 1, 4, 1, 1, '#c8a040');   // せんたくばさみ
  });
}
function sentakuStep(now, ox, oy, T, w, h, dpr) {
  sentaku.n = 0;
  if (worldMode || driving || !sentakuOn()) return;
  const tx0 = Math.floor(-ox / T), ty0 = Math.floor(-oy / T), tx1 = Math.ceil((w - ox) / T), ty1 = Math.ceil((h - oy) / T), maze = mazeOn();
  for (let ty = ty0; ty <= ty1 && sentaku.n < 3; ty++) for (let tx = tx0; tx <= tx1 && sentaku.n < 3; tx++) {   // 1画面に 3つまで（まれで 小さく。はじめは 12で、めいろでは 6つ 見えた）
    const c = codeAt(tx, ty);
    if (c !== C.Q && c !== C.T) continue;
    const hh = Math.imul(tx, 2246822519) ^ Math.imul(ty, 3266489917), u = (hh ^ (hh >>> 15)) >>> 0;
    if (u % 29) continue;
    if (rp.x !== null && Math.hypot(tx + 0.5 - rp.x, ty + 0.5 - rp.y) < 1.5) continue;   // お米の 上には かさねない
    if (maze) { const q = mzNear(tx + 0.5, ty + 0.5); if (!q || q.d < MZ_TUBE + MZ_HEDGE + 1.2) continue; }   // 道・生け垣の 上には 出さない（絵は 1マス半ほど）
    const p = Math.max(Math.round(1.5 * dpr), Math.round(T / 16));   // めいろは 地図を 小さく 描くので、マスに 合わせると 数点に なって 見えない（すずめ・虫と 同じく 画面の 細かさから）
    drawSentaku(Math.round(ox + (tx + 0.5) * T - 8 * p), Math.round(oy + (ty + 0.5) * T - 8 * p), p, now, u % 7);
    sentaku.n++;
  }
  if (sentaku.n) dirty = true;
}
// どんぐりも ころころ（夜の 改善 5。運営者の声「文字は減らして素朴なかわいさと平和さを散りばめる」）：秋（10〜11月）、お米が 森・公園の となりを
// 転がると、木から どんぐりが 1つ ころんと 落ちて、ぽんと はねて 少し ころころ 転がり、止まって しばらく すると 消える（25〜50秒に 1回）。
// 西尾の 森にも コナラ・アベマキの どんぐり（西尾市「いきものふれあいの里だより」令和6年10月号・令和8年7月号）。文字・ポイントは なし・ぶつからない
const DONGURI_LIFE = 7000, DONGURI_CD = 25000;
const donguri = { d: null, next: 0 };
const donguriSeason = () => { const mo = new Date().getMonth() + 1; return mo === 10 || mo === 11; };
function drawDonguri(x, y, u, ang) {
  if (typeof v3Pos !== 'undefined' && v3Pos) [x, y] = v3Pos(x, y);
  if (drawKoroArt(x, y, u, 'donguri', ang)) return;   // Blender の 絵（読めるまでは 下の 手描き）
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const px = (cx, cy, cw, ch, c) => { ctx.fillStyle = c; ctx.fillRect(cx * u, cy * u, cw * u, ch * u); };
  const parts = [[-2, -1, 4, 4, '#a8682e'], [-1, 3, 2, 1, '#a8682e'], [-3, -2, 6, 2, '#6b4a2a'], [-1, -3, 2, 1, '#6b4a2a'], [0, -4, 1, 1, '#4a321c']];   // 実・ぼうし（はかま）・へた
  for (const [cx, cy, cw, ch] of parts) px(cx - 1, cy - 1, cw + 2, ch + 2, '#2b1a0c');
  for (const [cx, cy, cw, ch, c] of parts) px(cx, cy, cw, ch, c);
  px(-2, -2, 1, 1, '#8a6440'); px(1, -2, 1, 1, '#8a6440');   // ぼうしの うろこ
  px(-1, 0, 1, 2, '#d39a5a');   // てかり
  ctx.restore();
}
const donBlocked = (x, y) => { if (rollBlocked(x, y)) return true; if (!mazeOn()) return false; const q = mzNear(x, y); return !!q && q.d > MZ_TUBE - 0.15; };   // めいろでは 生け垣（道すじの 筒の 外）も（どんぐりの 大きさ ぶん 内がわまで。Codex の 指摘）
function donguriStep(now, ox, oy, T, w, h, dpr) {
  if (worldMode || driving || rp.x === null || !donguriSeason()) { donguri.d = null; return; }
  const sp = Math.hypot(rp.vx || 0, rp.vy || 0);
  if (!donguri.d && now > donguri.next && sp > 1.2 && !mapCovered() && ambN() < AMB_MAX) {
    const x = Math.floor(rp.x), y = Math.floor(rp.y), tree = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([dx, dy]) => { const c = codeAt(x + dx, y + dy); return c === C.W || c === C.P; });
    if (tree) {
      donguri.next = now + DONGURI_CD + Math.random() * DONGURI_CD;
      const side = Math.random() < 0.5 ? -1 : 1, [tx, ty] = tree, sx = ty ? side : 0, sy = tx ? side : 0;   // 木の ほうから 道へ、少し 横へ ころがる
      // 落ちる 所は お米から 0.8マス はなれた 通れる 所（木の がわ → 横 → ななめ）。お米に かさなる・生け垣や 建物の 上 なら 落とさない（Codex の 指摘）
      const at = [[tx, ty], [sx, sy], [-sx, -sy], [tx + sx, ty + sy], [tx - sx, ty - sy]].map(([a, b]) => { const n = Math.hypot(a, b) || 1; return [rp.x + a / n * 0.8, rp.y + b / n * 0.8]; }).find(([a, b]) => !donBlocked(a, b));
      if (at) donguri.d = { x: at[0], y: at[1], vx: -tx * 0.6 + sx * 1.3, vy: -ty * 0.6 + sy * 1.3, t0: now, last: now, ang: 0 };
    }
  }
  const d = donguri.d;
  if (!d) return;
  const age = now - d.t0, dt = Math.min(0.1, (now - d.last) / 1000); d.last = now;
  if (age > DONGURI_LIFE) { donguri.d = null; return; }
  const fall = Math.max(0, 1 - age / 350);   // 0.35秒で 上から ぽとん
  if (!fall) {   // ころころ（だんだん ゆっくり。生け垣・建物の 手前で 止まる）
    const nx = d.x + d.vx * dt, ny = d.y + d.vy * dt;
    if (donBlocked(nx, ny) || Math.hypot(nx - rp.x, ny - rp.y) < 0.7) { d.vx = d.vy = 0; } else {   // 生け垣・建物と お米の 手前で 止まる（かさならない）
      d.x = nx; d.y = ny; d.ang += Math.hypot(d.vx, d.vy) * dt / 0.18 * Math.sign(d.vx || d.vy || 1);
    }
    const k = Math.pow(0.25, dt); d.vx *= k; d.vy *= k;
    if (Math.hypot(d.vx, d.vy) < 0.25) { const r = Math.round(d.ang / (Math.PI * 2)) * Math.PI * 2; d.ang += (r - d.ang) * Math.min(1, dt * 6); }   // 止まりぎわに ころんと たてに もどる
    const ox2 = d.x - rp.x, oy2 = d.y - rp.y, od = Math.hypot(ox2, oy2);
    if (od < 0.7) {   // あとから お米が 来て かさなったら、外へ おし出して ころんと 転がす（通れる 向きを、近い 向きから 順に さがす。めいろの 角では 1方向が 生け垣）
      const a0 = od > 0.01 ? Math.atan2(oy2, ox2) : 0;
      for (const da of [0, 0.8, -0.8, 1.6, -1.6, 2.4, -2.4, Math.PI]) {
        const ux = Math.cos(a0 + da), uy = Math.sin(a0 + da), qx = rp.x + ux * 0.72, qy = rp.y + uy * 0.72;
        if (donBlocked(qx, qy)) continue;
        d.x = qx; d.y = qy; const v = Math.max(0.8, Math.hypot(rp.vx || 0, rp.vy || 0) * 0.5); d.vx = ux * v; d.vy = uy * v;
        break;
      }
    }
  }
  const hop = age < 350 ? fall * T * 0.9 : age < 650 ? Math.sin((age - 350) / 300 * Math.PI) * T * 0.2 : 0;   // おちて、ぽんと 1回 はねる
  ctx.globalAlpha = age > DONGURI_LIFE - 600 ? Math.max(0, (DONGURI_LIFE - age) / 600) : 1;
  drawDonguri(Math.round(ox + d.x * T), Math.round(oy + d.y * T - hop), Math.max(Math.round(2 * dpr), Math.round(T / 18)), d.ang);
  ctx.globalAlpha = 1;
  dirty = true;
}
// 水べの さざなみ（夜の 改善 3。運営者の声「文字は減らして素朴なかわいさと平和さを散りばめる」）：お米が 川・池・海（三河湾・矢作古川 など）の
// となりを 転がると、水面に 小さな 輪が ぽわん と ひろがって 消える（0.35秒に 1つまで・0.9秒で 消える）。文字・音・ポイントは なし
const HAMON_MS = 900, HAMON_GAP = 350;
const hamon = { list: [], last: 0 };
const rollBloom = { list: [] };   // 景色に残る花の点々（rolltrail.js の bloom）。飾りだけで、得点・セーブには使わない
const rollPath = { list: [] };   // コロコロの跡（rolltrail.js）。画面の中だけの飾りで、得点・記録・セーブには使わない
let rollLineT0 = 0;   // 最初に転がり始めた時刻（光の点々が一本にそろう進み具合の起点）。飾りだけで、得点・記録・セーブには使わない
function hamonStep(now, ox, oy, T, w, h, dpr) {
  if (worldMode || driving || rp.x === null) { hamon.list.length = 0; return; }
  const sp = Math.hypot(rp.vx || 0, rp.vy || 0);
  if (sp > 1.2 && now - hamon.last > HAMON_GAP && !mapCovered()) {
    const x = Math.floor(rp.x), y = Math.floor(rp.y), wet = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([dx, dy]) => codeAt(x + dx, y + dy) === C.A);
    if (wet) { hamon.last = now; hamon.list.push({ x: rp.x + wet[0] * 0.7, y: rp.y + wet[1] * 0.7, t0: now }); if (hamon.list.length > 6) hamon.list.shift(); }
  }
  if (!hamon.list.length) return;
  const u = Math.max(Math.round(2 * dpr), Math.round(T / 16));
  hamon.list = hamon.list.filter(r => now - r.t0 < HAMON_MS);
  for (const r of hamon.list) {   // 点の 輪（四角い 点を 円に ならべる）。ひろがり ながら うすく
    const k = (now - r.t0) / HAMON_MS, R = T * (0.2 + 0.75 * k), cx = ox + r.x * T, cy = oy + r.y * T, n = Math.max(8, Math.round(R * 2 * Math.PI / (u * 1.6)));
    ctx.globalAlpha = 0.95 * Math.pow(1 - k, 0.7); ctx.fillStyle = '#ffffff';
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; ctx.fillRect(Math.round(cx + Math.cos(a) * R - u / 2), Math.round(cy + Math.sin(a) * R * 0.6 - u / 2), u, u); }   // 少し つぶした だ円（水面を ななめに 見る）
  }
  ctx.globalAlpha = 1;
  dirty = true;
}
function kaeruStep(now, ox, oy, T, w, h, dpr) {
  if (worldMode || driving || rp.x === null) { kaeru.list.length = 0; return; }
  if (!kaeru.list.length && now > kaeru.next && kaeruSeason() && !mapCovered() && ambN() < AMB_MAX) {   // 15〜30秒に 1回、まわり 3〜7マスの 田んぼの へりを さがす
    kaeru.next = now + 15000 + Math.random() * 15000;
    for (let k = 0; k < 16; k++) {
      const a = Math.random() * Math.PI * 2, r = 3 + Math.random() * 4, x = Math.floor(rp.x + Math.cos(a) * r), y = Math.floor(rp.y + Math.sin(a) * r);
      const sx = ox + x * T, sy = oy + y * T;
      if (sx < T || sy < T * 2 || sx > w - 2 * T || sy > h - 3 * T) continue;
      const paddy = (cx, cy) => PADDY_CODES.has(codeAt(cx, cy)), edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([dx, dy]) => !paddy(x + dx, y + dy));
      if (!paddy(x, y) || !edge) continue;   // 田んぼの へり（あぜ ぎわ）
      const n = Math.random() < 0.6 ? 1 : 2;
      for (let i = 0; i < n; i++) kaeru.list.push({ x: x + 0.5 + edge[0] * 0.3 + (i ? -edge[1] * 0.6 : 0), y: y + 0.5 + edge[1] * 0.3 + (i ? edge[0] * 0.6 : 0), t0: now, jump: 0, dir: edge[0] ? -edge[0] : (Math.random() < 0.5 ? -1 : 1), into: [-edge[0], -edge[1]], seed: Math.random() * 3000 });   // あぜの ほうを 向いて すわり、とぶ ときは 田んぼの なかへ
      break;
    }
  }
  if (!kaeru.list.length) return;
  const u = Math.max(Math.round(2 * dpr), Math.round(T / 16)), sp = Math.hypot(rp.vx || 0, rp.vy || 0);
  let plop = false;
  kaeru.list = kaeru.list.filter(f => {
    if (!f.jump && (now - f.t0 > KAERU_LIFE || (sp > 0.8 && Math.hypot(f.x - rp.x, f.y - rp.y) < KAERU_NEAR))) f.jump = now;
    let X = ox + f.x * T, Y = oy + f.y * T, pose = Math.floor((now + f.seed) / 1600) % 4 === 0 ? 1 : 0;
    if (f.jump) {
      const jt = (now - f.jump) / 1000;
      if (jt > 0.45) { plop = true; return false; }   // 田んぼの なかへ ぽちゃ
      X += f.into[0] * jt * T * 2.2; Y += f.into[1] * jt * T * 2.2 - Math.sin(jt / 0.45 * Math.PI) * T * 0.6; pose = 2;
    }
    drawKaeru(Math.round(X), Math.round(Y), u, f.jump && f.into[0] ? f.into[0] : f.dir, pose);
    return true;
  });
  if (plop) potyaSound();
  dirty = true;
}
function mushiStep(now, ox, oy, T, w, h, dpr) {
  if (worldMode || driving || rp.x === null) { mushi.m = null; return; }
  const kind = mushiKind();
  if (!mushi.m && kind && now > mushi.next && !mapCovered() && ambN() < AMB_MAX) {   // 25〜50秒に 1回、お米の まわり 3〜6マスに あらわれる
    mushi.next = now + 25000 + Math.random() * 25000;
    const a = Math.random() * Math.PI * 2, r = 3 + Math.random() * 3, x = rp.x + Math.cos(a) * r, y = rp.y + Math.sin(a) * r, sx = ox + x * T, sy = oy + y * T;
    if (sx > T && sy > T * 2 && sx < w - T && sy < h - 3 * T) mushi.m = { kind, x, y, vx: 0, vy: 0, t0: now, last: now, flee: 0, rest: 0, ph: Math.random() * 6 };
  }
  const m = mushi.m;
  if (!m) return;
  const dt = Math.min(0.1, (now - m.last) / 1000); m.last = now;
  const sp = Math.hypot(rp.vx || 0, rp.vy || 0), d = Math.hypot(m.x - rp.x, m.y - rp.y);
  if (!m.flee && (now - m.t0 > MUSHI_LIFE || (sp > 0.8 && d < MUSHI_NEAR))) { m.flee = now; const k = d || 1; m.vx = (m.x - rp.x) / k * 5; m.vy = (m.y - rp.y) / k * 5 - 2; }   // すっと はなれる
  if (m.flee) { if (now - m.flee > 1500) { mushi.m = null; return; } }
  else if (now < m.rest) { m.vx *= 0.8; m.vy *= 0.8; }   // 空中で ひと休み
  else {   // のんびり ふらふら（お米の まわりから はなれすぎない）
    const t = (now - m.t0) / 1000 + m.ph, tx = rp.x + Math.cos(t * 0.5) * 3.5, ty = rp.y - 1.5 + Math.sin(t * 0.7) * 2;
    m.vx += ((tx - m.x) * 0.6 - m.vx) * dt * 2; m.vy += ((ty - m.y) * 0.6 - m.vy) * dt * 2 + Math.sin(t * 6) * dt * (m.kind === 'chocho' ? 3 : 0.6);
    if (Math.random() < dt * 0.25) m.rest = now + 600 + Math.random() * 900;
  }
  m.x += m.vx * dt; m.y += m.vy * dt;
  drawMushi(Math.round(ox + m.x * T), Math.round(oy + m.y * T), Math.max(Math.round(2 * dpr), Math.round(T / 16)), m.kind, now, m.vx >= 0 ? 1 : -1);
  dirty = true;
}
function suzumeVisit(now) {   // ねむって いる お米の そばに 1〜2羽（お米の ほうを 向いて）。動き だすと いつもの ように とびたつ
  const side = Math.random() < 0.5 ? -1 : 1, n = Math.random() < 0.5 ? 1 : 2;
  suzume.list.length = 0;
  for (let i = 0; i < n; i++) suzume.list.push({ x: rp.x + side * (1.1 + i * 0.7), y: rp.y + 0.25 + i * 0.15, t0: now + i * 400, fly: 0, dir: -side, seed: Math.random() * 1000, v: true });   // v：お米が ねて いる 間は いっしょに いる
}
function suzumeStep(now, ox, oy, T, w, h, dpr) {
  if (worldMode || driving || rp.x === null) { suzume.list.length = 0; return; }
  if (!suzume.list.length && roll.kind === 'stop' && roll.idle > SUZUME_VISIT && now > suzume.visit && !mapCovered()) { suzume.visit = now + 30000; suzumeVisit(now); }   // お米が ねむって いると、そばに おりて くる（30秒に 1回まで）
  if (!suzume.list.length && now > suzume.next && !mapCovered() && ambN() < AMB_MAX) {   // 9〜18秒に 1回、まわり 3〜7マスの 田んぼ・草地など（画面の 中）を さがして おりる
    suzume.next = now + (ambFirstRetry(now, suzume.met) ? 3500 + Math.random() * 2500 : 9000 + Math.random() * 9000);
    const suzumeWasMet = suzume.met;   // サイクル101 Codex指摘：はじめて 出たら、つぎの 試行は 最初から ふつうの 間隔に もどす
    for (let k = 0; k < 14; k++) {
      const a = Math.random() * Math.PI * 2, r = 3 + Math.random() * 4, x = Math.floor(rp.x + Math.cos(a) * r), y = Math.floor(rp.y + Math.sin(a) * r);
      const sx = ox + x * T, sy = oy + y * T;
      if (sx < T || sy < T * 2 || sx > w - 2 * T || sy > h - 3 * T) continue;   // はしや 下の 札の 近くは さける
      const q = mazeOn() && mzNear(x + 0.5, y + 0.5);
      const c = codeAt(x, y), ground = ![C.B, C.A, C.W, C.Q, C.I, C.N, C.X].includes(c);   // 建物・水・森・家・工場・温室・まだ 読めて いない 所には おりない
      if (mazeOn() ? q && q.d > 1.15 && q.d < 1.9 && ground : SUZUME_AT().includes(c)) { suzumeSpawn(x, y, now); if (!suzumeWasMet) suzume.next = now + 9000 + Math.random() * 9000; break; }   // めいろでは 道の すぐ わき（生け垣の 外の 地面。道の 上では ごはんつぶの 印に、生け垣の 上では 葉に かさなって 見えなかった）
    }
  }
  if (!suzume.list.length) return;
  const u = Math.max(Math.round(2 * dpr), Math.round(T / 16)), sp = Math.hypot(rp.vx || 0, rp.vy || 0);   // 大きさは 画面の 細かさから（めいろは 地図を 小さく 描くので、マスに 合わせると 数点に なって 見えなかった）
  let chirp = false;
  suzume.list = suzume.list.filter(b => {
    if (now < b.t0) return true;
    const age = now - b.t0, peck = Math.floor((age + b.seed) / 450) % 3 === 0;
    if (!b.fly && ((age > SUZUME_LIFE && !(b.v && roll.kind === 'stop')) || (sp > 0.8 && Math.hypot(b.x - rp.x, b.y - rp.y) < SUZUME_NEAR))) {   // 1羽 とびたつと、みんな いっしょに（すこし ずつ おくれて）
      suzume.list.forEach((o, i) => { if (!o.fly) { o.fly = now + i * 90; o.dir = o.x < rp.x ? -1 : 1; } }); chirp = true;
    }
    let X = ox + b.x * T, Y = oy + b.y * T, pose = peck ? 1 : 0;
    if (b.fly) { const ft = Math.max(0, now - b.fly) / 1000; if (ft > 1.2) return false; X += b.dir * ft * T * 4; Y -= ft * T * 3 + ft * ft * T * 2; pose = Math.floor(ft * 12) % 2 ? 1 : 2; }   // お米から はなれる ほうへ、上へ
    drawSuzume(Math.round(X), Math.round(Y), u, b.dir, pose);
    return true;
  });
  if (chirp) chunSound();
  dirty = true;
}
const CRITTER_SURE = 100, CRITTER_FIRST_STEPS = 3, CRITTER_SOON_STEPS = 5, CRITTER_SOON_MS = 60000;
// のこりの数（マインスイーパーの「まわりに いくつ あるかの数字」から。数字があると 運まかせでなく 考えて開けられる）：
// 田んぼ・水べに入ったとき、いまの季節に そこで会える生きもののうち まだ手帳にない数を出す（どこに いるかは言わない）。
// 0 なら「ぜんぶ会えた」で、ほかの場所へ行く目安になる。同じ場所の知らせは 10分に1回まで。その日の出会いが おわったら出さない
// 知らせを出せた（または出すものがない）ら true。歩く地図が見えていない・窓やパネルの下・運転中なら false（次の1歩で もう一度）
// 水べが川・池・用水か、海か（国土数値情報の土地利用。まわり100mメッシュ9つに「海水域」があれば海）。土地利用が読めていないときは ''
function waterKind(lat, lng) {
  if (!LU) return '';
  const dLat = LU.dLat, dLng = LU.dLng;
  for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) if (luAt(lat + a * dLat, lng + b * dLng) === 'k') return 'umi';
  return 'kawa';
}
function critterCount(where) {
  const now = performance.now();
  if (!G.critterLeft || !active || worldMode || driving || mapCovered() || sightBusy()) return false;
  if (now - (critterS.told[where] || -6e5) < 6e5) return true;
  const c = G.critterLeft(where);
  if (!c || !c.all) return true;
  critterS.told[where] = now;
  const name = where === 'paddy' ? '🌾 田んぼ' : '💧 水べ';
  floatText(c.left ? `${name}：まだ会っていない生きもの ${c.left}` : `${name}：いまの季節の生きものは ぜんぶ会えた`);
  dirty = true;
  return true;
}
// 路地の行き止まり（NetHack の「通路が ぷつっと終わる所を しらべると 隠し扉が見つかる」）：道（C.R）が その マスで終わっている（大きな道・小道へも続いていない）。
// まわり8マスを ひとまわり見て、道が 1かたまり（となり合う2マスまで）だけなら 行き止まり。斜めに描いた道（strokeLine）は 角だけで つながるので、
// 上下左右だけで数えると 道のとちゅうも 行き止まりに見えてしまう（まわりが まだ読み込んでいない所なら 数えない）
const RING8 = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
function alleyEnd(x, y) {
  if (codeAt(x, y) !== C.R) return false;
  const on = [];
  for (const [dx, dy] of RING8) { const c = codeAt(x + dx, y + dy); if (c === C.X) return false; on.push(c === C.R || c === C.H || c === C.D); }   // 小道（C.D）へ続く所も つながっている
  const n = on.filter(Boolean).length, groups = on.filter((v, i) => v && !on[(i + 7) % 8]).length;   // ひとまわりで 道が始まる所の数＝かたまりの数
  return n >= 1 && n <= 2 && groups === 1;
}
// まだ しらべていない 行き止まりに、小さく はねる「？」（地形が「ここを しらべて」と教える）。見分けは まとまりを読みこむまで覚えておく（nbrCache）。
// その日の分（1日3回）を見つけおわったら出さない
function alleyHint(tx, ty) {
  const k = `alley:${tx},${ty}`;
  let e = nbrCache.get(k);
  if (e === undefined) { e = alleyEnd(tx, ty); nbrCache.set(k, e); }
  return e && !!G.alleyOpen && G.alleyOpen(tx, ty);
}
function drawAlleyHint(X, Y, T, now) {
  const u = Math.max(1, Math.round(T / 16)), bob = Math.round(Math.sin(now / 260) * u);
  ctx.font = `bold ${Math.round(T * 0.55)}px "DotGothic16", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#000'; for (const [dx, dy] of [[-u, 0], [u, 0], [0, -u], [0, u]]) ctx.fillText('?', X + T / 2 + dx, Y + T * 0.42 + bob + dy);
  ctx.fillStyle = '#ffe066'; ctx.fillText('?', X + T / 2, Y + T * 0.42 + bob);
}
// 水べで じっと見る（ポケモンの「釣りざおで、水べで出会えるものが ふえる」）：水の となりのマスで 4秒 止まっていると、水の中の生きものに出会う。
// 1.5秒で「👀 水の中を じっと見とる…」。動くまでは1回だけ。1日2回まで（生きもの手帳の1日の数にも入る。game.js の watchWater）
// 止まっているかは、見はじめた所から 半マス（4m）以上 動いていないか・転がしているなら お米が止まっているか で見る
// （同じマスの中を ゆっくり転がっていても 数えない。GPS の小さなゆれ では やりなおさない）
const watchS = { key: '', t: 0, done: false, told: false, ax: 0, ay: 0 };
function waterWatch(tgt, dt) {
  const tx = Math.floor(tgt.x), ty = Math.floor(tgt.y), key = `${tx},${ty}`;
  if (key !== watchS.key) { Object.assign(watchS, { key, t: 0, done: false, told: false, ax: tgt.x, ay: tgt.y }); return; }
  if (Math.hypot(tgt.x - watchS.ax, tgt.y - watchS.ay) > 0.5 || (rollOn && roll.v > 0.1)) { Object.assign(watchS, { t: 0, told: false, ax: tgt.x, ay: tgt.y }); return; }
  if (watchS.done || driving || mapCovered() || sightBusy() || BLOCK.has(codeAt(tx, ty)) || !G.watchOpen || !G.watchOpen()) return;
  const wet = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([dx, dy]) => codeAt(tx + dx, ty + dy) === C.A);
  if (!wet) return;
  watchS.t += dt;
  if (!watchS.told && watchS.t > 1.5) { watchS.told = true; floatText('👀 水の中を じっと見とる…'); }
  if (watchS.t < 4) return;
  watchS.done = true;
  const m = G.watchWater();
  if (m) { critterS.show = { id: m.id, x: tx + wet[0], y: ty + wet[1], t: performance.now() }; dirty = true; }
}
function critterStep(x, y) {
  if (driving) return;
  if (alleyEnd(x, y) && G.alleyFind && !mapCovered() && !sightBusy() && G.alleyFind(x, y, toLatLng(x + 0.5, y + 0.5))) { floatText('🔍 路地の奥'); dirty = true; }
  const near = codes => [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => codes.has(codeAt(x + dx, y + dy)));
  const where = near(PADDY_CODES) ? 'paddy' : !BLOCK.has(codeAt(x, y)) && near(new Set([C.A])) ? 'water' : '';
  if (where) critterS.steps++;   // 田んぼ・水べのイベントが始まる1歩も 出会いまでの歩数に数える
  if (where !== critterS.where && (!where || critterCount(where))) critterS.where = where;   // 知らせを出せなかったら、次の1歩で もう一度
  // はじめての出会いは かならず・待ちすぎない（マインスイーパーの「1手目で地雷を ふんで終わる」・ブロックくずしの「打ちだしてすぐ落とす」から。
  // はじめの1回の運の悪さで やめてしまわないように）：まだ1回も会っていなければ 3歩目で（ループ4サイクル107・最初の1分で会える）、会ったことがあっても 100歩で かならず出会う
  // （1/40 の運だけだと、10人に1人は 115歩より長く待っていた）
  if (!where || critterS.steps < CRITTER_FIRST_STEPS) return;
  const sure = critterS.steps >= CRITTER_SURE || !!(G.critterFirst && G.critterFirst());
  const soon = !critterS.metNow && critterS.steps >= CRITTER_SOON_STEPS && performance.now() < CRITTER_SOON_MS;
  const earlyOnly = critterS.steps < CRITTER_SURE && (soon || sure) && firstWalk();   // サイクル145：早出し分（107・108）だけが理由の出会いか（100歩の かならずは含まない）
  if (earlyOnly && (critterS.steps < 25 || Math.random() >= 1 / 40)) return;   // はじめてのさんぽの間は早出しを止め、通常の抽選（25歩・1/40）だけ残す   // ループ4サイクル108・また来た人も、開いて1分のあいだは 早く会える（その回の1度だけ）
  if (!sure && !soon && (critterS.steps < 25 || Math.random() >= 1 / 40)) return;
  if ((sure || soon) && (mapCovered() || sightBusy())) return;   // かならずの出会いは、窓・パネルを閉じたあとの1歩へ持ちこす
  critterS.steps = 0;
  critterS.metNow = true;
  const m = G.meetCritter(where);
  if (!m) return false;
  const spot = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [x + dx, y + dy]).find(([a, b]) => !npcAt(a, b)) || [x + 1, y];
  critterS.show = { id: m.id, x: spot[0], y: spot[1], t: performance.now() };
  dirty = true;
  return true;
}
const npcSprites = {};
for (const [k, col] of Object.entries(NPC_COLORS)) {
  const pal = { ...PAL, ...col };
  npcSprites[k] = [sprite(NPC_ROWS, false, pal), sprite(NPC_ROWS.map((r, i) => (i >= 13 ? NPC_ROWS[i] : r)).map((r, i) => i === 9 ? r.replace('a', 'c') : r), false, pal)];
}
// 人の立つマス：スポットからずらした位置が建物や水なら、近くの歩けるマスへ（地図を読み込んでから決める）
const npcTileCache = new Map();
function npcTile(n) {
  const key = `${n.id}:${n.lat}:${n.lng}`, c = npcTileCache.get(key);
  if (c && c.ok) return c;
  const p = toTile(n.lat, n.lng), x0 = Math.floor(p.x), y0 = Math.floor(p.y);
  const code = codeAt(x0, y0);
  if (code === C.X) return { x: x0, y: y0, ok: false };   // まだ地図を読み込んでいない
  let best = null;
  for (let r = 0; r <= 8 && !best; r++)
    for (let dy = -r; dy <= r && !best; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      if (!BLOCK.has(codeAt(x0 + dx, y0 + dy))) { best = { x: x0 + dx, y: y0 + dy, ok: true }; break; }
    }
  const t = best || { x: x0, y: y0, ok: true };
  npcTileCache.set(key, t);
  return t;
}
const npcAt = (tx, ty) => (G.npcs || []).find(n => { const t = npcTile(n); return t.x === tx && t.y === ty; });
// ゆるい めいろ：人は 道すじの わき（1マス ほど はなれた 所）に 立つので、お米の まん中（道すじから MZ_TUBE マス以内）は 人の マスに 入れない。
// めいろでは 人の まん中から MZ_NPC_HIT マス以内に 来たら こつん（通しの プレイ確認で 分かった：ゆるい めいろに してから、どの 人にも 当たれなかった）
const MZ_NPC_HIT = 1.2;
function mzNpcNear(x, y) {
  let best = null, bd = MZ_NPC_HIT;
  for (const n of G.npcs || []) { const t = npcTile(n), d = Math.hypot(x - t.x - 0.5, y - t.y - 0.5); if (d < bd) { bd = d; best = n; } }
  return best;
}
// 話しかけた人の頭の上に、ぽんと気持ちの吹き出し（はじめて会った人は「！」、2回目からは「♪」か「♥」。1.6秒）
const npcEmotes = new Map();
const EMOTE_PIX = { '!': ['..#..', '..#..', '..#..', '.....', '..#..'], '♪': ['...##', '..#.#', '..#..', '.##..', '.##..'], '♥': ['.#.#.', '#####', '#####', '.###.', '..#..'] };
function emoteAt(sx, sy, T, k, age) {   // 頭の上の吹き出し（ぽんと上がって、少しゆれる）
  const u = Math.max(1, Math.round(T / 16)), bx = sx + Math.round(T * 0.5), by = sy - Math.round(T * 0.55) - Math.round(Math.min(1, age / 150) * 3 * u) + (Math.floor(age / 300) % 2 ? u : 0);
  ctx.fillStyle = '#000'; ctx.fillRect(bx - u, by - u, 9 * u, 9 * u);
  ctx.fillStyle = '#fff'; ctx.fillRect(bx, by, 7 * u, 7 * u); ctx.fillRect(bx + u, by + 7 * u, 2 * u, 2 * u);
  ctx.fillStyle = k === '♥' ? '#e0405a' : '#222';
  EMOTE_PIX[k].forEach((row, y) => { for (let x = 0; x < 5; x++) if (row[x] === '#') ctx.fillRect(bx + (x + 1) * u, by + (y + 1) * u, u, u); });
  dirty = true;
}
// 夜のさんぽ（昔のRPGの、暗い洞窟を たいまつで照らして進む しくみ）：日本時間の19時〜5時は、歩く地図を暗くして、
// 主人公のまわり（3マスほど）と、お店・駅などの建物の明かり、当店（いちばん明るい）、たからばこ だけが見える。夕方・明け方（18時台・5時台）は半分の暗さ。
// せってい「🌙 夜は地図を暗く」でオフにできる。看板・町名は暗くしない（あとから描く）
let nightOn = true;
try { nightOn = localStorage.getItem('nsg_night') !== '0'; } catch (e) { /* 既定 */ }
const nightCv = document.createElement('canvas');
let nightForce = null;
const nightLamps = { n: 0, warm: 0 };   // いま 描いた 街灯の 数・あたたかい 明かりの 数（テスト用）
function nightLevel(t = Date.now()) {
  const q = new URLSearchParams(location.search).get('night');
  if (q) return +q;   // 確かめ用（?night=1 で夜・0.5 で夕方）
  if (nightForce !== null) return nightForce;   // テスト用（nishioPixel.nightForce）
  const hr = new Date(t + 9 * 3600000).getUTCHours();
  return hr >= 19 || hr < 5 ? 1 : hr === 18 || hr === 5 ? 0.5 : 0;
}
// 朝の ひかり（朝の 改善 9。運営者の声「文字は減らして素朴なかわいさと平和さを散りばめる」）：日本時間の 5〜8時、夜の あかり（drawNight）の あとに
// 地図の 上から ほんのり あたたかい 朝の 色（6時ごろが いちばん・8時に 消える）。見にくく ならない よう うすく（上 0.22・下 0.05）。文字は なし
let morningForce = null;
function morningLevel(t = Date.now()) {
  if (morningForce !== null) return morningForce;
  const d = new Date(t + 9 * 3600000), h = d.getUTCHours() + d.getUTCMinutes() / 60;
  return h < 5 || h >= 8 ? 0 : h < 6 ? h - 5 : 1 - (h - 6) / 2;
}
const morning = { k: 0 };
function drawMorning(w, h) {
  const k = nightOn && !worldMode && !gbOn ? morningLevel() : 0;
  morning.k = k;
  if (!k) return;
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, `rgba(255,180,110,${0.22 * k})`); g.addColorStop(0.55, `rgba(255,210,150,${0.1 * k})`); g.addColorStop(1, `rgba(255,230,190,${0.05 * k})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}
// 開いた 最初の1分は 夜の 幕を うすく（サイクル95。『あつまれ どうぶつの森』の 月明かり）：町が ほんのり 見える。60秒は 通常の 3割、そこから 30秒かけて そっと 通常の 夜へ
const START_NIGHT_MS = 90000;
function nightStartK(ms) {
  if (!(ms > 0) || ms < 60000) return 0.3;
  return ms >= START_NIGHT_MS ? 1 : 0.3 + 0.7 * (ms - 60000) / (START_NIGHT_MS - 60000);
}
let nightK = null;   // 直近の drawNight の 係数（テスト用）
let nightBase = null;   // 夜を はじめて 描いた 時刻（サイクル95 Codex指摘：読みこみの 待ちで 薄い 時間が 消えないよう、起点は ここ）
function drawNight(w, h, ox, oy, T, cy, pois, now) {
  if (typeof v3On !== 'undefined' && v3On) return;   // 立体の 層が 描く
  const lv = nightOn && !worldMode ? nightLevel() : 0;
  if (!lv) { nightLamps.n = nightLamps.warm = nightLamps.lit = nightLamps.vis = 0; return; }
  if (nightBase === null) nightBase = now;
  const sk = nightStartK(now - nightBase), lve = lv * sk;
  nightK = sk;
  if (nightCv.width !== w || nightCv.height !== h) { nightCv.width = w; nightCv.height = h; }
  const x = nightCv.getContext('2d');
  x.globalCompositeOperation = 'source-over';
  x.clearRect(0, 0, w, h);
  x.fillStyle = `rgba(8,12,36,${0.62 * lve})`; x.fillRect(0, 0, w, h);
  x.globalCompositeOperation = 'destination-out';   // 明かりの所を くりぬく
  const light = (px, py, r, k = 1) => {
    if (px < -r || py < -r || px > w + r || py > h + r) return;
    const g = x.createRadialGradient(px, py, r * 0.25, px, py, r);
    g.addColorStop(0, `rgba(0,0,0,${k})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2);
  };
  const flick = (1 + Math.sin(now / 180) * 0.03) * (1 + 0.6 * (1 - sk));   // たいまつのように、少し ゆらぐ
  if (G.me || G.demo) light(w / 2 + heroScr.x, cy + heroScr.y - T * 0.25, T * 3.4 * flick);
  for (const p of pois) light(ox + p[0] * T, oy + p[1] * T - T * 0.5, T * (p[4] === 'lm' ? 1.6 : 1.3), 0.85);   // お店・駅・建物の窓の明かり
  for (const s of G.spots || []) if (s.shop) { const p = toTile(s.lat, s.lng); light(ox + p.x * T, oy + p.y * T - T, T * 3.2); }   // 当店は いちばん明るく
  for (const c of G.liveChests()) { const p = toTile(c.lat, c.lng); light(ox + p.x * T, oy + p.y * T, T * 0.9, 0.7); }
  // 道の 街灯（夜の 改善 2。運営者の声「文字は減らして素朴なかわいさと平和さを散りばめる」）：道の マスに ところどころ（11マスに 1つほど）、
  // あたたかい 色の 光の 輪。家・お店の 窓の 明かりも ほんのり だいだい色に。文字の 知らせ（「🌙 夜のさんぽ…」）は やめて 明かりで 伝える
  const lamps = [], tx0 = Math.floor(-ox / T), ty0 = Math.floor(-oy / T), tx1 = Math.ceil((w - ox) / T), ty1 = Math.ceil((h - oy) / T);
  for (let ty = ty0; ty <= ty1 && lamps.length < 60; ty++) for (let tx = tx0; tx <= tx1 && lamps.length < 60; tx++) {
    const c = codeAt(tx, ty);
    if (c !== C.R && c !== C.H && c !== C.D) continue;
    const hh = Math.imul(tx, 83492791) ^ Math.imul(ty, 2971215073), u = (hh ^ (hh >>> 16)) >>> 0;
    if (u % 11 === 0) lamps.push([ox + (tx + 0.5) * T, oy + (ty + 0.5) * T]);
  }
  for (const [lx, ly] of lamps) light(lx, ly, T * 1.2, 0.75);
  gbPause++;
  ctx.drawImage(nightCv, 0, 0);
  if (!gbOn) {
    const warm = (px, py, r, a) => {
      if (px < -r || py < -r || px > w + r || py > h + r) return 0;
      const g = ctx.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, `rgba(255,170,70,${a * lve})`); g.addColorStop(1, 'rgba(255,170,70,0)');
      ctx.fillStyle = g; ctx.fillRect(px - r, py - r, r * 2, r * 2); return 1;
    };
    let n = 0;
    for (const p of pois) n += warm(ox + p[0] * T, oy + p[1] * T - T * 0.5, T * 1.1, 0.3);
    const u = Math.max(1, Math.round(T / 16));
    let lit = 0, vis = 0;   // テスト用：あかりの 輪が とどく 所（画面から 輪の 半径 まで）に ある 街灯の 数と、その うち あたたかい 輪を 描いた 数。n は 画面の すぐ 外の マスの 街灯も 数えるので、warm >= n では 立つ 場所で 落ちた
    for (const [lx, ly] of lamps) { const r = T * 1.1, k = warm(lx, ly, r, 0.34); n += k; lit += k; if (!(lx < -r || ly < -r || lx > w + r || ly > h + r)) vis++; ctx.fillStyle = '#ffe7a8'; ctx.fillRect(Math.round(lx - u), Math.round(ly - u), u * 2, u * 2); }   // 街灯の あかりの 粒
    nightLamps.warm = n; nightLamps.lit = lit; nightLamps.vis = vis;
  }
  nightLamps.n = lamps.length;
  gbPause--;
}
// 人の話で 次の転がり先が決まる：転がしているとき、話で 行き先が決まったら、タップで話しかけたときに その人が お米を 行き先のほうへ ころん と押してくれる（会話の窓は出さない。2026-12-02）
let npcSend = null;
// 会話の 窓（おはなし窓）は 出さない（店主指示 2026-12-02：おはなし窓は 全廃。2026-11-03 の「タップしたときだけ開く」から進めた）。
// 触れたとき（こつん・呼びとめ・めいろのゴール・自分でタップ）すべて、記録（はじめて話した・ポイント・次の行き先）は 裏で 残し、
// 知らせは 下の知らせ・頭の上の印だけ。自分で タップしたとき（tapped）は、行き先への 押し出し（npcSend）だけ これまでどおり残す
function openNpc(n, tapped) {
  const first = !G.npcMet(n.id);
  const r = G.talkNpc(n.id);
  if (!r) return;
  const gs = G.state.guide;
  npcSend = rollOn && G.demo && gs && gs.byId === n.id && Date.now() - (gs.t || 0) < 3000 ? { n, name: gs.name } : null;
  npcEmotes.set(n.id, { t: performance.now(), k: first ? '!' : (n.id.length + G.state.met.length) % 2 ? '♪' : '♥' });
  if (!tapped) npcSend = null;
}
// 呼びとめ（昔のドット絵RPGの「目が合ったら勝負」を、話しかけに）：まだ話していない人の まっすぐ前後左右 SIGHT マス以内に入り、
// あいだに建物・水・ほかの人がなければ、頭に「！」を出す。強制停止・自動会話・行き先の上書きはしない。
// 同じ人からの合図は開いている間に1回。直接のタップ・接触で会話する機能は残す。
const SIGHT = 4, SIGHT_WAIT = 650, SIGHT_STEP = 150;
const sight = { n: null, t: 0, from: null, to: null, len: 0, opened: false, seen: new Set() };
function sightCheck() {
  if (mazeOn()) return false;   // 迷路では通りがかりに呼び止めない。自分から近づいたときに話す。
  if (sightBusy() || driving || worldMode || !$('pxInfo').hidden || (!G.demo && !G.me) || document.body.classList.contains('jump-open') || medashiShown()) return false;   // ミニゲーム・田んぼのイベントの間は呼びとめない
  const t = targetTile(), hx = Math.floor(t.x), hy = Math.floor(t.y);
  for (const n of G.npcs || []) {
    if (G.npcMet(n.id) || sight.seen.has(n.id)) continue;
    const q = npcTile(n);
    if (!q.ok) continue;
    const dx = hx - q.x, dy = hy - q.y, d = Math.abs(dx) + Math.abs(dy);
    if ((dx && dy) || d < 2 || d > SIGHT) continue;   // となり（1マス）なら、ぶつかって話しかける ふつうのやり方で
    const ux = Math.sign(dx), uy = Math.sign(dy);
    let clear = true;
    for (let i = 1; i < d && clear; i++) { const x = q.x + ux * i, y = q.y + uy * i; if (BLOCK.has(codeAt(x, y)) || npcAt(x, y)) clear = false; }
    if (!clear) continue;
    sight.seen.add(n.id);
    // 通りがかりの呼びとめは「！」の合図だけ。話す・進むは本人の操作で決める。
    npcEmotes.set(n.id, { t: performance.now(), k: '!' });
    G.sound.jingle('eye');
    dirty = true;
    return false;
  }
  return false;
}
// 呼びとめの途中か。せかいちずに切りかえた などで止まったままにならないよう、時間がすぎて話も閉じていれば終わりにする
function sightBusy() {
  if (sight.n && $('pxInfo').hidden && performance.now() - sight.t > SIGHT_WAIT + sight.len * SIGHT_STEP + 1500) sightEnd();
  return !!sight.n;
}
function sightEnd() { sight.n = null; G.callNpc(null); dirty = true; }   // 話が終わったら、その人は もとの場所へ
// 呼びとめた人の いまの位置（「！」のあと、主人公のとなりまで歩いてくる）。話が終わったら もとの場所へ
function sightTick(now) {
  if (!sight.n) return null;
  const k = Math.max(0, Math.min(1, (now - sight.t - SIGHT_WAIT) / (sight.len * SIGHT_STEP)));
  if (k >= 1 && !sight.opened) { sight.opened = true; G.callNpc(sight.n.id); if ($('pxInfo').hidden) { const h = targetTile(); npcGreet(sight.n, Math.floor(h.x), Math.floor(h.y)); } }   // 呼びとめも こつんと 同じく あいさつ ずみに（自分で 遊んで 分かった：呼びとめた ゴールの 人の 話を とじると、お米が 次の ゴールへ 押されて その人に 当たり、同じ 話が また 開いた）
  else if (sight.opened && $('pxInfo').hidden) { sightEnd(); return null; }
  if (k < 1) dirty = true;
  return { x: sight.from.x + (sight.to.x - sight.from.x) * k, y: sight.from.y + (sight.to.y - sight.from.y) * k, walking: k > 0 && k < 1 };
}
const heroSprites = {};
for (const dir of ['down', 'up', 'right']) heroSprites[dir] = [sprite([...HERO_TOP, ...HERO[dir], ...LEGS_A]), sprite([...HERO_TOP, ...HERO[dir], ...LEGS_B])];
heroSprites.left = heroSprites.right.map((_, i) => sprite(mirror([...HERO_TOP, ...HERO.right, ...(i ? LEGS_B : LEGS_A)])));
// 車（米袋を積んだ白い軽トラ。上から見た絵。上向きの絵を回して4方向に）
const CAR_UP = ['................', '.....kkkkkk.....', '....kywwwwyk....', '...kgwwwwwwgk...', '..GkbbbbbbbbkG..', '..GkbBBBBBBbkG..', '...kwwwwwwwwk...', '...kggggggggk...',
  '...kgssssssgk...', '..GkgsNssNsgkG..', '..GkgssssssgkG..', '...kgsNssNsgk...', '...kgssssssgk...', '...kggggggggk...', '....krggggrk....', '.....kkkkkk.....'];
const rotCW = rows => rows.map((_, y) => rows.map((__, x) => rows[15 - x][y]).join(''));
const carSprites = { up: sprite(CAR_UP) };
carSprites.right = sprite(rotCW(CAR_UP)); carSprites.down = sprite(rotCW(rotCW(CAR_UP))); carSprites.left = sprite(rotCW(rotCW(rotCW(CAR_UP))));
// ふつうの地図の現在地マーカーも、同じ勇者のドット絵（2コマで足ぶみ）にする（Blender の人の絵が読めたら、それに描きかえる）
const heroMarkerStyle = document.createElement('style');
// 主人公の「お米」（tools/blender/rice.py → nishio-go/art/rice.png）：32×32 が 横8 × たて2（1行め：右へ でんぐり返る、2行め：手前へ転がる）。歩く地図には 2マスで描く（ドットの大きさは ほかの絵と同じ）。
// 左は右の反転、上は手前の逆の順。転がった道のり（roll.d、マス）で コマを進める（1マスで ひとまわり）。止まっているときは1コマめ（こっちを見ている）
const riceSprites = { right: [], left: [], down: [], up: [], ready: false };
const idleRoll = { last: performance.now(), on: false, key: '', skip: [], fails: [], guideKey: '' };   // 眺めるコロコロ（M5）：last＝最後の 手動入力の 時刻・on＝ひとりで 転がり中・key＝いま向かう/さっき着いた 名所・skip＝着いた/届かなかった 名所（除外リスト）・fails＝届かなかった 名所（その回のあいだ 覚える。一巡しても 消さない。第4弾サイクル33）・guideKey＝済みにした 目的地（skip の上限で 消えないよう 別に持つ。第4弾サイクル29 Codexレビュー）
function idleTouch() { idleRoll.last = performance.now(); idleRoll.on = false; idleRoll.skip = []; idleRoll.fails = []; idleRoll.guideKey = ''; idleRoll.anchor = null; if (typeof mzRt !== 'undefined') mzRt.touched = true; }   // touched：この ゴールで 手で 動かした（傾き・矢印キー・画面の タップ。にしおサイクル126：道しるべの 知らせは それから）
document.addEventListener('pointerdown', idleTouch, true);   // 画面に さわったら すぐ 手動に もどる
const roll = { d: 0, last: null, lastK: null, ang: 0, av: 0, side: 0, sq: 0, sqv: 0, sqx: false, shake: 0, dust: [], dustT: 0, kind: 'stop', wad: 0, spin: 0, sv: 0, pitch: 0, pv: 0, vert: false, h: 0, hv: 0, gnd: null, back: null, trail: [], fx: [], fxAcc: 0, fxN: 0, sendT: 0, sendA: 0, sends: 0, flat: 0, wetT: 0, jumpCd: 0, zg: null, jumps: 0, look: 0, dirt: 0, dirtCol: '150,120,80', v: 0, peak: 0, idle: 0, ouchT: 0, happyT: 0, spinT: 0, dizzyT: 0, carry: 0 };   // d：転がった道のり（マス）・lastK：転がり方の 道のりを 数える 前の こまの 行き先・ang：いまの回り（ラジアン）・av：回る速さ・side：寝た回数（コトン）・sq：つぶれ・shake：画面のゆれ・dust：土ぼこり
// v：いまの速さ・peak：止まるまでの いちばんの速さ・idle：止まっている時間・ouchT・happyT・dizzyT：表情（いたい・うれしい・目が回る）の のこり時間・spinT：くるくるしている時間
// kind：いまの転がり方（stop・よちよち waddle・ころころ tumble・くるくる spin・ぴょん hop）・wad：よちよちの ゆれ・spin：くるくるの回り・sv：その速さ・h：とんだ高さ（マス）・gnd：足もとの地面・back：うしろ姿の絵
(() => {   // ユーザー指示 2026-11-06：サイクル86以前の姿と動きへ復元（rice.png を直接読む）
  const img = new Image();
  img.onload = () => {
    const N = img.height / 2;   // 1コマの大きさ
    const cut = (i, r, flip) => {
      const c = document.createElement('canvas'); c.width = c.height = N;
      const x = c.getContext('2d');
      if (flip) { x.translate(N, 0); x.scale(-1, 1); }
      x.drawImage(img, i * N, r * N, N, N, 0, 0, N, N);
      return c;
    };
    for (let i = 0; i < 8; i++) {
      riceSprites.right.push(cut(i, 0)); riceSprites.left.push(cut(i, 0, true));
      riceSprites.down.push(cut(i, 1)); riceSprites.up.push(cut((8 - i) % 8, 1));
    }
    roll.back = cut(0, 0);   // うしろ姿（くるくる回るときに見える）：顔（まっ黒な目と口・ピンクのほっぺ）を つぶの色でぬる
    const bx = roll.back.getContext('2d'), bd = bx.getImageData(0, 0, N, N), q = bd.data;
    for (let i = 0; i < q.length; i += 4) if (q[i + 3] && ((q[i] === 14 && q[i + 1] === 14 && q[i + 2] === 14) || (q[i] === 246 && q[i + 1] === 160 && q[i + 2] === 176))) { q[i] = 246; q[i + 1] = 245; q[i + 2] = 238; }
    bx.putImageData(bd, 0, 0);
    riceBallInit(cut(0, 0));
    riceSprites.ready = true; setHeroMarker(); dirty = true;
  };
  img.onerror = () => {   // サイクル202：お米の 絵が 読めなくても 地図は 動く（前からの 絵で 進む）。曲の 解禁（game.js の mapUp）を この絵の 成功に たよらせない
    if (!riceSprites.retried) { riceSprites.retried = true; img.src = 'nishio-go/art/rice.png?retry=1'; return; }   // ただし 1回だけ 読み直す（回線の 一瞬の 失敗で、その回ずっと 主人公が 人型の 仮の姿に ならないように。2026-12-01 店主の 実機で 発生）
    riceSprites.failed = true;
  };
  img.src = 'nishio-go/art/rice.png';
})();
// 丸く見せる：お米を 画面の 細かさで 回し、光を いつも左上から当てなおす（つぶを たまごの形とみて、点ごとに 面の向きを出す）。
// 回っても てかりは左上・影は右下のままなので、紙を回したようにならず、ころんと丸く見える。影は 段なしの 連続、ふちどりは回したあとに描きなおす（くわしくは drawRiceBall・docs/korokoro.md「なめらかに ころころ」）
const riceBall = { fill: null, face: null, cv: null, x: null, gx: 0, gy: 0, a: 1, b: 1, nx: 0, ny: 0, nr: 0 };
const RB = 48;   // 回した絵を描く場所の大きさ（点）
const RICE_TONE = [[178, 182, 192], [208, 211, 219], [231, 232, 234], [246, 245, 239], [252, 251, 247], [255, 255, 255]];   // 深い影・影・なか・つぶの色・明るい・てかり
// あいちのかおりの つぶ（運営者の 写真「あいちのかおりが ころころ 転がる」2026-10-29）：まっ白より すこし すきとおった 乳白色。影は 青みを へらした やわらかい 灰、
// ふちは 光が ぬけて うすく 明るい、まん中は 白く にごる。たてに 細い すじ（縦溝）が 2本 うっすら。顔・ふちどり・形は そのまま（赤ちゃんの かわいさは のこす）
const RICE_MILK = [236, 237, 236], RICE_CORE = [251, 250, 246];
function riceStreak(ex, ey) {   // 縦すじの こさ（0〜1）：つぶの 中の 位置（はば・高さを −1〜1）。はばの ±0.38 に 細く、上下の はしでは うすれる
  const a = (ex - 0.38) / 0.075, b = (ex + 0.38) / 0.075, fade = Math.max(0, 1 - ey * ey * 1.15);
  return (Math.exp(-a * a) + Math.exp(-b * b)) * fade;
}
const RICE_LIGHT = (() => { const v = [-0.5, -0.7, 0.75], n = Math.hypot(...v); return v.map(c => c / n); })();
const RICE_HALF = (() => { const v = [RICE_LIGHT[0], RICE_LIGHT[1], RICE_LIGHT[2] + 1], n = Math.hypot(...v); return v.map(c => c / n); })();
function riceBallInit(src) {
  const N = src.width, sd = src.getContext('2d').getImageData(0, 0, N, N).data;
  const fill = document.createElement('canvas'), face = document.createElement('canvas');
  fill.width = fill.height = face.width = face.height = N;
  const fx = fill.getContext('2d'), gx = face.getContext('2d'), fd = fx.createImageData(N, N), gd = gx.createImageData(N, N);
  let L = N, R = -1, T = N, B = -1;
  for (let i = 0; i < N * N; i++) {
    const r = sd[i * 4], g = sd[i * 4 + 1], b = sd[i * 4 + 2];
    if (!sd[i * 4 + 3] || (r === 26 && g === 26 && b === 26)) continue;   // まわりの線は のぞく（回したあとに描きなおす）
    fd.data.set([255, 255, 255, 255], i * 4);
    if ((r === 14 && g === 14 && b === 14) || (r === 246 && g === 160 && b === 176)) gd.data.set([r, g, b, 255], i * 4);   // 顔（目・口・ほっぺ）
    const x = i % N, y = (i - x) / N;
    L = Math.min(L, x); R = Math.max(R, x); T = Math.min(T, y); B = Math.max(B, y);
  }
  fx.putImageData(fd, 0, 0); gx.putImageData(gd, 0, 0);
  const cv = document.createElement('canvas'); cv.width = cv.height = RB;
  {   // ぼかした 形：絵の 点の 段（がたがた）ではなく、絵に 合わせた だ円から 胚芽の くぼみ（円）を けずった 形を 4倍の 細かさで 描き、
    // 絵の1点ぶん ぼかす。こさ 0.5 の 線が つぶの ふち・0.16 が ふちどりの 外がわ（絵との ちがいは 点の 段だけ。2026-10-28 に 当てはめて 確かめた）
    const pd = 3, F = 4, M = (N + 2 * pd) * F, gx = (L + R + 1) / 2, gy = (T + B + 1) / 2, A = (R - L + 1) / 2, Bv = (B - T + 1) / 2 - 0.1;
    const nx = R + 1.5, ny = T + (B - T) * 0.2 + 0.5, nr = (R - L) * 0.26 * 0.96;
    const sg0 = F, rad = Math.ceil(sg0 * 3), K = [];
    for (let q = -rad; q <= rad; q++) K.push(Math.exp(-q * q / (2 * sg0 * sg0)));
    const ks = K.reduce((x, y) => x + y, 0), a0 = new Float32Array(M * M), a1 = new Float32Array(M * M);
    for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) {
      const X = (x + 0.5) / F - pd, Y = (y + 0.5) / F - pd;
      a0[y * M + x] = ((X - gx) / A) ** 2 + ((Y - gy) / Bv) ** 2 < 1 && (X - nx) ** 2 + (Y - ny) ** 2 > nr * nr ? 1 : 0;
    }
    for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) { let t = 0; for (let q = -rad; q <= rad; q++) { const xx = x + q; if (xx >= 0 && xx < M) t += K[q + rad] * a0[y * M + xx]; } a1[y * M + x] = t / ks; }
    const soft = document.createElement('canvas'); soft.width = soft.height = M;
    const sg = soft.getContext('2d'), si = sg.createImageData(M, M);
    for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) { let t = 0; for (let q = -rad; q <= rad; q++) { const yy = y + q; if (yy >= 0 && yy < M) t += K[q + rad] * a1[yy * M + x]; } si.data.set([255, 255, 255, Math.round(t / ks * 255)], (y * M + x) * 4); }
    sg.putImageData(si, 0, 0);
    riceBall.soft = soft; riceBall.pad = pd;
  }
  riceBall.faces = riceFaces(face, sd, N);
  {   // よごれの しみの場所（つぶの中・顔と ふちを よけて、きまった ばらばらの10か所）
    const pts = [], fd2 = face.getContext('2d').getImageData(0, 0, N, N).data;
    let h = 2166136261;
    for (let tries = 0; tries < 400 && pts.length < 10; tries++) {
      h = Math.imul(h ^ (tries + 1), 16777619) >>> 0;
      const x = h % N, y = (h >>> 8) % N, i = y * N + x;
      if (!fd.data[i * 4 + 3] || fd2[i * 4 + 3]) continue;
      if (![[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => fd.data[((y + b) * N + x + a) * 4 + 3])) continue;   // ふちの すぐ内がわは よける
      if (pts.some(p => Math.abs(p[0] - x) + Math.abs(p[1] - y) < 4)) continue;
      pts.push([x, y]);
    }
    riceBall.spots = pts;
  }
  Object.assign(riceBall, { fill, face, cv, x: cv.getContext('2d', { willReadFrequently: true }), gx: (L + R + 1) / 2, gy: (T + B + 1) / 2, a: (R - L + 1) / 2, b: (B - T + 1) / 2,
    nx: R + 1.5, ny: T + (B - T) * 0.2 + 0.5, nr: (R - L) * 0.26 });   // 胚芽の くぼみ（tools/blender/rice.py と同じ場所）
}
// 表情：ふだんの にっこり（絵のまま）のほかに、点で描いた顔。目・ほっぺ・口の場所は 絵の顔（左の目の左上）に合わせる
//   blink まばたき・happy ^^ うれしい・excited ><（速くて たのしい）・wow びっくり（とんでいる）・ouch いたい・dizzy ×× 目が回る・sleepy すやすや
const FACE_COL = { E: [14, 14, 14], P: [246, 160, 176], R: [184, 52, 64], T: [240, 124, 140], W: [255, 255, 255] };
const FACE_PARTS = {
  eyes: 'E 0,0 1,0 0,1 1,1 0,2 1,2 7,0 8,0 7,1 8,1 7,2 8,2',
  shut: 'E 0,2 1,2 7,2 8,2',
  arcUp: 'E -1,1 0,0 1,0 2,1 6,1 7,0 8,0 9,1',
  arcDown: 'E -1,1 0,2 1,2 2,1 6,1 7,2 8,2 9,1',
  gtlt: 'E 0,0 1,1 0,2 8,0 7,1 8,2',
  big: 'E 0,-1 1,-1 0,0 1,0 0,1 1,1 0,2 1,2 7,-1 8,-1 7,0 8,0 7,1 8,1 7,2 8,2',
  cross: 'E -1,0 1,0 0,1 -1,2 1,2 7,0 9,0 8,1 7,2 9,2',
  cheeks: 'P -2,3 -1,3 -2,4 -1,4 11,3 12,3 11,4 12,4',
  cheeksBig: 'P -3,3 -2,3 -1,3 -2,4 -1,4 -2,5 11,3 12,3 13,3 11,4 12,4 11,5',
  smile: 'E 1,4 2,5 3,5 4,5 5,5 6,5 7,4',
  open: 'E 1,4 2,4 3,4 4,4 5,4 6,4 7,4 1,5 7,5 2,6 6,6 3,7 4,7 5,7|R 2,5 3,5 4,5 5,5 6,5|T 3,6 4,6 5,6',
  o: 'E 3,5 4,5 2,6 5,6 3,7 4,7|R 3,6 4,6',
  wave: 'E 1,5 2,4 3,5 4,4 5,5 6,4 7,5',
  tiny: 'E 3,5 4,5',
  shine: 'W 0,0 7,0',   // 目の きらっ（赤ちゃんの ような うるうるの 目）
  shineBig: 'W 0,-1 7,-1',
};
const FACE_SET = {
  blink: 'shut cheeks smile', happy: 'arcUp cheeks open', excited: 'gtlt cheeksBig open', wow: 'big shineBig cheeks o', yawn: 'shut cheeks o',
  ouch: 'gtlt cheeks wave', dizzy: 'cross wave', sleepy: 'arcDown cheeks tiny',
};
let riceEyeAt = null;   // 左の目の左上（絵の点）。ドット絵の まばたきで 目の 箱を ぬる 場所
function riceFaces(face, sd, N) {
  let ex = N, ey = N;
  for (let i = 0; i < N * N; i++) if (sd[i * 4 + 3] && sd[i * 4] === 14 && sd[i * 4 + 1] === 14 && sd[i * 4 + 2] === 14) { const x = i % N, y = (i - x) / N; if (y < ey || (y === ey && x < ex)) { ey = y; ex = x; } }   // 左の目の左上
  riceEyeAt = (ex < N && ey < N) ? { x: ex, y: ey } : null;   // 目の 色が 見つからなかった ときは まばたきを 出さない（サイクル99 Codex指摘への対応）
  const out = { smile: face };
  {   // ふだんの にっこり（絵の 顔）にも 目の きらっ。左右の 目の 左上の 1点を 白く
    const c = document.createElement('canvas'); c.width = c.height = N;
    const g = c.getContext('2d'); g.drawImage(face, 0, 0);
    const d = g.getImageData(0, 0, N, N);
    for (const dx of [0, 7]) { const x = ex + dx, y = ey; if (x < N && y < N && d.data[(y * N + x) * 4 + 3]) d.data.set([...FACE_COL.W, 255], (y * N + x) * 4); }
    g.putImageData(d, 0, 0); out.smile = c;
  }
  for (const [k, parts] of Object.entries(FACE_SET)) {
    const c = document.createElement('canvas'); c.width = c.height = N;
    const g = c.getContext('2d'), d = g.createImageData(N, N);
    for (const part of parts.split(' ')) for (const run of FACE_PARTS[part].split('|')) {
      const [col, ...pts] = run.split(' ');
      for (const pt of pts) { const [dx, dy] = pt.split(',').map(Number), x = ex + dx, y = ey + dy; if (x >= 0 && y >= 0 && x < N && y < N) d.data.set([...FACE_COL[col], 255], (y * N + x) * 4); }
    }
    g.putImageData(d, 0, 0); out[k] = c;
  }
  return out;
}
// いまの表情（転がり方・できごとから）
// 運営者の声（2026-11-03）「かおりちゃんは いつも 笑顔」：痛そう・苦しそうな顔（ouch・dizzy・wow など）は 使わない。顔は いつも smile（口は 笑ったまま）
// ouchT・dizzyT・happyT などの 計時や 転がり・音の 動きは そのまま（顔にだけ 出さない）
// まばたき：止まって いる 間、3.4秒に 1回 0.15秒だけ 目を 閉じる。笑顔のまま 目だけ 閉じる（FACE_SET.blink）。痛そう・苦しそうな顔を 使わない 原則は そのまま
const BLINK_MS = 3400, BLINK_SHUT_MS = 150;
const glanceShift = look => { const v = Math.round(Number(look) || 0); return v < -1 ? -1 : v > 1 ? 1 : v; };   // 見回しの 目の ずれを ドット絵の 1点以内に 丸める（サイクル100）
const blinkOn = now => Number.isFinite(now) && now >= 0 && (now % BLINK_MS) < BLINK_SHUT_MS;
function riceMood(now) { return (!calmMotion && roll.kind === 'stop' && blinkOn(now)) ? 'blink' : happyFace() ? 'happy' : 'smile'; }
// ねむって いる（止まって しばらく）：顔ではなく 動きの 判定。ちょうちょ・ねどこ・ゆめは これで 出る
const riceAsleep = () => roll.kind === 'stop' && roll.idle > 12;
const happyFace = () => !calmMotion && roll.kind === 'stop' && roll.happyT > 0;   // 転がって止まった・つんされた間は ^^の うれしい顔（口は 絵の まま。サイクル105）
const asleepShut = () => !calmMotion && roll.kind === 'stop' && roll.idle > 12;   // ねむって いる 間は 目を 閉じたまま（口と ほっぺは 笑顔のまま。サイクル100）
const riceBreath = now => Math.sin(now / 2600 * Math.PI * 2) * (roll.idle > 12 ? 0.03 : 0.018);   // 息：2.6秒で 1回。ねむって いる ときは 少し 大きく ゆっくり 見える
// ちょうちょ：ねむって いる お米の 頭に ひらひら 飛んで きて とまり、お米が おきると 飛んで いく（文字の ない 素朴な かわいさ。運営者の声 2026-10-28）。
// 絵は 7×5 の 点（k ふち・y はね・b からだ）。動きを へらす 設定の 人には 出さない。遊びの じゃまに ならない よう、お米が 動き出したら すぐ 飛んで いく
const BFLY = { open: ['kk...kk', 'kyk.kyk', 'kyybyyk', 'kyk.kyk', 'kk...kk'], shut: ['...k...', '..kyk..', '..kbk..', '..kyk..', '...k...'] }, BFLY_COL = { k: '#2a2a2a', y: '#ffe27a', b: '#5a4630' };
// 秋（季節の 小さな 虫が 赤とんぼの ころ）は 赤とんぼが 頭に とまる（棒の 先などに とまる 秋の すがた）。点（h あたま・R からだ・w はね・g はねの ふち）。とまって いる 間は はねを ひらいた まま
const TONBO = { open: ['....h....', 'gwwgRgwwg', '.ggwRwgg.', 'gwwgRgwwg', '.gg.R.gg.', '....R....'], shut: ['....h....', '..gwRwg..', '...gRg...', '..gwRwg..', '...gRg...', '....R....'] }, TONBO_COL = { h: '#5a1a14', R: '#d8402a', w: '#e4f2fb', g: '#6f8fa6' };   // 9×6。はねは 4枚（ふちを こく して 地面の 上でも 見える）
const bfly = { phase: '', t0: 0, x: 0, y: 0, drawn: 0 }, bflyCv = {};
const bflyIn = t => { const k = Math.min(1, t / 3), e = 1 - (1 - k) ** 2; return { dx: (1 - e) * 46 + Math.sin(t * 5) * 5 * (1 - e), dy: -(1 - e) * 40 + Math.cos(t * 4) * 3 * (1 - e), rest: k >= 1 }; };   // 頭からの ずれ（絵の 点）。3秒で とまる
function drawBfly(hx, by, u, now, sleepy) {
  if (calmMotion) { bfly.phase = ''; return; }
  if (sleepy && bfly.phase !== 'in' && bfly.phase !== 'rest') { bfly.phase = 'in'; bfly.t0 = now; bfly.kind = mushiKind() === 'tonbo' ? 'tonbo' : 'chocho'; }   // 飛んで くる ときに きめる（とちゅうで かわらない）
  else if (!sleepy && (bfly.phase === 'in' || bfly.phase === 'rest')) { bfly.phase = 'out'; bfly.t0 = now; }
  if (!bfly.phase) return;
  const t = (now - bfly.t0) / 1000, hx0 = hx + 2 * u, hy0 = by - 12 * u;   // 頭の てっぺん（すこし 右。足が 頭に つく 高さ）
  let x, y, flap;
  if (bfly.phase === 'out') {   // おきたら 右上へ ふわっと 飛んで いく
    if (t > 1.6) { bfly.phase = ''; return; }
    x = bfly.x + t * 30 * u + Math.sin(t * 9) * 2 * u; y = bfly.y - t * 34 * u; flap = Math.floor(now / 90) % 2;
    ctx.globalAlpha = Math.max(0, 1 - t / 1.6);
  } else {
    const q = bflyIn(t); if (q.rest) bfly.phase = 'rest';
    x = hx0 + q.dx * u; y = hy0 + q.dy * u; bfly.x = x; bfly.y = y;
    flap = q.rest ? (bfly.kind === 'tonbo' ? 1 : now % 2600 < 700 ? Math.floor(now / 350) % 2 : 1) : Math.floor(now / (bfly.kind === 'tonbo' ? 60 : 110)) % 2;   // とまって いる 間は ときどき ゆっくり はねを 動かす（とんぼは ひらいた まま）
  }
  const tb = bfly.kind === 'tonbo', SP = tb ? TONBO : BFLY, COL = tb ? TONBO_COL : BFLY_COL, pat = flap ? SP.open : SP.shut, W = pat[0].length, Hh = pat.length, q = Math.max(1, Math.round(u * 1.3));
  const key = (tb ? 't' : 'c') + (flap ? 'o' : 's') + q;
  let cv = bflyCv[key];
  if (!cv) {   // 点を 1枚の 絵に まとめて から 描く（点ごとに 小数の 位置で 描くと、点の あいだに すき間の 線が 出た）
    cv = bflyCv[key] = document.createElement('canvas'); cv.width = W * q; cv.height = Hh * q; const g = cv.getContext('2d');
    for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) { const c = pat[j][i]; if (c !== '.') { g.fillStyle = COL[c]; g.fillRect(i * q, j * q, q, q); } }
  }
  bfly.smooth = !rec && !(gbOn && !worldMode); bfly.at = [x - W / 2 * q, y - Hh * q];   // テスト用
  if (!bfly.smooth) { const sm = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = false; ctx.drawImage(cv, Math.round(x - W / 2 * q), Math.round(y - Hh * q)); ctx.imageSmoothingEnabled = sm; bfly.at = bfly.at.map(Math.round); }   // ゲームボーイの4色・Godot の 記録係は 点の まま 整数の 位置に（まぜると 4色 いがいの 色が 出る。Codex の 指摘）
  else { const sm = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = true; ctx.drawImage(cv, x - W / 2 * q, y - Hh * q); ctx.imageSmoothingEnabled = sm; }   // 点より 細かい 位置で なめらかに 飛ぶ
  ctx.globalAlpha = 1; bfly.drawn++;
}
const riceWake = dt => (dt < 0 || dt > 600 ? 0 : 0.1 * Math.sin(Math.PI * dt / 600));   // おきた ときの のび（0.6秒・いちばん のびて 10%）
// サイクル231（PLAN6 案1：押した しゅんかんに 主役が 動く）：地図に 指が ついた 次の こまから、お米が 同じ「のび」の 形で 小さく のびる（0.2秒・いちばん のびて 8%）。
// はかった：指が ついて から お米の 絵（位置・大きさ）が 変わる のは 指を はなした click の あと（pd の 約 5こま あと）で、その 間 お米は 止まって いた。
// 輪（tapRing）と 同じ 時・同じ 条件で かかる（なぞり 5px・2本め の 指・とりけし・回す では 輪と いっしょに すぐ もどる。せかいちず・ボタン・窓の 下 では かからない）。
// 最初の こまから のびて（山の 7わり）0.2秒で なめらかに もどる ので、歩きだしても カクッと もどらない。動きを へらす 人には かけない（輪 だけ）。歩きの 速さ・道すじ・着く 時刻は かえない
const RICE_TAP_MS = 200, RICE_TAP_K = 0.14;   // サイクル231b：8% は 写真で 箱の 上が 1〜1.5 css px しか 動かず 見えなかった → 14%（高さ 約 35 css px で 約 5 css px）
const riceTapPre = dt => (dt < 0 || dt > RICE_TAP_MS ? 0 : RICE_TAP_K * Math.sin(Math.PI * (0.25 + 0.75 * dt / RICE_TAP_MS)));   // 最初の こまから 7わり の のび（ため なし）→ 0.07秒で 山 → 0.2秒で もとへ
const drop = { cv: {}, n: 0, at: null };   // ぽちゃん のあとの 水の しずく（5×5 の 点。テスト用に 描いた 数・位置）
function dropSprite(q) {
  if (!drop.cv[q]) {
    const c = drop.cv[q] = document.createElement('canvas'); c.width = c.height = 5 * q; const g = c.getContext('2d'), r = (x, y, w, h) => g.fillRect((x + 1) * q, (y + 1) * q, w * q, h * q);   // (x, y) は しずくの 左上からの 点（-1 から）
    g.fillStyle = '#1a1a1a'; r(1, -1, 1, 1); r(0, 0, 3, 3); r(-1, 1, 5, 2); r(0, 3, 3, 1);
    g.fillStyle = '#8fd0f4'; r(1, 0, 1, 1); r(0, 1, 3, 2);
    g.fillStyle = '#ffffff'; r(0, 1, 1, 1);
  }
  return drop.cv[q];
}
const zzz = { cv: {}, n: 0, at: null };   // すやすやの Z（テスト用に 描いた 数・位置）
function zzzSprite(q) {
  if (!zzz.cv[q]) { const c = zzz.cv[q] = document.createElement('canvas'); c.width = c.height = 5 * q; const g = c.getContext('2d'); g.fillStyle = '#34407a'; g.fillRect(0, 0, 5 * q, q); for (let j = 1; j < 4; j++) g.fillRect((4 - j) * q, j * q, q, q); g.fillRect(0, 4 * q, 5 * q, q); }
  return zzz.cv[q];
}
const riceTall = pitch => Math.sqrt(Math.cos(pitch) ** 2 + (0.88 * (riceBall.a || 10) / (riceBall.b || 13.5) * Math.sin(pitch)) ** 2);   // たての ころころで 見える 高さ（立っているときを 1。寝ると つぶの 厚みだけ）
// お米を描く：(X, Y) まん中（画面の点）・u：絵の1点の大きさ・th：回り・sx, sy：つぶれ・spin：くるくるの回り・dst：描く先（はじめの画面のアニメーションにも使う）・gb：ゲームボーイの4色で
function drawRiceBall(X, Y, u, th, sx, sy, spin, dst = ctx, gb = gbOn && !worldMode, mood = 'smile', look = 0, dirt = 0, dirtCol = '', pitch = 0) {
  // なめらかに ころころ（運営者の声 2026-10-28「この キャラクターくらい 滑らかに」）：画面の 細かさで 描き、影は 段でなく 連続に、ふちは なめらかに、
  // 位置は 整数に 丸めない（点より 細かい ずれも 絵の 中で 描く）。ゲームボーイの4色の ときだけは これまでどおり 絵の 点の 細かさで
  const rb = riceBall, o = rb.x, H = RB / 2, cs = Math.cos(spin), sn = Math.sin(spin), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const bw = Math.sqrt(cs * cs + (0.88 * sn) ** 2), mx = cs < 0 ? -1 : 1, kx = sx * bw * mx;   // くるくる：横を向いても つぶの厚み（88%）は残る。うしろを向いたら くぼみは反対がわ
  const my = cp < 0 ? -1 : 1, ky = sy * riceTall(pitch) * my;   // たての ころころ：前に 寝ると 短く（はしから 見える）。うしろを 向くと 上下 さかさ
  const P = gb ? 1 : Math.min(u, riceLowQ ? 2 : RICE_PMAX), k0 = P / u;   // riceLowQ：うすい のこりかげの とき だけ
  const X0 = gb ? Math.round(X - H * u) : Math.floor(X - H * u - 1), Y0 = gb ? Math.round(Y - H * u) : Math.floor(Y - H * u - 1);
  const ox0 = (X - X0) * k0, oy0 = (Y - Y0) * k0, S = Math.ceil(RB * P) + 3;   // つぶの まん中（絵の 中の ピクセル）。はしの ずれは 絵の 中で
  if (rb.cv.width !== S) { rb.cv.width = rb.cv.height = S; rb.img = null; }
  if (!rb.img) rb.img = o.createImageData(S, S);
  o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, S, S); o.imageSmoothingEnabled = true; o.imageSmoothingQuality = 'high';
  o.setTransform(P * kx * Math.cos(th), P * ky * Math.sin(th), -P * kx * Math.sin(th), P * ky * Math.cos(th), ox0, oy0);
  const pd = rb.pad, fn = rb.fill.width;
  o.drawImage(rb.soft, -rb.gx - pd, -rb.gy - pd, fn + 2 * pd, fn + 2 * pd);   // ぼかした 形（こさ 0.5 が つぶの ふち・0.16 が ふちどりの 外がわ）
  o.setTransform(1, 0, 0, 1, 0, 0);
  const fd = o.getImageData(0, 0, S, S).data, img = rb.img, d = img.data, c = Math.cos(th), s = Math.sin(th), A = rb.a, Bb = rb.b, Cc = rb.a * 0.88;
  const [lx0, ly0, lz0] = RICE_LIGHT, [hx, hy, hz] = RICE_HALF;
  const kk = Math.min(Math.abs(kx), Math.abs(ky)) || 1, w1 = Math.min(0.6, 0.4 / (P * kk)), w2 = Math.min(0.3, 0.24 / (P * kk));   // 1ピクセルで こさが どれだけ かわるか（ふちを 1ピクセルで ぼかす）。小さく 描く ときも 形の 外（こさ 0）は とうめいの まま（上限が ないと まわりに うすい 四角が 出た。Codex の 指摘）
  const nDirt = rb.spots ? Math.round(Math.min(1, dirt) * rb.spots.length) : 0, dc = (dirtCol || '150,120,80').split(',').map(Number);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const k = (j * S + i) * 4, f = fd[k + 3] / 255;
    if (!f) { d[k + 3] = 0; continue; }
    const ao = Math.min(1, Math.max(0, (f - 0.16) / w2 + 0.5));
    if (ao <= 0) { d[k + 3] = 0; continue; }
    const ab = Math.min(1, Math.max(0, (f - 0.5) / w1 + 0.5));
    let r = 26, g = 26, bl = 26;
    if (ab > 0) {
      const ux = (i + 0.5 - ox0) / (P * kx), uy = (j + 0.5 - oy0) / (P * ky), px = c * ux + s * uy, py = -s * ux + c * uy;   // 画面の点 → つぶの中の位置
      const ex = px / A, ey = py / Bb, ez = Math.sqrt(Math.max(0, 1 - ex * ex - ey * ey));
      let nx = ex / A, ny = ey / Bb, nz = ez / Cc;   // たまごの面の向き
      const qx = rb.gx + px - rb.nx, qy = rb.gy + py - rb.ny, qd = Math.sqrt(qx * qx + qy * qy), nb = Math.min(1, Math.max(0, rb.nr + 1.6 - qd));   // くぼみの内がわは 中へ向く（さかいは なめらかに まぜる）
      if (nb > 0) { const n0 = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1; nx = nx / n0 * (1 - nb) - qx / (qd || 1) * 0.8 * nb; ny = ny / n0 * (1 - nb) - qy / (qd || 1) * 0.8 * nb; nz = nz / n0 * (1 - nb) + 0.6 * nb; }
      let wx = (c * nx - s * ny) * mx, wy = (s * nx + c * ny) * my;   // 面の向きを 画面の向きに
      const nn = Math.sqrt(wx * wx + wy * wy + nz * nz); wx /= nn; wy /= nn; const wz = nz / nn;
      const dif = Math.max(0, wx * lx0 + wy * ly0 + wz * lz0), s1 = Math.max(0, wx * hx + wy * hy + wz * hz), s4 = (s1 * s1) * (s1 * s1), s8 = s4 * s4, spec = s8 * s8 * s8 * s4;   // 28乗（かけ算で。Math.pow・Math.hypot は おそい）
      const v = 0.28 + 0.76 * dif, tf = Math.min(4, Math.max(0, (v - 0.34) / 0.16)), t0 = Math.min(3, Math.floor(tf)), tt = tf - t0;   // 影は 段でなく 連続に
      const T0 = RICE_TONE[t0], T1 = RICE_TONE[t0 + 1], sh = Math.min(1, Math.max(0, (spec - 0.35) / 0.35));
      let cr = T0[0] + (T1[0] - T0[0]) * tt, cg = T0[1] + (T1[1] - T0[1]) * tt, cb = T0[2] + (T1[2] - T0[2]) * tt;
      {   // あいちのかおり：ふちは すきとおって 明るく（光が ぬける）、まん中は 白く にごる、縦すじは うっすら 暗く（大きく 描く ときだけ。小さいと ざらつく）
        const rim = (1 - ez) * (1 - ez) * (1 - ez) * 0.35 * (1 - nb), core = ez * ez * 0.14 * (1 - nb), st = P >= 2.5 ? riceStreak(ex, ey) * 0.055 * (1 - nb) : 0;
        cr += (RICE_MILK[0] - cr) * rim + (RICE_CORE[0] - cr) * core; cg += (RICE_MILK[1] - cg) * rim + (RICE_CORE[1] - cg) * core; cb += (RICE_MILK[2] - cb) * rim + (RICE_CORE[2] - cb) * core;
        cr *= 1 - st; cg *= 1 - st; cb *= 1 - st * 0.9;
      }
      cr += (255 - cr) * sh; cg += (255 - cg) * sh; cb += (255 - cb) * sh;   // てかり
      for (let m = 0; m < nDirt; m++) {   // よごれの しみ（つぶと いっしょに回る。光の当たり方で こさを かえる）
        const ddx = rb.gx + px - rb.spots[m][0] - 0.5, ddy = rb.gy + py - rb.spots[m][1] - 0.5, dm = Math.sqrt(ddx * ddx + ddy * ddy), al = Math.min(1, Math.max(0, (0.72 - dm) / (w1 * 2.5) + 0.5));
        if (al > 0) { const fm = 0.55 + 0.3 * dif; cr += (dc[0] * fm - cr) * al; cg += (dc[1] * fm - cg) * al; cb += (dc[2] * fm - cb) * al; }
      }
      const al = ab + ao * (1 - ab);   // つぶの 色を ふちどりの 上に かさねる
      r = (cr * ab + 26 * ao * (1 - ab)) / al; g = (cg * ab + 26 * ao * (1 - ab)) / al; bl = (cb * ab + 26 * ao * (1 - ab)) / al;
    }
    d[k] = r; d[k + 1] = g; d[k + 2] = bl; d[k + 3] = 255 * ao;
  }
  if (gb) {   // ゲームボーイの4色（絵が毎回かわるので、ここで色をかえる。ふちは ぼかさない）
    for (let k = 0; k < d.length; k += 4) {
      if (d[k + 3] < 128) { d[k + 3] = 0; continue; }
      const L = gbLum(d[k], d[k + 1], d[k + 2]), col = GB_RGB[L < 0.16 ? 3 : L > 0.8 ? 0 : L > 0.62 ? 1 : 2];
      d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255;
    }
  }
  o.putImageData(img, 0, 0);
  rb.last = { P, S, X0, Y0, X, Y, th, lowQ: riceLowQ };   // テスト用
  gbPause++;
  const sm = dst.imageSmoothingEnabled;
  try {
    if (k0 === 1) dst.drawImage(rb.cv, X0, Y0);   // 1点＝1ピクセルで そのまま（にじまない）
    else { dst.imageSmoothingEnabled = !gb; dst.drawImage(rb.cv, X0, Y0, S / k0, S / k0); }
  } finally { gbPause--; dst.imageSmoothingEnabled = sm; }
  if (cs > 0.12 && cp > 0.12 && mood) {   // 顔は 画面の細かさで描く（点の大きさで回すと 目が くずれる）。くるくるのときは、つぶの まわりを すべって見える
    dst.save(); dst.translate(gb ? Math.round(X) : X, gb ? Math.round(Y) : Y); dst.scale(sx, sy); dst.rotate(th);
    dst.translate((sn * rb.a * 0.7 + look) * u, sp * rb.b * 0.6 * u); dst.scale(Math.max(0.25, cs), Math.max(0.25, cp));   // look：きょろきょろ（顔を 少し よこへ）。たての ころころでは 顔が 上下へ すべる
    const fc = (rb.faces && rb.faces[mood]) || rb.face;
    if (gb) dst.drawImage(fc, -rb.gx * u, -rb.gy * u, fc.width * u, fc.height * u);
    else { dst.imageSmoothingEnabled = true; dst.drawImage(riceFaceHi(fc, Math.ceil(u)), -rb.gx * u, -rb.gy * u, fc.width * u, fc.height * u); }   // 点を 大きくしてから なめらかに 回す（目の 形は そのまま、ふちだけ なめらか）
    dst.restore();
  }
}
const RICE_PMAX = 6;
let riceLowQ = false;   // うすい のこりかげは あらく 描いて のばす（重さを へらす。とても うすいので 見た目は かわらない）   // お米を 描く 細かさの 上限（絵の1点 = 6ピクセルまで）
const faceHi = new WeakMap();
function riceFaceHi(fc, q) {   // 顔の 絵を 点の まま q 倍に（なめらかに 回しても 目が ぼやけない）
  let m = faceHi.get(fc);
  if (!m) faceHi.set(fc, m = {});
  if (!m[q]) { const c = document.createElement('canvas'); c.width = fc.width * q; c.height = fc.height * q; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(fc, 0, 0, c.width, c.height); m[q] = c; }
  return m[q];
}
const riceFrame = () => riceSprites[facing][window.nishioRollSync ? window.nishioRollSync.frameFor(roll.d, KP.radius || 1) : Math.floor(roll.d * 8) & 7];   // 円周 2.639マスで 8コマ一周（rollsync.js）
// なめらかに転がる：止まっている お米の絵（にっこり）を、進んだ道のりだけ その場で回す（右・下へは時計まわり、左・上へは反時計まわり）。
// 止まると、起き上がりこぼしのように ゆらゆらして、立って こっちを見る
const RICE_R = 0.42;   // 回る半径（マス）。1マス進むと 約136度まわる・円周 2.639マスで 1回転（rollsync.js の R と おなじ）
// 転がり方のバリエーション（korostyle.js。200 ＝ うごき20 × かざり10）：koro いまの転がり方（ふつうは null）・KP その うごきの数（書いていないものは ふつう）。毎こま はじめに読む
let koro = null, KP = {};
// クセになる転がり方：たて長のつぶは、寝ころぶと まん中が下がり、立つと上がる（コロン、コロンと でこぼこ転がる）。寝ころぶたびに「コトン」と小さな音。
// かべに当たると ぺたっと つぶれて ぷるんと もどり、画面が少しゆれる。速いと うしろに土ぼこり
// 足もとの地面で 転がり方が変わる：道は するする（よく転がる・コトンが はっきり）、草や田んぼは もさもさ（止まりやすい・緑の葉っぱが とぶ）、
// 砂浜は ずぶずぶ（すぐ止まる・音が こもる・砂けむり）、水を張った田んぼは ぱしゃぱしゃ（しぶき）
const GROUND = {
  road: { drag: 0.72, crr: 1, dust: '205,200,190', dv: 2.6, snd: 1, hz: 900 },   // crr：ころがり抵抗（道を1）・hz：転がる音の高さ
  dirt: { drag: 1, crr: 1.6, dust: '235,228,205', dv: 2.2, snd: 0.9, hz: 650 },
  grass: { drag: 1.35, crr: 2.6, dust: '104,178,72', dv: 1.4, snd: 0.55, bit: true, hz: 2600 },
  mud: { drag: 1.6, crr: 3.2, dust: '138,106,68', dv: 1.2, snd: 0.5, bit: true, hz: 420 },
  water: { drag: 1.7, crr: 3.5, dust: '160,205,232', dv: 0.9, snd: 0.4, bit: true, splash: true, hz: 1500 },
  sand: { drag: 1.9, crr: 4.5, dust: '231,207,140', dv: 0.9, snd: 0.3, big: true, hz: 380 },
};
// いまの天気（weather.js。気象庁）：雨の日は 地面が ぬれて すべる（はなしても 長く転がる・土ぼこりの代わりに 水しぶき）、雪の日は もっと すべる（雪が はねる・音が こもる）
const wxKind = () => { const w = window.NISHIO_WEATHER && window.NISHIO_WEATHER.current; return (w && w.kind) || ''; };
// 季節の葉：紅葉のころは 草の上で 赤・だいだい・黄色の 落ち葉が、桜のころは 花びらが はねる（ふだんは 草の色）
const LEAF_BITS = { koyo: ['200,100,30', '176,58,36', '201,154,30', '216,138,58'], sakura: ['246,168,192', '251,208,221', '255,236,242'] };
const groundBit = g => (g === GROUND.grass && (KOYO || SAKURA) ? (KOYO ? LEAF_BITS.koyo : LEAF_BITS.sakura)[(Math.random() * (KOYO ? 4 : 3)) | 0] : g.dust);
const WX_ROLL = { rain: { crr: 0.7, lin: 0.75, bit: '170,210,240', hz: 1.4 }, snow: { crr: 0.5, lin: 0.55, bit: '245,248,255', hz: 0.6 } };   // crr・lin：ころがり抵抗・速さに比べて へる分に かける数
// よごれ：砂・土の道・どろの田んぼを転がると、お米に 小さな しみ（地面の色）。草で 少しずつ・雨で だんだん・水に ぽちゃんで いっぺんに きれいになる
const DIRT_RATE = { sand: 0.22, dirt: 0.06, mud: 0.3, grass: -0.05, road: -0.01, water: -0.2 };
function groundAt(x, y) {
  const c = codeAt(Math.floor(x), Math.floor(y));
  if (c === C.R || c === C.H || c === C.L || c === C.T || c === C.Q || c === C.I) return GROUND.road;
  if (c === C.S) return GROUND.sand;
  if (c === C.F && typeof cityEd === 'function' && cityEd()) return GROUND.grass;   // まちの 版：こよみは 田んぼの 見た目 だけ を 変える。転がり方（速さ・止まりやすさ）・音・よごれは 月で 変えない（めいろの 道が 5〜6月 だけ おそく ならない ように）
  if (c === C.F) return PADDY_TILE === 'flooded' ? GROUND.water : PADDY_TILE === 'soil' ? GROUND.mud : GROUND.grass;
  if (c === C.G || c === C.P || c === C.W || c === C.K || c === C.V || c === C.E || c === C.U || c === C.Y) return GROUND.grass;
  return GROUND.dirt;
}
// ころころコンボ（第4弾サイクル82：ころころの 音と 数は 競わせない。参考：Haven Park＝自分の ペースで 歩き回る 探索で、スコアも 順位も なく 急かされず、同じ 穏やかな 反応が 返るだけ。
// 続けても 音や 反応は 段階的に 大きく・高く ならない）：転がり続けても 音程は 上がらず、数は 表示せず、きらきらも ふえない。コトンは いつも 同じ。
// 内側の 数えかた（combo.n・comboEnd・mzRt.run.combo＝その道の ふり返り用の 静かな 記録）だけ 残す。ポイントは つけない・ベストは 持たない・比べない
const combo = { n: 0, quietT: 0, shown: 0, beat: false, beatN: 0, near: 0, best: 0 };   // best：テスト用の 互換（今の 数と 同じ。保存も 比べも しない）
function comboStep() {   // 記録の 更新だけ（音・表示・きらきらは 出さない）
  combo.shown = performance.now(); combo.best = combo.n;   // best：テスト用の 互換（いつも 今の 数と 同じ）
  if (combo.n > mzRt.run.combo) mzRt.run.combo = combo.n;   // この ゴールまでの いちばん 長い コンボ
}
function comboEnd() {
  const n = combo.n, beat = combo.beat;
  combo.n = 0; combo.best = 0; combo.quietT = 0; combo.beat = false;
  if (n < 5) return;
  if (G.track) G.track('roll_combo', { n, best: combo.best });
}
// 速さの演出は 穏やかに（Smushi Come Home の物差し：速く動いても スピード線は 出さず、景色と 転がりで 速さを 伝える）
const speedFx = { k: 0, at: 0, vx: 1, vy: 0 };   // テスト用の 互換だけ（speedK は いつも 0。スピード線は 描かないので 更新する コードは ない）
// 転がるほど 頭の上の 芽が 育つ（サイクル150・塊魂：転がすほど 見た目が 育つ）。段階は 転がった道のり roll.d（マス）で決まり、そのセッションでは 下がらない。上がる瞬間だけ ぴっ（同じ音・同じ高さ）と 金の輪。文字は 出さない。サイクル158（差2）: 140マスで 止まらず、区間を だんだん 広げながら ゆっくり 育ち続ける（210・300・420。茎は 段階4で 伸び止まり、その先は 横の花と 金の実で 違いを 出す）。サイクル170（差14）: 420マスの 先も ゆっくり（570・760）。段階8で 左にも 横の花、段階9で 金の実が 2つ。サイクル171（差15）: 760マスの 先も ゆっくり（1000・1300）。段階10で 金の実が 3つ、段階11で その上に 小さな 白い花
const GROW_TH = [15, 40, 80, 140, 210, 300, 420, 570, 760, 1000, 1300, 1700, 2200, 2800, 3600, 4600, 5900, 7600, 9800, 12700, 16500, 21400, 27800, 36100, 46900, 60900, 79100, 102800, 133600, 173600, 225600, 293200, 381100];   // サイクル172（差16）: 1300マスの先も ゆっくり育つ（段階12=花が 8つぶの輪に、段階13=金の つぼみ）。サイクル173（差17）: 2200マスの先も（段階14=つぼみが開く、段階15=金の実）。サイクル174（差18）: 3600マスの先も（段階16=一番上に白い花、段階17=花が満ちる）。サイクル175（差19）: 5900マスの先も（段階18=一番上に金のつぼみ、段階19=つぼみが開く）。サイクル176（差20）: 9800マスの先も（段階20=一番上に金の実、段階21=その上に小さな白い花）。サイクル177（差21）: 16500マスの先も（段階22=一番上の花が満ちる、段階23=その上に金のつぼみ）。サイクル178（差22）: 27800マスの先も（段階24=一番上のつぼみが開く、段階25=その上に金の実）。サイクル179（差23）: 46900マスの先も（段階26=一番上の実の上に小さな白い花、段階27=その花が満ちる）。サイクル180（差24）: 79100マスの先も（段階28=一番上の花の上に金のつぼみ、段階29=そのつぼみが開く）。サイクル181（差25）: 133600マスの先も（段階30=一番上のつぼみの上に金の実、段階31=その上に小さな白い花）。サイクル182（差26）: 225600マスの先も（段階32=一番上の花が満ちる、段階33=その上に金のつぼみ）
const grow = { stage: 0, popT: 0 };
function growStageFor(d) { let s = 0; for (let i = 0; i < GROW_TH.length; i++) if (d >= GROW_TH[i]) s = i + 1; return s; }
function growStep(hx, by, u, now) {
  // pt は 0 より 小さく しない：now は こまの 始まりの 時刻、popT は 同じ こまの 中で あとから 取った performance.now()。重い こま では now < popT に なり、
  // 金の 輪の 半径（13 + 11 * pt）が マイナス → arc が エラーを 投げて その こまの 絵が とちゅうで 止まって いた（通しの 確かめ startTilt が 落ちる わけ。運営者 2026-12-06「直して」）
  const st = grow.stage, pt = grow.popT ? Math.max(0, (now - grow.popT) / 800) : 1;
  if (!st && pt >= 1) return;
  const q = Math.max(1, Math.round(u)), sway = Math.round(Math.sin(now / 420) * Math.min(1, roll.v / 2) * q), lift = pt < 1 ? Math.round(Math.sin(pt * Math.PI) * 2 * q) : 0;
  const x0 = Math.round(hx) + sway, y0 = Math.round(by - 15 * u) - lift, ga = ctx.globalAlpha;
  if (pt < 1) {   // 金の 細い輪が そっと 広がって 消える
    ctx.globalAlpha = ga * (1 - pt) * 0.7; ctx.strokeStyle = '#ffd84a'; ctx.lineWidth = q;
    ctx.beginPath(); ctx.arc(hx, by, (13 + 11 * pt) * u, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = ga;
  }
  if (!st) return;
  const sh = 2 + Math.min(st, 4);   // 茎の 高さ（段階4まで 1段ずつ のびる。その先は 伸び止まる＝サイクル158）
  ctx.fillStyle = '#4c9a3a'; ctx.fillRect(x0, y0 - sh * q, q, sh * q);   // 茎
  ctx.fillStyle = '#7fd05a'; ctx.fillRect(x0 + q, y0 - (sh + 1) * q, 2 * q, q); ctx.fillRect(x0 + q, y0 - sh * q, q, q);   // 葉1（右へ 2つぶ）
  if (st >= 2) { ctx.fillRect(x0 - 2 * q, y0 - (sh + 1) * q, 2 * q, q); ctx.fillRect(x0 - q, y0 - sh * q, q, q); }   // 葉2（左へ 2つぶ）
  if (st >= 3) { ctx.fillRect(x0 + q, y0 - 2 * q, q, q); ctx.fillRect(x0 - q, y0 - 2 * q, q, q); }   // 下の 葉（根もとにも 緑が 増える）
  if (st === 3) { ctx.fillStyle = '#ffd84a'; ctx.fillRect(x0, y0 - (sh + 2) * q, q, 2 * q); }   // 金のつぼみ（たて長）
  if (st >= 4) { ctx.fillStyle = '#ffffff'; for (const [fx, fy] of [[0, -2], [-1, -1], [1, -1], [0, 0], [-1, -2], [1, -2]]) ctx.fillRect(x0 + fx * q, y0 - (sh + 1) * q + fy * q, q, q); ctx.fillStyle = '#ffd84a'; ctx.fillRect(x0, y0 - (sh + 1) * q - q, q, q); }   // 小さな白い花（6つぶ＋金の まん中）
  if (st >= 5) { const sx0 = x0 + 4 * q; ctx.fillStyle = '#4c9a3a'; ctx.fillRect(x0 + 2 * q, y0 - sh * q, 2 * q, q); if (st >= 6) ctx.fillRect(x0 + 4 * q, y0 - sh * q, q, q); ctx.fillStyle = '#ffffff'; if (st === 5) { for (const [fx, fy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) ctx.fillRect(sx0 + fx * q, y0 - (sh + 1) * q + fy * q, q, q); ctx.fillStyle = '#ffd84a'; ctx.fillRect(sx0, y0 - (sh + 1) * q, q, q); } else { for (const [fx, fy] of [[0, -2], [-1, -1], [1, -1], [0, 0], [-1, -2], [1, -2]]) ctx.fillRect(sx0 + fx * q, y0 - (sh + 1) * q + fy * q, q, q); ctx.fillStyle = '#ffd84a'; ctx.fillRect(sx0, y0 - (sh + 1) * q - q, q, q); } }   // 横の花（茎から 枝でつなぐ＝サイクル162。メインと 1つぶ 間を 空けて。段階5は 小さく4つぶ、段階6からは メインと 同じ大きさ）
  if (st >= 8) { const lx0 = x0 - 4 * q; ctx.fillStyle = '#4c9a3a'; ctx.fillRect(x0 - 3 * q, y0 - sh * q, 2 * q, q); ctx.fillRect(x0 - 4 * q, y0 - sh * q, q, q); ctx.fillStyle = '#ffffff'; for (const [fx, fy] of [[0, -2], [-1, -1], [1, -1], [0, 0], [-1, -2], [1, -2]]) ctx.fillRect(lx0 + fx * q, y0 - (sh + 1) * q + fy * q, q, q); ctx.fillStyle = '#ffd84a'; ctx.fillRect(lx0, y0 - (sh + 1) * q - q, q, q); }   // 左の 横の花（サイクル170：右の 段階6と 同じ 大きさ・枝つき。茎から 左へ つながる）
  if (st >= 7) { ctx.fillStyle = '#ffd84a'; ctx.fillRect(x0 + q, y0 - (sh + 5) * q, 2 * q, 2 * q); }   // 金の実（2つの花の 上・間に 2×2つぶ。花びらとは 重ならない 高さ）
  if (st >= 9) { ctx.fillStyle = '#ffd84a'; ctx.fillRect(x0 - 3 * q, y0 - (sh + 5) * q, 2 * q, 2 * q); }   // 2つめの 金の実（左の花と メインの花の 間・上。サイクル170）
  if (st >= 10) { ctx.fillStyle = '#ffd84a'; ctx.fillRect(x0 - q, y0 - (sh + 7) * q, 2 * q, 2 * q); }   // 3つめの 金の実（2つの 実の 間・二段 高く。段差で 実が 3つに 見分けられる。サイクル171・Codex指摘で一段追加）
  if (st >= 11) { const fx0 = x0, fy0 = y0 - (sh + 9) * q; ctx.fillStyle = '#ffffff'; for (const [fx, fy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) ctx.fillRect(fx0 + fx * q, fy0 + fy * q, q, q); ctx.fillStyle = '#ffd84a'; ctx.fillRect(fx0, fy0, q, q); }   // 中央の実の 上の 小さな 白い花（4つぶ＋金の まん中。サイクル171）
  if (st >= 12) { const fx0 = x0, fy0 = y0 - (sh + 9) * q; ctx.fillStyle = '#ffffff'; for (const [fx, fy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) ctx.fillRect(fx0 + fx * q, fy0 + fy * q, q, q); }   // 花が 3×3の輪に 満ちる（サイクル172）
  if (st >= 13) { ctx.fillStyle = '#ffd84a'; ctx.fillRect(x0, y0 - (sh + 12) * q, q, 2 * q); }   // 一番上の 金の つぼみ（サイクル172）
  if (st >= 14) { ctx.fillStyle = '#ffffff'; ctx.fillRect(x0 - q, y0 - (sh + 11) * q, q, q); ctx.fillRect(x0 + q, y0 - (sh + 11) * q, q, q); }   // つぼみが 開く（サイクル173）
  if (st >= 15) { ctx.fillStyle = '#ffd84a'; ctx.fillRect(x0 - q, y0 - (sh + 14) * q, 2 * q, 2 * q); }   // 一番上に 金の 実（サイクル173）
  if (st >= 16) { const fx0 = x0, fy0 = y0 - (sh + 16) * q; ctx.fillStyle = '#ffffff'; for (const [fx, fy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) ctx.fillRect(fx0 + fx * q, fy0 + fy * q, q, q); ctx.fillStyle = '#ffd84a'; ctx.fillRect(fx0, fy0, q, q); }   // 一番上の 実の 上に 小さな 白い花（サイクル174）
  if (st >= 17) { const fx0 = x0, fy0 = y0 - (sh + 16) * q; ctx.fillStyle = '#ffffff'; for (const [fx, fy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) ctx.fillRect(fx0 + fx * q, fy0 + fy * q, q, q); }   // 花が 8つぶの 輪に 満ちる（サイクル174）
  if (st >= 18) { ctx.fillStyle = '#ffd84a'; ctx.fillRect(x0, y0 - (sh + 19) * q, q, 2 * q); }   // 一番上の 花の 上に 金の つぼみ（サイクル175）
  if (st >= 19) { ctx.fillStyle = '#ffffff'; ctx.fillRect(x0 - q, y0 - (sh + 18) * q, q, q); ctx.fillRect(x0 + q, y0 - (sh + 18) * q, q, q); }   // つぼみが 開く（サイクル175）
  if (st >= 20) { ctx.fillStyle = '#ffd84a'; ctx.fillRect(x0 - q, y0 - (sh + 21) * q, 2 * q, 2 * q); }   // つぼみの 上に 金の 実（サイクル176）
  if (st >= 21) { const fx0 = x0, fy0 = y0 - (sh + 23) * q; ctx.fillStyle = '#ffffff'; for (const [fx, fy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) ctx.fillRect(fx0 + fx * q, fy0 + fy * q, q, q); ctx.fillStyle = '#ffd84a'; ctx.fillRect(fx0, fy0, q, q); }   // 実の 上に 小さな 白い花（サイクル176）
  if (st >= 22) { const fx0 = x0, fy0 = y0 - (sh + 23) * q; ctx.fillStyle = '#ffffff'; for (const [fx, fy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) ctx.fillRect(fx0 + fx * q, fy0 + fy * q, q, q); }   // 一番上の 花が 満ちる（サイクル177）
  if (st >= 23) { ctx.fillStyle = '#ffd84a'; ctx.fillRect(x0, y0 - (sh + 26) * q, q, 2 * q); }   // 花の 上に 金の つぼみ（サイクル177）
  if (st >= 24) { ctx.fillStyle = '#ffffff'; ctx.fillRect(x0 - q, y0 - (sh + 25) * q, q, q); ctx.fillRect(x0 + q, y0 - (sh + 25) * q, q, q); }   // 一番上の つぼみが 開く（サイクル178）
  if (st >= 25) { ctx.fillStyle = '#ffd84a'; ctx.fillRect(x0 - q, y0 - (sh + 28) * q, 2 * q, 2 * q); }   // つぼみの 上に 金の 実（サイクル178）
  if (st >= 26) { const fx0 = x0, fy0 = y0 - (sh + 30) * q; ctx.fillStyle = '#ffffff'; for (const [fx, fy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) ctx.fillRect(fx0 + fx * q, fy0 + fy * q, q, q); ctx.fillStyle = '#ffd84a'; ctx.fillRect(fx0, fy0, q, q); }   // 実の 上に 小さな 白い花（サイクル179）
  if (st >= 27) { const fx0 = x0, fy0 = y0 - (sh + 30) * q; ctx.fillStyle = '#ffffff'; for (const [fx, fy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) ctx.fillRect(fx0 + fx * q, fy0 + fy * q, q, q); }   // 一番上の 花が 満ちる（サイクル179）
  if (st >= 28) { ctx.fillStyle = '#ffd84a'; ctx.fillRect(x0, y0 - (sh + 33) * q, q, 2 * q); }   // 一番上の 花の上に 金の つぼみ（サイクル180）
  if (st >= 29) { ctx.fillStyle = '#ffffff'; ctx.fillRect(x0 - q, y0 - (sh + 32) * q, q, q); ctx.fillRect(x0 + q, y0 - (sh + 32) * q, q, q); }   // つぼみが 開く（サイクル180）
  if (st >= 30) { ctx.fillStyle = '#ffd84a'; ctx.fillRect(x0 - q, y0 - (sh + 35) * q, 2 * q, 2 * q); }   // 一番上の つぼみの上に 金の 実（サイクル181）
  if (st >= 31) { const fx0 = x0, fy0 = y0 - (sh + 37) * q; ctx.fillStyle = '#ffffff'; for (const [fx, fy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) ctx.fillRect(fx0 + fx * q, fy0 + fy * q, q, q); ctx.fillStyle = '#ffd84a'; ctx.fillRect(fx0, fy0, q, q); }   // その上に 小さな 白い 花（サイクル181）
  if (st >= 32) { const fx0 = x0, fy0 = y0 - (sh + 37) * q; ctx.fillStyle = '#ffffff'; for (const [fx, fy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) ctx.fillRect(fx0 + fx * q, fy0 + fy * q, q, q); }   // 一番上の 花が 満ちる（サイクル182）
  if (st >= 33) { ctx.fillStyle = '#ffd84a'; ctx.fillRect(x0, y0 - (sh + 40) * q, q, 2 * q); }   // その上に 金の つぼみ（サイクル182）
}
// サイクル206（はじめの 1分・こまが おそい／ふぞろいな スマホ）：つぶれの ばねは 1こまを 1回で 計算して いた。1こまが 0.081秒より 長いと 計算が こわれ、
// つぶれが こまごとに 約 2.2倍に ふえて、お米が 画面から 消えた（4こまに 1こま 0.085秒 かかる だけで、歩いて いる 間の 6わりは お米が 見えない）。
// 直し：ばねは SQ_STEP（1/60秒）より 長く きざまない（60fps・120fps の 見た目は そのまま）。つぶれは ±SQ_MAX に おさめる（どんな こまでも 消えない）
const SQ_STEP = 1 / 60, SQ_MAX = 0.5;
function squashSpring(st, dt) {
  for (let rem = Math.min(Math.max(dt, 0), 0.5); rem > 1e-6;) {
    const h = Math.min(rem, SQ_STEP);
    st.sqv += (-st.sq * 260 - st.sqv * 14) * h; st.sq += st.sqv * h;
    rem -= h;
  }
  if (!(Math.abs(st.sq) <= SQ_MAX)) { st.sq = st.sq > 0 ? SQ_MAX : st.sq < 0 ? -SQ_MAX : 0; st.sqv = 0; }
}
// 道のコインでぽん。3枚ごとに高くはずむ。地図上の位置・速度は変えない。
function tripCoinHop(n, now) {
  roll.happyT = Math.max(roll.happyT || 0, 0.6);
  // 道の旅コインだけ、続けて取るとド・ミ・ソ。ひと息ついたらドから。
  const gap = now - roll.coinAt;
  roll.coinNote = gap >= 0 && gap < 1800 ? (roll.coinNote + 1) % 3 : 0;
  roll.coinAt = now;
  dotSound(0, [523.25, 659.26, 783.99][roll.coinNote]);
  if (calmMotion) return;
  const third = n % 3 === 0;
  // riceFeel の重力は 22。走行中の跳ねに重なったら、頂点までの残りだけを補う。
  const launch = third ? 3.9 : 3.2;
  const v2 = (launch * launch - 2 * 22 * roll.h) * (KP.grav || 1);
  if (v2 > 0) {
    roll.hv = Math.max(roll.hv, Math.sqrt(v2));
    roll.h = Math.max(roll.h, 0.001);
    roll.kind = 'hop';
  }
  if (third) {
    for (const vx of [-3, -1.5, 1.5, 3]) {
      mzFx.push({ t0: now, vx, vy: Math.abs(vx) - 6, k: 'rice', ph: 0, spin: 10, c: '#ffdd69', life: 0.48 });
    }
  }
}
function riceFeel(dt, speed) {
  { const gs = growStageFor(roll.d); if (gs > grow.stage) { grow.stage = gs; grow.popT = performance.now(); dotSound(0); } }   // 段階が 上がる瞬間だけ（下がらない）
  if (combo.n) { combo.quietT = speed < 0.6 ? combo.quietT + dt : 0; if (combo.quietT > 0.7) comboEnd(); }   // 止まったら おしまい
  const g = roll.gnd = roll.last ? groundAt(roll.last.x, roll.last.y) : GROUND.dirt, wx = WX_ROLL[wxKind()];
  {   // よごれ（速く転がるほど つく）
    const key = Object.keys(GROUND).find(k => GROUND[k] === g) || 'dirt', r = DIRT_RATE[key] || 0;
    const add = r > 0 ? r * Math.min(1, speed / 4) : r;
    if (r > 0 && speed > 0.3) roll.dirtCol = g.dust;
    roll.dirt = Math.max(0, Math.min(1, roll.dirt + (r > 0 && speed <= 0.3 ? 0 : add) * dt - (wxKind() === 'rain' ? 0.08 * dt : 0)));
  }
  const ka = Math.floor((roll.ang + Math.PI / 2) / Math.PI), ks = Math.floor((roll.spin + Math.PI / 2) / Math.PI), kp = Math.floor((roll.pitch + Math.PI / 2) / Math.PI), k = ka + ',' + ks + ',' + kp;   // 寝ころんだ回数（くるくるは 横を向いた回数・たての ころころは 前に 寝た回数）
  if (k !== roll.side) {
    const n = ka + ks + kp; roll.side = k;
    if (speed > 0.6 && roll.h <= 0) {
      if (speed > 1.2 && rollOn && G.demo) { combo.n++; combo.quietT = 0; comboStep(); }   //c82 内側の 記録だけ（音は 変わらない）
      kotoSound(Math.min(1, speed / 5) * g.snd);   // コトンは いつも 同じ
      roll.sq = Math.max(roll.sq, ROLL_DYN.kotoSq * (KP.kotoSq || 1)); roll.sqx = false;
      if (ROLL_DYN.kbMs) { roll.kb = 0.0001; roll.kbA = Math.min(ROLL_DYN.kbMax, speed * ROLL_DYN.kbK); roll.kotoN = (roll.kotoN || 0) + 1; }   // ぽんと はずむ（絵 だけ）
      if (speed > ROLL_DYN.dustV && roll.last) for (let i = 0; i < ROLL_DYN.dustN && roll.dust.length < 24; i++) roll.dust.push({ x: roll.last.x, y: roll.last.y, t: 0, s: 0.6 + Math.random() * 0.5, vx: (i ? 1 : -1) * (0.5 + Math.random() * 0.6), c: groundBit(g), bit: g.bit && (KOYO || SAKURA) });   // 土ぼこりを ける
      const hopV = KP.hopV || HOP_V;
      if (speed > hopV && (KP.hopEvery === 1 || (n & 1))) { roll.hv = (2.2 + (speed - hopV) * 0.4) * (KP.hopPow || 1); roll.h = 0.001; roll.kind = 'hop'; }   // ぴょん：速いと、2回に1回 とびはねる（転がり方で かわる）
    }
  }
  if (roll.h > 0) {   // とんでいる：落ちてきて、ついたら ぺたっ
    roll.hv -= 22 * (KP.grav || 1) * dt; roll.h += roll.hv * dt;
    if (roll.h <= 0) {   // 強く落ちるほど ぺたっと つぶれて、画面も ゆれる
      const imp = Math.abs(roll.hv);
      roll.h = 0; roll.hv = 0; roll.sq = Math.min(0.3, 0.1 + imp * 0.03); roll.sqv = 0; roll.sqx = false;
      if (imp > 4) roll.shake = Math.min(1, (imp - 4) * 0.12);
      kotoSound(Math.min(1, 0.5 + imp / 10) * g.snd, imp > 5);
      if (imp > 3) riceThud(imp * 0.6, 0, 1, groundBit(g));   // ⑥ 着地：v = √(2gh) に 比べて どすん（コインの ぽん 程度の 小さな はね では 鳴らさない）
      for (let i = 0; i < 3; i++) roll.dust.push({ x: roll.last ? roll.last.x : 0, y: roll.last ? roll.last.y : 0, t: 0, s: 0.5 + Math.random() * 0.5, vx: (i - 1) * 0.9, c: groundBit(g), bit: g.bit && (KOYO || SAKURA) });
    }
  }
  if (KP.trip && speed > 2 && roll.h <= 0 && Math.random() < KP.trip * dt) { roll.hv = 1.8; roll.h = 0.001; roll.dizzyT = 0.8; kotoSound(0.6, true); }   // すってんころりん：つまずいて ころぶ
  koroTrail(dt, speed);
  if (roll.h <= 0 && speed > 1.2) roll.mvPk = Math.max(roll.mvPk || 0, speed);   // 重さ：止まる ときの ずしっ（いちばん 速かった 速さを おぼえる）
  else if (roll.h <= 0 && speed < 0.15 && (roll.mvPk || 0) > 1.6) { if (!RICE_AB.light) riceSettle(roll.mvPk, g); roll.mvPk = 0; }
  if (roll.kb > 0) { roll.kb += dt; if (roll.kb >= ROLL_DYN.kbMs || speed < 0.3) roll.kb = 0; }   // コトンの はずみ（止まったら すぐ 地面へ）
  squashSpring(roll, dt);   // つぶれの ばね
  if (Math.abs(roll.sq) < 0.002 && Math.abs(roll.sqv) < 0.02) { roll.sq = 0; roll.sqv = 0; roll.sqVis = false; }
  roll.shake = Math.max(0, roll.shake - dt * 3);
  roll.ouchT = Math.max(0, roll.ouchT - dt); roll.happyT = Math.max(0, roll.happyT - dt); roll.dizzyT = Math.max(0, roll.dizzyT - dt);
  roll.wetT = Math.max(0, roll.wetT - dt); roll.jumpCd = Math.max(0, roll.jumpCd - dt); roll.sendT = Math.max(0, roll.sendT - dt);
  const glance = roll.kind === 'stop' && roll.idle > 2.5 && roll.idle < 12 ? [0, -1.5, 0, 1.5][Math.floor(roll.idle / 2.2) % 4] : 0;   // 止まって しばらくすると、きょろきょろ（右・左を見る）
  roll.look += (glance - roll.look) * Math.min(1, dt * 8);
  roll.dustT -= dt;
  if (speed > g.dv && roll.h <= 0 && roll.dustT <= 0) {   // 土ぼこり（地面の色。草・田んぼは葉っぱや どろ、水は しぶきが はねる）
    roll.dustT = g.big ? 0.04 : 0.06;
    roll.dust.push({ x: roll.last ? roll.last.x : 0, y: roll.last ? roll.last.y : 0, t: 0, s: (g.big ? 0.9 : 0.6) + Math.random() * 0.6, c: wx && !g.splash ? wx.bit : groundBit(g), bit: wx ? true : g.bit, vx: (Math.random() - 0.5) * 1.2 });   // 雨・雪の日は 水しぶき・雪
  }
  for (const p of roll.dust) p.t += dt;
  roll.dust = roll.dust.filter(p => p.t < 0.45);
}
// 重さ：止まった しゅんかん、おもい つぶが 地面に ずしっと 沈んで ぷるんと もどる（つぶれ だけ・音なし。速かった ほど 大きい）。土ぼこりが 左右に 少し
function riceSettle(pk, g) {
  roll.sq = Math.max(roll.sq, (calmMotion ? 0.5 : 1) * (0.05 + Math.min(0.06, pk * 0.012))); roll.sqv = 0; roll.sqx = false;
  if (!calmMotion && roll.last) for (const vx of [-0.7, 0.7]) roll.dust.push({ x: roll.last.x, y: roll.last.y, t: 0, s: 0.7 + Math.random() * 0.3, vx, c: groundBit(g), bit: false });
  roll.settleN = (roll.settleN || 0) + 1;   // 確かめ用
}
// 重さ：止まって いた つぶが 押されて 動きだす しゅんかん、進む 向きに ぐっと つぶれて（ためて）から 出る（絵 だけ。速さ・当たりは 変えない）。f：ころがり抵抗を こえた 力（マス/秒²）
function ricePhysStart(fx, fy, f) {
  if (!((roll.idle || 0) > 0.15) || !(f > 0)) return;
  roll.sq = Math.max(roll.sq, (calmMotion ? 0.5 : 1) * Math.min(0.12, 0.05 + f * 0.01)); roll.sqv = 0; roll.sqx = Math.abs(fx) >= Math.abs(fy);
  roll.sqVis = true;   // この つぶれは 絵 だけ：お米の 箱（roll.box。町名の 札・名所の 絵の 置き場所）は 動かさない（タップの のび・息 と 同じ。サイクル231b）
  roll.startN = (roll.startN || 0) + 1;   // 確かめ用
}
let kotoCtx = null;
// 音の出力を作る間はタップも描画も待たされる。転がり・カード・ご当地の曲で1つを使う。
// 音を出すかどうかは各呼び出し元で決める。ページを開いただけでは作らない。
let soundRetryAt = 0;
function soundContext() {
  if (kotoCtx) return kotoCtx;
  // 音が使えないとき、同じタップの効果音ごとに作り直さない。次の操作で復帰できるようにする。
  if (Date.now() < soundRetryAt) return null;
  try { kotoCtx = new (window.AudioContext || window.webkitAudioContext)(); }
  catch { soundRetryAt = Date.now() + 2000; }
  return kotoCtx;
}
function boingSound(v, hi) {   // やわらかい 生け垣で はね返った：ぽよん（低い 音から 上がって、少し ふるえる）。hi：ばねの わざ（高く のびる びよーん。れんぱつでは 高くならない：いつも 同じ 音程）
  try {
    if (typeof window !== 'undefined' && window.NSG_SFX_OFF === true) return;   // まちの 版の 🔇（edition-matsuri.js）：保存できない 端末でも 切った 音は 鳴らさない
    if (localStorage.getItem('nsg_bgm') === 'false' || document.hidden) return;
    if (!soundContext()) return;
    if (kotoCtx.state === 'suspended') kotoCtx.resume();
    const t = kotoCtx.currentTime, o = kotoCtx.createOscillator(), w = kotoCtx.createOscillator(), wg = kotoCtx.createGain(), g = kotoCtx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(hi ? 240 : 170, t); o.frequency.exponentialRampToValueAtTime(hi ? 760 : 420, t + 0.16);
    w.frequency.setValueAtTime(18, t); wg.gain.setValueAtTime(25, t); w.connect(wg); wg.connect(o.frequency);   // ぷるぷる
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09 * (0.4 + v * 0.6), t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    o.connect(g); g.connect(kotoCtx.destination); o.start(t); w.start(t); o.stop(t + 0.26); w.stop(t + 0.26);
  } catch (e) { /* 音が出せない端末 */ }
}
function kotoSound(v, low, thud) {   // 木の小さな「コトン」（音の設定がオフなら鳴らさない）。thud：重さの どすん（110Hz から 45Hz へ さがる 短い 低い 音。時間や 動きは 変えない）
  try {
    if (typeof window !== 'undefined' && window.NSG_SFX_OFF === true) return;   // まちの 版の 🔇（edition-matsuri.js）：保存できない 端末でも 切った 音は 鳴らさない
    if (localStorage.getItem('nsg_bgm') === 'false' || document.hidden) return;
    if (!soundContext()) return;
    if (kotoCtx.state === 'suspended') kotoCtx.resume();
    const t = kotoCtx.currentTime, o = kotoCtx.createOscillator(), g = kotoCtx.createGain();
    if (thud) {
      o.type = 'sine'; o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06 + 0.16 * Math.max(0, Math.min(1, v)), t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g); g.connect(kotoCtx.destination); o.start(t); o.stop(t + 0.2);
      window.__riceThudN = (window.__riceThudN || 0) + 1;   // 確かめ用：鳴らした 回数
      return;
    }
    o.type = 'triangle';
    o.frequency.setValueAtTime(low ? 170 : 620 + Math.random() * 120, t);
    o.frequency.exponentialRampToValueAtTime(low ? 90 : 330, t + 0.08);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime((low ? 0.16 : 0.05) * (0.5 + v / 2), t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + (low ? 0.16 : 0.09));
    o.connect(g); g.connect(kotoCtx.destination); o.start(t); o.stop(t + 0.2);
  } catch (e) { /* 音が出せない端末 */ }
}
function thudSound(v) { kotoSound(v, true, true); }   // どすん：重い つぶが 当たる・着地する 低い 音（kotoSound の thud。v 0〜1）
// 転がり方のバリエーション（速さと向きで かわる）：
//   よちよち … ゆっくりのときは 転がらずに、左右に ゆれながら進む（起き上がりこぼしの まま）
//   ころころ … 横へは でんぐり返って転がる（いままでの転がり方）
//   くるくる … たて（上・下）へは、立ったまま こまのように回る（顔 → よこ → うしろ姿 → 顔）
//   ぴょん   … とても速いと、コトンの2回に1回 とびはねる（つくと ぺたっ）
const WADDLE_V = 1.1, HOP_V = 4.6;   // マス/秒（サイクル68・のんびり転がる：4.2→4.6。ROLL_MAX より 上＝ふつうの 転がりでは 速さだけで 跳ねない。転がり方スタイルの hopV は 従来どおり）
// 転がる音（ころころ…）：小さな ざらざらの音を ずっと流し、速さで大きく、地面で音の高さを かえる（道は かるく・草は さらさら・砂は こもる）。音の設定がオフ・画面が かくれているときは 鳴らさない
const rumble = { g: null, f: null };
function rumbleTick(v, g) {
  const ctxA = kotoCtx;
  if (!ctxA || ctxA.state !== 'running') return;   // コトンを鳴らしたあと（画面をさわったあと）から
  try {
    if (!rumble.g) {
      const buf = ctxA.createBuffer(1, ctxA.sampleRate, ctxA.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = ctxA.createBufferSource(); src.buffer = buf; src.loop = true;
      rumble.f = ctxA.createBiquadFilter(); rumble.f.type = 'bandpass'; rumble.f.Q.value = 1.2;
      rumble.g = ctxA.createGain(); rumble.g.gain.value = 0;
      src.connect(rumble.f); rumble.f.connect(rumble.g); rumble.g.connect(ctxA.destination); src.start();
    }
    let off = document.hidden; try { off = off || localStorage.getItem('nsg_bgm') === 'false'; } catch (e) { /* noop */ }
    if (typeof window !== 'undefined' && window.NSG_SFX_OFF === true) off = true;   // まちの 版の 🔇
    const t = ctxA.currentTime, vol = off || v < 0.3 ? 0 : Math.min(1, (v - 0.3) / 5) * 0.035 * (0.5 + g.snd / 2);
    rumble.g.gain.setTargetAtTime(vol, t, 0.05);
    const wx = WX_ROLL[wxKind()];
    rumble.f.frequency.setTargetAtTime(g.hz * (wx ? wx.hz : 1) * (0.8 + Math.min(v, 6) / 15), t, 0.08);
  } catch (e) { /* 音が出せない端末 */ }
}
// 水に ぽちゃん・線路で ガタン の音（コトンと同じく Web Audio で作る。音の設定がオフなら鳴らさない）
function sfxCtx() {
  try {
    if (typeof window !== 'undefined' && window.NSG_SFX_OFF === true) return null;   // まちの 版の 🔇
    if (localStorage.getItem('nsg_bgm') === 'false' || document.hidden) return null;
    if (!soundContext()) return null;
    if (kotoCtx.state === 'suspended') kotoCtx.resume();
    return kotoCtx;
  } catch (e) { return null; }
}
{   // 転がる音が 初回から 鳴るように、最初の さわり・キーで 一度だけ 音を 解錠（音の設定オフ・画面が 隠れた ときは sfxCtx が 何もしない）
  const unlock = () => { if (!sfxCtx()) return; document.removeEventListener('pointerdown', unlock, true); document.removeEventListener('keydown', unlock, true); };   // 音を 切って いる 間は 外さない：🔊 に もどした あとの さわり で 解錠する（iPhone は 指の 操作の 中で しか 音を 始められない）
  document.addEventListener('pointerdown', unlock, true); document.addEventListener('keydown', unlock, true);
}
function grainSound() {   // ちりん：金の米つぶを ひろった（高い 2音）
  const a = sfxCtx();
  if (!a) return;
  try {
    const t = a.currentTime;
    for (const [f, d] of [[1320, 0], [1980, 0.07]]) {
      const o = a.createOscillator(), g = a.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(f, t + d);
      g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.06, t + d + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.25);
      o.connect(g); g.connect(a.destination); o.start(t + d); o.stop(t + d + 0.3);
    }
  } catch (e) { /* 音が出せない端末 */ }
}
function padSound(chain = 1) {   // びゅん：下から 上へ すべる 音と、風の しゅっ、茶せんの しゃかしゃか。Haven Park の ものさし：続けて のっても いつも 同じ 高さ（chain は 互換で 残すだけ）
  const a = sfxCtx();
  if (!a) return;
  try {
    const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(330, t); o.frequency.exponentialRampToValueAtTime(1320, t + 0.16);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.24);
    const buf = a.createBuffer(1, Math.floor(a.sampleRate * 0.25), a.sampleRate), dd = buf.getChannelData(0);
    for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / dd.length);
    const n = a.createBufferSource(), f = a.createBiquadFilter(), ng = a.createGain();
    n.buffer = buf; f.type = 'bandpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(3200, t + 0.2); f.Q.value = 1.2; ng.gain.value = 0.05;
    n.connect(f); f.connect(ng); ng.connect(a.destination); n.start(t);
    for (let k = 0; k < 3; k++) {   // 抹茶びゅん（西尾らしく）：茶せんで 点てる「しゃかしゃか」。高い ざらざらを 3回、45ms おきに
      const tk = t + 0.12 + k * 0.045, wb = a.createBuffer(1, Math.floor(a.sampleRate * 0.03), a.sampleRate), wd = wb.getChannelData(0);
      for (let i = 0; i < wd.length; i++) wd[i] = (Math.random() * 2 - 1) * (1 - i / wd.length);
      const w = a.createBufferSource(), wf = a.createBiquadFilter(), wg = a.createGain();
      w.buffer = wb; wf.type = 'bandpass'; wf.frequency.value = 4800 + k * 400; wf.Q.value = 2; wg.gain.value = 0.035;
      w.connect(wf); wf.connect(wg); wg.connect(a.destination); w.start(tk);
    }
  } catch (e) { /* 音が出せない端末 */ }
}
function dotSound(i, f = 1046.5) {   // ぴっ：ごはんつぶを ひろう。Haven Park の ものさし：何個目でも 同じ 高さ（i は 互換で 残すだけ）。旅コインだけ別の音を指定
  const a = sfxCtx();
  if (!a) return;
  try {
    const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
    o.type = 'square'; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.018, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.08);
  } catch (e) { /* 音が出せない端末 */ }
}
function chordSound() {   // じゃーん：列を ぜんぶ ひろった（ドミソド を すこしずつ ずらして）
  const a = sfxCtx();
  if (!a) return;
  try {
    const t = a.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      const o = a.createOscillator(), g = a.createGain(), d = i * 0.04;
      o.type = 'triangle'; o.frequency.setValueAtTime(f, t + d);
      g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.04, t + d + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.45);
      o.connect(g); g.connect(a.destination); o.start(t + d); o.stop(t + d + 0.5);
    });
  } catch (e) { /* noop */ }
}
function splashSound(v) {   // ぽちゃん：上がる「ぽ」と、しぶきの ざっ
  const a = sfxCtx();
  if (!a) return;
  try {
    const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(320, t); o.frequency.exponentialRampToValueAtTime(980, t + 0.09);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09 * (0.5 + v / 2), t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.16);
    const buf = a.createBuffer(1, Math.floor(a.sampleRate * 0.3), a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    const n = a.createBufferSource(), f = a.createBiquadFilter(), ng = a.createGain();
    n.buffer = buf; f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.8; ng.gain.value = 0.07 * (0.5 + v / 2);
    n.connect(f); f.connect(ng); ng.connect(a.destination); n.start(t + 0.02);
  } catch (e) { /* noop */ }
}
function hedgeSound(v) {   // がさっ：めいろの 生け垣に 当たる（葉っぱの ざわっ と、やわらかい ぽすっ）
  const a = sfxCtx();
  if (!a) return;
  try {
    const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(90, t + 0.08);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06 * (0.4 + v * 0.6), t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.12);
    const buf = a.createBuffer(1, Math.floor(a.sampleRate * 0.22), a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) { const k = i / d.length; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, 2) * (k < 0.4 || (k > 0.5 && k < 0.7) ? 1 : 0.35); }   // ざわ、ざっ
    const n = a.createBufferSource(), f = a.createBiquadFilter(), ng = a.createGain();
    n.buffer = buf; f.type = 'bandpass'; f.frequency.value = 3200; f.Q.value = 0.7; ng.gain.value = 0.06 * (0.4 + v * 0.6);
    n.connect(f); f.connect(ng); ng.connect(a.destination); n.start(t);
  } catch (e) { /* noop */ }
}
function clackSound(v) {   // ガタン ゴトン：線路の つぎめを 2回
  const a = sfxCtx();
  if (!a) return;
  try {
    for (const [dt, hz] of [[0, 210], [0.1, 160]]) {
      const t = a.currentTime + dt, o = a.createOscillator(), g = a.createGain();
      o.type = 'square'; o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(hz * 0.55, t + 0.06);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.035 * (0.5 + v / 2), t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.08);
    }
  } catch (e) { /* noop */ }
}
// 話を とじたら、行き先への道（A*）の 少し先へ向けて 押す。お米の となりに しばらく 行き先を指す 矢印
function npcSendOff() {
  const s = npcSend; npcSend = null;
  const g = G.guide;
  if (!s || !g || rp.x === null) return;
  const p = toTile(g.lat, g.lng), sx = Math.floor(rp.x), sy = Math.floor(rp.y), gx = Math.floor(p.x), gy = Math.floor(p.y);
  const avoid = new Set((G.npcs || []).map(n => { const q = npcTile(n); return q.x + ',' + q.y; }));
  const path = sx === gx && sy === gy ? [] : planPath(sx, sy, gx, gy, BLOCK.has(codeAt(gx, gy)) ? 1 : 0, avoid);
  const aim = path.length ? path[Math.min(4, path.length - 1)] : [gx, gy];
  let dx = aim[0] + 0.5 - rp.x, dy = aim[1] + 0.5 - rp.y;
  const d = Math.hypot(dx, dy);
  if (d < 0.2) return;
  dx /= d; dy /= d;
  rp.vx = dx * 3.4; rp.vy = dy * 3.4;   // ころん と押す
  roll.sendT = 4; roll.sends++; roll.happyT = 1.4;
  kotoSound(0.7);
  npcEmotes.set(s.n.id, { t: performance.now(), k: '♪' });   // 行き先は お米の まわりの 点の 矢印・下の 札・「つぎの ゴール」で 分かる ので、頭の 上の「→ 〇〇へ ころころ」の 文字は 出さない（運営者の声「文字は減らして」2026-10-29）
}
function drawSendArrow(hx, hcy, T, u) {   // お米の まわりに 行き先を指す 点の矢印（話で決まってから 4秒）
  if (roll.sendT <= 0 || !G.guide || !roll.last) return;
  const p = toTile(G.guide.lat, G.guide.lng), a = Math.atan2(p.y - roll.last.y, p.x - roll.last.x), r = T * 1.5, q = Math.max(1, Math.round(u * 1.6));
  const cx = hx + Math.cos(a) * r, cy = hcy + Math.sin(a) * r * 1.1;   // hcy：お米の まん中（たて長なので 上下は 少し遠く）
  ctx.save(); ctx.globalAlpha = Math.min(1, roll.sendT * 1.5); ctx.translate(Math.round(cx), Math.round(cy)); ctx.rotate(Math.round(a / (Math.PI / 4)) * (Math.PI / 4));   // 8方向（点の絵が くずれないように）
  const rows = ['...o....', '...oo...', 'ooo#oo..', 'o####oo.', 'ooo#oo..', '...oo...', '...o....'];
  for (let j = 0; j < rows.length; j++) for (let i = 0; i < rows[j].length; i++) {
    const ch = rows[j][i]; if (ch === '.') continue;
    ctx.fillStyle = ch === 'o' ? '#1a1a1a' : '#7ee0ff';
    ctx.fillRect((i - 4) * q, (j - 3) * q, q, q);
  }
  ctx.restore();
}
// かざり：転がった あとに のこる つぶ（さくら・ほし・にじ…）。1マスに rate こ。落ちる・のぼる・その場・はねる
function koroTrail(dt, speed) {
  const tr = koro && koro.trail;
  if (tr && speed > 0.6 && roll.last) {
    roll.fxAcc += Math.min(3, speed * dt) * tr.rate * 2.2;
    while (roll.fxAcc >= 1 && roll.fx.length < 70) {
      roll.fxAcc -= 1;
      const r = Math.random, c = tr.cycle ? tr.cols[roll.fxN++ % tr.cols.length] : tr.cols[Math.floor(r() * tr.cols.length)];
      const p = { x: roll.last.x + (r() - 0.5) * 0.4, y: roll.last.y + (r() - 0.5) * 0.25, t: 0, life: tr.life * (0.8 + r() * 0.4), c, ph: r() * 6.3, z: 0, vz: 0, vx: 0 };
      if (tr.move === 'fall') { p.z = 0.6 + r() * 0.4; p.vz = -0.35 - r() * 0.2; }
      else if (tr.move === 'up') { p.z = 0.3 + r() * 0.2; p.vz = 0.5 + r() * 0.4; }
      else if (tr.move === 'stay') p.z = tr.cycle ? 0.05 : 0.1 + r() * 0.5;
      else { p.z = 0.35; p.vz = 1.4 + r() * 0.6; p.vx = (r() - 0.5) * 1.6; }
      roll.fx.push(p);
    }
    if (roll.fxAcc > 1) roll.fxAcc = 1;
  }
  for (const p of roll.fx) {
    p.t += dt; p.x += p.vx * dt;
    if (tr && tr.move === 'bounce') { p.vz -= 6 * dt; p.z += p.vz * dt; if (p.z < 0) { p.z = 0; p.vz = -p.vz * 0.4; p.vx *= 0.6; } }
    else p.z = Math.max(0, p.z + p.vz * dt);
  }
  roll.fx = tr ? roll.fx.filter(p => p.t < p.life) : [];
}
function drawKoroTrail(ox, oy, T, u) {
  const tr = koro && koro.trail;
  if (!tr || !roll.fx.length) return;
  const q = Math.max(1, Math.round(u * 1.5)), rows = tr.g, gw = rows[0].length, gh = rows.length;   // 絵の点の 1.5ばいで 描く（小さすぎて 見えないので）
  for (const p of roll.fx) {
    const a = Math.min(1, (p.life - p.t) / (p.life * 0.35));
    const sway = tr.move === 'fall' ? Math.sin(p.t * 4 + p.ph) * 0.12 : tr.move === 'up' ? Math.sin(p.t * 5 + p.ph) * 0.06 : 0;
    const X = Math.round(ox + (p.x + sway) * T - gw * q / 2), Y = Math.round(oy + p.y * T + T * 0.3 - p.z * T - gh * q / 2);
    if (tr.name === 'きらきら' && Math.floor(p.t * 10 + p.ph) % 2) continue;   // ちかちか
    ctx.globalAlpha = Math.max(0, a);
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
      const ch = rows[j][i];
      if (ch === '.') continue;
      ctx.fillStyle = ch === '#' ? p.c : ch === 'o' ? (tr.dark || p.c) : '#ffffff';
      ctx.fillRect(X + i * q, Y + j * q, q, q);
    }
  }
  ctx.globalAlpha = 1;
}
// サイクル206（はじめの 1分）：タップ・なぞりの 歩きは 1こまで 1マス 動く。速さを「1こまの 動き ÷ 1こまの 時間」で 出して いたので、歩きの 速さが
// 60fps で 60マス/秒・120fps で 120マス/秒に なり、はねる 高さが こま数で 決まった（30fps 3.3マス・60fps 13.3マス・120fps 53マス・144fps 76マス。お米が 何秒も 画面の 外）。
// 直し：手ごたえ（はねる・つぶれる・土ぼこり・顔）に 使う 速さは FEEL_V_MAX まで。1こまで とどいた 動きの うち、その 速さで 進める ぶんを こえた 所は 次の こまへ くりこす
// （1マスの 1歩は、どの こま数でも「6マス/秒で 0.17秒」に なる）。FEEL_V_MAX＝歩きの 本当の 速さ（1マス ÷ 0.18秒 ＝ 5.6マス/秒）の すぐ 上。
// 傾きの 転がり（いちばん 速くて ROLL_MAX 4.2マス/秒）は とどかないので、これまでと 同じ 数に なる
const FEEL_V_MAX = 6, FEEL_CARRY_MAX = 2;
function feelSpeed(st, d, dt) {   // st.carry：まだ 速さに 数えて いない 道のり（マス）
  const t = Math.max(dt, 1e-3);
  if (!(d < 3)) return Math.min(d / t, FEEL_V_MAX);   // ひとっとび（名所の「ここへ」など）は くりこさない
  const all = Math.min((st.carry || 0) + d, FEEL_CARRY_MAX), v = Math.min(all / t, FEEL_V_MAX), left = all - v * t;
  st.carry = left > 1e-9 ? left : 0;
  return v;
}
// 少し前の進行方向と今の向きが違うほど、カーブでむぎゅっと縮む。位置・当たり判定は変えない。
function riceBend(st, dx, dy, dt, quiet) {
  const d = Math.hypot(dx, dy);
  if (quiet || d >= 3 || !(dt > 0) || dt > 0.15) {
    st.bend = st.dirX = st.dirY = 0;
    return;
  }
  const moving = d > dt * 0.6;
  const x = moving ? dx / d : 0, y = moving ? dy / d : 0;
  const px = st.dirX || 0, py = st.dirY || 0;
  const turn = Math.abs(px * y - py * x) * Math.min(1, d / (3 * dt));
  const follow = 1 - Math.exp(-dt / 0.11);
  st.dirX = px + (x - px) * follow;
  st.dirY = py + (y - py) * follow;
  const prev = st.bend || 0;
  st.bend = prev + (0.10 * Math.min(1, turn) - prev) * (1 - Math.exp(-dt / 0.055));
}
function riceSpin(dx, dy, dt) {
  riceBend(roll, dx, dy, dt, calmMotion || !mazeOn());
  const d = Math.hypot(dx, dy), v = feelSpeed(roll, d, dt), ft = Math.max(dt, 1e-3, d < 3 ? d / FEEL_V_MAX : 0);   // ft：回る 速さを 出す 時間（1こまで とどいた 1歩も FEEL_V_MAX より 速く 回さない）
  riceFeel(dt, v);
  roll.v += ((d < 3 ? v : 0) - roll.v) * Math.min(1, dt * 8);   // 表情のための速さ（ならす）
  rumbleTick(roll.v, roll.gnd || GROUND.dirt);
  if (roll.kind === 'stop') { roll.idle += dt; if (roll.peak > 2.5) roll.happyT = 1.6; roll.peak = 0; }   // 速く転がって止まったら うれしい
  else { roll.idle = 0; roll.peak = Math.max(roll.peak, roll.v); }
  if (roll.kind === 'spin' || (KP.spinAlways && d > 0.002 && d < 3)) { roll.spinT += dt; if (roll.spinT > 1.2) roll.dizzyT = 1; } else roll.spinT = Math.max(0, roll.spinT - dt * 2);   // くるくるが続くと 目が回る（くるくるは 進む向きに転がりながら回るので kind は tumble になる。目が回る判定はこちらでも数える）
  const moving = d > 0.002 && d < 3 && v > 0.15, up = Math.round(roll.ang / (Math.PI * 2)) * Math.PI * 2, R2 = RICE_R * (KP.radius || 1);   // R2：回る半径（転がり方で かわる）
  let target = up;
  if (d > 1e-9 && d < 3) {   // 歩かず転がる：回る角度＝進んだ道のり÷半径（rollsync.js）。速さや moving 判定によらず、実際に進んだ分は はじめも止まり際も はね返りも 道のりと そろう（Codex指摘：微小な移動の取りこぼし対策）。くるくるも ここを通る（店主指示 2026-11-30：進む向きにも転がること）
    const sc = KP.radius || 1, RS = window.nishioRollSync;
    const adv = RS ? RS.advance(dx, dy, sc) : { dAng: dx / R2, dPitch: dy / R2, dist: d };
    roll.ang += adv.dAng; roll.pitch += adv.dPitch;
    roll.av = adv.dAng / ft; roll.pv = adv.dPitch / ft;   // 止まり・コトンが見る、いまの回る速さ
    if (roll.h <= 0) roll.kind = 'tumble';
    if (KP.spinAlways) roll.spin += adv.dist / R2;   // くるくる：進む向きに転がりながら、こま回りもする
    else if (KP.spinMix) roll.spin += adv.dist / R2 * 0.5;   // ねじねじ：ころころしながら ひねる
    else settleSpin(dt);
    if (Math.abs(dy) < 1e-6) settlePitch(dt);   // たてに進まないときは 起きあがる
    if (Math.abs(dx) >= 1e-6) return;   // よこが進まないときだけ、あとのばねで 立たせる
  } else if (moving) {
    // 転がり方「くるくる」：どの向きでも こまのように 回る（下へは右まわり・上へは左まわりに見える）
    settlePitch(dt);
    if (roll.h <= 0) roll.kind = 'spin';
    const wt = (Math.sign(dy) || Math.sign(dx)) * d / R2 * 0.9 / ft;
    if (roll.h <= 0) roll.sv += (wt - roll.sv) * Math.min(1, dt * 14);   // くるくるも 回りの いきおいが残る
    roll.spin += roll.sv * dt;
  } else {
    settleSpin(dt); settlePitch(dt);
    if (roll.h <= 0 && Math.abs(roll.av) < 0.05 && Math.abs(roll.pv) < 0.05) roll.kind = 'stop';
  }
  roll.av += (target - roll.ang) * 70 * dt;   // いちばん近い「立った」向き（よちよちは ゆれる向き）へ、ばねで もどる
  roll.av *= Math.pow(0.86, dt * 60);
  roll.ang += roll.av * dt;
  if (!moving && Math.abs(up - roll.ang) < 0.002 && Math.abs(roll.av) < 0.01) { roll.ang = up; roll.av = 0; }
}
function settlePitch(dt) {   // たての ころころを やめたら、起きあがって こっちを向く（よこの ころころと 同じ ばね）
  const front = Math.round(roll.pitch / (Math.PI * 2)) * Math.PI * 2;
  roll.pv += (front - roll.pitch) * 70 * dt; roll.pv *= Math.pow(0.86, dt * 60);
  roll.pitch += roll.pv * dt;
  if (Math.abs(front - roll.pitch) < 0.002 && Math.abs(roll.pv) < 0.01) { roll.pitch = front; roll.pv = 0; }
}
function settleSpin(dt) {   // くるくるを やめたら、こっちを向いて止まる
  const front = Math.round(roll.spin / (Math.PI * 2)) * Math.PI * 2;
  roll.sv += (front - roll.spin) * 40 * dt; roll.sv *= Math.pow(0.84, dt * 60);
  roll.spin += roll.sv * dt;
  if (Math.abs(front - roll.spin) < 0.002 && Math.abs(roll.sv) < 0.01) { roll.spin = front; roll.sv = 0; }
}
function setHeroMarker() {
  const sheet = document.createElement('canvas');
  sheet.width = 64; sheet.height = 32;
  const x = sheet.getContext('2d');
  x.imageSmoothingEnabled = false;
  if (riceBall.cv) [-0.14, 0.14].forEach((th, i) => drawRiceBall(i * 32 + 16, 17.5, 1, th, 1, 1, 0, x, false));   // ふつうの地図の主人公も お米（丸く見える描き方で、左右に ゆらゆら）
  else (riceSprites.ready ? [riceSprites.right[0], riceSprites.right[1]] : heroSprites.down).forEach((c, i) => x.drawImage(c, i * 32, 0, 32, 32));
  const st = heroMarkerStyle;
  st.textContent = `.me,.me.demo{width:32px;height:32px;border:0;border-radius:0;box-shadow:none;background:url(${sheet.toDataURL()}) 0 0/64px 32px no-repeat;image-rendering:pixelated;animation:heroStep .9s steps(1) infinite;filter:drop-shadow(0 2px 1px rgba(0,0,0,.45))}
@keyframes heroStep{0%{background-position:0 0}50%{background-position:-32px 0}}
@media (prefers-reduced-motion:reduce){.me{animation:none}}`;
  document.head.appendChild(st);
}
setHeroMarker();
// 歩く地図の人（主人公と西尾の人たち）を、手描きドット絵の 16×16 の絵（nishio-go/art/people.png）に。
// 並びは NPC_COLORS の順に2コマずつ、そのあと主人公の 下・上・横 を2コマずつ（左は横を反転）。読めるまでは上の手描きの絵
(() => {
  const img = new Image();
  img.onload = () => {
    const cut = (i, flip) => {
      const c = document.createElement('canvas'); c.width = c.height = 16;
      const x = c.getContext('2d');
      if (flip) { x.translate(16, 0); x.scale(-1, 1); }
      x.drawImage(img, i * 16, 0, 16, 16, 0, 0, 16, 16);
      return c;
    };
    let i = 0;
    for (const k of Object.keys(NPC_COLORS)) { npcSprites[k] = [cut(i), cut(i + 1)]; i += 2; }
    for (const d of ['down', 'up', 'right']) { heroSprites[d] = [cut(i), cut(i + 1)]; i += 2; }
    heroSprites.left = [cut(i - 2, true), cut(i - 1, true)];
    setHeroMarker();
    dirty = true;
  };
  img.src = 'nishio-go/art/people.png';
})();
const spotSprites = {};
for (const [k, rows] of Object.entries({ ...ART, ...BUILDING_ART })) spotSprites[k] = [sprite(rows), sprite(rows, true)];
spotSprites.store = spotSprites.shop;
// 街並みの目印（お店・施設）の絵を、手描きドット絵の 32×32（nishio-go/art/poi.png）に。読めるまでは上の手描きの絵
const POI_ORDER = ['townhall', 'hospital', 'school', 'library', 'police', 'fire', 'post', 'shop', 'konbini', 'super', 'home', 'drug', 'fuel', 'bank', 'food', 'cafe', 'station'];
(() => {
  const img = new Image();
  img.onload = () => {
    POI_ORDER.forEach((k, i) => {
      const mk = grey => {
        const c = document.createElement('canvas'); c.width = c.height = 32;
        const x = c.getContext('2d'); x.drawImage(img, i * 32, 0, 32, 32, 0, 0, 32, 32);
        if (grey) { const d = x.getImageData(0, 0, 32, 32); for (let j = 0; j < d.data.length; j += 4) { const v = (d.data[j] * 0.3 + d.data[j + 1] * 0.59 + d.data[j + 2] * 0.11) * 0.7 + 60; d.data[j] = d.data[j + 1] = d.data[j + 2] = v; } x.putImageData(d, 0, 0); }
        return c;
      };
      spotSprites[k] = [mk(false), mk(true)];
    });
    spotSprites.store = spotSprites.shop;
    dirty = true;
  };
  img.src = 'nishio-go/art/poi.png';
})();
// 名所の種類ごとの絵（公園4通り・史跡・展望・名所・アート・海岸・資料館と、注目スポットの型の 鳥居・お寺・城・町）を、
// 手描きドット絵の 24×24（nishio-go/art/spots.png）に。読めるまでは上の手描きの絵（ふつうの名所は たからばこ）
const SPOT_ORDER = ['park0', 'park1', 'park2', 'park3', 'historic', 'view', 'sight', 'art', 'beach', 'museum', 'torii', 'temple', 'castle', 'town'];
(() => {
  const img = new Image();
  img.onload = () => {
    SPOT_ORDER.forEach((k, i) => {
      const mk = grey => {   // grey：チェックインしたばかり（しばらく休み）の灰色の絵
        const c = document.createElement('canvas'); c.width = c.height = 24;
        const x = c.getContext('2d'); x.drawImage(img, i * 24, 0, 24, 24, 0, 0, 24, 24);
        if (grey) { const d = x.getImageData(0, 0, 24, 24); for (let j = 0; j < d.data.length; j += 4) { const v = (d.data[j] * 0.3 + d.data[j + 1] * 0.59 + d.data[j + 2] * 0.11) * 0.7 + 60; d.data[j] = d.data[j + 1] = d.data[j + 2] = v; } x.putImageData(d, 0, 0); }
        return c;
      };
      spotSprites[k] = [mk(false), mk(true)];
    });
    dirty = true;
  };
  img.src = 'nishio-go/art/spots.png';
})();
// 当店の2店舗は、本物の見た目に近づけた専用の絵（32×32。お店から受け取った外観の写真を見て描いたドット絵）
//   らいすぴあ・秀幸：赤と白の建物、横の壁に白いどんぶりと「米」のマーク、上に白い看板、右に赤い「米のドライブスルー」の屋根と「ドライブスルー IN」の看板
//   近藤米穀店（本店）：クリーム色の建物、壁に大きな赤い「米」、1階に「近藤米穀店」の看板とガラス戸・緑のひさし、左に「米のドライブスルー」の屋根
// 文字の並び（# のところを塗る）で小さな絵を描く
const pix = (r, rows, ox, oy, col) => rows.forEach((row, y) => [...row].forEach((ch, i) => { if (ch === '#') r(ox + i, oy + y, 1, 1, col); }));
// サイクル189（はじめの 1分）：手描きの 名所の 絵（約250枚）は、はじめて 使う ときに 作る。読みこみの ときに ぜんぶ 作ると（1枚ごとに 色の 読みとり 2〜3回）、
// 地図が 出るまでの 時間の 半分ほどを 使って いた（はかった 数は docs/meiro.md）。返すのは これまでと 同じ [ふつう, 灰色]（[0]・[1] で 使う）
function shopCanvas(draw, outline = false, size = 32, fine = 1) {   // fine：点の 細かさ（2 は 1点が 半分の 大きさ。96×96 で 描いて、地図の 上では 48×48 と 同じ 3マス）
  let pair = null;
  const make = () => pair || (pair = shopCanvasNow(draw, outline, size, fine));
  return { get 0() { return make()[0]; }, set 0(v) { make()[0] = v; }, get 1() { return make()[1]; }, set 1(v) { make()[1] = v; }, length: 2, size: size / fine, get made() { return !!pair; } };
}
function shopCanvasNow(draw, outline, size, fine = 1) {   // size：絵の細かさ（32 か、名所の細かい絵は 48）
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const x = c.getContext('2d'), r = (px, py, w, h, col) => { x.fillStyle = col; x.fillRect(px, py, w, h); };
  draw(r, (py, x0, x1, col) => r(x0, py, x1 - x0 + 1, 1, col));   // 2つめ：1行を x0〜x1 まで塗る
  c.fine = fine;
  for (let k = 0; outline && k < fine; k++) {   // 絵のまわりを黒くふちどる（すきとおった所のうち、上下左右に色がある所）。細かい 絵は 2回（ふちの 太さを そろえる）
    const d = x.getImageData(0, 0, size, size), a = i => d.data[i * 4 + 3] > 0, edge = [];
    for (let i = 0; i < size * size; i++) {
      const px = i % size, py = (i - px) / size;
      if (!a(i) && ((px > 0 && a(i - 1)) || (px < size - 1 && a(i + 1)) || (py > 0 && a(i - size)) || (py < size - 1 && a(i + size)))) edge.push(i);
    }
    for (const i of edge) r(i % size, Math.floor(i / size), 1, 1, '#000');
  }
  const g = document.createElement('canvas');   // チェックインしたあと（しばらく）は灰色に
  g.width = g.height = size; g.fine = fine;
  const gx = g.getContext('2d'), d = x.getImageData(0, 0, size, size);
  for (let i = 0; i < d.data.length; i += 4) { const v = Math.round(0.3 * d.data[i] + 0.59 * d.data[i + 1] + 0.11 * d.data[i + 2]); d.data[i] = d.data[i + 1] = d.data[i + 2] = v; }
  gx.putImageData(d, 0, 0);
  return [c, g];
}
// 48×48 の名所の絵（写真から測った色で、日の当たる面と影の面を分けて描く）
const hiCanvas = draw => shopCanvas(draw, true, 48);
const fineCanvas = draw => shopCanvas(draw, true, 96, 2);   // 倍の 細かさの 名所の 絵（96×96 で 描く。置く 大きさは 48×48 と 同じ。運営者 2026-12-02「さらに 鮮明に」）
// 実物の 写真から 作った 名所の 絵（運営者 2026-12-02「ドット絵は 実物写真に 忠実に」）。nishio-go/art/spot/<名前>.png（96×96。tools/make-spot-photos.py が 写真から 作る）を、
// 絵を はじめて 使う ときに 読みこむ。読めるまで・読めなかった ときは、コードで 描いた 絵（base）の まま（止まらない・待たせない）。置く 大きさは 3マス
const PHOTO_ART = ['atsuikeHachiman', 'tomboloHigata', 'takakuraTengu', 'terabeBeach', 'bentenSalon', 'ikimonoSato', 'nakahataOmanto', 'konrenji', 'nishiHazu', 'higashiHazu', 'chaen', 'choenji', 'cityhall', 'denpark', 'glassMuseum', 'hazuJinja', 'hekinanAquarium', 'ibunJinja', 'isshikiManabi', 'isshikiPort', 'isshikiSuwa', 'jissoji', 'kasuyaTei', 'kawaraMuseum', 'kiraYoshida', 'kodomoTrain', 'koganeZutsumi', 'kojuin', 'kozenji', 'kumakuJinja', 'myozenji', 'nishioStation', 'ohirune', 'ouraBeach', 'ozakiShiro', 'sakanaHiroba', 'shioNoSato', 'shokoso', 'terazuHachiman', 'tobaShinmei', 'tojoJo', 'waikiki', 'yatsuomote', 'yojuji', 'okazakiCastle', 'anjoCastle', 'anjoCityhall', 'anjoFutagoKofun', 'anjoHimeogawaKofun', 'anjoHonshoji', 'anjoHoriuchiPark', 'anjoJozanen', 'anjoStation', 'anjoMuseum', 'ankyuji', 'antaiji', 'ennyuji', 'fukusenji', 'futaiin', 'gamagoriAquarium', 'gamagoriStation', 'gamagoriTakeshima', 'genkuin', 'gentokuji', 'hekinanAkashiPark', 'hekinanAoiPark', 'hekinanChuoStation', 'hekinanCityhall', 'hekinanFujiiMuseum', 'hekinanKokonoeMirin', 'hekinanKumano', 'hekinanMugaen', 'hekinanOninji', 'hekinanRinkaiPark', 'hekinanSaihoji', 'hekinanShomyoji', 'hekinanStation', 'hirabaraTaki', 'jokenji', 'kagakuji', 'kaminagaraShinmei', 'kezoji', 'kiraOnsen', 'kodomonokuniSt', 'kotaAimiStation', 'kotaHishiike', 'kotaHonkoji', 'kotaKyodoShiryokan', 'kotaMichinoeki', 'kotaSanganeStation', 'kotaStation', 'kotaTownhall', 'michinoeki', 'nishioShiryokan', 'okazakiDaijuji', 'okazakiHigashiPark', 'okazakiHondaTei', 'okazakiHongusan', 'okazakiHozoji', 'okazakiIgaHachimangu', 'okazakiIwazuTenmangu', 'okazakiKuragari', 'okazakiMaruya', 'okazakiMinamiPark', 'okazakiMuseum', 'okazakiOkudonoJinya', 'okazakiRokushoJinja', 'okazakiShooji', 'saifukujiShoro', 'sairinji', 'seiganji', 'semonJinja', 'shohojiKofun', 'shorakuji', 'shozanji', 'suunji', 'takahamaCityhall', 'takahamaKasuga', 'takahamaMikawaTakahamaStation', 'takahamaMinatoStation', 'takahamaOyama', 'takahamaYoshihamaStation', 'tenjikuJinja', 'terabeJo', 'yatsurugi', 'konoeTei', 'iwaseBunko', 'kamome', 'nishioCastle', 'ebisuBeach', 'kurokabe', 'sakushimaNishi', 'anjoShinAnjoStation', 'anjoSakuraiStation', 'anjoMinamiSakuraiStation', 'anjoMeijigawaJinja', 'anjoSakuraiJinja', 'anjoNorazunomoriJinja', 'anjoKitaAnjoStation', 'anjoGymnasium', 'hekinanOldOhamaPolice', 'hekinanLibrary', 'hekinanMyofukuji', 'hekinanRinsenji', 'hekinanHoshuji', 'hekinanSeijoin', 'hekinanNakayamaShinmeisha', 'hekinanKitaShinkawaStation', 'sakushimaPort', 'kotaBunkaHiroba', 'okazakiHigashiOkazakiSta', 'okazakiOkazakiSta', 'anjoMikawaAnjoStation', 'anjoMinamiAnjoStation', 'anjoPark', 'okazakiFujikawaShuku', 'hekinanKaitokuji', 'kotaHappinessHill', 'okazakiTakisanji', 'daibutsu', 'anjoSaishinji', 'anjoHekikaiFuruiStation', 'anjoHoriuchiKoenStation', 'anjoRensenji', 'anjoEnkoji', 'anjoBodaiji', 'hekinanKorinji'];
function photoSprite(key, base) {   // base：読めるまでの 絵。絵の 組 そのもの か、あとから 読みこまれる 種類の 絵（駅・寺 など）を 返す 関数
  let pair = null, asked = false;
  const B = () => (typeof base === 'function' ? base() : base) || [null, null];
  const load = () => {
    if (asked || typeof Image === 'undefined') return;
    asked = true;
    const img = new Image();
    img.onload = () => {
      if (img.naturalWidth !== 96 || img.naturalHeight !== 96) return;   // 大きさが ちがう 絵は 使わない
      const mk = grey => {
        const c = document.createElement('canvas'); c.width = c.height = 96; c.fine = 2;
        const x = c.getContext('2d'); x.drawImage(img, 0, 0);
        if (grey) { const d = x.getImageData(0, 0, 96, 96); for (let i = 0; i < d.data.length; i += 4) { const v = Math.round(0.3 * d.data[i] + 0.59 * d.data[i + 1] + 0.11 * d.data[i + 2]); d.data[i] = d.data[i + 1] = d.data[i + 2] = v; } x.putImageData(d, 0, 0); }
        return c;
      };
      try { pair = [mk(false), mk(true)]; } catch (e) { pair = null; }
    };
    img.src = `nishio-go/art/spot/${key}.png`;
  };
  return { get 0() { load(); return pair ? pair[0] : B()[0]; }, set 0(v) { if (pair) pair[0] = v; else if (typeof base !== 'function') base[0] = v; }, get 1() { load(); return pair ? pair[1] : B()[1]; }, set 1(v) { if (pair) pair[1] = v; else if (typeof base !== 'function') base[1] = v; },
    length: 2, size: 48, photo: key, get made() { return !!pair || !!B().made; }, get photoReady() { return !!pair; } };
}
// 細かい 絵の 道具：ell＝だ円を 塗る、line＝太さ w の 線を 引く、ring＝ふちどりつきの だ円
const fineKit = (r, h) => {
  const ell = (cx, cy, rx, ry, col) => { for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(1 - y * y / ((ry + 0.5) * (ry + 0.5)))); h(cy + y, cx - w, cx + w, col); } };
  const line = (x0, y0, x1, y1, w, col) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) r(Math.round(x0 + (x1 - x0) * i / n - w / 2), Math.round(y0 + (y1 - y0) * i / n - w / 2), w, w, col); };
  const ring = (cx, cy, rx, ry, col, ol = '#1c1c20') => { ell(cx, cy, rx + 2, ry + 2, ol); ell(cx, cy, rx, ry, col); };
  // roof＝そった 瓦屋根（上から rows 行。幅は top から bot へ 広がる。たての 瓦の 筋・軒の かげ・そり上がった 軒先）、pine＝松、fence＝屋根つきの 塀（上が 白壁・下が 板）
  const roof = (cx, y0, top, bot, rows, [light, mid, dark, ln], curl = 2) => {
    for (let k = 0; k < rows; k++) { const t = k / (rows - 1), w = Math.round(top + (bot - top) * Math.pow(t, 1.25)), y = y0 + k, last = k >= rows - 2; h(y, cx - w, cx + w, last ? dark : k < rows / 3 ? light : mid); if (!last) { for (let x = cx - w + 2; x < cx + w - 1; x += 3) r(x, y, 1, 1, ln); r(cx - w, y, 2, 1, light); r(cx + w - 1, y, 2, 1, light); } }
    if (curl) { r(cx - bot - 1, y0 + rows - 2 - curl, 3, curl, dark); r(cx + bot - 1, y0 + rows - 2 - curl, 3, curl, dark); r(cx - bot - 2, y0 + rows - 3 - curl, 2, 2, dark); r(cx + bot + 1, y0 + rows - 3 - curl, 2, 2, dark); }
  };
  const pine = (x, y, n = 3) => { r(x - 1, y, 3, n * 7 + 6, '#5a4030'); r(x - 1, y, 1, n * 7 + 6, '#7a5a40'); for (let i = 0; i < n; i++) { const cx = x + (i % 2 ? 4 : -4), cy = y + i * 7; ell(cx, cy, 8, 3, '#1e4a26'); ell(cx, cy - 1, 7, 2, '#2f7a38'); ell(cx - 2, cy - 2, 4, 1, '#58a84e'); } };
  const fence = (x0, x1, y, BR, low, low2) => { const cx = (x0 + x1) >> 1, w = (x1 - x0) >> 1; roof(cx, y, w, w, 5, BR, 0); r(x0, y + 5, x1 - x0 + 1, 10, '#f4f2ea'); r(x0, y + 5, x1 - x0 + 1, 1, '#d6d4cc'); r(x0, y + 15, x1 - x0 + 1, 18, low); for (let x = x0 + 2; x <= x1; x += 4) r(x, y + 15, 1, 18, low2); r(x0, y + 15, x1 - x0 + 1, 1, '#1c1c20'); };
  return { ell, line, ring, roof, pine, fence };
};
// 瓦屋根の帯：spans の行を上から塗り、上ほど明るく、2マスおきに瓦の筋、いちばん下は軒の影。軒先は1マス反り上げる
function tileRoof(r, h, y0, spans, [light, mid, dark, line]) {
  spans.forEach(([a, b], i) => {
    const last = i === spans.length - 1;
    h(y0 + i, a, b, last ? dark : i < spans.length / 3 ? light : mid);
    if (!last) { for (let x = a + 1 + (i % 2); x < b; x += 2) r(x, y0 + i, 1, 1, line); r(a + 1, y0 + i, 1, 1, light); r(b - 1, y0 + i, 1, 1, light); }   // 隅棟（屋根のかどの棟）は明るく
  });
  const [a, b] = spans[spans.length - 1];
  r(a, y0 + spans.length - 2, 1, 1, dark); r(b, y0 + spans.length - 2, 1, 1, dark);
}
spotSprites.ricepia = shopCanvas(r => {
  const K = '#000', RED = '#d7262e', W = '#ffffff', GR = '#9e9e9e';
  r(3, 8, 25, 23, K); r(4, 9, 23, 21, RED);                      // 赤い建物
  r(4, 21, 23, 2, W);                                             // 白い帯
  // 横の壁：白いどんぶりに山もりのごはん（ふちが波形）、ごはんに赤い「米」
  pix(r, ['..#.#.#..', '.#######.', '#########', '#########', '#########', '.........', '#########', '.#######.', '..#####..', '...###...'], 4, 10, W);
  pix(r, ['#.#.#', '.###.', '#####', '.###.', '#.#.#'], 6, 10, RED);
  // 正面：白い板と赤いしずく形、まん中の赤い帯
  for (const [px, py] of [[14, 10], [18, 10], [14, 23], [18, 23]]) { r(px, py, 3, py > 20 ? 7 : 10, W); r(px + 1, py + 3, 1, 2, RED); }
  // 入口のガラス戸（値段の貼り紙）
  r(21, 23, 6, 7, '#2f3438'); r(22, 24, 2, 3, '#f5f5f5'); r(25, 24, 1, 2, '#f5f5f5'); r(24, 23, 1, 7, '#cfd8dc');
  // 上の白い看板「らいすぴあ・秀幸」
  r(10, 3, 17, 6, K); r(11, 4, 15, 4, W);
  pix(r, ['#..##.#..#.#.##', '.#.#..##.#..#.#'], 11, 5, RED);   // 赤い字（らいすぴあ・秀幸）
  // 右の「米のドライブスルー」の屋根（赤に白い字）と柱
  r(20, 15, 12, 4, K); r(21, 16, 11, 2, RED);
  for (const px of [23, 25, 27, 29]) r(px, 16, 1, 2, W);
  r(30, 19, 1, 12, GR);
  // 「ドライブスルー IN」の看板（白地に青い字、赤い矢印）
  r(26, 24, 6, 6, K); r(27, 25, 4, 4, W); r(27, 25, 4, 1, '#1f5fbf'); r(27, 27, 4, 1, RED); r(27, 26, 1, 3, RED);
  // 黄色いのぼり
  r(19, 20, 1, 11, '#2e7d32'); r(18, 21, 1, 6, '#f2d230');
});
spotSprites.kondo = shopCanvas(r => {
  const K = '#000', CR = '#ebdfb6', CRD = '#cdbf93', RED = '#d0342c', GR = '#8f8f8f';
  // クリーム色の建物（左の高い所と、右の少し低い所）
  r(8, 3, 15, 28, K); r(9, 4, 13, 27, CR);
  r(21, 8, 11, 23, K); r(22, 9, 9, 22, CR); r(22, 9, 9, 1, CRD);
  // 大きな赤い「米」（筆で書いた太い字）
  pix(r, ['.....##....', '.##..##..##', '..##.##.##.', '...#.##.#..', '###########', '###########', '....####...', '...#.##.#..', '..##.##.##.', '.##..##..##', '##...##...#', '.....##....'], 10, 4, RED);
  r(12, 17, 6, 1, '#4a4a4a');                                       // 電話番号
  // 2階の窓
  r(24, 11, 5, 3, K); r(25, 12, 3, 1, '#b8d0e0');
  // 1階：「近藤米穀店」の看板とガラス戸、緑のひさし
  r(20, 19, 12, 4, K); r(21, 20, 11, 2, '#f3ead0');
  for (const px of [22, 24, 26, 28, 30]) r(px, 20, 1, 2, '#222');
  r(21, 23, 11, 8, '#9fb4c4'); for (const px of [24, 27, 30]) r(px, 23, 1, 8, '#5d6b75');
  r(13, 20, 8, 2, '#2e7d32'); r(14, 22, 6, 9, '#6d7b84');
  // 左の「米のドライブスルー」（白地に青い字の看板・赤い帯、灰色の屋根と柱）
  r(0, 9, 10, 5, K); r(1, 10, 8, 2, '#ffffff'); for (const px of [2, 4, 6]) r(px, 10, 1, 2, '#1f5fbf'); r(1, 12, 8, 1, RED);
  r(0, 14, 10, 2, GR);
  r(1, 16, 1, 15, GR); r(8, 16, 1, 15, GR);
});
// 名所の専用の絵（32×32、代表的な名所は 48×48 の hiCanvas）。Wikimedia Commons の、自由に使える写真（docs/landmark-photos.md）を見て描いたドット絵
const LANDMARK_ART = {
  'f-hekinan-korinji': 'hekinanKorinji',
  'f-anjo-bodaiji': 'anjoBodaiji',
  'f-anjo-enkoji': 'anjoEnkoji',
  'f-anjo-rensenji': 'anjoRensenji',
  'f-anjo-horiuchi-koen-station': 'anjoHoriuchiKoenStation',
  'f-anjo-hekikai-furui-station': 'anjoHekikaiFuruiStation',
  'f-anjo-saishinji': 'anjoSaishinji',
  'f-hekinan-kita-shinkawa-station': 'hekinanKitaShinkawaStation',
  'f-hekinan-nakayama-shinmeisha': 'hekinanNakayamaShinmeisha',
  'f-hekinan-seijoin': 'hekinanSeijoin',
  'f-hekinan-hoshuji': 'hekinanHoshuji',
  'f-hekinan-rinsenji': 'hekinanRinsenji',
  'f-hekinan-myofukuji': 'hekinanMyofukuji',
  'f-hekinan-library': 'hekinanLibrary',
  'f-hekinan-old-ohama-police': 'hekinanOldOhamaPolice',
  'f-anjo-gymnasium': 'anjoGymnasium',
  'f-anjo-kita-anjo-station': 'anjoKitaAnjoStation',
  'f-anjo-norazunomori-jinja': 'anjoNorazunomoriJinja',
  'f-anjo-sakurai-jinja': 'anjoSakuraiJinja',
  'f-anjo-meijigawa-jinja': 'anjoMeijigawaJinja',
  'f-anjo-minami-sakurai-station': 'anjoMinamiSakuraiStation',
  'f-anjo-sakurai-station': 'anjoSakuraiStation',
  'f-anjo-shin-anjo-station': 'anjoShinAnjoStation',
  'f-nishio-castle': 'nishioCastle', 'f-iwase-bunko': 'iwaseBunko', 'f-konoe-tei': 'konoeTei', 'f-konrenji': 'konrenji', 'f-kira-yoshida': 'kiraYoshida',
  'f-ohirune-house': 'ohirune', 'f-kamome-parking': 'kamome', 'f-isshiki-sakana': 'sakanaHiroba', 'f-kurokabe': 'kurokabe', 'f-inariyama-chaen': 'chaen',
  'f-nishio-station': 'nishioStation', 'f-nishio-cityhall': 'cityhall', 'f-shokoso': 'shokoso', 'f-ibun-jinja': 'ibunJinja', 'f-wakuwaku': 'wakuwaku',
  'f-glass-museum': 'glassMuseum', 'f-michinoeki-okanoyama': 'michinoeki', 'f-isshiki-suwa': 'isshikiSuwa', 'f-isshiki-port': 'isshikiPort', 'f-aichi-kodomo': 'kodomoTrain',
  'f-tojo-jo': 'tojoJo', 'f-myozenji': 'myozenji', 'f-shio-no-sato': 'shioNoSato', 'f-kira-waikiki': 'waikiki', 'f-okazaki-castle': 'okazakiCastle',
  'f-okazaki-kakukyu': 'misoBarrel', 'f-anjo-denpark': 'denpark', 'f-hekinan-aquarium': 'hekinanAquarium', 'f-takahama-kawara-museum': 'kawaraMuseum',
  'f-jissoji': 'jissoji', 'f-kumaku-jinja': 'kumakuJinja', 'f-choenji': 'choenji', 'f-yojuji': 'yojuji', 'f-kojuin': 'kojuin', 'f-isshiki-manabi': 'isshikiManabi',
  'f-sakushima-nishi': 'sakushimaNishi', 'f-sakushima-higashi': 'sakushimaPort', 'f-oura-beach': 'ouraBeach', 'f-kogane-zutsumi': 'koganeZutsumi', 'f-ozaki-shiro': 'ozakiShiro',
  'f-hazu-jinja': 'hazuJinja', 'f-nishi-hazu': 'nishiHazu', 'f-higashi-hazu': 'higashiHazu', 'f-toba-shinmei': 'tobaShinmei', 'f-jofukuji': 'daibutsu', 'f-kasuya-tei': 'kasuyaTei', 'f-yatsuomote': 'yatsuomote',  'f-kozenji': 'kozenji', 'f-terazu-hachiman': 'terazuHachiman', 'f-hirabara-taki': 'hirabaraTaki', 'f-ankyuji': 'ankyuji', 'f-suunji': 'suunji',
  'f-yatsurugi': 'yatsurugi', 'f-kezoji': 'kezoji', 'f-gentokuji': 'gentokuji', 'f-shohoji-kofun': 'shohojiKofun', 'f-kira-onsen': 'kiraOnsen',
  'f-terabe-jo': 'terabeJo', 'f-kodomonokuni-st': 'kodomonokuniSt', 'f-antaiji': 'antaiji', 'f-fukusenji': 'fukusenji', 'f-genkuin': 'genkuin',
  'f-kaminagara-shinmei': 'kaminagaraShinmei', 'f-shozanji': 'shozanji', 'f-sairinji': 'sairinji', 'f-tenjiku-jinja': 'tenjikuJinja', 'f-semon-jinja': 'semonJinja',
  'f-kagakuji': 'kagakuji', 'f-ennyuji': 'ennyuji', 'f-shorakuji': 'shorakuji', 'f-okazaki-daijuji': 'okazakiDaijuji', 'f-okazaki-maruya': 'okazakiMaruya',
  'f-okazaki-iga-hachimangu': 'okazakiIgaHachimangu', 'f-okazaki-takisanji': 'okazakiTakisanji', 'f-okazaki-iwazu-tenmangu': 'okazakiIwazuTenmangu', 'f-okazaki-rokusho-jinja': 'okazakiRokushoJinja', 'f-okazaki-okudono-jinya': 'okazakiOkudonoJinya',
  'f-okazaki-higashi-park': 'okazakiHigashiPark', 'f-okazaki-honda-tei': 'okazakiHondaTei', 'f-okazaki-minami-park': 'okazakiMinamiPark', 'f-okazaki-museum': 'okazakiMuseum', 'f-okazaki-higashi-okazaki-sta': 'okazakiHigashiOkazakiSta',
  'f-okazaki-okazaki-sta': 'okazakiOkazakiSta', 'f-okazaki-shooji': 'okazakiShooji', 'f-okazaki-hozoji': 'okazakiHozoji', 'f-okazaki-fujikawa-shuku': 'okazakiFujikawaShuku', 'f-okazaki-kuragari': 'okazakiKuragari',
  'f-okazaki-hongusan': 'okazakiHongusan', 'f-anjo-jozanen': 'anjoJozanen', 'f-anjo-honshoji': 'anjoHonshoji', 'f-anjo-castle': 'anjoCastle', 'f-anjo-museum': 'anjoMuseum',
  'f-anjo-horiuchi-park': 'anjoHoriuchiPark', 'f-anjo-park': 'anjoPark', 'f-anjo-futago-kofun': 'anjoFutagoKofun', 'f-anjo-himeogawa-kofun': 'anjoHimeogawaKofun', 'f-anjo-station': 'anjoStation',
  'f-anjo-mikawa-anjo-station': 'anjoMikawaAnjoStation', 'f-anjo-minami-anjo-station': 'anjoMinamiAnjoStation', 'f-anjo-cityhall': 'anjoCityhall', 'f-hekinan-rinkai-park': 'hekinanRinkaiPark', 'f-hekinan-akashi-park': 'hekinanAkashiPark',
  'f-hekinan-shomyoji': 'hekinanShomyoji', 'f-hekinan-kaitokuji': 'hekinanKaitokuji', 'f-hekinan-kokonoe-mirin': 'hekinanKokonoeMirin', 'f-hekinan-fujii-museum': 'hekinanFujiiMuseum', 'f-hekinan-kumano': 'hekinanKumano',
  'f-hekinan-mugaen': 'hekinanMugaen', 'f-hekinan-oninji': 'hekinanOninji', 'f-hekinan-aoi-park': 'hekinanAoiPark', 'f-hekinan-saihoji': 'hekinanSaihoji',
  'f-saifukuji': 'saifukujiShoro', 'f-ebisu-beach': 'ebisuBeach', 'f-atsuike-hachiman': 'atsuikeHachiman', 'f-tombolo': 'tomboloHigata', 'f-takakura-jinja': 'takakuraTengu', 'f-terabe-beach': 'terabeBeach', 'f-benten-salon': 'bentenSalon', 'f-ikimono-sato': 'ikimonoSato', 'f-nakahata-hachiman': 'nakahataOmanto', 'f-nishio-shiryokan': 'nishioShiryokan', 'f-seiganji': 'seiganji', 'f-futaiin': 'futaiin', 'f-joken-ji': 'jokenji', 'f-hekinan-station': 'hekinanStation', 'f-hekinan-chuo-station': 'hekinanChuoStation', 'f-hekinan-cityhall': 'hekinanCityhall',
  'f-takahama-minato-station': 'takahamaMinatoStation', 'f-takahama-kasuga': 'takahamaKasuga', 'f-takahama-oyama': 'takahamaOyama', 'f-takahama-mikawa-takahama-station': 'takahamaMikawaTakahamaStation', 'f-takahama-yoshihama-station': 'takahamaYoshihamaStation',
  'f-takahama-cityhall': 'takahamaCityhall', 'f-kota-honkoji': 'kotaHonkoji', 'f-kota-kyodo-shiryokan': 'kotaKyodoShiryokan', 'f-kota-bunka-hiroba': 'kotaBunkaHiroba', 'f-kota-michinoeki': 'kotaMichinoeki',
  'f-kota-hishiike': 'kotaHishiike', 'f-kota-happiness-hill': 'kotaHappinessHill', 'f-kota-townhall': 'kotaTownhall', 'f-kota-station': 'kotaStation', 'f-kota-sangane-station': 'kotaSanganeStation',
  'f-kota-aimi-station': 'kotaAimiStation', 'f-gamagori-takeshima': 'gamagoriTakeshima', 'f-gamagori-aquarium': 'gamagoriAquarium', 'f-gamagori-station': 'gamagoriStation',  // OpenStreetMap の名所（手描き）
  n282405440: 'osmN282405440', n282405435: 'osmN282405435', n1423997078: 'osmN1423997078', n1423992783: 'osmN1423992783', n1423990918: 'osmN1423990918', n1423979758: 'osmN1423979758',
  n1423994228: 'osmN1423994228', n1423997068: 'osmN1423997068', n1423979695: 'osmN1423979695', n1424004882: 'osmN1424004882', n3999572949: 'osmN3999572949',
  n2573765930: 'osmN2573765930', n2128311596: 'osmN2128311596', n3702950015: 'osmN3702950015', n3282065243: 'osmN3282065243', n4582252211: 'osmN4582252211',
  n4582212644: 'osmN4582212644', n4582212642: 'osmN4582212642', n4582212599: 'osmN4582212599', n4681388235: 'osmN4681388235', n4682981430: 'osmN4682981430', n4686350152: 'osmN4686350152',
  n5307157026: 'osmN5307157026', n5118172505: 'osmN5118172505', n6057440275: 'osmN6057440275', n7056162176: 'osmN7056162176', n6018637699: 'osmN6018637699', n7872569890: 'osmN7872569890',
  n8093413971: 'osmN8093413971', n8093413970: 'osmN8093413970', n7774774733: 'osmN7774774733', n8095207755: 'osmN8095207755', n8100814151: 'osmN8100814151', n8093884446: 'osmN8093884446',
  n8095081208: 'osmN8095081208', n8095081199: 'osmN8095081199', n8108665373: 'osmN8108665373', n8108665362: 'osmN8108665362', n8108665360: 'osmN8108665360', n8108665358: 'osmN8108665358',
  n8094952624: 'osmN8094952624', n8093453674: 'osmN8093453674', n8093499508: 'osmN8093499508', n8093499509: 'osmN8093499509', n8093413973: 'osmN8093413973', n8094984124: 'osmN8094984124',
  n11568982800: 'osmN11568982800', w464871669: 'osmW464871669', w446529374: 'osmW446529374', w465836402: 'osmW465836402',
  w465580298: 'osmW465580298', w469886506: 'osmW469886506', w498991062: 'osmW498991062', w498047607: 'osmW498047607', w497083985: 'osmW497083985', w616219752: 'osmW616219752',
  w863301938: 'osmW863301938', r8102292: 'osmR8102292', w1055866521: 'osmW1055866521', r8620217: 'osmR8620217', w945765385: 'osmW945765385',
  r3105117: 'osmR3105117', w909281705: 'osmW909281705', w1057193114: 'osmW1057193114', n3999572942: 'osmN3999572942', n3999573157: 'osmN3999573157',
  n5088818889: 'osmN5088818889', n1423949200: 'osmN1423949200', n5146201595: 'osmN5146201595',
  n1423987791: 'osmN1423987791', n1423994163: 'osmN1423994163', n1423994160: 'osmN1423994160', n1423989568: 'osmN1423989568', n5147537990: 'osmN5147537990',
  n1424003413: 'osmN1424003413', n5096943767: 'osmN5096943767', n5406014369: 'osmN5406014369', n6225098114: 'osmN6225098114',
  n6385749931: 'osmN6385749931', n8095206125: 'osmN8095206125', n8096770911: 'osmN8096770911', n8095176795: 'osmN8095176795',
  n7814234031: 'osmN7814234031', n8095177153: 'osmN8095177153', n8095191433: 'osmN8095191433', n8108665357: 'osmN8108665357', n8100472235: 'osmN8100472235', n8100472247: 'osmN8100472247',
  n8100472245: 'osmN8100472245', n8100472240: 'osmN8100472240', n8100472239: 'osmN8100472239', n8100472246: 'osmN8100472246', n8100472263: 'osmN8100472263',
  n8100472237: 'osmN8100472237', n8100472234: 'osmN8100472234', n8095098611: 'osmN8095098611',
  n7774774734: 'osmN7774774734', n7457793269: 'osmN7457793269', n9385135483: 'osmN9385135483',
  n8241963496: 'osmN8241963496', n8237565048: 'osmN8237565048', n8241972430: 'osmN8241972430', n8241891774: 'osmN8241891774', n8241775866: 'osmN8241775866', n8241775864: 'osmN8241775864',
  n8241886323: 'osmN8241886323', n8241880205: 'osmN8241880205', w500212839: 'osmW500212839',
  w625806226: 'osmW625806226', w675609772: 'osmW675609772', w627492620: 'osmW627492620', w521638240: 'osmW521638240', w687980267: 'osmW687980267', w736671941: 'osmW736671941',
  w737526485: 'osmW737526485', w670221425: 'osmW670221425', w848881120: 'osmW848881120',
};
const ROOF = '#4a4f57', ROOF_HI = '#6c737d', WALL = '#f3f1ea', WOOD = '#5b4632';
// 2回目に足した名所（同じく Wikimedia Commons の写真を参考に。docs/landmark-photos.md）
// spans の行を上から順に塗る（[x0, x1] の並び。col は色か、行の番号から色を返す関数）
const spanRows = (h, y0, spans, col) => spans.forEach(([a, b], i) => h(y0 + i, a, b, typeof col === 'function' ? col(i) : col));
// 3回目に足した名所（同じく Wikimedia Commons の写真を参考に。docs/landmark-photos.md）
const PINE = ['.#####.', '#######', '.#####.'];
// 名所の 専用の 絵（もと ここに あった 約 2,700行）は nishio-go/landmark-art.js に ある（2026-12-03 設計の 見直し 6番）。ここで 1回 呼ぶ：描く 順は 分ける 前と 同じ。
// 読めなかった ときは 呼ばない：名所は 下の 写真の 絵（PHOTO_ART）か、種類の 絵・たからばこ で 出る（下の「守り」）
if (typeof nsgLandmarkArt === 'function') nsgLandmarkArt({ spotSprites, fineCanvas, hiCanvas, pix, fineKit, tileRoof, spanRows, PINE });
// コードの 絵が 無い 名所（あとから 足した 名所）：読めるまでは 種類の 絵（駅・寺・神社・役所 など）。PHOTO_BASE の 名前の 絵が まだ 無ければ たからばこ
const PHOTO_BASE = { anjoShinAnjoStation: 'station', anjoSakuraiStation: 'station', anjoMinamiSakuraiStation: 'station', anjoMeijigawaJinja: 'torii', anjoSakuraiJinja: 'torii', anjoNorazunomoriJinja: 'torii', anjoKitaAnjoStation: 'station', anjoGymnasium: 'sight', hekinanOldOhamaPolice: 'sight', hekinanLibrary: 'library', hekinanMyofukuji: 'temple', hekinanRinsenji: 'temple', hekinanHoshuji: 'temple', hekinanSeijoin: 'temple', hekinanNakayamaShinmeisha: 'torii', hekinanKitaShinkawaStation: 'station', anjoSaishinji: 'temple', anjoHekikaiFuruiStation: 'station', anjoHoriuchiKoenStation: 'station', anjoRensenji: 'temple', anjoEnkoji: 'temple', anjoBodaiji: 'temple', hekinanKorinji: 'temple' };
for (const k of PHOTO_ART) spotSprites[k] = spotSprites[k] ? photoSprite(k, spotSprites[k]) : photoSprite(k, () => spotSprites[PHOTO_BASE[k]] || spotSprites.chest);   // 写真から 作った 絵に 差しかえ（読めるまでは コードの 絵）
// 守り：名所の 絵の ファイル（landmark-art.js）が 読めなかった とき、絵が 無い 名所は たからばこ の 絵で 出す（絵の 大きさを はかる 所で 止まらない ように）。読めて いれば 何も しない
for (const k of new Set(Object.values(LANDMARK_ART))) if (!spotSprites[k]) spotSprites[k] = spotSprites.chest;
/* ---------- 型でつくる名所の絵（48×48） ----------
   専用の絵がない OpenStreetMap の名所（神社・お寺・駅・史跡など）に、種類ごとの型で絵をつける。
   nishio-go/landmark-gen.js（tools/make-landmark-gen.js が作る）の NISHIO_LANDMARK_GEN = { OSMのid: [種類, 形の番号, 屋根の色, 壁の色, 差し色] }。
   色は、その場所の日本語版ウィキペディアの代表画像（Commons）から測ったもの。写真がない所は種類ごとの基本の色。絵は見えたときに作って覚えておく */
const GEN = window.NISHIO_LANDMARK_GEN || {};
const genCache = new Map();
const shade = (hex, f) => {   // f<1 で暗く、f>1 で白に近づける
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(f >= 1 ? v + (255 - v) * (f - 1) : v * f));
  return '#' + c.map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('');
};
const roofOf = c => [shade(c, 1.35), c, shade(c, 0.55), shade(c, 0.8)];
const STONE = '#a8a49a', PATH = '#c8c3b8';
function genTorii(r, h, x0, x1, y, col, tall = 16) {   // 鳥居：笠木（両はしが反る）・貫・柱2本
  h(y, x0, x1, col); h(y + 1, x0 + 1, x1 - 1, col); r(x0, y - 1, 1, 1, col); r(x1, y - 1, 1, 1, col); h(y + 4, x0 + 3, x1 - 3, col);
  r(x0 + 4, y + 2, 2, tall, col); r(x1 - 5, y + 2, 2, tall, col); r(x0 + 4, y + 2, 1, tall, shade(col, 1.25));
}
function genLantern(r, x, y) { r(x + 1, y, 2, 1, STONE); r(x, y + 1, 4, 2, STONE); r(x + 1, y + 2, 2, 1, '#f2d27a'); r(x + 1, y + 3, 2, 5, STONE); r(x, y + 8, 4, 1, '#8a857a'); }
function genHall(r, h, x0, x1, y0, roof, wall, opt = {}) {   // 入母屋の堂：瓦の帯・軒・柱と戸
  const w = x1 - x0, rows = opt.rows || 7, spans = [];
  for (let i = 0; i < rows; i++) { const k = Math.round((rows - 1 - i) * w / (rows * 4)); spans.push([x0 + k, x1 - k]); }
  if (opt.gable) for (let k = 0; k < 4; k++) h(y0 - 3 + k, Math.round((x0 + x1) / 2) - k, Math.round((x0 + x1) / 2) + k + 1, k ? shade(wall, 1.05) : roof[2]);
  tileRoof(r, h, y0, spans, roof);
  const by = y0 + rows, bh = opt.body || 10;
  r(x0 + 3, by, w - 5, bh, wall); h(by, x0 + 3, x1 - 3, shade(wall, 0.7));
  for (let x = x0 + 3; x <= x1 - 3; x += Math.max(4, Math.round(w / 6))) r(x, by, 1, bh, shade(wall, 0.55));
  const dx = Math.round((x0 + x1) / 2) - 4; r(dx, by + 2, 9, bh - 2, '#2e2620'); for (let x = dx + 1; x < dx + 9; x += 2) r(x, by + 2, 1, bh - 2, '#5a4a3a');
  return by + bh;
}
const GEN_DRAW = {
  shrine(r, h, v, [roof, wall, acc]) {   // 神社：拝殿としめ縄、手前に鳥居、石灯籠
    const RC = v % 3 === 1 ? roofOf('#5f9e8a') : roofOf(roof);
    if (v === 3) {   // 小さな祠
      tileRoof(r, h, 14, [[18, 29], [16, 31], [15, 32]], RC); r(18, 17, 12, 9, wall); r(21, 19, 6, 7, '#2e2620'); h(26, 15, 32, STONE);
    } else {
      const by = genHall(r, h, 3, 44, 4, RC, wall, { rows: 8, body: 12 });
      h(13, 9, 38, '#efe4c8'); h(14, 9, 38, '#d8c8a0'); for (const x of [14, 23, 32]) { r(x, 15, 1, 2, '#ffffff'); r(x + 1, 16, 1, 1, '#ffffff'); }
      h(by, 4, 43, STONE);
    }
    genTorii(r, h, 8, 39, 28, acc, 17);
    if (v % 2 === 0) { genLantern(r, 1, 36); genLantern(r, 43, 36); }
    for (let y = 40; y < 48; y++) h(y, 19 - (y - 40), 28 + (y - 40), y % 2 ? PATH : '#b8b2a6');
  },
  temple(r, h, v, [roof, wall, acc]) {   // お寺：瓦の大屋根の本堂。形の番号で鐘つき堂・山門・松をそえる
    const RC = roofOf(roof), right = v === 1 ? 33 : 45;
    const by = genHall(r, h, 2, right, 9, RC, wall, { rows: 11, body: 16, gable: v !== 3 });
    h(by, 1, right + 1, STONE); h(by + 1, 3, right - 1, '#8a857a');
    if (v === 1) { tileRoof(r, h, 12, [[36, 44], [35, 45], [34, 46]], RC); r(35, 15, 1, 15, '#5b4632'); r(45, 15, 1, 15, '#5b4632'); r(38, 17, 5, 6, '#5f7a62'); h(23, 38, 42, '#3a5a44'); }
    if (v === 2) { tileRoof(r, h, 37, [[12, 35], [10, 37], [9, 38]], RC); r(12, 40, 2, 8, '#6a4a30'); r(34, 40, 2, 8, '#6a4a30'); r(14, 41, 20, 7, '#2a2018'); }   // 手前の山門
    if (v === 3) { for (const [x, y] of [[0, 30], [4, 26], [0, 22]]) { pix(r, PINE, x, y, '#2f6a3a'); h(y, x + 2, x + 4, '#4f8a4a'); } r(3, 33, 1, 10, '#6a4a30'); }
    if (v !== 2) for (let y = 42; y < 48; y++) h(y, 20 - (y - 42), 27 + (y - 42), y % 2 ? PATH : '#b8b2a6');
  },
  station(r, h, v, [roof, wall, acc]) {   // 駅：形の番号で、木の駅舎・今の駅ビル・高架・ホームだけ
    const rail = () => { r(0, 43, 48, 5, '#5a4d40'); h(44, 0, 47, '#9a9a9a'); h(46, 0, 47, '#9a9a9a'); for (let x = 1; x < 48; x += 3) r(x, 45, 1, 1, '#7a6a5a'); };
    if (v === 0) {
      tileRoof(r, h, 14, [[10, 37], [8, 39], [6, 41], [5, 42]], roofOf(roof)); r(6, 18, 36, 17, wall);
      for (const x of [9, 30]) { r(x, 22, 7, 6, '#6f8fa8'); h(22, x, x + 6, '#9fb8cc'); } r(19, 22, 9, 13, '#3f4a52'); r(17, 18, 13, 3, '#ffffff'); h(20, 17, 29, acc);
      r(0, 35, 48, 6, '#a2a29f'); h(35, 0, 47, '#d8b860'); rail();
    } else if (v === 1) {
      r(4, 8, 40, 28, wall); h(8, 4, 43, shade(wall, 1.15)); for (let y = 12; y < 30; y += 5) { r(7, y, 34, 3, '#5d8fc4'); for (let x = 7; x < 41; x += 4) r(x, y, 1, 3, shade(wall, 1.1)); }
      r(14, 22, 20, 3, acc); r(16, 23, 16, 1, '#ffffff'); r(10, 30, 28, 6, '#3f4a52'); h(29, 6, 41, shade(wall, 0.6)); r(0, 36, 48, 5, '#a2a29f'); rail();
    } else if (v === 2) {
      r(0, 30, 48, 5, '#b8b8b4'); for (const x of [6, 22, 38]) r(x, 35, 4, 13, '#a8a8a4'); r(2, 14, 44, 3, roof); h(13, 3, 44, shade(roof, 1.3)); for (const x of [8, 24, 40]) r(x, 17, 1, 13, '#8a8a88');
      r(6, 21, 36, 9, acc); r(6, 21, 36, 2, shade(acc, 0.7)); for (let x = 9; x < 40; x += 5) r(x, 24, 3, 3, '#2b3440'); h(29, 6, 41, '#333');
    } else {
      r(2, 16, 44, 3, roof); h(15, 3, 44, shade(roof, 1.3)); for (const x of [6, 24, 41]) r(x, 19, 1, 14, '#8a8a88'); r(10, 26, 10, 4, wall); r(28, 22, 8, 10, acc); r(29, 23, 6, 4, '#f4f4f4');
      r(0, 33, 48, 8, '#a2a29f'); h(33, 0, 47, '#d8b860'); for (let y = 34; y < 41; y += 2) r(5, y, 1, 1, '#b89840'); rail();
    }
  },
  castle(r, h, v, [roof, wall, acc]) {   // 城跡：石垣と、小さな櫓か石碑
    for (let y = 28; y < 46; y++) { const k = (y - 28) >> 1; h(y, 6 - k, 41 + k, (y % 3) ? '#9b968a' : '#7a756b'); }
    for (let x = 6; x < 42; x += 6) r(x + ((x / 6) % 2) * 3, 29, 1, 16, '#6f6a61');
    if (v % 2 === 0) { tileRoof(r, h, 10, [[14, 33], [12, 35], [10, 37], [9, 38]], roofOf(roof)); r(12, 14, 24, 14, wall); r(12, 22, 24, 6, '#2d2d2c'); r(16, 16, 3, 3, '#3a3a3a'); r(29, 16, 3, 3, '#3a3a3a'); }
    else { r(20, 10, 8, 18, STONE); h(10, 20, 27, '#c8c4bc'); for (let y = 12; y < 26; y += 3) r(23, y, 2, 2, '#4a4a48'); r(16, 26, 16, 2, '#8a857a'); pix(r, PINE, 33, 12, '#2f6a3a'); r(36, 15, 1, 13, '#6a4a30'); }
  },
  public(r, h, v, [roof, wall, acc]) {   // 博物館・図書館・役所・美術館：今の建物。形の番号で、箱形・低く広い・時計塔・和風の大屋根
    if (v === 0) { r(5, 8, 38, 32, wall); h(8, 5, 42, shade(wall, 1.15)); for (let y = 12; y < 34; y += 6) { r(8, y, 32, 3, acc); for (let x = 8; x < 40; x += 5) r(x, y, 1, 3, shade(wall, 1.1)); } r(18, 34, 12, 6, '#3f4a52'); }
    else if (v === 1) { r(2, 20, 44, 20, wall); h(20, 2, 45, shade(wall, 1.2)); h(21, 2, 45, roof); for (let x = 5; x < 44; x += 6) r(x, 26, 4, 8, acc); r(17, 28, 14, 12, '#3f4a52'); r(14, 26, 20, 2, shade(wall, 0.7)); }
    else if (v === 2) { r(4, 18, 40, 22, wall); h(18, 4, 43, shade(wall, 1.15)); r(18, 4, 12, 14, wall); r(21, 7, 6, 6, '#f4f4f0'); r(23, 9, 2, 1, '#333'); r(24, 8, 1, 2, '#333'); h(4, 17, 30, roof); for (let x = 7; x < 42; x += 5) r(x, 23, 3, 4, acc); for (let x = 7; x < 42; x += 5) r(x, 30, 3, 4, acc); r(19, 33, 10, 7, '#3f4a52'); }
    else { tileRoof(r, h, 10, [[10, 37], [8, 39], [6, 41], [4, 43], [3, 44]], roofOf(roof)); r(6, 15, 36, 25, wall); for (let x = 9; x < 40; x += 6) r(x, 19, 4, 6, acc); r(18, 29, 12, 11, '#3f4a52'); }
    r(0, 40, 48, 3, '#a2a29f'); h(43, 0, 47, '#8a8a88');
  },
  historic(r, h, v, [roof, wall, acc]) {   // 史跡：形の番号で、石碑・古墳・古い門・古い家
    if (v === 0) { r(19, 8, 10, 26, STONE); h(8, 19, 28, '#c8c4bc'); r(19, 8, 2, 26, '#c0bcb2'); for (let y = 11; y < 31; y += 3) r(23, y, 2, 2, '#4a4a48'); r(14, 34, 20, 3, '#8a857a'); for (let x = 8; x < 41; x += 4) r(x, 36, 1, 6, '#6a4a30'); h(37, 8, 40, '#6a4a30'); }
    else if (v === 1) { spanRows(h, 14, [[18, 29], [14, 33], [11, 36], [8, 39], [6, 41], [4, 43], [3, 44], [2, 45], [1, 46], [0, 47], [0, 47], [0, 47]], i => i % 3 ? '#5a8a3a' : '#6fa04a'); for (const [x, y] of [[16, 12], [24, 11], [31, 13]]) { r(x, y, 4, 4, '#2f6a2a'); r(x + 1, y + 4, 1, 2, '#5a4030'); } r(21, 30, 6, 6, STONE); }
    else if (v === 2) { tileRoof(r, h, 10, [[10, 37], [8, 39], [7, 40], [6, 41]], roofOf(roof)); r(10, 14, 3, 26, '#6a4a30'); r(35, 14, 3, 26, '#6a4a30'); r(13, 16, 22, 24, '#3a2a1a'); r(13, 16, 22, 2, '#5a4030'); r(23, 16, 2, 24, '#4a3624'); for (const x of [2, 40]) r(x, 22, 6, 18, wall); h(22, 2, 7, roof); h(22, 40, 45, roof); }
    else { tileRoof(r, h, 12, [[6, 41], [4, 43], [2, 45], [1, 46]], roofOf(roof)); r(3, 16, 42, 22, wall); for (let x = 4; x < 44; x += 3) r(x, 26, 1, 12, shade(wall, 0.7)); h(26, 3, 44, shade(wall, 0.6)); r(18, 28, 10, 10, '#2e2620'); r(6, 18, 8, 5, '#c8b890'); r(34, 18, 8, 5, '#c8b890'); }
    r(0, 42, 48, 6, '#b8b2a6');
  },
  view(r, h, v, [roof, wall, acc]) {   // 見どころ：形の番号で、展望台・像・庭と池・大きな木
    if (v === 0) { r(20, 6, 8, 4, wall); h(10, 17, 30, shade(wall, 0.7)); r(21, 11, 6, 26, wall); r(22, 13, 4, 3, '#6f8fa8'); r(22, 20, 4, 3, '#6f8fa8'); r(14, 37, 20, 4, STONE); spanRows(h, 41, [[6, 41], [3, 44], [1, 46], [0, 47], [0, 47], [0, 47], [0, 47]], '#4f8a3a'); }
    else if (v === 1) { r(20, 6, 8, 7, acc); r(18, 13, 12, 14, acc); r(18, 13, 3, 14, shade(acc, 1.3)); r(20, 27, 3, 6, acc); r(25, 27, 3, 6, acc); r(14, 33, 20, 12, STONE); h(33, 14, 33, '#c8c4bc'); }
    else if (v === 2) { spanRows(h, 30, [[8, 39], [4, 43], [2, 45], [2, 45], [4, 43], [8, 39]], '#4f8fbf'); h(31, 10, 20, '#8cc0e0'); for (const [x, y] of [[2, 18], [36, 16], [20, 14]]) { pix(r, PINE, x, y, '#2f6a3a'); h(y, x + 2, x + 4, '#4f8a4a'); r(x + 3, y + 3, 1, 8, '#6a4a30'); } tileRoof(r, h, 18, [[26, 34], [25, 35]], roofOf(roof)); r(26, 20, 9, 6, wall); }
    else { r(6, 4, 36, 26, '#3f7a34'); r(10, 6, 12, 8, '#5a9a44'); r(26, 12, 12, 8, '#5a9a44'); r(21, 28, 6, 16, '#6a4a30'); r(19, 38, 10, 6, '#5a3e28'); r(12, 30, 3, 2, '#e8dcc0'); h(31, 12, 36, '#e8dcc0'); }
  },
  church(r, h, v, [roof, wall, acc]) {   // 教会：とんがり屋根の塔と十字架
    r(21, 2, 2, 7, '#e8e4dc'); r(19, 4, 6, 2, '#e8e4dc'); spanRows(h, 9, [[20, 23], [19, 24], [18, 25], [17, 26]], roof); r(17, 13, 10, 27, wall);
    for (let k = 0; k < 8; k++) h(18 + k, 26 - k, 47, k ? shade(roof, 1.1) : roof); r(27, 26, 18, 14, wall); for (const x of [30, 36, 41]) { r(x, 29, 3, 6, acc); r(x + 1, 28, 1, 1, acc); }
    r(19, 30, 6, 10, '#3a2a1a'); r(20, 18, 4, 5, acc); r(0, 40, 48, 3, '#a2a29f');
  },
};
// 種類（GEN の1つめ）→ 描く型
const GEN_KIND = { s: 'shrine', t: 'temple', e: 'station', c: 'castle', p: 'public', h: 'historic', v: 'view', w: 'church' };
const GEN_BASE = { shrine: ['#5a6068', '#8a6a4a', '#c8382c'], temple: ['#4e535e', '#eeeae0', '#7a5a3c'], station: ['#6a7480', '#e8e6e0', '#2f74b8'], castle: ['#4a4f57', '#f3f1ea', '#9b968a'],
  public: ['#7a7e84', '#d8d4cc', '#5e7f99'], historic: ['#5a6068', '#e8e2d2', '#8a6a4a'], view: ['#5a6068', '#f4f2ec', '#b08850'], church: ['#7a4a3a', '#f0ece4', '#6f8fa8'] };
function genSprite(id) {
  if (genCache.has(id)) return genCache.get(id);
  const g = GEN[id]; if (!g) return null;
  const kind = GEN_KIND[g[0]] || 'historic', base = GEN_BASE[kind], pal = [g[2] || base[0], g[3] || base[1], g[4] || base[2]];
  const sp = hiCanvas((r, h) => GEN_DRAW[kind](r, h, (g[1] | 0) % 4, pal));
  genCache.set(id, sp);
  return sp;
}
// スポットの絵（専用の絵 → 型の絵 → ふつうの絵）
// 代表的な名所の特大のドット絵（96×96。代表の名所9件と自店2件の絵は giant_dot_gen92.py の手描き風ドット絵。nishio-go/art/giant/）。歩く地図で名所のまわり6×6マスに描く。
// （となりの市町などの残りは、これまでどおり tools/blender/ で作った絵）
// 読めるまでは、いつもの 48×48 の絵。[ふつう, 再チェックイン待ちの灰色] の canvas にしておく（Godot の記録係は canvas を5つの引数で描く）
const GIANT_ART = { 'f-nishio-castle': 'nishio-castle', 'f-okazaki-castle': 'okazaki-castle', 'f-iwase-bunko': 'iwase-bunko', 'f-konrenji': 'konrenji',
  'f-nishio-station': 'nishio-station', 'f-jofukuji': 'daibutsu', 'f-ohirune-house': 'ohirune', 'f-kurokabe': 'kurokabe', 'f-inariyama-chaen': 'chaen' };
// 当店（らいすぴあ・秀幸）も特大の絵に：運営者が撮った写真から、店・米のドライブスルー・軽トラ・コイン精米所（tools/blender/giant-shop.py）
GIANT_ART['f-ricepia'] = 'ricepia';
GIANT_ART['f-kondo-beikoku'] = 'kondo';   // 近藤米穀店（本店）も：運営者の写真から（クリーム色の店・大きな赤い「米」・看板・緑と青の ひさし）。2つの お店は 128×128 で 細かく
// となりの市町（岡崎・安城・碧南・高浜・幸田・蒲郡）の注目スポット65か所も、1か所ずつ手で形を作った特大の絵（tools/blender/giant-neighbors.py。絵の名前は spots.json の id）
[
  'okazaki-daijuji', 'okazaki-kakukyu', 'okazaki-maruya', 'okazaki-iga-hachimangu', 'okazaki-takisanji', 'okazaki-iwazu-tenmangu',
  'okazaki-rokusho-jinja', 'okazaki-okudono-jinya', 'okazaki-higashi-park', 'okazaki-honda-tei', 'okazaki-minami-park', 'okazaki-museum',
  'okazaki-higashi-okazaki-sta', 'okazaki-okazaki-sta', 'okazaki-shooji', 'okazaki-hozoji', 'okazaki-fujikawa-shuku', 'okazaki-kuragari',
  'okazaki-hongusan', 'anjo-denpark', 'anjo-jozanen', 'anjo-honshoji', 'anjo-castle', 'anjo-museum', 'anjo-horiuchi-park', 'anjo-park',
  'anjo-futago-kofun', 'anjo-himeogawa-kofun', 'anjo-station', 'anjo-mikawa-anjo-station', 'anjo-minami-anjo-station', 'anjo-cityhall',
  'hekinan-aquarium', 'hekinan-rinkai-park', 'hekinan-akashi-park', 'hekinan-shomyoji', 'hekinan-kaitokuji', 'hekinan-kokonoe-mirin',
  'hekinan-fujii-museum', 'hekinan-kumano', 'hekinan-mugaen', 'hekinan-oninji', 'hekinan-station', 'hekinan-chuo-station', 'hekinan-cityhall',
  'takahama-kawara-museum', 'takahama-minato-station', 'takahama-kasuga', 'takahama-oyama', 'takahama-mikawa-takahama-station',
  'takahama-yoshihama-station', 'takahama-cityhall', 'kota-honkoji', 'kota-kyodo-shiryokan', 'kota-bunka-hiroba', 'kota-michinoeki', 'kota-hishiike',
  'kota-happiness-hill', 'kota-townhall', 'kota-station', 'kota-sangane-station', 'kota-aimi-station', 'gamagori-takeshima', 'gamagori-aquarium',
  'gamagori-station',
].forEach(n => { GIANT_ART['f-' + n] = n; });
// 西尾市の注目スポットも、1か所ずつ手で形を作った特大の絵に（tools/blender/giant-nishio.py。絵の名前は spots.json の id）
[
  'konoe-tei', 'shokoso', 'ibun-jinja', 'kozenji', 'kumaku-jinja', 'yatsuomote', 'wakuwaku',
  'jissoji', 'choenji', 'glass-museum', 'yojuji', 'terazu-hachiman', 'michinoeki-okanoyama', 'nishio-cityhall',
  'hirabara-taki', 'kojuin', 'isshiki-sakana', 'isshiki-port', 'isshiki-suwa', 'ankyuji', 'isshiki-manabi',
  'sakushima-nishi', 'sakushima-higashi', 'suunji', 'kamome-parking', 'oura-beach', 'yatsurugi', 'kezoji',
  'kogane-zutsumi', 'tojo-jo', 'gentokuji', 'ozaki-shiro',
  'kira-yoshida', 'shohoji-kofun', 'shio-no-sato', 'kira-onsen', 'kira-waikiki', 'hazu-jinja', 'nishi-hazu',
  'terabe-jo', 'higashi-hazu', 'myozenji', 'kodomonokuni-st', 'aichi-kodomo', 'toba-shinmei', 'antaiji',
  'fukusenji', 'genkuin', 'kasuya-tei', 'kaminagara-shinmei', 'shozanji', 'sairinji', 'tenjiku-jinja',
  'semon-jinja', 'kagakuji', 'ennyuji', 'shorakuji',
  'nishio-shiryokan', 'seiganji', 'ikimono-sato', 'atsuike-hachiman', 'koromozaki', 'benten-salon', 'tombolo',
  'sangane-kannon', 'jomyoji', 'anakobo', 'munosato', 'nakahata-hachiman', 'takakura-jinja', 'toteiyama',
  'saifukuji', 'ebisu-beach', 'terabe-beach',
].forEach(n => { GIANT_ART['f-' + n] = n; });
// のこりの注目スポット（となりの市町）も手で形を作った特大の絵に（tools/blender/giant-osm.py）。
// そこで手で作った OpenStreetMap の名所は、前の型の絵と同じ名前（<id>.png）に上書きしてあるので、下の list.json のまま描く
['hekinan-saihoji', 'hekinan-aoi-park', 'takahama-ningyo-koji'].forEach(n => { GIANT_ART['f-' + n] = n; });
// ほかの名所（約1000か所）は、型で作った特大の絵（tools/blender/giant-gen.py。nishio-go/art/giant/<id>.png、一覧は list.json）
let giantIds = null;
afterLoad(() => fetch('nishio-go/art/giant/list.json').then(r => (r.ok ? r.json() : null)).then(j => { giantIds = new Set((j && j.ids) || []); dirty = true; }).catch(() => { giantIds = new Set(); }));
const giants = {};
// 翔米の可愛いドット絵（自店の目印。読めるまでは描かない）
let shomaiImg = null;
function shomaiArt() {
  if (shomaiImg === null) {
    shomaiImg = 'loading';
    const img = new Image();
    img.onload = () => { shomaiImg = img; dirty = true; };
    img.onerror = () => { setTimeout(() => { shomaiImg = null; }, 15000); };   // 読めなかったら15秒後に読みなおす
    img.src = 'nishio-go/art/shomai-cute.png';
  }
  return shomaiImg === 'loading' ? null : shomaiImg;
}
// 特大の絵の大きさ（マス）：まわりに特大の絵のスポットがなければ6マス、近くにあれば 4.5マス・3マスに小さくする
// （同じ境内の碑と本堂のように20mほどしか離れていない所で、絵が重なって道や家並みを隠さないように）
let giantSize = null, giantSizeKey = '';
function giantTiles(s) {
  const spots = G.spots || [];
  const ver = (G.spotsVersion || 0) + ':' + spots.length + ':' + (giantIds ? giantIds.size : 0);   // スポットの一覧を入れ替えたら（同じ件数でも）数え直す
  if (!giantSize || giantSizeKey !== ver) {
    giantSizeKey = ver;
    giantSize = new Map();
    const pts = spots.filter(x => GIANT_ART[x.id] || (giantIds && giantIds.has(x.id))).map(x => { const q = toTile(x.lat, x.lng); return [x.id, q.x, q.y]; });
    const cell = new Map(), key = (x, y) => Math.floor(x / 8) + ',' + Math.floor(y / 8);
    for (const p of pts) { const k = key(p[1], p[2]); if (!cell.has(k)) cell.set(k, []); cell.get(k).push(p); }
    for (const p of pts) {
      let d = Infinity;
      const cx = Math.floor(p[1] / 8), cy = Math.floor(p[2] / 8);
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) for (const q of cell.get((cx + i) + ',' + (cy + j)) || []) if (q !== p) d = Math.min(d, Math.hypot(q[1] - p[1], q[2] - p[2]));
      giantSize.set(p[0], d >= 6 ? 6 : d >= 4.5 ? 4.5 : 3);
    }
  }
  return giantSize.get(s.id) || 6;
}
// 特大の絵（読めていなければ null）。load が false なら読みはじめない（タップの判定など、画面の外の名所にも使うとき）
// 西尾の四季ドット絵（tools/blender/giant-pr.py → nishio-go/art/pr/）がある名所は、いまの季節（mapSeason）と時間帯（日本時間）の絵にする（いつもの左前の向き）
let prIds = null;
afterLoad(() => fetch('nishio-go/art/pr/list.json').then(r => (r.ok ? r.json() : null)).then(j => { prIds = new Set(((j && j.items) || []).filter(x => x.views.includes(0)).map(x => x.id)); dirty = true; }).catch(() => { prIds = new Set(); }));
const prTime = () => { const hr = new Date(Date.now() + 9 * 3600000).getUTCHours(); return hr >= 5 && hr < 10 ? 0 : hr >= 10 && hr < 16 ? 1 : hr >= 16 && hr < 19 ? 2 : 3; };
function giantOf(s, load = true) {
  if (prIds && prIds.has(s.id)) return giantImg(`../pr/${s.id}/0-${mapSeason()}-${prTime()}`, load);
  const n = GIANT_ART[s.id] || (giantIds && giantIds.has(s.id) ? s.id : null);
  return n ? giantImg(n, load) : null;
}
function giantImg(n, load = true) {   // nishio-go/art/giant/<n>.png を [ふつう, 灰色] の canvas に
  if (!giants[n]) {
    if (!load) return null;
    giants[n] = 'loading';
    const img = new Image();
    img.onload = () => {
      const mk = grey => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
        if (grey) { const d = x.getImageData(0, 0, c.width, c.height); for (let i = 0; i < d.data.length; i += 4) { const v = (d.data[i] * 0.3 + d.data[i + 1] * 0.59 + d.data[i + 2] * 0.11) * 0.7 + 60; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; } x.putImageData(d, 0, 0); }
        return c; };
      giants[n] = [mk(false), mk(true)]; dirty = true;
    };
    img.onerror = () => { setTimeout(() => { delete giants[n]; }, 15000); };   // 読めなかったら15秒後に読みなおす
    img.src = `nishio-go/art/giant/${n}.png`;
  }
  return giants[n] === 'loading' ? null : giants[n];
}
// 街の主な建物（学校・病院・交番や警察署・消防署・郵便局・役所・図書館）500か所の特大の絵（tools/blender/giant-poi-list.py・giant-gen.py --poi）。
// 一覧 nishio-go/art/giant/poi.json は [id, 種類, 名前, マスx, マスy]。目印（区画データの p）と、種類と名前が同じで3マス以内のものに描く
const giantPois = new Map();   // '種類|名前' → [[id, x, y], …]
afterLoad(() => fetch('nishio-go/art/giant/poi.json').then(r => (r.ok ? r.json() : null)).then(j => {
  for (const [id, kind, name, x, y] of (j && j.items) || []) { const k = kind + '|' + name; if (!giantPois.has(k)) giantPois.set(k, []); giantPois.get(k).push([id, x, y]); }
  poiCache.key = ''; dirty = true;
}).catch(() => { /* 特大の絵なしで続ける */ }));
function giantPoiOf(p) {   // その目印の特大の絵の id（なければ ''）。目印ごとに覚えておく
  if (p.g === undefined && giantPois.size) {
    const c = (giantPois.get(p[2] + '|' + p[3]) || []).find(q => Math.abs(q[1] - p[0]) < 3 && Math.abs(q[2] - p[1]) < 3);
    p.g = c ? c[0] : '';
  }
  return p.g || '';
}
const spriteOf = s => (!LANDMARK_ART[s.id] && !s.featured && GEN[s.id] && genSprite(s.id)) || spotSprites[spotArt(s)];
function collectedOf(s, visits) { return !!(s && s.id && visits && visits[s.id]); }   // めぐった名所か（見た目だけ。ゴールの条件には使わない）
function softBadge(cx, cy, r, dpr) {   // めぐった 名所の まるい 金の 印（店主 2026-12-16「バツ印だとか何か四角い要素などは削除。優しい世界。ドット絵の優しい世界にマップを修正」）。ふちは やわらかい 茶色、中に 白い 花
  ctx.fillStyle = 'rgba(150,110,40,.55)'; ctx.beginPath(); ctx.arc(cx, cy + dpr * 0.5, r + dpr, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd54f'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fffbe8';
  for (let i = 0; i < 5; i++) { const t = i * Math.PI * 2 / 5 - Math.PI / 2; ctx.beginPath(); ctx.arc(cx + Math.cos(t) * r * 0.38, cy + Math.sin(t) * r * 0.38, r * 0.28, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#f4a640'; ctx.beginPath(); ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2); ctx.fill();
}
function drawCollectedMark(sx, sy, size, dpr, ring) {   // 迷路・歩く地図でも、めぐった名所に静かな金の印（点滅しない）
  ctx.save();
  if (ring) {
    const rr = size * 0.58, rx = sx + size / 2, ry = sy + size / 2, lw = Math.max(2, Math.round(dpr * 2));
    ctx.lineWidth = lw + Math.max(2, Math.round(dpr * 2)); ctx.strokeStyle = 'rgba(150,110,40,.45)'; ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = lw; ctx.strokeStyle = 'rgba(255,213,79,.9)'; ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2); ctx.stroke();
  }
  const r = Math.min(Math.max(3 * dpr, size * 0.18), 15 * dpr), cx = Math.round(sx + size - r * 0.6), cy = Math.round(sy + r * 0.6);   // 特大の絵でも印は静かな大きさまで（サイクル152 Codex注記）
  softBadge(cx, cy, r, dpr);   // めぐった 印：まるい 金の バッジに 白い 花（黒い 四角に ✓ は やめた）
  ctx.restore();
}

function roadShapeOf(mask) {   // 道のつながり（1上・2右・4下・8左）から、その場所の形を分ける（見た目だけ）
  const m = mask & 15, n = (m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1) + ((m >> 3) & 1);
  if (n >= 4) return 'cross';
  if (n === 3) return 'tee';
  if (n === 2) return (m === 5 || m === 10) ? 'straight' : 'curve';
  if (n === 1) return 'end';
  return 'none';
}

function roadShapeCorner(mask) {   // 曲がり角の内がわの角の向き [dx, dy]。曲がり角でなければ null
  const m = mask & 15;
  return m === 3 ? [1, -1] : m === 6 ? [1, 1] : m === 12 ? [-1, 1] : m === 9 ? [-1, -1] : null;
}

function roadShapeMissing(mask) {   // T字路でつながっていない1方向 [dx, dy]。T字路でなければ null
  if (typeof mask !== 'number' || !Number.isInteger(mask) || mask < 0 || mask > 15) return null;
  if (roadShapeOf(mask) !== 'tee') return null;
  const m = 15 & ~mask;
  return m === 1 ? [0, -1] : m === 2 ? [1, 0] : m === 4 ? [0, 1] : m === 8 ? [-1, 0] : null;
}

function roadShapeEndDir(mask) {   // 行き止まりでつながっている唯一の方向 [dx, dy]。行き止まりでなければ null
  if (typeof mask !== 'number' || !Number.isInteger(mask) || mask < 0 || mask > 15) return null;
  if (roadShapeOf(mask) !== 'end') return null;
  return mask === 1 ? [0, -1] : mask === 2 ? [1, 0] : mask === 4 ? [0, 1] : mask === 8 ? [-1, 0] : null;
}

function roadShapeStraightDir(mask) {   // 一本道の道の軸 [dx, dy]（横 [1,0]・縦 [0,1]）。一本道でなければ null
  if (typeof mask !== 'number' || !Number.isInteger(mask) || mask < 0 || mask > 15) return null;
  if (roadShapeOf(mask) !== 'straight') return null;
  return mask === 10 ? [1, 0] : mask === 5 ? [0, 1] : null;
}

function drawRoadShape(X, Y, T, mask) {   // 実在の道の曲がり・交わりを淡い形の印で（点滅しない）
  const shape = roadShapeOf(mask);
  if (shape === 'none') return;
  ctx.save();
  ctx.fillStyle = 'rgba(255,244,200,.45)';
  ctx.beginPath();
  if (shape === 'straight') {   // 一本道：中心を通る、軸ぞいの短い淡い線（丸・中心点なし・このマスの中だけ・動かない）
    const [dx, dy] = roadShapeStraightDir(mask) || [1, 0], len = T * 0.44, th = Math.max(1, T * 0.07);
    ctx.beginPath(); ctx.rect(X, Y, T, T); ctx.clip();
    if (dx) ctx.fillRect(X + T / 2 - len / 2, Y + T / 2 - th / 2, len, th); else ctx.fillRect(X + T / 2 - th / 2, Y + T / 2 - len / 2, th, len);
  } else if (shape === 'end') {   // 行き止まり：中が空いた淡い輪（塗らない・中心点なし・このマスの中だけ・動かない）
    const [dx, dy] = roadShapeEndDir(mask) || [0, 0];
    ctx.beginPath(); ctx.rect(X, Y, T, T); ctx.clip();
    ctx.strokeStyle = 'rgba(255,244,200,.45)'; ctx.lineWidth = Math.max(1, T * 0.07);
    ctx.beginPath();
    ctx.arc(X + T / 2 + dx * T * 0.08, Y + T / 2 + dy * T * 0.08, T * 0.16, 0, Math.PI * 2);
    ctx.stroke();
  } else if (shape === 'curve') {
    const [dx, dy] = roadShapeCorner(mask);
    ctx.beginPath(); ctx.rect(X, Y, T, T); ctx.clip();   // 印は このマスの中だけ（となりへの はみ出しで 見え方が かわらないように）
    ctx.beginPath();
    ctx.arc(X + (dx > 0 ? T : 0), Y + (dy > 0 ? T : 0), T * 0.28, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.arc(X + T / 2, Y + T / 2, T * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(120,90,40,.35)';
    ctx.beginPath();
    ctx.arc(X + T / 2, Y + T / 2, Math.max(1, T * 0.05), 0, Math.PI * 2);
    ctx.fill();
    const miss = shape === 'tee' ? roadShapeMissing(mask) : null;
    if (miss) {   // つながっていない向きの端に、短い淡い「閉じ」線（このマスの中だけ・動かない）
      const [mx, my] = miss, th = Math.max(1, T * 0.07), len = T * 0.4;
      ctx.beginPath(); ctx.rect(X, Y, T, T); ctx.clip();
      ctx.fillStyle = 'rgba(255,244,200,.45)';
      const cx = X + T / 2 + mx * (T / 2 - th * 1.5), cy = Y + T / 2 + my * (T / 2 - th * 1.5);
      if (mx === 0) ctx.fillRect(cx - len / 2, cy - th / 2, len, th); else ctx.fillRect(cx - th / 2, cy - len / 2, th, len);
    }
  }
  ctx.restore();
}

function spotArt(s) {
  if (s.id === 'f-ricepia') return 'ricepia';
  if (s.id === 'f-kondo-beikoku') return 'kondo';
  if (LANDMARK_ART[s.id]) return LANDMARK_ART[s.id];
  if (s.shop) return 'ricestore';
  const kind = s.featured ? (s.kind || 'featured') : s.cat;
  if (kind === 'castle') return 'castle';
  if (kind === 'townhall') return 'townhall';
  if (kind === 'station') return 'station';
  if (kind === 'library') return 'library';
  if (kind === 'shrine') return 'torii';
  if (kind === 'temple' || kind === 'worship') return 'temple';
  if (s.featured) return 'town';
  // ふつうの名所は種類ごとの絵（公園は id で4通り）。Blender の絵が読めるまでは たからばこ
  let k = SPOT_KIND[kind] || 'sight';
  if (k === 'park') {   // 毎フレーム呼ばれるので、どの公園の絵かは名所に覚えておく
    if (s.pk === undefined) { let h = 0; for (const ch of s.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0; s.pk = h % 4; }
    k = 'park' + s.pk;
  }
  return spotSprites[k] ? k : 'chest';
}
const SPOT_KIND = { park: 'park', historic: 'historic', view: 'view', sight: 'sight', art: 'art', beach: 'beach', museum: 'museum' };
// 特大の絵（96×96）は6マスで描く（ドットの細かさをマスとそろえる）。となりの名所と6マスあかない所は、ふつうの絵にする（小さく縮めて描かない）
const bigOf = (s, load = true) => (giantTiles(s) >= 6 ? giantOf(s, load) : null);
// 名所の絵の大きさ：絵の細かさのまま（特大の絵は6マス・専用の絵は3マス・型の絵は1.5マス）。当店（32×32 の絵）だけは ちょうど2倍の4マスで、遠くからも見つけやすく
// 当店の特大の絵（128×128）は、地図と同じ点の細かさ（1点＝マスの 1/16）で 8×8 マス。ほかの名所の特大の絵（6マス）より大きい。
// 倍にすると 点が地図の1.5〜2倍に粗くなり（細かく作りこんだのが見えない）、12〜16 マスで画面を ほぼ おおってしまう。読めるまでの 48×48 の絵は 倍の 6 マス
const sprW = spr => spr.size || spr[0].width;   // 絵の 幅（点）。手描きの 絵は 作らなくても 分かる（画面の 外の 名所の 大きさを はかる だけで 絵を 作らない）
const spotSize = (s, spr, T) => sprW(spr) * T / 16 * (s.shop && sprW(spr) <= 48 ? 2 : 1);
// 近づくと大きく迫る名所の絵（biglandmark.js）：描くときも タップの判定も この大きさを使う。特大の絵（giant）は二重に大きくしない・めいろ中・モジュールなしは等倍
const bigHero = { x: null, y: null };   // お米のいる所（毎こま描くときに入れる）
// サイクル96：最初の1分の目印。主人公にいちばん近い注目スポット（か自店）の特大の絵を、密集地でも6マスで描く（大きくするのは常に1か所）
const HERO_GIANT_RANGE = 18;
let heroGiantId = null;
function pickHeroGiant(list, hx, hy) {
  if (hx === null || hy === null || hx === undefined || hy === undefined) return null;
  let best = null, bd = Infinity;
  for (const s of list || []) {
    if (!(s.featured || s.shop) || !(GIANT_ART[s.id] || (giantIds && giantIds.has(s.id)))) continue;
    const q = toTile(s.lat, s.lng), d = Math.hypot(q.x - hx, q.y - hy);
    if (d <= HERO_GIANT_RANGE && d < bd) { best = s; bd = d; }
  }
  return best;
}
const bigSpotSize = (s, spr, T, giant) => {
  const base = spotSize(s, spr, T), B = window.nishioBigLandmark;
  if (!B || bigHero.x === null || mazeOn() || !B.isBig(s)) return base;
  // 特大の絵も近づくと少しずつ迫る（最大 1.25 倍・giantScaleFor が無ければ等倍）
  if (giant && !B.giantScaleFor) return base;
  const p = toTile(s.lat, s.lng);
  const d = Math.hypot(p.x - bigHero.x, p.y - bigHero.y);
  return base * (giant ? B.giantScaleFor(d) : B.scaleFor(d));
};

/* ---------- 画面 ---------- */
const view = $('pxView'), cv = $('pxCanvas'), ctx0 = cv.getContext('2d');
// 歩く地図を Godot で描くとき（せってい の試作。nishio-go/godot-field.js）は、描く命令を ctx の代わりの記録係に書いて Godot に渡す
let ctx = ctx0, rec = null;
// ドットの細かさ：ポケモン赤・緑（ゲームボーイの画面 160×144 ドット）と同じに。画面の横に約160ドット（10マス）が入る大きさを、
// 1ドット＝画面の点のちょうど整数こ にして、どのマスも人も建物も同じ大きさのドットで描く。scale は 🔍 の大きさ（2 がポケモンと同じ・1 は半分・3 は1.5倍・4 は2倍）
function fieldT(dpr) {
  const cw = cv.clientWidth || 390, ch = cv.clientHeight || 780;
  if (TATE) return Math.max(8, Math.floor(Math.min(cw / TATE.w * (v3Wanted() ? 0.88 : 1), ch / 24) * dpr));   // 縦長の 町：横は いつも 町の 幅 ぴったり（よこ長の 画面では 左右が あく）
  return 16 * Math.max(1, Math.round(Math.min(cw / 160, ch / 144) * dpr * curScale() / 2));
}
// 絵を描く大きさ：絵の1点が、マスの1ドットと同じ大きさになるように（16×16 の絵は1マス、24×24 は1.5マス、48×48 は3マス、96×96 は6マス。細かい 絵（fine＝2）は 点が 半分の 大きさで、96×96 でも 3マス）
const dotSize = (img, T) => img.width / (img.fine || 1) * T / 16;
const RICE_BIG = 1.45;   // サイクル94：主人公（歩く地図・めいろ）の 拡大率。最初の1分で かおりちゃんの顔（目・ほっぺ・にっこり）が読める大きさに。物理・当たり判定は そのまま
// ポケモン赤・緑（ゲームボーイ）の4色：歩く地図を 白・うす・こい・黒 の4つの色（緑がかったゲームボーイの画面の色）だけで描く。
// せってい「ゲームボーイの4色」で切りかえ（はじめはオフ＝色つき）。絵は はじめて描くときに4色に直してとっておき、塗る色も4色のどれかにする
const GB_COLS = ['#e0f8d0', '#88c070', '#346856', '#081820'];
const GB_RGB = GB_COLS.map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
let gbOn = false;
try { gbOn = localStorage.getItem('nsg_gb') === '1'; } catch (e) { /* 既定 */ }
const gbLum = (r, g, b) => (0.3 * r + 0.59 * g + 0.11 * b) / 255;
const gbAbs = L => (L > 0.62 ? 0 : L > 0.42 ? 1 : L > 0.2 ? 2 : 3);   // 塗る色：明るさで4つに
const gbSpr = L => (L > 0.8 ? 0 : L > 0.55 ? 1 : L > 0.25 ? 2 : 3);    // 人・建物の絵：ポケモンの人のように 顔は白・服や髪は こい色 になるよう、暗めに分ける
const gbCache = new WeakMap();
function gbOf(src) {
  const hit = gbCache.get(src);
  if (hit) return hit;
  const w = src.width, h = src.height;
  if (!w || !h || (src.complete === false)) return src;   // まだ読めていない絵
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); x.drawImage(src, 0, 0);
  const d = x.getImageData(0, 0, w, h), p = d.data, cnt = new Map();
  let opaque = 0, bg = 0, most = 0;
  for (let i = 0; i < p.length; i += 4) if (p[i + 3] > 128) { const k = p[i] << 16 | p[i + 1] << 8 | p[i + 2], n = (cnt.get(k) || 0) + 1; cnt.set(k, n); opaque++; if (n > most) { most = n; bg = k; } }
  // マスの絵（すきまのない絵）は、いちばん多い色（地面）を ゲームボーイの地面の色に：たいていは白、水はうす、森はこい。ほかの色は地面より暗いか明るいかで決める
  const br = bg >> 16, bgg = bg >> 8 & 255, bb = bg & 255, bgL = gbLum(br, bgg, bb);
  const base = opaque < w * h ? -1 : bb > br + 30 && bb >= bgg ? 1 : bgL >= 0.42 ? 0 : bgL >= 0.25 ? 1 : 2;
  const memo = new Map();
  for (let i = 0; i < p.length; i += 4) {
    if (!p[i + 3]) continue;
    const k = p[i] << 16 | p[i + 1] << 8 | p[i + 2];
    let sh = memo.get(k);
    if (sh === undefined) {
      const L = gbLum(p[i], p[i + 1], p[i + 2]), dl = L - bgL;
      sh = L < 0.16 ? 3 : base < 0 ? gbSpr(L) : Math.max(0, Math.min(3, base + (dl < -0.3 ? 2 : dl < -0.07 ? 1 : dl > 0.1 ? -1 : 0)));
      memo.set(k, sh);
    }
    [p[i], p[i + 1], p[i + 2]] = GB_RGB[sh];
  }
  x.putImageData(d, 0, 0);
  gbCache.set(src, c);
  return c;
}
const gbColor = (() => {   // 塗る色（'#xxxxxx'・'rgba(…)' など）→ 4色のどれか（すきとおりはそのまま）
  const memo = new Map(), sc = document.createElement('canvas').getContext('2d');
  return v => {
    let r = memo.get(v);
    if (r) return r;
    sc.fillStyle = '#000'; sc.fillStyle = v;
    const n = sc.fillStyle, m = n.match(/^#(..)(..)(..)$/), a = n.match(/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)/);
    const rgb = m ? m.slice(1).map(t => parseInt(t, 16)) : a ? a.slice(1, 4).map(Number) : null;
    if (!rgb) return v;
    const g = GB_RGB[gbAbs(gbLum(...rgb))], al = a && a[4] !== undefined ? +a[4] : 1;
    r = al < 1 ? `rgba(${g.join(',')},${al})` : GB_COLS[GB_RGB.indexOf(g)];
    memo.set(v, r);
    return r;
  };
})();
let gbPause = 0;   // 0 でないあいだは4色にしない（当店の建物と看板は、4色の画面の中で ただ1つ色のまま目立たせる）
{   // 歩く地図の canvas に描く絵と色を、4色に（せかいちずは そのまま）
  const gbField = () => gbOn && !worldMode && !gbPause;
  const draw0 = ctx0.drawImage;
  ctx0.drawImage = function (src, ...a) { return draw0.call(this, gbField() && src.width <= 512 ? gbOf(src) : src, ...a); };
  for (const prop of ['fillStyle', 'strokeStyle']) {
    const pd = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, prop);
    Object.defineProperty(ctx0, prop, { get() { return pd.get.call(this); }, set(v) { pd.set.call(this, gbField() && typeof v === 'string' ? gbColor(v) : v); } });
  }
}
let active = false, raf = 0, dirty = true, scale = 2, mzScale = 1;   // mzScale：めいろの ときの 大きさ（はじめは いちばん小さく：先の 道まで 見える）
const FLOAT_PX = 16;   // 浮かぶ 文字の 大きさ（画面の 点）
let floatPx = 0;   // いちばん 最近 描いた 浮かぶ 文字の 大きさ（テスト用。はばに 入らず 小さく した ときも わかる）
let floatShift = [0, 0];   // 浮かぶ 文字を 縁の 矢印から よけて ずらした はば [横, たて]（テスト用）
const floaters = [], floatDrawn = [];   // 浮かぶ文字 { t, at }。floatDrawn：いまの こまに 描いた 文字（プレイテストで 見る）
const FLOAT_GAP = 1250;   // つづけて 来た 浮かぶ 文字の あいだ（ミリ秒。1つ 1.2秒で 消えるので、前の 文字が 消えてから 次を）
let floatLast = -1e9;   // さいごに 浮かべた（浮かべる）文字の 時刻
let floatQEnd = 0;   // 待っていた 浮かぶ 文字を 順に 出し おわる 時刻（その 前に 来た 文字は この あとに）
// 下の案内パネルが地図に重なっている高さ（CSS px）。主人公は、パネルの上に見えている所のまん中に置く
let cover = 0, fieldCy = 0;
const tapS = { path: [], timer: null, goal: null, due: 0 };   // タップした所へ歩く道すじ（下の tapWalk）
function updateCover() {
  const sh = $('sheet'), cr = cv.getBoundingClientRect(), sr = sh ? sh.getBoundingClientRect() : null;
  cover = sr && sr.height ? Math.max(0, Math.min(cr.height * 0.6, cr.bottom - sr.top)) : 0;
}
if (window.ResizeObserver && $('sheet')) new ResizeObserver(updateCover).observe($('sheet'));
window.addEventListener('resize', updateCover);
// 天気（weather.js：気象庁のアメダス・予報）：雨と雪は画面に降らせ、くもりは少し暗く
// shadeOnly：くもり・雨・雪の暗さだけ描く（Godot で描くとき。雨と雪のつぶは Godot が描く）
function drawWeather(now, w, h, dpr, shadeOnly) {
  const wx = window.NISHIO_WEATHER && window.NISHIO_WEATHER.current;
  if (!wx) return;
  if (wx.kind === 'cloudy') { ctx.fillStyle = 'rgba(40,50,70,.12)'; ctx.fillRect(0, 0, w, h); return; }
  if (wx.kind !== 'rain' && wx.kind !== 'snow') return;
  ctx.fillStyle = 'rgba(30,40,60,.18)'; ctx.fillRect(0, 0, w, h);
  if (shadeOnly) return;
  const n = wx.kind === 'rain' ? 70 : 45, t = now / 1000;
  ctx.save();
  if (wx.kind === 'rain') { ctx.strokeStyle = 'rgba(200,225,255,.55)'; ctx.lineWidth = Math.max(1, dpr); ctx.beginPath(); }
  else ctx.fillStyle = 'rgba(255,255,255,.85)';
  for (let i = 0; i < n; i++) {
    const r1 = ((i * 2654435761) >>> 0) / 4294967296, r2 = ((i * 40503 + 7) % 997) / 997;
    if (wx.kind === 'rain') {
      const x = (r1 * w + t * 60 * dpr) % w, y = (r2 * h + t * 520 * dpr) % h;
      ctx.moveTo(x, y); ctx.lineTo(x - 3 * dpr, y + 10 * dpr);
    } else {
      const y = (r2 * h + t * 40 * dpr) % h, x = (r1 * w + Math.sin(t + i) * 8 * dpr) % w, sz = (1.5 + (i % 3)) * dpr;
      ctx.fillRect(x, y, sz, sz);
    }
  }
  if (wx.kind === 'rain') ctx.stroke();
  ctx.restore();
}
// 奥行き：お米の足もと（footY）が 特大の絵の地面より奥（画面の上）にあって 重なっているときは、その絵を お米の まわりだけ描きなおして かくし、
// かくれた お米は うすく すけて見せる（建物の うしろを通っても 見うしなわない）。前は いつも絵の上に描いていたので、屋根に のっているように見えた
function occludeRice(hx, by, footY, u, again) {
  if (typeof v3On !== 'undefined' && v3On) return;   // 立体の 層が 描く
  const r = 17 * u, box = [hx - r, by - r, hx + r, by + r];
  let hid = false;
  for (const [img, x, y, size, gy, shop] of depthArt) {
    if (footY >= gy - u * 4 || box[2] < x || box[0] > x + size || box[3] < y || box[1] > y + size) continue;
    ctx.save(); ctx.beginPath(); ctx.rect(Math.floor(box[0]), Math.floor(box[1]), Math.ceil(2 * r) + 1, Math.ceil(2 * r) + 1); ctx.clip();
    if (shop) gbPause++;
    ctx.drawImage(img, x, y, size, size);
    if (shop) gbPause--;
    ctx.restore();
    hid = true;
  }
  if (!hid) return false;
  ctx.globalAlpha = 0.5; again(); ctx.globalAlpha = 1;
  return true;
}
// お米の 吹き出し（10/29 店主「文字を 廃止して 素朴な 可愛い キャラクターとの 対話を 軸に」。めいろの 中だけ・試作）：
// めいろの 知らせを、お米が 頭の 上の 吹き出しで みじかく しゃべる（6字 くらいまで）。新しい ひと言は 前の ひと言と 入れかわる
// 11/2 運営者の声「しゃべらなくていい。吹き出し廃止」：かおりちゃんは しゃべらない。ことばは 持たず・描かず、
// 各しかけの 間隔づくり（until）と にこにこ顔（happyT）だけ のこす。
const riceBub = { at: 0, until: 0 };
function riceSay(t, ms = 1400, mood = '') {   // t は もう 使わない（呼び出しの 形だけ のこす）
  const now = performance.now();
  Object.assign(riceBub, { at: now, until: now + ms });
  if (mood === 'happy') roll.happyT = Math.max(roll.happyT, ms / 1000);   // にこにこ顔は 表情
  dirty = true;
}
function drawRiceSay() { /* 吹き出しは 描かない */ }
const QUIET_NUM = /[+＋]\d|\d+\s?pt|\d+(\.\d+)?\s?km|\d+\s?m[！!・。]|×\d|\d+\/\d+/;   // にしおサイクル136：「48m・」「25/100」の 形（日付を またいだ ときの きのうの さんぽ・100歩たんけん）も   // にしおサイクル123：数の 浮き文字（+5・+20pt・500m・1km・×3 など。game.js の toast と 同じ 形）
function quietNumText(t) { return !!G.demo && !(Number(lsGet('nsg_mzgoals', '0')) >= 3) && QUIET_NUM.test(String(t)); }   // 転がして 遊ぶ 人は、めいろの はじめてのさんぽ（3ゴールまで）数の 浮き文字を 出さない（記録は そのまま 上がる）
function floatText(t) {   // 「ゴール！」の あと 待っていた 文字を 順に 出している 間（floatQEnd まで）に 来た 文字は、列の 最後に（重ねない）
  if (quietNumText(t)) return;   // にしおサイクル123：最初の 1分の 数の 浮き文字は 出さない
  // つづけて 来た 文字は 前の 文字が 消えてから 出す（字を 大きく したら、同じ 所に 2つ 重なって 読めなかった 2026-10-27）
  const now = performance.now(), at = Math.max(now, floatQEnd, floatLast + FLOAT_GAP);
  if (floatQEnd > now) floatQEnd += 1300;
  floatLast = at;
  floaters.push({ t, at });
  if (floaters.length > 4) {   // 4つ より 多い ときは 古い ものを すて、のこりの 出番を つめなおす（すてた 文字の 出番が のこると 待ちが のびつづけ、いつまでも 出ない）
    floaters.shift();
    let t0 = now;
    for (const f of floaters) { if (f.at <= now) { t0 = Math.max(t0, f.at + FLOAT_GAP); continue; } f.at = Math.max(t0, floatQEnd > now ? f.at : 0); t0 = f.at + FLOAT_GAP; }
    floatLast = t0 - FLOAT_GAP;
  }
}
// 地図の 上に 乗って いる カードの 四角（キャンバスの 画素）。地名の 札は カードの うしろで 切れて 読めなかったので、よけて 置く（2026-12-29）
function cardAreas() {
  const get = window.nishioGotouchiCards?.tapBoxes, r = cv.getBoundingClientRect(), k = r.width ? cv.width / r.width : 1;
  const boxes = get ? get().map(m => m.box) : [], tips = document.querySelectorAll('#toast.show, #gcTalk:not([hidden]), #gcEarned:not([hidden]), #nsgThink:not([hidden]), #nazoFab:not([hidden])');   // 知らせ（建物の 名前など）も よける：左下の「今 いる 所」の 札が 半分 かくれて いた
  for (const tip of tips) { const q = tip.getBoundingClientRect(); boxes.push([q.left, q.top, q.right, q.bottom]); }
  const out = boxes.map(box => [(box[0] - r.left) * k, (box[1] - r.top) * k, (box[2] - r.left) * k, (box[3] - r.top) * k]);
  if (typeof mzMap !== 'undefined' && mzMap.arrow) out.push(mzMap.arrow);   // 縁の 黄色い 矢印が 左下の「今 いる 所」の 札の 字を かくして いた
  return out;
}
// 浮かぶ 文字は 地図の 絵に 描いて いたので、上に 乗る カードの うしろに かくれて「かくれ星 みつ…」の ように 読めなかった（遊んだ 写真で 分かった 2026-12-29）。
// カードの 上の うすい 1まいを 用意して 返す（同じ 所・同じ 字の 形）。字が 出なくなったら すぐ 消す
let floatCv = null, floatOff = 0;
function floatOver(n, fy, lh, fz) {
  const at = document.getElementById('gcMarks');
  if (!at || !cv.width) return null;   // カードの 層が まだ ない ときは 今までどおり 地図へ
  if (!floatCv) { floatCv = document.createElement('canvas'); floatCv.id = 'floatOver'; floatCv.setAttribute('aria-hidden', 'true'); floatCv.style.cssText = 'position:absolute;pointer-events:none;z-index:1'; }
  if (floatCv.previousSibling !== at) at.after(floatCv);
  const k = cv.clientWidth / cv.width, H = Math.round(lh * n + fz), top = Math.round(fy - H + fz * 0.4);
  if (floatCv.width !== cv.width || floatCv.height !== H) { floatCv.width = cv.width; floatCv.height = H; }
  Object.assign(floatCv.style, { left: cv.offsetLeft + 'px', top: cv.offsetTop + top * k + 'px', width: cv.width * k + 'px', height: H * k + 'px', display: 'block' });
  const c = floatCv.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, H); c.setTransform(1, 0, 0, 1, 0, -top);
  for (const p of ['font', 'textAlign', 'textBaseline', 'lineJoin', 'lineWidth', 'strokeStyle', 'fillStyle', 'globalAlpha']) c[p] = ctx[p];
  clearTimeout(floatOff); floatOff = setTimeout(() => { floatCv.style.display = 'none'; }, 120);
  return c;
}
/* ---------- 町を走る乗り物（Blender の絵：tools/blender/maptiles.py → nishio-go/maptiles/vehicles.png） ----------
   線路には赤い電車（4両）、道には乗用車、ひろい水の上には漁船。見えている所のまわり（画面の外）に出して、マスに沿って走らせる。
   ただの景色なので、主人公や名所とはぶつからない。進む向きは trafficTurn（これまでの向きに近い向き・まっすぐ・その先も続く道を好む）。
   行き止まりでは引き返す。動きをへらす設定（prefers-reduced-motion）のときは出さない */
const VDIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];   // 0 上・1 右・2 下・3 左
const openWater = (x, y) => { for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (codeAt(x + dx, y + dy) !== C.A) return false; return true; };
const isRoad = c => c === C.R || c === C.H;
// 踏切：線路のマスは道に上書きされて切れているので、線路のすぐそばの道のマスは電車も通れる（線路のマスを好む）
const railOrCrossing = (x, y) => {
  const c = codeAt(x, y);
  if (c === C.L) return true;
  if (!isRoad(c)) return false;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (codeAt(x + dx, y + dy) === C.L) return true;
  return false;
};
const TRAFFIC = {   // ok：走れるマス、home：とくに好むマス、spawn：出してよいマス
  train: { ok: railOrCrossing, home: (x, y) => codeAt(x, y) === C.L, max: 1, speed: 3.2, cars: 4, spawn: (x, y) => codeAt(x, y) === C.L },
  car: { ok: (x, y) => isRoad(codeAt(x, y)), max: 6, speed: 2.2, cars: 1, spawn: () => true },
  boat: { ok: (x, y) => codeAt(x, y) === C.A, max: 3, speed: 0.8, cars: 1, spawn: openWater },
};
const calmMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
// ダイナミックな 転がり（運営者 2026-12-04「米粒の転がり方をダイナミックでインパクトあるように」）：見た目 だけを 大きく する。
// 速さ・曲がり方・はねる 条件（HOP_V）・当たり判定・時間・音は 変えない。「動きを へらす」設定では 前の おだやかな 見た目の まま。
//   kotoSq：コトン（半回転）の つぶれ（前は 0.06）　kbMs・kbK・kbMax：コトンの たびに ぽんと はずむ 長さ（秒）・速さ あたりの 高さ・高さの 上限（マス。絵 だけ。roll.h は 変えない）
//   stV・stK・stMax：進む 向きへの のび（はじまる 速さ・速さ あたり・上限）　dustV・dustN：コトンで 土ぼこりを ける 速さ・数
const ROLL_DYN = calmMotion ? { kotoSq: 0.06, kbMs: 0, kbK: 0, kbMax: 0, stV: 99, stK: 0, stMax: 0, dustV: 99, dustN: 0 }
  : { kotoSq: 0.13, kbMs: 0.2, kbK: 0.04, kbMax: 0.16, stV: 1.2, stK: 0.045, stMax: 0.12, dustV: 1.5, dustN: 2 };
// コトンの はずみ（絵 だけ）：いまの 高さ（マス）。t：コトンから の 秒
const rollKotoLift = (t, amp) => (t > 0 && t < ROLL_DYN.kbMs ? Math.sin(Math.PI * t / ROLL_DYN.kbMs) * amp : 0);
let traffic = [], trafficSpawnT = 0;
function trafficTurn(v, x, y) {   // (x, y) に着いたとき、次に進む向き（進めなければ -1）
  // これまで進んできた向きの平均（heading）に近い向きを選ぶ。ななめの線路や道（マスの階段）でも行ったり来たりしない。
  // まっすぐ・その先も続く道を少し好み、ゆらぎ（R）で ときどき曲がる。heading と逆の向きは、ほかに行けないときだけ
  const K = TRAFFIC[v.kind], ok = d => K.ok(x + VDIRS[d][0], y + VDIRS[d][1]);
  const far = d => K.ok(x + VDIRS[d][0] * 2, y + VDIRS[d][1] * 2), home = d => (K.home ? K.home(x + VDIRS[d][0], y + VDIRS[d][1]) : false);
  let hx = VDIRS[v.dir][0], hy = VDIRS[v.dir][1];
  for (const p of v.path.slice(0, 6)) { hx += VDIRS[p.d][0]; hy += VDIRS[p.d][1]; }
  const hl = Math.hypot(hx, hy) || 1, dot = d => (VDIRS[d][0] * hx + VDIRS[d][1] * hy) / hl;
  const back = (v.dir + 2) % 4, R = v.kind === 'train' ? 0.4 : 2;
  let cand = [0, 1, 2, 3].filter(d => d !== back && ok(d));
  if (!cand.length && v.kind !== 'boat') {
    // 1マスはばの線路や道がマスの角でななめにつながっている所（上下左右にはつながっていない）：角のマスを1つ通って、ななめ先へ渡る（電車と車だけ。船は陸を渡らない）。
    // まっすぐの先がふさがっていて左右ななめ前に道があるか、横のマスの前に道があるとき、そのマスへ（次のマスで道に曲がる）
    const at = (d, e) => K.ok(x + VDIRS[d][0] + VDIRS[e][0], y + VDIRS[d][1] + VDIRS[e][1]), sides = [(v.dir + 1) % 4, (v.dir + 3) % 4];
    cand = [v.dir, ...sides].filter(d => !ok(d) && (d === v.dir ? sides.some(e => at(d, e)) : at(d, v.dir)));
  }
  if (cand.some(d => dot(d) >= -0.3)) cand = cand.filter(d => dot(d) >= -0.3);
  if (!cand.length) return ok(back) ? back : -1;
  let best = -1, bs = -Infinity;
  for (const d of cand) {
    const sc = dot(d) + (d === v.dir ? 0.3 : 0) + (far(d) ? 0.4 : 0) + (home(d) ? 1 : 0) + Math.random() * R;
    if (sc > bs) { bs = sc; best = d; }
  }
  return best;
}
function spawnVehicle(kind, x, y) {
  const K = TRAFFIC[kind], ok = K.ok;
  const dirs = [0, 1, 2, 3].filter(d => ok(x + VDIRS[d][0], y + VDIRS[d][1]));
  if (!dirs.length) return;
  // path：いる場所のマスの列（先頭から）。d はそのマスへ入ってきた向き。うしろの車両は、うしろのマスにならべる
  const path = [{ x, y, d: dirs[Math.floor(Math.random() * dirs.length)] }];
  for (let i = 1; i < K.cars + 4; i++) {
    const p = path[i - 1], back = (p.d + 2) % 4;
    const nd = [back, (back + 1) % 4, (back + 3) % 4].find(d => ok(p.x + VDIRS[d][0], p.y + VDIRS[d][1]) && !path.some(q => q.x === p.x + VDIRS[d][0] && q.y === p.y + VDIRS[d][1]));
    if (nd === undefined) { path.push({ ...p }); continue; }
    path.push({ x: p.x + VDIRS[nd][0], y: p.y + VDIRS[nd][1], d: (nd + 2) % 4 });
  }
  traffic.push({ kind, path, dir: path[0].d, t: Math.random(), color: Math.floor(Math.random() * 5) });
}
function updateTraffic(dt, now, tx0, ty0, tx1, ty1) {
  if (calmMotion || !MT.veh) { traffic = []; return; }
  const M = 8;   // 画面の外のふち（このはばの中に出し、もっと外へ出たら消す）
  traffic = traffic.filter(v => {
    v.t += dt * TRAFFIC[v.kind].speed;
    while (v.t >= 1) {
      v.t -= 1;
      const h = v.path[0], x = h.x + VDIRS[v.dir][0], y = h.y + VDIRS[v.dir][1];
      v.path.unshift({ x, y, d: v.dir }); v.path.length = TRAFFIC[v.kind].cars + 4;
      v.dir = trafficTurn(v, x, y);
      if (v.dir < 0) return false;
    }
    const h = v.path[0];
    return h.x > tx0 - M - 4 && h.x < tx1 + M + 4 && h.y > ty0 - M - 4 && h.y < ty1 + M + 4;
  });
  if (now - trafficSpawnT < 400) return;
  trafficSpawnT = now;
  for (const kind of Object.keys(TRAFFIC)) {
    if (traffic.filter(v => v.kind === kind).length >= TRAFFIC[kind].max) continue;
    for (let k = 0; k < 20; k++) {   // 画面の外のふちから、乗り物が走れるマスをさがす
      const x = tx0 - M + Math.floor(Math.random() * (tx1 - tx0 + M * 2)), y = ty0 - M + Math.floor(Math.random() * (ty1 - ty0 + M * 2));
      if (x >= tx0 - 1 && x <= tx1 && y >= ty0 - 1 && y <= ty1) continue;
      if (TRAFFIC[kind].ok(x, y) && TRAFFIC[kind].spawn(x, y)) { spawnVehicle(kind, x, y); break; }
    }
  }
}
function traffic3d(V) {   // 電車・車・船を 立体の 箱で（向きは 絵の ときと 同じ 決め方。立体の 層が なめらかに 回す）
  traffic.forEach((v, i) => {
    const seg = j => (j === 0 ? v.dir : v.path[j - 1].d);
    for (let k = TRAFFIC[v.kind].cars - 1; k >= 0; k--) {
      const p = v.path[k], d = seg(k), cnt = [0, 0, 0, 0]; for (let j = Math.max(0, k - 1); j <= k + 2; j++) cnt[seg(j)]++;
      const face = cnt[d] >= Math.max(...cnt) ? d : cnt.indexOf(Math.max(...cnt));
      if (!v.id3) v.id3 = ++traffic3d.n;
      V.vehicle(v.id3 + '/' + k, v.kind, v.color || 0, p.x + VDIRS[d][0] * v.t + 0.5, p.y + VDIRS[d][1] * v.t + 0.5, VDIRS[face][0], VDIRS[face][1], k === 0);
    }
  });
}
traffic3d.n = 0;
function drawTraffic(ox, oy, T, w, h) {
  if (typeof v3On !== 'undefined' && v3On) { traffic3d(v3); return; }
  for (const v of traffic) {
    const n = TRAFFIC[v.kind].cars, seg = j => (j === 0 ? v.dir : v.path[j - 1].d);
    for (let k = n - 1; k >= 0; k--) {
      const p = v.path[k], d = seg(k);
      // 絵の向きは近くの4マスで多い向き（ななめの線路や道の階段で、1マスごとに向きがぱたぱた変わらないように）
      const cnt = [0, 0, 0, 0];
      for (let j = Math.max(0, k - 1); j <= k + 2; j++) cnt[seg(j)]++;
      const face = cnt[d] >= Math.max(...cnt) ? d : cnt.indexOf(Math.max(...cnt));
      const X = Math.round(ox + (p.x + VDIRS[d][0] * v.t) * T), Y = Math.round(oy + (p.y + VDIRS[d][1] * v.t) * T);
      if (X > w || Y > h || X + T < 0 || Y + T < 0) continue;
      const spr = v.kind === 'train' ? MT.veh.train[k === 0 ? 0 : 1] : v.kind === 'car' ? MT.veh.car[v.color] : MT.veh.boat;
      ctx.drawImage(spr[face], X, Y, T, T);
    }
  }
}

let cam = null, last = null, facing = 'down', lastT = 0, lastEnsure = 0;
const camLead = { x: 0, y: 0 };   // 転がしているときに 少し先を見る分（マス）
// 転がり方を なめらかに（店主 2026-12-11）：タップ・おまかせの 歩き（step）は、行き先（rp）が 1歩ごとに 1マス とぶ。絵（お米・地図・回る 角度）も 同じ こまで 1マス とんで、
//   0.18秒ごとに カクッ と 見えた。行き先は そのまま に して、絵 だけ 前の マスから 一定の 速さ（1歩の 間隔で 1マス）で すべらせる。x・y：絵の おくれ（マス）・at：step が 進んだ 時刻
// 入るのは step の あとの 小さな とび だけ（下の rollStep の「そこから」で walkGlideJump）。転がし（傾き・長押し・矢印キー）と ひとっとび（名所の「ここへ」など）は すべらせない。
// 1歩の 間隔は 歩きと 同じ 数（速さの ごほうびで 160・135ms に なる）。おくれが 1マスを こえたら その ぶん 速く 追いつく（おそい 端末で 2歩 たまった とき）
// 当たり（カード・米つぶ・かべ）は 行き先で 数える ので、絵より 1歩ぶん（0.18秒 まで）早い。お米の まわりの 飾り（たいまつ・ばねの わ など）は、描く 間 だけ rp を 絵の 位置に して 置く（rpVOn・rpVOff）
const walkGlide = { x: 0, y: 0, at: -1e9, v: 0, ivl: 0, t: 0, gap: 0.18 };
// 店主 2026-12-16「米粒が滑らかに転がるように」：前は すべる 速さを「いまの おくれ」で 決めて いた ので、1歩 ふむ たびに おくれが 1マス ふえて その こまから 1.5倍 速く なり、
//   すぐ おそく なる、を 1マスごとに くり返して いた（ふわっ・ふわっ と 波うつ）。いまは 本当に ふんで いる 間隔（ivl：こまの 区切りで 決めた 時刻より 少し おそい）を はかり、
//   1歩の 間は 同じ 速さ（v：マス/秒 ＝ 1 ÷ 間隔）で すべる。ふむ ときに だけ「ふむ 直前の おくれ」が WALK_GLIDE_AIM に なる よう 少し 直す。t：前の 1歩から の 秒
const WALK_GLIDE_MAX = 2.5, WALK_GLIDE_FRESH = 400, WALK_GLIDE_AIM = 0.15, WALK_GLIDE_K = 0.6, WALK_GLIDE_START = 1.15;   // AIM：のこす おくれ（マス。0 だと 次の 1歩の 前に 着いて 1こま 止まる）・START：歩きだしの 1歩は 間隔の 1.15倍 かけて すべる（こまの 区切りで ふむ のは 決めた 時刻より 少し おそい）
const rpV = { x: 0, y: 0, on: false, kx: 0, ky: 0 };   // めいろの 絵を 描く 間 だけ rp を 絵の 位置に する（x・y：ずらす 量・kx・ky：もとの rp）。描き おわったら もどす（下の rpVOn・rpVOff）
function rpVOn() { if (rpV.on || rp.x === null || !(rpV.x || rpV.y)) return; rpV.on = true; rpV.kx = rp.x; rpV.ky = rp.y; rp.x += rpV.x; rp.y += rpV.y; }
function rpVOff() { if (!rpV.on) return; rpV.on = false; rp.x = rpV.kx; rp.y = rpV.ky; }
function walkGlideGap() { return (G.autoInterval ? Math.min(TAP_STEP_MS, G.autoInterval()) : TAP_STEP_MS) / 1000; }
function walkGlideJump(jx, jy, now) {   // rp が jx・jy とんだ：step の すぐ あとの 小さな とび なら、絵は 前の 所から すべる
  const g = walkGlide;
  if (now - g.at < WALK_GLIDE_FRESH && Math.hypot(jx, jy) < WALK_GLIDE_MAX) {
    const e = Math.hypot(g.x, g.y);   // ふむ 直前の おくれ
    if (g.v > 0 && g.t > 1e-6) {   // 歩いて いる さいちゅう：間隔を はかって ならす
      g.ivl += (Math.min(g.t, g.gap * 2) - g.ivl) * 0.3;
      g.v = Math.min(1.5, Math.max(0.8, 1 + WALK_GLIDE_K * (e - WALK_GLIDE_AIM))) / g.ivl;
    } else if (!(g.v > 0)) g.v = -1;   // 歩きだし（速さは つぎの walkGlideStep で その ときの 間隔から 決める）
    g.t = 0; g.x -= jx; g.y -= jy;
  } else { g.x = g.y = 0; g.v = 0; g.t = 0; }
}
function walkGlideStep(dt, gap) {
  const g = walkGlide, d = Math.hypot(g.x, g.y);
  g.gap = gap; g.t += dt;
  if (g.v < 0) { g.ivl = gap; g.v = 1 / (gap * WALK_GLIDE_START); }
  if (!(d > 0)) { if (g.t > gap * 2) g.v = 0; return; }   // 着いて 2歩ぶん 次が 来なければ 歩きは おわり（つぎは 歩きだしから）
  const v = Math.max(g.v || 1 / gap, (d - 0.9) * 3 / gap);   // おそい 端末で 2歩 たまった（おくれ 1.4マス こえ）ときは その ぶん 速く 追いつく
  const k = Math.max(0, 1 - v * dt / d); g.x *= k; g.y *= k;
}

const demoLead = { x: 0, y: 0, tx: 0, ty: 0 };   // サイクル207：止まって いて 手本の 置き場が ない ときに、道すじの 先を 見る 分（マス。tapDemoTick の demoLeadAim が tx・ty を 決める）
let heroScr = { x: 0, y: 0 };   // お米の画面での位置（まん中から どれだけ ずれているか。夜の明かり・札に使う）
try { scale = Math.min(4, Math.max(1, +localStorage.getItem('nsg_px_scale') || 2)); mzScale = Math.min(4, Math.max(1, +localStorage.getItem('nsg_mz_scale') || 1)); } catch (e) { /* 既定 */ }

function targetTile() {
  const me = G.me;
  return me ? toTile(me.lat, me.lng) : toTile(G.CFG.center[0], G.CFG.center[1]);
}
function camTile() { return cam || targetTile(); }

function ensureVisible(w, h, T) {
  const c = camTile(), mx = w / T / 2 + 24, my = h / T / 2 + 24;
  for (let cy = Math.floor((c.y - my) / CHUNK); cy <= Math.floor((c.y + my) / CHUNK); cy++)
    for (let cx = Math.floor((c.x - mx) / CHUNK); cx <= Math.floor((c.x + mx) / CHUNK); cx++) ensureChunk(cx, cy);
}

// 風景の描き分け（landscape.js）：タイルの 地区（茶畑の西尾・港の一色・浜の吉良・山の幡豆・島の佐久島）ごとに 大きな 模様を 地面に 薄く 重ねる
const LAND_CODES = new Set([C.G, C.F, C.P, C.W, C.K, C.V, C.E, C.U, C.Y, C.S]);   // 地面らしい マスだけ（GROUND の 草・田んぼ・砂。道・水・建物・木は 除く）
const landAreaCache = new Map(), LAND_CACHE_MAX = 6000;
function landAreaOf(tx, ty) {
  const key = tx + ',' + ty;
  if (landAreaCache.has(key)) return landAreaCache.get(key);
  let id = '';
  try { const gz = G['areaZone']; id = gz ? gz(toLatLng(tx + 0.5, ty + 0.5)) || '' : ''; } catch (e) { id = ''; }
  if (!id) return '';   // 地区が 分からない間は 模様なし（覚えない。読み込み後に しらべなおす）
  if (landAreaCache.size >= LAND_CACHE_MAX) landAreaCache.clear();
  landAreaCache.set(key, id);
  return id;
}
// 従来の 1マスずつの 絵（landscape.js に spanOf / shadeFor が 無いときだけ）
function drawLandscapeTile(L, m, tx, ty, X, Y, T) {
  const ph = L.phase(tx, ty), u = T / 8, a = 0.24 + ph * 0.03;   // alpha 0.24〜0.33（Codex指摘で 大きく・濃く）
  const col = `rgba(${m.color},${a})`;
  ctx.save();
  ctx.beginPath(); ctx.rect(X, Y, T, T); ctx.clip();   // タイルの 外へは はみ出さない
  ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, u * 0.7);
  if (m.kind === 'tea') {   // 茶畑のうね：横縞2本
    ctx.fillRect(X, Y + T * 0.24, T, T * 0.18); ctx.fillRect(X, Y + T * 0.64, T, T * 0.18);
  } else if (m.kind === 'wave') {   // 波：弧を2段（tx の 偶奇で 半マスずらす）
    const off = (tx & 1) ? T / 4 : 0;
    for (let row = 0; row < 2; row++) {
      const yy = Y + T * (0.32 + row * 0.38);
      ctx.beginPath(); ctx.arc(X + T * 0.25 + off, yy, T * 0.26, Math.PI, 0); ctx.arc(X + T * 0.75 + off, yy, T * 0.26, Math.PI, 0); ctx.stroke();
    }
  } else if (m.kind === 'shore') {   // 浜の寄せ波：斜めの帯1本と 小さな点
    ctx.beginPath(); ctx.moveTo(X, Y + T * 0.8); ctx.quadraticCurveTo(X + T * 0.5, Y + T * 0.3, X + T, Y + T * 0.2); ctx.stroke();
    ctx.fillRect(X + T * 0.2, Y + T * 0.25, u * 0.6, u * 0.6); ctx.fillRect(X + T * 0.65, Y + T * 0.7, u * 0.6, u * 0.6);
  } else if (m.kind === 'hill') {   // 山並み：下辺に 三角1〜2個
    const n = 1 + (ph & 1), w = T / (n + 0.5);
    for (let i = 0; i < n; i++) { const x0 = X + i * w + w * 0.25; ctx.beginPath(); ctx.moveTo(x0, Y + T); ctx.lineTo(x0 + w / 2, Y + T * 0.36); ctx.lineTo(x0 + w, Y + T); ctx.closePath(); ctx.fill(); }
  } else if (m.kind === 'island') {   // 島の輪：同心円2重（タイルに 収まる 半径）
    ctx.beginPath(); ctx.arc(X + T / 2, Y + T / 2, T * 0.24, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(X + T / 2, Y + T / 2, T * 0.44, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}
function drawLandscape(tx, ty, X, Y, T) {
  const L = window.nishioLandscape;
  if (!L) return;   // 読み込めなかったら 描かない
  const area = landAreaOf(tx, ty), m = L.motifFor(area);   // 地区の判定は 1回（自分の模様と 境の帯の 両方に使う）
  if (!m) return;
  if (typeof L.spanOf !== 'function' || typeof L.shadeFor !== 'function') { drawLandscapeTile(L, m, tx, ty, X, Y, T); return; }   // 旧い landscape.js は 1マスずつの 従来の絵
  const sp = L.spanOf(tx, ty);
  if (!sp) return;
  const S = (L.SPAN || 4) * T, a = L.shadeFor(tx, ty);   // 区画の 一辺 S。濃さは 区画ごとに そろう
  ctx.save();
  try {   // 途中で 例外が 出ても 開始時の save は かならず restore する
    ctx.beginPath(); ctx.rect(X, Y, T, T); ctx.clip();   // タイルの 外へは はみ出さない
    ctx.translate(X - sp.lx * T, Y - sp.ly * T);   // これより 区画の 左上が 原点（図形は 区画いっぱいで 決め、clip が このマスの 切片だけ のこす）
    drawLandscapeSpan(m, S, T, `rgba(${m.color},${a})`);
  } finally {
    ctx.restore();
  }
  // 境の帯：隣が ちがう地区なら、縁に そって 隣の模様が 薄く 入りこむ（隣の区画空間で 描くので 模様が つづく）
  if (typeof L.borderMotif !== 'function' || typeof L.borderAlpha !== 'function' || !(L.BORDER_W > 0)) return;
  const bw = L.BORDER_W * T;
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
    const nx = tx + dx, ny = ty + dy;
    const nm = L.borderMotif(area, landAreaOf(nx, ny));
    if (!nm) continue;
    const nsp = L.spanOf(nx, ny);
    if (!nsp) continue;
    ctx.save();
    try {
      ctx.beginPath();
      ctx.rect(dx > 0 ? X + T - bw : X, dy > 0 ? Y + T - bw : Y, dx ? bw : T, dy ? bw : T);   // その向きの 縁の 帯
      ctx.clip();
      ctx.translate(X + dx * T - nsp.lx * T, Y + dy * T - nsp.ly * T);   // 隣の マスの 区画の 原点
      for (const off of [-S, 0, S]) {   // 模様は 区画ごとに 同じ形の くり返し：境が 区画の 端と 重なっても 切れないよう 前後の 区画分も 描く
        ctx.save(); ctx.translate(dx ? off : 0, dy ? off : 0);
        drawLandscapeSpan(nm, S, T, `rgba(${nm.color},${L.borderAlpha(L.shadeFor(nx, ny))})`);
        ctx.restore();
      }
    } finally {
      ctx.restore();
    }
  }
}
// 区画空間（原点は 区画の 左上。呼ぶ側が translate 済み）で 模様1つを 描く。col は 色（rgba）
function drawLandscapeSpan(m, S, T, col) {
  const L = window.nishioLandscape, u = T / 8;
  ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, u * 0.7);
  if (m.kind === 'tea') {   // 茶畑のうね：ゆるく 傾いた 縞4本（区画の中で 高さが 変わり、マスごとに 切片が 違う。傾きの 落ち幅は 縞の 間隔と 同じで、隣の区画とも つづく）
    const h = S * 0.045, d = S * 0.125;
    for (const f of [0.12, 0.37, 0.62, 0.87]) {
      const y0 = S * f - h / 2;
      ctx.beginPath(); ctx.moveTo(0, y0 + d); ctx.lineTo(S, y0 - d); ctx.lineTo(S, y0 - d + h); ctx.lineTo(0, y0 + d + h); ctx.closePath(); ctx.fill();
    }
  } else if (m.kind === 'wave') {   // 港の波：半径 0.5マスの 弧を 1マスおきに ならべて 2段（段ごとに 半マスずらす）
    for (let row = 0; row < 2; row++) {
      const yy = S * (0.32 + row * 0.38), off = row ? T / 2 : 0;
      ctx.beginPath();
      for (let i = -1; i <= L.SPAN; i++) { const cx = T * (i + 0.5) + off; ctx.moveTo(cx - T * 0.5, yy); ctx.arc(cx, yy, T * 0.5, Math.PI, 0); }
      ctx.stroke();
    }
  } else if (m.kind === 'shore') {   // 浜の寄せ波：左下から右上へ ななめの帯（平行。帯の並びは区画の端でも同じ高さでつづく）と 点
    const w = Math.max(1, T * 0.12);
    ctx.lineWidth = w;
    for (const d of [-0.78, -0.22, 0.22, 0.78]) { ctx.beginPath(); ctx.moveTo(-S * 0.1, S * (1.1 + d)); ctx.lineTo(S * 1.1, S * (-0.1 + d)); ctx.stroke(); }
    for (const [fx, fy] of [[0.18, 0.2], [0.62, 0.12], [0.86, 0.52], [0.34, 0.74], [0.12, 0.9]]) ctx.fillRect(S * fx, S * fy, u * 0.6, u * 0.6);
  } else if (m.kind === 'hill') {   // 山並み：大きな三角2つ（幅 2.2マス・高さ 1.6マス）を 区画の 下辺に。谷間は 少し かさなる
    const w = T * 2.2, hh = T * 1.6;
    for (const x0 of [-T * 0.1, S - w + T * 0.1]) { ctx.beginPath(); ctx.moveTo(x0, S); ctx.lineTo(x0 + w / 2, S - hh); ctx.lineTo(x0 + w, S); ctx.closePath(); ctx.fill(); }
  } else if (m.kind === 'island') {   // 島の輪：区画の 中心の 同心円2重（1マスに おさまらない 大きな輪）
    ctx.beginPath(); ctx.arc(S / 2, S / 2, T * 0.9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(S / 2, S / 2, T * 1.7, 0, Math.PI * 2); ctx.stroke();
  }
}
// 1マスを描く（地形の絵・道のつながり・建物の壁・かざり・高さの影・足あと）。歩く地図（frame）と、めいろ（meiro.js の paintRegion）で使う
function drawTile(tx, ty, X, Y, T, f, now, hints) {
  const raw = rawAt(tx, ty), code = raw & 31, sh = raw >> 5;
  if (flat3d && (code === C.B || code === C.Q || code === C.W || code === C.M || code === C.K)) { flatTile(code, tx, ty, X, Y, T); return; }
  let shoreAt = null;
  const v = tileVarAt(code, tx, ty);
  if (code === C.L && MT.rail) {   // 線路は つながる向きの絵（縦・横・ななめ・分かれ道）。1枚にない形は部品を重ねる
    const ri = railIndex(tx, ty);
    if (typeof ri === 'number') ctx.drawImage(MT.rail[ri], X, Y, T, T);
    else { ctx.drawImage(MT.rail[34], X, Y, T, T); for (const p of ri) ctx.drawImage(MT.rail[26 + p], X, Y, T, T); }
  }
  else if (MT.road && ROAD_ROW[code] !== undefined) {   // 道は つながる向きの絵（ふちに縁石・白線・草）。踏切ではレールを重ねる
    const [ri, kado, xr, rankan] = nbrLook(tx, ty, roadLookOf);
    ctx.drawImage(MT.road[ROAD_ROW[code]][ri], X, Y, T, T);
    if (code !== C.D) drawRoadShape(X, Y, T, ri >> 1);
    if (MT.kado) for (const i of kado) ctx.drawImage(MT.kado[ROAD_ROW[code]][i], X, Y, T, T);   // 交差点・曲がり角の内がわの縁石
    if (MT.rail) for (const p of xr) ctx.drawImage(MT.rail[p], X, Y, T, T);
    if (MT.rankan) for (const i of rankan) ctx.drawImage(MT.rankan[i], X, Y, T, T);   // 水と接する辺に橋の欄干
  }
  else if (code === C.A && MT.shore && (shoreAt = nbrLook(tx, ty, shoreIndex))) ctx.drawImage(MT.shore[shoreAt[0]][shoreAt[1] + f], X, Y, T, T);   // 岸は 護岸・土手・浜の絵
  else ctx.drawImage(tiles[code][v % tiles[code].length][tileFrame(code, f, tx, ty, now)], X, Y, T, T);
  if (LAND_CODES.has(code)) drawLandscape(tx, ty, X, Y, T);   // 地区の 大きな 風景模様（道・水・建物・木には 重ねない。landscape.js）
  if (code === C.E && kabuseOn()) drawKabuse(tx, ty, X, Y, T);   // 春の てん茶の 覆い（かざり〈茶つみの 人 など〉より 先に。人は 覆いの 上に 見える）
  if (code === C.B) drawWall(tx, ty, X, Y, T);
  else drawDeco(code, tx, ty, X, Y, T, now);
  if (code === C.E && chaHanaOn()) drawChaHana(tx, ty, X, Y, T);   // 秋の 茶の花
  if (flat3d) return;
  if (sh !== 2 && !gbOn) { ctx.fillStyle = SHADE[sh]; ctx.fillRect(X, Y, T, T); }   // 土地の高さの影（ゲームボーイの4色では つけない）
  if (TRAIL.map.size && trailHas(tx, ty)) drawFoot(code, tx, ty, X, Y, T);   // 歩いた道の足あと
  if (code === C.R && !regionPaint && hints) {
    if (G.alleyOpen && alleyEnd(tx, ty)) hints.push([tx, ty]);
  } else if (code === C.R && !regionPaint && alleyHint(tx, ty)) drawAlleyHint(X, Y, T, now);   // まだ しらべていない 路地の行き止まり（めいろの 盤には 描かない）
  if (code === C.H) {          // 大きな道（国道・県道）：外側に白線、2車線の真ん中に黄色の破線
    const u = Math.max(1, Math.round(T / 16)), road = c => c === C.H || c === C.R || c === C.D;
    const up = codeAt(tx, ty - 1), dn = codeAt(tx, ty + 1), lf = codeAt(tx - 1, ty), rt = codeAt(tx + 1, ty);
    ctx.fillStyle = '#f4f4f0';
    if (!MT.road) {   // 白線は road.png に描いてある（読めるまでは ここで描く）
      if (!road(up)) ctx.fillRect(X, Y + u, T, u);
      if (!road(dn)) ctx.fillRect(X, Y + T - 2 * u, T, u);
      if (!road(lf)) ctx.fillRect(X + u, Y, u, T);
      if (!road(rt)) ctx.fillRect(X + T - 2 * u, Y, u, T);
    }
    // 黄色の線は、道の縁が同じ向きに3マス以上続くところだけ（2マス幅の道の端や、ななめの道の段差に横向きの線を引かない）
    ctx.fillStyle = '#f2c230';
    if (!road(up) && dn === C.H && hEdgeRun(tx, ty, 1, 0, road) >= 3) { ctx.fillRect(X + u * 2, Y + T - u, u * 4, u); ctx.fillRect(X + u * 10, Y + T - u, u * 4, u); }
    if (!road(lf) && rt === C.H && hEdgeRun(tx, ty, 0, 1, road) >= 3) { ctx.fillRect(X + T - u, Y + u * 2, u, u * 4); ctx.fillRect(X + T - u, Y + u * 10, u, u * 4); }
  }
  if (code === C.A && !shoreAt) {          // 岸に白い波打ち際（水べの絵が読めるまで）
    const u = Math.max(1, Math.round(T / 16)), land = c => c !== C.A && c !== C.X;
    ctx.fillStyle = f ? '#e8f2ff' : '#cfe2ff';
    if (land(codeAt(tx, ty - 1))) ctx.fillRect(X, Y, T, u);
    if (land(codeAt(tx, ty + 1))) ctx.fillRect(X, Y + T - u, T, u);
    if (land(codeAt(tx - 1, ty))) ctx.fillRect(X, Y, u, T);
    if (land(codeAt(tx + 1, ty))) ctx.fillRect(X + T - u, Y, u, T);
  }
  if (hints) groundMask |= code === C.A || code === C.X ? 1 : code === C.W ? 2 : code === C.U || code === C.F ? 4 : code === C.G ? 8 : 0;
}
// めいろ（meiro.js）の盤：マス (tx0, ty0) から tw×th マスを、dst に 1マス T 点で描く（夜・天気・人は描かない）
// 立体の 絵（tools/view3d → view3d.js。店主 2026-12-26「いまの2Dゲームをそのまま3D化する」）：西尾の 歩く地図だけ。?v3d=1 の ときだけ 立体（いつもの 住所は これまでの 絵。店主 2026-12-27「2D と 3D を 公開」）。
// 遊びの しくみは そのまま。家・木・生け垣・お米・名所を 立体の 層（#px3d）に、文字と 案内を 手前の 透明な キャンバス（#pxCanvas）に 描く
let v3 = null, v3Started = false, flat3d = false;
const v3Wanted = () => /^\/nishio-go(\.html)?$/.test(location.pathname) && ['1', '3'].includes(new URLSearchParams(location.search).get('v3d'));
function flatTile(code, tx, ty, X, Y, T) {   // 建物・家・木の 下の 地面
  const u = T / 16, h = ((tx * 73856093) ^ (ty * 19349663)) >>> 0;
  if (code === C.W || code === C.M || code === C.K) { const g = tiles[C.G]; ctx.drawImage(g[h % g.length][0], X, Y, T, T); if (code === C.W) { ctx.fillStyle = 'rgba(30,70,35,.28)'; ctx.fillRect(X, Y, T, T); } return; }
  ctx.fillStyle = code === C.B ? '#c9c3b6' : '#cfc6a8'; ctx.fillRect(X, Y, T, T);
  for (let i = 0; i < 4; i++) { const q = Math.imul(h + i * 7919, 2654435761) >>> 0; ctx.fillStyle = q & 64 ? 'rgba(255,255,255,.35)' : 'rgba(110,95,70,.25)'; ctx.fillRect(X + (q & 15) * u, Y + (q >> 8 & 15) * u, u, u); }
}
function paintFlat3d(g, x0, y0, n, T) {
  const keep = ctx, now = performance.now(); ctx = g; regionPaint = flat3d = true;
  try {
    for (let ty = y0; ty < y0 + n; ty++) for (let tx = x0; tx < x0 + n; tx++) drawTile(tx, ty, (tx - x0) * T, (ty - y0) * T, T, 0, now);
    drawWaterCorners(x0, y0, x0 + n, y0 + n, -x0 * T, -y0 * T, T, 0);
  } finally { ctx = keep; regionPaint = flat3d = false; }
}
function deco3d(code, tx, ty) {   // 小物の 絵だけを 取りだす（立て札の ように 立てる）
  let got = null; const keep = ctx; ctx = { drawImage: c => { got = c; } };
  try { drawDeco(code, tx, ty, 0, 0, 16, 0); } finally { ctx = keep; }
  return got;
}
function view3d() {   // 使える ときだけ 立体の 層を 返す
  if (rec || gbOn || !v3Wanted() || (v3 && v3.dead)) return null;
  if (!v3Started) {
    v3Started = true;
    import(new URL('nishio-go/view3d.js', document.baseURI).href).then(m => {
      v3 = m.create(cv, { C, K: MZ_K, TILE_M, heightAt, codeAt, tileVarAt, paintFlat: paintFlat3d, deco: deco3d,
        demKey: () => demGen, ready: (x, y) => { const q = chunkState(Math.floor(x / CHUNK), Math.floor(y / CHUNK)); return q !== 'none' && q !== 'queued' && q !== 'loading'; },
        curves: mzCurves, style: mzStyle, season: () => ({ koyo: KOYO, sakura: SAKURA }),
        hedge: st => { const x = v3Pen, had = new Set(Object.keys(mzLayer.pats || {})); mzHedgePat(x, 0, 0, 16, st); const ks = Object.keys(mzLayer.pats).filter(k => k.startsWith(st)); return mzLayer.pats[ks.find(k => !had.has(k)) || ks[ks.length - 1]].c; },
        houseTile: i => tiles[C.Q].length === 2500 ? tiles[C.Q][i][0] : null,
        roofTile: (x, y) => tiles[C.B][tileVarAt(C.B, x, y) % tiles[C.B].length][0],
        facade: (x, y) => { const id = blockHash(x, y) % WALLS.length; return { id: MT.facade ? 'f' + id : 'n' + id, type: facadeType(x, y), row: MT.facade && MT.facade[id] }; } });
      dirty = true;
    }).catch(e => console.warn('立体の 絵は 使えないので これまでの 絵で 続けます', e));
  }
  return v3;
}
const v3Pen = document.createElement('canvas').getContext('2d');
let v3Pos = null;   // 立体の 絵を 描いて いる 間だけ：平らな 地図の 画面の 点 → 立体の 画面の 点（建物の かげ・お米の うしろは 画面の 外へ）
let v3On = false, v3Stand = null;   // この こまを 立体で 描いて いるか・立てる 時の うつし方
function v3Lift(fn, args) {   // 地面の ペンで 描いて いる 途中でも、立てる もの（つぶ・生きもの・花）だけ 手前の 層へ
  if (!v3On || v3Pos) return false;
  const keep = ctx; ctx = ctx0; v3Pos = v3Stand;
  try { fn(...args); } finally { ctx = keep; v3Pos = null; }
  return true;
}
const v3At = (x, y) => (v3Pos ? v3Pos(x, y) : [x, y]);
function fieldAt(x, y) {   // キャンバスの 点 → 地図の マス（小数つき）
  const q = v3 && v3.live && !worldMode && v3.ground(x, y);
  if (q) return q;
  const T = fieldT(Math.min(window.devicePixelRatio || 1, 3)), c = camTile();
  return { x: c.x + (x - cv.width / 2) / T, y: c.y + (y - fieldCy) / T };
}
let regionPaint = false;   // paintRegion（めいろの 盤）を 描いている あいだ
function paintRegion(dst, tx0, ty0, tw, th, T) {
  const keep = ctx, now = performance.now();
  ctx = dst; regionPaint = true;
  try {
    ctx.imageSmoothingEnabled = false;
    for (let ty = ty0; ty < ty0 + th; ty++) for (let tx = tx0; tx < tx0 + tw; tx++) drawTile(tx, ty, (tx - tx0) * T, (ty - ty0) * T, T, 0, now);
    drawWaterCorners(tx0, ty0, tx0 + tw, ty0 + th, -tx0 * T, -ty0 * T, T, 0);
    drawContours(tx0, ty0, tx0 + tw, ty0 + th, -tx0 * T, -ty0 * T, T);   // 本当の高低差の 等高線（標高が 読めていれば）
  } finally { ctx = keep; regionPaint = false; }
}
// 運営者の声「スタートを簡単に」：あそびかたは せっていから 開く。開始を 確認の 札で 止めない。
const howtoEl = $('howto');
function howtoShow() {
  const k = $('howtoKey'), pc = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (k) k.textContent = pc ? 'パソコンは 矢印キー。地図を クリックした所へも 向かう' : '傾けにくい ときは、地図を タップした所へ 向かう';
  if (G.toastHold) G.toastHold();   // いま 出ている 知らせは 下げて、とじてから（札の 見出しに 重なっていた）
  howtoEl.hidden = false; rp.vx = rp.vy = 0;
  try { localStorage.setItem('nsg_howto', '1'); } catch (e) { /* noop */ }
  setTimeout(() => { const b = $('howtoOk'); if (b && !howtoEl.hidden) b.focus(); }, 50);
}
$('howtoOk').addEventListener('click', () => { howtoEl.hidden = true; tiltReset(); dirty = true; if (G.toastFlush) G.toastFlush(); });   // いまの 持ち方を「まっすぐ」に して はじめる
$('howtoOpen').addEventListener('click', howtoShow);
let meiroPause = false;   // めいろ（meiro.js）を遊んでいるあいだは、うしろの 歩く地図を 止める（お米も 動かない）
let fpsMeter = { ema: 0, n: 0, fps: 0, slow: false }, fpsPrevT = 0;   // 重い 端末では 飾り（のこりかげ）を 落とす（rollsync.js fpsStep。画面には 出さない）
// 歩く地図の地面だけを PixiJS に渡す。最初の描画・入力は読み込みを待たない。
let terrain = null, terrainStarted = false;
function paintGround(pen, left, top, side, frame, hints) {
  const old = ctx, T = frame.t;
  groundMask = 0;   // 小物は650msごと。水・森・田畑・草地はそれぞれ元の周期。
  ctx = pen;
  try {
    for (let ty = top; ty < top + side; ty++) for (let tx = left; tx < left + side; tx++) {
      drawTile(tx, ty, (tx - left) * T, (ty - top) * T, T, frame.phase & 1, frame.now, hints);
    }
  } finally { ctx = old; }
  return groundMask;
}
function groundHint(tx, ty, frame) {
  if (alleyHint(tx, ty)) drawAlleyHint(frame.x + tx * frame.t, frame.y + ty * frame.t, frame.t, frame.now);
}
function groundFail(error) {
  const old = terrain; terrain = null;
  console.warn('地面は通常描画を続けます', error);
  try { old?.destroy(); } catch { /* 使っていた面だけを破棄 */ }
}
// 7市町の共通ファイル。今回の公開はこの4市に限る。
function usePixiGround(pathname, search) {
  return /^\/(nishio|hekinan|anjo|okazaki)-go\.html$/.test(pathname) && new URLSearchParams(search).get('pixi') !== '0';
}
function drawGround(x, y, t, width, height, f, now) {
  if (rec || gbOn || regionPaint || ctx !== ctx0) return false;
  if (!terrainStarted) {
    terrainStarted = true;
    if (usePixiGround(location.pathname, location.search)) {
      const load = () => import(new URL('nishio-go/pixi-terrain.js', document.baseURI).href).then(m => m.createTerrain(paintGround))
        .then(layer => { terrain = layer; }).catch(groundFail);
      if (window.requestIdleCallback) window.requestIdleCallback(load, {timeout:1500});
      else setTimeout(load, 50);
    }
  }
  if (!terrain) return false;
  const phase = f | ((Math.floor(now / 700) & 1) << 1) | ((Math.floor(now / 900) & 1) << 2) |
    ((Math.floor(now / 800) & 1) << 3) | ((Math.floor(now / 650) & 1) << 4);
  const version = [groundRevision, seasonKey, DECO.m, DECO.s, !!DECO.img, !!DECO.idx,
    window.NISHIO_WEATHER?.current?.kind === 'rain', !!window.nishioLandscape,
    G.spotsVersion, G.spots?.length, !!G.alleyOpen, kabuseOn(), chaHanaOn()].join('/');
  try { return terrain.draw(ctx, {x,y,t,width,height,phase,now,version}, groundHint); }
  catch (error) { groundFail(error); return false; }
}
function frame(now) {
  if (!active) return;
  raf = requestAnimationFrame(frame);
  if (typeof window !== 'undefined' && window.nsgCityKaori && typeof window.nsgCityKaori.heroEnd === 'function' && typeof cityEd === 'function' && cityEd()) { try { window.nsgCityKaori.heroEnd(ctx); } catch (e) { /* 絵は つづく */ } }   // まちの 版：前の こま が お米を かく とちゅう で こけて いたら、しぐさの 動かし を ここで もどす（つぎの こま の 地図が かたむかない。開いて いなければ 何も しない）
  { const RSf = window.nishioRollSync; if (RSf && RSf.fpsStep && fpsPrevT) fpsMeter = RSf.fpsStep(fpsMeter, now - fpsPrevT); fpsPrevT = now; }
  if (meiroPause) { lastT = 0; return; }
  if (tapS.timer && performance.now() >= tapS.due) { clearTimeout(tapS.timer); tapWalkTick(); }   // サイクル206：歩きの 次の 1歩の 時刻が 来て いたら、タイマーを 待たずに ここで ふむ（描くのに 手いっぱいだと タイマーは こまの あとまわしに なる）
  mzNextHoldTick();
  mzHelpToastTick();
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
  if (!w || !h) return;
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; dirty = true; }
  if (typeof v3Pos !== 'undefined') v3Pos = null;
  shopHits = [];
  giantHits = [];
  poiHits = [];
  depthArt.length = 0;
  collectedMarks.length = 0;
  refreshSeason(now);
  trailLoad();   // あしあとの記録（あるいて移動／操作して移動・版で別）
  if (rec) { rec.end(); rec = null; ctx = ctx0; }
  if (worldMode) { if (v3) v3.off(); if (window.NSG_GODOT) NSG_GODOT.idle(); drawWorld(now, w, h, dpr); return; }
  rec = window.NSG_GODOT && NSG_GODOT.on() ? NSG_GODOT.rec : null;   // Godot で描く：ここから frame の終わりまで、描く命令を記録する
  if (rec) { ctx = rec; rec.begin(w, h); }
  const T = fieldT(dpr);
  rpVOff();   // 前の こまが 絵の とちゅうで 止まって いても、rp を もとに もどして から 動かす
  const dt = Math.min(0.1, (now - (lastT || now)) / 1000);
  if (!DECO.go && riceSprites.ready) { if (!DECO.goAt) DECO.goAt = now; else if (now - DECO.goAt > 3000) { DECO.go = true; loadDeco(); } }   // にしおサイクル129：地図が 動きだして 3秒 たってから 小物の 絵（deco-N.webp 0.5MB）を 読む（遅い 回線で 動きだしの 読みこみと 取りあわない）
  koro = window.NISHIO_KOROSTYLE ? window.NISHIO_KOROSTYLE.current() : null; KP = koro ? koro.motion.p : {};   // いまの転がり方
  lastT = now;

  // カメラ（＝主人公）を目標へなめらかに動かす。向きは移動方向から
  const tgt = targetTile();
  if (last && (Math.abs(tgt.x - last.x) > 0.05 || Math.abs(tgt.y - last.y) > 0.05)) {
    const dx = tgt.x - last.x, dy = tgt.y - last.y;
    facing = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
  }
  last = tgt;
  if (G.demo && rollOn && !driving) {   // かたむけて転がす（勢い・はね返り）。1/120秒ずつ くり返して計算する（おそい スマホ・速い画面でも 同じ転がり方に）
    if (howtoEl.hidden && performance.now() >= mzHitStop) for (let rem = dt; rem > 1e-4;) { const h = Math.min(rem, 1 / 120); rollStep(h); rem -= h; if (rp.x !== null && mazeOn()) mzMvStep(mzMv, Math.floor(rp.x / MZ_K), Math.floor(rp.y / MZ_K), performance.now()); }   // 「まよわず ゴール」の 歩数は 転がる 1/120秒ごとに（こまの 間に 2つの さかいを こえても 1つずつ）   // あそびかたを 読んでいる 間は 転がさない（地図は 描く）
    // 旗と形合わせの道を優先。追いかけっこ、救助、別の収集クエストは開始しない。
    if (mazeOn()) {
      mzSpotUpdate(now); mzSnap(now); mzRoute(now); mzHintTick(now); mzTrailTick(); mzDeadTick();
      mzGrainTick(); mzDotTick(); mzPebTick(); mzMichikusa(now); mzClock(now); mzCrowTick(now); mzArriveTick(now);
      mzStarTick(now);   // かくれ星（店主 2026-12-16）
      mzKyouTick(now);   // きょうの お米（店主 2026-12-16。Grok の 案）
      mzMiniTick(); mzTileTick();
    }
    if (mazeOn() && howtoEl.hidden) {
      const picked = window.nsgAdventure?.step(rp.x, rp.y, MZ_K, mzRt.path, floatText);
      if (picked) tripCoinHop(picked, now);
    }
  if (!mazeOn() && mzCache.sx >= 0) mzCacheReset();   // かくし宝箱も 同じく はじめから
  }
  if (window.nsgMazePuzzle) {
    if (mazeOn() && !rec && howtoEl.hidden && rp.x !== null && !mapCovered(true)) {
      if (typeof demoNextEd === 'function' && cityEd()) window.nsgMazePuzzle.flag?.(demoNextEd());   // 2026-12-14：安城・碧南の 2つめ・3つめ：はじめの 案内は 旗へ・門は 開けない（もどって きた 人も。3つめ から は 前と 同じ。demoNextOn の 注）
      window.nsgMazePuzzle.tick(Math.floor(rp.x/MZ_K), Math.floor(rp.y/MZ_K), mzRt.path, mzPuzzleMap, now);
    } else window.nsgMazePuzzle.pause();
  }
  if (!mazeOn() && mzPiece.sx >= 0) mzPieceReset();   // 転がすを やめた・車・ワールドなどで めいろで なくなっても、上の 行だけでは 届かないため ここでも はじめから
  if (!mazeOn() && mzView.sx >= 0) mzViewReset();   // 見晴らし台も 同じく はじめから
  if (!mazeOn() && mzCache.sx >= 0) mzCacheReset();   // かくし宝箱も 同じく はじめから（転がすブロックの外。内側だけだと転がすをやめたときに残る）
  if (!mazeOn() && mzQuest.sx >= 0) mzQuestReset();
  if (!mazeOn() && mzChase.sx >= 0) mzChaseReset();   // 夕立雲も 同じく はじめから（転がすブロックの外にも）
  if (!mazeOn() && mzEnergy.lastCx >= 0) mzEnergyReset();   // さんぽエネルギーも 同じく はじめから（転がすブロックの外にも）
  if (!mazeOn() && (mzPurify.sx >= 0 || mzPurify.count)) mzPurifyReset();   // 浄化マスも 同じく はじめから
  if (!mazeOn() && (mzRescue.sx >= 0 || mzRescue.joined || mzRescue.doneAt)) mzRescueReset();   // 救助クエストも 同じく はじめから（転がすブロックの外にも）
  if (!mazeOn() && (mzCube.sx >= 0 || mzCube.got)) mzCubeReset();   // 回転キューブも 同じく はじめから（転がすブロックの外にも）
  if (!mazeOn() && (mzBrigade.sx >= 0 || mzBrigade.count)) mzBrigadeReset();   // おとも旅団も 同じく はじめから
  if (!mazeOn() && (mzTorch.sx >= 0 || mzTorch.held)) mzTorchReset();   // たいまつも 同じく はじめから（転がすブロックの外にも）
  if (!mazeOn() && mzTiles.size) mzTiles.clear();   // はまった タイルも 迷路を 出たら はじめから
  if (!mazeOn() && mzMini.seen.size) mzMini.seen.clear();   // 探索マップの しるしも 迷路を 出たら はじめから
  if (!mazeOn() && mzDino.sx >= 0) mzDinoReset();   // きょうりゅうの あしあとも 同じく はじめから（転がすブロックの外にも）   // どうぐクエストも 同じく はじめから（転がすブロックの外にも）
  waterWatch(tgt, dt);
  if (!cam || Math.hypot(tgt.x - cam.x, tgt.y - cam.y) > 40) cam = { ...tgt };
  else { const k = Math.min(1, dt * (G.demo && rollOn ? 14 : 6)); cam.x += (tgt.x - cam.x) * k; cam.y += (tgt.y - cam.y) * k; }
  const rolling = rollOn && G.demo && rp.x !== null && !driving;
  if (rolling) {   // 転がしているときは、お米の少し先を見る（進む向きが よく見えて、速さも感じられる）
    const k = Math.min(1, dt * 2.5);
    camLead.x += (Math.max(-1.1, Math.min(1.1, rp.vx * 0.2)) - camLead.x) * k; camLead.y += (Math.max(-1.1, Math.min(1.1, rp.vy * 0.2)) - camLead.y) * k;
    // サイクル207（Codex の 指摘 3回目）：寄せる 分は、それを 決めた ときの 見え方（マスの 大きさ・地図の 高さ）で しか 正しくない。「＋」で 大きく する・画面の 向き・
    // 下の 欄の 高さが かわると、お米が 地図の 上の 外へ 出た（マス 16 → 64px で 34px → −23px）。きまり：どの こまでも、お米は 見える 地図の ふちから DEMO_LEAD_PX より 内がわ。
    // そのため 寄せる 分（目当ても）を こまごとに いまの 見え方で おさえる（見え方が かわった その こまから 効く）
    const leadLim = (half, v) => { const m = Math.max(0, half - DEMO_LEAD_PX * dpr) / T; return Math.max(-m, Math.min(m, v)); }, leadW = w / 2, leadH = (h - cover * dpr) / 2;
    demoLead.tx = leadLim(leadW, demoLead.tx); demoLead.ty = leadLim(leadH, demoLead.ty);
    demoLead.x += (demoLead.tx - demoLead.x) * k; demoLead.y += (demoLead.ty - demoLead.y) * k;
    demoLead.x = leadLim(leadW, demoLead.x); demoLead.y = leadLim(leadH, demoLead.y);
    cam.x = rp.x + camLead.x + demoLead.x; cam.y = rp.y + camLead.y + demoLead.y;
  } else camLead.x = camLead.y = demoLead.x = demoLead.y = demoLead.tx = demoLead.ty = 0;
  const hp = rolling ? { x: rp.x, y: rp.y } : { x: cam.x, y: cam.y };   // お米のいる所（転がす：rp・ほかは 画面のまん中）
  if (rolling) { walkGlideStep(dt, walkGlideGap()); cam.x += walkGlide.x; cam.y += walkGlide.y; hp.x += walkGlide.x; hp.y += walkGlide.y; }   // 1歩（1マスの とび）を、絵の 上では 一定の 速さで すべらせる（上の walkGlide）
  else walkGlide.x = walkGlide.y = 0;
  if (TATE) { if (!rolling) { hp.x = tgt.x; hp.y = tgt.y; } cam.x = TATE.midX; if (rolling) cam.y -= Math.min(6, (h - cover * dpr) / T * 0.14); }   // 縦長の 町：カメラは 横へ 動かない。お米は 少し 下に（これから 行く 上が よく 見える）
  bigHero.x = hp.x; bigHero.y = hp.y;
  rpV.x = rolling ? walkGlide.x : 0; rpV.y = rolling ? walkGlide.y : 0;
  if (roll.last) { const ddx = hp.x - roll.last.x, ddy = hp.y - roll.last.y, d = Math.hypot(ddx, ddy); if (d < 3) roll.d += d; riceSpin(ddx, ddy, dt); }
  // 転がった道のりで 転がり方を もらう：画面の まん中（cam）では なく、行き先（tgt・転がす ときは rp）の 動きで 数える。ひとっとび（名所の「ここへ」など）の あと
  //   cam が なめらかに 追いつく ぶんまで 道のりに 入って いて、しかも こまが おそいと 入る 量が へった（25マス とぶと 25マス・CPU 4倍 おそいと 16マス。転がり方が かわる 時が 端末で ずれた）
  const kp = rolling ? hp : tgt;
  if (roll.lastK) { const d = Math.hypot(kp.x - roll.lastK.x, kp.y - roll.lastK.y); if (d < 3 && window.NISHIO_KOROSTYLE) window.NISHIO_KOROSTYLE.addDist(d); }
  roll.lastK = { x: kp.x, y: kp.y };
  roll.last = hp;
  roll.trail.push({ x: hp.x, y: hp.y, th: roll.ang }); if (roll.trail.length > 8) roll.trail.shift();   // のこりかげ用
  if (rolling && !rollLineT0) rollLineT0 = now;   // 光の点々の進み具合の起点（飾りだけ）
  { const RT = window.nishioRollTrail; if (RT && rolling) { if (!fpsMeter.slow) { rollPath.list = RT.push(rollPath.list, hp.x, hp.y, now); rollPath.list = RT.alive(rollPath.list, now); } if (RT.bloomPush && RT.bloomAlive) { rollBloom.list = RT.bloomPush(rollBloom.list, hp.x, hp.y, now); rollBloom.list = RT.bloomAlive(rollBloom.list, now); } } }   // 転がった道に跡を残す

  if (now - lastEnsure > 500) { lastEnsure = now; ensureVisible(w, h, T); snapDemoStart(); updateChests(); checkCar(); sightCheck(); updateCover(); loadTowns(); updateHere(); }

  const f = Math.floor(now / 450) % 2;
  ctx.imageSmoothingEnabled = false;
  const vh = h - Math.round(cover * dpr), cy = Math.round(vh / 2);   // 見えている所の高さと、そのまん中
  fieldCy = cy;
  const shk = roll.shake > 0 && !calmMotion ? Math.round(Math.sin(now / 18) * roll.shake * T * 0.12) : 0;   // かべに当たったときの ゆれ（動きを へらす 設定では ゆらさない）
  const ndg = riceNudgeAt(now);   // 重さ：当たった 向きへ 1回 ずしっと 寄る（riceThud）
  const ox = Math.round(w / 2 - cam.x * T) + shk + Math.round(ndg.x * T), oy = Math.round(cy - cam.y * T) + Math.round(ndg.y * T);
  const tx0 = Math.floor(-ox / T), ty0 = Math.floor(-oy / T), tx1 = Math.ceil((w - ox) / T), ty1 = Math.ceil((h - oy) / T);
  const V = view3d();   // 立体の 層（無ければ null＝これまでの 絵）
  let D3 = null;        // 地面に 貼る 絵の ペン
  const warp = (x, y, lift) => { const q = V && V.screen(x, y, lift); return q && q[2] < 1 && q[0] > -w && q[0] < 2 * w && q[1] > -h && q[1] < 2 * h ? [(q[0] - ox) / T, (q[1] - oy) / T] : [x, y]; };   // 立体の 画面の 場所を、これまでの 式（ox + x*T）で 同じ 所に なる マスに 直す
  const stand = V && ((x, y) => {   // 平らな 地図の 画面の 点 → 立体の 画面の 点
    const mx = (x - ox) / T, my = (y - oy) / T, q = V.screen(mx, my, 0.3);
    if (!q || q[2] > 1 || V.hidden(mx, my)) return [-9999, -9999];
    if (roll.last && my < roll.last.y + 0.3 && Math.abs(mx - roll.last.x) < 0.8 && my > roll.last.y - 1.7) return [-9999, -9999];   // お米の うしろ
    return [q[0], q[1]];
  });
  v3On = !!V; v3Stand = stand;
  if (V) {
    ctx0.clearRect(0, 0, w, h);
    V.begin({ cam, w, h, cy, ts: T, night: nightOn ? nightLevel() : 0, maze: mazeOn(), curveKey: mzCurveC.key + mzStyleC.size, rev: [groundRevision, seasonKey, DECO.m, DECO.s, !!DECO.img, !!DECO.idx, !!MT.facade, mzWallTheme()].join('/'),
      dent: mzSoft.dent > 0.01 && mazeOn() ? { x: mzSoft.x + mzSoft.ux * 1.2, y: mzSoft.y + mzSoft.uy * 1.2, dx: mzSoft.ux * mzSoft.dent, dy: mzSoft.uy * mzSoft.dent } : { x: 0, y: 0, dx: 0, dy: 0 } });
    const d = V.decalAt(cam), k = d.T / T;
    D3 = d.ctx; D3.setTransform(1, 0, 0, 1, 0, 0); D3.clearRect(0, 0, d.w * d.T, d.h * d.T); D3.imageSmoothingEnabled = false;
    D3.setTransform(k, 0, 0, k, -d.tx0 * d.T - ox * k, -d.ty0 * d.T - oy * k); ctx = D3;
  } else if (!drawGround(ox, oy, T, w, h, f, now)) {
    for (let ty = ty0; ty < ty1; ty++) for (let tx = tx0; tx < tx1; tx++) drawTile(tx, ty, ox + tx * T, oy + ty * T, T, f, now);
  }

  if (!V) drawWaterCorners(tx0, ty0, tx1, ty1, ox, oy, T, f);   // 角だけで接する水路をつなぐ
  if (!gbOn && !V) drawContours(tx0, ty0, tx1, ty1, ox, oy, T);   // 本当の高低差（国土地理院の標高）の等高線
  rpVOn();   // めいろの 絵は 絵の 上の お米の 位置で 描く
  if (mazeOn()) {
    drawMzFogTint(tx0, ty0, tx1, ty1, ox, oy, T);
    if (!rec && typeof window !== 'undefined' && window.nsgCityTrail && typeof cityEd === 'function' && cityEd()) window.nsgCityTrail.frame(ctx, ox, oy, T, MZ_K, tx0, ty0, tx1, ty1, rp.x, rp.y, (a, b) => mzType(a, b) === 1 || mzSpotCell(a, b));   // まちの 版（岡崎・安城・碧南）：前に 歩いた 道に うすい 色（nishio-go/city-trail.js。読みこんで いない 版・西尾では 何も しない）
    // 淡い 四角の 米つぶ（drawMzPebs）は 描かない（店主 2026-12-16「バツ印だとか何か四角い要素などは削除。優しい世界。ドット絵の優しい世界にマップを修正」）。食べた 印（eaten）は 霧・ぜんぶ通った で 使うので のこす
    drawMzTiles(tx0, ty0, tx1, ty1, ox, oy, T, now);
    drawMzTerritory(tx0, ty0, tx1, ty1, ox, oy, T);
    drawMzTrail(tx0, ty0, tx1, ty1, ox, oy, T, now);
    drawMaze(tx0, ty0, tx1, ty1, ox, oy, T);
    drawRollPath(ox, oy, T, now);
    drawRollBloom(ox, oy, T, now);
    drawRollLine(ox, oy, T, now);
    drawMzGates(tx0, ty0, tx1, ty1, ox, oy, T, now);
    drawMzHalf(ox, oy, T, now);
    drawMzPads(tx0, ty0, tx1, ty1, ox, oy, T, now);
    drawMzGrains(tx0, ty0, tx1, ty1, ox, oy, T, now);
    mzHelp.dead = 0;   // 行き止まりの ✕（drawMzDeadEnds）は 出さない（店主 2026-12-16「バツ印だとか何か四角い要素などは削除。優しい世界。ドット絵の優しい世界にマップを修正」）
    drawMzHint(ox, oy, T, now);
    drawMzDots(tx0, ty0, tx1, ty1, ox, oy, T, now);
    drawMzCrows(ox, oy, T, now);
    drawMzCritters(tx0, ty0, tx1, ty1, ox, oy, T, now);
    drawMzYasashi(tx0, ty0, tx1, ty1, ox, oy, T, now);   // ぽよん花・かくれ星・まるい きらきら（店主 2026-12-16）
    drawMzFogVeil(tx0, ty0, tx1, ty1, ox, oy, T, now);
    drawMzSightRing(ox, oy, T, now);
  }
  if (mazeOn() && !rec) window.nsgAdventure?.draw(ctx, ox, oy, T, MZ_K, mzOn, rp.x, rp.y, nakama.n ? {} : critterSprites, calmMotion, now);
  rpVOff();
  if (!mazeOn()) drawRollPath(ox, oy, T, now); if (!mazeOn()) drawRollBloom(ox, oy, T, now); if (!mazeOn()) drawRollLine(ox, oy, T, now);   // コロコロの跡（迷路のときは迷路ブロックの中で壁の後・小物ともやの前に描く。スポット・主人公より下）
  updateTraffic(dt, now, tx0, ty0, tx1, ty1);   // 町を走る電車・車・船
  drawTraffic(ox, oy, T, w, h);
  if (V) ctx = ctx0;
  // 主要な建物（同じ場所にスポットがあるときはスポットを優先）
  const spots = G.spots;
  const pois = visiblePois(tx0, ty0, tx1, ty1), labelBoxes = [];
  const localMap = mazeOn() && !rec && window.nsgLocalMap;
  // 実在の店の名前札：主人公の近くの 3枚まで（運営者の声「西尾らしさ」2026-11-03）。めいろ中は出さない。モジュールが無ければ 札なし //c17
  const SM = window.nishioShopMap, tagged = new Map(); //c17
  if (SM && !mazeOn()) { //c17
    const mt = G.me ? toTile(G.me.lat, G.me.lng) : { x: cam.x, y: cam.y }; //c17
    const picked = SM.pickLabels(pois, { me: mt, goalName: G.guide && G.guide.name, limit: 3 }); //c17 c31
    const levels = SM.layoutLevels ? SM.layoutLevels(picked) : []; //c17 c31
    picked.forEach((p, i) => tagged.set(p, levels[i] || 0)); //c17 c31
  } //c17
  for (const p of pois) {
    const gid = giantPoiOf(p), giant = gid ? giantImg(gid) : null;   // 街の主な建物は特大の絵（読めるまではいつもの絵）
    if (localMap && !giant) continue;   // 通常の店の絵は地名にまとめる。個別の大きな絵と当たりは残す。
    const img = (giant || spotSprites[p[2]] || spotSprites.shop)[0], size = dotSize(img, T), sx = Math.round(ox + p[0] * T - size / 2), sy = Math.round(oy + p[1] * T - size * (giant ? 0.72 : 0.7));
    if (V) { const b = V.sprite('p' + p[0] + ',' + p[1], img, p[0], p[1], size / T, { foot: giant ? 0.28 : 0.3, deep: giant ? 6 : 3 }); if (b && giant) poiHits.push([b[0], b[1], b[2], p, giant[0]]); continue; }
    ctx.drawImage(img, sx, sy, size, size);
    if (giant) { poiHits.push([sx, sy, size, p, giant[0]]); depthArt.push([img, sx, sy, size, sy + size * 0.72, false]); }   // タップは絵のある所（透明でない点）で決める
    if (tagged.has(p)) { //c17 c31
      const box = poiTag(sx + size / 2, sy - tagged.get(p) * Math.round(20 * dpr), dpr, SM.shortName ? SM.shortName(p[3]) : p[3]); //c17 c31
      if (box) labelBoxes.push(box); //c17 c31
    } //c17 c31
  }
  const me = G.me;
  let nearest = null, nearestD = Infinity;
  const heroGiant = mazeOn() ? null : pickHeroGiant(spots, bigHero.x, bigHero.y);
  heroGiantId = heroGiant ? heroGiant.id : null;
  for (const s of spots) {
    const p = toTile(s.lat, s.lng);
    const near = ox + p.x * T > -T * 4 && ox + p.x * T < w + T * 4 && oy + p.y * T > -T * 2 && oy + p.y * T < h + T * 5;   // 画面に入るかもしれない名所だけ、特大の絵を読む
    const giant = near ? (s === heroGiant ? giantOf(s) : bigOf(s)) : null;
    const spr = giant || spriteOf(s);
    const size = bigSpotSize(s, spr, T, giant);
    let sx = ox + p.x * T - size / 2, sy = oy + p.y * T - size * (giant ? 0.72 : 0.5);   // 特大の絵は、地面が名所の場所にくるように上へずらす
    let b3 = null;
    if (V) {   // 立体の 層に 立てて、画面での 四角に おきかえる（タップ・札・しるしは 下の 式の まま）
      b3 = (near || (Math.abs(p.x - cam.x) < 30 && Math.abs(p.y - cam.y) < 40)) && V.sprite('s' + s.id, spr[0], p.x, p.y, size / T, { foot: giant ? 0.28 : 0.5, deep: giant ? 7 : 3 });
      if (b3) { sx = b3[0] + (b3[2] - size) / 2; sy = b3[1] + (b3[2] - size) / 2; } else sx = w + 1;
    }
    const cool = G.cooldownLeft(s) > 0;
    if (me && !cool) { const d = G.dist(me, s); if (d < nearestD) { nearest = s; nearestD = d; } }
    if (!rec && (sx > w || sy > h || sx + size < 0 || sy + size < 0) && typeof window !== 'undefined' && window.nsgCitySpots && typeof window.nsgCitySpots.spot === 'function' && typeof cityEd === 'function' && cityEd()) window.nsgCitySpots.spot(ctx, s.id, sx, sy, size, T, dpr, giant ? 1 : 0, w, h);   // まちの 版：名所の 絵が 画面の 外でも、よこの かざりが 見えて いる 間は 描く（nishio-go/city-spots.js。西尾では 何も しない）
    if (sx > w || sy > h || sx + size < 0 || sy + size < 0) continue;
    if (s.shop) {   // 自店は 地図の目印：絵の下に 金色の 輪（ループ4サイクル111・点滅はやめて 目印だけ残す） //c17
      const rr = size * 0.62, rx = sx + size / 2, ry = sy + size * 0.6, lw = Math.max(2, Math.round(dpr * 2)); //c17
      ctx.lineWidth = lw + Math.max(2, Math.round(dpr * 2)); ctx.strokeStyle = 'rgba(150,110,40,.45)'; ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2); ctx.stroke(); //c17
      ctx.lineWidth = lw; ctx.strokeStyle = 'rgba(255,213,79,.9)'; ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2); ctx.stroke(); //c17
    } //c17
    if (s.shop) gbPause++;
    if (V) ctx.globalAlpha = 0;   // 平らな 絵は 見せない（立体の 層に ある）
    if (giant) drawGiantWash(sx, sy, size);   // 特大絵の足元に水彩のにじみ（絵の下地）
    ctx.drawImage(spr[0], Math.round(sx), Math.round(sy), size, size);   // 訪れたあとも、目印は元の色のまま
    if (V) ctx.globalAlpha = 1;
    if (s.shop) gbPause--;
    if (giant) { giantHits.push([sx, sy, size, s, giant[0]]); depthArt.push([spr[0], Math.round(sx), Math.round(sy), size, sy + size * 0.72, !!s.shop]); }   // タップは、描いた順の逆（手前の絵から）に調べる
    if (b3 && giant) giantHits[giantHits.length - 1].splice(0, 3, b3[0], b3[1], b3[2]);   // 立体の とき：遠近で かわった 大きさの まま タップを 調べる
    if (collectedOf(s, G.state && G.state.visits)) { if (giant) collectedMarks.push([sx, sy, size, dpr]); else drawCollectedMark(sx, sy, size, dpr, !s.shop); }
    if (!rec && typeof window !== 'undefined' && window.nsgCitySpots && typeof window.nsgCitySpots.spot === 'function' && typeof cityEd === 'function' && cityEd()) window.nsgCitySpots.spot(ctx, s.id, sx, sy, size, T, dpr, giant ? 1 : 0, w, h);   // まちの 版（岡崎・安城・碧南）：行った 回数の 小さな かざり・着いた ときの 1.2秒の 動き（nishio-go/city-spots.js。読みこんで いない 版・西尾では 何も しない）
    if (s.featured && !cool && f) {   // 注目スポットはきらきら
      ctx.fillStyle = '#fff59d';
      const u = Math.min(size, 3 * T) / 16, kx = sx + size * 13 / 16, ky = sy + size / 16;   // 大きさは いつもの絵（3マス）まで。特大の絵の大きさに合わせると 1マスより大きな 十字になっていた
      ctx.fillRect(Math.round(kx), Math.round(ky), Math.ceil(u), Math.ceil(u * 3));
      ctx.fillRect(Math.round(kx - u), Math.round(ky + u), Math.ceil(u * 3), Math.ceil(u));
    }
    if (s.shop && window.nishioShomai) {   // 店先に翔米：ドット絵のまま拡大して、タップでもお店が開く
      const m = shomaiArt(), q = m && window.nishioShomai.place(sx, sy, size);
      if (q) {
        const sm = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = false;
        ctx.drawImage(m, Math.round(q.x), Math.round(q.y), Math.round(q.w), Math.round(q.h));
        ctx.imageSmoothingEnabled = sm;
        shopHits.push([q.x, q.y, q.x + q.w, q.y + q.h, s]);
      }
    }
    if (s.shop && giant) drawShopSeimai(sx, sy, size);   // 自店の特大絵の足元に精米の小道具（絵だけ）
    if (s.shop && giant) drawRiceJourney(sx, sy, size);   // 米の流れ（稲→もみ→玄米→白米・副産物）の水彩風の絵（絵だけ）
    if (s.shop) { const t = drawShopTag(sx + size / 2, sy, dpr, s); shopHits.push([Math.min(t[0], sx), t[1], Math.max(t[2], sx + size), sy + size, s]); }
  }
  // 西尾の人たち（まだ話していない人の上には吹き出し）。呼びとめた人は、歩いてくる途中の位置に（歩く間は足を速く動かす）
  const sp = sightTick(now);
  for (const n of G.npcs || []) {
    const t = sp && sight.n === n ? sp : npcTile(n); let sx = Math.round(ox + t.x * T), sy = Math.round(oy + t.y * T - T * 0.25);
    if (sx > w || sy > h || sx + T < 0 || sy + T < 0) continue;
    const nImg = (npcSprites[n.look] || npcSprites.man)[sp && sp.walking && sight.n === n ? Math.floor(now / 120) % 2 : f];
    if (V) { const b = V.sprite('n' + n.id, nImg, t.x + 0.5, t.y + 0.75, 1.25, { deep: 3 }); if (b) { sx = Math.round(b[0]); sy = Math.round(b[1]); } }
    else ctx.drawImage(nImg, sx, sy, T, T);
    const em = npcEmotes.get(n.id), age = em ? performance.now() - em.t : 1e9;
    if (age < 1600) emoteAt(sx, sy, T, em.k, age);   // 気持ちの吹き出し
    else if (em) npcEmotes.delete(n.id);
    else if (!G.npcMet(n.id)) {   // 💬（白い吹き出し）
      const u = Math.max(1, Math.round(T / 16)), bx = sx + Math.round(T * 0.55), by = sy - Math.round(T * 0.45) - (f ? u : 0);
      ctx.fillStyle = '#000'; ctx.fillRect(bx - u, by - u, 9 * u, 6 * u);
      ctx.fillStyle = '#fff'; ctx.fillRect(bx, by, 7 * u, 4 * u); ctx.fillRect(bx + u, by + 4 * u, 2 * u, 2 * u);
      ctx.fillStyle = '#000'; ctx.fillRect(bx + u, by + 2 * u, u, u); ctx.fillRect(bx + 3 * u, by + 2 * u, u, u); ctx.fillRect(bx + 5 * u, by + 2 * u, u, u);
    }
  }
  // 出会った生きもの（3秒。ぴょこぴょこ動く）
  if (critterS.show) {
    const c = critterS.show, age = now - c.t;
    if (age > 3000) critterS.show = null;
    else {
      const hop = Math.floor(age / 250) % 2 ? Math.round(T / 16) : 0;
      if (V) V.sprite('critter', critterSprites[c.id], c.x + 0.5, c.y + 0.75, 1, { deep: 3, lift: hop / T });
      else ctx.drawImage(critterSprites[c.id], Math.round(ox + c.x * T), Math.round(oy + c.y * T) - hop, T, T);
      dirty = true;
    }
  }
  if (V) v3Pos = stand;   // 小さな 生きものは 立てる
  suzumeStep(now, ox, oy, T, w, h, dpr);   // 田んぼや 草地の すずめ
  nekoStep(now, ox, oy, T, w, h, dpr);   // 道ばたで ひるねする ねこ
  mushiStep(now, ox, oy, T, w, h, dpr);   // 季節の 小さな 虫（赤とんぼ・ちょうちょ）
  kaeruStep(now, ox, oy, T, w, h, dpr);   // 田んぼの あぜの カエル
  nakamaStep(now, ox, oy, T, w, h, dpr);   // 農作物も ころころ（いちご・なす・大豆）
  if (V) ctx = D3;
  hamonStep(now, ox, oy, T, w, h, dpr);   // 水べの さざなみ
  if (V) ctx = ctx0;
  sentakuStep(now, ox, oy, T, w, h, dpr);   // 物干しの せんたくもの
  donguriStep(now, ox, oy, T, w, h, dpr);   // どんぐりも ころころ
  deaiStep(now, ox, oy, T);   // 水べで 出会う 西尾の 生きもの（deai.js）
  koboreStep(now, ox, oy, T, dpr);   // 転がりながら こぼす 西尾の 名物（kobore.js）
  v3Pos = null;
  // 先回りしたライバル
  const rt = rivalTile();
  if (rt && rt.ok) {
    const sx = Math.round(ox + rt.x * T), sy = Math.round(oy + rt.y * T - T * 0.25);
    if (V) V.sprite('rival', rivalSprites[f], rt.x + 0.5, rt.y + 0.75, 1.25, { deep: 3 });
    else if (sx < w && sy < h && sx + T > 0 && sy + T > 0) ctx.drawImage(rivalSprites[f], sx, sy, T, T);
  }
  // 道ばたのたからばこ（開けたものは出さない）。ぴょんと跳ねて目立たせる
  for (const c of G.liveChests()) {
    const p = toTile(c.lat, c.lng), hop = f ? Math.round(T / 8) : 0, sh = c.at ? T * 0.9 : 0;   // スポットに置いたものは右上にずらす
    const sx = Math.round(ox + p.x * T - T / 2 + sh), sy = Math.round(oy + p.y * T - T / 2 - sh) - hop;
    if (sx > w || sy > h || sx + T < 0 || sy + T < 0) continue;
    if (V) { V.sprite('c' + c.lat + ',' + c.lng, spotSprites.treasure[0], p.x + sh / T, p.y + 0.4, 1.1, { deep: 4, lift: hop / T }); continue; }
    ctx.drawImage(spotSprites.treasure[0], sx, sy, T, T);
  }
  // 目標スポットのチェックイン範囲（点線の円）
  const target = G.selected || nearest;
  if (V) ctx = D3;
  if (target) {
    const p = toTile(target.lat, target.lng), r = G.reachOf(target) / TILE_M * T;
    const cxp = ox + p.x * T, cyp = oy + p.y * T, dot = Math.max(2, Math.round(T / 8));
    ctx.fillStyle = target.featured ? '#ffd54f' : '#ffffff';
    const n = Math.max(16, Math.round(2 * Math.PI * r / (dot * 1.6)));   // 点を詰めて円に見えるように
    for (let i = 0; i < n; i++) { if ((i + f) % 3 === 0) continue; const a = i / n * Math.PI * 2; ctx.fillRect(Math.round(cxp + Math.cos(a) * r), Math.round(cyp + Math.sin(a) * r), dot, dot); }
  }
  // タップした行き先の印（点滅する四角）
  if (tapS.goal && f) {
    ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = Math.max(2, Math.round(T / 8));
    ctx.strokeRect(Math.round(ox + (tapS.goal[0] + 0.15) * T), Math.round(oy + (tapS.goal[1] + 0.15) * T), Math.round(T * 0.7), Math.round(T * 0.7));
  }
  if (V) { ctx = ctx0; V.hero(null); }
  const hq = V && roll.last ? V.screen(roll.last.x, roll.last.y, 0) : null, hox = hq ? hq[0] - roll.last.x * T : ox, hoy = hq ? hq[1] - T * 0.28 - roll.last.y * T : oy;   // お米の まわりの 絵の 原点
  // 主人公（車に乗っているときは車）
  if (driving) ctx.drawImage(carSprites[facing], Math.round(w / 2 - T / 2), Math.round(cy - T / 2), T, T);
  else if ((me || G.demo) && riceSprites.ready) {   // お米（影をつけて、転がった道のりで回す）
    const img = riceSprites.right[0], sz0 = dotSize(img, T), sz = sz0 * RICE_BIG, u = sz / 32;   // サイクル94：顔が読める大きさに（sz0＝拡大前。接地は sz0 で出して足もとを 動かさない）
    let hx = hox + roll.last.x * T, hcy = hoy + roll.last.y * T;   // お米の画面での位置（転がしているときは 少し まん中から ずれる）
    if (KP.wobble && roll.v > 0.5) hx += Math.sin(roll.d * 2.4) * KP.wobble * T * Math.min(1, roll.v / 2);   // くねくね
    if (KP.shake && roll.v > 0.5) { hx += Math.round((Math.random() - 0.5) * u * 1.6 * KP.shake); hcy += Math.round((Math.random() - 0.5) * u * 1.2 * KP.shake); }   // ぶるぶる
    heroScr = { x: hx - w / 2 - shk, y: hcy - cy };
    const A = 10 * u, B = 13.5 * u, th = roll.ang;   // つぶの よこ・たての半分（絵の点で）。寝ころぶほど まん中が下がる
    const low = Math.sqrt((A * Math.sin(th)) ** 2 + (B * riceTall(roll.pitch) * Math.cos(th)) ** 2), ground = hcy + T * 0.4 - sz0 / 2 + 13.5 * sz0 / 32 + (V && roll.d3 || 0), hop = roll.h * T, mid = ground - low - hop;
    for (const p of roll.dust) {   // 土ぼこり（うしろに ふわっと。地面の色。葉っぱ・しぶきは はねて落ちる）
      const a = 1 - p.t / 0.45, r = Math.max(1, Math.round(T * (p.bit ? 0.07 : 0.12) * p.s * (1 + (p.bit ? 0 : p.t * 2))));
      const up = p.bit ? (p.t * 2.2 - p.t * p.t * 9) * T : p.t * T * 0.4;
      ctx.fillStyle = `rgba(${p.c || '235,228,205'},${((p.bit ? 0.9 : 0.55) * a).toFixed(2)})`;
      ctx.fillRect(Math.round(hox + (p.x + (p.vx || 0) * p.t) * T - r), Math.round(hoy + p.y * T + T * 0.3 - r - up), r * 2, r * 2);
    }
    if (!V) {   // 影：つぶの いまの はば（寝ころぶと広い）に合わせた、まるい点の だ円。とぶと小さく
      const wv = Math.sqrt((A * Math.cos(th)) ** 2 + (B * Math.sin(th)) ** 2), shw = wv * 1.8 / (1 + roll.h * 3), q = Math.max(1, Math.round(u)), sy0 = Math.round(hcy + T * 0.3);
      const RSs = window.nishioRollSync, st = RSs && RSs.shadowStretch ? RSs.shadowStretch(roll.v) : 1, tl = roll.trail, tp = tl[tl.length - 1], tq = tl[tl.length - 3], rot = st > 1.02 && tp && tq && Math.hypot(tp.x - tq.x, tp.y - tq.y) > 0.01 ? Math.atan2(tp.y - tq.y, tp.x - tq.x) : 0;   // 速いほど 進む 向きへ 影が のびる（のびが ほぼ無い 低速では 接地の 影のまま＝向きが 跳ねない）
      ctx.fillStyle = 'rgba(0,0,0,.28)';   // 外の 影は 前と 同じ こさ（ほかの 確かめが この 色で 影を 見つける）。重さは まん中の こい 接地の 影で 出す（下）
      if (gbOn && !worldMode) {   // ゲームボーイの4色は 点の だ円の まま
        ctx.fillRect(Math.round(hx - shw * st * 0.36), sy0 - q, Math.round(shw * st * 0.72), q);
        ctx.fillRect(Math.round(hx - shw * st / 2), sy0, Math.round(shw * st), 2 * q);
        ctx.fillRect(Math.round(hx - shw * st * 0.36), sy0 + 2 * q, Math.round(shw * st * 0.72), q);
      } else {
        ctx.beginPath(); ctx.ellipse(hx, hcy + T * 0.3 + u, (shw / 2) * st, (2 * u) / Math.sqrt(st), rot, 0, Math.PI * 2); ctx.fill();
        if (roll.h < 0.3) { ctx.fillStyle = `rgba(0,0,0,${(0.3 * (1 - roll.h / 0.3)).toFixed(3)})`; ctx.beginPath(); ctx.ellipse(hx, hcy + T * 0.3 + u, shw * 0.28, 1.2 * u, rot, 0, Math.PI * 2); ctx.fill(); }   // 接地の 影：つぶの 真下が いちばん こい（とぶと うすく）
      }   // お米と いっしょに なめらかに（点より 細かく 動く。整数に 丸めると 影だけ カクッと 動いた）
      kageDraw(hx, hcy + T * 0.3 + u, shw, u, now, roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2);   // じっと すると 名物の 影が のびる（kage.js）
    }
    const sq = roll.sq;
    let sx = roll.sqx ? 1 - sq : 1 + sq, sy = roll.sqx ? 1 + sq * 0.6 : 1 - sq;   // ぺたっと つぶれて ぷるんと もどる
    let br = 0;   // 息の ふくらみ（札が よける お米の はんいには 入れない。はんいが こまごとに ゆれると、ぎりぎりに よけた 札が お米に かかった）
    if (roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2 && !calmMotion) { br = riceBreath(now); sy *= 1 + br; sx *= 1 - br * 0.5; }
    if ((roll.prevIdle || 0) > 12 && roll.idle < roll.prevIdle && !calmMotion) roll.wakeT = now;   // ねむって いた お米が おきた
    roll.prevIdle = roll.idle;
    { const ws = riceWake(now - (roll.wakeT || -1e9)); if (ws) { sy *= 1 + ws; sx *= 1 - ws * 0.5; } }
    let tp = 0;   // サイクル231b：タップの のび（箱には 入れない。息 br と 同じ）
    if (!calmMotion && typeof tapRing === 'object' && tapRing.t0 && tapRing.still) { tp = riceTapPre(Math.max(0, now - tapRing.t0)); if (tp) { sy *= 1 + tp; sx *= 1 - tp * 0.5; } }   // サイクル231：さわった 次の こまから 小さく のびる   // おきたら「のびー」と 0.6秒 たてに のびる（赤ちゃんの ような かわいさ）   // 止まっている 間は すう すう 息を する（赤ちゃんの ような かわいさ。足もとは 地面の まま）
    { const mc = gochisoMunch(now); if (mc) { sy *= 1 - mc; sx *= 1 + mc * 0.5; } }   // 名物食を もぐもぐ（gochiso.js）
    const tr = roll.trail, t0 = tr[tr.length - 3], t1 = tr[tr.length - 1];
    if (roll.h > 0) { const st = Math.min(0.12, Math.abs(roll.hv) * 0.035); sy *= 1 + st; sx *= 1 - st * 0.5; }   // とんでいる：たてに のびる
    else if (t0 && t1 && roll.v > 3.5) {   // 速いと、進む向きに 少し のびる（サイクル68：のんびり転がる＝最高速近くだけ ごく わずか）
      const st = Math.min(0.05 * (KP.stretch || 1), (roll.v - 3.5) * 0.025 * (KP.stretch || 1)), horiz = Math.abs(t1.x - t0.x) >= Math.abs(t1.y - t0.y);
      if (horiz) { sx *= 1 + st; sy *= 1 - st * 0.5; } else { sy *= 1 + st; sx *= 1 - st * 0.5; }
    }
    if (roll.h <= 0 && t0 && t1 && roll.v > ROLL_DYN.stV) {   // ダイナミックな 転がり：進む 向きへ ぐっと のびる（上の ごく わずかな のびに 足す）
      const st = Math.min(ROLL_DYN.stMax, (roll.v - ROLL_DYN.stV) * ROLL_DYN.stK) * (KP.stretch || 1), horiz = Math.abs(t1.x - t0.x) >= Math.abs(t1.y - t0.y);
      if (horiz) { sx *= 1 + st; sy *= 1 - st * 0.5; } else { sy *= 1 + st; sx *= 1 - st * 0.5; }
      roll.dynSt = st;
    } else roll.dynSt = 0;
    if (!calmMotion && roll.bend > 0.001 && roll.h <= 0) {
      sx *= 1 + roll.bend;
      sy /= 1 + roll.bend;
    }
    const kbLift = roll.h <= 0 ? rollKotoLift(roll.kb || 0, roll.kbA || 0) * T : 0;   // コトンの はずみ（絵 だけ。箱 roll.box は 動かさない）
    const by = (sy !== 1 ? ground - low * sy - hop : mid) - kbLift;
    roll.by = by;   // テスト用（お米の まん中の 高さ。息で かわる）
    const mood = roll.drawn = riceMood(now), asleep = riceAsleep();
    const sqB = roll.sqVis ? (roll.sqx ? 1 + sq * 0.6 : 1 - sq) : 1;   // 動きだしの つぶれ（ricePhysStart）も 箱には 入れない
    const sy0 = sy / ((1 + br) * (1 + tp) * sqB), byB = sy0 !== 1 ? ground - low * sy0 - hop : mid;   // サイクル231b：タップの のびで 箱（名所の 絵の 置き場所・町名の 札）が 動かない ように
    roll.tapUp = 2 * low * (sy - sy / (1 + tp));   // テスト用：タップの のびで お米の 上が 上がった 量（canvas の 点。下は 地面の まま なので、まん中の 2倍）
    roll.box = [hx - 13 * u, byB - 15 * u, hx + 13 * u, byB + 9 * u];   // お米の 描く はんい（町名の 札が よける。テスト用にも）
    drawKoroTrail(hox, hoy, T, u);   // 転がり方の かざり（お米の うしろ）
    if (!fpsMeter.slow && riceBall.cv && (KP.ghost && roll.v > 0.8)) {   // のこりかげ：選んだ 転がり方（ロケットなど）だけ、うしろに うすい お米が2つ
      for (const [k, al] of [[6, 0.14], [3, 0.26]]) {
        const p = roll.trail[roll.trail.length - 1 - k];
        if (!p) continue;
        ctx.globalAlpha = al; riceLowQ = true;
        try { drawRiceBall(hox + p.x * T, by + (hoy + p.y * T - hcy), u, p.th % (Math.PI * 2), sx, sy, roll.spin, ctx, gbOn && !worldMode, null, 0, 0, '', roll.pitch); }
        finally { ctx.globalAlpha = 1; riceLowQ = false; }   // とちゅうで 止まっても、本体の お米まで あらく 描かない
      }
    }
    tsutsumiStep(hx, by, u, now);   // 吉良の 田んぼで じっと すると 黄金堤を 築く（tsutsumi.js）
    chochinyoruStep(hx, by, u, now);   // 夜の 一色の 町なかで じっと すると 提灯の あかり（大提灯・提灯の れつ。chochinyoru.js。いっしきさんぽ・めぐりに 先んじる）
    isshikiStep(hx, by, u, now);   // 一色の 町なかで じっと すると 港町の ひとこま（えびせん焼き・うなぎ・養鰻・さかな広場。isshiki.js）
    shimatabiStep(hx, by, u, now);   // 佐久島で じっと すると 島の ひとこま（アート・黒壁・高速船。shimatabi.js）
    yuamiStep(hx, by, u, now);   // 吉良で じっと すると 温泉・ビーチに つかる（yuami.js）
    horidashiStep(hx, by, u, now);   // 一色・幡豆の 海べで じっと すると 砂を ほって 貝を ほり当てる（horidashi.js）
    hazusanpoStep(hx, by, u, now);   // 幡豆の 町なかで じっと すると 山と 花の ひとこま（三ヶ根山・スカイライン・カーネーション・あじさい・ひまわり。hazusanpo.js）
    tomboloStep(hx, by, u, now);   // トンボロ干潟の そばで じっと すると 干潟の ひとこま（満ち引き・海の道・干潟の 生きもの。tombolo.js。ほりだし・はずさんぽに 先んじる）
    jokamachiStep(hx, by, u, now);   // 西尾城の あとの そばで じっと すると 城下町の ひとこま（丑寅櫓・鍮石門・祇園祭など。jokamachi.js。ちゃせきに 先んじる）
    mangekyoStep(hx, by, u, now);   // 三河工芸ガラス美術館の そばで じっと すると ガラス工芸の ひとこま（美術館・巨大万華鏡・のぞく。mangekyo.js。ちゃせきに 先んじる）
    chatsumiStep(hx, by, u, now);   // 稲荷山茶園公園の そばで じっと すると 茶畑の ひとこま（茶摘み・てん茶・川霧。chatsumi.js。ちゃせきに 先んじる）
    kawabeStep(hx, by, u, now);   // 川・池・用水の そばで じっと すると 水べの ひとこま（矢作川・メダカ・アカザ・ミサゴ・ニホンイシガメ。kawabe.js。ちゃせきに 先んじる）
    chasetsuStep(hx, by, u, now);   // 西尾地区で じっと すると 石臼で ひいて 抹茶を 点てる（chasetsu.js）
    nedokoStep(hx, by, u, now, asleep);   // ねむって いる あいだ、名物の ねどこを お米の 下に しく（nedoko.js）
    let kg = null; roll.poseUp = 0; if (!rec && typeof window !== 'undefined' && window.nsgCityKaori && typeof window.nsgCityKaori.hero === 'function' && typeof cityEd === 'function' && cityEd()) { try { kg = window.nsgCityKaori.hero(ctx, hx, by, ground - hop, u, dpr, now, roll.kind === 'stop' && roll.h <= 0 && roll.v < 0.2, roll.idle, asleep, calmMotion, fpsMeter.slow || (gbOn && !worldMode), roll.last.x, roll.last.y, tapRing.t0, mzRt.path, fpsMeter.n, depthArt, hcy + T * 0.3); if (typeof kg === 'number' && kg === kg) roll.poseUp = kg; else kg = null; } catch (e) { kg = null; } }   // まちの 版（岡崎・安城・碧南）：かおりちゃんの しぐさ（nishio-go/city-kaori.js。体の 上下・かたむき・のび だけ。顔は 変えない。箱 roll.box は 動かさない。頭の 上が 上がった 量は roll.poseUp に 入れる（タップの のび roll.tapUp とは 別。riceTapUp が 2つを 足して 返す）。速さを はかった こま の 数・手前の 絵の 表 も わたす（おそい 端末か 分かる まで 始めない・絵の うしろ では 体を 動かさない）。読みこんで いない 版・西尾では 何も しない）
    if (riceBall.cv) {
      if (V) roll.d3 = (roll.d3 || 0) + 13 * u - by + V.hero({ rb: riceBall, x: roll.last.x + (hx - hox) / T - roll.last.x, y: roll.last.y, th, spin: roll.spin, pitch: roll.pitch, sx, sy, hop: (hop + kbLift) / T, v: roll.v, mood, a: A / T, b: B / T });
      else drawRiceBall(hx, by, u, th % (Math.PI * 2), sx, sy, roll.spin, ctx, gbOn && !worldMode, mood, roll.look, roll.dirt, roll.dirtCol, roll.pitch);   // 光を当てなおして 丸く。表情つき・きょろきょろ
      drawSendArrow(hx, by, T, u);   // お米の まん中から
      growStep(hx, by, u, now);   // 転がるほど 頭の上の 芽が 育つ（サイクル150）
      if (roll.wetT > 0) {   // ぽちゃん のあと：頭の左上に 水の しずく
        const q = Math.max(1, Math.round(u)), dx0 = hx - 11 * u, dy0 = by - 12 * u + (1.4 - roll.wetT) * 3 * u, crisp = !!rec || (gbOn && !worldMode), sm = ctx.imageSmoothingEnabled;
        ctx.globalAlpha = Math.min(1, roll.wetT * 2); ctx.imageSmoothingEnabled = !crisp;   // しずくも 1枚の 絵に して 点より 細かい 位置で なめらかに すべらせる（ゲームボーイの4色・記録係は 整数の 位置）
        ctx.drawImage(dropSprite(q), crisp ? Math.round(dx0) - q : dx0 - q, crisp ? Math.round(dy0) - q : dy0 - q); drop.at = [dx0, dy0]; drop.n++;
        ctx.globalAlpha = 1; ctx.imageSmoothingEnabled = sm;
      }
      drawNimotsu(hx, by, u, now, asleep);
      yumeStep(hx, by, u, now, asleep);   // ねむって いる あいだの ゆめ（yume.js）   // 名所で のせた 持ち物（nimotsu.js）
      gochisoStep(hx, by, u, now);   // 止まって 名物食を 食べる（gochiso.js）
      otedamaStep(hx, by, u, now);   // とびはねて 名物を ほうって キャッチ（otedama.js）
      kasaStep(hx, by, u, now);   // 雨の 日は 名物の かさを さす（kasa.js）
      kiriStep(hx, by, u, now);   // あさの 川・池の そばでは 川霧が たちこめる（kiri.js）
      meguriStep(hx, by, u, now);   // 夜は 名物が お米の まわりを めぐる（meguri.js）
      tsunStep(hx, by, u, now);   // お米を つんつんすると 名物が 飛び出す（tsun.js）
      nazoStep(hx, by, u, now);   // 止まって じっと すると 西尾の なぞなぞ（答えの 札を タップ。nazonazo.js）
      youkosoStep(hx, by, u, now);   // 地区の 境を こえると 名物の 旗が 立つ（youkoso.js）
      shirushiStep(hx, by, u, now, asleep);   // 入った 地区の 旗が お米の よこに のこる（shirushi.js）
      monosashiStep(hx, by, u, now, asleep);   // 転がった 道のりを 黄金堤の 長さ（180m）で はかる（monosashi.js）
      okaeriStep(hx, by, u, now, asleep);   // しばらくぶりに もどると 名物と いっしょに むかえる（okaeri.js）
      furusatoStep(hx, by, u, now, asleep);   // 西尾市の 外では 西尾の 方角を 名物の 矢じるしで しめす（furusato.js）
      drawBfly(hx, by, u, now, asleep);   // ねむって いる お米の 頭に ちょうちょが ひらひら（文字の ない 小さな かわいさ）
      if (asleep) {   // すやすや：頭の右上に z が ふわふわ のぼる
        const crisp = !!rec || (gbOn && !worldMode), sm = ctx.imageSmoothingEnabled;   // ゲームボーイの4色・Godot の 記録係は 点の まま 整数の 位置に
        ctx.imageSmoothingEnabled = !crisp;
        for (let k = 0; k < 2; k++) {   // 5×5 の Z を 1枚の 絵に して、点より 細かい 位置で なめらかに のぼらせる（1点ずつ カクカク のぼって いた）
          const t = ((now / 1600) + k / 2) % 1, zx = hx + 9 * u + t * 6 * u + k * 3 * u, zy = by - 14 * u - t * 10 * u, q = Math.max(1, Math.round(u * (k ? 0.8 : 1.1)));
          ctx.globalAlpha = 1 - t; ctx.drawImage(zzzSprite(q), crisp ? Math.round(zx) : zx, crisp ? Math.round(zy) : zy); zzz.at = [zx, zy];
        }
        ctx.globalAlpha = 1; ctx.imageSmoothingEnabled = sm; zzz.n++;
      }
    } else {   // 丸く描く用意が できるまでは、絵を回す
      roll.flat++;
      const cs = Math.cos(roll.spin);
      ctx.save(); ctx.translate(Math.round(hx), Math.round(by));
      ctx.scale((cs < 0 ? -sx : sx) * Math.max(0.18, Math.abs(cs)), (Math.cos(roll.pitch) < 0 ? -sy : sy) * riceTall(roll.pitch)); ctx.rotate(th % (Math.PI * 2));
      ctx.drawImage(cs < 0 && roll.back ? roll.back : img, -Math.round(sz / 2), -Math.round(sz / 2), sz, sz);
      ctx.restore();
    }
    if (kg !== null) { try { window.nsgCityKaori.heroEnd(ctx); } catch (e) { /* 絵は つづく */ } }   // しぐさの 動かし を もどす（お米と 持ち物を かいた すぐ あと）
    if (riceBall.cv && !rec) occludeRice(hx, by, hcy + T * 0.3, u, () => drawRiceBall(hx, by, u, th % (Math.PI * 2), sx, sy, roll.spin, ctx, gbOn && !worldMode, mood, roll.look, roll.dirt, roll.dirtCol, roll.pitch));
  } else if (me || G.demo) ctx.drawImage(heroSprites[facing][f], Math.round(w / 2 - T / 2), Math.round(cy - T * 0.75), T, T);
  for (const [mx, my, msize, mdpr] of collectedMarks) drawCollectedMark(mx, my, msize, mdpr, false);   // 特大絵の印（輪なし）：奥行きの描きなおしで隠れない
  if (!rec) drawNight(w, h, ox, oy, T, cy, pois, now);   // 夜のさんぽ：明かりのまわりだけ見える
  if (!rec) drawMorning(w, h);   // 朝の ひかり
  if (!rec && typeof window !== 'undefined' && window.nsgCitySky && typeof cityEd === 'function' && cityEd()) window.nsgCitySky.frame(ctx, w, h, dpr, now, calmMotion, fpsMeter.slow);   // まちの 版（岡崎・安城・碧南）：夕方の うすい 色と 季節の つぶ（nishio-go/city-sky.js。読みこんで いない 版・西尾では 何も しない）
  {   // 看板は人や建物の上に出す（主人公には重ねない）
    // 町名の札（青地に白い字。電柱の町名表示のように）・駅名標（白地に黒い字と青い線）・お店の看板（その店らしい色に白い字）
    // 重ならないように、町名 → 駅 → 大きなお店 → ほかのお店 の順に場所を取る
    const fs = Math.round(10 * dpr), pad = Math.round(3 * dpr), bw = Math.max(1, Math.round(dpr));
    labelBoxes.push([w / 2 + heroScr.x - T, cy + heroScr.y - T * 1.6, w / 2 + heroScr.x + T, cy + heroScr.y + T * 0.8]);   // 主人公のところ
    ctx.font = `${fs}px "DotGothic16", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const board = (X, Y, text, bg, fg, line) => {
      const tw = ctx.measureText(text).width, bx = Math.round(X - tw / 2 - pad), by = Math.round(Y), bwid = Math.round(tw + pad * 2), bh = fs + pad * 2;
      const box = [bx - 1, by - 1, bx + bwid + 1, by + bh + 1];
      if (box[2] < 0 || box[0] > w || box[1] > h || box[3] < 0 || labelBoxes.some(b => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) return;
      labelBoxes.push(box);
      ctx.fillStyle = '#000'; ctx.fillRect(bx - bw, by - bw, bwid + bw * 2, bh + bw * 2);
      ctx.fillStyle = bg; ctx.fillRect(bx, by, bwid, bh);
      if (line) { ctx.fillStyle = line; ctx.fillRect(bx, by + bh - Math.round(3 * dpr), bwid, Math.round(3 * dpr)); }
      ctx.fillStyle = fg; ctx.fillText(text, X, by + bh / 2 - (line ? dpr : 0));
    };
    const short = (t, n) => (t.length > n ? t.slice(0, n - 1) + '…' : t);
    const hm = (me || G.demo) && !driving ? heightAt(cam.x, cam.y) : null;   // いまいる所の標高と坂（お米の右上に小さく）
    if (hm !== null) {
      const sl = slopeAt(cam.x, cam.y), pct = Math.round(sl.g * 100);
      const arrow = pct < 2 ? '' : ' ' + '→↘↓↙←↖↑↗'[((Math.round(Math.atan2(sl.y, sl.x) / (Math.PI / 4)) % 8) + 8) % 8] + pct + '%';
      // まちの 版（安城・碧南・岡崎）：「⛰21m」は 絵文字の 無い 字の 形では「△21m」に なり、行き先 までの 距離と まぎれた（2026-12-12 店主の 通し遊び「△21m の 意味が 分からない」）。
      // 何の 数か 字で 書く（標高・坂）。西尾は 今まで どおり
      const cityEd = typeof window !== 'undefined' && typeof CITY_EDS !== 'undefined' && CITY_EDS.has(window.NSG_EDITION && window.NSG_EDITION.id);
      const hTxt = `${hm < 10 ? hm.toFixed(1) : Math.round(hm)}m`;
      const hLabel = cityEd ? `標高${hTxt}${arrow ? ' 坂' + arrow.slice(1) : ''}` : `⛰${hTxt}${arrow}`;
      // まちの 版の 札は 字が 長い ので、まん中 では なく 左の はしを お米の 箱の すぐ 右に 合わせる（まん中 合わせ だと スマホで お米の 箱に かかり、札が 出なかった）。幅は 字の 数から 多めに 見つもる
      const hHalf = cityEd && typeof fs === 'number' ? Array.from(hLabel).reduce((a, c) => a + (c.charCodeAt(0) < 128 ? 0.5 : 1), 0) * fs / 2 + pad + 3 : 0;
      board(Math.round(w / 2 + heroScr.x + (cityEd ? T + hHalf : T * 1.9)), Math.round(cy + heroScr.y - T * 1.5), hLabel, '#fffbe8', '#5a3a18');
    }
    if (!SIMPLE()) for (const x0 of towns) {
      const q = TATE && TATE.fake(x0[0], x0[1]), x = q ? [q[0], q[1], x0[2]] : x0;   // 縦長の 町に 無い 町名は 本物の 場所の まま＝画面の 外
      if (x[0] < tx0 - 4 || x[0] > tx1 + 4 || x[1] < ty0 - 2 || x[1] > ty1 + 2) continue;
      board(Math.round(ox + x[0] * T), Math.round(oy + x[1] * T), short(x[2], 10), '#1b4fa0', '#fff');
    }
    if (localMap) {
      const {guide,reachOf} = G, hand = mzArtDemoShown();
      localMap.draw(ctx, {points:V ? pois.map(p => { const q = warp(p[0], p[1]); return [q[0], q[1], p[2], p[3]]; }) : pois, spots, guide, toTile:V ? (la, ln) => { const p = toTile(la, ln), q = warp(p.x, p.y); return { x: q[0], y: q[1] }; } : toTile, w, h:vh, T, ox, oy, dpr, hero:hp, meters:TILE_M, reach:guide && reachOf ? reachOf(guide)/TILE_M : 5,
        avoid:labelBoxes.concat(hand ? [hand] : [], cardAreas()), path:V && mzRt.path ? mzRt.path.slice(0, 40).map(q => warp((q[0] + 0.5) * MZ_K, (q[1] + 0.5) * MZ_K).map(v => v / MZ_K - 0.5)) : mzRt.path, cell:MZ_K});
    } else if (!SIMPLE()) for (const sp of spots) {
      if ((sp.kind || sp.cat) !== 'station') continue;
      const q = toTile(sp.lat, sp.lng);
      if (q.x < tx0 - 4 || q.x > tx1 + 4 || q.y < ty0 - 2 || q.y > ty1 + 2) continue;
      board(Math.round(ox + q.x * T), Math.round(oy + q.y * T + T * 0.7), short(sp.name.replace(/^名鉄\s*/, ''), 12), '#fff', '#111', '#1b4fa0');
    }
    if (!localMap && !SIMPLE()) for (const p of pois.filter(q => MAJOR_SIGN.has(q[2])).concat(pois.filter(q => !MAJOR_SIGN.has(q[2])))) {   // 大きなお店から場所を取る
      if (!p[3]) continue;
      board(Math.round(ox + p[0] * T), Math.round(oy + p[1] * T + T * 0.35), short(p[3], 12), signColor(p[2], p[3]), '#fff');
    }
  }
  drawWeather(now, w, h, dpr, !!rec);   // Godot で描くときは、暗さだけ。雨と雪は Godot のつぶで
  // 町が変わったら、まん中に町名を大きく出す（いまいる町名は、左上の こよみ の札に出す）
  // 町名の 帯は 描かない（運営者の声 2026-11-03「文字が多すぎる」）。町の 検出と 時間ぎれだけ 残す
  if (here.banner && (now - here.bannerAt) / 1000 > 2.8) { here.banner = ''; here.box = null; here.waited = 0; here.lastT = 0; }

  // 主人公の頭の上に浮かぶ文字（ポイントなど）
  // めいろの「🏁 ゴール！」が 出ている 間は 待って、消えてから 浮かべる（ゴールの 時間・★の 行と 重なって どちらも 読めなかった。自分で 遊んで 分かった）
  //   待っている 文字が いくつか あれば、消えた あとに 来た 順に 1つずつ（1.3秒ずつ）。同じ 所に いっしょに 出すと 重なって 読めない
  //   つづく「🏁 つぎの ゴール」の 札（3秒）の 間も 待つ（自分で 遊んで 分かった：ゴールの あと 待っていた「おしい！…」が 札の「めいろで 2.0km」に 重なった）
  if (mazeOn() && !rec) window.nsgMazePuzzle?.draw(ctx, ox, oy, T, MZ_K, V ? (x, y) => { const q = mzOn(x, y); return warp(q[0], q[1], 0.5); } : mzOn, dpr);
  if (mazeOn()) drawRiceSay(w, cy, T, now, dpr);   // お米の 吹き出し（めいろの 中だけ）
  floatDrawn.length = 0;
  // 獲得の帯が消えてから、待っている発見の文字を順番に出す。
  const floatHold = !!(mzBanner.t0 || mzNextOn() ||
    (floaters.length && typeof window !== 'undefined' && window.nsgMazePuzzle?.noticeActive?.()));
  if (floatHold) { floaters.forEach((fl, k) => { fl.at = now + k * 1300; }); floatQEnd = floaters.length ? now + floaters.length * 1300 : 0; if (floaters.length) floatLast = now + (floaters.length - 1) * 1300; }   // 1つ 1.2秒で 消える。すこし あけて 次を（ちょうど 1.2秒だと 消える こまと 出る こまが 重なる）
  let floatWait = -1;   // よける 所が なくて 待っている 文字の 番号
  // 上に 出て いる 知らせ（DOM）の わく（キャンバスの 画素）。浮かぶ 文字は 知らせの うしろに かくれるので よける（自分で 遊んで 分かった：320×568 で 4行の「🌙 夜のさんぽ…」が「おしい！ ベストまで…」の 1行目を かくした）
  let floatToast = null;
  if (floaters.length) {
    const te = document.getElementById('toast');
    if (te && te.classList.contains('show')) { const r = te.getBoundingClientRect(), c = cv.getBoundingClientRect(), k = c.width ? cv.width / c.width : 1; if (r.width && r.height) floatToast = [(r.left - c.left) * k, (r.top - c.top) * k, (r.right - c.left) * k, (r.bottom - c.top) * k]; }
  }
  for (let i = floaters.length - 1; i >= 0; i--) {
    const fl = floaters[i];
    if (floatHold) continue;
    const age = (now - fl.at) / 1000;
    if (age < 0) continue;   // 順番を 待っている
    if (age > 1.2) { floaters.splice(i, 1); continue; }
    floatDrawn.push(fl.t);
    ctx.globalAlpha = Math.min(1, (1.2 - age) * 2);
    // 大きく 太い 字で（運営者の声「プレイ画面に小さい文字が多くて…大きい文字シンプルに」2026-10-27：11点 → 16点）。画面の はばに 入らなければ 小さく
    let fz = Math.round(FLOAT_PX * dpr);
    ctx.font = `bold ${fz}px "DotGothic16", monospace`;
    const fw = ctx.measureText(fl.t).width;
    if (fw > w * 0.94) { fz = Math.max(Math.round(11 * dpr), Math.floor(fz * w * 0.94 / fw)); ctx.font = `bold ${fz}px "DotGothic16", monospace`; }
    ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(3, Math.round(fz / 4)); ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.fillStyle = '#ffe27a';
    floatPx = Math.max(floatPx, fz / dpr);
    // 地図ではカードを取ると頭にかぶりものが付く。文字をよけるときも同じ上端を使う。
    const rice = mazeOn() && roll.box;
    const hat = rice && window.nishioGotouchiCards?.henshinBox?.(rice, (roll.tapUp || 0) + (roll.poseUp || 0));
    const floatFoot = rice ? (hat ? hat[1] : rice[1]) - 6 * dpr : cy - T * 1.15;
    const fy0 = Math.round(Math.min(cy - T * 1.15, floatFoot) - age * T * 0.7);   // お米の 頭より 上から（右よこの コンボの 数と 重ならない）
    // めいろの 縁の 矢印と 道のりの 札（前の こまの 場所。あとから 描く）に かかる ときは よける（自分で 遊んで 分かった：「おしい！ ベストまで…」が 西の ゴールの「2.4km」に 重なった）
    // まず 横へ。1行では はばが 足りない ときは 2行に 分けて 横へ。それでも だめなら 矢印の 下（お米に かかる ときは 上。上は 時計や ボタンに かかりやすい）
    const A = mazeOn() && mzMap.arrow, m = 6 * dpr, lh = Math.round(fz * 1.1);
    const wid = ls => Math.max(...ls.map(s => ctx.measureText(s).width));
    const box = (ls, x, y) => { const bw = wid(ls); return [x - bw / 2, y - lh * (ls.length - 1) - fz, x + bw / 2, y]; };
    const hit = b => b[0] < A[2] + m && b[2] > A[0] - m && b[1] < A[3] + m && b[3] > A[1] - m;
    let ls = [fl.t], fx = w / 2, fy = fy0;
    floatShift = [0, 0];
    if (A && (fl.dodge || hit(box(ls, fx, fy)))) {   // いちど よけた 文字は 消えるまで 同じ よけ方で（浮いて 矢印を こえた とたんに 戻すと とんで 見える）
      const sps = [];
      for (let n = fl.t.indexOf(' '); n > 0; n = fl.t.indexOf(' ', n + 1)) sps.push(n);   // slice と 同じ 数え方で（絵文字つきの 文字でも 1文字 けずらない。Codex の 指摘）
      const k = sps.sort((a, b) => Math.abs(a - fl.t.length / 2) - Math.abs(b - fl.t.length / 2))[0];   // まん中に ちかい すきまで 2行に
      const tries = [[fl.t]].concat(k ? [[fl.t.slice(0, k), fl.t.slice(k + 1)]] : []);
      const sideX = l => { const bw = wid(l); return (A[0] + A[2]) / 2 < w / 2 ? Math.min(w - m - bw / 2, A[2] + m + 1 + bw / 2) : Math.max(m + bw / 2, A[0] - m - 1 - bw / 2); };   // 矢印と 反対の がわへ（画面の はしまで。+1 は 小数の 誤差で ぎりぎり かかる 判定に ならない ように）
      const top = mzClockFoot(dpr, now) + m, huds = mzHudRects(now);   // 上の 時計の 札（かかし・ばねの のこりの 札も）と ボタンにも かけない（Codex の 指摘）
      const foot = rice ? floatFoot : Math.round(cy - T * 1.15);   // お米の 頭より 下へは 下げない
      const under = l => top + lh * (l.length - 1) + fz;   // 浮いて いっても 時計の 札の 下で 止める（Codex の 指摘）
      const place = d => d === 'side0' || d === 'side1' ? tries[+d[4]] && { ls: tries[+d[4]], fx: sideX(tries[+d[4]]), fy: Math.max(fy0, under(tries[+d[4]])) }
        : d === 'down' ? { ls: [fl.t], fx: w / 2, fy: Math.max(fy0, A[3] + m + fz) } : d === 'up' ? { ls: [fl.t], fx: w / 2, fy: Math.max(under([fl.t]), Math.min(fy0, A[1] - m)) } : null;   // 上へ 浮いて いく ので、矢印の 下（上）で 止めて おけば つながって 見える
      const safe = (d, c) => { if (!c) return false; const b = box(c.ls, c.fx, c.fy); return !hit(b) && b[0] >= 0 && b[2] <= w && b[1] >= top && (d === 'up' ? c.fy <= A[1] - m : d !== 'down' || c.fy <= foot) && !huds.some(r => b[0] < r[2] && b[2] > r[0] && b[1] < r[3] && b[3] > r[1]); };
      let q = fl.dodge && place(fl.dodge);
      if (q && !safe(fl.dodge, q)) q = null;   // 持っている よけ方も こまごとに 確かめ、画面の はばが かわった などで かかる ときは 選びなおす（Codex の 指摘）
      if (!q) {
        fl.dodge = ['side0', 'side1', 'down', 'up'].find(d => safe(d, place(d))) || '';
        q = fl.dodge && place(fl.dodge);
      }
      if (!q) {   // よける 所が ない：重ねて 描かずに 待つ（4秒 たっても なければ 出さない）
        floatDrawn.pop(); ctx.globalAlpha = 1;
        if (!fl.w0) fl.w0 = now;
        if (now - fl.w0 > 4000) { floaters.splice(i, 1); if (floatWait > i) floatWait--; }
        else floatWait = i;
        continue;
      }
      ({ ls, fx, fy } = q);
      floatShift = [fx - w / 2, fy - fy0];
    }
    if (floatToast) {   // 知らせに かかる ときは 知らせの すぐ 下へ（お米の 頭より 下に なる・縁の 矢印に かかる ときは 知らせが 消えるまで 待つ）
      const b = box(ls, fx, fy), Q = floatToast;
      if (b[0] < Q[2] + m && b[2] > Q[0] - m && b[1] < Q[3] + m && b[3] > Q[1] - m) {
        const ny = Math.round(Q[3] + m + lh * (ls.length - 1) + fz), foot = rice ? floatFoot : Math.round(cy - T * 1.15);
        if (ny <= foot && !(A && hit(box(ls, fx, ny)))) { fy = Math.max(fy, ny); floatShift = [fx - w / 2, fy - fy0]; }
        else {
          floatDrawn.pop(); ctx.globalAlpha = 1;
          if (!fl.w0) fl.w0 = now;
          if (now - fl.w0 > 6000) { floaters.splice(i, 1); if (floatWait > i) floatWait--; }   // 知らせは 4秒ほどで 消える。6秒 待っても だめなら 出さない
          else floatWait = i;
          continue;
        }
      }
    }
    const under = ctx; ctx = floatOver(ls.length, fy, lh, fz) || under;   // カードの 上の 層へ
    try {
    ls.forEach((s, n) => { const y = fy - lh * (ls.length - 1 - n); ctx.strokeText(s, fx, y); ctx.fillText(s, fx, y); });
    } finally { ctx = under; }
    ctx.globalAlpha = 1;
  }
  if (floatWait >= 0) {   // 待っている 文字は 出はじめの まま、あとの 文字は その うしろへ（いっしょに 出ると 重なる）
    floaters.forEach((f, k) => { if (k >= floatWait) f.at = Math.max(f.at, now + (k - floatWait) * FLOAT_GAP); });
    floatLast = Math.max(floatLast, floaters[floaters.length - 1].at);
  }

  // 画面の外にある行き先（みちしるべ。なければ一番近いスポット）への矢印。行き先が画面の中なら、その上で ▼ がはねる
  const gt = G.guide, aim = gt || nearest;
  let gox = ox, goy = oy;   // 行き先の 印の 原点（立体の ときは 行き先が 見える 所に あわせる）
  if (V && gt) { const p = toTile(gt.lat, gt.lng), q = warp(p.x, p.y); gox = ox + (q[0] - p.x) * T; goy = oy + (q[1] - p.y) * T; }
  if (gt) {
    const p = toTile(gt.lat, gt.lng), ex = gox + p.x * T, ey = goy + p.y * T;
    if (ex >= 0 && ey >= 0 && ex <= w && ey <= vh) {
      const by = Math.round(ey - T * 1.3 - (f ? T * 0.15 : 0));
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.moveTo(ex - T * 0.38, by - T * 0.3); ctx.lineTo(ex + T * 0.38, by - T * 0.3); ctx.lineTo(ex, by + T * 0.2); ctx.fill();
      ctx.fillStyle = '#7ee0ff'; ctx.beginPath(); ctx.moveTo(ex - T * 0.26, by - T * 0.22); ctx.lineTo(ex + T * 0.26, by - T * 0.22); ctx.lineTo(ex, by + T * 0.08); ctx.fill();
    }
  }
  drawTapRing(now);   // サイクル229：さわった 所の 輪
  if (mzFx.length || mzBanner.t0) drawMzFx(w, cy, Math.max(T, Math.round(16 * dpr)), now, Math.round(16 * dpr));
  if (mazeOn() && gt && (mzNext.want || mzNext.t0)) drawMzNext(w, cy, Math.round(16 * dpr), now);   // 文字は 画面の 大きさで（地図を 大きく しても 画面から はみ出さない）
  if (typeof cityEd === 'function' && cityEd() && mazeOn()) drawCityDetour(ox, oy, T, w, vh, dpr);   // まちの 版：道すじの そばの まだの 名所に 小さな 札（寄り道。nishio-go/city-guide.js）。西尾では 描かない
  if (mazeOn() && gt) { drawMzGoal(gt, gox, goy, T, w, vh, cy, dpr, now); drawMzClock(w, dpr, now); mzToastDodge(now); }   // 文字の 常時表示は しない（サイクル25）：各種の 文章札（drawMz…Tag・drawMzCacheHint）は 未使用の まま 残す。めいろの ゴール（🏁 と 光る わ。画面の 外なら 縁に 大きな 矢印と 道のり）
  else if (gt || (aim && !G.selected)) {   // 行き先はいつも指す（ほかのスポットの範囲にいても）
    const p = toTile(aim.lat, aim.lng);
    const ex = ox + p.x * T, ey = oy + p.y * T;
    if (ex < 0 || ey < 0 || ex > w || ey > vh) {   // 見えている所（パネルの上）の外なら、その縁に矢印
      const a = Math.atan2(ey - cy, ex - w / 2), m = T * 0.8;
      const ax = Math.min(w - m, Math.max(m, w / 2 + Math.cos(a) * w)), ay = Math.min(vh - m, Math.max(m, cy + Math.sin(a) * vh));
      const px = Math.min(Math.abs((w / 2 - m) / Math.cos(a)), Math.abs((vh / 2 - m) / Math.sin(a)));
      const qx = w / 2 + Math.cos(a) * px, qy = cy + Math.sin(a) * px;
      ctx.save(); ctx.translate(isFinite(qx) ? qx : ax, isFinite(qy) ? qy : ay); ctx.rotate(a);
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.moveTo(T * 0.45, 0); ctx.lineTo(-T * 0.3, -T * 0.35); ctx.lineTo(-T * 0.3, T * 0.35); ctx.fill();
      ctx.fillStyle = gt ? '#7ee0ff' : '#ffd54f'; ctx.beginPath(); ctx.moveTo(T * 0.32, 0); ctx.lineTo(-T * 0.2, -T * 0.24); ctx.lineTo(-T * 0.2, T * 0.24); ctx.fill();
      ctx.restore();
    }
  }

  // 読み込み状況
  const c0 = camTile(), st = chunkState(Math.floor(c0.x / CHUNK), Math.floor(c0.y / CHUNK));
  const msg = st === 'out' ? 'ここは にしおしの そとだ。' : st === 'fail' ? 'ちずを よみこめなかった。\nここを おすと もういちど よむよ。'
    : st === 'ok' ? '' : 'ちずを よみこんでいます…';
  $('pxMsg').hidden = !msg;
  if (msg) $('pxMsg').textContent = msg;
  $('pxMsg').onclick = st === 'fail' ? chunksAgain : null;
  $('pxMsg').style.pointerEvents = st === 'fail' ? 'auto' : '';
  if (rec) { rec.end(); rec = null; ctx = ctx0; }
  if (V) V.end(); else if (v3) v3.off();
  v3On = false;
  dirty = false;
  // サイクル210：はじめての 手本は 道すじが できたら すぐ。開いて すぐ 傾けて 転がりだしたら、次の 見回りを 待たずに 消す（tapDemo の 注）。
  // こまの さいご（この こまの 絵の 当たり shopHits・giantHits・poiHits を 作り直した あと）で 見る。こまの はじめで 見ると 当たりが からで、
  // 特大の 名所の 絵・当店の 札の 上を 安全と 見て 手本を 置いた（外の 読み手の 指摘 PR #1136）
  if (mazeOn() && tapDemo.fresh) {   // mazeOn：遊びの 地図で 転がして いる（車・せかいちず では ない）
    if (!tapDemoFresh()) { if (tapDemo.el && !tapDemo.el.hidden && !tapDemo.world) tapDemoHide(); }
    else if (!tapDemo.n && mzRt.path && now - tapDemo.fastT >= DEMO_FAST_MS) { tapDemo.fastT = now; tapDemoTick(); }
  }
}

// 大きな道の「縁のマス」（外側が道でなく、内側の隣も大きな道）が、(dx,dy) の向きに続く長さ（自分を含む。前後2マスまで）
function hEdgeRun(tx, ty, dx, dy, road) {
  const ox = dy, oy = dx;   // 縁の外側の向き（横に続く縁なら上、縦に続く縁なら左）
  const edge = (x, y) => codeAt(x, y) === C.H && !road(codeAt(x - ox, y - oy)) && codeAt(x + ox, y + oy) === C.H;
  let n = 1;
  for (const s of [1, -1]) for (let k = 1; k <= 2 && edge(tx + dx * k * s, ty + dy * k * s); k++) n++;
  return n;
}

// 画面に見えている区画の建物。注目スポットや同じ名前のスポットのすぐ近くの建物は出さない
let poiCache = { key: '', list: [] };
function visiblePois(tx0, ty0, tx1, ty1) {
  const key = [Math.floor(tx0 / 8), Math.floor(ty0 / 8), Math.floor(tx1 / 8), Math.floor(ty1 / 8), G.spots.length, chunks.size, landmarks.length].join(',');
  if (poiCache.key === key) return poiCache.list;
  tx0 = Math.floor(tx0 / 8) * 8; ty0 = Math.floor(ty0 / 8) * 8;   // 覚えておく間（8マスの区切りが同じ間）に見えうる所ぜんぶ
  tx1 = Math.floor(tx1 / 8) * 8 + 7; ty1 = Math.floor(ty1 / 8) * 8 + 7;
  const list = [];   // 下は3マス先まで（特大の絵は4マスで、点より2.88マス上まではみ出すので、画面の下から近づくときに急に出ないように）
  for (let cy = Math.floor((ty0 - 2) / CHUNK); cy <= Math.floor((ty1 + 3) / CHUNK); cy++)
    for (let cx = Math.floor((tx0 - 2) / CHUNK); cx <= Math.floor((tx1 + 2) / CHUNK); cx++) {
      const c = chunks.get(cx + '_' + cy);
      for (const p of (c && c.pois) || []) {
        if (p[0] < tx0 - 2 || p[0] > tx1 + 2 || p[1] < ty0 - 2 || p[1] > ty1 + 3) continue;
        const clash = G.spots.some(s => { const q = toTile(s.lat, s.lng), d = Math.hypot(q.x - p[0], q.y - p[1]); return d < (s.featured ? 4 : 2) || (d < 25 && p[3] && s.name.includes(p[3])); });
        if (!clash) list.push(p);
      }
    }
  // 街並みの目印（同じ名前の建物がもう出ていれば出さない）
  for (const p of landmarks) {
    if (p[0] < tx0 - 2 || p[0] > tx1 + 2 || p[1] < ty0 - 2 || p[1] > ty1 + 2) continue;
    if (list.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 3 && (q[3] === p[3] || q[2] === p[2] || (q[2] === 'shop' && p[2] === 'super')))) continue;
    const clash = G.spots.some(s => { const q = toTile(s.lat, s.lng), d = Math.hypot(q.x - p[0], q.y - p[1]); return d < (s.featured ? 4 : 2) || (d < 25 && s.name.includes(p[3])); });
    if (!clash) list.push(p);
  }
  poiCache = { key, list };
  return list;
}
function poiHtml(p) {
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  return `<div class="popup"><h4>${esc(p[3] || POI_LABEL[p[2]].replace(/^\S+ /, ''))}</h4><p><span class="tag">${esc(POI_LABEL[p[2]])}</span></p><p>主要な建物です（チェックインはできません）。</p></div>`;
}

// 地区ガイド（areas.json の分析：特徴・名物・人口・豆知識と、その地区の名所のめぐり具合）
function areaHtml(a) {
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const p = G.areaProgress(a.id), num = v => (Number.isFinite(v) ? v.toLocaleString() : null);
  const facts = [num(a.population) && `人口 ${num(a.population)}人${a.populationAsOf ? `（${esc(a.populationAsOf)}）` : ''}`, num(a.areaKm2) && `面積 約${num(a.areaKm2)}km²`].filter(Boolean);
  const src = (a.sources || []).filter(u => /^https?:\/\//.test(u)).slice(0, 4);
  const srcHtml = src.length ? `<p class="src">出典：${src.map((u, i) => `<a href="${esc(u)}" target="_blank" rel="noopener">${i + 1}</a>`).join(' ')}</p>` : '';
  if (SIMPLE()) {   // 文字を少なく（ふだん）：名物の大きな絵（Blender で作った絵）、名物の札、めぐった名所のドット絵（まだの所は灰色）。くわしい話はタップで
    const art = G.areaArt ? G.areaArt(a.id) : '', pct = p.total ? Math.round(p.done / p.total * 100) : 0;
    const thumb = s => { try { const c = spriteOf(s)[0]; return c ? c.toDataURL() : ''; } catch (e) { return ''; } };
    return `<div class="popup area-card pic"><div class="pop-head">${art ? `<img class="pop-art" src="${art}" alt="" width="64" height="64"/>` : ''}<h4>${esc(a.name)}</h4></div>
    ${a.catch ? `<p class="catch">${esc(a.catch)}</p>` : ''}
    ${(a.specialties || []).length ? `<p class="chips">${a.specialties.map(x => `<span>${esc(String(x).replace(/（.*?）/g, ''))}</span>`).join('')}</p>` : ''}
    <p class="area-prog">${ICO('flag', '', 'めぐった名所')}<span class="bar"><i style="width:${pct}%"></i></span><b>${p.done}/${p.total}</b></p>
    <ul class="area-thumbs">${p.list.map(s => { const u = thumb(s); return `<li class="${G.state.visits[s.id] ? 'got' : ''}" title="${esc(s.name)}">${u ? `<img src="${u}" alt="${esc(s.name)}" width="32" height="32"/>` : esc(s.name.slice(0, 1))}</li>`; }).join('')}</ul>
    ${a.summary || a.trivia || facts.length ? `<details><summary>${ICO('book', '', '')} くわしく</summary>${a.summary ? `<p>${esc(a.summary)}</p>` : ''}${facts.length ? `<p>${facts.join('／')}</p>` : ''}${a.trivia ? `<p>${esc(a.trivia)}</p>` : ''}</details>` : ''}
    ${srcHtml}</div>`;
  }
  return `<div class="popup area-card"><h4>${esc(a.icon || '')} ${esc(a.name)}${a.kana ? `<small>（${esc(a.kana)}）</small>` : ''}</h4>
    ${a.catch ? `<p class="catch">${esc(a.catch)}</p>` : ''}
    ${a.summary ? `<p>${esc(a.summary)}</p>` : ''}
    ${(a.specialties || []).length ? `<p><span class="tag">名物</span> ${a.specialties.map(esc).join('・')}</p>` : ''}
    ${facts.length ? `<p><span class="tag">データ</span> ${facts.join('／')}</p>` : ''}
    ${a.trivia ? `<p>💡 ${esc(a.trivia)}</p>` : ''}
    <p><span class="tag">めぐった名所</span> ${p.done}/${p.total}</p>
    <ul class="area-spots">${p.list.map(s => `<li>${G.state.visits[s.id] ? '✓' : '・'} ${esc(s.name)}</li>`).join('')}</ul>
    ${srcHtml}</div>`;
}

/* ---------- せかいちずの表示 ---------- */
let worldMode = false, wcam = null, wscale = 2, wcamOnMe = false;   // wcamOnMe：まだ現在地が分からないうちに開いた（分かったら主人公へ寄せる）
const WSIZES = [2, 3, 4, 6, 10, 16, 24];   // 1マスの大きさ（CSSピクセル）。6以下は色のブロック、10以上はドット絵タイル
// 地図データに地名がないときの予備と、海の名前
const AREA_LABELS = [['西尾', 34.872, 137.058, 4], ['一色', 34.802, 137.028, 3], ['吉良', 34.818, 137.078, 3], ['幡豆', 34.800, 137.138, 3], ['佐久島', 34.733, 137.040, 3],
  ['岡崎', 34.955, 137.165, 4], ['安城', 34.959, 137.081, 4], ['碧南', 34.885, 136.993, 4], ['幸田', 34.865, 137.166, 3], ['蒲郡', 34.826, 137.219, 4], ['高浜', 34.928, 136.989, 3]];
const SEA_LABELS = [['三河湾', 34.752, 137.105, 4]];
const wT = dpr => Math.round(WSIZES[wscale] * dpr);
function worldCamStart() {
  const me = G.me;
  wcamOnMe = !me;
  if (me && G.inPlay(me.lat, me.lng)) return llToW(me.lat, me.lng);
  return llToW(34.825, 137.07);   // 西尾市のまんなかあたり
}
// 角だけで接する水のマス（1マス幅の ななめの用水路など）は、マスを描いたあとで その角を まん中に ななめの水路を重ねてつなぐ（kawakado.png）。
// どの角も、左下のマスの右上・右下のマスの左上として1回だけ調べる。岸は、あいだの陸のマスに砂浜があれば浜（浅瀬）、町なかがあれば護岸、なければ土手
function drawRollPath(ox, oy, T, now) {
  const RT = window.nishioRollTrail;
  if (!RT || fpsMeter.slow || !rollPath.list.length) return;
  const last = rollPath.list[rollPath.list.length - 1];
  // 転がった土地の地区色（de Blob）。分からない・失敗のときは従来のクリーム色
  const CREAM = '255,246,220';
  const rgbAt = (x, y) => {
    try {
      if (!RT.colorFor) return CREAM;
      const id = landAreaOf(Math.floor(x), Math.floor(y));
      return (id && RT.colorFor(id)) || CREAM;
    } catch (e) { return CREAM; }
  };
  if (RT.segments) {   // 点を補間したつながった柔らかい帯（相手の区間ごとに1回で描き継ぎ目の重なりを避ける。古い端ほど薄い）
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = T * 0.20;
    let g = null, sum = 0, cnt = 0, wsum = 0, w0 = 0, rgb = CREAM, prev = null, force = true;
    const flush = () => { if (cnt && sum > 0) { ctx.lineWidth = T * 0.20 * (wsum / cnt); ctx.strokeStyle = 'rgba(' + rgb + ',' + (sum / cnt).toFixed(3) + ')'; ctx.stroke(); } };
    const rawSegs = RT.segments(rollPath.list, now);
    let segs = RT.dedupe ? RT.dedupe(rawSegs) : rawSegs;   // 同じ場所を再び転がっても1回だけ塗る（マリオペイント）
    if (RT.dedupeSplit) segs = RT.dedupeSplit(segs);   // 重なった部分だけ落とし、はみ出した端は残す（パワーウォッシュシミュレーター。先に切り分けてから近傍の重なりを落とす＝Codex指摘・サイクル47）
    if (RT.dedupeNear) segs = RT.dedupeNear(segs);   // 端点がずれた部分的な重なりも1回だけ（ハウスフリッパー）
    let ribbonUsed = false;
    const bases = segs.map(s => rgbAt((s.x1 + s.x2) / 2, (s.y1 + s.y2) / 2));   // 小セグメントごとに地区色を調べる
    const smooth = RT.smoothColors ? RT.smoothColors(bases) : null;   // 境の前後3つに広げて4段階で溶け合わせる（Journey）
    if (smooth) { for (let si = 1; si < segs.length; si++) { if (segs[si].g !== segs[si - 1].g) { smooth[si - 1] = bases[si - 1]; smooth[si] = bases[si]; if (si + 1 < segs.length && segs[si + 1].g === segs[si].g) smooth[si + 1] = bases[si + 1]; } } }   // ひとっとびで途切れた区間の間では色を混ぜない（Codex指摘・サイクル41）
    const quads = RT.ribbon ? RT.ribbon(segs) : null;   // 計算が失敗して長さが合わないときは従来の線描画へ戻す
    if (quads && segs.length && quads.length === segs.length) {   // 塗りのリボン（スプラトゥーン）：隣と縁を共有する四角形を fill だけで描き、継ぎ目の重なりをなくす。空のときはリボン扱いにせず先端の丸を残す（Codex指摘・サイクル44）
      ribbonUsed = true;
      for (let si = 0; si < segs.length; si++) {
        const q = quads[si], s = segs[si];
        if (!q || !(s.a > 0)) continue;
        ctx.fillStyle = 'rgba(' + ((smooth && smooth[si]) || bases[si]) + ',' + s.a.toFixed(3) + ')';
        ctx.beginPath(); ctx.moveTo(ox + q.lx1 * T, oy + q.ly1 * T); ctx.lineTo(ox + q.rx1 * T, oy + q.ry1 * T); ctx.lineTo(ox + q.rx2 * T, oy + q.ry2 * T); ctx.lineTo(ox + q.lx2 * T, oy + q.ly2 * T); ctx.closePath(); ctx.fill();
      }
    } else {
    for (let si = 0; si < segs.length; si++) {
      const s = segs[si], base = bases[si];
      let srgb = base, mixed = false;
      if (smooth) { if (smooth[si]) srgb = smooth[si]; }
      else if (prev !== null && base !== prev && RT.mixRgb) { const m = RT.mixRgb(prev, base, 0.5); if (m) { srgb = m; mixed = true; } }   // smoothColors が無いときは境の直後の1つだけ混ぜる（Gris）
      prev = base;
      const w = (typeof s.w === 'number' && isFinite(s.w) && s.w > 0) ? s.w : 1;
      if (force || mixed || s.g !== g || srgb !== rgb || Math.abs(w - w0) > 0.03) {   // 区間・色が変わる／太さが最初から 0.03 を超えて変わったら新しい帯
        flush(); ctx.beginPath(); ctx.moveTo(ox + s.x1 * T, oy + s.y1 * T); g = s.g; rgb = srgb; sum = 0; cnt = 0; wsum = 0; w0 = w; force = false;
      }
      ctx.lineTo(ox + s.x2 * T, oy + s.y2 * T); sum += Math.max(0, s.a); wsum += w; cnt++;
      if (mixed) force = true;   // 混ざった小セグメントは単独の帯
    }
    flush();
    }
    const a = RT.alphaFor(now - last.t);
    if (a > 0 && !ribbonUsed) { ctx.fillStyle = 'rgba(' + rgbAt(last.x, last.y) + ',' + a.toFixed(3) + ')'; ctx.beginPath(); ctx.arc(ox + last.x * T, oy + last.y * T, T * 0.10, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    return;
  }
  for (const p of rollPath.list) {
    const a = RT.alphaFor(now - p.t);
    if (a <= 0) continue;
    ctx.fillStyle = 'rgba(' + rgbAt(p.x, p.y) + ',' + a.toFixed(3) + ')';
    ctx.beginPath(); ctx.arc(ox + p.x * T, oy + p.y * T, T * 0.10, 0, Math.PI * 2); ctx.fill();
  }
}
// 景色に残る花の点々（Pikmin Bloom）：通った所に小さな花。点滅・脈打ちなし
function drawRollBloom(ox, oy, T, now) {
  const RT = window.nishioRollTrail;
  if (!RT || !RT.bloomAlpha || !RT.bloomPetal || !rollBloom.list.length) return;
  ctx.save();
  for (const p of rollBloom.list) {
    const a = RT.bloomAlphaAt ? RT.bloomAlphaAt(p, now) : RT.bloomAlpha(now - p.t);
    if (a <= 0) continue;
    const cx = ox + p.x * T, cy = oy + p.y * T;
    ctx.fillStyle = 'rgba(' + (p.n % 2 === 0 ? '255,170,190' : '255,250,240') + ',' + a.toFixed(3) + ')';
    const st = RT.bloomStage ? RT.bloomStage(now - p.t) : { stage: 1, scale: 1 }, sc = st.scale;   // 年齢で育つ：つぼみ（点だけ）→開く→ふわり
    if (!fpsMeter.slow) { const f = RT.bloomPetal(p.n); for (let i = 0; i < (st.stage > 0 ? f.petals : 0); i++) {   // 重い端末では 花びらを 描かず、中心の点だけ（跡は 残す）
      const ang = f.rot + i * Math.PI * 2 / f.petals;
      ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * T * 0.10 * sc, cy + Math.sin(ang) * T * 0.10 * sc, T * 0.08 * sc, 0, Math.PI * 2); ctx.fill();
    } }
    if (!fpsMeter.slow) ctx.fillStyle = 'rgba(240,200,80,' + a.toFixed(3) + ')';   // 重い端末では 花の色の まま
    ctx.beginPath(); ctx.arc(cx, cy, T * 0.06 * sc, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
// 転がった道のまん中へ寄る小さな光の点々：最初の転がり始めから少しずつ一本にそろう。飾りだけで、流れは止めない
function drawRollLine(ox, oy, T, now) {
  const RT = window.nishioRollTrail;
  if (!RT || !RT.lineDots || fpsMeter.slow || !rollPath.list || rollPath.list.length < 2) return;
  const prog = calmMotion ? 0.4 : (rollLineT0 ? Math.min(1, Math.max(0, (now - rollLineT0) / 45000)) : 0);
  const dots = RT.lineDots(rollPath.list, calmMotion ? 1 : prog);   // 動きをへらす設定では時間で進めず、ずれなしで静かに置く
  if (!dots || dots.length < 2) return;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,214,120,' + (0.28 * prog).toFixed(3) + ')';
  ctx.lineWidth = T * 0.03;
  ctx.beginPath();
  dots.forEach((d, i) => { const X = ox + d.x * T, Y = oy + d.y * T; if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); });
  ctx.stroke();
  for (const d of dots) {
    const a = calmMotion ? Math.min(d.a, 0.55 * prog) : d.a;
    if (!(a > 0)) continue;
    ctx.fillStyle = 'rgba(255,236,170,' + a.toFixed(3) + ')';
    ctx.beginPath(); ctx.arc(ox + d.x * T, oy + d.y * T, T * 0.05, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function drawWaterCorners(tx0, ty0, tx1, ty1, ox, oy, T, f) {
  if (!MT.kawakado) return;
  const A = (x, y) => gridAt(x, y) === C.A;
  for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0 - 1; tx <= tx1; tx++) {
    if (!A(tx, ty)) continue;
    for (const [dx, col] of [[1, 0], [-1, 2]]) {   // 右上の角（左下から右上の水路）・左上の角（右下から左上の水路）
      if (!A(tx + dx, ty - 1) || A(tx + dx, ty) || A(tx, ty - 1)) continue;
      const l1 = gridAt(tx + dx, ty), l2 = gridAt(tx, ty - 1), row = l1 === C.S || l2 === C.S ? 2 : SHORE_TOWN.has(l1) || SHORE_TOWN.has(l2) ? 0 : 1;   // shoreIndex と同じ決め方
      ctx.drawImage(MT.kawakado[row][col + f], ox + tx * T + (dx > 0 ? T : 0) - T / 2, oy + ty * T - T / 2, T, T);
    }
  }
}
const worldAt = (x, y) => (world && x >= 0 && y >= 0 && x < WW && y < WH ? world[y * WW + x] : C.X);
// せかいちずの線路・道・水べ：歩く地図と同じく つながる向きの Blender の絵（読めていなければ false を返し、いつもの絵）
function drawLinked(code, x, y, X, Y, T, f) {
  if (code === C.L && MT.rail) {
    const ri = railIndex(x, y);
    if (typeof ri === 'number') ctx.drawImage(MT.rail[ri], X, Y, T, T);
    else { ctx.drawImage(MT.rail[34], X, Y, T, T); for (const p of ri) ctx.drawImage(MT.rail[26 + p], X, Y, T, T); }
    return true;
  }
  if (MT.road && ROAD_ROW[code] !== undefined) {
    const [ri, kado, xr, rankan] = nbrLook(x, y, roadLookOf);
    ctx.drawImage(MT.road[ROAD_ROW[code]][ri], X, Y, T, T);
    if (code !== C.D) drawRoadShape(X, Y, T, ri >> 1);
    if (MT.kado) for (const i of kado) ctx.drawImage(MT.kado[ROAD_ROW[code]][i], X, Y, T, T);
    if (MT.rail) for (const p of xr) ctx.drawImage(MT.rail[p], X, Y, T, T);
    if (MT.rankan) for (const i of rankan) ctx.drawImage(MT.rankan[i], X, Y, T, T);
    return true;
  }
  const sh = code === C.A && MT.shore && nbrLook(x, y, shoreIndex);
  if (sh) { ctx.drawImage(MT.shore[sh[0]][sh[1] + f], X, Y, T, T); return true; }
  return false;
}
function drawWorld(now, w, h, dpr) {
  const T = wT(dpr), f = Math.floor(now / 600) % 2;
  if (!wcam || (wcamOnMe && G.me)) wcam = worldCamStart();
  wcam.x = Math.min(WW, Math.max(0, wcam.x)); wcam.y = Math.min(WH, Math.max(0, wcam.y));
  ctx.imageSmoothingEnabled = false;
  const ox = Math.round(w / 2 - wcam.x * T), oy = Math.round(h / 2 - wcam.y * T);
  const x0 = Math.floor(-ox / T), y0 = Math.floor(-oy / T), x1 = Math.ceil((w - ox) / T), y1 = Math.ceil((h - oy) / T);
  const css = WSIZES[wscale];
  if (css <= 6 && worldImg) {   // 引いて見るとき：1マス＝色のブロック
    ctx.fillStyle = WCOL[C.X]; ctx.fillRect(0, 0, w, h);
    ctx.drawImage(worldImg, ox, oy, WW * T, WH * T);
  } else {
    gridAt = worldAt; nbrCur = worldNbr;
    try {
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
        const inside = world && x >= 0 && y >= 0 && x < WW && y < WH;
        const code = inside ? world[y * WW + x] : C.X;   // 西尾市の範囲の外は霧（地図の端）
        const v = tileVar(code, x, y), X = ox + x * T, Y = oy + y * T;
        if (!drawLinked(code, x, y, X, Y, T, f)) ctx.drawImage(tiles[code][v % tiles[code].length][tileFrame(code, f, x, y, now)], X, Y, T, T);
      }
      drawWaterCorners(x0, y0, x1, y1, ox, oy, T, f);
    } finally { gridAt = codeAt; nbrCur = nbrCache; }
  }
  // 歩いた所（あしあとのある100mのマス）に、もも色と足あと（地図の黄色・緑・青と まぎれない色）
  // 調べるのは、歩いた所の数と画面に見えるマスの数の少ないほう（記録が何万マスにふえても、毎フレームの手間が画面の広さをこえない）
  if (TRAIL.world.size) {
    const vx0 = Math.max(0, x0), vy0 = Math.max(0, y0), vx1 = Math.min(WW - 1, x1), vy1 = Math.min(WH - 1, y1), seen = [];
    if (TRAIL.world.size <= (vx1 - vx0 + 1) * (vy1 - vy0 + 1)) {
      for (const i of TRAIL.world) { const x = i % WW, y = (i - x) / WW; if (x >= vx0 && x <= vx1 && y >= vy0 && y <= vy1) seen.push(x, y); }
    } else for (let y = vy0; y <= vy1; y++) for (let x = vx0; x <= vx1; x++) if (TRAIL.world.has(y * WW + x)) seen.push(x, y);
    ctx.fillStyle = 'rgba(255,80,150,.5)';
    for (let k = 0; k < seen.length; k += 2) ctx.fillRect(ox + seen[k] * T, oy + seen[k + 1] * T, T, T);
    if (T >= 12) for (let k = 0; k < seen.length; k += 2) drawFoot(C.H, seen[k], seen[k + 1], ox + seen[k] * T, oy + seen[k + 1] * T, T);
  }
  // 市町の境（region.js）：黒いふちどりの上に白い点線（どの地形の上でも見えるように）
  ctx.save();
  for (const c of G.REGION) for (const r of c.rings) {
    ctx.beginPath();
    r.forEach(([la, lo], i) => { const q = llToW(la, lo); ctx[i ? 'lineTo' : 'moveTo'](ox + q.x * T, oy + q.y * T); });
    ctx.setLineDash([]); ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 3.5 * dpr; ctx.stroke();
    ctx.setLineDash([5 * dpr, 4 * dpr]); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 1.6 * dpr; ctx.stroke();
  }
  ctx.restore();
  // 大きな建物（引いたときは出さない）
  const bs = Math.max(T * 1.4, 12 * dpr);
  for (const p of css >= 6 ? worldPois : []) {
    const X = ox + p[0] * T - bs / 2, Y = oy + p[1] * T - bs / 2;
    if (X > w || Y > h || X + bs < 0 || Y + bs < 0) continue;
    if (G.spots.some(s => s.featured && Math.hypot(llToW(s.lat, s.lng).x - p[0], llToW(s.lat, s.lng).y - p[1]) < 1)) continue;
    ctx.drawImage(spotSprites[p[2]][0], Math.round(X), Math.round(Y), bs, bs);
  }
  // 注目スポット（引いたときはお店と大きな名所だけ）
  const size = Math.max(T * 1.6, (WSIZES[wscale] <= 3 ? 12 : 15) * dpr);
  const shopTags = [];
  for (const s of G.spots.filter(worldSpotShown).sort((a, b) => !!a.shop - !!b.shop)) {   // 当店はいちばん上に
    const sz = s.shop ? Math.round(size * 1.35) : size;
    const p = llToW(s.lat, s.lng), X = ox + p.x * T - sz / 2, Y = oy + p.y * T - sz / 2;
    if (X > w || Y > h || X + sz < 0 || Y + sz < 0) continue;
    ctx.drawImage(spriteOf(s)[G.cooldownLeft(s) > 0 ? 1 : 0], Math.round(X), Math.round(Y), sz, sz);
    if (s.shop) shopTags.push([X + sz / 2, Y, sz, s]);
    if (G.state.visits[s.id]) {   // めぐった名所には金色のしるし
      const r = Math.max(3 * dpr, sz * 0.2), cx = Math.round(X + sz - r * 0.6), cy = Math.round(Y + r * 0.6);
      softBadge(cx, cy, r, dpr);
    }
  }
  window.nsgAdventure?.clouds(ctx, G, toTile, llToW, ox, oy, T, size);
  drawWorldLabels(ox, oy, T, w, h, dpr, css);
  // 殿堂入りの場所（昔のドット絵RPGの「城を出ると、最後の城が はじめから見えている」）：殿堂入りするまで、西尾城跡の上に 金色の札「👑 しるし ○/5」
  const ci = G.clearInfo && G.clearInfo(), castle = ci && !ci.cleared && G.spots.find(s => s.id === 'f-nishio-castle');
  if (castle) { const p = llToW(castle.lat, castle.lng); goalTag(ox + p.x * T, oy + p.y * T - size / 2, dpr, `👑 しるし ${ci.got}/${ci.need}`); }
  for (const [x, y, sz, s] of shopTags) {   // 当店の札（店名）は地名より上に。札も絵もタップできる
    const t = drawShopTag(x, y, dpr, s);
    shopHits.push([Math.min(t[0], x - sz / 2), t[1], Math.max(t[2], x + sz / 2), y + sz, s]);
  }
  { const pu = (Math.sin(now / 260) + 1) / 2, mk = (o, r0) => {   // 時限の 光（光るゴール・光る 寄り道）：金色の 脈打つ 輪（地区色とは べつ）
      const q = llToW(o.lat, o.lng), X = ox + q.x * T, Y = oy + q.y * T;
      if (X < 0 || Y < 0 || X > w || Y > h) return;
      const rr = (r0 + pu * 3) * dpr;
      ctx.lineWidth = 3 * dpr; ctx.strokeStyle = '#1a1a1a'; ctx.beginPath(); ctx.arc(X, Y, rr, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 2 * dpr; ctx.strokeStyle = `rgba(255,236,150,${0.5 + pu * 0.5})`; ctx.beginPath(); ctx.arc(X, Y, rr, 0, Math.PI * 2); ctx.stroke();
    };
    if (G.glowGoal) mk(G.glowGoal, 10);
    for (const o of G.glowNear) mk(o, 7); }
  // めいろの ゴール：お米からの 点線と、🏁 と 名前の 札（遠い ゴールが 町の どこか 分かる ように）
  const gl = mazeBack() && G.guide, me = G.me;
  if (gl && gl.lat != null) {
    const q = llToW(gl.lat, gl.lng), gx = ox + q.x * T, gy = oy + q.y * T, pulse = (Math.sin(now / 260) + 1) / 2;
    if (me) {
      const p = llToW(me.lat, me.lng);
      ctx.save(); ctx.setLineDash([6 * dpr, 5 * dpr]); ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(26,26,26,.8)'; ctx.lineWidth = 5 * dpr; ctx.beginPath(); ctx.moveTo(ox + p.x * T, oy + p.y * T); ctx.lineTo(gx, gy); ctx.stroke();
      ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 2.5 * dpr; ctx.stroke(); ctx.restore();
    }
    const rr = (7 + pulse * 2) * dpr;
    ctx.lineWidth = 3 * dpr; ctx.strokeStyle = '#1a1a1a'; ctx.beginPath(); ctx.arc(gx, gy, rr, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2 * dpr; ctx.strokeStyle = '#ffd54f'; ctx.beginPath(); ctx.arc(gx, gy, rr, 0, Math.PI * 2); ctx.stroke();
    ctx.font = `${Math.round(18 * dpr)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillStyle = '#fff'; ctx.fillText('🏁', gx, gy - rr);
    const tag = goalTag(gx, gy - rr - 20 * dpr, dpr, `ゴール：${gl.name || ''}`);
    mzMap.worldGoal = [Math.round(gx), Math.round(gy), tag];   // テスト用
  } else mzMap.worldGoal = null;
  worldToastDodge(mzMap.worldGoal && mzMap.worldGoal[2]);
  // 主人公
  if (me) {
    const p = llToW(me.lat, me.lng), hs = Math.max(T * 2, 18 * dpr);
    if (riceBall.cv) drawRiceBall(ox + p.x * T, oy + p.y * T - hs * 0.8 + hs * 17.5 / 32 - 13.5 * hs / 32 * (RICE_BIG - 1), hs * RICE_BIG / 32, f ? 0.14 : -0.14, 1, 1, 0);   // 歩く地図と同じ 丸いお米（左右に ゆらゆら）
    else ctx.drawImage(riceSprites.ready ? riceSprites.right[f] : heroSprites.down[f], Math.round(ox + p.x * T - hs * RICE_BIG / 2), Math.round(oy + p.y * T - hs * 0.8 - hs * (RICE_BIG - 1)), hs * RICE_BIG, hs * RICE_BIG);   // サイクル94：読み込み中の仮の絵も 同じ大きさ・同じ足もとに
  }
  const msg = worldState === 'building' || worldState === 'none' ? 'せかいちずを つくっています…\n（はじめの1回だけ 少し時間がかかります）'
    : worldState === 'fail' ? 'せかいちずを つくれなかった。\nしばらくして もういちど ためしてね。' : '';
  $('pxMsg').hidden = !msg;
  if (msg) $('pxMsg').textContent = msg;
}
// 当店の札：お店の本物の看板と同じ色で店名を出す（らいすぴあ・秀幸＝白地に赤い字、近藤米穀店＝クリーム地に黒い字）。
// (cx, bottom) は札の下のまん中。札の外わく [左, 上, 右, 下] を返す
// 奥行き：描いた特大の絵 [絵, 左, 上, 大きさ, 地面の高さ（画面）, 当店か]。お米が その絵より奥（北）にいるときに、お米の上に描きなおす（occludeRice）
const depthArt = [];
const collectedMarks = [];   // 特大絵の「集まった」印は、奥行きの描きなおし（occludeRice）のあとにまとめて描く [sx, sy, size, dpr]
let giantHits = [];   // 描いた特大の絵 [左, 上, 大きさ, スポット, 絵の canvas]（描くたびに作り直す）
let poiHits = [];     // 描いた街の主な建物の特大の絵 [左, 上, 大きさ, 目印, 絵の canvas]
let shopHits = [];   // 当店の札と絵のタップ範囲 [左, 上, 右, 下, スポット]（描くたびに作り直す）
const SHOP_SIGN = { 'f-ricepia': ['らいすぴあ・秀幸', '#ffffff', '#d7262e'], 'f-kondo-beikoku': ['近藤米穀店', '#f3ead0', '#111111'] };
// 自店の特大絵の足元・左手前に置く「精米の所作」の小道具（銀の精米機・粒のざる・粒を見る虫眼鏡）の幾何（サイクル184）。描画とテストが同じ数字を使う。純関数
function seimaiLayout(sx, sy, size) {
  try {
    if (![sx, sy, size].every(v => typeof v === 'number' && isFinite(v)) || size <= 0) return null;
    const ground = sy + size * 0.72, w = size * 0.34, h = size * 0.30, x = sx + size * 0.03, y = ground - h;
    const grains = [[-0.16, -0.01], [-0.08, 0.02], [0, -0.02], [0.08, 0.01], [0.15, -0.01], [-0.04, 0.035], [0.05, 0.04]].map(g => ({ x: x + w * (0.66 + g[0]), y: y + h * (0.84 + g[1]), r: Math.max(1, w * 0.028) }));
    return {
      x, y, w, h, ground,
      machine: { x, y: y + h * 0.26, w: w * 0.36, h: h * 0.74, hopper: [[x + w * 0.02, y + h * 0.18, w * 0.32, h * 0.08], [x + w * 0.05, y + h * 0.1, w * 0.26, h * 0.08], [x + w * 0.08, y, w * 0.2, h * 0.1]], knob: { x: x + w * 0.27, y: y + h * 0.42, w: w * 0.05, h: h * 0.1 } },
      tray: { cx: x + w * 0.66, cy: y + h * 0.88, rx: w * 0.3, ry: h * 0.1 },
      grains,
      lens: { cx: x + w * 0.7, cy: y + h * 0.66, r: w * 0.14, hx0: x + w * 0.7 + w * 0.1, hy0: y + h * 0.66 - w * 0.1, hx1: x + w * 0.94, hy1: y + h * 0.3 },
    };
  } catch (e) { return null; }
}
function drawShopSeimai(sx, sy, size) {   // 静止画：動きも文字もなし
  const L = seimaiLayout(sx, sy, size);
  if (!L) return;
  const R = (x, y, w, h) => ctx.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
  const m = L.machine;
  ctx.fillStyle = '#d9dee3'; R(m.x, m.y, m.w, m.h);
  ctx.fillStyle = '#f2f4f6'; R(m.x + m.w * 0.12, m.y, m.w * 0.3, m.h);
  ctx.fillStyle = '#aeb6bd'; R(m.x + m.w * 0.72, m.y, m.w * 0.28, m.h);
  m.hopper.forEach((r, i) => { ctx.fillStyle = i === 2 ? '#f2f4f6' : '#d9dee3'; R(r[0], r[1], r[2], r[3]); ctx.fillStyle = '#aeb6bd'; R(r[0] + r[2] * 0.82, r[1], r[2] * 0.18, r[3]); });
  ctx.fillStyle = '#ffd54f'; R(m.knob.x, m.knob.y, m.knob.w, m.knob.h);
  const t = L.tray;
  ctx.fillStyle = '#8d6e4a'; ctx.beginPath(); ctx.ellipse(t.cx, t.cy, t.rx, t.ry, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#a98a62'; ctx.beginPath(); ctx.ellipse(t.cx, t.cy - t.ry * 0.15, t.rx * 0.88, t.ry * 0.78, 0, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 1; ctx.strokeStyle = '#e3e6e8';
  for (const g of L.grains) { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  const l = L.lens;
  ctx.lineCap = 'round'; ctx.strokeStyle = '#4a3b2a'; ctx.lineWidth = Math.max(2, size * 0.012);
  ctx.beginPath(); ctx.moveTo(l.hx0, l.hy0); ctx.lineTo(l.hx1, l.hy1); ctx.stroke();
  ctx.fillStyle = 'rgba(180,220,255,.35)'; ctx.beginPath(); ctx.arc(l.cx, l.cy, l.r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2f2a26'; ctx.lineWidth = Math.max(2, size * 0.01); ctx.beginPath(); ctx.arc(l.cx, l.cy, l.r, 0, Math.PI * 2); ctx.stroke();
}
// 自店の特大絵の足元・右寄りに置く「米の流れ」（稲→もみ→玄米→白米と、副産物の小さな山）の水彩風の絵の幾何（サイクル185）。描画とテストが同じ数字を使う。純関数
function riceJourneyLayout(sx, sy, size) {
  try {
    if (![sx, sy, size].every(v => typeof v === 'number' && isFinite(v)) || size <= 0) return null;
    const ground = sy + size * 0.72, x = sx + size * 0.38, w = size * 0.44, r = size * 0.034, cy = ground - size * 0.07;
    // 下地の色（各段階 [c0, c1, c0] の順で3枚）と、輪郭の揺らぎ（特大絵のにじみの3層と同じ3組を、段階ごとに3つずつずらして使う。固定値）
    const WASH = { ine: ['rgba(255,224,130,.28)', 'rgba(200,225,120,.22)'], momi: ['rgba(255,236,170,.3)', 'rgba(255,214,120,.2)'], genmai: ['rgba(238,210,160,.3)', 'rgba(226,190,140,.2)'], hakumai: ['rgba(255,255,255,.4)', 'rgba(220,235,250,.25)'] };
    const WOB = [[1, .96, .93, .97, .91, .95, .98, .92, .96, .94, .99, .95], [.95, .99, .92, .96, .94, .90, .97, .93, 1, .95, .91, .96], [.93, .97, 1, .94, .98, .92, .95, .99, .90, .96, .94, .97]];
    const stages = ['ine', 'momi', 'genmai', 'hakumai'].map((kind, i) => {
      const cx = x + w * (0.125 + 0.25 * i), c = WASH[kind], rot = b => b.map((_, k) => b[(k + 3 * i) % 12]);
      const wash = [[0, 0, 1.55, 1.2, c[0]], [0.3, 0.15, 1.2, 1.05, c[1]], [-0.25, -0.2, 1.0, 0.85, c[0]]].map(([dx, dy, rx, ry, fill], j) => ({ cx: cx + r * dx, cy: cy + r * dy, rx: r * rx, ry: r * ry, fill, wob: rot(WOB[j]) }));
      return { kind, cx, cy, r, wash };
    });
    const arrows = [0, 1, 2].map(i => ({ x0: stages[i].cx + r * 1.2, x1: stages[i + 1].cx - r * 1.2, y: cy }));
    const pyY = ground + size * 0.065;
    const piles = [{ kind: 'wara', cx: x + w * 0.2, cy: pyY, w: size * 0.07, h: size * 0.035 }, { kind: 'momigara', cx: x + w * 0.5, cy: pyY, w: size * 0.07, h: size * 0.035 }, { kind: 'nuka', cx: x + w * 0.8, cy: pyY, w: size * 0.07, h: size * 0.035 }];
    const links = piles.map((pl, i) => ({ x: (stages[i].cx + stages[i + 1].cx) / 2, y0: cy + r * 0.4, x1: pl.cx, y1: pl.cy - pl.h * 0.6 }));   // 工程の途中から副産物へ降りる点線（参照絵と同じ）
    return { x, y: cy - r * 1.6, w, h: pyY + size * 0.035 - (cy - r * 1.6), ground, stages, arrows, piles, links };
  } catch (e) { return null; }
}
function drawRiceJourney(sx, sy, size) {   // 静止画：動きも文字もなし
  const L = riceJourneyLayout(sx, sy, size);
  if (!L) return;
  const oval = (cx, cy, rx, ry, fill, line, rot = 0) => {
    ctx.fillStyle = fill; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2); ctx.fill();
    if (line) { ctx.strokeStyle = line; ctx.lineWidth = Math.max(1, size * 0.004); ctx.stroke(); }
  };
  const U = [[1, 0], [.866, .5], [.5, .866], [0, 1], [-.5, .866], [-.866, .5], [-1, 0], [-.866, -.5], [-.5, -.866], [0, -1], [.5, -.866], [.866, -.5]];   // 単位円の12点（30度刻み）
  const blob = o => {   // 下地：半径を固定値で揺らした、閉じたなめらかな曲線（乱数・時刻なし）
    const P = U.map((u, i) => [o.cx + u[0] * o.rx * o.wob[i], o.cy + u[1] * o.ry * o.wob[i]]);
    ctx.fillStyle = o.fill; ctx.beginPath();
    ctx.moveTo((P[11][0] + P[0][0]) / 2, (P[11][1] + P[0][1]) / 2);
    for (let i = 0; i < 12; i++) { const a = P[i], b = P[(i + 1) % 12]; ctx.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
    ctx.closePath(); ctx.fill();
  };
  for (const s of L.stages) {
    for (const w of s.wash) blob(w);
    const u = s.r;
    if (s.kind === 'ine') {
      ctx.lineCap = 'round';
      for (let k = -1; k <= 1; k++) {
        ctx.strokeStyle = '#8aa83c'; ctx.lineWidth = Math.max(1, size * 0.005);
        ctx.beginPath(); ctx.moveTo(s.cx + k * u * 0.25, s.cy + u * 0.9); ctx.quadraticCurveTo(s.cx + k * u * 0.4, s.cy - u * 0.2, s.cx + k * u * 0.8, s.cy - u * 0.5); ctx.stroke();
        for (let j = 0; j < 3; j++) oval(s.cx + k * u * (0.5 + 0.1 * j) + u * 0.05, s.cy - u * (0.5 - 0.3 * j) + u * 0.2, u * 0.13, u * 0.2, j % 2 ? '#e8c14a' : '#f2d56b', '#b8942c', 0.4 * k);
      }
    } else if (s.kind === 'momi') {
      ctx.fillStyle = '#e8c96a'; ctx.beginPath(); ctx.moveTo(s.cx - u * 0.16, s.cy - u * 0.72); ctx.lineTo(s.cx, s.cy - u * 1.1); ctx.lineTo(s.cx + u * 0.16, s.cy - u * 0.72); ctx.closePath(); ctx.fill();
      oval(s.cx, s.cy, u * 0.5, u * 0.85, '#f0d68a', '#b8942c');
      ctx.strokeStyle = '#c9a54a'; ctx.lineWidth = Math.max(1, size * 0.003);
      for (const d of [-0.2, 0, 0.2]) { ctx.beginPath(); ctx.moveTo(s.cx + u * d, s.cy - u * 0.65); ctx.lineTo(s.cx + u * d, s.cy + u * 0.65); ctx.stroke(); }
    } else if (s.kind === 'genmai') {
      oval(s.cx, s.cy, u * 0.58, u * 0.78, '#e6c79a', '#a07c4a', 0.3);
      oval(s.cx - u * 0.12, s.cy - u * 0.2, u * 0.12, u * 0.25, '#f3dfbd', null, 0.3);
    } else {
      oval(s.cx + u * 0.12, s.cy + u * 0.78, u * 0.55, u * 0.14, 'rgba(120,140,160,.28)');
      oval(s.cx, s.cy, u * 0.5, u * 0.8, '#ffffff', '#c9d2d9', 0.3);
    }
  }
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#a89a78'; ctx.lineWidth = Math.max(1, size * 0.004);
  for (const a of L.arrows) {
    const h = size * 0.012;
    ctx.beginPath(); ctx.moveTo(a.x0, a.y); ctx.lineTo(a.x1, a.y); ctx.moveTo(a.x1 - h, a.y - h); ctx.lineTo(a.x1, a.y); ctx.lineTo(a.x1 - h, a.y + h); ctx.stroke();
  }
  if (ctx.setLineDash) ctx.setLineDash([2, 3]);
  ctx.strokeStyle = '#b8ab8c';
  for (const lk of L.links) { ctx.beginPath(); ctx.moveTo(lk.x, lk.y0); ctx.lineTo(lk.x, lk.y1 - size * 0.012); ctx.lineTo(lk.x1, lk.y1 - size * 0.012); ctx.lineTo(lk.x1, lk.y1); ctx.stroke(); }
  if (ctx.setLineDash) ctx.setLineDash([]);
  for (const p of L.piles) {
    oval(p.cx, p.cy + p.h * 0.1, p.w * 0.75, p.h * 0.9, p.kind === 'nuka' ? 'rgba(226,200,150,.3)' : 'rgba(255,230,160,.3)');
    if (p.kind === 'wara') {
      ctx.fillStyle = '#e2c25a'; ctx.fillRect(Math.round(p.cx - p.w / 2), Math.round(p.cy - p.h * 0.3), Math.max(1, Math.round(p.w)), Math.max(1, Math.round(p.h * 0.7)));
      ctx.strokeStyle = '#a88a2c'; ctx.beginPath(); ctx.moveTo(p.cx - p.w * 0.1, p.cy - p.h * 0.3); ctx.lineTo(p.cx - p.w * 0.1, p.cy + p.h * 0.4); ctx.stroke();
    } else if (p.kind === 'momigara') {
      oval(p.cx - p.w * 0.2, p.cy, p.w * 0.22, p.h * 0.45, '#ecd27c', '#b8942c', -0.4);
      oval(p.cx + p.w * 0.2, p.cy + p.h * 0.1, p.w * 0.22, p.h * 0.45, '#f4e29c', '#b8942c', 0.4);
    } else {
      ctx.fillStyle = '#d8b98a'; ctx.beginPath(); ctx.moveTo(p.cx - p.w * 0.5, p.cy + p.h * 0.5); ctx.quadraticCurveTo(p.cx, p.cy - p.h * 1.1, p.cx + p.w * 0.5, p.cy + p.h * 0.5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#a98a5c'; ctx.stroke();
    }
  }
}
// 特大の名所絵すべての足元に敷く、水彩の手描き風の淡い「地面のにじみ」（サイクル186）。描画とテストが同じ数字を使う。純関数
function giantWashLayout(sx, sy, size) {
  try {
    if (![sx, sy, size].every(v => typeof v === 'number' && isFinite(v)) || size <= 0) return null;
    const ground = sy + size * 0.72, cx = sx + size / 2, cy = ground - size * 0.01;
    const layers = [
      { cx, cy, rx: size * 0.46, ry: size * 0.13, fill: 'rgba(255,240,190,.22)', wob: [1, .96, .93, .97, .91, .95, .98, .92, .96, .94, .99, .95] },
      { cx: cx - size * 0.06, cy: cy + size * 0.015, rx: size * 0.38, ry: size * 0.105, fill: 'rgba(170,210,140,.18)', wob: [.95, .99, .92, .96, .94, .90, .97, .93, 1, .95, .91, .96] },
      { cx: cx + size * 0.07, cy: cy - size * 0.01, rx: size * 0.30, ry: size * 0.085, fill: 'rgba(170,210,240,.16)', wob: [.93, .97, 1, .94, .98, .92, .95, .99, .90, .96, .94, .97] },
    ];
    // 色むら：各層の中に、白っぽい「抜け」と少し濃い「溜まり」の小さい斑を2つずつ（絶対座標・固定値）
    const SPOTS = [
      [[.13, -.012, .11, .032, 'rgba(255,255,255,.12)', [.96, 1, .92, .97, .94, .99, .91, .95, .98, .93, .96, .90]], [-.15, .014, .13, .036, 'rgba(215,175,80,.10)', [.94, .98, .95, 1, .91, .96, .93, .99, .92, .97, .90, .95]]],
      [[.10, .010, .10, .030, 'rgba(105,165,80,.10)', [.92, .96, 1, .94, .98, .91, .95, .97, .93, .99, .90, .96]], [-.11, -.010, .09, .026, 'rgba(255,255,255,.11)', [.98, .93, .96, .91, 1, .95, .92, .97, .94, .90, .99, .96]]],
      [[.07, -.008, .08, .024, 'rgba(255,255,255,.13)', [.95, .91, .99, .96, .93, 1, .94, .90, .97, .98, .92, .96]], [-.09, .009, .085, .025, 'rgba(90,150,200,.10)', [.97, .94, .90, .98, .95, .92, 1, .96, .91, .99, .93, .95]]],
    ];
    // 斑の境界をぼかす外側の淡い縁（サイクル190）：同じ色で alpha を薄くして、半径を 1.30・1.15 倍にして先に重ねる
    const haloFill = (fill, k) => fill.replace(/,\s*(\.\d+)\)$/, (m, a) => ',' + String(Math.round(parseFloat(a) * k * 1000) / 1000).replace(/^0(?=\.)/, '') + ')');
    // 重ねても中心が濃くならないよう（サイクル192）、元の濃さ A を 本体 A/2・縁(1.15倍) A/3・縁(1.30倍) A/6 に分けて重ねる（中心の実効はほぼ A）
    const halo = (sp, A) => [[1.30, 1 / 6], [1.15, 1 / 3]].map(([m, k]) => ({ rx: sp.rx * m, ry: sp.ry * m, fill: haloFill(A, k) }));
    layers.forEach((l, i) => { l.spots = SPOTS[i].map(([dx, dy, rx, ry, fill, wob]) => ({ cx: l.cx + size * dx, cy: l.cy + size * dy, rx: size * rx, ry: size * ry, fill: haloFill(fill, 1 / 2), wob, A: fill })); l.spots.forEach(sp => { sp.halo = halo(sp, sp.A); delete sp.A; }); });
    return { x: cx - size * 0.46, y: cy - size * 0.13, w: size * 0.92, h: size * 0.26, ground, cx, cy, layers };
  } catch (e) { return null; }
}
function drawGiantWash(sx, sy, size) {   // 静止画：絵の下地だけ（輪郭線も文字も動きもなし）
  if (typeof v3On !== 'undefined' && v3On) return;   // 立体の 層が かげを 落とす
  const L = giantWashLayout(sx, sy, size);
  if (!L) return;
  const U = [[1, 0], [.866, .5], [.5, .866], [0, 1], [-.5, .866], [-.866, .5], [-1, 0], [-.866, -.5], [-.5, -.866], [0, -1], [.5, -.866], [.866, -.5]];   // 単位円の12点（30度刻み）
  const blob = o => {
    const P = U.map((u, i) => [o.cx + u[0] * o.rx * o.wob[i], o.cy + u[1] * o.ry * o.wob[i]]);   // 半径を固定値で揺らす（乱数・時刻なし）
    ctx.fillStyle = o.fill; ctx.beginPath();
    ctx.moveTo((P[11][0] + P[0][0]) / 2, (P[11][1] + P[0][1]) / 2);
    for (let i = 0; i < 12; i++) { const a = P[i], b = P[(i + 1) % 12]; ctx.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
    ctx.closePath(); ctx.fill();
  };
  for (const l of L.layers) { blob(l); for (const sp of l.spots) { for (const h of sp.halo) blob({ cx: sp.cx, cy: sp.cy, rx: h.rx, ry: h.ry, fill: h.fill, wob: sp.wob }); blob(sp); } }   // 層の本体→その層の色むら（外側の淡い縁2つ→抜け・溜まり）
}
function drawShopTag(cx, bottom, dpr, s) {
  gbPause++;
  try { return shopTag(cx, bottom, dpr, s); } finally { gbPause--; }   // 看板も本物の色のまま
}
// 実在の店の名前札（白地・黒字・黒枠。14文字まで。「…」は付けない） //c17
function poiTag(cx, bottom, dpr, name) { //c17
  const text = String(name || '').slice(0, 14); //c17
  if (!text) return null; //c17
  const fs = Math.round(11 * dpr), pad = Math.round(3 * dpr), b = Math.max(1, Math.round(dpr)); //c17
  ctx.font = `${fs}px "DotGothic16", monospace`; //c17
  const bw = Math.ceil(ctx.measureText(text).width) + pad * 2, bh = fs + pad * 2; //c17
  const x = Math.round(cx - bw / 2), y = Math.round(bottom - bh - 2 * dpr); //c17
  ctx.fillStyle = '#000'; ctx.fillRect(x - b, y - b, bw + b * 2, bh + b * 2); //c17
  ctx.fillStyle = '#fff'; ctx.fillRect(x, y, bw, bh); //c17
  ctx.fillStyle = '#000'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x + bw / 2, y + bh / 2 + dpr * 0.5); //c17
  return [x - b, y - b, x + bw + b, y + bh + b]; //c17
} //c17
function shopTag(cx, bottom, dpr, s) {
  const [text, bg, fg] = SHOP_SIGN[s && s.id] || ['当店', '#d23a2e', '#ffffff'];
  const fs = Math.round(11 * dpr), pad = Math.round(3 * dpr), b = Math.max(1, Math.round(dpr));
  ctx.font = `${fs}px "DotGothic16", monospace`;
  const tw = Math.ceil(ctx.measureText(text).width), bw = tw + pad * 2, bh = fs + pad * 2;
  const x = Math.round(cx - bw / 2), y = Math.round(bottom - bh - 2 * dpr);
  ctx.fillStyle = '#000'; ctx.fillRect(x - b, y - b, bw + b * 2, bh + b * 2);
  ctx.fillStyle = bg; ctx.fillRect(x, y, bw, bh);
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x + bw / 2, y + bh / 2 + dpr * 0.5);
  return [x - b, y - b, x + bw + b, y + bh + b];
}
// せかいちずの「ゴール：…」の 札に 知らせが 重なる ときは、知らせを 上⇔下の 空いて いる ほうへ（wlow で 下。自分で 遊んで 分かった：320×568 で 遠い ゴールの 札が
// 左上の はしに 出て、「🧭 水色の 線が…」の 知らせに かくれて ゴールの 名前が 読めなかった）。いまの 位置で 重ならない 間は 動かさない（上下に ゆれない）。
// 地図を 引っぱって 札が 下げた 知らせの 下に 来たら、上が 空いて いれば 上へ もどす（Codex の 指摘）。位置は 動きの とちゅうで なく、止まった 形で はかる
// めいろでも 同じ：縁の 矢印と 道のりの 札（mzMap.arrow）に 重なる ときは 下へ（自分で 遊んで 分かった：北西の ゴールで「2.0km」が 4行の 知らせに かくれた）。
// 下へ 動かすのは、下の「めいろ、どうだった？」の 札（avoid）にも 重ならない ときだけ
// 横向きの 低い 画面では 上も 下も 札に 重なる（自分で 遊んで 分かった：740×360 で 上の ゴールの 矢印と「840m」が「📅 あしたも来ると +20pt」に かくれた）。
// そのときは 札の 横へ ずらし（wside。入る ときだけ）、それも だめなら いちばん 下（下の タブの 上に 重ねる。wfloor。知らせは タップを 通すので タブは 押せる。下の 欄の ゴールの 名前は かくさない）
const wtd = { key: '' }, WT_MODES = ['wlow', 'wside', 'wfloor'];
function worldToastDodge(tag, avoid = []) {
  const el = document.getElementById('toast');
  if (!el) return;
  if (!el.classList.contains('show') || !tag) { if (WT_MODES.some(m => el.classList.contains(m))) el.classList.remove(...WT_MODES); wtd.key = ''; return; }
  const r = cv.getBoundingClientRect(), k = r.width / cv.width, T = [r.left + tag[0] * k, r.top + tag[1] * k, r.left + tag[2] * k, r.top + tag[3] * k];
  const A = avoid.map(a => a.page ? a.page : [r.left + a[0] * k, r.top + a[1] * k, r.left + a[2] * k, r.top + a[3] * k]);   // page：画面の 座標（DOM の 札）
  const cur = WT_MODES.find(m => el.classList.contains(m)) || '', key = [T, ...A].map(q => q.map(Math.round).join()).join('/') + '|' + cur + '|' + el.textContent + '|' + innerWidth + 'x' + innerHeight;
  if (key === wtd.key) return;   // 札・知らせ・画面が かわらなければ はかりなおさない
  wtd.key = key;
  const posAt = (m, x) => {   // 知らせを m（'' は 上）に した ときの 止まった 位置（transition の ない 見えない 写しで はかる）。x：wside の 知らせの まん中
    const c = el.cloneNode(true);
    ['id', 'role', 'aria-live'].forEach(a => c.removeAttribute(a)); c.classList.remove(...WT_MODES); if (m) c.classList.add(m);
    c.style.cssText = 'transition:none;visibility:hidden' + (m === 'wside' ? `;--toast-x:${x}px` : '');
    el.parentNode.appendChild(c);
    const q = c.getBoundingClientRect(); c.remove();
    return q;
  };
  const over = (q, t) => q.left < t[2] && q.right > t[0] && q.top < t[3] && q.bottom > t[1];
  const clear = q => !over(q, T) && !A.some(a => over(q, a));
  const set = (m, x) => { el.classList.remove(...WT_MODES); if (m) el.classList.add(m); if (m === 'wside') el.style.setProperty('--toast-x', x + 'px'); };
  const top = posAt(''), here = posAt(cur, parseFloat(el.style.getPropertyValue('--toast-x')) || 0), M = 62;   // M：右上の 丸い ボタンの 列に かからない（.toast の max-width と 同じ あけ方）
  if (cur && A.some(a => over(here, a))) { set(''); return; }   // 動かした あとに 下の 札が 出て 重なった：上へ もどす（札を かくさない。Codex の 指摘）
  const out = cur === 'wside' && (here.left < M - 1 || here.right > innerWidth - M + 1);   // 横に 置いた あとに 画面が せまく なった（スマホを たてに した。--toast-x は 画素なので はみ出す。Codex の 指摘）：置きなおす
  if (!over(here, T) && !out) { if (cur && cur !== 'wlow' && clear(top)) set(''); return; }   // いまの 位置で 重ならない 間は 動かさない（ゆれない）。横・いちばん下は 上が 空いたら もどす
  const low = posAt('wlow');
  if (cur !== 'wlow' && clear(low)) { set('wlow'); return; }
  if (cur === 'wlow' && clear(top)) { set(''); return; }
  const w = top.width, R = T[2] + 8 + w / 2, L = T[0] - 8 - w / 2;   // 札の 右・左（広い ほうを 先に）
  for (const x of (T[0] + T[2]) / 2 < innerWidth / 2 ? [R, L] : [L, R]) if (x - w / 2 >= M && x + w / 2 <= innerWidth - M && clear(posAt('wside', x))) { set('wside', x); return; }
  if (clear(posAt('wfloor'))) set('wfloor');
  else if (out) set('');   // どこも 空いて いなければ 上（画面の 外には 置かない）
}
let toastDodgeOff = false;   // テスト用：知らせの よけを 止める（町名の 札が 上の 知らせの 下で 縁の 矢印を よけるかを、知らせが 下へ にげずに 見る。playtest の townToast）
function mzToastDodge(now) {   // めいろ（ふつうの 地図の 描きの おわり）：縁の 矢印の 札を 知らせが かくさない
  if (toastDodgeOff) return;
  const avoid = [];
  const rb = document.getElementById('reactBar');
  if (rb && !rb.hidden) { const b = rb.getBoundingClientRect(); avoid.push({ page: [b.left, b.top, b.right, b.bottom] }); }
  // サイクル208（はじめの 1分）：矢印が ない（ゴールが 画面の 中）ときは、ゴールの 輪と 旗を よける（自分で 遊んで 分かった：最初の ゴールの 輪に「🎁 すぐ近くに たからばこ！」が 4回とも 重なった）
  worldToastDodge(mazeOn() && G.guide && !rec ? mzMap.arrow || mzMap.ring : null, avoid);
}
function goalTag(cx, bottom, dpr, text) {   // 殿堂入りの場所・めいろの ゴールの 札：こい紺に金色の字（当店の札とは ちがう色）。札の わく [左, 上, 右, 下] を返す
  const fs = Math.round(13 * dpr), pad = Math.round(3 * dpr), b = Math.max(1, Math.round(dpr)), W = ctx.canvas.width, edge = 4 * dpr;   // 字は 13点（10点では 小さかった 2026-10-27）
  ctx.font = `${fs}px "DotGothic16", monospace`;
  // 画面の はしで 切れない ように：長い 名前は「…」で つめ、札を 内がわへ ずらす（遠い ゴールの 人の 名前と 場所が 長いと、はしで 切れた）
  let t = text;
  while (t.length > 2 && ctx.measureText(t).width + pad * 2 + b * 2 > W - edge * 2) t = t.slice(0, -2) + '…';
  const tw = Math.ceil(ctx.measureText(t).width), bw = tw + pad * 2, bh = fs + pad * 2;
  const x = Math.round(Math.max(edge + b, Math.min(W - edge - b - bw, cx - bw / 2))), y = Math.round(bottom - bh - 2 * dpr);
  ctx.fillStyle = '#ffd54f'; ctx.fillRect(x - b, y - b, bw + b * 2, bh + b * 2);
  ctx.fillStyle = '#1b2a4a'; ctx.fillRect(x, y, bw, bh);
  ctx.fillStyle = '#ffd54f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, x + bw / 2, y + bh / 2 + dpr * 0.5);
  return [x - b, y - b, x + bw + b, y + bh + b];
}
function worldSpotShown(s) {
  return !!s.featured;   // 注目スポット（名所）はどの縮尺でも全部出す
}
// 地名・駅名をドラクエ風の白文字に黒ふちで。大きな地名から順に、重ならないものだけ
let areaBoxes = [];   // 地区の札（タップで地区ガイド）
function drawWorldLabels(ox, oy, T, w, h, dpr, css) {
  const minRank = css <= 3 ? 3 : css <= 6 ? 2 : 1;
  const areas = G.areas || [];
  const base = worldLabels.length ? worldLabels : areas.length ? [] : AREA_LABELS.map(([n, la, lo, r]) => { const p = llToW(la, lo); return [p.x, p.y, n, r]; });
  // 地区の札：ドラクエのウィンドウ風に「名前 めぐった数/名所の数」。寄りすぎたら名所の名前を優先して出さない
  const boxes = [];
  areaBoxes = [];
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const a of css <= 10 ? areas : []) {
    const q = llToW(a.lat, a.lng), X = ox + q.x * T, Y = oy + q.y * T, pr = G.areaProgress(a.id);
    // 文字を少なく（ふだん）：地区の名前のかわりに旗の絵と「めぐった数/名所の数」（札をタップすると地区の案内）
    const flag = SIMPLE() && window.NSG_ICONS && NSG_ICONS.canvas('flag');
    const label = flag ? `${pr.done}/${pr.total}` : `${a.name} ${pr.done}/${pr.total}`, fs = Math.round(13 * dpr), ic = flag ? fs + 4 * dpr : 0;
    ctx.font = `${fs}px "DotGothic16", monospace`;
    const bw = ctx.measureText(label).width + ic + 16 * dpr, bh = fs + 12 * dpr;
    const box = [X - bw / 2, Y - bh / 2, X + bw / 2, Y + bh / 2];
    if (box[2] < 0 || box[0] > w || box[3] < 0 || box[1] > h) continue;
    if (boxes.some(b => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) continue;
    boxes.push(box); areaBoxes.push([box, a]);
    ctx.fillStyle = 'rgba(0,0,0,.8)'; ctx.fillRect(box[0], box[1], bw, bh);
    ctx.strokeStyle = pr.total && pr.done === pr.total ? '#ffd54f' : '#fff'; ctx.lineWidth = Math.max(2, Math.round(2 * dpr));
    ctx.strokeRect(box[0] + dpr, box[1] + dpr, bw - 2 * dpr, bh - 2 * dpr);
    if (flag) ctx.drawImage(flag, Math.round(box[0] + 8 * dpr), Math.round(Y - fs / 2), fs, fs);
    ctx.fillStyle = '#fff'; ctx.fillText(label, X + ic / 2, Y);
  }
  const spotNames = css >= 10 ? G.spots.filter(worldSpotShown).map(s => { const p = llToW(s.lat, s.lng); return [p.x, p.y, s.name.replace(/（.*?）/g, ''), 0]; }) : [];
  const isStation = l => l[3] === 1 && (l[4] || 'st') === 'st';
  // 町名は名所の名前より後（重なったら名所を優先）。寄ったときだけ
  const towns = css >= 10 ? base.filter(l => l[4] === 'tw') : [];
  const list = base.filter(l => l[4] !== 'tw').concat(SEA_LABELS.map(([n, la, lo, r]) => { const p = llToW(la, lo); return [p.x, p.y, n, r]; }))
    .filter(l => l[3] >= minRank)
    // 同じ駅が名所（名鉄 西尾駅など）になっている所は、名所の名前だけ出す（近くの別の名所では消さない）
    .filter(l => !isStation(l) || !spotNames.some(n => n[2].endsWith('駅') && n[2].includes(l[2].replace(/駅$/, '')) && Math.hypot(n[0] - l[0], n[1] - l[1]) < 3))
    .sort((a, b) => b[3] - a[3]).concat(spotNames, towns)
    .filter(l => !SIMPLE() || (l[3] >= 3 && l[4] !== 'rv' && l[4] !== 'tw'));   // 文字を少なく（ふだん）：市町・海の大きな名前だけ
  const SIZE = { 4: 17, 3: 14, 2: 12, 1: 11, 0: 10 };
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.strokeStyle = '#000';
  for (const l of list) {
    const [x, y, name, rank, kind] = l, st = isStation(l), tw = kind === 'tw';
    const fs = Math.round((tw ? 10 : SIZE[rank]) * dpr), X = ox + x * T, Y = oy + y * T + (st ? fs : rank === 0 ? Math.max(T * 1.1, 10 * dpr) + fs / 2 : 0);
    if (X < -100 || Y < -40 || X > w + 100 || Y > h + 40) continue;
    ctx.font = `${fs}px "DotGothic16", monospace`;
    const bw = ctx.measureText(name).width + 6 * dpr, bh = fs + 4 * dpr;
    const box = [X - bw / 2, Y - bh / 2, X + bw / 2, Y + bh / 2];
    if (boxes.some(b => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) continue;
    boxes.push(box);
    if (st && css >= 10) ctx.drawImage(spotSprites.station[0], Math.round(X - T * 0.7), Math.round(Y - fs - T * 1.2), Math.round(T * 1.4), Math.round(T * 1.4));
    ctx.lineWidth = Math.max(2, Math.round((rank >= 3 ? 4 : 3) * dpr));
    ctx.fillStyle = st ? '#ffe9a8' : kind === 'rv' ? '#bfe6ff' : tw ? '#e8e8e8' : rank === 0 ? '#ffd54f' : '#fff';
    ctx.strokeText(name, X, Y); ctx.fillText(name, X, Y);
  }
  // 左上：地図データを足している途中なら進み具合、それ以外はめぐった名所の数
  const featured = G.spots.filter(worldSpotShown);
  const flag = !worldProgress && SIMPLE() && window.NSG_ICONS && NSG_ICONS.canvas('flag');   // 文字を少なく（ふだん）：「めぐった名所」は旗の絵で
  const corner = worldProgress || (featured.length ? `${flag ? '' : 'めぐった名所 '}${featured.filter(s => G.state.visits[s.id]).length}/${featured.length}` : '');
  if (corner) {
    const fs = Math.round(12 * dpr), ic = flag ? Math.round(12 * dpr) + 4 * dpr : 0;
    ctx.font = `${fs}px "DotGothic16", monospace`; ctx.textAlign = 'left';
    const tw = ctx.measureText(corner).width;
    const y0 = 44 * dpr;   // 上には こよみ の札がある
    ctx.fillStyle = 'rgba(0,0,0,.75)'; ctx.fillRect(8 * dpr, y0, tw + ic + 16 * dpr, fs + 12 * dpr);
    if (flag) ctx.drawImage(flag, 16 * dpr, y0 + 6 * dpr, fs, fs);
    ctx.fillStyle = '#fff'; ctx.fillText(corner, 16 * dpr + ic, y0 + (fs + 12 * dpr) / 2);
  }
}
// まちの6版は既存の #pxWorld が親ごと hidden。広域地図を開いたら、全版で必ず戻る入口を出す。
const worldReturn = document.createElement('button');
worldReturn.type = 'button'; worldReturn.id = 'pxWorldReturn'; worldReturn.hidden = true;
worldReturn.innerHTML = '<small>広域地図</small><strong>👣 戻って転がす</strong>';
worldReturn.setAttribute('aria-label', '広域地図からお米を転がす地図に戻る');
worldReturn.addEventListener('click', () => {
  setWorld(false);
  if (document.querySelector('#nazoWin:not([hidden])')) window.nsgNazo?.close();
});
$('pxView').appendChild(worldReturn);
function setWorld(on) {
  if (window.NISHIO_TATE) on = false;   // 縦長の 町に せかいちずは 無い（本物の 地図の 場所と ちがう）
  worldMode = on;
  worldReturn.hidden = !on;
  if (!on && G.toastDismiss) G.toastDismiss('🌏 ゴールは 🏁 の 所（👣 で めいろに もどる）');
  document.body.classList.toggle('pxw', on);
  $('pxWorld').innerHTML = on ? ICO('feet', '👣', '歩く地図') : ICO('globe', '🌏', 'せかいちず');
  $('pxWorld').title = on ? '歩く地図にもどる' : '西尾市ぜんたいの地図';
  $('pxWorld').setAttribute('aria-label', on ? '歩く地図にもどる' : 'せかいちず（西尾市と となりの市町）');
  $('pxInfo').hidden = true;
  if (on) { wcam = worldCamStart(); worldCamFitGoal(); buildWorld(); }
  try { localStorage.setItem('nsg_world_on', on ? '1' : '0'); } catch (e) { /* noop */ }
  firstWalkBtns();
  updatePad();
}
// なぞときの 行き先ボタン：せかいちずの カメラだけ その 場所へ（記録・ポイント・ゴールは 変えない）
function showOnWorld(lat, lng) {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
  if (!worldMode) setWorld(true);
  const p = llToW(lat, lng);
  wcam = { x: p.x, y: p.y }; wcamOnMe = false; dirty = true;
  return true;
}
if (window.NISHIO_TATE) showOnWorld = () => false;   // 縦長の 町に せかいちずは 無い
$('pxWorld').addEventListener('click', () => setWorld(!worldMode));
// 下の「マップ」：せかいちずを 見て いる ときに おすと、転がす 地図へ もどる（2026-12-29 に でたらめに おして 遊んで 見つけた：何度 おしても 何も 起きず、
// 右上の ボタンに 気づかない 人は 転がせない まま だった）。アルバムなどを とじる ときの 自動の おしは 数えない（isTrusted）。ほかの 画面から もどる 1回めも、そのまま
{
  const mapTab = document.querySelector('.tabs [data-tab="map"]');
  if (mapTab) mapTab.addEventListener('click', e => { if (worldMode && e.isTrusted && mapTab.classList.contains('on')) setWorld(false); }, true);
}
function firstWalkBtns() {   // はじめてのさんぽの間は 🌏せかいちず の ボタンを 出さない（3つめの ゴールから 従来どおり）
  const fw = firstWalk();
  // サイクル191（はじめの 1分）：せかいちずを 開いて いる 間は 👣（もどる）を 出す。自分で 遊んで 分かった：はじめてのさんぽでも 縁の 矢印を タップすると せかいちずが 開くのに、
  // もどる ボタンが かくれた ままで、知らせの「👣 で めいろに もどる」が 押せず、めいろに もどれなかった
  for (const id of ['pxWorld']) { const b = $(id); if (b) b.hidden = fw && !(id === 'pxWorld' && worldMode); }
}
firstWalkBtns();
// めいろの ゴールが あるときは、お米と ゴールが 両方 入る 大きさ・まん中で 開く（遠い ゴールが 地図の どこか 分かる ように）
function worldCamFitGoal() {
  const me = G.me, g = mazeBack() && G.guide;
  if (!me || !g || g.lat == null || !G.inPlay(me.lat, me.lng)) return;
  updateCover();
  // 見えている 所（下の 案内の 札より 上）に 入れる：小さい 画面で 南の ゴールが 札に かくれた（Codex の 指摘）
  const a = llToW(me.lat, me.lng), b = llToW(g.lat, g.lng), W = cv.clientWidth || 360, H = cv.clientHeight || 600, Hv = Math.max(120, H - cover);
  let i = WSIZES.length - 1;
  while (i > 0 && (Math.abs(a.x - b.x) * WSIZES[i] > W * 0.7 || Math.abs(a.y - b.y) * WSIZES[i] > Hv * 0.55)) i--;
  wscale = i;
  wcam = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + (H - Hv) / 2 / WSIZES[i] }; wcamOnMe = false;   // 2つの まん中を、見えている 所の まん中に
}
// 📍ボタン：せかいちずでは主人公のいる所へ戻す（歩く地図はいつも主人公が真ん中）
function centerOnMe() { if (worldMode) wcam = worldCamStart(); }
// せかいちずはドラッグで動かす
let drag = null, dragMoved = false;
cv.addEventListener('pointerdown', e => { if (!worldMode) return; drag = { x: e.clientX, y: e.clientY }; dragMoved = false; cv.setPointerCapture(e.pointerId); });
cv.addEventListener('pointermove', e => {
  if (!worldMode || !drag) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (Math.abs(dx) + Math.abs(dy) > 4) { dragMoved = true; wcamOnMe = false; }
  if (!dragMoved) return;
  const T = WSIZES[wscale];
  wcam.x -= dx / T; wcam.y -= dy / T; drag = { x: e.clientX, y: e.clientY };
});
cv.addEventListener('pointerup', () => { drag = null; });

// お米の そばを 2回 さわると、ちょこん。歩く 操作には 手を 加えない。
const riceTouch = { down: null, tap: null, shakeAt: -Infinity };
function ricePlayReady() {
  return active && !document.hidden && !worldMode && !driving && !meiroPause
    && howtoEl.hidden && !mapCovered() && !!roll.last && !!roll.box;
}
function ricePlayHop() {
  roll.happyT = Math.max(roll.happyT, 1.2);
  if (!calmMotion && roll.h <= 0) { roll.hv = 1.8; roll.h = 0.001; }
  if (mazeOn()) mzHopNow(performance.now());   // めいろでは ぴょーん（大きく はねて、まわりに きらきら。店主 2026-12-16）
  dirty = true;
}
function riceTouchNear(e) {
  if (!ricePlayReady()) return false;
  const r = cv.getBoundingClientRect(), b = roll.box;
  if (!r.width || !r.height) return false;
  const x = (e.clientX - r.left) * cv.width / r.width, y = (e.clientY - r.top) * cv.height / r.height;
  const px = 12 * cv.width / r.width, py = 12 * cv.height / r.height;
  return x >= b[0] - px && x <= b[2] + px && y >= b[1] - py && y <= b[3] + py;
}
function riceTouchReset() { riceTouch.down = riceTouch.tap = null; }
document.addEventListener('pointerdown', e => {
  if (e.target !== cv || !e.isPrimary || e.button !== 0 || !riceTouchNear(e)) { riceTouchReset(); return; }
  riceTouch.down = { id: e.pointerId, x: e.clientX, y: e.clientY, at: performance.now() };
}, { capture: true, passive: true });
cv.addEventListener('pointermove', e => {
  const d = riceTouch.down;
  if (d && e.pointerId === d.id && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10) riceTouchReset();
}, { passive: true });
cv.addEventListener('pointerup', e => {
  const d = riceTouch.down, prev = riceTouch.tap, now = performance.now();
  riceTouch.down = null;
  if (!d || e.pointerId !== d.id || now - d.at > 400 || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10 || !riceTouchNear(e)) { riceTouchReset(); return; }
  if (prev && now - prev.at <= 360 && Math.hypot(e.clientX - prev.x, e.clientY - prev.y) <= 28) {
    riceTouch.tap = null; ricePlayHop();
  } else riceTouch.tap = { x: e.clientX, y: e.clientY, at: now };
}, { passive: true });
cv.addEventListener('pointercancel', riceTouchReset, { passive: true });
window.addEventListener('blur', riceTouchReset);
document.addEventListener('visibilitychange', riceTouchReset);

/* ---------- 操作 ---------- */
function setActive(on) {
  active = on;
  if (!on && driving) setDriving(false);   // ふつうの地図では車に乗れない
  document.body.classList.toggle('px', on);
  try { localStorage.setItem('nsg_view', on ? 'px' : 'map'); } catch (e) { /* noop */ }
  updatePad();
  cancelAnimationFrame(raf);
  if (on) { lastT = 0; raf = requestAnimationFrame(frame); }
  else { if (mzNext.hold) { mzNext.hold = false; if (G.toastFlush) G.toastFlush(); } G.invalidateMap(); if (window.NSG_GODOT) NSG_GODOT.idle(); }   // ふつうの地図のあいだは Godot を休ませる
}
function updatePad() {
  firstWalkBtns();
  // 操作して移動なら、せかいちずでもスティックを出す（動かすと歩く地図にもどって歩く。はじめての人はせかいちずから始まるため）
  $('pxPad').hidden = !(active && G.demo);
  G.sound.scene(active && worldMode ? 'world' : 'field');   // せかいちずでは別の曲
}
// せかいちずをいちばん大きくしてさらに拡大すると歩く地図へ、歩く地図をいちばん小さくしてさらに縮小するとせかいちずへ
$('pxZoomIn').addEventListener('click', () => {
  if (!worldMode) return setScale(curScale() + 1);
  if (wscale < WSIZES.length - 1) wscale++; else { setScale(1); setWorld(false); }
});
$('pxZoomOut').addEventListener('click', () => {
  if (worldMode) { wscale = Math.max(0, wscale - 1); return; }
  if (curScale() > 1) setScale(curScale() - 1); else { wscale = WSIZES.length - 1; setWorld(true); }
});
{   // せってい「夜は地図を暗く」
  const t = $('nightToggle');
  if (t) { t.checked = nightOn; t.addEventListener('change', () => { nightOn = t.checked; try { localStorage.setItem('nsg_night', nightOn ? '1' : '0'); } catch (e) { /* noop */ } dirty = true; }); }
}
{   // せってい「ゲームボーイの4色」
  const t = $('gbToggle');
  if (t) { t.checked = gbOn; t.addEventListener('change', () => { gbOn = t.checked; try { localStorage.setItem('nsg_gb', gbOn ? '1' : '0'); } catch (e) { /* noop */ } dirty = true; }); }
}
function setScale(v) {   // めいろの ときと そうでない ときで、大きさを べつべつに おぼえる
  const k = Math.min(4, Math.max(1, v)), mz = mazeOn();
  if (mz) mzScale = k; else scale = k;
  try { localStorage.setItem(mz ? 'nsg_mz_scale' : 'nsg_px_scale', k); } catch (e) { /* noop */ }
}
function curScale() { return mazeOn() ? mzScale : scale; }

// デモ：スティックで1マスずつ歩く（水と建物には入れない）
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const medashiShown = () => !!document.querySelector('.medashi:not([hidden])');   // イベントの窓（雲母石 kirara.js など。.medashi）が開いている
function step(dir) {   // 1マス進めたら（人に話しかけたときも）true、通れなければ false
  if (!G.demo || sightBusy()) return false;   // 呼びとめられている間は動けない（話の窓・イベントの窓が開いていても歩ける）
  G.notePlayInput();
  walkGlide.at = performance.now();   // この あとの 1マスの とびは 歩き（絵を すべらせる）
  const t = targetTile();
  const nx = Math.floor(t.x) + DIRS[dir][0], ny = Math.floor(t.y) + DIRS[dir][1];
  facing = dir;
  if (driving) {   // 車は道（ふつうの道と大きな道）だけ。人がいたら止まる
    if (!CAR_OK.has(codeAt(nx, ny)) || npcAt(nx, ny)) return false;
    const ll = toLatLng(nx + 0.5, ny + 0.5);
    G.moveTo(ll.lat, ll.lng, 'step');   // スティックの1歩
    return true;
  }
  // 建物や水の上に立っているとき（実際の地図で、始めた場所が建物の中だったなど）は、
  // いちばん近い歩けるマスへ近づく向きにだけ動ける（出口へ向かうとき以外は、ふだんどおり通れない）
  const cx0 = Math.floor(t.x), cy0 = Math.floor(t.y);
  if (mazeOn()) { if (mzBlocked(cx0 + 0.5, cy0 + 0.5, nx + 0.5, ny + 0.5)) return false; }   // めいろ：タップ歩き・おまかせ歩きも めいろの 壁だけに 当たる（通路の 中の 建物は 通れる）
  else {
    const escape = BLOCK.has(codeAt(cx0, cy0)) && codeAt(nx, ny) !== C.X && exitDist(nx, ny) < exitDist(cx0, cy0);
    if (BLOCK.has(codeAt(nx, ny)) && !escape) return false;
  }
  const who = npcAt(nx, ny);
  if (who) { if ($('pxInfo').hidden) openNpc(who); return true; }   // 人にぶつかったら話しかける（ドラクエ風）
  const ll = toLatLng(nx + 0.5, ny + 0.5);
  G.moveTo(ll.lat, ll.lng, 'step');   // スティックの1歩
  sightCheck();
  critterStep(nx, ny);
  return true;
}
// かたむけて転がす（操作して移動。はじめはオン）：ひと粒のお米が、スマホを傾けた向き（ない端末はスティック・矢印キー）へ、勢いをつけて ころころ転がる。
// ・押すのをやめても すぐには止まらない（ころがり抵抗で ゆっくりになる）。建物・水には入れず、当たると少し はね返る。人にぶつかると話しかける
// ・新しいマスに入るたびに、1歩と同じこと（呼びとめ・生きもの・チェックインの範囲など）が起きる。位置は 少し動くたびに game.js へ（moveTo の 'step'）
// ・📱 ボタンで オン・オフ（端末に覚える）。タップで歩く・車は いままでどおり
let rollOn = (() => { try {
  // 地図が めいろに なって「📱 転がす」の 切りかえを はずした：前に 切っていた人も 1回だけ 転がすに もどす（もう 切りかえられないので）
  if (!localStorage.getItem('nsg_roll_v2')) { localStorage.setItem('nsg_roll_v2', '1'); localStorage.setItem('nsg_roll', '1'); }
  return localStorage.getItem('nsg_roll') !== '0';
} catch (e) { return true; } })();
const rp = { x: null, y: null, vx: 0, vy: 0, sent: null, tile: '', bump: 0 };
const npcBump = { id: '', x: 0, y: 0, met: new Set(), gkey: '', carry: null };   // さいごに こつんと ぶつかって 話しかけた 人（はなれるまで もう 話しかけない）。met：めいろで いまの ゴールへ 向かう 間に あいさつした 人
function npcMetSync() {   // めいろの あいさつ ずみ：ゴールが かわったら わすれる・ゴールに 着いて 話した 人は 次の ゴールへ もちこす
  // ゴールが かわった すぐ あと（mzRoute は こまの おわりに 回る：前の マスで 次の ゴールが 決まった など）でも、あいさつ ずみを いまの ゴールで おぼえる
  // （前の ゴールで おぼえると、こまの おわりに ゴールが そろった あと 消えて、はなれて もどると 同じ 話が また 開いた）
  if (mazeOn()) mzRoute(performance.now());
  if (npcBump.gkey !== mzRt.gkey) { npcBump.gkey = mzRt.gkey; npcBump.met.clear(); }
  { const c = npcBump.carry; if (c && c.to) { if (c.to === mzRt.gkey) npcBump.met.add(c.id); npcBump.carry = null; } }   // ゴールに 着いて 話した 人は、次の ゴールへ 向かう 間も あいさつ ずみ（mzRoute で 決めた 次の ゴールだけ）。ゴールが かわった ことを この マスの 見はりが 見のがしても（前の ゴールと 同じ 次の ゴール）のせる
}
// 人と 話して あいさつ ずみに する（こつん・呼びとめ）：同じ 人には、いちど はなれる（3マス）まで もう 話しかけない。めいろでは いまの ゴールへ 向かう 間も
// 話で 次の ゴールが 決まった（ゴールの 人に こつんと 着いた・呼びとめられた・ゴールが ない ときに 話した）ら、着いて 話した ときと 同じく 次の ゴールへ もちこす
// （ゴールが かわると あいさつ ずみが 消えて、はなれて もどると 同じ 話が また 開いていた）
function npcGreet(n, tx, ty) {
  if (mazeOn()) npcMetSync();
  const g0 = G.state.guide;
  npcBump.id = n.id; npcBump.x = tx; npcBump.y = ty; if (mazeOn()) npcBump.met.add(n.id); openNpc(n);
  const g1 = G.state.guide;
  if (mazeOn() && g1 && g1 !== g0 && g1.byId === n.id) npcBump.carry = { id: n.id, from: mzRt.gkey };
}
const rk = { up: 0, down: 0, left: 0, right: 0 };
const tiltG = { x: 0, y: 0, on: false, base: null, n: 0, asked: false, retry: false, walkTold: false };
const TILT_DEGS = [9, 12, 16];   // 傾きの 強さ（せってい nsg_tilt）：びんかん・ふつう（はじめ）・やさしい。この 角度で いちばん強く。運営者の声「傾き感度上げる」（2026-10-31、2回目）で さらに びんかん側へ（前回 12・16・21、もと 15・20・26。旧の 値で 覚えていた 人は 同じ 段の 新しい 値へ）
tiltG.deg = (() => { try { const v = +localStorage.getItem('nsg_tilt'); let m; if (localStorage.getItem('nsg_tilt_v') === '2') m = TILT_DEGS.includes(v) ? v : 12; else { const MIG = { 15: 9, 20: 12, 26: 16, 12: 9, 16: 12, 21: 16 }; m = MIG[v] || 12; } try { localStorage.setItem('nsg_tilt', String(m)); localStorage.setItem('nsg_tilt_v', '2'); } catch (e) { /* noop */ } return m; } catch (e) { return 12; } })();   // 旧い 値（12・16 は 前の 段と 新しい 段で 重なる）ので、段の 移し替えは nsg_tilt_v=2 の 目印が あるときだけ しない
if ($('tiltSens')) { $('tiltSens').value = String(tiltG.deg); $('tiltSens').addEventListener('change', e => { const v = +e.target.value; if (!TILT_DEGS.includes(v)) return; tiltG.deg = v; try { localStorage.setItem('nsg_tilt', String(v)); localStorage.setItem('nsg_tilt_v', '2'); } catch (er) { /* noop */ } }); }
let mzHitStop = 0;   // ヒットストップ：強く 当たった 瞬間、お米を ほんの少し 止める（手ごたえ。画面と ★の 時計は 止めない）
const MZ_HIT_STOP = 5, MZ_HIT_STOP_MS = 45;   // これより 速く 当たったら（マス/秒）・止める 長さ
const MZ_GOAL_STOP_MS = 100;   // サイクル220（N-e）：ゴールの 止め（かべ 45ms より 長い。下の mzGoalFx の 注）
const mzGoalStop = { at: 0, until: 0 };   // いちばん 新しい ゴールの 止め（at〜until）
const ROLL_ACC = 7, ROLL_MAX = 4.2, ROLL_BOUNCE = 0.25, ROLL_STICK = 0.6;   // サイクル68・のんびり転がる：ACC 13→7・MAX 8→4.2・BOUNCE 0.42→0.25。 マス/秒²・いちばん速い速さ（下り坂でも これまで）・はね返り・これより おそく当たったら はねずに ぴたっと止まる
// へり方：ころがり抵抗（いつも同じだけ へる。止まる所で ぴたっと止まる）＋ 速さに比べて へる分 ＋ 空気（速いほど強い。サイクル68以降はいちばん速い速さは ROLL_MAX=4.2 で決まる）
const ROLL_CRR = 0.9, ROLL_LIN = 0.28, ROLL_AIR = 0.12;   // サイクル68・のんびり転がる：惰性は 長く、そっと 止まる（0.35→0.28・0.2→0.12）
// 米つぶの 物理（運営者 2026-12-14「もっと転がる米粒に重量感を持たせたい」「物理学の法則を取り入れて」。式と 出典は docs/rice-physics.md）。
// 長さは マス、時間は 秒（ゲームの 中の 単位）。いちばん 速い 速さ ROLL_MAX・押す 力 ROLL_ACC は 変えない（はじめの 1分の 時間を 守る）。
//   ① 傾き ＝ 坂の 重力：a = g·sinθ。傾きの 強さ s（tiltCurve の 0〜1）を 仮想の 坂の sinθ と みなす
//   ② すべらずに 転がる 玉：a = g·sinθ / (1 + I/(m r²))。中が つまった 玉 I = (2/5) m r² で 5/7。g = 9.8 マス/秒² で ROLL_ACC = 9.8 × 5/7 = 7（これまでの 値 と 同じ）。回る 角度 ＝ 進んだ 道のり ÷ 半径（rollsync.js advance）
//   ③ ころがり抵抗：F = C_rr·m·g（いつも 同じ だけ へる。ROLL_CRR 0.9 ＝ C_rr 0.092 × g）＋ 速さに 比べた 抵抗。重い 物は 惰性が 長い：速さに 比べた 抵抗を coast・air 倍に へらす
//   ④ ぶつかり：はね返り係数 e（法線の 速さ v_n' = −e·v_n）。接線の 速さは 摩擦の 力積 Δv_t ≤ μ(1+e)·v_n だけ へる（かすると すべり、正面は どすん）
//   ⑤ 曲がる：横の 加速度 v²/R ≤ μ·g（摩擦円）。曲がれる 速さ ω = v/R ≤ μg/v：速いと 大回り（いきおいが のこる）・おそいと これまでどおり（TURN_PER_SEC まで）
//   ⑥ 着地：落ちる 速さ v = √(2gh)（riceFeel の 重力 22 で 積分）。つぶれ・どすんの 音・ゆれは この 速さに 比べる
// 遊びの A/B（nishio-go/ab.js。2026-12-16 運営者「ゲームプレイの 中身にも A/B テスト」。docs/uiux-video-1216.md）。はじめに 1回 だけ 読む（こま ごとに 読まない）。
//   rice：heavy＝この 物理（いま の 本番）／ light＝#1658 より 前の 手ざわり（惰性 coast・air 1、摩擦円 なし、かべの 接線 ×0.85、生け垣の はね返りの 上限 なし、どすん・寄り・ヒットストップ・重さの つぶれ なし。ふるえは 前の 行）
//   hedge：firm＝eHedge 0.3（いま）／ bouncy＝eHedge 1.0（ぽよんぽよん。rice が heavy の とき だけ 効く）。ab.js が 無い・読めない ときは heavy・firm（いま と 同じ）
const RICE_PHYS = { g: 9.8, kRoll: 5 / 7, coast: 0.5, air: 0.6, muG: 7, eHedge: 0.3, muWall: 0.25 };   // g・μg：マス/秒²（μ = 7 ÷ 9.8 ≒ 0.71）。coast・air：速さに 比べた 抵抗に かける 数。eHedge：生け垣の はね返り係数（ふつうの かべは ROLL_BOUNCE 0.25）。muWall：かべの 摩擦係数
const RICE_AB = (() => { try { const A = typeof window === 'object' && window.nsgAB; return { light: !!(A && A.arm('rice') === 'light'), bouncy: !!(A && A.arm('hedge') === 'bouncy') }; } catch (e) { return { light: false, bouncy: false }; } })();
if (RICE_AB.bouncy) RICE_PHYS.eHedge = 1;   // hedge:bouncy（ぽよんぽよん）
// ⑤ 摩擦円：速さ v（マス/秒）で 1秒に 曲がれる 角度（rad）。μg/v
function ricePhysTurn(v) { return v > 0 ? RICE_PHYS.muG / v : Infinity; }
// ④ 力積：かべに 当たった ときの 接線の 速さ vt を、法線の 速さ vn（当たる 前）と はね返り係数 e から（摩擦で 向きは かわらない・0 で 止まる）
// ④ 生け垣から 出る 速さの 上限：e·v_n（おそい 当たりでも 0.5 マス/秒 までは 押しもどす。生け垣に うもれた まま に ならない）
function riceHedgeOut(vin) { return Math.max(RICE_PHYS.eHedge * (vin > 0 ? vin : 0), 0.5); }
function ricePhysSlide(vt, vn, e) { const d = RICE_PHYS.muWall * (1 + e) * Math.abs(vn); return Math.abs(vt) <= d ? 0 : vt - Math.sign(vt) * d; }
function tiltCurve(degrees) {
  const v = Math.min(1, Math.abs(degrees) / tiltG.deg);
  if (v <= 0.03) return 0;
  const force = v < 0.25 ? (v - 0.03) / 0.22 * 0.65 : 0.65 + (v - 0.25) / 0.75 * 0.35;
  return Math.sign(degrees) * force;
}
function tiltAxis(degrees) {   // 1度以内の揺れは無視し、2.25度で元の感度に戻す。
  const ramp = Math.max(0, Math.min(1, (Math.abs(degrees) - 1) / 1.25));
  return tiltCurve(degrees) * ramp;
}
const tiltDelta = (a, b) => ((a - b + 540) % 360) - 180;
window.addEventListener('deviceorientation', e => {
  if (document.hidden) return;
  if (!Number.isFinite(e.gamma) || !Number.isFinite(e.beta)) { Object.assign(tiltG, {x:0, y:0}); return; }
  const ang = ((screen.orientation ? screen.orientation.angle : window.orientation) || 0) % 360;
  // 回転した あとは 古い 軸の 中心・いきおいを 持ちこさない（180度も 対応）。
  if (tiltG.angle !== ang) { tiltReset(); tiltG.angle = ang; rp.vx = rp.vy = 0; }
  tiltG.on = true;
  let lr = e.gamma, fb = e.beta;
  if (ang === 90 || ang === -270) { lr = e.beta; fb = -e.gamma; }
  else if (ang === -90 || ang === 270) { lr = -e.beta; fb = e.gamma; }
  else if (Math.abs(ang) === 180) { lr = -e.gamma; fb = -e.beta; }
  const te = e.timeStamp || performance.now();
  if (!tiltG.base && tiltG.keep) {   // サイクル206：かくれる 前と 同じ 持ち方で もどって きた（下の tiltPause）→ 前の 基準を つづけて 使う
    const k = tiltG.keep;
    tiltG.keep = null;
    if (k.angle === ang && Math.abs(tiltDelta(lr, k.lr)) <= TILT_KEEP_DEG && Math.abs(tiltDelta(fb, k.fb)) <= TILT_KEEP_DEG) { tiltG.base = k.base; tiltG.n = 2; tiltG.t = te; }
  }
  tiltG.lr = lr; tiltG.fb = fb;   // いまの 持ち方（基準を 引く 前）
  if (!tiltG.base) { tiltG.base = { lr, fb }; tiltG.n = 1; tiltG.t = te; return; }
  // はじめの 2回だけ 平均（8回 待って 動き出しの 傾きまで 中心に まぜていた）。
  if (tiltG.n < 2) {
    tiltG.base.lr += tiltDelta(lr, tiltG.base.lr) / 2; tiltG.base.fb += tiltDelta(fb, tiltG.base.fb) / 2;
    tiltG.n++; tiltG.t = te; return;
  }
  const { base } = tiltG, x = tiltAxis(tiltDelta(lr, base.lr)), y = tiltAxis(tiltDelta(fb, base.fb));
  const k = 1 - Math.exp(-Math.min(0.1, Math.max(0.004, (te - tiltG.t) / 1000)) / 0.022);
  tiltG.t = te;
  tiltG.x = x === 0 ? 0 : tiltG.x + (x - tiltG.x) * k;
  tiltG.y = y === 0 ? 0 : tiltG.y + (y - tiltG.y) * k;
  if (!G.demo && rollOn && !tiltG.walkTold && Math.hypot(tiltG.x, tiltG.y) > 0.7 && active) {
    tiltG.walkTold = true;
    G.toast('🍚 あるいて移動では、歩いた所へ お米が転がるよ。傾けて遊ぶのは「操作して遊ぶ」で');
  }
});
function tiltReset() { Object.assign(tiltG, { base:null, n:0, t:0, x:0, y:0, keep:null, coasting:false }); }
// 復帰時、姿勢がほぼ同じなら元の基準を使う。回転・許可・姿勢変更では取り直す。
const TILT_KEEP_DEG = 4;   // 手の ふるえ（±2度）の 2倍。これより 持ち方が 変わって いたら 取りなおす
function tiltPause() {
  const keep = tiltG.base && tiltG.n >= 2 && Number.isFinite(tiltG.lr) ? { base: tiltG.base, lr: tiltG.lr, fb: tiltG.fb, angle: tiltG.angle } : tiltG.keep;   // つづけて 2回 呼ばれても（blur → かくれる → もどる）、はじめに おぼえた ものを のこす
  tiltReset();
  tiltG.keep = keep || null;
  rp.vx = rp.vy = 0;
}
function tiltNeedsPermission() { return !!(window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function'); }
// 許可済みの 傾き、または 許可不要の 端末だけ。新しく 許可を 求めない。
window.addEventListener('devicemotion', e => {
  if (!ricePlayReady()) return;
  const needs = tiltNeedsPermission() || (window.DeviceMotionEvent && typeof window.DeviceMotionEvent.requestPermission === 'function');
  const { on: tiltIsOn } = tiltG;
  if (needs && !tiltIsOn) return;
  const now = performance.now();
  if (now - riceTouch.shakeAt < 1500) return;
  const valid = a => a && Number.isFinite(a.x) && Number.isFinite(a.y) && Number.isFinite(a.z);
  const a = valid(e.acceleration) ? e.acceleration : e.accelerationIncludingGravity;
  if (!valid(a)) return;
  const strength = Math.abs(Math.hypot(a.x, a.y, a.z) - (a === e.acceleration ? 0 : 9.81));
  if (strength < 12) return;
  riceTouch.shakeAt = now; ricePlayHop();
}, { passive: true });
// 傾きの許可は最初の本物の click で一度。ボタンは許可の必要なタッチ端末だけ。
const TILT_BTN = { labelMs: 20000, okMs: 1500 };
const tiltBtn = $('pxTilt');
function tiltBtnWanted() {   // 許可を 聞かないと 傾きが 使えない スマホ・タブレットで、めいろを 遊んで いる
  return !!tiltBtn && tiltNeedsPermission() && !tiltG.on && !tiltG.granted && navigator.maxTouchPoints > 0 && !!G.demo && rollOn;
}
function tiltBtnSync() {
  if (!tiltBtn || tiltBtn.classList.contains('ok')) return;
  const want = tiltBtnWanted();
  if (tiltBtn.hidden !== !want) tiltBtn.hidden = !want;
  if (!want) return;
  const prev = lsGet('nsg_tilt_ok', ''), quiet = (tiltG.asked && !tiltG.retry) || prev === '0', pro = !quiet && prev === '1';
  const lab = !quiet && (pro || performance.now() < TILT_BTN.labelMs);   // 名前つきは はじめの 20秒（前に 許可した 人には ずっと）。その あとは 📱 だけ
  tiltBtn.classList.toggle('lab', lab); tiltBtn.classList.toggle('pro', pro); tiltBtn.classList.toggle('quiet', quiet);
}
function tiltBtnOk() {   // 許可された：「📱 OK」と 出して 消す
  if (!tiltBtn) return;
  tiltBtn.hidden = false; tiltBtn.className = 'lab ok'; tiltBtn.querySelector('.tx').textContent = 'OK';
  setTimeout(() => { tiltBtn.classList.remove('ok'); tiltBtn.hidden = true; tiltBtn.querySelector('.tx').textContent = 'かたむけて ころがす'; tiltBtnSync(); }, TILT_BTN.okMs);
}
if (tiltBtn) tiltBtn.addEventListener('click', e => {
  if (tiltBtn.classList.contains('ok')) return;   // サイクル200：許可の すぐ あと「📱 OK」と 出て いる 1.5秒の 間に 押しても 何も 言わない（許可したのに「地図を タップして 遊べるよ」＝ことわった ときの 知らせが 出て いた）
  if (tiltG.asked && !tiltG.retry) { G.toast('地図を タップして 遊べるよ'); return; }   // もう 聞いた（ことわった）：窓は 出さない
  tiltAsk(e);
});
// 止まって いる ときの 手本
const DEMO_IDLE_MS = 2000;
const DEMO_WORLD_MS = 6000;   // せかいちずの「もどる」手本：はじめてのさんぽの あとの 人には 6秒 待って から（サイクル200）
// サイクル198（運営者の声 2026-11-10「最初の1分のプレイ離脱をいかに減らすか」）：手本の 指を タップして 進む 人を はかった（iPhone・空の 記録・390×780）。
// ・1タップで 2マス 歩いた あと、次の 手本まで 2.0〜2.5秒 待つ。はじめての ゴール（17マス）まで 9タップ・35秒（傾けて 転がすと 17秒）。60秒の うち 動いて いたのは 3わり
// ・2つめの ゴールの 手前（42秒）で、手本の 指が 着いた ばかりの 駅の 特大の 絵の 上を 指した。そこを タップすると 説明の 窓（ボタン 7つ）が 開いて、手本は 消えた
// 直し：手本は 道しるべの 3マス先を 指す（DEMO_AHEAD）。タップで 歩いて 着いた あとは 0.9秒で 次の 手本（DEMO_TAP_MS。転がした あと・何も して いない ときは これまでどおり 2秒）。
//       タップすると 窓が 開く 所（人・名所の 絵・建物・当店の 札・縁の 矢印）や 地図の 外は 指さない（tapDemoSpot：近い マス・マスの 中の ほかの 点を さがす）
const DEMO_TAP_MS = 900, DEMO_AHEAD = 3;
const DEMO_FIRST_WALK_MS = 300;
// サイクル206（はじめの 1分・傾きが 使える スマホ）：手本を 待つ 時間は、傾きの センサーの 値が 来る たびに（力が 0.2 より 大きければ）0 に もどして いた。
// 持ち方が 基準から 1.2度 ずれて いる だけ・手が ±2度 ふるえて いる だけで、お米は 止まって いるのに 手本（👆 も 📱 も）が 出なかった（10秒の うち 2%）。
// 直し：待ち時間を もどすのは、お米が 本当に 動いた とき（0.25秒の 見回りの 間に DEMO_MOVE マスより 動いた）と、遊び手が さわった・キーを 押した ときだけ。
// センサーの 値 そのもの では もどさない。ゆれる 📱 も、お米が 止まって いれば 傾きの 大きさに かかわらず 出す。傾きで 転がる 力・速さには さわらない
const DEMO_MOVE = 0.05;   // マス。0.25秒で 0.05マス＝0.2マス/秒（傾きの 転がりは 動きだして すぐ これを こえる。生け垣に 押しつけた ままの ふるえ・じわっと した ずれは こえない）
const DEMO_SLOP = [[0, 0], [0, 1], [1, 0], [-1, 0], [0, -1]], DEMO_SLOP_PX = 18, DEMO_NEAR_PX = 40, DEMO_CELLS = [0, -1, 1, -2, 2, 3, 4], DEMO_TILES = [[1, 1], [1, 0], [0, 1], [2, 1], [1, 2], [0, 0], [2, 0], [0, 2], [2, 2]];   // ためす 順：3マス先 → 2 → 4 → 1 → 5、マスの まん中 → まわり
// まちの 版の はじめての 人（まだ どこにも 着いて いない）で、「着いた」に なる マス（道すじの 上で、行き先 までが 着いた あつかいの 近さに 入る はじめの マス）が
// DEMO_AHEAD より 先・DEMO_FAR_MAX マス 以内の とき：その マスを「3マス先」に 見立てた 短い 道すじを 返す（tapDemoSpot は いつもの さがし方で、その マス → 1つ 先 → 2つ 先 の 順に 置き場を さがす。
// どれも 着く マス。手前の マスは 指さない：着かずに 止まる）。ほかは null（西尾・2つめ から・遠い 行き先・人の 行き先は これまでどおり）。
// 着いた あつかいの 近さ：各版の game.js は reach ＋ マス 1つの 対角（34m）。ここでは 1タイル（8m）内がわで 見る（手前で 止まらない ように）。道すじの おわり まで 歩かせない（行きすぎて つぎの 行き先から 遠ざかる）
const DEMO_FAR_MAX = 8;
const DEMO_FAR_EDS = new Set(['anjo', 'hekinan', 'okazaki']);
const demoFarEd = () => typeof window !== 'undefined' && DEMO_FAR_EDS.has(window.NSG_EDITION && window.NSG_EDITION.id);
function demoFarPath(path) {
  if (typeof cityEd !== 'function' || !cityEd() || !path) return null;
  if (!demoFarEd()) return null;   // 岡崎・安城・碧南 だけ（蒲郡・高浜・幸田は 遊んで 確かめて いない ので これまでどおり）
  const last = path.length - 1, g = G.guide, v = G.state && G.state.visits;
  if (last <= DEMO_AHEAD || !g || g.kind === 'npc' || !v || Object.keys(v).length) return null;
  const R = ((G.reachOf ? G.reachOf(g) : 40) || 40) + MZ_K * TILE_M * Math.SQRT2 - TILE_M;
  let i = 1;
  while (i < last && i <= DEMO_FAR_MAX && G.dist(toLatLng(path[i][0] * MZ_K + MZ_K / 2, path[i][1] * MZ_K + MZ_K / 2), g) > R) i++;
  if (i <= DEMO_AHEAD || i > DEMO_FAR_MAX) return null;
  if (G.dist(toLatLng(path[i][0] * MZ_K + MZ_K / 2, path[i][1] * MZ_K + MZ_K / 2), g) > R) return null;   // 道すじが 着かずに 終わる（形合わせの ピースへの 道すじ など）：着かない マスは 指さない
  return [path[0], path[Math.min(i + 2, last)], path[Math.min(i + 1, last)], path[i]];
}
// その 短い 道すじで 手本を 置ける とき だけ 使う（置けなければ もとの 道すじ）。短い 道すじは 3マス なので、中で 呼ぶ tapDemoSpot は もう 見立てない（くり返さない）
function demoFarPick(path, first) {
  const fp = demoFarPath(path);
  if (!fp || first === 'big') return path;   // 大きい 形の ためしでは 見立て直さない
  const sp = tapDemoSpot(fp, first);
  return sp && sp.hand && !sp.goal ? fp : path;   // 手の 絵が 歩ける 所に 置ける とき だけ（質の 落ちる 置き場 なら もとの 3マス先）
}
// まちの 版・はじめての 人の 1つめ（2026-12-14「最初の 1分」）：上の「着く マスを 指す」手本は、形合わせ（path-puzzle.js）の ピースが 置かれた とたん 効かなく なって いた。
// はかった（岡崎 390×844・origin/main）：ピースは お米が 出て 約0.9秒 あとに 置かれる（はじめの 1回は 地図が まだ 無くて 置けず、1秒 あとに やり直す）。
//   それより 前の タップ：手本の 指す マス（着く マス）へ 歩いて 1回の タップ・約2.8秒で 着く。
//   それより あとの タップ：手本は 同じ 所を 指した まま なのに、click が ピースの マス（2マス先）へ 行き先を すりかえ、つぎの 見回りで 手本も ピースへ 動く。3回の タップ・5.5〜8秒。
// 直し：着く マスを 指せる 間（demoFarPick が 短い 道すじを 返す 間）は、手本も 手本の タップも ゴールへの 道すじ（mzRt.path）の まま に する。
// ピースは その 道の とちゅうに 置かれる ので 歩いて 拾える（拾えなくても、着いた あと 形合わせの 案内に もどる：nsgMazePuzzle.arrive）。
// ほか（西尾・蒲郡・高浜・幸田・2つめ から・着く マスが 3マス 以内 か 9マス より 先・置けない とき）は これまでどおり ピースへの 道すじ。歩いて いる 間は 見ない（軽く する）
function demoFarOn(first) {
  const p = mzRt.path;
  if (!p || p.length < 2 || rp.x === null || tapS.goal || typeof demoFarPick !== 'function') return false;
  return demoFarPick(p, first) !== p || (typeof demoNextOn === 'function' && demoNextOn());   // 2026-12-14：安城・碧南の 2つめ・3つめ も ゴールへの 道すじ（8マス先に 置けない 近い 所でも。ピースへ もどると 行ったり 来たり した。下の demoNextPath）
}
// 安城・碧南の 2つめ・3つめ（2026-12-14「最初の 1分」・はかった 数は docs/city-first-minute.md）：1つめに 着いた あと、2つめに 着く まで 46〜64秒 かかって いた（岡崎は 7〜8秒）。
// はかった（390×844・手本どおりに タップ・空の 保存）：
//   ・めいろの 道のりが まっすぐの 2.4〜3.7倍（碧南駅 → 藤井達吉現代美術館：まっすぐ 224m・道のり 840m）。行き先の えらび方は edition-walk.js の routeGoal で 直した
//   ・手本の 指は 形合わせ（path-puzzle.js）の ピースへの 道すじを 指す（2つめ の 間の 46%）。ピースを 取りに 寄って、歩いた 道は 道のりの 約 2倍（552m の 道のりで 1048m）
//   ・手本は 3マス先（72m）を 指し、歩いて 止まって から 0.9秒 待って 出る（1つめ までは 0.3秒）
// 直し：安城・碧南 だけ、1か所 以上 3か所 より 少なく めぐった 間は、手本の 指は 行き先への 道すじの 8マス先（置けなければ 6マス先・それも だめなら これまでどおり）を 指し、
//   ピースへ すりかえない（demoFarOn）。歩いた あとの 次の 手本は 1つめ までと 同じ 0.3秒。ピース・宝箱は 地図に のこる（道の とちゅうの ものは 歩いて 拾える）。
//   岡崎・西尾・蒲郡・高浜・幸田・1つめ・3つめに 着いた あと・人の 行き先・傾き・ピースの 決まりは これまでどおり
//   形合わせの はじめの 案内（金の 点と「◆をタップ」）は「旗をめざそう」に そろえ、そろっても 門は 開けない（path-puzzle.js の flag。着いた とき も ピースへ もどさない）。
//   遊ぶ 人が「パズルのヒント」を えらんだ・門が 開いた ときは、手本も これまでどおり ピース・宝箱へ（demoNextOn が false）
const DEMO_NEXT_EDS = new Set(['anjo', 'hekinan']), DEMO_NEXT_GOALS = 3, DEMO_NEXT_AHEAD = [8, 6], DEMO_NEXT_KEEP_MS = 600;
function demoNextEd() {   // 安城・碧南 で、1か所 以上 3か所 より 少なく めぐって、名所が 行き先
  if (typeof cityEd !== 'function' || !cityEd() || typeof window === 'undefined' || !DEMO_NEXT_EDS.has(window.NSG_EDITION && window.NSG_EDITION.id)) return false;
  const g = G.guide, v = G.state && G.state.visits, n = v ? Object.keys(v).length : 0;
  return !!g && g.kind !== 'npc' && n >= 1 && n < DEMO_NEXT_GOALS;
}
function demoNextOn() {   // その うえ、遊ぶ 人が パズルの ヒントを えらんで いない・門が 開いて いない
  if (!demoNextEd()) return false;
  const ps = window.nsgMazePuzzle && window.nsgMazePuzzle.state ? window.nsgMazePuzzle.state() : null;
  return !(ps && !ps.hidden && (ps.choice === 'puzzle' || ps.gate));
}
function demoNextPath(path, k0) {   // 道すじの k マス先 を「3マス先」に 見立てた 短い 道すじ（tapDemoSpot は k → k-1 → k-2 の 順に 置き場を さがす）。遠く ない・当てはまらない ときは null
  if (!path || !demoNextOn()) return null;
  const last = path.length - 1;
  if (last <= DEMO_AHEAD) return null;
  const k = Math.min(last, k0);
  return [path[0], path[k - 2], path[k - 1], path[k]];
}
// 手の 絵が 歩ける 所に 置ける とき だけ 短い 道すじ。ほかは もとの 道すじ（ゴールへの 道すじ mzRt.path の とき だけ 見る）。
// 傾きの 許可を まだ 聞いて いない 人（first === true：もどって きた 人）は、大きい「タップ！」の 手が 置ける とき だけ（置けなければ 前の 大きい 手の 3マス先）。
// 決めた 答えは 同じ 道すじ・同じ お米の マス・同じ 画面の 大きさ なら DEMO_NEXT_KEEP_MS の 間 使い回す（横長の 画面では 置き場さがしが 毎回 2回 むだに なって いた）
const demoNextMemo = { path: null, key: '', at: -1e9, res: null };
function demoNextPick(path, first) {
  if (first === 'big' || typeof mzRt === 'undefined' || path !== mzRt.path) return path;
  const now = performance.now(), key = [first, Math.floor(rp.x), Math.floor(rp.y), window.innerWidth, window.innerHeight].join(',');
  if (demoNextMemo.path === path && demoNextMemo.key === key && now - demoNextMemo.at < DEMO_NEXT_KEEP_MS) return demoNextMemo.res;
  let res = path;
  for (const k of DEMO_NEXT_AHEAD) {
    const np = demoNextPath(path, k);
    if (!np) break;
    const sp = tapDemoSpot(np, first === true ? 'big' : first);
    if (sp && sp.hand && !sp.goal) { res = np; break; }
  }
  Object.assign(demoNextMemo, { path, key, at: now, res });
  return res;
}
function tapDemoWalks(q, slop, spots) {   // 画面の この 点を タップすると 歩きだすか（窓が 開かない・地図に とどく）。人の 指は ずれるので、まわり slop px の 4点も 同じ こと
  if (q.x < 24 || q.x > window.innerWidth - 24) return false;
  const r = cv.getBoundingClientRect(), dpr = cv.width / r.width, a = mzMap.arrow;
  for (const [ox, oy] of DEMO_SLOP) {
    if (!slop && (ox || oy)) break;
    const px = q.x + ox * slop, py = q.y + oy * slop;
    if (document.elementFromPoint(px, py) !== cv) return false;
    const x = (px - r.left) * dpr, y = (py - r.top) * dpr;
    // まちの 版：縁の 矢印の 上の タップも 歩く（arrowYields）ので、手本は 矢印の 上も 指して よい（矢印は 道すじの 先に 出る。よけると 手本が 小さく なる・出ない）
    const arrowWalks = typeof cityEd === 'function' && cityEd();
    if (a && !arrowWalks && x >= a[0] && x <= a[2] && y >= a[1] && y <= a[3]) return false;
    if (shopHits.some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1)) return false;
    if (fieldHit(x, y, spots)) return false;
  }
  return true;
}
// Codex 指摘（PR #1091）：
// ・さがして 見つからない ときに、確かめて いない 3マス先を そのまま 返して いた（窓が 開く 所・地図の 外に 手本が 出る。画面の 外でも「出て いる」あつかいで、見える 手本が 戻らない）
//   → 見つからなければ null。指の 手本は 出さず、次の 見回り（0.25秒おき）で さがし直す。傾きが 使えて いる ときは ゆれる 📱 だけ
// ・さかさの 指と よこの 札が 上の バーの 裏へ 入った（見て いたのは 指先と まわり 18px だけ。手は 指先から 52px のびる）
//   → 指・札・動き（14px）の しめる 範囲が 地図の 中（上の バーの 下・下の 欄の 上・左右）に 収まり、傾きの ボタンに かからない 置き方だけ えらぶ（tapDemoLayout）
const DEMO_HAND_TAP = 20;   // 手の 絵の まん中は 指先から 20px（さかさの ときは 上）
const DEMO_HAND = { w: 44, h: 38, move: 14, pad: 2 }, DEMO_LAB = { w: 96, h: 32, gap: 4, top: 8, below: 46 };   // style.css の #tapDemo・#tapDemo.first::after と 同じ 大きさ（札の 字「タップ！」は 約90×31px）
// サイクル209（運営者の声 2026-11-12「最初のタップの文字を大きくわかりやすく」）：最初の タップの 手本（first）だけ 大きく。style.css の #tapDemo.first・#tapDemo.first::after と 同じ 大きさ
// （指 60×56px。札 136×48px ＋ 外の ふち 5px で 146×58px。札の 上の はしは 指先から 66 − 5 ＝ 61px・よこの ときは 12 − 5 ＝ 7px・指との あいだ 8 − 5 ＝ 3px）。
// 最初の 手本は、画面の 上の ボタン（傾き・🌏・🌀 など 地図の 上の ボタン ぜんぶ）にも かからない 所に だけ 置く
const DEMO_HAND1 = { w: 60, h: 56, move: 14, pad: 2 }, DEMO_LAB1 = { w: 146, h: 58, gap: 3, top: 7, below: 61 };
// サイクル209 の 直し（Codex の 指摘 P2 ×3）：最初の 手本の 手の 絵の 上の タップは 手本の マスへ 歩かせる（demoTapWalk）。そのため 手の 絵の 四角（指の はば × 指の 長さ＋押す 動き）が
// ぜんぶ 歩ける 所（名所・人の 絵・縁の 矢印・当店の 札に かからない）の 置き方を 手が 歩ける 置き方（hand）と する。大きい 形は その 置き方 だけ。
// 前は 手の まん中の 線（30・52px）だけ を 確かめ、はば 24px の 助けの はんいに 西尾駅の 絵が のこって、駅を タップしても 説明が 開かず 手本の マスへ 歩いた（390×844）
function demoWinAt(cx, cy) {   // サイクル209 の 直し：画面の この 点の タップで 窓が 開くか（名所・人の 絵・当店の 札）
  const r = cv.getBoundingClientRect(), dpr = cv.width / r.width, x = (cx - r.left) * dpr, y = (cy - r.top) * dpr;
  return shopHits.some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1) || !!fieldHit(x, y);
}
function demoHandClear(q, up, H, near) {   // 手の 絵の 四角の 中の 点（よこ 3 × たて 6）が どれも 歩けるか
  const r = H.h + H.move + H.pad, xs = [q.x - H.w / 2 + 4, q.x, q.x + H.w / 2 - 4];
  for (let k = 0; k <= 5; k++) { const y = q.y + (up ? -1 : 1) * r * k / 5; for (const x of xs) if (!tapDemoWalks({ x, y }, 0, near)) return false; }
  return true;
}
function tapDemoLayout(q, first, rc, box, upOk, compact) {   // upOk(up)：その 向きを 使って よいか（なければ どちらも よい）。この 点を 指す ときの 向き（up：さかさ）と 札の 場所（''：指の 下・lr：右・ll：左）。地図の 中に 収まらなければ null
  if (first && box.fuda && box.fuda.length) {   // まず カードに かからない 置き方。なければ これまでどおり
    for (const fuda of [box.fuda, box.fuda.map(f => [f[0], f[1], f[2], f[1] + (f[3] - f[1]) * 0.17])]) {   // カード ぜんぶ → 名前の 所 だけ の 順に よける
      const b2 = box.slice(); b2[5] = (box[5] || []).concat(fuda); b2.near = box.near;
      const l = tapDemoLayout(q, first, rc, b2, upOk, compact); if (l) return l;
    }
  }
  const big = first === 'big', H = compact ? { w: 20, h: 20, move: 14, pad: 2 } : big ? DEMO_HAND1 : DEMO_HAND, Lb = big ? DEMO_LAB1 : DEMO_LAB, reach = H.h + H.move + H.pad;   // サイクル209：最初の 手本の 大きい 形（first === 'big'）
  const fits = b => b[0] >= box[0] && b[1] >= box[1] && b[2] <= box[2] && b[3] <= box[3] && !(box[4] && b[0] < box[4][2] && b[2] > box[4][0] && b[1] < box[4][3] && b[3] > box[4][1])   // box[4]：傾きの ボタン
    && !(box[5] || []).some(r => b[0] < r[2] && b[2] > r[0] && b[1] < r[3] && b[3] > r[1]);   // box[5]：地図の 上の ほかの ボタン（最初の 手本 だけ。サイクル209）
  const hitsRice = b => b[0] < rc.x + 20 && b[2] > rc.x - 20 && b[1] < rc.y + 14 && b[3] > rc.y - 26;   // 指も 札も お米に かぶせない
  const pref = q.y <= rc.y - 20;   // 行き先が お米より 上：さかさ（手は 行き先の 上）が 先。収まらなければ 逆の 向きも ためす（ななめ上・ななめ下なら お米に かからない）
  for (const up of [pref, !pref]) {
    const hand = up ? [q.x - H.w / 2, q.y - reach, q.x + H.w / 2, q.y] : [q.x - H.w / 2, q.y, q.x + H.w / 2, q.y + reach];
    if (!fits(hand) || hitsRice(hand)) continue;
    if (upOk && !upOk(up)) continue;   // サイクル200：手の 絵の 所を 押すと 窓が 開く 向きは 使わない（tapDemoSpot）
    if (upOk && first && !demoHandClear(q, up, H, box.near)) continue;   // サイクル209 の 直し：最初の 手本は 手の 絵の 四角 ぜんぶ 歩ける 所（demoHandClear）
    if (!first) return { up, side: '' };
    const below = [q.x - Lb.w / 2, q.y + Lb.below, q.x + Lb.w / 2, q.y + Lb.below + Lb.h + H.move + H.pad];
    if (!up && fits(below) && !hitsRice(below)) return { up, side: '' };
    const y0 = up ? q.y - Lb.top - Lb.h - H.move - H.pad : q.y + Lb.top, y1 = up ? q.y - Lb.top : q.y + Lb.top + Lb.h + H.move + H.pad;
    const right = [q.x + H.w / 2 + Lb.gap, y0, q.x + H.w / 2 + Lb.gap + Lb.w, y1], left = [q.x - H.w / 2 - Lb.gap - Lb.w, y0, q.x - H.w / 2 - Lb.gap, y1];
    for (const [side, b] of q.x >= rc.x ? [['lr', right], ['ll', left]] : [['ll', left], ['lr', right]]) if (fits(b) && !hitsRice(b)) return { up, side };   // お米から 遠い がわを 先に
  }
  return null;
}
  // サイクル209（N1b・確かめ役が 再現：低い 横向きで ゴールの 1〜2マス 手前に 止まると 指が 出ない。568×320 で 4回中 4回）：
  // 横向きの 低い 画面では 1マスの 絵が 8px（めいろの 1マスが 24px）で、のこり 1マスの ときの 候補（ゴールの マスの 9点）が ぜんぶ お米から 40px（DEMO_NEAR_PX）の 内に 入り、
  // 指を 置ける 所が なかった（寄せる 地図（サイクル207）も 大きさは かわらない ので 効かない）。止まって いる 間は 手本を 出す（運営者の 決まり）ので、
  // 道すじの マスに 置けなければ、ゴールの 着く 近さの 中の めいろの マス（お米の マスから 6マス 以内で 行ける 所。ゴールに 近い 順）も 指す。そこを タップすると ゴールの 近さを 通って 着く。
  // ゴールの 人・名所の 絵の 上（タップで 窓が 開く 所）・縁の 矢印は tapDemoWalks で よける
function tapDemoGoalSpot(slop, first, rc, box, near) {   // サイクル209（N1b）：ゴールの 着く 近さの 中の めいろの マスで、置ける 所 { q, up, side }。なければ null
  const gt = G.guide;
  if (!gt || !mazeOn() || rp.x === null) return null;
  {
    const gp = toTile(gt.lat, gt.lng), reachT = G.reachOf(gt) / TILE_M, c0 = [Math.floor(rp.x / MZ_K), Math.floor(rp.y / MZ_K)];
    const seen = new Map([[c0.join(), 0]]), q0 = [c0], cand = [];
    while (q0.length) {   // お米の マスから 6マス まで、めいろの 道で 行ける マス
      const [x, y] = q0.shift(), dd = seen.get(x + ',' + y);
      const gd = Math.hypot(x * MZ_K + MZ_K / 2 - gp.x, y * MZ_K + MZ_K / 2 - gp.y);
      if (dd && gd <= reachT) cand.push([x, y, gd]);
      if (dd >= 6) continue;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (x + dx) + ',' + (y + dy); if (!seen.has(k) && mzOpen(x, y, dx, dy)) { seen.set(k, dd + 1); q0.push([x + dx, y + dy]); } }
    }
    cand.sort((a, b) => a[2] - b[2]);
    for (const [x, y] of cand) for (const [dx, dy] of DEMO_TILES) {
      const q = tileClient(x * MZ_K + dx, y * MZ_K + dy);
      if (Math.hypot(q.x - rc.x, q.y - rc.y) < DEMO_NEAR_PX) continue;
      const lay = tapDemoLayout(q, first, rc, box);
      if (lay && tapDemoWalks(q, slop, near)) return { q, up: lay.up, side: lay.side, hand: false, goal: true };
    }
  }
  return null;
}
function tapDemoSpot(path, first) {   // 手本の 指先を 置く 点と 置き方 { q, up, side }。安全に 置ける 所が なければ null
  // まちの 版・はじめての 人の 1つめの 行き先（2026-12-13「最初の 1分」）：「着いた」に なる マスが 4〜8マス先の ときは、その マスを 指す（demoFarPath）。
  // はかった（390×844・手本どおりに タップ）：岡崎は 城まで 8マス・角が 1つ。3マス先を 2回 タップ して 着く まで 5〜7秒（安城・碧南は 3マス 以内で、1回の タップで 1〜2秒）。
  // 置けない とき（画面の 外・窓が 開く 所）は これまでどおり 3マス先（demoFarPick が もとの 道すじを 返す）。typeof：tapDemoSpot だけを 取りだす テストでも 止まらない
  if (typeof demoFarPick === 'function') path = demoFarPick(path, first);
  if (typeof demoNextPick === 'function') path = demoNextPick(path, first);   // 2026-12-14：安城・碧南の 2つめ・3つめ は 8マス先（demoNextPath）
  // サイクル209：最初の 手本は まず 大きい 形（first === 'big'）で さがし、置けなければ これまでの 大きさで さがす（大きく した ことで 手本が 出ない 場面を ふやさない）
  if (first === true) { const sp = tapDemoSpot(path, 'big'); if (sp && sp.hand) return { ...sp, big: true }; }   // 大きい 形は 手の 絵の 四角が ぜんぶ 歩ける 置き方 だけ（サイクル209 の 直し）
  const last = path.length - 1, base = Math.min(DEMO_AHEAD, last), rc = tileClient(rp.x - 0.5, rp.y - 0.5);
  const c = camTile(), near = G.spots.filter(s => (p => Math.abs(p.x - c.x) < 30 && Math.abs(p.y - c.y) < 40)(toTile(s.lat, s.lng)));   // 画面の 近くの 名所だけ（名所は 2千こ ある。点ごとに ぜんぶ 調べると 重い）
  const cr = cv.getBoundingClientRect(), sh = $('sheet') ? $('sheet').getBoundingClientRect() : null, tb = tiltBtn && !tiltBtn.hidden ? tiltBtn.getBoundingClientRect() : null;
  const box = [Math.max(0, cr.left), cr.top, Math.min(window.innerWidth, cr.right), Math.min(cr.bottom, sh && sh.height ? sh.top : cr.bottom), tb && tb.width ? [tb.left, tb.top, tb.right, tb.bottom] : null];
  box.fuda = [...document.querySelectorAll('.gc-mm')].map(e => e.getBoundingClientRect()).filter(f => f.width > 20 && f.bottom > cr.top + 10).map(f => [f.left, f.top, f.right, f.bottom]);
  box.near = near;   // サイクル209 の 直し：最初の 手本の 手の 絵の 四角を 確かめる とき（tapDemoLayout の demoHandClear）
  if (first === 'big') box[5] = [...document.querySelectorAll('#pxView button')].filter(b => b !== tiltBtn && !b.closest('#pxInfo')).map(b => b.getBoundingClientRect()).filter(r => r.width > 0 && r.height > 0).map(r => [r.left - 4, r.top - 4, r.right + 4, r.bottom + 4]);   // サイクル209：最初の 大きい 手本は 地図の 上の ボタン（🌏・🌀 など）の まわり 4px にも かけない
  // サイクル200（はじめの 1分・見えた 絵を タップする 人）：指の 絵（手）を タップする 人は 指先より 20px ほど 手の がわを 押す。2つめの ゴールの 手前で、手が 駅の 特大の 絵に
  // のって いて、手を タップする たびに 駅の 説明の 窓が 開いた（8回 つづけて・30秒 進まない）。手の まん中（DEMO_HAND_TAP）を 押しても 歩ける 向きを 先に えらぶ（なければ これまでどおり）
  for (const slop of [DEMO_SLOP_PX, 0]) {   // まず 指が 18px ずれても 歩ける 所。なければ ぴったり 押せば 歩ける 所
    let plain = null;   // 手の 所は 歩けないが、指先は 歩ける 置き方（手も 歩ける 置き方が なければ これ）
    for (const d of DEMO_CELLS) {
      const i = base + d;
      if (i < 1 || i > last) continue;
      for (const [dx, dy] of DEMO_TILES) {
        const q = tileClient(path[i][0] * MZ_K + dx, path[i][1] * MZ_K + dy);
        if (Math.hypot(q.x - rc.x, q.y - rc.y) < DEMO_NEAR_PX) continue;   // お米の すぐ そばは 指さない（指の 絵が お米に のる・お米を つつく）
        const lay = tapDemoLayout(q, first, rc, box);
        if (!lay || !tapDemoWalks(q, slop, near)) continue;
        const hand = tapDemoLayout(q, first, rc, box, up => tapDemoWalks({ x: q.x, y: q.y + (up ? -DEMO_HAND_TAP : DEMO_HAND_TAP) }, 0, near));
        if (hand) return { q, up: hand.up, side: hand.side, hand: true };
        if (!plain) plain = { q, up: lay.up, side: lay.side, hand: false };
      }
    }
    // 横向きで最後の1マスが24pxのときは、40px離して指すと穴から外れる。
    // 許可を聞いたあとだけ、小さい手で印の端を指す。お米・欄・窓をよける判定は同じ。
    if (!plain && !first && last > 0 && !slop && typeof window !== 'undefined' && window.nsgMazePuzzle?.state) {
      const s = window.nsgMazePuzzle.state(), [x, y] = path[last];
      if (!s.hidden && s.assist === 'puzzle' && s.target?.[0] === x && s.target[1] === y && Math.abs(x - path[0][0]) + Math.abs(y - path[0][1]) === 1) {
        for (const [dx, dy] of DEMO_TILES) {
          const q = tileClient(x * MZ_K + dx, y * MZ_K + dy);
          const lay = tapDemoLayout(q, false, rc, box, null, true);
          if (lay && tapDemoWalks(q, 0, near)) { plain = { q, ...lay, hand: false, compact: true }; break; }
        }
      }
    }
    if (!plain) plain = tapDemoGoalSpot(slop, first, rc, box, near);   // サイクル209（N1b）：道すじの マスに 置けなければ ゴールの 着く 近さの 中の マス
    if (plain) return plain;
  }
  return null;   // どこも だめ（ゴールの 人が 目の前・地図が せまい など）：確かめて いない 点は 返さない
}
// サイクル207（はじめの 1分・横向きの 低い 画面）：568×320・480×320 で、もどって きた 人が 1回 歩いた あと、「タップ！」の 指が 二度と 出なかった（4回とも）。
// 下の 欄に 1行 ふえて 見える 地図が 高さ 106px。お米は その まん中に いて、道すじの 1〜3マス先が ぜんぶ 下の 欄の 裏（20〜70px 下）。指を 置ける 所が なく、止まった まま 何も 指さない。
// → 止まって いて 置き場が ない ときは、地図を 道すじの 3マス先の 方へ 寄せる（お米は 見える 所の ふちから 34px（DEMO_LEAD_PX）より 内がわに のこす）。
// 寄せた 地図で、ふだんと 同じ さがし方（tapDemoSpot）が 見える 道すじの マスに 指を 置く。お米が 動いたら もどす。欄の 裏の マスや お米の 上には これまでどおり 置かない
const DEMO_LEAD_PX = 34;
function demoLeadAim(path) {
  const i = Math.min(DEMO_AHEAD, path.length - 1);
  if (i < 1 || rp.x === null) return;
  const r = cv.getBoundingClientRect(), a = tileClient(0, 0), b = tileClient(1, 0), T = b.x - a.x;
  if (!(T > 0) || !r.height) return;
  const lim = (half, v) => { const m = Math.max(0, half - DEMO_LEAD_PX) / T; return Math.max(-m, Math.min(m, v)); };
  demoLead.tx = lim(r.width / 2, path[i][0] * MZ_K + MZ_K / 2 - rp.x);
  demoLead.ty = lim((r.height - cover) / 2, path[i][1] * MZ_K + MZ_K / 2 - rp.y);
}
const tapDemo = { el: null, ph: null, at: performance.now(), x: null, y: null, n: 0, side: '', up: false, walked: false, walkMoved: false, walkT: -1e9, sp: null, last: null, fresh: true, home: null, fastT: 0 };
// サイクル210（はじめの 1分：開いて から 手本まで）：傾きの 許可を 聞かない 端末（Android・PC）では、お米が 出て から 2秒（DEMO_IDLE_MS）待って はじめての 手本が 出て いた
// （確かめ役：390×844 で 開いて 手本まで 中央 3.06秒・3秒 以内は 10回中 3回。CPU 3倍 おそい と 4.3秒。題字が 消えて お米が 出る のは 0.6〜0.7秒 ＝ その あと 2秒 あまり 何も 起きない）。
// 直し：開いて から まだ 何も さわって いない（pointerdown・キー）・お米が 出た 所から 動いて いない（DEMO_MOVE マス・速さ DEMO_FRESH_V）間（fresh）は、待たずに 手本を 出す。
// 1度 さわった・動いた あとの「止まって いる 間の 手本」は これまでどおり 2秒（タップで 歩いた あとは 0.9秒）。手本の 形（.first・大きい 形）は かえない。
// 見回り（0.25秒おき）も、fresh で まだ 1度も 手本を 出して いない 間 だけ、絵の こまで DEMO_FAST_MS おきに 見る（道すじが できた こまに 近い 時刻で 出す）
const DEMO_FAST_MS = 50, DEMO_FRESH_V = 0.05;
function tapDemoFresh() {   // まだ 何も して いない・お米が 出た ままの 所に いる
  if (!tapDemo.fresh || rp.x === null) return tapDemo.fresh;
  if (!tapDemo.home) tapDemo.home = { x: rp.x, y: rp.y };
  if (Math.hypot(rp.x - tapDemo.home.x, rp.y - tapDemo.home.y) > DEMO_MOVE || Math.hypot(rp.vx, rp.vy) >= DEMO_FRESH_V) tapDemo.fresh = false;   // 転がった（傾き・坂）・どこかへ とんだ
  return tapDemo.fresh;
}
// 「タップ！」は指の下・左右に動く。押した瞬間の位置だけを使い、次の操作に持ち越さない。
function demoLabelAt(el, x, y) {
  if (!el.classList.contains('first')) return false;
  const r = el.getBoundingClientRect(), label = el.classList.contains('big') ? DEMO_LAB1 : DEMO_LAB;
  const left = tapDemo.side === 'lr' ? r.right + label.gap : tapDemo.side === 'll' ? r.left - label.gap - label.w : (r.left + r.right - label.w) / 2;
  const top = tapDemo.up ? r.bottom - label.top - label.h : r.top + (tapDemo.side ? label.top : label.below);
  return x >= left && x <= left + label.w && y >= top && y <= top + label.h;
}
function tapDemoTouch(e) {
  if (tapDemo.last) delete tapDemo.last.label;
  if (e && e.target === cv && tapDemo.sp && !tapDemo.el.hidden && demoLabelAt(tapDemo.el, e.clientX, e.clientY)) {
    tapDemo.sp.label = [e.clientX, e.clientY];
  }
  tapDemo.walkMoved = false;
  tapDemo.fresh = false;   // サイクル210：さわった あとは これまでどおり
  tapDemo.at = performance.now();
  if (tapDemo.el && !tapDemo.el.hidden && tapDemo.sp) tapDemo.last = { ...tapDemo.sp, at: tapDemo.at };   // サイクル206：さわって 消える 前の 置き場を おぼえる（demoTapWalk）
  tapDemoHide();
}
// サイクル214（運営者の 判断 2026-11-14「判断が いる 案は 判断不要で 進めて」・設計の 案 N1）：歩けなかった タップ（お米を つんつん・自分の マス・道の ない 所）の あと、
// 次の 手本は ふつうの 待ち（止まって DEMO_IDLE_MS 2秒）だった。iPhone は ぶるっ（vibrate）も ないので、タップして 何も 起きない 2秒に なった。
// 直し：歩けなかった タップの あとは、歩いた あとと 同じ 待ち（DEMO_TAP_MS）に する（tapDemo.walked を 立てる。手本の 形・場所は かえない）。
// 早めない：傾きの 許可を 聞いた その タップ（tiltAsk の すぐ あと）。窓が 開く タップ（その 前で return）。転がって いる 間（動けば 見回りが walked を 決めなおす）
function demoMissTap() {
  const now = performance.now();
  tapDemo.walkMoved = false;
  if (typeof tiltAsk.at === 'number' && now - tiltAsk.at < 300) { if (tapDemo.missT) { tapDemo.walked = false; tapDemo.missT = 0; } return; }   // 許可を 聞いた タップ：これまでどおり（前の 歩けなかった タップ・なぞりの 短い 待ちも 持ちこさない。レビューの 指摘）
  tapDemo.walked = true; tapDemo.missT = now;
}
function tapDemoHide() { tapDemo.sp = null; if (tapDemo.el && !tapDemo.el.hidden) tapDemo.el.hidden = true; if (tapDemo.ph && !tapDemo.ph.hidden) tapDemo.ph.hidden = true; }
const CITY_EDS = new Set(['anjo', 'hekinan', 'okazaki', 'gamagori', 'takahama', 'kota']);
// まちの 版か。window も CITY_EDS も 無い 所（関数 だけ 切りだす テスト）では false。西尾の edition.js の 'shop'・'city' は false
function cityEd() { return typeof window !== 'undefined' && typeof CITY_EDS !== 'undefined' && CITY_EDS.has(window.NSG_EDITION && window.NSG_EDITION.id); }
function tapDemoYokeru(sp) {   // 「タップ！」の 札が カードの 題に かかる とき：指す 所は そのまま、札を 逆の がわ・小さい 札に して よける。よけられなければ 変えない
  const cr = cv.getBoundingClientRect(), of = e => e && !e.hidden ? e.getBoundingClientRect() : null, sh = of($('sheet')), tb = of(tiltBtn);
  const dai = [...document.querySelectorAll('.gc-mm')].map(e => e.getBoundingClientRect()).filter(f => f.width > 20).map(f => [f.left, f.top, f.right, f.top + f.height * 0.17]);
  const H = sp.big ? DEMO_HAND1 : DEMO_HAND, L = sp.big ? DEMO_LAB1 : DEMO_LAB, q = sp.q;
  const x = sp.side === 'lr' ? q.x + H.w / 2 + L.gap : sp.side === 'll' ? q.x - H.w / 2 - L.gap - L.w : q.x - L.w / 2, y = sp.up ? q.y - L.top - L.h - H.move : q.y + (sp.side ? L.top : L.below);
  if (!dai.some(d => x < d[2] && x + L.w > d[0] && y < d[3] && y + L.h + H.move > d[1])) return;
  const box = [Math.max(0, cr.left), cr.top, Math.min(window.innerWidth, cr.right), Math.min(cr.bottom, sh && sh.height ? sh.top : cr.bottom), tb && tb.width ? [tb.left, tb.top, tb.right, tb.bottom] : null, dai];
  box.near = [];   // 手の 向きは もとの まま（指す 所と 手の 絵の 所は もう 確かめて ある）
  for (const form of sp.big ? ['big', true] : [true]) {
    const l = tapDemoLayout(q, form, tileClient(rp.x - 0.5, rp.y - 0.5), box, up => up === !!sp.up);
    if (l) { sp.side = l.side; sp.big = form === 'big'; return; }
  }
}
function tapDemoTick() {
  tiltBtnSync();
  const now = performance.now();
  // サイクル206：お米が 動いたか は、前の 見回り（0.25秒 前）からの 動きが DEMO_MOVE マスより 大きいか で 決める（下の DEMO_MOVE）
  const moved = rp.x === null || tapDemo.x === null ? rp.x !== tapDemo.x : Math.hypot(rp.x - tapDemo.x, rp.y - tapDemo.y) > DEMO_MOVE;
  tapDemo.x = rp.x; tapDemo.y = rp.y;
  if (moved) { tapDemo.at = now; tapDemo.walked = now - tapDemo.walkT < 700; }   // 転がって いる・歩いて いる（walked：さいごに 動いたのは タップ・なぞりの 歩き。歩きの 1歩は 0.18秒おき）
  if (moved) tapDemo.walkMoved = tapDemo.walked;
  if (moved) demoLead.tx = demoLead.ty = 0;   // サイクル207：動いたら 道すじの 先を 見る 分は もどす   // 転がって いる・歩いて いる（walked：さいごに 動いたのは タップ・なぞりの 歩き。歩きの 1歩は 0.18秒おき）
  const trail = typeof window !== 'undefined' && window.nsgMazePuzzle?.guide(true);
  const far = Array.isArray(trail) && typeof demoFarOn === 'function' && demoFarOn(tiltBtnWanted() && !tiltG.asked);   // 2026-12-14：着く マスを 指せる 間は ピースへの 道すじに かえない（上の demoFarOn の 注。typeof：tapDemoTick だけを 取りだす テストでも 止まらない）
  const path = far ? mzRt.path : Array.isArray(trail) ? trail : mzRt.path;
  // サイクル197（運営者の声 2026-11-10「最初の 1 タップを促す表示」「１タップを促すお手本」）：iPhone は 1回 タップしないと 傾きの 許可を 聞けない。
  // まだ 聞いて いない 間は、2秒 待たずに はじめから タップの 手本（指＋「タップ！」の 札）を 出す。タップすると 許可の 窓が 出て、手本は ふだんの 出かた（止まって 2秒）に もどる
  const first = tiltBtnWanted() && !tiltG.asked;
  // 最初の 行き先に 着く までは、タップや なぞりで 実際に 歩いた あとの 手本の 待ちを 短く する。
  const earlyWalkDemo = tapDemo.walkMoved && now - tapDemo.at >= DEMO_FIRST_WALK_MS && (mzGoalsDone() < 1 || (typeof demoNextOn === 'function' && demoNextOn()));   // 2026-12-14：安城・碧南は 3つめに 着く まで（demoNextPath の 注）
  const fresh = tapDemoFresh();   // サイクル210：まだ 何も して いない・お米が 出た 所に いる（上の tapDemo の 注）
  // まちの 版（安城・碧南・岡崎）：読む だけ の 名所の 窓が 開いて いても、止まって いれば 手本を 出す（窓の 外の 地図の タップは 窓を とじて 歩く：サイクル232）。
  //   手本の 手の まん中を 押す 人は、着いた 駅の 絵に 当たって 窓が 開き、その あと 手本が 二度と 出なかった（安城：駅に 着いた すぐ あと・40秒 見て 0回。2回中 2回）
  //   西尾の edition.js も NSG_EDITION.id（'shop'・'city'）を 入れる ので、まちの 版の 名前 3つ で 見分ける（西尾は 変えない）
  const edRead = typeof window !== 'undefined' && CITY_EDS.has(window.NSG_EDITION && window.NSG_EDITION.id) && !$('pxInfo').hidden && pxInfoReadOnly();
  const ok = active && !meiroPause && !document.hidden && rp.x !== null && mazeOn() && howtoEl.hidden && !mapCovered(false, edRead) && !tapS.goal && !!path && path.length > 1 && (typeof mzGoalStop === 'undefined' || now >= mzGoalStop.until) && (fresh || earlyWalkDemo || now - tapDemo.at >= (first ? 0 : tapDemo.walked ? DEMO_TAP_MS : DEMO_IDLE_MS));   // サイクル220：ゴールの 止めの 間は 出さない（typeof：tapDemoTick だけを 取りだす テストでも 止まらない）
  if (!ok && !moved) { demoLead.tx = demoLead.x; demoLead.ty = demoLead.y; }   // サイクル207：手本を 出さない 間（窓・せかいちず・歩いて いる・さわった すぐ あと）は、寄せて いる 地図も その 場で 止める（お米が 動いたら 上で もどす）
  const mkEls = () => {
    if (tapDemo.el) return;
    const mk = (id, t) => { const e = document.createElement('div'); e.id = id; e.setAttribute('aria-hidden', 'true'); e.textContent = t; e.hidden = true; document.body.appendChild(e); return e; };
    tapDemo.el = mk('tapDemo', '👆'); tapDemo.ph = mk('tiltHint', '📱');
  };
  // サイクル200（はじめの 1分）：めいろの とちゅうで せかいちずを 開いた 人（縁の 矢印を タップ・そばを タップして 指が ずれた）に、もどり方の 手本。
  // はかった：2つめの ゴールの あと 縁の 矢印（大きな 黄色い 矢印）を タップすると せかいちずが 開き、知らせ「👣 で めいろに もどる」が 3.8秒で 消えた あとは 何も 出ない
  // （14秒 見て いて 手本 0%。お米・旗を タップしても 何も 起きない）。止まって 2秒（はじめてのさんぽの あとは 6秒）で、指が 右上の 👣 を トンと 押す 手本を 出す。さわると 消える
  const wb = worldMode && !!G.demo && rollOn && !driving ? $('pxWorld') : null;
  if (wb) {
    const wok = active && !meiroPause && !document.hidden && rp.x !== null && howtoEl.hidden && !mapCovered() && !wb.hidden && now - tapDemo.at >= (firstWalk() ? DEMO_IDLE_MS : DEMO_WORLD_MS);
    const r = wok ? wb.getBoundingClientRect() : null, top = r && r.width ? document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) : null;
    if (!top || !wb.contains(top)) { tapDemoHide(); return; }   // ボタンが 何かの 下に かくれて いる ときは 指さない
    mkEls();
    const el = tapDemo.el;
    el.style.left = Math.round(r.left + r.width / 2) + 'px'; el.style.top = Math.round(r.top + 2) + 'px';   // 指先は ボタンの 上の はしの すぐ 下。手の 絵の まん中（指先から 20px）は、押す 動き（下へ 6px・CSS の .wb）の 間も ボタン（高さ 40px）の 中（Codex 指摘 PR #1096：前は 動きで 14px 下がり、下の「＋」に かかった）
    el.classList.remove('first', 'dn', 'lr', 'll'); el.classList.add('wb'); tapDemo.up = false; tapDemo.side = '';
    if (el.hidden) { el.hidden = false; tapDemo.n++; }
    if (!tapDemo.ph.hidden) tapDemo.ph.hidden = true;
    tapDemo.world = true; tapDemo.sp = null;
    return;
  }
  tapDemo.world = false;
  // 押して ころがして いる 間 は 手本を 出さない（自分で 遊んで 分かった 2026-12-07：傾きの 許可を まだ 聞いて いない 端末では、押しっぱなしで 転がして いる 間も「タップ！」が 指の そばに 出つづけた。
  // もう 動かせて いる 人に「タップ！」は いらない）。指を はなして 止まれば これまでどおり 出る（許可を 聞く 前の 手本は そのまま）。typeof：tapDemoTick だけを 取りだす テストでも 止まらない
  if (ok && typeof holdS === 'object' && holdS.on) { tapDemo.at = now; tapDemoHide(); return; }
  if (!ok) tapDemo.noSp = 0;
  if (!ok) { tapDemoHide(); return; }
  mkEls();
  tapDemo.noSp = tapDemo.noSp || now;   // 手本を 出したい のに 置き場が 無い まま の 始まり（置き場が 見つかれば 下で 0 に もどす。mzArriveTick：ゴールの 人の 目の前で 止まった まま に しない）
  const sp = tapDemoSpot(path, first);   // 道しるべの 3マス先（ゴールが 近ければ ゴールの マス。窓が 開く 所・地図に 収まらない 所は よける）
  if (sp && first && typeof tapDemoYokeru === 'function') tapDemoYokeru(sp);   // 札を カードの 題に かけない
  tapDemo.sp = sp ? { x: sp.q.x, y: sp.q.y } : null;
  if (tapDemo.sp && typeof demoFarOn === 'function' && (far || demoFarOn(first))) tapDemo.sp.far = true;   // 2026-12-14：着く マスを 指して いる 手本（ピースが まだ 置かれて いない 間も 同じ しるし。click が ピースへ すりかえない）
  if (tapDemo.sp && first) { const H = sp.big ? DEMO_HAND1 : DEMO_HAND; Object.assign(tapDemo.sp, { hand: H.h + H.move + H.pad, hw: H.w, dn: !!sp.up }); }   // サイクル209 の 直し：最初の 手本の 手の 絵の 四角（demoTapWalk の 助けの はんい）   // サイクル206：いま 指して いる 所（さわって 消える ときに tapDemo.last へ。demoTapWalk）
  if (!sp) demoLeadAim(path);   // サイクル207：置き場が ない：地図を 道すじの 先へ 寄せて、次の 見回りで 見える 所を さがす
  if (!sp) { if (!tapDemo.el.hidden) tapDemo.el.hidden = true; }   // 安全に 置ける 所が ない：指の 手本は 出さない（次の 見回りで さがし直す）。下の ゆれる 📱 は 出す
  else {
    tapDemo.noSp = 0;
    const q = sp.q;
    tapDemo.el.style.left = Math.round(q.x) + 'px'; tapDemo.el.style.top = Math.round(q.y) + 'px';
    if (tapDemo.el.classList.contains('compact') !== !!sp.compact) tapDemo.el.classList.toggle('compact', !!sp.compact);
    if (tapDemo.el.classList.contains('wb')) tapDemo.el.classList.remove('wb');
  if (tapDemo.el.classList.contains('first') !== first) tapDemo.el.classList.toggle('first', first);
    if (tapDemo.el.classList.contains('big') !== !!sp.big) tapDemo.el.classList.toggle('big', !!sp.big);   // サイクル209：最初の 手本の 大きい 形
    // サイクル198（はじめの 1分）：「タップ！」の 札は 指の 下に 出るので、行き先が お米の 上（上・ななめ上）だと 札が お米に かぶった
    // （なぞって 歩く 人＝click に ならず まだ 許可を 聞けて いない 人で はかった：止まった 14回の うち 10回。まっすぐ 上は お米の 半分が かくれた）。
    // 行き先が お米より 上の ときは、札を 指の よこ（お米から 遠い がわ。地図から 出る ときは 逆）に 出す。下・よこの ときは これまでどおり 指の 下（下の 欄に とどく ときは よこ）
    // 指の 絵は 先（上の はし）で 行き先を 指し、手は その 下に のびる。行き先が お米の 上だと 手が お米に のった（1マス 上：お米の 3わり。手を タップすると お米を つつく だけで 進まない）。
    // 行き先が お米より 上の ときは 指を さかさに（手は 行き先の 上・指先は 下向き。クラス dn）。向きと 札の 場所は tapDemoLayout が 決める
    if (tapDemo.up !== sp.up) { tapDemo.up = sp.up; tapDemo.el.classList.toggle('dn', sp.up); }
    if (tapDemo.side !== sp.side) { tapDemo.side = sp.side; tapDemo.el.classList.toggle('lr', sp.side === 'lr'); tapDemo.el.classList.toggle('ll', sp.side === 'll'); }
    if (tapDemo.el.hidden) { tapDemo.el.hidden = false; tapDemo.n++; }
  }
  const ph = tiltG.on;   // 傾きが 使えて いる 端末：傾ける 手本も（サイクル206：少し 傾いて いても、お米が 止まって いれば 出す）
  if (tapDemo.ph.hidden === ph) tapDemo.ph.hidden = !ph;
  if (edRead && !tapDemo.ph.hidden) tapDemo.ph.hidden = true;   // まちの 版：窓が 開いて いる 間は 📱 を 窓の 字の 上に 出さない（同じ こまの 中で もどす ので 見えない）
}
document.addEventListener('pointerdown', tapDemoTouch, { capture: true, passive: true });
function forgetDemoTap() { tapDemo.last = null; }
document.addEventListener('pointercancel', forgetDemoTap, true);
document.addEventListener('visibilitychange', forgetDemoTap);
window.addEventListener('blur', forgetDemoTap);
window.addEventListener('resize', forgetDemoTap);
window.addEventListener('keydown', tapDemoTouch, { passive: true });
setInterval(tapDemoTick, 250);
function tileClient(tx, ty) {   // 歩く地図のマスのまん中が、画面のどこか（手本の 指・台本の タップ）
  const r = cv.getBoundingClientRect(), dpr = cv.width / r.width, T = fieldT(Math.min(window.devicePixelRatio || 1, 3)), c = camTile();
  const q3 = typeof v3 !== 'undefined' && v3 && v3.live && !worldMode && v3.screen(tx + 0.5, ty + 0.5);
  if (q3 && q3[2] < 1) return { x: r.left + q3[0] / dpr, y: r.top + q3[1] / dpr };
  return { x: r.left + (cv.width / 2 + (tx + 0.5 - c.x) * T) / dpr, y: r.top + (fieldCy + (ty + 0.5 - c.y) * T) / dpr };
}
function tiltAsk(event) {   // 本当の タップで 1回だけ（画面を 最初に さわった とき・傾きの ボタン・はじめの画面の「あそぶ」・盤の めいろを 開く ボタン）。前に ことわった 人には 地図の タップでは 聞かない。拒否・例外でも タップで 遊べる。
  if (!event || !event.isTrusted || tiltG.asked || !tiltNeedsPermission()) return;   // userActivation が ない 端末でも、自動表示・合成クリックからは 求めない
  if (event.type === 'touchend') return;   // Codex 指摘（PR #1085）：聞くのは click で だけ。盤の めいろ（meiro.js）は touchend と click の 両方から 呼ぶ。touchend で 失敗すると、すぐ あとの click が 下の 間あけで 捨てられ、何回 タップしても 聞けなく なる
  if (tiltAsk.ev === event || performance.now() - (tiltAsk.at || -1e9) < 250) return;   // 同じ タップで 2回 聞かない（画面の 最初の タップと、あそぶ・盤の めいろの ボタンが 同じ click で 重なる。一時的な 失敗の やりなおしは 次の タップで）
  tiltAsk.ev = event; tiltAsk.at = performance.now();
  tiltG.asked = true; tiltG.retry = false;
  const fallback = () => G.toast('地図を タップして 遊べるよ');   // サイクル191：傾きの 許可を 聞くのは スマホ・タブレットだけ（矢印キーの 話は しない）
  const denied = () => { lsSet('nsg_tilt_ok', '0'); tiltBtnSync(); fallback(); };   // ことわった・聞けない：おぼえて、ボタンは 小さく
  const failed = e => { if (e && e.name === 'NotAllowedError') { tiltG.asked = false; tiltG.retry = true; tiltBtnSync(); fallback(); } else denied(); };   // 一時的に 操作と 認められなかったときは、次の 本当の タップで 再試行（ことわった とは おぼえない）。denied では 繰り返さない
  try { Promise.resolve(DeviceOrientationEvent.requestPermission()).then(r => { if (r === 'granted') { tiltG.granted = true; lsSet('nsg_tilt_ok', '1'); tiltReset(); tiltBtnOk(); } else denied(); }, failed); }
  catch (e) { failed(e); }
}
// サイクル195（運営者の声 2026-11-10「傾けた時に反応しなくなった。最優先で直して」「プレイスタート時にすぐ許可が出るように」）：
// サイクル194 で 地図の タップでは 許可を 聞かなく したら、iPhone では 傾きの ボタンを 押さない かぎり 傾きが ずっと 使えなく なった。
// iPhone は 本当に さわった 中で しか 許可を 聞けない（開いた だけでは 窓を 出せない）。そこで、画面の どこでも 最初に さわって 指を はなした ところで すぐ 聞く（地図で なくても よい）。
// 前に ことわった 人（nsg_tilt_ok=0）には 聞かない（傾きの ボタンで だけ）。一時的な 失敗の あとは 次に さわった ときに やりなおす。合成の イベントでは 聞かない（tiltAsk が isTrusted を 見る）
// Codex 指摘（PR #1083）：傾きの ボタンを 押した ときは ボタンに まかせる（ここで 先に 聞くと、ボタンが「もう 聞いた」と 見て 案内を 出して しまう）。
// 一時的な 失敗の やりなおしは、同じ 指の 動き（touchend の すぐ あとの click）では なく、次の タップで（0.7秒 あける）
function tiltFirstTouch(e) {
  // サイクル196（運営者の声 2026-11-10「にしおさんぽの動作許可をすぐ出して」「すぐ出るように修正」）：
  // ・前に ことわった 人にも、開く たびに 最初の タップで 1回 聞く（前は 聞かなかったので、いちど「許可しない」を 押すと 窓が もう 出なかった）
  // ・聞くのは click だけ（touchend では 聞かない）。iPhone が touchend を「さわった 操作」と 認めないと 失敗に なり、すぐ あとの click も 0.7秒の 間あけで 捨てて、いつまでも 窓が 出ない おそれが あった
  if ((tiltG.asked && !tiltG.retry) || !tiltBtnWanted()) return;
  if (e && e.target && e.target.closest && e.target.closest('#pxTilt')) return;
  if (swipeEats(e)) return;   // サイクル206：ほかの 指と 同時に ついて いた 指の click では 聞かない（置いた まま の 指を はなした だけ）。間あけにも 数えない
  if (e && e.isTrusted === false) return;   // サイクル206：作った click（置いた まま の 指が ある ときの タップ）では 聞けない。下の 0.7秒の 間あけにも 数えない（すぐ あとの 本当の タップで 聞ける）
  const now = performance.now();
  if (now - (tiltFirstTouch.at || -1e9) < 700) return;
  tiltFirstTouch.at = now;
  tiltAsk(e);
}
document.addEventListener('click', tiltFirstTouch, { capture: true, passive: true });
// 「あそぶ」ボタン（playReady）は廃止（運営者の声 2026-10-31）。傾きの許可は、傾きの ボタン（#pxTilt）を 押した ときに 聞く（サイクル194。最初の 地図タップでは 聞かない）
document.addEventListener('visibilitychange', tiltPause);
window.addEventListener('pageshow', tiltPause);
window.addEventListener('orientationchange', () => { tiltReset(); rp.vx = rp.vy = 0; });
if (screen.orientation) screen.orientation.addEventListener('change', () => { tiltReset(); rp.vx = rp.vy = 0; });
document.addEventListener('keyup', e => { const k = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[e.key]; if (k) rk[k] = 0; });
window.addEventListener('blur', () => { for (const k in rk) rk[k] = 0; tiltPause(); });
const rollBlocked = (x, y) => { const c = codeAt(Math.floor(x), Math.floor(y)); return BLOCK.has(c) && c !== C.X; };
/* ---------- 地図の めいろ（傾けて 転がすときの メインの 遊び） ---------- */
// 運営者の指示「転がす迷路はミニゲームではなくメインのゲームに」「歩く地図を めいろに」（2026-10-23）
// ・めいろの 1マス＝地図の 3×3マス。道が 2つ以上ある マス（公園・境内も）が 通路、ない マスは 壁の かたまり、水の マスも 通れない
// ・通路どうしは、さかいを 本当の 道が またいでいる ときだけ 通れる。そのうえで 32×32マスの 区域ごとに 穴ほりで 1本道の 木を えらび、
//   のこりは 細い壁で ふさぐ（ぬけ道 12%）。区域の さかいは 道が つながれば いつも 通れる（区域どうしは かならず つながる）
// ・壁が きくのは 操作して遊ぶ で 転がしている ときだけ（あるいて遊ぶ・車・せかいちず では きかない）。
//   地図が まだ 読めていない 区域と、壁の かたまりの 中から 出るときは 壁なし（とじこめない）。通路の 中の 建物の マスには ぶつからない
const MZ_K = 3, MZ_R = 32, MZ_BRAID = 0.12, MZ_PATH = new Set([C.R, C.H, C.D]);
const mzAreas = new Map();
function mazeBack() { try { return !!(G.demo && rollOn && !driving); } catch (e) { return false; } }   // せかいちずから 歩く地図に もどると めいろ（せかいちずに めいろの ゴールを 出す）
function mazeOn() { try { return !!(G.demo && rollOn && !driving && !worldMode); } catch (e) { return false; } }   // 読みこみの とちゅう（変数が まだ ない）なら めいろに しない
function mzArea(cx, cy) {   // めいろの マス (cx, cy) を ふくむ 区域（読めていなければ null）
  const rx = Math.floor(cx / MZ_R), ry = Math.floor(cy / MZ_R), key = rx + '_' + ry;
  let a = mzAreas.get(key);
  if (a) return a;
  const t0x = rx * MZ_R * MZ_K - MZ_K, t0y = ry * MZ_R * MZ_K - MZ_K, t1x = (rx + 1) * MZ_R * MZ_K + MZ_K, t1y = (ry + 1) * MZ_R * MZ_K + MZ_K;
  let ready = true;
  for (let gy = Math.floor(t0y / CHUNK); gy <= Math.floor((t1y - 1) / CHUNK); gy++) for (let gx = Math.floor(t0x / CHUNK); gx <= Math.floor((t1x - 1) / CHUNK); gx++) {
    const st = chunkState(gx, gy);
    if (st !== 'ok' && st !== 'out') { ready = false; ensureChunk(gx, gy); }   // 区域に いる 区画を 読みに いく（見えている 所の 読みこみだけでは 足りない ことがある）
  }
  if (!ready) return null;
  a = mzBuild(rx, ry); mzAreas.set(key, a);
  return a;
}
function mzCell(cx, cy) {   // マスの 種類 0 壁・1 通路・2 水 と、公園・境内の 広場か（その マスの 道で ない 地図の マスも 道あつかい）
  // 市町の版で明示された歩道橋は、斜めの角でも途切れないよう通路にする。
  if (G.CFG.bridgeCorner?.(cx, cy)) return { t: 1, plaza: false };
  let road = 0, water = 0, park = 0;
  for (let j = 0; j < MZ_K; j++) for (let i = 0; i < MZ_K; i++) {
    const c = codeAt(cx * MZ_K + i, cy * MZ_K + j);
    if (MZ_PATH.has(c)) road++; else if (c === C.A) water++; else if (c === C.P || c === C.J) park++;
  }
  return { t: water >= 5 && road < 1 ? 2 : road >= 1 || park >= 7 ? 1 : 0, plaza: park >= 7 && road < 1 };   // 道が 1つでも あれば 通路（ななめの 道で 通路が とぎれて はなれ島に ならないように）
}
function mzLinkRaw(ca, cb, ax, ay, dx, dy) {   // となりの 通路へ、さかいを 道が またいでいるか（ca・cb は mzCell）
  if (ca.t !== 1 || cb.t !== 1) return false;
  const kind = (tx, ty, cell) => { const c = codeAt(tx, ty); return MZ_PATH.has(c) ? 1 : c === C.A ? 2 : cell.plaza ? 1 : 0; };
  for (let k = 0; k < MZ_K; k++) {
    const px = dx ? ax * MZ_K + MZ_K - 1 : ax * MZ_K + k, py = dx ? ay * MZ_K + k : ay * MZ_K + MZ_K - 1;
    const kp = kind(px, py, ca), kq = kind(px + dx, py + dy, cb);
    if ((kp === 1 || kq === 1) && kp && kq) return true;
  }
  return false;
}
function mzBuild(rx, ry) {   // 区域の マスの 種類と、穴ほりで えらんだ 通れる さかい（er：右・ed：下）
  const N = MZ_R, x0 = rx * N, y0 = ry * N, cells = [], t = new Uint8Array(N * N), er = new Uint8Array(N * N), ed = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const c = mzCell(x0 + i, y0 + j); cells.push(c); t[j * N + i] = c.t; }
  const cand = [], nb = new Map();
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i;
    if (i + 1 < N && mzLinkRaw(cells[k], cells[k + 1], x0 + i, y0 + j, 1, 0)) cand.push([k, k + 1, er]);
    if (j + 1 < N && mzLinkRaw(cells[k], cells[k + N], x0 + i, y0 + j, 0, 1)) cand.push([k, k + N, ed]);
  }
  for (const e of cand) for (const [u, v] of [[e[0], e[1]], [e[1], e[0]]]) { if (!nb.has(u)) nb.set(u, []); nb.get(u).push([v, e]); }
  let sd = ((rx * 73856093) ^ (ry * 19349663) ^ 0x5bd1e995) >>> 0 || 1;   // 区域ごとに きまる（だれでも 同じ めいろ）
  const rn = () => { sd ^= sd << 13; sd >>>= 0; sd ^= sd >>> 17; sd ^= sd << 5; sd >>>= 0; return sd / 4294967296; };
  const seen = new Uint8Array(N * N), tree = new Set();
  for (const s0 of nb.keys()) {
    if (seen[s0]) continue;
    const stack = [s0]; seen[s0] = 1;
    while (stack.length) {
      const u = stack[stack.length - 1], opts = nb.get(u).filter(([v]) => !seen[v]);
      if (!opts.length) { stack.pop(); continue; }
      const [v, e] = opts[(rn() * opts.length) | 0];
      seen[v] = 1; tree.add(e); e[2][Math.min(e[0], e[1])] = 1; stack.push(v);
    }
  }
  for (const e of cand) if (!tree.has(e) && rn() < MZ_BRAID) e[2][Math.min(e[0], e[1])] = 1;
  // はなれ島を つなぐ：道の 絵が マスの さかいで そろわず、どこにも つながらない 通路の かたまりが できる（名所に とどかない）。
  // となりあう 通路どうしの さかいを、ちがう かたまりを つなぐ ときだけ あける（1本ずつ。迷路の 形は ほぼ そのまま）
  const par = new Int32Array(N * N).map((_, i) => i), find = i => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
  for (let k = 0; k < N * N; k++) { if (er[k] && t[k] === 1 && t[k + 1] === 1) par[find(k)] = find(k + 1); if (ed[k] && t[k] === 1 && k + N < N * N && t[k + N] === 1) par[find(k)] = find(k + N); }
  const extra = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i;
    if (t[k] !== 1) continue;
    if (i + 1 < N && t[k + 1] === 1 && !er[k]) extra.push([k, k + 1, er]);
    if (j + 1 < N && t[k + N] === 1 && !ed[k]) extra.push([k, k + N, ed]);
  }
  for (let k = extra.length - 1; k > 0; k--) { const m = (rn() * (k + 1)) | 0; [extra[k], extra[m]] = [extra[m], extra[k]]; }
  for (const [u, v, arr] of extra) { const a = find(u), b = find(v); if (a !== b) { par[a] = b; arr[u] = 1; } }
  // ななめに かどだけ ふれあう 通路どうし（ななめの 道は 上下左右では つながらず、はなれ島に なって 名所に とどかない：長圓寺・大浜熊野大神社）は、
  // まわりの 壁の マス 1つを 通路に して つなぐ（水の マスは 使わない）
  for (let j = 0; j + 1 < N; j++) for (let i = 0; i < N; i++) for (const sx of [1, -1]) {
    const i2 = i + sx;
    if (i2 < 0 || i2 >= N) continue;
    const k = j * N + i, m = (j + 1) * N + i2;
    if (t[k] !== 1 || t[m] !== 1 || find(k) === find(m)) continue;
    for (const c of [j * N + i2, (j + 1) * N + i]) {
      if (t[c] !== 0) continue;
      t[c] = 1;
      for (const [u, v] of [[k, c], [m, c]]) { (Math.abs(u - v) === 1 ? er : ed)[Math.min(u, v)] = 1; par[find(u)] = find(v); }
      break;
    }
  }
  return { rx, ry, x0, y0, cells, t, er, ed };
}
// 名所への 参道：道の ない 区画の 中の 名所にも とどくように、名所の マスから いちばん近い 通路まで（5マスまで）を「参道」に して 入れる。
// 参道は 通路と 参道から だけ 入れる（壁の かたまりの 中を 自由に 通りぬけない）。区域が 読めてから つくる（まだなら あとで）
let mzSpotV = -1, mzSpotCells = new Set(), mzSpotTodo = [];
function mzSpotCell(cx, cy) { return mzSpotCells.has(cx + ',' + cy); }
let mzSpotT = 0;
function mzSpotUpdate(now) {
  if (now - mzSpotT < 500) return;   // 0.5秒ごと
  mzSpotT = now;
  if (G.spotsVersion !== mzSpotV) { mzSpotV = G.spotsVersion; mzSpotCells = new Set(); mzSpotTodo = (G.spots || []).map(sp => { const t = toTile(sp.lat, sp.lng); return [Math.floor(t.x / MZ_K), Math.floor(t.y / MZ_K)]; }); }
  if (!mzSpotTodo.length || rp.x === null) return;
  const rc = Math.floor(rp.x / MZ_K), rr = Math.floor(rp.y / MZ_K), later = [];
  for (const [sx, sy] of mzSpotTodo) {
    if (Math.abs(sx - rc) > 60 || Math.abs(sy - rr) > 60) { later.push([sx, sy]); continue; }   // 近くの 名所だけ（区域を 読みに いきすぎない）
    const t0 = mzType(sx, sy);
    if (t0 < 0) { later.push([sx, sy]); continue; }
    if (t0 === 1) continue;
    const from = new Map([[sx + ',' + sy, null]]), q = [[sx, sy, 0]];
    let end = null, wait = false;
    for (let h = 0; h < q.length && !end; h++) {
      const [x, y, d] = q[h];
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
        if (from.has(k)) continue;
        const ty = mzType(nx, ny);
        if (ty < 0) { wait = true; continue; }
        from.set(k, x + ',' + y);
        if (ty === 1) { end = x + ',' + y; break; }
        if (d < 5) q.push([nx, ny, d + 1]);
      }
    }
    if (!end && wait) { later.push([sx, sy]); continue; }
    for (let k = end; k; k = from.get(k)) mzSpotCells.add(k);   // 名所の マス から 通路の となり まで
  }
  mzSpotTodo = later;
}
function mzType(cx, cy) { const a = mzArea(cx, cy); return a ? a.t[(cy - a.y0) * MZ_R + cx - a.x0] : -1; }   // -1：まだ 読めていない
function mzOpen(cx, cy, dx, dy) {   // (cx, cy) から となりの マスへ 転がって 行けるか
  const A = mzArea(cx, cy), B = mzArea(cx + dx, cy + dy);
  if (!A || !B) return true;
  const ia = (cy - A.y0) * MZ_R + cx - A.x0, ib = (cy + dy - B.y0) * MZ_R + cx + dx - B.x0;
  const sa = mzSpotCell(cx, cy), sb = mzSpotCell(cx + dx, cy + dy);
  if (A.t[ia] !== 1 && !sa) return B.t[ib] === 1 || sb;   // 壁の かたまりの 中（始めた 所が 建物の 中 など）からは 通路・参道へ だけ 出られる（かたまりの 中を 通りぬけない。ふつうは mzSnap で 通路へ もどす）
  if (B.t[ib] !== 1) return sb;   // 参道には 通路・参道から 入れる。ほかの 壁の かたまりには 入れない
  if (A.t[ia] !== 1) return true;   // 参道から 通路へ
  if (A === B) return (dx ? A.er : A.ed)[dx + dy > 0 ? ia : ib] === 1 || mzGate.has(mzGateKey(cx, cy, dx, dy));
  return true;   // 区域の さかい：となりあう 通路どうしは いつも 通れる（区域の 中の はなれ島も さかいで つながる）
}
// ゴールの 戸：ゴールの すぐ そば（まっすぐ 3マス以内）まで 来たのに、道のりが まっすぐの 4倍＋8マスより 長い ときは、
// 本当の 道が つながって いる 生け垣を 3か所まで あけて 近道に する（自分で 遊んで 分かった：らいすぴあの 店員さんが 生け垣の 向こう
// 70m に 見えて いるのに、道のりは 900m。2回 遊んで 2回とも そこで 1分 以上 止まった）。あけた 戸は とじない（足もとの 道すじが かわらない ように）
const mzGate = new Map(), MZ_GATE_NEAR = 3, MZ_GATE_MAX = 3;
mzGate.v = 0;
function mzGateKey(cx, cy, dx, dy) { return dx + dy < 0 ? mzGateKey(cx + dx, cy + dy, -dx, -dy) : cx + ',' + cy + (dx ? 'r' : 'd'); }
function mzGateRoad(x, y, dx, dy) {   // 本当の 道が さかいを またぐ 通路どうし（いまは 生け垣で とじて いても）
  if (mzType(x, y) !== 1 || mzType(x + dx, y + dy) !== 1) return false;
  const lx = dx + dy < 0 ? x + dx : x, ly = dx + dy < 0 ? y + dy : y;
  return mzLinkRaw(mzCell(lx, ly), mzCell(lx + Math.abs(dx), ly + Math.abs(dy)), lx, ly, Math.abs(dx), Math.abs(dy));
}
// パズルの近道も、地図上で道がつながっている生け垣だけを開く。
const mzPuzzleMap = {
  open: mzOpen,
  valid(x, y) {
    if (mzType(x, y) !== 1) return false;
    const p = toLatLng((x + .5) * MZ_K, (y + .5) * MZ_K);
    return G.inPlay(p.lat, p.lng);
  },
  unlock(x, y, dx, dy) {
    if (Math.abs(dx) + Math.abs(dy) !== 1 || mzOpen(x,y,dx,dy) ||
        !this.valid(x,y) || !this.valid(x+dx,y+dy) || !mzGateRoad(x,y,dx,dy)) return false;
    mzGate.set(mzGateKey(x,y,dx,dy), performance.now());
    while (mzGate.size > 24) mzGate.delete(mzGate.keys().next().value);
    mzGate.v++;
    mzRt.key = '';
    return true;
  }
};
function mzGateTry(a, b, gc, gr, inReach, L) {   // 戸を あけたら true
  const man = Math.abs(a - gc) + Math.abs(b - gr);
  if (Math.max(Math.abs(a - gc), Math.abs(b - gr)) > MZ_GATE_NEAR || L - 1 < man * 4 + 8) return false;
  const R = MZ_GATE_NEAR + 2, x0 = gc - R, y0 = gr - R, W = 2 * R + 1, N = W * W;
  const road = mzGateRoad;
  // 戸の 数の 上限を 1 から ふやしながら、上限 以内で いちばん 歩数の 少ない 道（状態＝マス×あけた 戸の 数）。歩数が まっすぐの 2倍＋4 以内なら きめる
  // （戸と 歩数を 重みに まぜて 1本 だけ えらぶと、戸が 多すぎる 道が えらばれ、上限 以内の 別の 道を 見のがした。Codex の 指摘）
  const s0 = (b - y0) * W + a - x0, G1 = MZ_GATE_MAX + 1;
  let opens = null;
  for (let lim = 1; lim <= MZ_GATE_MAX && !opens; lim++) {
    const from = new Int32Array(N * G1).fill(-2), q = [s0 * G1];
    from[s0 * G1] = -1;
    let end = -1;
    for (let h = 0; h < q.length && end < 0; h++) {   // 歩数の じゅん
      const st = q[h], u = st / G1 | 0, g = st % G1, x = u % W + x0, y = (u / W | 0) + y0;
      if (inReach(x, y)) { end = st; break; }
      for (const [dx, dy] of MZ_DIRS) {
        const nx = x + dx, ny = y + dy;
        if (nx < x0 || nx >= x0 + W || ny < y0 || ny >= y0 + W) continue;
        const ng = mzOpen(x, y, dx, dy) ? g : g < lim && road(x, y, dx, dy) ? g + 1 : -1, v = ((ny - y0) * W + nx - x0) * G1 + ng;
        if (ng < 0 || from[v] !== -2) continue;
        from[v] = st; q.push(v);
      }
    }
    if (end < 0) continue;
    const ks = [];
    let steps = 0;
    for (let v = end; from[v] >= 0; v = from[v]) {
      steps++;
      const u = from[v];
      if (v % G1 === u % G1) continue;   // 戸を あけずに 通った
      const ui = u / G1 | 0, vi = v / G1 | 0, x = ui % W + x0, y = (ui / W | 0) + y0;
      ks.push(mzGateKey(x, y, vi % W + x0 - x, (vi / W | 0) + y0 - y));
    }
    if (ks.length && steps <= man * 2 + 4) opens = ks;
  }
  if (!opens) return false;
  for (const k of opens) mzGate.set(k, performance.now());
  while (mzGate.size > 24) mzGate.delete(mzGate.keys().next().value);   // ふるい 戸から（遠くに なって いる）
  mzGate.v++;
  chordSound(); floatText('🚪 生け垣の 戸が ひらいた！ ゴールは すぐ そこ');
  return true;
}
function mzBlocked(fx, fy, x, y) {   // (fx, fy) から (x, y)（地図の マス）へ 動くと 壁に 当たるか
  const a = Math.floor(fx / MZ_K), b = Math.floor(fy / MZ_K), c = Math.floor(x / MZ_K), d = Math.floor(y / MZ_K), dx = c - a, dy = d - b;
  if (!dx && !dy) return false;
  if (Math.abs(dx) + Math.abs(dy) === 1) return !mzOpen(a, b, dx, dy);
  if (Math.abs(dx) === 1 && Math.abs(dy) === 1) return !((mzOpen(a, b, dx, 0) && mzOpen(a + dx, b, 0, dy)) || (mzOpen(a, b, 0, dy) && mzOpen(a, b + dy, dx, 0)));
  return false;
}
// ゆるい めいろ（2026-10-26 店主「直角ではなく ゆるい構造に。西尾の町に合った迷路」）
// ・どこが 通れるかは これまでと 同じ（マスと、穴ほりで えらんだ さかい）。かわるのは 通路の 形：通れる さかいで つながる マスの まん中を
//   なめらかな 線で むすんだ「道すじ」に して、お米の まん中は 道すじから MZ_TUBE マス以内だけ 動ける（筒の 中を 転がる）
// ・2つに つながる マスは 2次の B スプライン（さかいの まん中から まん中へ、マスの まん中に 引かれる 線）：直角の 曲がり角は まるい カーブに、
//   階段の ような ななめの 道（すじかいの 道・川ぞいの 道）は ななめの 一本道に なる。3つ以上の 分かれ道は まっすぐの 枝と、となりあう 枝の あいだの カーブ
// ・道すじは 通路の マスの 中に おさまる（壁の マスへ はみ出さない）ので、マスで 数える しくみ（道しるべ・カラス・米つぶ・歩数）は そのまま
const MZ_TUBE = 0.45, MZ_HALF = 1.1, MZ_HEDGE = 0.5, MZ_RUB = 0.15;
const MZ_SOFT_K = 300, MZ_SOFT_C = 6, MZ_SOFT_MAX = 0.4, MZ_DENT_K = 80, MZ_DENT_C = 3.5;   // 10/28 店主「ふわふわした ぽよんぽよんする 迷路」：ねばりを へらして よく はね返る・へこみも ぷるぷる 長めに（ばねの 強さ K は かえない：やわらかく すると ふかく しずみ、となりの 通路へ ぬける）
// （もとは K 300・C 12・DENT_C 5＝はね返り 3〜4割）   // やわらかい 生け垣：ばねの 強さ（速く 当たると 約0.2〜0.3マス めりこむ）・めりこむ ときの ねばり（はね返りは 半分ほど）・のびる 限り
// MZ_DENT_K・C：へこみの 絵の ばね（運営者「当たると 伸びて 跳ね返る」を もっと 分かりやすく：これまでは 0.1秒で もどり 目に 見えなかった。0.4秒ほど のびて、2〜3回 ぷるぷる ゆれて もどる）
const mzSoft = { on: false, x: 0, y: 0, ux: 0, uy: 0, pen: 0, dent: 0, dv: 0, vin: 0, boings: 0 };   // dent：生け垣の へこみの 絵（ばねで ついていき、はなれると ぷるんと もどる）   // MZ_RUB：生け垣に こすれる ときの すべりにくさ   // お米の まん中が 動ける はば・通路の 見た目の 半分の はば（お米の 半分 0.65 を たす）・生け垣の あつさ（地図の マス）
const mzCurveC = { key: '', m: new Map() };
function mzCurves(cx, cy) {   // マスが 受けもつ 道すじ（地図の マスの 座標の 点の 列の 配列）。区域が 読めて いなければ null
  const key = mzAreas.size + ':' + mzSpotCells.size + ':' + mzSpotV + ':' + mzGate.v;   // 区域が 読めた・参道が ふえた・ゴールの 戸が ひらいた ときは つくりなおす（となりの マスへ 通れるかが かわる）
  if (mzCurveC.key !== key || mzCurveC.m.size > 20000) { mzCurveC.key = key; mzCurveC.m.clear(); }
  const k = cx + ',' + cy;
  let out = mzCurveC.m.get(k);
  if (out) return out;
  const ty = mzType(cx, cy);
  if (ty < 0) return null;
  out = [];
  if (ty === 1 || mzSpotCell(cx, cy)) {
    const px = (cx + 0.5) * MZ_K, py = (cy + 0.5) * MZ_K, h = MZ_K / 2;
    const arms = MZ_DIRS.filter(([dx, dy]) => mzOpen(cx, cy, dx, dy)).map(([dx, dy]) => [px + dx * h, py + dy * h, dx, dy]);   // 通れる さかいの まん中
    const bez = (a, b) => { const q = []; for (let i = 0; i <= 6; i++) { const t = i / 6, s = 1 - t; q.push([s * s * a[0] + 2 * s * t * px + t * t * b[0], s * s * a[1] + 2 * s * t * py + t * t * b[1]]); } return q; };
    if (!arms.length) out.push([[px - 0.01, py], [px + 0.01, py]]);   // どこにも 通れない 通路：まるい 広場
    else if (arms.length === 2) out.push(bez(arms[0], arms[1]));
    else {
      for (const a of arms) out.push([[px, py], [a[0], a[1]]]);   // 行き止まり・分かれ道：まん中から さかいへ
      if (arms.length > 2) for (let i = 0; i < arms.length; i++) for (let j = i + 1; j < arms.length; j++) if (!(arms[i][2] * arms[j][2] + arms[i][3] * arms[j][3])) out.push(bez(arms[i], arms[j]));   // 分かれ道の 角も まるく
    }
  }
  mzCurveC.m.set(k, out);
  return out;
}
function mzNear(x, y) {   // (x, y) に いちばん近い 道すじの 点（まわり 3×3 マスから）。お米の いる マスが 読めて いなければ null（壁なし）
  const a = Math.floor(x / MZ_K), b = Math.floor(y / MZ_K);
  if (!mzCurves(a, b)) return null;
  let bd = Infinity, bx = 0, by = 0;
  for (let cy = b - 1; cy <= b + 1; cy++) for (let cx = a - 1; cx <= a + 1; cx++) {
    const cs = mzCurves(cx, cy);
    if (!cs) continue;   // となりの 区域が まだ 読めて いない マスは とばす（1つでも 読めて いないと 壁が なくなって、とじた さかいを 通りぬけた）
    for (const q of cs) for (let i = 1; i < q.length; i++) {
      const x0 = q[i - 1][0], y0 = q[i - 1][1], dx = q[i][0] - x0, dy = q[i][1] - y0, l = dx * dx + dy * dy;
      const t = l ? Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / l)) : 0, qx = x0 + dx * t, qy = y0 + dy * t, d = (x - qx) * (x - qx) + (y - qy) * (y - qy);
      if (d < bd) { bd = d; bx = qx; by = qy; }
    }
  }
  return bd < Infinity ? { d: Math.sqrt(bd), x: bx, y: by } : null;
}
const mzOnC = { key: '', m: new Map() };
function mzOn(x, y) {   // (x, y)（地図の マス）を いちばん近い 道すじの 上へ（印・足あとを 道すじに のせる）。読めて いなければ そのまま
  if (mzOnC.key !== mzCurveC.key || mzOnC.m.size > 20000) { mzOnC.key = mzCurveC.key; mzOnC.m.clear(); }
  const k = Math.round(x * 6) + ',' + Math.round(y * 6);
  let p = mzOnC.m.get(k);
  if (!p) { const q = mzNear(x, y); if (!q) return [x, y]; p = [q.x, q.y]; mzOnC.m.set(k, p); }
  return p;
}
// 道しるべ：お米の マスから 行き先（G.guide）の そばの 通路まで、めいろの 道すじ（マスの 幅さがし）。お米の マスか 行き先が かわったときだけ さがす。
// 案内の 札の 道のり（めいろで 何m）に 使い、25秒 近づけなければ 道すじの 先 8マスを 6秒 光る 点で 見せる（ふだんは 見せない：迷路を とく 楽しみを のこす）
const MZ_HALF_MIN = 12;   // 道のりの 歩数（path.length-1）が これ未満の 短い めいろには 中間の 門を 出さない
function mzHalfCell(path) {   // 道すじの まん中の マス [x,y]（コピー）。配列でない・マスが 数でない・短すぎる ときは null。純粋
  if (!Array.isArray(path) || path.length - 1 < MZ_HALF_MIN) return null;
  const c = path[Math.floor((path.length - 1) / 2)];
  return Array.isArray(c) && typeof c[0] === 'number' && typeof c[1] === 'number' && isFinite(c[0]) && isFinite(c[1]) ? [c[0], c[1]] : null;
}
const mzHalf = { gkey: '', cell: null, passed: false, at: 0, dir: [1, 0], prev: null };   // 中間の 門（セーブしない。この ゴールの 間だけ）。dir：門へ 入ってくる 向き。prev：前回 見た お米の マス（通過判定用）
function mzHalfReset() { mzHalf.gkey = ''; mzHalf.cell = null; mzHalf.passed = false; mzHalf.at = 0; mzHalf.dir = [1, 0]; mzHalf.prev = null; }
function mzHalfPassed(cell, cur, prev) {   // 門を 通ったか：いまの マスが 門の マス、または ななめ移動で 門の マスを 経由した（mzMvStep の ななめ分解＝[cur.x, prev.y] 経由）とき だけ。残りの 近さや ワープでは 通ったことに しない。純粋
  const ok = v => Array.isArray(v) && typeof v[0] === 'number' && typeof v[1] === 'number' && isFinite(v[0]) && isFinite(v[1]);
  if (!ok(cell) || !ok(cur)) return false;
  if (cur[0] === cell[0] && cur[1] === cell[1]) return true;
  if (ok(prev) && Math.abs(cur[0] - prev[0]) === 1 && Math.abs(cur[1] - prev[1]) === 1) return cur[0] === cell[0] && prev[1] === cell[1];
  return false;
}
function mzHalfCheck(now) {   // 通った 判定（毎回 軽く。マス単位で 厳密に）
  if (!mzHalf.cell || rp.x === null) return;
  const cur = [Math.floor(rp.x / MZ_K), Math.floor(rp.y / MZ_K)];
  if (!mzHalf.passed && mzHalfPassed(mzHalf.cell, cur, mzHalf.prev)) { mzHalf.passed = true; mzHalf.at = now; }
  mzHalf.prev = cur;
}
const mzRt = { key: '', path: null, best: Infinity, bestT: 0, showUntil: 0, gkey: '', retry: 0, t0: 0, len0: 0, run: { dots: 0, pads: 0, combo: 0 } };   // run：この ゴールまでの 道で ひろった ごはんつぶ・のった びゅんパネル・いちばん 長い コンボ（ゴールの ふり返りに）   // t0・len0：いまの ゴールに なった 時刻と、そのときの めいろの 道のり（ゴールの 知らせに）
const MZ_FIRST_SIMPLE = { turns: 5, branches: 4, ratio: 1.9 };   // はじめてのゴールに ふさわしい 道すじ：曲がり・分かれ道が 少なく、直線の 1.9倍まで
function mzPathShape(path, openAt) {   // 道すじ（[x,y] の 列）の 形：cells マス数・turns 向きが かわる 回数・branches 前後の ほかにも 開いている 向きが ある マスの 数（openAt(x,y,dx,dy)：開いていれば 真）
  const open = openAt || ((x, y, dx, dy) => mzType(x + dx, y + dy) >= 0 && mzOpen(x, y, dx, dy));
  let turns = 0, branches = 0, pdx = 0, pdy = 0;
  for (let i = 0; i < path.length; i++) {
    const [x, y] = path[i], nx = path[i + 1], pv = path[i - 1];
    if (nx) { const dx = nx[0] - x, dy = nx[1] - y; if (i > 0 && (dx !== pdx || dy !== pdy)) turns++; pdx = dx; pdy = dy; }
    let n = 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      if (nx && nx[0] === x + dx && nx[1] === y + dy) continue;
      if (pv && pv[0] === x + dx && pv[1] === y + dy) continue;
      if (open(x, y, dx, dy)) n++;
    }
    if (n > 0) branches++;
  }
  return { cells: path.length, turns, branches };
}
function mzFirstSimple(shape, straightM) {   // はじめてのゴールとして 単純か（straightM が 0・不明なら 比は 1）
  const L = MZ_FIRST_SIMPLE, ratio = straightM > 0 ? Math.max(0, shape.cells - 1) * MZ_K * TILE_M / straightM : 1;
  return shape.turns <= L.turns && shape.branches <= L.branches && ratio <= L.ratio;
}
const mzFirstBest = tried => tried.reduce((a, b) => (b.cells < a.cells ? b : a));   // ためした 行き先（{ g, gkey, cells }）の うち 道のりが いちばん 短い もの（同じなら 先に 出た もの）
function mzRoute(now) {
  const g = G.guide;
  if (!g || rp.x === null) { mzRt.path = null; mzRt.key = ''; return; }   // key も 消す：同じ 所・同じ 行き先に もどった とき、引きなおさず 道すじが 出ない ままに なった
  const p = toTile(g.lat, g.lng), a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K), gc = Math.floor(p.x / MZ_K), gr = Math.floor(p.y / MZ_K);
  const rch = (g.kind === 'npc' && G.guideRadius ? G.guideRadius(g) : G.reachOf ? G.reachOf(g) : 40) || 40, near = rch * 0.8 / TILE_M;   // 着いたと みなす 近さ（チェックインの 半径・人は 話しかけられる 近さより 少し 内がわ。マス）
  const inReach = (x, y) => Math.hypot(Math.max(x * MZ_K - p.x, 0, p.x - (x + 1) * MZ_K), Math.max(y * MZ_K - p.y, 0, p.y - (y + 1) * MZ_K)) <= near;   // マスの いちばん 近い 所が その 近さに 入る
  // 名所は、そのマスの 道すじ（お米が 転がれる 筒。まん中から MZ_TUBE まで）の どこかが チェックインの 半径に 入る マスまで（マスの かどだけ 近くて 道すじは 45m 以上 はなれ、生け垣の 向こうに ゴールが 見えるのに 道すじが そこで 終わり、チェックインできなかった：実データの 名所への 道すじ 125本のうち 7本）。見つからなければ これまでの 近さで
  const tubeIn = (x, y) => { const cs = mzCurves(x, y); return !cs || cs.some(q => q.some(([qx, qy]) => Math.hypot(qx - p.x, qy - p.y) <= rch / TILE_M + MZ_TUBE)); };
  const inReachT = g.kind === 'npc' ? inReach : (x, y) => inReach(x, y) && tubeIn(x, y);
  const gkey = gc + ',' + gr + ':' + (g.id || g.name || ''), key = a + ',' + b + '>' + gkey + '#' + mzSpotV + ':' + mzSpotCells.size;   // 参道が ふえたら さがしなおす（名所の ゴールは 参道が できる まで 通れず、道のりが なし・遠回りのまま 残った）。ゴールの マスと 名前（同じ マスに 2つの ゴールが つづくと、かわった ことに 気づかず、「🏁 つぎの ゴール」も 時計の やりなおしも なかった：西尾城跡の ガイドさん → 旧近衛邸の お姉さん）
  if (gkey !== mzRt.gkey) {   // ゴールが かわった（着いて 次の 行き先に なった など）：前の ゴールも 2分 おぼえる（チェックインは 行き先が かわった あとに なる）
    if (rp.x !== null) mzMvStep(mzMv, Math.floor(rp.x / MZ_K), Math.floor(rp.y / MZ_K), now);   // 着いた こまの 移動まで 前の ゴールに 数えてから（足あとの 数えは この あと）
    if (mzRt.gid) mzRt.prev = { id: mzRt.gid, t0: mzRt.t0, len0: mzRt.len0, warp: mzRt.warp, at: now, sec: mzRt.t0 ? (now - mzRt.t0) / 1000 : 0, moves: mzMv.n, run: { ...mzRt.run }, chase: !mzRt.warp && mzChaseLive(), rescue: !mzRt.warp && mzRescueLive() };   // chase：夕立雲に つかまらずに 着いた（逃げきりの 札の もと）。moves：通った マスの 数（同じ マスを また 通っても 数える。まよわず 来られたか）
    mzMvReset(mzMv);   // 着いた ときの 時間で 止める（チェックインまでに 窓を 読む 時間を 足さない）
    mzRt.warp = false; mzRt.run = { dots: 0, pads: 0, combo: 0 }; mzPad.chain = mzPad.best = 0;   // びゅんの れんさも この道の 間だけ
    mzFruitReset();   // くだものは 迷路（ゴール）ごとに はじめから
    mzPieceReset();   // 地図ピースも 迷路（ゴール）ごとに はじめから
    mzViewReset();   // 見晴らし台も 迷路（ゴール）ごとに はじめから
    mzCacheReset();   // かくし宝箱も 迷路（ゴール）ごとに はじめから
    mzQuestReset();   // どうぐクエストも 迷路（ゴール）ごとに はじめから
    mzDinoReset();   // きょうりゅうの あしあとも 迷路（ゴール）ごとに はじめから
    mzChaseReset();   // 夕立雲も 迷路（ゴール）ごとに はじめから
    mzEnergyRebase();   // さんぽエネルギーは 歩くこと自体で 貯まるため ゴールが かわっても steps は もちこす（位置だけ 数えなおす）
    mzPurifyReset();   // 浄化マスも 迷路（ゴール）ごとに はじめから（浄化した 金の 花も 消える）
    mzRescueReset();   // 救助クエストも 迷路（ゴール）ごとに はじめから（ついてきた お米も 消える。着いた ゴールの 支払いは prev.rescue で）
    mzBrigadeReset();   // おとも旅団も 迷路（ゴール）ごとに はじめから（集めた おともも 消える）
    mzTorchReset();   // たいまつも 迷路（ゴール）ごとに はじめから（持っている 明かりも 消える）
    mzMini.seen.clear();   // 探索マップの 見えた しるしも ゴールごとに はじめから
    mzTrail.clear();   // 足あとは いまの ゴールへの ぶんだけ
    mzCubeReset();   // 回転キューブも 迷路（ゴール）ごとに はじめから（組み上がった 金の キューブも 消える）
    mzTiles.clear();   // はまった タイルも ゴールごとに はじめから
    mzHalfReset();   // 中間の 門も ゴールごとに はじめから
    const bc = npcBump.carry; if (bc) npcBump.carry = bc.from === mzRt.gkey ? { id: bc.id, to: gkey } : null;   // ゴールの 人に 着いて 話した：あいさつ ずみは その すぐ 次の ゴールへ だけ もちこす（動く 前に 行き先を また かえたら すてる）
    mzRt.gkey = gkey; mzRt.best = Infinity; mzRt.bestT = now; mzRt.showUntil = 0; mzRt.hints = 0; mzRt.t0 = now; mzRt.clockT = now; mzRt.len0 = 0; mzRt.touched = false;
    mzNext.name = g.name || '';   // にしおサイクル146（F3）：つぎのゴールの札は出さない（want を 立てない）
  }
  mzRt.gid = g.id || g.name;
  mzHalfCheck(now);
  if (key === mzRt.key && !(mzRt.retry && now > mzRt.retry)) return;
  mzRt.key = key; mzRt.retry = 0;
  let x0, y0, W, from, end = -1, unk = false, seen = 0, capHit = false;   // seen：出発点から たどれた マスの 数（小さければ 出発点が 行き止まり・島の 中）
  for (const pad of [30, 60, 120]) {   // 30マスの 外まわりで 見つからなければ 60マス・120マスまで ひろげる（長圓寺 → 平原の滝：連結の 道は 30マスの 外を 大きく まわる 286マス。衣崎海岸（一色干潟）→ 吉良饗庭塩の里 など 4〜8km：川を 大きく まわる 428〜690マスで 60マスでは 届かず 道すじが 出なかった。ひろげても 上限は 同じ）
    x0 = Math.min(a, gc) - pad; y0 = Math.min(b, gr) - pad;
    const x1 = Math.max(a, gc) + pad, y1 = Math.max(b, gr) + pad; W = x1 - x0 + 1;
    if (W * (y1 - y0 + 1) > 160000) { if (pad === 30) { mzRt.path = null; return; } break; }   // 遠すぎる（10km ほど）：さがさない
    from = new Int32Array(W * (y1 - y0 + 1)).fill(-2);
    const q = [(b - y0) * W + a - x0];
    from[q[0]] = -1;
    let capped = false, loose = -1;
    for (let h = 0; h < q.length; h++) {
      if (h >= 60000) { capped = true; break; }
      const i = q[h], x = i % W + x0, y = (i / W | 0) + y0;
      if (inReachT(x, y)) { end = i; break; }   // 行き先の チェックインの 近さに 入る マスまで
      if (loose < 0 && inReach(x, y)) loose = i;   // 道すじが 半径に 届かない マス（見つからない ときの 代わり）
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < x0 || nx > x1 || ny < y0 || ny > y1) continue;
        const j = (ny - y0) * W + nx - x0;
        if (from[j] !== -2) continue;
        if (mzType(nx, ny) < 0) { unk = true; continue; }   // まだ 読めていない 区域は 通らない（道のりが 分からない。読みに いって あとで さがしなおす）
        if (!mzOpen(x, y, dx, dy)) continue;
        from[j] = i; q.push(j);
      }
    }
    if (end < 0) end = loose;
    seen = q.length; capHit = capped;
    if (end >= 0 || capped) break;   // 見つかった・上限に 当たったら ひろげない
  }
  if (end < 0) {
    mzRt.path = null;
    if (mzRt.unkKey !== gkey) { mzRt.unkKey = gkey; mzRt.unkT = now; }
    // まだ 読めて いない 区画が はしに 少し でも あると、行けない 行き先（くらがり渓谷 → 水晶山）を いつまでも さがしなおし、点線が ずっと 出なかった（2026-12-29）。12秒 さがして 無ければ 下で ほかの 行き先に かえる
    if (unk && now - mzRt.unkT > 12000 && seen >= 600) unk = false;
    if (unk) mzRt.retry = now + 1500;
    else if (!capHit && seen >= 600 && G.guideNoPath) G.guideNoPath(g);   // 出発点の まわりは 広いのに 行き先へ 届かない（はなれ島・行き止まり）：行き先を ほかの 候補に かえる（出発点が 島の 中なら かえない）
    // 選びなおしは 30秒に 3回まで。ひらいた すぐ あとは はじめての ゴールの 選びなおしで 使いきり、ここで ことわられると 二度と 選びなおさなかった（2026-12-29）。ことわられたら 10秒 おいて また たのむ（同じ 行き先では 4回まで）
    if (!unk && !capHit && seen >= 600) {   // 行き先が かわって いれば gkey が ちがうので、この 待ちは 使われない
      if (mzRt.askKey !== gkey) { mzRt.askKey = gkey; mzRt.askN = 0; }
      if (mzRt.askN++ < 4) mzRt.retry = now + 10000;
    }
    return;
  }
  const path = [];
  for (let i = end; i >= 0; i = from[i]) path.push([i % W + x0, (i / W | 0) + y0]);
  mzRt.path = path.reverse();
  // ひらきなおした とき：前から 向かって いた 行き先は、選びなおさない（はじめての ゴールに 着く 前に ひらきなおすと、だまって 別の 行き先に かわって いた。2026-12-29 に 遊んで 見つけた）
  if (!mzRt.opened) {
    mzRt.opened = true;
    const was = typeof window !== 'undefined' && window.nishioGo && window.nishioGo.state && window.nishioGo.state.guide;
    if (was && was.id === g.id && was.t < performance.timeOrigin) mzRt.simpleKey = gkey;   // この 画面を ひらく 前に 決まった 行き先
  }
  if (mzRt.simpleKey !== gkey) {   // はじめてのゴールだけ：道すじが 曲がり・分かれ道だらけなら 1回だけ 選びなおす（できなければ そのまま）
    mzRt.simpleKey = gkey;
    if (mzGoalsDone() < 1 && G.guideNoPath) {
      const sm = G.dist && G.me ? G.dist(G.me, g) : 0;
      const kept = !!(G.guideKept && G.guideKept());   // 自分で 選んだ・人の すすめの 行き先：前に ためした 候補へ もどさない（ためした 記録も すてる）
      if (kept || mzFirstSimple(mzPathShape(mzRt.path), sm)) mzRt.firstTried = null;   // 単純な 道に 決まった：ためした 記録は もう 使わない
      else {
        // サイクル189（はじめの 1分）：選びなおしで 遠く しない。自分で 遊んで 分かった：はじめの 場所（西尾駅の 南）では 近くの 候補が どれも「単純」で なく、
        // 西尾駅（道のり 408m）→ 公園 → 学生 → 伊文神社の 人（まっすぐ 834m・道のり 2.3km）と 1秒で 4回 かわり、はじめての ゴールまで 道すじどおりに 転がしても 2分 より 長く かかった。
        // 選びなおしは 近く（はじめての ゴールの 帯）の 中だけ。ためした 中に 単純な 道が なければ、道のりが いちばん 短い ものに もどす
        const tried = mzRt.firstTried || (mzRt.firstTried = []);
        tried.push({ g, gkey, cells: mzRt.path.length });
        if (G.guideNoPath(g, true)) return mzRoute(now);   // サイクル191：つぎの 候補も 同じ こまの 中で ためす（旗・矢印・道しるべが 0.3秒の 間に 3か所へ とばない。地図が まだ 読めて いない 候補は 次の こまで）
        const best = mzFirstBest(tried);
        mzRt.firstTried = null;
        if (best.gkey !== gkey && G.setGuide) { const { t, ...bg } = best.g; mzRt.simpleKey = best.gkey; mzRt.key = ''; G.setGuide(bg); return mzRoute(now); }
      }
    }
  }
  const L = mzRt.path.length;
  if (!mzRt.len0) mzRt.len0 = L;
  if (mzHalf.gkey !== gkey) {   // 道すじが はじめて 決まった とき だけ 門の マスを 固定（あとの さがしなおしでは 動かさない）
    mzHalf.gkey = gkey; mzHalf.cell = mzHalfCell(mzRt.path);
    if (mzHalf.cell) { const i = Math.floor((mzRt.path.length - 1) / 2), q = mzRt.path[i - 1] || mzRt.path[i], r = mzRt.path[i]; mzHalf.dir = r[0] === q[0] && r[1] === q[1] ? [1, 0] : [Math.sign(r[0] - q[0]), Math.sign(r[1] - q[1])]; mzHalf.prev = [a, b]; }   // 向きは 入ってくる 一辺だけ（曲がり角でも 斜めに しない・幅を 一定に）
  }
  mzHalfCheck(now);
  if (L !== mzRt.shownLen && G.renderGuide) { mzRt.shownLen = L; G.renderGuide(); }   // 案内の 札の 道のり（🌀）を すぐ かえる
  if (L < mzRt.best) { mzRt.best = L; mzRt.bestT = now; }
  if (mzRt.gated !== gkey && mzGateTry(a, b, gc, gr, inReachT, L)) { mzRt.gated = gkey; mzRt.key = ''; if (mzHalf.gkey === gkey && !mzHalf.passed) { mzHalf.gkey = ''; mzHalf.cell = null; mzHalf.prev = null; } }   // ゴールの 戸（1つの ゴールに 1回）。道のりは 次の こまで さがしなおす。戸で 道すじが 変わる 場合は 門の 固定を やりなおす（次の さがしなおしで 決め直す）
}
// ゴールに 着いたら、そのまま ゴール（自分で 遊んで 分かった：ゴールの 輪に 入っても、下の 札を タップしないと「🏁 ゴール！」に ならず、
// 時計も 動いた まま。人が ゴールの ときは 30m まで 近づかないと 話せないのに、道すじは 32m で 止まって いた）。
// 名所：めいろの ゴール（いま・2分 以内の 前の ゴール）の チェックインの 近さに 入ったら、1回だけ ひとりでに その 名所で チェックイン
// （そばに ほかの 注目スポットが あって、下の 札が そちらを さしていても）。人：話せる 近さに 入ったら 話しかける
// 窓・ごほうび（読みこみ中・出す 予約も）・あそびかた・人の 話の 間は 待つ。待って いる 間は、前の ゴールを おぼえる 2分も 止める
// （着いて すぐ 窓が 出て、2分 読んでから とじても、その ゴールで チェックインできる）
const mzArrive = { done: '', t: 0, last: 0, call: '' };
const DEMO_NOSPOT_MS = 3000;
const MZ_NEAR_STOP_MS = 2500;   // 人の ゴールの 1歩 手前で お米が 動かない まま この 時間 たったら、着いた あつかい（mzArriveTick の oneLeft）
function mzArriveTick(now) {
  const gap = mzArrive.last ? now - mzArrive.last : 0;
  mzArrive.last = now;
  if (mzArrive.call && $('pxInfo').hidden && !sight.n) { G.callNpc(null); mzArrive.call = ''; }   // 話の 窓を とじたら、近くで 話せる あつかいを やめる
  if (!rollOn || !G.demo || !G.me || !G.checkinSpot) return;
  if (gap > 1000 || mapCovered() || !howtoEl.hidden || sightBusy() || (G.rewardSoon && G.rewardSoon())) { if (mzRt.prev) mzRt.prev.at += gap; return; }
  if (now - mzArrive.t < 300) return;
  mzArrive.t = now;
  const pv = mzRt.prev, cands = [[mzRt.gid, mzRt.t0], pv && now - pv.at < 120000 ? [pv.id, pv.t0] : null];
  for (const c of cands) {
    if (!c || !c[0] || !c[1]) continue;
    const key = 's:' + c[0] + ':' + c[1];
    if (mzArrive.done !== key && G.checkinSpot(c[0])) {
      mzArrive.done = key;
      // まちの版には西尾のゴール時計がない。共通の到着判定から最初の宝箱へつなぐ。
      if (typeof window !== 'undefined') { if (typeof demoNextEd === 'function' && demoNextEd()) window.nsgMazePuzzle?.flag?.(); else window.nsgMazePuzzle?.arrive?.(); }   // 2026-12-14：安城・碧南の 2つめ・3つめ の 間は ピースへ もどさない（demoNextOn の 注）
      return;
    }
  }
  const g = G.guide;
  // 名所・きょうの カード：道すじの おわり（ゴールの 近さに 入る マス）に 着いた のに、マスの まん中の お米は 近さより 少し 遠い ことが ある
  // （2026-12-10 の 検証：844×390 の 3つめの ゴール「西尾駅 52m」で 手本も 点線も 出ず 97秒 止まった。2回中 2回）。人の ゴール と 同じく、道すじの おわりに 着いたら 着いた あつかい に する
  // 人の ゴール だけ：のこり 1歩で お米が MZ_NEAR_STOP_MS 動かない ときも 着いた あつかい（2026-12-28 に 遊んで 見つけた：一色の 諏訪神社の おじいさんの 1歩 手前で、つぎの マスが お米の 足もとに 重なり、
  // 何回 タップしても「道をタップして進もう」だけ で 進めなかった。手本が 宝箱への 道を 指して いる 間は 下の stuck も きかない）
  const skip = now - (mzArrive.seen || now); mzArrive.seen = now;
  if (skip > 1000) mzArrive.stillT += skip;   // 窓が 出て いた 間（ここまで 来ない）は、止まって いた 時間に 数えない
  if (rp.x !== mzArrive.px || rp.y !== mzArrive.py) { mzArrive.px = rp.x; mzArrive.py = rp.y; mzArrive.stillT = now; }
  const oneLeft = !!(mzRt.path && mzRt.path.length === 2 && now - mzArrive.stillT >= MZ_NEAR_STOP_MS);
  if (g && g.kind !== 'npc' && G.guideEnd && mzRt.path && mzRt.path.length <= 1 && mzRt.gid === g.id && !tapS.goal) G.guideEnd(g.id);
  // 人：話せる 近さ（30m）に 入ったか、めいろの 道すじの おわり（ゴールの 近さに 入る マス）に 着いたら。道すじは マスの いちばん 近い 所で 着いたと みなすので、
  // マスの まん中の お米は 30m より 少し 遠い ことが ある（遊び手が 32m で 止まった）。その ときは 呼びとめと 同じ ように 近くで 話せる あつかいに する
  if (g && g.kind === 'npc' && $('pxInfo').hidden) {
    // 2026-12-10 の 検証：ゴールの 人（伊文神社の おばあさん）の 1歩 手前で、のこりの マスが ぜんぶ「タップで 窓が 開く 所」に 入り、手本を 置けず 100秒 以上 何も 指さなかった（4回中 4回）。
    // 手本を 出したい のに 置き場が 無い まま DEMO_NOSPOT_MS たち、道すじの のこりが 1歩 なら、道すじの おわりに 着いた とき と 同じ あつかい（その 人が 寄って きて 話す）
    const stuck = !!(tapDemo.noSp && now - tapDemo.noSp >= DEMO_NOSPOT_MS && mzRt.path && mzRt.path.length === 2);
    const near = G.dist(G.me, g) <= G.guideRadius(g), end = !!(mzRt.path && (mzRt.path.length <= 1 || stuck || oneLeft) && mzRt.gid === g.id);
    const key = 'n:' + g.id + ':' + mzRt.t0, n = (G.npcs || []).find(x => x.id === g.id);
    if (n && (near || end) && mzArrive.done !== key) {
      mzArrive.done = key; if (!near) { G.callNpc(n.id); mzArrive.call = n.id; } openNpc(n);
      // こつんで 話した ときと 同じく、はなれるまで もう 話しかけない。話で ゴールが 次へ かわっても、次の ゴールへ 向かう 間は あいさつ ずみ（自分で 遊んで 分かった：とじて 2秒で 同じ 人の 窓が また 開いた）
      Object.assign(npcBump, { id: n.id, x: Math.floor(rp.x), y: Math.floor(rp.y), carry: { id: n.id, from: mzRt.gkey } });
    }
  }
}
function mzHintTick(now) {   // 25秒 行き先に 近づけていない（めいろの 道のりが へらない）ときだけ 道すじを 見せる（おたすけの ときは いつも 出ているので いらない）
  if (!mzRt.path || mzRt.path.length < 3 || now < mzRt.showUntil || mzHelpOn()) return;
  if (!mzRt.touched) { mzRt.bestT = now; return; }   // にしおサイクル126：まだ 手で 動かして いない（開いて 眺めている だけ）なら 迷っていない。25秒は 手で 動かしはじめてから 数える
  if (now - mzRt.bestT > 25000) {
    mzRt.showUntil = now + 6000; mzRt.bestT = now; mzRt.hints = (mzRt.hints || 0) + 1;
    // にしおサイクル146（F3）：知らせは 出さない。光る 点だけ（毎回 出す）
  }
}
// めいろの おたすけ（運営者の声「迷路初心者でもわかりやすく」）：ゴールへの 道しるべを いつも 出し、行き止まりの マスに ✕。
// はじめは 自動（めいろの ゴールに 3回 着くまで）。せっていの「🧭 めいろの おたすけ」で いつも オン／オフ（nsg_mzhelp：'on'・'off'・なし＝自動）
const MZ_HELP_N = 3, mzHelp = { told: false, dots: 0, dead: 0, offered: false, helpToast: false };   // offered：まよった ときに おたすけを すすめた
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* noop */ } };
const mzGoalsDone = () => Number(lsGet('nsg_mzgoals', '0')) || 0;
function mzHelpOn() { const m = lsGet('nsg_mzhelp', 'auto'); return m === 'on' || (m !== 'off' && mzGoalsDone() < MZ_HELP_N); }
function mzHelpSync() { const t = $('mzHelpToggle'); if (t) t.checked = mzHelpOn(); }
function mzHelpGoal() {   // めいろの ゴールに 着いた：3回目で 自動の おたすけは おしまい（知らせる）
  const n = mzGoalsDone() + 1;
  lsSet('nsg_mzgoals', String(n));
  firstWalkBtns();
  if (n === MZ_HELP_N && lsGet('nsg_mzhelp', 'auto') === 'auto') mzHelp.helpToast = true;   // 知らせは 区切りが 終わってから（mzHelpToastTick）
  mzHelpSync();
}
if ($('mzHelpToggle')) { mzHelpSync(); $('mzHelpToggle').addEventListener('change', e => { lsSet('nsg_mzhelp', e.target.checked ? 'on' : 'off'); mzHelp.told = true; dirty = true; }); }   // せっていの「🧭 めいろの おたすけ」
// めいろの カラス（運営者の指示「敵も迷路に追加」）：めいろの 通路を うろうろし、近づくと お米を 追いかけて つつきに くる。
// 当たると お米は はじき飛ばされ、時計が 5秒 すすむ（★が へる ことも）。カラスは 飛んで いき、しばらく すると 別の 所に もどる
// ・お米の まわり（めいろの 12〜22マス）に 3羽まで。お米の ほうが 速いので 逃げきれる。おたすけ中（はじめの 3回）は 1羽で ゆっくり
// ・窓・あそびかた・人の 話の 間は 止まる。せっていの「🐦 めいろの カラス」で 出さない ことも できる（nsg_mzcrow：'off'）
// ・かかし（ほかの 迷路ゲームの「とると 立場が 入れかわる」しくみ）：カラスが いると、お米の 近くの 通路に かかしが 立つ。とると 8秒、
//   カラスが こわがって にげる（青く ふるえ、おそく なる。おわりの 2秒は ちかちか）。その あいだに さわると おいはらえる（+3pt。時計は すすまない）
const mzCrow = { list: [], last: 0, hitT: 0, next: 0, hits: 0, seq: 0, shoo: 0 };   // hits・hitT：つつかれた 数・時刻（にしおサイクル119 から つつかないので いつも 0。テスト用の API が ふれるので のこす）
const mzScare = { cx: 0, cy: 0, on: false, t0: 0, until: 0, next: 0, told: false, got: 0 };   // on：かかしが 立っている。until：こわがる 時間の おわり
const MZ_SCARE_MS = 8000;
const mzCrowOn = () => lsGet('nsg_mzcrow', 'on') !== 'off';
const MZ_DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
function mzCrowSpawn(rc, rr) {
  for (let t = 0; t < 40; t++) {
    const a = Math.random() * Math.PI * 2, d = 12 + Math.random() * 10, cx = Math.round(rc + Math.cos(a) * d), cy = Math.round(rr + Math.sin(a) * d);
    if (mzType(cx, cy) !== 1 || mzCrow.list.some(c => Math.abs(c.cx - cx) + Math.abs(c.cy - cy) < 4)) continue;
    return { id: ++mzCrow.seq, cx, cy, nx: cx, ny: cy, t: 1, dx: 0, dy: 0, chase: false };
  }
  return null;
}
function mzCrowStep(c, rc, rr) {   // つぎの マス：ひきかえさずに うろうろ（にしおサイクル119：お米を 追いかけない・つつかない。雲と 同じ ただ いる 景色。かかしを こわがって にげるのは そのまま）
  const open = MZ_DIRS.filter(([dx, dy]) => mzOpen(c.cx, c.cy, dx, dy) && mzType(c.cx + dx, c.cy + dy) === 1);
  if (!open.length) return [0, 0];
  c.chase = false;
  if (c.scared) {   // かかしを こわがって いる：お米から いちばん 遠く なる 向きへ（行き止まりで なければ ひきかえさない）
    const fw = open.filter(([dx, dy]) => !(dx === -c.dx && dy === -c.dy)), cand = fw.length ? fw : open;
    const far = ([dx, dy]) => Math.abs(c.cx + dx - rc) + Math.abs(c.cy + dy - rr) + Math.random() * 0.5;
    return cand.reduce((a, b) => (far(b) > far(a) ? b : a));
  }
  const fw = open.filter(([dx, dy]) => !(dx === -c.dx && dy === -c.dy));
  const pick = (fw.length ? fw : open)[Math.floor(Math.random() * (fw.length ? fw : open).length)];
  return pick;
}
function mzCrowTick(now) {
  const gap = mzCrow.last ? now - mzCrow.last : 0, dt = Math.min(0.1, gap / 1000);
  mzCrow.last = now;
  if (!mzCrowOn() || rp.x === null) { mzCrow.list.length = 0; mzScare.on = false; mzScare.until = 0; return; }
  if (cubeFirstGoal()) return;   // にしおサイクル134：めいろの はじめての ゴールに 着くまで（最初の 1分）は カラスを 湧かせない（かかしは カラスが いる ときだけ なので 連動して 出ない。2回目からは これまでどおり）
  if (gap > 1000 || mapCovered() || !howtoEl.hidden || sightBusy()) { if (mzScare.until > now - gap) mzScare.until += gap; return; }   // 窓・あそびかた・人の 話の 間は 止まる（かかしの 時間も 止める。画面が かくれて こまが とんだ ときも、前の こまで 効いていれば のばす）
  const rc = Math.floor(rp.x / MZ_K), rr = Math.floor(rp.y / MZ_K), help = mzHelpOn(), max = help ? 1 : 3, spd = help ? 0.9 : 1.5;
  mzCrow.list = mzCrow.list.filter(c => Math.abs(c.cx - rc) + Math.abs(c.cy - rr) < 34);   // 遠くへ はなれた カラスは いなくなる
  if (mzCrow.list.length > max) mzCrow.list = mzCrow.list.sort((a, b) => (Math.abs(b.cx - rc) + Math.abs(b.cy - rr)) - (Math.abs(a.cx - rc) + Math.abs(a.cy - rr))).slice(0, max);   // おたすけに なったら 羽数も へらす（近い カラスから 飛んで いく）
  if (mzCrow.list.length < max && now > mzCrow.next) { const c = mzCrowSpawn(rc, rr); if (c) mzCrow.list.push(c); mzCrow.next = now + 1500; }
  mzScareTick(now, rc, rr);   // かかしを とった フレームから こわがる（同じ フレームに さわっても 当たらず おいはらう）
  const fx = rp.x / MZ_K, fy = rp.y / MZ_K, scared = now < mzScare.until;
  for (const c of mzCrow.list.slice()) {
    if (c.scared !== scared) { c.scared = scared; if (scared && (c.dx || c.dy)) { [c.cx, c.nx] = [c.nx, c.cx]; [c.cy, c.ny] = [c.ny, c.cy]; c.t = 1 - c.t; c.dx = -c.dx; c.dy = -c.dy; } }   // こわがった とたんに ふりむいて にげる
    c.t += dt * spd * (scared ? 0.7 : 1);
    while (c.t >= 1) {
      c.cx = c.nx; c.cy = c.ny;
      const [dx, dy] = mzCrowStep(c, rc, rr);
      c.dx = dx; c.dy = dy; c.nx = c.cx + dx; c.ny = c.cy + dy;
      c.t = dx || dy ? c.t - 1 : 0;
      if (!dx && !dy) break;
    }
    const x = c.cx + (c.nx - c.cx) * c.t + 0.5, y = c.cy + (c.ny - c.cy) * c.t + 0.5, d = Math.hypot(fx - x, fy - y);
    if (scared && d < 0.6) mzCrowShoo(c, now);   // つつかない（にしおサイクル119）：当たっても はじかれず・ぶるっとせず・知らせも 出ない。かかしで 青く なった カラスを おいはらうのは そのまま
  }
}
function mzScareTick(now, rc, rr) {   // かかし：カラスが いる ときだけ、お米から めいろの 6〜14マスの 通路に 1つ 立てる。とったら 45秒 たつまで 次は 立たない
  if (mzScare.on) {
    if (Math.abs(mzScare.cx - rc) + Math.abs(mzScare.cy - rr) > 34 || now - mzScare.t0 > 60000) { mzScare.on = false; mzScare.next = now + 5000; return; }   // 遠く はなれた・60秒 とられなかった（行けない 所 など）：たおして 別の 所に
    if (mzScare.cx === rc && mzScare.cy === rr) {   // とった
      mzScare.on = false; mzScare.until = now + MZ_SCARE_MS; mzScare.next = now + 45000; mzScare.got++;
      riceSay('かかし だ！', 1600, 'happy');   // お米の 吹き出し（ばねの「ばね だ！✨」と そろえる。10/29 店主「素朴な 可愛い キャラクターとの 対話を 軸に」）。のこりの 秒は 時計の 下の 札、何が おきるかは はじめての 知らせ だけ（同じ ことを 3か所で 言っていた。運営者の声「文字は 少なく」2026-10-29）
      // はじめての ときの 知らせは、浮かぶ 文字（カラスが ○秒 にげる）と 時計の 下の のこりの 札に ない ことだけ（同じ「にげる」を 3か所で 言っていた。自分で 遊んで 分かった）。
      // かかしと 青く なる ことの つながりは のこす（はじめての 人に 何で 青く なったか 分かる ように。Codex の 指摘）
      if (!mzScare.told) { mzScare.told = true; G.toast('🐦 かかしで 青く なった カラスに さわると おいはらえる（+3pt）'); }
      grainSound(); dirty = true;
    }
    return;
  }
  if (!mzCrow.list.length || now < mzScare.next || now < mzScare.until) return;
  mzScare.next = now + 3000;
  for (let t = 0; t < 30; t++) {
    const a = Math.random() * Math.PI * 2, d = 6 + Math.random() * 8, cx = Math.round(rc + Math.cos(a) * d), cy = Math.round(rr + Math.sin(a) * d);
    if (mzType(cx, cy) !== 1 || mzGrainAt(cx, cy) || mzCrow.list.some(c => Math.abs(c.cx - cx) + Math.abs(c.cy - cy) < 3)) continue;
    Object.assign(mzScare, { cx, cy, on: true, t0: now });
    return;
  }
}
// ばねの わざ（2026-10-27 店主「迷路の壁が伸びて跳ね返って加速するスキル」）：通路に ときどき ばねが 1つ 出る。とると しばらく、
// 生け垣から はなれる ときに 当たった 速さより 速く（MZ_SPRING_E 倍。いちばん速い 速さ ROLL_MAX まで）はね返る。ふだんの 生け垣は かわらない（4割ほど）
const MZ_SPRING_MS = 12000, MZ_SPRING_E = 1.3;   // わざの 長さ・はね返りの 強さ（数字は 仮。店主に 聞く）
const mzSpring = { cx: 0, cy: 0, on: false, t0: 0, until: 0, next: 0, told: false, got: 0, boosts: 0, last: 0, chain: 0, at: 0, best: 0 };   // chain：いつも 1 以下（はね返りは 何回 つづいても 同じ おだやかな ぽよん。数えない）。best：つかわない（互換）。at：さいごに はね返った 時刻
function mzSpringShot() {   // ばねショット：もう 何も 出さない。はね返った 直後に 急いで とっても ゆっくり とっても 同じ 通常の 反応だけ（タイミングでは 何も 変わらない／急がせない。サイクル77・スナフキン：ムーミン谷のメロディ）
  mzSpring.at = 0;
}
function mzSpringChain(now) {   // ばねの はね返り：何回 つづいても いつも 同じ 小さな 緑の きらきら 5つ だけ（数えず、音も 高くならず、吹き出しも 出さない）。at は 最後に はね返った 時刻の 記録だけ（ばねショットは もう 判定に 使わない）
  mzSpring.chain = 1; mzSpring.at = now;
  for (let i = 0; i < 5; i++) { const t = Math.random() * Math.PI * 2, v = 1 + Math.random() * 2; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 2, c: i % 2 ? '#8cf078' : '#e4ffd8', life: 0.4 + Math.random() * 0.3 }); }
}   // on：ばねが 置いて ある。until：わざの おわり
function mzSpringTick(now) {   // ばね：お米から めいろの 6〜14マスの 通路に 1つ。とったら 45秒 たつまで 次は 出ない。60秒 とられなければ 別の 所に
  const gap = mzSpring.last ? now - mzSpring.last : 0;
  mzSpring.last = now;
  if (gap > 1000 || mapCovered() || !howtoEl.hidden || sightBusy()) { if (mzSpring.until > now - gap) mzSpring.until += gap; if (mzSpring.on) mzSpring.t0 += gap; return; }   // 窓・あそびかた・人の 話の 間は わざの 時間も 止める
  const rc = Math.floor(rp.x / MZ_K), rr = Math.floor(rp.y / MZ_K);
  if (mzSpring.on) {
    if (Math.abs(mzSpring.cx - rc) + Math.abs(mzSpring.cy - rr) > 34 || now - mzSpring.t0 > 60000) { mzSpring.on = false; mzSpring.next = now + 5000; return; }
    if (mzSpring.cx === rc && mzSpring.cy === rr) {   // とった
      mzSpring.on = false; mzSpring.until = now + MZ_SPRING_MS; mzSpring.next = now + 45000; mzSpring.got++;
      riceSay('ばね だ！', 1600, 'happy');   // 吹き出し（もとは「ばね！ 12秒 生け垣で びよーんと はずむ」。のこり 秒は 時計の 札に 出る）
      grainSound(); dirty = true;
    }
    return;
  }
  if (cubeFirstGoal()) return;   // にしおサイクル134：めいろの はじめての ゴールに 着くまで（最初の 1分）は ばねを 湧かせない（とる 仕組みは そのまま。2回目からは これまでどおり）
  if (now < mzSpring.next || now < mzSpring.until) return;
  mzSpring.next = now + 3000;
  for (let t = 0; t < 30; t++) {
    const a = Math.random() * Math.PI * 2, d = 6 + Math.random() * 8, cx = Math.round(rc + Math.cos(a) * d), cy = Math.round(rr + Math.sin(a) * d);
    if (mzType(cx, cy) !== 1 || mzGrainAt(cx, cy) || (mzScare.on && mzScare.cx === cx && mzScare.cy === cy)) continue;
    Object.assign(mzSpring, { cx, cy, on: true, t0: now });
    return;
  }
}
function mzCrowShoo(c, now) {   // こわがって いる カラスに さわった：おいはらう（+3pt。6秒 たつと 別の 所に もどる）
  mzCrow.list = mzCrow.list.filter(o => o !== c);
  mzCrow.next = now + 6000; mzCrow.shoo++;
  const r = G.mzShoo ? G.mzShoo() : null;
  floatText(`🐦 おいはらった！${r ? ` +${r.pts}pt` : ''}`);
  const cols = ['#9fd0ff', '#ffffff', '#5a8fd8'];
  for (let i = 0; i < 12; i++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[i % 3], life: 0.6 + Math.random() * 0.4 }); }   // はね（青い きらきら）
  dirty = true;
}
// 生け垣の 上の 小さな 生きもの（10/28 店主「西尾らしい 素朴な かわいさ」）：通路の マスの とじた さかい（生け垣）に ときどき ちょこんと すわっていて、
// お米が 近づくと ぴょこっと とんで にげ、しばらくすると もどる。見た目だけ（当たり判定・ポイントなし）。生け垣の 種類で 生きものが かわる
const MZ_CRIT = { ike: 'kaeru', ine: 'kaeru', dote: 'kaeru', cha: 'tonbo', kuro: 'tonbo', ami: 'kani', ishi: 'kani', matsu: 'sagi' }, MZ_CRIT_N = 23, MZ_CRIT_MAX = 2;   // N：何マスに 1つ・MAX：画面に いくつまで（すずめ・ねこ・虫も いるので 2つまで）
const mzCritFled = new Map();   // マス → にげた 時刻
const mzCritHi = new Map(), MZ_CRIT_CALM = 1.2;   // あいさつした 時刻・これより おそく 近づくと にげない（マス/秒）
let mzCritHiN = 0, mzCritSaid = 0, mzCritMode = '';   // mode：'night'（うとうと）・'rain'（かえる よろこぶ）   // あいさつの 回数（試験用）
let mzCritDrawn = [];   // この こまに 描いた 生きもの（試験用）
function drawMzCritters(tx0, ty0, tx1, ty1, ox, oy, T, now) {
  if (typeof v3Lift === 'function' && v3Lift(drawMzCritters, arguments)) return;
  const S = MZ_K * T, c0 = Math.floor(tx0 / MZ_K), r0 = Math.floor(ty0 / MZ_K), c1 = Math.ceil(tx1 / MZ_K), r1 = Math.ceil(ty1 / MZ_K);
  const bx = rp.x === null ? null : rp.x / MZ_K - 0.5, by = rp.x === null ? null : rp.y / MZ_K - 0.5;
  const cand = [];
  for (let cy = r0; cy <= r1; cy++) for (let cx = c0; cx <= c1; cx++) {   // 画面の 中の 生きものの 場所（お米に 近い じゅんに 描く。近くの 子が 数の 上限で 消えない ように）
    const h = (Math.imul(cx, 73856093) ^ Math.imul(cy, 19349663)) >>> 0;
    if (h % MZ_CRIT_N || mzType(cx, cy) !== 1) continue;
    const d = [[1, 0], [0, 1], [-1, 0], [0, -1]].find((_, i, D) => { const [dx, dy] = D[(i + (h >>> 8)) % 4]; return !mzOpen(cx, cy, dx, dy); });   // 生け垣は 通路の マスの とじた さかいに ある
    if (!d) continue;
    const px = cx + d[0] * 0.5, py = cy + d[1] * 0.5;   // さかいの 上（生け垣の 帯の まん中）
    cand.push({ cx, cy, px, py, dist: bx === null ? 0 : Math.hypot(bx - px, by - py) });
  }
  cand.sort((a, b) => a.dist - b.dist);
  const wx = window.NISHIO_WEATHER && window.NISHIO_WEATHER.current, rain = !!(wx && wx.kind === 'rain'), night = nightOn && !worldMode && nightLevel() >= 1;   // 夜は うとうと・雨は かえるが よろこび とんぼは かくれる
  mzCritMode = night ? 'night' : rain ? 'rain' : '';
  let n = 0;
  mzCritDrawn = [];
  for (const { cx, cy, px, py, dist } of cand) {
    if (n >= MZ_CRIT_MAX) break;
    const kind = MZ_CRIT[mzStyle(cx, cy)] || 'kaeru', img = critterSprites[kind];
    if (!img || (rain && kind === 'tonbo')) continue;   // 雨の 日の とんぼは 葉の かげで あまやどり
    const k = cx + ',' + cy, f = mzCritFled.get(k);
    const near = f === undefined && bx !== null && dist < 1.3;
    if (near && night && Math.hypot(rp.vx, rp.vy) <= MZ_CRIT_CALM) {   // 夜：ねている 子には あいさつ しない。お米が「しーっ」
      if (!mzCritHi.has(k)) { mzCritHi.set(k, -1); if (now - mzCritSaid > 4000) { mzCritSaid = now; riceSay('しーっ…', 1300); } }
    } else
    if (near && Math.hypot(rp.vx, rp.vy) > MZ_CRIT_CALM) { mzCritFled.set(k, now); continue; }   // 速く 来たら にげる
    if (near && !mzCritHi.has(k)) { mzCritHi.set(k, now); mzCritHiN++; if (now - mzCritSaid > 4000) { mzCritSaid = now; riceSay('やぁ♪', 1300, 'happy'); } }   // お米も あいさつを かえす   // そっと 来たら にげずに ぴょこっと あいさつ（はなれるまで 1回）
    else if (!near && mzCritHi.has(k) && now - mzCritHi.get(k) > 800) mzCritHi.delete(k);
    let up = 0, al = 1;
    if (f !== undefined) {
      const t = now - f;
      if (t > 25000) mzCritFled.delete(k);   // もどってきた
      if (t < 25000 && t > 500) continue;   // にげて いる
      if (t <= 500) { up = t / 500; al = 1 - up; }   // ぴょこっと とんで うすく なる
    }
    n++; mzCritDrawn.push([cx, cy, MZ_CRIT[mzStyle(cx, cy)] || 'kaeru']);
    const hi = mzCritHi.has(k) && mzCritHi.get(k) >= 0 ? (now - mzCritHi.get(k)) / 600 : 2;   // あいさつ：0.6秒で 2回 ぴょこぴょこ（夜の「しーっ」は -1）
    const bob = calmMotion || (night && f === undefined) ? 0 : rain && kind === 'kaeru' && hi >= 1 ? Math.round(Math.max(0, Math.sin(now / 160 + cx * 1.7)) * T * 0.3) : hi < 1 ? Math.round(Math.abs(Math.sin(hi * Math.PI * 2)) * T * 0.35) : Math.round(Math.max(0, Math.sin(now / 420 + cx * 1.7)) * T * 0.08);   // ときどき ちょこっと うごく
    ctx.globalAlpha = al;
    const pq = typeof v3At === 'function' ? v3At(ox + (px + 0.5) * S, oy + (py + 0.5) * S) : [ox + (px + 0.5) * S, oy + (py + 0.5) * S];
    ctx.drawImage(img, Math.round(pq[0] - T / 2), Math.round(pq[1] - T / 2 - bob - up * T * 1.2), T, T);
    if (night && f === undefined) {   // うとうと：小さな z が ゆっくり のぼる
      const zt = ((now / 1800 + cx * 0.37) % 1), zx = pq[0] + T * (0.3 + zt * 0.25), zy = pq[1] - T * (0.5 + (calmMotion ? 0.2 : zt * 0.5));
      ctx.globalAlpha = al * (calmMotion ? 0.9 : Math.sin(zt * Math.PI)); ctx.font = `bold ${Math.max(8, Math.round(T * 0.45))}px "DotGothic16", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = Math.max(2, T / 10); ctx.strokeStyle = 'rgba(20,24,48,.8)'; ctx.strokeText('z', zx, zy); ctx.fillStyle = '#e8eeff'; ctx.fillText('z', zx, zy);
    }
    ctx.globalAlpha = 1;
  }
}
function drawMzSpring(ox, oy, T, now) {   // ばね：通路に 置いて ある ばね（緑の わが ふくらむ・のびちぢみ）と、わざの 間の お米の まわりの 光の わ
  const S = MZ_K * T, q = Math.max(1, Math.round(T / 8));
  if (mzSpring.on) {
    const X = ox + (mzSpring.cx + 0.5) * S, Y = oy + (mzSpring.cy + 0.5) * S, pl = 0.55 + Math.sin(now / 220) * 0.08, r = T * 1.8 * pl, h = T * (1.1 + Math.sin(now / 140) * 0.25), bw = T * 0.9;   // h：ばねの 高さ（びよんびよん）
    ctx.fillStyle = 'rgba(140,240,120,.45)'; ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = Math.max(2, T / 6); ctx.strokeStyle = '#8cf078'; ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.stroke();
    const y0 = Math.round(Y + T * 0.7), y1 = Math.round(y0 - h);
    ctx.fillStyle = '#1a1a1a'; ctx.fillRect(Math.round(X - bw / 2) - q, y0 - q, Math.round(bw) + 2 * q, 3 * q); ctx.fillRect(Math.round(X - bw / 2) - q, y1 - 2 * q, Math.round(bw) + 2 * q, 3 * q);   // 台と 上の 板（黒い ふち）
    ctx.lineWidth = Math.max(2, q * 2); ctx.lineJoin = 'miter'; ctx.strokeStyle = '#1a1a1a'; ctx.beginPath();
    for (let i = 0; i <= 6; i++) { const x = X + (i % 2 ? bw / 2 : -bw / 2) * 0.8, y = y0 - (h * i) / 6; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke(); ctx.lineWidth = Math.max(1, q); ctx.strokeStyle = '#d8e0e6'; ctx.stroke();   // ぎざぎざの ばね（銀）
    ctx.fillStyle = '#5fc24a'; ctx.fillRect(Math.round(X - bw / 2), y0, Math.round(bw), q); ctx.fillRect(Math.round(X - bw / 2), y1 - q, Math.round(bw), q);
  }
  const left = mzSpring.until - now;
  if (left > 0 && rp.x !== null) {   // わざの 間：お米の まわりに 緑の わ（のこり 2秒は ちかちか）
    if (left < 2000 && Math.floor(now / 160) % 2) return;
    const X = ox + rp.x * T, Y = oy + rp.y * T, r = T * (1.15 + Math.sin(now / 120) * 0.12);
    ctx.lineWidth = Math.max(2, q * 2); ctx.strokeStyle = 'rgba(140,240,120,.85)'; ctx.beginPath(); ctx.arc(Math.round(X), Math.round(Y), r, 0, Math.PI * 2); ctx.stroke();
  }
}
/* ---------- ぴょーん・ぽよん花・かくれ星（店主 2026-12-16「これも実装」→「Add all three」） ----------
   よその ゲームの しくみ（かたむけて 転がす ゲームの はねる・はずむ・かくれた 星）だけを 参考に した。名前・絵・面・敵・音は つかわない。
   やさしい 世界（店主 2026-12-16）：敵・ダメージ・時間切れ・急がせる 札は なし。どれも まるい 形だけで 描く（四角・✕・黒い ふち なし）。
   ・ぴょーん：スマホを くいっと 上に ふる（devicemotion）・お米を 2回 さわる・スペースキー で、お米が 大きく はねる。まわりに まるい きらきら。
     近くの カラスは とんで いき、近くの ぽよん花は ぱっと ひらき、近くの かくれ星は 光って 見える
   ・ぽよん花：まっすぐな 通路の ところどころに 咲く まるい 花。当たると ぽよんと はね返り、花は 2.5秒 とじて 通れる（道を ふさがない）。
     8秒 以内に 3回 はずむと、お米が 6秒 金色に きらきら（見た目 だけ）
   ・かくれ星：名所 1つに 1つ、名所の まわり 3〜5マスの 通路に かくれた 金の 星（名所と 日づけで きまる 所）。ふだんは ときどき ちらっと 光る だけ。
     ころがって 通ると みつかる。みつけた 星は この 端末に のこる（版ごと）
   ・（店主 2026-12-16「他の AI、グロックボットやミューズに聞いて、よりゲームを面白くして」→ Grok の 案から 2つ）
     かくれ星は 日ごとに 場所が かわる（まだ みつけて いない 星だけ。みつけた 星は のこる）
     きょうの お米：めいろを 遊ぶ 日ごとに 1つぶ、その日の 色の お米が お米の 近くの 通路に 出る。ころがって 拾うと、拾った 日の 数が この 端末に のこる（版ごと）。
     はじめてのさんぽ（3ゴールまで）の 間は 出さない。色の 名前だけ（赤米・黒米・緑米 などの 説明は 書かない） */
const MZ_HOP = { cd: 700, r: 3 };   // ぴょーん：つぎまでの 間（ミリ秒）・とどく 広さ（マス）
const MZ_FLOWER_N = 17, MZ_FLOWER_R = 0.34, MZ_FLOWER_SHUT = 2500, MZ_FLOWER_CHAIN = 8000, MZ_FLOWER_GLOW = 6000;   // 何マスに 1つ ほど・当たる 近さ（マスの 何わり）・とじる 間・つづけて 数える 間・きらきらの 長さ
const MZ_STAR_R = 4, MZ_STAR_FAR = 40;   // ぴょーんで 光る 近さ（マス）・さがす 遠さ（マス）
const mzHop = { at: -1e9, n: 0 };
const mzFlower = { shut: new Map(), bloom: new Map(), hits: 0, chain: 0, last: -1e9, glow: 0, glows: 0, said: -1e9 };
const mzStar = { at: new Map(), cells: new Set(), near: [], shown: new Set(), got: null, found: 0, t: -1e9 };
const mzKira = [];   // まるい きらきら（x・y は タイル）
function mzKiraBurst(x, y, n, cols, sp = 2.2) {
  if (calmMotion) n = Math.min(n, 4);
  const now = performance.now();
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + Math.random() * 0.4, v = sp * (0.6 + Math.random() * 0.6); mzKira.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t0: now, life: 0.6 + Math.random() * 0.35, c: cols[i % cols.length], r: 0.16 + Math.random() * 0.1 }); }
  if (mzKira.length > 120) mzKira.splice(0, mzKira.length - 120);
  dirty = true;
}
const mzFlowerFirst = { t: -1e9, v: false };   // はじめてのさんぽ（3ゴールまで）の 間は 花を 咲かせない（はじめの 1分の 道を じゃま しない。1秒ごとに 見なおす）
function mzFlowerOff() { const now = performance.now(); if (now - mzFlowerFirst.t > 1000) { mzFlowerFirst.t = now; mzFlowerFirst.v = cubeFirstGoal(); } return mzFlowerFirst.v; }
// ぽよん花：まっすぐな 通路（向かい合う 2方向だけ ひらく マス）に、マスの 番号で きまった 所に 咲く。名所・金の米つぶ・かくれ星の マスには 咲かない
function mzFlowerAt(cx, cy) {
  if (mzFlowerOff()) return false;
  const h = (Math.imul(cx, 0x9E3779B1) ^ Math.imul(cy, 0x85EBCA77)) >>> 0;
  if (h % MZ_FLOWER_N !== 5 || mzType(cx, cy) !== 1) return false;
  if (mzSpotCell(cx, cy) || mzGrainAt(cx, cy) || mzStar.cells.has(cx + ',' + cy)) return false;
  const e = mzOpen(cx, cy, 1, 0), w = mzOpen(cx, cy, -1, 0), s = mzOpen(cx, cy, 0, 1), n = mzOpen(cx, cy, 0, -1);
  return (e && w && !s && !n) || (s && n && !e && !w);
}
function mzFlowerStep(now) {   // まいコマ（めいろの 転がり）：花に 当たったら ぽよん
  if (rp.x === null || tapS.path.length) return;   // タップで 歩いて いる 間は はね返さない（歩きと けんか しない）
  const cx = Math.floor(rp.x / MZ_K), cy = Math.floor(rp.y / MZ_K), k = cx + ',' + cy;
  if ((mzFlower.shut.get(k) || 0) > now || !mzFlowerAt(cx, cy)) return;
  const fx = (cx + 0.5) * MZ_K, fy = (cy + 0.5) * MZ_K, dx = rp.x - fx, dy = rp.y - fy, d = Math.hypot(dx, dy), R = MZ_FLOWER_R * MZ_K;
  if (d > R) return;
  const v = Math.hypot(rp.vx, rp.vy);
  let ux, uy;
  if (v > 0.05) { ux = -rp.vx / v; uy = -rp.vy / v; } else if (d > 1e-3) { ux = dx / d; uy = dy / d; } else return;
  const out = Math.min(ROLL_MAX, Math.max(2.4, v * 1.05));
  rp.vx = ux * out; rp.vy = uy * out;
  rp.x = fx + ux * R * 1.02; rp.y = fy + uy * R * 1.02;
  mzFlower.shut.set(k, now + MZ_FLOWER_SHUT); mzFlower.bloom.delete(k);
  if (mzFlower.shut.size > 64) for (const [q, t] of mzFlower.shut) if (t < now) mzFlower.shut.delete(q);
  mzFlower.hits++;
  mzFlower.chain = now - mzFlower.last < MZ_FLOWER_CHAIN ? mzFlower.chain + 1 : 1; mzFlower.last = now;
  if (!calmMotion && roll.h <= 0) { roll.hv = 2.2; roll.h = 0.001; }
  boingSound(0.6, 0);
  mzKiraBurst(fx, fy, 8, ['#ffb7d5', '#ffffff', '#ffe27a']);
  if (mzFlower.chain >= 3) {
    mzFlower.chain = 0; mzFlower.glow = now + MZ_FLOWER_GLOW; mzFlower.glows++;
    floatText('🌸 ぽよん 3かい！ きらきら');   //y1216
    mzKiraBurst(rp.x, rp.y, 14, ['#ffe27a', '#fff6c8', '#ffffff'], 3);
  } else if (now - mzFlower.said > 5000) { mzFlower.said = now; riceSay('ぽよん♪', 900, 'happy'); }   //y1216
  dirty = true;
}
// かくれ星
function mzStarKey() { const e = window.NSG_EDITION; return 'nsg_hoshi_' + ((e && e.id) || 'nishio'); }
function mzStarGot() {
  if (mzStar.got) return mzStar.got;
  let a = [];
  try { a = JSON.parse(localStorage.getItem(mzStarKey()) || '[]'); } catch (e) { a = []; }   //y1216
  mzStar.got = new Set(Array.isArray(a) ? a.filter(x => typeof x === 'string') : []);
  return mzStar.got;
}
function mzStarPlace(s) {   // 名所 s の かくれ星の マス（名所と その日で きまる 所。同じ 日は 同じ 所）。まわりの めいろが まだ 読めて いなければ null（あとで もう一度）
  if (mzStar.at.has(s.id)) return mzStar.at.get(s.id);
  const p = toTile(s.lat, s.lng), sc = Math.floor(p.x / MZ_K), sr = Math.floor(p.y / MZ_K);
  let h = (7 + mzDayNum()) >>> 0;   // 日ごとに ちがう 所（2026-12-16）
  for (const ch of String(s.id)) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0;
  let unread = false;
  for (let i = 0; i < 48; i++) {
    const a = (h % 360) * Math.PI / 180 + i * 2.39996, d = 3 + (i % 3);
    const cx = Math.round(sc + Math.cos(a) * d), cy = Math.round(sr + Math.sin(a) * d), t = mzType(cx, cy);
    if (t === -1) { unread = true; continue; }
    if (t === 1 && !mzSpotCell(cx, cy) && !mzStar.cells.has(cx + ',' + cy)) { mzStar.at.set(s.id, [cx, cy]); mzStar.cells.add(cx + ',' + cy); return [cx, cy]; }
  }
  if (!unread) mzStar.at.set(s.id, null);
  return null;
}
function mzStarTick(now) {   // 0.25秒ごと：近くの 名所の かくれ星を 置き、お米が 通ったら みつける
  if (rp.x === null || now - mzStar.t < 250) return;
  mzStar.t = now;
  const rc = Math.floor(rp.x / MZ_K), rr = Math.floor(rp.y / MZ_K), got = mzStarGot(), near = [];
  for (const s of G.spots || []) {   //y1216
    if (!s.featured || s.shop || !Number.isFinite(s.lat)) continue;
    const p = toTile(s.lat, s.lng);
    if (Math.abs(p.x / MZ_K - rc) > MZ_STAR_FAR || Math.abs(p.y / MZ_K - rr) > MZ_STAR_FAR) continue;
    const c = mzStarPlace(s);
    if (!c || got.has(s.id)) continue;
    if (c[0] === rc && c[1] === rr) {
      got.add(s.id); mzStar.found++; mzStar.shown.delete(s.id);
      try { localStorage.setItem(mzStarKey(), JSON.stringify([...got])); } catch (e) { /* 保存 できない ときは この 場 だけ */ }   //y1216
      floatText(`⭐ かくれ星 みつけた！（${got.size}こめ）`);   //y1216
      riceSay('ほし だ！', 1500, 'happy');   //y1216
      grainSound();
      mzKiraBurst((c[0] + 0.5) * MZ_K, (c[1] + 0.5) * MZ_K, 14, ['#ffd84a', '#fff6c8', '#ffffff'], 3);
      continue;
    }
    near.push({ id: s.id, cx: c[0], cy: c[1], ph: (s.id.length * 0.37) % 1 });
  }
  mzStar.near = near;
}
// 日ごとの かぎ（この 端末の 時計の 日づけ）
function mzYmd() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function mzDayNum() { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }
// きょうの お米（Grok の 案「その日だけ 光る 季節の 米粒」から）
const MZ_KYOU_COLS = [   // 日ごとに じゅんばんに かわる 色（名前は 色の 呼び名 だけ）
  { name: 'しろ', c: '#fffaf0', e: '#e6d9b8' }, { name: 'さくら', c: '#ffc4dc', e: '#e895b8' }, { name: 'きん', c: '#ffd84a', e: '#d9a826' },
  { name: 'みどり', c: '#b8e39a', e: '#7fb85e' }, { name: 'あかね', c: '#f2a08a', e: '#cf6f58' }, { name: 'そら', c: '#bfe8ff', e: '#7fbfe6' },
  { name: 'むらさき', c: '#cdb4f0', e: '#9a7fcf' }
];
const MZ_KYOU_NEAR = [2, 7];   // お米から 何マス はなれた 所に 出すか（スマホの 画面に 見える 近さ）
const mzKyou = { day: '', at: null, got: null, t: -1e9, said: false, n: 0, view: null };
function mzKyouKey() { const e = window.NSG_EDITION; return 'nsg_kyou_' + ((e && e.id) || 'nishio'); }
function mzKyouDays() {   // 拾った 日の 一覧（新しい 400日 まで）
  if (mzKyou.got) return mzKyou.got;
  let a = [];
  try { a = JSON.parse(localStorage.getItem(mzKyouKey()) || '[]'); } catch (e) { a = []; }   //y1216
  mzKyou.got = Array.isArray(a) ? a.filter(x => typeof x === 'string').slice(-400) : [];
  return mzKyou.got;
}
function mzKyouCol() { return MZ_KYOU_COLS[((mzDayNum() % MZ_KYOU_COLS.length) + MZ_KYOU_COLS.length) % MZ_KYOU_COLS.length]; }
function mzKyouPlace(rc, rr) {   // お米の まわり 2〜7マスの 通路（名所・金の米つぶ・かくれ星・ぽよん花の マスは さける）。画面に 見える 所を 先に
  // 見える 所：地図の 四角から、下の 帯（行き先の 札 #sheet・道しるべ #guide）より 下と、上の ボタンの 帯（60点）を のぞく
  const cr = cv.getBoundingClientRect(), up = e => (e && !e.hidden && e.getClientRects().length ? e.getBoundingClientRect().top : Infinity);
  const L = Math.max(0, cr.left) + 48, R0 = Math.min(window.innerWidth, cr.right) - 48, T0 = cr.top + 72, B = Math.min(cr.bottom, up($('sheet')), up($('guide'))) - 32;
  const seen = (cx, cy) => { const q = tileClient((cx + 0.5) * MZ_K - 0.5, (cy + 0.5) * MZ_K - 0.5); return q.x > L && q.x < R0 && q.y > T0 && q.y < B; };
  const inView = [], other = [], R = MZ_KYOU_NEAR[1];
  for (let cy = rr - R; cy <= rr + R; cy++) for (let cx = rc - R; cx <= rc + R; cx++) {
    const d = Math.hypot(cx - rc, cy - rr);
    if (d < MZ_KYOU_NEAR[0] || d > R) continue;
    if (mzType(cx, cy) !== 1 || mzSpotCell(cx, cy) || mzGrainAt(cx, cy) || mzStar.cells.has(cx + ',' + cy) || mzFlowerAt(cx, cy)) continue;
    (seen(cx, cy) ? inView : other).push([cx, cy]);
  }
  const far = q => Math.hypot(q[0] - rc, q[1] - rr), list = (inView.length ? inView : other).sort((a, b) => far(a) - far(b));
  if (!list.length) return null;
  list.length = Math.max(1, Math.ceil(list.length / 2));   // 近い 半分から えらぶ
  return list[(Math.imul(mzDayNum(), 0x9E3779B1) >>> 0) % list.length];   // 同じ 日・同じ 場所なら 同じ 所
}
function mzKyouTick(now) {   // 0.25秒ごと：きょうの お米を 置き、お米が 通ったら 拾う
  if (rp.x === null || now - mzKyou.t < 250) return;
  mzKyou.t = now;
  const day = mzYmd();
  if (mzKyou.day !== day) { mzKyou.day = day; mzKyou.at = null; mzKyou.said = false; }
  if (mzFlowerOff() || mzKyouDays().includes(day)) { mzKyou.at = null; return; }
  const rc = Math.floor(rp.x / MZ_K), rr = Math.floor(rp.y / MZ_K);
  if (!mzKyou.at) {
    if (!mzKyou.view) return;   // まだ 地図を 1回も 描いて いない（画面の 広さが 分からない）
    mzKyou.at = mzKyouPlace(rc, rr);
    if (mzKyou.at && !mzKyou.said) { mzKyou.said = true; riceSay(`きょうの お米（${mzKyouCol().name}）が 近くに あるよ`, 2200, 'happy'); }   //y1216
    return;
  }
  const [cx, cy] = mzKyou.at;
  if (Math.abs(cx - rc) > 40 || Math.abs(cy - rr) > 40) { mzKyou.at = null; return; }   // とおく はなれたら 近くに 置きなおす
  if (cx !== rc || cy !== rr) return;
  const days = mzKyouDays(), col = mzKyouCol();
  days.push(day); if (days.length > 400) days.splice(0, days.length - 400);
  try { localStorage.setItem(mzKyouKey(), JSON.stringify(days)); } catch (e) { /* 保存 できない ときは この 場 だけ */ }   //y1216
  mzKyou.at = null; mzKyou.n++;
  floatText(`🍚 きょうの お米（${col.name}）ひろった！ ${days.length}日め`);   //y1216
  riceSay('また あしたも ね', 1600, 'happy');   //y1216
  grainSound();
  mzKiraBurst((cx + 0.5) * MZ_K, (cy + 0.5) * MZ_K, 14, [col.c, '#fff6c8', '#ffffff'], 3);
  dirty = true;
}
function drawMzKyou(ox, oy, T, now) {   // ふわふわ 光る 1つぶ（まるい 形 だけ）
  if (!mzKyou.at) return;
  const S = MZ_K * T, col = mzKyouCol(), X = ox + (mzKyou.at[0] + 0.5) * S, bob = calmMotion ? 0 : Math.sin(now / 340) * T * 0.18, Y = oy + (mzKyou.at[1] + 0.5) * S + bob;
  const pulse = calmMotion ? 1 : 1 + Math.sin(now / 420) * 0.12, R = T * 1.6 * pulse;
  const g = ctx.createRadialGradient(X, Y, T * 0.1, X, Y, R); g.addColorStop(0, 'rgba(255,246,200,.85)'); g.addColorStop(1, 'rgba(255,246,200,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X, Y, R, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(90,70,50,.18)'; ctx.beginPath(); ctx.ellipse(X, Y - bob + T * 0.5, T * 0.45, T * 0.16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.translate(X, Y); ctx.rotate(-0.5);
  ctx.fillStyle = col.e; ctx.beginPath(); ctx.ellipse(0, 0, T * 0.36, T * 0.56, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = col.c; ctx.beginPath(); ctx.ellipse(0, 0, T * 0.3, T * 0.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.ellipse(-T * 0.08, -T * 0.2, T * 0.08, T * 0.15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  dirty = true;
}
// ぴょーん
function mzHopNow(now) {
  if (rp.x === null || now - mzHop.at < MZ_HOP.cd) return false;
  mzHop.at = now; mzHop.n++;
  if (!calmMotion) { roll.hv = Math.max(roll.hv, 2.8); roll.h = Math.max(roll.h, 0.001); }
  mzKiraBurst(rp.x, rp.y, 12, ['#ffffff', '#fff1a8', '#bfe8ff']);
  const rc = Math.floor(rp.x / MZ_K), rr = Math.floor(rp.y / MZ_K);
  for (const c of mzCrow.list.slice()) if (Math.abs(c.cx - rc) + Math.abs(c.cy - rr) <= MZ_HOP.r) mzCrowShoo(c, now);   // 近くの カラスは きらきらに なって とんで いく
  for (let y = rr - MZ_HOP.r; y <= rr + MZ_HOP.r; y++) for (let x = rc - MZ_HOP.r; x <= rc + MZ_HOP.r; x++) {
    if (!mzFlowerAt(x, y)) continue;
    const k = x + ',' + y;
    mzFlower.shut.delete(k); mzFlower.bloom.set(k, now);   // 近くの ぽよん花は ぱっと ひらく
  }
  let seen = false;
  for (const s of mzStar.near) if (!mzStar.shown.has(s.id) && Math.abs(s.cx - rc) + Math.abs(s.cy - rr) <= MZ_STAR_R) { mzStar.shown.add(s.id); seen = true; }
  if (seen) { riceSay('あっ、ほし？', 1400, 'happy'); grainSound(); }   //y1216
  dirty = true;
  return true;
}
function softStar(x, y, r, a) {   // まるみの ある 5つの 角の 星（やわらかい ふち）
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) { const q = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.5 : r; i ? ctx.lineTo(Math.cos(q) * rr, Math.sin(q) * rr) : ctx.moveTo(Math.cos(q) * rr, Math.sin(q) * rr); }
  ctx.closePath();
  ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(2, r * 0.22); ctx.strokeStyle = 'rgba(150,110,40,.55)'; ctx.stroke();
  ctx.fillStyle = '#ffd84a'; ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(-r * 0.18, -r * 0.22, r * 0.16, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function drawMzYasashi(tx0, ty0, tx1, ty1, ox, oy, T, now) {   // ぽよん花・かくれ星・まるい きらきら・金色の お米の 光
  if (typeof v3Lift === 'function' && v3Lift(drawMzYasashi, arguments)) return;
  const S = MZ_K * T, c0 = Math.floor(tx0 / MZ_K) - 1, r0 = Math.floor(ty0 / MZ_K) - 1, c1 = Math.ceil(tx1 / MZ_K) + 1, r1 = Math.ceil(ty1 / MZ_K) + 1;
  for (let cy = r0; cy <= r1; cy++) for (let cx = c0; cx <= c1; cx++) {
    if (!mzFlowerAt(cx, cy)) continue;
    const k = cx + ',' + cy, [X, Y] = typeof v3At === 'function' ? v3At(ox + (cx + 0.5) * S, oy + (cy + 0.5) * S) : [ox + (cx + 0.5) * S, oy + (cy + 0.5) * S], shut = (mzFlower.shut.get(k) || 0) > now;
    const b = mzFlower.bloom.get(k), pop = b !== undefined && now - b < 600 ? 1 + Math.sin((now - b) / 600 * Math.PI) * 0.35 : 1;
    if (b !== undefined && now - b >= 600) mzFlower.bloom.delete(k);
    const sway = calmMotion ? 0 : Math.sin(now / 520 + cx * 1.3 + cy) * 0.06, r = T * (shut ? 0.4 : 0.8) * pop * (1 + sway);
    ctx.fillStyle = 'rgba(90,70,50,.18)'; ctx.beginPath(); ctx.ellipse(X, Y + T * 0.35, r * 1.1, r * 0.45, 0, 0, Math.PI * 2); ctx.fill();   // やわらかい かげ
    if (shut) {   // とじた つぼみ（通れる）
      ctx.fillStyle = '#f7a8c8'; ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#7cc46a'; ctx.beginPath(); ctx.arc(X, Y + r * 0.7, r * 0.55, 0, Math.PI); ctx.fill();
      continue;
    }
    for (let i = 0; i < 5; i++) {   // 5まいの まるい 花びら
      const q = i / 5 * Math.PI * 2 + (calmMotion ? 0 : now / 4000), px = X + Math.cos(q) * r * 0.62, py = Y + Math.sin(q) * r * 0.62;
      ctx.fillStyle = i % 2 ? '#ffc4dc' : '#ffd6e7'; ctx.beginPath(); ctx.arc(px, py, r * 0.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.lineWidth = Math.max(1, T / 10); ctx.strokeStyle = 'rgba(200,110,150,.45)'; ctx.beginPath(); ctx.arc(X, Y, r * 1.08, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.arc(X, Y, r * 0.34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(X - r * 0.1, Y - r * 0.1, r * 0.11, 0, Math.PI * 2); ctx.fill();
  }
  for (const s of mzStar.near) {   // かくれ星：ふだんは 3秒ごとに ちらっと。ぴょーんで みつけた 星は ふわふわ 光る
    const [X, Y] = typeof v3At === 'function' ? v3At(ox + (s.cx + 0.5) * S, oy + (s.cy + 0.5) * S) : [ox + (s.cx + 0.5) * S, oy + (s.cy + 0.5) * S];
    if (mzStar.shown.has(s.id)) {
      const bob = calmMotion ? 0 : Math.sin(now / 300 + s.ph * 6) * T * 0.15;
      const g = ctx.createRadialGradient(X, Y + bob, T * 0.1, X, Y + bob, T * 1.3); g.addColorStop(0, 'rgba(255,230,120,.75)'); g.addColorStop(1, 'rgba(255,230,120,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X, Y + bob, T * 1.3, 0, Math.PI * 2); ctx.fill();
      softStar(X, Y + bob, T * 0.62, 1);
    } else {
      const t = ((now / 3200) + s.ph) % 1;
      if (t < 0.12) softStar(X, Y, T * 0.34 * Math.sin(t / 0.12 * Math.PI), 0.55);
    }
  }
  mzKyou.view = [tx0, ty0, tx1, ty1];   // きょうの お米を 画面の 中に 置く ため
  drawMzKyou(ox, oy, T, now);
  if (mzFlower.glow > now && rp.x !== null) {   // ぽよん 3かいの ごほうび：お米の まわりが 金色に きらきら
    const X = ox + rp.x * T, Y = oy + rp.y * T, left = mzFlower.glow - now, a = left < 1000 ? left / 1000 : 1, r = T * (1.5 + (calmMotion ? 0 : Math.sin(now / 160) * 0.15));
    const g = ctx.createRadialGradient(X, Y, T * 0.2, X, Y, r); g.addColorStop(0, `rgba(255,226,122,${0.6 * a})`); g.addColorStop(1, 'rgba(255,226,122,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.fill();
    if (!calmMotion && Math.random() < 0.25) mzKira.push({ x: rp.x + (Math.random() - 0.5), y: rp.y + (Math.random() - 0.5), vx: 0, vy: -0.8, t0: now, life: 0.7, c: Math.random() < 0.5 ? '#ffe27a' : '#ffffff', r: 0.14 });
    dirty = true;
  }
  for (let i = mzKira.length - 1; i >= 0; i--) {   // まるい きらきら（白い まん中）
    const p = mzKira[i], a = (now - p.t0) / 1000;
    if (a > p.life) { mzKira.splice(i, 1); continue; }
    const k = 1 - a / p.life, [X, Y] = typeof v3At === 'function' ? v3At(ox + (p.x + p.vx * a) * T, oy + (p.y + p.vy * a - 1.2 * a) * T) : [ox + (p.x + p.vx * a) * T, oy + (p.y + p.vy * a - 1.2 * a) * T], r = Math.max(1.5, p.r * T * (0.6 + 0.4 * k));
    ctx.globalAlpha = k; ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(X, Y, r * 0.45, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  }
  if (mzKira.length) dirty = true;
}
if (typeof window !== 'undefined') window.nsgYasashi = {   // テスト用（遊びには つかわない）
  hop: () => mzHopNow(performance.now()), flowerAt: (cx, cy) => mzFlowerAt(cx, cy),
  flowersNear: (r = 12) => { if (rp.x === null) return []; const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K), out = []; for (let y = b - r; y <= b + r; y++) for (let x = a - r; x <= a + r; x++) if (mzFlowerAt(x, y)) out.push([x, y]); return out; },
  kyou: () => ({ at: mzKyou.at, view: mzKyou.view, day: mzKyou.day, days: mzKyouDays().length, got: mzKyouDays().includes(mzYmd()), col: mzKyouCol().name, key: mzKyouKey(), n: mzKyou.n }),
  stars: () => ({ near: mzStar.near.map(s => ({ ...s, shown: mzStar.shown.has(s.id) })), got: [...mzStarGot()], found: mzStar.found, key: mzStarKey() }),
  state: () => ({ hops: mzHop.n, hits: mzFlower.hits, chain: mzFlower.chain, glow: mzFlower.glow > performance.now(), glows: mzFlower.glows, kira: mzKira.length })
};
function drawMzCrows(ox, oy, T, now) {   // 地図の 飾りの カラス（Blender の 絵）が はばたいて 動く。読めない あいだは 黒い 丸
  if (typeof v3Lift === 'function' && v3Lift(drawMzCrows, arguments)) return;
  const S = MZ_K * T, sz = Math.round(T * 1.8);
  if (mzScare.on) {   // かかし（地図の 飾りと 同じ Blender の 絵）：金色の わが ふくらんだり ちぢんだり（とれる もの だと 分かる ように）
    const [X, Y] = typeof v3At === 'function' ? v3At(ox + (mzScare.cx + 0.5) * S, oy + (mzScare.cy + 0.5) * S) : [ox + (mzScare.cx + 0.5) * S, oy + (mzScare.cy + 0.5) * S], ki = DECO.img && DECO.idx ? DECO.idx.get('kakashi') : undefined, pl = 0.55 + Math.sin(now / 220) * 0.08;
    ctx.fillStyle = 'rgba(255,214,80,.5)'; ctx.beginPath(); ctx.arc(X, Y, sz * pl, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = Math.max(2, T / 6); ctx.strokeStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(X, Y, sz * pl, 0, Math.PI * 2); ctx.stroke();
    if (ki !== undefined) ctx.drawImage(decoCanvas(ki * 6 * 4 * 8 + 1), Math.round(X - sz / 2), Math.round(Y - sz / 2), sz, sz);
    else { ctx.font = `${Math.round(sz * 0.8)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText('人', X, Y); }
  }
  if (!mzCrow.list.length) return;
  const si = DECO.img && DECO.idx ? DECO.idx.get('karasu') : undefined, left = mzScare.until - now, blink = left > 0 && left < 2000 && Math.floor(now / 160) % 2;
  const bikkuri = [];
  for (const c of mzCrow.list) {
    const shake = c.scared ? Math.sin(now / 40 + c.id) * T * 0.12 : 0;
    const [X, Y] = typeof v3At === 'function' ? v3At(ox + (c.cx + (c.nx - c.cx) * c.t + 0.5) * S + shake, oy + (c.cy + (c.ny - c.cy) * c.t + 0.5) * S) : [ox + (c.cx + (c.nx - c.cx) * c.t + 0.5) * S + shake, oy + (c.cy + (c.ny - c.cy) * c.t + 0.5) * S], hop = Math.abs(Math.sin(now / 160 + c.id)) * T * 0.25;
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(Math.round(X - sz * 0.3), Math.round(Y + sz * 0.3), Math.round(sz * 0.6), Math.max(2, Math.round(T / 6)));   // 影
    ctx.fillStyle = c.scared ? (blink ? 'rgba(255,255,255,.8)' : 'rgba(140,200,255,.8)') : c.chase ? 'rgba(255,120,100,.45)' : 'rgba(255,245,220,.45)'; ctx.beginPath(); ctx.arc(X, Y - hop, sz * 0.55, 0, Math.PI * 2); ctx.fill();
    if (c.scared) { ctx.lineWidth = Math.max(2, T / 6); ctx.strokeStyle = blink ? '#5a8fd8' : '#e8f4ff'; ctx.beginPath(); ctx.arc(X, Y - hop, sz * 0.55, 0, Math.PI * 2); ctx.stroke(); }   // こわがって いる ときは 白い ふち（夜でも 分かる）   // 明るい 丸（黒い カラスが 暗い 地図や 夜でも 見える。追いかけて くる ときは 赤み、こわがって いる ときは 青。おわりぎわは ちかちか）
    if (si !== undefined) {
      const k = (Math.floor(now / 170) + c.id) & 1;   // 2つの ポーズで はばたく
      ctx.drawImage(decoCanvas(((si * 6 + k) * 4) * 8), Math.round(X - sz / 2), Math.round(Y - sz / 2 - hop), sz, sz);
    } else {
      ctx.fillStyle = '#1a1a1a'; ctx.fillRect(Math.round(X - sz * 0.3), Math.round(Y - sz * 0.3 - hop), Math.round(sz * 0.6), Math.round(sz * 0.5));
      ctx.fillStyle = '#f2c230'; ctx.fillRect(Math.round(X + sz * 0.3), Math.round(Y - sz * 0.15 - hop), Math.round(sz * 0.18), Math.max(2, Math.round(sz * 0.12)));
    }
    if (c.chase && !c.scared && !bikkuri.some(q => Math.hypot(q[0] - X, q[1] - Y) < T * 1.2)) {   // 追いかけて いる ときは 頭の 上に「！」。近くに かたまって いる ときは 1つだけ
      bikkuri.push([X, Y]);
      ctx.font = `bold ${Math.round(T * 0.8)}px "DotGothic16", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = Math.max(2, T / 6); ctx.strokeStyle = '#1a1a1a'; ctx.fillStyle = '#ff5a4a';
      ctx.strokeText('！', X, Y - sz * 0.8 - hop); ctx.fillText('！', X, Y - sz * 0.8 - hop);
    }
  }
}
if ($('mzCrowToggle')) { $('mzCrowToggle').checked = mzCrowOn(); $('mzCrowToggle').addEventListener('change', e => { lsSet('nsg_mzcrow', e.target.checked ? 'on' : 'off'); if (!e.target.checked) mzCrow.list.length = 0; dirty = true; }); }   // せっていの「🐦 めいろの カラス」
// お米から めいろの 10マス 以内だけ（画面 いっぱいに ✕ が 25こ ほど 出て、地図が 見えにくかった。迷うのは 近くの 分かれ道）
const MZ_DEAD_R = 3;
function drawMzDeadEnds(tx0, ty0, tx1, ty1, ox, oy, T) {   // 行き止まり（入れる 向きが 1つだけの 通路）に ✕ の 札。ゴールへの 道すじの マスと、お米の いる マスには 出さない
  mzHelp.dead = 0;
  const c0 = Math.floor(tx0 / MZ_K), r0 = Math.floor(ty0 / MZ_K), c1 = Math.ceil(tx1 / MZ_K), r1 = Math.ceil(ty1 / MZ_K), S = MZ_K * T;
  const onPath = new Set((mzRt.path || []).map(([x, y]) => x + ',' + y)), ra = rp.x === null ? null : Math.floor(rp.x / MZ_K) + ',' + Math.floor(rp.y / MZ_K);
  const ax = rp.x === null ? null : Math.floor(rp.x / MZ_K), ay = rp.x === null ? null : Math.floor(rp.y / MZ_K);
  const g = G.guide, gp = g ? toTile(g.lat, g.lng) : null, gNear = g ? (((G.reachOf ? G.reachOf(g) : 40) || 40) / TILE_M) + MZ_K : 0;   // ゴールの まわり（道すじが 手前で 終わっても、ゴールの マスには 出さない）
  const r = T * 0.42, lw = Math.max(2, T / 6);
  for (let cy = r0; cy <= r1; cy++) for (let cx = c0; cx <= c1; cx++) {
    if (mzType(cx, cy) !== 1 || mzSpotCell(cx, cy) || mzGrainAt(cx, cy)) continue;   // 金の 米つぶが ある 行き止まりは ひろいに 行く 寄り道（✕ で かくさない）
    const k = cx + ',' + cy;
    if (onPath.has(k) || k === ra || (ax !== null && Math.abs(cx - ax) + Math.abs(cy - ay) > MZ_DEAD_R)) continue;
    if (gp && Math.hypot((cx + 0.5) * MZ_K - gp.x, (cy + 0.5) * MZ_K - gp.y) <= gNear) continue;
    let open = 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (mzOpen(cx, cy, dx, dy)) open++;
    if (open !== 1) continue;
    const X = ox + cx * S + S / 2, Y = oy + cy * S + S / 2;
    ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = Math.max(1, T / 10);
    ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#e0453a'; ctx.lineWidth = lw; ctx.lineCap = 'round';
    const d = r * 0.5;
    ctx.beginPath(); ctx.moveTo(X - d, Y - d); ctx.lineTo(X + d, Y + d); ctx.moveTo(X + d, Y - d); ctx.lineTo(X - d, Y + d); ctx.stroke();
    ctx.lineCap = 'butt';
    mzHelp.dead++;
  }
}
function mzRouteChevAngle(dx, dy) { return typeof dx !== 'number' || typeof dy !== 'number' || !isFinite(dx) || !isFinite(dy) || (dx === 0 && dy === 0) ? 0 : Math.atan2(dy, dx); }   // ルートの 矢印の 向き（右が 0、下が π/2）
function drawMzHint(ox, oy, T, now) {
  mzHelp.dots = 0;
  if (!mzRt.path) return;
  const trail = typeof window !== 'undefined' && window.nsgMazePuzzle?.guide();
  if (Array.isArray(trail)) return;   // 同時に別の道へ案内しない
  if (trail === 'maze' || (now >= mzRt.showUntil && mzHelpOn())) {   // おたすけ：ゴールへの 道すじを 水色の 流れる 線で いつも（16マス先まで。金の 米つぶと まちがえない 色と 形）
    // はじめの 案内は 水色の 道すじだけ。説明の 知らせを 重ねない
    const S = MZ_K * T, pts = mzRt.path.slice(0, 17).map(([cx, cy]) => [ox + cx * S + S / 2, oy + cy * S + S / 2]);
    if (pts.length < 2) return;
    ctx.save();
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);   // ゆるい めいろの 道すじと 同じ 曲線（さかいの まん中を とおり、マスの まん中へ 引かれる）
    for (let i = 1; i < pts.length - 1; i++) { if (rec) ctx.lineTo(pts[i][0], pts[i][1]); else ctx.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2); }
    ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
    ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = Math.max(4, T * 0.5); ctx.stroke();   // ふち
    ctx.setLineDash([T * 0.7, T * 0.45]); ctx.lineDashOffset = -(now / 25) % (T * 1.15);   // 先へ 流れる
    ctx.strokeStyle = '#1269da'; ctx.lineWidth = Math.max(2, T * 0.3); ctx.stroke();
    ctx.restore();
    const [ex, ey] = pts[pts.length - 1], [px, py] = pts[pts.length - 2], a = Math.atan2(ey - py, ex - px), h = T * 0.6;   // 線の 先に 矢じり
    ctx.fillStyle = '#7fe0ff'; ctx.strokeStyle = 'rgba(10,30,45,.8)'; ctx.lineWidth = Math.max(1, T / 8);
    ctx.beginPath(); ctx.moveTo(ex + Math.cos(a) * h, ey + Math.sin(a) * h); ctx.lineTo(ex + Math.cos(a + 2.4) * h, ey + Math.sin(a + 2.4) * h); ctx.lineTo(ex + Math.cos(a - 2.4) * h, ey + Math.sin(a - 2.4) * h); ctx.closePath(); ctx.fill(); ctx.stroke();
    mzHelp.dots = pts.length - 1;
    return;
  }
  if (now >= mzRt.showUntil) return;
  const S = MZ_K * T, pts = mzRt.path.slice(1, 9);
  const P = mzRt.path, last = pts.length - 1;
  pts.forEach(([cx, cy], k) => {   // ルート：その マスから 次へ 進む 向きの 矢じりが スタート側から ゴール側へ 流れる
    const i = k + 1, nxt = P[i + 1], dir = nxt ? [nxt[0] - cx, nxt[1] - cy] : [cx - P[i - 1][0], cy - P[i - 1][1]], ang = mzRouteChevAngle(dir[0], dir[1]);   // 続きが あれば そちらへの 向き、なければ（本当の 最後・1つだけの ときも）入ってきた 向き
    const on = Math.floor(now / 120) % 8 === k, end = i === P.length - 1, r = T * (end ? (on ? 0.8 : 0.7) : on ? 0.62 : 0.45), p = mzOn((cx + 0.5) * MZ_K, (cy + 0.5) * MZ_K), X = ox + p[0] * T, Y = oy + p[1] * T;   // 道すじの 上に。end は 本当の ゴールの マスの ときだけ（8つ目で 切り捨てた 点は ふつうの 矢じり）
    const dart = q => { ctx.beginPath(); ctx.moveTo(q, 0); ctx.lineTo(-q * 0.8, -q * 0.9); ctx.lineTo(-q * 0.3, 0); ctx.lineTo(-q * 0.8, q * 0.9); ctx.closePath(); ctx.fill(); };   // うしろに 切れこみの ある 矢じり
    ctx.save(); ctx.translate(X, Y); ctx.rotate(ang);
    ctx.fillStyle = '#1a1a1a'; dart(r + Math.max(1, T / 6));
    ctx.fillStyle = end ? (on ? '#ffe680' : '#ffd54f') : on ? '#ffd54f' : '#ffffff'; dart(r);
    ctx.restore();
  });
}
// ゴールの 時間と ★の 目やす（目安時間・★の 計算・まよわず度）は やめた（サイクル85・Dordogne：着いた ことだけで 完結。速さや 近道の 上手さで 優劣を つけない）。時計の 進みだけ mzClock で 残す（窓・あそびかた・画面が かくれている 間は 止める）
// 時計の 字の 大きさ（画面の 点）。運営者の声「プレイ画面に小さい文字が多くてわかりにくいので大きい文字シンプルに」（2026-10-27）：13 → 18
const MZ_CLOCK_PX = 18;
function mzClock(now) {
  const dt = mzRt.clockT ? Math.min(now - mzRt.clockT, Math.max(0, now - mzRt.t0)) : 0;   // いまの ゴールが 始まってからの 分だけ
  mzRt.clockT = now;
  if (mzRt.t0 && (dt > 1000 || mapCovered(true) || !howtoEl.hidden || sightBusy())) mzRt.t0 += dt;   // 止める（画面が かくれて 1こまが 長い ときも）
}
function mzClockFoot(dpr, now) {   // 時計の 札は 描かない ので いつも 0（運営者の声 2026-11-03「文字が多すぎる」。時計の 進みは mzClock で 残す）
  return 0;
}
function drawMzClock(w, dpr, now) {
  return;   // 黒帯の 時間・★・🍚% と かかし・ばねの のこり秒は 描かない（サイクル85：★の 判定ごと 廃止）
}
// 足あと：いまの ゴールへ 向かう あいだに 通った 通路の マスに、うすい お米の しるし（同じ 行き止まりに 何度も 入らない ように。迷路の 紙に えんぴつで しるしを つける かわり）
const mzGateUsed = new Set();   // 通った 近道の 戸（mzGate の キー）。この 画面の 間だけ（セーブは 増やさない＝古い セーブでも こわれない）
let mzTrailPrev = '';
const mzTrail = new Map();   // 'cx,cy' → [cx, cy]（通った 順。多すぎたら 古い ほうから すてる）
// 「まよわず ゴール」の ための 通った マスの 数（足あとの 絵とは べつ。同じ マスを また 通っても 数え、上限も ない）。
// さかいの 上で 行ったり 来たり（0.4秒 以内に 1つ前の マスへ もどる）した ぶんは 数えない。とりけすのは 直前に 数えた 1歩だけ
// （とりけした あとに また またいだら 数える。何度 またいでも、それより 前の 歩数は へらない）
// 転がる 1/120秒ごとに 数える（rollStep の あと）。それでも ななめに 2つの さかいを 同時に こえた（0,0 → 1,1）ときは、よこ → たての 2歩に わけて 数える
// （道すじの 歩数は たて・よこを べつに 数える。2歩めは ふつうに とりけせる）。とんだ（4マスより 遠く）ときは 1歩
const mzMv = { n: 0, cell: '', prev: '', t: 0, undo: false, x: 0, y: 0 };
function mzMvReset(m) { m.n = 0; m.undo = false; m.prev = ''; }   // 次の ゴール：いまの マスから 数えはじめる（前の ゴールの 最後の 1歩は とりけせない）
function mzMvStep(m, x, y, now) {
  const k = x + ',' + y;
  if (k === m.cell) return;
  if (m.cell && Math.abs(x - m.x) === 1 && Math.abs(y - m.y) === 1) mzMvStep(m, x, m.y, now);   // ななめ：まず よこの 1歩
  if (m.cell) {
    const d = Math.abs(x - m.x) + Math.abs(y - m.y);
    if (d === 1 && m.undo && k === m.prev && now - m.t < 400) { m.n = Math.max(0, m.n - 1); m.undo = false; }
    else { m.n += d <= 4 ? d : 1; m.undo = d === 1; }
  }
  m.prev = m.cell; m.cell = k; m.t = now; m.x = x; m.y = y;
}
function mzTrailTick() {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K), k = a + ',' + b;
  mzMvStep(mzMv, a, b, performance.now());
  mzGateWalk(mzTrailPrev, a, b);
  mzTrailPrev = k;
  if (mzTrail.has(k) || !(mzType(a, b) === 1 || mzSpotCell(a, b))) return;
  mzTrail.set(k, [a, b]);
  if (mzTrail.size > 3000) mzTrail.delete(mzTrail.keys().next().value);
}
// 地図タイル（Carto）：迷路を 8×8マスの 正方形タイルに 区切り、お米が はじめて 入った タイルが「はまる」。この 画面の 間だけ 持つ（セーブ・ポイント・文字は 増やさない）
const MZ_TILE_N = 8, mzTiles = new Map();   // '列,行' → [列, 行, はまった時刻]（タイルの 番号。マス座標 ÷ 8）
function mzTileTick() {   // 記録だけ（取得・ポイント・音・浮き文字は なし）
  if (rp.x === null) return;
  const a = Math.floor(Math.floor(rp.x / MZ_K) / MZ_TILE_N), b = Math.floor(Math.floor(rp.y / MZ_K) / MZ_TILE_N), k = a + ',' + b;
  if (!mzTiles.has(k)) mzTiles.set(k, [a, b, performance.now()]);
}
function drawMzTiles(tx0, ty0, tx1, ty1, ox, oy, T, now) {   // はまった タイルを クリーム色の 紙タイルに：薄い 塗り ＋ 破線の ステッチ枠 ＋ 四隅の 小さな 丸。はまって いない タイルには 何も 描かない。はまった 直後は 約0.45秒で ふわっと はまる（操作は 止めない）。もやの 前
  if (!mzTiles.size) return;
  const S = MZ_TILE_N * MZ_K * T, g = Math.max(2, T * 0.25), r = Math.max(1.5, T * 0.12);
  ctx.save();
  for (const [a, b, t0] of mzTiles.values()) {
    const X = ox + a * S, Y = oy + b * S;
    if (X > ctx.canvas.width || Y > ctx.canvas.height || X + S < 0 || Y + S < 0) continue;
    const p = t0 ? Math.min(1, Math.max(0, (now - t0) / 450)) : 1, ins = (1 - p) * S * 0.05, X2 = X + ins, Y2 = Y + ins, S2 = S - 2 * ins;
    ctx.globalAlpha = p;
    ctx.fillStyle = 'rgba(255,244,214,.18)'; ctx.fillRect(X2, Y2, S2, S2);
    ctx.strokeStyle = 'rgba(214,176,112,.55)'; ctx.lineWidth = Math.max(1, T * 0.06); ctx.setLineDash([g, g]); ctx.strokeRect(X2 + g, Y2 + g, S2 - 2 * g, S2 - 2 * g);
    ctx.setLineDash([]); ctx.fillStyle = 'rgba(214,176,112,.7)';
    for (const [cx, cy] of [[X2 + g, Y2 + g], [X2 + S2 - g, Y2 + g], [X2 + g, Y2 + S2 - g], [X2 + S2 - g, Y2 + S2 - g]]) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}
// 一度通った 近道（P5）：ゴールの 戸（mzGate）の さかいを お米が またいだら「通った」。通った 戸だけ 金色の 門に 光って のこり、まだの 戸は クリーム色の 石の 門
function mzGateWalk(prev, a, b) {
  if (!prev || !mzGate.size) return;
  const [pa, pb] = prev.split(',').map(Number), dx = a - pa, dy = b - pb;
  if (Math.abs(dx) + Math.abs(dy) !== 1) return;
  const key = mzGateKey(pa, pb, dx, dy);
  if (mzGate.has(key)) mzGateUsed.add(key);
}
function drawMzGates(tx0, ty0, tx1, ty1, ox, oy, T, now) {
  if (!mzGate.size) return;
  const q = Math.max(2, Math.round(T / 5)), pulse = (Math.sin(now / 420) + 1) / 2;
  for (const k of mzGate.keys()) {
    const m = /^(-?\d+),(-?\d+)([rd])$/.exec(k);
    if (!m) continue;
    const cx = +m[1], cy = +m[2], dx = m[3] === 'r' ? 1 : 0, dy = 1 - dx, used = mzGateUsed.has(k);
    if (cx < tx0 / MZ_K - 2 || cx > tx1 / MZ_K + 2 || cy < ty0 / MZ_K - 2 || cy > ty1 / MZ_K + 2) continue;
    // 戸の 開き口（2マスの さかいの まん中）に、さかいに 沿った 2本の 柱と それを 結ぶ 梁で「門」の 形を 描く
    const p = mzOn((cx + 0.5 + dx * 0.5) * MZ_K, (cy + 0.5 + dy * 0.5) * MZ_K), X = Math.round(ox + p[0] * T), Y = Math.round(oy + p[1] * T);
    const px = dy, py = dx, gap = T * 0.42, s = Math.max(3, T * 0.2), e = Math.round(s / 2);
    const ax = X + px * gap, ay = Y + py * gap, bx = X - px * gap, by = Y - py * gap;   // 2本の 柱の 中心（梁と 共有）
    if (used) {   // 通った 門は まるい 金の 光（四角い 光は やめた）
      const h = q * 2 + Math.round(pulse * q);
      ctx.fillStyle = `rgba(255,214,102,${0.22 + pulse * 0.16})`; ctx.beginPath(); ctx.arc(X, Y, h * 1.1, 0, Math.PI * 2); ctx.fill();
    }
    ctx.save();
    ctx.lineCap = 'butt'; ctx.lineWidth = Math.max(2, T * 0.14);
    ctx.strokeStyle = used ? '#ffd24a' : `rgba(255,248,230,${0.55 + 0.3 * pulse})`;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax - px * T * 0.22, ay - py * T * 0.22); ctx.moveTo(bx, by); ctx.lineTo(bx + px * T * 0.22, by + py * T * 0.22); ctx.stroke();   // 梁は 柱から 内がわへ 少しだけ（まん中は 開けて、通れる 開き口が 見えるように）
    for (const [qx, qy] of [[ax, ay], [bx, by]]) {   // 柱は まるく・ふちは やわらかい 茶色（黒い 四角は やめた）
      ctx.fillStyle = 'rgba(120,96,70,.55)'; ctx.beginPath(); ctx.arc(qx, qy, e + 1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = used ? '#ffe066' : '#fff8e6'; ctx.beginPath(); ctx.arc(qx, qy, e, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
}
function drawMzHalf(ox, oy, T, now) {   // 道のりの まん中の 門：通る前は クリーム、通ったら 金（その めいろの 間 ずっと）。通った 直後だけ 金の 輪が 1回
  const c = mzHalf.cell;
  if (!c) return;
  const p = mzOn((c[0] + 0.5) * MZ_K, (c[1] + 0.5) * MZ_K), X = Math.round(ox + p[0] * T), Y = Math.round(oy + p[1] * T);
  if (X < -T * 3 || Y < -T * 3 || X > cv.width + T * 3 || Y > cv.height + T * 3) return;
  const used = mzHalf.passed, dx = mzHalf.dir[0], dy = mzHalf.dir[1], px = dy === 0 && dx === 0 ? 0 : -dy, py = dy === 0 && dx === 0 ? 1 : dx;   // 柱は 進む 向きと 直角
  const gap = T * 0.42, s = Math.max(3, T * 0.2), e = Math.round(s / 2), ax = X + px * gap, ay = Y + py * gap, bx = X - px * gap, by = Y - py * gap;
  ctx.save();
  if (used && now - mzHalf.at < 800) {
    const u = (now - mzHalf.at) / 800;
    ctx.strokeStyle = `rgba(255,224,102,${0.6 * (1 - u)})`; ctx.lineWidth = Math.max(1, T * 0.08);
    ctx.beginPath(); ctx.arc(X, Y, T * (0.3 + 1.2 * u), 0, Math.PI * 2); ctx.stroke();
  }
  ctx.lineCap = 'butt'; ctx.lineWidth = Math.max(2, T * 0.14);
  ctx.strokeStyle = used ? '#ffd24a' : '#fff8e6';
  ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax - px * T * 0.22, ay - py * T * 0.22); ctx.moveTo(bx, by); ctx.lineTo(bx + px * T * 0.22, by + py * T * 0.22); ctx.stroke();
  for (const [qx, qy] of [[ax, ay], [bx, by]]) {
    ctx.fillStyle = '#1a1a1a'; ctx.fillRect(Math.round(qx - e - 1), Math.round(qy - e - 1), e * 2 + 2, e * 2 + 2);
    ctx.fillStyle = used ? '#ffe066' : '#fff8e6'; ctx.fillRect(Math.round(qx - e), Math.round(qy - e), e * 2, e * 2);
  }
  ctx.restore();
}
function mzBloomScale(n) {   // 歩き込んだ 道ほど 花が 大きい：となりの 歩いた マス数(0〜4)で 1〜2.4倍。純粋
  if (typeof n !== 'number' || !(n > 0)) return 1;
  return Math.min(2.4, 1 + 0.35 * n);
}
function mzEntrancePulse(now) {   // 未踏への 入口印の 透明度（0.2〜0.9）：ゆっくり 脈打つ。数でなければ 0.8。純粋
  if (typeof now !== 'number' || !isFinite(now)) return 0.8;
  return 0.55 + 0.35 * Math.sin(now / 300);
}
function mzRailTiePerp(dx, dy) { if (typeof dx !== 'number' || typeof dy !== 'number' || !isFinite(dx) || !isFinite(dy) || (dx === 0 && dy === 0)) return [1, 0]; const l = Math.hypot(dx, dy); return [-dy / l, dx / l]; }   // 枕木の 向き（進行方向と 直角）。駅メモ！の 線路
function mzFieldArea(p, q, r) {   // 3つの 駅で 囲む 三角形の 面積（フィールド）。点は [x, y]。配列・数で なければ 0。純粋
  if (!Array.isArray(p) || !Array.isArray(q) || !Array.isArray(r)) return 0;
  const v = [p[0], p[1], q[0], q[1], r[0], r[1]];
  if (v.some(n => typeof n !== 'number' || !isFinite(n))) return 0;
  return Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2;
}
function mzFootprint(dx, dy, seq) {   // 足跡（モンハンNow）：進む 向きの 角度と、左右（seq の 偶奇で -1 / +1）。数でない・有限でない・(0,0)・seq が 有限でない ときは 角度0・ずれ0。純粋
  if (typeof dx !== 'number' || typeof dy !== 'number' || !isFinite(dx) || !isFinite(dy) || (dx === 0 && dy === 0)) return { angle: 0, side: 0 };
  const s = Number(seq); if (!isFinite(s)) return { angle: 0, side: 0 };
  return { angle: Math.atan2(dy, dx), side: Math.abs(Math.floor(s)) % 2 === 0 ? -1 : 1 };
}
function mzTerritory(steps) {   // 領地の 光（Orna）：歩いた 歩数（mzTrail.size）→ { r：マス幅に 対する 半径の 倍率, a：中心の こさ }。段式で 80歩で 上限。数でない・有限でない・小数で 1に 満たない は { r:0, a:0 }
  if (typeof steps !== 'number' || !isFinite(steps)) return { r: 0, a: 0 };
  const n = Math.floor(steps);
  if (n <= 0) return { r: 0, a: 0 };
  if (n < 10) return { r: 1.15, a: 0.16 };
  if (n < 30) return { r: 1.45, a: 0.22 };
  if (n < 80) return { r: 1.75, a: 0.28 };
  return { r: 2.05, a: 0.34 };
}
function drawMzTerritory(tx0, ty0, tx1, ty1, ox, oy, T) {   // 歩いた マスの まわりに 地区色の やわらかい 領地の 光を にじませる（塗り道の 下地）。円が 重なって 面に なる。読むだけ
  if (!mzTrail.size) return;
  const t = mzTerritory(mzTrail.size);
  if (!t.r) return;
  const m = Math.ceil(t.r), c0 = Math.floor(tx0 / MZ_K) - m, r0 = Math.floor(ty0 / MZ_K) - m, c1 = Math.ceil(tx1 / MZ_K) + m, r1 = Math.ceil(ty1 / MZ_K) + m;   // 円の 半径ぶん 画面の 外の マスも 対象に（端で 光が 欠けないように）
  const S = MZ_K * T, R = t.r * S;
  ctx.save();
  for (const [cx, cy] of mzTrail.values()) {
    if (cx < c0 || cx > c1 || cy < r0 || cy > r1) continue;
    const p = mzOn((cx + 0.5) * MZ_K, (cy + 0.5) * MZ_K), X = ox + p[0] * T, Y = oy + p[1] * T;
    const ar = mzArea(cx, cy), rgb = ar ? mzZoneTint(ar).rgb : '255,214,102';
    const g = ctx.createRadialGradient(X, Y, 0, X, Y, R);
    g.addColorStop(0, 'rgba(' + rgb + ',' + t.a + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X, Y, R, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function drawMzTrail(tx0, ty0, tx1, ty1, ox, oy, T, now) {   // 歩いた 道を 太い 塗り道に（テクテクライフ）：足あとの マスの まん中に 大きな 丸、通れる となりの 足あとへ 太い 線（壁は こえない）
  if (!mzTrail.size) return;
  const c0 = Math.floor(tx0 / MZ_K) - 1, r0 = Math.floor(ty0 / MZ_K) - 1, c1 = Math.ceil(tx1 / MZ_K), r1 = Math.ceil(ty1 / MZ_K);
  const rg = Math.max(2, T * 0.3), lw = Math.max(3, T * 0.5), grains = [], links = [], flowers = [], stations = [], stationAll = [], hubAll = [];
  const S = MZ_K * T, edges = [], entrances = [];   // ふちどり：歩いた マスと まだの マスの 境目の 辺 [X, Y, dx, dy, rgb]
  let seq = 0;   // 通った 順の 通し番号（画面の 外の マスも 数える）
  const prints = []; let pend = null;   // 足跡（モンハンNow）：6マスごとの マスを、つぎの マスへの 向きで。最後の マス（つぎが ない）は 描かない
  for (const [cx, cy] of mzTrail.values()) {
    seq++;
    const pn = mzOn((cx + 0.5) * MZ_K, (cy + 0.5) * MZ_K);
    if (pend) { prints.push([pend[0], pend[1], ox + pn[0] * T - pend[0], oy + pn[1] * T - pend[1], pend[2], pend[3], pend[4]]); pend = null; }
    if (seq % 6 === 0) pend = [ox + pn[0] * T, oy + pn[1] * T, seq / 6, cx, cy];
    if (seq % 10 === 0) { const pp = mzOn((cx + 0.5) * MZ_K, (cy + 0.5) * MZ_K), arA = mzArea(cx, cy); stationAll.push([ox + pp[0] * T, oy + pp[1] * T, arA ? mzZoneTint(arA).rgb : '220,70,60']); }   // リンク用は 画面の 外の 駅も ふくむ（とばして 結ばない・画面を 横切る 線も 描く）
    if (seq % 30 === 0) { const ph = mzOn((cx + 0.5) * MZ_K, (cy + 0.5) * MZ_K), arH = mzArea(cx, cy); hubAll.push([ox + ph[0] * T, oy + ph[1] * T, arH ? mzZoneTint(arH).rgb : '220,70,60']); }   // 拠点（30マスごと）も 画面の 外の 中心を ふくむ（輪の 一部が 見えるように）
    if (cx < c0 || cx > c1 || cy < r0 || cy > r1) continue;
    const at = (x, y) => { const p = mzOn(x, y); return [ox + p[0] * T, oy + p[1] * T]; };   // ゆるい めいろ：角の マスでは 道すじの カーブの 上に
    const a = at((cx + 0.5) * MZ_K, (cy + 0.5) * MZ_K);
    grains.push(a);
    const ar = mzArea(cx, cy);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!mzTrail.has((cx + dx) + ',' + (cy + dy))) edges.push([ox + cx * S, oy + cy * S, dx, dy, ar ? mzZoneTint(ar).rgb : '255,214,102']);   // 隣が まだの 方向の 辺だけ
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (mzOpen(cx, cy, dx, dy) && !mzTrail.has((cx + dx) + ',' + (cy + dy))) entrances.push([ox + (cx + 0.5) * S + dx * S / 2, oy + (cy + 0.5) * S + dy * S / 2, dx, dy]);   // 入口：通れるのに まだ 歩いていない となりへ つづく 辺の まん中
    if (seq % 10 === 0) stations.push([a[0], a[1], ar ? mzZoneTint(ar).rgb : '220,70,60']);   // 10マスごとに 駅
    let nb = 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (mzTrail.has((cx + dx) + ',' + (cy + dy)) && mzOpen(cx, cy, dx, dy)) nb++;   // 4方向の 歩いた マス数（壁越しは 数えない）
    flowers.push([a[0] + T * 0.22, a[1] - T * 0.18, ar ? mzZoneTint(ar).rgb : '255,170,200', mzBloomScale(nb), nb >= 3]);   // 花は 地区の 色（なければ ピンク）
    for (const [dx, dy] of [[1, 0], [0, 1]]) if (mzTrail.has((cx + dx) + ',' + (cy + dy)) && mzOpen(cx, cy, dx, dy)) links.push([a, at((cx + 0.5 + dx) * MZ_K, (cy + 0.5 + dy) * MZ_K)]);
  }
  ctx.lineCap = 'butt'; ctx.lineWidth = Math.max(2, T * 0.12);
  for (const [X, Y, dx, dy, rgb] of edges) {   // 塗った 範囲の ふちどり（テクテクライフ）：地区色の 太い 線。塗り道の 下。毎フレーム おなじ
    ctx.strokeStyle = 'rgba(' + rgb + ',.9)'; ctx.beginPath();
    if (dx === 1) { ctx.moveTo(X + S, Y); ctx.lineTo(X + S, Y + S); } else if (dx === -1) { ctx.moveTo(X, Y); ctx.lineTo(X, Y + S); } else if (dy === 1) { ctx.moveTo(X, Y + S); ctx.lineTo(X + S, Y + S); } else { ctx.moveTo(X, Y); ctx.lineTo(X + S, Y); }
    ctx.stroke();
  }
  ctx.lineCap = 'butt'; ctx.strokeStyle = 'rgba(101,67,33,.8)'; ctx.lineWidth = Math.max(2, T * 0.14);   // 枕木（駅メモ！の 線路）：歩いた 道の つながりごとに 中点へ 直角の 茶色い 棒。塗り道より 長く、両がわに はみ出す。塗り道の 下
  const tieH = (lw + T * 0.55) / 2;
  ctx.beginPath();
  for (const [p, q] of links) { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], u = mzRailTiePerp(q[0] - p[0], q[1] - p[1]); ctx.moveTo(m[0] - u[0] * tieH, m[1] - u[1] * tieH); ctx.lineTo(m[0] + u[0] * tieH, m[1] + u[1] * tieH); }
  ctx.stroke();
  ctx.lineCap = 'round';
  const stroke = (col, w) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); for (const [p, q] of links) { ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke(); };
  const dot = (col, r) => { ctx.fillStyle = col; for (const [X, Y] of grains) { ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.fill(); } };
  stroke('rgba(26,26,26,.35)', lw + 2); dot('rgba(26,26,26,.35)', rg + 1);
  stroke('rgba(255,250,232,.55)', lw); dot('rgba(255,250,232,.55)', rg);
  ctx.strokeStyle = 'rgba(70,70,78,.85)'; ctx.lineWidth = Math.max(1.5, T * 0.05); ctx.beginPath();   // レール（駅メモ！の 線路）：枕木の 上に 2本の 細い 平行線。つながりごとに 直角へ ずらして 引く
  for (const [p, q] of links) { const u = mzRailTiePerp(q[0] - p[0], q[1] - p[1]), o = T * 0.16; for (const s of [-1, 1]) { ctx.moveTo(p[0] + u[0] * o * s, p[1] + u[1] * o * s); ctx.lineTo(q[0] + u[0] * o * s, q[1] + u[1] * o * s); } }
  ctx.stroke();
  const pr0 = Math.max(1.5, T * 0.09);   // 花びらの 半径（花 全体は 直径 約0.43T）
  for (const [X, Y, rgb, scale, full] of flowers) {   // 歩いた マスに 花（ピクミン ブルーム）：花びら5まい・中心は 黄色。歩き込んだ 場所ほど 大きく、となり3つ以上は 満開（外側に 薄い 花びら）。毎フレーム おなじ 位置
    const pr = pr0 * scale;
    if (full) {
      ctx.fillStyle = 'rgba(' + rgb + ',.35)';
      for (let i = 0; i < 5; i++) { const an = i * Math.PI * 2 / 5 - Math.PI / 2 + Math.PI / 5; ctx.beginPath(); ctx.arc(X + Math.cos(an) * pr * 1.4 * 1.55, Y + Math.sin(an) * pr * 1.4 * 1.55, pr * 1.55, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.fillStyle = 'rgba(' + rgb + ',.95)';
    for (let i = 0; i < 5; i++) { const an = i * Math.PI * 2 / 5 - Math.PI / 2; ctx.beginPath(); ctx.arc(X + Math.cos(an) * pr * 1.4, Y + Math.sin(an) * pr * 1.4, pr, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.arc(X, Y, pr * 0.8, 0, Math.PI * 2); ctx.fill();
  }
  for (let i = 0; i + 1 < stationAll.length; i++) {   // 駅と 駅の リンク（Ingress Prime）：つづく 駅を 地区色の 直線で むすぶ。下地の 薄い 光 ＋ 白い 芯線。駅印の 下。毎フレーム おなじ
    const p = stationAll[i], q = stationAll[i + 1];
    ctx.strokeStyle = 'rgba(' + p[2] + ',.28)'; ctx.lineWidth = Math.max(3, T * 0.22); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = Math.max(1.5, T * 0.07); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
  }
  for (let i = 0; i + 2 < stationAll.length; i += 2) {   // フィールド（Ingress Prime）：つづく 駅を 3つずつ（端の 駅は 共有）。囲んだ 三角形を 最初の 駅の 地区色の 薄い 膜で 塗る。まっすぐ（面積 ほぼ 0）は 塗らない。駅リンクの 上・拠点リングと 駅印の 下
    const p = stationAll[i], q = stationAll[i + 1], r = stationAll[i + 2];
    if (mzFieldArea(p, q, r) > T * T * 4) { ctx.fillStyle = 'rgba(' + p[2] + ',.13)'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.lineTo(r[0], r[1]); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(' + p[2] + ',.28)'; ctx.lineWidth = Math.max(3, T * 0.22); ctx.beginPath(); ctx.moveTo(r[0], r[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = Math.max(1.5, T * 0.07); ctx.beginPath(); ctx.moveTo(r[0], r[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); }   // 閉じる 辺（r→p）も リンク線で 引いて、3本で 囲んだことが 見えるように
  }
  ctx.save(); ctx.fillStyle = 'rgba(40,26,16,.75)';   // 足跡：進む 向きを 向いた 濃い 楕円。進行方向と 直角へ 左右 交互に ずらす（地面の 印。駅印より 下）
  for (const [X, Y, dx, dy, k, pcx, pcy] of prints) {
    if (X < ox + tx0 * T - T || X > ox + tx1 * T + T || Y < oy + ty0 * T - T || Y > oy + ty1 * T + T) continue;
    const f = mzFootprint(dx, dy, k);
    if (!f.side) continue;
    if (!(Math.hypot(dx, dy) > S * 0.9 && Math.hypot(dx, dy) < S * 1.1)) continue;   // つぎの 挿入マスが となりでない（再訪を はさんだ）ときは 向きが 信じられないので 描かない
    if (!mzOpen(pcx, pcy, Math.round(dx / S), Math.round(dy / S))) continue;   // 壁越しの 向きも 描かない（通れる 方向だけ）
    const off = f.side * T * 0.18, fx = X - Math.sin(f.angle) * off, fy = Y + Math.cos(f.angle) * off;
    ctx.beginPath(); ctx.ellipse(fx, fy, T * 0.25, T * 0.15, f.angle, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(fx + Math.cos(f.angle) * T * 0.3, fy + Math.sin(f.angle) * T * 0.3, T * 0.09, 0, Math.PI * 2); ctx.fill();   // つま先の 小さい 丸（進む 側）で 前後が 分かる
  }
  ctx.restore();
  const sr = Math.max(4, T * 0.38);
  const hr = Math.max(10, T * 1.5, sr * 4);   // 小さい 倍率でも 駅印の 4倍を 保つ
  for (const [X, Y, rgb] of hubAll) {   // 拠点リング（モンハンNow の 出現サークル）：30マスごとの 大きな 節目を 駅印の 約4倍の 輪で。薄い 塗り ＋ 地区色の 外輪 ＋ 白い 内輪。駅印の 下。毎フレーム おなじ
    ctx.fillStyle = 'rgba(' + rgb + ',.14)'; ctx.beginPath(); ctx.arc(X, Y, hr, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(' + rgb + ',.85)'; ctx.lineWidth = Math.max(3, T * 0.14); ctx.beginPath(); ctx.arc(X, Y, hr, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = Math.max(1.5, T * 0.06); ctx.beginPath(); ctx.arc(X, Y, hr * 0.8, 0, Math.PI * 2); ctx.stroke();
  }
  for (const [X, Y, rgb] of stations) {   // 駅印（駅メモ！）：白い 円 ＋ 地区色の 太い 輪 ＋ 中心の 点。毎フレーム おなじ
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X, Y, sr, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgb(' + rgb + ')'; ctx.lineWidth = Math.max(2, T * 0.12); ctx.beginPath(); ctx.arc(X, Y, sr, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgb(' + rgb + ')'; ctx.beginPath(); ctx.arc(X, Y, sr * 0.38, 0, Math.PI * 2); ctx.fill();
  }
  const ea = calmMotion ? 0.8 : mzEntrancePulse(now);   // 入口印（世界樹の迷宮）：まだ 行っていない 通路の 入口に 白い 三角。駅印の 上。ゆっくり 脈打つ
  ctx.fillStyle = 'rgba(255,255,255,' + ea + ')'; ctx.strokeStyle = 'rgba(26,26,26,.35)'; ctx.lineWidth = Math.max(1, T * 0.05); ctx.lineJoin = 'round';
  for (const [X, Y, dx, dy] of entrances) {
    const tip = [X + dx * T * 0.34, Y + dy * T * 0.34], base = [X - dx * T * 0.14, Y - dy * T * 0.14], perp = [dy, dx];
    ctx.beginPath(); ctx.moveTo(tip[0], tip[1]); ctx.lineTo(base[0] + perp[0] * T * 0.24, base[1] + perp[1] * T * 0.24); ctx.lineTo(base[0] - perp[0] * T * 0.24, base[1] - perp[1] * T * 0.24); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.lineJoin = 'miter';
  ctx.lineCap = 'butt';
}
// 米粒ドット（パックマン。踏破の見える化）：めいろの 通路の マスの まん中に 小さくて 淡い 米つぶを 置き、お米が マスに 入ると 消える。歩いた 道が 見えて 消えていく。
// 金の 米つぶ（行き止まり・ひろうと +pt）・ごはんつぶの 列（ふれて ひろう・音）・足あと（いまの ゴール分）とは べつ。ポイント・収集・袋には 関係しない。
// 食べた マスは 区域（mzAreas）に もつ：区域が 作りなおされれば 最初から 置き直し。置かない マス：名所の 参道・金の 米つぶ・びゅんパネル・ごはんつぶの 列の ある マス
function mzPebSkip(a) {   // ドットを 置かない マス（ごはんつぶの 列の ある マス）
  if (!a.pebSkip) { a.pebSkip = new Set(); for (const L of mzLineSet(a)) for (const d of L.dots) a.pebSkip.add(Math.floor(d[0] / MZ_K) + ',' + Math.floor(d[1] / MZ_K)); }
  return a.pebSkip;
}
function mzPebOk(a, cx, cy) {   // その マスに ドットが ある（まだ 食べていない）か
  if (!a || a.t[(cy - a.y0) * MZ_R + cx - a.x0] !== 1 || (a.eaten && a.eaten.has(cx + ',' + cy)) || mzSpotCell(cx, cy) || mzGrainAt(cx, cy) || mzPadAt(cx, cy) >= 0) return false;
  return !mzPebSkip(a).has(cx + ',' + cy);
}
// エリア踏破率（テクテクライフ）：「エリア」は めいろの 区域（32×32マス）。%＝食べた ドットの マス ÷ ドットを 置ける 通路の マス。
// 金の米つぶの マスは ひろった かどうかで 置く・置かないが かわるので 分母から のぞく（食べた 数も 分母の マスだけ 数える）。
// 食べた 印は 区域（eaten）に あるので、区域が 作りなおされれば % も 0 から。100% の お祝いだけ 区域ごとに 1回（nsg_fanfare）
function mzPebStat(a) {   // { n 食べた, total 分母 }（分母 0 なら total 0）
  const key = mzSpotCells.size + ':' + mzSpotV + ':' + (a.eaten ? a.eaten.size : 0);
  if (a.pst && a.pstKey === key) return a.pst;
  const grains = mzGrainSet(a), skip = mzPebSkip(a);
  let n = 0, total = 0;
  for (let j = 0; j < MZ_R; j++) for (let i = 0; i < MZ_R; i++) {
    const k = j * MZ_R + i, cx = a.x0 + i, cy = a.y0 + j;
    if (a.t[k] !== 1 || grains.has(k) || mzSpotCell(cx, cy) || mzPadAt(cx, cy) >= 0 || skip.has(cx + ',' + cy)) continue;
    total++;
    if (a.eaten && a.eaten.has(cx + ',' + cy)) n++;
  }
  a.pstKey = key; a.pst = { n, total };
  return a.pst;
}
const mzPebPct = a => { const s = a && mzPebStat(a); return s && s.total > 0 ? Math.floor(s.n * 100 / s.total) : -1; };   // 切りすてる：100 は ぜんぶ 食べた ときだけ。出せなければ -1
function mzFanfareDone(k, set) {   // 100% の お祝いを 出した 区域の 記録（軽い 文字列の 一覧。こわれていたら 空）
  try {
    const L = JSON.parse(localStorage.getItem('nsg_fanfare') || '[]').filter(x => typeof x === 'string').slice(-400);
    if (!set) return L.includes(k);
    if (!L.includes(k)) L.push(k);
    localStorage.setItem('nsg_fanfare', JSON.stringify(L));
  } catch (e) { return !!set && false; }
  return true;
}
function mzFanfare(a) {   // 区域の ドットを ぜんぶ 食べた：小さな お祝い（区域ごとに 1回だけ。記録に あれば 出さない。ポイントは つけない）
  if (mzPebPct(a) !== 100 || a.fanfared) return;
  a.fanfared = true;
  const fk = a.rx + '_' + a.ry;
  if (mzFanfareDone(fk)) return;
  mzFanfareDone(fk, true);
  chordSound(); roll.happyT = Math.max(roll.happyT || 0, 1); riceSay('ぜんぶ 通った！', 1800, 'happy');
  const now = performance.now(), cols = ['#ffffff', '#fff6c2', '#ffe066'];
  for (let j = 0; j < 12; j++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 2.5; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[j % 3], life: 0.5 + Math.random() * 0.4 }); }
}
function mzPebTick() {   // お米の いる マスの ドットを 食べる（まいコマ）
  if (rp.x === null) return;
  const cx = Math.floor(rp.x / MZ_K), cy = Math.floor(rp.y / MZ_K), a = mzArea(cx, cy);
  if (!mzPebOk(a, cx, cy)) return;
  (a.eaten || (a.eaten = new Set())).add(cx + ',' + cy);
  dirty = true;
  mzFanfare(a);
}
// 踏破マップ＋ズーム連動フォグ（世界樹・ローグライクの 3段階フォグ）：通路の マスを「未踏／踏破済み（視界の 外）／視界の 中」で 濃淡を わける。
// 通った 印は 新しい セーブを 増やさず、米粒ドットの 食べた 印（区域の eaten）と 足あと（mzTrail）を 使う（区域が 作りなおされれば ドットと 同じく 置き直し）。
// ズーム（mzScale）：1＝全体を うすく（未踏だけ もや。視界の 制限なし）、2〜4＝近づくほど 現在地の まわりだけ 見える。ゴールの マスは どの 段階でも フォグの 外で、やわらかく 光る。ポイント・収集・道すじは 動かさない
const MZ_FOG = { 1: { sight: 0, veil: 0.2 }, 2: { sight: 9, veil: 0.3 }, 3: { sight: 6, veil: 0.4 }, 4: { sight: 4, veil: 0.46 } };   // sight：見える 半径（マス。0＝制限なし）・veil：視界の 外の 未踏の こさ
function mzFogAlpha(scale, d, visited, bonus = 0) {   // d：お米からの 距離（マス）。{ veil 白いもやの こさ, tint 踏破の 色づけ }
  const f = MZ_FOG[Math.min(4, Math.max(1, Math.round(scale)))];
  const sight = f.sight ? f.sight + bonus : 0;   // bonus：たいまつを もっている 間の 視界の ふえる マス数（呼ぶ 側が mzTorchBonus() を 渡す。ここが 半径の 合流点）
  if (!sight) return { veil: visited ? 0 : f.veil, tint: visited ? 0.34 : 0 };   // ズームアウト：視界の 制限は なく、未踏の 通路網を うすく
  if (d <= sight) return { veil: 0, tint: visited ? 0.34 : 0 };
  return { veil: visited ? f.veil * 0.4 : f.veil, tint: visited ? 0.22 : 0 };
}
// 地区ごとの色味（第3弾サイクル3 P2。テクテクライフの「歩いた所が 自分の色に なる」）：区域の まん中の 地区を 1回 きめて、歩いた 通路の 色づけを 地区の 色に。コンプ率が 高い 地区ほど はっきり（game.js の areaTint）。となりの 市町は 金色のまま
function mzZoneTint(a) {
  if (a.zone === undefined || (!a.zone && a.zoneN !== G.spots.length)) {
    a.zoneN = G.spots.length;
    a.zone = G.spots.length && G.areaZone ? G.areaZone(toLatLng((a.x0 + MZ_R / 2) * MZ_K, (a.y0 + MZ_R / 2) * MZ_K)) : '';
  }
  const rgb = a.zone && G.areaRgb ? G.areaRgb(a.zone) : null;
  if (!rgb) return { rgb: '255,214,102', k: 1 };
  return { rgb: rgb.join(','), k: 1 + 0.35 * G.areaTint(a.zone, G.areaProgress(a.zone)) };
}
// フォグは 2回に わける（第3弾サイクル5 P：視界の 外は 本当に 見えない。DQウォークの 「見える 範囲＝遊べる 範囲」）。tint＝踏破の 色づけは 通路の 地色なので 早く、veil＝白い もやは 小物・ヒント・生きものの あとに 重ねて 覆う。お米・ゴールの 光は この あと／veil の 外
function mzFogCells(tx0, ty0, tx1, ty1, ox, oy, T, want) {   // want：'tint' か 'veil'。同じ こさを まとめた [色, 位置…]
  const S = MZ_K * T, c0 = Math.floor(tx0 / MZ_K) - 1, r0 = Math.floor(ty0 / MZ_K) - 1, c1 = Math.ceil(tx1 / MZ_K), r1 = Math.ceil(ty1 / MZ_K);
  const me = rp.x === null ? null : [rp.x / MZ_K, rp.y / MZ_K], gp = mzRt.path && mzRt.path.length ? mzRt.path[mzRt.path.length - 1] : null, sc = mzScale, tb = typeof mzTorchBonus === 'function' ? mzTorchBonus() : 0;   // たいまつの 視界ぶん
  const buckets = new Map();
  for (let ry = Math.floor(r0 / MZ_R); ry <= Math.floor(r1 / MZ_R); ry++) for (let rx = Math.floor(c0 / MZ_R); rx <= Math.floor(c1 / MZ_R); rx++) {
    const a = mzAreas.get(rx + '_' + ry);   // 読めている 区域だけ
    if (!a) continue;
    const zt = want === 'tint' ? mzZoneTint(a) : null;
    for (let cy = Math.max(r0, a.y0); cy <= Math.min(r1, a.y0 + MZ_R - 1); cy++) for (let cx = Math.max(c0, a.x0); cx <= Math.min(c1, a.x0 + MZ_R - 1); cx++) {
      if (a.t[(cy - a.y0) * MZ_R + cx - a.x0] !== 1 || (gp && gp[0] === cx && gp[1] === cy)) continue;   // 通路だけ。ゴールの マスは フォグの 外
      const visited = mzTrail.has(cx + ',' + cy) || !!(a.eaten && a.eaten.has(cx + ',' + cy)), d = me ? Math.hypot(cx + 0.5 - me[0], cy + 0.5 - me[1]) : 0, f = mzFogAlpha(sc, d, visited, tb);
      const k = want === 'tint' ? (f.tint < 0.01 ? '' : `rgba(${zt.rgb},${Math.min(0.58, f.tint * zt.k).toFixed(2)})`) : (f.veil < 0.01 ? '' : `rgba(244,240,222,${f.veil.toFixed(2)})`);
      if (!k) continue;
      const b = buckets.get(k) || buckets.set(k, []).get(k);
      b.push(ox + cx * S, oy + cy * S);
    }
  }
  return buckets;
}
function mzFogFill(buckets, S) {
  for (const [k, xs] of buckets) {
    ctx.fillStyle = k;
    for (let i = 0; i < xs.length; i += 2) ctx.fillRect(Math.floor(xs[i]), Math.floor(xs[i + 1]), Math.ceil(S), Math.ceil(S));
  }
}
function drawMzFogTint(tx0, ty0, tx1, ty1, ox, oy, T) {   // 早い 回：踏破の 色づけ（通路の 地色）
  if (typeof v3On !== 'undefined' && v3On) return;   // 立体の 層が 描く
  if (rec) return;
  mzFogFill(mzFogCells(tx0, ty0, tx1, ty1, ox, oy, T, 'tint'), MZ_K * T);
}
function mzGoalBeacon(n) { return typeof n !== 'number' || !(n >= 0) || n >= 40 ? 0 : Math.min(1, Math.max(0, (40 - n) / 40)); }   // ゴールまでの 残りマス数 → 光の柱の 育ち（0〜1。40マスより 遠いと 0、ゴールで 1）
function drawMzFogVeil(tx0, ty0, tx1, ty1, ox, oy, T, now) {   // 最後の 回：視界の 外の 小物・ヒント・生きもの・ドットを 白い もやで 覆う。そのあと ゴールの 光（ゴールの マスは もやの 外）
  if (typeof v3On !== 'undefined' && v3On) return;   // 立体の 層が 描く
  if (rec) return;
  const S = MZ_K * T, gp = mzRt.path && mzRt.path.length ? mzRt.path[mzRt.path.length - 1] : null;
  if (!mzViewClear(now)) mzFogFill(mzFogCells(tx0, ty0, tx1, ty1, ox, oy, T, 'veil'), S);   // 見晴らし中は もやを 描かない（ゴールの 光は そのまま）
  if (gp) {   // ゴールの マス：フォグに かかわらず ぼんやり 光る（旗と 輪は drawMzGoal）
    const p = mzOn((gp[0] + 0.5) * MZ_K, (gp[1] + 0.5) * MZ_K), X = ox + p[0] * T, Y = oy + p[1] * T, prox = mzGoalBeacon(mzRt.path ? mzRt.path.length - 1 : null), R = S * (0.9 + 0.6 * prox), ph = S * (1.2 + 2.8 * prox), pw = S * (0.34 + 0.3 * prox), pulse = (Math.sin(now / 260) + 1) / 2;
    if (X + R > 0 && X - R < ctx.canvas.width && Y + R > 0 && Y - ph < ctx.canvas.height) {   // 光と柱を合わせた範囲が画面と重なるときだけ（柱の上端が画面内なら足元が画面下でも描く）
      const g = ctx.createRadialGradient(X, Y, 0, X, Y, R);
      g.addColorStop(0, `rgba(255,224,102,${Math.min(0.95, 0.45 + pulse * 0.2 + prox * 0.25)})`); g.addColorStop(1, 'rgba(255,224,102,0)');
      ctx.fillStyle = g; ctx.fillRect(X - R, Y - R, R * 2, R * 2);
      const pg = ctx.createLinearGradient(0, Y, 0, Y - ph);   // 光の柱：近づくほど 高く・太く・明るい
      pg.addColorStop(0, `rgba(255,224,102,${0.28 + 0.4 * prox})`); pg.addColorStop(1, 'rgba(255,224,102,0)');
      ctx.fillStyle = pg; ctx.fillRect(X - pw / 2, Y - ph, pw, ph);
      const cg = ctx.createLinearGradient(0, Y, 0, Y - ph * 0.7);   // 細く 明るい 芯（上へ消える）
      cg.addColorStop(0, `rgba(255,246,214,${0.25 + 0.4 * prox})`); cg.addColorStop(1, 'rgba(255,246,214,0)');
      ctx.fillStyle = cg; ctx.fillRect(X - pw / 6, Y - ph * 0.7, pw / 3, ph * 0.7);
    }
  }
}
// パックマンの ドットの 並びのように、主人公の 近くの 米つぶが 波のように ふくらんで 金いろに 光る（0〜1。7マスより 遠い・動きを へらす ときは 0）
function mzPebWave(d, now) { return d === null || d > 7 || calmMotion ? 0 : Math.max(0, Math.sin(now / 280 - d * 0.9)); }
function drawMzPebs(tx0, ty0, tx1, ty1, ox, oy, T, now) {   // 小さな 四角の 米つぶ（淡い 色。金の 米つぶより ずっと 小さい）
  const c0 = Math.floor(tx0 / MZ_K) - 1, r0 = Math.floor(ty0 / MZ_K) - 1, c1 = Math.ceil(tx1 / MZ_K), r1 = Math.ceil(ty1 / MZ_K), q = Math.max(1, Math.round(T / 8)), me = rp.x === null ? null : [rp.x / MZ_K, rp.y / MZ_K];
  for (let ry = Math.floor(r0 / MZ_R); ry <= Math.floor(r1 / MZ_R); ry++) for (let rx = Math.floor(c0 / MZ_R); rx <= Math.floor(c1 / MZ_R); rx++) {
    const a = mzAreas.get(rx + '_' + ry);   // 読めている 区域だけ（ここでは 読みに いかない）
    if (!a) continue;
    for (let cy = Math.max(r0, a.y0); cy <= Math.min(r1, a.y0 + MZ_R - 1); cy++) for (let cx = Math.max(c0, a.x0); cx <= Math.min(c1, a.x0 + MZ_R - 1); cx++) {
      if (!mzPebOk(a, cx, cy)) continue;
      const p = mzOn((cx + 0.5) * MZ_K, (cy + 0.5) * MZ_K), X = Math.round(ox + p[0] * T), Y = Math.round(oy + p[1] * T);
      const w = mzPebWave(me ? Math.hypot(cx + 0.5 - me[0], cy + 0.5 - me[1]) : null, now), qq = Math.round(q * (1 + 0.9 * w));
      ctx.fillStyle = 'rgba(26,26,26,.3)'; ctx.fillRect(X - qq - 1, Y - qq - 1, qq * 2 + 2, qq * 2 + 2);
      ctx.fillStyle = w > 0.5 ? 'rgba(255,214,102,.95)' : 'rgba(255,250,232,.9)'; ctx.fillRect(X - qq, Y - qq, qq * 2, qq * 2);
    }
  }
}
// 金の米つぶ：運営者の声「滞在時間を増やす」。めいろの 行き止まり（通れる さかいが 1つだけの 通路）に、区域ごとに 6つまで 金の米つぶが おちている。
// ころがって 入ると ひろえる（+2pt。きょう 10こごとに +20pt）。場所は 日本の 日づけと 区域で きまり（だれでも 同じ）、毎日 かわる。ひろった つぶは その日は 出ない（game.js の dayState().grains）。
// 行き止まりに 入るのが「はずれ」ではなく「たから さがし」に なる
const MZ_GRAIN_N = 6, MZ_GRAIN_SEC = 2;   // 区域ごとの つぶの 数・ひろうと もどる 時計（秒）
const jstDay = () => Math.floor((Date.now() + 9 * 3600e3) / 86400e3);
function mzGrainSet(a) {   // 区域の 金の米つぶ（区域の 中の マスの 番号）
  const day = jstDay();
  if (a.gDay === day) return a.grains;
  const N = MZ_R, cand = [];
  for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) {   // 区域の はしは よける（となりの 区域との さかいは いつも 通れる）
    const k = j * N + i;
    if (a.t[k] !== 1) continue;
    if (a.er[k] + a.er[k - 1] + a.ed[k] + a.ed[k - N] === 1) cand.push(k);
  }
  let sd = ((a.rx * 2654435761) ^ (a.ry * 40503) ^ (day * 2246822519)) >>> 0 || 1;
  const rn = () => { sd ^= sd << 13; sd >>>= 0; sd ^= sd >>> 17; sd ^= sd << 5; sd >>>= 0; return sd / 4294967296; };
  for (let k = cand.length - 1; k > 0; k--) { const m = (rn() * (k + 1)) | 0; [cand[k], cand[m]] = [cand[m], cand[k]]; }
  a.gDay = day; a.grains = new Set(cand.slice(0, MZ_GRAIN_N));
  return a.grains;
}
const mzGrainKey = (cx, cy) => jstDay() + ':' + cx + ',' + cy;
function mzGrainAt(cx, cy) {   // そこに まだ ひろっていない 金の米つぶが あるか
  const a = mzArea(cx, cy);
  if (!a || !mzGrainSet(a).has((cy - a.y0) * MZ_R + cx - a.x0)) return false;
  return !(G.mzGrainHas && G.mzGrainHas(mzGrainKey(cx, cy)));
}
let mzGrainCell = '';
function mzGrainTick() {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K), k = a + ',' + b;
  if (k === mzGrainCell || !mzArea(a, b)) return;   // 区域が まだ 読めていなければ、読めてから しらべる（その マスを しらべおわった ことに しない）
  mzGrainCell = k;
  if (!mzGrainAt(a, b) || !G.mzGrain) return;
  const r = G.mzGrain(mzGrainKey(a, b));
  if (!r) return;
  grainSound(); roll.happyT = 1.2; dirty = true; mzSpringShot();
  const now0 = performance.now(), back = mzRt.t0 ? Math.min(MZ_GRAIN_SEC * 1000, now0 - mzRt.t0) : 0;   // 寄り道の ごほうび：時計を 2秒 もどす（ほかの 迷路ゲームの「時間が ふえる 宝」）
  if (back > 0) mzRt.t0 += back;
  floatText(`🌾 金の米つぶ +${r.pts}pt${back >= 1000 ? `・⏱−${Math.round(back / 1000)}秒` : ''}（きょう ${r.n}こ）`);
  const now = performance.now(), cols = ['#ffe066', '#ffd23f', '#fff6c2'];
  for (let i = 0; i < 14; i++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[i % 3], life: 0.6 + Math.random() * 0.4 }); }   // 小さな きらきら（ゴールの 紙ふぶきと 同じ しくみ）
}
// 行き止まりの 小ごほうび（パックマン・世界樹の「行き止まりにも 意味を」）：金の米つぶが ない 行き止まりに 入っても、かおりちゃんが 三河弁で ひとこと、米つぶが ぽわっと 出る。
// 行き止まり ＝ drawMzDeadEnds と 同じ（通路で、入れる 向きが 1つだけ。名所の 参道・ゴールの 手前は のぞく）。ポイント・進み具合は 動かさない（「損した」感を 消すだけ）。
// うるさく ならない ように、同じ 行き止まりは その日 1回だけ・つづけて 出すのは 6秒 あけて
const MZ_DEAD_SAY = ['行き止まりだら〜。ぐるっと もどろまい', 'ここ 静かで ええ とこじゃん', 'ちょっと 寄り道 したら ええ ことが あるんだら', '🐸 かえるが ひょっこり。ここまで 来たん？', '🐦 すずめが ちゅん。ひとやすみ していこまい', '🌾 風が ふいて 気持ちええ ねぇ', 'おっと 行き止まり！ でも 寄り道も 楽しいじゃん', '🍵 ここで 抹茶でも 飲みたい ねぇ'];
const MZ_DEAD_GAP = 6000;
const mzDeadSeen = new Set();
let mzDeadCell = '', mzDeadAt = -1e9;
function mzIsDead(cx, cy) {   // 行き止まりの マスか（区域が まだ 読めて いなければ false）
  if (mzType(cx, cy) !== 1 || mzSpotCell(cx, cy)) return false;
  let open = 0;
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (mzOpen(cx, cy, dx, dy)) open++;
  return open === 1;
}
const mzDeadLine = (cx, cy) => MZ_DEAD_SAY[((cx * 7919 + cy * 104729) >>> 0) % MZ_DEAD_SAY.length];   // 場所で きまる（同じ 行き止まりは 毎日 同じ ひとこと）
function mzDeadTick() {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K), k = a + ',' + b;
  if (k === mzDeadCell || !mzArea(a, b)) return;
  mzDeadCell = k;
  const key = jstDay() + ':' + k, now = performance.now();
  if (mzDeadSeen.has(key) || now - mzDeadAt < MZ_DEAD_GAP || mzGrainAt(a, b) || !mzIsDead(a, b)) return;
  const p = mzRt.path, last = p && p.length ? p[p.length - 1] : null;
  if (last && last[0] === a && last[1] === b) return;   // ゴールの マスは 行き止まりでも 「ゴール」の 知らせを 優先
  if (sightBusy() || mapCovered()) return;
  mzDeadSeen.add(key); mzDeadAt = now;
  riceSay(mzDeadLine(a, b), 2200, 'happy');
  const cols = ['#ffe066', '#fff6c2', '#ffffff'];
  for (let i = 0; i < 6; i++) { const t = Math.random() * Math.PI * 2, v = 1 + Math.random() * 2; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 2, c: cols[i % 3], life: 0.5 + Math.random() * 0.3 }); }   // 米つぶの ぽわっと
  dirty = true;
}
function drawMzGrains(tx0, ty0, tx1, ty1, ox, oy, T, now) {   // 金の 米つぶ（ふわふわ うかんで、ときどき きらり）
  if (typeof v3Lift === 'function' && v3Lift(drawMzGrains, arguments)) return;
  const S = MZ_K * T, c0 = Math.floor(tx0 / MZ_K) - 1, r0 = Math.floor(ty0 / MZ_K) - 1, c1 = Math.ceil(tx1 / MZ_K), r1 = Math.ceil(ty1 / MZ_K);
  const r = Math.max(4, T * 0.55), q = Math.max(1, Math.round(T / 8));
  for (let ry = Math.floor(r0 / MZ_R); ry <= Math.floor(r1 / MZ_R); ry++) for (let rx = Math.floor(c0 / MZ_R); rx <= Math.floor(c1 / MZ_R); rx++) {
    const a = mzArea(rx * MZ_R, ry * MZ_R);
    if (!a) continue;
    for (const k of mzGrainSet(a)) {
      const cx = a.x0 + k % MZ_R, cy = a.y0 + ((k / MZ_R) | 0);
      if (cx < c0 || cx > c1 || cy < r0 || cy > r1 || (G.mzGrainHas && G.mzGrainHas(mzGrainKey(cx, cy)))) continue;
      const ph = (cx * 7 + cy * 13) % 10, bob = Math.sin(now / 300 + ph) * T * 0.12, on = mzOn((cx + 0.5) * MZ_K, (cy + 0.5) * MZ_K), [X, Y0] = typeof v3At === 'function' ? v3At(ox + on[0] * T, oy + on[1] * T) : [ox + on[0] * T, oy + on[1] * T], Y = Y0 + bob;   // ゆるい めいろの 道すじの 上に
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(Math.round(X - r * 0.7), Math.round(Y0 + r * 0.9), Math.round(r * 1.4), q * 2);   // かげ
      ctx.fillStyle = '#5a3a00'; ctx.beginPath(); ctx.arc(X, Y, r + q, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffc928'; ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff3a8'; ctx.beginPath(); ctx.arc(X - r * 0.35, Y - r * 0.35, r * 0.35, 0, Math.PI * 2); ctx.fill();   // てかり
      if ((Math.floor(now / 150) + ph) % 10 === 0) { ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(X + r * 0.5), Math.round(Y - r * 1.4), q, Math.round(r * 0.9)); ctx.fillRect(Math.round(X + r * 0.5 - r * 0.4), Math.round(Y - r * 1.0), Math.round(r * 0.9), q); }   // きらり
    }
  }
}
// くだものボーナス（ミズ・パックマンの 迷路に 出る フルーツ）：迷路の 中の 通路に みかんが 1つ 出て、ころがって 着くと +10pt。取ると 別の 通路に 出なおす（1つの 迷路で 3回まで）。
// スタートから 6マス以上 はなれた 所に 出る。壁・ゴール・参道・生け垣の 戸・金の米つぶ・びゅんパネル・ごはんつぶ・生きものの マスは よける。
// 光る ゴールの 金の わとは ちがう オレンジの みかん。位置と 残りは この 画面の 間だけ（セーブは 増やさない。ポイントだけ game.js の mzFruit が 保存）
const MZ_FRUIT = { n: 3, min: 6, reach: 18, moveMs: 1800 };   // 1回の 迷路で 出る 数・スタートからの 歩数の 下限・さがす はんい（歩数）・1マス 動く 間かく
const mzFruit = { left: MZ_FRUIT.n, cx: -1, cy: -1, sx: -1, sy: -1, last: null, next: 0, dx: 0, dy: 0, mv: 0, px: -1, py: -1, mt: 0 };   // cx・cy：いま 出ている マス（-1 なし）・sx・sy：スタートの マス・last：直前に 取った マス・dx dy：進む 向き・mv：次に 動く 時刻・px py mt：滑りの 出発マスと 開始時刻
function mzFruitReset() { Object.assign(mzFruit, { left: MZ_FRUIT.n, cx: -1, cy: -1, sx: -1, sy: -1, last: null, next: 0, dx: 0, dy: 0, mv: 0, px: -1, py: -1, mt: 0 }); }
function mzFruitDir(dx, dy, open) {   // みかんの 次の 向き：まっすぐ → 時計回り → 反時計回り → 逆（なければ [0,0]）
  const unit = d => Array.isArray(d) && d.length >= 2 && Math.abs(d[0]) + Math.abs(d[1]) === 1 && Number.isInteger(d[0]) && Number.isInteger(d[1]);
  const ok = Array.isArray(open) ? open.filter(unit) : [];
  if (!ok.length) return [0, 0];
  if (!unit([dx, dy])) return [ok[0][0], ok[0][1]];
  for (const [x, y] of [[dx, dy], [-dy, dx], [dy, -dx], [-dx, -dy]]) if (ok.some(d => d[0] === x && d[1] === y)) return [x, y];
  return [0, 0];
}
function mzFruitOk(cx, cy) {   // そこに くだものを 置いて よいか
  const a = mzArea(cx, cy);
  if (!a || a.t[(cy - a.y0) * MZ_R + cx - a.x0] !== 1 || mzSpotCell(cx, cy) || mzGrainAt(cx, cy) || mzPadAt(cx, cy) >= 0) return false;
  const p = mzRt.path, goal = p && p.length ? p[p.length - 1] : null;
  if (goal && goal[0] === cx && goal[1] === cy) return false;   // ゴール
  if (typeof mzPiece !== 'undefined' && mzPiece.cx === cx && mzPiece.cy === cy) return false;   // 地図ピースの マス
  if (typeof mzView !== 'undefined' && mzView.cx === cx && mzView.cy === cy) return false;   // 見晴らし台の マス（あとから 出る みかん・ピースも よける）
  if (typeof mzCache !== 'undefined' && mzCache.cx === cx && mzCache.cy === cy) return false;   // かくし宝箱の マス（あとから 出る ものも よける）
  if (typeof mzQuest !== 'undefined' && mzQuest.cx === cx && mzQuest.cy === cy) return false;   // 農具の マス（あとから 出る ものも よける）
  if (typeof mzDino !== 'undefined' && mzDino.cx === cx && mzDino.cy === cy) return false;   // きょうりゅうの マス（あとから 出る ものも よける）
  if (typeof mzBrigade !== 'undefined' && mzBrigade.cx === cx && mzBrigade.cy === cy) return false;   // おともの マス（あとから 出る ものも よける）
  if (typeof mzTorch !== 'undefined' && mzTorch.cx === cx && mzTorch.cy === cy) return false;   // たいまつの マス（あとから 出る ものも よける）
  if (typeof mzPurify !== 'undefined' && mzPurify.cells.some(c => c[0] === cx && c[1] === cy)) return false;   // 浄化マス（あとから 出る ものも よける）
  if (typeof mzRescue !== 'undefined' && mzRescue.cx === cx && mzRescue.cy === cy) return false;   // 迷子の お米の マス（あとから 出る ものも よける）
  if (typeof mzCube !== 'undefined' && mzCube.cx === cx && mzCube.cy === cy) return false;   // 金の キューブの かけらの マス（あとから 出る ものも よける）
  for (const k of mzGate.keys()) { const m = /^(-?\d+),(-?\d+)([rd])$/.exec(k); if (m && ((+m[1] === cx && +m[2] === cy) || (+m[1] + (m[3] === 'r' ? 1 : 0) === cx && +m[2] + (m[3] === 'd' ? 1 : 0) === cy))) return false; }   // 生け垣の 戸の 両がわ
  if (mzLineSet(a).some(L => L.dots.some(d => Math.floor(d[0] / MZ_K) === cx && Math.floor(d[1] / MZ_K) === cy))) return false;   // ごはんつぶの 列
  return !mzCritDrawn.some(c => c[0] === cx && c[1] === cy);   // 生けがきの 生きもの
}
function mzFruitPick() {   // スタートから 通路を たどって 6歩以上・まっすぐの 道のりでも 5マス以上 はなれた 所から 1つ（さっき 取った 所と お米の すぐ 近くは のぞく）
  const sx = mzFruit.sx, sy = mzFruit.sy, rx = Math.floor(rp.x / MZ_K), ry = Math.floor(rp.y / MZ_K);
  if (sx < 0) return null;
  const seen = new Map([[sx + ',' + sy, 0]]), q = [[sx, sy]], cand = [], ls = mzFruit.last;
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h], d = seen.get(x + ',' + y);
    if (d >= MZ_FRUIT.min && Math.abs(x - sx) + Math.abs(y - sy) >= MZ_FRUIT.min - 1 && Math.abs(x - rx) + Math.abs(y - ry) >= 3 && !(ls && ls[0] === x && ls[1] === y) && mzFruitOk(x, y)) cand.push([x, y]);
    if (d >= MZ_FRUIT.reach) continue;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      seen.set(k, d + 1); q.push([nx, ny]);
    }
  }
  return cand.length ? cand[Math.floor(Math.random() * cand.length)] : null;
}
function mzFruitTick(now) {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K);
  if (mzFruit.sx < 0) { mzFruit.sx = a; mzFruit.sy = b; }   // 迷路の スタート（ゴールが きまった ときの お米の マス）
  if (mzFruit.cx < 0) {   // まだ 出ていない：地図が 読めるまで 0.5秒ごとに さがす。3回 取ったら もう 出ない
    if (mzFruit.left <= 0 || now < mzFruit.next) return;
    mzFruit.next = now + 500;
    if (cubeFirstGoal()) return;   // にしおサイクル133：めいろの はじめての ゴールに 着くまで（最初の 1分）は くだものを 湧かせない（集める 仕組みは そのまま。2回目からは これまでどおり）
    const c = mzFruitPick();
    if (c) { Object.assign(mzFruit, { cx: c[0], cy: c[1], px: c[0], py: c[1], mt: 0, dx: 0, dy: 0, mv: now + MZ_FRUIT.moveMs }); dirty = true; }
    return;
  }
  if (a !== mzFruit.cx || b !== mzFruit.cy) {   // 取られていない：ゆっくり 1マスだけ 通路を 転がる
    if (now < mzFruit.mv) return;
    const open = MZ_DIRS.filter(([dx, dy]) => { const nx = mzFruit.cx + dx, ny = mzFruit.cy + dy; return mzOpen(mzFruit.cx, mzFruit.cy, dx, dy) && mzType(nx, ny) === 1 && mzFruitOk(nx, ny) && !(nx === a && ny === b); });
    const d = mzFruitDir(mzFruit.dx, mzFruit.dy, open);
    mzFruit.mv = now + MZ_FRUIT.moveMs;
    if (!d[0] && !d[1]) return;
    mzFruit.px = mzFruit.cx; mzFruit.py = mzFruit.cy; mzFruit.mt = now;
    mzFruit.cx += d[0]; mzFruit.cy += d[1]; mzFruit.dx = d[0]; mzFruit.dy = d[1]; dirty = true;
    return;
  }
  const r = G.mzFruit && G.mzFruit();
  if (!r) return;
  mzFruit.left--; mzFruit.last = [a, b]; mzFruit.cx = mzFruit.cy = -1; mzFruit.next = now; mzFruit.dx = mzFruit.dy = 0; mzFruit.px = mzFruit.py = -1; mzFruit.mt = 0;
  grainSound(); roll.happyT = 1.2; dirty = true;
  floatText(`🍊 くだものゲット！ +${r.pts}pt${mzFruit.left ? `（あと ${mzFruit.left}こ）` : ''}`);
  const cols = ['#ff9a1f', '#ffc46b', '#7ccf5a'];
  for (let i = 0; i < 14; i++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[i % 3], life: 0.6 + Math.random() * 0.4 }); }
}
function drawMzFruit(ox, oy, T, now) {   // みかん（オレンジの まるに 緑の はっぱ・まわりに うすい オレンジの わ。ゴールの 金の わとは ちがう）
  if (mzFruit.cx < 0) return;
  const r = Math.max(5, T * 0.5), q = Math.max(1, Math.round(T / 8)), sl = mzFruit.mt && mzFruit.px >= 0 ? Math.max(0, Math.min(1, (now - mzFruit.mt) / 350)) : 1, fx = sl < 1 ? mzFruit.px + (mzFruit.cx - mzFruit.px) * sl : mzFruit.cx, fy = sl < 1 ? mzFruit.py + (mzFruit.cy - mzFruit.py) * sl : mzFruit.cy, on = mzOn((fx + 0.5) * MZ_K, (fy + 0.5) * MZ_K), X = ox + on[0] * T, Y0 = oy + on[1] * T, Y = Y0 + Math.sin(now / 320) * T * 0.1;
  ctx.strokeStyle = `rgba(255,140,40,${(0.45 + 0.35 * Math.sin(now / 260)).toFixed(2)})`; ctx.lineWidth = Math.max(2, q * 2); ctx.beginPath(); ctx.arc(X, Y0, r * (1.45 + 0.12 * Math.sin(now / 260)), 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(Math.round(X - r * 0.7), Math.round(Y0 + r * 0.9), Math.round(r * 1.4), q * 2);   // かげ
  ctx.fillStyle = '#7a3a00'; ctx.beginPath(); ctx.arc(X, Y, r + q, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ff8c1a'; ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffc46b'; ctx.beginPath(); ctx.arc(X - r * 0.35, Y - r * 0.3, r * 0.3, 0, Math.PI * 2); ctx.fill();   // てかり
  ctx.fillStyle = '#2f7d32'; ctx.beginPath(); ctx.ellipse(X + r * 0.45, Y - r * 1.05, r * 0.5, r * 0.26, -0.5, 0, Math.PI * 2); ctx.fill();   // はっぱ
  ctx.fillRect(Math.round(X - q), Math.round(Y - r - q * 2), q * 2, q * 3);   // へた
}
// 地図ピース集め（Carto の「地図の かけらを 集めて 1枚の 絵に する」）：迷路の 中の 通路に 地図ピースが 1枚ずつ 出て、ころがって 着くと +5pt。取ると 別の 通路に 次の ピースが 出る。
// 3枚 そろうと その場で 地図が 1枚の 絵（海・田んぼ・町）に つながって 地図完成 +15pt。1つの 迷路で 3枚まで。くだもの（みかん）とは マスを わける。
// 白い 紙に 折れ目と ジグソーの 出っぱり（みかん・金の わとは ちがう）。位置と 枚数は この 画面の 間だけ（セーブは 増やさない。ポイントだけ game.js の mzPiece が 保存）
const MZ_PIECE = { n: 3, min: 5, reach: 18, pts: 5, done: 15, showMs: 3600 };   // 枚数・スタートからの 歩数の 下限・さがす はんい（歩数）・1枚の ポイント・完成ボーナス・完成の 絵を 出す 時間
const mzPiece = { got: 0, cx: -1, cy: -1, sx: -1, sy: -1, last: null, next: 0, doneAt: 0 };   // got：集めた 枚数・cx cy：いま 出ている マス（-1 なし）・sx sy：スタートの マス・doneAt：完成した 時刻
function mzPieceReset() { Object.assign(mzPiece, { got: 0, cx: -1, cy: -1, sx: -1, sy: -1, last: null, next: 0, doneAt: 0 }); }
function mzPiecePick() {   // くだものと 同じ 条件（壁・ゴール・戸・参道・小物・生きもの 以外）で、スタートから 5歩以上 はなれた 通路。みかんの マスは よける
  const sx = mzPiece.sx, sy = mzPiece.sy, rx = Math.floor(rp.x / MZ_K), ry = Math.floor(rp.y / MZ_K);
  if (sx < 0) return null;
  const seen = new Map([[sx + ',' + sy, 0]]), q = [[sx, sy]], cand = [], ls = mzPiece.last;
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h], d = seen.get(x + ',' + y);
    if (d >= MZ_PIECE.min && Math.abs(x - sx) + Math.abs(y - sy) >= MZ_PIECE.min - 1 && Math.abs(x - rx) + Math.abs(y - ry) >= 3 && !(ls && ls[0] === x && ls[1] === y) && !(x === mzFruit.cx && y === mzFruit.cy) && mzFruitOk(x, y)) cand.push([x, y]);
    if (d >= MZ_PIECE.reach) continue;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      seen.set(k, d + 1); q.push([nx, ny]);
    }
  }
  return cand.length ? cand[Math.floor(Math.random() * cand.length)] : null;
}
function mzPieceTick(now) {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K);
  if (mzPiece.sx < 0) { mzPiece.sx = a; mzPiece.sy = b; }   // 迷路の スタート（ゴールが きまった ときの お米の マス）
  if (mzPiece.cx < 0) {   // まだ 出ていない：地図が 読めるまで 0.5秒ごとに さがす。3枚 取ったら もう 出ない
    if (mzPiece.got >= MZ_PIECE.n || now < mzPiece.next) return;
    mzPiece.next = now + 500;
    if (cubeFirstGoal()) return;   // にしおサイクル133：めいろの はじめての ゴールに 着くまで（最初の 1分）は 地図ピースを 湧かせない（集める 仕組みは そのまま。2回目からは これまでどおり）
    const c = mzPiecePick();
    if (c) { mzPiece.cx = c[0]; mzPiece.cy = c[1]; dirty = true; }
    return;
  }
  if (a !== mzPiece.cx || b !== mzPiece.cy) return;
  const fin = mzPiece.got + 1 >= MZ_PIECE.n, r = G.mzPiece && G.mzPiece(fin);
  if (!r) return;
  mzPiece.got++; mzPiece.last = [a, b]; mzPiece.cx = mzPiece.cy = -1; mzPiece.next = now;
  grainSound(); roll.happyT = 1.2; dirty = true;
  if (fin) mzPiece.doneAt = now;
  floatText(fin ? `🗺️ 地図完成！ +${r.pts}pt` : `🗺️ 地図ピース ゲット！ +${r.pts}pt（あと ${MZ_PIECE.n - mzPiece.got}まい）`);
  const cols = ['#ffffff', '#7fc4e8', '#9ccc4f'];
  for (let i = 0; i < (fin ? 24 : 12); i++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[i % 3], life: 0.6 + Math.random() * 0.4 }); }
}
function mzPieceJoin(kind) {   // 3枚が 1枚の パノラマに つながる ための 切り分けの きまり（1辺を 8と した 格子の 単位）。0 左・1 中・2 右。それ以外は null
  if (kind !== 0 && kind !== 1 && kind !== 2) return null;
  return { horizon: 3, sun: [{ dx: 8, dy: 2, r: 1.6 }, { dx: 0, dy: 2, r: 1.6 }, null][kind], pathIn: [null, 6, 6][kind], pathOut: [6, 6, null][kind] };   // 太陽は 左と 中の 境目・川は 境目で 同じ 高さ
}
function drawMzPieceArt(x, y, s, kind, on, joined) {   // ピース 1枚（s：1辺）。kind 0 左（川原）・1 中（田んぼ）・2 右（町）の 1枚絵の 切り分け。on でなければ うすい 輪郭だけ。joined なら 3枚の 内側の 境目に 枠を 引かない。四角だけで 描く
  const q = Math.max(1, Math.round(s / 8)), W = Math.round(s);
  if (!on) { ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x, y, W, q); ctx.fillRect(x, y + W - q, W, q); ctx.fillRect(x, y, q, W); ctx.fillRect(x + W - q, y, q, W); return; }
  const J = mzPieceJoin(kind), u = v => Math.round(v * s / 8), hz = y + u(J.horizon);
  ctx.fillStyle = '#4a3a22';
  if (joined) { ctx.fillRect(x, y - q, W, q); ctx.fillRect(x, y + W, W, q); if (kind === 0) ctx.fillRect(x - q, y - q, q, W + q * 2); if (kind === 2) ctx.fillRect(x + W, y - q, q, W + q * 2); }   // 外周だけ（左は 右辺・右は 左辺・中は 上下の 境目に 引かない）
  else ctx.fillRect(x - q, y - q, W + q * 2, W + q * 2);
  ctx.fillStyle = '#bfe6fa'; ctx.fillRect(x, y, W, hz - y);   // 空（全ピース 同じ）
  if (J.sun) {   // 太陽：四角の 段差で 円に。ピースの 端で 切れて 隣と 合わさる
    const cx = x + u(J.sun.dx), cy = y + u(J.sun.dy), R = J.sun.r * s / 8;
    ctx.fillStyle = '#ffd84a';
    for (let r = -Math.ceil(R); r < Math.ceil(R); r++) {
      const m = r + 0.5; if (Math.abs(m) >= R) continue;
      const hw = Math.sqrt(R * R - m * m), x0 = Math.max(x, Math.round(cx - hw)), x1 = Math.min(x + W, Math.round(cx + hw)), y0 = Math.round(cy + r), y1 = Math.min(hz, Math.round(cy + r + 1));
      if (x1 > x0 && y1 > Math.max(y, y0)) ctx.fillRect(x0, Math.max(y, y0), x1 - x0, y1 - Math.max(y, y0));
    }
  }
  ctx.fillStyle = ['#a8dcf0', '#9ccc4f', '#e8d8a8'][kind]; ctx.fillRect(x, hz, W, y + W - hz);   // 地面
  ctx.fillStyle = '#6f9a5a'; ctx.fillRect(x, hz, W, Math.max(1, q >> 1));   // 地平線（全ピース 同じ）
  if (kind === 0) { ctx.fillStyle = '#ffffff'; ctx.fillRect(x + u(1), y + u(4), u(2), q); ctx.fillRect(x + u(4), y + u(5), u(2), q); ctx.fillRect(x + u(2), y + u(7), u(2), q); }   // 波
  else if (kind === 1) { ctx.fillStyle = '#5a9a2a'; for (const r of [4, 5, 7]) ctx.fillRect(x, y + u(r) + q - Math.max(1, q >> 1), W, Math.max(1, q >> 1)); }   // 田んぼの うね
  else { ctx.fillStyle = '#c0583a'; ctx.fillRect(x + u(1), y + u(4), u(2), u(1)); ctx.fillRect(x + u(5), y + u(4), u(2), u(1)); ctx.fillStyle = '#5a3a1a'; ctx.fillRect(x + u(1), y + u(5), u(2), q); ctx.fillRect(x + u(5), y + u(5), u(2), q); }   // 町の 屋根
  const pi = J.pathIn, po = J.pathOut;   // 川（道）：入り口の 行から 出口の 行へ 四角の 階段で。地面の 目印の あとに 描く
  const xa = pi === null ? u(2) : 0, xb = po === null ? u(6) : W, ra = pi === null ? po : pi, rb = po === null ? pi : po, n = Math.max(1, Math.abs(rb - ra) + 1), seg = (xb - xa) / n;
  ctx.fillStyle = '#4aa8e0';   // 川は 全ピース 同じ 水色（境目で 色が 変わらない）
  for (let i = 0; i < n; i++) { const row = ra + (rb >= ra ? i : -i), x0 = x + xa + Math.round(seg * i), x1 = x + xa + Math.round(seg * (i + 1)); ctx.fillRect(x0, y + u(row), x1 - x0, Math.max(1, u(row + 1) - u(row))); }
}
function drawMzPiece(ox, oy, T, now) {   // 地図ピース（白い 紙に 折れ目と ジグソーの 出っぱり。まわりに 水色の わ）
  if (mzPiece.cx < 0) return;
  const r = Math.max(5, T * 0.5), q = Math.max(1, Math.round(T / 8)), on = mzOn((mzPiece.cx + 0.5) * MZ_K, (mzPiece.cy + 0.5) * MZ_K), X = Math.round(ox + on[0] * T), Y0 = Math.round(oy + on[1] * T), Y = Math.round(Y0 + Math.sin(now / 340) * T * 0.08), h = Math.round(r * 0.9);
  ctx.strokeStyle = `rgba(110,190,235,${(0.45 + 0.3 * Math.sin(now / 280)).toFixed(2)})`; ctx.lineWidth = Math.max(2, q * 2); ctx.beginPath(); ctx.arc(X, Y0, r * (1.45 + 0.1 * Math.sin(now / 280)), 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(X - h, Y0 + h + q, h * 2, q * 2);   // かげ
  ctx.fillStyle = '#4a3a22'; ctx.fillRect(X - h - q, Y - h - q, h * 2 + q * 2, h * 2 + q * 2); ctx.fillRect(X + h, Y - q * 2, q * 3, q * 4);
  ctx.fillStyle = '#fffaf0'; ctx.fillRect(X - h, Y - h, h * 2, h * 2); ctx.fillRect(X + h, Y - q, q * 2, q * 2);   // 紙と 出っぱり
  if (mzPiece.got >= 0 && mzPiece.got < MZ_PIECE.n && Number.isInteger(mzPiece.got)) { drawMzPieceArt(X - h, Y - h, h * 2, mzPiece.got, true, false); return; }   // 次に 入る 場所（棚の got 番目）の 切り分け絵が 紙の 中に 見える
  ctx.fillStyle = '#d9cdb0'; ctx.fillRect(X - q, Y - h, q, h * 2); ctx.fillRect(X - h, Y - q, h * 2, q);   // 折れ目（たて・よこ）
  ctx.fillStyle = '#c0583a'; ctx.fillRect(X + q, Y + q, q * 2, q * 2);   // 赤い 印
}
// サイクル230（PLAN5 案5：動かない ゲージを 最初に 置かない）：はじめてのさんぽ（3ゴールまで）の 間は 地図ピースが 湧かない（サイクル133）のに、
// 上の まん中の ピース棚（3わく）だけは 開いて 1.4〜1.8秒 から 出て いて、はかった 最初の ゴール まで 18〜20秒 ずっと 空の まま 動かなかった。
// 金の キューブ棚（サイクル125）と 同じ 形で、ピースが 1枚も 出て いない・取って いない 間は 描かない（棚の ぶんの すきまも あけない）。
// ピースが 道に 置かれた・取った・完成の 絵 の ときは これまでどおり（4ゴールめ からは 開いて すぐ ピースが 置かれる ので 今と 同じ）
function mzShelfHidden() { return cubeFirstGoal() && mzPiece.cx < 0 && !mzPiece.got && !mzPiece.doneAt; }
function drawMzShelf(w, dpr, now) {   // 迷路の 上の ピース棚（3枠。取った 枠は 色つき・まだは うすい 輪郭）。時間の 札（と かかし・ばねの 札）の 下。完成した ときは 3枚が つながった 地図の 絵を しばらく 出す
  if (mzPiece.sx < 0 || mapCovered(true) || mzBanner.t0 || mzShelfHidden()) return;
  const S = Math.round(MZ_CLOCK_PX * dpr), s = Math.round(S * 0.9), gap = Math.round(s * 0.35), rows = 1 + (mzScare.until > now ? 1 : 0) + (mzSpring.until > now ? 1 : 0);
  const done = mzPiece.doneAt && now - mzPiece.doneAt < MZ_PIECE.showMs, k = done ? 1.8 : 1, ps = Math.round(s * k), tot = ps * 3 + (done ? 0 : gap * 2), x0 = Math.round(w / 2 - tot / 2), y0 = Math.round(S * 1.5 + S * 1.9 * (rows - 1) + S * 1.35);
  if (!done) { ctx.fillStyle = 'rgba(10,20,30,.55)'; ctx.fillRect(x0 - gap, y0 - gap, tot + gap * 2, ps + gap * 2); }
  else { ctx.globalAlpha = Math.min(1, (MZ_PIECE.showMs - (now - mzPiece.doneAt)) / 500); ctx.fillStyle = 'rgba(10,20,30,.55)'; ctx.fillRect(x0 - gap, y0 - gap, tot + gap * 2, ps + gap * 2); }
  for (let i = 0; i < 3; i++) drawMzPieceArt(x0 + i * (ps + (done ? 0 : gap)), y0, ps, i, i < mzPiece.got, !!done);
  ctx.globalAlpha = 1;
}
// 見晴らし台（A Short Hike の「頂上の 見晴らし台」）：迷路の 中の 通路に 木の 見晴らし台が 1つ 出て、ころがって 着くと +15pt。
// その場で 海・田んぼ・町の パノラマが 出て、その 迷路の 間ずっと もやが 晴れたまま 全体が よく 見える。1つの 迷路で 1回だけ。くだもの・ピースとは マスを わける。
// Eastshade（島を 歩いて 景色の よい 場所に イーゼルを 立てる 探索。制限時間も 失敗も なく、景色は 自分の ペースで 眺め続けられる）の 物差し：
// 良い 景色は 時間で 消えない。着いたら、その 迷路を 回り終わるまで 眺め続けられる。残りは 秒数の 札ではなく、晴れた 景色そのもので わかる。
// パノラマ帯（約6秒）は「眺める 絵」で、効果の 期限ではない。位置と 霧晴れは この 画面の 間だけ（セーブは 増やさない。ポイントだけ game.js の mzView が 保存）
const MZ_VIEW = { min: 8, reach: 18, pts: 15, panoMs: 6000 };   // スタートからの 歩数の 下限・さがす はんい（歩数）・ポイント・パノラマを 出す 時間
const mzView = { done: false, cx: -1, cy: -1, sx: -1, sy: -1, next: 0, panoAt: 0 };   // done：もう 着いた（＝この 迷路の 間 もやが 晴れている）・cx cy：いま 出ている マス（-1 なし）・sx sy：スタートの マス・panoAt：パノラマを 出した 時刻
function mzViewReset() { Object.assign(mzView, { done: false, cx: -1, cy: -1, sx: -1, sy: -1, next: 0, panoAt: 0 }); }
function mzViewClear() { return mzView.done; }   // 着いてから 迷路が 終わる（mzViewReset）まで 真
function mzViewPick() {   // くだもの・ピースと 同じ 条件（壁・ゴール・戸・参道・小物・生きもの 以外）で、スタートから 8歩以上 はなれた 通路。みかん・ピースの マスは よける
  const sx = mzView.sx, sy = mzView.sy, rx = Math.floor(rp.x / MZ_K), ry = Math.floor(rp.y / MZ_K);
  if (sx < 0) return null;
  const seen = new Map([[sx + ',' + sy, 0]]), q = [[sx, sy]], cand = [];
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h], d = seen.get(x + ',' + y);
    if (d >= MZ_VIEW.min && Math.abs(x - sx) + Math.abs(y - sy) >= MZ_VIEW.min - 1 && Math.abs(x - rx) + Math.abs(y - ry) >= 3 && !(x === mzFruit.cx && y === mzFruit.cy) && !(x === mzPiece.cx && y === mzPiece.cy) && mzFruitOk(x, y)) cand.push([x, y]);
    if (d >= MZ_VIEW.reach) continue;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      seen.set(k, d + 1); q.push([nx, ny]);
    }
  }
  return cand.length ? cand[Math.floor(Math.random() * cand.length)] : null;
}
function mzViewTick(now) {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K);
  if (mzView.sx < 0) { mzView.sx = a; mzView.sy = b; }   // 迷路の スタート（ゴールが きまった ときの お米の マス）
  if (mzView.cx < 0) {   // まだ 出ていない：地図が 読めるまで 0.5秒ごとに さがす。1回 着いたら もう 出ない
    if (mzView.done || now < mzView.next) return;
    mzView.next = now + 500;
    if (cubeFirstGoal()) return;   // にしおサイクル133：めいろの はじめての ゴールに 着くまで（最初の 1分）は 見晴らし台を 湧かせない（集める 仕組みは そのまま。2回目からは これまでどおり）
    const c = mzViewPick();
    if (c) { mzView.cx = c[0]; mzView.cy = c[1]; dirty = true; }
    return;
  }
  if (a !== mzView.cx || b !== mzView.cy) return;
  const r = G.mzView && G.mzView();
  if (!r) return;
  mzView.done = true; mzView.cx = mzView.cy = -1; mzView.panoAt = now;
  grainSound(); roll.happyT = 1.2; dirty = true;
  floatText(`🔭 見晴らし台に ついた！ +${r.pts}pt（もやが 晴れるよ）`);
  const cols = ['#7fc4e8', '#9ccc4f', '#e8d8a8'];
  for (let i = 0; i < 18; i++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[i % 3], life: 0.6 + Math.random() * 0.4 }); }
}
function drawMzView(ox, oy, T, now) {   // 見晴らし台（木の 台と 望遠鏡・まわりに 水色の わ。みかんの オレンジ・ピースの 白・ゴールの 金の わとは ちがう）
  if (mzView.cx < 0) return;
  const r = Math.max(5, T * 0.5), q = Math.max(1, Math.round(T / 8)), on = mzOn((mzView.cx + 0.5) * MZ_K, (mzView.cy + 0.5) * MZ_K), X = Math.round(ox + on[0] * T), Y0 = Math.round(oy + on[1] * T), Y = Math.round(Y0 + Math.sin(now / 300) * T * 0.08), h = Math.round(r * 0.9);
  ctx.strokeStyle = `rgba(80,170,235,${(0.45 + 0.3 * Math.sin(now / 270)).toFixed(2)})`; ctx.lineWidth = Math.max(2, q * 2); ctx.beginPath(); ctx.arc(X, Y0, r * (1.45 + 0.1 * Math.sin(now / 270)), 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(X - h, Y0 + h + q, h * 2, q * 2);   // かげ
  ctx.fillStyle = '#6b4423'; ctx.fillRect(X - h, Y - q, h * 2, q * 3);   // 木の 台
  ctx.fillStyle = '#8a5a2a'; ctx.fillRect(X - h, Y - h, h * 2, q * 2);   // 台の 板
  ctx.fillStyle = '#234a6e'; ctx.fillRect(X - q, Y - h - q * 3, q * 2, q * 3);   // 望遠鏡の 筒
  ctx.fillStyle = '#7fc4e8'; ctx.fillRect(X + q, Y - h - q * 2, q * 2, q);   // 望遠鏡の 口
}
function mzCubeShelfH(dpr) { const S = Math.round(MZ_CLOCK_PX * dpr), s = Math.round(S * 0.9); return s + Math.round(s * 0.35) * 2; }   // キューブ棚の 高さ（枠の 上下の すきまを ふくむ）
function mzViewShelfY(w, dpr, now) {   // ピース棚の 下（パノラマ・見晴らし中の 札を 置く 高さ）。棚の 計算と 同じ 行数・高さ
  const S = Math.round(MZ_CLOCK_PX * dpr), gap = Math.round(Math.round(S * 0.9) * 0.35), rows = 1 + (mzScare.until > now ? 1 : 0) + (mzSpring.until > now ? 1 : 0);
  const done = mzPiece.doneAt && now - mzPiece.doneAt < MZ_PIECE.showMs, shelfH = mzShelfHidden() ? -gap * 2 : Math.round(S * 0.9 * (done ? 1.8 : 1));   // サイクル230：棚を 描かない 間は その ぶんを あけない
  return Math.round(S * 1.5 + S * 1.9 * (rows - 1) + S * 1.35) + shelfH + gap * 2 + (mzCube.sx >= 0 && !cubeFirstGoal() ? mzCubeShelfH(dpr) : 0);   // 金の キューブ棚（ピース棚の すぐ 下）の ぶんも 下げる
}
function drawMzViewPanorama(w, dpr, now) {   // パノラマ帯（約6秒。海・田んぼ・町の 3つの 景色が 横に 並び、端に かおりちゃんのお米が 立つ。ピース棚の 下）
  if (!mzView.panoAt || now - mzView.panoAt >= MZ_VIEW.panoMs || mzView.sx < 0 || mapCovered(true) || mzBanner.t0) return;
  const S = Math.round(MZ_CLOCK_PX * dpr), gap = Math.round(S * 0.35), y0 = mzViewShelfY(w, dpr, now), ph = Math.round(S * 1.6), tot = ph * 3 + gap * 2, x0 = Math.round(w / 2 - tot / 2);
  ctx.globalAlpha = Math.min(1, (MZ_VIEW.panoMs - (now - mzView.panoAt)) / 500);
  ctx.fillStyle = 'rgba(10,20,30,.55)'; ctx.fillRect(x0 - gap, y0 - gap, tot + gap * 2, ph + gap * 2);
  for (let i = 0; i < 3; i++) drawMzPieceArt(x0 + i * (ph + gap), y0, ph, i, true);
  const kx = x0 + tot - Math.round(ph * 0.25), ky = y0 + Math.round(ph * 0.7), kr = Math.max(3, Math.round(ph * 0.22));   // かおりちゃん（白い お米）
  ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.arc(kx, ky, kr, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.arc(kx - kr * 0.3, ky - kr * 0.2, Math.max(1, kr * 0.12), 0, Math.PI * 2); ctx.arc(kx + kr * 0.3, ky - kr * 0.2, Math.max(1, kr * 0.12), 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
}
// かくし宝箱（Geocaching の「手がかりだけで かくされた 宝を さがす」）：迷路の 中の 通路に 宝箱を 1つ かくす。宝箱は ふつう 描かず、手がかり札の「あと ○歩くらい」と「あつい／つめたい」だけを 頼りに さがす。
// 3歩以内に 近づいた ときだけ うすい 紫の 光が 出る。着くと +20pt。位置と 歩数は この 画面の 間だけ（セーブは 増やさない。ポイントだけ game.js の mzCache が 保存）
const MZ_CACHE = { min: 8, reach: 18, pts: 20, show: 3 };   // スタートからの 歩数の 下限・さがす はんい（歩数）・ポイント・光が 出る 歩数
const mzCache = { done: false, cx: -1, cy: -1, sx: -1, sy: -1, next: 0, dist: -1, prev: -1, warm: 0 };   // done：もう 見つけた・cx cy：かくした マス（-1 なし）・sx sy：スタートの マス・dist：宝箱までの 歩数（-1 わからない）・prev：ひとつ前の 歩数・warm：-1 つめたい 0 おなじ 1 あつい
let mzCacheCell = '';   // 歩数を 数えた ときの お米の マス（変わった ときだけ 数え直す）
function mzCacheReset() { Object.assign(mzCache, { done: false, cx: -1, cy: -1, sx: -1, sy: -1, next: 0, dist: -1, prev: -1, warm: 0 }); mzCacheCell = ''; }
function mzCachePick() {   // くだもの・ピース・見晴らし台と 同じ 条件で、スタートから 8歩以上 はなれた 通路。みかん・ピース・見晴らし台の マスは よける
  const sx = mzCache.sx, sy = mzCache.sy, rx = Math.floor(rp.x / MZ_K), ry = Math.floor(rp.y / MZ_K);
  if (sx < 0) return null;
  const seen = new Map([[sx + ',' + sy, 0]]), q = [[sx, sy]], cand = [];
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h], d = seen.get(x + ',' + y);
    if (d >= MZ_CACHE.min && Math.abs(x - sx) + Math.abs(y - sy) >= MZ_CACHE.min - 1 && Math.abs(x - rx) + Math.abs(y - ry) >= 3 && !(x === mzFruit.cx && y === mzFruit.cy) && !(x === mzPiece.cx && y === mzPiece.cy) && !(x === mzView.cx && y === mzView.cy) && mzFruitOk(x, y)) cand.push([x, y]);
    if (d >= MZ_CACHE.reach) continue;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      seen.set(k, d + 1); q.push([nx, ny]);
    }
  }
  return cand.length ? cand[Math.floor(Math.random() * cand.length)] : null;
}
function mzCacheDist(a, b) {   // お米の マスから 宝箱の マスまで、通路だけを 通った 歩数（通れない・遠すぎる ときは -1）
  if (mzCache.cx < 0) return -1;
  const seen = new Map([[a + ',' + b, 0]]), q = [[a, b]];
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h], d = seen.get(x + ',' + y);
    if (x === mzCache.cx && y === mzCache.cy) return d;
    if (d >= 200) continue;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      seen.set(k, d + 1); q.push([nx, ny]);
    }
  }
  return -1;
}
function mzCacheTick(now) {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K);
  if (mzCache.sx < 0) { mzCache.sx = a; mzCache.sy = b; }   // 迷路の スタート（ゴールが きまった ときの お米の マス）
  if (mzCache.cx < 0) {   // まだ 出ていない：地図が 読めるまで 0.5秒ごとに さがす。1回 見つけたら もう 出ない
    if (mzCache.done || now < mzCache.next) return;
    mzCache.next = now + 500;
    if (cubeFirstGoal()) return;   // にしおサイクル132：めいろの はじめての ゴールに 着くまで（最初の 1分）は かくし宝箱を 湧かせない（手がかり札・紫の 輪・波紋・足元の 光は 宝箱が 出てから なので 連動して 出ない）。2回目からは これまでどおり
    const c = mzCachePick();
    if (c) { mzCache.cx = c[0]; mzCache.cy = c[1]; mzCacheCell = ''; dirty = true; }
    else return;
  }
  if (a === mzCache.cx && b === mzCache.cy) {
    const r = G.mzCache && G.mzCache();
    if (!r) return;
    mzCache.done = true; mzCache.cx = mzCache.cy = -1; mzCache.dist = -1; mzCacheCell = '';
    grainSound(); roll.happyT = 1.2; dirty = true;
    floatText(`📦 かくし宝箱 はっけん！ +${r.pts}pt`);
    const cols = ['#b48cf0', '#e6d4ff', '#ffe27a'];
    for (let i = 0; i < 16; i++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[i % 3], life: 0.6 + Math.random() * 0.4 }); }
    return;
  }
  const key = a + ',' + b;
  if (key === mzCacheCell) return;   // お米の マスが 変わった ときだけ 数え直す
  mzCacheCell = key;
  const d = mzCacheDist(a, b);
  mzCache.warm = mzCache.prev < 0 || d < 0 ? 0 : d < mzCache.prev ? 1 : d > mzCache.prev ? -1 : 0;
  mzCache.prev = mzCache.dist = d; dirty = true;
}
function drawMzCache(ox, oy, T, now) {   // 3歩以内の ときだけ、宝箱の マスに うすい 紫の 脈打つ わ（みかんの オレンジ・ピースの 白・見晴らし台の 水色・ゴールの 金の わとは ちがう）
  if (mzCache.cx < 0 || mzCache.dist < 0 || mzCache.dist > MZ_CACHE.show) return;
  const r = Math.max(5, T * 0.5), q = Math.max(1, Math.round(T / 8)), on = mzOn((mzCache.cx + 0.5) * MZ_K, (mzCache.cy + 0.5) * MZ_K), X = Math.round(ox + on[0] * T), Y = Math.round(oy + on[1] * T), p = Math.sin(now / 320);
  ctx.strokeStyle = `rgba(170,120,235,${(0.4 + 0.3 * p).toFixed(2)})`; ctx.lineWidth = Math.max(2, q * 2); ctx.beginPath(); ctx.arc(X, Y, r * (1.3 + 0.15 * p), 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = `rgba(190,150,245,${(0.18 + 0.1 * p).toFixed(2)})`; ctx.fillRect(X - q * 2, Y - q * 2, q * 4, q * 4);
}
function drawMzCacheHint(w, dpr, now) {   // 手がかり札（宝箱が 出ている 間だけ。ピース棚の 下。パノラマ・見晴らし中の 札が 出ている 間は その 下）
  if (mzCache.cx < 0 || mzCache.sx < 0 || mapCovered(true) || mzBanner.t0) return;
  const S = Math.round(MZ_CLOCK_PX * dpr), gap = Math.round(S * 0.35);
  let y0 = mzViewShelfY(w, dpr, now);
  if (mzView.panoAt && now - mzView.panoAt < MZ_VIEW.panoMs) y0 += Math.round(S * 1.6) + gap * 2;
  const word = mzCache.warm > 0 ? 'あつい！ ちかづいてるよ' : mzCache.warm < 0 ? 'つめたい… はなれちゃった' : 'おなじくらいだよ';
  const t = mzCache.dist < 0 ? '🔍 かくし宝箱 まだ みつからないよ' : `🔍 かくし宝箱 あと${mzCache.dist}歩くらい　${word}`;
  ctx.font = `${Math.round(13 * dpr)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  let bw = Math.round(ctx.measureText(t).width) + gap * 4;
  if (bw > w - gap * 2) {   // 狭い画面では文字を小さくして札を画面内に収める
    const fs = Math.max(8, Math.floor(13 * dpr * (w - gap * 2) / bw));
    ctx.font = `${fs}px sans-serif`; bw = Math.round(ctx.measureText(t).width) + gap * 4;
  }
  const bh = Math.round(S * 1.4);
  ctx.fillStyle = 'rgba(10,20,30,.6)'; ctx.fillRect(Math.round(w / 2 - bw / 2), y0, bw, bh);
  ctx.fillStyle = mzCache.warm > 0 ? '#ffd9a0' : mzCache.warm < 0 ? '#cfeaff' : '#e6d4ff'; ctx.fillText(t, w / 2, y0 + bh / 2);
}
// どうぐクエスト（Orna: GPS RPG の「装備クエスト」）：迷路の 中に 農具を 3つ（くわ→かま→みの の 順番）。次に 取る 農具だけが 出て、取るたびに クエスト札が 進む。
// 1つ +5pt、3つ そろうと 完成ボーナス +15pt（3つ目は +20pt）。位置と 進みは この 画面の 間だけ（セーブは 増やさない。ポイントと 完成回数だけ game.js の mzQuest が 保存）
const MZ_QUEST = { min: 8, reach: 18, pts: 5, done: 15 };   // スタートからの 歩数の 下限・さがす はんい（歩数）・1つの ポイント・完成ボーナス
const QUEST_TOOLS = [{ name: 'くわ', emoji: '⛏️', color: '#8b5a2b' }, { name: 'かま', emoji: '🌾', color: '#2f7d32' }, { name: 'みの', emoji: '👒', color: '#d4a017' }];   // 順番は 固定
const QUEST_RING = ['139,90,43', '47,125,50', '150,100,45'];   // 輪の 色（茶・緑・茶寄り）。みかんの オレンジ・ピースの 白・見晴らし台の 水色・宝箱の 紫・ゴールの 金とは ちがう
const mzQuest = { got: 0, cx: -1, cy: -1, sx: -1, sy: -1, last: null, next: 0, doneAt: 0 };   // got：集めた 数・cx cy：次に 取る 農具の マス（-1 なし）・sx sy：スタートの マス・last：直前に 取った マス
function mzQuestReset() { Object.assign(mzQuest, { got: 0, cx: -1, cy: -1, sx: -1, sy: -1, last: null, next: 0, doneAt: 0 }); }
function mzQuestPick() {   // スタートから 8歩以上 はなれた 通路。みかん・ピース・見晴らし台・宝箱の マスと 直前に 取った マスは よける
  const sx = mzQuest.sx, sy = mzQuest.sy, rx = Math.floor(rp.x / MZ_K), ry = Math.floor(rp.y / MZ_K), ls = mzQuest.last;
  if (sx < 0) return null;
  const seen = new Map([[sx + ',' + sy, 0]]), q = [[sx, sy]], cand = [];
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h], d = seen.get(x + ',' + y);
    if (d >= MZ_QUEST.min && Math.abs(x - sx) + Math.abs(y - sy) >= MZ_QUEST.min - 1 && Math.abs(x - rx) + Math.abs(y - ry) >= 3 && !(ls && ls[0] === x && ls[1] === y) && !(x === mzFruit.cx && y === mzFruit.cy) && !(x === mzPiece.cx && y === mzPiece.cy) && !(x === mzView.cx && y === mzView.cy) && !(x === mzCache.cx && y === mzCache.cy) && mzFruitOk(x, y)) cand.push([x, y]);
    if (d >= MZ_QUEST.reach) continue;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      seen.set(k, d + 1); q.push([nx, ny]);
    }
  }
  return cand.length ? cand[Math.floor(Math.random() * cand.length)] : null;
}
function mzQuestTick(now) {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K);
  if (mzQuest.sx < 0) { mzQuest.sx = a; mzQuest.sy = b; }   // 迷路の スタート（ゴールが きまった ときの お米の マス）
  if (mzQuest.cx < 0) {   // まだ 出ていない：地図が 読めるまで 0.5秒ごとに さがす。3つ そろったら もう 出ない
    if (mzQuest.got >= QUEST_TOOLS.length || now < mzQuest.next) return;
    mzQuest.next = now + 500;
    if (cubeFirstGoal()) return;   // にしおサイクル133：めいろの はじめての ゴールに 着くまで（最初の 1分）は どうぐを 湧かせない（集める 仕組みは そのまま。2回目からは これまでどおり）
    const c = mzQuestPick();
    if (c) { mzQuest.cx = c[0]; mzQuest.cy = c[1]; dirty = true; }
    return;
  }
  if (a !== mzQuest.cx || b !== mzQuest.cy) return;
  const fin = mzQuest.got === QUEST_TOOLS.length - 1, tool = QUEST_TOOLS[mzQuest.got], r = G.mzQuest && G.mzQuest(fin);
  if (!r) return;
  mzQuest.got++; mzQuest.last = [a, b]; mzQuest.cx = mzQuest.cy = -1; mzQuest.next = now;
  grainSound(); roll.happyT = 1.2; dirty = true;
  if (fin) mzQuest.doneAt = now;
  floatText(fin ? `🎉 どうぐ そろった！ +${r.pts}pt` : `${tool.emoji} ${tool.name} ゲット！ +${r.pts}pt`);
  const cols = [tool.color, '#ffffff', '#ffe27a'];
  for (let i = 0; i < (fin ? 24 : 12); i++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[i % 3], life: 0.6 + Math.random() * 0.4 }); }
}
function drawMzQuest(ox, oy, T, now) {   // 次に 取る 農具だけ：農具の 色の 脈打つ わと 大きな 絵文字（もやより前に 描く）
  if (mzQuest.cx < 0 || mzQuest.got >= QUEST_TOOLS.length) return;
  const tool = QUEST_TOOLS[mzQuest.got], r = Math.max(5, T * 0.5), q = Math.max(1, Math.round(T / 8)), on = mzOn((mzQuest.cx + 0.5) * MZ_K, (mzQuest.cy + 0.5) * MZ_K), X = Math.round(ox + on[0] * T), Y0 = Math.round(oy + on[1] * T), Y = Math.round(Y0 + Math.sin(now / 360) * T * 0.06), p = Math.sin(now / 300);
  ctx.strokeStyle = `rgba(${QUEST_RING[mzQuest.got]},${(0.55 + 0.3 * p).toFixed(2)})`; ctx.lineWidth = Math.max(2, q * 2); ctx.beginPath(); ctx.arc(X, Y0, r * (1.2 + 0.12 * p), 0, Math.PI * 2); ctx.stroke();
  ctx.font = `${Math.max(12, Math.round(T * 0.95))}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = tool.color; ctx.fillText(tool.emoji, X, Y);
}
function drawMzQuestCarry(ox, oy, T, now) {   // 集めた 農具：かおりちゃんの 頭の 上に 小さな 丸バッジの 弧（1つ 取るごとに 1つ 増え、3つで 弧が 完成）。見た目だけ。もやの あとに 描く
  if (!mzQuest.got || rp.x === null) return;
  const on = mzOn(rp.x, rp.y), u = Math.max(5, T * 0.5), r = Math.max(3, T * 0.3), q = Math.max(1, Math.round(T / 10)), done = mzQuest.got >= QUEST_TOOLS.length;
  const slots = [[-1.8, -1.1], [0, -1.7], [1.8, -1.1]];   // 左上・真上・右上（隣の バッジと 重ならない 間かく）
  ctx.font = `${Math.max(10, Math.round(T * 0.55))}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const bob = calmMotion ? 0 : Math.sin(now / 320) * q;   // 弧ぜんたいで 同じ 揺れ（バッジ同士の 間かくが 変わらない）
  for (let i = 0; i < Math.min(mzQuest.got, QUEST_TOOLS.length, slots.length); i++) {
    const X = Math.round(ox + on[0] * T + slots[i][0] * u), Y = Math.round(oy + on[1] * T + slots[i][1] * u + bob);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = done ? '#d4a017' : QUEST_TOOLS[i].color; ctx.lineWidth = Math.max(1.5, T * 0.07); ctx.stroke();
    ctx.fillStyle = QUEST_TOOLS[i].color; ctx.fillText(QUEST_TOOLS[i].emoji, X, Y);
  }
}
function drawMzQuestTag(w, dpr, now) {   // クエスト札（迷路の 間だけ。ピース棚の 下。パノラマ・見晴らし中の 札・手がかり札が 出ている 間は その 下）。そろった あと 約6秒は 金色の 完成札
  if (mzQuest.sx < 0 || mapCovered(true) || mzBanner.t0) return;
  const fin = mzQuest.doneAt && now - mzQuest.doneAt < 6000;
  if (mzQuest.got >= QUEST_TOOLS.length && !fin) return;
  const S = Math.round(MZ_CLOCK_PX * dpr), gap = Math.round(S * 0.35);
  let y0 = mzViewShelfY(w, dpr, now);
  if (mzView.panoAt && now - mzView.panoAt < MZ_VIEW.panoMs) y0 += Math.round(S * 1.6) + gap * 2;
  if (mzCache.cx >= 0 && mzCache.sx >= 0) y0 += Math.round(S * 1.4) + gap;   // 手がかり札が 出ている 間は その 下
  const t = fin ? '🎉 どうぐ そろった！ かおりちゃんの どうぐセット 完成！' : '🧰 どうぐクエスト ' + QUEST_TOOLS.map((o, i) => `${o.name} ${i < mzQuest.got ? '✓' : i === mzQuest.got ? '◎' : '◯'}`).join(' ');
  ctx.font = `${Math.round(13 * dpr)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  let bw = Math.round(ctx.measureText(t).width) + gap * 4;
  if (bw > w - gap * 2) {   // 狭い画面では文字を小さくして札を画面内に収める
    const fs = Math.max(8, Math.floor(13 * dpr * (w - gap * 2) / bw));
    ctx.font = `${fs}px sans-serif`; bw = Math.round(ctx.measureText(t).width) + gap * 4;
  }
  const bh = Math.round(S * 1.4);
  ctx.fillStyle = fin ? 'rgba(90,60,0,.75)' : 'rgba(10,20,30,.6)'; ctx.fillRect(Math.round(w / 2 - bw / 2), y0, bw, bh);
  ctx.fillStyle = fin ? '#ffe27a' : '#f0e0c8'; ctx.fillText(t, w / 2, y0 + bh / 2);
}
// きょうりゅうの あしあとたどり（Jurassic World Alive の「恐竜との遭遇」）：迷路の 遠くに 🦕 が 1頭 出て、スタートから そこまでの 通路に 足跡が 2マスおきに ならぶ。
// 足跡を たどって 🦕 の マスに 着くと +20pt。敵は 出さない。足跡は 地面の しるしで、ほかの ボーナスは ふつうに 取れる。位置は この 画面の 間だけ（セーブは 増やさない。ポイントと 回数だけ game.js の mzDino が 保存）
const MZ_DINO = { min: 10, reach: 18, pts: 20 };   // スタートからの 歩数の 下限・さがす はんい（歩数）・出会いの ポイント
const mzDino = { cx: -1, cy: -1, sx: -1, sy: -1, trail: [], ang: [], found: false, foundAt: 0, next: 0 };   // cx cy：🦕 の マス・sx sy：スタートの マス・trail：足跡の マスの 列
function mzDinoReset() { Object.assign(mzDino, { cx: -1, cy: -1, sx: -1, sy: -1, trail: [], ang: [], found: false, foundAt: 0, next: 0 }); }
function mzDinoPick() {   // スタートから 10歩以上 はなれた 通路。みかん・ピース・見晴らし台・宝箱・農具の マスは よける
  const sx = mzDino.sx, sy = mzDino.sy;
  if (sx < 0) return null;
  const seen = new Map([[sx + ',' + sy, 0]]), q = [[sx, sy]], cand = [];
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h], d = seen.get(x + ',' + y);
    if (d >= MZ_DINO.min && !(x === mzFruit.cx && y === mzFruit.cy) && !(x === mzPiece.cx && y === mzPiece.cy) && !(x === mzView.cx && y === mzView.cy) && !(x === mzCache.cx && y === mzCache.cy) && !(x === mzQuest.cx && y === mzQuest.cy) && mzFruitOk(x, y)) cand.push([x, y]);
    if (d >= MZ_DINO.reach) continue;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      seen.set(k, d + 1); q.push([nx, ny]);
    }
  }
  return cand.length ? cand[Math.floor(Math.random() * cand.length)] : null;
}
function mzDinoPath(sx, sy, cx, cy) {   // スタートから 🦕 までの 通路だけの 経路（マスの 列。見つからなければ 空）
  const prev = new Map([[sx + ',' + sy, null]]), q = [[sx, sy]];
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h];
    if (x === cx && y === cy) {
      const out = [];
      for (let c = [x, y]; c; c = prev.get(c[0] + ',' + c[1])) out.push(c);
      return out.reverse();
    }
    if (prev.size > 4000) break;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (prev.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      prev.set(k, [x, y]); q.push([nx, ny]);
    }
  }
  return [];
}
function mzDinoAngle(prev, cur, next) {   // 足跡の マスから 次の 一歩へ すすむ 向き（ラジアン。cur が なければ prev→next。ゼロ・欠けは 0）
  const f = cur || prev;
  if (!f || !next) return 0;
  const dx = next[0] - f[0], dy = next[1] - f[1];
  return dx === 0 && dy === 0 ? 0 : Math.atan2(dy, dx);
}
function mzDinoTick(now) {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K);
  if (mzDino.sx < 0) { mzDino.sx = a; mzDino.sy = b; }   // 迷路の スタート（ゴールが きまった ときの お米の マス）
  if (mzDino.found) return;   // 出会い済み：もう 出ない
  if (mzDino.cx < 0) {   // まだ 出ていない：地図が 読めるまで 0.5秒ごとに さがす
    if (now < (mzDino.next || 0)) return;
    mzDino.next = now + 500;
    if (cubeFirstGoal()) return;   // にしおサイクル133：めいろの はじめての ゴールに 着くまで（最初の 1分）は きょうりゅうの 足跡を 湧かせない（集める 仕組みは そのまま。2回目からは これまでどおり）
    const c = mzDinoPick();
    if (!c) return;
    const path = mzDinoPath(mzDino.sx, mzDino.sy, c[0], c[1]);
    if (!path.length) return;
    mzDino.cx = c[0]; mzDino.cy = c[1];
    mzDino.trail = []; mzDino.ang = [];
    path.forEach((c, i) => { if (i > 0 && i < path.length - 1 && i % 2 === 0) { mzDino.trail.push(c); mzDino.ang.push(mzDinoAngle(null, c, path[i + 1])); } });   // スタートと 🦕 の マスは のぞく。向きは その 足跡から 次の 一歩（経路の 隣の マス）で 決める＝曲がり角でも 経路の 外を 向かない
    dirty = true;
    return;
  }
  if (a !== mzDino.cx || b !== mzDino.cy) return;
  const r = G.mzDino && G.mzDino();
  if (!r) return;
  mzDino.found = true; mzDino.foundAt = now; mzDino.trail = []; mzDino.ang = []; mzDino.cx = mzDino.cy = -1;
  grainSound(); roll.happyT = 1.2; dirty = true;
  floatText(`🦕 きょうりゅうと であった！ +${r.pts}pt`);
  const cols = ['#3fb56b', '#ffffff', '#ffe27a'];
  for (let i = 0; i < 16; i++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[i % 3], life: 0.6 + Math.random() * 0.4 }); }
}
function drawMzDino(ox, oy, T, now) {   // 足跡（茶色の 楕円＋つま先 3つ。左右 交互に ずらす）と 🦕 の 緑の 脈打つ わ（もやより前に 描く）
  if (mzDino.found || mzDino.cx < 0) return;
  const q = Math.max(1, Math.round(T / 8));
  mzDino.trail.forEach((c, i) => {
    const on = mzOn((c[0] + 0.5) * MZ_K, (c[1] + 0.5) * MZ_K), side = i % 2 ? 1 : -1, X = Math.round(ox + on[0] * T), Y = Math.round(oy + on[1] * T);
    const qs = q * (0.85 + 0.35 * (i / Math.max(1, mzDino.trail.length - 1)));   // 🦕 に 近づくほど 大きく
    ctx.save(); ctx.translate(X, Y); ctx.rotate((mzDino.ang[i] || 0) + Math.PI / 2);   // つま先（-Y）が すすむ 向き
    ctx.fillStyle = 'rgba(120,78,40,.85)';
    const sx = side * T * 0.12;   // 左右の 足は すすむ 向きの 両側に
    ctx.beginPath(); ctx.ellipse(sx, qs, qs * 2, qs * 1.5, 0, 0, Math.PI * 2); ctx.fill();
    for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.arc(sx + k * qs * 1.6, -qs, Math.max(1, qs * 0.7), 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  });
  const r = Math.max(5, T * 0.5), on = mzOn((mzDino.cx + 0.5) * MZ_K, (mzDino.cy + 0.5) * MZ_K), X = Math.round(ox + on[0] * T), Y0 = Math.round(oy + on[1] * T), Y = Math.round(Y0 + Math.sin(now / 420) * T * 0.05), p = Math.sin(now / 320);
  ctx.strokeStyle = `rgba(63,181,107,${(0.55 + 0.3 * p).toFixed(2)})`; ctx.lineWidth = Math.max(2, q * 2); ctx.beginPath(); ctx.arc(X, Y0, r * (1.25 + 0.12 * p), 0, Math.PI * 2); ctx.stroke();
  ctx.font = `${Math.max(12, Math.round(T * 1.1))}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#3fb56b'; ctx.fillText('🦕', X, Y);
}
function mzDinoSonar(now) {   // 🦕 から 広がる 緑の ソナーの 輪 2重（周期 2600ms。状態は 読み書きしない）
  if (typeof now !== 'number' || !isFinite(now) || now < 0) return [{ r: 0, a: 0 }, { r: 0, a: 0 }];
  return [0, 1].map(i => { const p = ((now / 2600) + i * 0.5) % 1; return { r: 1.3 + 3.2 * p, a: 0.62 * (1 - p) }; });
}
function drawMzDinoSonar(ox, oy, T, now) {   // 🦕 の マスから 緑の 同心円が ゆっくり 広がる（もやより前に 描く。文字は 描かない）
  if (mzDino.found || mzDino.cx < 0) return;
  const on = mzOn((mzDino.cx + 0.5) * MZ_K, (mzDino.cy + 0.5) * MZ_K), X = Math.round(ox + on[0] * T), Y = Math.round(oy + on[1] * T), base = Math.max(5, T * 0.5);
  ctx.save(); ctx.lineWidth = Math.max(2, T * 0.07);
  mzDinoSonar(calmMotion ? 650 : now).forEach(w => {
    if (w.a <= 0) return;
    ctx.strokeStyle = `rgba(63,181,107,${w.a.toFixed(2)})`; ctx.beginPath(); ctx.arc(X, Y, base * w.r, 0, Math.PI * 2); ctx.stroke();
  });
  ctx.restore();
}
function drawMzDinoTag(w, dpr, now) {   // 足跡札（迷路の 間だけ。農具の 札・手がかり札などが 出ている 間は その 下）。出会った あと 約6秒は 金色の 出会い札
  if (mzDino.sx < 0 || mapCovered(true) || mzBanner.t0) return;
  const fin = mzDino.found && now - mzDino.foundAt < 6000;
  if (!fin && (mzDino.found || mzDino.cx < 0)) return;
  const S = Math.round(MZ_CLOCK_PX * dpr), gap = Math.round(S * 0.35);
  let y0 = mzViewShelfY(w, dpr, now);
  if (mzView.panoAt && now - mzView.panoAt < MZ_VIEW.panoMs) y0 += Math.round(S * 1.6) + gap * 2;
  if (mzCache.cx >= 0 && mzCache.sx >= 0) y0 += Math.round(S * 1.4) + gap;   // 手がかり札の 下
  if (mzQuest.sx >= 0 && (mzQuest.got < QUEST_TOOLS.length || (mzQuest.doneAt && now - mzQuest.doneAt < 6000))) y0 += Math.round(S * 1.4) + gap;   // クエスト札の 下
  const t = fin ? '🦕 きょうりゅうと であった！ かおりちゃんも びっくり！' : '🦕 きょうりゅうの あしあとを たどろう！' + (mzDino.trail.length ? ` あしあと ${mzDino.trail.length}こ` : '');
  ctx.font = `${Math.round(13 * dpr)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  let bw = Math.round(ctx.measureText(t).width) + gap * 4;
  if (bw > w - gap * 2) {   // 狭い画面では文字を小さくして札を画面内に収める
    const fs = Math.max(8, Math.floor(13 * dpr * (w - gap * 2) / bw));
    ctx.font = `${fs}px sans-serif`; bw = Math.round(ctx.measureText(t).width) + gap * 4;
  }
  const bh = Math.round(S * 1.4);
  ctx.fillStyle = fin ? 'rgba(90,60,0,.75)' : 'rgba(10,20,30,.6)'; ctx.fillRect(Math.round(w / 2 - bw / 2), y0, bw, bh);
  ctx.fillStyle = fin ? '#ffe27a' : '#e0f5e4'; ctx.fillText(t, w / 2, y0 + bh / 2);
}
// 夕立雲（第4弾サイクル67：追いかけない。参考ゲーム Lake＝追いかけて くるもの・制限時間・ベストの ない 郵便の ゲーム）：雲は スタートの 近くに ゆっくり 漂う 天気。
// 追いかけない・つかまらない・ポイントも 札も 嵐の 輪も ない。位置は この 画面の 間だけ（セーブは 増やさない）
const MZ_CHASE = { stepMs: 6000, pts: 0, rainMs: 4000 };   // 雲が ふわっと 動く 間隔
const mzChase = { sx: -1, sy: -1, cx: -1, cy: -1, fx: -1, fy: -1, moveAt: 0, next: 0, last: 0, caught: false, caughtAt: 0, rainAt: 0, paid: false, dist: -1, dkey: '' };   // sx sy：スタート・cx cy：雲の マス・fx fy：ひとつ前の マス（なめらかに 動かす）・next：つぎに 漂う 時刻
let mzChaseWon = 0;   // 逃げきりは なくなった（いつも 0）
function mzChaseReset() { Object.assign(mzChase, { sx: -1, sy: -1, cx: -1, cy: -1, fx: -1, fy: -1, moveAt: 0, next: 0, last: 0, caught: false, caughtAt: 0, rainAt: 0, paid: false, dist: -1, dkey: '' }); }
function mzChaseLive() { return false; }   // 追いかけて こないので「逃げきり」の チャンスは いつも ない
function mzChaseWay(sx, sy, tx, ty) {   // 雲から かおりちゃんまでの 通路だけの 最短経路（マスの 列。見つからなければ 空）。壁は すり抜けない
  const prev = new Map([[sx + ',' + sy, null]]), q = [[sx, sy]];
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h];
    if (x === tx && y === ty) {
      const out = [];
      for (let c = [x, y]; c; c = prev.get(c[0] + ',' + c[1])) out.push(c);
      return out.reverse();
    }
    if (prev.size > 4000) break;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (prev.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      prev.set(k, [x, y]); q.push([nx, ny]);
    }
  }
  return [];
}
const chaseFirstGoal = () => { try { return !(Number(lsGet('nsg_mzgoals', '0')) >= 3); } catch (e) { return false; } };   // はじめてのさんぽ（3ゴールまで）の 間か（nsg_mzgoals は mzGoalsDone と 同じ 鍵。読めなければ これまでどおり 出す）
function mzChaseTick(now) {
  if (rp.x === null || chaseFirstGoal()) return;   // にしおサイクル121：はじめての ゴールに 着くまで（最初の 1分）は 夕立雲を 出さない（はじめての 人の 足もとに 灰色の 雨雲が 来ない。2回目からは これまでどおり）
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K);
  if (mzChase.sx < 0) { mzChase.sx = a; mzChase.sy = b; mzChase.last = now; }   // 迷路の スタート（ゴールが きまった ときの お米の マス）
  mzChase.last = now;
  if (mzChase.cx < 0) {   // かおりちゃんが スタートを 出たら、雲が スタートの マスに 浮かぶ
    if (a === mzChase.sx && b === mzChase.sy) return;
    mzChase.cx = mzChase.fx = mzChase.sx; mzChase.cy = mzChase.fy = mzChase.sy; mzChase.moveAt = now; mzChase.next = now + MZ_CHASE.stepMs; dirty = true;
    return;
  }
  if (now < mzChase.next) return;
  mzChase.next = now + MZ_CHASE.stepMs;
  const opts = MZ_DIRS.map(([dx, dy]) => [mzChase.cx + dx, mzChase.cy + dy, dx, dy]).filter(([nx, ny, dx, dy]) => mzType(nx, ny) === 1 && mzOpen(mzChase.cx, mzChase.cy, dx, dy) && Math.abs(nx - mzChase.sx) + Math.abs(ny - mzChase.sy) <= 2);   // スタートの 近く（2マスまで）で ゆっくり 漂う。お米は 追わない
  if (!opts.length) return;
  const o = opts[Math.floor(Math.random() * opts.length)];
  mzChase.fx = mzChase.cx; mzChase.fy = mzChase.cy; mzChase.cx = o[0]; mzChase.cy = o[1]; mzChase.moveAt = now; dirty = true;
}
function mzChaseGoal(id) { return null; }   // 逃げきりボーナスは なくなった（追いかけない 天気）
function drawMzChase(ox, oy, T, now) {   // 灰色の 雲（丸を 重ねた 形）と 雨粒。もやに 覆われない ように もやの あとに 描く。つかまった ときは 約4秒 雨と 画面の しずく
  if (mzChase.cx < 0) return;
  const q = Math.max(1, Math.round(T / 8)), k = Math.min(1, (now - mzChase.moveAt) / 600), e = k * k * (3 - 2 * k);
  const fx = mzChase.fx < 0 ? mzChase.cx : mzChase.fx, fy = mzChase.fy < 0 ? mzChase.cy : mzChase.fy;
  const on = mzOn((fx + (mzChase.cx - fx) * e + 0.5) * MZ_K, (fy + (mzChase.cy - fy) * e + 0.5) * MZ_K), X = Math.round(ox + on[0] * T), Y = Math.round(oy + on[1] * T + Math.sin(now / 500) * T * 0.04 - T * 0.15), r = Math.max(5, T * 0.5);
  const dark = '#7d8794';
  ctx.fillStyle = 'rgba(40,46,56,.28)'; ctx.beginPath(); ctx.ellipse(X, Y + r * 1.15, r * 1.1, r * 0.25, 0, 0, Math.PI * 2); ctx.fill();   // 地面の かげ
  ctx.fillStyle = dark;
  for (const [dx, dy, rr] of [[-0.7, 0.1, 0.5], [0.7, 0.1, 0.5], [-0.3, -0.35, 0.6], [0.35, -0.3, 0.55], [0, 0.2, 0.6]]) { ctx.beginPath(); ctx.arc(X + dx * r, Y + dy * r, rr * r, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = 'rgba(205,212,222,.55)'; ctx.beginPath(); ctx.arc(X - 0.3 * r, Y - 0.5 * r, 0.3 * r, 0, Math.PI * 2); ctx.fill();   // 雲の てり
  ctx.fillStyle = '#aab4c2';
  const n = 3;
  for (let i = 0; i < n; i++) {   // 雨粒（しずくの 形：細い 楕円）。つかまった あいだは 多く
    const ph = ((now / 600) + i / n) % 1, dx = (i / (n - 1 || 1) - 0.5) * r * 1.6;
    ctx.beginPath(); ctx.ellipse(X + dx, Y + r * 0.7 + ph * r * 1.1, Math.max(1, q * 0.7), Math.max(2, q * 1.6), 0, 0, Math.PI * 2); ctx.fill();
  }
}
// さんぽエネルギー（Walkr：歩くこと自体が エネルギーに なる）：迷路で お米が マスを 1つ すすむたびに ゲージが 1 たまり、36で 満タン → バースト +20pt。何回でも 満タンに できる
// 回数と ポイントは game.js の mzEnergy が 保存。ゲージの 中身は この 画面の 間だけ
const MZ_ENERGY = { need: 36, pts: 20 };
const mzEnergy = { steps: 0, bursts: 0, burstT0: 0, lastCx: -1, lastCy: -1 };   // lastCx lastCy：前に 見た お米の マス（最初の 観測は 数えない）
function mzEnergyReset() { Object.assign(mzEnergy, { steps: 0, bursts: 0, burstT0: 0, lastCx: -1, lastCy: -1 }); }
function mzEnergyRebase() { mzEnergy.lastCx = -1; mzEnergy.lastCy = -1; }   // ゴール変更時: 歩いて貯めた steps は Walkr どおり持ち越し、位置だけ数え直す（移動扱いにしない）
function mzEnergyTick(now) {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K);
  if (mzEnergy.lastCx < 0) { mzEnergy.lastCx = a; mzEnergy.lastCy = b; return; }
  if (a === mzEnergy.lastCx && b === mzEnergy.lastCy) return;
  mzEnergy.lastCx = a; mzEnergy.lastCy = b; mzEnergy.steps++; dirty = true;
  if (mzEnergy.steps < MZ_ENERGY.need) return;
  const r = G.mzEnergy && G.mzEnergy();
  if (!r) return;
  mzEnergy.bursts++; mzEnergy.steps = 0;
  if (cubeFirstGoal()) return;   // にしおサイクル135：めいろの はじめての ゴールに 着くまで（最初の 1分）は 満タンの 浮き文字・音・喜び顔・粒子・金の わを 出さない（ポイントと 回数は 静かに 残す。2回目からは これまでどおり）
  mzEnergy.burstT0 = now;
  floatText(`⚡ さんぽエネルギー 満タン！ +${r.pts}pt`);
  grainSound(); roll.happyT = 1.2;
  const cols = ['#ffe27a', '#9ccc4f', '#ffffff'];
  for (let i = 0; i < 24; i++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3.5; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[i % 3], life: 0.6 + Math.random() * 0.4 }); }
}
function drawMzTorchLight(ox, oy, T, now) {   // たいまつを もっている 間だけ：視界の 内がわぜんたいに 暖色の 光（炎と 同じ 速さで ゆらめく。見た目だけで 見える 範囲は 変えない）
  if (rec || rp.x === null || rp.x === undefined || !mzTorchLit(now) || mzViewClear(now)) return;
  const f = MZ_FOG[Math.min(4, Math.max(1, Math.round(mzScale)))], sight = f.sight ? f.sight + (typeof mzTorchBonus === 'function' ? mzTorchBonus() : 0) : 0;
  if (!sight) return;   // ズーム1：視界の 制限なし
  const on = mzOn(rp.x, rp.y), X = ox + on[0] * T, Y = oy + on[1] * T, R = sight * MZ_K * T, flick = Math.sin(now / 90) + Math.sin(now / 53);
  const a = Math.max(0, 0.2 + 0.02 * flick);   // 炎の ゆらめきで わずかに 増減
  const g = ctx.createRadialGradient(X, Y, 0, X, Y, R);
  g.addColorStop(0, `rgba(255,170,60,${a})`); g.addColorStop(0.7, `rgba(255,170,60,${a * 0.55})`); g.addColorStop(1, 'rgba(255,170,60,0)');
  ctx.fillStyle = g; ctx.fillRect(X - R, Y - R, R * 2, R * 2);
}
function drawMzSightRing(ox, oy, T, now) {   // 視界の 縁に 白金の 光の 輪（見える 範囲の さかいめ。たいまつで 視界が ひろがれば 輪も ひろがる。もっている 間は 炎色で ゆらめく）
  if (rec || rp.x === null || mzViewClear(now)) return;   // 見晴らし中は もやが ないので 描かない
  const f = MZ_FOG[Math.min(4, Math.max(1, Math.round(mzScale)))], sight = f.sight ? f.sight + (typeof mzTorchBonus === 'function' ? mzTorchBonus() : 0) : 0;
  if (!sight) return;   // ズーム1：視界の 制限なし
  const on = mzOn(rp.x, rp.y), X = ox + on[0] * T, Y = oy + on[1] * T, R = sight * MZ_K * T, S = MZ_K * T, lit = mzTorchLit(now), wave = lit ? (Math.sin(now / 90) + Math.sin(now / 53) + 2) / 4 : (Math.sin(now / 700) + 1) / 2, rgb = lit ? '255,170,60' : '255,246,200';
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = `rgba(${rgb},${0.14 + wave * 0.08})`; ctx.lineWidth = S * 0.35;   // 太く 柔らかい 光の 帯
  ctx.beginPath(); ctx.arc(X, Y, R, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = `rgba(${rgb},${0.55 + wave * 0.15})`; ctx.lineWidth = Math.max(2, Math.min(3, T * 0.12));   // 内がわの 細く 明るい 輪
  ctx.beginPath(); ctx.arc(X, Y, R - S * 0.1, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}
const MZ_PULSE = { baseMs: 2400, fastMs: 1000, near: 3, mid: 8, far: 18 };   // 波紋の ふつうの 周期・いちばん はやい 周期・宝箱までの 歩数の 段
function mzPulseSignal() {   // かくし宝箱が ちかいほど 強い 探知の 信号（0 〜 1。読むだけで 何も 書き換えない）
  if (mzCache.cx < 0 || mzCache.done || mzCache.dist < 0) return 0;
  const d = mzCache.dist;
  return d <= MZ_PULSE.near ? 1 : d <= MZ_PULSE.mid ? 0.66 : d <= MZ_PULSE.far ? 0.33 : 0;
}
// サイクル229（はじめの 1分・さわって すぐ の 手ごたえ）：地図に 指が ついた その こまで、ついた 所に 小さな 輪を 1つ（0.25秒で 消える。字・音は 足さない）。
// はかった（390×844・本物の タッチ）：指が ついて から お米が 動きだす まで 130〜250ms・7〜12こま、その 間 画面に 返事が なかった（歩きは 指を はなした click から）。
// 輪は 見た目 だけ（お米の 歩き・手本・道すじ・傾きの 許可（click）には さわらない）。とりけし：2本め の 指・なぞって 動いた（SWIPE_MIN）・とりけされた。
// せかいちず・ボタン（地図の 外）・窓の 下 では 受けない（swipeBegin まで 来ない・下の 条件）。動きを へらす 人は 広げず、同じ 大きさで 出して 消す
// サイクル229b（見直し）：P2 前の 輪は 画面で 半径 6〜18px・線 1.5px と 小さく、指先（接地 40〜60px）の 下に かくれ、指を はなす 前に 消えて いた →
// 半径 26 → 46px（画面の 点）に 広がる・線 2.75px・0.35秒（指を はなした 直後も 少し 見える）。P3-1 なぞりは 5px 動いたら すぐ 消す（タップの 手ぶれ 4px は のこす）。
// P3-2 回した・大きさが かわった ら 消す。P3-3 動きを へらす 人は 同じ 大きさ（半径 32px）の まま、さいごの 3分の1 で うすく して 消す
const TAP_RING_MS = 350, TAP_RING_R0 = 26, TAP_RING_R1 = 46, TAP_RING_RCALM = 32, TAP_RING_LINE = 2.75, TAP_RING_MOVE = 5;
const tapRing = { x: 0, y: 0, t0: 0, id: null, rz: false, still: false };
function tapRingStart(e) {
  if (!active || !G.demo || worldMode || !howtoEl.hidden || mapCovered(false, true)) { tapRing.t0 = 0; return; }
  if (!tapRing.rz) { tapRing.rz = true; window.addEventListener('resize', () => { tapRing.t0 = 0; }); }   // 回した・大きさが かわった：古い 位置の 輪は 消す（はじめて 輪を 出す ときに 1回 だけ 受ける）
  tapRing.x = e.clientX; tapRing.y = e.clientY; tapRing.id = e.pointerId; tapRing.t0 = performance.now(); dirty = true;
  tapRing.still = !tapS.goal && rp.x !== null && Math.hypot(rp.vx, rp.vy) < 0.2;   // サイクル231b：お米が 止まって いる とき だけ のばす（歩いて・転がって いる とちゅう に のばすと 回る 形が たてに ゆがんだ）
}
function drawTapRing(now) {
  if (!tapRing.t0 || rec) return;   // Godot で 描く ときは 出さない
  const a = Math.max(0, (now - tapRing.t0) / TAP_RING_MS);   // こまの 時刻は 指が ついた 時刻より 少し 前の ことが ある（同じ こま）
  if (a >= 1 || worldMode) { tapRing.t0 = 0; return; }
  const r = cv.getBoundingClientRect(), dpr = cv.width / (r.width || 1), X = (tapRing.x - r.left) * dpr, Y = (tapRing.y - r.top) * dpr;
  const grow = 1 - (1 - a) * (1 - a), rad = (calmMotion ? TAP_RING_RCALM : TAP_RING_R0 + (TAP_RING_R1 - TAP_RING_R0) * grow) * dpr;   // はじめ 速く 広がる
  const alpha = calmMotion ? 0.85 * Math.min(1, (1 - a) * 3) : 0.85 * (1 - a);   // 動きを へらす：さいごの 3分の1 で うすく
  ctx.save();
  ctx.lineWidth = Math.max(2, Math.round(dpr * TAP_RING_LINE));
  ctx.strokeStyle = `rgba(255,246,200,${alpha})`;   // 波紋（drawMzPulse）と 同じ 白金
  ctx.beginPath(); ctx.arc(X, Y, rad, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}
function drawMzPulse(ox, oy, T, now) {   // かおりちゃんの まわりに 波紋が 広がって 消える（ふだんは 白金でゆっくり・宝箱に ちかいほど 紫で はやく 3本。時刻だけで 決まる）
  if (rec || rp.x === null || rp.x === undefined) return;
  const on = mzOn(rp.x, rp.y), X = ox + on[0] * T, Y = oy + on[1] * T, S = MZ_K * T;
  const sig = mzPulseSignal();
  const period = Math.round(MZ_PULSE.baseMs - (MZ_PULSE.baseMs - MZ_PULSE.fastMs) * sig), count = sig >= 1 ? 3 : 2;
  const r = Math.round(255 + (190 - 255) * sig), g = Math.round(246 + (150 - 246) * sig), b = Math.round(200 + (245 - 200) * sig);
  ctx.save();
  ctx.lineWidth = Math.max(2, Math.min(3, T * 0.12));
  for (let i = 0; i < count; i++) {
    const phase = ((now % period) / period + i / count) % 1;
    ctx.strokeStyle = `rgba(${r},${g},${b},${(0.55 + 0.25 * sig) * (1 - phase)})`;
    ctx.beginPath(); ctx.arc(X, Y, S * (0.3 + (2.9 + 0.9 * sig) * phase), 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}
function mzCacheGlow(warm, dist) {   // あつい／つめたいを 色と 大きさだけで 伝える 足元の 温度リング（近づいた=オレンジ・遠ざかった=水色。近いほど 小さく 濃い。状態は 読み書きしない）
  const none = { a: 0, r: 0, rgb: '' };
  if (warm !== 1 && warm !== -1) return none;
  if (typeof dist !== 'number' || !isFinite(dist) || dist < 0) return none;
  return { a: dist <= 3 ? 0.85 : dist <= 8 ? 0.65 : 0.45, r: dist <= 3 ? 0.75 : dist <= 8 ? 0.95 : 1.15, rgb: warm === 1 ? '255,154,60' : '90,176,255' };
}
function drawMzCacheGlow(ox, oy, T, now) {   // かくし宝箱に 近づいた 一歩は 足元が オレンジ、遠ざかった 一歩は 水色に 大きく 光る（文字なし・方向は 明かさない）
  if (rec || rp.x === null || rp.x === undefined) return;
  const g = mzCacheGlow(mzCache.warm, mzCache.dist);
  if (g.a === 0) return;
  const on = mzOn(rp.x, rp.y), X = ox + on[0] * T, Y = oy + on[1] * T, S = MZ_K * T;
  const pulse = calmMotion ? 1 : 0.85 + 0.15 * Math.sin(now / 240);
  ctx.save();
  ctx.fillStyle = `rgba(${g.rgb},${g.a * 0.25})`;
  ctx.beginPath(); ctx.arc(X, Y, S * g.r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = `rgba(${g.rgb},${g.a * pulse})`;
  ctx.lineWidth = Math.max(3, T * 0.18);
  ctx.beginPath(); ctx.arc(X, Y, S * g.r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = `rgba(${g.rgb},${g.a * 0.5 * pulse})`;
  ctx.lineWidth = Math.max(2, T * 0.08);
  ctx.beginPath(); ctx.arc(X, Y, S * g.r * 1.25, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}
function mzGlideWind(vx, vy, now) {   // 速く 転がる あいだだけ 後ろに 流れる 風の 線（速さ→本数・長さ・濃さ。状態は 読み書きしない）
  const none = { n: 0, len: 0, alpha: 0, ang: 0, phase: 0 };
  if (typeof vx !== 'number' || typeof vy !== 'number' || typeof now !== 'number' || !isFinite(vx) || !isFinite(vy) || !isFinite(now)) return none;
  const sp = Math.hypot(vx, vy);
  if (sp < 0.8) return none;
  return { n: sp < 1.6 ? 3 : sp < 2.6 ? 4 : 5, len: Math.min(2.2, 0.7 + 0.55 * sp), alpha: Math.min(0.85, 0.35 + 0.18 * sp), ang: Math.atan2(vy, vx), phase: ((now / 90) % 1 + 1) % 1 };
}
function drawMzGlide(ox, oy, T, now) {   // かおりちゃんが 速い ときだけ、後ろに 白い 風の 流れ線（滑空の 風。止まって いる・ゆっくりでは 何も 出ない）
  if (rec || rp.x === null || rp.x === undefined) return;
  const w = mzGlideWind(rp.vx, rp.vy, now);
  if (w.n === 0) return;
  const on = mzOn(rp.x, rp.y), X = ox + on[0] * T, Y = oy + on[1] * T, S = MZ_K * T;
  const bx = Math.cos(w.ang + Math.PI), by = Math.sin(w.ang + Math.PI), px = -Math.sin(w.ang), py = Math.cos(w.ang);
  const flow = calmMotion ? 0 : w.phase;
  ctx.save();
  ctx.lineWidth = Math.max(2, T * 0.14);
  ctx.lineCap = 'round';
  for (let i = 0; i < w.n; i++) {
    const side = i - (w.n - 1) / 2, off = side * S * 0.22;
    const st = S * (0.25 + 0.1 * Math.abs(side)) + flow * S * 0.3, ln = w.len * S;
    const x0 = X + px * off + bx * st, y0 = Y + py * off + by * st;
    const x1 = x0 + bx * ln, y1 = y0 + by * ln;
    const bend = (side >= 0 ? 1 : -1) * S * 0.12;
    ctx.strokeStyle = `rgba(255,255,255,${w.alpha * (1 - 0.18 * Math.abs(side))})`;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + px * bend, (y0 + y1) / 2 + py * bend, x1, y1); ctx.stroke();
  }
  ctx.restore();
}
function mzStormRing(dist) {   // 夕立雲が 近いほど 足元の 嵐の 輪が 小さく 濃く 速く 脈打つ（遠い=なし。状態は 読み書きしない）
  const none = { r: 0, a: 0, period: 0 };
  if (typeof dist !== 'number' || !isFinite(dist) || dist < 0 || dist > 10) return none;
  if (dist <= 2) return { r: 0.80, a: 0.85, period: 700 };
  if (dist <= 5) return { r: 1.05, a: 0.65, period: 1100 };
  return { r: 1.35, a: 0.45, period: 1600 };
}
function drawMzStormRing(ox, oy, T, now) {   // 夕立雲に 追われて いる とき、近いほど 足元の 灰色の 嵐の 輪が 締まる（文字なし・雲の 方向は 明かさない）
  if (rec || rp.x === null || rp.x === undefined) return;
  if (!mzChaseLive() || mzChase.cx < 0) return;
  const w = mzStormRing(mzChase.dist);
  if (w.a === 0) return;
  const on = mzOn(rp.x, rp.y), X = ox + on[0] * T, Y = oy + on[1] * T, S = MZ_K * T;
  const pulse = calmMotion ? 1 : 0.85 + 0.15 * Math.sin(now / (w.period / 4));
  ctx.save();
  ctx.fillStyle = `rgba(70,80,95,${w.a * 0.22})`;
  ctx.beginPath(); ctx.arc(X, Y, S * w.r * 1.15, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = `rgba(90,102,118,${w.a * pulse})`;
  ctx.lineWidth = Math.max(3, T * 0.16);
  ctx.beginPath(); ctx.arc(X, Y, S * w.r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = `rgba(90,102,118,${w.a * 0.5 * pulse})`;
  ctx.lineWidth = Math.max(2, T * 0.08);
  ctx.beginPath(); ctx.arc(X, Y, S * w.r * 1.30, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}
function drawMzEnergyRing(ox, oy, T, now) {   // 満タン直後 約1.2秒、かおりちゃんの まわりに 大きな 金の わ
  if (cubeFirstGoal()) return;   // にしおサイクル135：めいろの はじめての ゴールに 着くまで（最初の 1分）は 金の わを 描かない（貯まる 仕組みは そのまま。2回目からは これまでどおり）
  if (!mzEnergy.burstT0 || rp.x === null) return;
  const k = (now - mzEnergy.burstT0) / 1200;
  if (k < 0 || k >= 1) return;
  const on = mzOn(rp.x, rp.y), X = Math.round(ox + on[0] * T), Y = Math.round(oy + on[1] * T);
  ctx.save();
  for (let i = 0; i < 2; i++) {
    const kk = Math.min(1, k + i * 0.18) , r = T * (0.6 + 2.6 * kk);
    ctx.globalAlpha = (1 - kk) * 0.9; ctx.strokeStyle = i ? '#fff3b0' : '#ffd84a'; ctx.lineWidth = Math.max(2, T * 0.2 * (1 - kk));
    ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}
function mzEnergyCharge() {   // さんぽエネルギーの 貯まり具合 0〜1（読むだけ）
  return Math.max(0, Math.min(1, mzEnergy.steps / MZ_ENERGY.need)) || 0;
}
function drawMzEnergyAura(ox, oy, T, now) {   // 歩いて 貯まるほど、かおりちゃんの まわりの オーラが 大きく 濃く なり、光の つぶが 周る（文字なし）
  if (cubeFirstGoal()) return;   // にしおサイクル135：めいろの はじめての ゴールに 着くまで（最初の 1分）は オーラを 描かない（貯まる 仕組みは そのまま。2回目からは これまでどおり）
  if (rec || rp.x === null || rp.x === undefined) return;
  const ratio = mzEnergyCharge();
  if (ratio <= 0) return;
  const on = mzOn(rp.x, rp.y), X = Math.round(ox + on[0] * T), Y = Math.round(oy + on[1] * T), S = MZ_K * T, R = S * (0.5 + 0.9 * ratio);
  ctx.save();
  ctx.globalAlpha = 0.08 + 0.22 * ratio; ctx.fillStyle = '#ffd84a';
  ctx.beginPath(); ctx.arc(X, Y, R, 0, Math.PI * 2); ctx.fill();
  const n = Math.round(ratio * 8), cols = ['#ffe27a', '#9ccc4f', '#ffffff'];
  ctx.globalAlpha = 0.9;
  for (let i = 0; i < n; i++) {
    const a = now / 600 + i * Math.PI * 2 / n;
    ctx.fillStyle = cols[i % 3];
    ctx.beginPath(); ctx.arc(X + Math.cos(a) * R, Y + Math.sin(a) * R, Math.max(1.5, T * 0.09), 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function mzEnergyStars(ratio) {   // 足あとの 星屑（Walkr）：さんぽエネルギーの 貯まり具合 → { n：星を 描く 足あとの 最大数, a：星の こさの 基準 }。0.25 未満・数でない・有限でない は { n:0, a:0 }
  if (typeof ratio !== 'number' || !Number.isFinite(ratio) || ratio < 0.25) return { n: 0, a: 0 };
  const r = Math.min(1, ratio);
  if (r < 0.5) return { n: 4, a: 0.35 };
  if (r < 0.75) return { n: 8, a: 0.6 };
  return { n: 12, a: 0.9 };
}
function drawMzEnergyStars(ox, oy, T, now) {   // エネルギーが 貯まるほど、最近 歩いた 足あと（新しい 順）に 金の 星屑が きらめく（文字なし）
  if (cubeFirstGoal()) return;   // にしおサイクル135：めいろの はじめての ゴールに 着くまで（最初の 1分）は 星屑を 描かない（貯まる 仕組みは そのまま。2回目からは これまでどおり）
  if (rec) return;
  const w = mzEnergyStars(mzEnergyCharge());
  if (w.n === 0 || !mzTrail.size) return;
  const cells = [...mzTrail.values()].slice(-w.n).reverse(), S = MZ_K * T, R = S * 0.30;
  ctx.save();
  for (let i = 0; i < cells.length; i++) {
    const pn = mzOn((cells[i][0] + 0.5) * MZ_K, (cells[i][1] + 0.5) * MZ_K);
    if (!pn) continue;
    const X = ox + pn[0] * T, Y = oy + pn[1] * T;
    const tw = calmMotion ? 0.8 : Math.max(0.3, Math.min(1, 0.55 + 0.45 * Math.sin(now / 300 + i * 1.7)));
    ctx.fillStyle = 'rgba(255, 210, 90, ' + (w.a * tw) + ')';
    ctx.beginPath();
    ctx.moveTo(X, Y - R); ctx.lineTo(X + R * 0.28, Y - R * 0.28); ctx.lineTo(X + R, Y); ctx.lineTo(X + R * 0.28, Y + R * 0.28);
    ctx.lineTo(X, Y + R); ctx.lineTo(X - R * 0.28, Y + R * 0.28); ctx.lineTo(X - R, Y); ctx.lineTo(X - R * 0.28, Y - R * 0.28);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
function drawMzEnergyBar(w, dpr, now) {   // 迷路の 間 いつも 出す 大きな 横長ゲージ（追跡札の 下）。満タン直後 約1.2秒は 全体が 金色に 脈打つ
  if (cubeFirstGoal()) return;   // にしおサイクル135：めいろの はじめての ゴールに 着くまで（最初の 1分）は ゲージを 描かない（貯まる 仕組みは そのまま。2回目からは これまでどおり）
  if (mzEnergy.lastCx < 0 || mapCovered(true) || mzBanner.t0) return;
  const S = Math.round(MZ_CLOCK_PX * dpr), gap = Math.round(S * 0.35);
  let y0 = mzViewShelfY(w, dpr, now);
  if (mzView.panoAt && now - mzView.panoAt < MZ_VIEW.panoMs) y0 += Math.round(S * 1.6) + gap * 2;
  const bw = Math.min(w - gap * 2, Math.round(S * 4)), bh = Math.round(S * 1.5), x0 = Math.round(w - gap - bw);
  ctx.fillStyle = 'rgba(30,40,30,.65)'; ctx.fillRect(x0, y0, bw, bh);
  const bx = x0 + gap, by = y0 + Math.round(bh * 0.35), bbw = bw - gap * 2, bbh = Math.round(bh * 0.3);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(bx, by, bbw, bbh);
  const fill = Math.round(bbw * Math.min(1, mzEnergy.steps / MZ_ENERGY.need));
  if (fill > 0) {
    ctx.fillStyle = '#9fcf4a'; ctx.fillRect(bx, by, fill, bbh);
  }
}
// たいまつ（Legend of Grimrock の 明かりの 輪）：迷路の 通路に たいまつが 1本 立ち、ころがって 着くと かおりちゃんが 持って、その 迷路の 間ずっと フォグの 視界が +3マス ひろがる。+10pt。
// Eastshade（制限時間も 失敗も なく、景色を 自分の ペースで 眺め続けられる）の 物差し：明かりは 時間で 消えない。残りは 札の 秒数では なく、持っている 炎そのもので わかる（炎は いつも 穏やかな 大きさ）。
// 持っている 間は 次の 1本は 出ない（1つの 迷路で 持てる 明かりは 1つ）。ズーム1（フォグなし）でも 取得・ポイント・炎は 同じ。敵・ゴーストは 出さない。操作も 止めない（炎は 表示だけ）。
// 位置と 持っているかは この 画面の 間だけ（セーブは 増やさない。ポイントと 取得回数だけ game.js の mzTorch が 保存）。柄と 縦長の 炎で、みかん・ゴールの 金の わとは 形で 見分ける
const MZ_TORCH = { sight: 3, pts: 10, min: 6, reach: 18 };   // 視界の ふえる マス数・ポイント・スタートからの 歩数の 下限・さがす はんい（歩数）
const mzTorch = { cx: -1, cy: -1, sx: -1, sy: -1, last: null, next: 0, held: false, got: 0 };   // cx cy：立っている マス・sx sy：スタートの マス・held：持っている（迷路が 終わるまで）・got：この 画面で 取った 本数
function mzTorchReset() { Object.assign(mzTorch, { cx: -1, cy: -1, sx: -1, sy: -1, last: null, next: 0, held: false, got: 0 }); }
function mzTorchLit() { return mzTorch.held ? 1 : 0; }   // たいまつ 所持中 1（明かりの 描き分け用。読むだけ）
function mzTorchBonus() { return mzTorch.held ? MZ_TORCH.sight : 0; }   // フォグの 視界に 足す マス数
function mzTorchPick() {   // くだものと 同じ 条件（mzFruitOk）で、ほかの ボーナスの マス・お米の すぐ 近く・さっき 取った 所は よける
  const sx = mzTorch.sx, sy = mzTorch.sy, rx = Math.floor(rp.x / MZ_K), ry = Math.floor(rp.y / MZ_K);
  if (sx < 0) return null;
  const seen = new Map([[sx + ',' + sy, 0]]), q = [[sx, sy]], cand = [], ls = mzTorch.last;
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h], d = seen.get(x + ',' + y);
    if (d >= MZ_TORCH.min && Math.abs(x - sx) + Math.abs(y - sy) >= MZ_TORCH.min - 1 && Math.abs(x - rx) + Math.abs(y - ry) >= 3 && !(ls && ls[0] === x && ls[1] === y) && !(x === mzFruit.cx && y === mzFruit.cy) && !(x === mzPiece.cx && y === mzPiece.cy) && !(x === mzView.cx && y === mzView.cy) && !(x === mzCache.cx && y === mzCache.cy) && !(x === mzQuest.cx && y === mzQuest.cy) && !(x === mzDino.cx && y === mzDino.cy) && mzFruitOk(x, y)) cand.push([x, y]);
    if (d >= MZ_TORCH.reach) continue;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      seen.set(k, d + 1); q.push([nx, ny]);
    }
  }
  return cand.length ? cand[Math.floor(Math.random() * cand.length)] : null;
}
function mzTorchTick(now) {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K);
  if (mzTorch.sx < 0) { mzTorch.sx = a; mzTorch.sy = b; }   // 迷路の スタート（ゴールが きまった ときの お米の マス）
  if (mzTorch.cx < 0) {   // まだ 立っていない：地図が 読めるまで 0.5秒ごとに さがす（持っている 間は 次の 1本は 出ない）
    if (mzTorch.held || now < mzTorch.next) return;
    mzTorch.next = now + 500;
    if (cubeFirstGoal()) return;   // にしおサイクル133：めいろの はじめての ゴールに 着くまで（最初の 1分）は たいまつを 湧かせない（集める 仕組みは そのまま。2回目からは これまでどおり）
    const c = mzTorchPick();
    if (c) { mzTorch.cx = c[0]; mzTorch.cy = c[1]; dirty = true; }
    return;
  }
  if (a !== mzTorch.cx || b !== mzTorch.cy) return;
  const r = G.mzTorch && G.mzTorch();
  if (!r) return;
  mzTorch.got++; mzTorch.last = [a, b]; mzTorch.cx = mzTorch.cy = -1; mzTorch.next = now; mzTorch.held = true;
  grainSound(); roll.happyT = 1.2; dirty = true;
  floatText(`🔥 たいまつ ゲット！ +${r.pts}pt（ひろく 見えるよ）`);
  const cols = ['#ff8c1a', '#ffd84a', '#fff3b0'];
  for (let i = 0; i < 14; i++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[i % 3], life: 0.6 + Math.random() * 0.4 }); }
}
function mzTorchState() {   // テスト用：立っている マス・スタート・持っているか・取った 本数・足される 視界
  const now = performance.now();
  return { at: mzTorch.cx < 0 ? null : [mzTorch.cx, mzTorch.cy], start: mzTorch.sx < 0 ? null : [mzTorch.sx, mzTorch.sy], held: mzTorch.held, got: mzTorch.got, bonus: mzTorchBonus() };
}
function mzTorchFlameScale() { return mzTorch.held ? 1 : 0; }   // 炎の 大きさ：持っていれば いつも 一定（1）。残り時間では 縮まない
function mzFlamePath(X, Y, h, w, sway) {   // 縦長の 炎（しずく形）の 輪郭。Y：根もと
  ctx.beginPath(); ctx.moveTo(X - w, Y); ctx.quadraticCurveTo(X - w * 1.1, Y - h * 0.55, X + sway, Y - h); ctx.quadraticCurveTo(X + w * 1.1, Y - h * 0.55, X + w, Y); ctx.closePath();
}
function drawMzTorch(ox, oy, T, now) {   // 立っている たいまつ：木の柄 ＋ 縦長の オレンジの 炎 ＋ 暖色の 脈打つ 輪。もやの 前に 描く（視界の 外では もやに 覆われる）
  if (mzTorch.cx < 0) return;
  const r = Math.max(5, T * 0.5), q = Math.max(1, Math.round(T / 8)), on = mzOn((mzTorch.cx + 0.5) * MZ_K, (mzTorch.cy + 0.5) * MZ_K), X = ox + on[0] * T, Y = oy + on[1] * T, flick = Math.sin(now / 90) + Math.sin(now / 53);
  const g = ctx.createRadialGradient(X, Y - r * 0.4, 0, X, Y - r * 0.4, r * (2 + 0.2 * Math.sin(now / 260)));   // 暖色の 脈打つ 輪
  g.addColorStop(0, 'rgba(255,170,60,.5)'); g.addColorStop(1, 'rgba(255,170,60,0)');
  ctx.fillStyle = g; ctx.fillRect(X - r * 2.3, Y - r * 2.7, r * 4.6, r * 4.6);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(Math.round(X - r * 0.5), Math.round(Y + r * 0.85), Math.round(r), q * 2);   // かげ
  ctx.fillStyle = '#4a2a0c'; ctx.fillRect(Math.round(X - q * 1.5 - q), Math.round(Y - r * 0.2 - q), q * 5, Math.round(r * 1.1) + q * 2);   // 柄（ふち）
  ctx.fillStyle = '#8a5a2b'; ctx.fillRect(Math.round(X - q * 1.5), Math.round(Y - r * 0.2), q * 3, Math.round(r * 1.1));   // 柄
  ctx.fillStyle = '#3a3a3a'; ctx.fillRect(Math.round(X - q * 2.5), Math.round(Y - r * 0.3), q * 5, q * 2);   // 鉄の わっか
  ctx.fillStyle = '#e8590c'; mzFlamePath(X, Y - r * 0.2, r * (1.25 + 0.08 * flick), r * 0.5, flick * q * 0.4); ctx.fill();
  ctx.fillStyle = '#ffb02e'; mzFlamePath(X, Y - r * 0.2, r * (0.9 + 0.06 * flick), r * 0.32, flick * q * 0.3); ctx.fill();
  ctx.fillStyle = '#fff3b0'; mzFlamePath(X, Y - r * 0.2, r * 0.5, r * 0.16, 0); ctx.fill();
}
function drawMzTorchFlame(ox, oy, T, now) {   // 持っている 間：かおりちゃんの 横に 小さな 炎。もやの あとに 描く（いつも 見える）
  if (!mzTorch.held || rp.x === null) return;
  const on = mzOn(rp.x, rp.y), r = Math.max(5, T * 0.5), q = Math.max(1, Math.round(T / 8)), X = Math.round(ox + on[0] * T + r * 1.15), Y = Math.round(oy + on[1] * T + r * 0.35), flick = Math.sin(now / 80) + Math.sin(now / 47);
  ctx.fillStyle = '#8a5a2b'; ctx.fillRect(X - q, Y - q, q * 2, Math.round(r * 0.7));   // 小さな 柄
  const hk = mzTorchFlameScale(), wk = hk;   // 炎は いつも 一定の 穏やかな 大きさ
  ctx.fillStyle = '#e8590c'; mzFlamePath(X, Y - q, r * (0.85 + 0.06 * flick) * hk, r * 0.34 * wk, flick * q * 0.3); ctx.fill();
  ctx.fillStyle = '#ffd84a'; mzFlamePath(X, Y - q, r * 0.5 * hk, r * 0.18 * wk, 0); ctx.fill();
}
// おとも旅団（ルフランの地下迷宮と魔女ノ旅団：人形兵を 旅団に 編成）：迷路の 通路に 小さな「おとも米」が 1つずつ 出て、取るたびに かおりちゃんの まわり（後ろ・左右）に 集まって 一緒に 進む。
// 1迷路で 3つまで（1つ +5pt）。3つ そろうと 旅団 完成（+15pt）。取ると 別の 通路へ 湧き直し、3つ そろったら その迷路では もう 出さない。ズーム1（フォグなし）でも 同じ。敵・ゴーストは 出さない。操作も 止めない（札と おともは 表示だけ）。
// 位置と 集めた 数は この 画面の 間だけ（セーブは 増やさない。ポイントと 完成回数だけ game.js の mzBrigade が 保存）。うすいピンクの 輪で、みかん・たいまつ・ゴールの 金の わとは 色で 見分ける
const MZ_BRIGADE = { n: 3, pts: 5, bonus: 15, min: 6, reach: 18, tagMs: 6000 };   // 1迷路で 出る 数・1つの ポイント・完成の ボーナス・スタートからの 歩数の 下限・さがす はんい（歩数）・完成札を 出す 長さ
const mzBrigade = { cx: -1, cy: -1, sx: -1, sy: -1, last: null, next: 0, count: 0, doneAt: 0, hist: [] };   // cx cy：立っている マス・sx sy：スタートの マス・count：集めた おとも・doneAt：完成した 時刻
function mzBrigadeReset() { Object.assign(mzBrigade, { cx: -1, cy: -1, sx: -1, sy: -1, last: null, next: 0, count: 0, doneAt: 0, hist: [] }); }
function mzBrigadePick() {   // くだものと 同じ 条件（mzFruitOk。ほかの ボーナスの マスも そこで よける）で、お米の すぐ 近く・さっき 取った 所は よける
  const sx = mzBrigade.sx, sy = mzBrigade.sy, rx = Math.floor(rp.x / MZ_K), ry = Math.floor(rp.y / MZ_K);
  if (sx < 0) return null;
  const seen = new Map([[sx + ',' + sy, 0]]), q = [[sx, sy]], cand = [], ls = mzBrigade.last;
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h], d = seen.get(x + ',' + y);
    if (d >= MZ_BRIGADE.min && Math.abs(x - sx) + Math.abs(y - sy) >= MZ_BRIGADE.min - 1 && Math.abs(x - rx) + Math.abs(y - ry) >= 3 && !(ls && ls[0] === x && ls[1] === y) && !(x === mzTorch.cx && y === mzTorch.cy) && !(x === mzFruit.cx && y === mzFruit.cy) && !(x === mzPiece.cx && y === mzPiece.cy) && !(x === mzView.cx && y === mzView.cy) && !(x === mzCache.cx && y === mzCache.cy) && !(x === mzQuest.cx && y === mzQuest.cy) && !(x === mzDino.cx && y === mzDino.cy) && mzFruitOk(x, y)) cand.push([x, y]);
    if (d >= MZ_BRIGADE.reach) continue;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      seen.set(k, d + 1); q.push([nx, ny]);
    }
  }
  return cand.length ? cand[Math.floor(Math.random() * cand.length)] : null;
}
function mzBrigadeTick(now) {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K);
  if (mzBrigade.sx < 0) { mzBrigade.sx = a; mzBrigade.sy = b; }   // 迷路の スタート（ゴールが きまった ときの お米の マス）
  const h0 = mzBrigade.hist[0]; if (!h0 || h0[0] !== a || h0[1] !== b) { mzBrigade.hist.unshift([a, b]); if (mzBrigade.hist.length > 6) mzBrigade.hist.length = 6; }   // 通った マスの 履歴（おともの 数に 関係なく 育てる。隊列の 位置に つかう）
  if (mzBrigade.doneAt && now - mzBrigade.doneAt < MZ_BRIGADE.tagMs + 500) dirty = true;   // 完成札を 時間で 消す
  if (mzBrigade.count >= MZ_BRIGADE.n) return;   // 3つ そろったら もう 出さない
  if (mzBrigade.cx < 0) {   // まだ 立っていない：地図が 読めるまで 0.5秒ごとに さがす
    if (now < mzBrigade.next) return;
    mzBrigade.next = now + 500;
    if (cubeFirstGoal()) return;   // にしおサイクル133：めいろの はじめての ゴールに 着くまで（最初の 1分）は おともを 湧かせない（集める 仕組みは そのまま。2回目からは これまでどおり）
    const c = mzBrigadePick();
    if (c) { mzBrigade.cx = c[0]; mzBrigade.cy = c[1]; dirty = true; }
    return;
  }
  if (a !== mzBrigade.cx || b !== mzBrigade.cy) return;
  const fin = mzBrigade.count + 1 >= MZ_BRIGADE.n, r = G.mzBrigade && G.mzBrigade(fin);
  if (!r) return;
  mzBrigade.count++; mzBrigade.last = [a, b]; mzBrigade.cx = mzBrigade.cy = -1; mzBrigade.next = now;
  if (fin) mzBrigade.doneAt = now;
  grainSound(); roll.happyT = 1.2; dirty = true;
  floatText(fin ? `🎉 おとも旅団 完成！ +${r.pts}pt` : `おともが ふえた！ +${r.pts}pt（あと ${MZ_BRIGADE.n - mzBrigade.count}こ）`);
  const cols = ['#ff9ec0', '#ffd6e4', '#ffffff'];
  for (let i = 0; i < (fin ? 24 : 12); i++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[i % 3], life: 0.6 + Math.random() * 0.4 }); }
}
function mzBrigadeState() {   // テスト用：立っている マス・スタート・集めた 数・完成したか
  const now = performance.now();
  return { at: mzBrigade.cx < 0 ? null : [mzBrigade.cx, mzBrigade.cy], start: mzBrigade.sx < 0 ? null : [mzBrigade.sx, mzBrigade.sy], count: mzBrigade.count, done: mzBrigade.count >= MZ_BRIGADE.n, tag: !!mzBrigade.doneAt && now - mzBrigade.doneAt < MZ_BRIGADE.tagMs, trail: mzBrigade.hist.map(c => c.slice()) };
}
function mzMateRice(X, Y, r, q) {   // 小さな お米 ひとつぶ：白い まるに うすいピンクの ふち ＋ ほっぺ
  ctx.fillStyle = '#ff9ec0'; ctx.fillRect(X - r - q, Y - r * 0.7 - q, (r + q) * 2, Math.round(r * 1.4) + q * 2);
  ctx.fillRect(X - r * 0.6 - q, Y - r - q, Math.round(r * 1.2) + q * 2, Math.round(r * 2) + q * 2);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(X - r, Y - r * 0.7, r * 2, Math.round(r * 1.4));
  ctx.fillRect(X - r * 0.6, Y - r, Math.round(r * 1.2), Math.round(r * 2));
  ctx.fillStyle = '#5a3a2a'; ctx.fillRect(Math.round(X - r * 0.45), Math.round(Y - r * 0.2), q, q); ctx.fillRect(Math.round(X + r * 0.45 - q), Math.round(Y - r * 0.2), q, q);   // 目
  ctx.fillStyle = '#ff9ec0'; ctx.fillRect(Math.round(X - r * 0.7), Math.round(Y + r * 0.15), q, q); ctx.fillRect(Math.round(X + r * 0.7 - q), Math.round(Y + r * 0.15), q, q);   // ほっぺ
}
function drawMzBrigade(ox, oy, T, now) {   // 立っている おとも米：小さな 白いお米 ＋ うすいピンクの 脈打つ 輪。もやの 前に 描く（視界の 外では もやに 覆われる）
  if (mzBrigade.cx < 0) return;
  const r = Math.max(3, Math.round(T * 0.25)), q = Math.max(1, Math.round(T / 10)), on = mzOn((mzBrigade.cx + 0.5) * MZ_K, (mzBrigade.cy + 0.5) * MZ_K), X = Math.round(ox + on[0] * T), Y = Math.round(oy + on[1] * T + Math.sin(now / 300) * q);
  const R = Math.max(5, T * 0.5) * (1.9 + 0.2 * Math.sin(now / 260)), g = ctx.createRadialGradient(X, Y, 0, X, Y, R);   // 脈打つ 輪
  g.addColorStop(0, 'rgba(255,158,192,.55)'); g.addColorStop(1, 'rgba(255,158,192,0)');
  ctx.fillStyle = g; ctx.fillRect(X - R, Y - R, R * 2, R * 2);
  ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(X - r, Math.round(Y + r * 1.1), r * 2, q);   // かげ
  mzMateRice(X, Y, r, q);
}
function drawMzBrigadeMates(ox, oy, T, now) {   // 集めた おとも：かおりちゃんの 通った 道を 1マスずつ おくれて 行列で ついてくる。もやの あとに 描く（いつも 見える）
  if (!mzBrigade.count || rp.x === null) return;
  const on = mzOn(rp.x, rp.y), u = Math.max(5, T * 0.5), r = Math.max(3, Math.round(u * 0.42)), q = Math.max(1, Math.round(T / 10));
  const slots = [[-1.35, 0.55], [0, 1.45], [1.0, 1.3]];   // 歩き はじめで 履歴が 足りない とき：左・後ろ・右うしろ（たいまつの 炎は 右よこ：すこし はなす）
  for (let i = 0; i < Math.min(mzBrigade.count, slots.length); i++) {
    const bob = calmMotion ? 0 : Math.sin(now / 320 + i * 2.1) * q, c = mzBrigade.hist[i + 1];
    if (c) {
      const m = mzOn((c[0] + 0.5) * MZ_K, (c[1] + 0.5) * MZ_K);
      mzMateRice(Math.round(ox + m[0] * T), Math.round(oy + m[1] * T + bob), r, q);
    } else mzMateRice(Math.round(ox + on[0] * T + slots[i][0] * u), Math.round(oy + on[1] * T + slots[i][1] * u + bob), r, q);
  }
}
function drawMzBrigadeTag(w, dpr, now) {   // 旅団札（迷路の 間だけ）。完成の あと 約6秒は 金色
  const done = mzBrigade.doneAt && now - mzBrigade.doneAt < MZ_BRIGADE.tagMs;
  if (!done && (mzBrigade.count >= MZ_BRIGADE.n || (!mzBrigade.count && mzBrigade.cx < 0))) return;
  if (mapCovered(true) || mzBanner.t0) return;
  const S = Math.round(MZ_CLOCK_PX * dpr), gap = Math.round(S * 0.35);
  let y0 = mzViewShelfY(w, dpr, now);
  if (mzView.panoAt && now - mzView.panoAt < MZ_VIEW.panoMs) y0 += Math.round(S * 1.6) + gap * 2;
  if (mzCache.cx >= 0 && mzCache.sx >= 0) y0 += Math.round(S * 1.4) + gap;
  if (mzQuest.sx >= 0 && (mzQuest.got < QUEST_TOOLS.length || (mzQuest.doneAt && now - mzQuest.doneAt < 6000))) y0 += Math.round(S * 1.4) + gap;
  if (mzDino.sx >= 0 && (mzDino.found ? now - mzDino.foundAt < 6000 : mzDino.cx >= 0)) y0 += Math.round(S * 1.4) + gap;
  if (mzEnergy.lastCx >= 0) y0 += Math.round(S * 1.7) + gap;   // エネルギーゲージの 下
  const t = done ? '🎉 おとも旅団 完成！ かおりちゃんと おとも米たち！' : `🎒 おとも旅団 ${mzBrigade.count}/${MZ_BRIGADE.n}　おとも米 ${Array.from({ length: MZ_BRIGADE.n }, (_, i) => (i < mzBrigade.count ? '✓' : '◯')).join('')}`;
  ctx.font = `${Math.round(13 * dpr)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  let bw = Math.round(ctx.measureText(t).width) + gap * 4;
  if (bw > w - gap * 2) {   // 狭い画面では文字を小さくして札を画面内に収める
    const fs = Math.max(8, Math.floor(13 * dpr * (w - gap * 2) / bw));
    ctx.font = `${fs}px sans-serif`; bw = Math.round(ctx.measureText(t).width) + gap * 4;
  }
  const bh = Math.round(S * 1.4);
  ctx.fillStyle = done ? 'rgba(120,90,0,.8)' : 'rgba(110,40,70,.75)'; ctx.fillRect(Math.round(w / 2 - bw / 2), y0, bw, bh);
  ctx.fillStyle = done ? '#ffe680' : '#ffd6e4'; ctx.fillText(t, w / 2, y0 + bh / 2);
}
// 迷路の 浄化マス（Mary Skelter: Nightmares の 穢れ：床の けがれを 踏んで きれいにする）：迷路の 通路に 紫の「けがれマス」が 8つ ほど 出て、かおりちゃんが 踏むと 金の 花に かわる。
// 進み具合は 札（💜 浄化 ○/8）で いつも 見える。ぜんぶ 浄化すると 完成ボーナス。浄化した マスは その迷路の 間 ずっと 金色に 残る（足あとの 色づけとは 別の 絵）。敵・ゴーストは 出さない。操作も 止めない（表示だけ）。
// 1マス +5pt・完成 +20pt（game.js の mzPurify が 保存）。位置と 浄化の 数は この 画面の 間だけ（セーブは 増やさない）。ほかの ボーナスの マスは mzFruitOk で よけ合う
const MZ_PURIFY = { n: 8, pts: 5, bonus: 20, min: 6, reach: 40, tagMs: 6000 };   // 出す 数・1マスの ポイント・完成の ボーナス・スタートからの 歩数の 下限・さがす はんい（歩数）・完成札を 出す 長さ
const mzPurify = { cells: [], done: [], sx: -1, sy: -1, count: 0, next: 0, doneAt: 0 };   // cells：[cx, cy] の 列・done：浄化した かの 列（同じ 順）・count：浄化した 数・doneAt：完成した 時刻
function mzPurifyReset() { Object.assign(mzPurify, { cells: [], done: [], sx: -1, sy: -1, count: 0, next: 0, doneAt: 0 }); }
function mzPurifyPick() {   // スタートから 通路を たどって 6歩以上 はなれた 所から n マス（ゴール・ほかの ボーナスの マスは mzFruitOk と 下の 行で よける。お米の すぐ 近くも のぞく）
  const sx = mzPurify.sx, sy = mzPurify.sy, rx = Math.floor(rp.x / MZ_K), ry = Math.floor(rp.y / MZ_K);
  if (sx < 0) return [];
  const seen = new Map([[sx + ',' + sy, 0]]), q = [[sx, sy]], cand = [];
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h], d = seen.get(x + ',' + y);
    if (d >= MZ_PURIFY.min && Math.abs(x - rx) + Math.abs(y - ry) >= 2 && !(x === mzFruit.cx && y === mzFruit.cy) && mzFruitOk(x, y)) cand.push([x, y]);
    if (d >= MZ_PURIFY.reach) continue;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      seen.set(k, d + 1); q.push([nx, ny]);
    }
  }
  const out = [];
  while (cand.length && out.length < MZ_PURIFY.n) out.push(cand.splice(Math.floor(Math.random() * cand.length), 1)[0]);
  return out;
}
function mzPurifyTick(now) {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K);
  if (mzPurify.sx < 0) { mzPurify.sx = a; mzPurify.sy = b; }   // 迷路の スタート（ゴールが きまった ときの お米の マス）
  if (mzPurify.doneAt && now - mzPurify.doneAt < MZ_PURIFY.tagMs + 500) dirty = true;   // 完成札を 時間で 消す
  if (!mzPurify.cells.length) {   // まだ 出ていない：地図が 読めるまで 0.5秒ごとに さがす（小さい 迷路は 候補の 数まで。0 なら 出さない）
    if (now < mzPurify.next) return;
    mzPurify.next = now + 500;
    if (cubeFirstGoal()) return;   // にしおサイクル133：めいろの はじめての ゴールに 着くまで（最初の 1分）は 浄化マスを 湧かせない（集める 仕組みは そのまま。2回目からは これまでどおり）
    const c = mzPurifyPick();
    if (c.length) { mzPurify.cells = c; mzPurify.done = c.map(() => false); dirty = true; }
    return;
  }
  const i = mzPurify.cells.findIndex((c, j) => !mzPurify.done[j] && c[0] === a && c[1] === b);
  if (i < 0) return;
  const total = mzPurify.cells.length, fin = mzPurify.count + 1 >= total, r = G.mzPurify && G.mzPurify(fin);
  if (!r) return;
  mzPurify.done[i] = true; mzPurify.count++;
  if (fin) mzPurify.doneAt = now;
  grainSound(); roll.happyT = 1.2; dirty = true;
  floatText(fin ? `🎉 ぜんぶ浄化！ +${r.pts}pt` : `✨ 浄化した！ +${r.pts}pt（あと ${total - mzPurify.count}こ）`);
  const cols = ['#ffd24a', '#fff2a8', '#ffffff'];
  for (let k = 0; k < (fin ? 28 : 12); k++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[k % 3], life: 0.6 + Math.random() * 0.4 }); }
}
function mzPurifyState() {   // テスト用：浄化マスの 位置・浄化した 数・総数・完成したか・スタート
  const now = performance.now(), n = mzPurify.cells.length;
  return { cells: mzPurify.cells.map((c, i) => [c[0], c[1], mzPurify.done[i]]), count: mzPurify.count, total: n, done: n > 0 && mzPurify.count >= n, start: mzPurify.sx < 0 ? null : [mzPurify.sx, mzPurify.sy], tag: !!mzPurify.doneAt && now - mzPurify.doneAt < MZ_PURIFY.tagMs };
}
function drawMzPurify(ox, oy, T, now) {   // 浄化前：濃い紫の まるい 染み＋小さな 渦。浄化後：金の 花びら＋きらきら。もやの 前に 描く（視界の 外では もやに 覆われる）。四角だけで 描く
  if (!mzPurify.cells.length) return;
  const cw = ctx.canvas.width, ch = ctx.canvas.height, q = Math.max(1, Math.round(T / 10)), u = Math.max(4, Math.round(T * 0.4));
  for (let i = 0; i < mzPurify.cells.length; i++) {
    const on = mzOn((mzPurify.cells[i][0] + 0.5) * MZ_K, (mzPurify.cells[i][1] + 0.5) * MZ_K), X = Math.round(ox + on[0] * T), Y = Math.round(oy + on[1] * T);
    if (X < -T || Y < -T || X > cw + T || Y > ch + T) continue;
    if (!mzPurify.done[i]) {
      ctx.fillStyle = '#3a1a5c'; ctx.fillRect(X - u, Y - Math.round(u * 0.6), u * 2, Math.round(u * 1.2)); ctx.fillRect(X - Math.round(u * 0.6), Y - u, Math.round(u * 1.2), u * 2);   // 染み
      ctx.fillStyle = '#6a3a9c'; ctx.fillRect(X - Math.round(u * 0.7), Y - Math.round(u * 0.4), Math.round(u * 1.4), Math.round(u * 0.8)); ctx.fillRect(X - Math.round(u * 0.4), Y - Math.round(u * 0.7), Math.round(u * 0.8), Math.round(u * 1.4));
      const sw = calmMotion ? 0 : Math.floor(now / 260 + i) % 4, sp = [[0, -1], [1, 0], [0, 1], [-1, 0]];   // 渦：ゆっくり まわる 4つぶ
      ctx.fillStyle = '#c9a0ff';
      for (let k = 0; k < 4; k++) { const d = sp[(k + sw) % 4], r = (k + 1) * 0.22 * u; ctx.fillRect(Math.round(X + d[0] * r - q / 2), Math.round(Y + d[1] * r - q / 2), q, q); }
    } else {
      ctx.fillStyle = '#ffd24a';
      for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) ctx.fillRect(Math.round(X + dx * u * 0.55 - u * 0.3), Math.round(Y + dy * u * 0.55 - u * 0.3), Math.round(u * 0.6), Math.round(u * 0.6));   // 花びら
      ctx.fillStyle = '#fff2a8'; ctx.fillRect(Math.round(X - u * 0.25), Math.round(Y - u * 0.25), Math.round(u * 0.5), Math.round(u * 0.5));
      if (calmMotion || Math.floor(now / 400 + i) % 3) {   // きらきら
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(X + u, Y - u, q, q); ctx.fillRect(X - u - q, Y + Math.round(u * 0.6), q, q);
      }
    }
  }
}
function drawMzPurifyPetals(ox, oy, T, now) {   // 浄化の 進み具合：浄化した 数だけ 金の 花びらが かおりちゃんの 体の 周りの 輪に 1枚ずつ 増え、ぜんぶで 輪が 閉じる。見た目だけ（文字なし）。もやの あとに 描く
  const total = mzPurify.cells.length, n = Math.min(mzPurify.count, total);
  if (mzPurify.count <= 0 || rp.x === null || !total) return;
  const on = mzOn(rp.x, rp.y), R = T * 0.8, s = Math.max(2, Math.round(T * 0.32)), s2 = Math.max(1, Math.round(T * 0.16));
  const bob = calmMotion ? 0 : Math.sin(now / 380) * Math.max(1, Math.round(T / 10)) * 0.5;   // 輪ぜんたいで 同じ 揺れ（花びら同士の 間かくが 変わらない）
  const cx = ox + on[0] * T, cy = oy + on[1] * T + bob;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + i * (Math.PI * 2 / total), X = Math.round(cx + Math.cos(a) * R), Y = Math.round(cy + Math.sin(a) * R);
    ctx.fillStyle = '#ffd24a'; ctx.fillRect(X - Math.round(s / 2), Y - Math.round(s / 2), s, s);
    ctx.fillStyle = '#fff2a8'; ctx.fillRect(X - Math.round(s2 / 2), Y - Math.round(s2 / 2), s2, s2);
  }
  if (mzPurify.count >= total) {   // ぜんぶ 浄化：外がわに もう1つ 薄い 金の 輪（完成）
    ctx.strokeStyle = 'rgba(255,210,74,0.45)'; ctx.lineWidth = Math.max(1.5, T * 0.07);
    ctx.beginPath(); ctx.arc(cx, cy, R + s, 0, Math.PI * 2); ctx.stroke();
  }
}
function drawMzPurifyTag(w, dpr, now) {   // 進み具合の 札（浄化マスの ある 迷路だけ。旅団札の 下）。完成の あと 約6秒は 金色
  const n = mzPurify.cells.length;
  if (!n || mapCovered(true) || mzBanner.t0) return;
  const done = mzPurify.count >= n;
  if (done && !(mzPurify.doneAt && now - mzPurify.doneAt < MZ_PURIFY.tagMs)) return;
  const S = Math.round(MZ_CLOCK_PX * dpr), gap = Math.round(S * 0.35);
  let y0 = mzViewShelfY(w, dpr, now);
  if (mzView.panoAt && now - mzView.panoAt < MZ_VIEW.panoMs) y0 += Math.round(S * 1.6) + gap * 2;
  if (mzCache.cx >= 0 && mzCache.sx >= 0) y0 += Math.round(S * 1.4) + gap;
  if (mzQuest.sx >= 0 && (mzQuest.got < QUEST_TOOLS.length || (mzQuest.doneAt && now - mzQuest.doneAt < 6000))) y0 += Math.round(S * 1.4) + gap;
  if (mzDino.sx >= 0 && (mzDino.found ? now - mzDino.foundAt < 6000 : mzDino.cx >= 0)) y0 += Math.round(S * 1.4) + gap;
  if (mzEnergy.lastCx >= 0) y0 += Math.round(S * 1.7) + gap;
  if ((mzBrigade.doneAt && now - mzBrigade.doneAt < MZ_BRIGADE.tagMs) || !(mzBrigade.count >= MZ_BRIGADE.n || (!mzBrigade.count && mzBrigade.cx < 0))) y0 += Math.round(S * 1.4) + gap;   // 旅団札の 下
  const t = done ? '🎉 ぜんぶ浄化！ 金の 花が さいた' : `💜 浄化 ${mzPurify.count}/${n}`;
  ctx.font = `${Math.round(13 * dpr)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  let bw = Math.round(ctx.measureText(t).width) + gap * 4;
  if (bw > w - gap * 2) {
    const fs = Math.max(8, Math.floor(13 * dpr * (w - gap * 2) / bw));
    ctx.font = `${fs}px sans-serif`; bw = Math.round(ctx.measureText(t).width) + gap * 4;
  }
  const bh = Math.round(S * 1.4);
  ctx.fillStyle = done ? 'rgba(120,90,0,.8)' : 'rgba(60,30,100,.75)'; ctx.fillRect(Math.round(w / 2 - bw / 2), y0, bw, bh);
  ctx.fillStyle = done ? '#ffe680' : '#e6d0ff'; ctx.fillText(t, w / 2, y0 + bh / 2);
}
// 迷路の 救助クエスト（ポケモン不思議のダンジョン 救助隊DX の 救助依頼）：迷路の 遠くに「迷子のお米」が 1体だけ 現れ、青い 脈打つ 輪と「🆘 たすけて！」で 見える。
// 着くと 合流（+5pt）して、かおりちゃんの 後ろに ついてくる。その まま 本物の ゴールに 着くと 救助完了 +30pt と 金色の 札。ゴールの 前に 迷路を 出ても ペナルティなし（未完了で 終わるだけ）。敵は 出さない。操作も 止めない（表示だけ）。
// 位置・合流は この 画面の 間だけ（セーブは 増やさない。ポイントと 救助回数だけ game.js の mzRescueJoin・mzRescue が 保存）。ほかの ボーナスの マスは mzFruitOk で よけ合う
const MZ_RESCUE = { join: 5, pts: 30, min: 10, reach: 18, tagMs: 6000 };   // 合流の ポイント・完了の ポイント・スタートからの 歩数の 下限・さがす はんい（歩数）・完了札を 出す 長さ
const mzRescue = { cx: -1, cy: -1, sx: -1, sy: -1, spawned: false, joined: false, paid: false, next: 0, doneAt: 0, hist: [], dist: -1, dkey: '' };   // cx cy：迷子の お米の マス・hist：直近の 通った マス（新しい 順）・doneAt：救助完了の 時刻
function mzRescueReset() { Object.assign(mzRescue, { cx: -1, cy: -1, sx: -1, sy: -1, spawned: false, joined: false, paid: false, next: 0, doneAt: 0, hist: [], dist: -1, dkey: '' }); }
function mzRescueLive() { return mzRescue.joined && !mzRescue.paid; }   // 合流していて まだ 払っていない（救助完了の チャンスが ある）
function mzRescuePick() {   // スタートから 通路を たどって 10歩以上 はなれた 所から 1マス（ゴール・ほかの ボーナスの マスは mzFruitOk と 下の 行で よける。お米の すぐ 近くも のぞく）
  const sx = mzRescue.sx, sy = mzRescue.sy, rx = Math.floor(rp.x / MZ_K), ry = Math.floor(rp.y / MZ_K);
  if (sx < 0) return null;
  const seen = new Map([[sx + ',' + sy, 0]]), q = [[sx, sy]], cand = [];
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h], d = seen.get(x + ',' + y);
    if (d >= MZ_RESCUE.min && Math.abs(x - rx) + Math.abs(y - ry) >= 3 && !(x === mzFruit.cx && y === mzFruit.cy) && mzFruitOk(x, y)) cand.push([x, y]);
    if (d >= MZ_RESCUE.reach) continue;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      seen.set(k, d + 1); q.push([nx, ny]);
    }
  }
  return cand.length ? cand[Math.floor(Math.random() * cand.length)] : null;
}
function mzRescueDist(a, b) {   // かおりちゃんの マスから 迷子の お米の マスまで、通路だけを 通った 歩数（通れない・遠すぎる ときは -1）
  if (mzRescue.cx < 0) return -1;
  const seen = new Map([[a + ',' + b, 0]]), q = [[a, b]];
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h], d = seen.get(x + ',' + y);
    if (x === mzRescue.cx && y === mzRescue.cy) return d;
    if (d >= 200) continue;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      seen.set(k, d + 1); q.push([nx, ny]);
    }
  }
  return -1;
}
const rescueFirstGoal = () => { try { return !(Number(lsGet('nsg_mzgoals', '0')) >= 3); } catch (e) { return false; } };   // はじめてのさんぽ（3ゴールまで）の 間か（nsg_mzgoals は mzGoalsDone と 同じ 鍵。読めなければ これまでどおり 出す）
function mzRescueTick(now) {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K);
  if (mzRescue.sx < 0) { mzRescue.sx = a; mzRescue.sy = b; }   // 迷路の スタート（ゴールが きまった ときの お米の マス）
  const h0 = mzRescue.hist[0];
  if (!h0 || h0[0] !== a || h0[1] !== b) { mzRescue.hist.unshift([a, b]); if (mzRescue.hist.length > 4) mzRescue.hist.length = 4; }   // 位置の 履歴（ついてくる お米は 1つ前の マスに 立つ）
  if (mzRescue.doneAt && now - mzRescue.doneAt < MZ_RESCUE.tagMs + 500) dirty = true;   // 完了札を 時間で 消す
  if (mzRescue.joined) return;   // 合流したら もう 湧かない
  if (!mzRescue.spawned) {   // まだ 出ていない：地図が 読めるまで 0.5秒ごとに さがす
    if (now < mzRescue.next) return;
    mzRescue.next = now + 500;
    if (rescueFirstGoal()) return;   // にしおサイクル124：めいろの はじめての ゴールに 着くまで（最初の 1分）は 迷子の お米（「🆘 たすけて！」）を 出さない。2回目からは これまでどおり
    const c = mzRescuePick();
    if (c) { mzRescue.cx = c[0]; mzRescue.cy = c[1]; mzRescue.spawned = true; mzRescue.dkey = ''; dirty = true; }
    return;
  }
  const k = a + ',' + b + '/' + mzRescue.cx + ',' + mzRescue.cy;
  if (k !== mzRescue.dkey) { mzRescue.dkey = k; mzRescue.dist = mzRescueDist(a, b); dirty = true; }   // 札の「あと ○歩」
  if (a !== mzRescue.cx || b !== mzRescue.cy) return;
  const r = G.mzRescueJoin && G.mzRescueJoin();
  if (!r) return;
  mzRescue.joined = true; mzRescue.cx = mzRescue.cy = -1; mzRescue.dist = -1;
  grainSound(); roll.happyT = 1.2; dirty = true;
  floatText(`お米と 合流！ +${r.pts}pt　ゴールまで いっしょに 行こう`);
  const cols = ['#7cc4ff', '#ffffff', '#cfe8ff'];
  for (let i = 0; i < 14; i++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[i % 3], life: 0.6 + Math.random() * 0.4 }); }
}
function mzRescueGoal(id) {   // 迷路の ゴールに 本当に 着いた とき（game.js の mazeGoal から）。合流していて まだ 払っていなければ +30pt と 救助完了の 札（一度だけ。とびこえ（warp）は 払わない）
  if (!mazeOn()) return null;
  const pv = mzRt.prev;
  let ok = false;
  if (mzRt.gid === id) ok = !mzRt.warp && mzRescueLive();
  else if (pv && pv.id === id) ok = !!pv.rescue;
  if (!ok) return null;
  const r = G.mzRescue && G.mzRescue();
  if (!r) return null;
  if (pv && pv.id === id) pv.rescue = false;
  if (mzRt.gid === id) mzRescue.paid = true;
  const now = performance.now();
  mzRescue.doneAt = now;
  grainSound(); roll.happyT = 1.2; dirty = true;
  floatText(`🎉 救助完了！ +${r.pts}pt`);
  const cols = ['#ffd24a', '#fff2a8', '#ffffff'];
  for (let i = 0; i < 24; i++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[i % 3], life: 0.6 + Math.random() * 0.4 }); }
  return r;
}
function mzRescueState() {   // テスト用：迷子の お米の マス・スタート・合流したか・払ったか・歩数・履歴
  const now = performance.now();
  return { at: mzRescue.cx < 0 ? null : [mzRescue.cx, mzRescue.cy], start: mzRescue.sx < 0 ? null : [mzRescue.sx, mzRescue.sy], joined: mzRescue.joined, paid: mzRescue.paid, dist: mzRescue.dist, hist: mzRescue.hist.map(c => c.slice()), tag: !!mzRescue.doneAt && now - mzRescue.doneAt < MZ_RESCUE.tagMs };
}
function drawMzRescue(ox, oy, T, now) {   // 合流前：小さな 白いお米 ＋ 青い 脈打つ 輪 ＋「🆘 たすけて！」の 吹き出し。もやの 前に 描く（視界の 外では もやに 覆われる）
  if (mzRescue.cx < 0 || mzRescue.joined) return;
  const r = Math.max(3, Math.round(T * 0.25)), q = Math.max(1, Math.round(T / 10)), on = mzOn((mzRescue.cx + 0.5) * MZ_K, (mzRescue.cy + 0.5) * MZ_K), X = Math.round(ox + on[0] * T), Y = Math.round(oy + on[1] * T + (calmMotion ? 0 : Math.sin(now / 300) * q));
  const R = Math.max(5, T * 0.5) * (1.9 + (calmMotion ? 0 : 0.25 * Math.sin(now / 240))), g = ctx.createRadialGradient(X, Y, 0, X, Y, R);   // 青い 脈打つ 輪
  g.addColorStop(0, 'rgba(80,160,255,.6)'); g.addColorStop(1, 'rgba(80,160,255,0)');
  ctx.fillStyle = g; ctx.fillRect(X - R, Y - R, R * 2, R * 2);
  ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(X - r, Math.round(Y + r * 1.1), r * 2, q);   // かげ
  mzMateRice(X, Y, r, q);
  const fs = Math.max(9, Math.round(T * 0.4)), t = '🆘 たすけて！';
  ctx.font = `${fs}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const bw = Math.round(ctx.measureText(t).width) + q * 4, bh = Math.round(fs * 1.4), bx = X - Math.round(bw / 2), by = Y - r - bh - q * 3;
  ctx.fillStyle = '#2f6fd0'; ctx.fillRect(bx - q, by - q, bw + q * 2, bh + q * 2);   // 吹き出し
  ctx.fillStyle = '#ffffff'; ctx.fillRect(bx, by, bw, bh);
  ctx.fillStyle = '#2f6fd0'; ctx.fillRect(X - q, by + bh + q, q * 2, q * 2);   // しっぽ
  ctx.fillStyle = '#c0261f'; ctx.fillText(t, X, by + bh / 2);
}
function drawMzRescueMate(ox, oy, T, now) {   // 合流した お米：かおりちゃんの 1マス 後ろ（履歴の 1つ前。なければ 左どなり）に 立つ。もやの あとに 描く（いつも 見える）
  if (!mzRescue.joined || rp.x === null) return;
  const h = mzRescue.hist[1], on = h ? mzOn((h[0] + 0.5) * MZ_K, (h[1] + 0.5) * MZ_K) : mzOn(rp.x - MZ_K, rp.y);
  const u = Math.max(5, T * 0.5), r = Math.max(3, Math.round(u * 0.42)), q = Math.max(1, Math.round(T / 10)), bob = calmMotion ? 0 : Math.sin(now / 320) * q;
  mzMateRice(Math.round(ox + on[0] * T), Math.round(oy + on[1] * T + bob), r, q);
}
function drawMzRescueRing(ox, oy, T, now) {   // 救助中の お米の 見分け：合流した お米に 青い リングと 小さな 旗（救助完了の 札の 間だけ 金色の リング）。文字なし。お米の あとに 描く
  if (rp.x === null) return;
  const going = mzRescue.joined && !mzRescue.paid, done = mzRescue.paid && mzRescue.doneAt && now - mzRescue.doneAt < MZ_RESCUE.tagMs;
  if (!going && !done) return;
  const h = mzRescue.hist[1], on = h ? mzOn((h[0] + 0.5) * MZ_K, (h[1] + 0.5) * MZ_K) : mzOn(rp.x - MZ_K, rp.y);
  const q = Math.max(1, Math.round(T / 10)), bob = calmMotion ? 0 : Math.sin(now / 320) * q;
  const X = Math.round(ox + on[0] * T), Y = Math.round(oy + on[1] * T + bob);
  ctx.save();
  if (going) {
    const a = calmMotion ? 0.8 : 0.65 + 0.25 * Math.sin(now / 240), R = T * 0.55;
    ctx.strokeStyle = `rgba(74,144,226,${a})`; ctx.lineWidth = Math.max(1.5, T * 0.07);
    ctx.beginPath(); ctx.arc(X, Y, R, 0, Math.PI * 2); ctx.stroke();
    const ph = Math.round(T * 0.35), pw = Math.max(1, q), top = Math.round(Y - R - ph);
    ctx.fillStyle = '#2f6fd0'; ctx.fillRect(X, top, pw, ph);   // ポール
    ctx.fillStyle = '#4a90e2'; ctx.beginPath(); ctx.moveTo(X + pw, top); ctx.lineTo(X + pw + T * 0.3, top + T * 0.1); ctx.lineTo(X + pw, top + T * 0.2); ctx.closePath(); ctx.fill();   // 右向きの 三角旗
  } else {
    ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = Math.max(1.5, T * 0.07);
    ctx.beginPath(); ctx.arc(X, Y, T * 0.62, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}
function drawMzRescueTag(w, dpr, now) {   // 救助札（迷路の 間だけ。浄化札の 下）。合流前・合流後・救助完了の あと 約6秒（金色）の 3つ
  const done = mzRescue.doneAt && now - mzRescue.doneAt < MZ_RESCUE.tagMs;
  if (!done && !mzRescue.joined && mzRescue.cx < 0) return;
  if (mapCovered(true) || mzBanner.t0) return;
  const S = Math.round(MZ_CLOCK_PX * dpr), gap = Math.round(S * 0.35);
  let y0 = mzViewShelfY(w, dpr, now);
  if (mzView.panoAt && now - mzView.panoAt < MZ_VIEW.panoMs) y0 += Math.round(S * 1.6) + gap * 2;
  if (mzCache.cx >= 0 && mzCache.sx >= 0) y0 += Math.round(S * 1.4) + gap;
  if (mzQuest.sx >= 0 && (mzQuest.got < QUEST_TOOLS.length || (mzQuest.doneAt && now - mzQuest.doneAt < 6000))) y0 += Math.round(S * 1.4) + gap;
  if (mzDino.sx >= 0 && (mzDino.found ? now - mzDino.foundAt < 6000 : mzDino.cx >= 0)) y0 += Math.round(S * 1.4) + gap;
  if (mzEnergy.lastCx >= 0) y0 += Math.round(S * 1.7) + gap;   // エネルギーゲージの 下
  if ((mzBrigade.doneAt && now - mzBrigade.doneAt < MZ_BRIGADE.tagMs) || !(mzBrigade.count >= MZ_BRIGADE.n || (!mzBrigade.count && mzBrigade.cx < 0))) y0 += Math.round(S * 1.4) + gap;   // 旅団札の 下
  if (mzPurify.cells.length && (mzPurify.count < mzPurify.cells.length || (mzPurify.doneAt && now - mzPurify.doneAt < MZ_PURIFY.tagMs))) y0 += Math.round(S * 1.4) + gap;   // 浄化札の 下
  const t = done ? '🎉 救助完了！ +30pt　かおりちゃん、ありがとう！' : mzRescue.joined ? '🆘 救助中　お米が ついてきてるよ　ゴールまで いっしょに！' : `🆘 救助クエスト　迷子のお米${mzRescue.dist >= 0 ? ` あと ${mzRescue.dist}歩くらい` : ''}`;
  ctx.font = `${Math.round(13 * dpr)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  let bw = Math.round(ctx.measureText(t).width) + gap * 4;
  if (bw > w - gap * 2) {   // 狭い画面では文字を小さくして札を画面内に収める
    const fs = Math.max(8, Math.floor(13 * dpr * (w - gap * 2) / bw));
    ctx.font = `${fs}px sans-serif`; bw = Math.round(ctx.measureText(t).width) + gap * 4;
  }
  const bh = Math.round(S * 1.4);
  ctx.fillStyle = done ? 'rgba(120,90,0,.8)' : 'rgba(30,70,130,.75)'; ctx.fillRect(Math.round(w / 2 - bw / 2), y0, bw, bh);
  ctx.fillStyle = done ? '#ffe680' : '#d6ecff'; ctx.fillText(t, w / 2, y0 + bh / 2);
}
// 回転キューブ（FEZ の「金の キューブの かけらを 集めて 大きな キューブに すると 視点が 回って 隠れていた ものが 見える」）：迷路の 通路に 金の 立方体の かけらが 1つずつ 出て、ころがって 着くと +5pt。
// 4つ そろうと かおりちゃんの 頭の 上に 大きな 金の キューブが 組み上がって 約6秒 ゆっくり 回り（完成 +20pt）、その 回転で 迷路に 出ている ボーナスの 印が ミニマップに ぜんぶ 記録される。
// 進み具合は 文字を 使わず 小さな キューブの 絵 4つの 棚（取った 分は 金・まだは 輪郭）。位置と 個数は この 画面の 間だけ（セーブは 増やさない。ポイントと 完成回数だけ game.js の mzCube が 保存）
const MZ_CUBE = { n: 4, min: 6, reach: 18, pts: 5, done: 20, bigMs: 6000 };   // かけらの 数・スタートからの 歩数の 下限・さがす はんい（歩数）・1つの ポイント・完成ボーナス・大きな キューブを 出す 時間
const mzCube = { got: 0, cx: -1, cy: -1, sx: -1, sy: -1, last: null, next: 0, doneAt: 0 };   // got：集めた 数・cx cy：いま 出ている マス（-1 なし）・sx sy：スタートの マス・doneAt：完成した 時刻
function mzCubeReset() { Object.assign(mzCube, { got: 0, cx: -1, cy: -1, sx: -1, sy: -1, last: null, next: 0, doneAt: 0 }); }
function mzCubePick() {   // くだものと 同じ 条件（mzFruitOk。ほかの ボーナス・ゴール・参道・戸の 両がわ・金の 米つぶも そこで よける）で、スタートから 6歩以上 はなれた 通路。さっき 取った 所は よける
  const sx = mzCube.sx, sy = mzCube.sy, rx = Math.floor(rp.x / MZ_K), ry = Math.floor(rp.y / MZ_K);
  if (sx < 0) return null;
  const seen = new Map([[sx + ',' + sy, 0]]), q = [[sx, sy]], cand = [], ls = mzCube.last;
  for (let h = 0; h < q.length; h++) {
    const [x, y] = q[h], d = seen.get(x + ',' + y);
    if (d >= MZ_CUBE.min && Math.abs(x - sx) + Math.abs(y - sy) >= MZ_CUBE.min - 1 && Math.abs(x - rx) + Math.abs(y - ry) >= 3 && !(ls && ls[0] === x && ls[1] === y) && !(x === mzFruit.cx && y === mzFruit.cy) && !(x === mzPiece.cx && y === mzPiece.cy) && mzFruitOk(x, y)) cand.push([x, y]);
    if (d >= MZ_CUBE.reach) continue;
    for (const [dx, dy] of MZ_DIRS) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k) || mzType(nx, ny) !== 1 || !mzOpen(x, y, dx, dy)) continue;
      seen.set(k, d + 1); q.push([nx, ny]);
    }
  }
  return cand.length ? cand[Math.floor(Math.random() * cand.length)] : null;
}
function mzCubeReveal() {   // 視点が 回って 隠れていた 印が 見える：いま 出ている ボーナス（ゴール含む）の マスを ミニマップに ぜんぶ 記録。宝箱は 本体の 光と 同じ 条件（3歩いない）のときだけ（mzMiniMarks）
  let n = 0;
  for (const [cx, cy, col] of mzMiniMarks()) { mzMini.seen.set(cx + ',' + cy, col); n++; }
  return n;
}
const cubeFirstGoal = () => { try { return !(Number(lsGet('nsg_mzgoals', '0')) >= 3); } catch (e) { return false; } };   // はじめてのさんぽ（3ゴールまで）の 間か（nsg_mzgoals は mzGoalsDone と 同じ 鍵。読めなければ これまでどおり 出す）
function mzCubeTick(now) {
  if (rp.x === null) return;
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K);
  if (mzCube.sx < 0) { mzCube.sx = a; mzCube.sy = b; }   // 迷路の スタート（ゴールが きまった ときの お米の マス）
  if (mzCube.doneAt && now - mzCube.doneAt < MZ_CUBE.bigMs + 500) dirty = true;   // 大きな キューブを 時間で 消す
  if (mzCube.cx < 0) {   // まだ 出ていない：地図が 読めるまで 0.5秒ごとに さがす。4つ 取ったら もう 出ない
    if (mzCube.got >= MZ_CUBE.n || now < mzCube.next) return;
    mzCube.next = now + 500;
    if (cubeFirstGoal()) return;   // にしおサイクル125：めいろの はじめての ゴールに 着くまで（最初の 1分）は 金の キューブの かけらを 出さない（上の 空の 棚も 出ない）。2回目からは これまでどおり
    const c = mzCubePick();
    if (c) { mzCube.cx = c[0]; mzCube.cy = c[1]; dirty = true; }
    return;
  }
  if (a !== mzCube.cx || b !== mzCube.cy) return;
  const fin = mzCube.got + 1 >= MZ_CUBE.n, r = G.mzCube && G.mzCube(fin);
  if (!r) return;
  mzCube.got++; mzCube.last = [a, b]; mzCube.cx = mzCube.cy = -1; mzCube.next = now;
  grainSound(); roll.happyT = 1.2; dirty = true;
  if (fin) { mzCube.doneAt = now; mzCubeReveal(); }
  floatText(fin ? `🎉 キューブ完成！ +${r.pts}pt` : `🧊 金の かけら +${r.pts}pt（あと ${MZ_CUBE.n - mzCube.got}こ）`);
  const cols = ['#ffe680', '#ffc83a', '#fff6c8'];
  for (let i = 0; i < (fin ? 28 : 12); i++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 3; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[i % 3], life: 0.6 + Math.random() * 0.4 }); }
}
function mzCubePoly(X, Y, s, ang, fillTop, fillSide, stroke) {   // 回る 等角投影の 立方体（中心 X Y・半辺 s・ang：たて軸の 回転角）。見える 3面（上・手前の 2面）を 金の 濃淡（明・中・暗）で 四角に 塗る。stroke のとき 輪郭だけ
  const k = 0.5, P = (a, h) => [X + Math.cos(a) * s * 1.414, Y + Math.sin(a) * s * 1.414 * k - h * s], poly = pts => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
  const sides = [];
  for (let i = 0; i < 4; i++) {
    const a0 = ang + Math.PI / 4 + i * Math.PI / 2, n = a0 + Math.PI / 4;   // n：その 面の 外向きの 角
    if (Math.sin(n) <= 0) continue;   // 奥の 面は 見えない
    sides.push({ pts: [P(a0, 1), P(a0 + Math.PI / 2, 1), P(a0 + Math.PI / 2, -1), P(a0, -1)], lit: 0.5 + 0.5 * Math.cos(n + 0.9) });
  }
  const top = [0, 1, 2, 3].map(i => P(ang + Math.PI / 4 + i * Math.PI / 2, 1));
  ctx.lineJoin = 'round';
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = Math.max(1, s / 6); for (const f of sides) { poly(f.pts); ctx.stroke(); } poly(top); ctx.stroke(); return; }
  for (const f of sides) { poly(f.pts); ctx.fillStyle = f.lit > 0.66 ? '#f0b820' : f.lit > 0.33 ? '#c98f10' : '#8a5f08'; ctx.fill(); ctx.strokeStyle = '#4a3208'; ctx.lineWidth = Math.max(1, s / 8); ctx.stroke(); }
  poly(top); ctx.fillStyle = fillTop || '#fff0a0'; ctx.fill(); ctx.strokeStyle = '#4a3208'; ctx.lineWidth = Math.max(1, s / 8); ctx.stroke();
}
function drawMzCube(ox, oy, T, now) {   // 金の キューブの かけら（ゆっくり 回る 金の 立方体 ＋ 脈打つ 薄い 金の 輪）。もやの 前に 描く（視界の 外では もやに 覆われる）
  if (mzCube.cx < 0) return;
  const r = Math.max(5, T * 0.5), q = Math.max(1, Math.round(T / 8)), on = mzOn((mzCube.cx + 0.5) * MZ_K, (mzCube.cy + 0.5) * MZ_K), X = Math.round(ox + on[0] * T), Y0 = Math.round(oy + on[1] * T), Y = Math.round(Y0 + (calmMotion ? 0 : Math.sin(now / 320) * T * 0.07));
  ctx.strokeStyle = `rgba(255,210,70,${(0.3 + 0.2 * Math.sin(now / 260)).toFixed(2)})`; ctx.lineWidth = Math.max(2, q * 2); ctx.beginPath(); ctx.arc(X, Y0, r * (1.45 + 0.1 * Math.sin(now / 260)), 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(X - Math.round(r * 0.6), Y0 + Math.round(r * 0.75), Math.round(r * 1.2), q * 2);   // かげ
  mzCubePoly(X, Y, r * 0.55, calmMotion ? 0.6 : now / 900);
}
function drawMzCubeBig(ox, oy, T, now) {   // 完成した 大きな 金の キューブ：かおりちゃんの 頭の 上で 約6秒 回り つづける。もやの あとに 描く（いつも 見える）
  if (!mzCube.doneAt || now - mzCube.doneAt >= MZ_CUBE.bigMs || rp.x === null) return;
  const on = mzOn(rp.x, rp.y), s = Math.max(10, T * 1.1), X = Math.round(ox + on[0] * T), Y = Math.round(oy + on[1] * T - s * 2.3 + (calmMotion ? 0 : Math.sin(now / 400) * s * 0.1));
  const fade = Math.min(1, (MZ_CUBE.bigMs - (now - mzCube.doneAt)) / 500, (now - mzCube.doneAt) / 300 + 0.2);
  ctx.save(); ctx.globalAlpha = Math.max(0, fade);
  ctx.strokeStyle = `rgba(255,220,100,${(0.5 + 0.25 * Math.sin(now / 200)).toFixed(2)})`; ctx.lineWidth = Math.max(2, s / 6); ctx.beginPath(); ctx.arc(X, Y, s * (2 + 0.12 * Math.sin(now / 200)), 0, Math.PI * 2); ctx.stroke();
  const el = now - mzCube.doneAt, ang = calmMotion ? 0.6 : el / 700, asm = calmMotion ? 1 : Math.min(1, el / 900);   // asm：かけらが 中心へ 組み上がる 進み
  const cxp = Math.round(ox + on[0] * T), cyp = Math.round(oy + on[1] * T), R = T * 1.35;   // 視点フレーム：かおりちゃんの まわりを 回る 金の 菱形
  ctx.strokeStyle = `rgba(255,210,70,${(0.55 + 0.2 * Math.sin(now / 240)).toFixed(2)})`; ctx.lineWidth = Math.max(2, T / 10); ctx.lineJoin = 'round'; ctx.beginPath();
  for (let i = 0; i < 4; i++) { const a = ang + i * Math.PI / 2, px = cxp + Math.cos(a) * R, py = cyp + Math.sin(a) * R; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
  ctx.closePath(); ctx.stroke();
  if (asm < 1) for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, d = s * 2.2 * (1 - asm); mzCubePoly(Math.round(X + Math.cos(a) * d), Math.round(Y + Math.sin(a) * d), s * 0.38 * (1 - asm * 0.5), ang); }   // 四方から 飛んで くる かけら（中心へ たどりついて 大きな キューブに 吸いこまれる）
  mzCubePoly(X, Y, s * (0.55 + 0.45 * asm), ang);
  ctx.restore();
}
function drawMzCubeShelf(w, dpr, now) {   // 迷路の 上の キューブ棚（4つの 小さな 立方体の 絵。取った 分は 金・まだは 輪郭だけ）。文字・数字は 書かない。ピース棚の すぐ 下
  if (mzCube.sx < 0 || mapCovered(true) || mzBanner.t0 || cubeFirstGoal()) return;   // はじめての ゴールまでは 棚も 出さない（にしおサイクル125）
  const S = Math.round(MZ_CLOCK_PX * dpr), s = Math.round(S * 0.9), gap = Math.round(s * 0.35), tot = s * MZ_CUBE.n + gap * (MZ_CUBE.n - 1), x0 = Math.round(w / 2 - tot / 2);
  const rows = 1 + (mzScare.until > now ? 1 : 0) + (mzSpring.until > now ? 1 : 0), pieceDone = mzPiece.doneAt && now - mzPiece.doneAt < MZ_PIECE.showMs, shelfH = Math.round(S * 0.9 * (pieceDone ? 1.8 : 1));
  const y0 = Math.round(S * 1.5 + S * 1.9 * (rows - 1) + S * 1.35) + shelfH + gap * 2 - gap;
  ctx.fillStyle = 'rgba(10,20,30,.55)'; ctx.fillRect(x0 - gap, y0 - gap, tot + gap * 2, s + gap * 2);
  for (let i = 0; i < MZ_CUBE.n; i++) {
    const X = x0 + i * (s + gap) + Math.round(s / 2), Y = y0 + Math.round(s / 2);
    if (i < mzCube.got) mzCubePoly(X, Y, s * 0.36, 0.6); else mzCubePoly(X, Y, s * 0.36, 0.6, null, null, 'rgba(255,255,255,.35)');
  }
}
// 見えたしるしの記録（表示はサイクル64で廃止。cubeReveal とテスト用に記録だけ残す）
const mzMini = { seen: new Map(), box: null };   // seen：'cx,cy' → 色（見えた ゴール・しるし）
function mzMiniMarks() {   // いま 出ている しるしの [cx, cy, 色]
  const out = [], gp = mzRt.path && mzRt.path.length ? mzRt.path[mzRt.path.length - 1] : null;
  if (gp) out.push([gp[0], gp[1], '#ffd84a']);
  if (mzFruit.cx >= 0) out.push([mzFruit.cx, mzFruit.cy, '#ff9a2e']);
  if (mzPiece.cx >= 0) out.push([mzPiece.cx, mzPiece.cy, '#4fc3f7']);
  if (mzView.cx >= 0 && !mzView.done) out.push([mzView.cx, mzView.cy, '#b57edc']);
  if (mzCache.cx >= 0 && !mzCache.done && mzCache.dist >= 0 && mzCache.dist <= MZ_CACHE.show) out.push([mzCache.cx, mzCache.cy, '#e0a030']);   // かくし宝箱は 本体が 光る 歩数（3歩）の ときだけ（隠し要素の ネタバレ防止）
  if (mzQuest.cx >= 0 && mzQuest.got < QUEST_TOOLS.length) out.push([mzQuest.cx, mzQuest.cy, QUEST_TOOLS[mzQuest.got].color]);
  if (mzDino.cx >= 0 && !mzDino.found) out.push([mzDino.cx, mzDino.cy, '#7cc576']);
  if (mzCube.cx >= 0) out.push([mzCube.cx, mzCube.cy, '#f5b800']);
  if (mzTorch.cx >= 0) out.push([mzTorch.cx, mzTorch.cy, '#ff7a2e']);   // たいまつ・おとも米・迷子のお米・浄化マスも 見えたら 地図に 描き込む（浄化は 紫→金）
  if (mzBrigade.cx >= 0) out.push([mzBrigade.cx, mzBrigade.cy, '#f29ac0']);
  if (mzRescue.cx >= 0 && !mzRescue.joined) out.push([mzRescue.cx, mzRescue.cy, '#4a90e2']);
  mzPurify.cells.forEach((c, i) => { if (!mzPurify.done[i]) out.push([c[0], c[1], '#c58ae8']); });   // 浄化マスは 未浄化の 紫だけ（浄化すると 地図からも 染みが 消える。金の ゴールと まぎれない）
  return out;
}
function mzMiniTick() {   // 見える はんいに 入った しるしを おぼえる（ゴールは 着くまえでも 見えたら 金の 点）
  if (rp.x === null) return;
  const f = MZ_FOG[Math.min(4, Math.max(1, Math.round(mzScale)))], sight = f.sight ? f.sight + mzTorchBonus() : 9, me = [rp.x / MZ_K, rp.y / MZ_K];
  for (const [cx, cy, col] of mzMiniMarks()) if (Math.hypot(cx + 0.5 - me[0], cy + 0.5 - me[1]) <= sight) mzMini.seen.set(cx + ',' + cy, col);
  for (let i = 0; i < mzPurify.cells.length; i++) if (mzPurify.done[i]) mzMini.seen.delete(mzPurify.cells[i][0] + ',' + mzPurify.cells[i][1]);   // 浄化した マスの 紫の 印は 地図から 消す
}
function mzMiniState() {   // テスト用：探索済みマス数・主人公の マス・ゴールが 見えたか
  const gp = mzRt.path && mzRt.path.length ? mzRt.path[mzRt.path.length - 1] : null;
  return { explored: mzTrail.size, me: rp.x === null ? null : [Math.floor(rp.x / MZ_K), Math.floor(rp.y / MZ_K)], goal: !!(gp && mzMini.seen.has(gp[0] + ',' + gp[1])), marks: mzMini.seen.size, box: mzMini.box };
}
// びゅんパネル（運営者の声「クセになるギミック」）：めいろの まっすぐな 通路の 床に 矢印の パネル。矢印の 向きに 転がって（止まって いれば その 向きに 傾けて）のると、
// びゅんと 速く おされる（ころころコンボも +1）。矢印と 逆から のっても なにも しない（通れなく ならない）。矢印の 先が まっすぐ 4マス以上 あいている 所だけ。
// 場所は 区域で きまり、毎日 同じ（おぼえて「あの びゅんで 加速して、つきあたりで くるっと 曲がる」と 近道や コンボを くふうできる）。区域ごとに 5つまで、たがいに 5マス以上 はなす
const MZ_PAD_N = 5, MZ_PAD_RUN = 4, MZ_PAD_V = 7.5, MZ_PAD_D = [[1, 0], [0, 1], [-1, 0], [0, -1]];   // 向き 0右 1下 2左 3上
const mzPad = { cell: '', hits: 0, fx: '', fxT: 0, chain: 0, best: 0 };   // chain：ゴールまでの 道の 間に のった 数（びゅん×2・×3…。時間では 切れない。ベストとは 比べない）
const MZ_PADS_ON = false;   // びゅんパネル（四角い 板）は 置かない（店主 2026-12-16「バツ印だとか何か四角い要素などは削除。優しい世界。ドット絵の優しい世界にマップを修正」）。もどす ときは true
function mzPadSet(a) {   // 区域の びゅんパネル（区域の 中の マスの 番号 → 向き）
  if (a.pads) return a.pads;
  if (!MZ_PADS_ON) return (a.pads = new Map());
  const N = MZ_R, op = (k, d) => (d === 0 ? a.er[k] : d === 1 ? a.ed[k] : d === 2 ? a.er[k - 1] : a.ed[k - N]) === 1, cand = [];
  for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) {   // 区域の はしは よける
    const k = j * N + i;
    if (a.t[k] !== 1 || op(k, 0) + op(k, 1) + op(k, 2) + op(k, 3) < 2) continue;   // 行き止まり（金の米つぶの 所）には おかない
    for (let d = 0; d < 4; d++) {
      const [dx, dy] = MZ_PAD_D[d];
      let x = i, y = j, n = 0;
      while (n < MZ_PAD_RUN && x + dx >= 1 && x + dx <= N - 2 && y + dy >= 1 && y + dy <= N - 2 && op(y * N + x, d)) { x += dx; y += dy; n++; }
      if (n >= MZ_PAD_RUN) cand.push([k, d]);
    }
  }
  let sd = ((a.rx * 374761393) ^ (a.ry * 668265263) ^ 0x5bd1e995) >>> 0 || 1;
  const rn = () => { sd ^= sd << 13; sd >>>= 0; sd ^= sd >>> 17; sd ^= sd << 5; sd >>>= 0; return sd / 4294967296; };
  for (let k = cand.length - 1; k > 0; k--) { const m = (rn() * (k + 1)) | 0; [cand[k], cand[m]] = [cand[m], cand[k]]; }
  const out = new Map();
  for (const [k, d] of cand) {
    if (out.size >= MZ_PAD_N) break;
    const i = k % N, j = (k / N) | 0;
    if ([...out.keys()].some(m => Math.abs(m % N - i) + Math.abs(((m / N) | 0) - j) < 5)) continue;
    out.set(k, d);
  }
  a.pads = out;
  return out;
}
function mzPadAt(cx, cy) {   // その マスの びゅんパネルの 向き（なければ -1。区域が まだ 読めて いなければ -2）
  const a = mzArea(cx, cy);
  if (!a) return -2;
  const d = mzPadSet(a).get((cy - a.y0) * MZ_R + cx - a.x0);
  return d === undefined ? -1 : d;
}
function mzPadTick(ax, ay) {   // パネルの マスに いる 間 しらべる（rollStep から。パネルの 上で 止まって いても、矢印の 向きに 傾ければ おされる）
  const cx = Math.floor(rp.x / MZ_K), cy = Math.floor(rp.y / MZ_K), key = cx + ',' + cy;
  if (key === mzPad.cell) return;   // この パネルでは もう おされた（マスを 出るまで 1回）
  const d = mzPadAt(cx, cy);
  if (d < 0) { if (d === -1) mzPad.cell = key; return; }   // 区域が 読めて いなければ 読めてから
  const [dx, dy] = MZ_PAD_D[d], along = rp.vx * dx + rp.vy * dy, push = Math.max(-1, Math.min(1, ax)) * dx + Math.max(-1, Math.min(1, ay)) * dy;
  if (!(along > 0.3 || (along > -0.3 && push > 0.3))) return;   // 矢印の 向きに 進んでいる（止まって いれば その 向きに 傾けている）ときだけ
  const s = Math.max(along, MZ_PAD_V);
  if (dx) { rp.vx = dx * s; rp.vy *= 0.2; } else { rp.vy = dy * s; rp.vx *= 0.2; }
  const now = performance.now();
  mzPad.best = ++mzPad.chain;   // best は テスト用の 互換（いつも chain と 同じ。保存も 比べも しない）
  mzPad.cell = key; mzPad.hits++; mzRt.run.pads++; mzPad.fx = key; mzPad.fxT = now;
  if (mzPad.chain >= 2) riceSay('びゅーん💨', 1200, 'happy');   //c82 吹き出し：💨 は いつも 1つ
  padSound(mzPad.chain); roll.happyT = Math.max(roll.happyT || 0, 0.8); dirty = true;
  try { if (!localStorage.getItem('nsg_pad_seen')) { localStorage.setItem('nsg_pad_seen', '1'); floatText('🍵 抹茶びゅん！ 矢印の 向きに のってみりん'); } } catch (e) { /* noop */ }   // はじめて のった ときだけ
  combo.n++; combo.quietT = 0; comboStep();   // ころころコンボも つづく
  for (let i = 0; i < 6; i++) roll.dust.push({ x: rp.x - dx * (0.4 + i * 0.25) + (Math.random() - 0.5) * 0.5 * Math.abs(dy), y: rp.y - dy * (0.4 + i * 0.25) + (Math.random() - 0.5) * 0.5 * Math.abs(dx), t: 0, s: 0.7 + Math.random() * 0.4, c: '190,240,255' });   // うしろに 風の すじ
}
function drawMzPads(tx0, ty0, tx1, ty1, ox, oy, T, now) {   // びゅんパネル（抹茶びゅん）：西尾の 抹茶色の 板に 白い「＞」が 矢印の 向きへ 流れる（点の 四角だけで 描く）
  const S = MZ_K * T, c0 = Math.floor(tx0 / MZ_K) - 1, r0 = Math.floor(ty0 / MZ_K) - 1, c1 = Math.ceil(tx1 / MZ_K), r1 = Math.ceil(ty1 / MZ_K);
  const b = Math.max(1, Math.round(S / 13)), P = Math.round(S * 0.36);   // 点の 大きさ・板の 半分
  for (let ry = Math.floor(r0 / MZ_R); ry <= Math.floor(r1 / MZ_R); ry++) for (let rx = Math.floor(c0 / MZ_R); rx <= Math.floor(c1 / MZ_R); rx++) {
    const a = mzArea(rx * MZ_R, ry * MZ_R);
    if (!a) continue;
    for (const [k, d] of mzPadSet(a)) {
      const cx = a.x0 + k % MZ_R, cy = a.y0 + ((k / MZ_R) | 0);
      if (cx < c0 || cx > c1 || cy < r0 || cy > r1) continue;
      const on = mzOn((cx + 0.5) * MZ_K, (cy + 0.5) * MZ_K), X = Math.round(ox + on[0] * T), Y = Math.round(oy + on[1] * T), [dx, dy] = MZ_PAD_D[d];   // 道すじの 上に
      const lit = mzPad.fx === cx + ',' + cy ? Math.max(0, 1 - (now - mzPad.fxT) / 400) : 0;
      ctx.fillStyle = '#1a1a1a'; ctx.fillRect(X - P - b, Y - P - b, 2 * P + 2 * b, 2 * P + 2 * b);
      ctx.fillStyle = lit ? '#cfe89a' : '#7da83a'; ctx.fillRect(X - P, Y - P, 2 * P, 2 * P);   // 抹茶色（運営者の声「西尾らしく」。生け垣の こい 緑より 明るい 黄みどり）
      ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(X - P, Y - P, 2 * P, b);   // 上の へりに てかり
      const put = (u, v) => ctx.fillRect(X + (dx ? u * dx : -v * dy) - b / 2 | 0, Y + (dy ? u * dy : v * dx) - b / 2 | 0, b, b);   // 板の 中の (u 矢印の 向き, v 横) に 点
      const ph = Math.floor(now / 160 + cx + cy) % 3;   // 「＞＞」が うしろから 前へ 順に 光る（電光の 矢印）
      for (let j = 0; j < 2; j++) {
        const u0 = (j * 3 + 0.5) * b;
        ctx.fillStyle = lit || ph === j ? '#fffbe6' : '#4c6e1d';
        for (let v = -2; v <= 2; v++) for (let w = 0; w < 2; w++) put(u0 - Math.abs(v) * b - w * b, v * b);
      }
    }
  }
}
// ごはんつぶの 列（運営者の声「癖になるギミックをさらに追加」）：めいろの まっすぐな 通路（3〜5マス）に 小さな ごはんつぶが 1マス 3つずつ 並ぶ。転がって ふれると ひろえて、
// 「ぴっ」の 音が 1つずつ 高く なる（ドレミソラ）。列を ぜんぶ ひろうと 和音と きらきら、ころころコンボ +2。つぶは 2分半で また 出る（いつでも ぱくぱく ひろえる）。
// ポイントは つけない（同じ 所で ふやせない。数と 音だけ）。きょう ひろった 数は この端末（nsg_tsubu）。場所は 区域で きまり 毎日 同じ。区域ごとに 6列、びゅんパネルの マスと 行き止まりには 置かない
const MZ_LINE_N = 6, MZ_DOT_BACK = 150000;
const mzDots = { d: jstDay(), n: (() => { try { const v = JSON.parse(localStorage.getItem('nsg_tsubu') || 'null'); return v && v.d === jstDay() ? v.n : 0; } catch (e) { return 0; } })(), lines: 0 };   // d：n を 数えている 日（ひらいた まま 日づけが かわったら 0 から）
function mzLineSet(a) {   // 区域の ごはんつぶの 列：[{ dots: [[x, y]]（地図の マス）, taken: [時刻] }]
  if (a.lines) return a.lines;
  const N = MZ_R, op = (k, d) => (d === 0 ? a.er[k] : d === 1 ? a.ed[k] : d === 2 ? a.er[k - 1] : a.ed[k - N]) === 1;
  const pads = mzPadSet(a), ok = k => { const i = k % N, j = (k / N) | 0; return i >= 1 && i <= N - 2 && j >= 1 && j <= N - 2 && a.t[k] === 1 && !pads.has(k) && op(k, 0) + op(k, 1) + op(k, 2) + op(k, 3) >= 2; }, cand = [];
  for (let k = 0; k < N * N; k++) for (const d of [0, 1]) {   // 右・下へ つづく 通路
    if (!ok(k)) continue;
    const step = d ? N : 1, run = [k];
    while (run.length < 5 && op(run[run.length - 1], d) && ok(run[run.length - 1] + step)) run.push(run[run.length - 1] + step);
    if (run.length >= 3) cand.push([run, d]);
  }
  let sd = ((a.rx * 2246822519) ^ (a.ry * 3266489917) ^ 0x27d4eb2f) >>> 0 || 1;
  const rn = () => { sd ^= sd << 13; sd >>>= 0; sd ^= sd >>> 17; sd ^= sd << 5; sd >>>= 0; return sd / 4294967296; };
  for (let k = cand.length - 1; k > 0; k--) { const m = (rn() * (k + 1)) | 0; [cand[k], cand[m]] = [cand[m], cand[k]]; }
  const used = new Set(), out = [];
  for (const [run, d] of cand) {
    if (out.length >= MZ_LINE_N) break;
    if (run.some(k => used.has(k))) continue;
    for (const k of run) for (const o of [0, 1, -1, N, -N]) used.add(k + o);   // となりあう 列を つくらない
    const dots = [];
    for (const k of run) {
      const cx = a.x0 + k % N, cy = a.y0 + ((k / N) | 0);
      for (const f of [0.5, 1.5, 2.5]) dots.push(d ? [(cx + 0.5) * MZ_K, cy * MZ_K + f] : [cx * MZ_K + f, cy * MZ_K + 1.4]);
    }
    out.push({ dots, taken: new Array(dots.length).fill(0) });
  }
  a.lines = out;
  return out;
}
function mzLinesNear(fn) {   // お米の 区域と となりの 区域の 列（読めている 区域だけ）
  const a0 = Math.floor(rp.x / MZ_K / MZ_R), b0 = Math.floor(rp.y / MZ_K / MZ_R);
  for (let ry = b0 - 1; ry <= b0 + 1; ry++) for (let rx = a0 - 1; rx <= a0 + 1; rx++) { const a = mzAreas.get(rx + '_' + ry); if (a) for (const L of mzLineSet(a)) fn(L); }   // 読めている 区域だけ（ここでは 読みに いかない）
}
// いる 所の 名物の ひと言（運営者の声「西尾らしく」）。名物の 中身は meibutsu.js の 出典（西尾市観光協会）に ある もの だけ：
// 一色町は 一色産うなぎ、吉良・幡豆の 海べは 三河湾の あさり、ほかの 西尾市は 西尾の 抹茶。西尾市の 外では 出さない
function mzMeibutsuTip() {
  const t = here.town || '', c = here.city || '';
  if (!/西尾/.test(c)) return '';   // 西尾市と わかった ときだけ（市町が わからない 所や 西尾市の 外では 出さない）
  if (/^一色町/.test(t)) return '🐟 一色は うなぎの まちだら';
  if (/^(吉良町|東幡豆町|西幡豆町|鳥羽町|寺部町)/.test(t)) return '🐚 三河湾の あさりも 名物だら';
  return '🍵 西尾は 抹茶の まちだら';
}
// お米の みちくさ（michikusa.js）：転がって いる 最中に、いる 所（田んぼ・川や池・海べ・町）と 月に 合う ひとりごとを 吹き出しで 言う。
// 名所に 着いた ときの 西尾ばなし（game.js の komeBanashi）とは ちがい、道ばたで お米が 自分で 気づく 形。45〜75秒に 1回まで・ほかの ひと言の 直後は 言わない。
// 言った ことは この 端末に おぼえて（nsg_michikusa）、同じ 所の ひとりごとを ひとめぐり するまで くりかえさない
const MICHI_KEY = 'nsg_michikusa';
const michi = { next: 0, seen: null };
function mzMichikusa(now) {
  const M = window.NISHIO_MICHIKUSA;
  if (!M || !LU || now < michi.next || now < riceBub.until + 3000 || !howtoEl.hidden || mapCovered() || sightBusy() || worldMode || driving || rp.x === null || Math.hypot(rp.vx, rp.vy) < 0.2) return;
  if (!michi.seen) { try { michi.seen = JSON.parse(localStorage.getItem(MICHI_KEY)) || []; } catch (e) { michi.seen = []; } }
  if (!michi.next) michi.next = now;   // はじめの 転がりから（サイクル106：最初の1分で みちくさが はたらく）
  const ll = toLatLng(rp.x, rp.y);
  let near = '';
  for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) near += luAt(ll.lat + a * LU.dLat, ll.lng + b * LU.dLng);   // まわり100mメッシュ9つ
  const r = M.pick({ city: here.city, town: here.town, land: luAt(ll.lat, ll.lng), near, month: new Date().getMonth() + 1 }, michi.seen);
  if (!r) { michi.next = now + 5000; return; }
  michi.seen = r.seen; try { localStorage.setItem(MICHI_KEY, JSON.stringify(r.seen)); } catch (e) { /* noop */ }
  michi.next = now + 45000 + Math.random() * 30000;
  riceSay(r.item.say, 2400, 'happy');
  if (G.track) G.track('kome_michikusa', { id: r.item.id });
}
function mzDotTick() {   // ふれた つぶを ひろう（まいコマ）
  const now = performance.now();
  mzLinesNear(L => {
    let got = false;
    for (let i = 0; i < L.dots.length; i++) if (L.taken[i] && now - L.taken[i] > MZ_DOT_BACK) L.taken[i] = 0;   // また 出る（先に 列ぜんぶ。1つ ひろった だけで「ぜんぶ」に ならないように）
    for (let i = 0; i < L.dots.length; i++) {
      if (L.taken[i] || Math.abs(L.dots[i][0] - rp.x) > 0.75 || Math.abs(L.dots[i][1] - rp.y) > 0.75) continue;
      L.taken[i] = now; got = true;
      const left = L.taken.filter(t => !t).length;
      dotSound(L.dots.length - left - 1); mzSpringShot();
      if (mzDots.d !== jstDay()) { mzDots.d = jstDay(); mzDots.n = 0; }
      mzDots.n++; mzRt.run.dots++;
      if (!left) {   // 列を ぜんぶ ひろった
        mzDots.lines++;
        chordSound(); combo.n += 2; combo.quietT = 0; comboStep(); roll.happyT = Math.max(roll.happyT || 0, 1);
        const tip = mzDots.lines % 3 === 1 ? mzMeibutsuTip() : '';   // 3回に 1回は、いる 所の 名物の ひと言（西尾らしく）
        riceSay('ぜんぶ ひろった！', 1500, 'happy');   // 吹き出し（もとは「🍚 ぜんぶ ひろったじゃん！（きょう Nつぶ）」）
        if (tip) floatText(`🍵 ${tip}`);   // 名物の ひと言は 知らせる 中身が あるので 文字の まま（3回に 1回）
        const cols = ['#ffffff', '#fff6c2', '#ffe066'];
        for (let j = 0; j < 12; j++) { const t = Math.random() * Math.PI * 2, v = 1.5 + Math.random() * 2.5; mzFx.push({ t0: now, vx: Math.cos(t) * v, vy: Math.sin(t) * v - 3, c: cols[j % 3], life: 0.5 + Math.random() * 0.4 }); }
      }
    }
    if (got) { dirty = true; try { localStorage.setItem('nsg_tsubu', JSON.stringify({ d: mzDots.d, n: mzDots.n })); } catch (e) { /* noop */ } }
  });
}
function drawMzDots(tx0, ty0, tx1, ty1, ox, oy, T, now) {   // ごはんつぶ：白い 小さな つぶ（黒い ふち。ふわっと ゆれる）。点の 四角だけで 描く
  if (typeof v3Lift === 'function' && v3Lift(drawMzDots, arguments)) return;
  const q = Math.max(1, Math.round(T / 9)), w = 3 * q, h = 4 * q;   // 道しるべの 線より 上に 描く
  mzLinesNear(L => {
    const a = L.dots[0], b = L.dots[L.dots.length - 1];
    if (b[0] < tx0 - 1 || a[0] > tx1 + 1 || b[1] < ty0 - 1 || a[1] > ty1 + 1) return;   // 画面の 外の 列は 描かない
    for (let i = 0; i < L.dots.length; i++) {
      if (L.taken[i] && now - L.taken[i] <= MZ_DOT_BACK) continue;
      const dq = typeof v3At === 'function' ? v3At(ox + L.dots[i][0] * T, oy + L.dots[i][1] * T) : [ox + L.dots[i][0] * T, oy + L.dots[i][1] * T], X = Math.round(dq[0] - w / 2), Y = Math.round(dq[1] - h / 2 + Math.sin(now / 260 + i * 0.8) * q);
      // まるい お米の つぶ（黒い ふちの 四角は やめた。店主 2026-12-16「バツ印だとか何か四角い要素などは削除。優しい世界。ドット絵の優しい世界にマップを修正」）
      const gx = X + w / 2, gy = Y + h / 2;
      ctx.fillStyle = 'rgba(150,128,96,.35)'; ctx.beginPath(); ctx.ellipse(gx, gy + q * 0.6, w / 2 + q * 0.5, h / 2 + q * 0.3, 0, 0, Math.PI * 2); ctx.fill();   // やわらかい かげ
      ctx.fillStyle = '#fffdf2'; ctx.beginPath(); ctx.ellipse(gx, gy, w / 2 + q * 0.3, h / 2 + q * 0.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(gx - q * 0.6, gy - q, q * 0.7, 0, Math.PI * 2); ctx.fill();   // てかり
    }
  });
}
// 壁の かたまりの 中に いる（始めた 所・ひとっとび の 行き先が 道の ない 区画 など）：いちばん近い 通路・参道の まん中へ うつす（0.5秒ごと）
let mzSnapT = 0;
function mzSnap(now) {
  if (now - mzSnapT < 500 || rp.x === null) return;
  mzSnapT = now;
  // 高浜港駅の北など、周囲4方向すべてが壁の孤立マスへ吸着させない。
  const go = (x, y) => (mzType(x, y) === 1 || mzSpotCell(x, y)) &&
    (!G.CFG.avoidIsolated || MZ_DIRS.some(([dx,dy]) => mzOpen(x,y,dx,dy)));
  const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K), t0 = mzType(a, b);
  if (t0 < 0 || go(a, b)) return;
  const seen = new Set([a + ',' + b]), q = [[a, b]];
  for (let h = 0; h < q.length && h < 900; h++) {
    const [x, y] = q[h];
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
      if (seen.has(k)) continue;
      seen.add(k);
      const ty = mzType(nx, ny);
      if (ty < 0) continue;
      if (go(nx, ny)) { const ll = toLatLng(nx * MZ_K + 1.5, ny * MZ_K + 1.5);
        // 名所の まわりは 吸着で 運ばない（2026-12-11 第3周の 直し）：吸着先が 行き先の
        // 着いた あつかいの 範囲（近さ＋マス1つぶん34m、各市の game.js の ARRIVE_SLACK）に
        // 入って いて、今いる 場所が その 外の ときは 動かさない。判定の 外（76m など）から
        // 何も せずに 着いた ことに ならない ように する。ころがって 自分で 入る ぶんは
        // 今まで どおり。道へ 出る だけの 吸着（範囲の 外どうし）は そのまま
        try {
          const gd = G.guide;
          if (gd && gd.kind !== 'npc' && typeof gd.lat === 'number' && G.me && G.dist) {
            const lim = (G.reachOf ? G.reachOf(gd) : 40) + 34;
            if (G.dist(G.me, gd) > lim && G.dist(ll, gd) <= lim) return;
          }
        } catch (_) {}
        mzRt.snapT = performance.now(); G.moveTo(ll.lat, ll.lng); return; }
      q.push([nx, ny]);
    }
  }
}
// めいろの ゴール（行き先 G.guide）：運営者の声「迷路のゴールがわからない」
// ・画面の 中：チェックインの 近さの 光る わ（ふくらんだり ちぢんだり）と、🏁 の 旗、「ゴール」の 文字
// ・画面の 外：縁に 大きな 矢印と、🏁 と めいろの 道のり（なければ まっすぐの きょり）の 札
// ゴールに 着いた：お米の まわりに 紙ふぶき（ごはんつぶ・星・桜の 色。盤の めいろと 同じ）
const mzFx = [], mzBanner = { t0: 0, text: '', gid: '' };   // spot（サイクル226c）：着いた 名所の 絵の 置き場は 描く ときに 入れる
const mzGoalAsk = { id: '', at: 0 };   // 着いた名所の id（goal(id) が ゴールだと 確かめた 直後の goalFx だけが 使う。サイクル166）
// ゴールの 区切りは 短く、絵と 動きだけ（サイクル156：紙ふぶき 60→24、バナー 4→1.6秒）
const MZ_GOAL_FX = { n: 24, bannerSec: 1.6, fadeSec: 0.4, lifeMin: 0.7, lifeVar: 0.4, vMin: 1.2, vVar: 2.4, up: 2.2, happyMs: 1600 };
const mzNext = { t0: 0, name: '', want: false };   // 新しい ゴールの 知らせ（3秒）
// 「🏁 つぎの ゴール」の 札（と 道のりを 待つ 2秒まで）が 出て いる 間は、知らせ（game.js の toast）を 待たせ、札が 消えたら 出す。
// ごほうびの 窓を とじると、待たせて いた 知らせと この 札が 同時に 出て、札の 見出し「🏁 つぎの ゴール」が 知らせに かくれて いた（自分で 遊んで 分かった。ゴールの たびに）
// 描いて いる 間（active・meiroPause で ない）だけ。絵が 止まると t0 が 進まず、ずっと 待たせて しまう（ふつうの 地図・ステージの めいろに うつった とき）
function mzNextOn() { return !!(active && !meiroPause && (mzNext.want || (mzNext.t0 && performance.now() - mzNext.t0 < 3300)) && mazeOn() && G.guide && !mapCovered() && !mzBanner.t0); }
G.toastBlock = mzNextOn;
function mzNextHoldTick() {
  const on = mzNextOn();
  if (on === !!mzNext.hold) return;
  mzNext.hold = on;
  if (on) { if (G.toastHold) G.toastHold(); }   // いま 出ている 知らせは 下げる（出た ばかりなら 札の あとに 出し直す）
  else if (G.toastFlush) G.toastFlush();
}
function mzHelpToastTick() {   // 道しるべ終了の 知らせ：ゴールの 区切り（バナー）が 実際に 終わった 次の フレームで 1回だけ（窓で 止まって いる 間も 待つ）
  if (!mzHelp.helpToast || mzBanner.t0) return;
  mzHelp.helpToast = false;
  if (G.toast && !mzHelpOn()) G.toast('🧭 道しるべと ✕ を けしたよ（せっていで また 出せる）'); //c163
}
// サイクル220（設計の 案 N-e）：ゴールに 着いた しゅんかんに お米が 止まらず、紙ふぶきが 同じ こまに 出て、お米は そのまま つぎの 1歩へ 進んで いた（「いつの まにか 着いた」）。
// 直し：かべと 同じ 止め（mzHitStop）を ゴールでは 少し 長く（MZ_GOAL_STOP_MS）入れ、紙ふぶき・★・「ついた〜！」は 止めの あとに 出す（長さは そのまま）。
// 画面と ★の 時計は 止めない。止めの 間の 入力は 落とさない（傾き・キーは 止めの あとの 転がりに そのまま 入る。タップの 歩きは 止めの あとに ふむ）。
// 止めの 間は 手本を 出さない。つぎの 手本の 待ち（歩いた あと 0.9秒・止まって 2秒）は かえない（サイクル220b：待ちから 引く しくみは、0.25秒 おきの 見回りでは
// 手本の 出る 時刻を 1度も 変えなかった ので 取った）。「動きを へらす」の 人は 止めない（かべと 同じ）
function mzGoalHold(now) {
  if (calmMotion || mapCovered()) { mzGoalStop.at = mzGoalStop.until = 0; return 0; }   // 窓が 開いて いる 間は 紙ふぶきも 窓を とじて から（下の drawMzFx）なので 止めない。前の 止めの 値は のこさない（サイクル220b・見直し P3）
  mzHitStop = Math.max(mzHitStop, now + MZ_GOAL_STOP_MS);
  mzGoalStop.at = now; mzGoalStop.until = now + MZ_GOAL_STOP_MS;
  return MZ_GOAL_STOP_MS;
}
function mzGoalFx(text) {
  mzSpringShot();   // ばねで はね返って ゴールに 飛びこんだ
  // 紙ふぶきは 西尾らしく（運営者の声「西尾らしく」）：お米つぶ（白い たて長が くるくる）・抹茶の 葉（緑）・金の つぶ（お米屋さんの ゲーム、抹茶の まち）
  const now = performance.now(), fxT = now + mzGoalHold(now), kinds = ['rice', 'rice', 'leaf', 'rice', 'gold', 'leaf'], cols = { rice: '#fffdf3', leaf: ['#6f9f2c', '#9ccc4f'], gold: '#ffd84a' };
  for (let i = 0; i < MZ_GOAL_FX.n; i++) {
    const a = Math.random() * Math.PI * 2, v = MZ_GOAL_FX.vMin + Math.random() * MZ_GOAL_FX.vVar, k = kinds[i % kinds.length];
    mzFx.push({ t0: fxT, vx: Math.cos(a) * v, vy: Math.sin(a) * v - MZ_GOAL_FX.up, k, c: k === 'leaf' ? cols.leaf[i % 2] : cols[k], spin: 4 + Math.random() * 8, ph: Math.random() * 6.3, life: MZ_GOAL_FX.lifeMin + Math.random() * MZ_GOAL_FX.lifeVar });
  }
  mzBanner.t0 = fxT; mzBanner.text = text || ''; mzBanner.said = false; mzBanner.spot = null; mzBanner.demo = null;   // サイクル220b（見直し P1）：紙ふぶき・★は 止めの あと（fxT）。下の 着いた名所の くらべは 着いた 時刻（now）の まま
  mzBanner.gid = mzGoalAsk.id && now - mzGoalAsk.at < 100 && (G.spots || []).some(s => s.id === mzGoalAsk.id) ? mzGoalAsk.id : ''; mzGoalAsk.id = '';   // 着いた名所（goal(id) で 確かめた 直後だけ。分からなければ 絵は 出さない）
  mzHelpGoal();   // ゴールの 数え上げ（バナーの 文字は 出さない。サイクル146）
}
// サイクル226：着いた 名所の 絵の 置き場（左上 x・y・大きさ）。お米（rb）・obs の 四角（gap あける）・画面の 外（はば w・見えて いる 高さ vh）に かからない 所。
// まず お米の 頭の 上（まん中 → 物の すぐ 横）。上に 入る 大きさが want の 0.75 より 小さく なる とき（よこ長の 画面・お米が 上の はし に 近い とき）は、
// お米の 横（空きの 広い 側 から）も さがし、大きく 入る ほうに 置く。どちらも min より 小さく しか 入らなければ null（描かない）
// サイクル226b（見直し P2・P3-1）：よこ長で 上 だけに しぼると 絵が 66〜104（画面で 33〜52点）に なり、何の 絵か 分からなかった
// サイクル226c（見直し P2）：手本の 指（#tapDemo）の しめる 四角（画面の 点）。q：指先・up：さかさ（手が 上）・side：札が よこ（lr・ll）・first：「タップ！」の 札・big：最初の 大きい 形。
// 押す 動き（move）と 輪（::before）・札（::after）も 入れて 大きめに とる（style.css の #tapDemo と DEMO_HAND・DEMO_LAB の 大きさ）
function demoBoxAt(q, up, side, first, big) {
  const H = big ? DEMO_HAND1 : DEMO_HAND, L = big ? DEMO_LAB1 : DEMO_LAB, ring = Math.ceil(H.w * 0.6), long = H.h + H.move + H.pad;
  const r = [q.x - Math.max(H.w / 2, ring), q.y - (up ? long : ring) - H.move, q.x + Math.max(H.w / 2, ring), q.y + (up ? ring : long) + H.move];
  if (!first) return r;
  if (side === 'lr') r[2] = Math.max(r[2], q.x + H.w / 2 + L.gap + L.w);
  else if (side === 'll') r[0] = Math.min(r[0], q.x - H.w / 2 - L.gap - L.w);
  else { r[0] = Math.min(r[0], q.x - L.w / 2); r[2] = Math.max(r[2], q.x + L.w / 2); if (up) r[1] = Math.min(r[1], q.y - L.below - L.h - H.move); else r[3] = Math.max(r[3], q.y + L.below + L.h + H.move); }
  return r;
}
// 着いた ときの 名所の 絵が よける 手本の 指：いま 出て いる 指と、これから 出る 指（tapDemoSpot で さがす 所。指は 絵が 出て 0.9〜1.5秒 あとに 出る ので、置く ときには まだ 無い）。キャンバスの 画素
// サイクル226d（見直し P3）：これから 出る 指の 場所（tapDemoSpot）は 着いた ときに 1回 だけ さがす（画面の 大きさが かわった ときだけ もう 1回）。
// 前は 0.25秒ごとに さがして いて、絵が 出て いる 間の こま が 重く なる おそれが あった。「タップ！」の 札は 着いた あとから つく ことも ある ので、
// 札つき・札なし の 両方の 置き方を さがし、どちらも 札つきの 大きさ（広い ほう）で よける
function mzArtDemoBox(q, up, side, big) {   // 札なし と 札つき を あわせた 四角（画面の 点）
  const a = demoBoxAt(q, up, side, false, big), b = demoBoxAt(q, up, side, true, big);
  return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
}
function mzArtDemoToCv() { const c = cv.getBoundingClientRect(), k = c.width ? cv.width / c.width : 1; return b => [(b[0] - c.left) * k, (b[1] - c.top) * k, (b[2] - c.left) * k, (b[3] - c.top) * k]; }
function mzArtDemoAhead() {   // これから 出る 指（キャンバスの 画素）
  const path = mzRt.path, out = [];
  if (!path || path.length < 2 || rp.x === null || worldMode) return out;
  const toCv = mzArtDemoToCv();
  for (const first of [false, true]) { const sp = tapDemoSpot(path, first); if (sp) out.push(toCv(mzArtDemoBox(sp.q, sp.up, sp.side, !!sp.big))); }
  return out;
}
function mzArtDemoShown() {   // いま 出て いる 指（軽い：置いた 点を 読む だけ）
  const el = tapDemo.el;
  if (!el || el.hidden || tapDemo.world) return null;
  const q = { x: parseFloat(el.style.left), y: parseFloat(el.style.top) };
  return isFinite(q.x) && isFinite(q.y) ? mzArtDemoToCv()(mzArtDemoBox(q, tapDemo.up, tapDemo.side, el.classList.contains('big'))) : null;
}
// サイクル226c（見直し P2）：左右の 空きが ほぼ 同じ（差が want の 半分 より 小さい）ときは、0.4点の 差で 決めず、lean（手本の 指・次の 矢印の x）の ない 側を 先に（名所ごとに ふらつかない）
function mzArtFits(w, vh, gap, all, x, y, z) {
  return x >= gap && y >= gap && x + z <= w - gap && y + z <= vh - gap && all.every(r => r[2] + gap <= x || r[0] - gap >= x + z || r[3] + gap <= y || r[1] - gap >= y + z);
}
function mzArtSpot(w, vh, rb, gap, want, min, obs, lean) {
  const all = [rb, ...obs], rx = (rb[0] + rb[2]) / 2, ry = (rb[1] + rb[3]) / 2;
  const fits = (x, y, z) => mzArtFits(w, vh, gap, all, x, y, z);
  const near = (c, v) => (a, b) => Math.abs(a - c) - Math.abs(b - c);
  const above = z => {   // お米の 頭の 上。まん中 から 近い 順
    const y = Math.floor(rb[1] - gap - z), xs = [Math.round(rx - z / 2)];   // 物の すぐ 横・上は 外がわへ まるめる（まるめて 0.5点 かかると 置けなかった）
    for (const r of obs) xs.push(Math.ceil(r[2] + gap), Math.floor(r[0] - gap - z));
    for (const x of xs.sort(near(rx - z / 2))) if (fits(x, y, z)) return [x, y, z];
    return null;
  };
  const sides = [[rb[2] + gap, w - rb[2]], [rb[0] - gap, rb[0]]].sort((a, b) => b[1] - a[1]);   // 空きの 広い 側 から
  if (Math.abs(sides[0][1] - sides[1][1]) < want / 2 && typeof lean === 'number') sides.sort((a, b) => ((a[0] > rx) === (lean > rx)) - ((b[0] > rx) === (lean > rx)));   // ほぼ 同じ：指・矢印の ない 側 から
  const side = z => {   // お米の 横。お米の 高さに 近い 順
    const ys = [Math.round(ry - z / 2), Math.ceil(rb[1]), Math.floor(rb[3] - z), gap, Math.floor(vh - gap - z)];
    for (const r of obs) ys.push(Math.ceil(r[3] + gap), Math.floor(r[1] - gap - z));
    for (const [edge] of sides) {
      const right = edge > rx, x0 = right ? Math.ceil(edge) : Math.floor(edge - z), xs = [x0];
      for (const r of obs) xs.push(right ? Math.ceil(r[2] + gap) : Math.floor(r[0] - gap - z));
      for (const x of xs.filter(x => (right ? x >= x0 : x <= x0)).sort(near(x0)))
        for (const y of ys.sort(near(ry - z / 2))) if (fits(x, y, z)) return [x, y, z];
    }
    return null;
  };
  let up = null, by = null;
  for (let z = want; z >= min && !up; z = Math.floor(z * 0.95)) up = above(z);
  if (up && up[2] >= want * 0.75) return up;
  for (let z = want; z >= min && !by; z = Math.floor(z * 0.95)) by = side(z);
  return by && (!up || by[2] > up[2]) ? by : up;
}
function drawMzFx(w, cy, T, now, S) {   // 画面の まん中（お米）から はじける。重さで 落ちて うすく なる。S：文字の 大きさの もと（画面の 点）
  if (mapCovered()) { if (mzBanner.t0) mzBanner.t0 = now; for (const p of mzFx) p.t0 = now; return; }   // ごほうびの 窓などが 開いている 間は 待って、とじたら はじめる
  const ba = (now - mzBanner.t0) / 1000;
  if (mzBanner.t0 && ba < 0) { /* サイクル220：ゴールの 止めの 間。★と「ついた〜！」は 止めの あと */ } else if (mzBanner.t0 && ba < MZ_GOAL_FX.bannerSec) {   // ゴールの ★と 時間（さいごの fadeSec で うすく）。「ついた〜！」は お米の 吹き出し
    ctx.globalAlpha = Math.min(1, (MZ_GOAL_FX.bannerSec - ba) / MZ_GOAL_FX.fadeSec);
    const big = Math.round(S * 1.6), y = Math.max(big, cy - S * 3.2) - Math.max(0, 0.3 - ba) * S * 6;   // 画面の 上に はみ出さない
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.font = `bold ${big}px "DotGothic16", sans-serif`; ctx.lineWidth = Math.max(4, big / 5); ctx.strokeStyle = '#1a1a1a'; ctx.fillStyle = '#ffe680';
    if (!mzBanner.said) { mzBanner.said = true; riceSay('ついた〜！', MZ_GOAL_FX.happyMs, 'happy'); }   // 大きな「🏁 ゴール！」の 文字は やめて、お米が 吹き出しで 言う（10/29 店主「文字を 廃止して キャラクターとの 対話」）。窓を とじてから
    if (mzBanner.text) { const sm = Math.round(big * 0.5); ctx.font = `bold ${sm}px "DotGothic16", sans-serif`; ctx.lineWidth = Math.max(3, sm / 4); ctx.fillStyle = '#ffffff'; const ty = cy + T * 1.4; ctx.strokeText(mzBanner.text, w / 2, ty); ctx.fillText(mzBanner.text, w / 2, ty); }
    const gs = mzBanner.gid && (G.spots || []).find(s => s.id === mzBanner.gid), gimg = gs && (giantOf(gs) || spriteOf(gs));   // 着いた名所の 大きな絵（読めて いなければ 描かない）。文字は 足さない
    // サイクル226：前は 絵の まん中を お米の 少し 上（cy − S×3.2）に 置き、絵の 下の 半分が お米の 玉に 1.6秒 かかって いた（お米の 67〜100%）。
    // 絵の 下を お米の 頭（roll.box の 上）より 上に。画面の 上の はし・上の 部品（ズームの ボタン・こよみ など）・次の ゴールの 矢印 にも かからない 所へ。
    // まん中が ふさがって いれば 横へ ずらし、上が せまければ お米の 横へ（mzArtSpot）。どこにも 入らない とき だけ 描かない
    if (gimg) {
      const gi = gimg[0], gap = Math.round(S * 0.25), rb = roll.box || [w / 2 - S, cy - S * 2, w / 2 + S, cy + S], want = Math.round(Math.min(S * 5, w * 0.8));
      const vh = cy * 2, D = mzBanner.demo && mzBanner.demo.w === w && mzBanner.demo.vh === vh ? mzBanner.demo : (mzBanner.demo = { w, vh, r: mzArtDemoAhead() });   // これから 出る 指は 着いた とき（と 大きさが かわった とき）だけ
      const demo = [mzArtDemoShown(), ...D.r].filter(Boolean), obs = [...mzHudRects(now), mzHud.g, mzMap.arrow, ...demo].filter(Boolean);   // 上の 部品・道しるべ・次の ゴールの 矢印・手本の 指
      // サイクル226c（見直し P2）：着いた ときに 決めた 場所を 1.6秒 保つ（前は こま ごとに さがし直して 途中で 2回 とんだ）。画面の 大きさが かわった・あとから 何かが かかる ように なった ときだけ 決め直す
      const K = mzBanner.spot, keep = K && K.w === w && K.vh === vh && K.want === want && mzArtFits(w, vh, 1, [rb, ...obs], K.at[0], K.at[1], K.at[2]) ? K.at : null;   // 保つ ときは あきを 1点まで ゆるす（お米の 息で 頭が 上下して、1点 ずつ とんで いた。サイクル226d：あき 半分 でも 48回に 1回 とんだ）
      const lean = demo.length ? (demo[0][0] + demo[0][2]) / 2 : mzMap.arrow ? (mzMap.arrow[0] + mzMap.arrow[2]) / 2 : undefined;
      const at = keep || mzArtSpot(w, vh, rb, gap, want, Math.round(S * 1.5), obs, lean), gz = at ? at[2] : 0;
      if (at && at !== keep) mzBanner.spot = { at, w, vh, want };
      if (gz > 0) ctx.drawImage(gi, at[0], at[1], gz, gz);
    }
    ctx.globalAlpha = 1;
  } else if (mzBanner.t0) { mzBanner.t0 = 0; mzBanner.gid = ''; mzBanner.spot = null; mzBanner.demo = null; }
  for (let i = mzFx.length - 1; i >= 0; i--) {
    const p = mzFx[i], a = (now - p.t0) / 1000;
    if (a < 0) continue;   // サイクル220：ゴールの 止めの 間は まだ 出さない
    if (a > p.life) { mzFx.splice(i, 1); continue; }
    const x = w / 2 + (p.vx * a) * T, y = cy + (p.vy * a + 4.5 * a * a) * T, q = Math.max(2, Math.round(T / 5));
    ctx.globalAlpha = Math.max(0, 1 - a / p.life);
    // お米つぶは たて長（くるくる 回って はばが かわる）、葉は よこ長、金は 四角。四角（fillRect）だけで 描く
    const f = Math.abs(Math.cos(p.ph + a * (p.spin || 0))), pw = p.k === 'rice' ? Math.max(1, Math.round(q * (0.5 + 0.7 * f))) : p.k === 'leaf' ? Math.round(q * 1.6) : q, ph = p.k === 'rice' ? Math.round(q * 1.7) : p.k === 'leaf' ? Math.max(1, Math.round(q * (0.4 + 0.6 * f))) : q;
    ctx.fillStyle = '#222'; ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, pw + 2, ph + 2);
    ctx.fillStyle = p.c; ctx.fillRect(Math.round(x), Math.round(y), pw, ph);
  }
  ctx.globalAlpha = 1;
}
// にしおサイクル146（F3）：つぎのゴールの札は出さない。下の札と矢印で足りる（want・t0 が 立たないので 札・待ち・縁の 矢印の よけも 働かない）
function drawMzNext(w, cy, U, now) {
  mzNext.want = false; mzNext.t0 = 0; return;
}
const mzHud = { t: -1e9, r: [], g: null };
function mzHudRects(now) {   // 地図の 上に 重なる ボタン・札の 四角（キャンバスの 画素。0.5秒ごとに 測りなおす）
  if (now - mzHud.t < 500) return mzHud.r;
  mzHud.t = now;
  const c = cv.getBoundingClientRect(), k = c.width ? cv.width / c.width : 1;
  const box = e => { const b = e.getBoundingClientRect(); return [(b.left - c.left) * k, (b.top - c.top) * k, (b.right - c.left) * k, (b.bottom - c.top) * k]; }, shown = e => e && !e.hidden && e.getClientRects().length;
  mzHud.r = ['.px-zoom', '#koyomi'].map(q => document.querySelector(q)).filter(shown).map(box).filter(r => r[2] > r[0] && r[3] > r[1]);
  const gd = $('guide'), gr = shown(gd) ? box(gd) : null;   // 道しるべ の 札（ゴールの 絵 だけが よける。矢印の よけ方は かえない）
  mzHud.g = gr && gr[2] > gr[0] && gr[3] > gr[1] ? gr : null;
  return mzHud.r;
}
window.addEventListener('resize', () => { mzHud.t = -1e9; });   // サイクル226b（見直し P3-2）：回す・大きさが かわったら すぐ 測りなおす（0.5秒 古い 四角で よけて いた）
const MZ_TAP_K = 0.5;   // 矢印の「🗺 タップ」の 字の 大きさ（矢印の 大きさ U に かける。U は 24点 から なので 12点 より 大きい。0.36 で 9点ほどの 小さい 字 だった。運営者の声「大きい文字シンプルに」）
// 画面の 外の ゴールへの 矢印が お米に かぶらない ように（にしおサイクル127。自分で 遊んで 分かった：横向き 844×390 では 上の 縁が お米の すぐ 上なので、矢印と 🏁 の 旗が かおりちゃんの 顔に かぶった）：
//   お米の まん中（w/2, cy）から U×3 より 近ければ、上下の 縁なら 横へ（ゴールの ある がわへ）、左右の 縁なら 縦へ ずらす。向き（a）は かえない。純関数
function mzArrowClear(qx, qy, w, cy, vh, U, m, mt, a) {
  const need = U * 3, dx = qx - w / 2, dy = qy - cy;
  if (!(Math.hypot(dx, dy) < need)) return [qx, qy];
  if (qy <= mt + 0.5 || qy >= vh - m - 0.5) {   // 上か 下の 縁：横へ
    const s = Math.sqrt(Math.max(0, need * need - dy * dy)), dir = Math.cos(a) < 0 ? -1 : 1;
    return [Math.max(m, Math.min(w - m, w / 2 + dir * s)), qy];
  }
  const s = Math.sqrt(Math.max(0, need * need - dx * dx)), dir = Math.sin(a) < 0 ? -1 : 1;   // 左か 右の 縁：縦へ
  return [qx, Math.max(mt, Math.min(vh - m, cy + dir * s))];
}
// まちの 版（安城・碧南・岡崎）の 縁の 矢印は、ゴールへ まっすぐ では なく 道すじの 少し 先（MZ_AIM_AHEAD マス先）を 指す。
// 2026-12-12 の 検証（外の 人の 指摘 #031・#003）：矢印は かべの 向こうの ゴールを まっすぐ 指し、水色の 道すじは 別の 向きへ のびて いた。矢印の とおりに 矢印キーで 進むと
// 行き止まりに 入り、岡崎城の 81m 手前（着いたかの 判定は 74m）で 70秒 止まった。道すじを たどれば 6秒で 着く。矢印と 道すじを 同じ 向きに そろえる。
// 道すじが 無い・道すじが 3マス 未満（お米の マスを 入れて。ゴールは すぐ そこ）の ときは これまでどおり ゴールへ まっすぐ。西尾は 変えない
const MZ_AIM_AHEAD = 2;   // 道すじに そって 2マス先：矢印の 向きへ 矢印キーを 押す だけで 着く（はかった：3〜4マス先 だと 角を 切って かべに 当たり 90秒で 着かない。まっすぐ だと 着かない）
// 矢印が 指す 点（地図の マス）：道すじ（めいろの マスの 列。先頭が お米の いる マス）の まん中を つないだ 線の 上で、お米に いちばん 近い 点から 線に そって n マス先。
// お米が マスの さかいを こえる たびに 指す マスが 1つ とんで 矢印が 画面の 縁を とびうつらない ように、マスの 中の 進み ぐあいも 数える：
// 線は 1つ前に いた マス（prev。道すじには もう 無い）の まん中から 引く ので、さかいの 手前 と 向こう・角から 入った すぐ あと でも 同じ 点（行ったり 来たり しても ちらつかない）。
// 近い 点を さがす のは お米の マスに かかる 2本（prev → 先頭・先頭 → 次）だけ（となりの 折り返しの 線へ とばない）。
// 道すじが 3マス 未満（ゴールは すぐ そこ）なら null（これまでどおり まっすぐ）
function mzAimPoint(path, rx, ry, n, K, prev) {   // rx・ry：お米（地図の マス）。K：めいろの 1マスの 大きさ（地図の マス）。prev：1つ前の マス（無ければ null）
  if (!Array.isArray(path) || path.length < 3 || !isFinite(rx) || !isFinite(ry)) return null;
  for (let i = 0; i < path.length && i <= n + 2; i++) if (!Array.isArray(path[i]) || !isFinite(path[i][0]) || !isFinite(path[i][1])) return null;
  const c0 = path[0], c1 = path[1], ux = rx / K - (c0[0] + 0.5), uy = ry / K - (c0[1] + 0.5);   // 先頭の マスの まん中からの ずれ（めいろの マス）
  const fwd = Math.max(0, Math.min(1, ux * (c1[0] - c0[0]) + uy * (c1[1] - c0[1])));   // 先頭 → 次 の 線の 上の 近い 点（0〜1）
  const dF = Math.hypot(ux - (c1[0] - c0[0]) * fwd, uy - (c1[1] - c0[1]) * fwd);
  let f = fwd;
  if (Array.isArray(prev) && Math.abs(prev[0] - c0[0]) + Math.abs(prev[1] - c0[1]) === 1 && !(prev[0] === c1[0] && prev[1] === c1[1])) {
    const bx = prev[0] - c0[0], by = prev[1] - c0[1], back = Math.max(0, Math.min(1, ux * bx + uy * by));   // 先頭 → prev の 線の 上（うしろ向きに 0〜1）
    if (Math.hypot(ux - bx * back, uy - by * back) < dF) f = -back;
  }
  const s = Math.max(0, Math.min(path.length - 1, n + f)), i = Math.min(path.length - 2, Math.floor(s)), t = s - i, a = path[i], b = path[i + 1];
  return [(a[0] + (b[0] - a[0]) * t + 0.5) * K, (a[1] + (b[1] - a[1]) * t + 0.5) * K];
}
// 向きは お米から その 点へ（画面の まん中から では ない：カメラは 先読み・手本の 寄せで お米から ずれる ので、2マス先を 画面の まん中から 見ると うしろ向きに なる ことが ある）
// 向きは 0.2秒 ほどで なめらかに 追う（MZ_AIM_EASE_MS）：1マスごとに 曲がる ジグザグの 道で 角の 内がわを 通る とき（タップの 歩きは 1歩で 地図の 1マス）は、
// 近い 点が 角の 手前の 線から 向こうの 線へ うつり、指す 点が いちどに 動く（はかった：手本を たどる 60秒で 90度の とびが 3回）。
// 矢印が 0.5秒 より 長く 出て いなかった あと・ゴールが かわった あとは すぐ その 向き
const MZ_AIM_EASE_MS = 180;
const mzAimS = { c0: null, prev: null, gid: '', a: null, t: 0 };   // 1つ前に いた マス（道すじの 先頭が となりへ 動いた とき だけ。とんだ・ゴールが かわった ときは 忘れる）と、いま 出して いる 向き
function mzAimEase(prev, target, dt, tau) {   // prev から target へ 近い ほうの 回り方で 寄せる（dt・tau：ms）。prev が 無い・dt が おかしい ときは target
  if (typeof prev !== 'number' || !isFinite(prev) || !(dt >= 0) || !(tau > 0)) return target;
  const d = Math.atan2(Math.sin(target - prev), Math.cos(target - prev)), a = prev + d * (1 - Math.exp(-dt / tau));
  return Math.atan2(Math.sin(a), Math.cos(a));
}
function mzAimPrev(st, path, gid) {   // st を 書きかえて、いまの prev（無ければ null）を 返す
  const c0 = path && path[0];
  if (!Array.isArray(c0)) { st.c0 = st.prev = null; return null; }
  if (st.gid !== gid) { st.gid = gid; st.c0 = null; st.prev = null; }
  if (!st.c0 || st.c0[0] !== c0[0] || st.c0[1] !== c0[1]) {
    st.prev = st.c0 && Math.abs(st.c0[0] - c0[0]) + Math.abs(st.c0[1] - c0[1]) === 1 ? st.c0 : null;
    st.c0 = [c0[0], c0[1]];
  }
  return st.prev;
}
function mzRouteAim(gt, now) {   // 向き（ラジアン）か null。now を わたすと なめらかに 追う（わたさなければ その 場所の 向き そのもの）
  if (!(typeof cityEd === 'function' && cityEd())) return null;
  if (!gt || rp.x === null || mzRt.gid !== (gt.id || gt.name)) return null;   // 道すじが いまの ゴールの もの で ない 間は まっすぐ
  const keep = typeof now === 'number' && mzAimS.a !== null && mzAimS.gid === mzRt.gid && now - mzAimS.t < 500;   // gid は 下の mzAimPrev が 書きかえる 前に 見る
  const q = mzAimPoint(mzRt.path, rp.x, rp.y, MZ_AIM_AHEAD, MZ_K, mzAimPrev(mzAimS, mzRt.path, mzRt.gid));
  if (!q) return null;
  const dx = q[0] - rp.x, dy = q[1] - rp.y;
  if (Math.hypot(dx, dy) < 0.5) return null;
  const raw = Math.atan2(dy, dx);
  if (typeof now !== 'number') return raw;
  const a = keep ? mzAimEase(mzAimS.a, raw, now - mzAimS.t, MZ_AIM_EASE_MS) : raw;
  mzAimS.a = a; mzAimS.t = now;
  return a;
}
function drawMzGoal(gt, ox, oy, T, w, vh, cy, dpr, now) {
  const p = toTile(gt.lat, gt.lng), ex = ox + p.x * T, ey = oy + p.y * T, U = Math.min(Math.max(T, Math.round(24 * dpr)), Math.round(32 * dpr)), pulse = (Math.sin(now / 260) + 1) / 2;   // U：絵の 大きさの もと（地図を 小さく していても 見える 大きさ。大きく しても 画面の 32点まで）
  // 数字は まっすぐの 距離（店主 2026-12-06「はい」。下の 帯と 同じ。めいろの 道のりは 出さない）
  const far = Math.hypot(p.x - (rp.x === null ? p.x : rp.x), p.y - (rp.y === null ? p.y : rp.y)) * TILE_M;
  const dist = far < 1000 ? `${Math.round(far / 10) * 10}m` : `${(far / 1000).toFixed(1)}km`;
  mzMap.goalLab = null; mzMap.ring = null;
  const label = (t, x, y, size, col) => { ctx.font = `bold ${size}px "DotGothic16", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(3, size / 4); ctx.strokeStyle = '#1a1a1a'; ctx.strokeText(t, x, y); ctx.fillStyle = col; ctx.fillText(t, x, y); };
  const flag = (x, y, s) => {   // 白黒の 市松の 旗（x, y：さおの 下）
    const q = Math.max(1, Math.round(s / 8));
    ctx.fillStyle = '#1a1a1a'; ctx.fillRect(Math.round(x) - q, Math.round(y - s * 1.1), q * 2 + 1, Math.round(s * 1.1));
    ctx.fillStyle = '#5a3a1a'; ctx.fillRect(Math.round(x), Math.round(y - s * 1.1), q, Math.round(s * 1.1));
    const fw = s * 0.9, fh = s * 0.6, cw = fw / 4, ch = fh / 3, fx = x + q, fy = y - s * 1.1;
    ctx.fillStyle = '#1a1a1a'; ctx.fillRect(Math.round(fx), Math.round(fy) - q, Math.round(fw) + q, Math.round(fh) + 2 * q);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { ctx.fillStyle = (i + j) % 2 ? '#1a1a1a' : '#ffffff'; ctx.fillRect(Math.round(fx + i * cw), Math.round(fy + j * ch), Math.ceil(cw), Math.ceil(ch)); }
  };
  if (ex >= 0 && ey >= 0 && ex <= w && ey <= vh) {
    const r = Math.max(U * 0.8, G.reachOf(gt) / TILE_M * T) * (0.92 + pulse * 0.12);
    ctx.lineWidth = Math.max(3, U * 0.16);
    ctx.strokeStyle = 'rgba(26,26,26,.75)'; ctx.beginPath(); ctx.arc(ex, ey, r, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = Math.max(2, U * 0.1); ctx.strokeStyle = `rgba(255,213,79,${0.6 + pulse * 0.4})`; ctx.beginPath(); ctx.arc(ex, ey, r, 0, Math.PI * 2); ctx.stroke();
    flag(ex, ey - U * 0.3, U * 1.3);
    { const R = Math.max(U * 0.8, G.reachOf(gt) / TILE_M * T) * 1.04 + U * 0.16; mzMap.ring = [ex - R, Math.min(ey - R, ey - U * 0.3 - U * 1.3 * 1.1 - U * 0.2), ex + R, ey + R]; }   // サイクル208：輪と 旗の わく（ふくらむ いちばん 外。知らせが よける。mzToastDodge）
    const gg = G.glowGoal;
    if (gg && gg.id === gt.id) {   // 光るゴール（時限）：金色の ふちが 脈打つ。ゴールの 外がわに もう 1つ 輪
      ctx.lineWidth = Math.max(2, U * 0.12); ctx.strokeStyle = `rgba(255,236,150,${0.35 + pulse * 0.6})`; ctx.beginPath(); ctx.arc(ex, ey, r + U * (0.25 + pulse * 0.2), 0, Math.PI * 2); ctx.stroke();
    }
    // 文字は 画面の はしで 切れない ように、まん中を 内がわへ ずらす（ゴールが 画面の はしに あると、名前の 頭が 切れて 読めなかった）
    const inside = (t, size) => { ctx.font = `bold ${size}px "DotGothic16", sans-serif`; const hw = ctx.measureText(t).width / 2 + Math.max(3, size / 4); return Math.max(hw, Math.min(w - hw, ex)); };
    const gs = Math.round(U * 0.62), bob = pulse * U * 0.12;
    // 旗の 上に 入らない（ゴールが 画面の 上の ほう。時計の 札の 下まで）ときは 旗の 下に（大きく した 名前が 画面の 上で 切れていた）
    const below = ey - U * 2.9 - gs * 0.6 < Math.round(MZ_CLOCK_PX * dpr * 2.35), yG = below ? ey + U * 1.55 : ey - U * 2.9 - bob, yN = below ? ey + U * 0.95 : ey - U * 2.15 - bob;
    if (false) { label('ゴール', inside('ゴール', gs), yG, gs, '#ffe680');
    let nm = gt.name || ''; const ns = Math.round(U * 0.56);   // 名前も 大きく（0.45 → 0.56。運営者の声「大きい文字シンプルに」2026-10-27）
      ctx.font = `bold ${ns}px "DotGothic16", sans-serif`; while (nm.length > 2 && ctx.measureText(nm).width > w * 0.8) nm = nm.slice(0, -2) + '…';   // 名所の 名前も（どこが ゴールか 名前で 分かる。長い 名前は「…」）
      if (nm) { const nx = inside(nm, ns), hw = ctx.measureText(nm).width / 2; label(nm, nx, yN, ns, '#ffffff'); mzMap.goalLab = { x0: nx - hw, x1: nx + hw, w, ex, nm, y: Math.round(yN), ns }; } }   // 名前・距離の 字は 描かない（2026-11-03）。goalLab は null のまま
    mzMap.arrow = null; mzNext.arrowDim = false;
    return;
  }
  // 上の 縁は、時計の 札（かかしの のこりの 札まで）より 下に（上に ゴールが あると、矢印と 旗が 時計の 札や 左上の 札に 重なっていた）
  const aim = mzRouteAim(gt, now);   // まちの 版：お米から 道すじの 少し 先への 向き（無ければ これまでどおり ゴールへ まっすぐ）
  const a = aim === null ? Math.atan2(ey - cy, ex - w / 2) : aim, m = U * 1.6, S = Math.round(MZ_CLOCK_PX * dpr), mt = Math.max(m, S * (2.35 + 1.9 * ((mzScare.until > now) + (mzSpring.until > now))) + U * 1.3);   // 矢印の 先（U×1.1 と ふくらみ）まで 札の 下
  const px = Math.min(Math.abs((w / 2 - m) / Math.cos(a)), Math.abs(Math.max(U, Math.sin(a) < 0 ? cy - mt : vh - m - cy) / Math.sin(a)));
  let qx = w / 2 + Math.cos(a) * px, qy = cy + Math.sin(a) * px;
  const k = 1 + pulse * 0.08, R = U * 1.25;
  // 右上の ボタン（せかいちず・大きさ）・🌀・左上の こよみの 札に 重なる ときは、縁に そって 上か 下へ ずらす（ボタンの 下に かくれて、タップも ボタンに とられていた）
  if (!rec) for (const r of mzHudRects(now)) {
    if (!(qx + R > r[0] && qx - R < r[2] && qy + R > r[1] && qy - R < r[3])) continue;
    const down = r[3] + R, up = r[1] - R;
    qy = down <= vh - m && (up < mt || down - qy <= qy - up) ? down : Math.max(mt, up);
  }
  [qx, qy] = mzArrowClear(qx, qy, w, cy, vh, U, m, mt, a);   // にしおサイクル127：お米に かぶらない ように 縁に そって ずらす（横向きの 画面で 矢印と 旗が 顔に かぶっていた）
  mzMap.pin = [qx, qy, R, a];   // 矢印の 位置（テスト用）
  // 「🏁 つぎの ゴール」の 札（同じ こまで 先に 描く）に 矢印が かかる 間は うすく 描く（向きは 見えて、札の 字は 読める。
  //   自分で 遊んで 分かった：スマホを 横に した 740×360 で、上の ゴールの 矢印が 札の「つぎの」の 字に かぶって 読めなかった）
  const nb0 = mzNext.at === now && mzNext.box;
  mzNext.arrowDim = !!nb0 && qx + R * k > nb0[0] && qx - R * k < nb0[2] && qy + R * k > nb0[1] && qy - R * k < nb0[3];
  ctx.save(); if (mzNext.arrowDim) ctx.globalAlpha *= 0.3;
  ctx.translate(qx, qy); ctx.rotate(a); ctx.scale(k, k);   // 大きな 矢印（ゴールの ほうへ）
  // 後ろに 切れこみの ある 矢じり（自分で 遊んで 分かった：正三角形に 近い 三角だと、ななめの とき どの 角が 先か 分からず、北東の ゴールで 左向きに 見えた）
  const dart = (t, b, h, n) => { ctx.beginPath(); ctx.moveTo(U * t, 0); ctx.lineTo(-U * b, -U * h); ctx.lineTo(-U * n, 0); ctx.lineTo(-U * b, U * h); ctx.closePath(); ctx.fill(); };
  ctx.fillStyle = '#1a1a1a'; dart(1.2, 0.55, 0.8, 0.15);
  ctx.fillStyle = '#ffd54f'; dart(0.9, 0.36, 0.55, 0.02);
  ctx.restore();
  const bx = qx - Math.cos(a) * U * 1.5, by = qy - Math.sin(a) * U * 1.5;   // 矢印の 内がわに 🏁 と 道のり
  // 「🏁 つぎの ゴール」の 札（同じ こまで 先に 描く）に 重なる 間は 🏁 と 道のりを 描かない（札にも「めいろで 2.0km」が ある。
  // 自分で 遊んで 分かった：360×640 で 縁の「2.0km」と 旗が 札の 名前の 行に かぶって 読めなかった）。矢印は 残す（向きは 分かる）
  const nb = mzNext.at === now && mzNext.box, labHide = !!nb && bx - U * 1.2 < nb[2] && bx + U * 2.2 > nb[0] && by - U * 1.0 < nb[3] && by + U * 1.0 > nb[1];
  mzNext.labHide = labHide;
  if (!labHide) {
    flag(bx - U * 0.45, by + U * 0.15, U * 0.7);
    // 道のりの 字は 描かない（2026-11-03）
  }
  if (rec) { mzMap.arrow = null; return; }   // Godot で 描く ときは 矢印の タップを 受けない
  mzMap.arrow = [Math.min(qx, bx) - U * 1.3, Math.min(qy, by) - U * 1.3, Math.max(qx, bx) + U * 1.3, Math.max(qy, by) + U * 1.3];
}
const mzMap = { arrow: null, pin: null, ring: null, tapped: false };   // 縁の 矢印（ゴールまでの めいろ図は 2026-10-29 に なくした）
try { mzMap.tapped = localStorage.getItem('nsg_mz_arrow_tap') === '1'; } catch (e) { /* noop */ }
// 縁の 矢印を タップすると せかいちず（本当の 地図・地名つき）を、お米と ゴールが 両方 入る ように 開く（運営者の声「ゴールがどこなのかわからない」）。せかいちずには ゴールの 🏁 と 名前と、お米からの 点線
function mzGoalWorld() {
  setWorld(true);
  G.toast('🌏 ゴールは 🏁 の 所（👣 で めいろに もどる）');
}
if (TATE) mzGoalWorld = TATE.hint;   // せかいちずの かわり
// ゆるい めいろの 生け垣：道すじを 太い 線で なぞって、外がわの 帯（MZ_HEDGE）を 生け垣に、内がわ（MZ_HALF）を くりぬいて 通路に する。
// 重ねた 絵（くりぬき）を 使うので 下絵に 描いて から 貼る。下絵は 地図の 1/8 マスを 1点に した 小さな 絵（ドット絵の 地図に そろい、スマホでも 軽い）。影は 右下へ ずらした 帯
const mzLayer = { a: null, b: null, c: null, pats: null, key: '', geo: null };
function mzLayerCtx(k, w, h, q, sx, sy, m) {   // q：下絵の 1点が 画面の 何点か・(sx, sy)：下絵の 左上が 画面の どこか
  let c = mzLayer[k];
  if (!c) c = mzLayer[k] = document.createElement('canvas');
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  const x = c.getContext('2d');
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, w, h);
  x.setTransform(1 / q, 0, 0, 1 / q, -sx / q, -sy / q); x.transform(m.a, m.b, m.c, m.d, m.e, m.f);   // 画面の 座標で 描ける ように
  x.lineCap = x.lineJoin = 'round';
  return x;
}
// 西尾らしい 生け垣（2026-10-26 店主「西尾らしさの生垣」）：マスの まわり（地図の 5×5 マス）を 見て 生け垣の 種類を かえる
// ・茶畑の そば → 丸く 刈りこんだ 茶の木（西尾の 抹茶）・川や 池の そば → 石垣・西尾城跡から 800m 以内の 町なか → 黒塀（城下町）・そのほか → いつもの 生け垣
// ・地区ごと（店主「地区ごとの生垣も」。地区は その場所に いちばん 近い 注目スポットの 地区＝dots.js の areaOf。地区の 紹介 areas.json に そろえる）：
//   一色 → 漁網の 垣（漁港・うなぎの 養殖池。水の そばも 網）・吉良 → 土手（堤防づくりの 名君）・幡豆 → 松の 垣（三ヶ根山と 国定公園の 海べ）・佐久島 → 黒塀（島の 黒壁の 集落）
// ・田んぼの そば → 稲の 垣（店主「さらに西尾らしく」。西尾は 田んぼの 町。こよみの 田んぼと そろえて 青田・水田は 緑の 稲、実りは 黄金の 穂、刈田・田おこしは はざ掛けの 稲わら）
// 生け垣に 当たって 舞う くず（[こい, うすい]）：いつもの=若葉・茶の木=茶の 葉・石垣=小石・黒塀=木くず・網=糸くず・土手=土くれ・松=松葉・田んぼ=わら
const MZ_BITS = { ike: ['168,222,104', '236,244,150'], cha: ['86,140,52', '150,196,90'], ishi: ['150,146,136', '204,200,188'], kuro: ['96,70,46', '156,116,78'], ami: ['228,220,196', '120,156,176'], dote: ['140,106,70', '190,154,108'], matsu: ['62,112,62', '124,164,84'], ine: ['214,190,110', '238,222,160'] };
const MZ_STYLES = ['ike', 'cha', 'ishi', 'kuro', 'ami', 'dote', 'matsu', 'ine'], MZ_CASTLE_R = 800 / TILE_M;
const MZ_AREA_STYLE = { isshiki: 'ami', kira: 'dote', hazu: 'matsu', sakushima: 'kuro' };
// 地区は いちばん 近い 町名（住所）で きめる：合併の あとも 住所に のこる「一色町○○」「吉良町○○」、幡豆は 東幡豆町・西幡豆町・寺部町・鳥羽町。
// （いちばん 近い 注目スポットの 地区＝dots.js の areaOf では、地区の 境の 町の 6%（南の 鵜ケ池町・善明町、東の 駒場町 など）が となりの 地区に なった。2026-10-26 しらべ）
const MZ_HAZU = /^(東幡豆町|西幡豆町|寺部町|鳥羽町|幡豆町)/;
let mzTownsN = -1, mzTownsNishio = [];
function mzArea0(cx, cy) {   // マスの 地区（西尾市の 中だけ。わからなければ ''）。null：まだ わからない（町名・名所・地区の しくみが 読めて いない）
  if (!G.cityAt) return null;
  const ll = toLatLng((cx + 0.5) * MZ_K, (cy + 0.5) * MZ_K), c = G.cityAt(ll.lat, ll.lng);
  if (!c || c.name !== '西尾市') return '';
  if (mzTownsN !== towns.length) { mzTownsN = towns.length; mzTownsNishio = towns.filter(t => t[3] === '西尾市'); }
  const px = (cx + 0.5) * MZ_K, py = (cy + 0.5) * MZ_K;
  let best = null, bd = 200 * 200;   // 1.6km 以内の 町名
  for (const t of mzTownsNishio) { const d = (t[0] - px) * (t[0] - px) + (t[1] - py) * (t[1] - py); if (d < bd) { bd = d; best = t[2]; } }
  if (best) return /^一色町佐久島/.test(best) ? 'sakushima' : /^一色町/.test(best) ? 'isshiki' : /^吉良町/.test(best) ? 'kira' : MZ_HAZU.test(best) ? 'hazu' : 'nishio';
  const D = window.NISHIO_DOTS;   // 町名が ない 所（田畑・山の 中・町名が まだ 読めて いない）は 注目スポットで
  if (!towns.length || !D || !D.areaOf || !G.spots || !G.spots.length) return null;
  return D.areaOf(ll.lat, ll.lng);
}
const mzStyleC = new Map();
let mzCastle = null;
function mzStyle(cx, cy) {
  const k = cx + ',' + cy;
  let v = mzStyleC.get(k);
  if (v) return v;
  let tea = 0, water = 0, town = 0, paddy = 0, unread = 0;
  for (let j = -1; j <= MZ_K; j++) for (let i = -1; i <= MZ_K; i++) {
    const c = codeAt(cx * MZ_K + i, cy * MZ_K + j);
    if (c === C.X) unread++; else if (c === C.E) tea++; else if (c === C.A) water++; else if (c === C.T || c === C.Q || c === C.B) town++; else if (c === C.F || c === C.U) paddy++;
  }
  if (!mzCastle) { const sp = (G.spots || []).find(p => p.id === 'f-nishio-castle'); if (sp) mzCastle = toTile(sp.lat, sp.lng); }
  const castle = mzCastle && Math.hypot((cx + 0.5) * MZ_K - mzCastle.x, (cy + 0.5) * MZ_K - mzCastle.y) < MZ_CASTLE_R;
  const area = mzArea0(cx, cy), as = area && MZ_AREA_STYLE[area];
  v = tea >= 3 ? 'cha' : water >= 4 ? (as === 'ami' ? 'ami' : 'ishi') : as || (castle && town >= 6 ? 'kuro' : paddy >= 10 ? 'ine' : 'ike');   // 田んぼ：まわり 25マス（5×5）の うち 10マス 以上
  if (!unread && mzCastle && area !== null) mzStyleC.set(k, v);   // 地図・名所・地区が わかってから おぼえる（まだなら あとで きめなおす）
  return v;
}
// ミズ・パックマン式：行き先（ゴール）が かわると 生け垣の 色が かわる。ゴールの 名前（id）の 文字コードの 合計 % 4 で きまる（同じ 行き先なら いつも 同じ色・ゴールが 無ければ 0）。0 は 従来の 緑。いつもの 生け垣（ike）と 直角めいろの 緑の 壁だけ（茶の木・石垣・黒塀などは 土地の 種類なので そのまま）
const MZ_WALL_THEMES = [['#2f7a58', '#256548', '#3d9168', '#5aac7c'], ['#2a7a7a', '#1f6262', '#36908f', '#58aeab'], ['#24566e', '#1b4560', '#306a84', '#5088a2'], ['#6a7d2c', '#55671f', '#7f943a', '#a2b858']];   // [基調, こい葉, うすい葉, てかり]
function mzWallTheme() {
  const id = String(mzRt.gid || '');
  let n = 0;
  for (let i = 0; i < id.length; i++) n += id.charCodeAt(i);
  return n % 4;
}
const mzWallCols = () => MZ_WALL_THEMES[mzWallTheme()];   // 壁の 色は ここから（基調・こい葉・うすい葉・てかり）
function mzHedgePat(x, ox, oy, T, style = 'ike') {   // 生け垣の 葉っぱの 模様（16×16 点・地図に くっついて 動く）。春は ところどころ つつじの 花
  const spring = mapSeason() === 0, wc = mzWallCols(), key = style + (spring ? 's' : 'n') + (style === 'ine' ? PADDY_TILE : '') + (style === 'ike' ? mzWallTheme() : '');   // 稲の 垣は 田んぼの ようすごとに
  if (!mzLayer.pats) mzLayer.pats = {};
  if (!mzLayer.pats[key]) {
    const c = document.createElement('canvas'); c.width = c.height = 16;
    const g = c.getContext('2d'), px = (col, a, b, w = 1, h = 1) => { g.fillStyle = col; g.fillRect(a, b, w, h); };
    let h = 2463534242;
    const rn = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; };
    if (style === 'cha') {   // 茶の木：丸く 刈りこんだ 明るい 黄緑の 株（帯は 細いので 形より 色で わかる ように）
      px('#4f9a32', 0, 0, 16, 16);
      for (let i = 0; i < 46; i++) { const r = rn(); px(r < 0.35 ? '#2e6a24' : r < 0.8 ? '#7cbf45' : '#b4e070', (rn() * 16) | 0, (rn() * 16) | 0, 1 + (rn() < 0.4), 1); }   // 影の 葉・葉・新芽
      for (let i = 0; i < 4; i++) px('#7a5a3a', (rn() * 16) | 0, (rn() * 16) | 0);   // 株の あいだの 土
    } else if (style === 'ishi') {   // 石垣：大きさの ちがう 石を 組んだ 灰色の 壁
      px('#7a7c74', 0, 0, 16, 16);   // 目地（黒塀と まちがえない ように 明るめの 灰色）
      for (const [a, b, w, hh] of [[0, 0, 6, 4], [7, 0, 9, 4], [0, 5, 4, 5], [5, 5, 6, 5], [12, 5, 4, 5], [0, 11, 8, 5], [9, 11, 7, 5]]) { px('#acaea3', a, b, w - 1, hh - 1); px('#d2d4c8', a, b, w - 1, 1); px('#909288', a + w - 2, b + 1, 1, hh - 2); }
    } else if (style === 'ami') {   // 漁網の 垣（一色）：杭に かけた 青緑の 網と、だいだいの 浮き
      px('#2d5f6e', 0, 0, 16, 16);
      for (let i = 0; i < 16; i++) { px('#8ec3cc', i, (i * 2) % 16); px('#8ec3cc', i, (31 - i * 2) % 16); px('#5f97a3', i, (i * 2 + 8) % 16); }   // 網目
      for (const [a, b] of [[3, 2], [11, 10]]) { px('#ff8a3c', a, b, 2, 2); px('#ffd0a0', a, b); }   // 浮き
    } else if (style === 'dote') {   // 土手（吉良）：土の 堤に 芝
      px('#8a6a44', 0, 0, 16, 16);
      for (let i = 0; i < 40; i++) { const r = rn(); px(r < 0.5 ? '#6aa84f' : r < 0.75 ? '#4f8a3a' : '#a5845a', (rn() * 16) | 0, (rn() * 16) | 0, 1 + (rn() < 0.5), 1); }
    } else if (style === 'matsu') {   // 松の 垣（幡豆）：こい 緑の 枝葉と 茶色の 幹
      px('#1f4a36', 0, 0, 16, 16);
      for (let i = 0; i < 36; i++) { const r = rn(); px(r < 0.5 ? '#2f6448' : r < 0.85 ? '#4a8a5e' : '#7a5236', (rn() * 16) | 0, (rn() * 16) | 0, 2, 1); }
    } else if (style === 'ine') {   // 稲の 垣：こよみの 田んぼに あわせる
      if (PADDY_TILE === 'gold') {   // 実り：黄金の 穂が 頭を たれる
        px('#a8892e', 0, 0, 16, 16);
        for (let i = 0; i < 44; i++) { const r = rn(); px(r < 0.3 ? '#8a6f22' : r < 0.8 ? '#d8b84e' : '#f0d878', (rn() * 16) | 0, (rn() * 16) | 0, 1, 1 + (rn() < 0.6)); }   // 穂の かげ・穂・てかり
      } else if (PADDY_TILE === 'stubble' || PADDY_TILE === 'soil') {   // 刈田・田おこし：はざ掛け（木の 横木に 稲わらの 束）
        px('#8a6a44', 0, 0, 16, 16);
        for (let a = 0; a < 16; a += 8) px('#5a3e26', 0, a + 1, 16, 1);   // 横木
        for (let a = 0; a < 16; a += 2) for (const b of [2, 10]) { px('#d8c27a', a, b, 1, 4); px('#b89a52', a + 1, b, 1, 4); }   // 稲わらの 束
      } else {   // 青田・水田：すじに ならんだ 緑の 稲
        px('#4f8a2e', 0, 0, 16, 16);
        for (let a = 0; a < 16; a += 3) for (let b = 0; b < 16; b++) if (rn() < 0.8) px(rn() < 0.6 ? '#7cbf45' : '#9ad25e', a, b, 1, 1);   // 株の すじ
        for (let i = 0; i < 10; i++) px('#3a6e22', (rn() * 16) | 0, (rn() * 16) | 0);
      }
    } else if (style === 'kuro') {   // 黒塀：焼き杉の 板の 黒と、ところどころ しっくいの 白い 笠
      px('#2a2724', 0, 0, 16, 16);
      for (let a = 0; a < 16; a += 4) { px('#3a3530', a, 0, 1, 16); px('#1c1a18', a + 3, 0, 1, 16); }
      for (let i = 0; i < 12; i++) px('#4a443d', (rn() * 16) | 0, (rn() * 16) | 0, 1, 2);   // 木目
      px('#8f877a', 0, 0, 16, 1); px('#5a544b', 0, 1, 16, 1);   // 笠の 瓦（白い しまに 見えない ように 暗めに）
    } else {
      px(wc[0], 0, 0, 16, 16);
      for (let i = 0; i < 70; i++) { const r = rn(); g.fillStyle = r < 0.4 ? wc[1] : r < 0.8 ? wc[2] : wc[3]; g.fillRect((rn() * 16) | 0, (rn() * 16) | 0, 1 + (rn() < 0.3), 1); }   // こい葉・うすい葉・てかり
      if (spring) for (let i = 0; i < 3; i++) { const fx = (rn() * 14) | 0, fy = (rn() * 14) | 0; g.fillStyle = '#f07aa0'; g.fillRect(fx, fy, 2, 2); g.fillStyle = '#ffd0e0'; g.fillRect(fx, fy, 1, 1); }
    }
    mzLayer.pats[key] = { c, p: null };
  }
  const P = mzLayer.pats[key];
  P.p = x.createPattern(P.c, 'repeat');
  if (P.p && P.p.setTransform && window.DOMMatrix) P.p.setTransform(new DOMMatrix().translate(ox, oy).scale(T / 8));   // 模様の 1点 ＝ 地図の 1/8 マス
  return P.p;
}
function drawMaze(tx0, ty0, tx1, ty1, ox, oy, T) {
  if (typeof v3On !== 'undefined' && v3On) return;   // 立体の 層が 描く
  if (rec) { drawMazeGrid(tx0, ty0, tx1, ty1, ox, oy, T); return; }   // Godot で 描く 試作：記録係は くりぬきの 絵を 送れないので、これまでの 生け垣
  const c0 = Math.floor(tx0 / MZ_K) - 1, r0 = Math.floor(ty0 / MZ_K) - 1, c1 = Math.ceil(tx1 / MZ_K), r1 = Math.ceil(ty1 / MZ_K), S = MZ_K * T;
  const m = ctx.getTransform(), live = mzSoft.dv !== 0 && mazeOn(), dk = mazeOn() && mzSoft.dent > 0.01 ? [mzSoft.dent.toFixed(2), mzSoft.x.toFixed(1), mzSoft.y.toFixed(1)].join('/') : '';   // ぷるぷる ゆれて いる 間は 毎こま 描く。おさまった へこみ（押しつけた まま）は 下絵に 入れて 使い回す
  // 下絵の 使い回し：画面の 位置・大きさ・読めた 区域・参道・生け垣の 種類・季節が 同じで、生け垣が へこんで いなければ、前の 下絵を そのまま 貼る（止まって いる 間の 重さを へらす）
  const key = [ox, oy, T, ctx.canvas.width, ctx.canvas.height, m.a, m.b, m.c, m.d, m.e, m.f, mzCurveC.key, mzStyleC.size, mapSeason(), dk, mzWallTheme()].join();
  if (!live && key === mzLayer.key) { mzBlit(); return; }
  const blocks = [], net = new Path2D(), nets = {};
  let n = 0;
  for (let cy = r0; cy <= r1; cy++) for (let cx = c0; cx <= c1; cx++) {
    const ty = mzType(cx, cy);
    if (ty < 0) continue;
    if (ty === 0 && !mzSpotCell(cx, cy)) blocks.push([ox + cx * S, oy + cy * S]);   // 壁の かたまりの 台（地図は 見える こさ。下絵に 描く）
    const cs = mzCurves(cx, cy);
    if (cs && cs.length) {
      const st = mzStyle(cx, cy), sn = nets[st] || (nets[st] = new Path2D());
      for (const q of cs) for (const p of [net, sn]) { p.moveTo(ox + q[0][0] * T, oy + q[0][1] * T); for (let i = 1; i < q.length; i++) p.lineTo(ox + q[i][0] * T, oy + q[i][1] * T); }
      n += cs.length;
    }
  }
  mzLayer.key = live ? '' : key; mzLayer.geo = null;
  if (!n && !blocks.length) return;
  const q = T / 8, sx = (((ox % q) + q) % q) - q, sy = (((oy % q) + q) % q) - q;   // 下絵の 点を 地図の 1/8 マスに そろえる
  const W = Math.ceil((ctx.canvas.width - sx) / q) + 1, H = Math.ceil((ctx.canvas.height - sy) / q) + 1;
  const wo = 2 * (MZ_HALF + MZ_HEDGE) * T, wi = 2 * MZ_HALF * T, u = Math.max(1, Math.round(T / 8)), o = Math.max(1, Math.round(T / 4));
  const L = mzLayerCtx('a', W, H, q, sx, sy, m);
  L.imageSmoothingEnabled = false;
  L.fillStyle = 'rgba(191,218,199,.48)'; for (const [X, Y] of blocks) L.fillRect(X, Y, S, S);   // 壁の かたまりの 台
  L.strokeStyle = '#8da9a0'; L.lineWidth = wo; L.stroke(net);   // 生け垣の 外の 黒い ふち
  L.lineWidth = wo - 2 * u;
  for (const st of MZ_STYLES) if (nets[st]) { L.strokeStyle = mzHedgePat(L, ox, oy, T, st) || mzWallCols()[0]; L.stroke(nets[st]); }   // 葉っぱ・茶の木・石垣・黒塀（マスの まわりで 種類を かえる）
  L.strokeStyle = '#91a5ae'; L.lineWidth = wi + 2 * u; L.stroke(net);   // 通路がわの 黒い ふち
  L.globalCompositeOperation = 'destination-out'; L.lineWidth = wi; L.stroke(net);
  L.globalCompositeOperation = 'source-over'; L.strokeStyle = 'rgba(255,254,248,.48)'; L.stroke(net);   // 実際の地形を透かした白い通路
  const dent = mzSoft.dent > 0.01 && mazeOn() ? [ox + (mzSoft.x + mzSoft.ux * (MZ_TUBE + mzSoft.dent)) * T, oy + (mzSoft.y + mzSoft.uy * (MZ_TUBE + mzSoft.dent)) * T, (MZ_HALF - MZ_TUBE) * T] : null;   // やわらかい 生け垣の へこみ（お米の 形に 押されて のびる）
  if (dent) {
    const a = Math.atan2(mzSoft.uy, mzSoft.ux), stretch = 1 + Math.min(2.6, mzSoft.dent * 10);   // 当たった 所を 中心に 横へ 広く のびる（膜のように。お米の 両わきで しなるのが 見える ように：お米の 真下だけだと 絵に かくれて 見えなかった）
    const glow = Math.min(1, mzSoft.dent / 0.25), gr = dent[2] + 0.35 * T;   // のびて うすく なった 所を 明るく（ぴんと はった 膜）
    L.globalCompositeOperation = 'source-atop'; L.fillStyle = `rgba(200,245,170,${(0.6 * glow).toFixed(2)})`; L.beginPath(); L.ellipse(dent[0], dent[1], gr, gr * stretch, a, 0, Math.PI * 2); L.fill();
    L.fillStyle = '#0d2219'; L.beginPath(); L.ellipse(dent[0], dent[1], dent[2] + u, (dent[2] + u) * stretch, a, 0, Math.PI * 2); L.fill();
    L.globalCompositeOperation = 'destination-out'; L.beginPath(); L.ellipse(dent[0], dent[1], dent[2], dent[2] * stretch, a, 0, Math.PI * 2); L.fill();
    dent.push(a, stretch);
  }
  const B = mzLayerCtx('b', W, H, q, sx, sy, m);
  B.translate(o, o); B.strokeStyle = '#000'; B.lineWidth = wo; B.stroke(net);
  B.globalCompositeOperation = 'destination-out'; B.lineWidth = wi; B.stroke(net);   // 影：右下へ ずらした 生け垣の 帯
  if (dent) { B.beginPath(); B.ellipse(dent[0], dent[1], dent[2], dent[2] * dent[4], dent[3], 0, Math.PI * 2); B.fill(); }
  const C = mzLayer.c || (mzLayer.c = document.createElement('canvas'));
  if (C.width !== W || C.height !== H) { C.width = W; C.height = H; }
  const X = C.getContext('2d'); X.clearRect(0, 0, W, H); X.globalAlpha = 0.13; X.drawImage(mzLayer.b, 0, 0); X.globalAlpha = 0.88; X.drawImage(mzLayer.a, 0, 0);   // 影（うすく）と 生け垣を 小さい 下絵の まま 1枚に（画面の 大きさで 貼るのは 1回だけ。2回 貼ると 1コマの 約16%）
  mzLayer.geo = [sx, sy, W * q, H * q];
  mzBlit();
}
function mzBlit() {   // 生け垣の 下絵を 画面へ（影と 生け垣と 台を 1枚に した もの）
  const g = mzLayer.geo;
  if (!g) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  ctx.drawImage(mzLayer.c, g[0], g[1], g[2], g[3]);
  ctx.restore();
}
function drawMazeGrid(tx0, ty0, tx1, ty1, ox, oy, T) {   // これまでの 直角の めいろの 壁：盤の めいろ（meiro.js）と 同じ 緑の 立った 壁（右下に 影・黒い ふち・上と左の 面に てかり）。壁の かたまりは 緑の 台で うっすら おおう
  const c0 = Math.floor(tx0 / MZ_K) - 1, r0 = Math.floor(ty0 / MZ_K) - 1, c1 = Math.ceil(tx1 / MZ_K), r1 = Math.ceil(ty1 / MZ_K), S = MZ_K * T;
  const lw = Math.max(2, Math.round(T / 2)), u = Math.max(1, Math.round(T / 8)), o = Math.max(1, Math.round(T / 4)), segs = [];
  for (let cy = r0; cy <= r1; cy++) for (let cx = c0; cx <= c1; cx++) {
    const ty = mzType(cx, cy);
    if (ty < 0) continue;
    const X = ox + cx * S, Y = oy + cy * S, go = (x, y) => mzType(x, y) === 1 || mzSpotCell(x, y);   // 入れる マス（通路・名所への 参道）
    if (!go(cx, cy)) { if (ty === 0) { ctx.fillStyle = 'rgba(28,70,52,.4)'; ctx.fillRect(X, Y, S, S); } continue; }   // 台（地図は 見える こさ）
    if (!mzOpen(cx, cy, 1, 0)) segs.push([X + S - lw / 2, Y - lw / 2, lw, S + lw]);
    if (!mzOpen(cx, cy, 0, 1)) segs.push([X - lw / 2, Y + S - lw / 2, S + lw, lw]);
    if (!go(cx - 1, cy) && mzType(cx - 1, cy) >= 0) segs.push([X - lw / 2, Y - lw / 2, lw, S + lw]);   // 左・上は となりが 入れない マスの ときだけ（入れる マスどうしは 左・上の マスが 描く）
    if (!go(cx, cy - 1) && mzType(cx, cy - 1) >= 0) segs.push([X - lw / 2, Y - lw / 2, S + lw, lw]);
  }
  ctx.fillStyle = 'rgba(0,0,0,.32)'; for (const [X, Y, w, h] of segs) ctx.fillRect(X + o, Y + o, w, h);   // 影
  const hi = hedgeImg();
  if (hi && T % 16 === 0) { drawHedges(hi, segs, ox, oy, T, S, lw); return; }   // Blender の 生け垣（読めない あいだと、半端な 大きさの ときは 下の 平らな 壁）
  ctx.fillStyle = '#0d2219'; for (const [X, Y, w, h] of segs) ctx.fillRect(X, Y, w, h);   // 黒い ふち
  ctx.fillStyle = mzWallCols()[0]; for (const [X, Y, w, h] of segs) ctx.fillRect(X + u, Y + u, w - 2 * u, h - 2 * u);   // 緑の 壁（ゴールごとの 色）
  ctx.fillStyle = 'rgba(200,255,220,.55)'; for (const [X, Y, w, h] of segs) { if (w > h) ctx.fillRect(X + u, Y + u, w - 2 * u, u); else ctx.fillRect(X + u, Y + u, u, h - 2 * u); }   // 上・左の 面の てかり
}
// めいろの 生け垣の 絵（Blender：tools/blender/hedge.py → nishio-go/art/hedge.png）
// シート：横の 帯（128×8）・横の 花の 帯・たての 帯（8×128）・たての 花の 帯・かどの 株 4つ（12×12）。帯は 8マスで くり返して つながるので、
// 地図の 位置で 帯を 切りとって 貼る（どんなに 長い 生け垣でも つなぎ目が 出ない）。春（桜の ころ）は ところどころ つつじの 花の 帯と 花の 株
const HEDGE = { img: null, req: false };
function hedgeImg() {
  if (!HEDGE.req) {
    HEDGE.req = true;
    const im = new Image();
    im.onload = () => { HEDGE.img = im; dirty = true; };
    im.onerror = () => { setTimeout(() => { HEDGE.req = false; }, 15000); };   // 読めなければ、しばらくして もう一度
    im.src = 'nishio-go/art/hedge.png';
  }
  return HEDGE.img;
}
function drawHedges(img, segs, ox, oy, T, S, lw) {
  const k = T / 16, LP = 128, spring = mapSeason() === 0, corners = new Map();
  const hash = (a, b, c) => { let h = (a * 73856093) ^ (b * 19349663) ^ (c * 83492791); h = (h ^ (h >>> 13)) * 1274126177; return (h ^ (h >>> 16)) >>> 0; };
  for (const [X, Y, w, h] of segs) {
    const horiz = w > h, gx = Math.round((X + lw / 2 - ox) / S), gy = Math.round((Y + lw / 2 - oy) / S);   // さかいの はじまりの かど（めいろの マスの 番号）
    const flower = spring && hash(gx, gy, horiz ? 1 : 2) % 3 === 0;
    if (horiz) {
      const sy = flower ? 8 : 0;
      for (let x = X; x < X + w - 0.5;) {   // 帯を 地図の 位置で 切りとって、はしまで 来たら 帯の はじめから
        const u = ((Math.round((x - ox) / k) % LP) + LP) % LP, pw = Math.min((LP - u) * k, X + w - x);
        ctx.drawImage(img, u, sy, pw / k, 8, x, Y, pw, h);
        x += pw;
      }
    } else {
      const sx = flower ? 8 : 0;
      for (let y = Y; y < Y + h - 0.5;) {
        const v = ((Math.round((y - oy) / k) % LP) + LP) % LP, ph = Math.min((LP - v) * k, Y + h - y);
        ctx.drawImage(img, sx, 16 + v, 8, ph / k, X, y, w, ph);
        y += ph;
      }
    }
    corners.set(`${gx},${gy}`, [gx, gy]);
    corners.set(horiz ? `${gx + 1},${gy}` : `${gx},${gy + 1}`, horiz ? [gx + 1, gy] : [gx, gy + 1]);
  }
  const P = 12 * k;
  for (const [gx, gy] of corners.values()) {   // かどの 株（生け垣の つなぎ目を かくす）
    const hv = hash(gx, gy, 7), i = spring && hv % 4 === 0 ? 3 : hv % 3;
    ctx.drawImage(img, 20 + i * 14, 20, 12, 12, ox + gx * S - P / 2, oy + gy * S - P / 2, P, P);
  }
}
function mzDentStep(dt) {   // 生け垣の へこみの 絵：お米より 大きく ついていき、はなれると ぷるぷると もどる。お米が 止まって 動きの 処理が 早く おわる こまでも 回す（止まった まま へこみが のこり、毎こま 描きなおして いた。Codex の 指摘）
  if (!mazeOn()) { mzSoft.dent = mzSoft.dv = 0; return; }
  const tg = mzSoft.on ? Math.min(MZ_SOFT_MAX, mzSoft.pen * 2) : 0;
  if (mzSoft.dv === 0 && Math.abs(tg - mzSoft.dent) < 0.02) { if (!mzSoft.on) mzSoft.dent = 0; return; }   // おさまった あとは、押しつけた ままの 小さな ゆらぎ（めりこみが 0.001マスずつ かわる）を 追わない（止まって いるのに 毎こま 描きなおして いた）。はなれたら 小さな へこみも 0 へ（のこって 生け垣が もどらなかった。Codex の 指摘）
  for (let left = Math.min(dt, 0.1); left > 1e-6; left -= 1 / 60) {   // 長い こまは 1/60秒 ずつ（ばねが とびださない ように）
    const h = Math.min(left, 1 / 60);
    mzSoft.dv += (MZ_DENT_K * (tg - mzSoft.dent) - (calmMotion ? 18 : MZ_DENT_C) * mzSoft.dv) * h;   // 動きを へらす 設定の 人には ぷるぷる させない（ねばりを 強く して 1回で もどす。のびるのは 見える）
    mzSoft.dent = Math.max(calmMotion ? 0 : -0.15, Math.min(MZ_SOFT_MAX, mzSoft.dent + mzSoft.dv * h));
  }
  if (Math.abs(mzSoft.dv) < 0.02 && Math.abs(mzSoft.dent - tg) < 0.004) { mzSoft.dent = tg; mzSoft.dv = 0; }   // おさまった（止まった あとも 毎こま 描きなおさない）
}
const rollArea = { key: '', id: '', at: 0 };   // 転がる地区のキャッシュ（タイルが かわる間だけ 地区を しらべなおす。rollStep は 1/120秒でも呼ばれる）
function rollAreaAt(x, y) {
  const key = Math.floor(x) + ',' + Math.floor(y), now = performance.now();
  if (key === rollArea.key && (rollArea.id || now - rollArea.at < 2000)) return rollArea.id;   // 地区が分からなかった（''）ときは 2秒後に しらべなおす（読み込み直後のまま固定しない。Codexレビュー指摘）
  let id = '';
  try { const gz = G['areaZone']; id = gz ? gz(toLatLng(Math.floor(x) + 0.5, Math.floor(y) + 0.5)) || '' : ''; } catch (e) { id = ''; }
  rollArea.key = key; rollArea.id = id; rollArea.at = now;
  return id;
}
function idleRollForce() {   // 眺めるコロコロ（M5）の 力。条件が そろわなければ null（セーブ・ポイント・収集には 触らない）
  const gd = G['guide'], RS = window.nishioRollSync;
  if (!RS || !RS.idleDue || mazeOn() || worldMode || driving || tapS.path.length || mapCovered(false, true)) { idleRoll.on = false; return null; }
  const now = performance.now();
  if (!RS.idleDue((now - idleRoll.last) / 1000, false)) { idleRoll.on = false; return null; }
  const fw = firstWalk();   // はじめてのさんぽの 間は 眺めても「いまの ゴール」だけへ（名所めぐりは 3ゴール以降）
  let tg = null, gobj = null;
  if (gd) {
    const p = toTile(gd.lat, gd.lng);
    if (Number.isFinite(p.x) && Number.isFinite(p.y)) gobj = { x: p.x, y: p.y, key: 'g:' + (gd.id || gd.name || '') };
  }
  const idleSkipAdd = k => { idleRoll.key = k; if (typeof k === 'string' && k.indexOf('g:') === 0) idleRoll.guideKey = k; if (idleRoll.skip.indexOf(k) < 0) { idleRoll.skip.push(k); if (idleRoll.skip.length > 24) idleRoll.skip.shift(); } };
  const failedAll = () => (RS.idleExclude ? RS.idleExclude(idleRoll.skip, idleRoll.fails) : idleRoll.skip.concat(idleRoll.fails.filter(k => idleRoll.skip.indexOf(k) < 0)));   // 着いた/届かなかった 名所の 結合（目標選びで 外す）
  const gEff = (gobj && (idleRoll.guideKey === gobj.key || idleRoll.fails.indexOf(gobj.key) >= 0)) ? null : gobj;   // 済みの 目的地は その回の あいだ えらばない（手動入力で idleTouch が もどす）
  let restarted = false;
  for (let hop = 0; hop < 8; hop++) {   // 目的地や 近くの 名所に 着いていたら その場で つぎへ（着いた ものは skip に ためて まとめて外す。目的地の 次も 名所めぐりで 転がり続ける）
    if (!tg && fw) {
      const ex = failedAll();
      tg = (gEff && ex.indexOf(gEff.key) < 0) ? Object.assign({ guide: true }, gEff) : null;
      if (!tg) { idleRoll.on = false; return null; }
    }
    if (!tg) {
      const list = (G['spots'] || []).map(s => { const p = toTile(s.lat, s.lng); return { x: p.x, y: p.y, key: 's:' + (s.id || s.name) }; });
      const ex = failedAll();
      if (RS.nextIdleTarget) tg = RS.nextIdleTarget(rp.x, rp.y, gEff, list, ex);
      else if (gEff && ex.indexOf(gEff.key) < 0) tg = Object.assign({ guide: true }, gEff);
      else tg = RS.idleTarget(rp.x, rp.y, list, ex);
    }
    if (!tg) {
      if (!fw && !restarted && idleRoll.skip.length) { restarted = true; idleRoll.skip = []; continue; }   // 名所を 一巡したら 履歴を 解放して 巡回を 再開する（目的地の 済みは guideKey で保持。Codexレビュー）
      idleRoll.on = false; return null;
    }
    const guide = tg.guide === true;
    const f = RS.idleForce(rp.x, rp.y, tg.x, tg.y, rp.vx, rp.vy);
    if (f.arrived) {
      idleSkipAdd(tg.key);   // 目的地・名所に 着いた：済みにして つぎの 名所を えらびなおす（転がり続ける）
      tg = null; continue;
    }
    if (!idleRoll.anchor || idleRoll.anchor.key !== tg.key) idleRoll.anchor = { key: tg.key, x: rp.x, y: rp.y, t: now };
    else if (now - idleRoll.anchor.t > 4000) {   // 4秒で 0.5マスも 進めない＝壁の むこう等で 届かない：その目標は 外す
      if (Math.hypot(rp.x - idleRoll.anchor.x, rp.y - idleRoll.anchor.y) < 0.5) {
        idleSkipAdd(tg.key);   // 届かない 目的地も その回は 外して 名所めぐりへ
        idleRoll.fails = RS.idleNoteFail ? RS.idleNoteFail(idleRoll.fails, tg.key) : (idleRoll.fails.indexOf(tg.key) >= 0 ? idleRoll.fails : idleRoll.fails.concat(tg.key));   // 届かなかった 名所は その回のあいだ 覚える（上限なし）
        idleRoll.anchor = null; tg = null; continue;   // 止まらず その場で 次の 名所へ 転がり続ける（ABZÛ）
      }
      idleRoll.anchor = { key: tg.key, x: rp.x, y: rp.y, t: now };
    }
    idleRoll.key = tg.key;
    idleRoll.on = true;
    return f;
  }
  idleRoll.on = false; return null;
}
// サイクル206（はじめの 1分）：スマホを 3〜4度 傾けて 持って いる 人が 道しるべを タップしても、歩きが 1歩で 取り消されて いた
// （傾きで お米が となりの マスへ 転がる → 歩きの 次の マスが となりで なくなる → やめる。8タップで のこり 14マス → 10マス。傾きが ないと ゴールに 着く）。
// 直し：タップ・なぞりで 歩いて いる 間は、傾きの 力が TAP_TILT_OVER より 小さければ 入れない（歩きが 終わったら すぐ もどる）。
// TAP_TILT_OVER 以上に しっかり 傾けたら、歩きを やめて 傾きに まかせる（これまでどおり 傾きが 勝つ）。歩いて いない ときの 転がりは 何も 変えない。
// 0.75 の わけ：tiltCurve の 力は、傾きの 4分の1（ふつうの 設定 12度なら 3度）で 0.65 に とどく（小さな 傾きで 動きだす ための 帯）。
// そこから 上は ゆっくり ふえて、0.75 は 傾きの 46%（びんかん 9度：4.2度・ふつう 12度：5.6度・やさしい 16度：7.4度）。持ち方の ずれ・手の ふるえ（3〜4度＝0.65〜0.69）は とどかない
// サイクル209（はじめの 1分）：4度で 転がって いる とちゅうに タップすると、歩いて いる 間も のこりの いきおい（速さ 3.7マス/秒）で お米が すべり、
// 道から はみ出して 歩きが 取り消される ことが あった（1歩めの 行き先が いまの 位置から 0.6マス 以内だと、下の rollStep の「そこから」の 合わせ（速さ 0）が 起きない ため）。
// 直し：歩きだす とき（tapWalk）に、小さな 傾きなら 速さを 0 に する。TAP_TILT_OVER 以上の 傾きは これまでどおり（歩きは すぐ やめて、いきおいも 傾きも そのまま）
const TAP_TILT_OVER = 0.75;
function tapWalkTilt() {
  if (!tapS.goal) return 1;
  if (Math.hypot(tiltG.x, tiltG.y) < TAP_TILT_OVER) return 0;
  tapWalkStop();
  return 1;
}
// 進む方向と逆に傾けた分だけ減速。横に曲がるときや、手ぶれでは効かせない。
function tiltBrake(vx, vy, x, y) {
  const speed = Math.hypot(vx, vy);
  if (speed < 0.5) return 0;
  const against = -(vx * x + vy * y) / speed;
  return 8.5 * Math.max(0, Math.min(1, (against - 0.3) / 0.7));
}
function rollStep(dt) {
  mzDentStep(dt);
  const t = targetTile();
  const x0 = rp.x, y0 = rp.y;   // この1こま前の位置（人に ぶつかったら ここで止まる）
  if (rp.x === null || (rp.sent && Math.hypot(t.x - rp.sent.x, t.y - rp.sent.y) > 0.6)) {   // はじめ・ほかの動き（おまかせ歩き・タップ・ひとっとび）のあとは、そこから
    if (rp.x !== null && rp.sent && Math.hypot(t.x - rp.sent.x, t.y - rp.sent.y) > 6 && performance.now() - (mzRt.snapT || 0) > 800) mzRt.warp = true;   // めいろを とびこえた（名所の 窓の「ここへ」など）：この ゴールは ★なし
    if (rp.x !== null) walkGlideJump(t.x - rp.x, t.y - rp.y, performance.now()); else walkGlide.x = walkGlide.y = 0;
    Object.assign(rp, { x: t.x, y: t.y, vx: 0, vy: 0, sent: { x: t.x, y: t.y }, tile: `${Math.floor(t.x)},${Math.floor(t.y)}` });
  }
  if (sightBusy() || document.body.classList.contains('jump-open') || (mazeOn() && mapCovered(true, true))) { rp.vx = rp.vy = 0; return; }   // めいろでは ごほうび・きろく などの 窓が 出ている 間も 止める（時計を 止める 間に 進まない）
  if (npcSend) npcSendOff();   // 話を とじた：その人が 行き先のほうへ 押してくれる
  const tk = tapWalkTilt();   // タップ・なぞりで 歩いて いる 間の 小さな 傾きは 入れない（下の tapWalkTilt）
  const ax = tiltG.x * tk + rk.right - rk.left, ay = tiltG.y * tk + rk.down - rk.up;   // 傾きと 矢印キー
  if (Math.hypot(ax, ay) > 0.08) G.notePlayInput();
  if (Math.hypot(ax, ay) > 0.08) idleTouch();   // 手動入力：眺めるコロコロを やめる
  const sl = slopeAt(rp.x, rp.y);   // 坂：下る向きへ ひとりでに転がる（上りは おそくなる）
  const gnd = groundAt(rp.x, rp.y), wxr = WX_ROLL[wxKind()], RS0 = window.nishioRollSync, feel = RS0 && RS0.groundFeel ? RS0.groundFeel(rollAreaAt(rp.x, rp.y)) : { crr: 1, lin: 1 }, crr = ROLL_CRR * gnd.crr * (wxr ? wxr.crr : 1) * feel.crr;   // 地区ごとの 地面の感じ（rollsync.js groundFeel）を タイルの 地面の 上に 掛け算   // 雨・雪の日は すべる   // 道は するする・草や田んぼは もさもさ・砂浜は ずぶずぶ
  const up = rp.vx * sl.x + rp.vy * sl.y < 0 ? 0.6 : 1;   // 上り坂は、下りより ゆるく おそくなる（いきおいで 堤防や 坂を のぼれる）
  const acc = ROLL_ACC * (KP.accel || 1);
  // ころがり抵抗は 押す力の 4わり まで：どの 地面・転がり方・天気でも 小さな 傾きで 動きだす（「ぴたっ」で 砂浜は いくら 傾けても 動かず、草は 14度 いった。めいろで「詰まって 動かない」の もと）
  const cr = Math.min(crr * (KP.crr || 1), acc * 0.4);
  let fx = Math.max(-1, Math.min(1, ax)) * acc + sl.x * up, fy = Math.max(-1, Math.min(1, ay)) * acc + sl.y * up;   // 押す力（傾き・坂）
  const idl = idleRollForce(dt);   // 眺めるコロコロ：無操作が 続いたら 名所へ ゆっくり（手動入力が あれば idleTouch で due にならない）
  if (idl) { fx += idl.fx; fy += idl.fy; }
  const hr = typeof holdRollForce === 'function' ? holdRollForce() : null;   // 押して いる 間 ころがる（下の holdRoll。傾き・矢印キーと 同じ 力の 入り方）
  if (hr && (hr.x || hr.y)) { fx += hr.x * acc; fy += hr.y * acc; G.notePlayInput(); idleTouch(); }
  // 傾けて転がした後だけ、水平で滑らかに制動。歩き・長押し・矢印には引き継がない。
  const sensor = tiltG;
  if (tk && !hr && !idl && !rk.left && !rk.right && !rk.up && !rk.down && mazeOn()) {
    if (ax || ay) sensor.coasting = sensor.on && sensor.n >= 2;
    else if (Math.hypot(rp.vx, rp.vy) < 0.05) sensor.coasting = false;
    const brake = ax || ay ? tiltBrake(rp.vx, rp.vy, ax, ay) : sensor.coasting ? 7.5 : 0;
    fx -= rp.vx * brake;
    fy -= rp.vy * brake;
  } else sensor.coasting = false;
  const fp = Math.hypot(fx, fy);
  let sp = Math.hypot(rp.vx, rp.vy);
  if (sp < (window.nishioRollSync && window.nishioRollSync.STOP_V || 0.05)) {   // 止まっている：押す力が ころがり抵抗より弱ければ 動かない（ゆるい坂では 止まっていられる）
    const c0 = cr;
    if (fp > c0) { rp.vx += fx / fp * (fp - c0) * dt; rp.vy += fy / fp * (fp - c0) * dt; if (typeof ricePhysStart === 'function' && !RICE_AB.light) ricePhysStart(fx, fy, fp - c0); }   // 動きだし：おもい つぶが ぐっと 沈んでから 出る（絵 だけ）
    else if (!mzSoft.on) { rp.vx = rp.vy = 0; return; }   // やわらかい 生け垣に めりこんだ ままの ときは 止めない（ばねで 押しもどす）
  } else {
    const pvx = rp.vx, pvy = rp.vy, PH = typeof RICE_PHYS === 'object' && !RICE_AB.light ? RICE_PHYS : { coast: 1, air: 1 };   // 力を足す前の速度（向きの変わり方の上限に使う）・米つぶの 物理（上の RICE_PHYS）
    rp.vx += fx * dt; rp.vy += fy * dt;
    sp = Math.hypot(rp.vx, rp.vy);
    const RSg = window.nishioRollSync, linK = ROLL_LIN * gnd.drag * (wxr ? wxr.lin : 1) * feel.lin * (KP.lin || 1) * PH.coast, airK = ROLL_AIR * (KP.air || 1) * PH.air;   // ③ 重い 物は 惰性が 長い
    const ns = Math.max(0, Math.min(ROLL_MAX, RSg && RSg.glideSpeed ? RSg.glideSpeed(sp, dt, cr, linK, airK) : sp - (cr + linK * sp + airK * sp * sp) * dt));   // 慣性：刻みをそろえた 減衰。低速は 定数摩擦を 弱めて そっと 止まる（rollsync.js glideSpeed）
    if (sp > 0) { rp.vx *= ns / sp; rp.vy *= ns / sp; }
    const RS = window.nishioRollSync;
    if (RS && RS.limitTurn) { const lt = RS.limitTurn(rp.vx, rp.vy, pvx, pvy, RS.TURN_PER_SEC * dt); rp.vx = lt.vx; rp.vy = lt.vy; }   // 方向転換：向きは 1秒に TURN_PER_SEC rad まで。速さは そのまま 弧を描いて 曲がる（rollsync.js）
    if (RS && RS.limitTurn && typeof ricePhysTurn === 'function' && !RICE_AB.light) { const lt = RS.limitTurn(rp.vx, rp.vy, pvx, pvy, ricePhysTurn(Math.hypot(rp.vx, rp.vy)) * dt); rp.vx = lt.vx; rp.vy = lt.vy; }   // ⑤ 摩擦円 v²/R ≤ μg：速いと 大回り
  }
  const mz = mazeOn(), rb = mz ? (x, y) => mzBlocked(rp.x, rp.y, x, y) : rollBlocked;   // めいろの ときは めいろの 壁だけに 当たる
  const tube = mz ? mzNear(rp.x, rp.y) : null, inTube = !!tube && tube.d <= MZ_TUBE + 0.35;   // ゆるい めいろ：道すじの 筒の 中に いる（壁の かたまりの 中から 出る とき・読めて いない 所では これまでの 当たり）
  let rub = null;   // 筒の ふちに こすれて いる 向き（外向き）
  if (mz && !inTube && !window.__noCornerAssist) {   // 曲がり角アシスト（筒の 中では いらない：カーブに そって すべる）：曲がりたい 向きに 傾けて、その 向きの 通路が 開いていれば、通路の まん中へ すっと 寄せて 入れる（生け垣の かどに ひっかからない）。
    //   寄りきる ころに、いまの 勢いの 一部を 曲がる 向きへ（止まらずに くるっと 曲がれる）。通路の まん中：横は マスの まん中、たては 上下の 当たりの ちがいで 1.4マス目
    const ix = Math.max(-1, Math.min(1, ax)), iy = Math.max(-1, Math.min(1, ay)), cx = Math.floor(rp.x / MZ_K), cy = Math.floor(rp.y / MZ_K), k = Math.min(1, dt * 12);
    const mx = (cx + 0.5) * MZ_K, my = cy * MZ_K + 1.4;
    const sp2 = rp.vx * rp.vx + rp.vy * rp.vy, toY = sp2 > 0.25 ? Math.abs(rp.vx) >= Math.abs(rp.vy) : Math.abs(iy) >= Math.abs(ix);   // 曲がる 向きは 1つだけ（いまの 進む 向きと 直角。止まって いれば 強く 傾けた ほう）。ななめに 傾けても 2つの 寄せが 打ち消しあって 動けなく ならない
    if (toY && Math.abs(iy) > 0.3 && Math.abs(iy) >= Math.abs(ix) * 0.6 && Math.abs(mx - rp.x) < 1.3 && mzOpen(cx, cy, 0, Math.sign(iy))) {
      rp.x += (mx - rp.x) * k;
      if (Math.abs(mx - rp.x) < 0.35 && Math.abs(rp.vx) > Math.abs(rp.vy)) { const t = Math.abs(rp.vx) * 0.4 * k; rp.vy += Math.sign(iy) * t; rp.vx -= Math.sign(rp.vx) * t; }
    }
    else if (!toY && Math.abs(ix) > 0.3 && Math.abs(ix) >= Math.abs(iy) * 0.6 && Math.abs(my - rp.y) < 1.3 && mzOpen(cx, cy, Math.sign(ix), 0)) {
      rp.y += (my - rp.y) * k;
      if (Math.abs(my - rp.y) < 0.35 && Math.abs(rp.vy) > Math.abs(rp.vx)) { const t = Math.abs(rp.vy) * 0.4 * k; rp.vx += Math.sign(ix) * t; rp.vy -= Math.sign(rp.vy) * t; }
    }
  }
  const R = 0.3, RS = R * 0.6;   // つぶの大きさ（マス）。かべは つぶの まん中と 両はしの3か所で調べる（建物の かどに めりこまないように）
  // めいろの 壁（緑の 生け垣。マスの さかいに 0.5マスの 厚み）は、絵の お米（はば 約1.3マス・足もとは まん中より 0.4マス下）に 合わせて 当てる（壁に 食いこんで 見えないように）。
  // 左右は 0.72・下は 0.62・上は 0.42（上の 壁は お米の うしろに 立つので、頭が 少し かさなって 見えるのが しぜん）
  const RX = mz ? 0.72 : R, RD = mz ? 0.62 : R, RU = mz ? 0.42 : R, RSX = mz ? 0.5 : RS, RSY = mz ? 0.4 : RS;
  const hit = (vin, horiz, wet) => {   // かべに当たった：おそければ ぴたっと止まる（押しつけても がたがたしない）。速ければ はね返って ぺたっ。水なら ぽちゃん（やわらかく はね返る）。生け垣なら がさっ（やわらかく はね返る）
    if (vin < ROLL_STICK) return 0;
    bumpFx(vin, horiz, wet, mz);
    return wet ? -0.25 : mz ? -(KP.bounce !== undefined ? KP.bounce * 0.7 : 0.3) : -(KP.bounce !== undefined ? KP.bounce : ROLL_BOUNCE);
  };
  const wetAt = (x, ys, xs) => (xs || [x]).some(px => (ys || []).some(py => codeAt(Math.floor(px), Math.floor(py)) === C.A));   // 当たったのは 水か
  if (inTube) {   // 筒の 中を 転がる：道すじから MZ_TUBE より 外へ 出る ぶんは 筒の ふちへ もどし、外向きの 速さだけ はね返す（なめらかな カーブに そって すべる）
    const ix = Math.max(-1, Math.min(1, ax)), iy = Math.max(-1, Math.min(1, ay)), im = Math.hypot(ix, iy);
    if (tube.d > MZ_TUBE - 0.05 && im > 0.3 && !window.__noCornerAssist) {   // 曲がり角アシスト（ゆるい めいろ版）：曲がりたい 向きに 傾けても 筒の ふちに 押しつける だけの ときは、
      //   その 向きの 通路が この マスか となりの マスに あれば、道すじに そって そちらへ 転がす（まるい 角を まわって 入れる）
      const ux = (rp.x - tube.x) / tube.d, uy = (rp.y - tube.y) / tube.d;
      if ((ix * ux + iy * uy) / im > 0.6) {
        // 縦横が 同じ力なら 縦を 先に（筒の 外の toY と そろえる）。中心の 傾きが きっちり0でも 曲がれるように。
        const dx = Math.abs(ix) > Math.abs(iy) ? Math.sign(ix) : 0, dy = dx ? 0 : Math.sign(iy), cx = Math.floor(rp.x / MZ_K), cy = Math.floor(rp.y / MZ_K);
        let aim = mzOpen(cx, cy, dx, dy) ? [(cx + 0.5 + dx * 0.5) * MZ_K, (cy + 0.5 + dy * 0.5) * MZ_K] : null;
        if (!aim) for (const [ex, ey] of MZ_DIRS) {
          if (ex * dx + ey * dy || !mzOpen(cx, cy, ex, ey) || !mzOpen(cx + ex, cy + ey, dx, dy)) continue;
          if (Math.hypot(rp.x - (cx + 0.5 + ex * 0.5) * MZ_K, rp.y - (cy + 0.5 + ey * 0.5) * MZ_K) < 1) { aim = [(cx + ex + 0.5 + dx * 0.5) * MZ_K, (cy + ey + 0.5 + dy * 0.5) * MZ_K]; break; }   // となりの マスの 曲がり角（さかいの そばに いる とき）
        }
        if (aim) {
          let tx = -uy, ty = ux;
          if (tx * (aim[0] - tube.x) + ty * (aim[1] - tube.y) < 0) { tx = -tx; ty = -ty; }
          const k = acc * Math.min(1, im) * 0.9 * dt; rp.vx += tx * k; rp.vy += ty * k;
        }
      }
    }
    let nx = rp.x + rp.vx * dt, ny = rp.y + rp.vy * dt;
    const q = mzNear(nx, ny);
    if (q && q.d > MZ_TUBE) {   // やわらかい 生け垣（店主「迷路の壁は柔らかく、当たると伸びて跳ね返る」）：筒の ふちから 先は ばね。めりこむ ほど 強く 押しもどし、ぽよんと はね返る
      const ux = (nx - q.x) / q.d, uy = (ny - q.y) / q.d, vn = rp.vx * ux + rp.vy * uy, over = q.d - MZ_TUBE, pen = Math.min(over, MZ_SOFT_MAX);
      rub = [ux, uy];
      if (!mzSoft.on && vn > MZ_HIT_STOP && !calmMotion) mzHitStop = performance.now() + MZ_HIT_STOP_MS;
      if (!mzSoft.on && vn > MZ_HIT_STOP && performance.now() - riceBub.at > 4000) riceSay('いたっ', 900);   // 強く 当たった ときだけ（4秒に 1回まで）   // 動きを へらす 設定の 人には しない
      if (!mzSoft.on && vn > 0) { hit(vn, Math.abs(ux) >= Math.abs(uy), false); mzSoft.vin = vn; mzSoft.dv = Math.max(mzSoft.dv, vn * 0.5); }   // 当たった 瞬間だけ：がさっ（音・葉っぱ・ゆれ・いたい顔・コンボ おしまい）。へこみの 絵を ぐっと 押しこむ
      mzSoft.on = true; mzSoft.x = q.x; mzSoft.y = q.y; mzSoft.ux = ux; mzSoft.uy = uy; mzSoft.pen = pen;
      const push = MZ_SOFT_K * pen * dt + (vn > 0 ? MZ_SOFT_C * vn * dt : 0);   // ばね ＋ めりこむ 向きの ときだけ ねばり（はね返りの 強さ）
      const vtx = rp.vx - vn * ux, vty = rp.vy - vn * uy, vt = Math.hypot(vtx, vty), f = vt > 0 ? Math.max(0, 1 - MZ_RUB * MZ_SOFT_K * pen * dt / vt) : 1;   // 生け垣に こすれる ぶん おそく（カーブを いつまでも すべりつづけない）
      let vn2 = vn - push;
      mzSoft.vown = Math.max(0, -vn);   // ばねの 前に もう 生け垣から はなれる 向きに もって いた 速さ（びゅんパネル・傾きの 力。ばねの ぶんは 下で e 倍 まで に して ある）
      if (vn2 < 0 && typeof RICE_PHYS === 'object' && !RICE_AB.light) { if (mzSoft.vown > riceHedgeOut(mzSoft.vin)) vn2 = Math.max(vn2, vn); else vn2 = Math.max(vn2, -riceHedgeOut(mzSoft.vin)); }   // ④ はね返り係数：ばねが 押しもどす 速さ（法線）は 当たった 速さの e 倍 まで（へこみは ゆっくり もどる。ぽよんの 音・ばねの わざ は そのまま）。もとから それより 速く はなれて いた ときは その 速さの まま（ばねは 足さない・けずらない）
      if (over > MZ_SOFT_MAX) { nx = q.x + ux * (MZ_TUBE + MZ_SOFT_MAX); ny = q.y + uy * (MZ_TUBE + MZ_SOFT_MAX); if (vn2 > 0) vn2 = 0; }   // それより 先へは のびない（通りぬけない）
      rp.vx = vtx * f + vn2 * ux; rp.vy = vty * f + vn2 * uy;
    } else {
      if (mzSoft.on && typeof RICE_PHYS === 'object' && !RICE_AB.light) {   // ④ はね返り係数：生け垣から はなれる 速さ（法線）も e 倍 まで（下の ばねの わざは この あと）
        const vo = -(rp.vx * mzSoft.ux + rp.vy * mzSoft.uy), lim = riceHedgeOut(mzSoft.vin);
        const cap = Math.max(lim, mzSoft.vown || 0);   // もとから もって いた 速さ は のこす（びゅんパネルで おされた まま 出る）
        if (vo > cap) { rp.vx += (vo - cap) * mzSoft.ux; rp.vy += (vo - cap) * mzSoft.uy; }
      }
      if (mzSoft.on && mzSpring.until > performance.now() && mzSoft.vin > 1.5) {   // ばねの わざ：はなれる ときに 外へ 押しだす（当たった 速さの MZ_SPRING_E 倍まで）。ぽよんと 鳴る ほどの 当たりだけ（カーブに こすれる たびに 押すと あばれる）
        const vo = -(rp.vx * mzSoft.ux + rp.vy * mzSoft.uy), want = Math.min(ROLL_MAX, mzSoft.vin * MZ_SPRING_E);
        if (vo < want) { rp.vx -= (want - vo) * mzSoft.ux; rp.vy -= (want - vo) * mzSoft.uy; mzSpring.boosts++; mzSpringChain(performance.now()); }
        const v = Math.hypot(rp.vx, rp.vy); if (v > ROLL_MAX) { rp.vx *= ROLL_MAX / v; rp.vy *= ROLL_MAX / v; }   // 横向きの 速さと あわせても いちばん速い 速さまで
      }
      if (mzSoft.on && mzSoft.vin > 2.5 && roll.h <= 0 && !calmMotion) { roll.hv = Math.min(2.6, 0.8 + mzSoft.vin * 0.25); roll.h = 0.001; }   // ぽよんぽよん：はね返る ときに お米が ちょこんと とびはねる（見た目だけ。動きを へらす 人には しない）
      if (mzSoft.on && mzSoft.vin > 1.5) { boingSound(Math.min(1, mzSoft.vin / 8), mzSpring.until > performance.now() ? 1 : 0); mzSoft.boings++; }   // はなれた：ぽよん（はね返った ことを 音でも）
      mzSoft.on = false; mzSoft.vin = 0;
    }
    rp.x = nx; rp.y = ny;
    mzFlowerStep(performance.now());   // ぽよん花に 当たったら はね返る
  } else {
  const nx = rp.x + rp.vx * dt, ex = nx + Math.sign(rp.vx) * RX;
  const xa = rb(ex, rp.y - RSY), xb = rb(ex, rp.y + RSY);
  if (rp.vx && (rb(ex, rp.y) || (xa && xb))) {   // かべに ぴったり つけてから はね返す（すきまが残ると、押しつづけたときに すきまで また速くなって がたがたする）
    rp.x = rp.vx > 0 ? Math.floor(ex) - RX - 1e-3 : Math.floor(ex) + 1 + RX + 1e-3;
    const vin = Math.abs(rp.vx), k = hit(vin, true, wetAt(ex, [rp.y, rp.y - RSY, rp.y + RSY])); rp.vx *= k; if (k) rp.vy = RICE_AB.light ? rp.vy * 0.85 : ricePhysSlide(rp.vy, vin, -k);   // ④ 法線は −e 倍・接線は 摩擦の 力積 だけ へる
  }
  else {
    rp.x = nx;
    if (rp.vx && (xa || xb) && !rb(rp.x, rp.y + (xa ? RD : -RU) + (xa ? 0.05 : -0.05))) rp.y += (xa ? 1 : -1) * Math.abs(rp.vx) * dt * 0.7;   // かどに かすった：すべって よける
  }
  const ny = rp.y + rp.vy * dt, ey = ny + (rp.vy > 0 ? RD : rp.vy < 0 ? -RU : 0);
  const ya = rb(rp.x - RSX, ey), yb = rb(rp.x + RSX, ey);
  if (rp.vy && (rb(rp.x, ey) || (ya && yb))) {
    rp.y = rp.vy > 0 ? Math.floor(ey) - RD - 1e-3 : Math.floor(ey) + 1 + RU + 1e-3;
    const vin = Math.abs(rp.vy), k = hit(vin, false, wetAt(0, [ey], [rp.x, rp.x - RSX, rp.x + RSX])); rp.vy *= k; if (k) rp.vx = RICE_AB.light ? rp.vx * 0.85 : ricePhysSlide(rp.vx, vin, -k);
  }
  else {
    rp.y = ny;
    if (rp.vy && (ya || yb) && !rb(rp.x + (ya ? RX : -RX) + (ya ? 0.05 : -0.05), rp.y)) rp.x += (ya ? 1 : -1) * Math.abs(rp.vy) * dt * 0.7;
  }
  }
  if (mz) {   // 生け垣に そって 転がる：こすれて 葉っぱが はらはら（速いほど よく落ちる）
    const spd = Math.hypot(rp.vx, rp.vy);
    hedgeScrapeT -= dt;
    if (spd > 1.4 && hedgeScrapeT <= 0 && inTube) {
      if (rub) {
        hedgeScrapeT = 0.22 / Math.min(3, spd / 1.4);
        roll.dust.push({ x: rp.x + rub[0] * 0.7, y: rp.y + rub[1] * 0.6, t: 0, s: 0.8 + Math.random() * 0.5, vx: (Math.random() - 0.5) * 0.8, c: (MZ_BITS[mzStyle(Math.floor(rp.x / MZ_K), Math.floor(rp.y / MZ_K))] || MZ_BITS.ike)[Math.random() < 0.5 ? 0 : 1], bit: true });   // こすれた くずも 生け垣の 種類で
      }
    } else if (spd > 1.4 && hedgeScrapeT <= 0) {
      const horiz = Math.abs(rp.vx) >= Math.abs(rp.vy);
      const side = horiz ? (rb(rp.x, rp.y + RD + 0.04) ? 1 : rb(rp.x, rp.y - RU - 0.04) ? -1 : 0) : (rb(rp.x + RX + 0.04, rp.y) ? 1 : rb(rp.x - RX - 0.04, rp.y) ? -1 : 0);
      if (side) {
        hedgeScrapeT = 0.22 / Math.min(3, spd / 1.4);
        roll.dust.push({ x: rp.x + (horiz ? 0 : side * RX * 0.9), y: rp.y + (horiz ? side * (side > 0 ? RD : RU) * 0.9 : 0), t: 0, s: 0.8 + Math.random() * 0.5, vx: -Math.sign(horiz ? rp.vx : 0) * 0.4 + (Math.random() - 0.5) * 0.8, c: Math.random() < 0.5 ? '168,222,104' : '236,244,150', bit: true });
      }
    }
  }
  if (mz) mzPadTick(ax, ay);   // びゅんパネル
  if (Math.abs(rp.vx) > 0.05 || Math.abs(rp.vy) > 0.05) facing = Math.abs(rp.vx) > Math.abs(rp.vy) ? (rp.vx > 0 ? 'right' : 'left') : (rp.vy > 0 ? 'down' : 'up');
  const tx = Math.floor(rp.x), ty = Math.floor(rp.y), key = `${tx},${ty}`;
  const hitNpc = who => {   // 人に こつん：前のマスの まん中へ とばずに、その場で ぽよんと止まって にっこり あいさつ
    if (x0 !== null) { rp.x = x0; rp.y = y0; }
    const hard = Math.hypot(rp.vx, rp.vy);
    rp.vx = rp.vy = 0;
    if (hard > 0.6) { roll.sq = Math.min(0.2, 0.08 + hard * 0.03); roll.sqv = 0; roll.sqx = Math.abs(rp.x - (tx + 0.5)) > Math.abs(rp.y - (ty + 0.5)); kotoSound(Math.min(1, hard / 5)); }
    roll.happyT = 1.4;
    if ($('pxInfo').hidden && npcBump.id !== who.id) npcGreet(who, tx, ty);   // 同じ 人には、いちど はなれる（3マス）まで もう 話しかけない（傾けた まま だと、とじる たびに また 話しかけて いた）
  };
  const mzHit = mazeOn() ? mzNpcNear(rp.x, rp.y) : null;   // めいろでは 人の そばに 来たかを 毎回（同じ マスの 中で 近づいて はなれる 動きでも 当たる。Codex の 指摘）
  if (key === rp.tile && mzHit && npcBump.id !== mzHit.id) { npcMetSync(); if (!npcBump.met.has(mzHit.id)) { hitNpc(mzHit); return; } }
  if (key !== rp.tile) {   // 新しいマス：人がいたら話しかけて止まる。いなければ 1歩と同じこと
    npcMetSync();
    // めいろでは、いちど こつんと あいさつした 人は すりぬける（通路の まん中に 立つ 人に 止められて 先へ 進めなかった）。
    // いまの ゴールへ 向かう 間は、はなれて また 通っても 話しかけない（自分で 遊んで 分かった：行き止まりから ひきかえすと、同じ 人の 窓が また 開いた）
    const who0 = mazeOn() ? mzHit : npcAt(tx, ty), who = who0 && !(mazeOn() && (npcBump.id === who0.id || npcBump.met.has(who0.id))) ? who0 : null;
    if (who) { hitNpc(who); return; }
    if (npcBump.id && Math.abs(tx - npcBump.x) + Math.abs(ty - npcBump.y) >= 3) npcBump.id = '';
    const [px0, py0] = rp.tile.split(',').map(Number), wasRail = codeAt(px0, py0) === C.L;
    rp.tile = key;
    sightCheck(); critterStep(tx, ty);
    const spd = Math.hypot(rp.vx, rp.vy);
    if (codeAt(tx, ty) === C.L && !wasRail && spd > 1.2 && roll.h <= 0) { roll.hv = 1.1 + spd * 0.12; roll.h = 0.001; clackSound(Math.min(1, spd / 5)); }   // 線路に のる：ガタン と小さく はねる（線路にそって転がるときは 1回だけ）
  }
  {   // 高低差で とぶ：坂の前と うしろ（1.2マス＝約10m）の 傾きを くらべる
    //   ・上り坂を いきおいよく のぼって、上が 平らになる所（堤防の上・坂の上）→ 上へ とびだす
    //   ・急に 下り坂になる所（段丘の崖の上のへり）→ 地面が 足もとから にげて とぶ
    //   ・急に 平らになる所（坂の下）→ ずしん
    const spd = Math.hypot(rp.vx, rp.vy), zg = (() => { const h = heightAt(rp.x, rp.y); return h === null ? null : h / TILE_M; })();   // 地面の高さ（マス）
    if (roll.h > 0 && zg !== null && roll.zg !== null) roll.h = Math.max(0.001, roll.h - (zg - roll.zg));   // とんでいる間に 地面が 下がれば、そのぶん 高く（長く とぶ）
    roll.zg = zg;
    if (spd > 2.2 && roll.h <= 0 && !roll.jumpCd && zg !== null) {
      const W = 1.2, ux = rp.vx / spd, uy = rp.vy / spd, hb = heightAt(rp.x - ux * W, rp.y - uy * W), hf = heightAt(rp.x + ux * W, rp.y + uy * W);
      if (hb !== null && hf !== null) {
        const gb = (zg * TILE_M - hb) / (W * TILE_M), gf = (hf - zg * TILE_M) / (W * TILE_M), bend = gb - gf;   // うしろの坂・前の坂（上りが ＋）。bend：前が どれだけ 下がって見えるか
        if (bend > 0.07) {
          roll.hv = Math.min(5.5, spd * (Math.max(0, gb) * 1.6 + bend * 1.4)); roll.h = 0.001; roll.jumpCd = 0.5; roll.jumps++;
          kotoSound(Math.min(1, spd / 5));
        } else if (bend < -0.12) { roll.sq = Math.max(roll.sq, 0.14); roll.sqv = 0; roll.sqx = false; roll.jumpCd = 0.4; kotoSound(Math.min(1, spd / 5), true); }
      }
    }
  }
  const far = Math.hypot(rp.x - rp.sent.x, rp.y - rp.sent.y), nowMs = performance.now();
  if (far > 0.45 || (far > 0.05 && nowMs - (rp.sentAt || 0) > 250)) {   // 位置を game.js へ（多すぎると重くなるので、0.45マスごとか 0.25秒ごと）
    const ll = toLatLng(rp.x, rp.y);
    rp.sent = { x: rp.x, y: rp.y }; rp.sentAt = nowMs;
    G.moveTo(ll.lat, ll.lng, 'step');
  }
}
let hedgeScrapeT = 0;
function bumpFx(hard = 1, horiz = true, wet = false, hedge = false) {
  const now = performance.now();
  if (now - rp.bump < 160) return;
  rp.bump = now;
  if (hard < 0.25) return;
  comboEnd();   // 当たったら ころころコンボは おしまい
  if (hedge) {   // めいろの 生け垣に がさっ：やわらかく 受けとめて、葉っぱが 舞う。強く 当たった ときだけ いたい顔
    roll.sq = Math.min(0.32, 0.1 + hard * 0.05); roll.sqv = 0; roll.sqx = horiz;   // ふわふわ：生け垣に もふっと うもれて 大きく つぶれる
    roll.shake = Math.min(0.4, 0.06 + hard * 0.06);
    if (hard > 3.2) roll.ouchT = 0.5;
    const sx = Math.sign(rp.vx) * (horiz ? 0.75 : 0), sy = horiz ? 0 : rp.vy > 0 ? 0.65 : -0.45;
    const bits = MZ_BITS[mzStyle(Math.floor(rp.x / MZ_K), Math.floor(rp.y / MZ_K))] || MZ_BITS.ike;   // 生け垣の 種類で くずを かえる（素朴な かわいさ）   // 当たった 生け垣の 面（はね返る まえの 向き）
    for (let i = 0; i < Math.min(9, 3 + Math.round(hard * 1.4)); i++) roll.dust.push({ x: rp.x - sx * 0.1 * (1 - i % 2) + sx, y: rp.y + sy, t: 0, s: 0.9 + Math.random() * 0.6, vx: (Math.random() - 0.5) * 2.2, c: bits[i % 3 ? 0 : 1], bit: true });   // 若葉色（壁の 緑より 明るく）
    hedgeSound(Math.min(1, hard / 4));
    if (RICE_AB.light && navigator.vibrate) navigator.vibrate(Math.round(5 + hard * 2));   // rice:light（#1658 より 前の 行。下の riceThud は light では 何も しない）
    riceThud(hard, horiz ? Math.sign(rp.vx) : 0, horiz ? 0 : Math.sign(rp.vy), groundBit(roll.gnd || GROUND.dirt));   // 重さ：どすん（低い 音・地面の ほこり・ずしっと 寄る 画面・強い ときだけ ぶるっ）
    return;
  }
  if (wet) {   // 水に ぽちゃん：しぶきが はねて、あせの しずく。画面は ほとんど ゆれない
    roll.sq = Math.min(0.18, 0.06 + hard * 0.03); roll.sqv = 0; roll.sqx = horiz;
    roll.wetT = 1.4; roll.shake = 0.12; roll.dirt = 0;   // 水で あらわれて きれいに
    const sx = Math.sign(rp.vx) * (horiz ? 0.35 : 0), sy = Math.sign(rp.vy) * (horiz ? 0 : 0.35);
    for (let i = 0; i < 7; i++) roll.dust.push({ x: rp.x + sx, y: rp.y + sy, t: 0, s: 0.6 + Math.random() * 0.6, vx: (Math.random() - 0.5) * 2.4, c: '150,200,240', bit: true });
    splashSound(Math.min(1, hard / 4));
    if (navigator.vibrate && !calmMotion) navigator.vibrate(6);   // 動きを へらす 設定では ふるわせない
    return;
  }
  roll.sq = Math.min(0.32, 0.1 + hard * 0.06); roll.sqv = 0; roll.sqx = horiz;   // ぺたっと つぶれる（当たった向きに）
  roll.ouchT = 0.7;   // いたい
  roll.shake = Math.min(1, 0.3 + hard * 0.15);
  kotoSound(Math.min(1, hard / 4), true);
  if (RICE_AB.light && navigator.vibrate) navigator.vibrate(Math.round(8 + hard * 4));   // rice:light（#1658 より 前の 行。下の riceThud は light では 何も しない）
  riceThud(hard, horiz ? Math.sign(rp.vx) : 0, horiz ? 0 : Math.sign(rp.vy), groundBit(roll.gnd || GROUND.dirt));
}
// 重さの 手ごたえ（運営者 2026-12-14「重量感」。docs/rice-physics.md）：ぶつかった 速さ hard（マス/秒。法線の 速さ v_n や 着地の √(2gh)）に 比べて
//   ・どすん（低い 音 thudSound。🔇・音の 設定オフ では 鳴らない）　・地面の ほこりが ぱっ　・画面が 当たった 向きへ 1回だけ ずしっと 寄って もどる（ゆらゆら しない。動きを へらす 設定では 寄らない）
//   ・強い とき（RICE_HIT.strong より 速い）だけ ほんの 少し 止める（ヒットストップ）・ふるわせる（10〜20ms。動きを へらす 設定では しない）
// dx・dy：当たった 向き（−1・0・1）。c：ほこりの 色
const RICE_HIT = { min: 1.2, strong: 2.4, nudge: 0.035, nudgeMax: 0.16, tau: 0.04, stopMs: 40 };
const riceNudge = { x: 0, y: 0, t0: -1e9 };
function riceThud(hard, dx, dy, c) {
  if (typeof RICE_AB === 'object' && RICE_AB.light) return;   // rice:light：どすん・ほこり・寄り・ヒットストップ なし（#1658 より 前）
  if (!(hard > RICE_HIT.min)) return;
  const k = Math.min(1, (hard - RICE_HIT.min) / 3);
  thudSound(k);
  if (roll.last) for (let i = 0; i < 2 + Math.round(k * 3); i++) roll.dust.push({ x: roll.last.x + dx * 0.3, y: roll.last.y + dy * 0.3, t: 0, s: 0.8 + k * 0.6 + Math.random() * 0.4, vx: (Math.random() - 0.5) * 1.6 - dx * 0.6, c, bit: false });
  if (calmMotion) return;
  const a = Math.min(RICE_HIT.nudgeMax, hard * RICE_HIT.nudge);
  riceNudge.x = dx * a; riceNudge.y = dy * a; riceNudge.t0 = performance.now();
  if (hard > RICE_HIT.strong) {
    if (typeof mzHitStop === 'number') mzHitStop = Math.max(mzHitStop, performance.now() + RICE_HIT.stopMs);
    if (navigator.vibrate) navigator.vibrate(Math.round(10 + Math.min(10, (hard - RICE_HIT.strong) * 5)));
  }
}
// 画面の 寄り（マス）：t/τ·e^(1−t/τ)。τ で いちばん 寄り、0.2秒で もどる
function riceNudgeAt(now) {
  const t = (now - riceNudge.t0) / 1000;
  if (!(t >= 0 && t < 0.2) || calmMotion) return { x: 0, y: 0 };
  const f = (t / RICE_HIT.tau) * Math.exp(1 - t / RICE_HIT.tau);
  return { x: riceNudge.x * f, y: riceNudge.y * f };
}
function setRoll(on) {
  rollOn = !!on;
  try { localStorage.setItem('nsg_roll', rollOn ? '1' : '0'); } catch (e) { /* noop */ }
  rp.x = null; for (const k in rk) rk[k] = 0;
  const b = $('pxRoll');
  if (b) { b.classList.toggle('on', rollOn); b.setAttribute('aria-pressed', String(rollOn)); }
}
// 車：スティックのとなりのボタンで乗り降り。道の上（またはとなり）で乗れて、道だけを倍の速さで走る。
// 乗っている間は、歩いた距離・チェックイン・たからばこ・話しかけはお休み（降りるとできる）
const CAR_OK = new Set([C.R, C.H]);
let driving = false;
function setDriving(on, msg) {
  driving = !!on;
  const b = $('pxCar');   // 地図が めいろに なったので 車の ボタンは はずした（車では めいろの 壁が きかない）
  if (b) {
    b.innerHTML = driving ? ICO('walker', '🚶', '降りる') : ICO('car', '🚗', '車に乗る');
    b.setAttribute('aria-label', driving ? '車を降りる' : '車に乗る');
    b.title = driving ? '車を降りる' : '車に乗る（道の上で）';
    b.classList.toggle('on', driving);
  }
  G.setDriving(driving);
  if (msg) G.toast(msg);
  dirty = true;
}
function toggleCar() {
  if (!G.demo) return;
  if (worldMode) setWorld(false);
  if (driving) { setDriving(false, '🚶 車を降りました'); return; }
  const t = targetTile(), x = Math.floor(t.x), y = Math.floor(t.y);
  if (codeAt(x, y) === C.X) return;
  const road = [[0, 0], ...Object.values(DIRS)].map(([dx, dy]) => [x + dx, y + dy]).find(([a, b]) => CAR_OK.has(codeAt(a, b)) && !npcAt(a, b));
  if (!road) { G.toast('🚗 車は道（灰色の道路）の上で乗れます。道まで歩いてね'); return; }
  if (road[0] !== x || road[1] !== y) { const ll = toLatLng(road[0] + 0.5, road[1] + 0.5); G.moveTo(ll.lat, ll.lng); }
  setDriving(true, '🚗 軽トラに乗りました（道だけ走れます。もう一度押すと降ります）');
}
// 地図をタップして飛んだ先などが道でなければ、車を降りる
function checkCar() {
  if (!driving || worldMode || !G.me) return;
  const t = targetTile(), c = codeAt(Math.floor(t.x), Math.floor(t.y));
  if (c !== C.X && !CAR_OK.has(c)) setDriving(false, '🚶 道の外へ移動したので、車を降りました');
}
if ($('pxCar')) $('pxCar').addEventListener('click', toggleCar);
const PADDY_CODES = new Set([C.U, C.F]);

function onPaddy() {
  if (worldMode || driving || (!G.me && !G.demo)) return false;
  const t = targetTile(), x = Math.floor(t.x), y = Math.floor(t.y);
  return [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => PADDY_CODES.has(codeAt(x + dx, y + dy)));
}
// いちばん近い歩けるマスまでの歩数（歩けないマスを通ってよい。未読込は通らない。遠すぎたら Infinity）
function exitDist(x, y) {
  if (!BLOCK.has(codeAt(x, y))) return 0;
  const seen = new Set([x + ',' + y]);
  let frontier = [[x, y]];
  for (let d = 1; d <= 40 && frontier.length; d++) {
    const next = [];
    for (const [px, py] of frontier) for (const [dx, dy] of Object.values(DIRS)) {
      const qx = px + dx, qy = py + dy, k = qx + ',' + qy, c = codeAt(qx, qy);
      if (seen.has(k) || c === C.X) continue;
      if (!BLOCK.has(c)) return d;
      seen.add(k); next.push([qx, qy]);
    }
    frontier = next;
  }
  return Infinity;
}
// デモで立った場所（始めた所・地図をタップして飛んだ所）が建物や水の上なら、いちばん近い歩けるマスへ移す。
// 地図が届くまでは待つ。同じマスは1回だけ調べる（遠いときは、せかいちずで陸へ移してから、もう一度細かく合わせる）
let snapKey = '', snapWorld = '';
function snapDemoStart() {
  if (!G.demo || !G.me || worldMode) return;
  const t = targetTile(), x = Math.floor(t.x), y = Math.floor(t.y), key = x + ',' + y, c = codeAt(x, y);
  if (key === snapKey || c === C.X) return;
  if (mazeOn() && mzType(Math.floor(t.x / MZ_K), Math.floor(t.y / MZ_K)) >= 0) return;   // めいろの ときは 建物の マスでも 動かさない（通路・参道の 中は 通れる。壁の かたまりの 中なら mzSnap が 通路へ もどす）。snapKey は おぼえない（転がすを 切ったら しらべなおす）
  snapKey = key;
  if (!BLOCK.has(c)) return;
  const seen = new Set([key]);
  let frontier = [[x, y]];
  for (let d = 1; d <= 40 && frontier.length; d++) {
    const next = [];
    for (const [px, py] of frontier) for (const [dx, dy] of Object.values(DIRS)) {
      const qx = px + dx, qy = py + dy, k = qx + ',' + qy, q = codeAt(qx, qy);
      if (seen.has(k) || q === C.X) continue;
      if (!BLOCK.has(q)) { const ll = toLatLng(qx + 0.5, qy + 0.5); snapKey = k; G.moveTo(ll.lat, ll.lng); return; }
      seen.add(k); next.push([qx, qy]);
    }
    frontier = next;
  }
  // 近くに歩ける所がない（海の真ん中など）：せかいちず（100mごと）でいちばん近い陸を探して、そこへ移す
  if (!world) { snapKey = ''; if (worldState === 'none') buildWorld(); return; }   // せかいちずが届いたら、もう一度
  const me = llToW(G.me.lat, G.me.lng), wx = Math.floor(me.x), wy = Math.floor(me.y);
  for (let r = 1; r < Math.max(WW, WH); r++) {
    let best = null, bd = Infinity;
    for (let j = wy - r; j <= wy + r; j++) for (let i = wx - r; i <= wx + r; i++) {
      if (Math.max(Math.abs(i - wx), Math.abs(j - wy)) !== r || i < 0 || j < 0 || i >= WW || j >= WH) continue;
      const wc = world[j * WW + i], d = Math.hypot(i - wx, j - wy);
      if (wc !== C.A && wc !== C.M && d < bd) { bd = d; best = [i, j]; }
    }
    if (best) {
      if (snapWorld === best.join(',')) return;   // 同じ所へもう飛んだ（そこでも歩ける所が見つからない）ならあきらめる
      snapWorld = best.join(',');
      const ll = wToLL(best[0] + 0.5, best[1] + 0.5); G.moveTo(ll.lat, ll.lng); return;
    }
  }
}
/* ---------- たからばこ ----------
   400m四方（50マス）の区画ごとに、日付から決まる場所に1〜2個置く（同じ日・同じモードなら、だれが見ても同じ）。
   ・操作して移動：画面の中だけの冒険なので、区画の中の道や小道に置く
   ・あるいて移動：実際にそこへ歩いていくので、道や小道（地図データでは車道や私有地の通路と見分けられない）には置かない。
     チェックインのスポットになっている名前のある公園・神社・お寺・城跡・海岸・展望地そのものに置く
     （ゲームがもともと案内している場所なので、そこより危ない所へは行かせない。絵はスポットと重ならないよう少しずらす）
   地図やスポットがまだ届いていない区画は、届いてから置く。開けたかどうかは game.js が覚える */
const CHEST_CELL = 50, PUBLIC_KINDS = new Set(['park', 'shrine', 'temple', 'castle', 'beach', 'view']);
let chests = [], chestKey = '', chestCells = new Map(), welcomeC = null;
const hashStr = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const seededRnd = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// (x0, y0) からまわり r マスで、ok なマスをいちばん近い順に探す。地図が届いていないマスに当たったら undefined（あとで）
function nearTile(x0, y0, r, ok) {
  for (let d = 0; d <= r; d++) for (let dy = -d; dy <= d; dy++) for (let dx = -d; dx <= d; dx++) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) !== d) continue;
    const c = codeAt(x0 + dx, y0 + dy);
    if (c === C.X) return undefined;
    if (ok(c, d)) return [x0 + dx, y0 + dy];
  }
  return null;
}
function chestCell(i, j, date, walking) {
  const rnd = seededRnd(hashStr(`chest:${walking ? 'walk' : 'play'}:${date}:${i}:${j}`)), out = [];
  const add = (t, k, pts) => { const ll = toLatLng(t[0] + 0.5, t[1] + 0.5); out.push({ id: `${date}:${i}:${j}:${k}`, lat: ll.lat, lng: ll.lng, pts, mode: 'play' }); };
  if (walking) {
    if (!G.spots.length) return null;   // スポットがまだ届いていない
    const x0 = i * CHEST_CELL, y0 = j * CHEST_CELL;
    const parks = G.spots.filter(s => PUBLIC_KINDS.has(s.kind || s.cat)).map(s => ({ s, t: toTile(s.lat, s.lng) }))
      .filter(p => p.t.x >= x0 && p.t.x < x0 + CHEST_CELL && p.t.y >= y0 && p.t.y < y0 + CHEST_CELL)
      .sort((a, b) => (a.s.id < b.s.id ? -1 : 1));
    for (let k = 0; k < 2 && parks.length; k++) {
      const p = parks.splice(Math.floor(rnd() * parks.length), 1)[0], pts = 10 + Math.floor(rnd() * 3) * 10;
      out.push({ id: `${date}:${i}:${j}:${k}:${p.s.id}`, lat: p.s.lat, lng: p.s.lng, pts, at: p.s.name, mode: 'walk' });
    }
    return out;
  }
  for (let k = 0; k < 2; k++) {
    const fx = rnd(), fy = rnd(), pts = 10 + Math.floor(rnd() * 3) * 10, want = k === 0 || rnd() < 0.5;
    if (!want) continue;
    const t = nearTile(Math.floor((i + fx) * CHEST_CELL), Math.floor((j + fy) * CHEST_CELL), 8, c => c === C.R || c === C.D);
    if (t === undefined) return null;
    if (t) add(t, k, pts);
  }
  return out;
}
// どの地図を見ていても（ふつうの地図・せかいちずでも）、主人公のまわりの区画を読み込んでたからばこを置く
function updateChests() {
  if (!G.me) return;
  // あるいて移動の置き場所はスポットしだいなので、スポットの一覧が入れ替わったら（読み込み直しも）置き直す
  const date = G.ymd(), key = date + (G.demo ? ':play' : ':walk:' + G.spotsVersion);
  if (key !== chestKey) { chestKey = key; chestCells = new Map(); welcomeC = null; }
  const t = targetTile(), ci = Math.floor(t.x / CHEST_CELL), cj = Math.floor(t.y / CHEST_CELL), list = [];
  for (let cy = Math.floor((cj - 1) * CHEST_CELL / CHUNK); cy <= Math.floor(((cj + 2) * CHEST_CELL - 1) / CHUNK); cy++)
    for (let cx = Math.floor((ci - 1) * CHEST_CELL / CHUNK); cx <= Math.floor(((ci + 2) * CHEST_CELL - 1) / CHUNK); cx++) ensureChunk(cx, cy);
  for (let j = cj - 1; j <= cj + 1; j++) for (let i = ci - 1; i <= ci + 1; i++) {
    const k = i + ',' + j;
    if (!chestCells.has(k)) { const r = chestCell(i, j, date, !G.demo); if (r) chestCells.set(k, r); }
    if (chestCells.has(k)) list.push(...chestCells.get(k));
  }
  // はじめての人（操作して移動）：主人公から4〜5マス（約40m）の道に「ようこそ たからばこ」。おまかせ歩きでも寄り道する近さ（docs/retention.md）
  if (G.welcomeChest) {
    if (!welcomeC) {
      const sx = Math.floor(t.x), sy = Math.floor(t.y);
      for (const [dx, dy] of [[4, 1], [-4, 1], [1, 4], [1, -4]]) {
        const w = nearTile(sx + dx, sy + dy, 3, c => c === C.R || c === C.D);
        if (w === undefined) break;   // 地図がまだ届いていない：あとで
        if (w) { const ll = toLatLng(w[0] + 0.5, w[1] + 0.5); welcomeC = { id: `${date}:welcome`, lat: ll.lat, lng: ll.lng, pts: 30, mode: 'play' }; break; }
      }
    }
    if (welcomeC) list.push(welcomeC);
  }
  const changed = list.length !== chests.length || list.some((c, n) => c.id !== chests[n].id);
  chests = list;
  if (changed) G.refreshNearby();   // 「たからばこが近くにある」の案内とふつうの地図の印を新しく
}
setInterval(updateChests, 2000);

// スティック・矢印キー：せかいちずを見ているときは、歩く地図にもどってから歩く。通れなければ ぶるっ
function padStep(dir) {
  tapWalkStop();   // スティック・矢印キーをさわったら、タップした所へ歩くのはやめる
  if (worldMode) setWorld(false);
  const ok = step(dir);
  if (!ok && navigator.vibrate) navigator.vibrate(20);
  return ok;
}
// 画面の スティックは、地図が めいろに なったので はずした（傾き・矢印キー・地図を タップで 動かす）
document.addEventListener('keydown', e => {
  const k = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[e.key];
  if (e.key === ' ' && !e.repeat && ricePlayReady() && mazeOn() && !(e.target && e.target.closest && e.target.closest('input,textarea,button,a,select'))) { e.preventDefault(); ricePlayHop(); return; }   // スペースキー：ぴょーん（パソコン）
  if (k && active && G.demo && !meiroPause && !e.target.closest('input,textarea') && !document.body.classList.contains('jump-open')) { e.preventDefault(); if (rollOn && !driving) { if (worldMode) setWorld(false); rk[k] = 1; } else padStep(k); }   // 転がす ときも、せかいちずなら 歩く地図に もどってから   // ミニゲーム（にしおジャンプ・稲刈り）のあいだは、うしろの主人公を歩かせない
});

/* ---------- タップした所へ歩く：道すじ ---------- */
const AUTO_ROADS = new Set([C.R, C.H, C.D]);   // 通りやすい道（ふつうの道・大きな道・小道）
// (sx,sy) から (gx,gy) のまわり goalR マスまでの道すじ（A*）。行けなければ、いちばん近づける所まで
function planPath(sx, sy, gx, gy, goalR, avoid) {
  const pad = mazeOn() ? 150 : 40, x0 = Math.min(sx, gx) - pad, y0 = Math.min(sy, gy) - pad, W = Math.abs(gx - sx) + pad * 2 + 1, H = Math.abs(gy - sy) + pad * 2 + 1;   // めいろは 大回りが いるので 広く さがす（50マスぶん）
  if (W * H > 700000) return [];
  const N = W * H, g = new Float32Array(N).fill(Infinity), from = new Int32Array(N).fill(-1), done = new Uint8Array(N);
  const hx = [], hf = [];   // 二分ヒープ（f の小さい順）
  const push = (i, f) => { hx.push(i); hf.push(f); let k = hx.length - 1; while (k > 0) { const p = (k - 1) >> 1; if (hf[p] <= hf[k]) break; [hx[p], hx[k]] = [hx[k], hx[p]]; [hf[p], hf[k]] = [hf[k], hf[p]]; k = p; } };
  const pop = () => { const top = hx[0], li = hx.pop(), lf = hf.pop(); if (hx.length) { hx[0] = li; hf[0] = lf; let k = 0; for (;;) { const a = 2 * k + 1, b = a + 1; let m = k; if (a < hx.length && hf[a] < hf[m]) m = a; if (b < hx.length && hf[b] < hf[m]) m = b; if (m === k) break; [hx[m], hx[k]] = [hx[k], hx[m]]; [hf[m], hf[k]] = [hf[k], hf[m]]; k = m; } } return top; };
  const h = (x, y) => (Math.abs(x - gx) + Math.abs(y - gy)) * 0.9, mz = mazeOn();
  const start = (sy - y0) * W + (sx - x0);
  g[start] = 0; push(start, h(sx, sy));
  let best = start, bestH = h(sx, sy), found = -1, n = 0;
  while (hx.length && n++ < 150000) {
    const i = pop();
    if (done[i]) continue;
    done[i] = 1;
    const x = i % W + x0, y = (i / W | 0) + y0;
    if (Math.hypot(x - gx, y - gy) <= goalR) { found = i; break; }
    if (h(x, y) < bestH) { bestH = h(x, y); best = i; }
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy, lx = nx - x0, ly = ny - y0;
      if (lx < 0 || ly < 0 || lx >= W || ly >= H) continue;
      const j = ly * W + lx;
      if (done[j]) continue;
      const c = codeAt(nx, ny), isGoal = goalR === 0 && nx === gx && ny === gy;
      if (mz ? mzBlocked(x + 0.5, y + 0.5, nx + 0.5, ny + 0.5) || avoid.has(nx + ',' + ny) : !isGoal && (c !== C.X && BLOCK.has(c) || avoid.has(nx + ',' + ny))) continue;   // めいろでは めいろの 壁で 道を さがす
      const cost = c === C.X ? 4 : AUTO_ROADS.has(c) ? 1 : 1.6;
      if (g[i] + cost < g[j]) { g[j] = g[i] + cost; from[j] = i; push(j, g[j] + h(nx, ny)); }
    }
  }
  const out = [];
  for (let i = found >= 0 ? found : best; i !== start && i >= 0; i = from[i]) out.push([i % W + x0, (i / W | 0) + y0]);
  return out.reverse();
}
// サイクル198：歩く地図の タップが 何に 当たるか（人・さんぽ仲間・名所の 絵・街の 建物）。当たらなければ null（そこまで 歩く）。
// 下の click と、止まって いる ときの 手本（tapDemoSpot：窓が 開く 所を 指さない）が 同じ 調べ方を 使う。x・y は キャンバスの 点
function fieldHit(x, y, spots = G.spots) {   // spots：調べる 名所（手本は 画面の 近くの ものだけ 先に えらんで わたす）
  const r = cv.getBoundingClientRect(), dpr = cv.width / r.width, T = fieldT(Math.min(window.devicePixelRatio || 1, 3)), c = camTile();
  const g3 = typeof fieldAt === 'function' ? fieldAt(x, y) : { x: c.x + (x - cv.width / 2) / T, y: c.y + (y - fieldCy) / T }, ttx = Math.floor(g3.x), tty = Math.floor(g3.y + 0.25);   // 西尾の人（絵は半マス上に描いているので、その分を足して調べる）
  const who = npcAt(ttx, tty) || npcAt(ttx, tty - 1);
  if (who) return { npc: who };
  const rt = rivalTile();
  if (rt && rt.x === ttx && (rt.y === tty || rt.y === tty - 1)) return { rival: true };
  let hit = null, best = Infinity;
  // 特大の絵は、手前に描いた絵から順に、絵のある所（透明でない点）をタップしたかで決める
  for (let i = giantHits.length - 1; i >= 0 && !hit; i--) {
    const [gx, gy, gs, s, img] = giantHits[i];
    if (x < gx || y < gy || x >= gx + gs || y >= gy + gs) continue;
    const ix = Math.floor((x - gx) / gs * img.width), iy = Math.floor((y - gy) / gs * img.height);
    if (img.getContext('2d').getImageData(ix, iy, 1, 1).data[3] > 0) hit = s;
  }
  if (!hit) for (const s of spots) {
    if (bigOf(s, false)) continue;   // 特大の絵は上で調べた
    const p = toTile(s.lat, s.lng);
    const q3 = typeof v3 !== 'undefined' && v3 && v3.live && !worldMode && v3.screen(p.x, p.y), sx = q3 ? q3[0] : cv.width / 2 + (p.x - c.x) * T, sy = q3 ? q3[1] : fieldCy + (p.y - c.y) * T;
    const half = bigSpotSize(s, spriteOf(s), T, null) / 2 + 4 * dpr, d = Math.hypot(x - sx, y - sy);   // 描いた大きさの半分
    if (Math.abs(x - sx) <= half && Math.abs(y - sy) <= half && d < best) { hit = s; best = d; }
  }
  // 旗・パズルへの道は歩く。道を外れた名所の絵だけ、手本の横からでも説明を読める。
  if (hit && mazeOn()) {
    if (!hit.featured) return null;
    const mx = Math.floor(g3.x / MZ_K);
    const my = Math.floor(g3.y / MZ_K);
    const onPath = path => Array.isArray(path) && path.some(([a, b]) => a === mx && b === my);
    if (onPath(mzRt.path) || onPath(window.nsgMazePuzzle?.guide(true))) return null;
  }
  if (hit) return { spot: hit };
  let bp = null;
  for (let i = poiHits.length - 1; i >= 0 && !bp; i--) {   // 街の主な建物の特大の絵（6マス）は、絵のある所をタップしたかで
    const [gx, gy, gs, p, img] = poiHits[i];
    if (x < gx || y < gy || x >= gx + gs || y >= gy + gs) continue;
    if (img.getContext('2d').getImageData(Math.floor((x - gx) / gs * img.width), Math.floor((y - gy) / gs * img.height), 1, 1).data[3] > 0) bp = p;
  }
  best = T * 1.2;
  if (!bp) for (const p of poiCache.list) { const d = Math.hypot(x - (cv.width / 2 + (p[0] - c.x) * T), y - (fieldCy + (p[1] - c.y) * T - T * 0.2)); if (d < best) { bp = p; best = d; } }
  return bp ? { poi: bp } : null;
}
// サイクル192（はじめの 1分）：なぞっても 進む。自分で 遊んで 分かった：タップの つもりで 指が 30px ずれる・お米から 行きたい 方へ なぞる と、ブラウザは タップ（click）に せず、
// 地図は 何も 起こさなかった（15とおりの 指で ためした うち、何も 起きない 2つ）。指を はなした 所まで 歩く（タップと 同じ tapWalk。窓は 開かない）。
// 2本指（ピンチ）・せかいちず（ドラッグで 地図を 動かす）・あるいて移動は これまでどおり。CSS の touch-action は pinch-zoom（1本指の なぞりを ブラウザに とられない）
const swipeS = { down: null, at: -Infinity, timer: null };
const SWIPE_MIN = 12;   // これより 短い ずれは ふつうの タップ（click）に まかせる（px）
// サイクル206（はじめの 1分・スマホを にぎる 親指が 画面に のって いる 人）：指が 1本 どこかに のって いると（下の タブ・行き先の 札・地図の はし）、
// 地図の タップも なぞりも 何も 起きなかった（タップ 0/3・なぞり 0/3）。あとから ついた 指は ブラウザの「主な 指」では ないので click が 出ず、なぞりも 受けて いなかった。
// きまり（置いた まま の 指）：ついてから REST_MS たって いて、ついた 所から REST_PX より 動いて いない 指。
// ・あとから 地図に ついた 指（主で ない タッチ）は、その とき ほかの 指が ぜんぶ「置いた まま の 指」なら 受ける。1本でも ちがえば（2本を ほぼ 同時に ついた・先の 指が 動いて いる）受けない＝2本指の 動き
// ・受けた 指が はなれる 前に、ほかの 指が REST_PX より 動いたら 取り消す（2本指で つまむ・ひろげる 動きでは 歩かない）
// ・受けた 指は 1本指と 同じ：SWIPE_MIN より 動かさずに はなせば タップ（click と 同じ 道。窓も 開く）、なぞれば はなした 所へ 歩く・止めれば そこへ 歩きだす
// ・傾きの 許可は 本当の click で しか 聞けない（iPhone の 決まり。ここで 出す click は 本当の 操作では ないので、許可は 聞かれない）
// 置いた まま の 指が ある 間は 地図の touch-action を none に する（あとから ついた 指の なぞりを、ブラウザが つまむ 動きと 見て 取り消さない）
const REST_MS = 300, REST_PX = 10;
// Codex 指摘（PR・サイクル206）：2本指の あつかいの ぬけを 3つ（歩きだした あとの とりけしで 歩きが 止まらない／ゆずった 主の 指の click が 通る／はなした ときの 場所だけに 出る 動きを 見て いない）。
// 1つずつ ふさがず、指の 一生を 1まいの 表（docs/meiro.md サイクル206「2本の 指の 表」）に して、出口を 1つずつに まとめた：
// ・受ける＝swipeBegin だけ（指の おぼえを 作る）　・とりけし＝swipeCancel だけ（待ちを やめる・おぼえを 消す・あとから ついた 指が 始めた 歩きを 止める）
// ・指が はなれる・とりけされる＝restLift だけ（はなした 場所まで 見て「動いたか」を 決める・ゆずった 指の click を 使わない しるしを つける）
// ・click を 使うか＝swipeEats だけ（地図の click と、傾きの 許可を 聞く 所の 両方が ここを 見る）
// ほかの 指と 同時に ついて いた ことの ある 指（multi）の 本当の click は、地図では 使わない・許可も 聞かない（はなす 順・たった 時間に よらない）。
// 使わない しるし（eatAt）は 次に 指が ついたら 消す（click は その 指が はなれた すぐ あと・次の 指が つく 前に 来る）
const REST_EAT_MS = 700;
const restS = { pts: new Map(), timer: null, eatAt: -Infinity };
function restOthers(id) {   // この 指の ほかは ぜんぶ「置いた まま の 指」か
  const now = performance.now();
  for (const [k, p] of restS.pts) if (k !== id && (p.far > REST_PX || now - p.t < REST_MS)) return false;
  return true;
}
function restSync() {
  const now = performance.now();
  let rest = false, soon = Infinity;
  for (const p of restS.pts.values()) {
    if (p.far > REST_PX) continue;
    if (now - p.t >= REST_MS) rest = true; else soon = Math.min(soon, p.t + REST_MS - now);
  }
  const v = rest ? 'none' : '';
  if (cv.style.touchAction !== v) cv.style.touchAction = v;
  clearTimeout(restS.timer);
  restS.timer = soon < Infinity ? setTimeout(restSync, soon + 5) : null;
}
// ===== 押して いる 間 ころがる（店主 2026-12-06「はい」）=====
// 自分で 遊んで 分かった（390×844）：地図を 押しっぱなしに しても、指を はなす まで お米は 1マスも 動かなかった（2秒 押せば 2秒 何も 起きない）。
// お米の すぐ 横の タップは、生け垣の むこう だと 反対の 向きへ 200m ほど 遠回りの 道を 歩きだした（4回の うち 2回）。
// 直し：地図の 上で 指を 動かさずに HOLD_ROLL_MS 押して いたら、お米から 指の ある 向きへ 転がす 力を 入れつづける（傾き・矢印キーと 同じ 入り方。壁に 当たれば 止まる）。
// 指を はなす と 力を 止める（いきおいは これまでどおり そっと 止まる）。その 指の click では 歩かない・名所の 窓も 開かない。
// 短い タップ（押した 所へ 歩く）・なぞり・傾き・2本指・せかいちず・窓が 出て いる 間 は これまでどおり。傾きの 許可（click で 聞く）には さわらない
const HOLD_ROLL_MS = 300;   // これより 長く 押したら 転がす（ふつうの タップは 0.1〜0.2秒）
const HOLD_ROLL_DEAD = 18, HOLD_ROLL_FULL = 70;   // お米から 指まで（px）：DEAD より 近いと 力なし・FULL で いっぱい
const holdS = { on: false, id: null, timer: null };
function holdRollVec(dx, dy) {   // お米から 指への 向きの 力（−1〜1。純関数）。小さな 傾きと 同じく 0.65 から 始めて、はなれる ほど 強く
  const d = Math.hypot(dx, dy);
  if (!(d > HOLD_ROLL_DEAD)) return { x: 0, y: 0 };
  const k = Math.min(1, 0.65 + 0.35 * (d - HOLD_ROLL_DEAD) / (HOLD_ROLL_FULL - HOLD_ROLL_DEAD));
  return { x: dx / d * k, y: dy / d * k };
}
function holdRollBlocked() { return worldMode || !G.demo || (typeof driving !== 'undefined' && driving) || (typeof howtoEl !== 'undefined' && !howtoEl.hidden) || mapCovered(false, true); }   // typeof：指の 関数 だけを 取りだす テストでも 止まらない
function holdRollArm(second) {   // 指が ついた：待ちを 始める（あとから ついた 指＝2本め では 始めない）
  holdRollEnd();
  if (!second) holdS.timer = setTimeout(holdRollStart, HOLD_ROLL_MS);
}
function holdRollStart() {
  holdS.timer = null;
  const d = swipeS.down;
  if (!d || d.key || d.second || holdRollBlocked() || Math.hypot(d.ex - d.x, d.ey - d.y) >= SWIPE_MIN) return;   // なぞった 指・もう 歩きだした 指 は これまでどおり
  holdS.on = true; holdS.id = d.id;
  try { if (window.nsgStyle) window.nsgStyle.count('gesture_hold'); } catch (e) { /* 数えない だけ */ }   // A/B style：長押しで ころがした 回数（どちらの 組 でも。座標は 送らない）
  if (typeof tapS === 'object' && tapS.goal) tapWalkStop();   // 歩いて いる とちゅう なら 止めて、指の 向きへ（歩いて いなければ 何も しない）
  if (typeof tapRing === 'object') tapRing.t0 = 0;
}
function holdRollEnd() {   // やめる（はなした・とりけし・2本指）。転がして いた なら true
  clearTimeout(holdS.timer); holdS.timer = null;
  const was = holdS.on;
  holdS.on = false; holdS.id = null;
  return was;
}
function holdRollForce() {   // rollStep が 毎こま 呼ぶ：いまの 力（無ければ null）
  if (!holdS.on) return null;
  const d = swipeS.down;
  if (!d || d.id !== holdS.id || holdRollBlocked() || rp.x === null) { holdRollEnd(); return null; }
  const c = tileClient(rp.x - 0.5, rp.y - 0.5);
  return holdRollVec(d.ex - c.x, d.ey - c.y);
}
// ===== はじく（A/B style の rich だけ。2026-12-17 運営者「リッチな操作性」。docs/city-style.md）=====
// お米の 上（RICE_FLICK_NEAR px 以内）に ついた 指を、RICE_FLICK_MS より 短い 間に RICE_FLICK_MIN px より 長く すべらせて はなしたら、その 向きへ ころがす。
// いまの 転がりの 物理に 速さを 足す だけ（壁・生け垣・摩擦・坂・いちばん速い速さ ROLL_MAX は そのまま）。その 指では なぞりの 歩きを しない。
// タップ（押した 所へ 歩く）・お米の 上 から で ない なぞり・ゆっくりの なぞり・長押し・傾き・2本指 は 今の まま。simple・組 なし（ab.js が 無い）では 何も しない。
// click は 出ない（指が 動いた）ので、傾きの 許可を 聞く 所（click で だけ）には さわらない
const RICE_FLICK_NEAR = 40, RICE_FLICK_MS = 350, RICE_FLICK_MIN = 24, RICE_FLICK_K = 6;
function riceFlickVec(dx, dy, ms) {   // 純関数：指の 動き（px）と かかった 時間（ms）→ 足す 速さ（マス/秒・向き つき）。はじき で ない ときは null
  const d = Math.hypot(dx, dy);
  if (!(d >= RICE_FLICK_MIN) || !(ms > 0) || ms > RICE_FLICK_MS) return null;
  const v = Math.min(ROLL_MAX, Math.max(1.6, d / ms * RICE_FLICK_K));
  return { x: dx / d * v, y: dy / d * v };
}
function riceFlick(d, e) {   // はなした 指が はじき なら お米に 速さを 足して true（この 指では 歩かない）
  const S = window.nsgStyle;
  if (!S || !S.rich || !d || d.key || d.second || rp.x === null || driving || !rollOn) return false;
  const c = tileClient(rp.x - 0.5, rp.y - 0.5);
  if (!(Math.hypot(d.x - c.x, d.y - c.y) <= RICE_FLICK_NEAR)) return false;
  const v = riceFlickVec(e.clientX - d.x, e.clientY - d.y, performance.now() - (d.t || 0));
  if (!v) return false;
  const a = swipeAt(d.x, d.y), b = swipeAt(e.clientX, e.clientY), m = Math.hypot(b.x - a.x, b.y - a.y), sp = Math.hypot(v.x, v.y);   // 向きは 地図の 上の 向き（画面の 向きと 同じ）
  if (!(m > 0)) return false;
  if (typeof tapS === 'object' && tapS.goal) tapWalkStop();
  rp.vx += (b.x - a.x) / m * sp; rp.vy += (b.y - a.y) / m * sp;
  const all = Math.hypot(rp.vx, rp.vy);
  if (all > ROLL_MAX) { rp.vx *= ROLL_MAX / all; rp.vy *= ROLL_MAX / all; }
  G.notePlayInput(); idleTouch();
  try { S.count('gesture_flick'); } catch (er) { /* 数えない だけ */ }
  return true;
}
function swipeBegin(e, second) {   // 受ける（ここだけ）：この 指の 動きを おぼえはじめる。second：ほかの 指が ぜんぶ 置いた まま の ときに あとから ついた 指
  clearTimeout(swipeS.timer);
  if (typeof tapRingStart === 'function') tapRingStart(e);   // typeof：指の 関数 だけを 取りだす テストでも 止まらない
  swipeS.down = { id: e.pointerId, x: e.clientX, y: e.clientY, ax: e.clientX, ay: e.clientY, ex: e.clientX, ey: e.clientY, hx: 0, hy: 0, wx: 0, wy: 0, key: '', goal: null, second, t: performance.now() };   // t：指が ついた 時刻（はじく 速さ。riceFlick）
  if (typeof holdRollArm === 'function') holdRollArm(second);   // typeof：指の 関数 だけを 取りだす テストでも 止まらない
}
function swipeCancel() {   // とりけし（ここだけ）：待ちを やめて おぼえを 消す。あとから ついた 指が 始めた 歩きは 止める（2本指の 動きに なったら 歩かない）。1本指の 歩きは これまでどおり つづける
  const d = swipeS.down;
  clearTimeout(swipeS.timer);
  swipeS.down = null;
  if (typeof holdRollEnd === 'function') holdRollEnd();   // 2本指・とりけし・画面が かくれた：押して ころがす のも やめる
  if (typeof tapRing === 'object') tapRing.t0 = 0;   // サイクル229：2本指・とりけし では 輪を 出さない
  if (d && d.second && d.goal && tapS.goal === d.goal) tapWalkStop();
}
function swipeEats(e) {   // この 本当の click は、ほかの 指と 同時に ついて いた 指の もの（地図では 使わない・傾きの 許可も 聞かない）。作った click（isTrusted が false）は ここでは 見ない
  return !!e && e.isTrusted !== false && performance.now() - restS.eatAt < REST_EAT_MS;
}
function restLift(e, cancelled) {   // 指が はなれた・とりけされた（ここだけ）。はなした 場所まで 入れて「動いたか」を 決めてから、おぼえを 消す
  const p = restS.pts.get(e.pointerId);
  if (!p) return;
  if (!cancelled) p.far = Math.max(p.far, Math.hypot(e.clientX - p.x, e.clientY - p.y));
  restS.pts.delete(e.pointerId);
  if (p.multi && !cancelled) restS.eatAt = performance.now();   // この 指の click（来る なら すぐ あと）は、地図の 歩きにも 傾きの 許可にも 使わない。地図の 外の 指も 同じ（その 指が のって いた ボタン・タブ 自身は ふつうに 押される）
  const d = swipeS.down;
  if (d && d.second && d.id !== e.pointerId && (cancelled || p.far > REST_PX)) swipeCancel();   // 置いて いた 指が 動いて いた・とりけされた：2本指の 動き
  restSync();
}
function swipeReset() { swipeCancel(); restS.pts.clear(); restS.eatAt = -Infinity; restSync(); }   // 画面が かくれた・前面で なくなった：指の おぼえを ぜんぶ 消す（はなした 知らせが 来ない ことが ある）
// Codex 指摘（PR・2回目）：地図の 外に ついた 指を、地図の 上の 指と 別の 所で あつかって いた（3本め が 外に ついても とりけさない／外に 置いた 指の click で 許可を 聞く）。
// 指が つく・動く・はなれる・とりけされる は、画面の どこでも 同じ 関数（fingerDown・下の pointermove・restLift）を 通す。「地図の 上か」は 指の おぼえの 1つ（map）で、
// 受けて よいか（地図の 上の 指だけ が 歩かせる）に だけ 使う
function fingerDown(e) {   // 指・マウスが ついた（ここだけ）：おぼえる → 受ける か とりけす
  restS.eatAt = -Infinity;   // 新しい 指：前の 指の click は もう 来ない
  const map = e.target === cv, touch = e.pointerType === 'touch';
  if (touch) {
    if (e.isPrimary) restS.pts.clear();   // 主の 指＝ほかに ついて いる 指は ない（はなした 知らせを のがした おぼえが のこって いたら 消す）
    restS.pts.set(e.pointerId, { x: e.clientX, y: e.clientY, t: performance.now(), far: 0, multi: false, map });
    if (restS.pts.size > 1) for (const p of restS.pts.values()) p.multi = true;
  }
  const second = map && touch && !e.isPrimary && restS.pts.size === 2 && restOthers(e.pointerId);
  if (map && !worldMode && (e.isPrimary || second) && e.button === 0) swipeBegin(e, second);
  else if (map || touch) swipeCancel();   // 受けない 指が ついた（地図の 上でも 外でも）：2本指の 動き。地図の 外の マウスは これまでどおり 何も しない
  if (touch) restSync();
}
document.addEventListener('pointerdown', fingerDown, { capture: true, passive: true });
document.addEventListener('pointermove', e => {
  const p = restS.pts.get(e.pointerId);
  if (!p || p.far > REST_PX) return;
  p.far = Math.max(p.far, Math.hypot(e.clientX - p.x, e.clientY - p.y));
  if (p.far <= REST_PX) return;
  restSync();
  const d = swipeS.down;
  if (d && d.second && d.id !== e.pointerId) swipeCancel();   // 置いて いた 指が 動いた：2本指の 動き。受けた 指は 取り消す
}, { capture: true, passive: true });
document.addEventListener('pointerup', e => restLift(e, false), { capture: true, passive: true });
document.addEventListener('pointercancel', e => restLift(e, true), { capture: true, passive: true });
document.addEventListener('visibilitychange', () => { if (document.hidden) swipeReset(); });
window.addEventListener('blur', swipeReset);
cv.addEventListener('pointerdown', e => { swipeS.at = -Infinity; }, { passive: true });   // 新しい 指の 動きの click は 捨てない（捨てるのは なぞりに ついて くる click だけ）。受ける・とりけす は 上の fingerDown
cv.addEventListener('pointercancel', () => swipeCancel(), { passive: true });
cv.addEventListener('pointerleave', e => { const d = swipeS.down; if (!d || e.pointerId === d.id) clearTimeout(swipeS.timer); }, { passive: true });
cv.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && typeof holdS === 'object' && holdS.on && e.pointerId === holdS.id && holdRollEnd()) swipeS.at = performance.now(); }, { passive: true });   // 押して ころがして いる マウスが 地図の 外へ 出た：止める（外で はなしても 転がり つづけない）   // 地図の 外へ 出た 指・マウスは 待たない（外で はなしても、のこった タイマーで 歩きださない）。押した まま もどれば、次の 動きから また はかる
function swipeAt(cx, cy) {   // 画面の 点（clientX・clientY）の 地図の 上の 場所（マス。小数つき）と、画面の 1px が 何マスか（k）
  const r = cv.getBoundingClientRect(), dpr = cv.width / r.width, T = fieldT(Math.min(window.devicePixelRatio || 1, 3)), c = camTile();
  const x = (cx - r.left) * dpr, y = (cy - r.top) * dpr;
  const q = typeof fieldAt === 'function' ? fieldAt(x, y) : { x: c.x + (x - cv.width / 2) / T, y: c.y + (y - fieldCy) / T };
  return { x: q.x, y: q.y, k: dpr / T };
}
function swipeTile(cx, cy) {   // 画面の 点（clientX・clientY）の 下の マス
  const p = swipeAt(cx, cy);
  return [Math.floor(p.x), Math.floor(p.y)];
}
// サイクル203（はじめの 1分）：なぞった 指を おいた まま 待つ 人は、指を はなすまで お米が 動かなかった（3秒 おいて いれば 3秒 何も 起きない）。
// なぞった 先で 指が SWIPE_HOLD_MS 止まったら（SWIPE_HOLD_PX より 動かない）、指を はなさなくても そこへ 歩きだす。行き先は はなした ときと 同じ 決め方（指の 下の マス・窓は 開かない）。
// 歩きだした あと、指を 追いつづける ことは しない（歩くと 地図が 流れて、指の 下の マスが ずれる。なぞって いる 間じゅう 指を 追わせて ためしたら、
// 道を なぞる 指で 行ったり 来たり して、60秒で ゴールに 着かなかった）。
// 素早い なぞり・動かさない 長押し（click）・2本指・せかいちず・窓が 出て いる 間は これまでどおり。傾きの 許可（click で 聞く）には さわらない
// サイクル206（サイクル203 の 手もどり）：なぞる とちゅうで 指が 0.3秒 ためらうと、そこで 行き先が 決まって、その 先の なぞりと はなした 所が すてられて いた
// （0.45秒 ためらう なぞり 3回で 2マス。サイクル203 より 前は 9マス）。道の 曲がり角で 指を 止める 人・ゆっくり なぞる 人が 当たる。
// 直し：歩きだした あとも 同じ 指の 動きは おぼえる。指が 止めた 所（hx・hy）から SWIPE_ON_PX より はなれたら「先へ 進んだ」と 見て、
// 次に 止まった とき（SWIPE_HOLD_MS）か はなした ときに、1回だけ 行き先を かえる。止めた 所から 動かさない 指・そばで はなした 指は これまでどおり（行き先を かえない。
// 地図が 流れても 追わない）。行き先を かえるのは 止まった とき・はなした ときの 1回ずつで、動いて いる 間は 追わない。
// 新しい 行き先は「いま 指の 下に ある マス」では なく「止めた 所の 地図の 場所（wx・wy）から、指が 画面の 上で 進んだ ぶんだけ 先の マス」。
// お米が 歩きだすと 地図が 流れるので、指の 下の マスを そのまま 使うと 行きすぎて 別の 道へ 入った（ためした：のこり 14マス → 26マス）。こう すると、止めずに なぞった ときと 同じ マスに なる
const SWIPE_HOLD_MS = 300, SWIPE_HOLD_PX = 5;
const SWIPE_ON_PX = 24;   // SWIPE_MIN の 2倍（指の ふるえ・はなす ときの ずれでは とどかない）
const swipeOn = (d, x, y) => !d.key || Math.hypot(x - d.hx, y - d.hy) >= SWIPE_ON_PX;   // まだ 歩きだして いない、または 止めた 所から 先へ 進んだ
function swipeWalk(d, cx, cy) {   // 指の 所の マスへ 歩く。歩きだせた ときだけ 行き先（key）と 止めた 所（画面：hx・hy、地図：wx・wy）を おぼえる
  const a = swipeAt(cx, cy), w = d.key ? { x: d.wx + (cx - d.hx) * a.k, y: d.wy + (cy - d.hy) * a.k } : a;
  const q = [Math.floor(w.x), Math.floor(w.y)], key = q[0] + ',' + q[1];
  if (key === d.key) return false;   // 同じ マス：歩きなおさない
  if (!tapWalk(q[0], q[1])) return false;   // いまの マス・道が ない マスなら、同じ 指の つづきの なぞり・はなした 所を これまでどおり 受ける
  d.key = key; d.hx = cx; d.hy = cy; d.wx = w.x; d.wy = w.y; d.goal = tapS.goal;   // goal：この 指が 始めた 歩き（とりけしで 止める 相手）
  return true;
}
function swipeHold() {
  const d = swipeS.down;
  if (!d || !swipeOn(d, d.ex, d.ey) || worldMode || !G.demo || driving || !howtoEl.hidden || mapCovered(false, true)) return;
  if (Math.hypot(d.ex - d.x, d.ey - d.y) < SWIPE_MIN) return;   // 動かして いない 長押しは タップ（click）に まかせる
  const r = cv.getBoundingClientRect();
  if (d.ex < r.left || d.ex > r.right || d.ey < r.top || d.ey > r.bottom) return;   // 地図の 外へ 出た 指は 追わない
  swipeWalk(d, d.ex, d.ey);
}
cv.addEventListener('pointermove', e => {
  const d = swipeS.down;
  if (!d || e.pointerId !== d.id) return;
  if (e.pointerType === 'mouse' && !e.buttons) { swipeCancel(); return; }   // 地図の 外で ボタンを はなした マウス：押して いない 動きでは 歩きださない
  d.ex = e.clientX; d.ey = e.clientY;
  if (typeof tapRing === 'object' && tapRing.t0 && tapRing.id === e.pointerId && Math.hypot(d.ex - d.x, d.ey - d.y) >= TAP_RING_MOVE) tapRing.t0 = 0;   // サイクル229：なぞった（ドラッグ）ら 輪は 消す
  if (typeof holdS === 'object' && holdS.on) return;   // 押して ころがして いる 間：指の 向き だけ 見る（なぞりの 歩き は 始めない）
  if (!swipeOn(d, d.ex, d.ey)) { clearTimeout(swipeS.timer); return; }   // 歩きだした あと、止めた 所の そばに いる（もどって きた）間は 待たない
  if (Math.hypot(d.ex - d.ax, d.ey - d.ay) <= SWIPE_HOLD_PX) return;
  d.ax = d.ex; d.ay = d.ey;   // 動いた：止まった 時間を はかりなおす
  clearTimeout(swipeS.timer); swipeS.timer = setTimeout(swipeHold, SWIPE_HOLD_MS);
}, { passive: true });
cv.addEventListener('pointerup', e => {
  const d = swipeS.down;
  if (!d || e.pointerId !== d.id) return;   // ほかの 指が はなれた（置いた まま の 指 など）：受けて いる 指は そのまま
  clearTimeout(swipeS.timer);
  swipeS.down = null;
  if (typeof holdRollEnd === 'function' && holdRollEnd()) { swipeS.at = performance.now(); return; }   // 押して ころがして いた 指を はなした：止める。この あとの click では 歩かない・窓も 開かない
  if (worldMode || !G.demo || !howtoEl.hidden || mapCovered(false, true)) return;
  if (!d.key && Math.hypot(e.clientX - d.x, e.clientY - d.y) < SWIPE_MIN) {   // 止めた 所へ もう 歩きだした 指は、はじめの 所へ もどして はなしても タップに しない
    if (d.second) { cv.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: e.clientX, clientY: e.clientY })); swipeS.at = performance.now(); }   // あとから ついた 指の タップ：ブラウザは click を 出さないので、同じ 所の click を ここで 出す（下の click と 同じ 道）
    return;
  }
  if (typeof riceFlick === 'function' && riceFlick(d, e)) { swipeS.at = performance.now(); return; }   // A/B style rich：お米を はじいた（歩かない・この あとの click も 使わない）
  swipeS.at = performance.now();   // この あとに 来る click（マウスの ドラッグ）は 使わない
  if (d.key && Math.hypot(e.clientX - d.x, e.clientY - d.y) < SWIPE_MIN) return;   // 歩きだした あと、はじめの 所へ もどして はなした：行き先は かえない
  if (!swipeOn(d, e.clientX, e.clientY)) return;   // 止めた 所の そばで はなした：歩きなおさない・行き先も かえない
  swipeWalk(d, e.clientX, e.clientY);
}, { passive: true });
// スポットをタップすると、ドラクエ風のウィンドウで説明
// 迷路の上はタップ移動を優先。説明はせかいちずなどから開く。
let roadHintAt = -Infinity;
cv.addEventListener('click', e => {
  if (performance.now() - swipeS.at < 400) return;   // なぞって 歩きだした すぐ あとの click
  if (swipeEats(e)) return;   // ほかの 指と 同時に ついて いた 指の click（置いた まま の 指を はなした など）
  // 傾きの 許可は、画面の どこでも 最初に さわった ときに 聞く（下の tiltFirstTouch。サイクル195）
  const r = cv.getBoundingClientRect(), dpr = cv.width / r.width;
  if (mazeOn() && window.nsgMazePuzzle && howtoEl.hidden) {
    // 指の文字を押したときも、下の別の道へ行かず、指先を押したときと同じ経路を使う。
    const demo = tapDemo.last?.at === tapDemo.at ? tapDemo.last : null;
    const label = demo?.label;
    if (label) delete demo.label;
    const onLabel = label && performance.now() - demo.at <= DEMO_TAP_KEEP &&
      Math.hypot(e.clientX - label[0], e.clientY - label[1]) < SWIPE_MIN;
    const x = onLabel ? demo.x : e.clientX, y = onLabel ? demo.y : e.clientY;
    // 低い横画面では手本がピースの手前にずれる。最初の金の道ならピースまで案内する。
    const firstSign = demo?.hand && performance.now() - demo.at <= DEMO_TAP_KEEP &&
      (onLabel || Math.hypot(x - demo.x, y - demo.y) <= DEMO_TAP_R);
    const guide = firstSign && !demo.far && window.nsgMazePuzzle.state();   // 2026-12-14：着く マスを 指して いる 手本の タップは、手本の 指す 所へ（ピースへ すりかえない。demoFarOn の 注）
    const piece = guide && !guide.hidden && guide.assist === 'puzzle' && guide.path.length <= 4
      ? guide.target : window.nsgMazePuzzle.hit((x-r.left)*dpr, (y-r.top)*dpr, x, y);
    if (piece) {
      tapWalk(piece[0]*MZ_K+1, piece[1]*MZ_K+1);
      return;
    }
    if (onLabel) { tapWalk(...swipeTile(x, y)); return; }
  }
  if (mazeOn() && !worldMode && demoTapWalk(e.clientX, e.clientY)) { if (CITY_EDS.has(window.NSG_EDITION && window.NSG_EDITION.id) && !$('pxInfo').hidden && pxInfoReadOnly()) $('pxInfo').click(); return; }   // まちの 版：手本の タップで 歩く ときも 読む だけ の 窓は とじる（開いた まま だと 着いた 判定が 止まる）   // サイクル206：ぎりぎりの 所を 指して いる 手本の そばの タップは、手本の マスへ 歩く
  if (mazeOn() && !worldMode) {   // 縁の 矢印を タップで せかいちず
    const px = (e.clientX - r.left) * dpr, py = (e.clientY - r.top) * dpr, now = performance.now(), inR = q => q && px >= q[0] && px <= q[2] && py >= q[1] && py <= q[3];
    // サイクル208（はじめの 1分）：1つめの ゴールへ 歩いて いる 間に ゴールを もう 1回 タップすると、ゴールが 上の 帯の 下に 入って 縁の 矢印が 出て いて、
    // その 当たり（矢印と 旗の まわり 1.3U の 四角）に 入り、せかいちずに 切りかわった（0.8・1.2・1.5秒 あけて 3回とも）。ゴールは まだ 帯の すぐ 下に 見えて いて、
    // 矢印は その すぐ 上に 出る ので、ゴールを ねらった タップも 矢印の 絵の 半径に 入る。はじめての さんぽ（ゴール 3つ まで）と 歩いて いる さいちゅうは、
    // 矢印の 絵（まん中から 半径 R）を ねらった タップ だけで せかいちずを 開く：余白の タップ・矢印より ゴールの 見えて いる 所に 近い タップは ふつうの 地図の タップ（その 方へ 歩く）
    const pin = mzMap.pin, careful = firstWalk() || !!tapS.goal, gq = careful && mzGoalOnCanvas(r, dpr);
    // 歩いて いる 間は 地図が 動くので、見て ねらった 時の ゴールと 指を はなした 時の ゴールが ずれる（0.17秒で 16px）。ゴールより 矢印の 絵の 半径の 半分 以上 近い タップを 矢印と みる
    // （矢印の 絵の まん中を 押せば、ゴールが 半径の 半分より はなれて いる かぎり これまでどおり せかいちず。運営者の 決めた うごき）
    const dPin = pin ? Math.hypot(px - pin[0], py - pin[1]) : Infinity, onPin = !!pin && dPin <= pin[2] && !(gq && Math.hypot(px - gq[0], py - gq[1]) <= dPin + pin[2] / 2);
    if (!careful || onPin) {
      if (inR(mzMap.arrow) && !arrowYields(px, py) && !(window.nsgCardTapped && window.nsgCardTapped(e.clientX, e.clientY) && !(pin && dPin <= pin[2]))) { if (!mzMap.tapped) { mzMap.tapped = true; try { localStorage.setItem('nsg_mz_arrow_tap', '1'); } catch (err) { /* noop */ } } mzGoalWorld(); return; }   // 縁の 矢印を タップすると せかいちずで ゴールの 場所を 見る（ゴールまでの めいろ図は なくした。運営者の声 2026-10-29）
    }
  }
  // 地図の小さなカードの下にある名所や店を開いて、歩きを止めない。
  const pickedCard = mazeOn() && window.nsgCardTapped?.(e.clientX, e.clientY);
  if (!mazeOn() && !(worldMode && dragMoved)) {   // 当店の札と絵がいちばん上に描かれているので、先に調べる
    const px = (e.clientX - r.left) * dpr, py = (e.clientY - r.top) * dpr;
    const sh = shopHits.find(([a, b, c2, d]) => px >= a && px <= c2 && py >= b && py <= d);
    if (sh) { $('pxInfoBody').innerHTML = G.popupHtml(sh[4]); $('pxInfo').hidden = false; return; }
  }
  if (worldMode) {   // せかいちず：ドラッグでなければ、近くの注目スポットの説明を出す
    if (dragMoved) return;
    const T = wT(Math.min(window.devicePixelRatio || 1, 3)), x = (e.clientX - r.left) * dpr, y = (e.clientY - r.top) * dpr;
    const ab = areaBoxes.find(([b]) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3]);
    if (ab) { $('pxInfoBody').innerHTML = areaHtml(ab[1]); $('pxInfo').hidden = false; return; }
    let hit = null, best = Math.max(T * 1.2, 16 * dpr);
    for (const s of G.spots) {
      if (!worldSpotShown(s)) continue;
      const p = llToW(s.lat, s.lng), d = Math.hypot(x - (cv.width / 2 + (p.x - wcam.x) * T), y - (cv.height / 2 + (p.y - wcam.y) * T));
      if (d < best) { hit = s; best = d; }
    }
    if (hit) { $('pxInfoBody').innerHTML = G.popupHtml(hit); $('pxInfo').hidden = false; return; }
    let bp = null;
    best = Math.max(T, 12 * dpr);
    for (const p of WSIZES[wscale] >= 6 ? worldPois : []) { const d = Math.hypot(x - (cv.width / 2 + (p[0] - wcam.x) * T), y - (cv.height / 2 + (p[1] - wcam.y) * T)); if (d < best) { bp = p; best = d; } }
    if (bp) { $('pxInfoBody').innerHTML = poiHtml(bp); $('pxInfo').hidden = false; }
    return;
  }
  const T = fieldT(Math.min(window.devicePixelRatio || 1, 3));
  const c = camTile();
  let x = (e.clientX - r.left) * dpr, y = (e.clientY - r.top) * dpr;
  if (G.demo && rp.x !== null && !driving && howtoEl.hidden && nazoTap(x, y, performance.now())) return;   // なぞなぞの 札を タップ（nazonazo.js）
  if (G.demo && rp.x !== null && !driving && howtoEl.hidden && Math.hypot(x - (cv.width / 2 + heroScr.x), y - (fieldCy + heroScr.y)) < T * 0.8 && tsunTap(performance.now())) { demoMissTap(); return; }   // お米を つんつん（tsun.js）
  // カードを 取った タップでは 名所・人の 窓を 開かない（カードを 取って、そこへ 歩く だけ）。カードと 窓が 同時に 出て いた（2026-12-10 の 検証）
  const cardTap = pickedCard || !!(window.nsgCardCover && window.nsgCardCover(e.clientX, e.clientY));
  const h = fieldHit(x, y);
  if (h && !cardTap) {
    const poiWalk = !!(h.poi && !h.spot && !h.npc && !h.rival && (mazeOn() || (window.NSG_EDITION && window.NSG_EDITION.id)));
    if (poiWalk) { const lab = String(h.poi[3] || POI_LABEL[h.poi[2]] || '').slice(0, 24); if (lab) G.toast(lab); }
    else {
    if (h.npc) openNpc(h.npc, true);
    if (h.npc) {
      // 2026-12-10 の 検証：遠い ゴールの 人を タップ しても 何も 起きなかった（7回）。ゴールの 人 なら、道すじの おわりの マスへ 歩く（着けば 話せる）
      const gg = G.guide, pe = mzRt.path && mzRt.path.length > 1 ? mzRt.path[mzRt.path.length - 1] : null;
      if (G.demo && gg && gg.kind === 'npc' && gg.id === h.npc.id && pe && mzRt.gid === gg.id && G.dist(G.me, gg) > G.guideRadius(gg)) tapWalk(pe[0] * MZ_K + 1, pe[1] * MZ_K + 1);
      else if (!(gg && gg.kind === 'npc' && gg.id === h.npc.id)) npcOnRouteWalk(x, y);
    }
    else if (h.rival) rivalTalk();
    else { $('pxInfoBody').innerHTML = h.spot ? G.popupHtml(h.spot) : poiHtml(h.poi); $('pxInfo').hidden = false; }
    if (h.rival) npcOnRouteWalk(x, y);   // 2026-12-29：行き先「吉良温泉」の 1歩 手前に 立って いて、何回 タップしても おしゃべり だけで 進めなかった
    return;
    }
  }
  // サイクル232（名所の 窓 で 迷わない）：窓を 開いた まま 窓の 外の 地図を タップ すると、お米は 歩くのに 窓は 開いた まま（12秒 以上）で、手本の 指も 出なかった。
  // 何も ない 所の タップでは、窓の まわりを タップ した ときと 同じ 形で 窓を とじてから（下の #pxInfo の click）、これまでどおり 歩く。名所・人・当店の 札の タップは その 窓に かわる（上で return）
  if (!$('pxInfo').hidden && pxInfoReadOnly()) $('pxInfo').click();   // サイクル232b：読む だけ の 窓 だけ（下の pxInfoReadOnly）
  if (G.demo) {
    if (typeof fieldAt === 'function') { const g3 = fieldAt(x, y); x = cv.width / 2 + (g3.x - c.x) * T; y = fieldCy + (g3.y - c.y) * T; }   // 立体の 画面の 点 → 平らな 地図の 点
    const gx = Math.floor(c.x + (x - cv.width / 2) / T), gy = Math.floor(c.y + (y - fieldCy) / T);
    const moved = tapWalk(gx, gy);   // 何もない所：そこまで歩く
    // 自分のマス以外の、進めなかった通常タップにだけ短いヒント。連続タップに重ねて出さない。
    if (moved === false && mazeOn() && !mapCovered(false, true) && performance.now() - roadHintAt > 5000) {
      const t = targetTile();
      if (gx !== Math.floor(t.x) || gy !== Math.floor(t.y)) { roadHintAt = performance.now(); G.toast('道をタップして進もう'); }
    }
  }
});
function mzGoalOnCanvas(r, dpr) {   // サイクル208：ゴール（道すじの さいご の マス）の キャンバスの 点。キャンバスの 中に 無ければ null
  const p = mzRt.path, e = p && p[p.length - 1];
  if (!e) return null;
  const q = tileClient(e[0] * MZ_K + 1, e[1] * MZ_K + 1), x = (q.x - r.left) * dpr, y = (q.y - r.top) * dpr;
  return x >= 0 && x <= cv.width && y >= 0 && y <= cv.height ? [x, y] : null;
}
// 道すじの 先の マスに 人が 立って いる とき：その マスの タップは 話しかけに なるが、話の 窓は 出さない（2026-12-02）ので、何回 タップしても 進まない ように 見えた
// （2026-12-28 に 遊んで 見つけた：佐久島の 黒壁集落の おばあさんの そばで、行き先「白浜」の 1歩 手前から 45秒 動けなかった）。話しかけて から、道すじの その マスへ 歩く
function npcOnRouteWalk(px, py) {   // px・py：キャンバスの 点。歩きだせたら true
  const path = mzRt.path;
  if (!mazeOn() || !path || path.length < 2 || !G.demo || driving || worldMode) return false;
  const T = fieldT(Math.min(window.devicePixelRatio || 1, 3)), c = camTile();
  const g3 = typeof fieldAt === 'function' ? fieldAt(px, py) : { x: c.x + (px - cv.width / 2) / T, y: c.y + (py - fieldCy) / T }, cx = Math.floor(Math.floor(g3.x) / MZ_K), cy = Math.floor(Math.floor(g3.y) / MZ_K);
  return path.some((q, i) => i > 0 && q[0] === cx && q[1] === cy) && tapWalk(cx * MZ_K + 1, cy * MZ_K + 1);
}
// サイクル206（はじめの 1分）：縁の 矢印の タップの はんい（矢印と 旗の 四角 ＋ まわり 1.3U）が、点線の 道すじの 先の マスに かぶって いた。
// 道すじの 先（ゴールの 旗の そば）を タップすると、歩かずに せかいちずに 切りかわった（320×568 では 開いた 最初の 画面で お米の 2マス 右上）。
// 直し：はんいの 中でも、タップした マスが 点線の 道すじの マスなら 歩きを 先に する。矢印の 絵 そのもの（矢印の まん中から 半径 R）を 押した ときは これまでどおり せかいちず
function arrowYields(px, py) {   // px・py：キャンバスの 点。true：矢印より 道すじの マスを 先に する
  // まちの 版（安城・碧南・岡崎）には せかいちずも もどる ボタン（👣）も 無い。縁の 矢印を タップすると せかいちずが 開いた まま、タップでは めいろに もどれなかった
  // （2026-12-12 の 検証：3つの 版とも、矢印を タップした あと 地図を 4回 タップ・8秒 待っても もどらない。矢印キーを 押すか 開きなおす まで ゴールに 着けない）。
  // まちの 版では いつも 矢印より 地図の タップ（その 所へ 歩く）を 先に する。西尾は 変えない
  if (typeof cityEd === 'function' && cityEd()) return true;   // typeof：arrowYields だけを 取りだす テストでも 止まらない
  const pin = mzMap.pin, path = mzRt.path;
  if (!pin || !path || path.length < 2 || !G.demo || driving) return false;
  // 矢印の 絵の まん中（半径の 半分まで）は せかいちず。その 外がわで 点線の マスに 重なる 所は 歩く（2026-12-29 に 遊んで 見つけた：
  // 点線の 上を おして いる だけ なのに、絵の はしに 入って せかいちずに 切りかわり、転がせなく なった。同じ 道で 4回中 3回）
  if (Math.hypot(px - pin[0], py - pin[1]) <= pin[2] / 2) return false;
  const T = fieldT(Math.min(window.devicePixelRatio || 1, 3)), c = camTile();
  const g3 = typeof fieldAt === 'function' ? fieldAt(px, py) : { x: c.x + (px - cv.width / 2) / T, y: c.y + (py - fieldCy) / T }, cx = Math.floor(Math.floor(g3.x) / MZ_K), cy = Math.floor(Math.floor(g3.y) / MZ_K);
  return path.some((q, i) => i > 0 && q[0] === cx && q[1] === cy);
}
// サイクル206（はじめの 1分）：はじめての ゴール（駅）の すぐ あと、次の ゴールの 人が 2マス先に いる 所では、18px ずれても 歩ける 置き場が なく、
// 手本の 指先は「ぴったり 押せば 歩ける 点」（駅の 特大の 絵の はし）に 出て いた。4〜6px ずれた タップで 駅の 説明の 窓が 開き、手本は 消えた（指が ±8px ぶれる 人 8人中 3人）。
// 直し：手本が その ような 点（まわり 18px の どこかで 窓が 開く 点）を 指して いる ときは、指先から DEMO_TAP_R の 中の タップを「手本の マスへ 歩く」に する（窓を 開く 当たりより 先に 見る）。
// 手本は 指が ついた ときに 消えるので、消える 前の 置き場（tapDemo.last）を DEMO_TAP_KEEP の 間 おぼえて おく。手本が まだ 出て いない ときは、いま 出すなら 指す 所で 見る。
// 18px ずれても 歩ける 置き場の ときは 何も 変えない
const DEMO_TAP_R = 24, DEMO_TAP_KEEP = 1500;   // 24px：指の ずれ（DEMO_SLOP_PX 18）と 手の 絵の まん中（DEMO_HAND_TAP 20）が 入る
function demoTapWalk(cx, cy) {   // cx・cy：画面の 点。手本の マスへ 歩きだせたら true
  if (worldMode || !G.demo || driving || !howtoEl.hidden || rp.x === null) return false;
  let l = tapDemo.last && performance.now() - tapDemo.last.at <= DEMO_TAP_KEEP ? tapDemo.last : null;
  const trail = typeof window !== 'undefined' && window.nsgMazePuzzle?.guide(true);
  const far = Array.isArray(trail) && !l && typeof demoFarOn === 'function' && demoFarOn(tiltBtnWanted() && !tiltG.asked);   // 2026-12-14：手本が まだ 出て いない ときも、出る はずの 手本（着く マス）と 同じ 道で 見る（demoFarOn の 注。typeof：demoTapWalk だけを 取りだす テストでも 止まらない）
  const path = far ? mzRt.path : Array.isArray(trail) ? trail : mzRt.path;
  if (!l && !tapS.goal && path && path.length > 1) {   // 手本が まだ 出て いない（歩いた すぐ あと など）：いま 出すなら どこを 指すか で 見る（前に 見た 所を 先に 押す 人）
    const sp = tapDemoSpot(path, tiltBtnWanted() && !tiltG.asked);
    if (sp) l = { x: sp.q.x, y: sp.q.y };
    if (sp && tiltBtnWanted() && !tiltG.asked) { const H = sp.big ? DEMO_HAND1 : DEMO_HAND; Object.assign(l, { hand: H.h + H.move + H.pad, hw: H.w, dn: !!sp.up }); }
  }
  // サイクル209 の 直し（Codex の 指摘 P2 ×3）：最初の 手本の 手の 絵の 四角（l.hw × l.hand）の 中の タップ（指先から 18px より 外）は 手本の マスへ 歩かせる（手の まん中・手首で
  // せかいちずに 行かない）。絵の 外は ふつうの タップ。タップした 点が 名所・人の 絵・当店の 札（タップで 窓が 開く 所）なら ふつうの タップ（その 説明を 開く）。
  // 助けるのは 傾きの 許可を まだ 聞いて いない 間と、許可を 聞いた その タップ（tiltAsk.at が この タップの はじめ tapDemo.at より あと）だけ。許可の ボタンで 聞いた あとの タップは 助けない
  // （前は はば 24px の 線で 助け、おぼえた 手の はんいが 許可の あとも 1.5秒 のこり、西尾駅の 絵を タップしても 説明が 開かなかった）。2回めから の 手本は これまでどおり（l.hand が ない）
  const onHand = !!(l && l.hand) && (!tiltG.asked || (tiltAsk.at || -1e9) >= tapDemo.at)
    && Math.abs(cx - l.x) <= l.hw / 2 && (cy - l.y) * (l.dn ? -1 : 1) >= 0 && (cy - l.y) * (l.dn ? -1 : 1) <= l.hand && Math.hypot(cx - l.x, cy - l.y) > DEMO_SLOP_PX && !demoWinAt(cx, cy);
  if (!l || (!onHand && Math.hypot(cx - l.x, cy - l.y) > DEMO_TAP_R)) return false;
  if (!onHand && tapDemoWalks(l, DEMO_SLOP_PX)) return false;   // 18px ずれても 歩ける 置き場：これまでどおり（タップした 所で 決まる）
  tapDemo.last = null;
  const q = swipeTile(l.x, l.y);
  return tapWalk(q[0], q[1]);
}
// 操作して移動：地面をタップすると、そこまで道を探して1マスずつ歩く（車のときは道だけなので、スティックで）
//   ・スティック・矢印キーをさわる、窓が開く、着けない所になる、のどれかでやめる。歩いている間は、おまかせ歩きは休む
// 地図の上に何か開いている（ほうびの知らせ・ミニゲーム・説明の窓・きろく などのパネル・はじめの画面・ダイアログ（シェア・クーポン・ホーム画面に追加 など、role="dialog" のものぜんぶ））：
// 見ていない間に うしろで歩いて、たからばこなどが進まないように
//   free：話の窓（#pxInfo）は のぞく（窓を 開いたまま 歩ける：めいろの 迷路時計・タップ歩き）
//   soft：下に 出る 小さな「ホーム画面に追加」の 帯は のぞく（地図は 見えている。めいろの お米と 時計は 止めない）
function mapCovered(soft, free) {
  return document.body.classList.contains('jump-open')
    || !!document.querySelector(`${free ? '' : '#pxInfo:not([hidden]), '}.panel:not([hidden]), #intro:not([hidden]), [role="dialog"]:not([hidden])${soft ? ':not(#a2hs)' : ''}`);
}
function tapWalkStop() { clearTimeout(tapS.timer); tapS.timer = null; tapS.path = []; tapS.goal = null; }
// 地図（キャンバス）より外をさわったら（こよみの札・ボタン・タブ など、何を開くときも）やめる。勝手に出てくるもの（ほうびの知らせ・ダイアログ）は mapCovered で
document.addEventListener('pointerdown', e => { if (tapS.goal && e.target !== cv) tapWalkStop(); }, true);
// サイクル206（はじめの 1分・おそい スマホ）：歩きの 1歩は 0.18秒おきの はずが、絵を 描くのに 手いっぱいの スマホでは タイマーが おくれて のびて いた
// （はかった：CPU を 4倍 おそく すると 1歩 0.35秒・6倍で 0.54秒。お米は 半分〜3分の1の 速さで 歩き、はじめての ゴールが おそく なる）。
// タイマーは 絵を 描く こまの あとまわしに なり、0.06秒の タイマーでも 0.1〜0.5秒 おくれた。
// 直し：次の 1歩を ふむ 時刻（tapS.due）を おぼえ、おくれた ぶんだけ 次を 早める。時刻が 来て いたら、絵を 描く こまの はじめ（frame）でも ふむ（タイマーは そのまま のこす：地図を 描いて いない 間の ため）。
// 1歩ずつ ふむ ことは 同じ（まとめて 2歩は ふまない・間は TAP_STEP_MIN より つめない）。長く 止まって いた あと（タブを かくした など）も、とりもどすのは 次の 1歩ぶん だけ
const TAP_STEP_MS = 180, TAP_STEP_MIN = 60;
function tapWalkTick() {
  tapS.timer = null;
  tapDemo.walkT = performance.now();   // サイクル198：タップ・なぞりで 歩いて いる（着いた あとの 手本を 早く 出す）
  const hs = typeof mzHitStop === 'number' && typeof mzGoalStop === 'object' && mzGoalStop.until === mzHitStop ? mzHitStop - tapDemo.walkT : 0;   // サイクル220b（見直し P3）：ゴールの 止めの とき だけ（かべの 止め 45ms では 待たせない）   // サイクル220：ゴールの 止めの 間は ふまない。道は のこして 止めの あとに ふむ（入力を 落とさない）
  if (hs > 0 && tapS.path.length) { tapS.due = mzHitStop; tapS.timer = setTimeout(tapWalkTick, hs); return; }
  const nx = tapS.path.shift(), t = targetTile(), sx = Math.floor(t.x), sy = Math.floor(t.y);
  if (!nx || !G.demo || !active || worldMode || driving || mapCovered(false, true) || Math.abs(nx[0] - sx) + Math.abs(nx[1] - sy) !== 1) return tapWalkStop();
  if (!step(nx[0] > sx ? 'right' : nx[0] < sx ? 'left' : nx[1] > sy ? 'down' : 'up') || !tapS.path.length) return tapWalkStop();
  const now = performance.now(), gap = G.autoInterval ? Math.min(TAP_STEP_MS, G.autoInterval()) : TAP_STEP_MS;
  tapS.due = Math.max((tapS.due || now) + gap, now + Math.min(gap, TAP_STEP_MIN));
  tapS.timer = setTimeout(tapWalkTick, tapS.due - now);
}
function tapWalk(gx, gy) {
  G.notePlayInput();
  idleTouch();
  tapWalkStop();
  if (driving) { G.toast('🚗 車は スティックで うごかします'); return false; }
  const t = targetTile(), sx = Math.floor(t.x), sy = Math.floor(t.y);
  // 宝箱は門の側から入る。箱のマスのほうが近い道でも、箱の上で立ち往生しない。
  const puzzle = typeof window !== 'undefined' && mazeOn() && window.nsgMazePuzzle?.state?.();
  const gate = puzzle && !puzzle.hidden && puzzle.gate && puzzle.target &&
    gx === puzzle.target[0] * MZ_K + 1 && gy === puzzle.target[1] * MZ_K + 1 ? puzzle.gate : null;
  if (!gate && sx === gx && sy === gy) { if (typeof demoMissTap === 'function') demoMissTap(); return false; }   // サイクル214：自分の マス（typeof：tapWalk だけを 取りだす テストでも 止まらない）
  const avoid = new Set((G.npcs || []).map(n => { const q = npcTile(n); return q.x + ',' + q.y; }));   // 人のマスは通らない（ぶつかると話しかけてしまう）
  let path;
  if (gate) {
    const ax = gate[0] * MZ_K + 1, ay = gate[1] * MZ_K + 1;
    path = planPath(sx, sy, ax, ay, 0, avoid);
    // 行けないときの探索結果は途中まで。離れたマスをつながず、通れるところまで歩く。
    const end = path[path.length - 1] || [sx, sy];
    if (end[0] === ax && end[1] === ay) path.push(...planPath(ax, ay, gx, gy, 0, avoid));
  } else path = planPath(sx, sy, gx, gy, mazeOn() ? (mzType(Math.floor(gx / MZ_K), Math.floor(gy / MZ_K)) === 1 ? 0 : 2) : BLOCK.has(codeAt(gx, gy)) ? 1 : 0, avoid);   // 建物や水（めいろでは 壁の かたまり）をタップしたら、そのそばまで
  // 名所へ 入る 参道の マスは 種類が「建物」の まま なので、そのそば 2マスで 着いた 扱いに なり、すぐ となりの 参道を 押すと 1歩も 動かなかった
  // （2026-12-29 に 遊んで 見つけた：福泉寺・西尾いきものふれあいの里）。参道の マスは 通れるので、押した マスまで 歩く
  if (!path.length && !gate && mazeOn() && typeof mzSpotCell === 'function' && mzSpotCell(Math.floor(gx / MZ_K), Math.floor(gy / MZ_K))) {
    const on = planPath(sx, sy, gx, gy, 0, avoid), end = on[on.length - 1];
    if (end && end[0] === gx && end[1] === gy) path = on;   // とちゅう までしか 行けない ときは 動かない（これまでどおり）
  }
  if (!path.length) { if (navigator.vibrate) navigator.vibrate(20); if (typeof demoMissTap === 'function') demoMissTap(); return false; }   // サイクル214：道の ない 所
  tapS.path = path; tapS.goal = path[path.length - 1]; tapS.due = performance.now();
  if (Math.hypot(tiltG.x, tiltG.y) < TAP_TILT_OVER) {
    rp.vx = rp.vy = 0;   // サイクル209：転がって いる とちゅうの タップでも、歩きは のこりの いきおいを 持ちこさない（上の TAP_TILT_OVER の 注）
    // サイクル213：小さな 傾き（4度）で お米が やわらかい 生け垣に 押しつけられた まま タップすると、歩いて いる 間は 傾きを 入れない ので、
    // 生け垣の ばね だけが のこって お米を 押しもどし（速さ 1〜4マス/秒）、道から はみ出して 歩きが 取り消される ことが あった（通しの 確かめで 12回に 1回）。
    // 歩きだす ときに めりこみを ほどく（へこみの 絵は ばねで もとへ もどる。歩きが 終われば 傾きは これまでどおり 効く）
    if (mzSoft.on) {   // めりこんだ ぶん だけ、お米を 筒の ふちまで もどして から ほどく（しるし だけ 消すと、1歩で 終わる 歩きの あと めりこんだ 所に 止まった まま に なる。レビューの 指摘）
      const q = mzNear(rp.x, rp.y);
      if (q && q.d > MZ_TUBE) { const k = MZ_TUBE / q.d; rp.x = q.x + (rp.x - q.x) * k; rp.y = q.y + (rp.y - q.y) * k; }
    }
    mzSoft.on = false; mzSoft.vin = 0; mzSoft.pen = 0;
  }
  tapWalkTick();
  return true;   // 歩きだせた（となりの マスへ 1歩で 着いて、もう 行き先が のこって いない ときも）
}
// サイクル208（はじめの 1分）：地図の 名所の 絵を タップすると 窓が 地図の 上の がわに 開き、同じ 所を もう 1回 タップすると 窓の「教える」に 当たって、
// おたよりの 入力の 画面に なった（390×844 で 4回とも。窓は 自分では 閉じない）。地図の タップで 開いた 窓の ボタン（リンク）が タップした 点の まわり
// （PXINFO_GAP）に 来る ときだけ、窓の 中身を タップした 点の 下へ ずらす（中身の 高さ・流れは かえない。窓は なくさない）。
// きまりは 1つ：ずらしは「いまの 画面で、ボタン（▶ とじる も）が ぜんぶ 見える 所（下の 欄・キーボードの 上）に 入る」ときだけ。開いた とき・中身が かわった とき・
// 画面の 大きさや 向き・下の 欄の 高さ・見える 所（visualViewport）が かわった ときに 計算しなおす。回して はばが かわったら、タップの 点は もう 意味が ないので 0 に もどす
// （外の 読み手の 指摘：390×844 で 開いて 844×390 に 回すと 242px の ずらしが のこり、「▶ とじる」が 画面の 外に 出て 押せなかった）
const pxInfoTap = { x: 0, y: 0, t: -1e9 };
const PXINFO_GAP = 24;   // タップした 点と 窓の ボタンの あいだ（px。指の ずれ）
const pxInfoShift = { on: false, x: 0, y: 0, w: 0 };   // いま 開いて いる 窓を 開いた 地図の タップ（on：地図の タップで 開いた）
function pxInfoPlace(why) {   // why：'resize'（画面・下の 欄・見える 所が かわった）。ほかは 開いた・閉じた・中身が かわった
  const el = $('pxInfo'), dq = el && el.querySelector('.dq');
  if (!el || !dq) return;
  if (el.hidden) { dq.style.marginTop = ''; pxInfoShift.on = false; return; }   // 閉じたら もとに もどす
  if (why !== 'resize' && performance.now() - pxInfoTap.t <= 800) Object.assign(pxInfoShift, { on: true, x: pxInfoTap.x, y: pxInfoTap.y, w: innerWidth });   // 地図の タップで 開いた（中身が かわった）
  else if (why === 'resize' && pxInfoShift.on && innerWidth !== pxInfoShift.w) pxInfoShift.on = false;   // 回した（はばが かわった）
  dq.style.marginTop = '';
  if (!pxInfoShift.on) return;
  const x = pxInfoShift.x, y = pxInfoShift.y, gap = PXINFO_GAP, d = dq.getBoundingClientRect();
  const near = [...dq.querySelectorAll('button, a')].some(b => { const q = b.getBoundingClientRect();
    return q.width > 0 && q.top < d.bottom && q.bottom > d.top && q.left < x + gap && q.right > x - gap && q.top < y + gap && q.bottom > y - gap; });   // 見えて いる ボタン だけ
  if (!near) return;
  const sh = $('sheet'), sr = sh && sh.getBoundingClientRect(), r = el.getBoundingClientRect(), vv = window.visualViewport;   // 下の 欄は position:fixed（offsetParent では 見えるか 分からない）。かくれて いれば 高さ 0
  const bottom = Math.min(r.bottom, innerHeight, sr && sr.height > 0 ? sr.top : Infinity, vv ? vv.offsetTop + vv.height : Infinity) - 8;   // 見える 所の 下（下の 欄・キーボードの 上）
  const down = Math.min(y + gap - d.top, bottom - d.bottom);
  if (down > 0) dq.style.marginTop = Math.round(down) + 'px';
}
const pxInfoResize = { raf: 0 };
function pxInfoReplace() {   // 画面の 大きさ などが かわった：次の こまで 1回だけ 計算しなおす
  if (pxInfoResize.raf || !$('pxInfo') || $('pxInfo').hidden) return;
  pxInfoResize.raf = requestAnimationFrame(() => { pxInfoResize.raf = 0; pxInfoPlace('resize'); });
}
// サイクル232b（見直し P1・P2）：地図の タップで とじて よいのは 読む だけ の 窓。とじると 何かが 決まる 窓・書きかけ の 窓は とじない（前と 同じ：窓は 開いた まま 歩く）
//  ・えらぶ 窓（はじめの 1枚・しるしの 2枚 から 1枚。.pick-first・[data-pick-dot]）：とじると game.js の 見はり が 左の 1枚（cands[0]）に 決めて、えらびなおせなかった
//  ・字の 入った 入力欄（input・textarea）・入力欄に フォーカス（地図を さわる 前の pointerdown で 見る。地図を さわると フォーカスは はずれる）：書きかけ が 消えた
//  ・とじると 人が お米を 行き先へ 押す 話（npcSend）：タップ した 所へ 歩く のと けんか する
const pxInfoEdit = { t: -1e9 };
document.addEventListener('pointerdown', e => { const a = document.activeElement; if (e.target === cv && a && $('pxInfo').contains(a) && a.matches('input, textarea, select, [contenteditable]')) pxInfoEdit.t = performance.now(); }, true);
function pxInfoReadOnly() {
  const b = $('pxInfoBody');
  if (!b || npcSend) return false;
  if (b.querySelector('.pick-first, [data-pick-dot]')) return false;
  if (performance.now() - pxInfoEdit.t < 1500) return false;
  return ![...$('pxInfo').querySelectorAll('input, textarea')].some(f => (f.type === 'checkbox' || f.type === 'radio') ? f.checked !== f.defaultChecked : f.type !== 'hidden' && f.value !== '');
}
document.addEventListener('click', e => { if (e.target === cv) { pxInfoTap.x = e.clientX; pxInfoTap.y = e.clientY; pxInfoTap.t = performance.now(); } }, true);   // 地図の タップの 点（地図の click より 先に 見る）
if (window.MutationObserver && $('pxInfo')) new MutationObserver(() => pxInfoPlace()).observe($('pxInfo'), { attributes: true, attributeFilter: ['hidden'], childList: true, subtree: true });   // 開いた・閉じた・中身が かわった
window.addEventListener('resize', pxInfoReplace);   // 回す・アドレスバーの 出入り・大きさ
if (window.visualViewport) visualViewport.addEventListener('resize', pxInfoReplace);   // キーボード・拡大
if (window.ResizeObserver) { const ro = new ResizeObserver(pxInfoReplace); if ($('sheet')) ro.observe($('sheet')); if ($('pxInfo')) ro.observe($('pxInfo')); }   // 下の 欄の 高さ・地図の 大きさ
$('pxInfo').addEventListener('click', e => {
  if (e.target === $('pxInfo') || e.target.closest('[data-close]') || e.target.closest('[data-move]')) {
    $('pxInfo').hidden = true;
    if (mzArrive.call && !sight.n) { G.callNpc(null); mzArrive.call = ''; }   // めいろの ゴールで「近くで 話せる」あつかいに した 人は、窓を とじたら もどす（めいろの 更新が 止まっていても）
  }
});

G.onModeChange(updatePad);
G.onModeChange(() => { if (driving) setDriving(false); });
// はじめての人はドット絵（ダンジョン風）のせかいちずから
let initial = 'px', worldOn = '1';
try { initial = 'px'; worldOn = localStorage.getItem('nsg_world_on') ?? '1'; } catch (e) { /* noop */ }
// 戻ってきた操作プレイヤー（はじめてでなく、モードが demo）は、せかいちずでなく歩く地図から開く（すぐ転がれる。保存した nsg_world_on は書き換えない）
let backPlayer = false;
try { backPlayer = !!store.get('nsg_started') && store.get('nsg_mode') === 'demo'; } catch (e) { /* noop */ }
if (initial === 'px') { setActive(true); if (worldOn === '1' && !backPlayer) setWorld(true); }

// テスト用
// めいろ（meiro.js）が使うもの：地図のマス・盤の絵・区画の読みこみ・傾き・音・うしろの地図を止める
const meiroApi = {
  C, CHUNK, codeAt, paintRegion, ensureChunk, chunkState,
  toTile, toLatLng, spriteOf: sp => spriteOf(sp)[0],
  hedgeStyleAt: (tx, ty) => mzStyle(Math.floor(tx / MZ_K), Math.floor(ty / MZ_K)), hedgePat: (x, ox, oy, tile, style) => mzHedgePat(x, ox, oy, tile, style),   // 盤の 台の ふちも 地図と 同じ 生け垣の 種類で（tile：地図の 1マスの 点の 大きさ）
  forgetChunk(cx, cy) { const k = cx + '_' + cy, c = chunks.get(k); if (c && c.state === 'fail') chunks.delete(k); },   // 読めなかった区画を わすれる（やりなおしで すぐ 読みなおす。ふだんは 60秒 待つ）
  slopeAt: (x, y) => slopeAt(x, y), get demGen() { return demGen; },   // 坂（マス/秒² の加速）と、標高が とどくたびに ふえる数（盤を 描きなおす）
  tilt: () => tiltG, tiltAsk, tiltReset, tiltNeedsPermission, koto: (v, low) => kotoSound(v, low), splash: v => splashSound(v), boing: (v, hi) => boingSound(v, hi), rumble: v => rumbleTick(v, GROUND.road),   // rumble：転がる音（速さは 地図の マス/秒）
  pause(on) { meiroPause = !!on; dirty = true; if (on && mzNext.hold) { mzNext.hold = false; if (G.toastFlush) G.toastFlush(); } },   // 止める ときは「つぎの ゴール」で 待たせた 知らせを 出す
};
window.nishio3D = { layer: () => (v3On ? { ctx: ctx0, stand: v3Stand } : null), stats: () => v3 && v3.stats(), fill: () => v3 && v3.fill() };   // 確かめ用
window.nishioPixel = { soundContext, cheerSound: grainSound, get houseCut() { return houseCut; }, giantWashLayout, drawGiantWash, seimaiLayout, drawShopSeimai, riceJourneyLayout, drawRiceJourney, blinkOn, BLINK_MS, BLINK_SHUT_MS, get riceEye() { return riceEyeAt; }, grow: { stage: () => grow.stage, stageFor: growStageFor, TH: GROW_TH, popAt: () => grow.popT }, firstRoute: { shape: mzPathShape, simple: mzFirstSimple, LIM: MZ_FIRST_SIMPLE }, firstBest: mzFirstBest, get goalArrowRect() { return mzMap.arrow ? mzMap.arrow.slice(0, 4) : null; }, get goalArrowPin() { return mzMap.arrow && mzMap.pin ? mzMap.pin.slice(0, 3) : null; }, feel: { speed: feelSpeed, spring: squashSpring, V_MAX: FEEL_V_MAX, SQ_MAX }, fix206: { tapTiltOver: TAP_TILT_OVER, demoMove: DEMO_MOVE, demoTapR: DEMO_TAP_R, restMs: REST_MS, restPx: REST_PX, swipeOnPx: SWIPE_ON_PX, tiltKeepDeg: TILT_KEEP_DEG }, collected: { has: collectedOf }, roadShape: { of: roadShapeOf, corner: roadShapeCorner, missing: roadShapeMissing, end: roadShapeEndDir, straight: roadShapeStraightDir }, glanceShift, asleepShut, happyFace, meiroApi, heroGiant: () => heroGiantId, pickHeroGiant, HERO_GIANT_RANGE, maze: { half: () => ({ cell: mzHalf.cell ? [...mzHalf.cell] : null, passed: !!mzHalf.passed }), halfCell: mzHalfCell, halfPassed: mzHalfPassed, HALF_MIN: MZ_HALF_MIN, goalFxSpec: () => ({ ...MZ_GOAL_FX }), wallTheme: () => mzWallTheme(), on: () => mazeOn(), playing: () => active && mazeOn(), next: () => ({ want: mzNext.want, t0: mzNext.t0, on: mzNextOn(), labHide: !!mzNext.labHide, arrowDim: !!mzNext.arrowDim, box: mzNext.box || null }), goal: id => {   // id の 名所が いまの ゴール（か 2分 以内の 前の ゴール）なら、かかった 時間と めいろの 道のり
    mzGoalAsk.id = '';   // 保留中の 着いた名所は 入口で 消す（失敗した goal で 前の id が 残らない。サイクル166 Codex指摘）
    if (!mazeOn()) return null;
    const now = performance.now(), pv = mzRt.prev, g = mzRt.gid === id ? { t0: mzRt.t0, len0: mzRt.len0, warp: mzRt.warp, moves: mzMv.n, run: { ...mzRt.run } } : pv && pv.id === id && now - pv.at < 120000 ? pv : null;
    if (!g || !g.t0) return null;
    mzGoalAsk.id = id; mzGoalAsk.at = now;
    const sec = g.sec !== undefined ? g.sec : (now - g.t0) / 1000;
    return { sec, m: Math.max(0, g.len0 - 1) * MZ_K * TILE_M, run: g.run || null, warp: !!g.warp };   // warp：とちゅうで とびこえた
  }, goalFx: text => mzGoalFx(text), fxKinds: () => mzFx.map(p => p.k), route: () => (mazeOn() && mzRt.path ? { cells: mzRt.path.length - 1, m: (mzRt.path.length - 1) * MZ_K * TILE_M } : null), get banner() { return mzBanner.t0 ? mzBanner.text : ''; }, bannerArt: () => mzBanner.gid || '', arrive: () => ({ done: mzArrive.done, covered: mapCovered(), howto: !howtoEl.hidden, sight: sightBusy(), soon: !!(G.rewardSoon && G.rewardSoon()), g: G.guide && { kind: G.guide.kind, id: G.guide.id, d: G.me ? Math.round(G.dist(G.me, G.guide)) : null, r: G.guideRadius(G.guide) }, t0: mzRt.t0 }), prevAge: ms => { if (mzRt.prev) mzRt.prev.at -= ms; return !!mzRt.prev; }, routePath: () => (mazeOn() && mzRt.path ? mzRt.path.map(p => [p[0], p[1]]) : null), holdRoll: () => ({ on: holdS.on, ms: HOLD_ROLL_MS, force: holdS.on ? holdRollForce() : null, v: [rp.vx || 0, rp.vy || 0] }),   // 確かめ用：押して ころがして いるか・いまの 力・速さ
  hint: () => { mzRt.showUntil = performance.now() + 6000; }, lost: () => { mzRt.bestT -= 26000; mzRt.showUntil = 0; }, help: () => ({ on: mzHelpOn(), dots: mzHelp.dots, dead: mzHelp.dead, goals: mzGoalsDone(), told: mzHelp.told, helpToast: !!mzHelp.helpToast, banner: !!(mzNext.want || mzNext.t0) }), helpReset: () => { mzHelp.told = false; mzHelp.helpToast = false; }, crows: () => ({ on: mzCrowOn(), hits: mzCrow.hits, shoo: mzCrow.shoo, list: mzCrow.list.map(c => ({ cx: c.cx, cy: c.cy, nx: c.nx, ny: c.ny, t: c.t, chase: c.chase, scared: !!c.scared })) }), scare: () => ({ on: mzScare.on, cx: mzScare.cx, cy: mzScare.cy, left: Math.max(0, mzScare.until - performance.now()), got: mzScare.got }), mvSim: (n0, cells, dt) => { const m = { n: 0, cell: '', prev: '', t: 0, undo: false, x: 0, y: 0 }; let t = 0; for (const c of cells) { if (c === 'R') { mzMvReset(m); continue; } mzMvStep(m, c[0], c[1], t); t += dt; if (m.n === 1 && n0) m.n = n0; } return m.n; }, scarePut: (cx, cy) => { Object.assign(mzScare, { cx, cy, on: true, until: 0, t0: performance.now() }); }, crowPut: (cx, cy) => { mzCrow.list = []; mzCrow.list.push({ id: ++mzCrow.seq, cx, cy, nx: cx, ny: cy, t: 0, dx: 0, dy: 0, chase: false }); mzCrow.hitT = 0; }, open: (cx, cy, dx, dy) => mzOpen(cx, cy, dx, dy), type: (cx, cy) => mzType(cx, cy), spot: (cx, cy) => mzSpotCell(cx, cy), trail: () => [...mzTrail.keys()], mini: () => mzMiniState(), tiles: () => ({ n: mzTiles.size, size: MZ_TILE_N, list: [...mzTiles.values()].map(t => [t[0], t[1]]) }), miniPut: (cx, cy) => { mzMini.seen.set(cx + ',' + cy, '#ffd84a'); }, get mapArrow() { return mzMap.arrow; }, get arrowAt() { return mzMap.pin || null; }, get goalLab() { return mzMap.goalLab || null; }, get worldGoal() { return worldMode ? mzMap.worldGoal || null : null; }, hudRects: () => mzHudRects(-1e9), clock: () => (mazeOn() && mzRt.t0 && mzRt.len0 ? { sec: (performance.now() - mzRt.t0) / 1000 } : null), padsNear: (r = 12) => { const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K), out = []; for (let y = b - r; y <= b + r; y++) for (let x = a - r; x <= a + r; x++) { const d = mzPadAt(x, y); if (d >= 0) out.push([x, y, d]); } return out; }, get padHits() { return mzPad.hits; }, get padChain() { return { n: mzPad.chain, best: mzPad.best }; }, linesNear: () => { const out = []; mzLinesNear(L => out.push({ dots: L.dots.map(d => [...d]), left: L.taken.filter(t => !t).length })); return out; }, get dots() { return { n: mzDots.d === jstDay() ? mzDots.n : 0, lines: mzDots.lines }; }, meibutsuTip: () => mzMeibutsuTip(), pebPct: () => { const a = rp.x === null ? null : mzAreas.get(Math.floor(rp.x / MZ_K / MZ_R) + '_' + Math.floor(rp.y / MZ_K / MZ_R)); return a ? { pct: mzPebPct(a), ...mzPebStat(a) } : null; }, pebsNear: (r = 12) => { const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K), out = []; for (let y = b - r; y <= b + r; y++) for (let x = a - r; x <= a + r; x++) if (mzPebOk(mzAreas.get(Math.floor(x / MZ_R) + '_' + Math.floor(y / MZ_R)), x, y)) out.push([x, y]); return out; }, grainsNear: (r = 12) => { const a = Math.floor(rp.x / MZ_K), b = Math.floor(rp.y / MZ_K), out = []; for (let y = b - r; y <= b + r; y++) for (let x = a - r; x <= a + r; x++) if (mzType(x, y) === 1 && mzGrainAt(x, y)) out.push([x, y]); return out; }, K: MZ_K, clockS: MZ_CLOCK_PX, tapK: MZ_TAP_K, get arrowTapped() { return mzMap.tapped; }, near: (x, y) => mzNear(x, y), gates: () => [...mzGate.keys()], gatesUsed: () => [...mzGateUsed], gateWalk: (p, a, b) => mzGateWalk(p, a, b), zoneTint: (cx, cy) => { const a = mzArea(cx, cy); return a ? mzZoneTint(a) : null; }, style: (cx, cy) => mzStyle(cx, cy), soft: () => ({ ...mzSoft }), chase: () => ({ at: mzChase.cx < 0 ? null : [mzChase.cx, mzChase.cy], start: mzChase.sx < 0 ? null : [mzChase.sx, mzChase.sy], caught: mzChase.caught, dist: mzChase.dist, won: mzChaseWon }), chaseGoal: id => mzChaseGoal(id), torch: () => mzTorchState(), brigade: () => mzBrigadeState(), purify: () => mzPurifyState(), rescue: () => mzRescueState(), cube: () => ({ got: mzCube.got, at: mzCube.cx < 0 ? null : [mzCube.cx, mzCube.cy], start: mzCube.sx < 0 ? null : [mzCube.sx, mzCube.sy], done: !!mzCube.doneAt, big: !!mzCube.doneAt && performance.now() - mzCube.doneAt < MZ_CUBE.bigMs }), cubeReveal: () => mzCubeReveal(), rescueGoal: id => mzRescueGoal(id), energyCharge: () => mzEnergyCharge(), torchFlame: () => mzTorchFlameScale(), torchLit: () => mzTorchLit(), energy: () => ({ steps: mzEnergy.steps, need: MZ_ENERGY.need, bursts: mzEnergy.bursts, burstT0: mzEnergy.burstT0, lastCx: mzEnergy.lastCx, lastCy: mzEnergy.lastCy }), fruit: () => ({ left: mzFruit.left, at: mzFruit.cx < 0 ? null : [mzFruit.cx, mzFruit.cy], start: mzFruit.sx < 0 ? null : [mzFruit.sx, mzFruit.sy] }), piece: () => ({ got: mzPiece.got, at: mzPiece.cx < 0 ? null : [mzPiece.cx, mzPiece.cy], start: mzPiece.sx < 0 ? null : [mzPiece.sx, mzPiece.sy], done: !!mzPiece.doneAt }), view: () => ({ done: mzView.done, at: mzView.cx < 0 ? null : [mzView.cx, mzView.cy], start: mzView.sx < 0 ? null : [mzView.sx, mzView.sy], clear: mzViewClear(performance.now()) }), spring: () => ({ ...mzSpring, left: Math.max(0, mzSpring.until - performance.now()) }), springPut: (cx, cy) => { Object.assign(mzSpring, { cx, cy, on: true, t0: performance.now() }); }, springOn: (ms = MZ_SPRING_MS) => { mzSpring.until = performance.now() + ms; }, springBoing: () => mzSpringChain(performance.now()), area: (cx, cy) => mzArea0(cx, cy), critters: () => mzCritDrawn.slice(), critFled: () => mzCritFled.size, critHi: () => mzCritHiN, critMode: () => mzCritMode, say: () => ({ t: '', on: false, log: [] }), sayNow: (t, ms) => riceSay(t, ms, 'happy') }, townBanner: name => { here.banner = name; here.bannerAt = performance.now(); here.box = null; here.waited = 0; here.lastT = 0; }, get riceBox() { return roll.box || null; }, get townWait() { return here.waited || 0; }, set townWait(v) { here.waited = v; }, get townBox() { return here.banner && here.box || null; }, get townDodged() { return !!(here.banner && here.dodged); }, get toastDodgeOff() { return toastDodgeOff; }, set toastDodgeOff(v) { toastDodgeOff = !!v; wtd.key = ''; }, critterSprite: id => critterSprites[id], waterKind, critterStep, suzume: { get list() { return suzume.list.map(b => ({ x: b.x, y: b.y, fly: !!b.fly })); }, put: (x, y) => { suzume.list.length = 0; suzume.next = performance.now() + 6e4; suzumeSpawn(x, y, performance.now() - 1000); }, clear: () => { suzume.list.length = 0; suzume.next = performance.now() + 6e4; }, NEAR: SUZUME_NEAR, visit: () => suzumeVisit(performance.now()), VISIT: SUZUME_VISIT }, neko: { get cat() { const n = neko.cat; return n && { x: n.x, y: n.y, awake: performance.now() - n.awake < NEKO_AWAKE }; }, put: (x, y) => { neko.next = performance.now() + 6e4; neko.cat = { x: x + 0.5, y: y + 0.6, t0: performance.now(), awake: 0, dir: 1, col: NEKO_COLS[0] }; }, clear: () => { neko.cat = null; neko.next = performance.now() + 6e4; }, NEAR: NEKO_NEAR }, deai: { get d() { const d = deai.d; return d && { id: d.id, x: d.x, y: d.y }; }, put: (x, y, id) => { const now = performance.now(); deai.next = now + 6e5; deai.d = { id: id || 'medaka', x, y, t0: now }; }, clear: () => { deai.d = null; deai.next = performance.now() + 6e5; }, get drawn() { return deai.drawn; } }, nakama: { get n() { const n = nakama.n; return n && { kind: n.kind, x: n.x, y: n.y, stop: !!n.stop }; }, kind: () => nakamaKind(), kinds: () => nakamaKinds(), put: (x, y, k) => { const now = performance.now(); nakama.next = now + 6e4; nakama.n = { kind: k || nakamaKind() || 'nasu', x, y, t0: now, last: now, ang: 0, stop: 0 }; }, clear: () => { nakama.n = null; nakama.next = performance.now() + 6e4; }, FOLLOW: NAKAMA_FOLLOW }, kaeru: { get list() { return kaeru.list.map(f => ({ x: f.x, y: f.y, jump: !!f.jump })); }, season: () => kaeruSeason(), put: (x, y) => { const now = performance.now(); kaeru.next = now + 6e4; kaeru.list = [{ x: x + 0.5, y: y + 0.5, t0: now, jump: 0, dir: 1, into: [1, 0], seed: 0 }]; }, clear: () => { kaeru.list.length = 0; kaeru.next = performance.now() + 6e4; }, NEAR: KAERU_NEAR }, mushi: { get m() { const m = mushi.m; return m && { kind: m.kind, x: m.x, y: m.y, flee: !!m.flee }; }, kind: () => mushiKind(), put: (x, y, k) => { const now = performance.now(); mushi.next = now + 6e4; mushi.m = { kind: k || mushiKind() || 'tonbo', x, y, vx: 0, vy: 0, t0: now, last: now, flee: 0, rest: 0, ph: 0 }; }, clear: () => { mushi.m = null; mushi.next = performance.now() + 6e4; }, NEAR: MUSHI_NEAR }, floats: () => floaters.map(f => f.t), floatText, get floatsDrawn() { return floatDrawn.slice(); }, get floatPx() { return floatPx; }, get floatShift() { return floatShift.slice(); }, riceFace: () => { const f = riceBall.faces || {}, sm = f.smile; let shine = 0; if (sm) { const d = sm.getContext('2d').getImageData(0, 0, sm.width, sm.height).data; for (let i = 0; i < d.length; i += 4) if (d[i + 3] && d[i] === 255 && d[i + 1] === 255 && d[i + 2] === 255) shine++; } return { keys: Object.keys(f), shine }; }, breathAt: now => riceBreath(now), get bfly() { return { phase: bfly.phase, drawn: bfly.drawn, calm: calmMotion, smooth: bfly.smooth, at: bfly.at, kind: bfly.kind || '', season: mushiKind() }; }, setIdle: v => { roll.idle = v; }, riceWake, get zzz() { return { n: zzz.n, at: zzz.at }; }, get drop() { return { n: drop.n, at: drop.at }; }, setWet: v => { roll.wetT = v; }, get wakeT() { return roll.wakeT || 0; }, setGb: v => { gbOn = !!v; dirty = true; }, bflyIn, riceLast: () => { const L = riceBall.last; if (!L) return null; const d = riceBall.x.getImageData(0, 0, L.S, L.S).data; let soft = 0, solid = 0, tones = new Set(); for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 0 && d[i + 3] < 255) soft++; else if (d[i + 3] === 255) { solid++; tones.add(d[i] >> 1); } } let ring = 0; for (let i = 0; i < L.S; i++) for (const [x, y] of [[i, 0], [i, L.S - 1], [0, i], [L.S - 1, i]]) ring = Math.max(ring, d[(y * L.S + x) * 4 + 3]); return { ...L, soft, solid, tones: tones.size, ring }; }, moodAt: idle => { const k = roll.kind, id = roll.idle, hv = [roll.happyT, roll.ouchT, roll.dizzyT, roll.v, roll.h, roll.wetT]; Object.assign(roll, { kind: 'stop', idle, happyT: 0, ouchT: 0, dizzyT: 0, v: 0, h: 0, wetT: 0 }); const m = riceMood(1000); roll.kind = k; roll.idle = id; [roll.happyT, roll.ouchT, roll.dizzyT, roll.v, roll.h, roll.wetT] = hv; return m; }, FLOAT_PX, floatAts: () => floaters.map(f => Math.round(f.at - performance.now())), floatsClear: () => { floaters.length = 0; floatLast = -1e9; }, get critterState() { return critterS; }, alleyEnd, get combo() { return { n: combo.n, best: combo.best, beat: combo.beat, pop: combo.pop || 0 }; }, comboBest: v => { combo.best = v; combo.near = 0; }, comboAdd: k => { combo.n += k; combo.quietT = 0; comboStep(); }, get speedK() { return speedFx.k; }, get roll() { return { on: rollOn, x: rp.x, y: rp.y, drawX: roll.last ? roll.last.x : null, drawY: roll.last ? roll.last.y : null, vx: rp.vx, vy: rp.vy, d: roll.d, ready: riceSprites.ready, up: riceSprites.ready || !!riceSprites.failed, kind: roll.kind, av: roll.av, look: roll.look, hv: roll.hv, jumps: roll.jumps, sends: roll.sends, dirt: roll.dirt, mood: riceMood(performance.now()), drawn: roll.drawn, flat: roll.flat, round: !!riceBall.cv, v: roll.v, idle: roll.idle, by: roll.by, spin: roll.spin, pitch: roll.pitch, h: roll.h, sq: roll.sq, slope: rp.x === null ? null : slopeAt(rp.x, rp.y), height: rp.x === null ? null : heightAt(rp.x, rp.y), ground: Object.keys(GROUND).find(k => GROUND[k] === roll.gnd) || "" }; }, blockedAt: (x, y) => rollBlocked(x, y), rollPut: (x, y, vx = 0, vy = 0) => { const ll = toLatLng(x, y); G.moveTo(ll.lat, ll.lng, 'step'); Object.assign(rp, { x, y, vx, vy, sent: { x, y }, sentAt: performance.now(), tile: `${Math.floor(x)},${Math.floor(y)}` }); },   // テスト用：お米を その位置・速さに置く //c163
  slopeAt: (x, y) => slopeAt(x, y),   // テスト用：その マスの かたむき
  idleRoll: () => ({ on: idleRoll.on, key: idleRoll.key, sec: (performance.now() - idleRoll.last) / 1000 }),   // テスト用：眺めるコロコロの 状態
  bloom: () => rollBloom.list.map(p => ({ x: p.x, y: p.y, t: p.t, n: p.n, fo: p.fo == null ? null : p.fo })), rollBlockedFrom: (fx, fy, x, y) => (mazeOn() ? mzBlocked(fx, fy, x, y) : rollBlocked(x, y)), chaHana: () => chaHanaOn(), koroArt: () => koroReady(), ambN: () => ambN(), AMB_MAX, ambFirstRetry, AMB_FIRST_MS, kabuse: { on: t => kabuseOn(t), paint: (T = 32) => { const c = document.createElement('canvas'); c.width = c.height = T; const keep = ctx; ctx = c.getContext('2d'); try { drawKabuse(0, 0, 0, 0, T); } finally { ctx = keep; } const d = c.getContext('2d').getImageData(0, 0, T, T).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 100) n++; return n; } }, morning: { get k() { return morning.k; }, level: t => morningLevel(t), force: v => { morningForce = v; dirty = true; } }, sentaku: { get n() { return sentaku.n; }, on: wx => sentakuOn(wx), paint: (T = 32) => { const c = document.createElement('canvas'); c.width = c.height = T; const keep = ctx; ctx = c.getContext('2d'); try { drawSentaku(0, 0, Math.max(1, Math.round(T / 16)), 0, 0); } finally { ctx = keep; } const d = c.getContext('2d').getImageData(0, 0, T, T).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; } }, donguri: { get d() { const d = donguri.d; return d && { x: d.x, y: d.y, v: Math.hypot(d.vx, d.vy) }; }, season: () => donguriSeason(), put: (x, y, vx = 1.4, vy = 0) => { const now = performance.now(); donguri.next = now + 6e4; donguri.d = { x, y, vx, vy, t0: now, last: now, ang: 0 }; }, clear: () => { donguri.d = null; donguri.next = performance.now() + 6e4; }, ready: () => { donguri.next = 0; }, blocked: (x, y) => donBlocked(x, y), LIFE: DONGURI_LIFE }, hamon: { get list() { return hamon.list.map(r => ({ x: r.x, y: r.y })); }, put: (x, y) => { hamon.list.push({ x, y, t0: performance.now() }); }, clear: () => { hamon.list.length = 0; }, MS: HAMON_MS }, nightForce: v => { nightForce = v; dirty = true; }, get nightLamps() { return { ...nightLamps }; }, chaHanaPaint: (tx, ty, T = 32) => { const c = document.createElement('canvas'); c.width = c.height = T; const keep = ctx; ctx = c.getContext('2d'); try { drawChaHana(tx, ty, 0, 0, T); } finally { ctx = keep; } const d = c.getContext('2d').getImageData(0, 0, T, T).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] && d[i] > 240 && d[i + 2] > 230) n++; return n; }, tileAt: (x, y) => codeAt(Math.floor(x), Math.floor(y)), wet: () => roll.wetT, riceStreak, drawRice: (dst, X, Y, th, sq = 0, mood = 'smile', dirt = 0, dirtCol = '', u = 1, pitch = 0) => { if (!riceBall.cv) return false; drawRiceBall(X, Y, u, th, 1 + sq, 1 - sq, 0, dst, false, mood, 0, dirt, dirtCol, pitch); return true; }, setRoll, setHeightFn: fn => { heightFn = fn || null; }, mapCovered, sightBusy, sightCheck, sightForget: id => { sight.seen.delete(id); },
  UNREAD_BG, UNREAD_DOT,   // サイクル98：未読込は 淡い霧（テスト用）
  nightStartK, get nightK() { return nightK !== null ? nightK : nightStartK(performance.now()); },   // サイクル95：夜の 幕の 立ち上がり（テスト用）
  // いまの町名が新しいか（歩く地図を描いていて、いまの位置で2秒以内に確かめた。せかいちず・ふつうの地図に切り替えたあとの古い町名は使わない）
  get hereFresh() { return active && !worldMode && !!G.me && performance.now() - here.at < 2000; }, spotSprites, spriteOf: sp => spriteOf(sp)[0], npcSprite: look => (npcSprites[look] || npcSprites.man)[0], art: { hiCanvas, shopCanvas, tileRoof, spanRows, pix, genSprite, GEN_DRAW }, get towns() { return towns; }, get here() { return here; }, npcTile, rasterize, chunkQuery, chunkBox, chunkInPlay, luReady, luAt, unrle, overpass, toTile, toLatLng, codeAt, rawAt, C, CHUNK, chunks, setActive, centerOnMe, demFor, get worldMode() { return worldMode; }, merc, buildWorld, setWorld, llToW, WORLD_KEY, WW, WH, get world() { return world; }, get worldPois() { return worldPois; }, get worldLabels() { return worldLabels; }, get pois() { return poiCache.list; }, BUILDING_ART, get worldState() { return worldState; }, get areaBoxes() { return areaBoxes; }, get shopHits() { return shopHits; }, get chests() { return chests; }, get traffic() { return traffic; }, get driving() { return driving; }, toggleCar, floatText, onPaddy, get tapGoal() { return tapS.goal; }, swipeHoldCfg: { ms: SWIPE_HOLD_MS, px: SWIPE_HOLD_PX, min: SWIPE_MIN }, tapStepCfg: { ms: TAP_STEP_MS, min: TAP_STEP_MIN }, trailWalk, trailHas, trailClear, get trailCells() { return TRAIL.world.size; }, get trailWorld() { return [...TRAIL.world]; },
  demoHitAt: (cx, cy) => demoWinAt(cx, cy),   // テスト用（サイクル209 の 直し）：画面の この 点の タップで 名所・人・当店の 窓が 開くか
  tileToClient: tileClient, flick: { vec: riceFlickVec, NEAR: RICE_FLICK_NEAR, MS: RICE_FLICK_MS, MIN: RICE_FLICK_MIN, K: RICE_FLICK_K }, get tapDemo() { return { on: !!tapDemo.el && !tapDemo.el.hidden, world: !!tapDemo.world, worldMs: DEMO_WORLD_MS, n: tapDemo.n, first: !!tapDemo.el && tapDemo.el.classList.contains('first'), side: tapDemo.side, up: tapDemo.up, walked: tapDemo.walked, tapMs: DEMO_TAP_MS, missT: tapDemo.missT || 0, ahead: DEMO_AHEAD, walks: (q, slop = 0) => tapDemoWalks(q, slop), spot: (first = false) => (mzRt.path && mzRt.path.length > 1 ? tapDemoSpot(mzRt.path, first) : null), phone: !!tapDemo.ph && !tapDemo.ph.hidden, idleMs: DEMO_IDLE_MS, fresh: !!tapDemo.fresh, wait: [!active && 'active', rp.x === null && 'rice', !mazeOn() && 'maze', !howtoEl.hidden && 'howto', mapCovered() && 'covered', !!tapS.goal && 'walking', !(mzRt.path && mzRt.path.length > 1) && 'route'].filter(Boolean) }; }, tiltBtnCfg: TILT_BTN, ensureAround(lat, lng) { const q = toTile(lat, lng); ensureChunk(Math.floor(q.x / CHUNK), Math.floor(q.y / CHUNK)); } };
window.nishioPixel.showOnWorld = showOnWorld;
// カードの表示だけが参照する、目の前の道4マスの画面座標。経路や米の位置は変えない。
window.nishioPixel.maze.routeClientPoints = () => (mazeOn() && mzRt.path ? mzRt.path.slice(1, 5).map(p => tileClient(p[0] * MZ_K + 1, p[1] * MZ_K + 1)) : []);
window.nishioPixel.routeOf = () => (mazeOn() && mzRt.path ? mzRt.gid || '' : '');   // サイクル236b：めいろの 道すじ（route）が どの 行き先の ものか（game.js の 帯の 灯り）
window.nishioPixel.goalArrowAngle = () => (mzMap.arrow && mzMap.pin ? mzMap.pin[3] : null);   // 確かめ用：縁の 矢印の 向き（ラジアン。右が 0・下が π/2。出て いなければ null）
window.nishioPixel.rollDyn = () => ({ cfg: { ...ROLL_DYN }, calm: !!calmMotion, kb: roll.kb || 0, kbA: roll.kbA || 0, kotoN: roll.kotoN || 0, st: roll.dynSt || 0, sq: roll.sq, dust: roll.dust.length, lift: (t, amp) => rollKotoLift(t, amp) });   // テスト用：ダイナミックな 転がりの いまの 値
window.nishioPixel.riceTapUp = () => (roll.tapUp || 0) + (roll.poseUp || 0);   // サイクル231b：テスト用（タップの のびで お米の 上が 上がった 量・canvas の 点）。まちの 版の しぐさ で 頭が 上がった 量（roll.poseUp）も 足す（かぶりもの が 頭に ついて 来る。西尾では 0）
{ const rollGet = Object.getOwnPropertyDescriptor(window.nishioPixel, 'roll').get; Object.defineProperty(window.nishioPixel, 'roll', { configurable: true, enumerable: true, get() { const r = rollGet(), ra = rp.x === null ? '' : rollAreaAt(rp.x, rp.y), RSg = window.nishioRollSync; return { ...r, area: ra, feel: RSg && RSg.groundFeel ? RSg.groundFeel(ra) : { crr: 1, lin: 1 }, fps: fpsMeter.fps, shadow: RSg && RSg.shadowStretch ? RSg.shadowStretch(r.v) : 1 }; } }); }   // テスト用：いまの 地区と 地面の感じ（係数）を roll に足す
// まちの 版（岡崎・安城・碧南）の 道案内（nishio-go/city-guide.js）に わたす もの。西尾では 作らない・描かない
// ・cityRoute：いまの 行き先への めいろの 道すじ（マスの まん中の 緯度・経度。お米の いる マス から ゴールに 近い マス まで）。「道のり あと ◯m」と 寄り道 さがしに 使う
// ・drawCityDetour：道すじの そばの まだの 名所（G.cityDetours。3つ まで）の 下に 小さな 札（黄色い ひし形 と 距離の 数字 だけ）。動かない・音なし・押せない
if (typeof window !== 'undefined' && typeof cityEd === 'function' && cityEd()) window.nishioPixel.cityRoute = () => (mazeOn() && mzRt.path && mzRt.path.length ? { gid: mzRt.gid || '', pts: mzRt.path.map(p => toLatLng((p[0] + 0.5) * MZ_K, (p[1] + 0.5) * MZ_K)) } : null);
function drawCityDetour(ox, oy, T, w, h, dpr) {
  if (!(typeof window !== 'undefined' && typeof cityEd === 'function' && cityEd())) return;
  const list = G && Array.isArray(G.cityDetours) ? G.cityDetours : null;
  if (!list || !list.length) return;
  ctx.save();
  const fs = Math.round(11 * dpr), pad = Math.round(3 * dpr), u = Math.round(3 * dpr);
  ctx.font = `${fs}px "DotGothic16", monospace`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  for (const o of list.slice(0, 3)) {
    if (!o || !Number.isFinite(o.lat) || !Number.isFinite(o.lng)) continue;
    const text = /^[0-9.]{1,5}k?m$/.test(String(o.text || '')) ? String(o.text) : '';   // 数字と 単位 だけ（名前・文は 地図に 書かない）
    const p = toTile(o.lat, o.lng), tw = text ? Math.ceil(ctx.measureText(text).width) : 0;
    const bw = pad * 2 + u * 2 + (tw ? tw + pad : 0), bh = fs + pad * 2, bx = Math.round(ox + p.x * T - bw / 2), by = Math.round(oy + p.y * T + T * 1.2);
    if (bx > w || by > h || bx + bw < 0 || by + bh < 0) continue;
    ctx.fillStyle = 'rgba(26,26,26,.86)'; ctx.fillRect(bx, by, bw, bh);
    const mx = bx + pad + u, my = by + bh / 2;
    ctx.fillStyle = '#ffd54f'; ctx.beginPath(); ctx.moveTo(mx, my - u); ctx.lineTo(mx + u, my); ctx.lineTo(mx, my + u); ctx.lineTo(mx - u, my); ctx.closePath(); ctx.fill();
    if (text) { ctx.fillStyle = '#fff'; ctx.fillText(text, mx + u + pad, my + dpr * 0.5); }
  }
  ctx.restore();
}
})();
