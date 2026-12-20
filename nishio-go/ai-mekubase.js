/* お米の めくばせ（2026-12-21）。止まって 約 3 秒で、近くの まだ 行っていない 名所の ほうを 見て、小さな 札を 出す。
   カメラも マイクも 使わない（端末の 外にも 中にも 映像を 取らない）。押しても 行き先は 変えない（見る だけ）。
   ポイント・カード・ゴール・セーブには さわらない。せっていの 切り替えは 朝の 確認まで 足さない（既定で 出す。窓の 上には 出さない）。 */
(function (root) {
  'use strict';
  var STILL_MS = 3000;
  var NEAR_M = 2500;
  var MOVE_M = 18;
  var ARROWS = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'];

  function dist(a, b) {
    if (!a || !b) return Infinity;
    var R = 6371000, rad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
  }

  function bearing(a, b) {
    var rad = Math.PI / 180;
    var y = Math.sin((b.lng - a.lng) * rad) * Math.cos(b.lat * rad);
    var x = Math.cos(a.lat * rad) * Math.sin(b.lat * rad) - Math.sin(a.lat * rad) * Math.cos(b.lat * rad) * Math.cos((b.lng - a.lng) * rad);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  }

  function arrow(a, b) {
    if (!a || !b || !isFinite(+a.lat) || !isFinite(+b.lat)) return '→';
    return ARROWS[Math.round(bearing(a, b) / 45) % 8];
  }

  function glance(a, b) {
    if (!a || !b || !isFinite(+a.lat) || !isFinite(+b.lat)) return { x: 0, y: 0 };
    var rad = bearing(a, b) * Math.PI / 180;
    return {
      x: Math.max(-3, Math.min(3, Math.sin(rad) * 3)),
      y: Math.max(-3, Math.min(3, -Math.cos(rad) * 3))
    };
  }

  function shortName(name) {
    var s = String(name || '').replace(/\s+/g, ' ').trim();
    var cut = s.replace(/（[^）]*）/g, '').replace(/\([^)]*\)/g, '').trim();
    s = cut || s;
    var chars = Array.from(s);
    if (chars.length > 12) return chars.slice(0, 11).join('') + '…';
    return s;
  }

  function bare(id) {
    return String(id || '').replace(/^[fn]-/, '');
  }

  function seen(spot, visited) {
    if (!spot || !visited) return false;
    var id = String(spot.id || ''), b = bare(id);
    if (!id && !b) return false;
    return !!(visited[id] || (b && (visited[b] || visited['f-' + b] || visited['n-' + b])));
  }

  function fromSpots(list) {
    var out = [];
    if (!list || !list.length) return out;
    for (var i = 0; i < list.length; i++) {
      var s = list[i];
      if (!s || s.shop || s.kind === 'npc') continue;
      var lat = +s.lat, lng = +s.lng, name = s.name ? String(s.name) : '';
      if (!isFinite(lat) || !isFinite(lng) || !name) continue;
      out.push({ id: s.id ? String(s.id) : '', name: name, lat: lat, lng: lng, src: 'spot' });
    }
    return out;
  }

  function fromLandmarks(items) {
    var out = [];
    if (!items || !items.length) return out;
    for (var i = 0; i < items.length; i++) {
      var m = items[i];
      if (!m || m.length < 4) continue;
      var lat = +m[0], lng = +m[1], name = m[3] ? String(m[3]) : '';
      if (!isFinite(lat) || !isFinite(lng) || !name) continue;
      out.push({ id: 'lm:' + lat.toFixed(4) + ',' + lng.toFixed(4), name: name, lat: lat, lng: lng, src: 'lm' });
    }
    return out;
  }

  function nearest(me, list, visited) {
    var best = null, bestD = NEAR_M;
    for (var i = 0; i < list.length; i++) {
      var s = list[i];
      if (seen(s, visited)) continue;
      var d = dist(me, s);
      if (d < bestD) { bestD = d; best = s; }
    }
    return best;
  }

  function pick(me, spots, landmarks, visited) {
    if (!me || !isFinite(+me.lat) || !isFinite(+me.lng)) return null;
    return nearest(me, spots || [], visited) || nearest(me, landmarks || [], visited);
  }

  function decide(s) {
    s = s || {};
    var now = +s.now || 0;
    var since = s.idleSince == null ? now : +s.idleSince;
    if (s.started === false || s.blocked || s.moving || !s.me || !isFinite(+s.me.lat) || !isFinite(+s.me.lng)) {
      return { show: false, spot: null, idleSince: now };
    }
    var spot = pick(s.me, s.spots || [], s.landmarks || [], s.visited || {});
    return { show: !!(spot && now - since >= STILL_MS), spot: spot, idleSince: since };
  }

  function place(rice, card, safe) {
    var gap = 6, w = card.w, h = card.h;
    var x = rice.left, y = rice.top - gap - h;
    if (y < safe.top) y = rice.bottom + gap;
    if (y + h > safe.bottom || x + w > safe.right) {
      var x2 = rice.right + gap;
      var y2 = Math.min(Math.max(rice.top, safe.top), safe.bottom - h);
      if (x2 + w <= safe.right && y2 >= safe.top) { x = x2; y = y2; }
    }
    if (x < safe.left) x = safe.left;
    if (y < safe.top) y = safe.top;
    if (x + w > safe.right) x = safe.right - w;
    if (y + h > safe.bottom) y = safe.bottom - h;
    if (x < safe.left) x = safe.left;
    if (y < safe.top) y = safe.top;
    return { left: Math.round(x), top: Math.round(y) };
  }

  var idleSince = null, anchor = null, booted = false, looking = false;
  var spotsCache = null, lmCache = null, spotsAsked = false, lmAsked = false;

  function gameSpots() {
    try {
      var G = root.nishioGo;
      if (!G || !Array.isArray(G.spots)) return null;
      if (!G.spots.length && !(G.spotsVersion > 0)) return null;
      return fromSpots(G.spots);
    } catch (e) { return null; }
  }

  function readVisits() {
    var bag = {};
    function take(vis) {
      if (!vis || typeof vis !== 'object') return;
      for (var k in vis) if (Object.prototype.hasOwnProperty.call(vis, k)) bag[k] = true;
    }
    try {
      var G = root.nishioGo;
      if (G && G.state) take(G.state.visits);
    } catch (e) { /* 記録が 読めなくても 札は 出さない だけで 止まらない */ }
    try {
      var ls = root.localStorage;
      if (ls && typeof ls.length === 'number') {
        for (var i = 0; i < ls.length; i++) {
          var key = ls.key(i);
          if (!key || key.indexOf('nsg_state') !== 0) continue;
          var raw = ls.getItem(key);
          if (!raw || raw.charAt(0) !== '{') continue;
          var o = JSON.parse(raw);
          if (o && o.visits) take(o.visits);
        }
      }
    } catch (e2) { /* 保存が こわれて いても 止まらない */ }
    return bag;
  }

  function herePos() {
    try {
      var G = root.nishioGo;
      if (G && G.me && isFinite(+G.me.lat) && isFinite(+G.me.lng)) return { lat: +G.me.lat, lng: +G.me.lng };
    } catch (e) { /* 位置が 無い */ }
    try {
      var P = root.nishioPixel, roll = P && P.maze && P.maze.roll, api = P && P.meiroApi;
      if (roll && roll.x != null && api && typeof api.toLatLng === 'function') {
        var ll = api.toLatLng(roll.x, roll.y);
        if (ll && isFinite(+ll.lat) && isFinite(+ll.lng)) return { lat: +ll.lat, lng: +ll.lng };
      }
    } catch (e2) { /* 絵の 位置が まだ */ }
    return null;
  }

  function readRoll() {
    try {
      var roll = root.nishioPixel && root.nishioPixel.maze && root.nishioPixel.maze.roll;
      if (roll && typeof roll === 'object') return roll;
    } catch (e) { /* まだ 転がって いない */ }
    return null;
  }

  function isMoving(me, roll, now) {
    if (roll) {
      if (Math.hypot(+roll.vx || 0, +roll.vy || 0) > 0.2) return true;
      if (roll.kind && roll.kind !== 'stop') return true;
    }
    if (me && anchor) {
      var d = dist(me, anchor);
      if (d > MOVE_M) return true;
      var dt = (now - anchor.t) / 1000;
      if (dt > 0.2 && dt < 8 && d / dt > 3) return true;
    }
    return false;
  }

  function isBlocked() {
    var doc = root.document;
    if (!doc) return true;
    try {
      if (doc.hidden) return true;
      var boot = doc.getElementById('bootCover');
      if (boot && !boot.classList.contains('off')) return true;
      var intro = doc.getElementById('intro');
      if (intro && !intro.hidden) return true;
      if (doc.body && doc.body.classList.contains('jump-open')) return true;
      if (root.NISHIO_MOVIE && root.NISHIO_MOVIE.playing) return true;
      if (doc.querySelector('.panel:not([hidden]), #pxInfo:not([hidden]), #howto:not([hidden]), #nazoWin:not([hidden]), [role="dialog"]:not([hidden]), .medashi:not([hidden]), #share:not([hidden]), #coupon:not([hidden]), .course-panel:not([hidden])')) return true;
    } catch (e) { return true; }
    return false;
  }

  function asJson(v) {
    if (!v) return null;
    if (typeof v === 'string') { try { return JSON.parse(v); } catch (e) { return null; } }
    return typeof v === 'object' ? v : null;
  }

  function grab(url) {
    if (typeof url !== 'string' || url.indexOf('http:') === 0 || url.indexOf('https:') === 0 || url.indexOf('//') === 0) return Promise.resolve(null);
    var warm = null;
    try { warm = root.__nsgWarm && root.__nsgWarm[url]; } catch (e) { warm = null; }
    return Promise.resolve(warm).then(asJson).catch(function () { return null; });
  }

  function ensureLists(me, visited) {
    var spots = gameSpots();
    if (spots) spotsCache = spots;
    else if (!spotsCache && !spotsAsked) {
      spotsAsked = true;
      grab('nishio-go/spots.json').then(function (j) { spotsCache = fromSpots(j && j.spots || []); }).catch(function () { spotsCache = []; });
    }
    var list = spots || spotsCache || [];
    if (!pick(me, list, [], visited) && !lmCache && !lmAsked) {
      lmAsked = true;
      grab('nishio-go/landmarks.json').then(function (j) { lmCache = fromLandmarks(j && j.items || []); }).catch(function () { lmCache = []; });
    }
    return { spots: list, landmarks: lmCache || [] };
  }

  function reduceMotion() {
    try { return !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches); }
    catch (e) { return false; }
  }

  function riceClientBox() {
    try {
      var doc = root.document, P = root.nishioPixel, cv = doc.getElementById('pxCanvas'), view = doc.getElementById('pxView');
      var box = P && P.maze && P.maze.riceBox;
      if (view && cv && box && box.length >= 4 && cv.width && view.offsetWidth) {
        var r = cv.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          var kx = r.width / cv.width, ky = r.height / cv.height;
          return { left: r.left + box[0] * kx, top: r.top + box[1] * ky, right: r.left + box[2] * kx, bottom: r.top + box[3] * ky };
        }
      }
      var marker = doc.querySelector('.me-wrap');
      if (marker) {
        var m = marker.getBoundingClientRect();
        if (m.width > 0 && m.height > 0) return { left: m.left, top: m.top, right: m.right, bottom: m.bottom };
      }
    } catch (e) { /* 位置が 取れなければ 上の 空きに 置く */ }
    return null;
  }

  function safeBox() {
    var doc = root.document;
    var w = root.innerWidth || doc.documentElement.clientWidth || 320;
    var h = root.innerHeight || doc.documentElement.clientHeight || 568;
    var left = 8, top = 8, right = w - 8, bottom = h - 8;
    function cut(el, edge) {
      if (!el) return;
      var r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      if (edge === 'top') top = Math.max(top, r.bottom + 8);
      if (edge === 'bottom') bottom = Math.min(bottom, r.top - 8);
    }
    try {
      cut(doc.querySelector('header.bar'), 'top');
      cut(doc.querySelector('nav.tabs'), 'bottom');
      var sheet = doc.getElementById('sheet');
      if (sheet && !sheet.hidden) cut(sheet, 'bottom');
      var cs = root.getComputedStyle(doc.documentElement);
      var sl = parseFloat(cs.getPropertyValue('--ai-sl')) || 0;
      var sr = parseFloat(cs.getPropertyValue('--ai-sr')) || 0;
      if (sl) left = Math.max(left, sl + 8);
      if (sr) right = Math.min(right, w - sr - 8);
      ['nazoFab', 'nsgAiKotoba'].forEach(function (id) {
        var el = doc.getElementById(id);
        if (!el || el.hidden) return;
        var r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && r.left < 96) left = Math.max(left, Math.min(r.right + 8, w * 0.45));
      });
    } catch (e) { /* 帯が 無くても 画面の 中に 収める */ }
    if (bottom - top < 44) { top = 8; bottom = Math.max(52, h - 8); }
    if (right - left < 44) { left = 0; right = w; }
    return { left: left, top: top, right: right, bottom: bottom };
  }

  function layout() {
    var doc = root.document;
    if (!doc) return;
    var wrap = doc.getElementById('aiMekubase');
    var btn = wrap && wrap.querySelector('button');
    if (!wrap || wrap.hidden || !btn) return;
    var safe = safeBox();
    var w = btn.offsetWidth || 160, h = Math.max(44, btn.offsetHeight || 44);
    var rice = riceClientBox();
    var pos = rice ? place(rice, { w: w, h: h }, safe) : { left: Math.round(safe.left), top: Math.round(safe.top) };
    wrap.style.left = pos.left + 'px';
    wrap.style.top = pos.top + 'px';
  }

  function hide() {
    looking = false;
    var doc = root.document;
    if (doc) {
      var wrap = doc.getElementById('aiMekubase');
      if (wrap) wrap.hidden = true;
    }
    try { if (root.__nsgAiSay) root.__nsgAiSay.release('mekubase'); } catch (e) { /* 席が 無くても しまう */ }
  }

  function ensureDom() {
    var doc = root.document;
    if (!doc || doc.getElementById('aiMekubase')) return;
    var css = doc.createElement('style');
    css.id = 'aiMekubaseStyle';
    css.textContent = ':root{--ai-sl:env(safe-area-inset-left,0px);--ai-sr:env(safe-area-inset-right,0px)}'
      + '#aiMekubase{position:fixed;z-index:940;margin:0;padding:0;border:0;background:transparent;pointer-events:none}'
      + '#aiMekubase[hidden]{display:none !important}'
      + '#aiMekubase button{pointer-events:auto;min-height:44px;min-width:44px;max-width:calc(100vw - 16px);box-sizing:border-box;padding:8px 12px;border-radius:14px;border:2px solid #6b5a3a;background:#fffdf6;color:#3d3426;font:700 15px/1.2 sans-serif;display:flex;align-items:center;gap:6px;text-align:left;cursor:pointer;white-space:nowrap;touch-action:manipulation;-webkit-tap-highlight-color:transparent}'
      + '#aiMekubase .nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:10em}'
      + '#aiMekubase .eyes{display:inline-block;transition:transform .25s linear}'
      + '@media (prefers-reduced-motion:reduce){#aiMekubase .eyes{transform:none !important;transition:none !important;animation:none !important}}';
    doc.head.appendChild(css);
    var wrap = doc.createElement('div');
    wrap.id = 'aiMekubase';
    wrap.hidden = true;
    var btn = doc.createElement('button');
    btn.type = 'button';
    function mark(cls, text) {
      var s = doc.createElement('span');
      s.className = cls;
      s.setAttribute('aria-hidden', 'true');
      s.textContent = text;
      return s;
    }
    btn.appendChild(mark('eyes', '👀'));
    btn.appendChild(mark('ar', '→'));
    var nm0 = doc.createElement('span');
    nm0.className = 'nm';
    btn.appendChild(nm0);
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      looking = true;
      var nm = btn.querySelector('.nm');
      var full = btn.getAttribute('data-full') || '';
      if (nm && full) nm.textContent = full;
      btn.setAttribute('data-look', '1');
      layout();
    });
    wrap.appendChild(btn);
    doc.body.appendChild(wrap);
  }

  function showSpot(me, spot) {
    if (root.__nsgAiSay && !root.__nsgAiSay.claim('mekubase', 20)) { hide(); return; }
    ensureDom();
    var doc = root.document;
    var wrap = doc.getElementById('aiMekubase');
    var btn = wrap.querySelector('button');
    var eyes = btn.querySelector('.eyes');
    var ar = btn.querySelector('.ar');
    var nm = btn.querySelector('.nm');
    var g = glance(me, spot);
    if (eyes) eyes.style.transform = reduceMotion() ? 'none' : ('translate(' + g.x.toFixed(1) + 'px,' + g.y.toFixed(1) + 'px)');
    if (ar) ar.textContent = arrow(me, spot);
    var label = shortName(spot.name);
    if (!looking && nm) nm.textContent = label;
    btn.setAttribute('data-id', spot.id || '');
    btn.setAttribute('data-full', spot.name);
    var look = '近くを 見る';
    try {
      var K = root.nsgAiKotoba, id = String(spot.id || ''), h = 0, hi;
      if (K && K.tone) {
        for (hi = 0; hi < id.length; hi++) h = (h + id.charCodeAt(hi)) % 97;
        look = K.tone('mekubase', h) || look;
      }
    } catch (e) { look = '近くを 見る'; }
    btn.setAttribute('aria-label', look + ' ' + label);
    wrap.hidden = false;
    layout();
  }

  function tick(now) {
    if (!root.document) return;
    if (root.document.hidden) return;
    try { tickBody(+now || Date.now()); } catch (e) { hide(); }
  }

  function tickBody(now) {
    try { if (root.__nsgAiRest && root.__nsgAiRest.on()) { hide(); return; } } catch (eR) { /* 休みが 読めなくても つづける */ }
    var roll = readRoll();
    var me = herePos();
    var blocked = isBlocked();
    var moving = isMoving(me, roll, now);
    if (!booted) {
      booted = true;
      var extra = 0;
      if (!moving && !blocked && roll && (roll.kind === 'stop' || roll.kind == null) && isFinite(+roll.idle) && +roll.idle > 0) extra = +roll.idle * 1000;
      idleSince = now - extra;
      if (me) anchor = { lat: me.lat, lng: me.lng, t: now };
    }
    if (moving) {
      if (me) anchor = { lat: me.lat, lng: me.lng, t: now };
      idleSince = now;
      hide();
      return;
    }
    if (blocked || !me) {
      idleSince = now;
      hide();
      return;
    }
    if (idleSince == null) idleSince = now;
    var visited = readVisits();
    var lists = ensureLists(me, visited);
    var d = decide({ now: now, idleSince: idleSince, moving: false, blocked: false, started: true, me: me, spots: lists.spots, landmarks: lists.landmarks, visited: visited });
    idleSince = d.idleSince;
    if (!d.show || !d.spot) { hide(); return; }
    showSpot(me, d.spot);
  }

  function onInput(e) {
    var wrap = root.document && root.document.getElementById('aiMekubase');
    if (wrap && e && e.target && wrap.contains(e.target)) return;
    idleSince = Date.now();
    hide();
  }

  function boot() {
    if (root.__nsgAiMekubaseBoot) return;
    root.__nsgAiMekubaseBoot = 1;
    try { if (root.__nsgAiSay) root.__nsgAiSay.onLose('mekubase', hide); } catch (e) { /* 席が 無くても 出す */ }
    try { if (root.__nsgAiRest) root.__nsgAiRest.listen(function (on) { if (on) hide(); }); } catch (eR) { /* 休みが 無くても 出す */ }
    ensureDom();
    ['pointerdown', 'touchstart', 'wheel'].forEach(function (t) {
      root.document.addEventListener(t, onInput, { capture: true, passive: true });
    });
    root.document.addEventListener('keydown', onInput, true);
    var pulse = 0;
    function arm() {
      if (pulse || (root.document && root.document.hidden)) return;
      pulse = setInterval(function () { tick(Date.now()); }, 400);
    }
    function disarm() { if (pulse) { clearInterval(pulse); pulse = 0; } }
    function away() { idleSince = Date.now(); hide(); disarm(); }
    function back() { arm(); tick(Date.now()); }
    root.document.addEventListener('visibilitychange', function () {
      if (root.document.hidden) away(); else back();
    });
    root.addEventListener('pagehide', away);
    root.addEventListener('pageshow', back);
    root.addEventListener('resize', function () { layout(); });
    arm();
    tick(Date.now());
  }

  root.NISHIO_AI_MEKUBASE = {
    STILL_MS: STILL_MS, NEAR_M: NEAR_M, MOVE_M: MOVE_M,
    dist: dist, shortName: shortName, arrow: arrow, glance: glance, seen: seen,
    fromSpots: fromSpots, fromLandmarks: fromLandmarks, pick: pick, decide: decide, place: place,
    tick: tick, hide: hide
  };

  if (!root.document) return;
  if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(typeof window !== 'undefined' ? window : this);
