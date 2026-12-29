// 縦長の 一本の 町（?v3d=3＝立体・?tate=1＝平ら。店主 2026-12-27「縦スクロール」→「縦長の一本の町」）
// 横は 動かず、お米が 上（北）へ 進むと 画面が 縦に 流れる。遊びの しくみは いまの ゲームの まま で、地図の 場所だけ 読みかえる。
// 町の データは town.js と chunks/（tools/build-tate.js が 本物の 地図から 作る）。この ファイルは 縦の 町を 開いた とき だけ 読まれる
(() => {
  'use strict';
  const T = window.NISHIO_TATE_TOWN;
  if (!T) return;
  // きろくは いまの ゲームと 分ける：nsg で はじまる 名前を この ページの 中だけ tate_nsg… に 読みかえる（いまの ゲームの きろくは 読まない・書かない）。
  // 縦の 町からは 計測を 送らない（nsg_noanalytics は いつも 1）
  try {
    const P = Storage.prototype, k = s => (String(s).startsWith('nsg') ? 'tate_' + s : s), get = P.getItem, set = P.setItem, del = P.removeItem;
    P.getItem = function (a) { return a === 'nsg_noanalytics' ? '1' : get.call(this, k(a)); };
    P.setItem = function (a, v) { return set.call(this, k(a), v); };
    P.removeItem = function (a) { return del.call(this, k(a)); };
    window.addEventListener('storage', e => {   // 別の タブの 知らせ：縦の 町どうし だけ、もとの 名前に もどして とどける
      const a = e.key || '';
      if (a.startsWith('nsg')) e.stopImmediatePropagation();
      else if (a.startsWith('tate_nsg')) { e.stopImmediatePropagation(); window.dispatchEvent(new StorageEvent('storage', { key: a.slice(5), newValue: e.newValue, oldValue: e.oldValue, url: e.url, storageArea: e.storageArea })); }
    });
  } catch (e) { /* 保存が 使えない */ }
  // 地図の 区画は 縦の 町の ものを 読む
  const f0 = window.fetch;
  window.fetch = (u, ...r) => typeof u === 'string' && u.startsWith('/api/') ? Promise.reject(new TypeError('縦の 町からは 送らない')) : f0.call(window, typeof u === 'string' && u.startsWith('nishio-go/chunks/') ? u.replace('nishio-go/', 'nishio-go/tate/') : u, ...r);
  // pixel.js の toTile・toLatLng と 同じ 式
  const M_LAT = 110950, M_LNG = 111320 * Math.cos(34.86 * Math.PI / 180);
  const toTile = (lat, lng) => ({ x: (lng - 136.9) * M_LNG / 8, y: (35 - lat) * M_LAT / 8 }), toLatLng = (x, y) => ({ lat: 35 - y * 8 / M_LAT, lng: 136.9 + x * 8 / M_LNG });
  const segAt = y => T.seg[Math.max(0, Math.min(T.seg.length - 1, Math.floor((T.bottom - 1e-6 - y) / T.sh)))];
  const inX = x => x >= T.x && x < T.x + T.w;
  const real = (x, y) => { const s = segAt(y); return [s[0] + x - T.x, s[1] + y - s[2]]; };   // 縦の 町の マス → 本物の マス
  const has = (s, x, y, m) => x >= s[0] + m && x < s[0] + T.w - m && y >= s[1] + m && y < s[1] + T.sh - m;
  const fake = (x, y) => { const s = T.seg.find(q => has(q, x, y, 3)) || T.seg.find(q => has(q, x, y, 0)); return s ? [T.x + x - s[0], s[2] + y - s[1]] : null; };   // 本物の マス → 縦の 町の マス（窓の 外なら null）
  let lap = 0;
  const ll = p => p && toLatLng(p[0], p[1]);
  const base = new Map();
  window.NISHIO_TATE = {
    ...T, segAt, real, fake, midX: T.x + T.w / 2,
    startLL: ll(T.start),
    inside: (lat, lng) => { const q = toTile(lat, lng); return inX(q.x) && q.y >= T.top && q.y < T.bottom; },
    realLL: (lat, lng) => { const q = toTile(lat, lng); return q.x < 20000 ? { lat, lng } : ll(real(q.x, q.y)); },   // 本物の 緯度経度は そのまま
    fakeLL: (lat, lng) => { const q = toTile(lat, lng); return ll(fake(q.x, q.y)); },
    nearLL(lat, lng, ippai) {   // ippai(名所の id) が true の 所は とばす。町の 窓に 入らない 場所：本物の 地図で いちばん 近い 名所の 所（めずらしい 話が ぜんぶ 集まる ように）
      const q = toTile(lat, lng); let best = null;
      for (const id of T.order) { const p = T.spots[id]; if (!p || (ippai && ippai(id))) continue; const r = real(p[0], p[1]), d = Math.hypot(r[0] - q.x, r[1] - q.y); if (!best || d < best.d) best = { d, p, id }; }
      return best && { ...ll(best.p), id: best.id, m: Math.round(best.d * 8) };
    },
    // 名所の 表を 縦の 町の 場所へ（町に 無い 名所は のぞく）
    places: list => list.filter(s => T.spots[s.id]).map(s => Object.assign(s, ll(T.spots[s.id]), { approx: false, reach: undefined })),
    // つぎの 名所：下（海）から 順に。まだ 着いて いない いちばん 下の もの
    at() { try { return +localStorage.getItem('nsg_tate_at') || 0; } catch (e) { return 0; } },
    hint() { window.nishioGo.toast('🏁 ゴールは 矢印の 先だよ'); },
    set(n) { try { localStorage.setItem('nsg_tate_at', String(n)); } catch (e) { /* noop */ } },
    arrive(id) { const i = T.order.indexOf(id); if (i >= this.at()) this.set(i + 1); },
    next(spots) {
      const i = this.at();
      if (i >= T.order.length) {   // いちばん 上に 着いた：少し 休んで、海から もう一度（集めた ものは のこる）
        if (!lap) { lap = setTimeout(() => { lap = 0; this.set(0); window.nishioGo.moveTo(this.startLL.lat, this.startLL.lng); window.nishioGo.setGuide(this.next(window.nishioGo.spots)); window.nishioGo.toast('🌊 海から もう一度！'); }, 3500); window.nishioGo.toast('🎉 いちばん上まで 着いたよ！'); }
        return null;
      }
      const s = T.order.slice(i).map(id => spots.find(x => x.id === id)).find(Boolean);
      return s ? { kind: 'spot', id: s.id, name: s.name, lat: s.lat, lng: s.lng, by: 'まちの 道', why: `上へ すすむと、${s.name}。`, alts: [] } : null;
    },
    // 標高：窓ごとの まん中を そろえて、窓の さかいは なめらかに まぜる（さかいで 急な がけに しない）
    height(x, y, raw) {
      const h = (s, yy) => { let b = base.get(s); if (b === undefined) { b = raw(s[0] + T.w / 2, s[1] + T.sh / 2); if (b === null) return null; base.set(s, b); } const v = raw(s[0] + Math.max(0, Math.min(T.w, x - T.x)), s[1] + yy); return v === null ? null : 3 + v - b; };
      const s = segAt(y), yy = Math.max(0, Math.min(T.sh, y - s[2])), a = h(s, yy), i = T.seg.indexOf(s);
      if (a === null) return null;
      const north = yy < T.sh / 2, d = north ? yy : T.sh - yy, o = T.seg[i + (north ? 1 : -1)];
      if (d >= 9 || !o) return a;
      const b = h(o, north ? T.sh : 0);
      if (b === null) return null;
      const w = 0.5 + d / 18; return a * w + b * (1 - w);
    },
  };
  // 旗を 通りこして ずっと 上へ 来たら、もどらせずに 上の 旗へ 切りかえる（上へ すすむ 町なので）。自分で えらんだ 行き先は かえない
  const KOSHI = 55;   // マス。1画面より 多め
  setInterval(() => {
    try {
      const N = window.nishioGo, r = window.nishioPixel && window.nishioPixel.roll, N_T = window.NISHIO_TATE, g = N && N.guide, p = g && T.spots[g.id];
      if (!p || !r || r.y == null || N.guideKept() || r.y > p[1] - KOSHI) return;
      let i = N_T.at(); while (i < T.order.length - 1 && T.spots[T.order[i]] && T.spots[T.order[i]][1] > r.y) i++;
      N_T.set(i); N.setGuide(N.decideGuide(null));
    } catch (e) { /* つぎの 回に */ }
  }, 1500);
  const css = document.createElement('style'); css.textContent = '#pxWorld,#reactBar,#fbCard,[data-voice-spot],[data-tab="voice"],[data-go="voice"],.row:has(#anaToggle),label:has(#anaToggle),a[href="nishio-go/cards.html"]{display:none!important}'; document.head.append(css);   // せかいちず・別ページの アルバムは 本物の 地図・いまの ゲームの きろくなので 出さない。声と 計測は 送らないので、おたよりと 計測の スイッチも 出さない
  // 説明の 文を 縦長の 町に 合わせる
  document.addEventListener('DOMContentLoaded', () => {
    const W = [['西尾の地図ぜんぶが、本物の道で できた 迷路に', '西尾の名所を 海から北へ つないだ 縦長の 町が 迷路に'], ['西尾の本物の地図ぜんぶが 迷路に', '西尾の名所を 海から北へ つないだ 縦長の 町が 迷路に'], ['本当の西尾の高低差で', '西尾の高低差を もとに']];
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) for (const [a, b] of W) if (n.data.includes(a)) n.data = n.data.replace(a, b);
    const c = document.querySelector('.credit'); if (c) c.prepend('この町は ゲーム用に 作りかえた ものです（名所の間を つめ、道・橋を 足し、高低差を ならしました）。', document.createElement('br'));
  });

})();
