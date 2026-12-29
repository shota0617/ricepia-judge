#!/usr/bin/env node
// 縦長の 一本の 町（店主 2026-12-27「縦スクロール」→「縦長の一本の町」）を 作る。
//   node tools/build-tate.js <いまの 名所の 表 [[id,名前,種類,緯度,経度,地区],…]>
// 本物の 地図（nishio-go/chunks）から、注目スポットの まわりを 横 24マス（めいろ 8マス）× 縦 36マス の 窓で 写し、
// 南（海）から 北へ 1本に 積む。出す もの：nishio-go/tate/town.json（窓と 名所の 表）・nishio-go/tate/chunks/区画.json（いまの 区画と 同じ 形）
// 道は どこも 下から 上まで つながる ように、とぎれた 所だけ 小道（D。水の 上は 道 R）を 足す。足した 所は 本物の 道では ない。
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), SRC = path.join(ROOT, 'nishio-go/chunks'), OUT = path.join(ROOT, 'nishio-go/tate');
const CH = 128, K = 3, W = 24, SH = 36, X0 = 30720 + 48, SEA = 36, WOOD = 36;   // X0：本物の 地図と ぶつからない 東の はしの むこう（めいろの 区域 32×3 の 区切りに そろえる）
const M_LAT = 110950, M_LNG = 111320 * Math.cos(34.86 * Math.PI / 180), toTile = (la, ln) => ({ x: (ln - 136.9) * M_LNG / 8, y: (35 - la) * M_LAT / 8 });
const A = 5, WD = 3, P = 4, J = 18, B = 7, R = 8, D = 11, X = 12, ROAD = new Set([8, 9, 11]);
const unrle = s => { const g = new Uint8Array(CH * CH); let i = 0; for (const m of s.matchAll(/([\s\S])([0-9a-z]+)\./g)) { const n = parseInt(m[2], 36); g.fill(m[1].charCodeAt(0) - 48, i, i + n); i += n; } if (i !== g.length) throw Error('区画の 長さ'); return g; };
const rle = g => { let s = ''; for (let i = 0; i < g.length;) { let n = 1; while (i + n < g.length && g[i + n] === g[i]) n++; s += String.fromCharCode(48 + g[i]) + n.toString(36) + '.'; i += n; } return s; };
const cache = new Map();
function chunk(cx, cy) {
  const k = cx + '_' + cy;
  if (!cache.has(k)) { const f = path.join(SRC, k + '.json'); if (!fs.existsSync(f)) cache.set(k, null); else { const j = JSON.parse(fs.readFileSync(f, 'utf8')); cache.set(k, { g: unrle(j.d), r: typeof j.r === 'string' ? unrle(j.r) : null, p: j.p || [] }); } }
  return cache.get(k);
}
const at = (x, y, w) => { const cx = Math.floor(x / CH), cy = Math.floor(y / CH), c = chunk(cx, cy); return c && c[w] ? c[w][(y - cy * CH) * CH + x - cx * CH] : w === 'g' ? A | 64 : 0; };

const all = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).map(([id, name, cat, lat, lng, area]) => ({ id, name, cat, lat, lng, area, ...toTile(lat, lng) }));
const goals = all.filter(s => s.id.startsWith('f-') && ['nishio', 'isshiki', 'kira', 'hazu', 'sakushima'].includes(s.area)).sort((a, b) => b.y - a.y);
const seg = [], fits = (g, s) => s.x >= g.rx + 3 && s.x < g.rx + W - 3 && s.y >= g.ry + 4 && s.y < g.ry + SH - 4, snap = v => Math.round(v / K) * K;
for (const s of goals) {
  if (seg.some(g => fits(g, s))) continue;
  // ほかの まだの 名所も いちばん 多く 入る 窓を えらぶ（西尾城跡の まわりなど）
  let best = null;
  for (let dx = -9; dx <= 9; dx += 3) for (let dy = -12; dy <= 12; dy += 3) {
    const g = { rx: snap(s.x - W / 2) + dx, ry: snap(s.y - SH / 2) + dy };
    if (!fits(g, s)) continue;
    const n = goals.filter(o => !seg.some(h => fits(h, o)) && fits(g, o)).length, sc = n * 100 - Math.hypot(dx, dy);
    if (!best || sc > best.sc) best = { ...g, sc };
  }
  seg.push({ rx: best.rx, ry: best.ry });
}
const H = Math.ceil((WOOD + seg.length * SH + SEA) / (CH * K)) * CH * K;   // 縦の マス（下が 南）。区画 128 と めいろの マス 3 の 両方で わり切れる 高さ
seg.forEach((g, i) => { g.y = H - SEA - (i + 1) * SH; });
const north = seg[seg.length - 1].y;
const g = new Uint8Array(W * H), rf = new Uint8Array(W * H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const s = seg.find(q => y >= q.y && y < q.y + SH);
  g[y * W + x] = s ? at(s.rx + x, s.ry + y - s.y, 'g') : (y < north ? WD : A) | 64;
  rf[y * W + x] = s ? at(s.rx + x, s.ry + y - s.y, 'r') : 0;
}
// めいろの マス（pixel.js の mzCell と 同じ 決め方）
const CW = W / K, CHh = H / K, code = (x, y) => g[y * W + x] & 31;
const cellT = (cx, cy) => { let r = 0, w = 0, p = 0; for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { const c = code(cx * K + i, cy * K + j); if (ROAD.has(c)) r++; else if (c === A) w++; else if (c === P || c === J) p++; } return w >= 5 && r < 1 ? 2 : r >= 1 || p >= 7 ? 1 : 0; };
let carved = 0;
function paintCell(cx, cy) { if (cellT(cx, cy) !== 1) carved++; }
function link(a, b) {   // となりあう 2マスの まん中どうしを 道で つなぐ
  for (const [cx, cy] of [a, b]) paintCell(cx, cy);
  const ax = a[0] * K + 1, ay = a[1] * K + 1, dx = b[0] - a[0], dy = b[1] - a[1];
  for (let i = 0; i <= K; i++) { const o = (ay + dy * i) * W + ax + dx * i, c = g[o] & 31; if (!ROAD.has(c)) { g[o] = (g[o] & ~31) | (c === A ? R : D); rf[o] = 0; } }
}
// 名所の 仮の 場所
const spots = {};
for (const s of all) { const i = seg.findIndex(q => s.x >= q.rx && s.x < q.rx + W && s.y >= q.ry && s.y < q.ry + SH && (!s.id.startsWith('f-') || !goals.includes(s) || fits(q, s))); if (i < 0) continue; const q = seg[i]; spots[s.id] = [+(X0 + s.x - q.rx).toFixed(2), +(q.y + s.y - q.ry).toFixed(2)]; }
// つながり：いちばん 下の 通路から、行けない 所（通路の かたまり・名所・つぎの 窓）へ いちばん 安い 道を 足す
const id = (x, y) => y * CW + x, N = CW * CHh, y1 = (H - SEA) / K, y0 = north / K;
const reach = from => { const seen = new Uint8Array(N), q = [from]; seen[from] = 1; for (let h = 0; h < q.length; h++) { const x = q[h] % CW, y = q[h] / CW | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = x + a, v = y + b; if (u < 0 || u >= CW || v < y0 || v >= y1 || seen[id(u, v)] || cellT(u, v) !== 1) continue; seen[id(u, v)] = 1; q.push(id(u, v)); } } return seen; };
function join(seen, goal) {   // seen の どこか から goal(cell) まで（重み：通路 0・地面 1・建物 2・水 6）
  const d = new Float64Array(N).fill(1e9), pr = new Int32Array(N).fill(-1), q = [];
  for (let k = 0; k < N; k++) if (seen[k]) { d[k] = 0; q.push(k); }
  while (q.length) {
    let m = 0; for (let i = 1; i < q.length; i++) if (d[q[i]] < d[q[m]]) m = i;
    const k = q[m]; q[m] = q[q.length - 1]; q.pop();
    if (goal(k)) { let n = 0; for (let v = k; pr[v] >= 0; v = pr[v]) { link([pr[v] % CW, pr[v] / CW | 0], [v % CW, v / CW | 0]); n++; } return n; }
    const x = k % CW, y = k / CW | 0;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = x + a, v = y + b; if (u < 0 || u >= CW || v < y0 || v >= y1) continue; const t = cellT(u, v), nd = d[k] + (t === 1 ? 0.01 : t === 2 ? 6 : code(u * K + 1, v * K + 1) === B ? 2 : 1); if (nd < d[id(u, v)]) { if (d[id(u, v)] === 1e9) q.push(id(u, v)); d[id(u, v)] = nd; pr[id(u, v)] = k; } }
  }
  throw Error('つながらない');
}
const first = goals[0], fs0 = spots[first.id], sc = id(Math.floor((fs0[0] - X0) / K), Math.floor(fs0[1] / K));
if (cellT(sc % CW, sc / CW | 0) !== 1) g[((sc / CW | 0) * K + 1) * W + (sc % CW) * K + 1] = 64 | D;
let joins = 0;
for (const s of goals) { const p = spots[s.id], c = id(Math.floor((p[0] - X0) / K), Math.floor(p[1] / K)), seen = reach(sc); if (!seen[c]) { join(seen, k => k === c); joins++; } }
for (let left = 1, n = 0; left && n < 4000; n++) {   // のこった はなれ島も つなぐ
  const seen = reach(sc); left = 0;
  for (let k = y0 * CW; k < y1 * CW; k++) if (!seen[k] && cellT(k % CW, k / CW | 0) === 1) { left = 1; join(seen, q => q === k); joins++; break; }
}
// 確かめ：どの 名所にも 下から 行ける
const ok = reach(sc); for (const s of goals) { const p = spots[s.id]; if (!ok[id(Math.floor((p[0] - X0) / K), Math.floor(p[1] / K))]) throw Error('行けない ' + s.name); }
goals.sort((a, b) => spots[b.id][1] - spots[a.id][1]);
// はじまり：いちばん 下の 名所（行き先の 順には 入れない）の 窓の、いちばん 下（海ぎわ）の 通路。はじめの 道すじが 上へ 向く ように
const dist = new Int32Array(N).fill(-1), q0 = [sc]; dist[sc] = 0;
for (let h = 0; h < q0.length; h++) { const x = q0[h] % CW, y = q0[h] / CW | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = x + a, v = y + b; if (u >= 0 && u < CW && v >= (H - SEA - SH) / K && v < y1 && ok[id(u, v)] && dist[id(u, v)] < 0) { dist[id(u, v)] = dist[q0[h]] + 1; q0.push(id(u, v)); } } }
const st = q0.slice().sort((a, b) => (b / CW | 0) - (a / CW | 0) || dist[b] - dist[a])[0];
// 書き出し
fs.mkdirSync(path.join(OUT, 'chunks'), { recursive: true });
const cx = Math.floor(X0 / CH), off = X0 - cx * CH;
for (let cy = 0; cy < H / CH; cy++) {
  const G = new Uint8Array(CH * CH), F = new Uint8Array(CH * CH);
  for (let j = 0; j < CH; j++) { const y = cy * CH + j; for (let i = 0; i < CH; i++) { const x = i - off, o = j * CH + i; if (x >= 0 && x < W) { G[o] = g[y * W + x]; F[o] = rf[y * W + x]; } else { const e = code(x < 0 ? 0 : W - 1, y); G[o] = (e === A ? A : WD) | 64; } } }
  const p = []; for (const s of seg) for (const [a, b] of [[Math.floor(s.rx / CH), Math.floor(s.ry / CH)], [Math.floor((s.rx + W) / CH), Math.floor(s.ry / CH)], [Math.floor(s.rx / CH), Math.floor((s.ry + SH) / CH)], [Math.floor((s.rx + W) / CH), Math.floor((s.ry + SH) / CH)]].filter((v, i, l) => l.findIndex(u => u + '' === v + '') === i)) for (const q of (chunk(a, b) || { p: [] }).p) { const vx = q[0] - s.rx, vy = q[1] - s.ry + s.y; if (vx >= 0 && vx < W && q[1] >= s.ry && q[1] < s.ry + SH && Math.floor(vy / CH) === cy) p.push([+(X0 + vx).toFixed(2), +vy.toFixed(2), q[2], q[3]]); }
  fs.writeFileSync(path.join(OUT, 'chunks', `${cx}_${cy}.json`), JSON.stringify({ v: 1, cv: 3, d: rle(G), r: rle(F), p }));
}
fs.writeFileSync(path.join(OUT, 'town.js'), '// tools/build-tate.js が 作る（手で 直さない）。地図の もと：© OpenStreetMap contributors・国土地理院・国土数値情報を 加工\nwindow.NISHIO_TATE_TOWN = ' + JSON.stringify({ x: X0, w: W, h: H, sh: SH, top: north, bottom: H - SEA, start: [X0 + (st % CW) * K + 1.5, (st / CW | 0) * K + 1.5], seg: seg.map(s => [s.rx, s.ry, s.y]), order: goals.slice(1).map(s => s.id), spots }) + ';\n');
console.log(`窓 ${seg.length}・注目スポット ${goals.length}・名所 ${Object.keys(spots).length}・縦 ${H}マス（${(seg.length * SH * 8 / 1000).toFixed(1)}km）・つないだ ${joins}回 ${carved}マス`);
console.log(goals.map(s => s.name).join(' → '));
