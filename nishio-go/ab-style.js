// 画面と 操作の 方向性 の A/B「style」（2026-12-17 運営者「ゲームの画面がシンプル、ゲームの操作性がシンプル、そういう方向性とリッチなカード、リッチなゲーム、リッチな操作性、それを B 組」。docs/city-style.md）
// 4つの さんぽGO（西尾・岡崎・安城・碧南）。どの html でも nishio-go/ab.js の すぐ あと に 読む（西尾：同期・まちの 版：defer）。
// ・組：simple（A組）／ rich（B組）。50:50。ほかの 実験（fold_label・rice・hedge）とは べつべつの くじ。
// ・dash（時間内に 着く 挑戦。まちの 版 だけ）は style に したがう：simple → off・rich → on（ab.js の follow。dash は もう 自分の くじ を 引かない）。
// ・simple：おまけ を 外す（時間の 挑戦・おかえり の 帯・地図の リッチカード → 小さな 印・取った ときの 光と はじけ）。操作は 今の まま（タップで 歩く が いちばん 目立つ。新しい 指の 動きは 足さない）。
// ・rich：今 の もの ぜんぶ ＋ 考える ミニゲーム（nishio-go/style-think.js）・取った カード を 大きく・はじく 操作（お米を 指で はじくと その 向きへ ころがる：nishio-go/pixel.js の riceFlick）。
// ・西尾の 運営者が 決めた こと（傾き・最初の タップで 許可を 聞く・「タップ！」の 手本・始まりの 画面 なし・着いた ときの カード なし）は どちらの 組 でも 同じ。
// ・ab.js が 無い・読めない ときは 組 なし（''）：今 と 同じ（新しい 部品 は 出さない・何も 外さない）。
// ・送る：style は ab_expose の arms に 入る（ab.js）。数：gesture_flick・gesture_hold・think_show・think_ok・think_ng・think_skip（1回の 開きで それぞれ 20 まで。座標・名前 は 送らない）。
window.nsgStyle = (() => {
  'use strict';
  const NAME = 'style';
  const ARMS = ['simple', 'rich'];
  const DASH = { simple: 'off', rich: 'on' };
  const CAP = 20;
  const EVS = ['gesture_flick', 'gesture_hold', 'think_show', 'think_ok', 'think_ng', 'think_skip'];
  const W = typeof window !== 'undefined' ? window : null;
  let arm = '';
  try {
    const A = W && W.nsgAB;
    if (A && typeof A.define === 'function' && A.define(NAME, ARMS)) {
      if (typeof A.follow === 'function') A.follow('dash', NAME, DASH);
      arm = A.arm(NAME) || '';
    }
  } catch (e) { arm = ''; }
  try { if (arm && W.document && W.document.documentElement) W.document.documentElement.classList.add('nsg-style-' + arm); } catch (e) { /* 見た目 だけ */ }
  const n = Object.create(null);
  // 数える（座標・名前 は 送らない。決まった 名前 だけ）
  function count(ev) {
    if (!arm || !EVS.includes(ev)) return false;
    n[ev] = (n[ev] || 0) + 1;
    if (n[ev] > CAP) return false;
    try { const A = W.nsgAB; return !!(A && typeof A.record === 'function' && A.record(ev)); } catch (e) { return false; }
  }
  // はじめて 本当に さわった とき：style を 見せた（GA の ab_exposure。ab_expose は ab.js が first_move で 送る）
  try {
    const d = W && W.document;
    if (arm && d && d.addEventListener) {
      const first = e => {
        if (e && e.isTrusted === false) return;
        try { W.nsgAB.expose(NAME); } catch (er) { /* noop */ }
        for (const t of ['pointerdown', 'keydown']) d.removeEventListener(t, first, true);
      };
      for (const t of ['pointerdown', 'keydown']) d.addEventListener(t, first, { capture: true, passive: true });
    }
  } catch (e) { /* 見せた 記録 が 無い だけ */ }
  return { NAME, ARMS, DASH, CAP, EVS, count, get arm() { return arm; }, get simple() { return arm === 'simple'; }, get rich() { return arm === 'rich'; }, get counts() { return Object.assign({}, n); } };
})();
