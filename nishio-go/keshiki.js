// 西尾の 話の 景色（店主 2026-12-28「西尾の世界観を作り込む」）
// ・めずらしい 話の ゆかりの 所に、字の ない 小さな 景色を 出す：天竹神社の わた・八ツ面山の きらら・佐久島の 沖の 小さな 帆の 船（重吉さん）
// ・出どころは nishio-go/mezurashii.json の 同じ 話の カード（h01・h02・h06）。景色に 名前や 説明は 出さない
// ・道（8）・建物の 上には 置かない。お米の 上にも 重ねない。さわれない・道は ふさがない・四角（fillRect）だけで 描く
// ・遠い とき・窓が 開いて いる とき・せかいちずでは 描かない。こけても ゲームは 止まらない
(() => {
  'use strict';
  if (window.NSG_EDITION && window.NSG_EDITION.id !== 'shop') return;   // 西尾 だけ
  const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const month = Number(new Date(Date.now() + 9 * 3600e3).toISOString().slice(5, 7));
  // わたは 5〜6月 芽・7〜9月 花・10〜1月 白い わた・2〜4月は 畑を 休ませる
  const wata = month >= 10 || month === 1 ? 'wata' : month >= 7 ? 'hana' : month >= 5 ? 'me' : '';
  const COL = { g: '#4f8a3c', d: '#35662b', b: '#7a5a38', w: '#fffdf4', s: '#d9dccb', y: '#f6e9a4', r: '#b8405e', h: '#8a5a33', H: '#5f3b20', m: '#d9b98a', S: '#f3ead2', T: '#d3c6a2', f: '#ffffff', a: '#bfe3ee' };
  const ART = {
    wata: ['..ww....', '.wwww.ww', '.wswwwww', '..bg.wsw', 'ww.gdgb.', 'wwwgd.g.', '.sbdg...', '...b....'],
    hana: ['..yy....', '.yryy...', '..ygg.yy', '.g.gdyry', '.ggdg.y.', '...gdg..', '..gdg...', '...b....'],
    me: ['........', '........', '........', '..g..g..', '...gg...', '..gdgg..', '...d....', '...d....'],
    fune: ['........m.......', '.......SmSS.....', '......SSmSSS....', '.....SSTmTSSS...', '.....SSSmSSSS...', '.....SSTmTSSS...', '.....SSSmSSSS...', '........m.......', '.h......m.....hh', '.hhhhhhhhhhhhhh.', '..HhhhhhhhhhhH..', '...HHHHHHHHHH...', '.ff..ffff...fff.'],
  };
  const PLACES = [
    { id: 'wata', lat: 34.830273, lng: 137.059875, r: 13, codes: [2], every: 3, art: wata },
    { id: 'kirara', lat: 34.874824, lng: 137.076294, r: 17, codes: [14, 7], every: 13 },
    { id: 'fune', lat: 34.720629, lng: 137.048304, r: 26, codes: [5] },
  ];
  const hash = (x, y) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return (n ^ (n >>> 16)) >>> 0; };
  const pics = {};
  function pic(name) {   // 1点＝1/8 マスの 小さな 絵。1回だけ 描いて おく
    if (pics[name]) return pics[name];
    const a = ART[name], c = document.createElement('canvas');
    c.width = a[0].length; c.height = a.length;
    const g = c.getContext('2d');
    a.forEach((row, y) => [...row].forEach((k, x) => { if (COL[k]) { g.fillStyle = COL[k]; g.fillRect(x, y, 1, 1); } }));
    return (pics[name] = c);
  }
  function plan(P, p) {   // 置く マスを 決める（地図が まだ 読めて いない ときは null：あとで もう一度）
    const c = P.toTile(p.la, p.ln), cx = Math.floor(c.x), cy = Math.floor(c.y), out = [];
    const at = (x, y) => P.tileAt(x, y);
    for (let y = -p.r; y <= p.r; y++) for (let x = -p.r; x <= p.r; x++) if (at(cx + x, cy + y) === P.meiroApi.C.X) { if ((p.wait = (p.wait || 0) + 1) < 12) return null; break; }   // X：まだ 読めて いない（12回 まっても 来ない 所は あきらめて、読めた 所 だけに 置く）
    if (p.id === 'fune') {   // いちばん 近い、まわり 5マスも ぜんぶ 海の 所
      let best = null;
      for (let y = -p.r + 4; y <= p.r - 4; y++) for (let x = -p.r + 6; x <= p.r - 6; x++) {
        const d = x * x + y * y;
        if (best && d >= best.d) continue;
        let sea = true;
        for (let j = -3; sea && j <= 2; j++) for (let i = -5; sea && i <= 5; i++) sea = at(cx + x + i, cy + y + j) === 5;
        if (sea) best = { d, x: cx + x, y: cy + y };
      }
      return best ? [best] : [];
    }
    for (let y = -p.r; y <= p.r; y++) for (let x = -p.r; x <= p.r; x++) {
      const X = cx + x, Y = cy + y;
      if (x * x + y * y > p.r * p.r || !p.codes.includes(at(X, Y)) || hash(X, Y) % p.every) continue;
      if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => at(X + i, Y + j) === 8)) continue;   // 道の すぐ そばは あける
      out.push({ x: X, y: Y, k: hash(Y, X) % 1000 });
    }
    return out;
  }
  let cv = null, ctx = null, drew = false, chk = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    try {
      if (document.hidden) return;
      const P = window.nishioPixel, r = P && !P.worldMode ? P.roll : null, base = document.getElementById('pxCanvas');
      const near = r && r.x != null && base ? PLACES.find(p => { if (p.x == null) { const t = window.NISHIO_TATE, q = t ? t.fakeLL(p.lat, p.lng) : p; if (!q) { p.x = 1e9; p.y = 1e9; } else { const c = P.toTile(q.lat, q.lng); Object.assign(p, { la: q.lat, ln: q.lng, x: c.x, y: c.y }); } } return Math.hypot(p.x - r.x, p.y - r.y) < p.r + 24; }) : null;
      if (!near || (near.id === 'wata' && !wata)) { if (drew) { ctx.clearRect(0, 0, cv.width, cv.height); drew = false; } return; }
      if (!near.put) { if (now < chk) return; chk = now + 1200; near.put = plan(P, near); if (!near.put) return; }
      if (!cv) {
        cv = document.createElement('canvas'); cv.id = 'keshikiMap'; cv.setAttribute('aria-hidden', 'true');
        cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block;pointer-events:none;image-rendering:pixelated';
        base.after(cv); ctx = cv.getContext('2d');
      }
      const b = base.getBoundingClientRect(), W = Math.round(b.width), H = Math.round(b.height), d = Math.min(2, window.devicePixelRatio || 1);
      if (!W || !H) return;
      if (cv.width !== W * d || cv.height !== H * d) { cv.width = W * d; cv.height = H * d; }
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.setTransform(d, 0, 0, d, 0, 0); ctx.imageSmoothingEnabled = false; drew = true;
      const o = P.tileToClient(r.x, r.y), e = P.tileToClient(r.x + 1, r.y), T = Math.abs(e.x - o.x);
      if (!(T > 2)) return;
      const t = calm ? 0 : now / 1000;
      for (const m of near.put) {
        const sway = near.id === 'fune' ? Math.sin(t / 9) * 2 : 0, q = P.tileToClient(m.x + sway, m.y), x = q.x - b.left, y = q.y - b.top;
        if (x < -T * 3 || y < -T * 3 || x > W + T * 3 || y > H + T * 3) continue;
        if (Math.abs(q.x - o.x) < T * 1.6 && q.y - o.y < T * 1.4 && q.y - o.y > -T * 3.6) continue;   // お米の 上に かさねない
        if (near.id === 'kirara') {   // きらら：ときどき 十字に 光る
          const k = (t / 3.2 + m.k / 1000) % 1, s = Math.max(1, Math.round(T / 8));
          ctx.fillStyle = COL.a; ctx.fillRect(Math.round(x), Math.round(y), s, s);
          if (k < 0.22 || calm) { const n = k < 0.07 || k > 0.15 ? 1 : 2; ctx.fillStyle = COL.f; ctx.fillRect(Math.round(x) - s * n, Math.round(y), s * (2 * n + 1), s); ctx.fillRect(Math.round(x), Math.round(y) - s * n, s, s * (2 * n + 1)); }
        } else {
          const im = pic(near.id === 'fune' ? 'fune' : near.art), k = near.id === 'fune' ? T * 3.4 / im.width : T * 1.05 / 8, w = im.width * k, h = im.height * k;
          const up = near.id === 'fune' && !calm ? Math.round(Math.sin(t * 1.3)) * k * 0.5 : 0;
          ctx.drawImage(im, Math.round(x - w / 2), Math.round(y - h + T / 2 + up), Math.round(w), Math.round(h));
        }
      }
    } catch (e) { /* 景色が こけても ゲームは 止めない */ }
  }
  window.nsgKeshiki = { PLACES, wata };   // 確かめ用
  requestAnimationFrame(frame);
})();
