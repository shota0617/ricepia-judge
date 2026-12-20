// お米からの「さきまわりの ひとこと」（2026-12-21）。
// 先に 提案し、決めるのは いつも 遊ぶ人。ボタンは「見る」「あとで」の 2つ。
// 1回の あそびで 1回まで。押さなくても 失う ものは ない。
// 「見る」は 名所の 説明を 開くだけ。行き先・ゴール・ポイント・移動は 変えない。
// 「あとで」は その 名所を その日のうち 出さない（次の 日に わすれる）。
// 保存は nsg_ai_sakimawari だけ。壊れて いても 止まらない。
// 近藤米穀店らいすぴあ制作・非公式。
(function (root) {
  'use strict';
  var KEY = 'nsg_ai_sakimawari';
  var VER = 1;
  var IDLE_MS = 8000;
  var QUIET_MS = 6000;

  function dayKey(ms) {
    var t = (typeof ms === 'number' && isFinite(ms)) ? ms : Date.now();
    var d = new Date(t + 9 * 60 * 60 * 1000);
    function p2(n) { return (n < 10 ? '0' : '') + n; }
    return d.getUTCFullYear() + '-' + p2(d.getUTCMonth() + 1) + '-' + p2(d.getUTCDate());
  }
  function validDay(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var y = +s.slice(0, 4), m = +s.slice(5, 7), d = +s.slice(8, 10);
    if (m < 1 || m > 12 || d < 1 || d > 31) return false;
    var dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }
  function bare(id) { return String(id || '').replace(/^[fn]-/, ''); }
  function shortName(name) {
    var s = String(name || '').replace(/\s+/g, ' ').trim();
    var cut = s.replace(/（[^）]*）/g, '').replace(/\([^)]*\)/g, '').trim();
    s = cut || s;
    var chars = Array.from(s);
    if (chars.length > 14) return chars.slice(0, 13).join('') + '…';
    return s;
  }
  function line(name, n) {
    var s = shortName(name), soft = false, t = '', i = n > 0 ? (n % 3) : 0;
    try {
      var K = root.nsgAiKotoba;
      soft = !!(K && K.more && !K.more());
      if (K && K.tone) t = K.tone(soft ? 'sakiS' : 'saki', i) || '';
    } catch (e) { soft = false; t = ''; }
    if (t) return t.split('%s').join(s);
    return soft ? ('🍚 ' + s + '？') : ('🍚 つぎは ' + s + ' を 見に行く？');
  }
  function dist(a, b) {
    if (!a || !b || !isFinite(+a.lat) || !isFinite(+b.lat) || !isFinite(+a.lng) || !isFinite(+b.lng)) return 1e12;
    var R = 6371000, rad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
  }
  function seen(spot, visited) {
    if (!spot || !visited) return false;
    var id = String(spot.id || ''), b = bare(id);
    if (!id && !b) return false;
    return !!(visited[id] || (b && (visited[b] || visited['f-' + b] || visited['n-' + b])));
  }
  function fromSpots(list, onlyFeatured) {
    var out = [];
    if (!list || !list.length) return out;
    for (var i = 0; i < list.length; i++) {
      var s = list[i];
      if (!s || s.shop || s.normal || s.kind === 'npc') continue;
      if (onlyFeatured && s.featured !== true) continue;
      var lat = +s.lat, lng = +s.lng, name = s.name ? String(s.name) : '';
      if (!s.id || !isFinite(lat) || !isFinite(lng) || !name) continue;
      out.push({ id: String(s.id), name: name, lat: lat, lng: lng, desc: s.desc ? String(s.desc) : '', raw: s });
    }
    return out;
  }
  function pick(list, opt) {
    opt = opt || {};
    var later = opt.later || [], visited = opt.visited || {}, guide = bare(opt.guideId || '');
    var me = opt.me && isFinite(+opt.me.lat) && isFinite(+opt.me.lng) ? opt.me : null;
    var cands = [];
    for (var i = 0; i < (list || []).length; i++) {
      var s = list[i];
      if (!s || seen(s, visited)) continue;
      var b = bare(s.id);
      if (!b || later.indexOf(b) >= 0 || later.indexOf(s.id) >= 0) continue;
      if (guide && b === guide) continue;
      cands.push(s);
    }
    cands.sort(function (a, b) {
      if (me) {
        var d = dist(me, a) - dist(me, b);
        if (d) return d;
      }
      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    });
    return cands.length ? cands[0] : null;
  }
  function emptySave() { return { v: VER, lastDay: '', later: [] }; }
  function parseSave(raw) {
    var o = null;
    try {
      if (typeof raw === 'string') o = JSON.parse(raw);
      else if (raw && typeof raw === 'object') o = raw;
    } catch (e) { o = null; }
    if (!o || o.v !== VER) return emptySave();
    var day = validDay(o.lastDay) ? o.lastDay : '';
    var later = [], src = Array.isArray(o.later) ? o.later : [];
    for (var i = 0; i < src.length && later.length < 40; i++) {
      var id = bare(src[i]);
      if (id && id.length <= 80 && later.indexOf(id) < 0 && /^[\w:-]+$/.test(id)) later.push(id);
    }
    return { v: VER, lastDay: day, later: later };
  }
  function heldIds(save, today) {
    var s = parseSave(save && typeof save === 'object' ? save : (typeof save === 'string' ? save : null));
    if (!s.lastDay || s.lastDay !== today) return [];
    return s.later.slice();
  }
  function pushLater(save, id, today) {
    var base = parseSave(save && typeof save === 'object' ? save : (typeof save === 'string' ? save : null));
    var later = (base.lastDay && base.lastDay === today) ? base.later.slice() : [];
    var b = bare(id);
    if (b && later.indexOf(b) < 0) later.push(b);
    if (later.length > 40) later = later.slice(later.length - 40);
    return { v: VER, lastDay: validDay(today) ? today : '', later: later };
  }
  function decide(s) {
    s = s || {};
    if (s.offered || !s.spot) return { show: false, where: '' };
    if (s.logOpen && !s.hardBlocked) return { show: true, where: 'log' };
    if (!s.mapBlocked && !s.hardBlocked && s.idleMs >= IDLE_MS && s.quietMs >= QUIET_MS) return { show: true, where: 'map' };
    return { show: false, where: '' };
  }
  function store() {
    try { return root.localStorage || null; } catch (e) { return null; }
  }
  function readSave() {
    try {
      var s = store();
      if (!s || typeof s.getItem !== 'function') return emptySave();
      return parseSave(s.getItem(KEY));
    } catch (e) { return emptySave(); }
  }
  function writeSave(obj) {
    try {
      var s = store();
      if (!s || typeof s.setItem !== 'function') return false;
      var clean = parseSave(obj && typeof obj === 'object' ? obj : null);
      s.setItem(KEY, JSON.stringify({ v: VER, lastDay: clean.lastDay, later: clean.later }));
      return true;
    } catch (e) { return false; }
  }

  var api = {
    KEY: KEY, IDLE_MS: IDLE_MS, QUIET_MS: QUIET_MS,
    dayKey: dayKey, validDay: validDay, bare: bare, shortName: shortName, line: line, dist: dist, seen: seen,
    fromSpots: fromSpots, pick: pick, emptySave: emptySave, parseSave: parseSave, heldIds: heldIds, pushLater: pushLater,
    decide: decide, readSave: readSave, writeSave: writeSave
  };
  root.nsgAiSakimawari = api;
  if (typeof document === 'undefined' && !root.document) return;

  var bootAt = 0, idleAt = 0, offered = false, where = '', spot = null, asked = false, cache = null;
  function doc() { return root.document; }
  function $(id) { var d = doc(); return d ? d.getElementById(id) : null; }
  function openEl(el) { return !!(el && !el.hidden); }
  function shownBox(el) {
    if (!openEl(el)) return false;
    try {
      var r = el.getBoundingClientRect();
      return r.width > 0 || r.height > 0;
    } catch (e) { return false; }
  }
  function hardBlocked() {
    var d = doc();
    if (!d) return true;
    try {
      if (d.hidden) return true;
      var boot = $('bootCover');
      if (boot && !boot.classList.contains('off')) return true;
      if (openEl($('intro'))) return true;
      if (d.body && d.body.classList.contains('jump-open')) return true;
      if (root.NISHIO_MOVIE && root.NISHIO_MOVIE.playing) return true;
      if (root.__nsgOkaeriOn) return true;
      if (d.querySelector('#howto:not([hidden]), #pxInfo:not([hidden]), #share:not([hidden]), #coupon:not([hidden]), #reward.show, .medashi:not([hidden]), [role="dialog"]:not([hidden])')) return true;
      var idle = $('idleCard');
      if (idle && idle.classList.contains('on')) return true;
      if (d.querySelector('.idle-card.on')) return true;
    } catch (e) { return true; }
    return false;
  }
  function otherPanel() {
    var d = doc();
    if (!d) return false;
    var ps = d.querySelectorAll('.panel');
    for (var i = 0; i < ps.length; i++) {
      if (ps[i].id === 'panel-log') continue;
      if (!ps[i].hidden) return true;
    }
    return false;
  }
  function logOpen() { return openEl($('panel-log')) && !otherPanel(); }
  function mapBlocked() {
    if (hardBlocked() || otherPanel() || openEl($('panel-log'))) return true;
    if (shownBox($('tapDemo')) || shownBox($('tiltHint'))) return true;
    return false;
  }
  function readVisits() {
    var bag = {};
    try {
      var st = root.nishioGo && root.nishioGo.state;
      var vis = st && st.visits;
      if (vis && typeof vis === 'object') {
        for (var k in vis) if (Object.prototype.hasOwnProperty.call(vis, k) && vis[k]) bag[k] = true;
      }
    } catch (e) { /* 記録が 読めなくても 止まらない */ }
    return bag;
  }
  function readGuide() {
    try {
      var st = root.nishioGo && root.nishioGo.state;
      var g = st && st.guide;
      if (g && g.id) return String(g.id);
    } catch (e) { /* 行き先は 読まない */ }
    return '';
  }
  function readMe() {
    try {
      var me = root.nishioGo && root.nishioGo.me;
      if (me && isFinite(+me.lat) && isFinite(+me.lng)) return { lat: +me.lat, lng: +me.lng };
    } catch (e) { /* 位置が 無い */ }
    return null;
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
  function listNow() {
    try {
      var G = root.nishioGo;
      if (G && Array.isArray(G.spots) && G.spots.length) return fromSpots(G.spots, true);
    } catch (e) { /* まだ 読みこみ中 */ }
    if (cache) return cache;
    if (!asked) {
      asked = true;
      grab('nishio-go/spots.json').then(function (j) { cache = fromSpots(j && j.spots || [], false); }).catch(function () { cache = []; });
    }
    return null;
  }
  function intersects(a, b) {
    if (!a || !b || a.width <= 0 || a.height <= 0 || b.width <= 0 || b.height <= 0) return false;
    return a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1;
  }
  function injectStyle() {
    var d = doc();
    if (!d || $('aiSakimawariStyle')) return;
    var s = d.createElement('style');
    s.id = 'aiSakimawariStyle';
    s.textContent = [
      '#aiSakimawari{box-sizing:border-box;background:#fffdf6;border:2px solid #6b5a3a;border-radius:14px;padding:10px 12px;color:#3d3426}',
      '#aiSakimawari[hidden]{display:none !important}',
      '#aiSakimawari.is-map{position:fixed;z-index:940;left:max(8px,env(safe-area-inset-left,0px));top:calc(var(--bar-h,52px) + 60px);width:min(280px,calc(100vw - 72px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)));margin:0}',
      '#aiSakimawari.is-log{position:static;width:100%;max-width:100%;z-index:auto;margin:8px 0}',
      '#aiSakimawari p{margin:0 0 8px;font-size:15px;line-height:1.4}',
      '#aiSakimawari .ai-saki-btns{display:flex;gap:8px}',
      '#aiSakimawari button{flex:1 1 44px;min-height:44px;min-width:44px;box-sizing:border-box;border:0;border-radius:10px;padding:8px 10px;background:#2f5d3a;color:#fff;font-weight:700;font-size:16px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}',
      '#aiSakimawari button.ghost{background:#fff;color:#2f5d3a;border:2px solid #2f5d3a}',
      '@media (prefers-reduced-motion: reduce){#aiSakimawari,#aiSakimawari *{animation:none !important;transition:none !important}}'
    ].join('');
    (d.head || d.documentElement).appendChild(s);
  }
  function ensureCard() {
    var d = doc();
    if (!d) return null;
    var card = $('aiSakimawari');
    if (card) return card;
    injectStyle();
    card = d.createElement('div');
    card.id = 'aiSakimawari';
    card.className = 'card';
    card.hidden = true;
    card.setAttribute('role', 'group');
    card.setAttribute('aria-label', 'さきまわりの ひとこと');
    var p = d.createElement('p');
    p.id = 'aiSakimawariText';
    var when = d.createElement('p');
    when.id = 'aiSakimawariWhen';
    when.hidden = true;
    var row = d.createElement('div');
    row.className = 'ai-saki-btns';
    var see = d.createElement('button');
    see.type = 'button';
    see.id = 'aiSakimawariSee';
    see.textContent = '見る';
    var later = d.createElement('button');
    later.type = 'button';
    later.id = 'aiSakimawariLater';
    later.className = 'ghost';
    later.textContent = 'あとで';
    function stop(e) { e.preventDefault(); e.stopPropagation(); }
    see.addEventListener('click', function (e) { stop(e); onSee(); });
    later.addEventListener('click', function (e) { stop(e); onLater(); });
    row.appendChild(see);
    row.appendChild(later);
    card.appendChild(p);
    card.appendChild(when);
    card.appendChild(row);
    d.body.appendChild(card);
    return card;
  }
  function hideCard() {
    var card = $('aiSakimawari');
    if (card) card.hidden = true;
    where = '';
    try { if (root.__nsgAiSay) root.__nsgAiSay.release('sakimawari'); } catch (e) { /* 席が 無くても しまう */ }
  }
  function place(next) {
    var d = doc();
    var card = ensureCard();
    if (!card || !spot) return;
    var text = $('aiSakimawariText');
    if (text) text.textContent = line(spot.name, (spot.id || '').length);
    var when = $('aiSakimawariWhen');
    if (when) {
      var mood = '';
      try {
        var S = root.nsgAiShiori;
        var soft = !!(root.nsgAiKotoba && root.nsgAiKotoba.more && !root.nsgAiKotoba.more());
        if (S && S.moodLine) mood = S.moodLine(new Date(), soft);
      } catch (e2) { mood = ''; }
      when.hidden = !mood;
      when.textContent = mood;
    }
    card.classList.remove('is-map', 'is-log');
    card.classList.add(next === 'log' ? 'is-log' : 'is-map');
    if (next === 'log') {
      var panel = $('panel-log');
      var head = panel && panel.querySelector('h2');
      if (head && head.nextSibling) panel.insertBefore(card, head.nextSibling);
      else if (panel) panel.appendChild(card);
    } else if (d && card.parentNode !== d.body) d.body.appendChild(card);
    where = next;
    card.hidden = false;
  }
  function fitsMap() {
    var card = $('aiSakimawari');
    if (!card || card.hidden) return false;
    var r = card.getBoundingClientRect();
    var w = root.innerWidth || 320, h = root.innerHeight || 568;
    if (r.width < 44 || r.height < 44) return false;
    if (r.top < -1 || r.left < -1 || r.right > w + 1 || r.bottom > h + 1) return false;
    var d = doc();
    var blocks = ['sheet', 'pxZoom'];
    for (var i = 0; i < blocks.length; i++) {
      var el = $(blocks[i]);
      if (el && intersects(r, el.getBoundingClientRect())) return false;
    }
    var zoom = d && d.querySelector('.px-zoom');
    if (zoom && intersects(r, zoom.getBoundingClientRect())) return false;
    var demo = $('tapDemo');
    if (shownBox(demo) && intersects(r, demo.getBoundingClientRect())) return false;
    return true;
  }
  function overlapsIdle() {
    var card = $('aiSakimawari');
    var idle = $('idleCard');
    if (!card || !idle || !openEl($('panel-log'))) return false;
    if (idle.classList.contains('on')) return true;
    return intersects(card.getBoundingClientRect(), idle.getBoundingClientRect());
  }
  function showOffer(next) {
    if (root.__nsgAiSay && !root.__nsgAiSay.claim('sakimawari', 30)) { hideCard(); return; }
    place(next);
    if (next === 'map' && !fitsMap()) { hideCard(); return; }
    if (next === 'log' && overlapsIdle()) { hideCard(); return; }
    offered = true;
  }
  function fillInfo(s) {
    var d = doc();
    var body = $('pxInfoBody'), info = $('pxInfo');
    if (!d || !body || !info || !s) return false;
    var h = d.createElement('h4');
    h.textContent = String(s.name || '');
    var p = d.createElement('p');
    p.textContent = String(s.desc || '');
    body.textContent = '';
    body.appendChild(h);
    body.appendChild(p);
    info.hidden = false;
    return true;
  }
  function onSee() {
    if (!spot) return;
    var keep = spot;
    offered = true;
    hideCard();
    var log = $('panel-log');
    if (log && !log.hidden) {
      var mapBtn = doc().querySelector('.tabs [data-tab="map"]');
      if (mapBtn && typeof mapBtn.click === 'function') mapBtn.click();
      if (!log.hidden) log.hidden = true;
    }
    fillInfo(keep);
  }
  function onLater() {
    if (!spot) return;
    offered = true;
    var today = dayKey();
    writeSave(pushLater(readSave(), spot.id, today));
    hideCard();
  }
  function tick(now) {
    if (root.__nsgAiRest && root.__nsgAiRest.on()) { hideCard(); return; }
    var d0 = doc();
    if (d0 && d0.hidden) return;
    now = +now || Date.now();
    if (!bootAt) { bootAt = now; idleAt = now; }
    var hard = hardBlocked();
    var logged = logOpen();
    var blockedMap = mapBlocked();
    if (hard || blockedMap) idleAt = now;
    if (offered) {
      if (where === 'map' && logged && spot && !hard) place('log');
      else if (where === 'map' && (blockedMap || hard)) hideCard();
      return;
    }
    var list = listNow();
    if (!list) return;
    var chosen = pick(list, { later: heldIds(readSave(), dayKey(now)), visited: readVisits(), guideId: readGuide(), me: readMe() });
    var d = decide({
      offered: false, spot: chosen, logOpen: logged && !hard, hardBlocked: hard, mapBlocked: blockedMap,
      idleMs: now - idleAt, quietMs: now - bootAt
    });
    if (!d.show) return;
    spot = chosen;
    showOffer(d.where);
  }
  function onInput(e) {
    var card = $('aiSakimawari');
    if (card && e && e.target && card.contains(e.target)) return;
    idleAt = Date.now();
    if (where === 'map') hideCard();
  }
  function boot() {
    if (root.__nsgAiSakimawariBoot) return;
    root.__nsgAiSakimawariBoot = 1;
    try { if (root.__nsgAiSay) root.__nsgAiSay.onLose('sakimawari', hideCard); } catch (e) { /* 席が 無くても 出す */ }
    var d = doc();
    if (!d) return;
    ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(function (t) {
      d.addEventListener(t, onInput, { capture: true, passive: true });
    });
    var pulse = 0;
    function arm() {
      if (pulse || d.hidden) return;
      pulse = setInterval(function () { try { tick(Date.now()); } catch (e) { hideCard(); } }, 500);
    }
    function disarm() { if (pulse) { clearInterval(pulse); pulse = 0; } }
    function away() {
      disarm();
      idleAt = Date.now();
      if (where === 'map') { var card = $('aiSakimawari'); if (card) card.hidden = true; }
    }
    function back() {
      arm();
      if (where === 'map' && spot) { var card = $('aiSakimawari'); if (card) card.hidden = false; }
      try { tick(Date.now()); } catch (e) { /* もどっても 札が 無くても 続ける */ }
    }
    d.addEventListener('visibilitychange', function () { if (d.hidden) away(); else back(); });
    if (root.addEventListener) { root.addEventListener('pagehide', away); root.addEventListener('pageshow', back); }
    arm();
    try { tick(Date.now()); } catch (e2) { /* 札が 出せなくても ゲームは 止めない */ }
  }
  api.poke = function (now) { try { tick(now); } catch (e) { hideCard(); } };
  api.hide = hideCard;
  try {
    if (doc().readyState === 'loading') doc().addEventListener('DOMContentLoaded', boot);
    else boot();
  } catch (e) { /* 読みこみに 失敗しても ゲームは 止めない */ }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
