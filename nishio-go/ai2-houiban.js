// ぐるっと 360° ほうい盤（第2弾 #15）。同梱の 座標から、北東南西の いちばん 近い 名所を 円盤で 見せる。
// GPS も 電子コンパスも 使わない。基準は さいごに 見た つながり図の 名所、なければ 西尾駅。
// nsg_state と nsg_ai2_tsunagari は 読む だけ。保存は nsg_ai2_houiban だけ。
// 座標は nishio-go/spots.json の 同梱値（公開情報から 2026年10月に 調べた もの）。
(function () {
  'use strict';
  var KEY = 'nsg_ai2_houiban';
  var DIRS = [
    { id: 'N', name: '北', from: 315, to: 45 },
    { id: 'E', name: '東', from: 45, to: 135 },
    { id: 'S', name: '南', from: 135, to: 225 },
    { id: 'W', name: '西', from: 225, to: 315 }
  ];
  var SPOTS = [
    { id: 'nishio-station', short: '西尾駅', lat: 34.863889, lng: 137.057778 },
    { id: 'nishio-castle', short: '西尾城', lat: 34.866111, lng: 137.0475 },
    { id: 'konoe-tei', short: '近衛邸', lat: 34.866653, lng: 137.048111 },
    { id: 'iwase-bunko', short: '岩瀬', lat: 34.874389, lng: 137.053861 },
    { id: 'yatsuomote', short: '八ツ面', lat: 34.877354, lng: 137.074539 },
    { id: 'jissoji', short: '実相寺', lat: 34.876417, lng: 137.036333 },
    { id: 'inariyama-chaen', short: '茶園', lat: 34.88184, lng: 137.041995 },
    { id: 'kojuin', short: '紅樹院', lat: 34.880573, lng: 137.035217 },
    { id: 'atsuike-hachiman', short: '八幡', lat: 34.839443, lng: 137.042282 },
    { id: 'kezoji', short: '華蔵寺', lat: 34.84275, lng: 137.0815 },
    { id: 'kogane-zutsumi', short: '黄金堤', lat: 34.847647, lng: 137.087141 },
    { id: 'hirabara-taki', short: '滝', lat: 34.848264, lng: 137.122222 },
    { id: 'koromozaki', short: '衣崎', lat: 34.775954, lng: 137.040153 },
    { id: 'oura-beach', short: '大浦', lat: 34.722866, lng: 137.04579 }
  ];
  var byId = {};
  SPOTS.forEach(function (s) { byId[s.id] = s; });

  function hav(a, b) {
    var R = 6371000;
    var p1 = a.lat * Math.PI / 180, p2 = b.lat * Math.PI / 180;
    var dp = (b.lat - a.lat) * Math.PI / 180, dl = (b.lng - a.lng) * Math.PI / 180;
    var s = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
  }
  function bearing(a, b) {
    var p1 = a.lat * Math.PI / 180, p2 = b.lat * Math.PI / 180, dl = (b.lng - a.lng) * Math.PI / 180;
    var y = Math.sin(dl) * Math.cos(p2);
    var x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  }
  function inDir(deg, d) {
    if (d.from < d.to) return deg >= d.from && deg < d.to;
    return deg >= d.from || deg < d.to;
  }
  function distText(m) {
    if (!(m >= 0)) return 'だいたい 近く';
    if (m < 1000) return 'だいたい ' + Math.max(100, Math.round(m / 100) * 100) + 'm';
    return 'だいたい ' + (Math.round(m / 100) / 10).toFixed(1) + 'km';
  }
  function nearest(anchor, visits, unvisitedOnly) {
    var out = {};
    DIRS.forEach(function (d) {
      var best = null, bestM = Infinity;
      SPOTS.forEach(function (s) {
        if (!anchor || s.id === anchor.id) return;
        if (unvisitedOnly && visits && visits[s.id]) return;
        var deg = bearing(anchor, s);
        if (!inDir(deg, d)) return;
        var meters = hav(anchor, s);
        if (meters < bestM) bestM = meters, best = { id: s.id, short: s.short, meters: meters, bearing: deg };
      });
      out[d.id] = best;
    });
    return out;
  }
  function visitSet() {
    var set = {};
    var keys = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf('nsg_state') === 0) keys.push(k);
      }
    } catch (e) { return set; }
    keys.forEach(function (k) {
      var raw;
      try { raw = localStorage.getItem(k); } catch (e) { return; }
      if (!raw) return;
      var o;
      try { o = JSON.parse(raw); } catch (e) { return; }
      var visits = o && o.visits;
      if (!visits || typeof visits !== 'object') return;
      Object.keys(visits).forEach(function (id) { if (visits[id]) set[id] = true; });
    });
    return set;
  }
  function anchor() {
    var id = '';
    try {
      var raw = localStorage.getItem('nsg_ai2_tsunagari');
      var o = raw ? JSON.parse(raw) : null;
      var ids = o && Array.isArray(o.viewedIds) ? o.viewedIds : [];
      if (ids.length && byId[ids[ids.length - 1]]) id = ids[ids.length - 1];
    } catch (e) { id = ''; }
    return byId[id] || byId['nishio-station'];
  }

  var mem = null;
  function copy(o) {
    try { return JSON.parse(JSON.stringify(o)); } catch (e) { return { v: 1, unvisitedOnly: true, checks: 0 }; }
  }
  function clean(o) {
    var unvisitedOnly = !(o && o.unvisitedOnly === false);
    var checks = o && typeof o.checks === 'number' && isFinite(o.checks) ? Math.floor(o.checks) : 0;
    if (checks < 0) checks = 0;
    if (checks > 1000000) checks = 1000000;
    return { v: 1, unvisitedOnly: unvisitedOnly, checks: checks };
  }
  function read() {
    if (mem) return copy(mem);
    var raw;
    try { raw = localStorage.getItem(KEY); } catch (e) { return clean(null); }
    if (raw == null || raw === '') return clean(null);
    try {
      var o = JSON.parse(raw);
      if (!o || typeof o !== 'object' || Array.isArray(o) || o.v !== 1) return clean(null);
      return clean(o);
    } catch (e) { return clean(null); }
  }
  function write(obj) {
    var safe = clean(obj);
    var text;
    try { text = JSON.stringify(safe); } catch (e) { mem = copy(safe); return; }
    try {
      localStorage.setItem(KEY, text);
      mem = null;
    } catch (e) { mem = copy(safe); }
  }

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'hidden') n.hidden = !!attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    if (text != null) n.textContent = text;
    return n;
  }
  function svgEl(tag, attrs) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function css() {
    if (document.getElementById('ai2-houiban-style')) return;
    var s = document.createElement('style');
    s.id = 'ai2-houiban-style';
    s.textContent = [
      '.ai2-dock{display:flex;flex-direction:column;gap:8px;margin:8px 0;max-width:100%;min-width:0}',
      '#ai2-dock .ai2-card,.ai2-modal .ai2-card{box-sizing:border-box;max-width:100%;padding:10px 12px;border-radius:14px;background:#fff8ee;border:1px solid #e6d3b0}',
      '.ai2-title{margin:0 0 4px;font-size:18px;line-height:1.4;color:#3d2a12}',
      '#ai2-dock .ai2-lead,.ai2-modal .ai2-lead,#ai2-dock .ai2-note,.ai2-modal .ai2-note{margin:0 0 8px;font-size:15px;line-height:1.5;color:#3d2a12;overflow-wrap:anywhere}',
      '.ai2-open,.ai2-close,.ai2-chip{box-sizing:border-box;min-height:44px;max-width:100%;padding:8px 12px;border-radius:12px;border:1px solid #d7b57a;background:#fff;color:#3d2a12;font-size:16px;line-height:1.3;overflow-wrap:anywhere;touch-action:manipulation}',
      '.ai2-open,.ai2-close{width:100%}',
      '.ai2-modal{position:fixed;inset:0;z-index:2800;box-sizing:border-box;padding:8px;background:rgba(61,42,18,.35);display:flex;align-items:flex-end;justify-content:center}',
      '.ai2-modal[hidden]{display:none !important}',
      '.ai2-sheet{box-sizing:border-box;width:100%;max-width:420px;max-height:calc(100vh - 16px);max-height:calc(100svh - 16px);display:flex;flex-direction:column;background:#fffaf3;border-radius:16px;overflow:hidden}',
      '.ai2-body{box-sizing:border-box;padding:12px;overflow:auto;min-height:0;-webkit-overflow-scrolling:touch}',
      '.ai2-foot{box-sizing:border-box;padding:8px 12px 12px;flex:none}',
      '.ai2-brand{margin:8px 0 0;font-size:12px;line-height:1.4;color:#7a6244}',
      '.ai2-on{background:#e7f2e4;border-color:#2f5d3a}',
      '.ai2-svg{width:100%;height:auto;display:block}',
      '.ai2-ring{fill:#f3f7ea;stroke:#c4a24a;stroke-width:3}',
      '.ai2-cross{stroke:#e0c89a;stroke-width:1.5}',
      '.ai2-blip{fill:#2f5d3a}',
      '.ai2-label{font-size:14px;fill:#3d2a12}',
      '@media (max-width:360px),(max-height:640px){.ai2-title{font-size:17px}}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
  }
  function dock() {
    var panel = document.getElementById('panel-log');
    if (!panel) return null;
    var d = document.getElementById('ai2-dock');
    if (d) return d;
    d = el('div', { id: 'ai2-dock', class: 'ai2-dock' });
    var h2 = panel.querySelector('h2');
    if (h2 && h2.nextSibling) panel.insertBefore(d, h2.nextSibling);
    else panel.appendChild(d);
    return d;
  }

  var state = read();
  var modal, body, closeBtn, built = false;

  function draw() {
    clear(body);
    body.appendChild(el('h3', { id: 'ai2-houiban-title', class: 'ai2-title' }, '🧭 ぐるっと ほうい盤'));
    var here = anchor();
    body.appendChild(el('p', { id: 'ai2-houiban-anchor', class: 'ai2-note' }, '基準は ' + here.short));
    var toggle = el('button', {
      type: 'button',
      id: 'ai2-houiban-toggle',
      class: 'ai2-chip ai2-on'
    }, state.unvisitedOnly ? '未訪問だけ' : 'ぜんぶ表示');
    toggle.addEventListener('click', function () {
      state.unvisitedOnly = !state.unvisitedOnly;
      write(state);
      draw();
    });
    body.appendChild(toggle);
    var visits = visitSet();
    var found = nearest(here, visits, state.unvisitedOnly);
    var svg = svgEl('svg', { id: 'ai2-houiban-svg', class: 'ai2-svg', viewBox: '0 0 280 280', 'aria-hidden': 'true' });
    svg.appendChild(svgEl('circle', { cx: '140', cy: '140', r: '96', class: 'ai2-ring' }));
    svg.appendChild(svgEl('line', { x1: '140', y1: '44', x2: '140', y2: '236', class: 'ai2-cross' }));
    svg.appendChild(svgEl('line', { x1: '44', y1: '140', x2: '236', y2: '140', class: 'ai2-cross' }));
    [['北', 140, 36], ['東', 248, 146], ['南', 140, 262], ['西', 32, 146]].forEach(function (lab) {
      var t = svgEl('text', { x: lab[1], y: lab[2], 'text-anchor': 'middle', class: 'ai2-label' });
      t.textContent = lab[0];
      svg.appendChild(t);
    });
    var mid = svgEl('text', { x: '140', y: '144', 'text-anchor': 'middle', class: 'ai2-label' });
    mid.textContent = here.short;
    svg.appendChild(mid);
    DIRS.forEach(function (d) {
      var hit = found[d.id];
      if (!hit) return;
      var rad = hit.bearing * Math.PI / 180;
      var x = 140 + 78 * Math.sin(rad);
      var y = 140 - 78 * Math.cos(rad);
      svg.appendChild(svgEl('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: '6', class: 'ai2-blip' }));
    });
    body.appendChild(svg);
    DIRS.forEach(function (d) {
      var hit = found[d.id];
      var text = hit
        ? d.name + '  ' + hit.short + '  ' + distText(hit.meters)
        : d.name + '  この ほうは ' + (state.unvisitedOnly ? 'もう 行ったよ' : 'まだ 札が ない');
      body.appendChild(el('p', { class: 'ai2-note ai2-dir', 'data-dir': d.id }, text));
    });
    body.appendChild(el('p', { class: 'ai2-lead' }, '距離は だいたい。未訪問だけと ぜんぶを きりかえられる'));
    body.appendChild(el('p', { class: 'ai2-brand' }, '近藤米穀店らいすぴあ制作・非公式'));
  }
  function open() {
    if (!modal) return;
    state = read();
    if (state.checks < 1000000) state.checks += 1;
    write(state);
    if (window.NSG_AI2_SHELL) window.NSG_AI2_SHELL.claim(modal);
    modal.hidden = false;
    draw();
    try { closeBtn.focus(); } catch (e) { /* noop */ }
  }
  function close() {
    if (!modal || modal.hidden) return;
    if (window.NSG_AI2_SHELL) window.NSG_AI2_SHELL.release(modal);
    else modal.hidden = true;
  }

  function mount() {
    if (built || document.getElementById('ai2-houiban-card')) return;
    var host = dock();
    if (!host) return;
    css();
    built = true;
    var card = el('div', { id: 'ai2-houiban-card', class: 'ai2-card' });
    card.appendChild(el('p', { class: 'ai2-title' }, '🧭 ぐるっと ほうい盤'));
    card.appendChild(el('p', { class: 'ai2-lead' }, '北・東・南・西の 近場'));
    var openBtn = el('button', { type: 'button', id: 'ai2-houiban-open', class: 'ai2-open' }, 'ひらく');
    openBtn.addEventListener('click', open);
    card.appendChild(openBtn);
    host.appendChild(card);
    modal = el('div', {
      id: 'ai2-houiban-modal', class: 'ai2-modal', role: 'dialog', 'aria-modal': 'true',
      'aria-labelledby': 'ai2-houiban-title', hidden: true
    });
    var sheet = el('div', { class: 'ai2-sheet' });
    body = el('div', { class: 'ai2-body' });
    var foot = el('div', { class: 'ai2-foot' });
    closeBtn = el('button', { type: 'button', class: 'ai2-close' }, 'とじる');
    closeBtn.addEventListener('click', close);
    foot.appendChild(closeBtn);
    sheet.appendChild(body);
    sheet.appendChild(foot);
    modal.appendChild(sheet);
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    document.body.appendChild(modal);
    document.addEventListener('keydown', function (e) {
      if (window.NSG_AI2_SHELL) return;
      var back = e.key === 'Escape' || e.key === 'BrowserBack' || e.key === 'GoBack' || e.key === 'XF86Back' || e.keyCode === 4;
      if (back && modal && !modal.hidden) close();
    });
  }

  window.nsgAi2Houiban = {
    key: KEY,
    open: open,
    close: close,
    nearest: nearest,
    spots: SPOTS,
    distText: distText
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
