// まちの 版（岡崎・安城・碧南）の「名所が いきいき」（運営者の 500案から 163・153・175）。
// ・163 行った 回数で 名所が 育つ：地図の 名所の 絵の よこに 小さな かざり。1回め＝旗・3回め＝花の 木・5回め＝あかり。
//   どの 名所にも 同じ かざり（字・ロゴ・その 名所の 事実は 入れない）。名所の 絵・✓ の 印の 上には 描かない（絵の 左下と 右下の 外がわ）
// ・153 着くと 名所が 動く：着いた とき、その 名所の 所で 1.2秒 だけ 旗が 上がり、きらきらの 輪が 出る（窓・札・字・音は 出さない。知らせ・行き先・操作は 待たせない）。
//   「動きを へらす」設定では 大きさ・場所を 動かさず、こさ だけ で 同じ 1.2秒
// ・175 出典の 一覧：アルバム → めぐり帳の いちばん 下に、閉じた 欄「名所の 説明の 出典」（名所の 名前と spots.json の src を 字で 出す）
// ・回数の 記録は 端末の 中 だけ（<版>-go:spotn。{ v, n: { 名所: [回数, さいごの 時刻] } }）。保存が 無い・こわれて いる・古い ときは 開いて いる 間 だけ 覚える。
//   さんぽの 記録（<版>-go:walk）に ある「めぐった 名所」は 回数の 記録が 無くても 1回 と 数える
// ・西尾・蒲郡・高浜・幸田 では 読みこまない（読みこまれても 何も しない）
window.nsgCitySpots = (() => {
  'use strict';
  const VER = 1;
  const CITIES = ['okazaki', 'anjo', 'hekinan'];
  const STEPS = [1, 3, 5];          // 旗・花の 木・あかり が 出る 回数
  const GAP_MS = 10 * 60 * 1000;    // 同じ 名所の 2回め から は、前に 数えて から 10分 あけて 着いた とき だけ 数える（その場で えらび直して ふやせない）
  const N_MAX = 999, IDS_MAX = 400;
  const DUR = 1200;                 // 着いた ときの 動きの 長さ（動きを へらす 設定でも 同じ）
  const SRC_TITLE = '名所の 説明の 出典';
  const OUT = 'rgba(26,26,26,.82)'; // かざりの ふち（地図の 上で 見分けられる ように）
  const SPARK = '#ffd54f';          // きらきらの 色（まん中は 白）

  /* ===== ここから 計算 だけ（画面なしで 動く）===== */
  const BAD_IDS = ['constructor', 'prototype', '__proto__'];   // 物の 名前と まぎれる 鍵は 読まない・書かない
  const okId = id => typeof id === 'string' && /^[a-z0-9-]{1,80}$/.test(id) && !BAD_IDS.includes(id);
  const level = n => { let k = 0; for (const s of STEPS) if (n >= s) k++; return k; };
  // 保存の 字 → 記録（Map：名所 → [回数, 時刻]）。こわれて いる・形が ちがう・版が ちがう ときは 空
  function unpack(str) {
    const out = new Map();
    let o = null;
    try { o = typeof str === 'string' && str ? JSON.parse(str) : null; } catch (e) { o = null; }
    if (!o || typeof o !== 'object' || o.v !== VER || !o.n || typeof o.n !== 'object' || Array.isArray(o.n)) return out;
    for (const id of Object.keys(o.n)) {
      const r = o.n[id];
      if (out.size >= IDS_MAX || !okId(id) || !Array.isArray(r) || !Number.isInteger(r[0]) || r[0] < 1 || !Number.isFinite(r[1]) || r[1] < 0) continue;
      out.set(id, [Math.min(r[0], N_MAX), r[1]]);
    }
    return out;
  }
  // 書く 形に。400か所 を こえたら 新しい ほう（さいごに 数えた 時刻）から 400か所 だけ
  function pack(map) {
    const n = {};
    let rows = [...map].filter(e => okId(e[0]));
    if (rows.length > IDS_MAX) rows = rows.sort((a, b) => b[1][1] - a[1][1]).slice(0, IDS_MAX);
    for (const [id, r] of rows) n[id] = [r[0], r[1]];
    return JSON.stringify({ v: VER, n });
  }
  // 名所の 表（spots.json）に 無い 名所の 記録を すてる（表が まだ 来て いない・空の ときは 何も すてない）
  function prune(map, spots) {
    if (!Array.isArray(spots) || !spots.length) return map;
    const ids = new Set(spots.map(s => (s && typeof s.id === 'string' ? s.id : '')));
    const out = new Map();
    for (const [id, r] of map) if (ids.has(id)) out.set(id, r);
    return out;
  }
  // ほかの タブが 書いた 記録と 合わせる（名所 ごとに 多い ほうの 回数・新しい ほうの 時刻）
  function merge(a, b) {
    const out = new Map(a);
    for (const [id, r] of b) { const m = out.get(id); out.set(id, m ? [Math.max(m[0], r[0]), Math.max(m[1], r[1])] : [r[0], r[1]]); }
    return out;
  }
  // 着いた：was＝着く 前から「めぐった」だったか・firstAt＝さんぽの 記録の はじめて 着いた 時刻。回数が ふえたら true
  function bump(map, id, was, now, firstAt) {
    if (!okId(id) || !Number.isFinite(now)) return false;
    const r = map.get(id);
    if (!was) { map.set(id, [1, now]); return true; }   // はじめて（さんぽの 記録が 消えた あとの はじめて も 1回 から）
    const n0 = r ? r[0] : 1, t0 = r ? r[1] : (Number.isFinite(firstAt) ? firstAt : 0);
    if (now < t0) { map.set(id, [n0, now]); return false; }   // 記録の 時刻が 先（時計が もどった・こわれた 記録）：数えずに 時刻を いまに 直す（10分の 間は ここから 数え直す）
    if (now - t0 < GAP_MS) { if (!r) map.set(id, [n0, t0]); return false; }
    map.set(id, [Math.min(n0 + 1, N_MAX), now]);
    return true;
  }
  // いまの 回数：めぐって いない 名所は 0。めぐった 名所は 記録が 無くても 1
  const countOf = (map, id, visited) => (visited ? Math.max(1, (map.get(id) || [0])[0]) : 0);

  // かざりの 絵（1字 ＝ 1つぶ）。どの 名所にも 同じ もの
  const ART = {
    pole: { rows: ['.P', '.P', '.P', '.P', '.P', '.P', '.P', '.P', '.P', 'PPP'], pal: { P: '#5a3a1e' } },
    flag: { rows: ['..RR', '..RRRR', '..RRWRR', '..RRRR', '..RR'], pal: { R: '#e8523a', W: '#ffd9c8' } },
    tree: { rows: ['..GGG', '.GgGFG', 'GGFGGGG', 'GgGGGFG', '.GGFGG', '..GGG', '...T', '...T', '..TTT'], pal: { G: '#3f9a4a', g: '#8fd87a', F: '#ffa8c8', T: '#6b4423' } },
    lamp: { rows: ['.KKK', 'KOOOK', 'KYYYK', 'KYYYK', 'KOOOK', '.KKK', '..K', '..K', '..K', '.KKK'], pal: { K: '#3d2a14', O: '#f08a48', Y: '#ffe27a' } },
  };
  const SIZE = { flag: [7, 10], tree: [7, 9], lamp: [5, 10] };   // つぶの 数（よこ・たて）。旗は 棒と 合わせた 大きさ
  // 絵を よこの 並び [x, y, 長さ, 色] に（こま ごとに 字を 読まない）
  const RUNS = {};
  for (const k of Object.keys(ART)) {
    const out = [];
    ART[k].rows.forEach((row, y) => {
      let x0 = 0;
      for (let x = 1; x <= row.length; x++) {
        if (x < row.length && row[x] === row[x0]) continue;
        if (row[x0] !== '.') out.push([x0, y, x - x0, ART[k].pal[row[x0]]]);
        x0 = x;
      }
    });
    RUNS[k] = out;
  }
  // 名所の 絵（左上 sx,sy・大きさ size）の よこの 置き場。旗＝左下の 外・あかり＝旗の 左・花の 木＝右下の 外。✓ の 印（右上）には 近づかない
  function layout(sx, sy, size, T, giant, dpr) {
    sx = Math.round(sx); sy = Math.round(sy);   // 絵の 左上を 先に 丸める（かざりの 置き場が 絵の 大きさ だけ で 決まる：作りおきの 絵を 使い回せる）
    const u = Math.max(1, Math.round(T / 6.4)), base = Math.round(sy + size * (giant ? 0.9 : 1));
    const k = giant ? 0.04 : -0.1;   // 小さな 絵は めぐった 印の 金の 輪（絵の 外へ 少し 出る）の 外がわ へ
    const fx = Math.round(sx + size * k) - SIZE.flag[0] * u;
    // めぐった 印の ✓（pixel.js の drawCollectedMark と 同じ 式。絵の 右上に 少し はみ出す）：小さな 絵では 木が とどく ので、その 右へ よける
    const d = dpr > 0 ? dpr : 1, r = Math.min(Math.max(3 * d, size * 0.18), 15 * d), mr = Math.round(sx + size - r * 0.6) + r + d, mb = Math.round(sy + r * 0.6) + r + d;
    const ty = base - SIZE.tree[1] * u, tx = Math.round(sx + size * (1 - k));
    return { u, base, ox: sx,
      flag: { x: fx, y: base - SIZE.flag[1] * u },
      lamp: { x: fx - (SIZE.lamp[0] + 1) * u, y: base - SIZE.lamp[1] * u },
      tree: { x: ty < mb ? Math.max(tx, Math.ceil(mr) + 1) : tx, y: ty },
      cx: Math.round(sx + size / 2), cy: Math.round(sy + size / 2), ring: Math.min(size * 0.5, T * 3) + T * 0.6 };
  }
  const ease = p => { const q = Math.max(0, Math.min(1, p)); return 1 - (1 - q) * (1 - q); };
  // 着いた ときの 動き（p：0〜1）。calm＝動きを へらす 設定：場所・大きさは 動かさず こさ だけ
  function pose(p, from, to, calm) {
    const q = ease(p / 0.6), fresh = to > from ? to : 0;
    return { rise: calm ? 0 : 1 - q,                      // 旗が 棒の 下から 上がる（1＝下・0＝上）
      grow: calm ? 1 : 0.35 + 0.65 * q,                   // 新しく 出た かざりの 大きさ
      fade: calm ? Math.max(0, Math.min(1, p / 0.6)) : 1, // 新しく 出た かざりの こさ
      fresh,                                              // 新しく 出た かざり（1＝旗・2＝花の 木・3＝あかり・0＝なし）
      spark: Math.max(0, Math.sin(Math.PI * Math.max(0, Math.min(1, p)))),   // きらきらの こさ
      spread: calm ? 0.5 : ease(p) };                     // きらきらの 輪の 広がり（動きを へらす：動かさない）
  }
  function paint(ctx, runs, X, Y, u, o) {
    ctx.fillStyle = OUT;
    for (const r of runs) ctx.fillRect(Math.round(X + r[0] * u) - o, Math.round(Y + r[1] * u) - o, Math.ceil(r[2] * u) + 2 * o, Math.ceil(u) + 2 * o);
    for (const r of runs) { ctx.fillStyle = r[3]; ctx.fillRect(Math.round(X + r[0] * u), Math.round(Y + r[1] * u), Math.ceil(r[2] * u), Math.ceil(u)); }
  }
  // かざり（と きらきら）が とどく 四角 [左, 上, 右, 下]。画面の はしで 名所の 絵が 外に 出ても、かざりが 見えて いる 間は 描く ため
  function reach(sx, sy, size, T, giant, dpr, moving) {
    const L = layout(sx, sy, size, T, giant, dpr), u = L.u, o = Math.max(1, Math.round((dpr || 1) * 0.75));
    let x0 = L.lamp.x - o, y0 = L.base - 10 * u - o, x1 = L.tree.x + SIZE.tree[0] * u + o, y1 = L.base + o;
    if (moving) { const rr = L.ring + T * 0.7 + 2 * u + o; x0 = Math.min(x0, L.cx - rr); x1 = Math.max(x1, L.cx + rr); y0 = Math.min(y0, L.cy - rr * 0.8 - u); y1 = Math.max(y1, L.cy + rr * 0.8 + u); }
    return [x0, y0, x1, y1];
  }
  const seen = (b, w, h) => !(Number.isFinite(w) && Number.isFinite(h)) || (b[2] > 0 && b[3] > 0 && b[0] < w && b[1] < h);
  // 止まって いる かざりの 作りおき（段・つぶの 大きさ・絵の 大きさ ごとに 1枚）。画面の 外の 絵（canvas）が 作れない ときは false（じかに 描く）
  const CACHE_MAX = 24, cache = new Map();
  let makeCanvas = null;   // (w, h) => canvas。画面が ある とき だけ（下の start で 入れる。テストは setCanvas で 入れる）
  function cached(ctx, lv, L, o, size, T, giant, dpr) {
    if (!makeCanvas || typeof ctx.drawImage !== 'function') return false;
    const key = lv + '|' + L.u + '|' + o + '|' + size + '|' + T + '|' + (giant ? 1 : 0) + '|' + dpr;
    let c = cache.get(key);
    if (c === undefined) {
      c = null;
      try {
        const u = L.u, x0 = (lv >= 3 ? L.lamp.x : L.flag.x) - o, y0 = L.base - 10 * u - o, x1 = (lv >= 2 ? L.tree.x + SIZE.tree[0] * u : L.flag.x + SIZE.flag[0] * u) + o, y1 = L.base + o;
        const cv = makeCanvas(x1 - x0, y1 - y0), g = cv && cv.getContext ? cv.getContext('2d') : null;
        if (g) {
          if (lv >= 3) paint(g, RUNS.lamp, L.lamp.x - x0, L.lamp.y - y0, u, o);
          paint(g, RUNS.pole, L.flag.x - x0, L.flag.y - y0, u, o); paint(g, RUNS.flag, L.flag.x - x0, L.flag.y - y0, u, o);
          if (lv >= 2) paint(g, RUNS.tree, L.tree.x - x0, L.tree.y - y0, u, o);
          c = { cv, dx: x0 - L.ox, dy: y0 - L.base };   // 絵の 左上（丸めた）と 足もと から の ずれ
        }
      } catch (e) { c = null; }
      if (cache.size >= CACHE_MAX) cache.clear();
      cache.set(key, c);
    }
    if (!c) return false;
    ctx.drawImage(c.cv, L.ox + c.dx, L.base + c.dy);
    return true;
  }
  // 1つの 名所の かざりを 描く。n＝回数・a＝着いた ときの 動き（null か { p, from, to, calm }）。描いた かざりの 数を 返す
  function draw(ctx, n, sx, sy, size, T, dpr, giant, a) {
    const lv = level(n);
    if (!lv && !a) return 0;
    const L = layout(sx, sy, size, T, giant, dpr), u = L.u, o = Math.max(1, Math.round((dpr || 1) * 0.75));
    if (!a && cached(ctx, lv, L, o, size, T, giant, dpr)) return lv;   // 止まって いる かざり：作りおきの 絵を 1回 はる だけ
    const P = a ? pose(a.p, a.from, a.to, a.calm) : null, ga = ctx.globalAlpha;
    const part = (k, name, at, w, h) => {
      const mine = P && P.fresh === k;
      if (mine && P.fade < 1) ctx.globalAlpha = ga * P.fade;
      const s = mine && k > 1 ? P.grow : 1, uu = u * s;   // 下の まん中を 動かさずに 大きく なる
      paint(ctx, RUNS[name], at.x + (w * u - w * uu) / 2, at.y + (h * u - h * uu), uu, o);
      if (name === 'pole') paint(ctx, RUNS.flag, at.x, at.y + (P ? Math.round(P.rise * 5) * u : 0), u, o);
      ctx.globalAlpha = ga;
    };
    if (lv >= 3) part(3, 'lamp', L.lamp, SIZE.lamp[0], SIZE.lamp[1]);
    if (lv >= 1) part(1, 'pole', L.flag, SIZE.flag[0], SIZE.flag[1]);
    if (lv >= 2) part(2, 'tree', L.tree, SIZE.tree[0], SIZE.tree[1]);
    if (P && P.spark > 0.02) {   // きらきらの 輪（小さな 十字 6つ。字なし）
      const rr = L.ring + T * 0.7 * P.spread, k = u;
      ctx.globalAlpha = ga * P.spark;
      for (let i = 0; i < 6; i++) {
        const th = Math.PI / 6 + i * Math.PI / 3, x = Math.round(L.cx + Math.cos(th) * rr), y = Math.round(L.cy + Math.sin(th) * rr * 0.8);
        ctx.fillStyle = OUT; ctx.fillRect(x - k - o, y - 2 * k - o, k + 2 * o, 3 * k + 2 * o); ctx.fillRect(x - 2 * k - o, y - k - o, 3 * k + 2 * o, k + 2 * o);
        ctx.fillStyle = SPARK; ctx.fillRect(x - k, y - 2 * k, k, 3 * k); ctx.fillRect(x - 2 * k, y - k, 3 * k, k);
        ctx.fillStyle = '#fffdf4'; ctx.fillRect(x - k, y - k, k, k);
      }
      ctx.globalAlpha = ga;
    }
    return lv;
  }
  // 出典の 一覧の 行（名前と src を 字に する。制御の 字は 空白に・長さは 切る）。safe(u)＝リンクに して よい とき だけ その 字を 返す 決まり（無ければ ぜんぶ 字 だけ）
  const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f\u00a0\u2028\u2029]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
  function sourceRows(spots, safe) {
    const out = [];
    for (const s of Array.isArray(spots) ? spots : []) {
      if (!s || typeof s !== 'object') continue;
      const name = clean(s.name, 60), text = typeof s.src === 'string' ? clean(s.src, 300) : '';
      if (!name || !text) continue;
      let href = '';
      try { href = typeof safe === 'function' && text === s.src ? String(safe(text) || '') : ''; } catch (e) { href = ''; }
      out.push({ name, text, href: href === text && /^https:\/\//.test(href) ? href : '' });
    }
    return out;
  }
  const CSS = `#gcDex .gd-srcs{grid-column:1/-1;background:#fffdf4;border:1px solid #ddd5ba;border-radius:10px;font-size:.8rem;line-height:1.5;color:#3d3828;min-width:0;text-align:left}
#gcDex .gd-srcs summary{min-height:44px;display:flex;align-items:center;gap:6px;padding:0 12px;font-weight:700;cursor:pointer;list-style:none}
#gcDex .gd-srcs summary::-webkit-details-marker{display:none}
#gcDex .gd-srcs summary::after{content:'▼';margin-left:auto;font-size:.7em}
#gcDex .gd-srcs[open] summary::after{content:'▲'}
#gcDex .gd-srcs ul{list-style:none;margin:0;padding:6px 12px 8px;border-top:1px dashed #ddd5ba}
#gcDex .gd-srcs li{padding:3px 0;min-width:0}
#gcDex .gd-srcs li b{display:block}
#gcDex .gd-srcs li span,#gcDex .gd-srcs li a{display:block;color:#5a5340;font-size:.92em;overflow-wrap:anywhere;word-break:break-all}
#gcDex .gd-srcs li a{min-height:44px;display:flex;align-items:center;color:#1a4fa0}`;

  /* ===== ここから 画面（3つの まちの 版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' && CITIES.includes(W.NSG_EDITION.id) ? W.NSG_EDITION.id : '';
  const KEY = ED + '-go:spotn';
  let map = new Map(), store = null, kept = false, failed = false, wrapped = false;
  let anim = null;   // { id, t0, from, to, calm }
  let srcEl = null, srcN = -1, dex = null;
  const game = () => (W && W.nishioGo) || null;
  const clock = () => { try { if (W && W.performance && typeof W.performance.now === 'function') return W.performance.now(); } catch (e) { /* 下の 時計で */ } return Date.now(); };
  const calmNow = () => { try { return !!(W && typeof W.matchMedia === 'function' && W.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } };
  const visitOf = id => { try { const G = game(), v = G && G.state && G.state.visits; return v && Object.prototype.hasOwnProperty.call(v, id) ? v[id] : null; } catch (e) { return null; } };
  function load() {
    let raw = null;
    try { store = W.localStorage || null; } catch (e) { store = null; }
    try { if (store) { raw = store.getItem(KEY); kept = true; } } catch (e) { kept = false; }
    map = unpack(raw);
  }
  function save(winId) {
    if (!store || !kept) return false;
    try {
      let old = new Map();
      try { old = unpack(store.getItem(KEY)); } catch (e) { old = new Map(); }
      const mine = winId ? map.get(winId) : null;
      map = merge(old, map);
      if (mine) map.set(winId, mine);   // いま 着いた 名所は いまの 記録を のこす（はじめては 1回 から・直した 時刻を 保存の 先の 時刻に もどさない）
      const G = game();
      map = prune(map, G && G.spots);
      store.setItem(KEY, pack(map)); failed = false; return true;
    } catch (e) { failed = true; return false; }   // いっぱい・止められて いる：開いて いる 間 だけ 覚える（遊びは つづく）
  }
  // 着いた（各版の game.js の checkinSpot・checkinDetour が true を 返した あと）。was＝着く 前から めぐった 名所 だったか
  function arrived(id, was) {
    if (!ED || !okId(id)) return false;
    try {
      const v = visitOf(id), from = level(countOf(map, id, !!was));
      const r0 = map.get(id), ch = bump(map, id, !!was, Date.now(), was && v ? v.t : NaN), r1 = map.get(id);
      if (ch || (r0 && r1 && r1[1] !== r0[1])) save(id);   // 数えた・時刻を 直した とき だけ 書く
      anim = { id, t0: clock(), from, to: level(countOf(map, id, true)), calm: calmNow() };
      return ch;
    } catch (e) { return false; }
  }
  // pixel.js が 画面に 入る 名所を 描く たびに 呼ぶ（名所の 絵・✓ の 印の すぐ あと）
  function spot(ctx, id, sx, sy, size, T, dpr, giant, w, h) {
    if (!ED || !ctx) return 0;
    let kept2 = false;
    try {
      if (!wrapped) wrap();   // 読む 順が ちがって ゲームが あとから 来た とき
      let a = null;
      if (anim && anim.id === id) {
        const p = (clock() - anim.t0) / DUR;
        if (p >= 1 || p < 0) anim = null; else a = { p, from: anim.from, to: anim.to, calm: anim.calm };
      }
      const n = countOf(map, id, !!visitOf(id));
      if (!n && !a) return 0;
      if (!seen(reach(sx, sy, size, T, giant, dpr, !!a), w, h)) return 0;   // かざりも きらきらも 画面の 外
      if (typeof ctx.save === 'function' && typeof ctx.restore === 'function') { ctx.save(); kept2 = true; }   // 色・こさを 地図の 絵に 残さない
      return draw(ctx, n, sx, sy, size, T, dpr, giant, a);
    } catch (e) { return 0; }   // かざりが 出ない だけ（地図は つづく）
    finally { if (kept2) { try { ctx.restore(); } catch (e) { /* 残っても 地図は つづく */ } } }
  }
  // 各版の game.js の「着いた」に つなぐ（ファイルは さわらない。もとの 動き・返す 値は そのまま。こちらが こけても 着いた ことは 変わらない）
  function wrap() {
    const G = game();
    if (wrapped || !G) return false;
    for (const name of ['checkinSpot', 'checkinDetour']) {
      const orig = G[name];
      if (typeof orig !== 'function') continue;
      G[name] = function (id) {
        let was = false;
        try { was = !!visitOf(id); } catch (e) { was = false; }
        const r = orig.apply(this, arguments);
        if (r === true) { try { arrived(id, was); } catch (e) { /* かざりが 育たない だけ */ } }
        return r;
      };
    }
    wrapped = true;
    return true;
  }
  /* 出典の 一覧（アルバム → めぐり帳の いちばん 下。gotouchi-cards.js は さわらず、中身が 作り直される たびに 付け直す） */
  function buildSources() {
    const G = game(), spots = G && Array.isArray(G.spots) ? G.spots : [];
    if (srcEl && srcN === spots.length) return srcEl;
    const C = W.nishioGotouchiCards, rows = sourceRows(spots, C && typeof C.safeSource === 'function' ? C.safeSource : null);
    if (!rows.length) { srcN = spots.length; srcEl = null; return null; }
    const open = !!(srcEl && srcEl.open), el = doc.createElement('details'), sm = doc.createElement('summary'), ul = doc.createElement('ul');
    el.className = 'gd-srcs'; sm.textContent = SRC_TITLE; el.appendChild(sm);
    for (const r of rows) {
      const li = doc.createElement('li'), b = doc.createElement('b'), t = doc.createElement(r.href ? 'a' : 'span');
      b.textContent = r.name; t.textContent = r.text;
      if (r.href) { t.href = r.href; t.target = '_blank'; t.rel = 'noopener'; }
      li.appendChild(b); li.appendChild(t); ul.appendChild(li);
    }
    el.appendChild(ul);
    if (open) el.open = true;
    srcEl = el; srcN = spots.length;
    return el;
  }
  function mount() {
    try {
      if (!dex || dex.hidden) return false;
      const grid = dex.querySelector('.gd-grid');
      if (!grid || grid.style.display === 'none' || !grid.querySelector('.gd-place')) return false;   // めぐり帳の とき だけ
      const el = buildSources();
      if (!el) return false;
      if (grid.lastChild !== el) grid.appendChild(el);
      return true;
    } catch (e) { return false; }
  }
  function watch() {
    if (typeof MutationObserver !== 'function' || !doc.body) return;
    const hook = () => {
      if (dex) return true;
      const el = doc.getElementById('gcDex');
      if (!el) return false;
      dex = el;
      const mo = new MutationObserver(() => { mount(); mo.takeRecords(); });
      mo.observe(dex, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
      mount();
      return true;
    };
    if (hook()) return;
    const bo = new MutationObserver(() => { if (hook()) bo.disconnect(); });
    bo.observe(doc.body, { childList: true });
  }
  function start() {
    if (!ED) return;
    try { load(); } catch (e) { map = new Map(); }
    try { wrap(); } catch (e) { /* 回数は 数えない（めぐった 名所の 旗は 出る） */ }
    if (!doc) return;
    makeCanvas = (cw, ch) => { const c = doc.createElement('canvas'); c.width = cw; c.height = ch; return c; };
    try { const el = doc.createElement('style'); el.textContent = CSS; (doc.head || doc.documentElement).appendChild(el); } catch (e) { /* 見た目 だけ */ }
    try { if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', watch); else watch(); } catch (e) { /* 一覧が 出ない だけ */ }
  }
  start();
  return { VER, STEPS, GAP_MS, DUR, SRC_TITLE, SPARK, SIZE, ART, level, unpack, pack, merge, prune, bump, countOf, layout, reach, seen, pose, draw, setCanvas: f => { makeCanvas = typeof f === 'function' ? f : null; cache.clear(); }, cacheSize: () => cache.size, sourceRows, spot, arrived, wrap, mount,
    state: () => ({ ed: ED, key: KEY, kept, failed, wrapped, counts: Object.fromEntries([...map].map(([k, r]) => [k, r[0]])), anim: anim ? { ...anim } : null, src: !!(srcEl && srcEl.parentNode), srcOpen: !!(srcEl && srcEl.open) }) };
})();
