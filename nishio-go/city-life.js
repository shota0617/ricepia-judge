// まちの 版（岡崎・安城・碧南）の「まちの 生きもの」（2026-12-14）。くわしくは docs/city-life.md
// もう ある もの（エンジン nishio-go/pixel.js。ここでは さわらない・かさねない）：
//   すずめ（おりる・お米が 近くを 転がると とびたつ・ねむった お米の そばに 来る）・ひるねの ねこ・季節の 虫・あぜの カエル・生け垣の 上の 生きもの（そっと 近づくと あいさつ・夜は うとうと）・
//   地図の 小物（水の かも・こい・かめ・冬の 白鳥、田んぼの さぎ、4〜7月の つばめ、さんぽの 人 など。月で 変わる）・水べの さざなみ・町を 走る 乗り物
//   → 水べの 鳥（266）・季節で 変わる 生きもの（256）・すずめ（258）は もう ある ので 足さない
// ここで 足す もの（どれも 絵 だけ。字・音・通信・タイマー・押せる 所は 無い。お米に 当たらない・道を ふさがない・行き先も 道すじも 変えない）：
// ・みちびきの 鳥（259・254）：ときどき 1羽が お米の うしろから 行き先の 道すじの ほうへ とんで いく。10秒 進んで いない ときは お米の 前に おりて ぴょんぴょん して から 同じ ほうへ とぶ。
//   4〜8月は つばめ・ほかの 月は せきれい（どちらも 広く 知られた 鳥。その まちに いる と いう 事実は 書かない）
// ・名所の 小さな どうぶつ（265・270）：3つに 1つ ほどの 名所の よこに 犬か ねこが 1ぴき（名所の id で 決まる）。前に 会った 子は、また 近づくと ぴょんと はねて しっぽを ふる
//   会った 子の 記録：<版>-go:life（{ v, met: [名所の id] }。端末の 中 だけ）。読めない・書けない ときは 開いて いる 間 だけ 覚える
// ・時刻（251・268）：夕方と 明け方は とぶ 間が 2倍・夜（19〜5時）は ときどきの 鳥 なし・どうぶつは ねむる（エンジンの 夜と 同じ 時刻の 決まり）
// ・おそい 端末（275）・動きを へらす 設定：動く ものは 出さない（ときどきの 鳥は 0・どうぶつは 止まった 絵・進めない ときの 鳥は 止まった 絵が こさ だけで 出る）
// ・出す 人：開く 前に めぐった 名所が ある 人・または この 回に はじめて 着いて から 見えて いる 遊びの 時間が 1分 たった 人（city-sky.js と 同じ 決まり）
// 西尾・蒲郡・高浜・幸田 では 読みこまない（読みこまれても 何も しない）
window.nsgCityLife = (() => {
  'use strict';
  const VER = 1;
  const CITIES = ['okazaki', 'anjo', 'hekinan'];
  const PLAY_AFTER = 60000;     // はじめての 人：この 回に はじめて 着いて から、見えて いる 遊びの 時間が これ だけ たって から 出す
  const FADE_MS = 1500;         // 出はじめ に うっすら から 出す 長さ
  const VIS_STEP = 250;         // 見えて いる 時間 として 1こまで 数える 長さの 上限（ms。かくれて いた 間は 数えない）
  const DT_MAX = 100;           // 鳥を 1こまで 進める 長さの 上限（ms）。かくれて いた あと・おそい こま で とばない
  const TICK = 500;             // 時刻・道すじ・進みぐあい の 見直しの 間隔（エンジンの こま の 中で 数える）
  const OUT = 'rgba(26,26,26,.82)';   // 絵の ふち
  // みちびきの 鳥
  const AHEAD = 6;              // 道すじの 何マス 先まで なぞるか（その 先は まっすぐ）
  const BIRD_PX = 3;            // 鳥の 1つぶの 大きさ（CSS の px。エンジンの すずめ は 2）
  const FLY_SPEED = 5.5, FLY_MS = 3200, FLY_BACK = 7, FLY_LIFT = 1.2, FLAP_MS = 110, FADE_IN = 300, FADE_OUT = 400;   // 速さ（マス／秒）・長さ・お米の うしろ 何マス から・高さ
  const FLY_FIRST = [12000, 20000], FLY_EVERY = [45000, 75000];   // 出はじめて から 1回め まで・その あとの 間隔（ms・この 間で 決まった 並びの 数）
  const STUCK_MS = 10000, HINT_GAP = 20000, HINT_MAX = 3;         // 進んで いない と みなす 長さ・つぎの 合図 まで・同じ 所で 出す 回数の 上限
  const HINT_AHEAD = [2.6, 3.6, 4.6, 5.6], SPOT_CLEAR = 2.2, HOPS = [400, 900], HOP_MS = 350, HOP_LEN = 0.45, HOP_UP = 0.35, HINT_UP = 1700, HINT_MS = 3300;
  const STAND_MS = 4800, STAND_IN = 400;                          // 止まった 絵の 合図：出て いる 長さ・こさ だけで 出る／消える 長さ
  // 名所の どうぶつ
  const PET_MOD = 3;            // 名所の id の 数え（hash）を これで 割って 0 の 名所に 1ぴき
  const NEAR = 3.0, FAR = 4.5;  // お米が この マス より 近い と「会った」・これ より はなれると つぎの 出会いを 待つ
  const GREET_MS = 1400, GREET_HOP = 350, GREET_HOPS = 2, GREET_GAP = 20000, MET_MAX = 400;
  const COATS = { dog: [['#d9a05b', '#a8703a'], ['#f4f0e6', '#b9b2a2'], ['#6b5747', '#3d3126']], cat: [['#a9aeb5', '#6f757c'], ['#f6f1e4', '#d98a3c'], ['#e9a45c', '#b9742f']] };

  // 絵（1字 ＝ 1つぶ。どれも 右向き）。C・c は どうぶつの 毛の 色（COATS で 入れかえる）
  const NV = '#27335a', WH = '#f6f4ea', RD = '#c8452e', BK = '#1c1c22', GY = '#8d939c';
  const ART = {
    swallowA: { rows: ['....NN', '....NNN', 'N...NNNNN', '.NNNNNNNNNK', 'N..WWWWRN', '....WWW'], pal: { N: NV, W: WH, R: RD, K: BK } },
    swallowB: { rows: ['', '', 'N....NNNN', '.NNNNNNNNNK', 'N..WNNWRN', '....NNN', '....NN'], pal: { N: NV, W: WH, R: RD, K: BK } },
    swallowS: { rows: ['......NNN', '......NNNK', '.....NNRW', '...NNNWW', '..NNNNWW', 'NNNN.NW', 'N.....K'], pal: { N: NV, W: WH, R: RD, K: BK } },
    wagtailA: { rows: ['....GG', '....GGG', 'B...GGGBB', '.BGGGGGWWK', '....WWWB', '....WW'], pal: { G: GY, W: WH, B: BK, K: BK } },
    wagtailB: { rows: ['', '', 'B...GGGBB', '.BGGGGGWWK', '....GGWB', '....GGG', '....GG'], pal: { G: GY, W: WH, B: BK, K: BK } },
    wagtailS: { rows: ['......BB', '.....WWBK', '.....WBW', '..GGGGWW', 'BGGGGGWW', 'B...GWW', '......K', '......K'], pal: { G: GY, W: WH, B: BK, K: BK } },
    dogS: { rows: ['.....c.c', '.....CCC', '.....CKCCK', '.....CCCC', '...CCCCC', '..CCCCCC', 'c.CCCCCC', 'cCCCC.CC', '.cccc.cc'], pal: { K: BK } },
    dogW: { rows: ['.....c.c', '.....CCC', '.....CKCCK', '.....CCCC', 'c..CCCCC', 'c.CCCCCC', '.cCCCCCC', '..CCC.CC', '.cccc.cc'], pal: { K: BK } },
    dogZ: { rows: ['', '', '', '', '', '......c.c', '..CCCCCCC', 'cCCCCCCCCK', 'cccc..cccc'], pal: { K: BK } },
    catS: { rows: ['....C.C', '....CCC', '....KCK', '....CCC', '...CCC', '..CCCC', 'c.CCCC', 'c.CCCC', '.cCC.CC'], pal: { K: BK } },
    catW: { rows: ['....C.C', '....CCC', '....KCK', 'c...CCC', 'c..CCC', 'c.CCCC', '.cCCCC', '..CCCC', '..CC.CC'], pal: { K: BK } },
    catZ: { rows: ['', '', '', '', '', '....C.C', '.CCCCCCC', 'cCCCCCCC', 'cccccccc'], pal: { K: BK } },
  };
  // 絵を よこの 並び [x, y, 長さ, 色の 字] に（こま ごとに 字を 読まない）。SIZE＝つぶの 数（よこ・たて）
  const RUNS = {}, SIZE = {};
  for (const k of Object.keys(ART)) {
    const out = [];
    let wd = 0;
    ART[k].rows.forEach((row, y) => {
      wd = Math.max(wd, row.length);
      let x0 = 0;
      for (let x = 1; x <= row.length; x++) {
        if (x < row.length && row[x] === row[x0]) continue;
        if (row[x0] !== '.') out.push([x0, y, x - x0, row[x0]]);
        x0 = x;
      }
    });
    RUNS[k] = out; SIZE[k] = [wd, ART[k].rows.length];
  }

  /* ===== ここから 計算 だけ（画面なしで 動く）===== */
  // 日本の 時刻・月。エンジンの 夜（nightLevel）・city-sky.js と 同じ 式
  function jstHour(ms) { const d = new Date(ms + 9 * 3600000); return d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600; }
  function jstMonth(ms) { return new Date(ms + 9 * 3600000).getUTCMonth() + 1; }
  function nightOf(hour, q) { if (q) return +q; const hr = Math.floor(hour); return hr >= 19 || hr < 5 ? 1 : hr === 18 || hr === 5 ? 0.5 : 0; }
  // 時刻の 段：0 昼・1 夕方と 明け方・2 夜
  const band = night => (night >= 1 ? 2 : night > 0 ? 1 : 0);
  // 月 → みちびきの 鳥（4〜8月は つばめ・ほかは せきれい）
  const birdOf = m => (Number.isInteger(m) && m >= 4 && m <= 8 ? 'swallow' : 'wagtail');
  // きまった 並びの 乱数（Math.random は 使わない：確かめ が 毎回 同じ）と 数え（hash）
  function rng(seed) { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
  function hashId(id) { let h = 2166136261; for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619) >>> 0; h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; return (h ^ (h >>> 13)) >>> 0; }
  const BAD_IDS = ['constructor', 'prototype', '__proto__'];
  const okId = id => typeof id === 'string' && /^[a-z0-9-]{1,80}$/.test(id) && !BAD_IDS.includes(id);
  // 名所の id → どうぶつ（null＝いない）。kind：犬・ねこ／coat：毛の 色 0〜2／face：ふだんの 向き（1 右・-1 左）
  function petOf(id) {
    if (!okId(id)) return null;
    const h = hashId('pet:' + id);
    if (h % PET_MOD) return null;
    return { kind: (h >>> 3) % 2 ? 'dog' : 'cat', coat: (h >>> 5) % 3, face: (h >>> 8) % 2 ? 1 : -1 };
  }
  // 保存の 字 → 会った 子の 名所（Set）。こわれて いる・形が ちがう・版が ちがう ときは 空
  function parse(raw) {
    const out = new Set();
    let o = null;
    try { o = typeof raw === 'string' && raw ? JSON.parse(raw) : null; } catch (e) { o = null; }
    if (!o || typeof o !== 'object' || o.v !== VER || !Array.isArray(o.met)) return out;
    for (const id of o.met) { if (out.size >= MET_MAX) break; if (okId(id)) out.add(id); }
    return out;
  }
  function pack(set) { return JSON.stringify({ v: VER, met: [...set].filter(okId).slice(-MET_MAX) }); }
  // 道すじ（マスの 点の 並び。はじめが お米の いる マス）→ 鳥が なぞる 線（お米の いま の 所 から。同じ 所の 点は とばす）。なぞれない ときは null
  function lineOf(rx, ry, pts) {
    if (!Array.isArray(pts) || !Number.isFinite(rx) || !Number.isFinite(ry)) return null;
    const out = [{ x: rx, y: ry }];
    for (const p of pts.slice(0, AHEAD + 1)) {
      const q = out[out.length - 1];
      if (p && Number.isFinite(p.x) && Number.isFinite(p.y) && Math.hypot(p.x - q.x, p.y - q.y) >= 0.75) out.push({ x: p.x, y: p.y });
    }
    return out.length >= 2 ? out : null;
  }
  // 線の 上を はじめ から s マス 進んだ 所（線の 先は さいごの 向きの まま まっすぐ・s が 負 なら はじめの 向きの うしろ）。dx・dy＝その 所の 向き（長さ 1）
  function pathAt(line, s) {
    let a = line[0], b = line[1], left = s;
    for (let i = 1; i < line.length; i++) {
      a = line[i - 1]; b = line[i];
      const d = Math.hypot(b.x - a.x, b.y - a.y);
      if (left <= d || i === line.length - 1) break;
      left -= d;
    }
    const d = Math.hypot(b.x - a.x, b.y - a.y) || 1, dx = (b.x - a.x) / d, dy = (b.y - a.y) / d;
    return { x: a.x + dx * left, y: a.y + dy * left, dx, dy };
  }
  // 合図の 鳥が おりる 所（線の 上を 何マス 先か）：名所の 絵に かくれない ように、名所（spots：マスの 点）から はなれた いちばん 近い 所
  function landAt(line, spots) {
    for (const s of HINT_AHEAD) { const q = pathAt(line, s); if (!(spots || []).some(p => Math.hypot(p.x - q.x, p.y - q.y) < SPOT_CLEAR)) return s; }
    return HINT_AHEAD[0];
  }
  // 進みぐあい：道すじの のこりの マスの 数が へったら「進んだ」。st＝{ on, gid, best, at, hints, hintT }・vis＝見えて いる 遊びの 時間（ms）
  function track(st, gid, n, vis) {
    if (!(n > 0)) { st.on = false; return st; }
    if (!st.on || st.gid !== gid || n < st.best) { st.on = true; st.gid = gid; st.best = n; st.at = vis; st.hints = 0; st.hintT = -1e15; }
    return st;
  }
  const stuckDue = (st, vis) => !!st.on && vis - st.at >= STUCK_MS && st.hints < HINT_MAX && (st.hints === 0 || vis - st.hintT >= HINT_GAP);
  // 鳥を 出す。kind：'fly' お米の うしろ から 道すじを なぞって とぶ／'hint' 道すじの 上に おりて はねて から とぶ／'stand' 止まった 絵。s0＝線の 上の はじめの 所
  function startBird(kind, line, s0) { return { kind, line, s0: kind === 'fly' ? -FLY_BACK : s0, t: 0, rx: line[0].x, ry: line[0].y }; }
  const c01 = v => Math.max(0, Math.min(1, v));
  // 鳥の いま（t：出て からの ms）→ { x, y（マス）, dx, dy（向き）, lift（上へ 何マス）, a（こさ）, pose（'A'・'B' はばたき／'S' 立つ）, done }
  function flyAt(b, t) {
    const q = pathAt(b.line, b.s0 + t / 1000 * FLY_SPEED);
    return { x: q.x, y: q.y, dx: q.dx, dy: q.dy, lift: FLY_LIFT + Math.sin(t / 260) * 0.18, a: c01(Math.min(t / FADE_IN, (FLY_MS - t) / FADE_OUT)), pose: Math.floor(t / FLAP_MS) % 2 ? 'B' : 'A', done: t >= FLY_MS };
  }
  function hintAt(b, t) {
    let n = 0, lift = 0;
    for (const h0 of HOPS) { const p = (t - h0) / HOP_MS; if (p >= 1) n += 1; else if (p > 0) { n += p; lift = Math.sin(Math.PI * p) * HOP_UP; } }
    if (t < HINT_UP) { const q = pathAt(b.line, b.s0 + HOP_LEN * n); return { x: q.x, y: q.y, dx: q.dx, dy: q.dy, lift, a: c01(t / FADE_IN), pose: 'S', done: false }; }
    const k = t - HINT_UP, q = pathAt(b.line, b.s0 + HOP_LEN * HOPS.length + k / 1000 * FLY_SPEED);
    return { x: q.x, y: q.y, dx: q.dx, dy: q.dy, lift: Math.min(FLY_LIFT, k / 500 * FLY_LIFT), a: c01((HINT_MS - t) / FADE_OUT), pose: Math.floor(k / FLAP_MS) % 2 ? 'B' : 'A', done: t >= HINT_MS };
  }
  function standAt(b, t) { const q = pathAt(b.line, b.s0); return { x: q.x, y: q.y, dx: q.dx, dy: q.dy, lift: 0, a: c01(Math.min(t / STAND_IN, (STAND_MS - t) / STAND_IN)), pose: 'S', done: t >= STAND_MS }; }
  const birdAt = b => (b.kind === 'fly' ? flyAt(b, b.t) : b.kind === 'hint' ? hintAt(b, b.t) : standAt(b, b.t));
  // 絵を かく：X・Y＝左上（端末の px）・u＝1つぶの 大きさ・o＝ふちの 太さ・flip＝左向き・coat＝[C, c]
  function paint(ctx, name, X, Y, u, o, flip, coat) {
    const runs = RUNS[name], pal = ART[name].pal, wd = SIZE[name][0];
    const col = ch => (ch === 'C' ? coat[0] : ch === 'c' ? coat[1] : pal[ch]);
    ctx.fillStyle = OUT;
    for (const r of runs) ctx.fillRect(X + (flip ? wd - r[0] - r[2] : r[0]) * u - o, Y + r[1] * u - o, r[2] * u + 2 * o, u + 2 * o);
    let last = '';
    for (const r of runs) { const c = col(r[3]); if (c !== last) { ctx.fillStyle = c; last = c; } ctx.fillRect(X + (flip ? wd - r[0] - r[2] : r[0]) * u, Y + r[1] * u, r[2] * u, u); }
  }

  /* ===== ここから 画面（3つの まちの 版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' && CITIES.includes(W.NSG_EDITION.id) ? W.NSG_EDITION.id : '';
  const KEY = ED + '-go:life';
  const T0 = Date.now();
  // エンジンの 白黒の 画面（<版>-go:nsg_gb）では 何も 足さない。確かめ用の ?night= は エンジンと 同じ ように 夜の こさ として 読む
  let plain = false, nightQ = '';
  try { if (ED && W.localStorage) plain = W.localStorage.getItem(ED + '-go:nsg_gb') === '1'; } catch (e) { plain = false; }
  try { if (ED && W.location) nightQ = new URLSearchParams(W.location.search).get('night') || ''; } catch (e) { nightQ = ''; }
  let met = new Set(), store = null, kept = false;
  const env = { at: -1e15, hour: 0, month: 0, night: 0, band: 0, calm: false, on: false, bird: 'wagtail' };
  const goal = { line: null, n: 0, gid: '' }, stuck = { on: false, gid: '', best: 0, at: 0, hints: 0, hintT: -1e15 };
  const stat = { frames: 0, drawn: 0, pets: 0, flights: 0, hints: 0, greets: 0, alpha: 0 };
  const view = { ok: false, ox: 0, oy: 0, T: 0, rx: null, ry: null, still: false, show: false };
  const pets = new Map();       // 名所 → { near, greetT, seen }（開いて いる 間 だけ）
  let forced = null, once = null, prevNow = 0, clock = 0, tickAt = 0, vis = 0, heldNow = false, ret = null, arriveVis = null, fade = 0;
  let bird = null, nextFly = null, faceX = 1, lastBird = null, spotsT = null, greetAsk = 0;   // greetAsk：確かめ用の force({ greet: 1 }) の 回数
  const rnd = rng(20261214 + (ED ? ED.length * 131 + ED.charCodeAt(0) : 0));
  const between = r => r[0] + (r[1] - r[0]) * rnd();
  const game = () => (W && W.nishioGo) || null;
  const visitN = () => { try { const G = game(); return G && G.state && G.state.visits ? Object.keys(G.state.visits).length : 0; } catch (e) { return 0; } };
  const oldVisit = () => { try { const v = game().state.visits; return Object.keys(v).some(k => !(v[k] && typeof v[k].t === 'number' && v[k].t >= T0)); } catch (e) { return false; } };
  function calmNow() { try { return !!(W && W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } }
  // 窓・📖 が 開いて いる・ページが かくれて いる 間は 時間を 数えない・鳥を 出さない（city-sky.js と 同じ 決まり）
  function held() {
    try {
      if (!doc) return false;
      if (doc.hidden) return true;
      if (doc.getElementById && doc.getElementById('walkClear')) return true;
      const info = doc.getElementById && doc.getElementById('pxInfo');
      if (info && info.hidden === false) return true;
      return !!(doc.querySelector && doc.querySelector('[role="dialog"]:not([hidden]):not(#a2hs)'));
    } catch (e) { return false; }
  }
  function load() {
    let raw = null;
    try { store = W.localStorage || null; } catch (e) { store = null; }
    try { if (store) { raw = store.getItem(KEY); kept = true; } } catch (e) { kept = false; }
    met = parse(raw);
  }
  // 会った 子を 覚える（ほかの タブが 書いた ぶん と 合わせる）。書けない ときは 開いて いる 間 だけ
  function remember(id) {
    if (!okId(id) || met.has(id)) return false;
    met.add(id);
    if (!store || !kept) return false;
    try {
      let old = new Set();
      try { old = parse(store.getItem(KEY)); } catch (e) { old = new Set(); }
      for (const k of met) old.add(k);
      met = old;
      store.setItem(KEY, pack(met));
      return true;
    } catch (e) { return false; }
  }
  // 道すじの 向きと のこりの マス（エンジンの 確かめ口 nishioPixel.cityRoute・toTile を 読む だけ。行き先も 道すじも 変えない）
  function readGoal(rx, ry) {
    goal.line = null; goal.n = 0; goal.gid = '';
    try {
      const P = W.nishioPixel, r = P && typeof P.cityRoute === 'function' && typeof P.toTile === 'function' ? P.cityRoute() : null;
      if (!r || !Array.isArray(r.pts) || r.pts.length < 2) return;
      goal.line = lineOf(rx, ry, r.pts.slice(0, AHEAD + 1).map(p => P.toTile(p.lat, p.lng))); goal.n = r.pts.length; goal.gid = String(r.gid || '');
      if (!spotsT) { const G = game(); if (G && Array.isArray(G.spots) && G.spots.length) spotsT = G.spots.map(sp => P.toTile(sp.lat, sp.lng)).filter(q => q && Number.isFinite(q.x) && Number.isFinite(q.y)); }   // 名所の マス（1回 だけ 作る）
    } catch (e) { goal.line = null; goal.n = 0; }
  }
  function refresh(ms, rx, ry, still) {
    env.at = ms;
    const f = forced || {};
    env.hour = typeof f.hour === 'number' ? f.hour : jstHour(ms);
    env.month = Number.isInteger(f.month) ? f.month : jstMonth(ms);
    env.night = nightOf(env.hour, typeof f.hour === 'number' ? '' : nightQ);
    env.band = band(env.night);
    env.calm = typeof f.calm === 'boolean' ? f.calm : calmNow();
    env.bird = birdOf(env.month);
    if (ret === null) { const G = game(); if (G && G.state && Array.isArray(G.spots) && G.spots.length) ret = oldVisit(); }   // 前の 記録は 名所の 表の あとに 入る：表が 来て から 決める
    if (ret === false && arriveVis === null && visitN() >= 1) arriveVis = vis;   // この 回に はじめて 着いた
    const on = !plain && (typeof f.spots === 'number' ? f.spots >= 1 : ret === true || (arriveVis !== null && vis - arriveVis >= PLAY_AFTER));
    if (on && !env.on) { fade = 0; nextFly = vis + between(FLY_FIRST); }
    env.on = on;
    const calm = still || env.calm;
    if (!Number.isFinite(rx) || !Number.isFinite(ry)) { stuck.on = false; return; }
    readGoal(rx, ry);
    track(stuck, goal.gid, goal.line ? goal.n : 0, vis);
    const o = once; once = null;
    if (!on || heldNow || bird || !goal.line) return;
    if ((o && o.hint) || stuckDue(stuck, vis)) {   // 進んで いない：お米の 前に 1羽（夜も 出す。動きを へらす 設定・おそい 端末では 止まった 絵）
      stuck.hints++; stuck.hintT = vis; stat.hints++;
      bird = startBird(calm ? 'stand' : 'hint', goal.line, landAt(goal.line, spotsT));
    } else if (!calm && ((o && o.fly) || (env.band < 2 && nextFly !== null && vis >= nextFly))) {   // ときどき 1羽（夜は とばない・夕方と 明け方は 間が 2倍）
      nextFly = vis + between(FLY_EVERY) * (env.band === 1 ? 2 : 1); stat.flights++;
      bird = startBird('fly', goal.line, 0);
    }
  }

  /* 絵の 作りおき（絵・色・つぶの 大きさ・向き ごとに 1枚）。画面の 外の 絵（canvas）が 作れない ときは じかに かく */
  const CACHE_MAX = 64, cache = new Map();
  let makeCanvas = null;   // (w, h) => canvas。画面が ある とき だけ（下の start で 入れる。確かめ では setCanvas で 入れる）
  const NOCOAT = ['#000', '#000'];
  function sprite(ctx, name, cx, bottom, u, o, flip, coat, ci) {
    const sz = SIZE[name], X = Math.round(cx - sz[0] * u / 2), Y = Math.round(bottom - sz[1] * u);
    if (makeCanvas && typeof ctx.drawImage === 'function') {
      const key = name + '|' + (ci | 0) + '|' + u + '|' + o + '|' + (flip ? 1 : 0);
      let c = cache.get(key);
      if (c === undefined) {
        c = null;
        try { const cv = makeCanvas(sz[0] * u + 2 * o, sz[1] * u + 2 * o), g = cv && cv.getContext ? cv.getContext('2d') : null; if (g) { paint(g, name, o, o, u, o, flip, coat || NOCOAT); c = cv; } } catch (e) { c = null; }
        if (cache.size >= CACHE_MAX) cache.clear();
        cache.set(key, c);
      }
      if (c) { ctx.drawImage(c, X - o, Y - o); return; }
    }
    paint(ctx, name, X, Y, u, o, flip, coat || NOCOAT);
  }
  const seenAt = (x, y, w, h, m) => x > -m && y > -m && x < w + m && y < h + m;

  // pixel.js が 地図を かく こま ごとに 呼ぶ（地面・めいろ・乗り物の すぐ あと。建物・名所・✓ の 印・お米・夜の 色・看板 より 下）。
  //   ox・oy＝地図の ずれ・T＝1マスの 大きさ・w・h＝見えて いる 地図の 大きさ（どれも 端末の px）・now＝こまの 時刻（ms）・rx・ry＝お米の いる マス
  function frame(ctx, ox, oy, T, w, h, dpr, now, calm, slow, rx, ry) {
    if (!ED) return;
    let saved = false;
    try {
      const dt = prevNow && now > prevNow ? now - prevNow : 0;
      prevNow = now;
      clock += Math.min(dt, VIS_STEP);   // エンジンの こま の 時間（かくれて いる 間は こま が 無い。もどった 1こまは 0.25秒 まで）
      const slowDev = forced && typeof forced.slow === 'boolean' ? forced.slow : !!slow, still = !!(calm || slowDev);   // おそい 端末（エンジンの fpsMeter.slow）は 動きを へらす 設定と 同じ あつかい
      if (clock - tickAt >= TICK || env.at < 0) { heldNow = held(); if (!heldNow) vis += clock - tickAt; tickAt = clock; refresh(Date.now(), rx, ry, still); }
      stat.frames++; stat.drawn = 0; stat.pets = 0;
      view.ok = false; view.show = false;
      if (!ctx || !(T > 0) || !(w > 0) || !(h > 0) || !Number.isFinite(ox) || !Number.isFinite(oy)) return;
      const calmAll = still || env.calm;
      view.ok = true; view.ox = ox; view.oy = oy; view.T = T; view.rx = rx; view.ry = ry; view.still = calmAll;
      if (!env.on) { stat.alpha = 0; bird = null; return; }
      if (fade < 1) fade = Math.min(1, fade + Math.min(dt, VIS_STEP) / FADE_MS);
      stat.alpha = fade; view.show = fade > 0;
      if (!(fade > 0)) return;
      if (typeof ctx.save === 'function' && typeof ctx.restore === 'function') { ctx.save(); saved = true; }   // 色・こさを 地図の 絵に 残さない
      const r = dpr > 0 ? dpr : 1, u = Math.max(1, Math.round(BIRD_PX * r)), o = Math.max(1, Math.round(r * 0.75)), ga = typeof ctx.globalAlpha === 'number' ? ctx.globalAlpha : 1;
      ctx.globalAlpha = ga * fade;
      // みちびきの 鳥
      if (bird) {
        if (bird.kind !== 'stand' && calmAll) bird = null;   // とちゅうで 動きを へらす・おそい に 変わった：消す
        else {
          bird.t += bird.kind === 'stand' ? Math.min(dt, VIS_STEP) : Math.min(dt, DT_MAX);
          if (bird.kind !== 'fly' && Number.isFinite(rx) && Math.hypot(rx - bird.rx, ry - bird.ry) > 1) bird.t = Math.max(bird.t, bird.kind === 'hint' ? HINT_UP : STAND_MS - STAND_IN);   // お米が 動きだした：とびたつ（止まった 絵は 消えはじめる）
          const q = birdAt(bird);
          if (q.dx > 0.05) faceX = 1; else if (q.dx < -0.05) faceX = -1;   // たてに 進む 間は 前の 向きの まま
          lastBird = { kind: bird.kind, x: q.x, y: q.y, lift: q.lift, a: q.a, pose: q.pose, dx: q.dx, dy: q.dy, t: bird.t, face: faceX };
          if (q.done) bird = null;
          else {
            const X = ox + q.x * T, Y = oy + q.y * T, name = env.bird + q.pose, flip = faceX < 0;
            if (seenAt(X, Y, w, h, 12 * u) && q.a > 0) {
              ctx.globalAlpha = ga * fade * q.a * 0.22; ctx.fillStyle = '#000'; ctx.fillRect(Math.round(X - 3 * u), Math.round(Y + T * 0.3), 6 * u, u);   // 地面の かげ（高さが 分かる）
              ctx.globalAlpha = ga * fade * q.a;
              sprite(ctx, name, X, Y + T * 0.3 - q.lift * T, u, o, flip);
              stat.drawn++;
            }
          }
        }
      }
    } catch (e) { /* 生きものが 出ない だけ（地図は つづく） */ }
    finally { if (saved) { try { ctx.restore(); } catch (e) { /* 残っても 地図は つづく */ } } }
  }
  // pixel.js が 名所 ごとに 呼ぶ（名所の 絵を かく 前。絵が 画面の 外でも 呼ばれる）。sx・sy・size＝名所の 絵の 左上と 大きさ。どうぶつは 絵の 右下の 外（city-spots.js の 花の 木の 置き場の さらに 右）
  function spot(ctx, id, sx, sy, size, T, dpr, giant, w, h) {
    if (!ED || !ctx || !view.ok || !view.show || !(T > 0) || !(size > 0)) return 0;
    let saved = false;
    try {
      const pet = petOf(id);
      if (!pet) return 0;
      const S = W.nsgCitySpots;
      let L = null;
      try { L = S && typeof S.layout === 'function' ? S.layout(sx, sy, size, T, giant, dpr) : null; } catch (e) { L = null; }
      const r = dpr > 0 ? dpr : 1, u = L && L.u > 0 ? L.u : Math.max(1, Math.round(T / 6.4)), o = Math.max(1, Math.round(r * 0.75));
      const base = L ? L.base : Math.round(sy + size * (giant ? 0.9 : 1)), tw = S && S.SIZE && S.SIZE.tree ? S.SIZE.tree[0] : 7;
      const left = (L && L.tree ? L.tree.x : Math.round(sx + size * (giant ? 0.96 : 1.1))) + (tw + 1) * u, name0 = pet.kind + 'S', cx = left + SIZE[name0][0] * u / 2;
      if (!seenAt(cx, base, w, h, 12 * u)) return 0;
      let st = pets.get(id);
      if (!st) { st = { near: false, greetT: -1e15, seen: 0, ask: greetAsk }; pets.set(id, st); }
      if (st.ask !== greetAsk) { st.ask = greetAsk; st.greetT = clock; stat.greets++; }   // 確かめ用：見えて いる 子が いま あいさつ する
      const sleep = env.band === 2, still = view.still;
      let face = pet.face, name = sleep ? pet.kind + 'Z' : name0, lift = 0;
      if (Number.isFinite(view.rx) && Number.isFinite(view.ry)) {
        const px = view.ox + view.rx * view.T, py = view.oy + view.ry * view.T, d = Math.hypot(px - cx, py - base) / view.T;
        if (d < NEAR && !st.near) {   // お米が 近づいた：前に 会った 子 なら あいさつ（夜・動きを へらす・おそい 端末では 動かない）。はじめて なら 覚える
          st.near = true;
          if (met.has(id)) { if (!sleep && !still && clock - st.greetT >= GREET_GAP) { st.greetT = clock; stat.greets++; } }
          else remember(id);
        } else if (d > FAR && st.near) st.near = false;
        if (!sleep && !still && d < FAR) face = px >= cx ? 1 : -1;   // 近くに いる 間は お米の ほうを 向く
      }
      const tg = clock - st.greetT;
      if (!sleep && !still && tg >= 0 && tg < GREET_MS) {
        if (tg < GREET_HOP * GREET_HOPS) lift = Math.abs(Math.sin(Math.PI * tg / GREET_HOP)) * 3 * u;
        if (Math.floor(tg / 150) % 2) name = pet.kind + 'W';
      }
      if (typeof ctx.save === 'function' && typeof ctx.restore === 'function') { ctx.save(); saved = true; }
      if (fade < 1) ctx.globalAlpha = (typeof ctx.globalAlpha === 'number' ? ctx.globalAlpha : 1) * fade;
      sprite(ctx, name, cx, base - Math.round(lift), u, o, face < 0, COATS[pet.kind][pet.coat], (pet.kind === 'dog' ? 1 : 4) + pet.coat);
      st.seen++; stat.pets++;
      return 1;
    } catch (e) { return 0; }   // どうぶつが 出ない だけ（地図は つづく）
    finally { if (saved) { try { ctx.restore(); } catch (e) { /* 残っても 地図は つづく */ } } }
  }
  function start() {
    if (!ED) return;
    try { load(); } catch (e) { met = new Set(); }
    if (doc && typeof doc.createElement === 'function') makeCanvas = (cw, ch) => { const c = doc.createElement('canvas'); c.width = cw; c.height = ch; return c; };
  }
  start();
  // 確かめ用（画面には 出ない）：時刻・月・動きを へらす・おそい 端末・めぐった 数を 決めて 見る（{ hour, month, calm, slow, spots }）。{ fly: 1 }・{ hint: 1 } を 足すと つぎの 見直しで 1羽 出す・{ greet: 1 } で 見えて いる どうぶつが あいさつ する。force(null) で もどす
  function force(o) {
    forced = o && typeof o === 'object' ? o : null; env.at = -1e15;
    once = forced && (forced.fly || forced.hint) ? { fly: !!forced.fly, hint: !!forced.hint } : null;
    if (forced && forced.greet) greetAsk++;
  }
  return { VER, CITIES, PLAY_AFTER, FADE_MS, DT_MAX, AHEAD, FLY_SPEED, FLY_MS, FLY_BACK, HINT_AHEAD, SPOT_CLEAR, FLY_FIRST, FLY_EVERY, STUCK_MS, HINT_GAP, HINT_MAX, HINT_UP, HINT_MS, STAND_MS, BIRD_PX, PET_MOD, NEAR, FAR, GREET_MS, GREET_GAP, MET_MAX, COATS, ART, SIZE,
    jstHour, jstMonth, nightOf, band, birdOf, rng, hashId, petOf, parse, pack, lineOf, pathAt, landAt, track, stuckDue, startBird, flyAt, hintAt, standAt, paint, frame, spot, force,
    setCanvas: f => { makeCanvas = typeof f === 'function' ? f : null; cache.clear(); }, cacheSize: () => cache.size,
    state: () => ({ ed: ED, key: KEY, kept, plain, nightQ, hour: env.hour, month: env.month, night: env.night, band: env.band, calm: env.calm, on: env.on, kind: env.bird, vis, ret, alpha: stat.alpha,
      frames: stat.frames, drawn: stat.drawn, pets: stat.pets, flights: stat.flights, hints: stat.hints, greets: stat.greets,
      bird: bird ? { kind: bird.kind, t: bird.t } : null, last: lastBird, nextFly, line: goal.line, route: goal.n, stuck: { ...stuck }, met: [...met] }) };
})();
