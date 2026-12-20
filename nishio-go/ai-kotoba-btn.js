// ことばの ボタン（2026-12-21）。マイクなし。元の ボタンの click() だけ。保存も 外への 送信も しない。
// 近藤米穀店らいすぴあ制作・非公式。
(function (root) {
  'use strict';
  var ACTIONS = [
    { label: 'きろくを ひらく', easy: 'きろく', sel: '.tabs [data-tab="log"]' },
    { label: 'アルバムを ひらく', easy: 'アルバム', sel: '.tabs [data-tab="album"]' },
    { label: 'せっていを ひらく', easy: 'せってい', sel: '.tabs [data-tab="settings"]' },
    { label: 'いまの 場所の まわり', easy: 'ここ', sel: '#locateBtn' },
    { label: 'さんぽ帳', easy: 'さんぽ帳', sel: '.tabs [data-tab="log"]', focus: '#aiSanpocho', quick: true },
    { label: 'きれはし', easy: 'きれはし', sel: '#kireOpen', quick: true },
    { label: 'おてつだい', easy: 'おてつだい', sel: '.tabs [data-tab="log"]', focus: '#aiOtetsudai', quick: true }
  ];

  function covered() {
    try {
      if (root.document.hidden) return true;
      if (root.document.readyState === 'loading') return true;
      var intro = root.document.getElementById('intro');
      if (intro && !intro.hidden) return true;
      var boot = root.document.getElementById('bootCover');
      if (boot && !boot.classList.contains('off')) return true;
      var reward = root.document.getElementById('reward');
      if (reward && reward.classList.contains('show')) return true;
      return !!root.document.querySelector(
        '#pxInfo:not([hidden]), #nazoWin:not([hidden]), #howto:not([hidden]), #share:not([hidden]), #coupon:not([hidden]), #gcDex:not([hidden]), .panel:not([hidden]), [role="dialog"]:not([hidden]):not(#a2hs)'
      );
    } catch (e) { return true; }
  }

  function $(sel, base) {
    try { return (base || root.document).querySelector(sel); } catch (e) { return null; }
  }

  function setHidden(el, on) {
    if (!el || el.hidden === !!on) return;
    el.hidden = !!on;
  }

  function liveBox(el) {
    if (!el || el.hidden) return null;
    if (el.classList && el.classList.contains('is-log')) return null;
    var s = root.getComputedStyle ? root.getComputedStyle(el) : null;
    if (s && (s.display === 'none' || s.visibility === 'hidden')) return null;
    var r = el.getBoundingClientRect();
    if (!r || r.width < 8 || r.height < 8) return null;
    return r;
  }

  function nudge(box) {
    var doc = root.document, i, el, nodes = [], ids = ['aiSakimawari', 'aiMekubase', 'nazoFab'];
    for (i = 0; i < ids.length; i++) nodes.push(doc.getElementById(ids[i]));
    try {
      var extra = doc.querySelectorAll('.nazo-fab, .px-count, #pxGoal');
      for (i = 0; i < extra.length; i++) nodes.push(extra[i]);
    } catch (e) { /* 目印が 無くても ボタンは 出す */ }
    box.style.top = '';
    var mine = box.getBoundingClientRect();
    var low = 0, hit = false;
    for (i = 0; i < nodes.length; i++) {
      var r = liveBox(nodes[i]);
      if (!r || mine.width < 1) continue;
      var over = r.left < mine.right - 1 && mine.left < r.right - 1 && r.top < mine.bottom - 1 && mine.top < r.bottom - 1;
      if (!over) continue;
      hit = true;
      if (r.bottom > low) low = r.bottom;
    }
    if (!hit) return;
    var h = mine.height || 44;
    var next = Math.round(low + 8);
    var limit = (root.innerHeight || 568) - 58 - h;
    if (next > limit) next = Math.max(8, Math.round(low - h - 8));
    if (next < 8) next = 8;
    box.style.top = next + 'px';
  }

  var refreshing = false;
  function refresh() {
    if (refreshing) return;
    refreshing = true;
    try {
      var box = root.document.getElementById('nsgAiKotoba');
      if (!box) return;
      try { if (root.__nsgAiRest && root.__nsgAiRest.on()) { closeMenu(); setHidden(box, true); return; } } catch (eR) { /* 休みが 読めなくても つづける */ }
      if (covered()) {
        closeMenu();
        setHidden(box, true);
        box.style.top = '';
        return;
      }
      setHidden(box, false);
      nudge(box);
    } finally { refreshing = false; }
  }

  function closeMenu() {
    try { if (root.__nsgAiStack) root.__nsgAiStack.shut('kotoba'); } catch (e0) { /* 束が 無くても しまえる */ }
    var box = root.document.getElementById('nsgAiKotoba');
    if (!box) return;
    var listEl = box.querySelector('.kb-list');
    var inside = false;
    try { inside = listEl && !listEl.hidden && box.contains(root.document.activeElement); } catch (eI) { inside = false; }
    setHidden(listEl, true);
    setHidden(box.querySelector('.kb-quick'), true);
    var fab = box.querySelector('.kb-fab');
    if (fab && fab.getAttribute('aria-expanded') !== 'false') fab.setAttribute('aria-expanded', 'false');
    if (inside && fab && fab.focus) { try { fab.focus(); } catch (eF) { /* 戻れなくても しまえる */ } }
  }

  function openMenu() {
    if (covered()) return;
    var box = root.document.getElementById('nsgAiKotoba');
    if (!box) return;
    setHidden(box, false);
    setHidden(box.querySelector('.kb-list'), false);
    setHidden(box.querySelector('.kb-quick'), false);
    var fab = box.querySelector('.kb-fab');
    if (fab && fab.getAttribute('aria-expanded') !== 'true') fab.setAttribute('aria-expanded', 'true');
    try { if (root.__nsgAiStack) root.__nsgAiStack.open('kotoba', closeMenu, 930); } catch (e1) { /* 束が 無くても 開く */ }
    try { if(!(root.__nsgAiRest&&root.__nsgAiRest.on())) root.__nsgPlay&&root.__nsgPlay('btn'); } catch (eP) {}
  }

  function press(sel) {
    var el = $(sel);
    if (!el || typeof el.click !== 'function') return false;
    try { el.click(); return true; } catch (e) { return false; }
  }

  function face(a) {
    try {
      if (a.easy && root.nsgAiKotoba && root.nsgAiKotoba.more && !root.nsgAiKotoba.more()) return a.easy;
    } catch (e) { /* ことばが 無くても もとの 文 */ }
    return a.label;
  }

  function go(act) {
    if (!act) return false;
    var ok = act.sel ? press(act.sel) : false;
    if (!act.focus) return ok;
    var el = $(act.focus);
    if (el && el.scrollIntoView) {
      try { el.scrollIntoView({ block: 'nearest' }); ok = true; } catch (e) { /* 動けなくても 開いた まま */ }
    }
    return ok;
  }

  function mount() {
    if (!root.document || !root.document.body || root.document.getElementById('nsgAiKotoba')) return;
    var css = root.document.createElement('style');
    css.textContent = ''
      + '#nsgAiKotoba{position:fixed;z-index:930;left:max(8px,env(safe-area-inset-left,0px));top:calc(var(--bar-h,52px) + 68px);'
      + 'width:calc(100vw - 68px);max-width:280px;display:flex;flex-direction:column;'
      + 'align-items:flex-start;gap:6px;pointer-events:none;box-sizing:border-box}'
      + '#nsgAiKotoba[hidden]{display:none!important}'
      + '#nsgAiKotoba .kb-fab,#nsgAiKotoba .kb-act{box-sizing:border-box;min-width:44px;min-height:44px;touch-action:manipulation;-webkit-tap-highlight-color:transparent;'
      + 'border:2px solid #2f5d3a;border-radius:12px;background:#fffaf0;color:#1f2a22;'
      + 'font:13px/1.3 "Hiragino Sans","Noto Sans JP",sans-serif;pointer-events:auto;transition:transform .15s linear}'
      + '#nsgAiKotoba .kb-top{display:flex;gap:6px;width:100%;align-items:stretch}'
      + '#nsgAiKotoba .kb-fab{width:44px;height:44px;padding:0;text-align:center;font-size:20px;line-height:40px;flex:0 0 44px}'
      + '#nsgAiKotoba .kb-quick{display:flex;gap:4px;flex:1;min-width:0}'
      + '#nsgAiKotoba .kb-quick[hidden]{display:none!important}'
      + '#nsgAiKotoba .kb-quick .kb-act{padding:4px 2px;font-size:12px;text-align:center;line-height:1.15}'
      + '#nsgAiKotoba .kb-list{display:grid;grid-template-columns:1fr 1fr;gap:6px;width:100%;pointer-events:auto}'
      + '#nsgAiKotoba .kb-list[hidden]{display:none!important}'
      + '#nsgAiKotoba .kb-act{width:100%;padding:6px 8px;text-align:left;white-space:normal}'
      + '@media (prefers-reduced-motion:reduce){#nsgAiKotoba,#nsgAiKotoba *{animation:none!important;transition:none!important}}';
    (root.document.head || root.document.documentElement).appendChild(css);

    var box = root.document.createElement('div');
    box.id = 'nsgAiKotoba';
    box.hidden = true;
    var fab = root.document.createElement('button');
    fab.type = 'button';
    fab.className = 'kb-fab';
    fab.setAttribute('aria-label', 'ことばで たのむ');
    fab.setAttribute('aria-expanded', 'false');
    fab.textContent = '💬';
    var list = root.document.createElement('div');
    list.className = 'kb-list';
    list.hidden = true;
    list.setAttribute('role', 'group');
    list.setAttribute('aria-label', 'たのみごと');
    var quick = root.document.createElement('div');
    quick.className = 'kb-quick';
    quick.hidden = true;
    ACTIONS.forEach(function (a, i) {
      var b = root.document.createElement('button');
      b.type = 'button';
      b.className = 'kb-act';
      b.setAttribute('data-i', String(i));
      b.setAttribute('data-full', a.label);
      b.setAttribute('data-easy', a.easy || a.label);
      b.textContent = face(a);
      b.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var act = ACTIONS[i];
        closeMenu();
        if (act) go(act);
        refresh();
      });
      (a.quick ? quick : list).appendChild(b);
    });
    fab.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      if (covered()) return;
      if (list.hidden) openMenu(); else closeMenu();
    });
    var top = root.document.createElement('div');
    top.className = 'kb-top';
    top.appendChild(fab);
    top.appendChild(quick);
    box.appendChild(top);
    box.appendChild(list);
    root.document.body.appendChild(box);

    root.document.addEventListener('keydown', function (ev) {
      if (!ev || (ev.key !== 'Escape' && ev.key !== 'Esc')) return;
      closeMenu();
    });
    root.document.addEventListener('click', function (ev) {
      if (!box || box.hidden || list.hidden) return;
      if (box.contains(ev.target)) return;
      closeMenu();
    }, true);

    if (root.MutationObserver) {
      var mo = new root.MutationObserver(function () { refresh(); });
      mo.observe(root.document.body || root.document.documentElement, { attributes: true, attributeFilter: ['hidden', 'class'] });
      var logPanel = root.document.getElementById('panel-log');
      if (logPanel) mo.observe(logPanel, { attributes: true, attributeFilter: ['hidden'] });
    }
    root.document.addEventListener('DOMContentLoaded', refresh);
    root.addEventListener('load', refresh);
    root.setInterval(refresh, 1200);
    try { if (root.__nsgAiRest) root.__nsgAiRest.listen(function () { refresh(); }); } catch (eR) { /* 休みが 無くても 出す */ }
    refresh();
  }

  try { mount(); } catch (e) { /* 読めなくても ゲームは 止まらない */ }

  root.nsgAiKotobaBtn = {
    ACTIONS: ACTIONS.map(function (a) { return { label: a.label, sel: a.sel }; }),
    covered: covered,
    refresh: refresh,
    open: openMenu,
    close: closeMenu,
    press: press
  };
})(typeof window !== 'undefined' ? window : globalThis);
