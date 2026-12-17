// まちの 版（岡崎・安城・碧南）の「時間内に 着く 挑戦」（2026-12-14 運営者「本当に 面白いか」への 案。くわしくは docs/city-dash.md）。
// ・名所に 着いて つぎの 行き先が 決まった とき（2か所め から。はじめの 行き先には 出さない＝はじめの タップ・はじめの 1分は 今まで どおり）、
//   めいろの 道すじ（pixel.js の cityRoute）の 道のり から 目あての 秒を 決め、地図の すみに 小さな 札「🎯 18秒」を 出して 数え下げる。
//   目あて＝道のり ÷ ふつうの 速さ ＋ 出だしの 秒（下の SPEED_MPS・LEAD_S。ブラウザで はかった 数 から 決めた：docs/city-dash.md）
// ・時間内に 着いた：その しゅんかんに 金の 輪と 光（動きを へらす 設定 では 大きさを 変えず こさ だけ・同じ 長さ）、札が「🥇 金 3」に（2.4秒）。
//   着いた あたりで 取った カード（前 12秒・あと 8秒・名所の 150m 以内）に 金の しるし（保存：<版>-go:nsg_dash）。
//   その 間に 1枚も 取らなかった ときは、その 名所の カード（持って いる 1枚め・無ければ 名所の 1枚め）に しるし（あとで 取れば 金で 入る）。
//   アルバムの 金の カードは ふちが 金色（大きさは 変えない）。アルバムの 上に「🥇 金 3」（金で 着いた 名所の 数）。
// ・おくれた：何も 起きない（札が 消える だけ。カードは ふつう）。行き先を 自分で 変えた・ぜんぶ めぐった ときも 札は 消える
// ・数えない 間：画面が かくれて いる・窓（📖・あそびかた・アルバム など）が 開いて いる 間（もどって から つづきを 数える）
// ・音：nishio-go/city-sound.js が あれば、その gold() で 短い 金の 音（🔇 では 鳴らない・音で 時間は 変えない）
// 窓・着いた ときの カード・始まりの 画面は 足さない。カードの 数・区分・大きさ・「ぜんぶ 集めた」は 変えない。字は textContent（data を HTML に しない）。
// 保存が 無い・こわれて いる・古い ときも 遊びは 止まらない（その ときは 開いて いる 間 だけ 覚える）。
// ほかの 部品の ファイルは さわらない：nishioGo.checkinSpot・checkinDetour と nsgCityCards.took・draw を 外から 包む だけ（もとの 動き・返す 値は そのまま）。
// 西尾・蒲郡・高浜・幸田 では 何も しない（版の 名前を 見る。cityEd() は 町も ふくむ ので 使わない）
window.nsgCityDash = (() => {
  'use strict';
  const VER = 1;
  const CITIES = ['okazaki', 'anjo', 'hekinan'];
  const SPEED_MPS = 30;        // ふつうの 速さ（m/秒）。下の 数で 決めた（docs/city-dash.md）
  const LEAD_S = 3;            // 出だしの 秒（着いた 知らせを 見て、1回め の タップ まで）
  const MIN_S = 8, MAX_S = 90; // 目あての 秒の はば
  const STRAIGHT_K = 1.4;      // 道すじが 来ない とき：まっすぐの 距離 × この 数 を 道のり と みなす
  const ROUTE_WAIT_MS = 2500;  // 道すじを 待つ 長さ
  const GOLD_MS = 2400;        // 金の 札を 出して おく 長さ
  const BURST_MS = 900;        // 金の 輪の 長さ（動きを へらす 設定 でも 同じ）
  const TAKE_BEFORE_MS = 12000, TAKE_AFTER_MS = 8000, TAKE_NEAR_M = 150;
  const TICK_MS = 200;
  const CAP = 2000;            // 保存の 上限（こわれた 保存で ふくらまない ように）
  const GOLD_INK = '#f2c230', GOLD_DEEP = '#8a5a00';
  const key = id => id + '-go:nsg_dash';
  const BAD_KEY = k => k === '__proto__' || k === 'constructor' || k === 'prototype';

  /* ===== ここから 計算 だけ（画面なしで 動く）===== */
  // 目あての 秒（整数）。routeM：めいろの 道のり（m）。来て いない（NaN）ときは straightM × STRAIGHT_K。どちらも 無ければ 0（札を 出さない）
  function targetSec(routeM, straightM) {
    let m = Number.isFinite(routeM) && routeM > 0 ? routeM : (Number.isFinite(straightM) && straightM > 0 ? straightM * STRAIGHT_K : NaN);
    if (!Number.isFinite(m)) return 0;
    if (Number.isFinite(straightM) && straightM > 0 && m < straightM) m = straightM;   // 道のりは まっすぐ より 短く ならない
    return Math.max(MIN_S, Math.min(MAX_S, Math.ceil(m / SPEED_MPS + LEAD_S)));
  }
  // 道のり：いまの 場所 → 道すじの マス → 行き先（nishio-go/city-guide.js の routeMeters と 同じ はかり方）
  function routeMeters(pts, me, goal, dist) {
    if (!Array.isArray(pts) || !pts.length || !me || !goal || typeof dist !== 'function') return NaN;
    let m = 0, a = me;
    for (const p of (pts.length > 1 ? pts.slice(1) : pts)) { if (!p || !Number.isFinite(p.lat) || !Number.isFinite(p.lng)) return NaN; m += dist(a, p); a = p; }
    m += dist(a, goal);
    return Number.isFinite(m) ? m : NaN;
  }
  // 札の 字
  function chipText(leftMs) { return Number.isFinite(leftMs) && leftMs > 0 ? '🎯 ' + Math.ceil(leftMs / 1000) + '秒' : ''; }
  function goldText(n) { return '🥇 金 ' + (Number.isFinite(n) && n > 0 ? Math.floor(n) : 1); }
  // 保存の 字 → { spots：{ 名所の id: 日 }, cards：{ カードの ファイル: 1 } }。こわれて いる・形が ちがう・版が ちがう ときは 空
  function parse(text) {
    const out = { spots: Object.create(null), cards: Object.create(null) };
    let o = null;
    try { o = typeof text === 'string' ? JSON.parse(text || 'null') : text; } catch (e) { o = null; }
    if (!o || typeof o !== 'object' || o.v !== VER) return out;
    for (const [name, max] of [['spots', CAP], ['cards', CAP * 2]]) {
      const src = o[name] && typeof o[name] === 'object' && !Array.isArray(o[name]) ? o[name] : null;
      if (!src) continue;
      let n = 0;
      for (const k of Object.keys(src)) {
        if (BAD_KEY(k) || typeof k !== 'string' || !k || k.length > 200 || !src[k]) continue;
        if (n++ >= max) break;
        out[name][k] = typeof src[k] === 'number' && Number.isFinite(src[k]) ? src[k] : 1;
      }
    }
    return out;
  }
  // 2つの 記録を 合わせる（ほかの タブが 先に 書いた 分も のこす）
  function merge(a, b) {
    const out = { spots: Object.create(null), cards: Object.create(null) };
    for (const src of [b, a]) for (const name of ['spots', 'cards']) for (const k of Object.keys((src && src[name]) || {})) if (!BAD_KEY(k)) out[name][k] = src[name][k];
    return out;
  }
  const count = g => Object.keys((g && g.spots) || {}).length;
  // 金に する カード：着いた 時刻 at の 前 TAKE_BEFORE_MS・あと TAKE_AFTER_MS に、名所の TAKE_NEAR_M 以内で 取った カード（gift・歩いた ごほうびは のぞく）
  function takenNear(recent, at, spot, dist) {
    const out = [];
    for (const r of Array.isArray(recent) ? recent : []) {
      if (!r || typeof r.file !== 'string' || !(r.t >= at - TAKE_BEFORE_MS && r.t <= at + TAKE_AFTER_MS)) continue;
      if (spot && r.me && typeof dist === 'function') { const m = dist(r.me, spot); if (!(m <= TAKE_NEAR_M)) continue; }
      if (!out.includes(r.file)) out.push(r.file);
    }
    return out;
  }
  // 取らなかった ときの 1枚：その 名所の 名所カード（持って いる 1枚め・無ければ 名所の 1枚め）。無ければ ''
  function faceCard(list, got, place) {
    if (!place) return '';
    const has = new Set(Array.isArray(got) ? got : []);
    let first = '';
    for (const c of Array.isArray(list) ? list : []) {
      if (!c || !c.meisho || c.place !== place || typeof c.file !== 'string') continue;
      if (has.has(c.file)) return c.file;
      if (!first) first = c.file;
    }
    return first;
  }
  // 金の 輪の 形（p：0〜1・i：0＝内・1＝外）。calm＝動きを へらす 設定：大きさは 変えず こさ だけ。{ r：大きさ（0〜1）・a：こさ（0〜1）}
  function burst(p, i, calm) {
    const q = (p - (i ? 0.18 : 0)) / 0.82;
    if (!(q > 0) || q >= 1) return { r: 0, a: 0 };
    if (calm) return { r: i ? 1 : 0.62, a: Math.sin(Math.PI * q) * 0.9 };
    return { r: 0.3 + 0.7 * (1 - (1 - q) * (1 - q)), a: (1 - q) * 0.95 };
  }
  // 札の 置き場：地図の 四角（map）の 4すみ の 候補 から、よける 四角（avoid）に かからない 1つ目。どこも かかる ときは null（出さない）
  // 候補の 順：下の 案内の すぐ 上（右・左）→ 上の 帯の すぐ 下（右・左）。w・h：札の 大きさ・pad：すき間
  function chipSpot(map, w, h, avoid, pad) {
    if (!map || !(map.right - map.left > w + 2 * pad) || !(map.bottom - map.top > h + 2 * pad)) return null;
    const c = [
      { x: map.right - pad - w, y: map.bottom - pad - h, at: 'br' }, { x: map.left + pad, y: map.bottom - pad - h, at: 'bl' },
      { x: map.right - pad - w, y: map.top + pad, at: 'tr' }, { x: map.left + pad, y: map.top + pad, at: 'tl' },
    ];
    const hit = (p, q) => !(p.x + w <= q.left || p.x >= q.right || p.y + h <= q.top || p.y >= q.bottom);
    for (const p of c) if (!(Array.isArray(avoid) ? avoid : []).some(q => q && hit(p, q))) return p;
    return null;
  }

  /* ===== ここから 画面（3つの まちの 版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' && CITIES.includes(W.NSG_EDITION.id) ? W.NSG_EDITION.id : '';
  let gold = parse(null), kept = false;
  let leg = null;              // { gid, at, start, target, paused, pauseAt, routeM, straightM }
  let lastGold = '';           // さいごに 金で 着いた 名所の id（確かめ用）
  let showGold = 0;            // 金の 札を 出し始めた 時刻
  let fx = null;               // 金の 輪 { lat, lng, t0, calm }
  let pend = null;             // 着いた あと しばらく 取った カードを 金に する { sid, spot, at, any }
  let recent = [];             // 取った カード { file, t, me }
  let chip = null, chipAt = '';
  const wrapped = { game: false, cards: false };
  const n = { legs: 0, gold: 0, late: 0, cancel: 0, chime: 0 };
  const game = () => (W && W.nishioGo) || null;
  const clock = () => { try { if (W && W.performance && typeof W.performance.now === 'function') return W.performance.now(); } catch (e) { /* 下の 時計で */ } return Date.now(); };
  const calmNow = () => { try { return !!(W && typeof W.matchMedia === 'function' && W.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } };
  const day = () => Math.floor((Date.now() + 9 * 3600000) / 86400000);
  function store() { try { return W.localStorage || null; } catch (e) { return null; } }
  function load() { try { const s = store(); if (s) { gold = merge(gold, parse(s.getItem(key(ED)))); kept = true; } } catch (e) { kept = false; } }
  function save() { try { const s = store(); if (!s) return; gold = merge(gold, parse(s.getItem(key(ED)))); s.setItem(key(ED), JSON.stringify({ v: VER, spots: gold.spots, cards: gold.cards })); } catch (e) { /* 開いて いる 間 だけ 覚える */ } }
  // 数えない 間：画面が かくれて いる・地図に 窓が かぶさって いる
  function covered() {
    try {
      if (!doc || doc.hidden) return true;
      return !!doc.querySelector('#pxInfo:not([hidden]), #howto:not([hidden]), #gcDex:not([hidden]), .panel:not([hidden]), [role="dialog"]:not([hidden]):not(#a2hs), #walkClear');
    } catch (e) { return false; }
  }
  const visited = id => { try { const G = game(), v = G && G.state && G.state.visits; return !!(v && Object.prototype.hasOwnProperty.call(v, id) && v[id]); } catch (e) { return false; } };
  const leftMs = (now) => (leg && leg.start ? leg.target * 1000 - (now - leg.start - leg.paused - (leg.pauseAt ? now - leg.pauseAt : 0)) : NaN);

  const CSS = `#dashChip{position:fixed;z-index:6;left:0;top:0;padding:3px 9px;border-radius:999px;background:rgba(20,24,40,.82);color:#fff;font:700 15px/1.25 system-ui,sans-serif;white-space:nowrap;font-variant-numeric:tabular-nums;pointer-events:none;box-shadow:0 1px 4px rgba(0,0,0,.35)}
#dashChip[hidden]{display:none}
#dashChip.low{background:rgba(150,40,20,.88)}
#dashChip.gold{background:linear-gradient(#ffe27a,#f2c230);color:#3a2500;box-shadow:0 0 0 2px #fff6cc,0 2px 8px rgba(120,80,0,.5)}
#gcDex .gd-cell.dash-gold .gc-card{box-shadow:0 0 0 2px ${GOLD_INK},0 0 6px 1px rgba(242,194,48,.85)}
#gcDex .gd-detail.dash-gold .gd-face{box-shadow:0 0 0 3px ${GOLD_INK},0 0 10px 2px rgba(242,194,48,.8);border-radius:10px}
#gcDex .dash-count{display:inline-block;margin-left:6px;padding:0 7px;border-radius:999px;background:${GOLD_INK};color:#3a2500;font-weight:700;font-size:.78rem;line-height:1.5;vertical-align:middle;white-space:nowrap}`;

  // よける もの：手本（👆・📱）・傾きの ボタン・知らせ・カードの 札・上の 帯の ボタン
  function avoidRects() {
    const out = [];
    for (const sel of ['#tapDemo', '#tiltHint', '#pxTilt', '#toast.show', '#gcGet.on', '#gcEarned', '#gcSpot', '#howtoOpen', '.city-chips', '#pxMsg']) {
      try {
        for (const el of doc.querySelectorAll(sel)) {
          if (!el || el.hidden) continue;
          const r = el.getBoundingClientRect();
          if (!r || !(r.width > 0) || !(r.height > 0)) continue;
          const m = sel === '#tapDemo' ? 48 : 6;   // 手本の 指は 札の 字（タップ！）と ゆれ の ぶん 広く
          out.push({ left: r.left - m, top: r.top - m, right: r.right + m, bottom: r.bottom + m });
        }
      } catch (e) { /* その もの は 見ない */ }
    }
    return out;
  }
  function mapRect() {
    try {
      const cv = doc.getElementById('pxCanvas'), sh = doc.getElementById('sheet'), hd = doc.querySelector('header.bar');
      if (!cv) return null;
      const r = cv.getBoundingClientRect(), vw = W.innerWidth || r.right, vh = W.innerHeight || r.bottom;
      const top = Math.max(r.top, hd ? hd.getBoundingClientRect().bottom : 0, 0);
      let bottom = Math.min(r.bottom, vh);
      if (sh) { const s = sh.getBoundingClientRect(); if (s.height > 0 && s.top < bottom && s.top > top) bottom = s.top; }
      return { left: Math.max(0, r.left), right: Math.min(vw, r.right), top, bottom };
    } catch (e) { return null; }
  }
  function ensureChip() {
    if (chip || !doc || !doc.body) return chip;
    chip = doc.createElement('div');
    chip.id = 'dashChip';
    chip.hidden = true;
    chip.setAttribute('aria-hidden', 'true');   // 1秒 ごとに 読み上げない（着いた 知らせは #toast が 読む）
    doc.body.appendChild(chip);
    return chip;
  }
  function setChip(text, cls) {
    const el = ensureChip();
    if (!el) return false;
    if (!text) { if (!el.hidden) el.hidden = true; chipAt = ''; return false; }
    if (el.textContent !== text) el.textContent = text;
    el.classList.toggle('gold', cls === 'gold');
    el.classList.toggle('low', cls === 'low');
    el.hidden = false;
    const map = mapRect(), w = el.offsetWidth || 80, h = el.offsetHeight || 26;
    const p = chipSpot(map, w, h, avoidRects(), 8);
    if (!p) { el.hidden = true; chipAt = ''; return false; }
    el.style.transform = 'translate(' + Math.round(p.x) + 'px,' + Math.round(p.y) + 'px)';
    chipAt = p.at;
    return true;
  }
  // つぎの 行き先の 区間を 始める（道すじが 来るのを 待つ）
  function begin(gid) {
    const G = game();
    const g = G && G.guide;
    if (!g || g.id !== gid || visited(gid)) { leg = null; return; }
    leg = { gid, at: clock(), start: 0, target: 0, paused: 0, pauseAt: 0, routeM: NaN, straightM: NaN };
    try { leg.straightM = G.dist(G.me, g); } catch (e) { leg.straightM = NaN; }
    n.legs++;
    tick();
  }
  function cancel() { if (leg) n.cancel++; leg = null; }
  function tick() {
    if (!ED) return;
    const now = clock();
    try {
      if (fx && now - fx.t0 > BURST_MS) fx = null;
      if (pend && now - pend.at > TAKE_AFTER_MS) finishPend();
      const G = game();
      if (leg && (!G || !G.guide || G.guide.id !== leg.gid || visited(leg.gid))) cancel();   // 行き先が 変わった・ぜんぶ めぐった
      if (leg && !leg.start) {
        const P = W.nishioPixel, g = G.guide;
        let rt = null;
        try { rt = P && typeof P.cityRoute === 'function' ? P.cityRoute() : null; } catch (e) { rt = null; }
        if (rt && rt.gid === g.id && Array.isArray(rt.pts) && rt.pts.length) leg.routeM = routeMeters(rt.pts, G.me, g, G.dist);
        if (Number.isFinite(leg.routeM) || now - leg.at > ROUTE_WAIT_MS) {
          leg.target = targetSec(leg.routeM, leg.straightM);
          if (!leg.target) leg = null; else leg.start = now;
        }
      }
      if (leg && leg.start) {
        const cov = covered();
        if (cov && !leg.pauseAt) leg.pauseAt = now;
        else if (!cov && leg.pauseAt) { leg.paused += now - leg.pauseAt; leg.pauseAt = 0; }
        if (leftMs(now) <= 0) { n.late++; leg = null; }   // おくれた：札が 消える だけ
      }
      if (showGold && now - showGold < GOLD_MS) setChip(goldText(count(gold)), 'gold');
      else {
        showGold = 0;
        const left = leg && leg.start ? leftMs(now) : NaN;
        setChip(leg && leg.start && !covered() ? chipText(left) : '', left <= 5000 ? 'low' : '');
      }
    } catch (e) { /* 札が 出ない だけ */ }
  }
  function markCard(file) { if (typeof file === 'string' && file && !BAD_KEY(file) && !gold.cards[file]) { gold.cards[file] = 1; return true; } return false; }
  function cardsApi() { try { const g = W.nishioGotouchiCards; return g && g.cityCards ? g.cityCards : null; } catch (e) { return null; } }
  // 金で 着いた しばらく あと：取った カードが 無ければ、その 名所の カードに しるし
  function finishPend() {
    const p = pend; pend = null;
    if (!p || p.any) return;
    try {
      const A = cardsApi();
      const f = A ? faceCard(A.list(), A.got(), p.spot.name) : '';
      if (markCard(f)) save();
    } catch (e) { /* しるし が 付かない だけ */ }
  }
  function goldAt(spot) {
    const now = clock(), G = game();
    gold.spots[spot.id] = day();
    lastGold = spot.id;
    n.gold++;
    showGold = now;
    fx = { lat: spot.lat, lng: spot.lng, t0: now, calm: calmNow() };
    pend = { sid: spot.id, spot, at: now, any: false };
    for (const f of takenNear(recent, now, spot, G && G.dist)) if (markCard(f) || gold.cards[f]) pend.any = true;
    save();
    try { const S = W.nsgCitySound; if (S && typeof S.gold === 'function' && S.gold()) n.chime++; } catch (e) { /* 音が 無い だけ */ }
  }
  // 着いた（checkinSpot が true を 返した あと）。inTime：着く 前に 見た 残りの 時間が あった
  function arrived(id, was, inTime) {
    const G = game();
    if (!G || was) return;
    const spot = (Array.isArray(G.spots) ? G.spots : []).find(s => s && s.id === id);
    if (inTime && spot) goldAt(spot);
    leg = null;
    const g = G.guide;
    if (g && !visited(g.id)) begin(g.id);   // 2か所め から：着いた あとの つぎの 行き先 だけ に 札を 出す
    tick();
  }
  // カードを 取った（nsgCityCards.took の 前）。gift・歩いた ごほうびは 数えない
  function took(hits, o) {
    try {
      if (o && (o.gift || o.walking)) return;
      const G = game(), now = clock(), me = G && G.me ? { lat: G.me.lat, lng: G.me.lng } : null;
      recent = recent.filter(r => now - r.t < TAKE_BEFORE_MS + TAKE_AFTER_MS);
      for (const c of Array.isArray(hits) ? hits : []) if (c && typeof c.file === 'string') recent.push({ file: c.file, t: now, me });
      if (pend && now - pend.at <= TAKE_AFTER_MS) {
        let any = false;
        for (const f of takenNear(recent, pend.at, pend.spot, G && G.dist)) if (markCard(f)) any = true;
        if (any) { pend.any = true; save(); }
      }
    } catch (e) { /* 金に ならない だけ */ }
  }
  // 金の 輪を 描く（カードの 印の こま から。r：地図の 四角・kx,ky：絵の 細かさ・T：1マスの 幅）。描いた 輪の 数を 返す
  function paint(ctx, P, r, kx, ky, T) {
    const f = fx;
    if (!f || !ctx || !P || !r || !(T > 2)) return 0;
    const now = clock(), p = (now - f.t0) / BURST_MS;
    if (!(p >= 0) || p >= 1) return 0;
    let k = 0, saved = false;
    try {
      const q = P.toTile(f.lat, f.lng);
      if (!q) return 0;
      const c = P.tileToClient(q.x - 0.5, q.y - 0.5), cx = (c.x - r.left) * kx, cy = (c.y - r.top) * ky;
      if (!Number.isFinite(cx) || !Number.isFinite(cy)) return 0;
      if (typeof ctx.save === 'function') { ctx.save(); saved = true; }
      const R = Math.max(14, Math.min(40, T * 1.6)) * kx, u = Math.max(1, kx);
      for (let i = 0; i < 2; i++) {
        const g = burst(p, i, f.calm);
        if (!(g.a > 0.02)) continue;
        ctx.globalAlpha = g.a;
        ctx.beginPath(); ctx.arc(cx, cy, R * g.r, 0, Math.PI * 2);
        ctx.lineWidth = 5 * u; ctx.strokeStyle = GOLD_DEEP; ctx.stroke();
        ctx.lineWidth = 3 * u; ctx.strokeStyle = GOLD_INK; ctx.stroke();
        k++;
      }
      // 光：8本の 短い 線（動きを へらす 設定 では 動かさず こさ だけ）
      const g0 = burst(p, 0, f.calm);
      if (g0.a > 0.02) {
        ctx.globalAlpha = g0.a; ctx.strokeStyle = GOLD_INK; ctx.lineWidth = 2.5 * u; ctx.lineCap = 'round';
        const a0 = f.calm ? 1.15 : 1.15 + 0.55 * g0.r, a1 = f.calm ? 1.45 : 1.45 + 0.75 * g0.r;
        ctx.beginPath();
        for (let j = 0; j < 8; j++) { const t = j * Math.PI / 4 + Math.PI / 8, dx = Math.cos(t), dy = Math.sin(t); ctx.moveTo(cx + dx * R * a0 * 0.62, cy + dy * R * a0 * 0.62); ctx.lineTo(cx + dx * R * a1 * 0.62, cy + dy * R * a1 * 0.62); }
        ctx.stroke(); k++;
      }
    } catch (e) { /* 輪が 出ない だけ */ }
    finally { if (saved) { try { ctx.restore(); } catch (e) { /* noop */ } } else { try { ctx.globalAlpha = 1; } catch (e) { /* noop */ } } }
    return k;
  }
  /* ----- アルバム：金の カードの ふち と「🥇 金 3」 ----- */
  let dex = null, painting = false;
  function decorate() {
    if (painting || !dex || dex.hidden) return;
    painting = true;
    try {
      for (const cell of dex.querySelectorAll('.gd-cell')) {
        const f = cell.dataset ? cell.dataset.file : '';
        const on = !!(f && gold.cards[f] && (cardsApi() ? cardsApi().got().includes(f) : true));   // 持って いる カード だけ 金（まだの カードは ふつう）
        if (cell.classList.contains('dash-gold') !== on) cell.classList.toggle('dash-gold', on);
      }
      const A = cardsApi(), v = A ? A.view() : null, det = dex.querySelector('.gd-detail');
      if (det) { const on = !!(v && v.file && gold.cards[v.file] && A.got().includes(v.file)); if (det.classList.contains('dash-gold') !== on) det.classList.toggle('dash-gold', on); }
      const N = count(gold), head = dex.querySelector('header h2, header, h2');
      let badge = dex.querySelector('.dash-count');
      if (N > 0 && head) {
        if (!badge) { badge = doc.createElement('span'); badge.className = 'dash-count'; }
        const t = goldText(N);
        if (badge.textContent !== t) badge.textContent = t;
        if (badge.parentNode !== head) head.appendChild(badge);
      } else if (badge && badge.parentNode) badge.parentNode.removeChild(badge);
    } catch (e) { /* 金の ふちが 出ない だけ */ }
    painting = false;
  }
  function watchDex() {
    if (typeof MutationObserver !== 'function' || !doc.body) return;
    const hook = () => {
      if (dex) return true;
      const el = doc.getElementById('gcDex');
      if (!el) return false;
      dex = el;
      const mo = new MutationObserver(() => { if (!painting) { decorate(); mo.takeRecords(); } });
      mo.observe(dex, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
      decorate();
      return true;
    };
    if (hook()) return;
    const bo = new MutationObserver(() => { if (hook()) bo.disconnect(); });
    bo.observe(doc.body, { childList: true });
  }
  // ほかの 部品に つなぐ（もとの 動き・返す 値は そのまま。こちらが こけても もとの 結果は 変わらない）。何回 呼んでも よい
  function wrap() {
    if (!ED) return false;
    try {
      const G = game();
      if (!wrapped.game && G && typeof G.checkinSpot === 'function') {
        const o1 = G.checkinSpot;
        G.checkinSpot = function (id) {
          let was = false, inTime = false;
          try { was = visited(id); const now = clock(); inTime = !was && !!leg && leg.gid === id && !!leg.start && leftMs(now) > 0; } catch (e) { inTime = false; }
          const res = o1.apply(this, arguments);
          if (res === true) { try { arrived(id, was, inTime); } catch (e) { /* 挑戦が 無い だけ */ } }
          return res;
        };
        if (typeof G.checkinDetour === 'function') {
          const o2 = G.checkinDetour;
          G.checkinDetour = function () { const res = o2.apply(this, arguments); try { tick(); } catch (e) { /* noop */ } return res; };   // 寄り道で ぜんぶ めぐった：札を 消す
        }
        wrapped.game = true;
      }
    } catch (e) { /* 挑戦が 無い だけ */ }
    try {
      const C = W.nsgCityCards;
      if (!wrapped.cards && C && typeof C.took === 'function' && typeof C.draw === 'function') {
        const t0 = C.took, d0 = C.draw;
        C.took = function (hits, pop, o) { try { took(hits, o); } catch (e) { /* noop */ } return t0.apply(this, arguments); };
        C.draw = function (ctx, P, r, kx, ky, T) { const res = d0.apply(this, arguments); try { paint(ctx, P, r, kx, ky, T); } catch (e) { /* 輪が 出ない だけ */ } return res; };
        wrapped.cards = true;
      }
    } catch (e) { /* カードの 足しが 無い だけ */ }
    return wrapped.game && wrapped.cards;
  }
  // 遊びの A/B（nishio-go/ab.js の dash。2026-12-16 docs/uiux-video-1216.md）：on＝いま の とおり／ off＝この 挑戦は 何も しない（札・金・音・カードの しるし なし）。
  // ab.js が 無い・読めない ときは on（いま と 同じ）。はじめに 1回 だけ 読む
  let OFF = false;
  try { OFF = !!(ED && W.nsgAB && typeof W.nsgAB.arm === 'function' && W.nsgAB.arm('dash') === 'off'); } catch (e) { OFF = false; }
  function start() {
    if (!ED || !doc || OFF) return;
    load();
    try { const st = doc.createElement('style'); st.textContent = CSS; (doc.head || doc.documentElement).appendChild(st); } catch (e) { /* 見た目 だけ */ }
    wrap();
    try {
      if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', () => { wrap(); watchDex(); });
      else watchDex();
      if (W.addEventListener) W.addEventListener('load', () => { wrap(); });
      if (typeof W.setInterval === 'function') W.setInterval(() => { if (!wrapped.game || !wrapped.cards) wrap(); tick(); }, TICK_MS);
      doc.addEventListener('visibilitychange', () => { try { tick(); } catch (e) { /* noop */ } });
      // 下の 案内の 高さが 変わった（しぼりの ボタンが 出た・文が 2行に なった）・回した：つぎの 見回りを 待たずに 置き直す（札が 案内に かからない ように）
      if (W.addEventListener) W.addEventListener('resize', () => { try { tick(); } catch (e) { /* noop */ } });
      const sh = doc.getElementById && doc.getElementById('sheet');
      if (sh && typeof W.ResizeObserver === 'function') new W.ResizeObserver(() => { try { tick(); } catch (e) { /* noop */ } }).observe(sh);
      if (W.addEventListener) W.addEventListener('storage', e => { try { if (e && e.key === key(ED)) { load(); decorate(); } } catch (err) { /* noop */ } });
    } catch (e) { /* 挑戦が 無い だけ */ }
  }
  start();
  return { VER, CITIES, SPEED_MPS, LEAD_S, MIN_S, MAX_S, STRAIGHT_K, ROUTE_WAIT_MS, GOLD_MS, BURST_MS, TAKE_BEFORE_MS, TAKE_AFTER_MS, TAKE_NEAR_M, key,
    targetSec, routeMeters, chipText, goldText, parse, merge, takenNear, faceCard, burst, chipSpot,
    wrap, tick, paint, decorate, arrived,
    isGold: f => !!(typeof f === 'string' && gold.cards[f]),
    state: () => { const now = clock(); return { ed: ED, off: OFF, kept, goldN: count(gold), cards: Object.keys(gold.cards).length, lastGold, burst: !!fx && now - fx.t0 < BURST_MS, wrapped: Object.assign({}, wrapped), n: Object.assign({}, n), chip: chip && !chip.hidden ? { text: chip.textContent, at: chipAt } : null,
      leg: leg ? { gid: leg.gid, target: leg.target, routeM: Number.isFinite(leg.routeM) ? Math.round(leg.routeM) : null, straightM: Number.isFinite(leg.straightM) ? Math.round(leg.straightM) : null, left: leg.start ? Math.round(leftMs(now)) : null, paused: !!leg.pauseAt } : null }; } };
})();
