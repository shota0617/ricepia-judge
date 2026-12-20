// ことばの ボタン（2026-12-21）。
// 声で たのむ 便利さを、マイクなしで。押すと、画面に 元から ある ボタンの click() だけを 呼ぶ。
// マイク・音声の 認識・外部通信は 使わない。保存は しない。ポイント・行き先・ゴール・セーブは 変えない。
// 窓・パネル・はじめの 画面・読み込み中は 出さない。なぞとき一覧・名所の 札が 開いて いる あいだも 出さない。
// 近藤米穀店らいすぴあ制作・非公式。
(function (root) {
  'use strict';
  var ACTIONS = [
    { label: 'きろくを ひらく', sel: '.tabs [data-tab="log"]' },
    { label: 'アルバムを ひらく', sel: '.tabs [data-tab="album"]' },
    { label: 'せっていを ひらく', sel: '.tabs [data-tab="settings"]' },
    { label: 'いまの 場所の まわり', sel: '#locateBtn' }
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
    var box = root.document.getElementById('nsgAiKotoba');
    if (!box) return;
    setHidden(box.querySelector('.kb-list'), true);
    var fab = box.querySelector('.kb-fab');
    if (fab && fab.getAttribute('aria-expanded') !== 'false') fab.setAttribute('aria-expanded', 'false');
  }

  function openMenu() {
    if (covered()) return;
    var box = root.document.getElementById('nsgAiKotoba');
    if (!box) return;
    setHidden(box, false);
    setHidden(box.querySelector('.kb-list'), false);
    var fab = box.querySelector('.kb-fab');
    if (fab && fab.getAttribute('aria-expanded') !== 'true') fab.setAttribute('aria-expanded', 'true');
  }

  function press(sel) {
    var el = $(sel);
    if (!el || typeof el.click !== 'function') return false;
    try { el.click(); return true; } catch (e) { return false; }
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
      + '#nsgAiKotoba .kb-fab{width:44px;height:44px;padding:0;text-align:center;font-size:20px;line-height:40px}'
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
    ACTIONS.forEach(function (a, i) {
      var b = root.document.createElement('button');
      b.type = 'button';
      b.className = 'kb-act';
      b.setAttribute('data-i', String(i));
      b.textContent = a.label;
      b.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var act = ACTIONS[i];
        closeMenu();
        if (act) press(act.sel);
        refresh();
      });
      list.appendChild(b);
    });
    fab.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      if (covered()) return;
      if (list.hidden) openMenu(); else closeMenu();
    });
    box.appendChild(fab);
    box.appendChild(list);
    root.document.body.appendChild(box);

    root.document.addEventListener('keydown', function (ev) {
      if (!ev || ev.key !== 'Escape') return;
      closeMenu();
    });
    root.document.addEventListener('click', function (ev) {
      if (!box || box.hidden || list.hidden) return;
      if (box.contains(ev.target)) return;
      closeMenu();
    }, true);

    if (root.MutationObserver) {
      var mo = new root.MutationObserver(function () { refresh(); });
      mo.observe(root.document.documentElement, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
    }
    root.document.addEventListener('DOMContentLoaded', refresh);
    root.addEventListener('load', refresh);
    root.setInterval(refresh, 700);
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
