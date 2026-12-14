// まちの 版（岡崎・安城・碧南）の「かおりちゃんの しぐさ」（運営者の 500案から 226・227・248・234・250・238）。くわしくは docs/city-kaori.md
// ・226 止まって いる と 小さな しぐさ（見回す・のび・足ぶみ・花を 見る・あくび）。1か所 以上 めぐった 人に だけ（はじめての 人の 手本の じゃまを しない）
// ・227 着いた とき、名所の なかま（spots.json の cat）で しぐさ：寺・神社＝おじぎ／公園＝深呼吸／駅＝手を ふる／城・史跡・名所＝見上げる／資料館＝うなずく
// ・248 着いた とき・カードを 取った ときの よろこび：ぴょん・大きく ぴょーん・手を ふる（1.2秒 まで。順に 変わる）
// ・234 進めない とき（さわって いる・転がして いる のに 3.5秒 ほぼ 動かない）：首を かしげて、道すじの 先へ 体を むける（絵 だけ。お米の 場所・道すじは 変えない）。向きは 道すじの 3マス先
// ・250 はじめて 開いた 人に 1回 だけ 手を ふる（字なし。<版>-go:kaori に 覚える。読めない・書けない ときは ふらない）
// ・238 この 回に 3か所 めぐると 足もとに 小さな 花（6か所で 5つ）
// きまり：
// ・顔は 変えない（いつも 笑顔。顔は エンジンの riceMood が 決めた まま。ここは 体の 場所・かたむき・のび ちぢみ と、まわりの 小物 だけ）
// ・字・窓・札・音は 出さない。自分の 時計（予約・くり返し）・通信・入力の 受け口は 持たない。エンジンが お米を かく こま で だけ 動く（ページが かくれて いる 間は 止まる）
// ・「動きを へらす」設定：体は 動かさない。小物 だけ を 同じ 場所で こさ だけ（長さは 同じ）。おそい 端末・白黒の 画面：何も 出さない
// ・転がり だした ら すぐ やめる（0.12秒で もどす）。ねむって いる 間（止まって 12秒 から）は 何も 始めない。こま が 0.25秒 より あいた（かくれて いた・回した）ときは やり直さずに 消す
// 西尾・蒲郡・高浜・幸田 では 読みこまない（読みこまれても 何も しない）
window.nsgCityKaori = (() => {
  'use strict';
  const VER = 1;
  const CITIES = ['okazaki', 'anjo', 'hekinan'];
  // しぐさの 長さ（ms。動きを へらす 設定でも 同じ）
  const DUR = { look: 1600, stretch: 1600, step: 1400, flower: 2200, yawn: 2000,
    bow: 1200, breath: 1200, wave: 1100, lookup: 1200, nod: 1200,
    hop: 900, jump: 900, tilt: 1600, hello: 1400 };
  const IDLE = ['look', 'stretch', 'flower', 'step', 'yawn'];   // 止まって いる 間の しぐさ（この 順に 回す）
  const JOY = ['hop', 'jump', 'wave'];                          // よろこび（この 順に 回す）
  // 名所の なかま → 着いた ときの しぐさ（表に 無い なかま は よろこび だけ）
  const BY_CAT = { temple: 'bow', shrine: 'bow', park: 'breath', beach: 'breath', station: 'wave',
    castle: 'lookup', historic: 'lookup', sight: 'lookup', view: 'lookup', museum: 'nod', art: 'nod', townhall: 'nod' };
  const IDLE_FIRST = 4, IDLE_GAP = 2.5, IDLE_END = 12;   // 止まって から 4秒で 1つめ・終わって 2.5秒 あけて つぎ・12秒（エンジンの ねむり）までに 終わる もの だけ 始める
  const IDLE_NEEDS = 1;         // 止まって いる 間の しぐさを 出す のに いる めぐった 名所の 数
  const WAIT_MS = 2500;         // 着いた・カードを 取った あと、止まる のを 待つ 長さ（それまでに 止まらなければ やめる。操作は 待たせない）
  const CUT_MS = 120;           // 転がり だした とき、しぐさを もどす 長さ
  const GAP_MAX = 250;          // こま が これ より あいたら（かくれて いた・回した）しぐさを 消す
  const TICK = 300;             // カードの 知らせ・めぐった 数の 見直しの 間隔（エンジンの こま の 時間）
  const HELLO_AFTER = 500;      // はじめての あいさつ：お米が 見えて から これ だけ たって から
  const BLOCK = { win: 3500, taps: 3, mov: 2500, far: 0.9, cool: 8000 };   // 進めない：3.5秒の 間に 3回 さわった か 2.5秒 転がした のに、0.9マス より 動いて いない。1回 出したら 8秒 あける
  const FLOWER_STEPS = [[3, 3], [6, 5]];   // この 回に めぐった 数 → 足もとの 花の 数
  const HAND = true;            // 手を ふる とき に 小さな 白い 手を 出す（false：体を ゆらす だけ）
  const PROP_K = 1.25;          // 小物の 1つぶ の 大きさ（お米の 1つぶ の 何倍か。390×844 で 星は 15px・手は 18px ほど）
  const OUT = 'rgba(26,26,26,.82)';   // 小物の ふち（地図の 上で 見分けられる ように。city-spots.js と 同じ）
  const LIM = { d: 8, s0: 0.7, s1: 1.3, r: 0.2 };   // 体の 上下（つぶ）・のび ちぢみ・かたむき（rad）の はば
  const NECK = 21;              // かたむき の 中心：足もと から この つぶ だけ 上（かぶりもの の 下の はし。頭は よこへ 動かない）

  /* ===== ここから 計算 だけ（画面なしで 動く）===== */
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const sstep = t => { const q = clamp(t, 0, 1); return q * q * (3 - 2 * q); };
  const env = (p, a, b) => (p <= 0 || p >= 1 ? 0 : p < a ? sstep(p / a) : p > b ? sstep((1 - p) / (1 - b)) : 1);   // 0 → 1（a まで）→ 1 → 0（b から）
  const bump = (p, a, b) => (p <= a || p >= b ? 0 : Math.sin(Math.PI * (p - a) / (b - a)));
  const TAU = Math.PI * 2;
  // 保存の 字 → もう あいさつ したか。こわれて いる・形が ちがう・版が ちがう ときは false
  function parse(raw) {
    try {
      const o = typeof raw === 'string' && raw ? JSON.parse(raw) : null;
      return !!(o && typeof o === 'object' && !Array.isArray(o) && o.v === VER && o.hi === 1);
    } catch (e) { return false; }
  }
  function pack() { return JSON.stringify({ v: VER, hi: 1 }); }
  const catGesture = cat => (typeof cat === 'string' && Object.prototype.hasOwnProperty.call(BY_CAT, cat) ? BY_CAT[cat] : '');
  const idleKind = i => IDLE[(((i | 0) % IDLE.length) + IDLE.length) % IDLE.length];
  // よろこび：順に 回す。avoid（すぐ 前の しぐさ）と 同じ なら つぎへ
  function joyKind(i, avoid) { const n = JOY.length, k = (((i | 0) % n) + n) % n; return JOY[k] === avoid ? JOY[(k + 1) % n] : JOY[k]; }
  const flowersFor = n => { let k = 0; for (const s of FLOWER_STEPS) if (n >= s[0]) k = s[1]; return k; };
  // 道すじ（マスの 並び [[x, y], …]）の 3マス先が、お米（x, y：マス）から 見て どちら か。{ x: -1・0・1, y: -1・0・1 }
  function dirOf(path, x, y) {
    try {
      if (!Array.isArray(path) || path.length < 2 || !Number.isFinite(x) || !Number.isFinite(y)) return { x: 0, y: 0 };
      const c = path[Math.min(3, path.length - 1)];
      if (!Array.isArray(c) || !Number.isFinite(c[0]) || !Number.isFinite(c[1])) return { x: 0, y: 0 };
      const dx = c[0] + 0.5 - x, dy = c[1] + 0.5 - y;
      return { x: Math.abs(dx) < 0.3 ? 0 : dx > 0 ? 1 : -1, y: Math.abs(dy) < 0.3 ? 0 : dy > 0 ? 1 : -1 };
    } catch (e) { return { x: 0, y: 0 }; }
  }
  // 進めない かの 見はり。b：{ t0, x0, y0, taps, last, mov, cool }。tapT＝さいごに さわった 時刻（0＝なし。変わったら 1回）・moving＝転がって いる。進めない と 決めた こま で true
  function blockNew() { return { t0: -1, x0: 0, y0: 0, taps: 0, last: 0, mov: 0, cool: -1e15 }; }
  function blockStep(b, now, dt, x, y, tapT, moving) {
    if (!b || !Number.isFinite(now) || !Number.isFinite(x) || !Number.isFinite(y)) return false;
    const anchor = () => { b.t0 = now; b.x0 = x; b.y0 = y; b.taps = 0; b.mov = 0; };
    if (b.t0 < 0 || now < b.t0) { anchor(); b.last = tapT || 0; return false; }
    if (tapT && tapT !== b.last) b.taps++;
    b.last = tapT || 0;
    if (moving) b.mov += clamp(dt || 0, 0, 100);
    if (Math.hypot(x - b.x0, y - b.y0) > BLOCK.far) { anchor(); return false; }   // 進んで いる
    if (now - b.t0 < BLOCK.win) return false;
    const hit = (b.taps >= BLOCK.taps || b.mov >= BLOCK.mov) && now - b.cool >= BLOCK.cool;
    anchor();
    if (hit) b.cool = now;
    return hit;
  }
  // しぐさの 形（p：0〜1）。dir：{ x, y }（花・かしげ の 向き）。返す もの：体の 上下 dy（つぶ。上が −）・のび sx・sy（足もとを 動かさない）・かたむき rot（rad。頭の 下 NECK を 動かさずに ゆれる）・小物 props [[名前, x, y, こさ, 大きさ]]（x・y は 足もと から の つぶ）
  // よこ へは ずらさない・回さない：カードで かわった すがた（かぶりもの。gotouchi-cards.js が 別の 絵に かく）は 上下に しか ついて 来られない ので、頭の 場所を よこへ 動かさない
  function pose(kind, p, dir) {
    const q = clamp(Number(p) || 0, 0, 1), d = dir && dir.x ? (dir.x < 0 ? -1 : 1) : 1;
    let dy = 0, sx = 1, sy = 1, rot = 0;
    const props = [];
    if (kind === 'look') { rot = 0.14 * Math.sin(TAU * q); }
    else if (kind === 'stretch') { const e = env(q, 0.3, 0.75), o = bump(q, 0.8, 1); sy = 1 + 0.14 * e - 0.04 * o; sx = 1 - 0.07 * e + 0.03 * o; }
    else if (kind === 'step') { const s = Math.sin(2 * TAU * q); dy = -2.2 * Math.abs(s); rot = 0.07 * s; }
    else if (kind === 'flower') { const e = env(q, 0.25, 0.8); rot = d * 0.15 * e; sy = 1 - 0.05 * e; props.push(['flower', d * 17, 0, env(q, 0.15, 0.85), 0.5 + 0.5 * sstep(q / 0.25)]); }
    else if (kind === 'yawn') {
      const e = env(q, 0.35, 0.7); rot = -0.08 * e; sy = 1 + 0.09 * e; sx = 1 + 0.03 * e;
      for (let i = 0; i < 3; i++) { const t = (q - 0.3 - i * 0.14) / 0.4; if (t > 0 && t < 1) props.push(['puff', 15 + i * 2 + 3 * t, -15 - 8 * t, Math.sin(Math.PI * t), 0.7 + 0.5 * t]); }
    }
    else if (kind === 'bow') { const e = env(q, 0.3, 0.7); sy = 1 - 0.2 * e; sx = 1 + 0.05 * e; }
    else if (kind === 'breath') {
      const e = env(q, 0.45, 0.6); sx = 1 + 0.1 * e - 0.03 * bump(q, 0.7, 1); sy = 1 + 0.1 * e - 0.03 * bump(q, 0.7, 1);
      const t = (q - 0.58) / 0.4; if (t > 0 && t < 1) { const a = Math.sin(Math.PI * t); props.push(['puff', 14 + 6 * t, -12 - 2 * t, a, 0.7 + 0.4 * t], ['puff', -14 - 6 * t, -12 - 2 * t, a, 0.7 + 0.4 * t]); }
    }
    else if (kind === 'wave' || kind === 'hello') {
      const e = env(q, 0.12, 0.88), s = Math.sin(3 * TAU * q); rot = 0.1 * s * e; dy = -0.6 * Math.abs(s) * e;
      if (HAND) props.push(['hand', 15 + 2 * s, -13 - 1.5 * Math.abs(Math.cos(3 * TAU * q)), e, 1]);
    }
    else if (kind === 'lookup') { const e = env(q, 0.3, 0.75); sy = 1 + 0.1 * e; sx = 1 - 0.04 * e; dy = -1 * e; props.push(['star', 19, -27, bump(q, 0.2, 0.9), 0.6 + 0.4 * e], ['star', -19, -24, bump(q, 0.3, 1), 0.5 + 0.3 * e]); }
    else if (kind === 'nod') { const e = env(q, 0.2, 0.8); sy = 1 - 0.1 * Math.abs(Math.sin(2 * TAU * q)) * e; rot = 0.05 * e; }
    else if (kind === 'hop') {
      const a = bump(q, 0, 0.58), b = bump(q, 0.62, 1), land = bump(q, 0.52, 0.68) + bump(q, 0.92, 1) * 0.5;
      dy = -5 * a - 2.5 * b; sy = 1 + 0.06 * (a + b) - 0.1 * land; sx = 1 - 0.03 * (a + b) + 0.06 * land;
      props.push(['star', -19, -20, bump(q, 0.05, 0.6), 0.6 + 0.4 * a], ['star', 19, -23, bump(q, 0.15, 0.75), 0.6 + 0.4 * a]);
    }
    else if (kind === 'jump') {
      const c = bump(q, 0, 0.25), a = bump(q, 0.2, 0.82), land = bump(q, 0.78, 1);
      dy = -7.5 * a; sy = 1 - 0.12 * c + 0.1 * a - 0.12 * land; sx = 1 + 0.06 * c - 0.05 * a + 0.07 * land;
      props.push(['star', 19, -24, bump(q, 0.25, 0.9), 0.5 + 0.5 * a], ['star', -19, -19, bump(q, 0.35, 1), 0.5 + 0.4 * a]);
    }
    else if (kind === 'tilt') {
      const a = bump(q, 0, 0.4), e = q < 0.45 ? 0 : env((q - 0.45) / 0.55, 0.27, 0.73), v = dir && dir.y ? (dir.y < 0 ? -1 : 1) : 0, side = dir && dir.x ? 1 : 0.3;
      rot = -d * 0.16 * a + d * 0.14 * e * side;
      if (v) { sy = 1 - v * 0.06 * e; if (v < 0 && !(dir && dir.x)) dy = -1 * e; }
      for (let i = 0; i < 3; i++) props.push(['dot', 15 + i * 3.5, -20 - i * 3, clamp((q - 0.05 - i * 0.1) / 0.08, 0, 1) * (q > 0.4 ? clamp((0.5 - q) / 0.1, 0, 1) : 1), 1]);
    }
    else return null;
    return { dy: clamp(dy, -LIM.d, LIM.d), sx: clamp(sx, LIM.s0, LIM.s1), sy: clamp(sy, LIM.s0, LIM.s1), rot: clamp(rot, -LIM.r, LIM.r), props: props.filter(r => r[3] > 0.02) };
  }
  // 動きを へらす 設定：体は 動かさない。小物は まん中の 形の 場所で、こさ だけ（出て 消える）
  function calmPose(kind, p) {
    const m = pose(kind, 0.5, null), q = clamp(Number(p) || 0, 0, 1);
    if (!m) return null;
    const src = kind === 'yawn' ? pose(kind, 0.6, null) : kind === 'breath' ? pose(kind, 0.78, null) : kind === 'tilt' ? pose(kind, 0.3, null) : kind === 'hop' ? pose(kind, 0.3, null) : m;
    const a = Math.sin(Math.PI * q);
    return { dy: 0, sx: 1, sy: 1, rot: 0, props: src.props.map(r => [r[0], r[1], r[2], a, r[4]]).filter(r => r[3] > 0.02) };
  }
  // 小物の 絵（1字 ＝ 1つぶ。字・ロゴは 無い）
  const ART = {
    flower: { rows: ['.PP.PP.', '.PPYPP.', '..YYY..', '.PPYPP.', '.PP.PP.', '...G...', '..GG...', '...G...'], pal: { P: '#ffa8c8', Y: '#ffd54f', G: '#3f9a4a' } },
    flowerW: { rows: ['.PP.PP.', '.PPYPP.', '..YYY..', '.PPYPP.', '.PP.PP.', '...G...', '...GG..', '...G...'], pal: { P: '#fffdf4', Y: '#f0a030', G: '#3f9a4a' } },
    flowerY: { rows: ['.PP.PP.', '.PPYPP.', '..YYY..', '.PPYPP.', '.PP.PP.', '...G...', '..GG...', '...G...'], pal: { P: '#ffd54f', Y: '#e8523a', G: '#3f9a4a' } },
    puff: { rows: ['.WW.', 'WWWW', 'WWWW', '.WW.'], pal: { W: '#ffffff' } },
    hand: { rows: ['..WW..', '.WWWW.', 'WWWWWW', 'WWWWWW', '.WWWW.', '..WW..'], pal: { W: '#fffdf4' } },
    star: { rows: ['..Y..', '..Y..', 'YYWYY', '..Y..', '..Y..'], pal: { Y: '#ffd54f', W: '#fffdf4' } },
    dot: { rows: ['WW', 'WW'], pal: { W: '#ffffff' } },
  };
  // 絵を よこの 並び [x, y, 長さ, 色] に（こま ごとに 字を 読まない）
  const RUNS = {}, SIZE = {};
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
    RUNS[k] = out; SIZE[k] = [Math.max(...ART[k].rows.map(r => r.length)), ART[k].rows.length];
  }
  // 足もとの 花の 置き場（足もと から の つぶ。お米の よこ と 手前。お米の 顔には かからない）
  const BED = [[-16, 1, 'flower'], [16, 2, 'flowerW'], [-10, 4, 'flowerY'], [11, 5, 'flower'], [-21, 4, 'flowerW']];
  function paint(ctx, runs, X, Y, k, o) {
    ctx.fillStyle = OUT;
    for (const r of runs) ctx.fillRect(Math.round(X + r[0] * k) - o, Math.round(Y + r[1] * k) - o, Math.ceil(r[2] * k) + 2 * o, Math.ceil(k) + 2 * o);
    for (const r of runs) { ctx.fillStyle = r[3]; ctx.fillRect(Math.round(X + r[0] * k), Math.round(Y + r[1] * k), Math.ceil(r[2] * k), Math.ceil(k)); }
  }
  // 小物を 1つ かく。x・y：足もと から の つぶ（u）。花は 根もと・ほかは まん中 を その 点に
  function prop(ctx, name, hx, foot, u, r, o, ga) {
    const runs = RUNS[name], sz = SIZE[name];
    if (!runs) return 0;
    const k = Math.max(1, u * PROP_K * r[4]), w = sz[0] * k, h = sz[1] * k, X = hx + r[1] * u - w / 2, Y = foot + r[2] * u - (name.indexOf('flower') === 0 ? h : h / 2);
    ctx.globalAlpha = ga * clamp(r[3], 0, 1);
    paint(ctx, runs, X, Y, k, o);
    return 1;
  }

  /* ===== ここから 画面（3つの まちの 版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' && CITIES.includes(W.NSG_EDITION.id) ? W.NSG_EDITION.id : '';
  const KEY = ED + '-go:kaori';
  let cur = null;        // いまの しぐさ { kind, t0, dur, dir, cut, force }
  let queue = [];        // 待って いる しぐさ [{ kind, until }]（着いた・カード・進めない。止まる のを 待つ）
  let open = false;      // 体の 動かし（ctx.save）が 開いた まま か
  let prev = 0, clock = 0, tickAt = 0, heroMs = 0;
  let idleI = 0, joyI = 0, idleNext = IDLE_FIRST, idlePrev = 0, visited = 0, session = 0, forcedN = null, forcedCalm = null, forcedFast = false;
  let wrapped = false, cardText = '', cardOn = false, acted = false, x0 = null, y0 = null;
  let bedN = 0, bedAt = 0;
  let hello = 'new';     // はじめての あいさつ：new（まだ 見て いない）→ due（出す）→ done
  const block = blockNew();
  const stat = { frames: 0, props: 0, moved: 0, up: 0, log: [], bed: 0 };
  let makeCanvas = null; // (w, h) => canvas。画面が ある とき だけ（下の start で 入れる。テストは setCanvas で 入れる）
  const bedCache = new Map();
  const game = () => (W && W.nishioGo) || null;
  const visitN = () => { try { const G = game(); return G && G.state && G.state.visits ? Object.keys(G.state.visits).length : 0; } catch (e) { return 0; } };
  function begin(kind, now, dir) {
    if (!DUR[kind]) return false;
    cur = { kind, t0: now, dur: DUR[kind], dir: dir || { x: 0, y: 0 }, cut: 0 };
    stat.log.push(kind); if (stat.log.length > 40) stat.log.shift();
    return true;
  }
  function reset() { cur = null; queue = []; }
  function push(kind, now) { if (queue.length < 3 && DUR[kind]) queue.push({ kind, until: now + WAIT_MS + queue.length * 1300 }); }
  const idleNow = () => !!cur && IDLE.indexOf(cur.kind) >= 0;
  const yieldIdle = now => { if (idleNow() && !cur.cut) cur.cut = now; };   // 止まって いる 間の しぐさ は、着いた・カード の しぐさ に ゆずる（0.12秒で もどす）
  // 着いた（各版の game.js の checkinSpot・checkinDetour が true を 返した あと）。was＝着く 前から めぐった 名所 だったか
  function arrived(id, was) {
    if (!ED) return '';
    try {
      const G = game(), s = G && Array.isArray(G.spots) ? G.spots.find(v => v && v.id === id) : null;
      const g = catGesture(s && s.cat), now = prev;
      if (!was) session++;
      queue = [];   // 前の 待ち は すてる（着いた しぐさを 先に）
      yieldIdle(now);
      if (g) push(g, now);
      push(joyKind(joyI++, g), now);
      return g;
    } catch (e) { return ''; }
  }
  // カードを 取った（めいろの 間の 小さな 知らせ #gcEarned が 出た。gotouchi-cards.js は さわらない）
  function card() {
    if (!ED || queue.length || (cur && !idleNow())) return false;   // 着いた しぐさ の とちゅう・待ち が ある：かさねない
    yieldIdle(prev); push(joyKind(joyI++, ''), prev);
    return true;
  }
  function pollCard() {
    try {
      const el = doc && doc.getElementById ? doc.getElementById('gcEarned') : null;
      const on = !!(el && el.hidden === false), text = on && typeof el.textContent === 'string' ? el.textContent : '';
      const fresh = on && (text.indexOf('🎴') === 0 || text.indexOf('✨') === 0) && (!cardOn || text !== cardText);
      cardOn = on; cardText = text;
      if (fresh) card();
    } catch (e) { /* よろこびが 出ない だけ */ }
  }
  // はじめての あいさつ を 出して よいか 決める（名所の 表が 来て から。前の 記録は 表の あとに 入る）
  function helloCheck() {
    const G = game();
    if (!G || !G.state || !Array.isArray(G.spots) || !G.spots.length) return;
    if (visitN() > 0) { hello = 'done'; return; }   // もう めぐった 名所が ある 人：はじめて では ない
    let seen = true;
    try { const s = W.localStorage; seen = s ? parse(s.getItem(KEY)) : true; } catch (e) { seen = true; }   // 読めない 端末：出さない（何回も 出さない ため）
    hello = seen ? 'done' : 'due';
  }
  function helloSave() {
    try { const s = W.localStorage; if (!s) return false; s.setItem(KEY, pack()); return parse(s.getItem(KEY)); } catch (e) { return false; }
  }
  function bed(ctx, hx, foot, u, o, n, a) {
    const k = Math.max(1, Math.round(u * 1.1)), ga = ctx.globalAlpha;
    ctx.globalAlpha = (typeof ga === 'number' ? ga : 1) * a;
    const key = n + '|' + k + '|' + o + '|' + Math.round(u * 100);
    let c = bedCache.get(key);
    if (c === undefined && makeCanvas && typeof ctx.drawImage === 'function') {
      c = null;
      try {
        const x0b = Math.floor(-21 * u - 4 * k) - o, x1b = Math.ceil(16 * u + 4 * k) + o, y0b = Math.floor(1 * u - 8 * k) - o, y1b = Math.ceil(5 * u) + o;
        const cv = makeCanvas(x1b - x0b, y1b - y0b), g = cv && cv.getContext ? cv.getContext('2d') : null;
        if (g) { for (let i = 0; i < n; i++) { const b = BED[i]; paint(g, RUNS[b[2]], b[0] * u - 3.5 * k - x0b, b[1] * u - 8 * k - y0b, k, o); } c = { cv, dx: x0b, dy: y0b }; }
      } catch (e) { c = null; }
      if (bedCache.size >= 8) bedCache.clear();
      bedCache.set(key, c);
    }
    if (c) ctx.drawImage(c.cv, Math.round(hx) + c.dx, Math.round(foot) + c.dy);
    else for (let i = 0; i < n; i++) { const b = BED[i]; paint(ctx, RUNS[b[2]], Math.round(hx) + b[0] * u - 3.5 * k, Math.round(foot) + b[1] * u - 8 * k, k, o); }
    ctx.globalAlpha = ga;
    stat.bed = n;
  }
  // pixel.js が お米を かく すぐ 前に 呼ぶ。hx・by：お米の まん中（canvas の px）・foot：足もとの 高さ・u：1つぶ・now：こまの 時刻
  // stop：止まって いる・idle：止まって から の 秒・asleep：ねむって いる・calm：動きを へらす・skip：おそい 端末 か 白黒・x・y：お米の マス・tapT：さいごに さわった 時刻・path：道すじ
  // 体を 動かす ときは ctx.save して 動かし、頭の 上が 上がった 量（数）を 返す（pixel.js は お米を かいた あと heroEnd を 呼ぶ）。動かさない こま は null
  function hero(ctx, hx, by, foot, u, dpr, now, stop, idle, asleep, calm, skip, x, y, tapT, path) {
    if (!ED || !ctx) return null;
    if (open) { open = false; try { ctx.restore(); } catch (e) { /* もどせなくても つづく */ } }   // 前の こま が とちゅうで 止まった：動かし を のこさない
    let saved = false;
    try {
      const dt = prev && now > prev ? now - prev : 0;
      prev = now; stat.frames++; stat.props = 0; stat.moved = 0; stat.bed = 0; stat.up = 0;
      if (!wrapped) wrap();   // 読む 順が ちがって ゲームが あとから 来た とき
      if (dt > GAP_MAX) cur = null;   // かくれて いた・回した・こま が とんだ：とちゅう から やり直さない（待って いる しぐさ は のこす。待ち の 時間が 切れて いれば 下で すてる）
      const step = Math.min(dt, GAP_MAX);
      clock += step; heroMs += step;
      if (!(u > 0) || !Number.isFinite(hx) || !Number.isFinite(by) || !Number.isFinite(foot)) { reset(); return null; }
      if (typeof forcedCalm === 'boolean') calm = forcedCalm;
      if (forcedFast) skip = false;
      // さわった・動いた（はじめての あいさつ は その 前に だけ）
      if (x0 === null && Number.isFinite(x)) { x0 = x; y0 = y; }
      if (!acted && (tapT || (x0 !== null && Math.hypot(x - x0, y - y0) > 0.3))) acted = true;
      if (clock - tickAt >= TICK || !tickAt) { tickAt = clock || 1; visited = visitN(); pollCard(); if (hello === 'new') helloCheck(); }
      if (hello !== 'done' && acted) hello = 'done';
      if (skip) { reset(); return null; }   // おそい 端末・白黒の 画面：何も 出さない
      if (blockStep(block, clock, step, x, y, tapT, !stop) && !cur && !queue.length) push('tilt', now);
      // いまの しぐさ：終わった・転がり だした
      if (cur && asleep && !cur.force) cur = null;   // ねむった（エンジンの ねむり を じゃま しない）
      if (cur) {
        if (now - cur.t0 >= cur.dur || now < cur.t0) cur = null;
        else if (!stop && !cur.cut) cur.cut = now;
        if (cur && cur.cut && now - cur.cut >= CUT_MS) cur = null;
      }
      // つぎの しぐさ（止まって いる とき だけ 始める）
      while (queue.length && now > queue[0].until) queue.shift();   // 待ち が 切れた（止まらなかった）
      if (!cur && stop) {
        if (queue.length && (!asleep || queue[0].force)) { const q = queue.shift(); begin(q.kind, now, q.kind === 'tilt' ? dirOf(path, x, y) : null); if (cur && q.force) cur.force = true; }   // ねむって いる 間は 始めない（待ち が 切れたら すてる）
        else if (hello === 'due' && heroMs >= HELLO_AFTER) { hello = 'done'; if (helloSave()) begin('hello', now, null); }   // 覚えられた とき だけ ふる
        else if (!asleep && visited >= IDLE_NEEDS && idle >= idleNext && idle + DUR[idleKind(idleI)] / 1000 <= IDLE_END) {
          const kind = idleKind(idleI++);
          begin(kind, now, kind === 'flower' ? { x: idleI % 2 ? 1 : -1, y: 0 } : null);
          idleNext = idle + DUR[kind] / 1000 + IDLE_GAP;
        }
      }
      if (idle < idlePrev) idleNext = IDLE_FIRST;   // 動いて 止まり直した
      idlePrev = idle;
      const o = Math.max(1, Math.round((dpr > 0 ? dpr : 1) * 0.75)), ga0 = typeof ctx.globalAlpha === 'number' ? ctx.globalAlpha : 1;
      // 足もとの 花（止まって 0.6秒 から 0.4秒で うっすら 出る。こさ だけ）
      const nf = flowersFor(typeof forcedN === 'number' ? forcedN : session);
      if (nf !== bedN) { bedN = nf; bedAt = clock; }   // 数が ふえた：その 分も うっすら から
      if (nf && stop && idle > 0.6) bed(ctx, hx, foot, u, o, nf, Math.min(clamp((idle - 0.6) / 0.4, 0, 1), clamp((clock - bedAt) / 400, 0, 1)));
      if (!cur) return null;
      const p = (now - cur.t0) / cur.dur, P = calm ? calmPose(cur.kind, p) : pose(cur.kind, p, cur.dir);
      if (!P) { cur = null; return null; }
      const k = cur.cut ? clamp(1 - (now - cur.cut) / CUT_MS, 0, 1) : 1;
      for (const r of P.props) stat.props += prop(ctx, r[0], hx, foot, u, [r[0], r[1], r[2], r[3] * k, r[4]], o, ga0);
      ctx.globalAlpha = ga0;
      const dy = P.dy * u * k, sx = 1 + (P.sx - 1) * k, sy = 1 + (P.sy - 1) * k, rot = P.rot * k;
      if (calm || (!dy && sx === 1 && sy === 1 && !rot)) return null;
      if (![dy, sx, sy, rot].every(Number.isFinite) || typeof ctx.save !== 'function' || typeof ctx.restore !== 'function') return null;
      const neck = foot - NECK * u;   // 頭の 下（ここを よこへ 動かさずに かたむく）。のび ちぢみ は 足もとを 動かさない
      ctx.save(); saved = true;
      ctx.translate(hx, neck + dy); if (rot) ctx.rotate(rot); ctx.translate(0, foot - neck); if (sx !== 1 || sy !== 1) ctx.scale(sx, sy); ctx.translate(-hx, -foot);
      open = true; stat.moved = 1;
      const up = -dy + (sy - 1) * 2 * Math.max(0, foot - by);   // 頭の 上が 上がった 量（px）。pixel.js が タップの のび（riceTapUp）に 足す：かぶりもの が 頭に ついて 来る
      stat.up = Number.isFinite(up) ? up : 0;
      return stat.up;
    } catch (e) {
      if (saved && !open) { try { ctx.restore(); } catch (e2) { /* のこっても つぎの こま で もどす */ } }
      if (open) { open = false; try { ctx.restore(); } catch (e2) { /* 同じ */ } }
      return null;   // しぐさが 出ない だけ（地図は つづく）
    }
  }
  // pixel.js が お米を かいた すぐ あとに 呼ぶ（hero が 数を 返した こま だけ）
  function heroEnd(ctx) {
    if (!open) return false;
    open = false;
    try { ctx.restore(); } catch (e) { return false; }
    return true;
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
        try { was = !!(G.state && G.state.visits && Object.prototype.hasOwnProperty.call(G.state.visits, id)); } catch (e) { was = false; }
        const r = orig.apply(this, arguments);
        if (r === true) { try { arrived(id, was); } catch (e) { /* しぐさが 出ない だけ */ } }
        return r;
      };
    }
    wrapped = true;
    return true;
  }
  // 確かめ用（画面には 出ない）：しぐさを すぐ 始める（kind）・花の 数（n）・動きを へらす（calm）・おそい 端末の 見分け を 見ない（fast）を 決める。force(null) で もどす
  function force(o) {
    if (!o || typeof o !== 'object') { forcedN = null; forcedCalm = null; forcedFast = false; reset(); return false; }
    if (typeof o.fast === 'boolean') forcedFast = o.fast;   // おそい 端末の 見分け を 見ない（確かめの 機械は おそい）
    if (typeof o.n === 'number') forcedN = o.n;
    if (typeof o.calm === 'boolean') forcedCalm = o.calm;
    if (typeof o.kind === 'string' && DUR[o.kind]) { queue = []; cur = null; queue.push({ kind: o.kind, until: prev + 60000, force: true }); return true; }
    return false;
  }
  function start() {
    if (!ED) return;
    try { wrap(); } catch (e) { /* 着いた しぐさ は 出ない（ほかは 出る） */ }
    if (doc && typeof doc.createElement === 'function') makeCanvas = (cw, ch) => { const c = doc.createElement('canvas'); c.width = cw; c.height = ch; return c; };
  }
  start();
  return { VER, CITIES, DUR, IDLE, JOY, BY_CAT, IDLE_FIRST, IDLE_GAP, IDLE_END, IDLE_NEEDS, WAIT_MS, CUT_MS, GAP_MAX, HELLO_AFTER, BLOCK, FLOWER_STEPS, HAND, LIM, NECK, ART, SIZE, BED,
    parse, pack, catGesture, idleKind, joyKind, flowersFor, dirOf, blockNew, blockStep, pose, calmPose, hero, heroEnd, arrived, card, wrap, force,
    setCanvas: f => { makeCanvas = typeof f === 'function' ? f : null; bedCache.clear(); },
    state: () => ({ ed: ED, key: KEY, cur: cur ? cur.kind : '', p: cur ? (prev - cur.t0) / cur.dur : 0, queue: queue.map(q => q.kind), open, hello, acted, visited, session, wrapped,
      frames: stat.frames, props: stat.props, moved: stat.moved, up: stat.up, bed: stat.bed, log: stat.log.slice(), cache: bedCache.size }) };
})();
