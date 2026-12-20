// きれはし：タイトルの 絵を 横の 帯に 分けて、タップで 入れかえて もとにもどす。
// 眺める あそび。ポイント・カード・ゴール・行き先は 変えない。保存は nsg_ai_kirehashi だけ。
// 絵は この ゲームの nishio-go/logo-title.svg だけ。外の 写真は 読まない。
(function (root) {
  'use strict';
  const KEY = 'nsg_ai_kirehashi';
  const SRC = 'nishio-go/logo-title.svg';
  const N = 5;
  const CSS = [
    '#kireWin{position:fixed;inset:0;z-index:2200;box-sizing:border-box;display:flex;flex-direction:column;gap:6px;',
    'padding:calc(8px + env(safe-area-inset-top,0px)) calc(8px + env(safe-area-inset-right,0px)) calc(8px + env(safe-area-inset-bottom,0px)) calc(8px + env(safe-area-inset-left,0px));background:#f6f4ec;color:#1f2a22;',
    'overflow:hidden;max-width:100vw;max-height:100vh;}',
    '#kireWin[hidden]{display:none !important;}',
    'body:has(#kireWin:not([hidden])) .toast{opacity:0;visibility:hidden}',
    '#kireCard{margin:0 0 12px;}',
    '#kireOpen,#kireClose,#kireAgain,#kireWin button{min-height:44px;min-width:44px;touch-action:manipulation;-webkit-tap-highlight-color:transparent;}',
    '#kireOpen{flex:1 0 auto;width:100%;}',
    '#kireWin .kire-top{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px;flex:0 0 auto;background:#f6f4ec;}',
    '#kireWin .kire-hint{margin:0;flex:0 0 auto;}',
    '#kireBoard{display:flex;flex-direction:column;gap:4px;width:100%;flex:1 1 auto;min-height:0;overflow:auto;}',
    '#kireBoard .kire-strip{position:relative;display:block;width:100%;max-width:100%;box-sizing:border-box;min-height:44px;height:44px;flex:0 0 44px;',
    'padding:0;border:2px solid #1f4d2b;border-radius:8px;background:#fffdf8;overflow:hidden;touch-action:manipulation;}',
    '#kireBoard .kire-strip img{display:none;}',
    '#kireBoard .kire-strip canvas{display:block;width:100%;height:100%;}',
    '#kireBoard .kire-strip{transition:outline-color .15s linear;}',
    '#kireBoard .kire-strip[aria-pressed="true"]{outline:3px solid #c79100;outline-offset:-3px;}',
    '#kireBoard .kire-strip[aria-pressed="true"]::after{content:"▶";position:absolute;left:6px;top:0;height:100%;display:flex;align-items:center;font:700 18px/1 sans-serif;color:#1f2a22;pointer-events:none}',
    '#kireBoard .kire-strip.is-hint{box-shadow:inset 0 0 0 3px #2f6d3a;}',
    '#kireBoard .kire-strip.is-hint::before{content:"ヒント";position:absolute;right:6px;top:8px;padding:2px 4px;border:2px solid #1f2a22;border-radius:6px;background:#fff;color:#1f2a22;font:700 14px/1.2 sans-serif;pointer-events:none}',
    '#kireDone.is-yay::before{content:"✓ "}',
    '#kireDone{margin:0;font-weight:700;color:#1f4d2b;}',
    '#kireDone[hidden],#kireAgain[hidden]{display:none !important;}',
    '@media (prefers-reduced-motion:reduce){#kireWin,#kireWin *{animation:none !important;transition:none !important;}}'
  ].join('');
  const OPEN_SEL = '.medashi:not([hidden]), .course-panel:not([hidden]), .panel:not([hidden]):not(#panel-log), dialog[open], [role="dialog"]:not([hidden]):not(#kireWin)';

  function shuffle(n, rand) {
    const rnd = typeof rand === 'function' ? rand : Math.random;
    const a = [];
    for (let i = 0; i < n; i++) a.push(i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    if (n > 1 && a.every(function (v, i) { return v === i; })) {
      const t = a[0];
      a[0] = a[1];
      a[1] = t;
    }
    return a;
  }

  function isSolved(order) {
    return Array.isArray(order) && order.length > 1 && order.every(function (v, i) { return v === i; });
  }
  function hintMove(order) {
    if (!Array.isArray(order)) return null;
    for (var i = 0; i < order.length; i++) {
      if (order[i] === i) continue;
      var j = order.indexOf(i);
      if (j >= 0 && j !== i) return [i, j];
    }
    return null;
  }

  function readSolved(st) {
    try {
      if (!st || typeof st.getItem !== 'function') return 0;
      const raw = st.getItem(KEY);
      if (!raw) return 0;
      const o = JSON.parse(raw);
      if (!o || typeof o !== 'object' || Array.isArray(o) || o.v !== 1) return 0;
      return o.solved ? 1 : 0;
    } catch (e) { return 0; }
  }

  var PLAY = 'nsg_ai_kire_play';
  var KINDS = [5, 4, 6];
  function writeSolved(st) {
    try {
      if (!st || typeof st.setItem !== 'function') return;
      st.setItem(KEY, JSON.stringify({ v: 1, solved: 1 }));
    } catch (e) { /* 保存が こわれていても あそびは つづく */ }
  }
  function recordPlay(st, moves) {
    var last = Math.max(0, Math.min(100000, Math.floor(+moves || 0)));
    var best = last;
    try {
      var prev = JSON.parse(st && st.getItem ? (st.getItem(PLAY) || 'null') : 'null');
      if (prev && prev.v === 1 && prev.best > 0 && prev.best <= 100000 && prev.best < best) best = Math.floor(prev.best);
    } catch (e) { best = last; }
    var obj = { v: 1, best: best, last: last };
    try { if (st && st.setItem) st.setItem(PLAY, JSON.stringify(obj)); } catch (e2) { /* 手数は 残せなくても 絵は 戻る */ }
    return obj;
  }

  function has(el, c) {
    try { return !!(el && el.classList && el.classList.contains(c)); } catch (e) { return false; }
  }

  function byId(doc, id) {
    try { return doc && doc.getElementById ? doc.getElementById(id) : null; } catch (e) { return null; }
  }

  // 窓・パネル・はじめの 画面・読みこみ中は 出さない。きろくの パネルだけは 入口なので あけて よい。
  function busy(doc) {
    try {
      if (!doc || doc.readyState === 'loading') return true;
      const boot = byId(doc, 'bootCover');
      if (boot && !has(boot, 'off')) return true;
      const intro = byId(doc, 'intro');
      if (intro && !intro.hidden) return true;
      const load = byId(doc, 'nsgLoad');
      if (load && !load.hidden && !has(load, 'off')) return true;
      for (let i = 0; i < 4; i++) {
        const el = byId(doc, ['howto', 'share', 'coupon', 'pxInfo'][i]);
        if (el && !el.hidden) return true;
      }
      const reward = byId(doc, 'reward');
      if (reward && has(reward, 'show')) return true;
      if (doc.body && has(doc.body, 'jump-open')) return true;
      if (doc.querySelector && doc.querySelector(OPEN_SEL)) return true;
      return false;
    } catch (e) { return true; }
  }

  let picture = null, pictureBusy = false, pictureWait = [];
  function whenPicture(done) {
    try {
      if (picture && picture.naturalWidth) { done(picture); return; }
      pictureWait.push(done);
      if (pictureBusy) return;
      pictureBusy = true;
      if (typeof root.Image !== 'function') {
        pictureBusy = false;
        const ws = pictureWait; pictureWait = [];
        ws.forEach(function (fn) { fn(null); });
        return;
      }
      const im = new root.Image();
      im.onload = function () {
        picture = im; pictureBusy = false;
        const ws = pictureWait; pictureWait = [];
        ws.forEach(function (fn) { try { fn(im); } catch (e) {} });
      };
      im.onerror = function () {
        pictureBusy = false;
        const ws = pictureWait; pictureWait = [];
        ws.forEach(function (fn) { try { fn(null); } catch (e) {} });
      };
      im.src = SRC;
    } catch (e) {
      pictureBusy = false;
      const ws = pictureWait; pictureWait = [];
      ws.forEach(function (fn) { try { fn(null); } catch (err) {} });
    }
  }
  function fillSlice(canvas, im, piece) {
    try {
      if (!canvas || typeof canvas.getContext !== 'function' || !im || !im.naturalWidth) return;
      const parent = canvas.parentNode;
      const w = Math.max(8, (parent && parent.clientWidth) || 300);
      const h = Math.max(8, (parent && parent.clientHeight) || 40);
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const sh = im.naturalHeight / (canvas._bands || N);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(im, 0, piece * sh, im.naturalWidth, sh, 0, 0, w, h);
    } catch (e) { /* 絵が 描けなくても 入れかえは できる */ }
  }

  function ensureStyle(doc) {
    try {
      if (byId(doc, 'kireStyle')) return;
      const s = doc.createElement('style');
      s.id = 'kireStyle';
      s.textContent = CSS;
      (doc.head || doc.body).appendChild(s);
    } catch (e) { /* 見た目が 無くても 入れかえは できる */ }
  }

  function attach(doc, storage) {
    if (!doc || !doc.getElementById || !doc.createElement) return null;
    if (byId(doc, 'kireOpen')) return null;
    const panel = byId(doc, 'panel-log');
    if (!panel) return null;
    ensureStyle(doc);
    try { readSolved(storage); } catch (e) { /* 読めなくても 出す */ }

    const card = doc.createElement('div');
    card.className = 'card jump-card';
    card.id = 'kireCard';
    const openBtn = doc.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'btn';
    openBtn.id = 'kireOpen';
    openBtn.textContent = '🧩 きれはし';
    openBtn.style.minHeight = '44px';
    card.appendChild(openBtn);
    const h2 = panel.querySelector ? panel.querySelector('h2') : null;
    if (h2 && h2.parentNode === panel) panel.insertBefore(card, h2.nextSibling);
    else panel.appendChild(card);

    const win = doc.createElement('div');
    win.id = 'kireWin';
    win.hidden = true;
    win.setAttribute('role', 'dialog');
    win.setAttribute('aria-modal', 'true');
    win.setAttribute('aria-label', 'きれはし');
    const top = doc.createElement('div');
    top.className = 'kire-top';
    const title = doc.createElement('b');
    title.textContent = 'きれはし';
    const closeBtn = doc.createElement('button');
    closeBtn.type = 'button';
    closeBtn.id = 'kireClose';
    closeBtn.textContent = 'とじる';
    closeBtn.setAttribute('aria-label', 'とじる');
    const hintBtn = doc.createElement('button');
    hintBtn.type = 'button';
    hintBtn.id = 'kireHintBtn';
    hintBtn.textContent = 'ヒント';
    hintBtn.setAttribute('aria-label', '1手ヒント');
    hintBtn.style.minHeight = '44px';
    closeBtn.style.minHeight = '44px';
    top.appendChild(title);
    top.appendChild(hintBtn);
    top.appendChild(closeBtn);
    const hint = doc.createElement('p');
    hint.className = 'kire-hint';
    hint.id = 'kireHint';
    hint.textContent = 'タップで 入れかえ';
    const board = doc.createElement('div');
    board.id = 'kireBoard';
    const done = doc.createElement('p');
    done.id = 'kireDone';
    done.hidden = true;
    done.textContent = 'そろった';
    const stat = doc.createElement('p');
    stat.id = 'kireStat';
    stat.hidden = true;
    const again = doc.createElement('button');
    again.type = 'button';
    again.id = 'kireAgain';
    again.hidden = true;
    again.textContent = 'もう一度';
    again.style.minHeight = '44px';
    win.appendChild(top);
    win.appendChild(hint);
    win.appendChild(board);
    win.appendChild(done);
    win.appendChild(stat);
    win.appendChild(again);
    (doc.body || panel).appendChild(win);

    let kind = 0;
    let order = shuffle(KINDS[kind]);
    let sel = -1;
    let timer = 0;
    let praised = false;
    let moves = 0;
    let hintAt = null;
    let giveBack = function () {};
    function takeFocus(el) {
      var back = null;
      try { back = doc.activeElement; } catch (e) { back = null; }
      if (root.__nsgFocus) {
        try { return root.__nsgFocus(el) || function () {}; } catch (e2) { /* 下で 自分で 戻す */ }
      }
      try { if (el && el.focus) el.focus(); } catch (e3) { /* フォーカスが 無くても さわれる */ }
      return function () { try { if (back && back.focus) back.focus(); } catch (e4) {} };
    }

    function paint() {
      while (board.firstChild) board.removeChild(board.firstChild);
      const ok = isSolved(order);
      for (let i = 0; i < order.length; i++) {
        const b = doc.createElement('button');
        b.type = 'button';
        b.className = 'kire-strip';
        b.style.minHeight = '44px';
        b.style.height = '44px';
        b.setAttribute('data-piece', String(order[i]));
        const img = doc.createElement('img');
        img.alt = '';
        img.setAttribute('src', SRC);
        img.hidden = true;
        b.appendChild(img);
        const canvas = doc.createElement('canvas');
        canvas.height = 44;
        canvas._bands = order.length;
        canvas.setAttribute('aria-hidden', 'true');
        b.appendChild(canvas);
        if (hintAt && (hintAt[0] === i || hintAt[1] === i)) b.className += ' is-hint';
        b.setAttribute('aria-pressed', sel === i ? 'true' : 'false');
        b.setAttribute('aria-label', '帯 ' + (i + 1));
        b.disabled = ok;
        b.addEventListener('click', function () { onTap(i); });
        board.appendChild(b);
      }
      done.className = ok ? 'is-yay' : '';
      done.hidden = !ok;
      again.hidden = !ok;
      if (stat) {
        if (!moves && !ok) { stat.hidden = true; stat.textContent = ''; }
        else {
          var rec = null;
          try { rec = JSON.parse(storage && storage.getItem ? (storage.getItem(PLAY) || 'null') : 'null'); } catch (e1) { rec = null; }
          stat.hidden = false;
          stat.textContent = moves + '手' + (ok && rec && rec.best ? (rec.best >= moves ? '　じぶんの きろく' : '　まえは ' + rec.best + '手') : '');
        }
      }
      if (ok) {
        writeSolved(storage);
        if (!praised) {
          var savedPlay = recordPlay(storage, moves);
          praised = true;
          if (stat && savedPlay) {
            stat.hidden = false;
            stat.textContent = moves + '手' + (savedPlay.best >= moves ? '　じぶんの きろく' : '　まえは ' + savedPlay.best + '手');
          }
          try {
            var noted = root.NISHIO_AI_SANPOCHO && root.NISHIO_AI_SANPOCHO.note && root.NISHIO_AI_SANPOCHO.note('kire');
            if (noted && root.NISHIO_AI_AIZUCHI && root.NISHIO_AI_AIZUCHI.cheer) root.NISHIO_AI_AIZUCHI.cheer('もどった');
          } catch (e2) { /* さんぽ帳が 無くても 絵は 戻る */ }
        }
      }
      whenPicture(function (im) {
        if (!im || !board.querySelectorAll) return;
        const nodes = board.querySelectorAll('canvas');
        for (let k = 0; k < nodes.length; k++) {
          const host = nodes[k].parentNode;
          const piece = Number(host && host.getAttribute('data-piece'));
          fillSlice(nodes[k], im, piece);
        }
      });
    }

    function onTap(i) {
      if (isSolved(order)) return;
      hintAt = null;
      if (sel < 0 || sel === i) {
        sel = sel === i ? -1 : i;
        paint();
        return;
      }
      const t = order[sel];
      order[sel] = order[i];
      order[i] = t;
      sel = -1;
      moves += 1;
      paint();
    }

    function disarm() {
      if (!timer) return;
      clearInterval(timer);
      timer = 0;
    }

    function hide() {
      try { if (root.__nsgAiStack) root.__nsgAiStack.shut('kire'); } catch (e0) { /* 束が 無くても しまえる */ }
      win.hidden = true;
      disarm();
      try { giveBack(); } catch (e) { /* 戻れなくても 札は しまえる */ }
      giveBack = function () {};
    }

    function guard() {
      try {
        if (win.hidden) { disarm(); return; }
        if (busy(doc)) hide();
      } catch (e) { hide(); }
    }

    function arm() {
      disarm();
      if (typeof setInterval !== 'function') return;
      timer = setInterval(guard, 400);
      if (timer && typeof timer.unref === 'function') timer.unref();
    }

    function open() {
      if (busy(doc)) return false;
      if (isSolved(order)) {
        order = shuffle(KINDS[kind]);
        sel = -1;
        moves = 0;
        praised = false;
      }
      win.hidden = false;
      paint();
      arm();
      giveBack = takeFocus(closeBtn);
      try { if (root.__nsgAiStack) root.__nsgAiStack.open('kire', hide, 2200); } catch (e0) { /* 束が 無くても 開く */ }
      try { root.__nsgPlay && root.__nsgPlay('kire'); } catch (eP) {}
      return true;
    }

    hintBtn.addEventListener('click', function () {
      if (isSolved(order)) return;
      hintAt = hintMove(order);
      paint();
    });
    openBtn.addEventListener('click', function () { open(); });
    closeBtn.addEventListener('click', function () { hide(); });
    var logPanel = byId(doc, 'panel-log');
    if (logPanel && typeof MutationObserver === 'function') {
      new MutationObserver(function () { if (logPanel.hidden) hide(); }).observe(logPanel, { attributes: true, attributeFilter: ['hidden'] });
    }
    if (doc.body && typeof MutationObserver === 'function') {
      new MutationObserver(function () { if (has(doc.body, 'pxw')) hide(); }).observe(doc.body, { attributes: true, attributeFilter: ['class'] });
    }
    if (doc.addEventListener) {
      doc.addEventListener('keydown', function (e) {
        if (!win.hidden && e && (e.key === 'Escape' || e.key === 'Esc')) hide();
      });
    }
    again.addEventListener('click', function () {
      kind = (kind + 1) % KINDS.length;
      order = shuffle(KINDS[kind]);
      sel = -1;
      moves = 0;
      praised = false;
      paint();
    });

    return {
      open: open,
      hide: hide,
      guard: guard,
      state: function () { return { order: order.slice(), sel: sel, solved: isSolved(order) }; }
    };
  }

  function browserStorage() {
    try { return root.localStorage; } catch (e) { return null; }
  }

  function boot() {
    if (typeof document === 'undefined') return;
    const go = function () {
      try { attach(document, browserStorage()); } catch (e) { /* きろくが 無くても ゲームは つづく */ }
    };
    try {
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go);
      else go();
    } catch (e) { /* 読みこみの 途中でも 止めない */ }
  }

  const api = {
    KEY: KEY,
    SRC: SRC,
    N: N,
    CSS: CSS,
    shuffle: shuffle,
    isSolved: isSolved,
    hintMove: hintMove,
    recordPlay: recordPlay,
    KINDS: KINDS,
    readSolved: readSolved,
    writeSolved: writeSolved,
    busy: busy,
    attach: attach
  };
  root.NISHIO_KIREHASHI = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  boot();
})(typeof window !== 'undefined' ? window : globalThis);
