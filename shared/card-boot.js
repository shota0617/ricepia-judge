// ゲームの ページから、特大カードと アルバムの 入口を 足す。
// 西尾の 起動の 読みこみ順と、いまの カードの ファイルは そのまま。
(() => {
  'use strict';
  // 西尾の 版 id は shop / city（フォルダは nishio-go）。まちの 版は id と フォルダが 同じ。
  function bootDir() {
    const ed = window.NSG_EDITION;
    const named = ed && ed.cardDir;
    if (named) return /\/$/.test(named) ? named : named + '/';
    const id = ed && ed.id;
    if (!id || id === 'shop' || id === 'city' || id === 'nishio') return 'nishio-go/';
    return id + '-go/';
  }
  const dir = bootDir();

  function loadChain(list, done) {
    let i = 0;
    const next = () => {
      if (i >= list.length) { if (done) done(); return; }
      const src = list[i++];
      if ([...document.scripts].some(s => (s.getAttribute('src') || '') === src)) { next(); return; }
      const el = document.createElement('script');
      el.src = src;
      el.onload = next;
      el.onerror = next;
      document.body.appendChild(el);
    };
    next();
  }

  function meters(lat1, lng1, lat2, lng2) {
    const p = Math.PI / 180, R = 6371000;
    const x = (lat2 - lat1) * p, y = (lng2 - lng1) * p;
    const h = Math.sin(x / 2) ** 2 + Math.cos(lat1 * p) * Math.cos(lat2 * p) * Math.sin(y / 2) ** 2;
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function skipName(name) {
    const raw = String(name || '');
    const n = raw.replace(/[\s　]/g, '');
    if (n === '観音寺' || n === '衣浦観音') return true;
    if (/水神社|水分神社|上条弁財天|坂崎城|殉国七士/.test(n)) return true;
    return /南吉/.test(n) && /[『「]牛[』」]/.test(raw) && !/大力|つな|牛鍋/.test(n);
  }
  function asCard(raw, no) {
    const G = window.nishioGotouchiCards;
    const d = raw.data || {};
    const kind = raw.source && raw.source.kind;
    const arrive = typeof d.lat === 'number' && typeof d.lng === 'number';
    const name = raw.name || '';
    return {
      file: raw.id, name, disp: G && G.shortName ? G.shortName(name, 14) : name, full: name,
      theme: raw.theme || 'machi', theme_code: raw.theme_code || 'TWN',
      lat: arrive ? d.lat : null, lng: arrive ? d.lng : null, placed: arrive,
      dx: 0, dy: 0, laid: false, tile: null, xl: true, xlArrive: arrive,
      rarity: raw.rarity || 'N', needsArt: !!(raw.art && raw.art.needsArt),
      artSrc: raw.art && raw.art.src, story: raw.story || '', xlStory: raw.story || '',
      data: d, xlData: d, credit: raw.credit || '', area: raw.area || '',
      category: raw.category || '', era: d.era || null,
      xlNo: raw.no, noLabel: raw.no, no,
      meisho: kind === 'spot' || kind === 'station',
      place: kind === 'spot' || kind === 'station' ? name : '',
      spotId: raw.spot_id || (kind === 'spot' ? raw.id : ''),
      photoFace: !!(raw.art && raw.art.kind === 'photo'),
      aerial: false, air: false, major: kind === 'spot' || kind === 'station',
      subject: '', caption: '', license: raw.credit || '', artist: '', source: '',
      desc: raw.story || '', url: '',
    };
  }

  let pack = null;
  let merged = false;
  let needRefresh = false;
  function tryMerge() {
    const G = window.nishioGotouchiCards;
    if (!G || !G.cityCards || !pack || merged) return;
    const list = G.cityCards.list();
    if (!list || !list.length) return;
    // 山を ほぐした あと に 足す。先に 足すと、同じ マスの 既存カードが いっしょに 動いて しまう
    if (!window.nsgCardsOn) return;
    for (let i = list.length - 1; i >= 0; i--) {
      const c = list[i];
      if (c && (c.file === '18_230941_103997_dot.png' || /殉国七士廟前の広場/.test(c.name || ''))) list.splice(i, 1);
    }
    const by = new Map(list.map(c => [c.file, c]));
    for (const u of pack.upgrade || []) {
      const files = u.files && u.files.length ? u.files : (u.file ? [u.file] : []);
      for (const f of files) {
        const c = by.get(f);
        if (!c) continue;
        c.xlData = u.data || null;
        c.xlStory = u.story || null;
        if (u.rarity) c.rarity = u.rarity;
        if (u.spot_id) c.spotId = u.spot_id;
      }
    }
    const seen = new Set(list.map(c => c.file));
    let no = list.reduce((m, c) => Math.max(m, c.no || 0), 0);
    for (const raw of pack.cards || []) {
      if (!raw || !raw.id || seen.has(raw.id) || skipName(raw.name)) continue;
      seen.add(raw.id);
      const card = asCard(raw, ++no);
      // 既存の 点と 同じ マスに 乗る 新しい カードは、少し ずらして 置く。もと の 緯度経度は そのまま（着いた 判定と 保存は 動かさない）
      if (card.photoFace && typeof card.lat === 'number') {
        let near = 0;
        for (const o of list) {
          if (!o || o === card || typeof o.lat !== 'number') continue;
          if (meters(card.lat, card.lng, o.lat, o.lng) <= 8) near++;
        }
        if (near) {
          const ang = near * 2.399963229728653;
          let dx = Math.round(Math.cos(ang) * 2.4 * 10) / 10;
          let dy = Math.round(Math.sin(ang) * 2.4 * 10) / 10;
          if (!dx && !dy) dx = 2.4;
          card.dx = dx;
          card.dy = dy;
          card.laid = true;
          card.sp = true;
          card.wantNudge = { dx, dy };
        }
      }
      list.push(card);
    }
    merged = true;
    if (G._forgetPlaces) G._forgetPlaces();
    needRefresh = true;   // カードを足した あとの 枚数を 画面に 出しなおす
    showCount();
  }

  // 1枚を 大きく 見ている 間は 出しなおさない（読んでいる 所が 上に もどるため）。とじたら 出しなおす
  function showCount() {
    const G = window.nishioGotouchiCards;
    if (!needRefresh || !G || !G.refresh) return;
    const v = G.cityCards && G.cityCards.view && G.cityCards.view();
    if (v && v.file) return;
    needRefresh = false;
    G.refresh();
  }

  function fixNudge() {
    const G = window.nishioGotouchiCards;
    if (!G || !G.cityCards) return;
    for (const c of G.cityCards.list()) {
      if (!c || !c.wantNudge) continue;
      if (!c.dx && !c.dy) { c.dx = c.wantNudge.dx; c.dy = c.wantNudge.dy; }
      c.laid = true;
      c.sp = true;
    }
  }
  function here() {
    const P = window.nishioPixel;
    if (!P || !P.roll || typeof P.toLatLng !== 'function') return null;
    return P.toLatLng(P.roll.x, P.roll.y);
  }
  function arrive() {
    const G = window.nishioGotouchiCards;
    const P = window.nishioPixel;
    const pos = here();
    if (!G || !G.take || !pos || !merged) return;
    const got = new Set(G.cityCards.got());
    const maze = P && P.maze && typeof P.maze.on === 'function' && P.maze.on();
    for (const c of G.cityCards.list()) {
      if (!c || !c.xlArrive || got.has(c.file)) continue;
      if (typeof c.lat !== 'number') continue;
      if (meters(pos.lat, pos.lng, c.lat, c.lng) > 40) continue;
      if (!c.tile && P.toTile) c.tile = P.toTile(c.lat, c.lng);
      if (c.tile) G.take(c.file);
      if (maze) break;
      break;
    }
  }
  // A/B style（nishio-go/ab-style.js）の simple：特大カード（止まって 2.5秒 の 全画面・「大きく 見る」の ボタン）を 出さない。組 が 無い 版・ページ は 今 の まま
  const plain = () => { try { return !!(window.nsgStyle && window.nsgStyle.simple); } catch (e) { return false; } };
  // A/B xl（nishio-go/ab.js。docs/ab-more-1217.md）の off：地図 から 特大 を 開かない（ここ は 取って 止まって 2.5秒。印 の タップ は gotouchi-cards.js）。
  // 「大きく 見る」の ボタン・アルバム は 今 の まま。simple は 上 の plain で もとから 出さない。組 が 無い（ab.js が 無い）・on は 今 の まま
  const xlOff = () => { try { const A = window.nsgAB; return !!(A && typeof A.arm === 'function' && A.arm('xl') === 'off'); } catch (e) { return false; } };
  let known = null;
  function watchGot() {
    const G = window.nishioGotouchiCards;
    const X = window.nsgCardXl;
    if (!G || !G.cityCards || !X) return;
    const got = G.cityCards.got();
    if (!known) { known = new Set(got); return; }
    for (const f of got) {
      if (known.has(f)) continue;
      known.add(f);
      const c = G.cityCards.list().find(x => x.file === f);
      if (xlOff()) continue;   // A/B xl off：ひとりでに 開かない
      if (c && !plain()) X.queue(c);   // A/B style simple：取った カードを 全画面の 特大で 出さない（docs/city-style.md）
    }
  }
  function tapButton() {
    const pop = document.getElementById('gcGet');
    let btn = document.getElementById('gcXlTap');
    const on = pop && pop.classList.contains('on');
    if (!on || plain()) { if (btn) btn.hidden = true; return; }
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'gcXlTap';
      btn.type = 'button';
      btn.textContent = '大きく 見る';
      btn.style.cssText = 'position:fixed;z-index:1450;min-height:44px;padding:8px 12px;border-radius:999px;border:2px solid #2f5e32;background:#f7f1df;color:#1e3a24;font:inherit;font-weight:700';
      btn.addEventListener('click', ev => {
        ev.preventDefault(); ev.stopPropagation();
        const G = window.nishioGotouchiCards;
        const got = G && G.cityCards ? G.cityCards.got() : [];
        const id = got[got.length - 1];
        const c = id && G.cityCards.list().find(x => x.file === id);
        if (c && window.nsgCardXl) window.nsgCardXl.open(c, { reason: 'tap' });
      });
      document.body.appendChild(btn);
    }
    const r = pop.getBoundingClientRect();
    btn.hidden = false;
    btn.style.left = Math.max(8, r.left + r.width / 2 - 52) + 'px';
    btn.style.top = Math.max(8, r.bottom - 48) + 'px';
  }
  function dexLink() {
    const dex = document.getElementById('gcDex');
    if (!dex || dex.querySelector('[data-xl-boot]')) return;
    const header = dex.querySelector('header');
    if (!header) return;
    const row = document.createElement('div');
    row.dataset.xlBoot = '1';
    row.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin:6px 0';
    const a = document.createElement('a');
    a.href = dir + 'cards.html';
    a.textContent = 'カードアルバム';
    a.className = 'gd-btn';
    row.appendChild(a);
    const quiz = document.createElement('button');
    quiz.type = 'button'; quiz.className = 'gd-btn'; quiz.textContent = '絵あて';
    quiz.addEventListener('click', () => {
      const G = window.nishioGotouchiCards;
      if (window.nsgCardXl && G && G.cityCards) window.nsgCardXl.quiz(G.cityCards.list());
    });
    const play = document.createElement('button');
    play.type = 'button'; play.className = 'gd-btn'; play.textContent = 'あそび';
    play.addEventListener('click', () => { if (window.nsgExtras) window.nsgExtras.open(); });
    row.appendChild(quiz); row.appendChild(play);
    header.appendChild(row);
  }
  function goal() {
    let id = '';
    try {
      const q = new URLSearchParams(location.search).get('goal');
      const h = (location.hash || '').replace(/^#/, '');
      id = q || (h.indexOf('goal=') === 0 ? decodeURIComponent(h.slice(5)) : '');
    } catch (e) { return; }
    if (!id) return;
    const sel = document.getElementById('destination');
    if (!sel) return;
    const A = window.nsgCityAlbum;
    if (A && typeof A.pick === 'function' && A.pick(sel, id)) return;
    const o = Array.from(sel.options || []).find(x => x && x.value === id);
    if (o && !o.disabled) { sel.value = id; sel.dispatchEvent(new Event('change', { bubbles: true })); }
  }

  loadChain([
    'nishio-go/card-xl.js',
    'nishio-go/kakomi.js',
    'nishio-go/extras-mech.js',
    'nishio-go/photoquiz.js',
  ], () => {
    const ask = window['fetch'];
    if (typeof ask !== 'function') return;
    ask(dir + 'cards.json').then(r => (r.ok ? r.json() : null)).catch(() => null).then(j => { pack = j; tryMerge(); });
  });
  setInterval(() => { try { tryMerge(); showCount(); fixNudge(); arrive(); watchGot(); tapButton(); dexLink(); goal(); } catch (e) { /* 足せなくても 歩きは そのまま */ } }, 500);
})();
