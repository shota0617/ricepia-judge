// かこみ線。取った カードの 場所を 金の 線で つなぐ。7つの 版で 共通。
// 店主の 写真と 価格表の 絵は ファイルが 無いので 出さない。論文の 出典文も 出さない。
// 浮き文字・札の 文字は 出さない（運営者の声 2026-12-16「他の文字も全て消去」）。線と 雪だけ 描く。
(() => {
  'use strict';
  const TILE_M = 8;
  const calm = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function hull(pts) {
    const p = pts.slice().sort((a, b) => a.x - b.x || a.y - b.y);
    if (p.length < 3) return p;
    const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
    const lower = [];
    for (const q of p) {
      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
      lower.push(q);
    }
    const upper = [];
    for (let i = p.length - 1; i >= 0; i--) {
      const q = p[i];
      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
      upper.push(q);
    }
    lower.pop(); upper.pop();
    return lower.concat(upper);
  }
  function inside(poly, x, y) {
    if (poly.length < 3) return false;
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if (((a.y > y) !== (b.y > y)) && (x < (b.x - a.x) * (y - a.y) / ((b.y - a.y) || 1e-9) + a.x)) c = !c;
    }
    return c;
  }
  function perimeter(poly) {
    let m = 0;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      m += Math.hypot(b.x - a.x, b.y - a.y) * TILE_M;
    }
    return m;
  }
  function scoreOf(meters, themes) {
    if (!(themes >= 2) || !(meters > 0)) return 0;
    return Math.round((meters / 2) * Math.log2(themes));
  }

  function boot() {
    const base = document.getElementById('pxCanvas');
    if (!base || document.getElementById('gcKakomi')) return;
    const cv = document.createElement('canvas');
    cv.id = 'gcKakomi';
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none';
    base.after(cv);
    const ctx = cv.getContext('2d');
    let snow = [];

    function points() {
      const G = window.nishioGotouchiCards;
      const P = window.nishioPixel;
      if (!G || !G.cityCards || !P || !P.toTile) return [];
      const got = new Set(G.cityCards.got());
      const out = [];
      const themes = new Set();
      for (const c of G.cityCards.list()) {
        if (!c || !got.has(c.file)) continue;
        let t = c.tile;
        if ((!t || typeof t.x !== 'number') && typeof c.lat === 'number' && typeof c.lng === 'number') t = P.toTile(c.lat, c.lng);
        if (!t || typeof t.x !== 'number') continue;
        out.push({ x: t.x + (c.dx || 0), y: t.y + (c.dy || 0) });
        if (c.theme) themes.add(c.theme);
      }
      return { pts: out, themes: themes.size };
    }

    function draw() {
      const P = window.nishioPixel;
      if (!P || !P.tileToClient || !P.roll || document.hidden) return;
      const r = base.getBoundingClientRect();
      if (!r.width) return;
      if (cv.width !== base.width || cv.height !== base.height) { cv.width = base.width; cv.height = base.height; }
      ctx.clearRect(0, 0, cv.width, cv.height);
      const pack = points();
      const poly = hull(pack.pts || []);
      const a = P.tileToClient(0, 0), b = P.tileToClient(1, 0);
      const T = Math.abs(b.x - a.x);
      if (T > 2 && poly.length) {
        ctx.beginPath();
        poly.forEach((q, i) => {
          const p = P.tileToClient(q.x, q.y);
          const x = (p.x - r.left) * (cv.width / r.width);
          const y = (p.y - r.top) * (cv.height / r.height);
          if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        });
        if (poly.length >= 3) ctx.closePath();
        ctx.strokeStyle = '#c4a15a';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      if (!calm() && (new Date().getMonth() === 11 || new Date().getMonth() <= 1)) {
        if (snow.length < 24) snow.push({ x: Math.random() * cv.width, y: -4, s: 2 + Math.random() * 2 });
        ctx.fillStyle = '#f7f1df';
        snow.forEach(p => { p.y += p.s; ctx.fillRect(p.x, p.y, 3, 3); if (p.y > cv.height) p.y = -4; });
      }
    }
    (function loop() { requestAnimationFrame(loop); try { draw(); } catch (e) { /* 線が 出せなくても 歩きは そのまま */ } })();
  }
  if (document.readyState === 'complete') boot();
  else window.addEventListener('load', boot);
  window.nsgKakomi = { hull, inside, scoreOf };
})();
