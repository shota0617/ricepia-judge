// まちの 版（岡崎・安城・碧南）の セットめぐりの 足し（2026-12-13）。くわしくは docs/city-sets2.md
// ・「つづけて 3つ」：同じ 回（タブ）の 中で、前の 名所から 15分 以内に つぎの 名所へ 着く ことが 3つ つづいたら、上の 知らせに 1行（その 回に 1回 だけ）。
//   決まった 字と 数 だけ。点・ごほうび・窓・カードは 無い。知らせは city-sets.js の 列に 並べる（着いた 知らせ・セットの 知らせに かぶせない）
// ・セットが そろった 知らせが 出た とき、その場で 作る 短い 音（やわらかい 4音・1秒 ほど）。🔇 の 間・画面が かくれて いる 間・まだ 画面に さわって いない 間は 鳴らさない。
//   音の 出口は エンジンの もの（nishioPixel.soundContext）を 借りる だけ（自分では 作らない）。もう 動いて いる（running）とき だけ 鳴らす・起こさない（resume しない）。音で 時間・動きは 変えない
// ・覚える のは その 回（タブ）の 中 だけ：<版>-go:streak（着いた 時刻 3つ まで と、もう 知らせたか。「知らせた」は 知らせが 本当に 出た とき に 書く）。使えない・こわれて いる ときは 開いて いる 間 だけ 覚える
// 西尾と ほかの まちでは 読みこまない（読んでも 何も しない）
window.nsgCitySets2 = (() => {
  'use strict';
  const NEED = 3;                    // つづけて ◯つ
  const GAP_MS = 15 * 60 * 1000;     // 前の 名所から これ 以内に 着いたら「つづけて」
  const NOTES = [523.25, 659.25, 783.99, 1046.5];   // ド・ミ・ソ・高い ド（下から 上へ 1つずつ）
  const STEP = 0.13, RING = 0.45, PEAK = 0.05;      // 音の 間・のびる 長さ（秒）・大きさ。ぜんぶで 0.86秒
  const key = id => id + '-go:streak';

  // 着いた 時刻の 並び（古い 順）の おわりから、間が gap 以内で つづいて いる 数
  function chain(times, gap) {
    const t = (Array.isArray(times) ? times : []).filter(x => Number.isFinite(x));
    if (!t.length) return 0;
    let n = 1;
    for (let i = t.length - 1; i > 0; i--) { const d = t[i] - t[i - 1]; if (d < 0 || d > gap) break; n++; }
    return n;
  }
  function line(n) { return `👣 つづけて ${n}つ！`; }
  const TEXT = line(NEED);           // 出す 知らせの 字（city-guide.js が 寄り道の 待ち から 外す のに 使う）
  // 覚えて いた もの を 使える 形に（こわれて いる・形が ちがう ときは 空）
  function parse(text) {
    try {
      const o = JSON.parse(text || 'null');
      if (!o || typeof o !== 'object' || o.v !== 1 || !Array.isArray(o.t)) return { t: [], done: false };
      return { t: o.t.filter(x => Number.isFinite(x)).slice(-NEED), done: o.done === 1 };
    } catch (e) { return { t: [], done: false }; }
  }
  // 着いた：時刻を 足して、いま 知らせるか どうか を 返す（mem：{ t, done }。書きかえる）
  function step(mem, now) {
    if (!mem || !Number.isFinite(now)) return 0;
    mem.t = (Array.isArray(mem.t) ? mem.t : []).concat([now]).slice(-NEED);
    if (mem.done) return 0;
    const n = chain(mem.t, GAP_MS);
    if (n < NEED) return 0;
    mem.done = true;
    return NEED;
  }

  /* ===== ここから 画面（版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' ? W.NSG_EDITION.id : '';
  let mem = { t: [], done: false }, touched = false, rang = 0, said = false;   // mem.done：もう 列に 並べた（開いて いる 間）。said：本当に 出た（保存する のは こちら）
  const box = () => { try { return (W && W.sessionStorage) || null; } catch (e) { return null; } };
  function read() { try { const s = box(); if (s) { mem = parse(s.getItem(key(ED))); said = mem.done; } } catch (e) { /* 開いて いる 間 だけ 覚える */ } }
  function write() { try { const s = box(); if (s) s.setItem(key(ED), JSON.stringify({ v: 1, t: mem.t, done: said ? 1 : 0 })); } catch (e) { /* 開いて いる 間 だけ 覚える */ } }
  // city-sets.js が、名所に はじめて 着いた とき に 呼ぶ（セットの 知らせを 並べた あと）
  function arrived() {
    try {
      if (!ED) return 0;
      const n = step(mem, Date.now());
      write();
      if (n) { const S = W.nsgCitySets; if (S && typeof S.say === 'function') S.say(line(n)); }
      return n;
    } catch (e) { return 0; }
  }
  // city-sets.js が 知らせを 本当に 出した とき に 呼ぶ：「つづけて 3つ」が 出た ので、この 回は もう 出さない と 覚える（並べた だけ で 閉じた 人には つぎに 出せる）
  function shown(text) {
    try { if (!ED || text !== TEXT || said) return false; said = true; mem.done = true; write(); return true; } catch (e) { return false; }
  }
  // 音を 切って いるか（まちの 版の 🔇：edition-matsuri.js が 立てる 旗 と <版>-go:bgm）
  function muted() {
    try { if (W.NSG_SFX_OFF === true) return true; } catch (e) { return true; }
    try { return W.localStorage.getItem(ED + '-go:bgm') === '0'; } catch (e) { return false; }
  }
  // セットが そろった 知らせが 出た とき に city-sets.js が 呼ぶ。鳴らしたら true
  function jingle() {
    try {
      if (!ED || !doc || !touched || doc.hidden || muted()) return false;
      // エンジンの 音の 出口を 借りる（無ければ 鳴らさない）。エンジンは「出口が もう あるか」だけ を 聞く 口を 出して いない（soundContext() は 無ければ 作る）。
      // ここへ 来る のは 画面に さわった あと・🔇 で ない とき だけ で、その 時には エンジンの はじめの さわり（pointerdown・keydown）が もう 出口を 作って いる
      const P = W.nishioPixel, a = P && typeof P.soundContext === 'function' ? P.soundContext() : null;
      if (!a || a.state !== 'running') return false;   // 止まって いる 出口は 起こさない（resume しない）：鳴らさない
      const t = a.currentTime + 0.02;
      NOTES.forEach((f, i) => {
        const o = a.createOscillator(), g = a.createGain(), d = t + i * STEP;
        o.type = 'sine'; o.frequency.setValueAtTime(f, d);
        g.gain.setValueAtTime(0.0001, d); g.gain.exponentialRampToValueAtTime(PEAK, d + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, d + RING);
        o.connect(g); g.connect(a.destination); o.start(d); o.stop(d + RING + 0.02);
      });
      rang++;
      return true;
    } catch (e) { return false; }
  }
  function start() {
    if (!ED || !doc) return;
    read();
    // 画面に さわった・キーを 押した あと で だけ 音を 鳴らす（さわる 前に 音の 出口を 作らない）
    try {
      const on = () => { touched = true; try { for (const k of ['pointerdown', 'keydown', 'touchend']) doc.removeEventListener(k, on, true); } catch (e) { /* 外せなくても よい */ } };
      for (const k of ['pointerdown', 'keydown', 'touchend']) doc.addEventListener(k, on, true);
    } catch (e) { /* 音が 鳴らない だけ */ }
  }
  start();
  return { NEED, GAP_MS, NOTES, STEP, RING, TEXT, key, chain, line, parse, step, arrived, shown, jingle, muted,
    state: () => ({ ed: ED, times: mem.t.slice(), done: mem.done, said, touched, rang }) };
})();
