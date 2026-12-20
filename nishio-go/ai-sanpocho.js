// きょうの さんぽ帳：きろくを 開いた とき、この 端末の 記録を 短く まとめて 見せる。
// 朝の まとめ のように「きょう 行った 名所」と「まだの 近い 名所」を 出す。眺める だけ。
// nsg_state は 読む だけ（visits・walkDay）。閉じた 日は nsg_ai_sanpocho に だけ 書く。
// 行き先・ポイント・カード・ゴール・セーブは 変えない。外へは 何も 送らない。
(function (g) {
  'use strict';
  var KEY = 'nsg_ai_sanpocho';
  var CSS = '#aiSanpocho{box-sizing:border-box;width:100%;max-width:100%;margin:0 auto 10px;padding:12px;border:1px solid var(--line,#e3e0d3);border-radius:12px;background:var(--card,#fff);color:inherit}' +
    '#aiSanpocho .ai-sanpocho-title{margin:0 0 6px;font-size:16px;line-height:1.3}' +
    '#aiSanpocho .ai-sanpocho-line{margin:0 0 4px;font-size:15px;line-height:1.4;overflow-wrap:anywhere}' +
    '#aiSanpoActs{display:flex;gap:8px;margin-top:8px}' +
    '#aiSanpocho .ai-sanpocho-close{display:block;box-sizing:border-box;flex:1 1 44px;min-width:44px;min-height:44px;padding:10px 8px;border:0;border-radius:10px;background:var(--green,#2f5d3a);color:#fff;font:inherit;font-weight:700;font-size:16px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}' +
    '#aiSanpoCopy{background:#efe8d4;color:#1f2a22}' +
    '#aiSanpoCopyBox{margin:8px 0 0;padding:8px;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text}' +
    'body:has(#panel-log:not([hidden])) .toast.show{top:calc(var(--bar-h, 52px) + 6px);bottom:auto;transform:translate(-50%,0)}' +
    '@media (prefers-reduced-motion:reduce){#aiSanpocho,#aiSanpocho *{animation:none!important;transition:none!important}}';

  function ymd(ms) {
    var n = ms == null ? Date.now() : Number(ms);
    if (!Number.isFinite(n)) n = Date.now();
    var t = new Date(n + 9 * 3600 * 1000);
    var m = t.getUTCMonth() + 1, d = t.getUTCDate();
    return t.getUTCFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (d < 10 ? '0' : '') + d;
  }

  function readRaw(storage, key) {
    try { return storage && storage.getItem ? storage.getItem(key) : null; } catch (e) { return null; }
  }

  function readVal(storage, key) {
    var raw = readRaw(storage, key);
    if (typeof raw !== 'string' || !raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }

  function editionSuffix() {
    try {
      var ed = g.NSG_EDITION;
      if (!ed || ed.shops !== false) return '';
      var id = String(ed.id || '');
      if (!/^[a-z0-9_-]{1,32}$/.test(id) || id === 'shop') return '';
      return '_' + id;
    } catch (e) { return ''; }
  }

  function pickKey(storage) {
    try {
      var go = g.nishioGo, k = go && go.stateKey;
      if (typeof k === 'string' && /^nsg_state($|_)/.test(k)) return k;
    } catch (e) { /* ゲームが 無い ときは 下の 見立て */ }
    var mode = readVal(storage, 'nsg_mode');
    var started = readVal(storage, 'nsg_started');
    var keep = readVal(storage, 'nsg_keep_walk');
    var demo = mode === 'demo' || (!!started && !keep);
    return (demo ? 'nsg_state_demo' : 'nsg_state') + editionSuffix();
  }

  function readState(storage) {
    var key = pickKey(storage);
    var raw = readRaw(storage, key);
    var state = null;
    if (typeof raw === 'string') {
      try {
        var o = JSON.parse(raw);
        if (o && typeof o === 'object' && !Array.isArray(o)) state = o;
      } catch (e) { state = null; }
    }
    return { key: key, raw: raw, state: state };
  }

  var NOTE = 'nsg_ai_sanpo_note';
  function readNote(storage, today) {
    var o = readVal(storage, NOTE);
    if (!o || o.v !== 1 || o.day !== today) return [];
    var out = [];
    if (o.narabe) out.push('たしかめ算 できた');
    if (o.kire) out.push('きれはし もどした');
    if (o.tetsudai) out.push('おてつだい みた');
    return out;
  }
  function note(kind, today) {
    if (kind !== 'narabe' && kind !== 'kire' && kind !== 'tetsudai') return false;
    var st = storage();
    var day = today || ymd();
    var o = readVal(st, NOTE);
    if (!o || o.v !== 1 || o.day !== day) o = { v: 1, day: day };
    if (o[kind]) return false;
    o[kind] = 1;
    try { if (st && st.setItem) st.setItem(NOTE, JSON.stringify(o)); } catch (e) { return false; }
    try { if (card) refresh(); } catch (e2) { /* 札が 無くても 記録は 残る */ }
    return true;
  }

  function loadClosed(storage) {
    var o = readVal(storage, KEY);
    if (!o || o.v !== 1 || typeof o.closedDay !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(o.closedDay)) return null;
    return { v: 1, closedDay: o.closedDay };
  }

  function dismiss(storage, day) {
    var obj = { v: 1, closedDay: day || ymd() };
    try { if (storage && storage.setItem) storage.setItem(KEY, JSON.stringify(obj)); } catch (e) { /* 保存が こわれて いても 止まらない */ }
    return obj;
  }

  function closedToday(rec, today) {
    return !!(rec && rec.v === 1 && rec.closedDay === today);
  }

  function stampOf(v) {
    if (!v || typeof v !== 'object') return 0;
    var n = Number(v.last != null ? v.last : (v.t != null ? v.t : v.first));
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  function todayCount(visits, today) {
    var n = 0;
    if (!visits || typeof visits !== 'object' || Array.isArray(visits)) return 0;
    for (var id in visits) {
      if (!Object.prototype.hasOwnProperty.call(visits, id) || !visits[id]) continue;
      var s = stampOf(visits[id]);
      if (s && ymd(s) === today) n++;
    }
    return n;
  }

  function hasRecord(state) {
    if (!state || typeof state !== 'object') return false;
    var visits = state.visits;
    if (visits && typeof visits === 'object' && !Array.isArray(visits)) {
      for (var k in visits) if (Object.prototype.hasOwnProperty.call(visits, k) && visits[k]) return true;
    }
    var w = state.walkDay;
    return !!(w && typeof w === 'object' && typeof w.date === 'string' && w.date);
  }

  function been(visits, id) {
    if (!visits || !id) return false;
    if (visits[id]) return true;
    if (id.indexOf('f-') === 0) return !!visits[id.slice(2)];
    return !!visits['f-' + id];
  }

  function dist(a, b) {
    var R = 6371000, rad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
  }

  function shortName(name) {
    var t = String(name == null ? '' : name).replace(/\s+/g, ' ').trim();
    var a = Array.from(t);
    return a.length > 28 ? a.slice(0, 28).join('') + '…' : t;
  }

  function nearest(spots, visits, me) {
    if (!me || !Number.isFinite(+me.lat) || !Number.isFinite(+me.lng) || !Array.isArray(spots)) return null;
    var best = null, bestD = Infinity, bestId = '';
    for (var i = 0; i < spots.length; i++) {
      var s = spots[i];
      if (!s || s.shop || s.kind === 'npc' || s.cat === 'npc') continue;
      var lat = +s.lat, lng = +s.lng;
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
      var id = s.id == null ? '' : String(s.id);
      var name = shortName(s.name);
      if (!id || !name || been(visits || {}, id)) continue;
      var d = dist({ lat: +me.lat, lng: +me.lng }, { lat: lat, lng: lng });
      if (!best || d < bestD - 1e-6 || (Math.abs(d - bestD) <= 1e-6 && id < bestId)) {
        bestD = d; bestId = id; best = { id: id, name: name };
      }
    }
    return best;
  }

  function summary(state, spots, me, today) {
    today = today || ymd();
    if (!hasRecord(state)) {
      var startLines = ['これから はじめよう'];
      try {
        var startExtra = readNote(g.localStorage, today);
        for (var si = 0; si < startExtra.length; si++) startLines.push(startExtra[si]);
      } catch (e0) { /* 名所が 無くても あそびの 行は 足せる */ }
      return { kind: 'start', todayN: 0, near: null, lines: startLines };
    }
    var visits = state.visits && typeof state.visits === 'object' && !Array.isArray(state.visits) ? state.visits : {};
    var n = todayCount(visits, today);
    var near = nearest(spots, visits, me);
    var lines = ['きょう 行った 名所 ' + n + 'か所'];
    if (near) lines.push('まだの 近い 名所 ' + near.name);
    try {
      var extra = readNote(g.localStorage, today);
      for (var ei = 0; ei < extra.length; ei++) lines.push(extra[ei]);
    } catch (e) { /* 記録が 読めなくても 名所の 行は 出す */ }
    return { kind: 'day', todayN: n, near: near, lines: lines };
  }

  function shouldShow(opts) {
    opts = opts || {};
    try { if (g.__nsgAiRest && g.__nsgAiRest.on()) return false; } catch (eR) { /* 休みが 読めなくても 出す */ }
    if (!opts.logOpen || opts.covered) return false;
    if (opts.sessionDay && opts.sessionDay === opts.today) return false;
    if (closedToday(opts.closed, opts.today)) return false;
    return true;
  }

  var docRef = null, card = null, sessionDay = '', timer = 0;

  function storage() {
    try { if (g.localStorage) return g.localStorage; } catch (e) { /* 使えない */ }
    return { getItem: function () { return null; }, setItem: function () {} };
  }

  function spotList() {
    try {
      var s = g.nishioGo && g.nishioGo.spots;
      return Array.isArray(s) ? s : [];
    } catch (e) { return []; }
  }

  function here() {
    try {
      var m = g.nishioGo && g.nishioGo.me;
      if (m && Number.isFinite(+m.lat) && Number.isFinite(+m.lng)) return { lat: +m.lat, lng: +m.lng };
    } catch (e) { /* 場所が 無い */ }
    return null;
  }

  function logOpen(doc) {
    var log = doc.getElementById('panel-log');
    return !!(log && !log.hidden);
  }

  function coverOn(doc) {
    var boot = doc.getElementById('bootCover');
    if (boot && !(boot.classList && boot.classList.contains('off'))) return true;
    var intro = doc.getElementById('intro');
    if (intro && !intro.hidden) return true;
    if (doc.hidden) return true;
    if (typeof doc.querySelector === 'function') {
      try {
        if (doc.querySelector('dialog[open], #howto:not([hidden]), #pxInfo:not([hidden]), #share:not([hidden]), #coupon:not([hidden]), #reward.show')) return true;
      } catch (e) { /* 古い 文書 */ }
    }
    return false;
  }

  function seasonLine() {
    var soft = false;
    try { soft = !!(g.nsgAiKotoba && g.nsgAiKotoba.more && !g.nsgAiKotoba.more()); } catch (e) { soft = false; }
    try {
      if (g.nsgAiShiori && g.nsgAiShiori.moodLine) return g.nsgAiShiori.moodLine(new Date(), soft);
    } catch (e2) { /* しおりが 無くても 季節の 一行は 出す */ }
    var m = Number(String(ymd()).slice(5, 7)) || 1;
    return (m <= 2 || m === 12) ? '寒い 日は ゆっくり' : m <= 5 ? '春の 風と 歩こう' : m <= 8 ? '木かげで ひと息' : '新米の ころ';
  }

  function paint(model) {
    var lines = model && model.lines ? model.lines.slice() : [];
    if (lines.length) lines.push(seasonLine());
    var btn = card.querySelector ? (card.querySelector('#aiSanpoActs') || card.querySelector('#aiSanpoCopy') || card.querySelector('button')) : null;
    var ps = card.querySelectorAll ? card.querySelectorAll('.ai-sanpocho-line') : [];
    var i;
    for (i = ps.length; i < lines.length; i++) {
      var p = docRef.createElement('p');
      p.className = 'ai-sanpocho-line';
      if (btn && btn.parentNode === card) card.insertBefore(p, btn);
      else card.appendChild(p);
    }
    ps = card.querySelectorAll('.ai-sanpocho-line');
    for (i = 0; i < ps.length; i++) {
      if (lines[i]) { ps[i].hidden = false; ps[i].textContent = lines[i]; }
      else { ps[i].hidden = true; ps[i].textContent = ''; }
    }
  }

  function liftToast() {
    var doc = docRef;
    if (!doc || !doc.getElementById) return;
    var log = doc.getElementById('panel-log');
    if (!log) return;
    var toast = null;
    try { toast = doc.querySelector('.toast.show'); } catch (e) { toast = null; }
    if (log.hidden || !toast) {
      if (log.style && log.style.paddingTop) log.style.paddingTop = '';
      return;
    }
    var h = 48;
    try { h = Math.ceil(toast.getBoundingClientRect().height) || 48; } catch (e2) { h = 48; }
    log.style.paddingTop = (h + 18) + 'px';
  }

  function lightOn() {
    try { return !!(g.nsgAiKotoba && g.nsgAiKotoba.more && !g.nsgAiKotoba.more()); } catch (e) { return false; }
  }
  function copyLabel() { return lightOn() ? 'コピー' : 'メモをコピー'; }
  function memoText() {
    var soft = lightOn(), lines = [], ps = card && card.querySelectorAll ? card.querySelectorAll('.ai-sanpocho-line') : [], i;
    for (i = 0; i < ps.length; i++) if (!ps[i].hidden && ps[i].textContent) lines.push(ps[i].textContent);
    if (!lines.length) lines.push(soft ? 'まだ ないよ' : 'まだ きょうの きろくは ないよ');
    return (soft ? 'きょうの さんぽ' : 'きょうの さんぽ帳') + '\n' + lines.join('\n');
  }
  function showMemo(text) {
    var box = docRef && docRef.getElementById && docRef.getElementById('aiSanpoCopyBox');
    if (!box) return;
    box.hidden = false;
    box.textContent = text;
    try {
      var range = docRef.createRange(), sel = g.getSelection && g.getSelection();
      range.selectNodeContents(box);
      if (sel) { sel.removeAllRanges(); sel.addRange(range); }
    } catch (e) { /* 選べなくても 文は 見える */ }
  }
  function copyMemo() {
    var text = memoText(), clip = null;
    try { clip = g.navigator.clipboard.writeText; } catch (e) { clip = null; }
    if (typeof clip !== 'function') { showMemo(text); return; }
    try {
      var pending = clip.call(g.navigator.clipboard, text);
      if (!pending || !pending.then) { showMemo(text); return; }
      pending.then(function () {
        var box = docRef.getElementById('aiSanpoCopyBox');
        if (box) box.hidden = true;
      }, function () { showMemo(text); });
    } catch (e2) { showMemo(text); }
  }
  function pokeStack(open, id, fn, z) {
    try {
      var S = g.__nsgAiStack;
      if (!S) return;
      if (open) S.open(id, fn, z); else S.shut(id);
    } catch (e) { /* 束が 無くても 札は 動く */ }
  }
  function closeCard() {
    pokeStack(0, 'sanpocho');
    sessionDay = ymd();
    dismiss(storage(), sessionDay);
    refresh();
  }

  var lastSig = '';
  function refresh() {
    try {
      if (!card || !docRef) return;
      if (docRef.hidden) {
        card.hidden = true;
        lastSig = '';
        pokeStack(0, 'sanpocho');
        return;
      }
      liftToast();
      var day = ymd();
      var show = shouldShow({ logOpen: logOpen(docRef), covered: coverOn(docRef), sessionDay: sessionDay, closed: loadClosed(storage()), today: day });
      if (!show) {
        card.hidden = true;
        lastSig = '';
        pokeStack(0, 'sanpocho');
        return;
      }
      var model = summary(readState(storage()).state, spotList(), here(), day);
      var soft = 0;
      try { soft = g.nsgAiKotoba && g.nsgAiKotoba.more && !g.nsgAiKotoba.more() ? 1 : 0; } catch (e1) { soft = 0; }
      var sig = day + ':' + soft + ':' + (model.lines || []).join('\n');
      if (sig === lastSig && card.hidden === false) {
        pokeStack(1, 'sanpocho', closeCard, 20);
        return;
      }
      lastSig = sig;
      paint(model);
      card.hidden = false;
      try { g.__nsgPlay && g.__nsgPlay('sanpocho'); } catch (eP) {}
      pokeStack(1, 'sanpocho', closeCard, 20);
      var copyBtn = card.querySelector ? card.querySelector('#aiSanpoCopy') : null;
      if (copyBtn) copyBtn.textContent = copyLabel();
    } catch (e) {
      try { if (card) card.hidden = true; } catch (e2) { /* 出せなくても ゲームは 続ける */ }
    }
  }

  function watch() {
    if (timer || !docRef) return;
    timer = setInterval(function () {
      if (!docRef || docRef.hidden || !logOpen(docRef)) {
        liftToast();
        clearInterval(timer); timer = 0; return;
      }
      refresh();
    }, 700);
  }

  function ensureStyle(doc) {
    if (doc.getElementById('ai-sanpocho-style')) return;
    var st = doc.createElement('style');
    st.id = 'ai-sanpocho-style';
    st.textContent = CSS;
    var head = doc.head || (doc.getElementsByTagName && doc.getElementsByTagName('head')[0]);
    if (head && head.appendChild) head.appendChild(st);
  }

  function mount(doc) {
    if (!doc || typeof doc.getElementById !== 'function') return;
    docRef = doc;
    if (doc.getElementById('aiSanpocho')) { refresh(); watch(); return; }
    var log = doc.getElementById('panel-log');
    if (!log) return;
    ensureStyle(doc);
    card = doc.createElement('div');
    card.id = 'aiSanpocho';
    card.className = 'card';
    card.hidden = true;
    var title = doc.createElement('p');
    title.className = 'ai-sanpocho-title';
    var b = doc.createElement('b');
    b.id = 'aiSanpoTitle';
    b.textContent = '📒 きょうの さんぽ帳';
    title.appendChild(b);
    card.appendChild(title);
    for (var i = 0; i < 2; i++) {
      var p = doc.createElement('p');
      p.className = 'ai-sanpocho-line';
      p.hidden = true;
      card.appendChild(p);
    }
    var copyBtn = doc.createElement('button');
    copyBtn.type = 'button';
    copyBtn.id = 'aiSanpoCopy';
    copyBtn.className = 'ai-sanpocho-close';
    copyBtn.textContent = copyLabel();
    copyBtn.addEventListener('click', function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      copyMemo();
    });
    var memo = doc.createElement('p');
    memo.id = 'aiSanpoCopyBox';
    memo.hidden = true;
    var btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'ai-sanpocho-close';
    btn.textContent = 'とじる';
    btn.addEventListener('click', function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      closeCard();
    });
    var acts = doc.createElement('div');
    acts.id = 'aiSanpoActs';
    acts.appendChild(copyBtn);
    acts.appendChild(btn);
    card.appendChild(acts);
    card.appendChild(memo);
    var h2 = typeof log.querySelector === 'function' ? log.querySelector('h2') : null;
    if (h2 && h2.parentNode) h2.parentNode.insertBefore(card, h2.nextSibling);
    else log.appendChild(card);
    if (typeof g.MutationObserver === 'function') {
      var mo = new g.MutationObserver(function () { refresh(); watch(); });
      mo.observe(log, { attributes: true, attributeFilter: ['hidden'] });
      var intro = doc.getElementById('intro');
      if (intro) mo.observe(intro, { attributes: true, attributeFilter: ['hidden'] });
      var boot = doc.getElementById('bootCover');
      if (boot) mo.observe(boot, { attributes: true, attributeFilter: ['class'] });
    }
    if (typeof doc.addEventListener === 'function') doc.addEventListener('visibilitychange', function () { refresh(); watch(); });
    try { if (g.__nsgAiRest) g.__nsgAiRest.listen(function () { refresh(); }); } catch (eR) { /* 休みが 無くても 出す */ }
    if (typeof doc.addEventListener === 'function') doc.addEventListener('keydown', function (ev) {
      if (!ev || (ev.key !== 'Escape' && ev.key !== 'Esc') || !card || card.hidden) return;
      var a = null;
      try { a = doc.activeElement; } catch (eA) { a = null; }
      if (!a || !card.contains(a)) return;
      closeCard();
      var back = doc.getElementById('aiRestBtn') || doc.getElementById('logTab');
      try { if (back && back.focus) back.focus(); } catch (eF) { /* 戻れなくても しまえる */ }
    });
    refresh();
    watch();
  }

  g.NISHIO_AI_SANPOCHO = {
    KEY: KEY, NOTE: NOTE, ymd: ymd, pickKey: pickKey, readState: readState, loadClosed: loadClosed, dismiss: dismiss,
    note: note, readNote: readNote, memoText: memoText, copyMemo: copyMemo,
    closedToday: closedToday, todayCount: todayCount, hasRecord: hasRecord, nearest: nearest, summary: summary,
    shouldShow: shouldShow, mount: mount, refresh: refresh
  };

  function auto() {
    var doc = g.document;
    if (!doc || typeof doc.getElementById !== 'function') return;
    if (doc.readyState === 'loading' && typeof doc.addEventListener === 'function') doc.addEventListener('DOMContentLoaded', function () { mount(doc); });
    else mount(doc);
  }
  auto();
})(typeof globalThis !== 'undefined' ? globalThis : this);
