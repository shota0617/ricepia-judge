// さんぽGO（7つの 版 ぜんぶ：西尾・岡崎・安城・碧南・蒲郡・高浜・幸田）：遊んで いる 地図の 上に ふる 雪
// （ファイルの 名前は 前の「かこみ線」の まま。読みこむ 7つの ページは そのまま）
// 店主 2026-12-16「囲み線はいらない」「米の価格表、クリスマス、サンタクロースなどもいらない」「農家さんも削除」「循環式精米機の削除」「店主の写真もいらない」：かこみ線（線・点数の 札・次の 名所の 丸・取った ときの 大きな 字）と、
//   お米の 価格表・クリスマス（サンタの そり・トナカイ・「メリークリスマス！」）・田んぼを たがやす 農家さん・循環式 精米機・はじめの 店主の 写真 を 外した。取った カードを 大きく 見せる のは gotouchi-cards.js の 札（#gcGet）が する。
// 店主 2026-12-16「米穀店、らいすぴあのお米っていう出るのは削除」：ときどき 出て いた 当店の お米の 袋（字「近藤米穀店 らいすぴあ の お米」）も 外した。
// のこした もの（押せない・ゲームを 止めない）：
// ・雪（店主 2026-12-15「雪も降る。季節感を出す」）：日本時間の 12〜2月は 地図に いつも 雪が しずかに ふる（40つぶ）。動きを へらす 設定の 端末では ふらせない。
// 保存・通信・音 は しない。
window.nsgKakomi = (() => {
  'use strict';
  const W = typeof window !== 'undefined' ? window : null;
  const doc = typeof document !== 'undefined' ? document : null;
  const fin = v => typeof v === 'number' && isFinite(v);
  const SNOW_N = 40;
  // 雪の 季節か（日本時間の 12・1・2月）
  function snowOn(ms) { const m = new Date((fin(ms) ? ms : Date.now()) + 9 * 3600 * 1000).getUTCMonth(); return m === 11 || m === 0 || m === 1; }
  const calm = () => { try { return !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } };
  let cv = null, ctx = null, lastErr = '';
  // いちばん 上の 透明な 1枚（ゲームの 吹き出しや カードに かくれない。押せない）。地図の カードの 層が できて から 作る
  function mount() {
    if (cv) return true;
    if (!doc.getElementById('gotouchiCardsMap')) return false;
    cv = doc.createElement('canvas');
    cv.id = 'kakomiFx'; cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;display:block;pointer-events:none;z-index:60';
    doc.body.appendChild(cv);
    ctx = cv.getContext('2d');
    return true;
  }
  // いつもの 雪（ゆっくり ゆれながら おちる 丸い つぶ。大・中・小）
  function drawSnow(now) {
    if (!snowOn() || calm()) return;
    const w = cv.width, hgt = cv.height, dpr = Math.min(W.devicePixelRatio || 1, 3), t = now / 1000;
    ctx.save();
    for (let i = 0; i < SNOW_N; i++) {
      const sz = i % 5 === 0 ? 3.4 : i % 2 ? 2.2 : 1.5, sp = 18 + (i % 7) * 5 + sz * 4;
      const x = ((i * 97.3) % 1) * 0 + ((i * 211.7) % w) + Math.sin(t * 0.7 + i) * 14 * dpr;
      const y = ((i * 131.9) + t * sp * dpr) % (hgt + 20 * dpr) - 10 * dpr;
      ctx.globalAlpha = sz > 3 ? 0.85 : 0.7;
      ctx.fillStyle = '#ffffff'; ctx.shadowColor = 'rgba(120,150,200,.6)'; ctx.shadowBlur = 2 * dpr;
      ctx.beginPath(); ctx.arc(x, y, sz * dpr, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  function frame(now) {
    W.requestAnimationFrame(frame);
    try {
      if (doc.hidden || !mount()) return;
      const dpr = Math.min(W.devicePixelRatio || 1, 3), fw = Math.round((W.innerWidth || 0) * dpr), fh = Math.round((W.innerHeight || 0) * dpr);
      if (cv.width !== fw || cv.height !== fh) { cv.width = fw; cv.height = fh; } else ctx.clearRect(0, 0, fw, fh);
      drawSnow(now);
    } catch (e) { lastErr = String(e && e.stack || e).slice(0, 300); /* 描けない だけ（遊びは そのまま） */ }
  }
  function start() {
    if (!W || !doc || !doc.createElement || typeof W.requestAnimationFrame !== 'function') return;
    W.requestAnimationFrame(frame);
  }
  start();
  return { SNOW_N, snowOn, state: () => ({ err: lastErr }) };
})();
