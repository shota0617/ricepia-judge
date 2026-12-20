// てじゅん ナビ（第2弾 #18）。やりたい ことから、3つの 手順を すぐ チェックする。確認の 窓は 出さない。
// 近藤米穀店らいすぴあ制作の 非公式ゲーム。Siri や 通信は 使わない。保存は nsg_ai2_tejun だけ。
(function () {
  'use strict';
  const KEY = 'nsg_ai2_tejun';
  const GOALS = [
    { id: 'hajime', name: 'はじめての 名所', steps: ['きろくを ひらく', 'まだの 名所を 1つ えらぶ', '地図で 場所を 見る'] },
    { id: 'ocha', name: 'お茶と 歴史', steps: ['お茶か 歴史の 場所を きめる', '近い 方から ひとつ', 'ついたら ひと息'] },
    { id: 'mini', name: 'ミニゲームで ひと休み', steps: ['ころころを はじめる', 'ゴールを 1つ めざす', '地図へ もどる'] },
    { id: 'furi', name: 'きろくを 見る', steps: ['きろくの 下を 見る', '行った 所を 思い出す', 'つぎに 行きたい 所を きめる'] }
  ];
  const mem = new Map();

  function num(n) {
    const x = Number(n);
    if (!Number.isFinite(x) || x < 0) return 0;
    return Math.min(1000000, Math.floor(x));
  }
  function flags(a) {
    const src = Array.isArray(a) ? a : [];
    return [0, 1, 2].map(i => src[i] === true);
  }
  function goalOf(id) { return GOALS.some(g => g.id === id) ? id : 'hajime'; }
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
    return { v: 1, goalId: goalOf(o && o.goalId), checked: flags(o && o.checked), doneCount: num(o && o.doneCount) };
  }
  function load() { return normalize(readObj()); }
  function save(data) { writeObj(normalize(data)); }
  function goalById(id) { return GOALS.filter(g => g.id === id)[0] || GOALS[0]; }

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
    if (document.getElementById('ai2-tejun-css') || document.getElementById('ai2-mode-css')) return;
    const s = document.createElement('style');
    s.id = 'ai2-tejun-css';
    s.textContent = scopeHome('.ai2-card{box-sizing:border-box;width:100%;max-width:100%;margin:0 0 10px;padding:12px;border:1px solid #d7e2cc;border-radius:14px;background:#fff}.ai2-card *{box-sizing:border-box}.ai2-row{display:flex;flex-wrap:wrap;gap:6px}.ai2-btn{min-height:44px;max-width:100%;padding:8px 10px;border-radius:12px;border:1px solid #8aab78;background:#f7fbf3;white-space:normal;overflow-wrap:anywhere}.ai2-check{display:flex;gap:8px;min-height:44px;max-width:100%}#ai2-home{max-width:100%}');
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
  function setGoal(id) {
    const cur = load();
    if (cur.goalId === id) return;
    cur.goalId = goalOf(id);
    cur.checked = [false, false, false];
    save(cur);
    render();
  }
  function toggle(i, on) {
    const cur = load();
    const before = cur.checked.every(Boolean);
    cur.checked[i] = !!on;
    if (cur.checked.every(Boolean) && !before) cur.doneCount = num(cur.doneCount) + 1;
    save(cur);
    render();
  }
  function render() {
    const card = document.getElementById('ai2-tejun');
    if (!card) return;
    while (card.firstChild) card.removeChild(card.firstChild);
    const data = load();
    const goal = goalById(data.goalId);
    card.appendChild(el('h3', null, 'てじゅん ナビ'));
    card.appendChild(el('p', { class: 'ai2-note' }, 'きょう やりたい ことを 1つ。'));
    const row = el('div', { class: 'ai2-row' });
    GOALS.forEach(g => {
      const b = el('button', { type: 'button', class: 'ai2-btn', 'data-goal': g.id, 'aria-pressed': g.id === data.goalId ? 'true' : 'false' }, g.name);
      b.addEventListener('click', () => setGoal(g.id));
      row.appendChild(b);
    });
    card.appendChild(row);
    const list = el('div', { id: 'ai2-tejun-steps' });
    goal.steps.forEach((step, i) => {
      const lab = el('label', { class: 'ai2-check' });
      const box = el('input', { type: 'checkbox', 'data-step': String(i) });
      box.checked = !!data.checked[i];
      box.addEventListener('change', () => toggle(i, box.checked));
      lab.appendChild(box);
      lab.appendChild(el('span', null, (i + 1) + '. ' + step));
      list.appendChild(lab);
    });
    card.appendChild(list);
    const done = data.checked.every(Boolean);
    card.appendChild(el('p', { class: 'ai2-note', id: 'ai2-tejun-msg' }, done ? '3つ そろった。' : 'チェックは 3つ。'));
    card.appendChild(el('p', { class: 'ai2-note', id: 'ai2-tejun-count' }, 'そろえた ' + data.doneCount));
  }
  function mount() {
    css();
    const parent = home();
    if (!parent || document.getElementById('ai2-tejun')) { render(); return !!document.getElementById('ai2-tejun'); }
    const card = el('section', { class: 'ai2-card', id: 'ai2-tejun', 'aria-label': 'てじゅん ナビ' });
    parent.appendChild(card);
    render();
    return true;
  }
  function boot() {
    if (document.getElementById('panel-log')) mount();
    else document.addEventListener('DOMContentLoaded', mount, { once: true });
  }
  boot();
  window.NSG_AI2_TEJUN = { load: load, setGoal: setGoal, toggle: toggle, mount: mount, KEY: KEY, GOALS: GOALS.map(g => ({ id: g.id, name: g.name, steps: g.steps.slice() })) };
})();
