// お米の あいづち：曲がった・止まった・名所に 近づいた とき、お米の そばに 絵文字を 1秒 出す。
// いっしょに 遊んで いる 感じを、短い 反応で 返す。あいだは 8秒 以上。読み上げは 増やさない。保存は しない。
// ポイント・行き先・セーブは 変えない。pixel.js は 変えない（公開の 位置と 速さだけ 読む）。
(function (root) {
  'use strict';
  var GAP_MS = 8000;
  var SHOW_MS = 1000;
  var TURN_DEG = 55;
  var STOP_HOLD = 700;
  var SPEED_ON = 0.45;
  var NEAR_M = 70;
  var TILE_M = 8;
  var MARK = { turn: '♪', stop: '！', near: '♪' };

  function num(v) { return typeof v === 'number' && isFinite(v); }
  function fresh() {
    return { lastShow: -1e15, head: null, moving: false, stillAt: null, near: false, seenNear: false, tapMove: false, shown: 0 };
  }
  function copy(s) {
    return {
      lastShow: s.lastShow, head: s.head, moving: s.moving, stillAt: s.stillAt,
      near: s.near, seenNear: s.seenNear, tapMove: s.tapMove, shown: s.shown
    };
  }
  function heading(vx, vy, min) {
    if (!num(vx) || !num(vy)) return null;
    if (Math.hypot(vx, vy) < (min == null ? 1e-6 : min)) return null;
    var d = Math.atan2(vy, vx) * 180 / Math.PI;
    return d < 0 ? d + 360 : d;
  }
  function angDiff(a, b) {
    var d = Math.abs(a - b) % 360;
    return d > 180 ? 360 - d : d;
  }
  function distM(a, b) {
    var R = 6371000, rad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
  }
  // 1こま 分。started でない・窓が 開いて いる ときは 印を 出さない（状態は 進めるので、閉じた 瞬間に 遅れて 出ない）
  function step(state, ev) {
    var s = copy(state || fresh());
    var t = ev && ev.t;
    var speed = ev && ev.speed;
    var hasSpeed = num(speed);
    var movingNow = hasSpeed && speed >= SPEED_ON;
    var want = null;
    if (hasSpeed) {
      s.tapMove = false;
      if (movingNow) {
        s.moving = true;
        s.stillAt = null;
        if (num(ev.head)) {
          if (s.head == null) s.head = ev.head;
          else if (angDiff(ev.head, s.head) >= TURN_DEG) {
            want = 'turn';
            s.head = ev.head;
          }
        }
      } else if (s.moving) {
        if (s.stillAt == null) s.stillAt = t;
        if (num(t) && t - s.stillAt >= STOP_HOLD) {
          want = 'stop';
          s.moving = false;
          s.stillAt = null;
          s.head = null;
        }
      }
    } else if (ev && ev.tap) {
      s.moving = true;
      s.tapMove = true;
      s.stillAt = num(t) ? t : 0;
    } else if (s.tapMove && s.moving) {
      if (s.stillAt == null) s.stillAt = t;
      if (num(t) && t - s.stillAt >= STOP_HOLD) {
        want = 'stop';
        s.moving = false;
        s.tapMove = false;
        s.stillAt = null;
        s.head = null;
      }
    }
    if (ev && (ev.near === true || ev.near === false)) {
      if (s.seenNear && ev.near && !s.near) want = want || 'near';
      s.near = ev.near;
      s.seenNear = true;
    }
    var mark = null, reason = null;
    var ok = !!(ev && ev.started && !ev.covered && num(t) && t - s.lastShow >= GAP_MS);
    if (want && ok && MARK[want]) {
      reason = want;
      mark = MARK[want];
      s.lastShow = t;
      s.shown += 1;
    }
    return { state: s, mark: mark, reason: reason };
  }
  function overlaps(a, b) {
    return !!(a && b) && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  }
  // お米の そば。画面の 外と、手本・こよみ・下の 札に かぶらない 側を 選ぶ。320×568 でも 札の 中に 収める
  function place(rx, ry, box, size, blocks) {
    size = size || 28;
    var gap = 4;
    var options = [
      { x: rx + 16, y: ry - 34 },
      { x: rx - size - 16, y: ry - 34 },
      { x: rx + 16, y: ry + 16 },
      { x: rx - size - 16, y: ry + 16 }
    ];
    function clamp(p) {
      var minX = box.left + gap, minY = box.top + gap;
      var maxX = box.right - size - gap, maxY = box.bottom - size - gap;
      var x = p.x, y = p.y;
      if (maxX < minX) x = minX; else x = Math.max(minX, Math.min(maxX, x));
      if (maxY < minY) y = minY; else y = Math.max(minY, Math.min(maxY, y));
      return { x: x, y: y, size: size };
    }
    var i, p, rect, hit, b;
    for (i = 0; i < options.length; i++) {
      p = clamp(options[i]);
      rect = { left: p.x, top: p.y, right: p.x + size, bottom: p.y + size };
      hit = false;
      if (blocks) for (b = 0; b < blocks.length; b++) if (overlaps(rect, blocks[b])) { hit = true; break; }
      if (!hit) return p;
    }
    return clamp(options[0]);
  }
  function byId(doc, id) {
    try { return doc && doc.getElementById ? doc.getElementById(id) : null; } catch (e) { return null; }
  }
  function shownEl(el) {
    return !!(el && !el.hidden);
  }
  function boxOf(el) {
    if (!el || !el.getBoundingClientRect) return null;
    var b;
    try { b = el.getBoundingClientRect(); } catch (e) { return null; }
    if (!b || b.width < 8 || b.height < 8) return null;
    return { left: b.left, top: b.top, right: b.right, bottom: b.bottom };
  }
  function startedNow(doc) {
    var intro = byId(doc, 'intro');
    if (!intro || !intro.hidden) return false;
    var boot = byId(doc, 'bootCover');
    if (boot && !(boot.classList && boot.classList.contains('off'))) return false;
    return true;
  }
  function coveredNow(doc, win) {
    if (!doc || doc.hidden) return true;
    if (!startedNow(doc)) return true;
    try {
      var P = win && win.nishioPixel;
      if (P && typeof P.mapCovered === 'function' && P.mapCovered()) return true;
    } catch (e) { /* 窓の 判定が こわれて いても あいづちを 出さない 側に 倒す */ return true; }
    if (doc.querySelector && doc.querySelector('.panel:not([hidden]), [role="dialog"]:not([hidden]), #pxInfo:not([hidden]), #idleCard:not([hidden])')) return true;
    var rw = byId(doc, 'reward');
    if (rw && ((rw.classList && rw.classList.contains('show')) || (rw.childElementCount || 0) > 0)) return true;
    return false;
  }
  function readMotion(win, prevMe, prevT, now) {
    try {
      var P = win && win.nishioPixel;
      var roll = P && P.roll;
      if (roll && num(roll.x) && num(roll.y)) {
        var vx = num(roll.vx) ? roll.vx : 0, vy = num(roll.vy) ? roll.vy : 0;
        var hv = Math.hypot(vx, vy);
        var sp = num(roll.v) ? roll.v : hv;
        var head = sp >= SPEED_ON ? heading(vx, vy, 1e-6) : null;
        return { speed: sp, head: head, me: null };
      }
    } catch (e) { /* 位置が 読めない ときは 下へ */ }
    try {
      var G = win && win.nishioGo;
      var me = G && G.me;
      if (me && num(me.lat) && num(me.lng)) {
        var speed = 0, head2 = null, here = { lat: me.lat, lng: me.lng };
        if (prevMe && num(prevMe.lat) && num(now) && num(prevT) && now > prevT) {
          var dt = (now - prevT) / 1000;
          var tiles = distM(prevMe, here) / TILE_M;
          speed = dt > 0 ? tiles / dt : 0;
          if (speed >= SPEED_ON) {
            var lat = here.lat * Math.PI / 180;
            var dx = (here.lng - prevMe.lng) * Math.cos(lat);
            var dy = here.lat - prevMe.lat;
            head2 = heading(dx, dy, 1e-12);
          }
        }
        return { speed: speed, head: head2, me: here };
      }
    } catch (e2) { /* 地図の 中心が 読めない */ }
    return { speed: null, head: null, me: null };
  }
  function nearNow(win) {
    try {
      var G = win && win.nishioGo;
      if (!G || !G.me || typeof G.dist !== 'function') return null;
      var g = G.guide;
      if (!g || !num(g.lat) || !num(g.lng)) return null;
      var d = G.dist(G.me, g);
      if (!num(d)) return null;
      var r = NEAR_M;
      if (typeof G.guideRadius === 'function') {
        var rr = G.guideRadius(g);
        if (num(rr) && rr > 0) r = Math.max(NEAR_M, rr * 1.5);
      }
      return d <= r;
    } catch (e) { return null; }
  }
  function reduced(win) {
    try { return !!(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches); }
    catch (e) { return false; }
  }
  function ricePoint(win, doc) {
    try {
      var P = win.nishioPixel, R = P && P.roll;
      if (R && num(R.x) && num(R.y) && typeof P.tileToClient === 'function') {
        var c = P.tileToClient(R.x - 0.5, R.y - 0.5);
        if (c && num(c.x) && num(c.y)) return c;
      }
    } catch (e) { /* 画面の 位置が 無い */ }
    var me = doc.querySelector && doc.querySelector('.me');
    var mb = boxOf(me);
    if (mb) return { x: (mb.left + mb.right) / 2, y: (mb.top + mb.bottom) / 2 };
    var cv = boxOf(byId(doc, 'pxCanvas')) || boxOf(byId(doc, 'map'));
    if (cv) return { x: (cv.left + cv.right) / 2, y: cv.top + (cv.bottom - cv.top) * 0.42 };
    return { x: (win.innerWidth || 320) * 0.5, y: (win.innerHeight || 568) * 0.4 };
  }
  function viewBox(win, doc) {
    var b = boxOf(byId(doc, 'pxView')) || boxOf(byId(doc, 'pxCanvas')) || boxOf(byId(doc, 'map'));
    if (b) return b;
    var w = win.innerWidth || 320, h = win.innerHeight || 568, l = 0, t = 0, r = 0, btm = 0;
    try {
      var cs = win.getComputedStyle(doc.documentElement);
      l = parseFloat(cs.getPropertyValue('--ai-sl')) || 0;
      t = parseFloat(cs.getPropertyValue('--ai-st')) || 0;
      r = parseFloat(cs.getPropertyValue('--ai-sr')) || 0;
      btm = parseFloat(cs.getPropertyValue('--ai-sb')) || 0;
    } catch (e) { /* 余白が 読めなくても 画面の 中 */ }
    return { left: l, top: t, right: w - r, bottom: h - btm };
  }
  function blocksOf(doc) {
    var ids = ['tapDemo', 'koyomi', 'pxTilt', 'sheet', 'pxMsg', 'nsgAiKotoba', 'aiSakimawari', 'aiMekubase', 'nazoFab'];
    var out = [], i, el, b;
    for (i = 0; i < ids.length; i++) {
      el = byId(doc, ids[i]);
      if (!shownEl(el)) continue;
      b = boxOf(el);
      if (b) out.push(b);
    }
    return out;
  }
  var CSS = ':root{--ai-sl:env(safe-area-inset-left,0px);--ai-st:env(safe-area-inset-top,0px);--ai-sr:env(safe-area-inset-right,0px);--ai-sb:env(safe-area-inset-bottom,0px)}' +
    '#nsgAiAizuchi{position:fixed;z-index:4;width:28px;height:28px;margin:0;padding:0;border:0;pointer-events:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent;font:22px/28px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;text-align:center;filter:drop-shadow(0 1px 1px rgba(0,0,0,.35));animation:nsgAiAizuchi 1s ease-out both}' +
    '@keyframes nsgAiAizuchi{0%{opacity:0;transform:translateY(6px)}18%{opacity:1;transform:translateY(0)}75%{opacity:1}100%{opacity:0;transform:translateY(-8px)}}' +
    '#nsgAiAizuchi.still{animation:none;opacity:1;transform:none}' +
    '@media (prefers-reduced-motion:reduce){#nsgAiAizuchi{animation:none;opacity:1;transform:none}}';

  function install(win) {
    if (!win || !win.document || !win.document.body || win.__nsgAiAizuchiOn) return false;
    win.__nsgAiAizuchiOn = true;
    var doc = win.document;
    if (!byId(doc, 'nsgAiAizuchiStyle')) {
      var style = doc.createElement('style');
      style.id = 'nsgAiAizuchiStyle';
      style.textContent = CSS;
      (doc.head || doc.body).appendChild(style);
    }
    var st = fresh();
    var prevMe = null, prevT = 0, tap = false, hideTimer = 0, el = null;
    function onDown(e) {
      if (!e || e.isTrusted === false) return;
      var t = e.target;
      if (t && t.closest && t.closest('button,a,input,select,textarea,label,header,nav,#sheet,[role="dialog"],.panel')) return;
      tap = true;
    }
    if (doc.addEventListener) doc.addEventListener('pointerdown', onDown, { capture: true, passive: true });
    try { if (win.__nsgAiSay) win.__nsgAiSay.onLose('aizuchi', hide); } catch (e) { /* 席が 無くても 出す */ }
    function hide() {
      if (hideTimer && win.clearTimeout) { win.clearTimeout(hideTimer); hideTimer = 0; }
      if (el && el.parentNode) { try { el.parentNode.removeChild(el); } catch (e) { /* もう 無い */ } }
      el = null;
      try { if (win.__nsgAiSay) win.__nsgAiSay.release('aizuchi'); } catch (e2) { /* 席が 無くても しまう */ }
    }
    function allowed(mark) {
      return mark === '♪' || mark === '！' || mark === 'できた' || mark === 'もどった' || mark === 'いいね';
    }
    var softN = 0;
    function dayPart() {
      var h = new Date().getHours();
      return h < 11 ? '朝' : h < 16 ? '昼' : h < 19 ? '夕' : '夜';
    }
    function face(mark) {
      if (mark !== '♪') return mark;
      var m = softN ? dayPart() : '♪';
      softN += 1;
      return m;
    }
    function show(mark) {
      if(win.__nsgAiRest&&win.__nsgAiRest.on()){hide();return;}
      if (!allowed(mark)) return false;
      if (win.__nsgAiSay && !win.__nsgAiSay.claim('aizuchi', 10)) return false;
      var pt = ricePoint(win, doc);
      var pos = place(pt.x, pt.y, viewBox(win, doc), 28, blocksOf(doc));
      if (!el) {
        el = doc.createElement('div');
        el.id = 'nsgAiAizuchi';
        el.setAttribute('aria-hidden', 'true');
        doc.body.appendChild(el);
      }
      var shown = face(mark);
      el.textContent = shown;
      el.className = reduced(win) ? 'still' : '';
      if (el.style) {
        el.style.left = Math.round(pos.x) + 'px';
        el.style.top = Math.round(pos.y) + 'px';
        el.style.width = shown.length > 1 ? 'auto' : '';
        el.style.fontSize = shown.length > 1 ? '15px' : '';
      }
      if (hideTimer && win.clearTimeout) win.clearTimeout(hideTimer);
      hideTimer = win.setTimeout ? win.setTimeout(hide, SHOW_MS) : 0;
      return true;
    }
    function cheer(word) {
      var now = Date.now();
      if (doc.hidden || now - st.lastShow < GAP_MS || !show(word)) return false;
      st.lastShow = now;
      return true;
    }
    function tick() {
      try {
        if (doc.hidden || (win.__nsgAiRest && win.__nsgAiRest.on())) { hide(); return; }
        var now = (win.Date && typeof win.Date.now === 'function') ? win.Date.now() : Date.now();
        var mot = readMotion(win, prevMe, prevT, now);
        if (mot.me) prevMe = mot.me;
        prevT = now;
        var ev = {
          t: now, speed: mot.speed, head: mot.head, near: nearNow(win),
          started: startedNow(doc), covered: coveredNow(doc, win), tap: tap
        };
        tap = false;
        var r = step(st, ev);
        st = r.state;
        if (!ev.started || ev.covered) { hide(); return; }
        if (r.mark) show(r.mark);
      } catch (e) { /* あいづちが こわれても 遊びは つづく */ }
    }
    var pulse = 0;
    function arm() { if (pulse || doc.hidden || !win.setInterval) return; pulse = win.setInterval(tick, 250); }
    function disarm() { if (pulse && win.clearInterval) win.clearInterval(pulse); pulse = 0; }
    function away() { hide(); disarm(); }
    function back() { arm(); }
    if (doc.addEventListener) doc.addEventListener('visibilitychange', function () { if (doc.hidden) away(); else back(); });
    if (win.addEventListener) { win.addEventListener('pagehide', away); win.addEventListener('pageshow', back); }
    arm();
    api.tick = tick;
    api.hide = hide;
    api.cheer = cheer;
    return true;
  }

  var api = {
    GAP_MS: GAP_MS, SHOW_MS: SHOW_MS, TURN_DEG: TURN_DEG, STOP_HOLD: STOP_HOLD,
    SPEED_ON: SPEED_ON, NEAR_M: NEAR_M, TILE_M: TILE_M, MARK: MARK, CSS: CSS,
    fresh: fresh, step: step, heading: heading, angDiff: angDiff, distM: distM,
    place: place, overlaps: overlaps, readMotion: readMotion, nearNow: nearNow,
    startedNow: startedNow, coveredNow: coveredNow, reduced: reduced, install: install
  };
  root.NISHIO_AI_AIZUCHI = api;
  if (root.document && root.document.body) install(root);
})(window);
