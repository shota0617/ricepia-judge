// まちの 版（岡崎・安城・碧南）の「ころがして ひろう」（2026-12-14）。くわしくは docs/city-roll.md
// ・道すじの 米つぶ：いまの 行き先への 道すじ（エンジンの mzRt.path）に そって、白い 米つぶに 金の ふち の 小さな つぶを ならべる（ななめに 寝た 形。エンジンの 白い ごはんつぶ（たての 四角）・旅コイン（金の 丸）・行き止まりの 金の米つぶ（金の 丸）とは 形・色が ちがう）。
//   マスの まん中（旅コイン nishio-go/adventure.js の 置き場）には 置かず、その 間に 2つ ずつ。転がる・タップで 歩く・押して 転がる、どれでも 上を 通ると ひろう（ぽん と 小さく はじける。字なし）。行き先を 変えたら 新しい 道すじに ならべ直す。ひろった つぶは 同じ 道では もう 出ない
// ・うかぶ つぶ：ところどころ 高く うかんで いて（かげ つき）、とんで いる 間 だけ ひろえる。ひろえなかった うかぶ つぶは、着いた ときに ぜんぶ ひとりでに もらえる（とべない 人も 何も 失わない）。
//   「動きを へらす」設定では うかぶ つぶは 出さない（ぜんぶ 地面）
// ・着いた とき：その 道で ひろった つぶが お米の まわりへ はじける（1.2秒 まで・カンバス だけ・窓・札・字なし）。通りすぎた うかぶ つぶを ぜんぶ ひろって 着いたら、金色で 大きく はじける。
//   おそい・ぶつかった・ひろい残した ことで へる 物は 無い（時間・点・順位は 出さない）
// ・音：ひろった ときの ごく 短い 音（0.05秒・小さい）。音の 出口は city-sound.js と 同じ 借り方（BGM が 動かして いる エンジンの 出口を 借りる だけ・作らない・起こさない・🔇／さわる 前／かくれて いる 間は 鳴らさない）。
//   着いた 音・カードの 音・そろった 音が 鳴って いる 間と、着いて から 1.5秒は 鳴らさない（ゆずる）
// ・保存は 使わない（開いて いる 間 だけ 覚える）。画面の 部品（DOM）・通信・外の 絵は 無い。自分の こまは 回さない（エンジンの こまに 乗る）
// ・西尾・蒲郡・高浜・幸田 では 読みこまない（読みこまれても 何も しない）
window.nsgCityRoll = (() => {
  'use strict';
  const VER = 1;
  const CITIES = ['okazaki', 'anjo', 'hekinan'];
  const START_MS = 3000;      // 開いて から 3秒は 出さない（はじめの 数秒を ちらかさない。1か所めに すぐ 着いた 人は 2か所めへの 道から）
  const START_MOVE = 1;       // お米が はじめの 場所から 1マス 動く までは 出さない（まだ さわって いない 人の 画面・「タップ！」の 手本は 今まで どおり）
  const R_GET = 0.95;         // ひろえる 近さ（地図の マス。道すじの 筒の 中を 通れば かならず とどく）
  const AIR_H = 0.25;         // これより 高く うかんで いる 間は「とんで いる」（地図の マス）。どの はね でも この 高さを こえて いる 間は ひろえる：ちょこん（いちばん 上で 0.44・どの 重さでも）・旅コインの 3つめの はずみ（0.35）・強い 当たりの はね など。旅コインの ふつうの はずみ（0.23）・生け垣の ぽよん では とどかない
  const WARP = 4.5;           // 1こまで これより 動いたら ひとっとび（間の つぶは ひろわない）
  const FLOAT_MOD = 6;        // うかぶ つぶの わりあい（ならびの 6つに 1つ ほど。場所で 決まる）
  const FLOAT_FROM = 5;       // ならべた ときの 手前 5つは うかべない（目の 前に いきなり 出さない）
  const FLOAT_UP = 0.62;      // うかぶ 高さ（マス）
  const SKIP_END = 1;         // 道すじの おわりの マス（名所の 絵・カードの 印の そば）には 置かない
  const NEAR_KEEP = 4.5;      // 道すじから 外れた 地面の つぶも、お米の そば（マス）に ある 間は 残す（歩きの 絵が 追いつく 前に 消さない）
  const LEFT_MAX = 12;        // 通りすぎた うかぶ つぶを 地図に 残す 数
  const LEG_MAX = 3;          // 覚えて おく 道（行き先）の 数
  const GRAIN_MAX = 240;      // 1つの 道に ならべる つぶの 上限
  const DRAW_MAX = 40, DRAW_MAX_SLOW = 20;   // 1こまに 描く つぶの 上限（おそい 端末は 半分）
  const FADE_MS = 300;        // つぶが 出る ときの こさ（大きさは 変えない）
  const POP_MS = 240, POP_MAX = 12;
  const BURST_MS = 1200;      // 着いた ときの はじけ（「動きを へらす」でも 同じ 長さ）
  const BURST_N = 24, BURST_N_GOLD = 30, BURST_N_SLOW = 6;
  const DEMO_PX = 76, DEMO_PY = 124;   // 「タップ！」の 手本の 指先（画面の 点・CSS px）から 横 76px・たて 124px の 中には 描かない（大きい 手の 絵 60×70px と 札「タップ！」146×58px が 上・下 どちらに 出ても 入る）
  const QUIET_MS = 1500;      // 着いて から 音を 鳴らさない 長さ（着いた 音に ゆずる）
  const BLIP = { wave: 'sine', len: 0.05, peak: 0.018, gap: 60, chain: 700, notes: [880, 987.77, 1108.73, 1318.51, 1479.98], air: 1760, airPeak: 0.024 };   // ひろった 音：つづけて ひろうと 1つずつ 上がる（5つめ から は 同じ 高さ）。うかぶ つぶは 高い 1音
  const COL = { out: '#5a3a00', rim: '#f0b400', rice: '#fffaf0', gold: '#ffc928', hi: '#ffffff', straw: '#f3e2a0', strawOut: '#7a6a3a', white: '#fffdf4', shade: 'rgba(0,0,0,.28)' };
  // 米つぶの 絵（1字 ＝ 1つぶ。O＝外の ふち・G＝金の ふち・Y＝中の 色・W＝てかり）。ななめに 寝た 白い 米つぶに 金の ふち（エンジンの 白い ごはんつぶ は たての 四角・金の米つぶ と 旅コイン は 金の 丸）
  const ART = ['...OOO..', '..OGGGO.', '.OGWYYGO', 'OGYYYGO.', '.OGGGO..', '..OOO...'];
  const AW = 8, AH = 6;
  // 色の 組：r＝道の つぶ（白に 金の ふち）・s＝はじけ（わら色）・g＝きれいに 走れた ときの はじけ（金）
  const PAL = { r: { O: COL.out, G: COL.rim, Y: COL.rice, W: COL.hi }, s: { O: COL.strawOut, G: '#d9c27a', Y: COL.straw, W: COL.white }, g: { O: COL.out, G: '#e09a00', Y: COL.gold, W: '#fff6c2' } };

  /* ===== ここから 計算 だけ（画面なしで 動く）===== */
  const fin = v => typeof v === 'number' && Number.isFinite(v);
  const okCell = c => Array.isArray(c) && Number.isInteger(c[0]) && Number.isInteger(c[1]) && Math.abs(c[0]) < 1e6 && Math.abs(c[1]) < 1e6;
  const hash = (X, Y) => (((X * 73856093) ^ (Y * 19349663)) >>> 0) % 997;
  // 道すじ（めいろの マス [cx, cy] の 列。お米の いる マス から）→ つぶの 置き場の 列。となりあう マスの まん中の 間を 3つに 分けた 2か所（まん中から 1マス ぶん ずつ）。
  // マスの まん中には 置かない：そこは「旅コイン」（nishio-go/adventure.js。道すじの 先 5マスの まん中）の 置き場 なので、重ねない。
  // 鍵は マスの 6分の1 の 番号（道すじが 変わっても・逆から 来ても 同じ 場所は 同じ 鍵）。おわりの マスへ 入る 間（名所の 絵・カードの 印の そば）には 置かない。half＝false：1か所 だけ（おそい 端末）
  function points(path, K, half) {
    const out = [];
    if (!Array.isArray(path) || !(K > 0)) return out;
    const cells = path.filter(okCell), n = cells.length;
    for (let i = 0; i + 1 < n - SKIP_END && out.length < GRAIN_MAX; i++) {
      const a = cells[i], b = cells[i + 1], dx = b[0] - a[0], dy = b[1] - a[1];
      if (Math.abs(dx) + Math.abs(dy) !== 1) continue;
      for (const j of half === false ? [2] : [1, 2]) {
        const X = 3 * (2 * a[0] + 1) + 2 * j * dx, Y = 3 * (2 * a[1] + 1) + 2 * j * dy;
        out.push({ k: X + ',' + Y, X, Y, x: X * K / 6, y: Y * K / 6 });
      }
    }
    return out;
  }
  const floaty = (X, Y) => hash(X, Y) % FLOAT_MOD === 0;
  const newLeg = gid => ({ gid, grains: new Map(), done: new Set(), n: 0, air: 0, sig: '' });
  // 道すじに 合わせて つぶを ならべ直す。on(x, y)＝道すじの 線の 上へ のせる 関数（無ければ そのまま）。opt：{ calm, slow }。足した 数を 返す
  function sync(leg, path, K, on, opt) {
    const o = opt || {}, pts = points(path, K, !o.slow), keep = new Set();
    let added = 0;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      keep.add(p.k);
      if (leg.done.has(p.k)) continue;
      let g = leg.grains.get(p.k);
      if (!g) {
        let q = null;
        try { q = typeof on === 'function' ? on(p.x, p.y) : null; } catch (e) { q = null; }
        const x = q && fin(q[0]) ? q[0] : p.x, y = q && fin(q[1]) ? q[1] : p.y;
        g = { k: p.k, x, y, fl: !o.calm && i >= FLOAT_FROM && floaty(p.X, p.Y), on: true, passed: false, t0: fin(o.now) ? o.now : 0 };
        leg.grains.set(p.k, g); added++;
      }
      g.on = true; g.i = i;
    }
    // 道すじから 外れた つぶ：地面の つぶは 消す（もらって いない ことに する）。通りすぎた うかぶ つぶ だけ は 残す（着いた ときに もらえる。もどって とんでも ひろえる）
    let left = 0;
    for (const [k, g] of leg.grains) {
      if (keep.has(k)) continue;
      if (g.fl && g.passed && left < LEFT_MAX) { g.on = false; g.i = 1e9; left++; }
      else if (fin(o.x) && fin(o.y) && Math.hypot(g.x - o.x, g.y - o.y) <= NEAR_KEEP) { g.on = false; g.i = -1; }
      else leg.grains.delete(k);
    }
    return added;
  }
  // 点 (px, py) と 線分 (x0, y0)-(x1, y1) の 近さ
  function segDist(px, py, x0, y0, x1, y1) {
    const dx = x1 - x0, dy = y1 - y0, l = dx * dx + dy * dy, t = l > 0 ? Math.max(0, Math.min(1, ((px - x0) * dx + (py - y0) * dy) / l)) : 0;
    return Math.hypot(px - (x0 + dx * t), py - (y0 + dy * t));
  }
  // お米が (x0, y0) から (x1, y1) へ 動いた：通った つぶを ひろう。air＝とんで いる 高さ（マス）。ひろった つぶの 列を 返す
  function sweep(leg, x0, y0, x1, y1, air) {
    const got = [];
    if (!leg || !fin(x1) || !fin(y1)) return got;
    if (!fin(x0) || !fin(y0) || Math.hypot(x1 - x0, y1 - y0) > WARP) { x0 = x1; y0 = y1; }
    const up = fin(air) && air > AIR_H;
    for (const [k, g] of leg.grains) {
      if (segDist(g.x, g.y, x0, y0, x1, y1) > R_GET) continue;
      if (g.fl && !up) { g.passed = true; continue; }   // 下を 通った だけ：残す（着いた ときに もらえる）
      leg.grains.delete(k); leg.done.add(k); leg.n++; if (g.fl) leg.air++;
      got.push(g);
    }
    return got;
  }
  // 着いた：のこりの つぶ（先に ある 地面の つぶ・うかぶ つぶ）は ぜんぶ もらう。{ n：はじける 数の もと・auto：ひとりでに もらった 数・gold：通りすぎた うかぶ つぶを 1つも 残さずに 着いた }
  function finish(leg) {
    if (!leg) return { n: 0, auto: 0, gold: false };
    let auto = 0, missed = 0;
    for (const g of leg.grains.values()) { auto++; if (g.fl && g.passed) missed++; }
    const swept = leg.n;
    leg.grains.clear();
    return { n: swept + auto, swept, auto, gold: leg.air > 0 && missed === 0 };   // 金色：とんで 1つ 以上 ひろい、うかぶ つぶ を 1つも 通りすぎて いない（うかぶ つぶ の 無い 道では 出ない）
  }
  const ease = p => { const q = Math.max(0, Math.min(1, p)); return 1 - (1 - q) * (1 - q); };
  // はじけの 1つぶ（i 番め・ぜんぶで n）の 置き場と こさ。p：0〜1。calm＝動きを へらす：場所は 動かさず こさ だけ。{ dx, dy：お米から の ずれ（マス）・a：こさ }
  function burstAt(i, n, p, gold, calm) {
    const th = i * 2.399963 + (gold ? 0.4 : 0), ring = 1 + (i % 3) * 0.28, R = (gold ? 2.5 : 1.7) * ring;
    const q = Math.max(0, Math.min(1, p));
    if (calm) return { dx: Math.cos(th) * R * 0.7, dy: Math.sin(th) * R * 0.7 * 0.8, a: Math.sin(Math.PI * q) };
    const r = R * ease(q), lift = Math.sin(Math.PI * q) * (gold ? 0.9 : 0.6);
    return { dx: Math.cos(th) * r, dy: Math.sin(th) * r * 0.8 - lift, a: q < 0.6 ? 1 : Math.max(0, 1 - (q - 0.6) / 0.4) };
  }
  const burstCount = (n, gold, slow) => Math.max(0, Math.min(n, slow ? BURST_N_SLOW : gold ? BURST_N_GOLD : BURST_N));
  // 「タップ！」の 手本の そば か。つぶ (cx, cy) と 手本の 指先 d：{ x, y } は どちらも 画面の 点（CSS px）
  const nearDemo = (cx, cy, d) => !!(d && fin(d.x) && fin(d.y) && fin(cx) && fin(cy) && Math.abs(cx - d.x) <= DEMO_PX && Math.abs(cy - d.y) <= DEMO_PY);
  // エンジンが わたす 手本 { x, y：画面の 点（CSS px）・rect：地図の キャンバスの 画面の 四角・cw：キャンバスの 幅（px）}。地図の 点 (gx, gy) を 同じ 画面の 点に して くらべる
  function demoHides(gx, gy, v) {
    const d = v.demo, r = d && d.rect;
    if (!d || !r || !fin(r.left) || !fin(r.top) || !(r.width > 0) || !(d.cw > 0)) return false;
    const k = d.cw / r.width;   // キャンバスの px ／ CSS px
    return nearDemo(r.left + (v.ox + gx * v.T) / k, r.top + (v.oy + gy * v.T) / k, d);
  }

  /* ===== ここから 画面（3つの まちの 版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' && CITIES.includes(W.NSG_EDITION.id) ? W.NSG_EDITION.id : '';
  const legs = new Map();        // 行き先 → 道（新しい 順に LEG_MAX まで）
  let cur = null;                // いまの 道
  let t0 = 0, home = null, started = false, last = null, pathRef = null;
  let pops = [], burst = null, forced = null, wrapped = false;
  let touched = false, quietUntil = 0, blipAt = 0, chain = 0, slowNow = false;
  const n = { got: 0, air: 0, auto: 0, bursts: 0, gold: 0, blips: 0, drawn: 0, frames: 0 };
  const game = () => (W && W.nishioGo) || null;
  const clock = () => { try { if (W && W.performance && typeof W.performance.now === 'function') return W.performance.now(); } catch (e) { /* 下の 時計で */ } return Date.now(); };
  const hiddenNow = () => { try { return !doc || !!doc.hidden; } catch (e) { return true; } };

  /* 音（city-sound.js と 同じ 借り方） */
  function muted() {
    try { if (W.NSG_SFX_OFF === true) return true; } catch (e) { return true; }
    try { return W.localStorage.getItem(ED + '-go:bgm') === '0' || W.localStorage.getItem(ED + '-go:nsg_bgm') === 'false'; } catch (e) { return false; }
  }
  function bgmRunning() { try { const M = W.nsgEditionMatsuri, st = M && M.state; return !!(st && st.running === true); } catch (e) { return false; } }
  function outlet() {
    try {
      if (!ED || !touched || hiddenNow() || muted() || !bgmRunning()) return null;
      const P = W.nishioPixel, a = P && typeof P.soundContext === 'function' ? P.soundContext() : null;
      if (!a) return null;
      return a.state === 'running' ? a : null;   // 止まって いる 出口は 起こさない
    } catch (e) { return null; }
  }
  // ほかの 音（着いた 音・ぜんぶ めぐった ふし・カードの 音・そろった 音）が 鳴って いるか（city-sound.js が 知って いる）
  function othersBusy(now) {
    try { const S = W.nsgCitySound, st = S && typeof S.state === 'function' ? S.state() : null; return !!(st && (st.live > 0 || st.otherUntil > now)); } catch (e) { return false; }
  }
  function blip(air) {
    try {
      const now = clock();
      if (now < quietUntil || now - blipAt < BLIP.gap || othersBusy(now)) return false;
      const a = outlet();
      if (!a) return false;
      chain = now - blipAt < BLIP.chain ? Math.min(chain + 1, BLIP.notes.length - 1) : 0;
      blipAt = now;
      const t = a.currentTime + 0.005, o = a.createOscillator(), g = a.createGain();
      o.type = BLIP.wave; o.frequency.setValueAtTime(air ? BLIP.air : BLIP.notes[chain], t);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(air ? BLIP.airPeak : BLIP.peak, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + BLIP.len);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + BLIP.len + 0.01);
      n.blips++;
      return true;
    } catch (e) { return false; }
  }

  /* 絵（作りおき：色の 組 × つぶの 大きさ ごとに 1枚） */
  const CACHE_MAX = 12, cache = new Map();
  let makeCanvas = null;
  function paintArt(g, X, Y, u, pal) {
    for (let y = 0; y < AH; y++) for (let x = 0; x < AW; x++) {
      const c = ART[y][x];
      if (c === '.') continue;
      g.fillStyle = pal[c];
      g.fillRect(X + x * u, Y + y * u, u, u);
    }
  }
  // つぶを 1つ 描く（左上 X, Y・つぶの 大きさ u・色の 組 kind：'r' 道の つぶ・'s' わら色・'g' 金）。作りおきが 使えれば 1回 はる だけ
  function stamp(ctx, X, Y, u, kind) {
    const pal = PAL[kind] || PAL.r;
    if (makeCanvas && typeof ctx.drawImage === 'function') {
      const key = (PAL[kind] ? kind : 'r') + u;
      let c = cache.get(key);
      if (c === undefined) {
        c = null;
        try { const cv = makeCanvas(AW * u, AH * u), g = cv && cv.getContext ? cv.getContext('2d') : null; if (g) { paintArt(g, 0, 0, u, pal); c = cv; } } catch (e) { c = null; }
        if (cache.size >= CACHE_MAX) cache.clear();
        cache.set(key, c);
      }
      if (c) { ctx.drawImage(c, X, Y); return; }
    }
    paintArt(ctx, X, Y, u, pal);
  }
  function spark(ctx, x, y, k) {   // 小さな 十字（字なし）
    ctx.fillStyle = COL.out; ctx.fillRect(x - k - 1, y - 2 * k - 1, k + 2, 3 * k + 2); ctx.fillRect(x - 2 * k - 1, y - k - 1, 3 * k + 2, k + 2);
    ctx.fillStyle = COL.gold; ctx.fillRect(x - k, y - 2 * k, k, 3 * k); ctx.fillRect(x - 2 * k, y - k, 3 * k, k);
    ctx.fillStyle = COL.white; ctx.fillRect(x - k, y - k, k, k);
  }

  // 道を えらぶ（無ければ 作る。新しい 順に LEG_MAX まで）
  function legOf(gid) {
    let leg = legs.get(gid);
    if (leg) { legs.delete(gid); legs.set(gid, leg); return leg; }
    leg = newLeg(gid);
    legs.set(gid, leg);
    while (legs.size > LEG_MAX) legs.delete(legs.keys().next().value);
    return leg;
  }
  // エンジンが こま ごとに 呼ぶ（めいろの 床の 絵の あと・お米の 絵の 前）。v：{ ox, oy, T, w, h, dpr, now, x, y（お米の 絵の 場所・地図の マス）, air, path, gid, K, on, calm, slow, walk, demo（demoHides）}。描いた つぶの 数を 返す
  function frame(ctx, v) {
    if (!ED || !v) return 0;
    let saved = false;
    try {
      if (!wrapped) wrap();
      const f = forced || {}, now = fin(v.now) ? v.now : clock(), calm = f.calm !== undefined ? !!f.calm : !!v.calm, slow = f.slow !== undefined ? !!f.slow : !!v.slow;
      n.frames++; slowNow = slow;
      if (hiddenNow()) { last = null; return 0; }
      if (!fin(v.x) || !fin(v.y)) { last = null; return 0; }
      if (!t0) { t0 = now; home = { x: v.x, y: v.y }; }
      if (!started) started = !!f.start || (now - t0 >= START_MS && Math.hypot(v.x - home.x, v.y - home.y) >= START_MOVE);
      // 道すじ：行き先か 道すじが 変わった とき だけ ならべ直す
      const gid = typeof v.gid === 'string' ? v.gid : '', path = Array.isArray(v.path) && v.path.length ? v.path : null;
      if (started && gid && path) {
        if (!cur || cur.gid !== gid) { cur = legOf(gid); pathRef = null; }
        const sig = path.length + ':' + path[0] + '>' + path[path.length - 1] + (slow ? 's' : '') + (calm ? 'c' : '');
        if (pathRef !== path || cur.sig !== sig) { pathRef = path; cur.sig = sig; sync(cur, path, v.K, v.on, { calm, slow, now, x: v.x, y: v.y }); }
      }
      // ひろう
      if (cur) {
        const got = sweep(cur, last ? last.x : NaN, last ? last.y : NaN, v.x, v.y, v.air);
        for (const g of got) {
          n.got++; if (g.fl) n.air++;
          pops.push({ x: g.x, y: g.y, fl: g.fl, t0: now, calm });
          blip(g.fl);
        }
        if (pops.length > POP_MAX) pops = pops.slice(-POP_MAX);
      }
      last = { x: v.x, y: v.y };
      // 描く
      if (!ctx || !(v.T > 2)) return 0;
      if (typeof ctx.save === 'function' && typeof ctx.restore === 'function') { ctx.save(); saved = true; }
      const T = v.T, u = Math.max(1, Math.round(T / 12)), gw = AW * u, gh = AH * u, max = slow ? DRAW_MAX_SLOW : DRAW_MAX, ga = fin(ctx.globalAlpha) ? ctx.globalAlpha : 1;
      let k = 0;
      if (cur && cur.grains.size) {
        const list = [];
        for (const g of cur.grains.values()) {
          const X = v.ox + g.x * T, Y = v.oy + g.y * T;
          if (X < -gw || Y < -T || X > v.w + gw || Y > v.h + T) continue;
          if (demoHides(g.x, g.y, v)) continue;
          list.push(g);
        }
        if (list.length > max) { list.sort((a, b) => a.i - b.i); list.length = max; }
        for (const g of list) {
          const X = Math.round(v.ox + g.x * T - gw / 2), Y0 = Math.round(v.oy + g.y * T - gh / 2), a = Math.max(0, Math.min(1, (now - g.t0) / FADE_MS));
          ctx.globalAlpha = ga * a;
          if (g.fl) {
            const bob = calm ? 0 : Math.round(Math.sin(now / 240 + g.x * 1.7 + g.y) * u);
            ctx.fillStyle = COL.shade; ctx.fillRect(X + u, Y0 + gh - u, gw - 2 * u, u);   // 地面の かげ
            stamp(ctx, X, Y0 - Math.round(FLOAT_UP * T) + bob, u, 'r');
          } else stamp(ctx, X, Y0, u, 'r');
          k++;
        }
      }
      // ひろった しゅんかん の ぽん（上へ 少し うごいて 消える。動きを へらす：その場で こさ だけ）
      if (pops.length) {
        pops = pops.filter(p => now - p.t0 < POP_MS && now >= p.t0);
        for (const p of pops) {
          const q = (now - p.t0) / POP_MS, up = (p.fl ? FLOAT_UP * T : 0) + (p.calm ? 0 : ease(q) * T * 0.5);
          ctx.globalAlpha = ga * (1 - q);
          const x = Math.round(v.ox + p.x * T), y = Math.round(v.oy + p.y * T - up);
          if (p.calm) stamp(ctx, x - (gw >> 1), y - (gh >> 1), u, 'r'); else spark(ctx, x, y, u);
        }
      }
      n.drawn = k;
      return k;
    } catch (e) { return 0; }   // つぶが 出ない だけ（地図は つづく）
    finally { if (saved) { try { ctx.restore(); } catch (e) { /* 残っても 地図は つづく */ } } }
  }
  // エンジンが こま ごとに 呼ぶ（お米・空の 色の あと）：着いた ときの はじけ。描いた つぶの 数を 返す
  function over(ctx, ox, oy, T, dpr, now) {
    if (!ED || !burst || !ctx) return 0;
    let saved = false;
    try {
      now = fin(now) ? now : clock();
      const p = Math.max(0, (now - burst.t0) / BURST_MS);   // こまの 時計（now）は 着いた しゅんかん より 少し 前の ことが ある（同じ こまの 中で 着く）：0 から 始める
      if (!(p >= 0) || p >= 1 || hiddenNow()) { burst = null; return 0; }
      if (!(T > 2)) return 0;
      if (typeof ctx.save === 'function' && typeof ctx.restore === 'function') { ctx.save(); saved = true; }
      const u = Math.max(1, Math.round(T / 12)) * (burst.gold ? 2 : 1), ga = fin(ctx.globalAlpha) ? ctx.globalAlpha : 1, cx = ox + burst.x * T, cy = oy + burst.y * T - T * 0.4;
      for (let i = 0; i < burst.k; i++) {
        const b = burstAt(i, burst.k, p, burst.gold, burst.calm);
        if (!(b.a > 0.02)) continue;
        ctx.globalAlpha = ga * b.a;
        const x = Math.round(cx + b.dx * T), y = Math.round(cy + b.dy * T);
        if (burst.gold && i % 5 === 4) spark(ctx, x, y, Math.max(1, u >> 1)); else stamp(ctx, x - ((AW * u) >> 1), y - ((AH * u) >> 1), u, burst.gold ? 'g' : 's');
      }
      return burst.k;
    } catch (e) { return 0; }
    finally { if (saved) { try { ctx.restore(); } catch (e) { /* noop */ } } }
  }
  // 着いた（各版の game.js の checkinSpot が true を 返した あと）。寄り道（checkinDetour）では 何も しない（道は つづく）
  function arrived(id, detour) {
    if (!ED || typeof id !== 'string' || detour) return null;
    try {
      const leg = legs.get(id);
      quietUntil = clock() + QUIET_MS;
      if (!leg) return null;
      const r = finish(leg);
      legs.delete(id);
      if (cur === leg) { cur = null; pathRef = null; }
      n.auto += r.auto;
      if (!r.n || hiddenNow() || !last) return r;   // かくれて いる 間は 始めない
      const f = forced || {}, slow = !!f.slow, calm = f.calm !== undefined ? !!f.calm : calmNow();
      burst = { x: last.x, y: last.y, t0: clock(), n: r.n, k: burstCount(r.n, r.gold, slow || slowNow), gold: r.gold, calm };
      n.bursts++; if (r.gold) n.gold++;
      return r;
    } catch (e) { return null; }
  }
  const calmNow = () => { try { return !!(W && typeof W.matchMedia === 'function' && W.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } };
  // 各版の game.js の「着いた」に つなぐ（ファイルは さわらない。もとの 動き・返す 値は そのまま。こちらが こけても 着いた ことは 変わらない）
  function wrap() {
    const G = game();
    if (wrapped || !G) return false;
    let any = false;
    for (const name of ['checkinSpot', 'checkinDetour']) {
      const orig = G[name], detour = name === 'checkinDetour';
      if (typeof orig !== 'function') continue;
      G[name] = function (id) {
        const r = orig.apply(this, arguments);
        if (r === true) { try { arrived(id, detour); } catch (e) { /* はじけが 出ない だけ */ } }
        return r;
      };
      any = true;
    }
    if (any) wrapped = true;
    return wrapped;
  }
  function reset() { pops = []; burst = null; last = null; chain = 0; }
  function start() {
    if (!ED) return;
    try { wrap(); } catch (e) { /* はじけが 出ない だけ */ }
    if (!doc) return;
    makeCanvas = (cw, ch) => { const c = doc.createElement('canvas'); c.width = cw; c.height = ch; return c; };
    try {
      const on = () => { touched = true; try { for (const k of ['pointerdown', 'keydown', 'touchend']) doc.removeEventListener(k, on, true); } catch (e) { /* 外せなくても よい */ } };
      for (const k of ['pointerdown', 'keydown', 'touchend']) doc.addEventListener(k, on, { capture: true, passive: true });   // 聞く だけ：タップ・傾きの 許可は じゃましない
      doc.addEventListener('visibilitychange', () => { try { if (doc.hidden) reset(); } catch (e) { /* noop */ } });
      if (W.addEventListener) { W.addEventListener('pagehide', () => { try { reset(); } catch (e) { /* noop */ } }); W.addEventListener('load', () => { try { wrap(); } catch (e) { /* noop */ } }); }
      if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', () => { try { wrap(); } catch (e) { /* noop */ } });
    } catch (e) { /* 音が 鳴らない だけ */ }
  }
  start();
  // 確かめ用（画面には 出ない）：force({ start: true })＝はじめの 3秒・1マスを 待たない。{ calm, slow } も 決められる。force(null) で もどす
  function force(o) { forced = o && typeof o === 'object' ? o : null; if (forced && fin(forced.t0)) t0 = forced.t0; }
  return { VER, START_MS, START_MOVE, R_GET, AIR_H, WARP, FLOAT_MOD, FLOAT_FROM, FLOAT_UP, SKIP_END, NEAR_KEEP, LEFT_MAX, GRAIN_MAX, DRAW_MAX, DRAW_MAX_SLOW, DEMO_PX, DEMO_PY, POP_MS, BURST_MS, BURST_N, BURST_N_GOLD, BURST_N_SLOW, QUIET_MS, BLIP, COL, ART,
    points, floaty, newLeg, sync, segDist, sweep, finish, burstAt, burstCount, nearDemo, demoHides, frame, over, arrived, wrap, force, muted,
    setCanvas: f => { makeCanvas = typeof f === 'function' ? f : null; cache.clear(); }, cacheSize: () => cache.size,
    state: () => ({ ed: ED, started, wrapped, gid: cur ? cur.gid : '', legs: legs.size, swept: cur ? cur.n : 0, n: Object.assign({}, n), pops: pops.length, touched,
      grains: cur ? [...cur.grains.values()].map(g => ({ k: g.k, x: g.x, y: g.y, fl: g.fl, on: g.on, passed: g.passed, i: g.i })) : [],
      burst: burst ? Object.assign({}, burst) : null }) };
})();
