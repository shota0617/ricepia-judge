// いっせいに さがす（第2弾 #20）。方角・テーマ・まだかどうかを 同時に かけて、待たずに しぼる。3択の ミニ探し も 手元だけ。
// 近藤米穀店らいすぴあ制作の 非公式ゲーム。通信は しない。保存は nsg_ai2_issei だけ。
(function () {
  'use strict';
  const KEY = 'nsg_ai2_issei';
  const DIRS = [['n', '北'], ['e', '東'], ['s', '南'], ['w', '西']];
  const THEMES = [['ocha', 'お茶'], ['rekishi', '歴史'], ['mizube', '水辺'], ['kome', 'お米']];
  const CENTER = { lat: 34.86253, lng: 137.05725 };
  const FALLBACK = [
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
  const filter = { dirs: new Set(), themes: new Set(), yet: false };
  let rounds = [];
  let step = -1;
  let run = 0;
  let lastMsg = '';

  function dirOf(s) {
    if (s.dir === 'n' || s.dir === 'e' || s.dir === 's' || s.dir === 'w') return s.dir;
    const ns = s.lat - CENTER.lat;
    const ew = (s.lng - CENTER.lng) * Math.cos(CENTER.lat * Math.PI / 180);
    if (Math.abs(ns) >= Math.abs(ew)) return ns >= 0 ? 'n' : 's';
    return ew >= 0 ? 'e' : 'w';
  }
  function spots() {
    const src = window.NSG_AI2_CATALOG && window.NSG_AI2_CATALOG.length >= 8 ? window.NSG_AI2_CATALOG : FALLBACK;
    return src.map(s => ({ id: s.id, name: s.name, theme: s.theme, area: s.area, fact: s.fact, dir: dirOf(s) }));
  }
  function labelDir(id) { return (DIRS.filter(d => d[0] === id)[0] || ['', ''])[1]; }
  function labelTheme(id) { return (THEMES.filter(d => d[0] === id)[0] || ['', ''])[1]; }
  function num(n) {
    const x = Number(n);
    if (!Number.isFinite(x) || x < 0) return 0;
    return Math.min(1000000, Math.floor(x));
  }
  function readObj() {
    if (mem.has(KEY)) return mem.get(KEY);
    let raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { return null; }
    if (!raw) return null;
    try {
      const j = JSON.parse(raw);
      if (!j || typeof j !== 'object' || Array.isArray(j)) return null;
      return j;
    } catch (e) { return null; }
  }
  function writeObj(obj) {
    try {
      localStorage.setItem(KEY, JSON.stringify(obj));
      mem.delete(KEY);
    } catch (e) { mem.set(KEY, obj); }
  }
  function normalize(o) {
    return { v: 1, cleared: num(o && o.cleared), bestStreak: num(o && o.bestStreak) };
  }
  function load() { return normalize(readObj()); }
  function save(data) { writeObj(normalize(data)); }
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
        if (!j || !j.visits || typeof j.visits !== 'object') continue;
        Object.keys(j.visits).forEach(id => {
          ids.add(id);
          if (id.indexOf('f-') === 0 || id.indexOf('n-') === 0) ids.add(id.slice(2));
        });
      } catch (e) { /* とばす */ }
    }
    return ids;
  }
  function match(s, ids) {
    if (filter.dirs.size && !filter.dirs.has(s.dir)) return false;
    if (filter.themes.size && !filter.themes.has(s.theme)) return false;
    if (filter.yet && (ids.has(s.id) || ids.has('f-' + s.id))) return false;
    return true;
  }
  function visible() {
    const ids = visitedIds();
    return spots().filter(s => match(s, ids));
  }
  function hash(str) {
    let h = 2166136261;
    const s = String(str);
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function makeRound(seed) {
    const all = spots();
    const answer = all[seed % all.length];
    const decoys = all.filter(s => s.id !== answer.id && (s.dir !== answer.dir || s.theme !== answer.theme));
    const picks = [answer];
    let i = 0;
    while (picks.length < 3 && i < decoys.length) {
      const d = decoys[(seed + i * 5) % decoys.length];
      if (!picks.some(p => p.id === d.id)) picks.push(d);
      i++;
    }
    while (picks.length < 3) {
      const extra = all.find(s => !picks.some(p => p.id === s.id));
      if (!extra) break;
      picks.push(extra);
    }
    const choices = picks.slice().sort((a, b) => (hash(a.id) + seed) % 97 - ((hash(b.id) + seed) % 97));
    return {
      hints: [labelDir(answer.dir), labelTheme(answer.theme)].filter(Boolean),
      choices: choices,
      answerId: answer.id
    };
  }
  function jstDay() {
    const t = new Date(Date.now() + 9 * 3600 * 1000);
    return t.getUTCFullYear() + '-' + String(t.getUTCMonth() + 1).padStart(2, '0') + '-' + String(t.getUTCDate()).padStart(2, '0');
  }
  function startQuiz() {
    const base = hash(jstDay() + ':' + load().cleared);
    rounds = [0, 1, 2].map(i => makeRound(base + i * 17));
    step = 0;
    run = 0;
    lastMsg = '';
    render();
  }
  function answer(id) {
    const round = rounds[step];
    if (!round) return null;
    const data = load();
    const ok = id === round.answerId;
    if (ok) {
      data.cleared = num(data.cleared) + 1;
      run += 1;
      if (run > data.bestStreak) data.bestStreak = run;
      lastMsg = 'あたり';
    } else {
      run = 0;
      lastMsg = 'ちがうよ。つぎを 見てみよう';
    }
    save(data);
    step += 1;
    if (step >= rounds.length) {
      lastMsg = lastMsg + ' 3問 おわり';
      step = -1;
      rounds = [];
    }
    render();
    return ok;
  }
  function peek() {
    return rounds[step] ? rounds[step].answerId : '';
  }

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
    if (document.getElementById('ai2-issei-css') || document.getElementById('ai2-mode-css')) return;
    const s = document.createElement('style');
    s.id = 'ai2-issei-css';
    s.textContent = scopeHome('.ai2-card{box-sizing:border-box;width:100%;max-width:100%;margin:0 0 10px;padding:12px;border:1px solid #d7e2cc;border-radius:14px;background:#fff}.ai2-card *{box-sizing:border-box}.ai2-row{display:flex;flex-wrap:wrap;gap:6px;max-width:100%}.ai2-btn{flex:1 1 auto;min-width:0;max-width:100%;min-height:44px;padding:8px 10px;border-radius:12px;border:1px solid #8aab78;background:#f7fbf3;white-space:normal;overflow-wrap:anywhere}.ai2-btn[aria-pressed="true"]{background:#2f5d3a;color:#fff}.ai2-list{list-style:none;margin:8px 0 0;padding:0}.ai2-list li{padding:6px 0;border-top:1px solid #e3ecd8;overflow-wrap:anywhere}#ai2-home{max-width:100%}');
    (document.head || document.documentElement).appendChild(s);
  }
  function home() {
    const panel = document.getElementById('panel-log');
    if (!panel) return null;
    let box = document.getElementById('ai2-home');
    if (!box) {
      box = document.createElement('div');
      box.id = 'ai2-home';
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
  function chip(kind, id, name, on) {
    const b = el('button', { type: 'button', class: 'ai2-btn', 'data-kind': kind, 'data-val': id, 'aria-pressed': on ? 'true' : 'false' }, name);
    b.addEventListener('click', () => {
      if (kind === 'dir') { if (filter.dirs.has(id)) filter.dirs.delete(id); else filter.dirs.add(id); }
      else if (kind === 'theme') { if (filter.themes.has(id)) filter.themes.delete(id); else filter.themes.add(id); }
      else filter.yet = id === 'yet';
      render();
    });
    return b;
  }
  function render() {
    const card = document.getElementById('ai2-issei');
    if (!card) return;
    while (card.firstChild) card.removeChild(card.firstChild);
    const data = load();
    const rows = visible();
    card.appendChild(el('h3', null, 'いっせいに さがす'));
    card.appendChild(el('p', { class: 'ai2-note' }, '条件は 同時に かけられる。'));
    const dirs = el('div', { class: 'ai2-row', id: 'ai2-issei-dirs' });
    DIRS.forEach(d => dirs.appendChild(chip('dir', d[0], d[1], filter.dirs.has(d[0]))));
    card.appendChild(dirs);
    const themes = el('div', { class: 'ai2-row', id: 'ai2-issei-themes' });
    THEMES.forEach(d => themes.appendChild(chip('theme', d[0], d[1], filter.themes.has(d[0]))));
    card.appendChild(themes);
    const state = el('div', { class: 'ai2-row', id: 'ai2-issei-state' });
    state.appendChild(chip('status', 'yet', 'まだ行ってない', filter.yet));
    state.appendChild(chip('status', 'all', 'ぜんぶ', !filter.yet));
    card.appendChild(state);
    card.appendChild(el('p', { class: 'ai2-note', id: 'ai2-issei-count' }, rows.length ? rows.length + ' か所' : 'いまの 条件では ないよ。条件を へらして みてね'));
    const ul = el('ul', { class: 'ai2-list', id: 'ai2-issei-list' });
    rows.forEach(s => {
      const li = el('li', { 'data-id': s.id, 'data-dir': s.dir, 'data-theme': s.theme });
      li.appendChild(el('b', null, s.name));
      li.appendChild(el('div', { class: 'ai2-note' }, labelDir(s.dir) + '・' + labelTheme(s.theme)));
      ul.appendChild(li);
    });
    card.appendChild(ul);
    card.appendChild(el('p', { class: 'ai2-note', id: 'ai2-issei-score' }, 'あてた ' + data.cleared + '・つづいた ' + data.bestStreak));
    const round = step >= 0 ? rounds[step] : null;
    if (!round) {
      const b = el('button', { type: 'button', class: 'ai2-btn', id: 'ai2-issei-start' }, '3問 はじめる');
      b.addEventListener('click', startQuiz);
      const row = el('div', { class: 'ai2-row' });
      row.appendChild(b);
      card.appendChild(row);
    } else {
      card.appendChild(el('p', { id: 'ai2-issei-hint' }, 'ヒント ' + round.hints.join('・')));
      const choices = el('div', { class: 'ai2-row', id: 'ai2-issei-choices' });
      round.choices.forEach(s => {
        const b = el('button', { type: 'button', class: 'ai2-btn', 'data-spot': s.id }, s.name);
        b.addEventListener('click', () => answer(s.id));
        choices.appendChild(b);
      });
      card.appendChild(choices);
    }
    if (lastMsg) card.appendChild(el('p', { class: 'ai2-note', id: 'ai2-issei-msg' }, lastMsg));
  }
  function mount() {
    css();
    const parent = home();
    if (!parent || document.getElementById('ai2-issei')) { render(); return !!document.getElementById('ai2-issei'); }
    const card = el('section', { class: 'ai2-card', id: 'ai2-issei', 'aria-label': 'いっせいに さがす' });
    parent.appendChild(card);
    render();
    return true;
  }
  function boot() {
    if (document.getElementById('panel-log')) mount();
    else document.addEventListener('DOMContentLoaded', mount, { once: true });
  }
  boot();
  window.NSG_AI2_ISSEI = {
    load: load, visible: visible, startQuiz: startQuiz, answer: answer, peek: peek, mount: mount, KEY: KEY,
    get step() { return step; }
  };
})();
