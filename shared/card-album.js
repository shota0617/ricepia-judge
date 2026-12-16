// 市ごとの カードアルバム（cards.html）。その 市の cards.json と photodots.json だけを 読む。
(() => {
  'use strict';
  const root = document.getElementById('cardAlbum');
  if (!root) return;
  const city = root.getAttribute('data-city') || 'nishio';
  const cityName = root.getAttribute('data-name') || '';
  const PAGE = 40;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const key = city === 'nishio' ? 'nsg_gotouchi' : city + '-go:nsg_gotouchi';
  const THEME = { castle: '城', matcha: '抹茶', sea: '海', jinja: '寺社', station: '駅', shop: '店', food: '食', machi: 'まち' };

  function readGot() {
    try {
      const v = JSON.parse(localStorage.getItem(key) || '{}');
      const got = new Set(Array.isArray(v.got) ? v.got.filter(x => typeof x === 'string') : []);
      const when = v.when && typeof v.when === 'object' ? v.when : {};
      return { got, when };
    } catch (e) {
      return { got: new Set(), when: {} };
    }
  }

  let all = [];
  let spots = [];
  let rarity = '';
  let theme = '';
  let shown = PAGE;
  let save = readGot();

  function artOf(c) {
    if (c.artSrc) return c.artSrc;
    if (c.file && !c.xl) return city + '-go/photodots/' + encodeURIComponent(c.file);
    return 'nishio-go/art/card-emblem/' + (c.theme || 'machi') + '.svg';
  }
  function toView(c) {
    return {
      file: c.file,
      id: c.id || c.file,
      name: c.name,
      disp: c.disp || c.name,
      theme: c.theme,
      theme_code: c.theme_code,
      rarity: c.rarity || (c.xl ? 'N' : ''),
      needsArt: !!c.needsArt,
      artSrc: artOf(c),
      story: c.story || c.desc || c.xlStory || '',
      xlStory: c.xlStory || c.story || '',
      data: c.data || c.xlData || { lat: c.lat, lng: c.lng, type: c.category || '', era: c.era || null },
      credit: c.credit || '',
      area: c.area || cityName,
      cityName,
      noLabel: c.xlNo || c.noLabel || '',
      xlNo: c.xlNo || c.noLabel || '',
      place: c.place || '',
      spotId: c.spotId || '',
      gotDay: (typeof save.when[c.file] === 'number' && window.nishioGotouchiCards && window.nishioGotouchiCards.dayText)
        ? window.nishioGotouchiCards.dayText(save.when[c.file]) : '',
    };
  }
  function filtered() {
    return all.filter(c => (!rarity || c.rarity === rarity) && (!theme || c.theme === theme));
  }
  function ownedCount(list) {
    return list.filter(c => save.got.has(c.file)).length;
  }

  function paint() {
    save = readGot();
    const list = filtered();
    const gotN = ownedCount(all);
    const slice = list.slice(0, shown);
    const themes = Object.keys(THEME).map(k => {
      const n = all.filter(c => c.theme === k).length;
      return n ? `<button type="button" data-theme="${k}" aria-pressed="${theme === k ? 'true' : 'false'}">${THEME[k]} ${all.filter(c => c.theme === k && save.got.has(c.file)).length}/${n}</button>` : '';
    }).join('');
    root.innerHTML = `<p class="ca-count">${gotN} / ${all.length}</p>
      <div class="ca-filters">
        <button type="button" data-rarity="" aria-pressed="${rarity ? 'false' : 'true'}">すべて</button>
        <button type="button" data-rarity="SR" aria-pressed="${rarity === 'SR' ? 'true' : 'false'}">★★★</button>
        <button type="button" data-rarity="R" aria-pressed="${rarity === 'R' ? 'true' : 'false'}">★★</button>
        <button type="button" data-rarity="N" aria-pressed="${rarity === 'N' ? 'true' : 'false'}">★</button>
        ${themes}
      </div>
      <div class="ca-links">
        <a href="../${city}-go.html#puzzle">名所パズル</a>
        <button type="button" data-act="puzzle">絵ならべ</button>
        <button type="button" data-act="quiz">絵あてクイズ</button>
        <button type="button" data-act="mech">さんぽの あそび</button>
      </div>
      <div class="ca-extra"></div>
      <div class="ca-grid">${slice.map(c => {
        const has = save.got.has(c.file);
        return `<button type="button" class="ca-cell${has ? '' : ' is-new'}" data-file="${esc(c.file)}">
          <img alt="" loading="lazy" decoding="async" src="${esc(artOf(c))}" style="${has ? '' : 'opacity:.35'}">
          <b>${esc(c.disp || c.name)}</b>
          <small>${esc(c.xlNo || c.noLabel || '')}${c.needsArt ? ' 絵の 準備中' : ''}</small>
        </button>`;
      }).join('')}</div>
      ${shown < list.length ? `<button type="button" data-act="more">もっと 見る（${list.length - shown}）</button>` : ''}`;
    extra();
    if (window.nsgCardXl) {
      window.nsgCardXl.setNeighbors((cur, dir) => {
        const owned = all.filter(c => save.got.has(c.file)).map(toView);
        const i = owned.findIndex(c => c.file === (cur && cur.file));
        if (i < 0) return null;
        return owned[i + dir] || null;
      });
    }
  }

  function extra() {
    const box = root.querySelector('.ca-extra');
    if (!box) return;
    const A = window.nsgCityAlbum;
    const bits = [];
    if (A && spots.length) {
      const got = [...save.got];
      const near = A.nearly(all, got, spots, 3);
      if (near && near.length) {
        bits.push('<div class="ca-near"><b>あと 少し</b>' + near.map(r => {
          const href = r.id ? `../${city}-go.html?goal=${encodeURIComponent(r.id)}` : `../${city}-go.html`;
          return `<a href="${href}">${esc(r.place)} ${r.got}/${r.total}</a>`;
        }).join(' ') + '</div>');
      }
      const done = A.complete(all, got, save.when);
      const parts = done && done.done ? A.certParts(cityName, done, all.length) : [];
      if (parts.length) bits.push(`<div class="ca-cert"><b>${esc(parts[0])}</b><span>${esc(parts[1] || '')}</span><span>${esc(parts[2] || '')}</span><span>${esc(parts[3] || '')}</span></div>`);
      const rec = A.recent(all, got, f => save.when[f], {}, spots, A.jstDay());
      const lines = A.recentParts(rec);
      if (lines.length) bits.push(`<p class="ca-recent">${lines.map(esc).join('<br>')}</p>`);
    }
    if (save.got.size && save.got.size === all.length && all.length) {
      bits.push('<div class="ca-cert"><b>ぜんぶ 集めた 証</b><span>' + esc(cityName) + 'の カード</span><span>' + all.length + '枚</span></div>');
    }
    box.innerHTML = bits.join('');
  }

  function openFile(file) {
    const c = all.find(x => x.file === file);
    if (!c || !window.nsgCardXl) return;
    window.nsgCardXl.open(toView(c), { reason: 'tap' });
  }

  root.addEventListener('click', e => {
    const b = e.target.closest('button,a');
    if (!b || !root.contains(b)) return;
    if (b.dataset.file) { openFile(b.dataset.file); return; }
    if (b.dataset.rarity != null) { rarity = b.dataset.rarity; shown = PAGE; paint(); return; }
    if (b.dataset.theme != null) { theme = theme === b.dataset.theme ? '' : b.dataset.theme; shown = PAGE; paint(); return; }
    if (b.dataset.act === 'more') { shown += PAGE; paint(); return; }
    if (b.dataset.act === 'quiz' && window.nsgCardXl) { window.nsgCardXl.quiz(all.map(toView)); return; }
    if (b.dataset.act === 'puzzle') { startPuzzle(); return; }
    if (b.dataset.act === 'mech' && window.nsgExtras) { window.nsgExtras.open(root); }
  });

  function startPuzzle() {
    const P = window.nsgCardPuzzle;
    if (!P) return;
    const owned = all.filter(c => save.got.has(c.file) && !c.xl && /\.(png|webp|gif|jpe?g)$/i.test(c.file));
    const card = owned[0];
    if (!card) {
      const box = root.querySelector('.ca-extra');
      if (box) box.insertAdjacentHTML('afterbegin', '<p>絵ならべは、写真の カードを 1枚 手に 入れて から。</p>');
      return;
    }
    const panel = document.createElement('div');
    panel.className = 'ca-puzzle';
    root.prepend(panel);
    P.play(panel, city, { file: card.file, name: card.disp || card.name });
  }

  function fromPhoto(it, i) {
    const G = window.nishioGotouchiCards;
    const theme = G && G.themeOf ? G.themeOf(it.name, it.category) : 'machi';
    return {
      file: it.file,
      name: it.name,
      disp: it.name,
      theme,
      rarity: '',
      no: i + 1,
      noLabel: 'No.' + String(i + 1).padStart(3, '0'),
      xl: false,
      place: '',
      category: it.category || '',
      desc: it.caption || it.subject || '',
    };
  }

  function applyPack(photos, pack) {
    const G = window.nishioGotouchiCards;
    let built = Array.isArray(photos) ? photos.map(fromPhoto) : [];
    if (G && G.buildCards) {
      const made = G.buildCards(photos, [], null).filter(c => c && c.file !== '18_230941_103997_dot.png' && !/殉国七士廟前の広場/.test(c.name || ''));
      built = made.map(c => Object.assign({ xl: false, rarity: '' }, c));
    } else {
      built = built.filter(c => c.file !== '18_230941_103997_dot.png' && !/殉国七士廟前の広場/.test(c.name || ''));
    }
    const byFile = new Map(built.map(c => [c.file, c]));
    for (const u of (pack && pack.upgrade) || []) {
      const files = u.files && u.files.length ? u.files : (u.file ? [u.file] : []);
      for (const f of files) {
        const c = byFile.get(f);
        if (!c) continue;
        c.xlData = u.data || null;
        c.xlStory = u.story || null;
        c.rarity = u.rarity || c.rarity;
        c.spotId = u.spot_id || '';
        c.place = c.place || u.name || '';
        if (u.data && typeof u.data.lat === 'number' && c.lat == null) { c.lat = u.data.lat; c.lng = u.data.lng; }
      }
    }
    const seen = new Set(built.map(c => c.file));
    for (const raw of (pack && pack.cards) || []) {
      if (!raw || !raw.id || seen.has(raw.id)) continue;
      if (/殉国七士|衣浦観音|^観音寺$|南吉ウォールペイント[『「]牛|水神社|水分神社|上条弁財天|坂崎城/.test(raw.name || '')) continue;
      seen.add(raw.id);
      const d = raw.data || {};
      built.push({
        file: raw.id,
        id: raw.id,
        name: raw.name,
        disp: raw.name,
        theme: raw.theme || 'machi',
        theme_code: raw.theme_code,
        rarity: raw.rarity,
        needsArt: !!(raw.art && raw.art.needsArt),
        artSrc: raw.art && raw.art.src,
        story: raw.story || '',
        data: d,
        credit: raw.credit || '',
        area: raw.area || cityName,
        xlNo: raw.no,
        noLabel: raw.no,
        xl: true,
        place: raw.source && (raw.source.kind === 'spot' || raw.source.kind === 'station') ? raw.name : '',
        meisho: !!(raw.source && (raw.source.kind === 'spot' || raw.source.kind === 'station')),
        spotId: raw.source && raw.source.kind === 'spot' ? raw.id : '',
        lat: d.lat, lng: d.lng,
        category: raw.category || '',
      });
    }
    all = built;
    paint();
  }

  const grab = u => fetch(u).then(r => (r.ok ? r.json() : null)).catch(() => null);
  Promise.all([
    grab(city + '-go/photodots.json'),
    grab(city + '-go/cards.json'),
    grab(city + '-go/spots.json'),
  ]).then(([photos, pack, spotsJ]) => {
    spots = (spotsJ && spotsJ.spots) || [];
    applyPack(Array.isArray(photos) ? photos : [], pack);
  });

  window.addEventListener('storage', e => { if (e.key === key) paint(); });
})();
