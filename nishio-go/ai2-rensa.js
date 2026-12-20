// れんさ さんぽリレー（第2弾 #13）。日付で 変わる 3つの 小さな お題を、1つ 終えると 次が ひらく。
// 完全オフライン。保存は nsg_ai2_rensa だけ。ポイントも 順位も つけない。
// クイズの 事実：実相寺 https://tabi-mag.jp/ai0369  岩瀬文庫 https://www.museum.or.jp/museum/11501
// 黄金堤 https://tabi-mag.jp/ai0360/  大提灯 https://tabi-mag.jp/mikawaissiki-chochin/
// 西尾城と旧近衛邸 https://aichinow.pref.aichi.jp/spots/detail/213/
(function () {
  'use strict';
  var KEY = 'nsg_ai2_rensa';
  var DIRS = ['北', '東', '南', '西'];
  var QUIZ = [
    { q: '実相寺を 建てたと 伝わる 人は？', choices: ['吉良満氏', '徳川家康'], ok: 0, src: '出典：旅する愛知' },
    { q: '岩瀬文庫を 始めた 人は？', choices: ['岩瀬弥助', '吉良義央'], ok: 0, src: '出典：インターネットミュージアム' },
    { q: '黄金堤を 築いたと 伝わる 人は？', choices: ['吉良上野介', '豊臣秀吉'], ok: 0, src: '出典：旅する愛知' },
    { q: '一色の 大提灯で、大きい 組は？', choices: ['間浜組', '西浜組'], ok: 0, src: '出典：旅する愛知' },
    { q: '西尾城の 鬼門の やぐらは？', choices: ['丑寅櫓', '辰巳櫓'], ok: 0, src: '出典：Aichi Now' },
    { q: '旧近衛邸で 一服できるのは？', choices: ['抹茶', 'コーヒー'], ok: 0, src: '出典：Aichi Now' }
  ];
  var PHRASES = ['おはよう', 'いっしょに いこう', 'きょうも げんき'];

  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function jstDay(d) {
    var t = new Date(d.getTime() + 9 * 60 * 60 * 1000);
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return t.getUTCFullYear() + '-' + p(t.getUTCMonth() + 1) + '-' + p(t.getUTCDate());
  }
  function today() {
    try {
      if (window.__ai2RensaDay && /^\d{4}-\d{2}-\d{2}$/.test(String(window.__ai2RensaDay))) return String(window.__ai2RensaDay);
    } catch (e) { /* テスト用の 日づけが 読めなくても 今日を 使う */ }
    return jstDay(new Date());
  }
  function plan(day) {
    return {
      day: day,
      dir: DIRS[hash(day) % DIRS.length],
      quiz: QUIZ[hash(day + ':q') % QUIZ.length]
    };
  }

  var mem = null;
  function copy(o) {
    try { return JSON.parse(JSON.stringify(o)); } catch (e) { return { v: 1, days: {}, totalChains: 0 }; }
  }
  function clean(o) {
    var days = {};
    var raw = o && o.days && typeof o.days === 'object' && !Array.isArray(o.days) ? o.days : {};
    Object.keys(raw).forEach(function (k) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) return;
      var n = raw[k];
      if (n === 0 || n === 1 || n === 2 || n === 3) days[k] = n;
    });
    var keys = Object.keys(days).sort();
    while (keys.length > 40) delete days[keys.shift()];
    var total = o && typeof o.totalChains === 'number' && isFinite(o.totalChains) ? Math.floor(o.totalChains) : 0;
    if (total < 0) total = 0;
    if (total > 100000) total = 100000;
    return { v: 1, days: days, totalChains: total };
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
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function css() {
    if (document.getElementById('ai2-rensa-style')) return;
    var s = document.createElement('style');
    s.id = 'ai2-rensa-style';
    s.textContent = [
      '.ai2-dock{display:flex;flex-direction:column;gap:8px;margin:8px 0;max-width:100%;min-width:0}',
      '#ai2-dock .ai2-card,.ai2-modal .ai2-card{box-sizing:border-box;max-width:100%;padding:10px 12px;border-radius:14px;background:#fff8ee;border:1px solid #e6d3b0}',
      '.ai2-title{margin:0 0 4px;font-size:18px;line-height:1.4;color:#3d2a12}',
      '#ai2-dock .ai2-lead,.ai2-modal .ai2-lead,#ai2-dock .ai2-note,.ai2-modal .ai2-note{margin:0 0 8px;font-size:15px;line-height:1.5;color:#3d2a12;overflow-wrap:anywhere}',
      '.ai2-open,.ai2-close,.ai2-choice{box-sizing:border-box;min-height:44px;max-width:100%;padding:8px 12px;border-radius:12px;border:1px solid #d7b57a;background:#fff;color:#3d2a12;font-size:16px;line-height:1.3;overflow-wrap:anywhere;touch-action:manipulation}',
      '.ai2-open,.ai2-close{width:100%}',
      '#ai2-dock .ai2-row,.ai2-modal .ai2-row{display:flex;flex-wrap:wrap;gap:8px;max-width:100%}',
      '#ai2-dock .ai2-row>*,.ai2-modal .ai2-row>*{flex:1 1 120px;min-width:0;max-width:100%}',
      '.ai2-modal{position:fixed;inset:0;z-index:2800;box-sizing:border-box;padding:8px;background:rgba(61,42,18,.35);display:flex;align-items:flex-end;justify-content:center}',
      '.ai2-modal[hidden]{display:none !important}',
      '.ai2-sheet{box-sizing:border-box;width:100%;max-width:420px;max-height:calc(100vh - 16px);max-height:calc(100svh - 16px);display:flex;flex-direction:column;background:#fffaf3;border-radius:16px;overflow:hidden}',
      '.ai2-body{box-sizing:border-box;padding:12px;overflow:auto;min-height:0;-webkit-overflow-scrolling:touch}',
      '.ai2-foot{box-sizing:border-box;padding:8px 12px 12px;flex:none}',
      '.ai2-brand{margin:8px 0 0;font-size:12px;line-height:1.4;color:#7a6244}',
      '.ai2-stamp{margin:8px 0;padding:10px 12px;border-radius:12px;background:#e7f2e4;color:#24512f;font-size:18px;line-height:1.4}',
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
  var reveal = null;
  var modal, body, closeBtn, built = false;

  function advance(to) {
    var day = today();
    var prev = state.days[day] || 0;
    if (to <= prev) return;
    if (to === 3 && prev < 3) state.totalChains += 1;
    state.days[day] = to;
    var keys = Object.keys(state.days).sort();
    while (keys.length > 40) delete state.days[keys.shift()];
    write(state);
  }
  function showPhrase(p) {
    body.appendChild(el('p', { class: 'ai2-note' }, '3. お米つぶに ひとこと'));
    var row = el('div', { class: 'ai2-row' });
    PHRASES.forEach(function (text) {
      var b = el('button', { type: 'button', class: 'ai2-choice ai2-rensa-phrase' }, text);
      b.addEventListener('click', function () { reveal = null; advance(3); draw(); });
      row.appendChild(b);
    });
    body.appendChild(row);
    void p;
  }
  function draw() {
    clear(body);
    body.appendChild(el('h3', { id: 'ai2-rensa-title', class: 'ai2-title' }, '🔗 れんさ さんぽリレー'));
    var day = today();
    var step = state.days[day] || 0;
    var p = plan(day);
    if (step <= 0) {
      body.appendChild(el('p', { class: 'ai2-note' }, '1. きょうの ラッキー方角は ' + p.dir));
      var go = el('button', { type: 'button', id: 'ai2-rensa-go', class: 'ai2-open' }, 'この ほうを ひらく');
      go.addEventListener('click', function () { advance(1); draw(); });
      body.appendChild(go);
    } else if (step === 1) {
      body.appendChild(el('p', { class: 'ai2-note' }, '2. ' + p.quiz.q));
      var row = el('div', { class: 'ai2-row' });
      p.quiz.choices.forEach(function (c) {
        var b = el('button', { type: 'button', class: 'ai2-choice ai2-rensa-choice' }, c);
        b.addEventListener('click', function () {
          reveal = { a: p.quiz.choices[p.quiz.ok], src: p.quiz.src };
          advance(2);
          draw();
        });
        row.appendChild(b);
      });
      body.appendChild(row);
    } else if (step === 2 && reveal) {
      body.appendChild(el('p', { id: 'ai2-rensa-answer', class: 'ai2-note' }, 'こたえは ' + reveal.a));
      body.appendChild(el('p', { class: 'ai2-lead' }, reveal.src));
      var next = el('button', { type: 'button', id: 'ai2-rensa-next', class: 'ai2-open' }, 'つぎへ');
      next.addEventListener('click', function () { reveal = null; draw(); });
      body.appendChild(next);
    } else if (step === 2) {
      showPhrase(p);
    } else {
      body.appendChild(el('p', { id: 'ai2-rensa-stamp', class: 'ai2-stamp' }, 'きょうの 3れんさ達成'));
      body.appendChild(el('p', { class: 'ai2-lead' }, 'つないだ 日 ' + state.totalChains));
    }
    body.appendChild(el('p', { class: 'ai2-brand' }, '近藤米穀店らいすぴあ制作・非公式'));
  }
  function open() {
    if (!modal) return;
    state = read();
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
    if (built || document.getElementById('ai2-rensa-card')) return;
    var host = dock();
    if (!host) return;
    css();
    built = true;
    var card = el('div', { id: 'ai2-rensa-card', class: 'ai2-card' });
    card.appendChild(el('p', { class: 'ai2-title' }, '🔗 れんさ さんぽリレー'));
    card.appendChild(el('p', { class: 'ai2-lead' }, 'きょうの 3つを つなぐ'));
    var openBtn = el('button', { type: 'button', id: 'ai2-rensa-open', class: 'ai2-open' }, 'ひらく');
    openBtn.addEventListener('click', open);
    card.appendChild(openBtn);
    host.appendChild(card);
    modal = el('div', {
      id: 'ai2-rensa-modal', class: 'ai2-modal', role: 'dialog', 'aria-modal': 'true',
      'aria-labelledby': 'ai2-rensa-title', hidden: true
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

  window.nsgAi2Rensa = { key: KEY, open: open, close: close, plan: plan, today: today };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
