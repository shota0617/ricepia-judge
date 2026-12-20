// おてつだい チーム（2026-12-20）。3つの 係が 案を 1つずつ 出す。どれを 見るか 決めるのは 遊ぶ人。
// 眺める だけ。ポイント・カード・ゴール・行き先・きろくは 変えない。nsg_state は 書きかえない（メモリ上の 記録を 読むだけ。保存もしない）。
// 名所と 地区は、ゲームに すでに ある データ（nishioGo の スポットと 地区）だけ。外の 文章・写真・通信は 使わない。
// 出す 場所は きろく。はじめの 画面・読みこみ中・ほかの 窓が 開いている あいだは 出さない。
(function (root) {
  'use strict';

  var REST = [
    'ひと息 ついて、また ころころ',
    'お茶を 思いうかべて、ゆっくり',
    '空を 見て、また 歩こう',
    '肩の ちからを ぬいて、ひと休み',
    'きょうは ここまで でも いいよ',
    '風に あたって、また いこう',
    '稲の 話を 思いうかべて',
    '足もとを 見て、また いこう',
    'きょうの 風を 感じて',
    'お茶を 一口、想像して ひと休み'
  ];
  var ROLES = [
    { id: 'chikaku', name: 'ちかく係' },
    { id: 'kiroku', name: 'きろく係' },
    { id: 'yasumi', name: 'やすみ係' }
  ];

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  // 日本の 日（見た 目の 安定用。保存は しない）
  function dayKey(date) {
    var d = date instanceof Date ? date : new Date();
    var t = new Date(d.getTime() + 9 * 60 * 60 * 1000);
    return t.getUTCFullYear() + '-' + pad(t.getUTCMonth() + 1) + '-' + pad(t.getUTCDate());
  }

  function hash(s) {
    var n = 0, i;
    s = String(s || '');
    for (i = 0; i < s.length; i++) n = (n * 33 + s.charCodeAt(i)) >>> 0;
    return n;
  }

  function finitePos(p) {
    return !!(p && typeof p.lat === 'number' && typeof p.lng === 'number' && isFinite(p.lat) && isFinite(p.lng));
  }

  function distM(a, b) {
    var R = 6371000, rad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
  }

  function fmtM(m) {
    if (!(m >= 0)) return '';
    return m >= 1000 ? (m / 1000).toFixed(m >= 10000 ? 0 : 1) + 'km' : Math.round(m) + 'm';
  }

  function featured(spots, allowShop) {
    var out = [], i, s;
    for (i = 0; i < (spots ? spots.length : 0); i++) {
      s = spots[i];
      if (!s || !s.featured || !s.name || !finitePos(s)) continue;
      if (!allowShop && s.shop) continue;
      out.push(s);
    }
    return out;
  }

  // ちかく係：店を のぞいた 注目スポットの うち、いまの 場所から 近い 1つ。店しか 無い ときは その 店。
  function nearOf(spots, me) {
    if (!finitePos(me)) return null;
    var list = featured(spots, false);
    if (!list.length) list = featured(spots, true);
    var best = null, bd = Infinity, i, d;
    for (i = 0; i < list.length; i++) {
      d = distM(me, list[i]);
      if (d < bd) { bd = d; best = list[i]; }
    }
    return best ? { name: String(best.name), m: bd, icon: best.icon ? String(best.icon) : '' } : null;
  }

  function chikakuText(spots, me) {
    if (!finitePos(me)) return '場所が 分かると、近い 名所を 出すよ。';
    var near = nearOf(spots, me);
    if (!near) return '名所の データが 届いたら、近い ところを 出すよ。';
    return (near.icon ? near.icon + ' ' : '') + near.name + '。ここから ' + fmtM(near.m) + '。';
  }

  // きろく係：西尾の 地区（near の となりの 市町は のぞく）で、まだ 注目スポットが 残っている ところを 1つ。
  function localAreas(areas) {
    var marked = false, out = [], i, a;
    for (i = 0; i < (areas ? areas.length : 0); i++) if (areas[i] && areas[i].near) marked = true;
    for (i = 0; i < (areas ? areas.length : 0); i++) {
      a = areas[i];
      if (!a || !a.id || !a.name) continue;
      if (marked && a.near) continue;
      out.push(a);
    }
    return out;
  }

  function areaStat(area, spots, visits) {
    var total = 0, done = 0, i, s;
    for (i = 0; i < (spots ? spots.length : 0); i++) {
      s = spots[i];
      if (!s || !s.featured || s.area !== area.id) continue;
      total++;
      if (visits && visits[s.id]) done++;
    }
    return { total: total, done: done };
  }

  function undone(areas, spots, visits, day) {
    var list = localAreas(areas), open = [], fresh = [], i, p, pool;
    for (i = 0; i < list.length; i++) {
      p = areaStat(list[i], spots, visits);
      if (p.total > 0 && p.done < p.total) open.push({ area: list[i], total: p.total, done: p.done, left: p.total - p.done });
    }
    if (!open.length) return null;
    for (i = 0; i < open.length; i++) if (open[i].done === 0) fresh.push(open[i]);
    pool = fresh.length ? fresh : open;
    pool.sort(function (a, b) { return a.area.id < b.area.id ? -1 : a.area.id > b.area.id ? 1 : 0; });
    return pool[hash(day) % pool.length];
  }

  function kirokuText(areas, spots, visits, day) {
    var area = undone(areas, spots, visits, day);
    if (!area) return '地区は ひととおり 見たよ。すきな ところを どうぞ。';
    return (area.area.icon ? String(area.area.icon) + ' ' : '') + String(area.area.name) + '。' +
      (area.area.catch ? String(area.area.catch) + '。' : '') + 'まだ ' + area.left + 'か所。';
  }

  function ideas(ctx) {
    ctx = ctx || {};
    var day = ctx.day || dayKey(new Date());
    var chikaku = '場所が 分かると、近い 名所を 出すよ。';
    var kiroku = '地区は ひととおり 見たよ。すきな ところを どうぞ。';
    var yasumi = REST[hash(day) % REST.length];
    try {
      var K = root.nsgAiKotoba;
      if (K && K.tone) {
        var warm = K.tone('yasumi', hash(day));
        if (warm) yasumi = warm;
      }
    } catch (e) { /* ことばが 無くても 休みの 文は 出す */ }
    try { chikaku = chikakuText(ctx.spots, ctx.me); } catch (e) { /* データが 変でも 案は 出す */ }
    try { kiroku = kirokuText(ctx.areas, ctx.spots, ctx.visits, day); } catch (e) { /* 同上 */ }
    return [
      { id: 'chikaku', name: 'ちかく係', text: chikaku },
      { id: 'kiroku', name: 'きろく係', text: kiroku },
      { id: 'yasumi', name: 'やすみ係', text: yasumi }
    ];
  }

  function liveCtx() {
    var empty = { spots: [], areas: [], visits: {}, me: null };
    try {
      var G = root.nishioGo;
      if (!G) return empty;
      var st = G.state || {};
      return { spots: G.spots || [], areas: G.areas || [], visits: st.visits || {}, me: G.me || null };
    } catch (e) { return empty; }
  }

  function blocked() {
    try {
      if (document.hidden) return 'away';
      var boot = document.getElementById('bootCover');
      if (boot && !boot.classList.contains('off')) return 'boot';
      var intro = document.getElementById('intro');
      if (intro && !intro.hidden) return 'intro';
      if (document.querySelector('[role="dialog"]:not([hidden])')) return 'dialog';
      var log = document.getElementById('panel-log');
      if (!log || log.hidden) return 'panel';
      return '';
    } catch (e) { return 'err'; }
  }

  function cssText() {
    return [
      '#aiOtetsudai.ai-otetsudai{margin:0 0 10px}',
      '#aiOtetsudai .ai-title{margin:0 0 4px;font-size:16px}',
      '#aiOtetsudai .ai-lead{margin:0 0 8px;font-size:13px;line-height:1.4;color:#5d6b60}',
      '#aiOtetsudai .ai-roles{display:flex;flex-wrap:wrap;gap:6px;align-items:stretch}',
      '#aiOtetsudai button.ai-role{flex:1 1 44px;min-width:44px;min-height:44px;height:auto;box-sizing:border-box;white-space:normal;overflow-wrap:break-word;padding:8px 4px;border:2px solid #1f2a22;font-size:16px;line-height:1.4;font-weight:700;touch-action:manipulation;-webkit-tap-highlight-color:transparent}',
      '#aiOtetsudai button.ai-role[aria-pressed="true"]{background:#e3a42b;color:#3a2a00;border-width:3px}',
      '#aiOtetsudai button.ai-role[aria-pressed="true"]::before{content:"▶ "}',
      '#aiOtetsudai button.ai-role:focus-visible{outline:3px solid #ffd54f;outline-offset:2px}',
      '#aiOtetsudai .ai-note{margin:8px 0 0;font-size:15px;line-height:1.5}',
      '#aiOtetsudai .ai-note.on{animation:aiOtetsudaiIn .28s ease}',
      '@keyframes aiOtetsudaiIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}',
      '@media (prefers-reduced-motion:reduce){#aiOtetsudai .ai-note.on{animation:none;transform:none}}'
    ].join('');
  }

  function ensureCss() {
    if (document.getElementById('ai-otetsudai-css')) return;
    var st = document.createElement('style');
    st.id = 'ai-otetsudai-css';
    st.textContent = cssText();
    document.head.appendChild(st);
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function clearRole(card) {
    try { if (root.__nsgAiStack) root.__nsgAiStack.shut('otetsudai'); } catch (e0) { /* 束が 無くても しまえる */ }
    if (!card) return;
    var note = card.querySelector('.ai-note');
    var buttons = card.querySelectorAll('button.ai-role');
    var i;
    if (note) { note.hidden = true; note.textContent = ''; note.classList.remove('on'); }
    for (i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', 'false');
  }

  function showRole(card, id) {
    var list = ideas(liveCtx()), one = null, i, buttons, note;
    for (i = 0; i < list.length; i++) if (list[i].id === id) one = list[i];
    if (!one) return;
    note = card.querySelector('.ai-note');
    buttons = card.querySelectorAll('button.ai-role');
    if (!note) return;
    note.hidden = false;
    note.textContent = one.text;
    note.classList.add('on');
    for (i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', buttons[i].getAttribute('data-role') === id ? 'true' : 'false');
    try {
      var H = root.NISHIO_AI_SANPOCHO && root.NISHIO_AI_SANPOCHO.help && root.NISHIO_AI_SANPOCHO.help(id);
      var badge = card.querySelector('.ai-badges');
      if (badge && H) badge.textContent = 'ちかく ' + (H.chikaku || 0) + '  きろく ' + (H.kiroku || 0) + '  やすみ ' + (H.yasumi || 0);
    } catch (e1) { /* 回数は 無くても 案は 見える */ }
    try {
      var noted = root.NISHIO_AI_SANPOCHO && root.NISHIO_AI_SANPOCHO.note && root.NISHIO_AI_SANPOCHO.note('tetsudai');
      if (noted && root.NISHIO_AI_AIZUCHI && root.NISHIO_AI_AIZUCHI.cheer) root.NISHIO_AI_AIZUCHI.cheer('いいね');
    } catch (e) { /* さんぽ帳が 無くても 係は 見える */ }
    try { if (root.__nsgAiStack) root.__nsgAiStack.open('otetsudai', function () { clearRole(card); }, 40); } catch (e2) { /* 束が 無くても 案は 出る */ }
    try { root.__nsgPlay && root.__nsgPlay('otetsudai'); } catch (eP) {}
  }

  function mount() {
    if (typeof document === 'undefined' || !document.getElementById) return null;
    var have = document.getElementById('aiOtetsudai');
    if (have) return have;
    var log = document.getElementById('panel-log');
    if (!log) return null;
    ensureCss();
    var card = el('section', 'card ai-otetsudai');
    card.id = 'aiOtetsudai';
    card.appendChild(el('h3', 'ai-title', '🤝 おてつだい'));
    card.appendChild(el('p', 'ai-badges', ''));
    var lead = el('p', 'ai-lead', '3つの 係の 案。決めるのは あなた。');
    lead.id = 'aiOteLead';
    card.appendChild(lead);
    var row = el('div', 'ai-roles');
    var note = el('p', 'ai-note');
    note.hidden = true;
    ROLES.forEach(function (role) {
      var b = el('button', 'btn ai-role', role.name);
      b.type = 'button';
      b.setAttribute('data-role', role.id);
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        try { showRole(card, role.id); } catch (e) { /* 案が 出せなくても きろくは そのまま */ }
      });
      row.appendChild(b);
    });
    card.appendChild(row);
    card.appendChild(note);
    var h = log.querySelector('h2');
    if (h && h.nextSibling) log.insertBefore(card, h.nextSibling);
    else log.appendChild(card);
    return card;
  }

  function sync() {
    try {
      var card = mount();
      if (!card) return;
      card.hidden = !!blocked();
    } catch (e) { /* 出し入れに 失敗しても 遊びは 続く */ }
  }

  function watch() {
    if (!window.MutationObserver) { sync(); return; }
    var log = document.getElementById('panel-log');
    var intro = document.getElementById('intro');
    var boot = document.getElementById('bootCover');
    if (log) new MutationObserver(function () { sync(); }).observe(log, { attributes: true, attributeFilter: ['hidden'] });
    if (intro) new MutationObserver(function () { sync(); }).observe(intro, { attributes: true, attributeFilter: ['hidden'] });
    if (boot) new MutationObserver(function () { sync(); }).observe(boot, { attributes: true, attributeFilter: ['class'] });
    var dialogs = document.querySelectorAll('[role="dialog"]');
    for (var i = 0; i < dialogs.length; i++) {
      new MutationObserver(function () { sync(); }).observe(dialogs[i], { attributes: true, attributeFilter: ['hidden'] });
    }
    var clickWait = 0;
    document.addEventListener('click', function () {
      if (clickWait) return;
      clickWait = setTimeout(function () { clickWait = 0; sync(); }, 32);
    }, true);
    document.addEventListener('keydown', function (ev) {
      if (!ev || (ev.key !== 'Escape' && ev.key !== 'Esc')) return;
      var card = document.getElementById('aiOtetsudai');
      if (!card) return;
      var note = card.querySelector('.ai-note');
      if (!note || note.hidden) return;
      var pressed = card.querySelector('button.ai-role[aria-pressed="true"]');
      clearRole(card);
      try { if (pressed && pressed.focus) pressed.focus(); } catch (eF) { /* 戻れなくても しまう */ }
    });
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pagehide', sync);
    window.addEventListener('pageshow', sync);
    sync();
  }

  root.NSG_AI_OTETSUDDAI = {
    ideas: ideas,
    dayKey: dayKey,
    distM: distM,
    fmtM: fmtM,
    blocked: blocked,
    mount: mount,
    sync: sync,
    showRole: showRole
  };

  if (typeof document !== 'undefined' && document.getElementById) {
    var start = function () { try { watch(); } catch (e) { /* 出せなくても 遊びは 続く */ } };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  }
})(typeof window !== 'undefined' ? window : globalThis);
