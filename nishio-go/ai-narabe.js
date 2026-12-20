// ならべかえの「たしかめ算」（2026-12-21）。
// 1段ずつ 確かめる 楽しさを、子どもでも 遊べる 順番あて に する。
// 札は きろく（#panel-log）の 末尾だけ。地図の 上・はじめの 画面・読み込み中には 出さない。
// まちがえても 失う ものは ない。ポイント・行き先・ゴール・ほかの 保存は さわらない。
// 保存は nsg_ai_narabe だけ（{ v:1, days:[日付], solved:数 }）。壊れて いても 止まらない。
// 問題は 日本時間の 日付で 決まる。同じ 日は 同じ 問題。文は ここで 書いた 短い 順番（外部の 文章は 写さない）。
// 近藤米穀店らいすぴあ制作・非公式。
(function (root) {
  'use strict';
  var KEY = 'nsg_ai_narabe';
  var VER = 1;
  var PUZZLES = [
    { id: 'kome', title: 'お米づくりの 順番', items: ['田おこし', '田植え', '稲かり', '新米'] },
    { id: 'kazu', title: '数の 順番', items: ['1', '2', '3', '4'] },
    { id: 'ki', title: '季節の 順番', items: ['春', '夏', '秋', '冬'] },
    { id: 'hi', title: '1日の 順番', items: ['朝', '昼', '夕', '夜'] },
    { id: 'kotoba', title: '数の ことば', items: ['いち', 'に', 'さん'] },
    { id: 'nae', title: 'そだつの 順番', items: ['たね', 'め', 'なえ', 'いね'] },
    { id: 'sanpo', title: 'さんぽの 順番', items: ['あるく', 'まがる', 'つく'] }
  ];

  function copyPuzzle(p) {
    return { id: p.id, title: p.title, items: p.items.slice() };
  }
  function hash(s) {
    var h = 2166136261;
    var t = String(s || '');
    for (var i = 0; i < t.length; i++) {
      h ^= t.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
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
  function puzzleFor(day) {
    var i = hash(String(day || '')) % PUZZLES.length;
    return copyPuzzle(PUZZLES[i]);
  }
  function orderFor(day) {
    var p = puzzleFor(day);
    var items = p.items.slice();
    var rnd = rng(hash(String(day || '') + ':' + p.id));
    for (var i = items.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var tmp = items[i];
      items[i] = items[j];
      items[j] = tmp;
    }
    var same = true;
    for (var k = 0; k < p.items.length; k++) if (items[k] !== p.items[k]) same = false;
    if (same && items.length > 1) items.push(items.shift());
    return items;
  }
  function swap(order, i, j) {
    var a = (order || []).slice();
    if (typeof i !== 'number' || typeof j !== 'number') return a;
    if (i < 0 || j < 0 || i >= a.length || j >= a.length || i === j) return a;
    var t = a[i];
    a[i] = a[j];
    a[j] = t;
    return a;
  }
  function correct(order, items) {
    if (!order || !items || order.length !== items.length) return false;
    for (var i = 0; i < items.length; i++) if (order[i] !== items[i]) return false;
    return true;
  }
  function emptySave() { return { v: VER, days: [], solved: 0 }; }
  function parseSave(raw) {
    var o = null;
    try {
      if (typeof raw === 'string') o = JSON.parse(raw);
      else if (raw && typeof raw === 'object') o = raw;
    } catch (e) { o = null; }
    if (!o || o.v !== VER || !Array.isArray(o.days)) return emptySave();
    var days = [];
    for (var i = 0; i < o.days.length && days.length < 800; i++) {
      if (validDay(o.days[i]) && days.indexOf(o.days[i]) < 0) days.push(o.days[i]);
    }
    var solved = Number(o.solved);
    if (!isFinite(solved) || solved < 0) solved = days.length;
    solved = Math.min(1000000, Math.floor(solved));
    return { v: VER, days: days, solved: solved };
  }
  function markDay(save, day) {
    var base = parseSave(save && typeof save === 'object' ? save : null);
    var days = base.days.slice();
    var solved = base.solved;
    if (validDay(day) && days.indexOf(day) < 0) {
      days.push(day);
      if (days.length > 800) days = days.slice(days.length - 800);
      solved = Math.min(1000000, solved + 1);
    }
    return { v: VER, days: days, solved: solved };
  }
  var RUN = 'nsg_ai_narabe_run';
  function prevDay(day) {
    var p = String(day || '').split('-');
    var dt = new Date(Date.UTC(+p[0], (+p[1] || 1) - 1, +p[2] || 1));
    if (!isFinite(dt.getTime())) return '';
    dt.setUTCDate(dt.getUTCDate() - 1);
    function p2(n) { return (n < 10 ? '0' : '') + n; }
    return dt.getUTCFullYear() + '-' + p2(dt.getUTCMonth() + 1) + '-' + p2(dt.getUTCDate());
  }
  function readRun() {
    try {
      var st = store();
      var o = JSON.parse(st && st.getItem ? (st.getItem(RUN) || 'null') : 'null');
      if (!o || o.v !== 1 || !(o.n > 0)) return 0;
      return Math.min(1000000, o.n | 0);
    } catch (e) { return 0; }
  }
  function bumpRun(day) {
    var st = store();
    var o = { v: 1, n: 0, day: '' };
    try {
      var p = JSON.parse(st && st.getItem ? (st.getItem(RUN) || 'null') : 'null');
      if (p && p.v === 1) o = p;
    } catch (e) { o = { v: 1, n: 0, day: '' }; }
    if (!validDay(day)) return readRun();
    if (o.day === day) return o.n || 1;
    var n = o.day === prevDay(day) ? Math.min(1000000, (o.n | 0) + 1) : 1;
    try { if (st && st.setItem) st.setItem(RUN, JSON.stringify({ v: 1, n: n, day: day })); } catch (e2) { /* 回数は 出せなくても 算は 終わる */ }
    return n;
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
      s.setItem(KEY, JSON.stringify({ v: VER, days: clean.days, solved: clean.solved }));
      return true;
    } catch (e) { return false; }
  }
  function applyTap(state, i) {
    if (!state || state.done) return { state: state, solvedNow: false };
    var n = state.order ? state.order.length : 0;
    if (typeof i !== 'number' || i < 0 || i >= n) return { state: state, solvedNow: false };
    function next(order, pick, done) {
      return { day: state.day, puzzle: state.puzzle, order: order, pick: pick, done: done };
    }
    if (state.pick < 0) return { state: next(state.order.slice(), i, false), solvedNow: false };
    if (state.pick === i) return { state: next(state.order.slice(), -1, false), solvedNow: false };
    var order = swap(state.order, state.pick, i);
    var done = correct(order, state.puzzle.items);
    return { state: next(done ? state.puzzle.items.slice() : order, -1, done), solvedNow: done };
  }

  var api = {
    KEY: KEY,
    puzzles: function () { return PUZZLES.map(copyPuzzle); },
    dayKey: dayKey,
    validDay: validDay,
    puzzleFor: puzzleFor,
    orderFor: orderFor,
    swap: swap,
    correct: correct,
    emptySave: emptySave,
    parseSave: parseSave,
    markDay: markDay,
    readSave: readSave,
    writeSave: writeSave,
    applyTap: applyTap,
    bumpRun: bumpRun,
    readRun: readRun,
    prevDay: prevDay
  };
  root.nsgAiNarabe = api;

  if (typeof document === 'undefined') return;

  var mem = null;
  var card, lead, play, title, tiles, hint, msg, openBtn;
  function fresh(day) {
    var save = readSave();
    var p = puzzleFor(day);
    var done = save.days.indexOf(day) >= 0;
    return { day: day, puzzle: p, order: done ? p.items.slice() : orderFor(day), pick: -1, done: done };
  }
  function ensureToday() {
    var day = dayKey();
    if (mem && mem.day === day) return false;
    mem = fresh(day);
    return true;
  }
  function paint() {
    if (!card || !mem) return;
    card.className = 'card ai-narabe' + (mem.done ? ' is-yay' : '');
    var easy = false;
    try { easy = !!(root.nsgAiKotoba && root.nsgAiKotoba.more && !root.nsgAiKotoba.more()); } catch (e) { easy = false; }
    lead.textContent = mem.done ? 'きょうは たしかめた' : (easy ? 'タップで いれかえ' : 'タップで 入れかえ');
    title.textContent = mem.puzzle.title;
    msg.textContent = mem.done ? 'たしかめた！' : '';
    hint.textContent = (!mem.done && mem.pick >= 0) ? 'もう 1枚' : '';
    var runEl = document.getElementById('aiNarabeRun');
    if (runEl) {
      var runN = readRun();
      runEl.textContent = runN > 0 ? ('つづけて ' + runN) : '';
    }
    while (tiles.firstChild) tiles.removeChild(tiles.firstChild);
    for (var i = 0; i < mem.order.length; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      var placed = mem.order[i] === mem.puzzle.items[i];
      b.className = 'ai-narabe-tile' + (i === mem.pick ? ' is-on' : '') + (placed ? ' is-ok' : '');
      b.setAttribute('data-i', String(i));
      b.setAttribute('aria-pressed', i === mem.pick ? 'true' : 'false');
      b.disabled = !!mem.done;
      b.textContent = mem.order[i];
      tiles.appendChild(b);
    }
  }
  function tap(i) {
    if (ensureToday()) { paint(); return; }
    var r = applyTap(mem, i);
    mem = r.state;
      if (r.solvedNow) {
        writeSave(markDay(readSave(), mem.day));
        bumpRun(mem.day);
        try {
          var noted = root.NISHIO_AI_SANPOCHO && root.NISHIO_AI_SANPOCHO.note && root.NISHIO_AI_SANPOCHO.note('narabe');
          if (noted && root.NISHIO_AI_AIZUCHI && root.NISHIO_AI_AIZUCHI.cheer) root.NISHIO_AI_AIZUCHI.cheer('できた');
        } catch (e) { /* さんぽ帳が 無くても 算は 終わる */ }
      }
    paint();
  }
  function injectStyle() {
    if (document.getElementById('aiNarabeStyle')) return;
    var s = document.createElement('style');
    s.id = 'aiNarabeStyle';
    s.textContent = [
      '#aiNarabe{box-sizing:border-box;max-width:100%;position:static}',
      '#aiNarabe .ai-narabe-head{margin:0 0 4px;font-size:16px}',
      '#aiNarabe .ai-narabe-lead{margin:0 0 8px;font-size:13px}',
      '#aiNarabe .btn,#aiNarabe .ai-narabe-tile{display:block;width:100%;min-height:44px;box-sizing:border-box;touch-action:manipulation;-webkit-tap-highlight-color:transparent}',
      '#aiNarabe .ai-narabe-tiles{display:flex;flex-direction:column;gap:8px;margin:8px 0}',
      '#aiNarabe .ai-narabe-tile{border:2px solid #2f5d3a;border-radius:10px;background:#fff;color:#1f3f27;text-align:left;padding:10px 12px;font-weight:700;font-size:16px;line-height:1.45}',
      '#aiNarabe .ai-narabe-tile.is-on{background:#e7f5ea;border-width:3px}',
      '#aiNarabe .ai-narabe-tile.is-on::before{content:"▶ "}',
      '#aiNarabe .ai-narabe-tile.is-ok{box-shadow:inset 4px 0 0 #2f5d3a}',
      '#aiNarabe .ai-narabe-tile.is-ok::after{content:" ✓"}',
      '#aiNarabe .ai-narabe-tile:disabled{opacity:1}',
      '#aiNarabe .ai-narabe-hint,#aiNarabe .ai-narabe-msg{margin:0 0 8px;font-size:14px;font-weight:700}',
      '#aiNarabePlay{max-height:calc(100vh - 130px);overflow:auto}',
      '#aiNarabeClose{position:sticky;bottom:0;z-index:1}',
      '#aiNarabe .ai-narabe-hint:empty,#aiNarabe .ai-narabe-msg:empty{display:none}',
      '@media (prefers-reduced-motion: reduce){#aiNarabe,#aiNarabe *{animation:none !important;transition:none !important}}'
    ].join('');
    (document.head || document.documentElement).appendChild(s);
  }
  function mount() {
    var panel = document.getElementById('panel-log');
    if (!panel || document.getElementById('aiNarabe')) return;
    injectStyle();
    card = document.createElement('div');
    card.id = 'aiNarabe';
    card.className = 'card ai-narabe';
    card.setAttribute('role', 'group');
    card.setAttribute('aria-label', 'ならべかえ');
    var head = document.createElement('p');
    head.className = 'ai-narabe-head';
    var b = document.createElement('b');
    b.textContent = '🔢 ならべかえ';
    head.appendChild(b);
    lead = document.createElement('p');
    lead.className = 'ai-narabe-lead';
    lead.id = 'aiNarabeLead';
    openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'btn';
    openBtn.id = 'aiNarabeOpen';
    openBtn.textContent = 'ひらく';
    play = document.createElement('div');
    play.id = 'aiNarabePlay';
    play.hidden = true;
    title = document.createElement('p');
    title.className = 'ai-narabe-title';
    tiles = document.createElement('div');
    tiles.className = 'ai-narabe-tiles';
    tiles.id = 'aiNarabeTiles';
    hint = document.createElement('p');
    hint.className = 'ai-narabe-hint';
    hint.id = 'aiNarabeHint';
    var runEl = document.createElement('p');
    runEl.id = 'aiNarabeRun';
    runEl.className = 'ai-narabe-hint';
    msg = document.createElement('p');
    msg.className = 'ai-narabe-msg';
    msg.id = 'aiNarabeMsg';
    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn';
    closeBtn.id = 'aiNarabeClose';
    closeBtn.textContent = 'とじる';
    play.appendChild(title);
    play.appendChild(tiles);
    play.appendChild(hint);
    play.appendChild(runEl);
    play.appendChild(msg);
    play.appendChild(closeBtn);
    card.appendChild(head);
    card.appendChild(lead);
    card.appendChild(openBtn);
    card.appendChild(play);
    panel.appendChild(card);
    function stop(e) { e.preventDefault(); e.stopPropagation(); }
    var backEl = null;
    function hidePlay() {
      try { if (root.__nsgAiStack) root.__nsgAiStack.shut('narabe'); } catch (e0) { /* 束が 無くても しまえる */ }
      play.hidden = true;
      openBtn.hidden = false;
      try { if (backEl && backEl.focus) backEl.focus(); } catch (eF) { /* 戻れなくても しまえる */ }
      backEl = null;
    }
    openBtn.addEventListener('click', function (e) {
      stop(e);
      try { backEl = document.activeElement || openBtn; } catch (eB) { backEl = openBtn; }
      ensureToday();
      play.hidden = false;
      openBtn.hidden = true;
      paint();
      try { if (root.__nsgAiStack) root.__nsgAiStack.open('narabe', hidePlay, 800); } catch (e1) { /* 束が 無くても 開く */ }
      try { root.__nsgPlay && root.__nsgPlay('narabe'); } catch (eP) {}
      try { if (closeBtn.focus) closeBtn.focus(); } catch (eC) { /* フォーカスが 無くても さわれる */ }
    });
    closeBtn.addEventListener('click', function (e) {
      stop(e);
      hidePlay();
    });
    document.addEventListener('keydown', function (e) {
      if (play.hidden || !e || (e.key !== 'Escape' && e.key !== 'Esc')) return;
      if (e.preventDefault) e.preventDefault();
      hidePlay();
    });
    tiles.addEventListener('click', function (e) {
      var node = e.target;
      if (node && node.nodeType !== 1) node = node.parentElement;
      var t = node && node.closest ? node.closest('button') : null;
      if (!t || !tiles.contains(t)) return;
      stop(e);
      var i = Number(t.getAttribute('data-i'));
      if (!isFinite(i)) return;
      tap(i);
    });
    ensureToday();
    paint();
  }
  function boot() {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
    else mount();
  }
  try { boot(); } catch (e) { /* 札が 出せなくても ゲームは 止めない */ }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
