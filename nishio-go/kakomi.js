// かこみ線。取った カードの 場所を 金の 線で つなぐ。7つの 版で 共通。
// 店主の 写真と 価格表の 絵は ファイルが 無いので 出さない。論文の 出典文も 出さない。
(() => {
  'use strict';
  const TILE_M = 8;
  const TEXT = {
    inside: '📍 いま 線の 内がわ：ここの カードは ただ乗り',
    outside: '📍 いま 線の 外：カードを 取ると 線が のびる',
    head: '🧭 かこみ線',
    two: 'テーマが 2つ に なると 点が つくよ',
    three: '3か所 あつめると 内がわが できる。内がわは ただ乗り',
    ride: 'ただ乗り！ 線は のびない',
    start: 'かこみ線 スタート！',
    rice: '近藤米穀店 らいすぴあ の お米',
    owner: 'いってらっしゃい！',
    ownerName: '近藤米穀店 らいすぴあ 五代目',
    xmas: 'メリークリスマス！',
    mill: '循環式 精米機',
    millSub: 'お米が 何回も 回って 少しずつ 白く なる',
    farm: '田んぼを たがやす 農家さん',
    farmSub: 'おいしい お米は 土づくり から',
  };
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
    const note = document.createElement('div');
    note.id = 'gcKakomiNote';
    note.setAttribute('role', 'status');
    note.style.cssText = 'position:absolute;left:8px;bottom:8px;max-width:min(280px,70vw);pointer-events:none;background:#f7f1df;color:#243024;border:2px solid #c4a15a;border-radius:12px;padding:6px 8px;font:12px/1.4 sans-serif;z-index:5';
    const view = document.getElementById('pxView') || base.parentElement;
    if (view) view.appendChild(note);
    const fx = document.createElement('div');
    fx.id = 'gcKakomiFx';
    fx.style.cssText = 'position:absolute;left:50%;top:72px;transform:translateX(-50%);pointer-events:none;text-align:center;color:#2f5e32;font-weight:700;text-shadow:0 1px 0 #f7f1df;z-index:6';
    if (view) view.appendChild(fx);
    const ctx = cv.getContext('2d');
    let prevN = -1;
    let prevScore = 0;
    let snow = [];
    const city = (window.NSG_EDITION && window.NSG_EDITION.id) || 'nishio';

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
      const meters = poly.length >= 2 ? perimeter(poly.length >= 3 ? poly : poly.concat(poly[0] ? [] : [])) : 0;
      const sc = scoreOf(poly.length >= 3 ? perimeter(poly) : 0, pack.themes || 0);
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
      const roll = P.roll;
      const inn = roll && poly.length >= 3 && inside(poly, roll.x, roll.y);
      const n = (pack.pts || []).length;
      let line = TEXT.head + ' ';
      if (n < 3) line += TEXT.start;
      else if ((pack.themes || 0) < 2) line += TEXT.two;
      else line += 'まわり ' + Math.round(poly.length >= 3 ? perimeter(poly) : 0) + 'm ÷ 2 × log2(テーマ ' + pack.themes + 'つ) ' + sc + '点';
      line += inn ? ' ' + TEXT.ride : (n >= 3 ? ' ' + TEXT.outside : '');
      if (n >= 3 && !inn) line += ' ' + TEXT.inside.replace('📍 ', '');
      note.textContent = line;
      if (n > prevN && prevN >= 0) {
        const bits = [TEXT.rice, TEXT.mill + ' ' + TEXT.millSub, TEXT.farm + ' ' + TEXT.farmSub];
        const month = new Date().getMonth() + 1;
        const day = new Date().getDate();
        if (month === 12 && day >= 1 && day <= 25) bits.push(TEXT.xmas);
        if (city === 'nishio' && prevN === 0) bits.unshift(TEXT.owner + ' ' + TEXT.ownerName);
        fx.textContent = sc > prevScore ? bits[n % bits.length] + ' 線が のびた +' + (sc - prevScore) + '点' : (inn ? TEXT.ride : bits[n % bits.length]);
      }
      prevN = n;
      prevScore = sc;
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
  window.nsgKakomi = { hull, inside, scoreOf, TEXT };
})();
