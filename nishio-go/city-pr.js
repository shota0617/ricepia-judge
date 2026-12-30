// 7市町の 観光PR（pr.json）。読めない・こわれている・id が ちがう ときは 何も しない（遊びは 今まで どおり）。
// 窓・音・トーストは 出さない。pr.json の 値は textContent だけ（innerHTML に 入れない）。
// 下の 案内（#sheet）は しまって 始める（運営者：黒い パネルが 地図の 半分を ふさいで いた）。
// しまっている ときは 次の 行き先（名前・距離・矢印）と ひらく つまみ だけ。
// ほかの 行き先・たんけん・コースは、つまみを 押した とき だけ。
// 旬・名物の 文字の カードは 出さない（店主 2026-12-16「今が旬などの文字のカードは廃止」）。
// もう 一度 つまみを 押すか、地図を タップすると しまう（地図の タップは 止めない。名所・道の 処理が 先に 走る）。
// 保存（localStorage）は 読まない・書かない。特大カード（card-xl.js）も さわらない。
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

  // 方角の 矢印（北が ↑）。西尾の 行き先の 行は もともと 矢印が あるので、まちの 版（行き先の 表）だけ 足す
  const DIR_MARK = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'];
  function dirMark(me, g) {
    const y = Math.sin((g.lng - me.lng) * Math.PI / 180) * Math.cos(g.lat * Math.PI / 180);
    const x = Math.cos(me.lat * Math.PI / 180) * Math.sin(g.lat * Math.PI / 180)
      - Math.sin(me.lat * Math.PI / 180) * Math.cos(g.lat * Math.PI / 180) * Math.cos((g.lng - me.lng) * Math.PI / 180);
    return DIR_MARK[Math.round(((Math.atan2(y, x) * 180 / Math.PI + 360) % 360) / 45) % 8];
  }
  function tankenOnly(text) {
    const t = String(text || '').replace(/\s+/g, '');
    if (!t) return true;
    return /^(?:100歩たんけん|👣)?たんけん\d+\/100$/.test(t);
  }
  // つまみの 字：だれにも 同じ「ほかの 名所を さがす」（店主 2026-12-17「そろえてから 入れる」）。
  // #1683 の A/B（fold_label：「いまの 名物を 見る」／ この 字）は ここで おわり。旬・名物の 文字の カードを 外した（2026-12-16）ので「名物を 見る」は 中身と 合わない。
  // 実験は nishio-go/ab.js から 外した ので、記録の 組（arms）にも のこらない（見せて いない 組を 記録しない）
  const FOLD_LABEL = 'ほかの 名所を さがす';
  function foldSheet() {
    if (!document || typeof document.getElementById !== 'function') return null;
    const sheet = document.getElementById('sheet');
    if (!sheet || typeof sheet.insertBefore !== 'function' || !sheet.classList || document.getElementById('sheetFold')) return null;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'sheetFold';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'sheet');
    // 「ひらく」の かわりに 中身の 楽しさを 言う 字（style.css の #sheetFold[data-label]::after）。ひらいて いる ときは「とじる」
    const openLabel = FOLD_LABEL;
    btn.setAttribute('data-label', openLabel);
    btn.setAttribute('aria-label', openLabel);
    const bar = document.createElement('i');
    bar.setAttribute('aria-hidden', 'true');
    btn.appendChild(bar);
    sheet.insertBefore(btn, sheet.firstChild);
    const guide = document.getElementById('guide');
    const dest = document.getElementById('destination');
    let dir = null;
    if (dest && !guide) {
      dir = document.createElement('span');
      dir.id = 'sheetDir';
      dir.className = 'sheet-dir';
      dir.setAttribute('aria-hidden', 'true');
      let lab = null;
      try { lab = document.querySelector('label[for="destination"]'); } catch (e) { lab = null; }
      if (lab && lab.insertBefore) lab.insertBefore(dir, lab.firstChild);
      else if (dest.parentNode && dest.parentNode.insertBefore) dest.parentNode.insertBefore(dir, dest);
    }
    function setOpen(on) {
      const open = !!on;
      sheet.classList.toggle('sheet-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? '案内を とじる' : openLabel);
    }
    btn.addEventListener('click', () => setOpen(!sheet.classList.contains('sheet-open')));
    if (guide && guide.addEventListener) guide.addEventListener('click', ev => {
      const t = ev && ev.target;
      if (t && t.closest && t.closest('[data-alt]')) return;
      if (!sheet.classList.contains('sheet-open')) setOpen(true);
    });
    // 地図の タップで しまう。capture では 聞かない・止めない（傾きの 許可・名所・道すじの click が 先に 終わる）
    if (document.addEventListener) document.addEventListener('click', ev => {
      if (!sheet.classList.contains('sheet-open')) return;
      const t = ev && ev.target;
      if (!t || typeof t.closest !== 'function') return;
      if (t.closest('#sheet, nav.tabs, header.bar, .panel, [role="dialog"], #pxInfo, #gcXl, #howto, #toast, #pxTilt, .px-zoom, .fab, .fab-col, #locateBtn, #koyomi')) return;
      if (!t.closest('#pxCanvas, #map, .leaflet-container')) return;
      setOpen(false);
    });
    function tick() {
      const st = document.getElementById('status');
      if (st && st.classList) st.classList.toggle('sheet-keep', !!(st.textContent && !tankenOnly(st.textContent)));
      const d = document.getElementById('destination');
      const retry = document.getElementById('spotsRetry');
      const busy = !!(d && d.disabled) || !!(retry && !retry.hidden);
      sheet.classList.toggle('sheet-busy', busy);
      if (!dir) return;
      let pair = null;
      try {
        const G = window.nishioGo;
        const me = G && G.me;
        const g = G && (G.guide || (G.state && G.state.guide));
        if (me && g && [me.lat, me.lng, g.lat, g.lng].every(n => typeof n === 'number' && isFinite(n))) pair = { me, g };
      } catch (e) { pair = null; }
      const mark = pair ? dirMark(pair.me, pair.g) : '';
      if (dir.textContent !== mark) dir.textContent = mark;
    }
    tick();
    const st = document.getElementById('status');
    if (st && typeof MutationObserver === 'function') {
      try { new MutationObserver(tick).observe(st, { childList: true, characterData: true, subtree: true }); } catch (e) { /* 間隔の 見直しで 足りる */ }
    }
    if (typeof setInterval === 'function') setInterval(tick, 500);
    const foldApi = { setOpen, isOpen: () => sheet.classList.contains('sheet-open'), tick, dirMark, tankenOnly };
    try { window.nsgSheetFold = foldApi; } catch (e) { /* テスト以外では ここに 来ない */ }
    return foldApi;
  }

  function start() {
    const id = editionId();
    if (!id || !document || !document.body) return;
    try { foldSheet(); } catch (e) { /* しまれなくても 遊びは つづく */ }
    const colors = ACCENT[id] || ACCENT.nishio;
    try {
      const st = document.createElement('style');
      st.textContent = ':root{--pr-accent:' + colors[0] + ';--pr-line:' + colors[1] + '}'
        + '#prLinks,#prOfficial,#prCourses{border:1px solid var(--pr-accent);border-radius:10px;margin:8px 0;padding:8px 10px}'
        + '#prCourses summary{border-bottom:2px solid var(--pr-line);display:block}'
        + '#prOfficial summary,#prCourses summary{cursor:pointer;font-weight:700}'
        + '#prCourses ul{list-style:none;margin:4px 0 10px;padding:0}#prCourses .pr-go{display:block;width:100%;min-height:44px;margin:4px 0;padding:6px 12px;border:1px solid var(--pr-accent);border-radius:10px;background:#fff;color:#1f2925;font:inherit;text-align:left;cursor:pointer}'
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
        closing(data, been);
        courses(id, data, been, names, have);
        album(data);
      } catch (e) { /* 1つの 欄が だめでも ほかは 残す */ }
    };
    fetch(id + '-go/spots.json').then(r => (r && r.ok ? r.json() : null)).then(j => {
      for (const s of (j && j.spots) || []) if (s && s.id) { names.set(s.id, s.name || s.id); have.add(s.id); if (isFinite(s.lat) && isFinite(s.lng)) places.set(s.id, s); }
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

  // 一覧の 名前を おすと、そこへ 道案内（12/31：おしても 何も おきず、行き先の かえ方が 分からなかった）
  const places = new Map();
  function placeItem(id, label) {
    const G = window.nishioGo, p = places.get(id);
    if (!p || !G || typeof G.setGuide !== 'function') return el('li', label);
    const li = document.createElement('li'), b = el('button', label);
    b.type = 'button';
    b.className = 'pr-go';
    b.setAttribute('aria-label', p.name + 'へ 行く');
    b.addEventListener('click', () => {
      const T = window.NISHIO_TATE && window.NISHIO_TATE_TOWN;
      if (T) {   // 縦の 町は 一本道：行き先は かえず、上（下）へ いくつ先かを こたえる
        const r = window.nishioPixel && window.nishioPixel.roll, at = T.spots['f-' + id] || T.spots[id];
        if (!at || !r || r.y == null || !G.toast) return;
        const up = at[1] < r.y, lo = Math.min(at[1], r.y), hi = Math.max(at[1], r.y);
        const n = T.order.filter(k => { const q = T.spots[k]; return q && q !== at && q[1] > lo && q[1] < hi; }).length + 1;   // なぞときの 答え方と 同じ 数え方
        G.toast('🧭 ' + p.name + '：' + (Math.abs(at[1] - r.y) < 12 ? 'すぐ そこ！' : (up ? '⬆ 上' : '⬇ 下') + 'へ ' + n + 'か所め'));
        return;
      }
      G.setGuide({ kind: 'spot', id: p.id, name: p.name, lat: p.lat, lng: p.lng, why: 'コースの 名所', mine: true, alts: [] });
      const f = document.getElementById('sheetFold');
      if (f && f.getAttribute('aria-expanded') === 'true') f.click();   // 案内を しまって、地図の 道しるべを 見せる
      if (G.toast) G.toast('🧭 ' + p.name + 'へ 行こう');
    });
    li.appendChild(b);
    return li;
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
    const sig = names.size + '|' + list.map(c => c.name + ':' + c.spots.map(s => (been.has(s) ? '1' : '0') + s).join(',')).join('|');
    // names.size：名所の 名前が とどいたら 描きなおす（2026-12-29：とどく 前に 描いた まま 変わらず、「wakuwaku」の ような 内がわの 名前が 出て いた）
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
        const name = names.get(s);
        if (name) ul.appendChild(placeItem(s, (been.has(s) ? '✓ ' : '') + name));   // 名前が まだ 無い ときは 出さない（内がわの 名前を 見せない）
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
