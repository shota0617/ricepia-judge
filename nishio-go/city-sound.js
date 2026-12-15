// まちの 版（岡崎・安城・碧南）の「音の 足し」（運営者の 500案から 205・215・209・208・221）。くわしくは docs/city-sound.md
// ・205 着いた ときの 短い 音：名所の なかま（駅・寺社・公園・館・ほかの 名所）ごとに ちがう 2〜4音（0.9秒 まで・1回 だけ・くり返さない）。
//   なかまの 分け方は カードの 色分け（nishio-go/city-cards.js の CATS）と 同じ。エンジンは 着いた ときの 音を 持って いない ので、重ならない
// ・215 カードの 音：カードを 取る 音（上がる 3〜4音 ＋ 変身の 音。ぜんぶで 1.4秒 ほど）は もう ある（gotouchi-cards.js）ので、この 部品は カードには 何も 足さない。
//   その 音が 鳴って いる 間は 着いた 音を 重ねない ため に、取った ことを 知る だけ
// ・209 ぜんぶ めぐった：さいごの まだの 名所に 着いた とき、8音の 短い ふし（2.3秒 まで）。まちに 1回 だけ（<版>-go:snd。{ v, all }）。
//   「もう 鳴らした」は 音が 出たか では なく、その しゅんかん が 来た ときに 書く（🔇・かくれて いた ときも。あとで 関係ない 時に 鳴らさない）。その 着きでは 205 の 音は 鳴らさない（ふし だけ）
// ・208 音の かわり：上の 音が 鳴る はず の とき（🔇 でも・音の 出口が 動いて いなくても）、地図の その 場所に 小さな 2重の 輪を 0.6秒（窓・札・字では ない）。寄り道で 着いた とき は 音も 輪も 出さない（ぜんぶ めぐった ふし の とき だけ 出す）。
//   「動きを へらす」設定では 大きさを 変えず こさ だけ。カードの 印を 描く こま（city-cards.js の draw）に 乗せる（エンジンは さわらない・自分の こまは 回さない）
// ・221 かくれて いる 間：音を 始めない。並べた 音は かくれた とき・音の 出口が 止まった とき（🔇 を 押した とき も）に ぜんぶ 取り消す（もどった ときに まとめて 鳴らない）。タイマーで 並べない
// 音は その場で 作る（録音・通信・ほかの 曲の 写しは 無い）。音の 出口は エンジンの もの（nishioPixel.soundContext）を 借りる だけ：BGM の 部品が その 出口を もう 動かして いる（nsgEditionMatsuri.state.running）とき に だけ 聞く ので、聞いた ことで 新しく 作られない。起こさない（resume しない）・
// もう 動いて いる（running）とき だけ 鳴らす。🔇（NSG_SFX_OFF・<版>-go:bgm が '0'）・画面に さわる 前・かくれて いる 間は 鳴らさない。音で 時間・動きは 変えない（こけても 着いた ことは 変わらない）
// ほかの 部品の ファイルは さわらない：着いた（nishioGo.checkinSpot・checkinDetour）・カードを 取った（nsgCityCards.took）・そろった 音（nsgCitySets2.jingle）を 外から 包む だけ（もとの 動き・返す 値は そのまま）
// ・金の 音（2026-12-14）：時間内に 着いた とき（nishio-go/city-dash.js が gold() を 呼ぶ）、着いた 音の あとに 短い 3音。🔇・さわる 前・かくれて いる 間は 鳴らない
// 西尾・蒲郡・高浜・幸田 では 読みこまない（読みこまれても 何も しない）
window.nsgCitySound = (() => {
  'use strict';
  const VER = 1;
  const CITIES = ['okazaki', 'anjo', 'hekinan'];
  // 名所の 分類（spots.json の cat）→ なかま。city-cards.js の CATS と 同じ 組（そちらが 読めて いれば そちらを 使う）。ここに 無い 分類は other
  const CATS = { station: ['station'], jisha: ['shrine', 'temple'], park: ['park'], kan: ['museum', 'art'] };
  const KINDS = ['station', 'jisha', 'park', 'kan', 'other'];
  // 音の 表：[高さ（Hz）, 始まり（秒）, のびる 長さ（秒）]。どれも この ゲームの ために 並べた 短い 音の 段（ほかの 曲・ほかの ゲームの 写しでは ない）
  const MOTIF = {
    station: { wave: 'triangle', peak: 0.04, notes: [[783.99, 0, 0.4], [1046.5, 0.16, 0.5]] },                                     // ソ → 高い ド（4度 上がる・2音）
    jisha: { wave: 'sine', peak: 0.05, notes: [[440, 0, 0.6], [659.25, 0.26, 0.6]] },                                              // ラ → ミ（5度 上がる・ゆっくり 2音）
    park: { wave: 'sine', peak: 0.045, notes: [[659.25, 0, 0.28], [783.99, 0.1, 0.28], [987.77, 0.2, 0.28]] },                      // ミ・ソ・シ（かるく 3音）
    kan: { wave: 'triangle', peak: 0.04, notes: [[880, 0, 0.42], [659.25, 0.15, 0.42], [739.99, 0.3, 0.42]] },                      // ラ・ミ・ファ♯（下がって 少し 上がる 3音）
    other: { wave: 'sine', peak: 0.045, notes: [[587.33, 0, 0.36], [659.25, 0.11, 0.36], [880, 0.22, 0.36], [783.99, 0.33, 0.36]] }, // レ・ミ・ラ・ソ（4音）
  };
  // ぜんぶ めぐった：レ・ファ♯・ラ・シ・ラ・高い レ・高い ファ♯・高い レ（8音）
  const TUNE = { wave: 'triangle', peak: 0.04, notes: [[587.33, 0, 0.35], [739.99, 0.15, 0.35], [880, 0.3, 0.35], [987.77, 0.5, 0.35], [880, 0.65, 0.35], [1174.66, 0.85, 0.35], [1479.98, 1.05, 0.4], [1174.66, 1.3, 0.9]] };
  // 時間内に 着いた（nishio-go/city-dash.js が 呼ぶ）：高い ミ・ソ・高い ド の 短い きらめき（0.6秒 まで）。着いた 音の あとに 並べる
  const GOLD = { wave: 'sine', peak: 0.035, notes: [[1318.51, 0, 0.22], [1567.98, 0.08, 0.22], [2093, 0.16, 0.4]] };
  const WAIT_GOLD = 1.2;        // 金の 音：着いた 音の あとを 待つ 長さの 上限（秒）
  const TAIL = 0.02;            // 音を 止める までの あそび（秒）
  const LEAD = 0.03;            // いまから 鳴らし始める までの 間（秒）
  const GAP = 0.08;             // 前の 音（そろった 音・カードの 音・この 部品の 音）との 間（秒）
  const WAIT = 0.45;            // 着いた 音：前の 音（カードの 音・そろった 音）が 終わる のを 待つ 長さの 上限（秒）。これ より 待つ なら 鳴らさない（輪 だけ）
  const WAIT_TUNE = 2.5;        // ぜんぶ めぐった ふし だけ は 長く 待つ（まちに 1回 だけ の 音）
  const CARD_S = 1.4;           // カードを 取った ときに もう 鳴る 音（gotouchi-cards.js の getSound ＋ henshinSound）の 長さ（秒）。さいごの 音は 0.3＋0.59＋0.47＝1.36秒で 止まる
  const JINGLE_S = 0.9;         // セットが そろった 音（city-sets2.js。0.86秒）の 長さ
  const SAME_MS = 10000;        // 同じ 名所に つづけて 着いた あつかい に なっても、10秒は 鳴らし直さない
  const RIPPLE_MS = 600, RIPPLE_MAX = 6;
  const INK = 'rgba(26,26,26,.55)', LIGHT = '#fffdf4';
  const key = id => id + '-go:snd';

  /* ===== ここから 計算 だけ（画面なしで 動く）===== */
  const dur = spec => (spec && Array.isArray(spec.notes) && spec.notes.length ? Math.max(...spec.notes.map(n => n[1] + n[2])) + TAIL : 0);
  // 分類 → なかま（table：city-cards.js の CATS が 読めて いれば それ）
  function catOf(cat, table) {
    const c = typeof cat === 'string' ? cat : '';
    if (Array.isArray(table)) { const t = c && table.find(x => x && Array.isArray(x.cats) && x.cats.includes(c)); return t && KINDS.includes(t.id) ? t.id : 'other'; }
    for (const k of Object.keys(CATS)) if (CATS[k].includes(c)) return k;
    return 'other';
  }
  // 保存の 字 → { all }。こわれて いる・形が ちがう・版が ちがう ときは「まだ」
  function parse(text) {
    try { const o = JSON.parse(text || 'null'); return { all: !!(o && typeof o === 'object' && o.v === VER && o.all === 1) }; } catch (e) { return { all: false }; }
  }
  // 名所の 表の ぜんぶ が めぐった に なって いるか（表が 空・来て いない ときは false）
  function allVisited(spots, visits) {
    if (!Array.isArray(spots) || !spots.length || !visits || typeof visits !== 'object') return false;
    for (const s of spots) if (!s || typeof s.id !== 'string' || !Object.prototype.hasOwnProperty.call(visits, s.id) || !visits[s.id]) return false;
    return true;
  }
  // 輪の 形（p：0〜1・i：0＝内・1＝外）。calm＝動きを へらす 設定：大きさは 変えず こさ だけ。{ r：大きさ（0〜1）・a：こさ（0〜1）}
  function ring(p, i, calm) {
    const q = (p - (i ? 0.25 : 0)) / 0.75;
    if (!(q > 0) || q >= 1) return { r: 0, a: 0 };
    if (calm) return { r: i ? 1 : 0.6, a: Math.sin(Math.PI * q) * 0.85 };
    return { r: 0.25 + 0.75 * (1 - (1 - q) * (1 - q)), a: (1 - q) * 0.85 };
  }

  /* ===== ここから 画面（3つの まちの 版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' && CITIES.includes(W.NSG_EDITION.id) ? W.NSG_EDITION.id : '';
  let mem = { all: false }, kept = false;
  let touched = false, hooked = null;
  let live = [], liveTune = false;   // 並べた 音（{ a, o, g, t0, t1 }）・それが ぜんぶ めぐった ふし か
  let mine = 0;                  // この 部品の 音が 終わる 時刻（音の 出口の 時計）
  let otherUntil = 0;            // ほかの 音（そろった 音・カードの 音）が 終わる 時刻（ページの 時計・ms。音の 出口を 聞かずに 覚えられる）
  let ripples = [];              // { lat, lng } か { x, y }（マス）・t0・calm
  let last = { id: '', t: 0 };
  const wrapped = { game: false, cards: false, sets: false };
  const n = { motif: 0, tune: 0, skip: 0, cut: 0, ripple: 0 };
  const game = () => (W && W.nishioGo) || null;
  const clock = () => { try { if (W && W.performance && typeof W.performance.now === 'function') return W.performance.now(); } catch (e) { /* 下の 時計で */ } return Date.now(); };
  const calmNow = () => { try { return !!(W && typeof W.matchMedia === 'function' && W.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } };
  const hiddenNow = () => { try { return !doc || !!doc.hidden; } catch (e) { return true; } };
  const visitsNow = () => { try { const G = game(); return (G && G.state && G.state.visits) || {}; } catch (e) { return {}; } };
  // 保存を 読む（ほかの タブが 先に 書いて いれば それも ひろう。いちど「鳴らした」に なったら もどさない）
  function load() {
    try { const s = W.localStorage || null; if (s) { if (parse(s.getItem(key(ED))).all) mem.all = true; kept = true; } } catch (e) { kept = false; }   // 保存が 無い・こわれて いる：開いて いる 間 だけ 覚える
  }
  function save() {
    try { const s = W.localStorage || null; if (s) s.setItem(key(ED), JSON.stringify({ v: VER, all: mem.all ? 1 : 0 })); } catch (e) { /* 開いて いる 間 だけ 覚える */ }
  }
  // 音を 切って いるか（まちの 版の 🔇：edition-matsuri.js が 立てる 旗 と <版>-go:bgm）。city-sets2.js と 同じ 見方
  function muted() {
    try { if (W.NSG_SFX_OFF === true) return true; } catch (e) { return true; }
    try { return W.localStorage.getItem(ED + '-go:bgm') === '0' || W.localStorage.getItem(ED + '-go:nsg_bgm') === 'false'; } catch (e) { return false; }   // 2つめ：エンジンの 効果音が 切れて いる 間（その 間 エンジンは 音の 出口を 作らない）
  }
  // BGM の 部品（edition-matsuri.js）が 音の 出口を もう 動かして いるか。動かして いる なら、エンジンの 出口は もう ある（BGM は 同じ 出口を 使う）
  function bgmRunning() {
    try { const M = W.nsgEditionMatsuri, st = M && M.state; return !!(st && st.running === true); } catch (e) { return false; }
  }
  // エンジンの 音の 出口（借りる だけ）。nishioPixel.soundContext() は 出口が 無ければ 作って しまう ので、BGM が 動いて いる（＝出口が もう ある）とき に だけ 聞く。
  // 画面に さわる 前・🔇・かくれて いる 間は 聞かない。動いて いる（running）もの だけ 返す：止まって いる 出口は 起こさない（resume しない）
  function outlet() {
    try {
      if (!ED || !touched || hiddenNow() || muted() || !bgmRunning()) return null;
      const P = W.nishioPixel, a = P && typeof P.soundContext === 'function' ? P.soundContext() : null;
      if (!a) return null;
      if (hooked !== a) { hooked = a; try { if (typeof a.addEventListener === 'function') a.addEventListener('statechange', () => { try { if (a.state !== 'running') drop(); } catch (e) { /* noop */ } }); } catch (e) { /* 見はれない だけ */ } }
      return a.state === 'running' ? a : null;
    } catch (e) { return null; }
  }
  const prune = t => { live = live.filter(x => x.t1 > t); if (!live.length) liveTune = false; };
  // 並べた 音を ぜんぶ すぐ 取り消す（かくれた・音の 出口が 止まった）：もどった ときに 鳴らさない
  function drop() {
    const was = live; live = []; liveTune = false; mine = 0;
    for (const x of was) {
      try { x.g.disconnect(); } catch (e) { /* noop */ }
      try { x.o.stop(0); } catch (e) { /* もう 止まって いる */ }
      try { x.o.disconnect(); } catch (e) { /* noop */ }
    }
    return was.length;
  }
  // ほかの 音（カードの 音・そろった 音）が 鳴りだした：seconds 秒は 着いた 音を 重ねない。鳴って いる 着いた 音は ゆずる（0.05秒で 消す・まだの 音は 鳴らさない）。
  // ぜんぶ めぐった ふし は ゆずらない（まちに 1回 だけ の 音を とちゅうで 切らない。その 間 だけ は 重なる）。音の 出口は 聞かない（並べた 音が 持って いる もの だけ 使う）
  function yieldTo(seconds) {
    try {
      if (hiddenNow() || muted()) return;   // ほかの 音も 鳴って いない
      otherUntil = Math.max(otherUntil, clock() + seconds * 1000);
      if (!live.length) return;
      const t = live[0].a.currentTime;
      prune(t);
      if (!live.length || liveTune) return;
      for (const x of live) {
        if (x.t0 > t) { try { x.g.disconnect(); } catch (e) { /* noop */ } try { x.o.stop(0); } catch (e) { /* noop */ } continue; }
        // いまの 大きさ から 消す（ぷつっ と 言わせない）。それが できない 出口 では すぐ 外す（予定を 消す だけ だと 大きさが 山へ もどる）
        try { if (typeof x.g.gain.cancelAndHoldAtTime === 'function') { x.g.gain.cancelAndHoldAtTime(t); x.g.gain.setTargetAtTime(0.0001, t, 0.01); } else x.g.disconnect(); } catch (e) { try { x.g.disconnect(); } catch (e2) { /* noop */ } }
        try { x.o.stop(t + 0.05); } catch (e) { /* noop */ }
      }
      n.cut++;
      live = []; mine = t;
    } catch (e) { /* ゆずれなくても 遊びは つづく */ }
  }
  // 音を 並べる。鳴らした 音の 数を 返す（鳴らさない ときは 0）。前の 音が 終わる まで wait 秒 より 長く 待つ なら 鳴らさない
  function play(spec, wait) {
    try {
      if (!spec || !Array.isArray(spec.notes) || !spec.notes.length) return 0;
      const a = outlet();
      if (!a) return 0;
      const t = a.currentTime;
      prune(t);
      const busy = Math.max(mine, t + Math.max(0, otherUntil - clock()) / 1000), at = Math.max(t + LEAD, busy > t ? busy + GAP : 0);
      if (at - t > wait) { n.skip++; return 0; }
      let k = 0;
      for (const [f, d, len, vol] of spec.notes) {
        const o = a.createOscillator(), g = a.createGain(), t0 = at + d, t1 = t0 + len + TAIL;
        o.type = spec.wave; o.frequency.setValueAtTime(f, t0);
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(spec.peak * (vol > 0 ? vol : 1), t0 + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
        o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t1);
        live.push({ a, o, g, t0, t1 }); k++;
      }
      mine = at + dur(spec); liveTune = spec === TUNE;
      return k;
    } catch (e) { return 0; }
  }
  // 音の かわりの 輪を 1つ 置く（at：{ lat, lng } か { x, y }）
  function ripple(at) {
    try {
      if (!at) return false;
      const now = clock();
      ripples = ripples.filter(r => now - r.t0 < RIPPLE_MS && now >= r.t0).slice(-(RIPPLE_MAX - 1));
      ripples.push(Object.assign({ t0: now, calm: calmNow() }, at));
      n.ripple++;
      return true;
    } catch (e) { return false; }
  }
  // 着いた（checkinSpot・checkinDetour が true を 返した あと）。was＝着く 前から めぐった 名所 だったか・detour＝寄り道で 着いた。鳴らした もの（'motif'・'tune'・''）を 返す
  function arrived(id, was, detour) {
    if (!ED || typeof id !== 'string') return '';
    try {
      const G = game(), spots = G && Array.isArray(G.spots) ? G.spots : [], s = spots.find(x => x && x.id === id);
      if (!s) return '';
      let all = false;
      if (!was && !mem.all && allVisited(spots, visitsNow())) {
        load();   // ほかの タブが 先に 鳴らして いないか
        if (!mem.all) { all = true; mem.all = true; save(); }   // その しゅんかん が 来た：音が 出るか どうか に かかわらず「もう 鳴らした」に する
      }
      if (detour && !all) return '';   // 寄り道：音も 輪も 出さない（ぜんぶ めぐった とき だけ は 出す）
      const now = Date.now();
      if (!all && last.id === id && now >= last.t && now - last.t < SAME_MS) return '';
      last = { id, t: now };
      if (hiddenNow()) return '';   // かくれて いる 間：音も 輪も 始めない
      if (Number.isFinite(s.lat) && Number.isFinite(s.lng)) ripple({ lat: s.lat, lng: s.lng });
      if (all) { if (play(TUNE, WAIT_TUNE)) { n.tune++; return 'tune'; } return ''; }
      const C = W.nsgCityCards;
      if (play(MOTIF[catOf(s.cat, C && C.CATS)], WAIT)) { n.motif++; return 'motif'; }
      return '';
    } catch (e) { return ''; }
  }
  // 時間内に 着いた（city-dash.js から）：金の 音。🔇・さわる 前・かくれて いる 間は 鳴らない（play が 見る）。鳴らした 音の 数を 返す
  function gold() {
    if (!ED) return 0;
    return play(GOLD, WAIT_GOLD);
  }
  // カードを 取った（nsgCityCards.took の あと）：もとの カードの 音（取った 音 ＋ 変身の 音）が いま 鳴りだした。この 部品は 何も 足さない（着いた 音を 重ねない だけ）
  function cardTaken() {
    yieldTo(CARD_S);
  }
  // セットが そろった 音が 鳴った（nsgCitySets2.jingle が true を 返した）：重ねない
  function jingled() {
    yieldTo(LEAD + JINGLE_S);
  }
  // 輪を 描く（カードの 印の こま から。r：地図の 四角・kx,ky：絵の 細かさ・T：1マスの 幅）。描いた 輪の 数を 返す
  function paint(ctx, P, r, kx, ky, T) {
    if (!ripples.length || !ctx || !P || !r || !(T > 2)) return 0;
    const now = clock();
    ripples = ripples.filter(p => now - p.t0 < RIPPLE_MS && now >= p.t0);
    if (!ripples.length) return 0;
    let k = 0, saved = false;
    try {
      if (typeof ctx.save === 'function' && typeof ctx.restore === 'function') { ctx.save(); saved = true; }
      const R = Math.max(8, Math.min(22, T * 0.9)) * kx, u = Math.max(1, kx);
      for (const p of ripples) {
        let x = p.x, y = p.y;
        if (p.lat !== undefined) { const q = P.toTile(p.lat, p.lng); if (!q) continue; x = q.x; y = q.y; }
        const c = P.tileToClient(x - 0.5, y - 0.5);
        const cx = (c.x - r.left) * kx, cy = (c.y - r.top) * ky;
        if (!Number.isFinite(cx) || !Number.isFinite(cy)) continue;
        for (let i = 0; i < 2; i++) {
          const g = ring((now - p.t0) / RIPPLE_MS, i, p.calm);
          if (!(g.a > 0.02)) continue;
          ctx.globalAlpha = g.a;
          ctx.beginPath(); ctx.arc(cx, cy, R * g.r, 0, Math.PI * 2);
          ctx.lineWidth = 3.5 * u; ctx.strokeStyle = INK; ctx.stroke();
          ctx.lineWidth = 1.75 * u; ctx.strokeStyle = LIGHT; ctx.stroke();
          k++;
        }
      }
    } catch (e) { /* 輪が 出ない だけ */ }
    finally { if (saved) { try { ctx.restore(); } catch (e) { /* noop */ } } else { try { ctx.globalAlpha = 1; } catch (e) { /* noop */ } } }
    return k;
  }
  // ほかの 部品に つなぐ（ファイルは さわらない。もとの 動き・返す 値は そのまま。こちらが こけても もとの 結果は 変わらない）。あとから 来た 部品にも つなげる ように 何回 呼んでも よい
  function wrap() {
    if (!ED) return false;
    try {
      const G = game();
      if (!wrapped.game && G) {
        let any = false;
        for (const name of ['checkinSpot', 'checkinDetour']) {
          const orig = G[name], detour = name === 'checkinDetour';
          if (typeof orig !== 'function') continue;
          G[name] = function (id) {
            let was = false;
            try { const v = visitsNow(); was = !!(v && Object.prototype.hasOwnProperty.call(v, id) && v[id]); } catch (e) { was = false; }
            const res = orig.apply(this, arguments);
            if (res === true) { try { arrived(id, was, detour); } catch (e) { /* 音が 無い だけ */ } }
            return res;
          };
          any = true;
        }
        if (any) wrapped.game = true;   // つなげた 関数が 1つも 無い 間は、あとで もう 1回 ためす
      }
    } catch (e) { /* 着いた 音が 無い だけ */ }
    try {
      const C = W.nsgCityCards;
      if (!wrapped.cards && C && typeof C.took === 'function' && typeof C.draw === 'function') {
        const t0 = C.took, d0 = C.draw;
        C.took = function () { const res = t0.apply(this, arguments); try { cardTaken(); } catch (e) { /* 音が 無い だけ */ } return res; };
        C.draw = function (ctx, P, r, kx, ky, T) { const res = d0.apply(this, arguments); try { paint(ctx, P, r, kx, ky, T); } catch (e) { /* 輪が 出ない だけ */ } return res; };
        wrapped.cards = true;
      }
    } catch (e) { /* カードの 足しが 無い だけ */ }
    try {
      const X = W.nsgCitySets2;
      if (!wrapped.sets && X && typeof X.jingle === 'function') {
        const j0 = X.jingle;
        X.jingle = function () { const res = j0.apply(this, arguments); if (res === true) { try { jingled(); } catch (e) { /* noop */ } } return res; };
        wrapped.sets = true;
      }
    } catch (e) { /* そろった 音と 重なる ことが ある だけ */ }
    return wrapped.game && wrapped.cards && wrapped.sets;
  }
  function start() {
    if (!ED || !doc) return;
    load();
    wrap();
    try {
      // 画面に さわった・キーを 押した あと で だけ 音を 鳴らす（さわる 前に 音の 出口を 聞かない）。聞く だけ：タップ・傾きの 許可は じゃましない
      const on = () => { touched = true; try { for (const k of ['pointerdown', 'keydown', 'touchend']) doc.removeEventListener(k, on, true); } catch (e) { /* 外せなくても よい */ } };
      for (const k of ['pointerdown', 'keydown', 'touchend']) doc.addEventListener(k, on, { capture: true, passive: true });
      doc.addEventListener('visibilitychange', () => { try { if (doc.hidden) { drop(); ripples = []; } } catch (e) { /* noop */ } });
      if (W.addEventListener) W.addEventListener('pagehide', () => { try { drop(); ripples = []; } catch (e) { /* noop */ } });
      // あとから 来た 部品（読む 順が ちがう とき）にも つなぐ
      if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', () => { wrap(); });
      if (W.addEventListener) W.addEventListener('load', () => { wrap(); });
    } catch (e) { /* 音が 鳴らない だけ */ }
  }
  start();
  return { VER, CATS, KINDS, MOTIF, TUNE, GOLD, WAIT, WAIT_TUNE, CARD_S, JINGLE_S, GAP, LEAD, SAME_MS, RIPPLE_MS, key, dur, catOf, parse, allVisited, ring,
    arrived, paint, wrap, muted, gold,
    state: () => { const now = clock(); return { ed: ED, kept, all: mem.all, touched, wrapped: Object.assign({}, wrapped), n: Object.assign({}, n), live: live.length, liveTune, mine, otherUntil,
      ripples: ripples.filter(p => now - p.t0 < RIPPLE_MS).map(p => Object.assign({}, p)) }; } };
})();
