// たすきリレー さんぽメモ（第2弾 #17）。要点を 1行だけ、次の 自分へ わたす。
// 近藤米穀店らいすぴあ制作の 非公式ゲーム。通信は しない。保存は nsg_ai2_tasuki だけ。
(function () {
  'use strict';
  const KEY = 'nsg_ai2_tasuki';
  const PRESETS = [
    'お茶の においを かぎに',
    '城あとを ゆっくり',
    '水辺で ひと息',
    'まだ 行ってない 方へ',
    'お米の 話を ひとつ',
    '近い 所を ひとめぐり'
  ];
  const mem = new Map();

  function jstDay(ms) {
    const t = new Date((ms || Date.now()) + 9 * 3600 * 1000);
    const m = String(t.getUTCMonth() + 1).padStart(2, '0');
    const d = String(t.getUTCDate()).padStart(2, '0');
    return t.getUTCFullYear() + '-' + m + '-' + d;
  }
  function clip(text) {
    const s = String(text || '').replace(/\s+/g, ' ').trim();
    return Array.from(s).slice(0, 30).join('');
  }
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
    } catch (e) {
      mem.set(KEY, obj);
    }
  }
  function normalize(o) {
    const cur = o && o.current && typeof o.current === 'object' ? o.current : null;
    const text = cur ? clip(cur.text) : '';
    const date = cur && typeof cur.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(cur.date) ? cur.date : '';
    return {
      v: 1,
      current: text ? { text: text, date: date || jstDay() } : null,
      passedCount: num(o && o.passedCount)
    };
  }
  function load() { return normalize(readObj()); }
  function save(data) { writeObj(normalize(data)); }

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
    if (document.getElementById('ai2-tasuki-css') || document.getElementById('ai2-mode-css')) return;
    const s = document.createElement('style');
    s.id = 'ai2-tasuki-css';
    s.textContent = scopeHome('.ai2-card{box-sizing:border-box;width:100%;max-width:100%;margin:0 0 10px;padding:12px;border:1px solid #d7e2cc;border-radius:14px;background:#fff;color:#1f2a22}.ai2-card *{box-sizing:border-box}.ai2-row{display:flex;flex-wrap:wrap;gap:6px;max-width:100%}.ai2-btn{flex:1 1 auto;min-width:0;max-width:100%;min-height:44px;padding:8px 10px;border-radius:12px;border:1px solid #8aab78;background:#f7fbf3;color:#1f2a22;font-size:14px;line-height:1.3;white-space:normal;overflow-wrap:anywhere}.ai2-field{display:block;width:100%;max-width:100%;min-height:44px;font:inherit;font-size:16px}#ai2-home{max-width:100%}');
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
  function put(text) {
    const t = clip(text);
    if (!t) return false;
    const cur = load();
    cur.current = { text: t, date: jstDay() };
    save(cur);
    render();
    return true;
  }
  function receive() {
    const cur = load();
    if (!cur.current) return false;
    cur.current = null;
    cur.passedCount = num(cur.passedCount) + 1;
    save(cur);
    render();
    return true;
  }
  function render() {
    const card = document.getElementById('ai2-tasuki');
    if (!card) return;
    while (card.firstChild) card.removeChild(card.firstChild);
    const data = load();
    card.appendChild(el('h3', null, 'たすきリレー'));
    if (data.current) {
      card.appendChild(el('p', { class: 'ai2-note' }, '前回の 自分からの たすき'));
      card.appendChild(el('p', { id: 'ai2-tasuki-current' }, data.current.text));
      card.appendChild(el('p', { class: 'ai2-note' }, data.current.date));
      const ok = el('button', { type: 'button', class: 'ai2-btn', id: 'ai2-tasuki-receive' }, 'うけとった');
      ok.addEventListener('click', receive);
      const row = el('div', { class: 'ai2-row' });
      row.appendChild(ok);
      card.appendChild(row);
    } else {
      card.appendChild(el('p', { class: 'ai2-note', id: 'ai2-tasuki-current' }, 'つぎの 自分へ、ひとこと だけ。'));
    }
    card.appendChild(el('p', { class: 'ai2-note', id: 'ai2-tasuki-count' }, 'つないだ ' + data.passedCount));
    const presets = el('div', { class: 'ai2-row' });
    PRESETS.forEach(text => {
      const b = el('button', { type: 'button', class: 'ai2-btn', 'data-preset': text }, text);
      b.addEventListener('click', () => put(text));
      presets.appendChild(b);
    });
    card.appendChild(presets);
    const field = el('input', { class: 'ai2-field', id: 'ai2-tasuki-input', type: 'text', maxlength: '30', 'aria-label': 'たすきの ひとこと' });
    field.setAttribute('placeholder', 'じぶんで 30字まで');
    card.appendChild(field);
    const saveBtn = el('button', { type: 'button', class: 'ai2-btn', id: 'ai2-tasuki-save' }, 'この ことばを のこす');
    saveBtn.addEventListener('click', () => {
      if (!put(field.value)) {
        let note = document.getElementById('ai2-tasuki-warn');
        if (!note) {
          note = el('p', { class: 'ai2-note', id: 'ai2-tasuki-warn' }, 'ひとこと を 入れてね');
          card.appendChild(note);
        }
      }
    });
    const row = el('div', { class: 'ai2-row' });
    row.appendChild(saveBtn);
    card.appendChild(row);
  }
  function mount() {
    css();
    const parent = home();
    if (!parent || document.getElementById('ai2-tasuki')) { render(); return !!document.getElementById('ai2-tasuki'); }
    const card = el('section', { class: 'ai2-card', id: 'ai2-tasuki', 'aria-label': 'たすきリレー' });
    parent.appendChild(card);
    render();
    return true;
  }
  function boot() {
    if (document.getElementById('panel-log')) mount();
    else document.addEventListener('DOMContentLoaded', mount, { once: true });
  }
  boot();
  window.NSG_AI2_TASUKI = { load: load, put: put, receive: receive, clip: clip, mount: mount, KEY: KEY, PRESETS: PRESETS.slice() };
})();
