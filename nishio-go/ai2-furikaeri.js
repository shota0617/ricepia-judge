// さんぽ ふりかえり採点（第2弾 #19）。歩いた 記録を 読む だけ で、3つの 軸を やさしく 採点する。
// 近藤米穀店らいすぴあ制作の 非公式ゲーム。外へ 送らない。nsg_state には 書かない。保存は nsg_ai2_furikaeri だけ。
(function () {
  'use strict';
  const KEY = 'nsg_ai2_furikaeri';
  const mem = new Map();

  function jstDay(ms) {
    const t = new Date((ms || Date.now()) + 9 * 3600 * 1000);
    const m = String(t.getUTCMonth() + 1).padStart(2, '0');
    const d = String(t.getUTCDate()).padStart(2, '0');
    return t.getUTCFullYear() + '-' + m + '-' + d;
  }
  function num(n) {
    const x = Number(n);
    if (!Number.isFinite(x) || x < 0) return 0;
    return Math.min(1000000, Math.floor(x));
  }
  function readObj(key) {
    if (key === KEY && mem.has(KEY)) return mem.get(KEY);
    let raw = null;
    try { raw = localStorage.getItem(key); } catch (e) { return null; }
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
  function star3(n) {
    const v = n <= 1 ? 1 : n >= 3 ? 3 : 2;
    return v;
  }
  function gather() {
    const ids = new Set();
    let checkins = 0, streak = 0, walked = 0, n = 0;
    try { n = localStorage.length; } catch (e) { n = 0; }
    for (let i = 0; i < n; i++) {
      let k = null;
      try { k = localStorage.key(i); } catch (e) { continue; }
      if (!k || (k !== 'nsg_state' && k.indexOf('nsg_state_') !== 0)) continue;
      const j = readObj(k);
      if (!j) continue;
      checkins = Math.max(checkins, num(j.checkins));
      walked = Math.max(walked, num(j.walked));
      if (j.streak && typeof j.streak === 'object') streak = Math.max(streak, num(j.streak.days));
      if (j.visits && typeof j.visits === 'object') {
        Object.keys(j.visits).forEach(id => ids.add(id.replace(/^[fn]-/, '')));
      }
    }
    let ai2 = 0;
    const tasuki = readObj('nsg_ai2_tasuki');
    const tejun = readObj('nsg_ai2_tejun');
    const issei = readObj('nsg_ai2_issei');
    const mode = readObj('nsg_ai2_mode');
    if (tasuki) ai2 += num(tasuki.passedCount);
    if (tejun) ai2 += num(tejun.doneCount);
    if (issei) ai2 += num(issei.cleared);
    if (mode && (mode.mode === 'saku' || mode.mode === 'jikkuri')) ai2 += 1;
    try {
      const len = localStorage.length;
      for (let i = 0; i < len; i++) {
        const k = localStorage.key(i);
        if (!k || k.indexOf('nsg_ai2_') !== 0) continue;
        if (k === KEY || k === 'nsg_ai2_tasuki' || k === 'nsg_ai2_tejun' || k === 'nsg_ai2_issei' || k === 'nsg_ai2_mode') continue;
        const o = readObj(k);
        if (o && o.v === 1) ai2 += 1;
      }
    } catch (e) { /* 読めない キーは 数に 入れない */ }
    return { spots: ids.size, checkins: checkins, streak: streak, walked: walked, ai2: ai2 };
  }
  function starsOf(snap) {
    const nonbiri = snap.spots === 0 && snap.checkins === 0 ? 1 : (snap.checkins <= snap.spots + 1 ? 3 : 2);
    const tanken = snap.spots >= 4 ? 3 : snap.spots >= 1 ? 2 : 1;
    const kotsu = (snap.streak + snap.ai2) >= 3 ? 3 : (snap.streak + snap.ai2) >= 1 ? 2 : 1;
    return [star3(nonbiri), star3(tanken), star3(kotsu)];
  }
  function noteOf(snap) {
    return '名所 ' + snap.spots + ' か所、チェックイン ' + snap.checkins + ' 回、ミニ機能 ' + snap.ai2 + ' 回を 見て つけた';
  }
  function marks(n) {
    const v = star3(n);
    return '★★★'.slice(0, v) + '☆☆☆'.slice(0, 3 - v);
  }
  function logRow(row) {
    if (!row || typeof row !== 'object') return null;
    if (!Array.isArray(row.stars) || row.stars.length !== 3) return null;
    const stars = row.stars.map(star3);
    const date = typeof row.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(row.date) ? row.date : jstDay();
    const note = typeof row.note === 'string' ? Array.from(row.note).slice(0, 80).join('') : '';
    return { date: date, stars: stars, note: note };
  }
  function normalize(o) {
    const logs = Array.isArray(o && o.logs) ? o.logs.map(logRow).filter(Boolean).slice(0, 5) : [];
    return { v: 1, logs: logs };
  }
  function load() { return normalize(readObj(KEY)); }
  function save(data) { writeObj(normalize(data)); }
  function score() {
    const snap = gather();
    const stars = starsOf(snap);
    return { snap: snap, stars: stars, note: noteOf(snap) };
  }
  function keep() {
    const now = score();
    const data = load();
    data.logs = [{ date: jstDay(), stars: now.stars.slice(), note: now.note }].concat(data.logs).slice(0, 5);
    save(data);
    render();
    return load();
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
    if (document.getElementById('ai2-furikaeri-css') || document.getElementById('ai2-mode-css')) return;
    const s = document.createElement('style');
    s.id = 'ai2-furikaeri-css';
    s.textContent = scopeHome('.ai2-card{box-sizing:border-box;width:100%;max-width:100%;margin:0 0 10px;padding:12px;border:1px solid #d7e2cc;border-radius:14px;background:#fff}.ai2-card *{box-sizing:border-box}.ai2-btn{min-height:44px;max-width:100%;padding:8px 10px;border-radius:12px;border:1px solid #8aab78;background:#f7fbf3;white-space:normal}.ai2-list{list-style:none;margin:8px 0 0;padding:0}.ai2-list li{padding:6px 0;border-top:1px solid #e3ecd8;overflow-wrap:anywhere}#ai2-home{max-width:100%}');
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
  function render() {
    const card = document.getElementById('ai2-furikaeri');
    if (!card) return;
    while (card.firstChild) card.removeChild(card.firstChild);
    const now = score();
    const data = load();
    const names = ['のんびり', 'たんけん', 'こつこつ'];
    card.appendChild(el('h3', null, 'さんぽ ふりかえり'));
    const live = el('div', { id: 'ai2-furikaeri-live' });
    names.forEach((name, i) => {
      live.appendChild(el('p', { 'data-axis': String(i) }, name + ' ' + marks(now.stars[i])));
    });
    card.appendChild(live);
    card.appendChild(el('p', { class: 'ai2-note', id: 'ai2-furikaeri-note' }, now.note));
    const btn = el('button', { type: 'button', class: 'ai2-btn', id: 'ai2-furikaeri-keep' }, 'この 採点を のこす');
    btn.addEventListener('click', keep);
    const row = el('div', { class: 'ai2-row' });
    row.appendChild(btn);
    card.appendChild(row);
    const ul = el('ul', { class: 'ai2-list', id: 'ai2-furikaeri-logs' });
    if (!data.logs.length) ul.appendChild(el('li', null, 'まだ のこして いないよ。'));
    data.logs.forEach(rowLog => {
      const line = rowLog.date + ' ' + names.map((name, i) => name + marks(rowLog.stars[i])).join(' ');
      const li = el('li', null, line);
      li.appendChild(el('div', { class: 'ai2-note' }, rowLog.note));
      ul.appendChild(li);
    });
    card.appendChild(ul);
  }
  function mount() {
    css();
    const parent = home();
    if (!parent || document.getElementById('ai2-furikaeri')) { render(); return !!document.getElementById('ai2-furikaeri'); }
    const card = el('section', { class: 'ai2-card', id: 'ai2-furikaeri', 'aria-label': 'さんぽ ふりかえり' });
    parent.appendChild(card);
    render();
    return true;
  }
  function boot() {
    if (document.getElementById('panel-log')) mount();
    else document.addEventListener('DOMContentLoaded', mount, { once: true });
  }
  boot();
  window.NSG_AI2_FURIKAERI = { load: load, score: score, keep: keep, mount: mount, KEY: KEY };
})();
