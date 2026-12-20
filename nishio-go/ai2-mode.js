// きりかえ さんぽモード（第2弾 #16）。軽い 提案と、少し 長い 提案を 手元で 切りかえる。
// 近藤米穀店らいすぴあ制作の 非公式ゲーム。通信も センサーも 使わない。nsg_state は 読む だけ。
(function () {
  'use strict';
  const KEY = 'nsg_ai2_mode';
  const CENTER = { lat: 34.86253, lng: 137.05725 };
  const RAW = [
    { id: 'wakuwaku', name: '抹茶ミュージアム 西条園', theme: 'ocha', area: 'nishio', lat: 34.877701, lng: 137.039688, fact: 'お茶の 学びどころ。' },
    { id: 'inariyama-chaen', name: '稲荷山茶園公園', theme: 'ocha', area: 'nishio', lat: 34.88184, lng: 137.041995, fact: '茶畑を 見わたす 高台。' },
    { id: 'kojuin', name: '紅樹院', theme: 'ocha', area: 'nishio', lat: 34.880573, lng: 137.035217, fact: '西尾茶の はじまりの 寺。' },
    { id: 'konoe-tei', name: '旧近衛邸', theme: 'ocha', area: 'nishio', lat: 34.866653, lng: 137.048111, fact: 'お抹茶で ひと息できる 家。' },
    { id: 'nishio-castle', name: '西尾市歴史公園', theme: 'rekishi', area: 'nishio', lat: 34.866111, lng: 137.0475, fact: '城あとを 歩ける 公園。' },
    { id: 'shokoso', name: '尚古荘', theme: 'rekishi', area: 'nishio', lat: 34.865402, lng: 137.049225, fact: '城の 東に ある 庭。' },
    { id: 'kumaku-jinja', name: '久麻久神社', theme: 'rekishi', area: 'nishio', lat: 34.876111, lng: 137.073889, fact: '山の 中腹の 神社。' },
    { id: 'yatsuomote', name: '八ツ面山', theme: 'rekishi', area: 'nishio', lat: 34.877354, lng: 137.074539, fact: 'まちの そばの 山。' },
    { id: 'kezoji', name: '華蔵寺', theme: 'rekishi', area: 'kira', lat: 34.84275, lng: 137.0815, fact: '吉良の 古い 寺。' },
    { id: 'kogane-zutsumi', name: '黄金堤', theme: 'kome', area: 'kira', lat: 34.847647, lng: 137.087141, fact: '田を 守った 堤。' },
    { id: 'terabe-jo', name: '寺部城址', theme: 'rekishi', area: 'hazu', lat: 34.78905, lng: 137.12318, fact: '幡豆の 城あと。' },
    { id: 'yonezu-jinja', name: '米津神社', theme: 'kome', area: 'nishio', lat: 34.894932, lng: 137.057343, fact: '米津の 氏神。' },
    { id: 'atsuike-hachiman', name: '熱池八幡社', theme: 'kome', area: 'nishio', lat: 34.839443, lng: 137.042282, fact: '五穀を 願う まつりのある 神社。' },
    { id: 'koromozaki', name: '衣崎海岸', theme: 'mizube', area: 'isshiki', lat: 34.775954, lng: 137.040153, fact: '干潟が ひろがる 海岸。' },
    { id: 'isshiki-port', name: '一色港', theme: 'mizube', area: 'isshiki', lat: 34.794466, lng: 137.015547, fact: '船の のりば。' },
    { id: 'isshiki-sakana', name: '一色さかな広場', theme: 'mizube', area: 'isshiki', lat: 34.794428, lng: 137.014115, fact: '海の そばの 市場。' }
  ];
  const mem = new Map();

  function dirOf(s) {
    const ns = s.lat - CENTER.lat;
    const ew = (s.lng - CENTER.lng) * Math.cos(CENTER.lat * Math.PI / 180);
    if (Math.abs(ns) >= Math.abs(ew)) return ns >= 0 ? 'n' : 's';
    return ew >= 0 ? 'e' : 'w';
  }
  function meters(s) {
    const R = 6371000;
    const p1 = CENTER.lat * Math.PI / 180, p2 = s.lat * Math.PI / 180;
    const dp = (s.lat - CENTER.lat) * Math.PI / 180, dl = (s.lng - CENTER.lng) * Math.PI / 180;
    const h = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  const SPOTS = RAW.map(s => Object.freeze(Object.assign({}, s, { dir: dirOf(s) })));
  window.NSG_AI2_CATALOG = SPOTS;

  function readRaw(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function readObj(key) {
    if (mem.has(key)) return mem.get(key);
    const raw = readRaw(key);
    if (!raw) return null;
    try {
      const j = JSON.parse(raw);
      if (!j || typeof j !== 'object' || Array.isArray(j)) return null;
      return j;
    } catch (e) { return null; }
  }
  function writeObj(key, obj) {
    try {
      localStorage.setItem(key, JSON.stringify(obj));
      mem.delete(key);
    } catch (e) {
      mem.set(key, obj);
    }
  }
  function visitedIds() {
    const ids = new Set();
    let n = 0;
    try { n = localStorage.length; } catch (e) { return ids; }
    for (let i = 0; i < n; i++) {
      let k = null;
      try { k = localStorage.key(i); } catch (e) { continue; }
      if (!k || (k !== 'nsg_state' && k.indexOf('nsg_state_') !== 0)) continue;
      let raw = null;
      try { raw = localStorage.getItem(k); } catch (e) { continue; }
      if (!raw) continue;
      try {
        const j = JSON.parse(raw);
        const visits = j && j.visits;
        if (!visits || typeof visits !== 'object') continue;
        Object.keys(visits).forEach(id => {
          ids.add(id);
          if (id.indexOf('f-') === 0 || id.indexOf('n-') === 0) ids.add(id.slice(2));
        });
      } catch (e) { /* こわれた 記録は とばす */ }
    }
    return ids;
  }
  function been(s, ids) { return ids.has(s.id) || ids.has('f-' + s.id); }
  function normalize(o) {
    const mode = o && (o.mode === 'saku' || o.mode === 'jikkuri') ? o.mode : 'saku';
    const pruneVisited = !(o && o.pruneVisited === false);
    return { v: 1, mode: mode, pruneVisited: pruneVisited };
  }
  function load() { return normalize(readObj(KEY)); }
  function save(data) { writeObj(KEY, normalize(data)); }
  function suggest() {
    const data = load();
    const ids = visitedIds();
    let list = SPOTS.filter(s => !data.pruneVisited || !been(s, ids));
    let relaxed = false;
    const need = data.mode === 'jikkuri' ? 4 : 2;
    if (list.length < need) { list = SPOTS.slice(); relaxed = true; }
    const byNear = (a, b) => meters(a) - meters(b);
    if (data.mode !== 'jikkuri') {
      return { items: list.slice().sort(byNear).slice(0, 2), relaxed: relaxed, mode: data.mode, pruneVisited: data.pruneVisited };
    }
    const seenArea = new Set(SPOTS.filter(s => been(s, ids)).map(s => s.area));
    const ordered = list.slice().sort((a, b) => (seenArea.has(a.area) ? 1 : 0) - (seenArea.has(b.area) ? 1 : 0) || meters(a) - meters(b));
    const picked = [], used = new Set();
    ordered.forEach(s => { if (picked.length < 4 && !used.has(s.area)) { picked.push(s); used.add(s.area); } });
    ordered.forEach(s => { if (picked.length < 4 && picked.indexOf(s) < 0) picked.push(s); });
    return { items: picked.slice(0, 4), relaxed: relaxed, mode: data.mode, pruneVisited: data.pruneVisited };
  }

  const CSS = '.ai2-card{box-sizing:border-box;width:100%;max-width:100%;min-width:0;margin:0 0 10px;padding:12px;border:1px solid #d7e2cc;border-radius:14px;background:#fff;color:#1f2a22}.ai2-card *{box-sizing:border-box}.ai2-card h3{margin:0 0 6px;font-size:16px;line-height:1.4;color:#2f5d3a}.ai2-card p,.ai2-card li,.ai2-card label,.ai2-note{margin:0;font-size:14px;line-height:1.5;overflow-wrap:anywhere}.ai2-row{display:flex;flex-wrap:wrap;gap:6px;max-width:100%;min-width:0;margin:8px 0}.ai2-btn{flex:1 1 auto;min-width:0;max-width:100%;min-height:44px;padding:8px 10px;border-radius:12px;border:1px solid #8aab78;background:#f7fbf3;color:#1f2a22;font-size:14px;line-height:1.3;white-space:normal;overflow-wrap:anywhere;text-align:center}.ai2-btn[aria-pressed="true"]{background:#2f5d3a;color:#fff;border-color:#2f5d3a}.ai2-list{list-style:none;margin:8px 0 0;padding:0;max-width:100%}.ai2-list li{padding:6px 0;border-top:1px solid #e3ecd8;overflow-wrap:anywhere}.ai2-check{display:flex;align-items:flex-start;gap:8px;min-height:44px;max-width:100%;padding:4px 0}.ai2-check input{width:22px;height:22px;margin-top:2px;flex:none}.ai2-field{display:block;width:100%;max-width:100%;min-width:0;min-height:44px;margin:8px 0;padding:8px 10px;border-radius:12px;border:1px solid #c9d7be;font:inherit;font-size:16px}.ai2-note{margin-top:8px;color:#3d5244}#ai2-home{max-width:100%;min-width:0;margin:0}';

  function scopeHome(css) {
    return String(css).replace(/(^|})([^@{}]+)\{/g, function (_all, brace, sel) {
      const parts = sel.split(',').map(function (s) {
        s = s.trim();
        if (!s || s.charAt(0) === '@' || s.indexOf('#ai2-home') === 0) return s;
        return '#ai2-home ' + s;
      });
      return brace + parts.join(',') + '{';
    });
  }
  function css() {
    if (document.getElementById('ai2-mode-css')) return;
    const s = document.createElement('style');
    s.id = 'ai2-mode-css';
    s.textContent = scopeHome(CSS);
    (document.head || document.documentElement).appendChild(s);
  }
  function home() {
    const panel = document.getElementById('panel-log');
    if (!panel) return null;
    let box = document.getElementById('ai2-home');
    if (!box) {
      box = document.createElement('div');
      box.id = 'ai2-home';
      box.className = 'ai2-home';
      const h2 = panel.querySelector('h2');
      const dock = document.getElementById('ai2-dock');
      if (dock && dock.parentNode === panel) panel.insertBefore(box, dock.nextSibling);
      else if (h2 && h2.nextSibling) panel.insertBefore(box, h2.nextSibling);
      else panel.appendChild(box);
    }
    return box;
  }
  function el(tag, attrs, text) {
    const n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(k => n.setAttribute(k, attrs[k]));
    if (text != null) n.textContent = text;
    return n;
  }
  function render() {
    const card = document.getElementById('ai2-mode');
    if (!card) return;
    while (card.firstChild) card.removeChild(card.firstChild);
    const data = load();
    const pack = suggest();
    card.appendChild(el('h3', null, 'きりかえ さんぽ'));
    card.appendChild(el('p', { class: 'ai2-note' }, data.mode === 'jikkuri' ? '未踏の 地区を 先に、4つ。' : '近い 所を 2つ、短く。'));
    const row = el('div', { class: 'ai2-row' });
    [['saku', 'サクサク'], ['jikkuri', 'じっくり']].forEach(pair => {
      const b = el('button', { type: 'button', class: 'ai2-btn', 'data-mode': pair[0], 'aria-pressed': data.mode === pair[0] ? 'true' : 'false' }, pair[1]);
      b.addEventListener('click', () => { const cur = load(); cur.mode = pair[0]; save(cur); render(); });
      row.appendChild(b);
    });
    card.appendChild(row);
    const lab = el('label', { class: 'ai2-check' });
    const box = el('input', { type: 'checkbox', id: 'ai2-mode-prune' });
    box.checked = !!data.pruneVisited;
    box.addEventListener('change', () => { const cur = load(); cur.pruneVisited = box.checked; save(cur); render(); });
    lab.appendChild(box);
    lab.appendChild(el('span', null, '回った 所を はずす'));
    card.appendChild(lab);
    const ul = el('ul', { class: 'ai2-list', id: 'ai2-mode-list' });
    pack.items.forEach(s => {
      const li = el('li', { 'data-id': s.id, 'data-dir': s.dir, 'data-theme': s.theme });
      li.appendChild(el('b', null, s.name));
      if (data.mode === 'jikkuri') li.appendChild(el('div', { class: 'ai2-note' }, s.fact));
      ul.appendChild(li);
    });
    card.appendChild(ul);
    if (pack.relaxed) card.appendChild(el('p', { class: 'ai2-note' }, 'はずすと 少なく なるので、いったん ぜんぶ 出して いるよ。'));
  }
  function mount() {
    css();
    const parent = home();
    if (!parent || document.getElementById('ai2-mode')) { render(); return !!document.getElementById('ai2-mode'); }
    const card = el('section', { class: 'ai2-card', id: 'ai2-mode', 'aria-label': 'きりかえ さんぽ' });
    parent.appendChild(card);
    render();
    return true;
  }
  function boot() {
    if (document.getElementById('panel-log')) mount();
    else document.addEventListener('DOMContentLoaded', mount, { once: true });
  }
  boot();
  window.NSG_AI2_MODE = { load: load, suggest: suggest, mount: mount, KEY: KEY };
})();
