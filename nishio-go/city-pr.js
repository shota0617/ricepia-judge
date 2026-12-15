// 7市町の 観光PR（pr.json）。読めない・こわれている・id が ちがう ときは 何も しない（遊びは 今まで どおり）。
// 窓・音・トーストは 出さない。pr.json の 値は textContent だけ（innerHTML に 入れない）。
(() => {
  'use strict';
  const CITIES = ['okazaki', 'anjo', 'hekinan', 'gamagori', 'takahama', 'kota'];
  const COURSE = ['nishio', 'gamagori', 'takahama', 'kota'];
  const ACCENT = {
    nishio: ['#5f8f4a', '#5f8f4a'],
    okazaki: ['#7a4b2a', '#7a4b2a'],
    anjo: ['#1f2a5a', '#ffd85a'],
    hekinan: ['#c88a2e', '#c88a2e'],
    gamagori: ['#2a8fb5', '#f08a1c'],
    takahama: ['#4a4f55', '#c0392b'],
    kota: ['#e07b2a', '#6f7fd1'],
  };

  function editionId() {
    try {
      const id = window.NSG_EDITION && window.NSG_EDITION.id;
      if (CITIES.includes(id)) return id;
      if (id === 'nishio' || id === 'shop' || id === 'city') return 'nishio';
    } catch (e) { /* 版が 読めなければ 何も しない */ }
    return '';
  }
  function jstDay(date = new Date()) {
    const s = date.toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' });
    const [y, m, d] = s.split('-').map(Number);
    return { day: s, month: m, y, d };
  }
  function pickSpecialty(list, id, day, month) {
    const pool = (Array.isArray(list) ? list : []).filter(s => s && typeof s.name === 'string' && s.name && (
      !Array.isArray(s.months) || s.months.length === 0 || s.months.indexOf(month) >= 0));
    if (!pool.length) return null;
    let h = 0;
    const key = String(id) + ':' + String(day);
    for (let i = 0; i < key.length; i++) h = (h * 33 + key.charCodeAt(i)) >>> 0;
    return pool[h % pool.length];
  }
  function safeUrl(u) {
    return typeof u === 'string' && /^https:\/\/\S+$/.test(u) ? u : '';
  }
  function visitedIds(id, storage) {
    const ids = new Set();
    try {
      const saved = window.nsgEditionWalk && storage ? window.nsgEditionWalk.load(id, storage) : null;
      const v = saved && saved.visits;
      if (v && typeof v === 'object') {
        for (const k of Object.keys(v)) if (v[k] && Number.isFinite(v[k].t)) ids.add(k);
      }
    } catch (e) { /* 記録が 無くても つづける */ }
    if (id === 'nishio' && storage) {
      try {
        for (const key of ['nsg_state', 'nsg_state_city']) {
          const o = JSON.parse(storage.getItem(key) || 'null');
          const v = o && o.visits;
          if (!v || typeof v !== 'object') continue;
          for (const k of Object.keys(v)) if (v[k]) ids.add(k);
        }
      } catch (e) { /* 西尾の 記録が こわれて いても 数えない だけ */ }
    }
    return ids;
  }
  function el(tag, text) {
    const n = document.createElement(tag);
    if (text != null) n.textContent = text;
    return n;
  }
  function link(label, url) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = label;
    return a;
  }

  const api = { editionId, jstDay, pickSpecialty, safeUrl, visitedIds, ACCENT, COURSE };
  try { window.nsgCityPr = api; } catch (e) { /* テスト以外では ここに 来ない */ }

  function start() {
    const id = editionId();
    if (!id || !document || !document.body) return;
    const colors = ACCENT[id] || ACCENT.nishio;
    try {
      const st = document.createElement('style');
      st.textContent = ':root{--pr-accent:' + colors[0] + ';--pr-line:' + colors[1] + '}'
        + '#prNow,#prLinks,#prOfficial,#prCourses{border:1px solid var(--pr-accent);border-radius:10px;margin:8px 0;padding:8px 10px}'
        + '#prNow,#prCourses summary{border-bottom:2px solid var(--pr-line);display:block}'
        + '#prNow{cursor:pointer}#prOfficial summary,#prCourses summary{cursor:pointer;font-weight:700}'
        + '#prOfficial a,#prLinks a,#prCourses a{display:inline-block;min-height:44px;line-height:44px;margin-right:12px}';
      document.head.appendChild(st);
    } catch (e) { /* 色が 無くても 文は 出す */ }

    fetch(id + '-go/pr.json').then(r => (r && r.ok ? r.json() : null)).then(data => {
      try { apply(id, data); } catch (e) { /* こわれて いても 遊びは つづく */ }
    }).catch(() => { /* 読めない ときは 何も しない */ });
  }

  function apply(id, data) {
    if (!data || data.version !== 1 || data.id !== id) return;
    const storage = window.localStorage;
    footer(data.disclaimer);
    const names = new Map();
    const have = new Set();
    const paint = () => {
      try {
        const been = visitedIds(id, storage);
        nowLine(data, id, been);
        closing(data, been);
        courses(id, data, been, names, have);
        album(data);
      } catch (e) { /* 1つの 欄が だめでも ほかは 残す */ }
    };
    fetch(id + '-go/spots.json').then(r => (r && r.ok ? r.json() : null)).then(j => {
      for (const s of (j && j.spots) || []) if (s && s.id) { names.set(s.id, s.name || s.id); have.add(s.id); }
    }).catch(() => {}).then(paint);
    paint();
    setInterval(paint, 2000);
  }

  function footer(text) {
    if (typeof text !== 'string' || !text) return;
    const box = document.querySelector('footer.anjo-credit, footer.okazaki-credit, footer.hekinan-credit, p.credit');
    if (!box || box.textContent.indexOf(text) >= 0) return;
    box.appendChild(document.createElement('br'));
    box.appendChild(document.createTextNode(text));
  }

  function nowLine(data, id, been) {
    const day = jstDay();
    const spec = pickSpecialty(data.specialties, id, day.day, day.month);
    let p = document.getElementById('prNow');
    if (!spec) { if (p) p.remove(); return; }
    const talk = document.getElementById('komeTalk');
    const sheet = document.getElementById('sheet');
    if (!p) {
      p = el('p');
      p.id = 'prNow';
      p.setAttribute('role', 'button');
      p.tabIndex = 0;
      if (talk && talk.parentNode) talk.parentNode.insertBefore(p, talk.nextSibling);
      else if (sheet) sheet.insertBefore(p, sheet.firstChild);
      else return;
      const go = () => {
        try { if (p.dataset.spot) choose(p.dataset.spot); } catch (e) { /* 行き先が 無くても 文は 残る */ }
      };
      p.addEventListener('click', go);
      p.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
    }
    const label = 'いまが 旬／名物：' + spec.name + (spec.text ? '。' + spec.text : '');
    if (p.textContent !== label) p.textContent = label;
    p.dataset.spot = typeof spec.spot === 'string' ? spec.spot : '';
  }

  function choose(spotId) {
    const sel = document.getElementById('destination');
    if (!sel) return;
    const opt = Array.prototype.find.call(sel.options, o => o.value === spotId || o.value === 'f-' + spotId);
    if (!opt) return;
    sel.value = opt.value;
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function closing(data, been) {
    const c = data.closing;
    const url = c && safeUrl(c.url);
    let p = document.getElementById('prLinks');
    if (!c || typeof c.text !== 'string' || !url || been.size < 3) { if (p) p.remove(); return; }
    const sel = document.getElementById('destination');
    const sheet = document.getElementById('sheet');
    if (!p) {
      p = el('p');
      p.id = 'prLinks';
      const host = sel && sel.parentNode ? sel.parentNode : sheet;
      if (!host) return;
      const after = document.getElementById('walkStatus') || sel;
      if (after && after.parentNode === host) host.insertBefore(p, after.nextSibling);
      else host.appendChild(p);
    }
    if (p.dataset.url === url && p.dataset.n === String(been.size)) return;
    p.dataset.url = url;
    p.dataset.n = String(been.size);
    p.textContent = '';
    p.appendChild(document.createTextNode(c.text + ' '));
    p.appendChild(link(typeof c.label === 'string' && c.label ? c.label : '観光協会の サイト', url));
  }

  function courses(id, data, been, names, have) {
    if (COURSE.indexOf(id) < 0) return;
    const list = (Array.isArray(data.courses) ? data.courses : []).filter(c => c && typeof c.name === 'string' && Array.isArray(c.spots) && c.spots.length >= 2);
    let box = document.getElementById('prCourses');
    const sel = document.getElementById('destination');
    const sheet = document.getElementById('sheet');
    if (!list.length) { if (box) box.remove(); return; }
    if (!box) {
      box = document.createElement('details');
      box.id = 'prCourses';
      const sum = el('summary', 'コースを めぐろう');
      box.appendChild(sum);
      const host = sel && sel.parentNode ? sel.parentNode : sheet;
      if (!host) return;
      const after = document.getElementById('prLinks') || document.getElementById('walkStatus') || sel;
      if (after && after.parentNode === host) host.insertBefore(box, after.nextSibling);
      else host.appendChild(box);
    }
    const sig = list.map(c => c.name + ':' + c.spots.map(s => (been.has(s) ? '1' : '0') + s).join(',')).join('|');
    if (box.dataset.sig === sig) return;
    box.dataset.sig = sig;
    const old = box.querySelector('div');
    if (old) old.remove();
    const wrap = document.createElement('div');
    let medals = 0;
    for (const c of list) {
      const spots = c.spots.filter(s => typeof s === 'string');
      const known = have.size ? spots.filter(s => have.has(s)) : spots;
      const done = known.length > 0 && known.every(s => been.has(s));
      if (done) medals++;
      const h = el('p', (done ? '🎖 ' : '') + c.name);
      wrap.appendChild(h);
      if (typeof c.intro === 'string' && c.intro) wrap.appendChild(el('p', c.intro));
      const ul = document.createElement('ul');
      for (const s of spots) {
        const name = names.get(s) || s;
        ul.appendChild(el('li', (been.has(s) ? '✓ ' : '') + name));
      }
      wrap.appendChild(ul);
    }
    if (id === 'nishio' && medals === list.length && list.length >= 6) wrap.appendChild(el('p', '西尾めぐり 完走'));
    box.appendChild(wrap);
  }

  function album(data) {
    const off = data.official;
    if (!off || !Array.isArray(off.links)) return;
    const dex = document.getElementById('gcDex');
    const host = dex && (dex.querySelector('.gd') || dex);
    if (!host) return;
    let box = document.getElementById('prOfficial');
    if (box && box.parentNode !== host) box.remove();
    if (document.getElementById('prOfficial')) return;
    box = document.createElement('details');
    box.id = 'prOfficial';
    box.appendChild(el('summary', 'おでかけの ご案内（観光協会）'));
    if (typeof off.note === 'string' && off.note) box.appendChild(el('p', off.note));
    const ul = document.createElement('ul');
    for (const item of off.links) {
      const url = item && safeUrl(item.url);
      if (!url || typeof item.label !== 'string') continue;
      const li = document.createElement('li');
      li.appendChild(link(item.label, url));
      ul.appendChild(li);
    }
    box.appendChild(ul);
    host.appendChild(box);
  }

  try { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start(); }
  catch (e) { /* 始まらなくても 遊びは 今まで どおり */ }
})();
