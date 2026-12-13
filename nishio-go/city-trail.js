// まちの 版（岡崎・安城・碧南）の「歩いた 道」：お米が 通った めいろの マスを まち ごとに 覚えて おく。
// ・地図：前に 歩いた 道の マスに うすい 色（まだの 道と 見分けられる）。色の 四角 だけ（字・動き・音なし）。1か所めに 着いて から 出す
// ・アルバム → めぐり帳：「きょうの 新しい 道 約 ◯m」の 欄（見出し 1行・はじめは 閉じて いる・3か所 めぐって から 出す）。
//   開くと「きょうの 道すじ」の 小さな 絵（字・ロゴなし。外へは 送らない・共有も しない）
// ・20分 つづけて 遊んだら、上の 知らせに 1回 だけ「ひとやすみ」（字 だけ・窓も 音も 出さない・操作は 止めない）
// ・記録は 端末の 中 だけ（<版>-go:trail）。保存が 無い・こわれて いる・古い ときは 開いて いる 間 だけ 覚える（遊びは 今まで どおり）
// ・西尾・蒲郡・高浜・幸田 では 読みこまない（読みこまれても 何も しない）
window.nsgCityTrail = (() => {
  'use strict';
  const VER = 1;
  const CITIES = ['okazaki', 'anjo', 'hekinan'];
  const ALL_MAX = 6000;       // これまでに 歩いた マスの 上限（こえたら 古い ほうから 1割 すてる）
  const DAY_MAX = 1500;       // きょうの 道すじの マスの 上限（こえたら 古い ほうから すてる）
  const STR_MAX = 60000;      // 保存する 字の 長さの 上限（1つの 並び）
  const LIM = 30000;          // マスの 番号の 上限（これより 外は こわれた 記録）
  const SAVE_GAP = 8000;      // 保存は 8秒に 1回 まで（こま ごとには 書かない）
  const SAVE_RETRY = 60000;   // 書けなかった あとは 1分 あける
  const CACHE_MS = 500;       // 色を ぬる マスの 並べ直しの 間隔
  const YMD_MS = 20000;       // 日づけの 見直しの 間隔
  const TILE_M = 8;           // 地図の 1マス 8m（pixel.js と 同じ）。めいろの 1マスは K 倍
  const MIN_SPOTS = 3;        // アルバムの 欄は 3か所 めぐって から
  const TINT_SPOTS = 1;       // 地図の 色は 1か所めに 着いて から（はじめての 人の 最初の 道は 今まで どおり）
  const TINT = 'rgba(250,125,50,.26)';
  const REST_MS = 20 * 60 * 1000;      // つづけて 遊んだ 長さ
  const REST_ACTIVE = 60 * 1000;       // さいごに 動いて から 1分は「遊んで いる」
  const REST_IDLE = 5 * 60 * 1000;     // 5分 動かなければ もう 休んだ（数え直す）
  const REST_SHOW = 6500;              // 知らせを 出して おく 長さ（動きを へらす 設定でも 縮めない）
  const REST_TEXT = '🍵 20分 あそびました。ひとやすみ しませんか';
  const WAIT_MS = 500, WAIT_MAX = 40, KEEP_TICKS = 3;   // ほかの 知らせを 待つ 間隔と 回数・出して から 上書きを 見る 回数（city-sets.js と 同じ）

  /* ===== ここから 計算 だけ（画面なしで 動く）===== */
  const okN = v => typeof v === 'number' && Number.isInteger(v) && v >= -LIM && v <= LIM;
  const key = (x, y) => (x + 32768) * 65536 + (y + 32768);
  // マスの 並びを 短い 字に：となりへは 1字（r・l・u・d）、はなれた マスへは「@x.y;」（36進）
  function enc(cells) {
    let s = '', px = null, py = null;
    for (const c of Array.isArray(cells) ? cells : []) {
      if (!c || !okN(c[0]) || !okN(c[1])) continue;
      const dx = px === null ? 9 : c[0] - px, dy = px === null ? 9 : c[1] - py;
      if (dx === 1 && dy === 0) s += 'r'; else if (dx === -1 && dy === 0) s += 'l'; else if (dx === 0 && dy === -1) s += 'u'; else if (dx === 0 && dy === 1) s += 'd';
      else if (dx === 0 && dy === 0) continue;
      else s += '@' + (c[0] + LIM).toString(36) + '.' + (c[1] + LIM).toString(36) + ';';
      px = c[0]; py = c[1];
    }
    return s;
  }
  // 字を マスの 並びに もどす。読めない 字が 1つ でも あれば null（こわれた 記録は 使わない）。max より 多ければ 新しい ほう だけ
  function dec(s, max) {
    if (typeof s !== 'string' || s.length > STR_MAX * 2) return null;
    const out = [];
    let x = null, y = null;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === '@') {
        const j = s.indexOf(';', i);
        if (j < 0 || j - i > 12) return null;
        const m = /^([0-9a-z]{1,4})\.([0-9a-z]{1,4})$/.exec(s.slice(i + 1, j));
        if (!m) return null;
        x = parseInt(m[1], 36) - LIM; y = parseInt(m[2], 36) - LIM; i = j;
      } else if (x === null) return null;
      else if (ch === 'r') x++; else if (ch === 'l') x--; else if (ch === 'u') y--; else if (ch === 'd') y++;
      else return null;
      if (!okN(x) || !okN(y)) return null;
      out.push([x, y]);
    }
    return typeof max === 'number' && out.length > max ? out.slice(out.length - max) : out;
  }
  function fresh(day, k) { return { k: k || 0, all: new Set(), list: [], d: typeof day === 'string' ? day : '', n: 0, route: [], last: null }; }
  // 保存の 字 → 記録。こわれて いる・形が ちがう・版が ちがう ときは 空の 記録。日が 変わって いれば きょうの ぶん だけ 空に する
  function unpack(str, day) {
    let o = null;
    try { o = typeof str === 'string' && str ? JSON.parse(str) : null; } catch (e) { o = null; }
    if (!o || typeof o !== 'object' || o.v !== VER || !(Number.isInteger(o.k) && o.k > 0 && o.k < 100)) return fresh(day);
    const list = dec(o.a, ALL_MAX);
    if (!list) return fresh(day);
    const st = fresh(day, o.k);
    for (const c of list) { const kk = key(c[0], c[1]); if (!st.all.has(kk)) { st.all.add(kk); st.list.push(c); } }
    if (typeof day === 'string' && o.d === day) {
      const route = dec(o.r, DAY_MAX);
      if (route) { st.route = route; st.n = Number.isInteger(o.n) && o.n > 0 ? Math.min(o.n, st.list.length) : 0; }
    }
    return st;
  }
  function pack(st) {
    let a = enc(st.list);
    if (a.length > STR_MAX) { st.list = st.list.slice(st.list.length >> 1); st.all = new Set(st.list.map(c => key(c[0], c[1]))); a = enc(st.list); }
    return JSON.stringify({ v: VER, k: st.k, a, d: st.d, n: st.n, r: enc(st.route) });
  }
  // お米が (x, y) の マスに 入った。道の マス だけ 覚える。こまの 間に 1〜2マス とんだ ときは 間の 道の マスも うめる。変わったら true
  function step(st, x, y, isRoad, day) {
    if (!okN(x) || !okN(y)) return false;
    let ch = false;
    if (typeof day === 'string' && day && st.d !== day) { st.d = day; st.n = 0; st.route = []; ch = true; }
    const cells = [], L = st.last;
    if (L && (L[0] !== x || L[1] !== y)) {
      const n = Math.max(Math.abs(x - L[0]), Math.abs(y - L[1]));
      if (n > 1 && n <= 3) for (let i = 1; i < n; i++) cells.push([Math.round(L[0] + (x - L[0]) * i / n), Math.round(L[1] + (y - L[1]) * i / n)]);
    }
    cells.push([x, y]);
    st.last = [x, y];
    for (const c of cells) {
      let road = false;
      try { road = typeof isRoad !== 'function' || !!isRoad(c[0], c[1]); } catch (e) { road = false; }
      if (!road) continue;
      const e = st.route[st.route.length - 1];
      if (!e || e[0] !== c[0] || e[1] !== c[1]) { st.route.push(c); if (st.route.length > DAY_MAX) st.route.splice(0, st.route.length - DAY_MAX); ch = true; }
      const kk = key(c[0], c[1]);
      if (!st.all.has(kk)) {
        st.all.add(kk); st.list.push(c); st.n++; ch = true;
        if (st.list.length > ALL_MAX) { for (const o of st.list.splice(0, Math.ceil(ALL_MAX / 10))) st.all.delete(key(o[0], o[1])); }
      }
    }
    return ch;
  }
  // マスの 数 → 道の 長さの 字（1マス ＝ K × 8m。まっすぐ 歩いた 長さの 目安）
  function lenText(n, k) {
    const m = Math.max(0, Math.floor(Number(n) || 0)) * (Number(k) > 0 ? Number(k) : 3) * TILE_M;
    if (m < 1000) return '約 ' + Math.round(m / 10) * 10 + 'm';
    return '約 ' + (m / 1000).toFixed(1) + 'km';
  }
  // 画面に 入る マス（c0〜c1・r0〜r1）の うち、歩いた 道の マスを よこに つないだ 並び [x, y, 長さ, …]
  function runs(st, c0, r0, c1, r1, isRoad) {
    const out = [];
    if (!st.all.size) return out;
    for (let y = r0; y <= r1; y++) {
      let x0 = null;
      for (let x = c0; x <= c1 + 1; x++) {
        let on = x <= c1 && st.all.has(key(x, y));
        if (on && typeof isRoad === 'function') { try { on = !!isRoad(x, y); } catch (e) { on = false; } }
        if (on && x0 === null) x0 = x;
        else if (!on && x0 !== null) { out.push(x0, y, x - x0); x0 = null; }
      }
    }
    return out;
  }
  // 「きょうの 道すじ」の 絵：紙の 色の 上に、前に 歩いた 道（うすい 四角）・きょうの 道すじ（だいだいの 線）・はじまり（白い 丸）・いま（こい 丸）。字は かかない
  function picture(c, w, h, st) {
    c.fillStyle = '#f6f1dc'; c.fillRect(0, 0, w, h);
    const src = st.route.length ? st.route : st.list;
    if (!src.length) return 0;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of src) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; }
    x0 -= 2; y0 -= 2; x1 += 2; y1 += 2;
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1, s = Math.max(1, Math.min(14, (w - 12) / bw, (h - 12) / bh));
    const fx = (w - bw * s) / 2 - x0 * s, fy = (h - bh * s) / 2 - y0 * s;
    c.fillStyle = '#ddd0a8';
    for (const p of st.list) {
      if (p[0] < x0 || p[0] > x1 || p[1] < y0 || p[1] > y1) continue;
      const X = Math.round(fx + p[0] * s), Y = Math.round(fy + p[1] * s);
      c.fillRect(X, Y, Math.max(1, Math.round(fx + (p[0] + 1) * s) - X), Math.max(1, Math.round(fy + (p[1] + 1) * s) - Y));
    }
    const R = st.route;
    if (!R.length) return st.list.length;
    const cx = p => fx + (p[0] + 0.5) * s, cy = p => fy + (p[1] + 0.5) * s;
    for (const [col, lw] of [['#7a4a1e', Math.max(3, s * 0.62 + 2)], ['#f08a48', Math.max(2, s * 0.62)]]) {
      c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath();
      let prev = null;
      for (const p of R) {
        if (prev && Math.abs(p[0] - prev[0]) <= 1 && Math.abs(p[1] - prev[1]) <= 1) c.lineTo(cx(p), cy(p));
        else { c.moveTo(cx(p), cy(p)); c.lineTo(cx(p), cy(p)); }
        prev = p;
      }
      c.stroke();
    }
    const dot = (p, r, fill) => { c.beginPath(); c.arc(cx(p), cy(p), r, 0, Math.PI * 2); c.fillStyle = fill; c.fill(); c.strokeStyle = '#3d2a14'; c.lineWidth = 1.5; c.stroke(); };
    dot(R[0], Math.max(3, s * 0.45), '#fffdf4');
    dot(R[R.length - 1], Math.max(4, s * 0.6), '#3d2a14');
    return R.length;
  }
  // アルバムの めぐり帳に 出す 小さな 欄。中の 字は きまった 文と 数 だけ（名所の 名前など 外から 来る 字は 入れない）
  function html(st, open, kept) {
    const k = st.k || 3;
    return `<details class="gd-trail"${open === true ? ' open' : ''}><summary>きょうの 新しい 道 ${lenText(st.n, k)}</summary><div class="gt-body">`
      + `<b>きょうの 道すじ</b><canvas class="gt-pic" width="300" height="180" role="img" aria-label="きょうの 道すじの 絵"></canvas>`
      + `<small>${st.route.length ? 'だいだいの 線：きょう 歩いた 道（白い 丸から こい 丸へ）。うすい 色：前に 歩いた 道。' : 'きょうは まだ 歩いて いません。うすい 色：前に 歩いた 道。'}`
      + `これまでに 歩いた 道 ${lenText(st.list.length, k)}${kept ? '（この 端末に だけ 残ります）' : '（この 端末では 開いて いる 間 だけ）'}</small></div></details>`;
  }
  // つづけて 遊んだ 長さを 数える。r：{ play, idle, done }。dt：前に 数えて から の 長さ・active：その 間 動いて いたか・hidden：ページが 見えて いないか。知らせる ときに true
  function restStep(r, dt, active, hidden) {
    if (!(dt > 0)) return false;
    if (hidden || dt > 15000 || !active) {   // 見えて いない・ねむって いた・動いて いない：休みに 数える
      r.idle += dt;
      if (r.idle >= REST_IDLE) r.play = 0;
      return false;
    }
    r.idle = 0; r.play += dt;
    if (r.done || r.play < REST_MS) return false;
    r.done = true;
    return true;
  }
  const CSS = `#gcDex .gd-trail{grid-column:1/-1;background:#fffdf4;border:1px solid #ddd5ba;border-radius:10px;font-size:.8rem;line-height:1.5;color:#3d3828;min-width:0}
#gcDex .gd-trail summary{min-height:44px;display:flex;align-items:center;gap:6px;padding:0 12px;font-weight:700;cursor:pointer;list-style:none}
#gcDex .gd-trail summary::-webkit-details-marker{display:none}
#gcDex .gd-trail summary::after{content:'▼';margin-left:auto;font-size:.7em}
#gcDex .gd-trail[open] summary::after{content:'▲'}
#gcDex .gd-trail .gt-body{padding:0 12px 8px;border-top:1px dashed #ddd5ba}
#gcDex .gd-trail .gt-body b{display:block;padding-top:6px}
#gcDex .gd-trail .gt-pic{display:block;width:100%;max-width:360px;height:auto;aspect-ratio:5/3;margin:4px auto 6px;border:1px solid #ddd5ba;border-radius:8px;background:#f6f1dc}
#gcDex .gd-trail small{display:block;color:#5a5340;overflow-wrap:anywhere}`;

  /* ===== ここから 画面（3つの まちの 版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' && CITIES.includes(W.NSG_EDITION.id) ? W.NSG_EDITION.id : '';
  const KEY = ED + '-go:trail', REST_KEY = ED + '-go:rest';
  let st = null, store = null, kept = false, failed = false, open = false;
  let dirty = false, savedAt = 0, saveOff = 0, ver = 0, day = '', dayAt = -1e9, lastX = null, lastY = null, moveAt = 0, tintOn = false;
  const cache = { c0: 0, r0: 0, c1: -1, r1: -1, ver: -1, at: -1e9, xs: [] };
  const rest = { play: 0, idle: 0, done: false };
  const queue = [], again = {};
  let waiting = false, restAt = 0;
  const game = () => (W && W.nishioGo) || null;
  const visitN = () => { try { const G = game(); return G && G.state && G.state.visits ? Object.keys(G.state.visits).length : 0; } catch (e) { return 0; } };
  // きょうの 日づけ（日本の 日。エンジンと 同じ G.ymd。まだ 無い ときは 同じ 式）
  function today() {
    try { const G = game(); if (G && typeof G.ymd === 'function') { const d = G.ymd(); if (typeof d === 'string' && d) return d; } } catch (e) { /* 下の 式で */ }
    try { return new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' }); } catch (e) { return ''; }
  }
  // はじめて 使う ときに 1回 だけ 読む（保存が 無い・読めない・こわれて いる ときは 空の 記録。待たない・止めない）
  function ensure() {
    if (st) return st;
    day = today();
    let raw = null;
    try { store = W.localStorage || null; } catch (e) { store = null; }
    try { if (store) { raw = store.getItem(KEY); kept = true; } } catch (e) { kept = false; }
    st = unpack(raw, day);
    savedAt = Date.now();   // 開いて すぐ には 書かない（はじめの 保存は 8秒 あと）
    return st;
  }
  function save(now) {
    if (!dirty || !st || !store || !kept) return false;
    savedAt = now;
    try { store.setItem(KEY, pack(st)); dirty = false; failed = false; return true; } catch (e) { saveOff = now + SAVE_RETRY; failed = true; return false; }   // いっぱい・止められて いる：1分 あけて また ためす（遊びは つづく）
  }
  // pixel.js が めいろを かく こま ごとに 呼ぶ（道の 色づけの すぐ あと）。お米の マスを 覚えて、画面に 入る 歩いた 道に うすい 色を ぬる
  function frame(ctx, ox, oy, T, K, tx0, ty0, tx1, ty1, rx, ry, isRoad) {
    if (!ED) return;
    try {
      const s = ensure(), now = Date.now();   // 時計は 保存・日づけ・並べ直しの 間引きに だけ 使う
      if (!(K > 0)) return;
      if (s.k !== K) { if (s.k) { st = fresh(day, K); ver++; } else s.k = K; }   // めいろの マスの 大きさが 変わった：前の 記録は 合わない ので 空から
      if (typeof rx === 'number' && typeof ry === 'number') {
        const x = Math.floor(rx / K), y = Math.floor(ry / K);
        if (x !== lastX || y !== lastY) {
          if (lastX !== null) moveAt = now;
          lastX = x; lastY = y;
          if (now - dayAt > YMD_MS) { dayAt = now; day = today(); }
          if (step(st, x, y, isRoad, day)) { dirty = true; ver++; }
        }
      }
      if (dirty && now - savedAt > SAVE_GAP && now > saveOff) save(now);
      const S = K * T, c0 = Math.floor(tx0 / K) - 1, r0 = Math.floor(ty0 / K) - 1, c1 = Math.ceil(tx1 / K), r1 = Math.ceil(ty1 / K);
      if (cache.ver !== ver || cache.c0 !== c0 || cache.r0 !== r0 || cache.c1 !== c1 || cache.r1 !== r1 || now - cache.at > CACHE_MS || now < cache.at) {
        cache.ver = ver; cache.c0 = c0; cache.r0 = r0; cache.c1 = c1; cache.r1 = r1; cache.at = now;
        tintOn = visitN() >= TINT_SPOTS;
        cache.xs = tintOn ? runs(st, c0, r0, c1, r1, isRoad) : [];
      }
      const xs = cache.xs;
      if (!xs.length || !ctx) return;
      ctx.fillStyle = TINT;
      for (let i = 0; i < xs.length; i += 3) ctx.fillRect(Math.floor(ox + xs[i] * S), Math.floor(oy + xs[i + 1] * S), Math.ceil(xs[i + 2] * S), Math.ceil(S));
    } catch (e) { /* 色が 出ない だけ（めいろは つづく） */ }
  }
  // 絵を かく（欄が 開いて いる とき だけ）
  function paintPic() {
    try {
      if (!doc || !doc.querySelector || !st) return false;
      const cv = doc.querySelector('#gcDex .gd-trail .gt-pic');
      if (!cv || !cv.getContext || !(cv.parentNode && cv.parentNode.parentNode && cv.parentNode.parentNode.open)) return false;
      const w = Math.max(120, Math.min(360, Math.round(cv.clientWidth || 300))), h = Math.round(w * 0.6), r = Math.max(1, Math.min(2, (W && W.devicePixelRatio) || 1));
      cv.width = Math.round(w * r); cv.height = Math.round(h * r);
      const c = cv.getContext('2d');
      if (!c) return false;
      if (c.setTransform) c.setTransform(r, 0, 0, r, 0, 0);
      picture(c, w, h, st);
      return true;
    } catch (e) { return false; }
  }
  function albumHTML() {
    if (!ED) return '';
    try {
      const s = ensure();
      if (visitN() < MIN_SPOTS) return '';   // はじめての 人には 出さない（3か所 めぐって から）
      const d = today();
      if (d && s.d !== d) { s.d = d; s.n = 0; s.route = []; }   // 日を またいで 開いた まま だった
      if (open && typeof setTimeout === 'function') setTimeout(paintPic, 0);   // アルバムは 中身を 作り直す：入った あとで 絵を かき直す
      return html(s, open, kept && !failed);
    } catch (e) { return ''; }
  }
  /* ひとやすみ の 知らせ：ほかの 知らせ・窓が 出て いる 間は 待つ（city-sets.js と 同じ 決まり） */
  const toastEl = () => (doc && doc.getElementById ? doc.getElementById('toast') : null);
  function held() {
    try {
      if (!doc) return false;
      if (doc.hidden) return true;
      if (doc.getElementById && doc.getElementById('walkClear')) return true;
      const info = doc.getElementById && doc.getElementById('pxInfo');   // 📖・名所の 窓（読んで いる 間は 出さない）
      if (info && info.hidden === false) return true;
      return !!(doc.querySelector && doc.querySelector('[role="dialog"]:not([hidden]):not(#a2hs)'));
    } catch (e) { return false; }
  }
  function pump(n) {
    if (!queue.length) { waiting = false; return; }
    if (held()) { setTimeout(() => pump(n), WAIT_MS); return; }
    const el = toastEl();
    const busy = !!(el && el.classList && el.classList.contains('show'));
    if (busy && n < WAIT_MAX) { setTimeout(() => pump(n + 1), WAIT_MS); return; }
    const G = game(), text = queue.shift();
    try { if (G && typeof G.toast === 'function') G.toast(text, REST_SHOW); } catch (e) { /* 知らせられなくても 遊びは つづく */ }
    try { if (W.sessionStorage) W.sessionStorage.setItem(REST_KEY, '1'); } catch (e) { /* 開き直すと もう 1回 出る だけ */ }   // 出した ときに 覚える（出す 前に 開き直した 人には まだ 出して いない）
    setTimeout(() => keep(text, 1), WAIT_MS);
  }
  function keep(text, k) {
    const el = toastEl();
    if (el && el.textContent !== text && !again[text]) { again[text] = 1; queue.unshift(text); pump(0); return; }
    if (k < KEEP_TICKS) { setTimeout(() => keep(text, k + 1), WAIT_MS); return; }
    setTimeout(() => pump(0), WAIT_MS);
  }
  function restTick(now) {
    const dt = restAt ? now - restAt : 0;
    restAt = now;
    const hit = restStep(rest, dt, !!moveAt && now - moveAt <= REST_ACTIVE, !!(doc && doc.hidden));
    if (!hit) return false;
    queue.push(REST_TEXT);
    if (!waiting) { waiting = true; pump(0); }
    return true;
  }
  function start() {
    if (!ED || !doc) return;
    restAt = Date.now();
    try { const el = doc.createElement('style'); el.textContent = CSS; (doc.head || doc.documentElement).appendChild(el); } catch (e) { /* 見た目 だけ */ }
    try {
      doc.addEventListener('click', e => { const t = e && e.target, sm = t && t.closest ? t.closest('.gd-trail summary') : null; if (sm) { const d = sm.parentNode; open = !(d && d.open); } }, true);
      doc.addEventListener('toggle', e => { const t = e && e.target; if (t && t.classList && t.classList.contains('gd-trail') && t.open) paintPic(); }, true);
      doc.addEventListener('visibilitychange', () => { if (doc.hidden) save(Date.now()); });
      if (W.addEventListener) W.addEventListener('pagehide', () => save(Date.now()));
    } catch (e) { /* 無くても 遊べる */ }
    try { if (W.sessionStorage && W.sessionStorage.getItem(REST_KEY) === '1') rest.done = true; } catch (e) { /* 覚えて いない だけ */ }   // 同じ 回の 中で 開き直した：もう 出さない
    try { if (typeof setInterval === 'function') setInterval(() => { try { restTick(Date.now()); } catch (e) { /* 知らせない だけ */ } }, 5000); } catch (e) { /* 知らせない だけ */ }
  }
  start();
  return { VER, ALL_MAX, DAY_MAX, MIN_SPOTS, TINT_SPOTS, REST_MS, REST_IDLE, REST_SHOW, REST_TEXT, SAVE_GAP, TINT,
    enc, dec, unpack, pack, fresh, step, lenText, runs, picture, html, restStep, frame, albumHTML, paintPic, restTick, save: () => save(Date.now()),
    state: () => { const s = st; return { ed: ED, key: KEY, loaded: !!s, kept, open, k: s ? s.k : 0, cells: s ? s.list.length : 0, day: s ? s.d : '', n: s ? s.n : 0, route: s ? s.route.length : 0, dirty, tint: tintOn, shown: cache.xs.length / 3, rest: { ...rest }, queued: queue.length }; } };
})();
