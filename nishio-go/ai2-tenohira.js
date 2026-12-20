// てのひら ミニ図鑑（第2弾 #12）。通信なしで 名所の 短い メモと ひとことシールを 手元に 残す。
// nsg_state は 読んだ だけ。保存は nsg_ai2_tenohira の stickers だけ。
// メモは 同梱の 名所案内を 短く 言い換えた 自作の 文。写真は 使わない。
// 出典：Aichi Now「西尾城と旧近衛邸」https://aichinow.pref.aichi.jp/spots/detail/213/
// 岩瀬文庫 https://www.museum.or.jp/museum/11501  実相寺 https://tabi-mag.jp/ai0369  黄金堤 https://tabi-mag.jp/ai0360/
(function () {
  'use strict';
  var KEY = 'nsg_ai2_tenohira';
  var STICKS = [
    { id: 'mata', name: 'また行きたい' },
    { id: 'nonbiri', name: 'のんびりできた' },
    { id: 'ocha', name: 'お茶が似合う' },
    { id: 'kome', name: 'お米日和' }
  ];
  var stickOk = {};
  STICKS.forEach(function (s) { stickOk[s.id] = s.name; });
  var NODES = [
    { id: 'nishio-castle', short: '西尾城', note: 'お城の 跡の 公園。鬼門の すみに 丑寅櫓が ある。', src: 'Aichi Now' },
    { id: 'konoe-tei', short: '近衛邸', note: '二の丸の 跡に うつした 屋敷。抹茶で 一服できる。', src: 'Aichi Now' },
    { id: 'iwase-bunko', short: '岩瀬文庫', note: '古い 本を、だれでも 読めるように した 文庫。', src: 'インターネットミュージアム' },
    { id: 'jissoji', short: '実相寺', note: '吉良満氏が 建てたと 伝わる 寺。抹茶の 話が 残る。', src: '旅する愛知' },
    { id: 'inariyama-chaen', short: '稲荷山茶園', note: '高台から 茶畑を 見わたす 公園。', src: '同梱の 名所メモ' },
    { id: 'kojuin', short: '紅樹院', note: '茶の 種を 取り寄せたと 伝わる、茶祖の 寺。', src: '同梱の 名所メモ' },
    { id: 'kogane-zutsumi', short: '黄金堤', note: '吉良上野介が 築いたと 伝わる 堤。まわりの 田を 守った。', src: '旅する愛知' },
    { id: 'atsuike-hachiman', short: '熱池八幡', note: '五穀豊穣を 願う てんてこ祭の 神社。', src: '同梱の 名所メモ' },
    { id: 'koromozaki', short: '衣崎海岸', note: '三河湾の 干潟が ひろがる 海岸。', src: '同梱の 名所メモ' },
    { id: 'hirabara-taki', short: '平原の滝', note: '大きい 滝と 小さい 滝が ならぶ。', src: '同梱の 名所メモ' }
  ];
  var byId = {};
  NODES.forEach(function (n) { byId[n.id] = n; });

  var mem = null;
  function copy(o) {
    try { return JSON.parse(JSON.stringify(o)); } catch (e) { return { v: 1, stickers: {} }; }
  }
  function clean(o) {
    var stickers = {};
    var raw = o && o.stickers && typeof o.stickers === 'object' && !Array.isArray(o.stickers) ? o.stickers : {};
    Object.keys(raw).forEach(function (id) {
      if (byId[id] && stickOk[raw[id]]) stickers[id] = raw[id];
    });
    return { v: 1, stickers: stickers };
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
    var safe = { v: 1, stickers: obj.stickers };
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
    if (document.getElementById('ai2-tenohira-style')) return;
    var s = document.createElement('style');
    s.id = 'ai2-tenohira-style';
    s.textContent = [
      '.ai2-dock{display:flex;flex-direction:column;gap:8px;margin:8px 0;max-width:100%;min-width:0}',
      '#ai2-dock .ai2-card,.ai2-modal .ai2-card,#ai2-dock .ai2-mini,.ai2-modal .ai2-mini{box-sizing:border-box;max-width:100%;padding:10px 12px;border-radius:14px;background:#fff8ee;border:1px solid #e6d3b0}',
      '.ai2-mini{margin:0 0 8px;padding:8px;background:#fff}',
      '.ai2-title{margin:0 0 4px;font-size:18px;line-height:1.4;color:#3d2a12}',
      '#ai2-dock .ai2-lead,.ai2-modal .ai2-lead,#ai2-dock .ai2-note,.ai2-modal .ai2-note{margin:0 0 8px;font-size:15px;line-height:1.5;color:#3d2a12;overflow-wrap:anywhere}',
      '.ai2-open,.ai2-close,.ai2-chip{box-sizing:border-box;min-height:44px;max-width:100%;padding:8px 12px;border-radius:12px;border:1px solid #d7b57a;background:#fff;color:#3d2a12;font-size:16px;line-height:1.3;overflow-wrap:anywhere;touch-action:manipulation}',
      '.ai2-open,.ai2-close{width:100%}',
      '#ai2-dock .ai2-row,.ai2-modal .ai2-row{display:flex;flex-wrap:wrap;gap:8px;max-width:100%}',
      '#ai2-dock .ai2-row>*,.ai2-modal .ai2-row>*{flex:1 1 120px;min-width:0;max-width:100%}',
      '.ai2-q{box-sizing:border-box;width:100%;min-height:44px;margin:0 0 8px;padding:8px 10px;border-radius:12px;border:1px solid #d7b57a;font-size:16px;background:#fff;color:#3d2a12}',
      '.ai2-modal{position:fixed;inset:0;z-index:2800;box-sizing:border-box;padding:8px;background:rgba(61,42,18,.35);display:flex;align-items:flex-end;justify-content:center}',
      '.ai2-modal[hidden]{display:none !important}',
      '.ai2-sheet{box-sizing:border-box;width:100%;max-width:420px;max-height:calc(100vh - 16px);max-height:calc(100svh - 16px);display:flex;flex-direction:column;background:#fffaf3;border-radius:16px;overflow:hidden}',
      '.ai2-body{box-sizing:border-box;padding:12px;overflow:auto;min-height:0;-webkit-overflow-scrolling:touch}',
      '.ai2-foot{box-sizing:border-box;padding:8px 12px 12px;flex:none}',
      '.ai2-brand{margin:8px 0 0;font-size:12px;line-height:1.4;color:#7a6244}',
      '.ai2-on{background:#e7f2e4;border-color:#2f5d3a}',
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
  var query = '';
  var filter = 'all';
  var modal, body, list, closeBtn, built = false;

  function persist() { write(state); }
  function passes(n) {
    var q = query.trim();
    if (q && (n.short + n.note).indexOf(q) < 0) return false;
    if (filter !== 'all' && state.stickers[n.id] !== filter) return false;
    return true;
  }
  function markFilters() {
    var chips = body.querySelectorAll('[data-filter]');
    for (var i = 0; i < chips.length; i++) {
      var on = chips[i].getAttribute('data-filter') === filter;
      chips[i].className = 'ai2-chip' + (on ? ' ai2-on' : '');
    }
  }
  function renderList() {
    if (!list) return;
    clear(list);
    var seen = visitSet();
    var items = NODES.filter(passes);
    items.sort(function (a, b) {
      var av = seen[a.id] ? 0 : 1, bv = seen[b.id] ? 0 : 1;
      if (av !== bv) return av - bv;
      return a.short < b.short ? -1 : a.short > b.short ? 1 : 0;
    });
    if (!items.length) {
      list.appendChild(el('p', { class: 'ai2-note' }, 'みつからない'));
      return;
    }
    items.forEach(function (n) {
      var box = el('div', { class: 'ai2-mini', 'data-spot': n.id });
      box.appendChild(el('p', { class: 'ai2-title' }, n.short + (seen[n.id] ? ' ・行った' : '')));
      box.appendChild(el('p', { class: 'ai2-lead' }, n.note));
      box.appendChild(el('p', { class: 'ai2-lead' }, '出典：' + n.src));
      var row = el('div', { class: 'ai2-row' });
      STICKS.forEach(function (s) {
        var on = state.stickers[n.id] === s.id;
        var b = el('button', {
          type: 'button',
          class: 'ai2-chip' + (on ? ' ai2-on' : ''),
          'data-sticker': s.id
        }, s.name);
        b.addEventListener('click', function () {
          if (state.stickers[n.id] === s.id) delete state.stickers[n.id];
          else state.stickers[n.id] = s.id;
          persist();
          renderList();
        });
        row.appendChild(b);
      });
      box.appendChild(row);
      list.appendChild(box);
    });
  }
  function build() {
    clear(body);
    body.appendChild(el('h3', { id: 'ai2-tenohira-title', class: 'ai2-title' }, '📒 てのひら ミニ図鑑'));
    body.appendChild(el('p', { class: 'ai2-lead' }, 'きろくが なくても 読める。シールは この 端末だけ'));
    var q = el('input', { id: 'ai2-tenohira-q', class: 'ai2-q', type: 'search', 'aria-label': 'さがす', autocomplete: 'off' });
    q.addEventListener('input', function () {
      query = String(q.value || '').slice(0, 40);
      if (q.value !== query) q.value = query;
      renderList();
    });
    body.appendChild(q);
    var filters = el('div', { id: 'ai2-tenohira-filter', class: 'ai2-row' });
    [{ id: 'all', name: 'すべて' }].concat(STICKS).forEach(function (s) {
      var b = el('button', { type: 'button', class: 'ai2-chip', 'data-filter': s.id }, s.name);
      b.addEventListener('click', function () { filter = s.id; markFilters(); renderList(); });
      filters.appendChild(b);
    });
    body.appendChild(filters);
    list = el('div', { id: 'ai2-tenohira-list' });
    body.appendChild(list);
    body.appendChild(el('p', { class: 'ai2-brand' }, '近藤米穀店らいすぴあ制作・非公式'));
    markFilters();
    renderList();
  }
  function open() {
    if (!modal) return;
    query = '';
    filter = 'all';
    state = read();
    if (window.NSG_AI2_SHELL) window.NSG_AI2_SHELL.claim(modal);
    modal.hidden = false;
    build();
    try { closeBtn.focus(); } catch (e) { /* noop */ }
  }
  function close() {
    if (!modal || modal.hidden) return;
    if (window.NSG_AI2_SHELL) window.NSG_AI2_SHELL.release(modal);
    else modal.hidden = true;
  }

  function mount() {
    if (built || document.getElementById('ai2-tenohira-card')) return;
    var host = dock();
    if (!host) return;
    css();
    built = true;
    var card = el('div', { id: 'ai2-tenohira-card', class: 'ai2-card' });
    card.appendChild(el('p', { class: 'ai2-title' }, '📒 てのひら ミニ図鑑'));
    card.appendChild(el('p', { class: 'ai2-lead' }, 'シールを ペタッと 残す'));
    var openBtn = el('button', { type: 'button', id: 'ai2-tenohira-open', class: 'ai2-open' }, 'ひらく');
    openBtn.addEventListener('click', open);
    card.appendChild(openBtn);
    host.appendChild(card);
    modal = el('div', {
      id: 'ai2-tenohira-modal', class: 'ai2-modal', role: 'dialog', 'aria-modal': 'true',
      'aria-labelledby': 'ai2-tenohira-title', hidden: true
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

  window.nsgAi2Tenohira = { key: KEY, open: open, close: close, sticks: STICKS, nodes: NODES };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
