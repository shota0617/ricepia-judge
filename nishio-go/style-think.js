// A/B style の rich（B組）だけ の「考える ミニゲーム」と「取った カード を 大きく」（2026-12-17 運営者「リッチなゲーム」「リッチなカード」。docs/city-style.md）。
// 4つの さんぽGO（西尾・岡崎・安城・碧南）。nishio-go/ab-style.js の 組が rich の とき だけ 動く（simple・組 なし では 何も しない：DOM も 作らない・送らない）。
//
// ・考える ミニゲーム：名所に 着いて（はじめて の 1か所め から）THINK_DELAY_MS 後、地図の すみ に 小さな 札。2つを かわりばんこ：
//     1) ふたつ から えらぶ：「まっすぐ だと どっちが 近い？」＋ 名所の 名前 2つ。1回 押して 答える。
//     2) ならべる：「近い 順に 3つ タップ」＋ 名所の 名前 3つ。近い ほう から 順に 押す。
//   問いは ゲームの 名所の 座標 と 名前（nishioGo.spots・nishioGo.me・nishioGo.dist）から 計算 する だけ（まめ知識 は 足さない：出典 が 無い ため）。
//   まだ めぐって いない 名所 から、近い 方 の 8〜10か所 を 見て、距離の 差 が はっきり ある 組 だけ を 出す（近い ほう が 遠い ほう の 1/1.5 以下・ならべる は 1つ ごと に 1/1.3 以下）。
//   答えた：○（まちの 版 は city-sound の 短い 金の 音。🔇 では 鳴らない）／✗（正しい 答え を 字で 出す）。1.6秒 で 消える。ならべる で ぜんぶ 正しい と 🧠 の 数 が 1 ふえる。
//   答えない まま つぎの 名所に 着いた：think_skip で 消える。答えなくても 何も 止まらない（札は 地図の すみ・ボタン の ほか は さわれない・指の 動き と 歩き は そのまま）。
//   出さない 間：はじめの THINK_MIN_MS（10秒）・1か所め に 着く まで・窓（あそびかた・名所の 説明・アルバム など）が 開いて いる 間・画面が かくれて いる 間・
//   どの すみ も 手本の 指・傾きの ボタン・時間の 札・おかえり の 帯・知らせ・カードの 札・お米 に かかる とき。
//   西尾：始まりの 画面・着いた ときの カード に ならない よう に、窓 では なく 札 だけ（着いて すぐ では なく 3秒 後・地図の すみ・押さなくても よい）。
// ・取った カード（#gcGet）：大きく（1.18倍）・はずむ 動き（CSS。動きを へらす 設定 では 大きさ だけ・動き なし・同じ 長さ）・まちの 版 は 短い 金の 音。
// ・保存：西尾 nsg_think・まちの 版 <版>-go:nsg_think（{ v:1, ok, ng, order }）。保存が 無い・こわれて いる・古い ときも 止まらない（開いて いる 間 だけ 数える）。
// ・送る：think_show・think_ok・think_ng・think_skip（ab-style.js の count。名前・座標・答え の 中身 は 送らない）。
// ・字は textContent（名所の 名前 を HTML に しない）。
window.nsgStyleThink = (() => {
  'use strict';
  const VER = 1;
  const EDS = ['nishio', 'okazaki', 'anjo', 'hekinan'];
  const THINK_DELAY_MS = 3000;   // 着いて から 札を 出す まで（着いた 知らせ を 先に 読める よう に）
  const THINK_MIN_MS = 10000;    // ページを 開いて から この 間 は 出さない（はじめの 1分 の 数 を わるく しない）
  const SHOW_RESULT_MS = 1600;   // ○✗ を 見せる 長さ（動きを へらす 設定 でも 同じ）
  const NEAR_N = 8, ORDER_N = 10, PAIR_K = 1.5, ORDER_K = 1.3, MIN_M = 40, MAX_M = 5000;
  const NAME_MAX = 12;
  const TICK_MS = 300;
  const key = ed => (ed === 'nishio' ? 'nsg_think' : ed + '-go:nsg_think');

  /* ===== 計算 だけ（画面なしで 動く）===== */
  // まだ めぐって いない 名所 を 近い 順に（座標 が ある・近すぎ・遠すぎ を のぞく）。[{ id, name, d }]
  function nearList(me, spots, visits, dist, max) {
    const out = [];
    if (!me || !Number.isFinite(me.lat) || !Number.isFinite(me.lng) || typeof dist !== 'function') return out;
    for (const s of Array.isArray(spots) ? spots : []) {
      if (!s || typeof s.id !== 'string' || typeof s.name !== 'string' || !s.name || !Number.isFinite(s.lat) || !Number.isFinite(s.lng)) continue;
      if (visits && Object.prototype.hasOwnProperty.call(visits, s.id) && visits[s.id]) continue;
      let d = NaN;
      try { d = dist(me, s); } catch (e) { d = NaN; }
      if (!Number.isFinite(d) || d < MIN_M || d > MAX_M) continue;
      out.push({ id: s.id, name: s.name, d });
    }
    out.sort((a, b) => a.d - b.d);
    return out.slice(0, max);
  }
  function shuffle(a, rnd) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
  // ふたつ から えらぶ：{ kind:'pair', ids:[2つ・ならびは くじ], answer: 近い ほう の id } か null
  function makePair(list, rnd) {
    const c = [];
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) if (list[j].d >= list[i].d * PAIR_K) c.push([list[i], list[j]]);
    if (!c.length) return null;
    const [a, b] = c[Math.min(c.length - 1, Math.floor(rnd() * c.length))];
    return { kind: 'pair', ids: shuffle([a.id, b.id], rnd), answer: a.id, names: { [a.id]: a.name, [b.id]: b.name } };
  }
  // ならべる：{ kind:'order', ids:[3つ・ならびは くじ], answer:[近い → 遠い] } か null
  function makeOrder(list, rnd) {
    const c = [];
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      if (!(list[j].d >= list[i].d * ORDER_K)) continue;
      for (let k = j + 1; k < list.length; k++) if (list[k].d >= list[j].d * ORDER_K) c.push([list[i], list[j], list[k]]);
    }
    if (!c.length) return null;
    const t = c[Math.min(c.length - 1, Math.floor(rnd() * c.length))];
    let ids = shuffle(t.map(x => x.id), rnd);
    if (ids.every((id, i) => id === t[i].id)) ids = [ids[1], ids[2], ids[0]];   // はじめから 正しい ならび には しない
    const names = {};
    for (const x of t) names[x.id] = x.name;
    return { kind: 'order', ids, answer: t.map(x => x.id), names };
  }
  // 1つ 押した：pair → 'ok'|'ng'。order → picked（押した 順）に 足して 'next'|'ok'|'ng'
  function judge(q, picked, id) {
    if (!q) return 'ng';
    if (q.kind === 'pair') return id === q.answer ? 'ok' : 'ng';
    const i = picked.length;
    if (q.answer[i] !== id) return 'ng';
    return i + 1 >= q.answer.length ? 'ok' : 'next';
  }
  function shortName(s) { const t = String(s || ''); return t.length > NAME_MAX ? t.slice(0, NAME_MAX - 1) + '…' : t; }
  function parse(text) {
    let o = null;
    try { o = typeof text === 'string' ? JSON.parse(text || 'null') : text; } catch (e) { o = null; }
    const num = v => (Number.isFinite(v) && v >= 0 ? Math.min(1e6, Math.floor(v)) : 0);
    if (!o || typeof o !== 'object' || o.v !== VER) return { ok: 0, ng: 0, order: 0 };
    return { ok: num(o.ok), ng: num(o.ng), order: num(o.order) };
  }
  // 札の 置き場：地図の 四角（map）の 4すみ から、よける 四角 に かからない 1つ目（city-dash.js の chipSpot と 同じ 決め方。順：上 右・上 左・下 右・下 左）
  // prefer：いま 置いて いる すみ（あいて いれば 動かさない。ぴょんぴょん 動かない ように）
  // 四角 a が rects の どれか に かかる か（ふち が 触れる だけ は かからない）
  function clash(a, rects) {
    if (!a) return true;
    return (Array.isArray(rects) ? rects : []).some(q => q && a.left < q.right && q.left < a.right && a.top < q.bottom && q.top < a.bottom);
  }
  function spotFor(map, w, h, avoid, pad, prefer) {
    if (!map || !(map.right - map.left >= w + 2 * pad) || !(map.bottom - map.top >= h + 2 * pad)) return null;
    const c = [
      { x: map.right - pad - w, y: map.top + pad, at: 'tr' }, { x: map.left + pad, y: map.top + pad, at: 'tl' },
      { x: map.right - pad - w, y: map.bottom - pad - h, at: 'br' }, { x: map.left + pad, y: map.bottom - pad - h, at: 'bl' },
    ];
    const hit = (p, q) => !(p.x + w <= q.left || p.x >= q.right || p.y + h <= q.top || p.y >= q.bottom);
    if (prefer) c.sort((a, b) => (b.at === prefer) - (a.at === prefer));
    for (const p of c) if (!(Array.isArray(avoid) ? avoid : []).some(q => q && hit(p, q))) return p;
    return null;
  }

  /* ===== 画面（rich の とき だけ）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const S = W && W.nsgStyle;
  let ED = '';
  try { ED = W && W.nsgAB && typeof W.nsgAB.edNow === 'function' ? W.nsgAB.edNow() : ''; } catch (e) { ED = ''; }
  if (!EDS.includes(ED)) ED = '';
  const ON = !!(ED && doc && S && S.rich);
  const st = { moved: false, base: null, arrivals: 0, due: 0, q: null, picked: [], shown: false, showAt: 0, result: '', resultAt: 0, kinds: 0, mem: parse(null), kept: false, el: null, at: '', n: { show: 0, ok: 0, ng: 0, skip: 0, none: 0 } };
  const clock = () => { try { return W.performance.now(); } catch (e) { return Date.now(); } };
  const rnd = () => { try { const a = new Uint32Array(1); W.crypto.getRandomValues(a); return a[0] / 4294967296; } catch (e) { return Math.random(); } };
  const game = () => (W && W.nishioGo) || null;
  function store() { try { return W.localStorage || null; } catch (e) { return null; } }
  function load() { try { const s = store(); if (s) { st.mem = parse(s.getItem(key(ED))); st.kept = true; } } catch (e) { st.kept = false; } }
  function save() { try { const s = store(); if (s) s.setItem(key(ED), JSON.stringify({ v: VER, ok: st.mem.ok, ng: st.mem.ng, order: st.mem.order })); } catch (e) { /* 開いて いる 間 だけ */ } }
  function visitsN() { try { const v = game().state.visits; return v && typeof v === 'object' ? Object.keys(v).filter(k => v[k]).length : null; } catch (e) { return null; } }
  function covered() {
    try {
      if (!doc || doc.hidden) return true;
      const load = doc.getElementById('nsgLoad');
      if (load && !load.hidden) return true;
      return !!doc.querySelector('#pxInfo:not([hidden]), #howto:not([hidden]), #gcDex:not([hidden]), .panel:not([hidden]), [role="dialog"]:not([hidden]):not(#a2hs), #walkClear, #gcXl.on');
    } catch (e) { return false; }
  }
  function mapRect() {
    try {
      const cv = doc.getElementById('pxCanvas'), sh = doc.getElementById('sheet'), hd = doc.querySelector('header.bar');
      if (!cv) return null;
      const r = cv.getBoundingClientRect(), vw = W.innerWidth || r.right, vh = W.innerHeight || r.bottom;
      let top = Math.max(r.top, 0);
      if (hd) { const h = hd.getBoundingClientRect(); if (h.height > 0 && h.bottom > top && h.bottom < vh / 2) top = h.bottom; }
      let bottom = Math.min(r.bottom, vh);
      if (sh) { const s = sh.getBoundingClientRect(); if (s.height > 0 && s.top < bottom && s.top > top) bottom = s.top; }
      return { left: Math.max(0, r.left), right: Math.min(vw, r.right), top, bottom };
    } catch (e) { return null; }
  }
  // よける もの：手本・傾き・知らせ・カードの 札・時間の 札・おかえり・上の ボタン・お米（と その まわり）・ゴール へ の 大きな 矢印
  function avoidRects() {
    const out = [];
    const sels = ['#tapDemo', '#tiltHint', '#pxTilt', '#toast.show', '.toast.show', '#gcGet.on', '#gcEarned', '#gcSpot', '#howtoOpen', '.city-chips', '#pxMsg', '#dashChip', '#nsgBack', '#reactBar', '.px-zoom', '.px-pad', '#tiltBtn', '.tilt-btn'];
    for (const sel of sels) {
      try {
        for (const el of doc.querySelectorAll(sel)) {
          if (!el || el.hidden || el === st.el) continue;
          const r = el.getBoundingClientRect();
          if (!r || !(r.width > 0) || !(r.height > 0)) continue;
          const m = sel === '#tapDemo' ? 48 : 6;
          out.push({ left: r.left - m, top: r.top - m, right: r.right + m, bottom: r.bottom + m });
        }
      } catch (e) { /* その もの は 見ない */ }
    }
    try {
      const P = W.nishioPixel, R = P && P.roll;
      if (R && R.x != null && typeof P.tileToClient === 'function') { const c = P.tileToClient(R.x - 0.5, R.y - 0.5); if (Number.isFinite(c.x)) out.push({ left: c.x - 44, top: c.y - 44, right: c.x + 44, bottom: c.y + 44 }); }
    } catch (e) { /* お米 は 見ない */ }
    try {   // ゴール へ の 大きな 矢印（地図の 絵 の 中。キャンバス の 点 → 画面 の 点）
      const P = W.nishioPixel, a = P && P.goalArrowRect, cv = doc.getElementById('pxCanvas');
      if (a && cv && a.length === 4 && a.every(Number.isFinite)) {
        const r = cv.getBoundingClientRect(), k = cv.width && r.width ? cv.width / r.width : 1;
        out.push({ left: r.left + a[0] / k - 6, top: r.top + a[1] / k - 6, right: r.left + a[2] / k + 6, bottom: r.top + a[3] / k + 6 });
      }
    } catch (e) { /* 矢印 は 見ない */ }
    return out;
  }
  function cardTitles() {   // 地図の 上の カードの 題の 所・「なぞ」の 札
    const nz = doc.getElementById('nazoFab'), n = nz && !nz.hidden ? [nz.getBoundingClientRect()] : [];
    try { return n.concat(W.nishioGotouchiCards.tapBoxes().map(m => ({ left: m.box[0], top: m.box[1], right: m.box[2], bottom: m.box[1] + (m.box[3] - m.box[1]) * 0.2 }))); } catch (e) { return n; }
  }
  function ask() {
    const G = game();
    if (!G) return null;
    let list;
    try { list = nearList(G.me, G.spots, G.state && G.state.visits, G.dist, ORDER_N); } catch (e) { return null; }
    const wantOrder = st.kinds % 2 === 1;   // 1つめ は ふたつ から えらぶ、つぎ は ならべる（かわりばんこ）
    const q = wantOrder ? makeOrder(list, rnd) || makePair(list.slice(0, NEAR_N), rnd) : makePair(list.slice(0, NEAR_N), rnd) || makeOrder(list, rnd);
    return q;
  }
  function build() {
    if (st.el || !doc.body) return st.el;
    const el = doc.createElement('div');
    el.id = 'nsgThink';
    el.className = 'nsg-think';
    el.hidden = true;
    el.setAttribute('role', 'group');
    const t = doc.createElement('div'); t.className = 'nt-q';
    const b = doc.createElement('div'); b.className = 'nt-btns';
    const r = doc.createElement('div'); r.className = 'nt-res'; r.setAttribute('aria-live', 'polite');
    el.appendChild(t); el.appendChild(b); el.appendChild(r);
    doc.body.appendChild(el);
    st.el = el;
    return el;
  }
  function paintQ() {
    const el = build(), q = st.q;
    if (!el || !q) return;
    const t = el.children[0], b = el.children[1], r = el.children[2];
    t.textContent = q.kind === 'pair' ? 'まっすぐ だと どっちが 近い？' : '近い 順に 3つ タップ';
    el.setAttribute('aria-label', t.textContent);
    for (const c of Array.from(b.children)) b.removeChild(c);
    r.textContent = '';
    el.classList.remove('ok', 'ng');
    el.classList.toggle('order', q.kind === 'order');
    for (const id of q.ids) {
      const bt = doc.createElement('button');
      bt.type = 'button';
      bt.className = 'nt-b';
      bt.dataset.id = id;
      const num = doc.createElement('span'); num.className = 'nt-n';
      const nm = doc.createElement('span'); nm.className = 'nt-name'; nm.textContent = shortName(q.names[id]);
      bt.appendChild(num); bt.appendChild(nm);
      bt.addEventListener('click', () => pick(id, bt));
      b.appendChild(bt);
    }
  }
  function done(res) {
    st.result = res; st.resultAt = clock();
    const q = st.q, el = st.el;
    if (res === 'ok') {
      st.mem.ok++; if (q.kind === 'order') st.mem.order++;
      st.n.ok++; S.count('think_ok');
      try { const C = W.nsgCitySound; if (C && typeof C.gold === 'function') C.gold(); } catch (e) { /* 音 なし */ }
    } else { st.mem.ng++; st.n.ng++; S.count('think_ng'); }
    save();
    if (!el) return;
    el.classList.add(res);
    for (const bt of el.querySelectorAll('button')) bt.disabled = true;
    const right = q.kind === 'pair' ? shortName(q.names[q.answer]) : q.answer.map(id => shortName(q.names[id])).join(' → ');
    el.children[2].textContent = res === 'ok' ? (q.kind === 'order' ? '○ せいかい！ 🧠 ' + st.mem.order : '○ せいかい！') : '✗ こたえ：' + right;
    if (res !== 'ok') for (const bt of el.querySelectorAll('button')) { const i = q.kind === 'pair' ? (bt.dataset.id === q.answer ? 0 : -1) : q.answer.indexOf(bt.dataset.id); if (i >= 0) { bt.classList.add('right'); bt.children[0].textContent = q.kind === 'pair' ? '○' : String(i + 1); } }
  }
  function pick(id, bt) {
    if (!st.q || st.result) return;
    const r = judge(st.q, st.picked, id);
    if (r === 'next') { st.picked.push(id); bt.disabled = true; bt.classList.add('picked'); bt.children[0].textContent = String(st.picked.length); return; }
    if (r === 'ok' && st.q.kind === 'order') { st.picked.push(id); bt.classList.add('picked'); bt.children[0].textContent = String(st.picked.length); }
    done(r);
  }
  // ぜったい に かからない もの：手本の 指・時間の 札・おかえり の 帯・上 の 棒・下 の 札（1こま も かからない。かかる こま は 見えなく する）
  const NEVER = ['#tapDemo', '#dashChip', '#nsgBack', 'header.bar', '#sheet', '#gcGet.on'];   // #gcGet.on：カードを 取った 知らせ
  function neverRects() {
    const out = [];
    for (const sel of NEVER) {
      try {
        for (const el of doc.querySelectorAll(sel)) {
          if (!el || el.hidden || el === st.el) continue;
          const r = el.getBoundingClientRect();
          if (r && r.width > 0 && r.height > 0) out.push(r);
        }
      } catch (e) { /* その もの は 見ない */ }
    }
    return out;
  }
  // 札 が いま の 場所 で かかる なら 見えなく（visibility:hidden）、かからない なら 見せる。同じ こま の 中（絵 を かく 前）で よぶ
  function guard() {
    const el = st.el;
    if (!el || el.hidden) return false;
    let bad = true;
    try { bad = clash(el.getBoundingClientRect(), neverRects()); } catch (e) { bad = true; }
    const v = bad ? 'hidden' : '';
    if (el.style.visibility !== v) el.style.visibility = v;
    return !bad;
  }
  // ほか の もの が 出た・動いた ら（hidden・class・style・中身 が 変わった ら）、絵 を かく 前 に guard（MutationObserver は その こま の 中 で 来る）
  let mo = null;
  function watchDom(on) {
    try {
      if (!on) { if (mo) { mo.disconnect(); mo = null; } return; }
      if (mo || typeof MutationObserver !== 'function') return;
      mo = new MutationObserver(recs => { for (const r of recs) { if (st.el && st.el.contains(r.target)) continue; guard(); return; } });
      mo.observe(doc.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['hidden', 'class', 'style'] });
    } catch (e) { mo = null; }
  }
  function hide() { st.q = null; st.picked = []; st.result = ''; st.shown = false; if (st.el) { st.el.hidden = true; st.el.style.visibility = 'hidden'; } st.at = ''; watchDom(false); }
  function place() {
    const el = st.el;
    if (!el) return false;
    el.style.visibility = 'hidden';   // 置き場 が 決まる まで 見せない（出た しゅんかん に かからない）
    el.hidden = false;
    const map = mapRect();
    const maxW = map ? Math.max(120, Math.min(260, map.right - map.left - 16)) : 240;
    el.style.maxWidth = maxW + 'px';
    const w = el.offsetWidth || 200, h = el.offsetHeight || 80;
    const yoke = avoidRects(), nz = doc.getElementById('nazoFab'), nb = map && nz && !nz.hidden ? nz.getBoundingClientRect().bottom : 0, shita = nb > 0 ? { left: map.left, right: map.right, top: Math.max(map.top, nb - 4), bottom: map.bottom } : null;   // せまい 画面：「なぞ」の 札の 下
    const p = spotFor(map, w, h, yoke.concat(cardTitles()), 8, st.at) || (shita && (spotFor(shita, w, h, yoke.concat(cardTitles()), 8, st.at) || spotFor(shita, w, h, yoke, 8, st.at))) || spotFor(map, w, h, yoke, 8, st.at);   // カードの 題も よける。どこも だめなら 題の 上でも 出す
    if (!p) { el.hidden = true; st.at = ''; watchDom(false); return false; }
    el.style.transform = 'translate(' + Math.round(p.x) + 'px,' + Math.round(p.y) + 'px)';
    st.at = p.at;
    watchDom(true);
    guard();
    return true;
  }
  // 札が 出て いる 間 は こま ごと に 置き場 を 見なおす（あとから 出た 手本の 指・時間の 札・知らせ に すぐ よける。300ms の 見回り を 待たない）
  let raf = false;
  function follow() {
    raf = false;
    try {
      if (!st.el || st.el.hidden || !(st.q || st.result)) return;
      if (covered()) { st.el.hidden = true; return; }
      place();
    } catch (e) { /* noop */ }
    watchFrame();
  }
  function watchFrame() { if (!raf && st.el && !st.el.hidden && typeof W.requestAnimationFrame === 'function') { raf = true; W.requestAnimationFrame(follow); } }
  function tick() {
    if (!ON) return;
    const now = clock();
    try {
      const v = visitsN();
      if (v !== null) {
        if (st.base === null || !st.moved) st.base = v;   // さわる 前 に ふえた 数（保存 から 読んだ 記録）は 着いた こと に しない
        else if (v > st.base) {   // 名所に 着いた
          st.base = v; st.arrivals++;
          if (st.q && !st.result) { st.n.skip++; S.count('think_skip'); }
          hide();
          st.due = now + THINK_DELAY_MS;
        }
      }
      if (st.result) { if (now - st.resultAt >= SHOW_RESULT_MS) hide(); else if (!covered()) place(); else if (st.el) st.el.hidden = true; return; }
      if (st.q) { if (covered()) { st.el.hidden = true; } else { place(); watchFrame(); } return; }
      if (st.due && now >= st.due && now >= THINK_MIN_MS && !covered()) {
        const q = ask();
        if (!q) { st.due = 0; st.n.none++; return; }
        st.q = q; st.picked = []; st.result = '';
        paintQ();
        if (place()) { st.due = 0; st.kinds++; st.shown = true; st.showAt = now; st.n.show++; S.count('think_show'); watchFrame(); }
        else { st.q = null; }   // どの すみ も かかる：つぎの 見回り で もう一度（問い は その とき 作り直す）
      }
    } catch (e) { /* 札が 出ない だけ */ }
  }
  // 取った カード（#gcGet）：rich の 音（まちの 版）。大きさ・動き は CSS（html.nsg-style-rich）
  let cardN = 0;
  function watchGet() {
    if (typeof MutationObserver !== 'function' || !doc.body) return;
    let get = null, was = false;
    const hook = () => {
      if (get) return true;
      get = doc.getElementById('gcGet');
      if (!get) return false;
      new MutationObserver(() => {
        const on = get.classList.contains('on');
        if (on && !was) { cardN++; try { const C = W.nsgCitySound; if (C && typeof C.gold === 'function') C.gold(); } catch (e) { /* 音 なし */ } }
        was = on;
      }).observe(get, { attributes: true, attributeFilter: ['class'] });
      return true;
    };
    if (hook()) return;
    const bo = new MutationObserver(() => { if (hook()) bo.disconnect(); });
    bo.observe(doc.body, { childList: true });
  }
  function start() {
    if (!ON) return;
    load();
    // 札の ボタン を 押しても、地図の 指の 動き（歩いて いる の を 止める など）に しない
    W.addEventListener('pointerdown', e => { try { if (st.el && e.target && st.el.contains(e.target)) e.stopPropagation(); } catch (er) { /* noop */ } }, true);
    const first = e => { if (e && e.isTrusted === false) return; st.moved = true; for (const t of ['pointerdown', 'keydown']) doc.removeEventListener(t, first, true); };
    for (const t of ['pointerdown', 'keydown']) doc.addEventListener(t, first, { capture: true, passive: true });
    W.setInterval(tick, TICK_MS);
    W.addEventListener('resize', () => { try { if (st.q) place(); } catch (e) { /* noop */ } });
    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', watchGet); else watchGet();
  }
  try { start(); } catch (e) { /* 何も 出ない だけ */ }
  return { VER, EDS, THINK_DELAY_MS, THINK_MIN_MS, SHOW_RESULT_MS, PAIR_K, ORDER_K, MIN_M, MAX_M, key, nearList, makePair, makeOrder, judge, shortName, parse, spotFor, clash, NEVER, tick,
    state: () => ({ on: ON, ed: ED, arrivals: st.arrivals, due: st.due, q: st.q ? { kind: st.q.kind, ids: st.q.ids.slice(), answer: Array.isArray(st.q.answer) ? st.q.answer.slice() : st.q.answer } : null, picked: st.picked.slice(), result: st.result, shown: !!(st.el && !st.el.hidden), at: st.at, mem: Object.assign({}, st.mem), kept: st.kept, n: Object.assign({}, st.n), cards: cardN }) };
})();
