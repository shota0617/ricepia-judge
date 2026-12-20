// めいしょ つながり図（第2弾 #11）。名所を お茶・歴史・水辺・お米の 糸で 結び、次の 2〜3件を すぐ 見つける。
// 完全オフライン。nsg_state は 読んだ だけ（行った 印）。保存は nsg_ai2_tsunagari だけ。
// 事実の メモは 同梱の 名所と 公開の 案内を 短く 言い換えた もの（丸写しは しない）。
// 出典：Aichi Now「西尾城と旧近衛邸」https://aichinow.pref.aichi.jp/spots/detail/213/
// 岩瀬文庫 https://www.museum.or.jp/museum/11501  実相寺 https://tabi-mag.jp/ai0369  黄金堤 https://tabi-mag.jp/ai0360/
/* 第2弾の 窓の 係。札は 1枚だけ 開き、Escape と 戻るで とじる。保存は しない。 */
(function () {
  'use strict';
  if (window.NSG_AI2_SHELL) return;
  var swapping = 0;
  var fromPop = false;
  var pendingBack = false;
  var needPush = false;
  function others(keep) {
    var nodes = document.querySelectorAll('.ai2-modal');
    for (var i = 0; i < nodes.length; i++) {
      var m = nodes[i];
      if (m === keep || m.hidden) continue;
      var btn = m.querySelector('.ai2-close');
      if (btn) btn.click();
      if (!m.hidden) m.hidden = true;
    }
  }
  function pushed() {
    try { return !!(history.state && history.state.nsgAi2 === 1); }
    catch (e) { return false; }
  }
  function push() {
    try { history.pushState({ nsgAi2: 1 }, ''); }
    catch (e) { /* 履歴が 使えない ときも 窓は 開く */ }
  }
  function claim(modal) {
    if (!modal) return;
    swapping++;
    try { others(modal); }
    finally { swapping--; }
    try {
      if (window.__nsgAiStack && modal.id) {
        window.__nsgAiStack.open(modal.id, function () {
          if (window.NSG_AI2_SHELL) window.NSG_AI2_SHELL.release(modal);
        }, 2800);
      }
    } catch (eStack) { /* 束が 無くても 窓は 開く */ }
    if (pendingBack) { needPush = true; return; }
    if (!pushed()) push();
  }
  function release(modal) {
    if (modal) modal.hidden = true;
    try { if (window.__nsgAiStack && modal && modal.id) window.__nsgAiStack.shut(modal.id); } catch (eStack) { /* 束が 無くても しまえる */ }
    if (swapping || fromPop || pendingBack) return;
    if (document.querySelector('.ai2-modal:not([hidden])') || !pushed()) return;
    pendingBack = true;
    try { history.back(); }
    catch (e2) { pendingBack = false; }
  }
  function shut() {
    var open = document.querySelector('.ai2-modal:not([hidden])');
    if (!open) return false;
    var btn = open.querySelector('.ai2-close');
    if (btn) btn.click();
    else open.hidden = true;
    return true;
  }
  function backKey(e) {
    var k = e.key;
    return k === 'Escape' || k === 'BrowserBack' || k === 'GoBack' || k === 'XF86Back' || e.keyCode === 4;
  }
  document.addEventListener('keydown', function (e) {
    if (!backKey(e)) return;
    if (!document.querySelector('.ai2-modal:not([hidden])')) return;
    e.preventDefault();
    shut();
  });
  window.addEventListener('popstate', function () {
    if (pendingBack) {
      pendingBack = false;
      if (needPush) { needPush = false; push(); }
      return;
    }
    if (!document.querySelector('.ai2-modal:not([hidden])')) return;
    fromPop = true;
    try { shut(); }
    finally { fromPop = false; }
  });
  var style = document.createElement('style');
  style.id = 'ai2-shell-style';
  style.textContent = [
    '#ai2-dock,#ai2-home{box-sizing:border-box;max-width:100%;min-width:0;position:static;clear:both}',
    '#ai2-dock .ai2-card,#ai2-home .ai2-card{box-sizing:border-box;max-width:100%;min-width:0;overflow-wrap:anywhere}',
    '.ai2-modal{position:fixed;inset:0;z-index:2800;box-sizing:border-box;padding:8px;display:flex;align-items:flex-end;justify-content:center;max-width:100vw}',
    '.ai2-modal[hidden]{display:none !important}',
    '.ai2-modal .ai2-sheet{box-sizing:border-box;width:100%;max-width:min(420px,100%);max-height:calc(100vh - 16px);max-height:calc(100svh - 16px);min-height:0;display:flex;flex-direction:column;overflow:hidden}',
    '.ai2-modal .ai2-body{min-height:0;overflow:auto}',
    '.ai2-modal .ai2-foot{flex:none}',
    '.ai2-modal .ai2-close{box-sizing:border-box;max-width:100%;min-height:44px}'
  ].join('');
  (document.head || document.documentElement).appendChild(style);
  window.NSG_AI2_SHELL = { claim: claim, release: release, shut: shut };
})();
(function () {
  'use strict';
  var KEY = 'nsg_ai2_tsunagari';
  var THEMES = [
    { id: 'all', name: 'ぜんぶ' },
    { id: 'ocha', name: 'お茶' },
    { id: 'rekishi', name: '歴史' },
    { id: 'mizu', name: '水辺' },
    { id: 'kome', name: 'お米' }
  ];
  var NODES = [
    { id: 'nishio-castle', short: '西尾城', themes: ['rekishi'], lat: 34.866111, lng: 137.0475 },
    { id: 'konoe-tei', short: '近衛邸', themes: ['ocha', 'rekishi'], lat: 34.866653, lng: 137.048111 },
    { id: 'iwase-bunko', short: '岩瀬', themes: ['rekishi'], lat: 34.874389, lng: 137.053861 },
    { id: 'jissoji', short: '実相寺', themes: ['ocha', 'rekishi'], lat: 34.876417, lng: 137.036333 },
    { id: 'inariyama-chaen', short: '茶園', themes: ['ocha'], lat: 34.88184, lng: 137.041995 },
    { id: 'kojuin', short: '紅樹院', themes: ['ocha'], lat: 34.880573, lng: 137.035217 },
    { id: 'kogane-zutsumi', short: '黄金堤', themes: ['mizu', 'kome', 'rekishi'], lat: 34.847647, lng: 137.087141 },
    { id: 'atsuike-hachiman', short: '八幡', themes: ['kome'], lat: 34.839443, lng: 137.042282 },
    { id: 'koromozaki', short: '衣崎', themes: ['mizu'], lat: 34.775954, lng: 137.040153 },
    { id: 'hirabara-taki', short: '滝', themes: ['mizu'], lat: 34.848264, lng: 137.122222 }
  ];
  var byId = {};
  NODES.forEach(function (n) { byId[n.id] = n; });
  var themeOk = {};
  THEMES.forEach(function (t) { themeOk[t.id] = true; });

  var mem = null;
  function copy(o) {
    try { return JSON.parse(JSON.stringify(o)); } catch (e) { return { v: 1, pinnedTheme: 'all', viewedIds: [] }; }
  }
  function clean(o) {
    var theme = o && themeOk[o.pinnedTheme] ? o.pinnedTheme : 'all';
    var viewed = [];
    if (o && Array.isArray(o.viewedIds)) {
      o.viewedIds.forEach(function (id) {
        if (byId[id] && viewed.indexOf(id) < 0) viewed.push(id);
      });
    }
    return { v: 1, pinnedTheme: theme, viewedIds: viewed.slice(-40) };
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
    var safe = { v: 1, pinnedTheme: obj.pinnedTheme, viewedIds: obj.viewedIds.slice() };
    var text;
    try { text = JSON.stringify(safe); } catch (e) { mem = copy(safe); return; }
    try {
      localStorage.setItem(KEY, text);
      mem = null;
    } catch (e) { mem = copy(safe); }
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
  function visible(theme) {
    if (!theme || theme === 'all') return NODES.slice();
    return NODES.filter(function (n) { return n.themes.indexOf(theme) >= 0; });
  }
  function neighborIds(id, theme) {
    var me = byId[id];
    if (!me) return [];
    var themeName = theme || 'all';
    var list = visible(themeName).filter(function (n) {
      if (n.id === id) return false;
      return n.themes.some(function (t) {
        return me.themes.indexOf(t) >= 0 && (themeName === 'all' || t === themeName);
      });
    });
    var seen = visitSet();
    list.sort(function (a, b) {
      var av = seen[a.id] ? 1 : 0, bv = seen[b.id] ? 1 : 0;
      if (av !== bv) return av - bv;
      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    });
    return list.slice(0, 3).map(function (n) { return n.id; });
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
    if (document.getElementById('ai2-tsunagari-style')) return;
    var s = document.createElement('style');
    s.id = 'ai2-tsunagari-style';
    s.textContent = [
      '.ai2-dock{display:flex;flex-direction:column;gap:8px;margin:8px 0;max-width:100%;min-width:0}',
      '#ai2-dock .ai2-card,.ai2-modal .ai2-card{box-sizing:border-box;max-width:100%;padding:10px 12px;border-radius:14px;background:#fff8ee;border:1px solid #e6d3b0}',
      '.ai2-title{margin:0 0 4px;font-size:18px;line-height:1.4;color:#3d2a12}',
      '#ai2-dock .ai2-lead,.ai2-modal .ai2-lead,#ai2-dock .ai2-note,.ai2-modal .ai2-note{margin:0 0 8px;font-size:15px;line-height:1.5;color:#3d2a12;overflow-wrap:anywhere}',
      '.ai2-open,.ai2-close,.ai2-chip,.ai2-nodebtn{box-sizing:border-box;min-height:44px;max-width:100%;padding:8px 12px;border-radius:12px;border:1px solid #d7b57a;background:#fff;color:#3d2a12;font-size:16px;line-height:1.3;overflow-wrap:anywhere;touch-action:manipulation}',
      '.ai2-open,.ai2-close{width:100%}',
      '#ai2-dock .ai2-row,.ai2-modal .ai2-row{display:flex;flex-wrap:wrap;gap:8px;max-width:100%}',
      '#ai2-dock .ai2-row>*,.ai2-modal .ai2-row>*{flex:1 1 120px;min-width:0;max-width:100%}',
      '.ai2-modal{position:fixed;inset:0;z-index:2800;box-sizing:border-box;padding:8px;background:rgba(61,42,18,.35);display:flex;align-items:flex-end;justify-content:center}',
      '.ai2-modal[hidden]{display:none !important}',
      '.ai2-sheet{box-sizing:border-box;width:100%;max-width:420px;max-height:calc(100vh - 16px);max-height:calc(100svh - 16px);display:flex;flex-direction:column;background:#fffaf3;border-radius:16px;overflow:hidden}',
      '.ai2-body{box-sizing:border-box;padding:12px;overflow:auto;min-height:0;-webkit-overflow-scrolling:touch}',
      '.ai2-foot{box-sizing:border-box;padding:8px 12px 12px;flex:none}',
      '.ai2-brand{margin:8px 0 0;font-size:12px;line-height:1.4;color:#7a6244}',
      '.ai2-on{background:#e7f2e4;border-color:#2f5d3a}',
      '.ai2-next{background:#fff4d6;border-color:#c4a24a}',
      '.ai2-svg{width:100%;height:auto;display:block}',
      '.ai2-edge{stroke:#e0c89a;stroke-width:2}',
      '.ai2-edge-hot{stroke:#2f5d3a;stroke-width:3}',
      '.ai2-dot{fill:#fff;stroke:#c4a24a;stroke-width:2}',
      '.ai2-dot-visited{fill:#f6e27a}',
      '.ai2-dot-next{fill:#fff4d6;stroke:#c4a24a;stroke-width:3}',
      '.ai2-dot-pick{fill:#2f5d3a;stroke:#2f5d3a}',
      '.ai2-label{font-size:11px;fill:#3d2a12}',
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
  var picked = '';
  var modal, body, closeBtn, built = false;

  function persist() { write(state); }
  function pos(i, n) {
    var ang = -Math.PI / 2 + (i / n) * Math.PI * 2;
    return { x: 150 + Math.cos(ang) * 98, y: 108 + Math.sin(ang) * 72 };
  }
  function draw() {
    clear(body);
    var title = el('h3', { id: 'ai2-tsunagari-title', class: 'ai2-title' }, '🕸️ つながり図');
    body.appendChild(title);
    var row = el('div', { class: 'ai2-row' });
    THEMES.forEach(function (t) {
      var b = el('button', {
        type: 'button',
        class: 'ai2-chip' + (state.pinnedTheme === t.id ? ' ai2-on' : ''),
        'data-theme': t.id
      }, t.name);
      b.addEventListener('click', function () { setTheme(t.id); });
      row.appendChild(b);
    });
    body.appendChild(row);
    var nodes = visible(state.pinnedTheme);
    if (picked && !byId[picked]) picked = '';
    if (picked && nodes.every(function (n) { return n.id !== picked; })) picked = '';
    var next = picked ? neighborIds(picked, state.pinnedTheme) : [];
    var nextSet = {};
    next.forEach(function (id) { nextSet[id] = true; });
    var seen = visitSet();
    var svg = svgEl('svg', { class: 'ai2-svg', viewBox: '0 0 300 220', 'aria-hidden': 'true' });
    var at = {};
    nodes.forEach(function (n, i) { at[n.id] = pos(i, nodes.length); });
    nodes.forEach(function (a, i) {
      nodes.forEach(function (b, j) {
        if (j <= i) return;
        var share = a.themes.some(function (t) {
          return b.themes.indexOf(t) >= 0 && (state.pinnedTheme === 'all' || t === state.pinnedTheme);
        });
        if (!share) return;
        var hot = (a.id === picked && nextSet[b.id]) || (b.id === picked && nextSet[a.id]);
        svg.appendChild(svgEl('line', {
          x1: at[a.id].x, y1: at[a.id].y, x2: at[b.id].x, y2: at[b.id].y,
          class: hot ? 'ai2-edge ai2-edge-hot' : 'ai2-edge'
        }));
      });
    });
    nodes.forEach(function (n) {
      var cls = 'ai2-dot';
      if (seen[n.id]) cls += ' ai2-dot-visited';
      if (nextSet[n.id]) cls += ' ai2-dot-next';
      if (n.id === picked) cls += ' ai2-dot-pick';
      svg.appendChild(svgEl('circle', { cx: at[n.id].x, cy: at[n.id].y, r: '12', class: cls }));
      var label = svgEl('text', { x: at[n.id].x, y: at[n.id].y + 24, 'text-anchor': 'middle', class: 'ai2-label' });
      label.textContent = n.short;
      svg.appendChild(label);
    });
    body.appendChild(svg);
    var note = el('p', { id: 'ai2-tsunagari-next', class: 'ai2-note' });
    if (!picked) note.textContent = '名所を タップすると つぎが 光る';
    else if (!next.length) note.textContent = 'となりは まだ ない';
    else note.textContent = 'つぎは ' + next.map(function (id) { return byId[id].short; }).join('、');
    body.appendChild(note);
    var buttons = el('div', { class: 'ai2-row' });
    nodes.forEach(function (n) {
      var cls = 'ai2-nodebtn';
      if (n.id === picked) cls += ' ai2-on';
      else if (nextSet[n.id]) cls += ' ai2-next';
      var b = el('button', { type: 'button', class: cls, 'data-id': n.id });
      b.textContent = n.short + (seen[n.id] ? ' ・行った' : '');
      b.addEventListener('click', function () { select(n.id); });
      buttons.appendChild(b);
    });
    body.appendChild(buttons);
    body.appendChild(el('p', { class: 'ai2-brand' }, '近藤米穀店らいすぴあ制作・非公式'));
  }
  function setTheme(id) {
    if (!themeOk[id]) return;
    state.pinnedTheme = id;
    persist();
    draw();
  }
  function select(id) {
    if (!byId[id]) return;
    picked = id;
    if (state.viewedIds.indexOf(id) < 0) state.viewedIds.push(id);
    state.viewedIds = state.viewedIds.slice(-40);
    persist();
    draw();
  }
  function open() {
    if (!modal) return;
    if (window.NSG_AI2_SHELL) window.NSG_AI2_SHELL.claim(modal);
    modal.hidden = false;
    draw();
    try { closeBtn.focus(); } catch (e) { /* フォーカスが 使えなくても 札は 出る */ }
  }
  function close() {
    if (!modal || modal.hidden) return;
    if (window.NSG_AI2_SHELL) window.NSG_AI2_SHELL.release(modal);
    else modal.hidden = true;
  }

  function mount() {
    if (built || document.getElementById('ai2-tsunagari-card')) return;
    var host = dock();
    if (!host) return;
    css();
    built = true;
    var card = el('div', { id: 'ai2-tsunagari-card', class: 'ai2-card' });
    card.appendChild(el('p', { class: 'ai2-title' }, '🕸️ つながり図'));
    card.appendChild(el('p', { class: 'ai2-lead' }, 'お茶・歴史・水辺・お米で つなぐ'));
    var openBtn = el('button', { type: 'button', id: 'ai2-tsunagari-open', class: 'ai2-open' }, 'ひらく');
    openBtn.addEventListener('click', open);
    card.appendChild(openBtn);
    host.appendChild(card);
    modal = el('div', {
      id: 'ai2-tsunagari-modal', class: 'ai2-modal', role: 'dialog', 'aria-modal': 'true',
      'aria-labelledby': 'ai2-tsunagari-title', hidden: true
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

  window.nsgAi2Tsunagari = {
    key: KEY,
    open: open,
    close: close,
    setTheme: setTheme,
    select: select,
    neighborIds: neighborIds,
    nodes: NODES
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
