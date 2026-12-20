// お米の うごき わざ帳（第2弾 #14）。自作の お米つぶに、4つの しぐさを 3つ ならべて 再生する。
// カメラも 通信も 使わない。保存は nsg_ai2_waza だけ。動きを へらす 設定でも、見る 時間は そのまま。
(function () {
  'use strict';
  var KEY = 'nsg_ai2_waza';
  var STEP_MS = 700;
  var MOVES = [
    { id: 'aruku', name: 'とことこ歩く' },
    { id: 'pyon', name: 'ぴょんと段差こえ' },
    { id: 'miru', name: 'くるっと見まわす' },
    { id: 'ojigi', name: 'ぺこりとお辞儀' }
  ];
  var byMove = {};
  MOVES.forEach(function (m) { byMove[m.id] = m; });

  var mem = null;
  function copy(o) {
    try { return JSON.parse(JSON.stringify(o)); } catch (e) { return { v: 1, tried: [], combosPlayed: 0 }; }
  }
  function clean(o) {
    var tried = [];
    if (o && Array.isArray(o.tried)) {
      o.tried.forEach(function (id) {
        if (byMove[id] && tried.indexOf(id) < 0) tried.push(id);
      });
    }
    var n = o && typeof o.combosPlayed === 'number' && isFinite(o.combosPlayed) ? Math.floor(o.combosPlayed) : 0;
    if (n < 0) n = 0;
    if (n > 100000) n = 100000;
    return { v: 1, tried: tried, combosPlayed: n };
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
  function reduced() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
    catch (e) { return false; }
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
  function riceSvg() {
    var svg = svgEl('svg', { viewBox: '0 0 72 84', 'aria-hidden': 'true' });
    svg.appendChild(svgEl('ellipse', { cx: '36', cy: '48', rx: '26', ry: '30', fill: '#f6e27a', stroke: '#c4a24a', 'stroke-width': '2' }));
    svg.appendChild(svgEl('circle', { cx: '26', cy: '44', r: '4.5', fill: '#3d2a12' }));
    svg.appendChild(svgEl('circle', { cx: '46', cy: '44', r: '4.5', fill: '#3d2a12' }));
    svg.appendChild(svgEl('ellipse', { cx: '16', cy: '52', rx: '5', ry: '3', fill: '#f0a0a0' }));
    svg.appendChild(svgEl('ellipse', { cx: '56', cy: '52', rx: '5', ry: '3', fill: '#f0a0a0' }));
    svg.appendChild(svgEl('path', { d: 'M28 60 Q36 66 44 60', fill: 'none', stroke: '#3d2a12', 'stroke-width': '2', 'stroke-linecap': 'round' }));
    return svg;
  }
  function css() {
    if (document.getElementById('ai2-waza-style')) return;
    var s = document.createElement('style');
    s.id = 'ai2-waza-style';
    s.textContent = [
      '.ai2-dock{display:flex;flex-direction:column;gap:8px;margin:8px 0;max-width:100%;min-width:0}',
      '#ai2-dock .ai2-card,.ai2-modal .ai2-card{box-sizing:border-box;max-width:100%;padding:10px 12px;border-radius:14px;background:#fff8ee;border:1px solid #e6d3b0}',
      '.ai2-title{margin:0 0 4px;font-size:18px;line-height:1.4;color:#3d2a12}',
      '#ai2-dock .ai2-lead,.ai2-modal .ai2-lead,#ai2-dock .ai2-note,.ai2-modal .ai2-note{margin:0 0 8px;font-size:15px;line-height:1.5;color:#3d2a12;overflow-wrap:anywhere}',
      '.ai2-open,.ai2-close,.ai2-choice,.ai2-chip{box-sizing:border-box;min-height:44px;max-width:100%;padding:8px 12px;border-radius:12px;border:1px solid #d7b57a;background:#fff;color:#3d2a12;font-size:16px;line-height:1.3;overflow-wrap:anywhere;touch-action:manipulation}',
      '.ai2-open,.ai2-close{width:100%;margin:0 0 8px}',
      '.ai2-open:disabled{opacity:.55}',
      '#ai2-dock .ai2-row,.ai2-modal .ai2-row{display:flex;flex-wrap:wrap;gap:8px;max-width:100%}',
      '#ai2-dock .ai2-row>*,.ai2-modal .ai2-row>*{flex:1 1 120px;min-width:0;max-width:100%}',
      '.ai2-modal{position:fixed;inset:0;z-index:2800;box-sizing:border-box;padding:8px;background:rgba(61,42,18,.35);display:flex;align-items:flex-end;justify-content:center}',
      '.ai2-modal[hidden]{display:none !important}',
      '.ai2-sheet{box-sizing:border-box;width:100%;max-width:420px;max-height:calc(100vh - 16px);max-height:calc(100svh - 16px);display:flex;flex-direction:column;background:#fffaf3;border-radius:16px;overflow:hidden}',
      '.ai2-body{box-sizing:border-box;padding:12px;overflow:auto;min-height:0;-webkit-overflow-scrolling:touch}',
      '.ai2-foot{box-sizing:border-box;padding:8px 12px 12px;flex:none}',
      '.ai2-brand{margin:8px 0 0;font-size:12px;line-height:1.4;color:#7a6244}',
      '.ai2-stage{box-sizing:border-box;height:150px;margin:0 0 8px;display:flex;align-items:flex-end;justify-content:center;background:#f3f7ea;border-radius:12px;overflow:hidden}',
      '.ai2-rice{width:72px;height:84px;transform-origin:50% 80%}',
      '.ai2-rice svg{width:72px;height:84px;display:block}',
      '.ai2-mv-aruku{animation:ai2-aruku .7s ease-in-out}',
      '.ai2-mv-pyon{animation:ai2-pyon .7s ease-in-out}',
      '.ai2-mv-miru{animation:ai2-miru .7s linear}',
      '.ai2-mv-ojigi{animation:ai2-ojigi .7s ease-in-out}',
      '@keyframes ai2-aruku{0%{transform:translateX(-24px)}50%{transform:translateX(24px)}100%{transform:translateX(0)}}',
      '@keyframes ai2-pyon{0%{transform:translateY(0)}40%{transform:translateY(-32px)}100%{transform:translateY(0)}}',
      '@keyframes ai2-miru{from{transform:rotate(0)}to{transform:rotate(360deg)}}',
      '@keyframes ai2-ojigi{0%{transform:rotate(0)}40%{transform:rotate(16deg)}100%{transform:rotate(0)}}',
      '.ai2-badge{margin:0 0 8px;padding:8px 12px;border-radius:12px;background:#e7f2e4;color:#24512f;font-size:16px}',
      '.ai2-badge[hidden]{display:none !important}',
      '@media (prefers-reduced-motion: reduce){.ai2-rice{animation:none !important}}',
      '@media (max-width:360px),(max-height:640px){.ai2-title{font-size:17px}.ai2-stage{height:120px}}'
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
  var slots = [];
  var timers = [];
  var playing = false;
  var modal, body, closeBtn, stage, rice, now, slotBox, playBtn, badge, built = false;

  function stopTimers() {
    timers.forEach(function (t) { clearTimeout(t); });
    timers = [];
  }
  function badgeOn() {
    return MOVES.every(function (m) { return state.tried.indexOf(m.id) >= 0; });
  }
  function paintBadge() {
    var on = badgeOn();
    badge.hidden = !on;
    badge.textContent = on ? 'うごき上手' : '';
  }
  function paintSlots() {
    clear(slotBox);
    for (var i = 0; i < 3; i++) {
      var name = slots[i] ? byMove[slots[i]].name : 'から';
      slotBox.appendChild(el('span', { class: 'ai2-chip' }, (i + 1) + ' ' + name));
    }
    playBtn.disabled = slots.length < 3 || playing;
  }
  function reset() {
    playing = false;
    stopTimers();
    slots = [];
    if (stage) stage.dataset.busy = '0';
    if (rice) rice.className = 'ai2-rice';
    if (now) now.textContent = '3つ ならべて みて';
    paintSlots();
  }
  function finish(combo) {
    combo.forEach(function (id) {
      if (state.tried.indexOf(id) < 0) state.tried.push(id);
    });
    state.combosPlayed += 1;
    write(state);
    playing = false;
    stage.dataset.busy = '0';
    rice.className = 'ai2-rice';
    now.textContent = 'できた';
    paintBadge();
    paintSlots();
  }
  function play() {
    if (playing || slots.length < 3) return;
    playing = true;
    stage.dataset.busy = '1';
    paintSlots();
    var combo = slots.slice();
    var i = 0;
    function step() {
      if (!playing) return;
      if (i >= combo.length) { finish(combo); return; }
      var id = combo[i++];
      now.textContent = byMove[id].name;
      rice.className = 'ai2-rice';
      if (!reduced()) {
        void rice.offsetWidth;
        rice.className = 'ai2-rice ai2-mv-' + id;
      }
      timers.push(setTimeout(step, STEP_MS));
    }
    step();
  }
  function open() {
    if (!modal) return;
    state = read();
    if (window.NSG_AI2_SHELL) window.NSG_AI2_SHELL.claim(modal);
    modal.hidden = false;
    paintBadge();
    try { closeBtn.focus(); } catch (e) { /* noop */ }
  }
  function close() {
    if (!modal || modal.hidden) return;
    reset();
    if (window.NSG_AI2_SHELL) window.NSG_AI2_SHELL.release(modal);
    else modal.hidden = true;
  }

  function mount() {
    if (built || document.getElementById('ai2-waza-card')) return;
    var host = dock();
    if (!host) return;
    css();
    built = true;
    var card = el('div', { id: 'ai2-waza-card', class: 'ai2-card' });
    card.appendChild(el('p', { class: 'ai2-title' }, '🍚 お米の うごき わざ帳'));
    card.appendChild(el('p', { class: 'ai2-lead' }, '3つ ならべて うごかす'));
    var openBtn = el('button', { type: 'button', id: 'ai2-waza-open', class: 'ai2-open' }, 'ひらく');
    openBtn.addEventListener('click', open);
    card.appendChild(openBtn);
    host.appendChild(card);

    modal = el('div', {
      id: 'ai2-waza-modal', class: 'ai2-modal', role: 'dialog', 'aria-modal': 'true',
      'aria-labelledby': 'ai2-waza-title', hidden: true
    });
    var sheet = el('div', { class: 'ai2-sheet' });
    body = el('div', { class: 'ai2-body' });
    body.appendChild(el('h3', { id: 'ai2-waza-title', class: 'ai2-title' }, '🍚 お米の うごき わざ帳'));
    stage = el('div', { id: 'ai2-waza-stage', class: 'ai2-stage' });
    stage.dataset.busy = '0';
    rice = el('div', { id: 'ai2-waza-rice', class: 'ai2-rice' });
    rice.appendChild(riceSvg());
    stage.appendChild(rice);
    body.appendChild(stage);
    now = el('p', { id: 'ai2-waza-now', class: 'ai2-note' }, '3つ ならべて みて');
    body.appendChild(now);
    badge = el('p', { id: 'ai2-waza-badge', class: 'ai2-badge', hidden: true }, '');
    body.appendChild(badge);
    slotBox = el('div', { id: 'ai2-waza-slots', class: 'ai2-row' });
    body.appendChild(slotBox);
    var moves = el('div', { class: 'ai2-row' });
    MOVES.forEach(function (m) {
      var b = el('button', { type: 'button', class: 'ai2-choice', 'data-waza': m.id }, m.name);
      b.addEventListener('click', function () {
        if (playing || slots.length >= 3) return;
        slots.push(m.id);
        paintSlots();
      });
      moves.appendChild(b);
    });
    body.appendChild(moves);
    playBtn = el('button', { type: 'button', id: 'ai2-waza-play', class: 'ai2-open' }, 'うごかす');
    playBtn.disabled = true;
    playBtn.addEventListener('click', play);
    body.appendChild(playBtn);
    var resetBtn = el('button', { type: 'button', id: 'ai2-waza-reset', class: 'ai2-open' }, 'たてなおし');
    resetBtn.addEventListener('click', reset);
    body.appendChild(resetBtn);
    body.appendChild(el('p', { class: 'ai2-brand' }, '近藤米穀店らいすぴあ制作・非公式'));
    paintSlots();
    paintBadge();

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

  window.nsgAi2Waza = { key: KEY, open: open, close: close, moves: MOVES, stepMs: STEP_MS };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
