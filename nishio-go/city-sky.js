// まちの 版（岡崎・安城・碧南）の「そらの ようす」（2026-12-13）。くわしくは docs/city-sky.md
// もう ある もの（エンジン nishio-go/pixel.js。ここでは さわらない・かさねない）：
//   夜の さんぽ（日本の 19〜5時は 地図を 暗く・18時台と 5時台は 半分）・朝の ひかり（5〜8時）・月 ごとの 田んぼ・桜と 紅葉の ころの 木・月 ごとの 小物
// ここで 足す もの：
// ・夕方の 色（日本の 15時半〜19時）：地図の 絵（canvas）に うすい だいだいを 1枚（いちばん こい 時で 0.10）。時計 だけ で 決める（天気・日の入りの 表は 使わない）。少しずつ 変わる
// ・季節の つぶ：花びら（3〜5月）・落ち葉（9〜11月）・雪（12〜2月）。夏は 出さない。多くて 18こ・5〜8px・四角を 重ねた 形。地図の 絵の 中 だけ（字・ボタンの 上には 出ない）。さわれない。
//   動きを へらす 設定では 1つも 出さない。エンジンが 絵を かく こま で だけ 動く（自分の タイマーは 無い。ページが かくれて いる 間は 止まる）。
//   出す 人：開く 前に めぐった 名所が ある 人・または この 回に はじめて 着いて から 見えて いる 遊びの 時間が 1分 たった 人（はじめての 人の 最初の 1分 には 出さない）。出る ときは 1.5秒 かけて うっすら から。夜（19〜5時）の 雪は うすく（0.55）
// ・月に 1回の 季節の あいさつ（知らせ #toast に 1行・字 だけ・音なし）：前に 1か所 以上 めぐった 人に だけ・見えて いる 遊びの 時間が 1分 たって から・窓や ほかの 知らせが 出て いない とき
//   覚える 所：<版>-go:sky（{ v, m }。端末の 中 だけ）。読めない・書けない ときは 出さない（何回も 出さない ため）
// 西尾・蒲郡・高浜・幸田 では 読みこまない（読みこまれても 何も しない）
window.nsgCitySky = (() => {
  'use strict';
  const VER = 1;
  const CITIES = ['okazaki', 'anjo', 'hekinan'];
  // 夕方の 色：[日本の 時刻, こさ（0〜1）] を 線で つなぐ。15時半から 17時に かけて 出て、18時まで そのまま、19時（エンジンの 夜が 始まる）までに 消える
  const EVENING = [[15.5, 0], [17, 1], [18, 1], [19, 0]];
  const WASH_RGB = '255,140,60', WASH_MAX = 0.10;
  // 月 ごとの つぶの 数（1月〜12月）。上限 CAP
  const COUNT = [18, 14, 8, 14, 4, 0, 0, 0, 3, 7, 12, 12];
  const CAP = 24;
  // つぶの 形（CSS の px・6〜8px。端末の px への 直しは 四角の はし ごとに 丸める ので、1.5倍・2.625倍の 画面でも 6〜8px の まま）：四角を 重ねて かく [色, よこ, たて, 幅, 高さ]。形は 2〜3通り。ひと目で 季節と 分かる ように、ふちと 中の 2色
  const PK = '#f9b4cb', PD = '#d9608c', PL = '#fff0f5';          // 花びら：もも色・こい もも色（ふち）・明るい 所
  const LE = '#6e3812';                                           // 落ち葉：こい 茶色の ふち と 軸
  const SE = 'rgba(112,138,180,.85)', SW = '#ffffff';             // 雪：うすい 青ねずみの ふち（うすい 地面でも 見える）と 白
  const leaf = c => [[LE, 1, 0, 5, 6], [LE, 0, 1, 7, 4], [c, 1, 1, 5, 4], [LE, 2, 3, 3, 1], [LE, 7, 2, 1, 2]];
  const VAR = {
    petal: [[[PD, 2, 0, 4, 6], [PD, 0, 2, 8, 2], [PD, 1, 1, 6, 4], [PK, 2, 1, 4, 4], [PK, 1, 2, 6, 2], [PL, 2, 2, 3, 1]], [[PD, 2, 0, 3, 6], [PD, 0, 2, 7, 2], [PD, 1, 1, 5, 4], [PK, 2, 1, 3, 4], [PK, 1, 2, 5, 2], [PL, 3, 2, 2, 1]]],
    leaf: [leaf('#e07a22'), leaf('#c2452a'), leaf('#d3a020')],
    snow: [[[SE, 2, 0, 4, 8], [SE, 0, 2, 8, 4], [SE, 1, 1, 6, 6], [SW, 2, 1, 4, 6], [SW, 1, 2, 6, 4]], [[SE, 1, 0, 4, 6], [SE, 0, 1, 6, 4], [SW, 1, 1, 4, 4]], [[SE, 2, 0, 3, 7], [SE, 0, 2, 7, 3], [SE, 1, 1, 5, 5], [SW, 2, 1, 3, 5], [SW, 1, 2, 5, 3]]],
  };
  const SPOTS_MIN = 1;          // 確かめ用の force({ spots }) で つぶを 出す 数
  const PLAY_AFTER = 60000;     // はじめての 人：この 回に はじめて 着いて から、見えて いる 遊びの 時間が これ だけ たって から つぶを 出す
  const FADE_MS = 1500;         // つぶが 出る とき・月が 変わった とき に うっすら から 出す 長さ
  const NIGHT_SNOW = 0.55;      // エンジンの 夜（日本の 19〜5時）の 雪の こさ（明かりの しるし より 目立たせない）
  const VIS_STEP = 250;         // 見えて いる 時間 として 1こまで 数える 長さの 上限（ms。かくれて いた 間は 数えない）
  const DT_MAX = 50;            // 1こまで 進める 長さの 上限（ms）。かくれて いた あと・おそい こま で とばない
  const SKY_MS = 1000;          // 時刻・月の 見直しの 間隔
  const GREET_TICK = 500;       // あいさつの 見直しの 間隔（エンジンの こま の 中で 数える）
  const GREET_AFTER = 60000;    // 見えて いる 遊びの 時間（エンジンの こま の 時間。かくれて いる 間・窓や 📖 が 開いて いる 間は 数えない）が 1分 たつ まで 出さない
  const GREET_SHOW = 5000;      // 出して おく 長さ（動きを へらす 設定でも 縮めない）
  const GREET_KEEP = 2000;      // 出して から この 間に 上書き されたら 1回 だけ 出し直す
  const GREET = {
    spring: ['🌸', 'きょうも のんびり さんぽ しましょう'],
    summer: ['🌻', 'むりせず ゆっくり さんぽ しましょう'],
    autumn: ['🍁', 'きょうも ゆっくり さんぽ しましょう'],
    winter: ['⛄', 'あたたかく して さんぽ しましょう'],
  };

  /* ===== ここから 計算 だけ（画面なしで 動く）===== */
  // 日本の 時刻（0〜24 未満・分は 小数）。エンジンの 夜（nightLevel）と 同じ 式
  function jstHour(ms) { const d = new Date(ms + 9 * 3600000); return d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600; }
  function jstMonth(ms) { return new Date(ms + 9 * 3600000).getUTCMonth() + 1; }
  // 夕方の こさ（0〜1）。時刻が 少し 動いても 少し しか 変わらない（とび 無し）
  function eveningLevel(h) {
    if (!(h >= 0 && h < 24)) return 0;
    for (let i = 1; i < EVENING.length; i++) {
      const a = EVENING[i - 1], b = EVENING[i];
      if (h >= a[0] && h <= b[0]) return a[1] + (b[1] - a[1]) * (h - a[0]) / (b[0] - a[0]);
    }
    return 0;
  }
  function washAlpha(h) { return Math.round(eveningLevel(h) * WASH_MAX * 1000) / 1000; }
  function washStyle(h) { const a = washAlpha(h); return a > 0 ? `rgba(${WASH_RGB},${a})` : ''; }
  // 月 → 季節（season.js の 分け方と 同じ：春 3〜5・夏 6〜8・秋 9〜11・冬 12〜2）
  function seasonOf(m) { return m >= 3 && m <= 5 ? 'spring' : m >= 6 && m <= 8 ? 'summer' : m >= 9 && m <= 11 ? 'autumn' : m === 12 || m === 1 || m === 2 ? 'winter' : ''; }
  function kindOf(m) { const s = seasonOf(m); return s === 'spring' ? 'petal' : s === 'autumn' ? 'leaf' : s === 'winter' ? 'snow' : ''; }
  function countOf(m) { return Number.isInteger(m) && m >= 1 && m <= 12 && kindOf(m) ? Math.min(CAP, COUNT[m - 1]) : 0; }
  // あいさつの 字：月と 決まった 文 だけ（場所・行事の 事実は 入れない）
  function greetText(m) { const g = GREET[seasonOf(m)]; return g ? `${g[0]} ${m}月ですね。${g[1]}` : ''; }
  // 保存の 字 → もう あいさつ した 月（'2026-12'）。こわれて いる・形が ちがう・版が ちがう ときは ''
  function parse(raw) {
    try {
      const o = typeof raw === 'string' && raw ? JSON.parse(raw) : null;
      return o && typeof o === 'object' && o.v === VER && typeof o.m === 'string' && /^\d{4}-\d{2}$/.test(o.m) ? o.m : '';
    } catch (e) { return ''; }
  }
  function pack(m) { return JSON.stringify({ v: VER, m }); }
  // この 月（'2026-12'）に あいさつ して よいか：覚えて いる 月が 同じ・先 なら しない（時計が もどった 端末で もう 1回 出さない）
  function greetDue(saved, m) { return typeof m === 'string' && /^\d{4}-\d{2}$/.test(m) && !(typeof saved === 'string' && saved && saved >= m); }
  // エンジンの 夜の こさ と 同じ 決まり（pixel.js nightLevel）：?night= が あれば その 数、無ければ 日本の 19〜5時は 1・18時台と 5時台は 0.5
  function nightOf(hour, q) { if (q) return +q; const hr = Math.floor(hour); return hr >= 19 || hr < 5 ? 1 : hr === 18 || hr === 5 ? 0.5 : 0; }
  // 形を 端末の px に 直す（四角の はし ごとに 丸める：すきま が 出来ない・大きさは CSS の px の まま）
  function scale(vars, r) { return vars.map(v => v.map(b => { const x = Math.round(b[1] * r), y = Math.round(b[2] * r); return [b[0], x, y, Math.max(1, Math.round((b[1] + b[3]) * r) - x), Math.max(1, Math.round((b[2] + b[4]) * r) - y)]; })); }
  // きまった 並びの 乱数（つぶの 置き場・速さ）。Math.random は 使わない（確かめ が 毎回 同じ）
  function rng(seed) { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
  // つぶを 作る：場所は 0〜1（画面の 幅・高さに 対する 割合）。a・b・p は 速さ・よこ ゆれ の たね
  function make(kind, n) {
    const r = rng(20261213 + kind.length * 97 + n), out = [];
    for (let i = 0; i < Math.min(CAP, Math.max(0, n | 0)); i++) out.push({ x: r(), y: r(), a: r(), b: r(), p: r() * 6.283, c: i % VAR[kind].length });
    return out;
  }
  // つぶを dt（ms）だけ 動かす。w・h は 画面の 大きさ（CSS の px）。速さは CSS の px／秒
  function move(list, kind, dt, tSec, w, h) {
    const k = Math.max(0, Math.min(DT_MAX, dt)) / 1000;
    if (!(k > 0) || !(w > 0) || !(h > 0)) return;
    for (const q of list) {
      let vx, vy;
      if (kind === 'snow') { vy = 16 + 14 * q.a; vx = Math.sin(tSec * 0.8 + q.p) * 6; }
      else if (kind === 'petal') { vy = 20 + 16 * q.a; vx = 12 + 10 * q.b + Math.sin(tSec * 1.3 + q.p) * 8; }
      else { vy = 24 + 16 * q.a; vx = -(10 + 12 * q.b) + Math.sin(tSec * 1.1 + q.p) * 10; }
      q.x += vx * k / w; q.y += vy * k / h;
      if (q.y > 1.01) { q.y = -0.01; q.x = (q.x + 0.37 + q.b * 0.4) % 1; }
      if (q.x > 1) q.x -= 1; else if (q.x < 0) q.x += 1;
    }
  }

  /* ===== ここから 画面（3つの まちの 版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' && CITIES.includes(W.NSG_EDITION.id) ? W.NSG_EDITION.id : '';
  const KEY = ED + '-go:sky';
  const T0 = Date.now();
  // エンジンの せってい（夜を 暗く しない・白黒の 画面）：まちの 版では エンジンは <版>-go:nsg_night・<版>-go:nsg_gb を 見る（版の edition.js が 保存の 名前に 版を つける）。
  // 同じ 名前を 見て、エンジンが 夜を 暗く しない 端末 では 色を かけない・白黒の 画面 では 何も 足さない（今の まちの 版には 切りかえる 所が 無い ので、ふつうは どちらも 立たない）
  let washOff = false, plain = false;
  try { if (ED && W.localStorage) { washOff = W.localStorage.getItem(ED + '-go:nsg_night') === '0'; plain = W.localStorage.getItem(ED + '-go:nsg_gb') === '1'; } } catch (e) { /* 既定の まま */ }
  // 確かめ用の ?night=（エンジンが 夜の こさを 決めて いる）。エンジンの もう 1つの 口 nishioPixel.nightForce(v) は 外から 読めない ので ここでは 見ない
  let nightQ = '';
  try { if (ED && W.location) nightQ = new URLSearchParams(W.location.search).get('night') || ''; } catch (e) { nightQ = ''; }
  const sky = { at: -1e15, fill: '', kind: '', n: 0, calm: false, on: false, hour: 0, month: 0, night: 0 };
  let parts = [], partsKey = '', prevNow = 0, forced = null;
  let vis = 0, visAt = 0, heldNow = false, clock = 0;   // vis：見えて いる 遊びの 時間（ms）。clock：エンジンの こま の 時間を 足した もの
  let ret = null, arriveVis = null, fade = 0, shapes = null, shapesKey = '';   // ret：開く 前に めぐった 名所が あるか（名所の 表が 来る まで null）
  const stat = { frames: 0, wash: 0, drawn: 0, alpha: 0 };
  const game = () => (W && W.nishioGo) || null;
  const visitN = () => { try { const G = game(); return G && G.state && G.state.visits ? Object.keys(G.state.visits).length : 0; } catch (e) { return 0; } };
  // 開く 前に めぐった 名所が あるか（めぐった 時刻が 開いた 時 より 前。時刻が 読めない 記録は 前の もの と みなす）
  const oldVisit = () => { try { const v = game().state.visits; return Object.keys(v).some(k => !(v[k] && typeof v[k].t === 'number' && v[k].t >= T0)); } catch (e) { return false; } };
  function calmNow() { try { return !!(W && W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } }
  function refresh(ms) {
    sky.at = ms;
    const f = forced || {};
    sky.hour = typeof f.hour === 'number' ? f.hour : jstHour(ms);
    sky.month = Number.isInteger(f.month) ? f.month : jstMonth(ms);
    sky.fill = washOff || plain || nightQ ? '' : washStyle(sky.hour);   // ?night= で 夜を 決めて いる 間は 夕方の 色を かけない
    sky.night = washOff ? 0 : nightOf(sky.hour, typeof f.hour === 'number' ? '' : nightQ);
    sky.kind = plain ? '' : kindOf(sky.month);
    sky.n = sky.kind ? countOf(sky.month) : 0;
    sky.calm = typeof f.calm === 'boolean' ? f.calm : calmNow();
    if (ret === null) { const G = game(); if (G && G.state && Array.isArray(G.spots) && G.spots.length) ret = oldVisit(); }   // 前の 記録は 名所の 表の あとに 入る：表が 来て から 決める
    if (ret === false && arriveVis === null && visitN() >= 1) arriveVis = vis;   // この 回に はじめて 着いた
    const on = typeof f.spots === 'number' ? f.spots >= SPOTS_MIN : ret === true || (arriveVis !== null && vis - arriveVis >= PLAY_AFTER);
    const key = sky.kind + sky.n;
    if (key !== partsKey) { partsKey = key; parts = sky.n ? make(sky.kind, sky.n) : []; fade = 0; }   // 月が 変わった：うっすら から
    if (on && !sky.on) fade = 0;
    sky.on = on;
  }

  /* 月に 1回の あいさつ：ほかの 知らせ・窓が 出て いる 間は 待つ（city-sets.js・city-trail.js と 同じ 決まり。ただし 上書きは しない＝空く まで 待つ） */
  const toastEl = () => (doc && doc.getElementById ? doc.getElementById('toast') : null);
  const toastOn = () => { const el = toastEl(); return !!(el && el.classList && el.classList.contains('show')); };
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
  // きょうの 月（'2026-12'。日本の 日。エンジンと 同じ G.ymd。まだ 無い ときは 同じ 式）
  function ym() {
    let d = '';
    try { const G = game(); if (G && typeof G.ymd === 'function') d = G.ymd(); } catch (e) { d = ''; }
    if (typeof d !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(d)) { try { d = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' }); } catch (e) { d = ''; } }
    return typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d.slice(0, 7) : '';
  }
  const greet = { phase: 'new', text: '', saidAt: 0, shown: 0 };
  function greetTick(ms) {
    const g = greet;
    if (g.phase === 'done') return false;
    if (g.phase === 'new') {
      const G = game();
      if (!G || !G.state || !Array.isArray(G.spots) || !G.spots.length) return false;   // まだ ゲームが 無い・名所の 表が まだ（前の 記録は 表の あとに 入る）：つぎの 見直しで
      if (!oldVisit()) { g.phase = 'done'; return false; }     // はじめての 人（開く 前に めぐった 名所が 無い）には この 回は 出さない
      g.phase = 'wait';
    }
    if (g.phase === 'wait') {
      if (vis < GREET_AFTER) return false;
      if (held() || toastOn()) return false;                   // 窓・ほかの 知らせが 出て いる：空く まで 待つ（かぶせない・上書き しない）
      const m = ym(), text = m ? greetText(Number(m.slice(5))) : '';
      if (!text) { g.phase = 'done'; return false; }
      let ok = false;
      try { const s = W.localStorage; if (s && greetDue(parse(s.getItem(KEY)), m)) { s.setItem(KEY, pack(m)); ok = parse(s.getItem(KEY)) === m; } } catch (e) { ok = false; }
      if (!ok) { g.phase = 'done'; return false; }             // もう この 月（か 先の 月）は 出した・覚えられない 端末：出さない
      const G = game();
      try { if (G && typeof G.toast === 'function') { G.toast(text, GREET_SHOW); g.shown++; } } catch (e) { /* 知らせられなくても 遊びは つづく */ }
      g.text = text; g.saidAt = ms; g.phase = 'keep';
      return true;
    }
    if (g.phase === 'keep') {
      if (ms - g.saidAt >= GREET_KEEP) { g.phase = 'done'; return false; }
      const el = toastEl();
      if (el && el.textContent !== g.text) g.phase = 'again';   // 2秒 たつ 前に ほかの 知らせ（着いた 知らせ など）に 上書き された
      return false;
    }
    if (g.phase === 'again') {
      if (held() || toastOn()) return false;
      g.phase = 'done';
      const G = game();
      try { if (G && typeof G.toast === 'function') { G.toast(g.text, GREET_SHOW); g.shown++; } } catch (e) { /* 出ない だけ */ }
      return true;
    }
    return false;
  }

  // pixel.js が 地図を かく こま ごとに 呼ぶ（夜・朝の 色の すぐ あと。看板・札 より 下）。w・h は canvas の 大きさ（端末の px）・now は こまの 時刻（ms）
  function frame(ctx, w, h, dpr, now, calm, slow) {
    if (!ED) return;
    try {
      const ms = Date.now();
      const dt = prevNow && now > prevNow ? now - prevNow : 0;
      prevNow = now;
      clock += Math.min(dt, VIS_STEP);   // エンジンの こま の 時間（かくれて いる 間は こま が 無い。もどった 1こまは 0.25秒 まで）
      if (clock - visAt >= GREET_TICK) { heldNow = held(); if (!heldNow) vis += clock - visAt; visAt = clock; greetTick(ms); }   // 窓・📖 が 開いて いる 間は 数えない
      if (ms - sky.at > SKY_MS || ms < sky.at) refresh(ms);
      stat.frames++;
      if (!ctx || !(w > 0) || !(h > 0)) return;
      if (sky.fill) { ctx.fillStyle = sky.fill; ctx.fillRect(0, 0, w, h); stat.wash++; }
      if (!sky.n || !sky.on || calm || sky.calm || slow) { stat.drawn = 0; return; }   // 動きを へらす 設定・おそい 端末・はじめての 人の 最初の 1分：つぶ なし
      const r = dpr > 0 ? dpr : 1, cw = w / r, ch = h / r, kind = sky.kind;
      if (shapesKey !== kind + r) { shapesKey = kind + r; shapes = scale(VAR[kind], r); }
      move(parts, kind, dt, now / 1000, cw, ch);
      if (fade < 1) fade = Math.min(1, fade + Math.min(dt, VIS_STEP) / FADE_MS);
      const a = fade * (kind === 'snow' && sky.night >= 1 ? NIGHT_SNOW : 1), a0 = ctx.globalAlpha;
      if (!(a > 0)) { stat.drawn = 0; return; }
      if (a < 1) ctx.globalAlpha = (typeof a0 === 'number' ? a0 : 1) * a;
      let last = '';
      for (const q of parts) {
        const X = Math.round(q.x * w), Y = Math.round(q.y * h);
        for (const b of shapes[q.c]) {
          if (b[0] !== last) { ctx.fillStyle = b[0]; last = b[0]; }
          ctx.fillRect(X + b[1], Y + b[2], b[3], b[4]);
        }
      }
      if (a < 1) ctx.globalAlpha = typeof a0 === 'number' ? a0 : 1;
      stat.drawn = parts.length; stat.alpha = a;
    } catch (e) { /* 色と つぶが 出ない だけ（地図は つづく） */ }
  }
  // 確かめ用（画面には 出ない）：時刻・月・動きを へらす・めぐった 数を 決めて 見る。force(null) で もどす
  function force(o) { forced = o && typeof o === 'object' ? o : null; sky.at = -1e15; }
  return { VER, CITIES, EVENING, WASH_RGB, WASH_MAX, COUNT, CAP, VAR, SPOTS_MIN, PLAY_AFTER, FADE_MS, NIGHT_SNOW, DT_MAX, GREET_AFTER, GREET_SHOW, GREET_KEEP, GREET,
    jstHour, jstMonth, eveningLevel, washAlpha, washStyle, seasonOf, kindOf, countOf, greetText, parse, pack, greetDue, nightOf, scale, make, move, frame, force, greetTick,
    get TEXT() { return greet.text; },   // 出した あいさつの 字（city-guide.js が 寄り道の 待ち から 外す のに 使う。出す 前は ''）
    state: () => ({ ed: ED, key: KEY, hour: sky.hour, month: sky.month, fill: sky.fill, kind: sky.kind, n: sky.n, calm: sky.calm, on: sky.on, washOff, plain,
      frames: stat.frames, wash: stat.wash, drawn: stat.drawn, alpha: stat.alpha, night: sky.night, vis, ret, nightQ, greet: greet.phase, shown: greet.shown, parts: parts.map(q => [q.x, q.y]) }) };
})();
