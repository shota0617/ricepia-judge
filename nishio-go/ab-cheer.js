// A/B cheer（2026-12-17 運営者「他にもABテストをゲームの中に入れて」。nishio-go/ab.js・docs/ab-more-1217.md）
// off＝いま（何も しない）／ on＝はじめて 地図に さわった（本物の 指・マウス）・矢印キー を 押した 0.22秒 後（タップ の のび の あと）、お米 の まわり に 小さな きらめき（0.6秒）と
// もとから ある やさしい 音（pixel.js の 金の 米つぶ の「ちりん」＝ nishioPixel.cheerSound。🔇・音を 切って いる 間 は 鳴らない）。
// 字・窓・始まりの 画面・着いた ときの カード は 作らない。さわれない（pointer-events:none）。遊び の 時間・動き は 変えない（見た目 と 音 だけ）。
// 「タップ！」の 手本（#tapDemo）に かかる ときは きらめき を 出さない（音 だけ）。「動きを へらす」設定 では こさ だけ（長さ は 同じ）。1回 の 開き で 1回 だけ。
window.nsgCheer = (() => {
  'use strict';
  const SHOW_MS = 600, N = 6, R = 26, DOT = 7;
  const AFTER_MS = 220;   // さわって から きらめき・音 まで（お米 の タップ の のび RICE_TAP_MS 200 より 後）
  const KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D'];
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const st = { arm: '', done: false, shown: 0, sound: 0, skipped: '' };
  function armNow() { try { const A = W && W.nsgAB; return A && typeof A.arm === 'function' ? A.arm('cheer') : ''; } catch (e) { return ''; } }
  // きらめき の 点 の 置き場（純関数）：お米 の 中心 (cx, cy) の まわり に n こ。返す のは 各点 の { x, y }（画面 の px）
  function dots(cx, cy, n = N, r = R) {
    const out = [];
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / n; out.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }); }
    return out;
  }
  // 四角 a と b が かさなる か（ふち が ふれる だけ は かさならない）
  function hit(a, b) { return !!(a && b) && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom; }
  function riceAt() {
    try {
      const P = W.nishioPixel, R0 = P && P.roll;
      if (!R0 || R0.x == null || typeof P.tileToClient !== 'function') return null;
      const c = P.tileToClient(R0.x - 0.5, R0.y - 0.5);
      return Number.isFinite(c.x) && Number.isFinite(c.y) ? c : null;
    } catch (e) { return null; }
  }
  function calm() { try { return !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } }
  function sparkle() {
    const c = riceAt();
    if (!c || !doc.body) { st.skipped = 'rice'; return false; }
    const box = { left: c.x - R - DOT, top: c.y - R - DOT, right: c.x + R + DOT, bottom: c.y + R + DOT };
    const demo = doc.getElementById('tapDemo');
    if (demo && !demo.hidden) { const d = demo.getBoundingClientRect(); if (d.width > 0 && hit(box, d)) { st.skipped = 'demo'; return false; } }
    const wrap = doc.createElement('div');
    wrap.id = 'nsgCheer';
    wrap.classList.add('nsg-cheer');
    if (calm()) wrap.classList.add('calm');
    wrap.setAttribute('aria-hidden', 'true');
    for (const p of dots(c.x, c.y)) {
      const s = doc.createElement('i');
      s.style.left = Math.round(p.x - DOT / 2) + 'px';
      s.style.top = Math.round(p.y - DOT / 2) + 'px';
      s.style.setProperty('--dx', Math.round((p.x - c.x) * 0.5) + 'px');
      s.style.setProperty('--dy', Math.round((p.y - c.y) * 0.5) + 'px');
      wrap.appendChild(s);
    }
    doc.body.appendChild(wrap);
    st.shown++;
    setTimeout(() => { try { wrap.remove(); } catch (e) { /* noop */ } }, SHOW_MS + 50);
    return true;
  }
  function onFirst(e) {
    if (st.done || !e || e.isTrusted === false) return;
    if (e.type === 'keydown' && !KEYS.includes(e.key)) return;
    if (e.type === 'pointerdown') { const t = e.target; if (t && t.closest && t.closest('button, a, input, select, textarea, label, header, #sheet, [role="dialog"], .panel')) return; }   // ボタン・上 の 棒・下 の 札・窓 は 地図 に さわった こと に しない
    st.done = true;
    for (const k of ['pointerdown', 'keydown']) doc.removeEventListener(k, onFirst, true);
    if (st.arm !== 'on') return;
    setTimeout(cheer, AFTER_MS);   // 押した こま の のび（pixel.js の riceTapPre・0.2秒）が すんで から。押した しゅんかん の 仕事 を ふやさない（のび が 小さく 見えない ように）
  }
  function cheer() {
    try { sparkle(); } catch (e2) { /* 出なくても 遊びは つづく */ }
    try { const P = W.nishioPixel; if (P && typeof P.cheerSound === 'function') { P.cheerSound(); st.sound++; } } catch (e2) { /* 音 なし */ }
  }
  function start() {
    if (!doc) return;
    st.arm = armNow();
    if (st.arm !== 'on') return;   // off・組 なし：何も しない（今 の まま）
    for (const k of ['pointerdown', 'keydown']) doc.addEventListener(k, onFirst, { capture: true, passive: true });
  }
  start();
  return { SHOW_MS, AFTER_MS, N, R, DOT, dots, hit, state: () => Object.assign({}, st) };
})();
