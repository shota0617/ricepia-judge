// 特大カード（7つの さんぽGO で 共通）。
// お米の 白・稲わらの 金・田んぼの 緑。上は 絵、下の 帯に 名前。
// 全画面はひとりで開かない。アルバムで選んだカード・ユーザー操作のクイズに限る。
(() => {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const stars = r => (r === 'SR' ? '★★★' : r === 'R' ? '★★☆' : '★☆☆');
  const themeName = { castle: '城', matcha: '抹茶', sea: '海', jinja: '寺社', station: '駅', shop: '店', food: '食', machi: 'まち' };

  const css = `
#gcXl{position:fixed;inset:0;z-index:3600;display:none;align-items:center;justify-content:center;background:rgba(36,48,28,.45);padding:8px;box-sizing:border-box}
#gcXl.on{display:flex}
#gcXl .xl-sheet{position:relative;width:min(560px,100%);max-height:100%;display:flex;flex-direction:column;background:#f7f1df;color:#243024;border-radius:22px;box-shadow:0 10px 28px rgba(36,48,28,.28);overflow:auto}
#gcXl .xl-sheet::before{content:"";position:absolute;inset:8px;border-radius:16px;pointer-events:none;background:
  radial-gradient(circle at 12% 8%, rgba(196,161,90,.35) 0 7px, transparent 8px),
  radial-gradient(circle at 88% 12%, rgba(63,122,58,.28) 0 9px, transparent 10px);
  z-index:0}
#gcXl .xl-art{position:relative;z-index:1;flex:1 1 auto;height:auto;min-height:46vh;background:
  repeating-linear-gradient(180deg,#e7f0dc 0 10px,#d5e6c8 10px 14px);
  display:flex;align-items:center;justify-content:center;overflow:hidden}
#gcXl .xl-art img{width:100%;height:100%;object-fit:contain;image-rendering:pixelated}
#gcXl .xl-art img.xl-photo{image-rendering:auto}
#gcXl .xl-art .xl-wait{font-weight:700;color:#2f5e32;background:#f7f1df;padding:8px 12px;border-radius:999px}
#gcXl .xl-band{position:relative;z-index:1;background:#f7f1df;padding:12px 16px 16px;display:flex;flex-direction:column;gap:4px}
#gcXl .xl-band h2{margin:0;font-size:1.35rem;line-height:1.25;color:#1e3a24}
#gcXl .xl-meta,#gcXl .xl-foot{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline;font-size:.92rem}
#gcXl .xl-chip{background:#e7f0dc;color:#2f5e32;border-radius:999px;padding:2px 8px;font-weight:700}
#gcXl .xl-stars{color:#8a6239;letter-spacing:.08em}
#gcXl .xl-no{margin-left:auto;color:#6a5428;font-variant-numeric:tabular-nums}
#gcXl .xl-unofficial{font-size:.78rem;color:#6a5428}
#gcXl .xl-back{position:relative;z-index:1;padding:16px;display:flex;flex-direction:column;gap:8px}
#gcXl .xl-back h2{margin:0;font-size:1.15rem}
#gcXl .xl-row{display:flex;gap:8px;background:#fffdf8;border-radius:10px;padding:6px 8px;min-width:0}
#gcXl .xl-row b{flex:none;width:6.2em;color:#2f5e32}
#gcXl .xl-row span{min-width:0;overflow-wrap:anywhere}
#gcXl .xl-row a{color:#2f5e32}
#gcXl .xl-story{margin:0;line-height:1.55}
#gcXl .xl-x,#gcXl .xl-nav,#gcXl .xl-flip{position:absolute;z-index:2;width:44px;height:44px;border-radius:50%;border:2px solid #2f5e32;background:#f7f1df;color:#1e3a24;font:inherit;font-weight:800;cursor:pointer}
#gcXl .xl-x{top:8px;right:8px}
#gcXl .xl-nav{top:46%}#gcXl .xl-nav[hidden]{display:none}#gcXl .xl-nav:disabled{opacity:.35;cursor:default}
#gcXl .xl-prev{left:-6px}
#gcXl .xl-next{right:-6px}
#gcXl .xl-flip,#gcXl .xl-choice{position:static;width:auto;min-height:44px;border-radius:999px;padding:8px 14px;margin-top:8px}
#gcGet .gg-open{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);z-index:3;pointer-events:auto;min-height:44px;padding:8px 12px;border-radius:999px;border:2px solid #2f5e32;background:#f7f1df;color:#1e3a24;font:inherit;font-weight:700}
#gcSpot .gc-card,#gcGet .gc-card{background:linear-gradient(180deg,#f4f7ef,#f7f1df 55%,#e7f0dc);color:#243024;outline:1px solid #c4a15a}
#gcSpot .gc-name,#gcGet .gc-name{color:#2f5e32}
#gcSpot .gc-code,#gcGet .gc-code,#gcSpot .gc-num,#gcGet .gc-num{color:#6a5428}
#gcSpot .gc-photo,#gcGet .gc-photo{border-color:#c4a15a}
#gcGet .gg-rib{background:#e7f0dc;color:#2f5e32;border-color:#c4a15a}
@media (max-width:360px){#gcXl{padding:6px}#gcXl .xl-x{top:4px;right:4px}}
@media (prefers-reduced-motion:reduce){#gcXl .xl-art img{image-rendering:auto}}
`;
  function style() {
    if (document.getElementById('gcXlCss')) return;
    const s = document.createElement('style');
    s.id = 'gcXlCss';
    s.textContent = css;
    document.head.appendChild(s);
  }

  let root = null;
  let current = null;
  let showingBack = false;
  let neighborsOf = null;

  function artSrc(c) {
    const a = c && (c.artSrc || (c.art && c.art.src));
    if (a) return a;
    if (c && c.file && /\.(png|webp|gif|jpe?g)$/i.test(c.file)) {
      const id = (window.NSG_EDITION && window.NSG_EDITION.id) || '';
      const dir = (id && id !== 'nishio' && id !== 'shop' && id !== 'city') ? id + '-go/' : 'nishio-go/';
      return dir + 'photodots/' + encodeURIComponent(c.file);
    }
    const theme = (c && c.theme) || 'machi';
    return 'nishio-go/art/card-emblem/' + (themeName[theme] ? theme : 'machi') + '.svg';
  }
  function numOf(c) {
    return (c && (c.xlNo || c.noLabel)) || '';
  }
  function dataOf(c) {
    return (c && (c.xlData || c.data)) || {};
  }
  function storyOf(c) {
    if (!c) return '';
    if (c.xlStory) return c.xlStory;
    if (c.story) return c.story;
    return c.caption || c.desc || '';   // その カードの 絵の 話が 先（前は 名所の 説明 だけで、絵の 話が 出て いなかった）
  }
  // 名所の 説明。絵の 話と 同じ なら 出さない
  function placeOf(c) {
    const d = (c && c.desc) || '';
    return d && d !== storyOf(c) ? d : '';
  }
  function dayOf(c) {
    try {
      const G = window.nishioGotouchiCards;
      const d = G && G.cityCards && G.cityCards.when && G.cityCards.when(c.file);
      if (typeof d === 'number' && G.dayText) return G.dayText(d);
    } catch (e) { /* 記録が 無い */ }
    return c && c.gotDay ? c.gotDay : '';
  }
  // 裏の「種類」に 英語の ままの 物が あった
  const SHURUI = { park: '公園', historic: '史跡', shrine: '神社', temple: 'お寺', worship: '寺社', station: '駅', view: '景色', townhall: '役所', sight: '見どころ', art: '芸術', beach: '海辺', library: '図書館', museum: '資料館' };
  function howOf(c) {
    const name = (c && (c.dai || c.disp || c.name)) || 'この 場所';
    if (/^(食べ物|人物|農作物|乗り物|その他|食・名産|祭り・行事|産業・工芸|まち・豆知識)$/.test((c && c.category) || '')) return '地図で この カードの 所へ 行くと もらえる';   // 「うな丼に 着くと」は 変
    return name + 'に 着くと もらえる';
  }
  function creditOf(c) {
    if (!c) return '';
    if (c.credit) return c.credit;
    if (c.license && c.license !== 'ゲームオリジナル') return c.license;
    return '';
  }
  function textOf(v) {
    return typeof v === 'string' ? v.trim() : '';
  }
  function sourceHtml(c) {
    const d = dataOf(c);
    const name = textOf(d.source_name);
    const url = textOf(d.source_url);
    const fallback = creditOf(c);
    if (!name && !url && !fallback) return '';
    if (/^https?:\/\//.test(url)) {
      return '<a href="' + esc(url) + '" rel="noopener noreferrer">' + esc(name || url) + '</a>';
    }
    return esc(name || fallback);
  }

  function ensure() {
    style();
    if (root) return;
    root = document.createElement('div');
    root.id = 'gcXl';
    root.setAttribute('role', 'dialog');
    root.hidden = true;   // とじて いる 間は hidden。pixel.js の mapCovered は [role="dialog"]:not([hidden]) を 見るので、.on だけ だと とじた あとも 歩きと 手本が 止まった まま に なる
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', '特大カード');
    root.innerHTML = '<article class="xl-sheet"></article><button type="button" class="xl-x" aria-label="とじる">✕</button><button type="button" class="xl-nav xl-prev" aria-label="まえの カード">‹</button><button type="button" class="xl-nav xl-next" aria-label="つぎの カード">›</button>';
    root.addEventListener('click', e => {
      if (e.target === root || e.target.classList.contains('xl-x')) { close(); return; }
      if (e.target.classList.contains('xl-prev')) step(-1);
      else if (e.target.classList.contains('xl-next')) step(1);
      else if (e.target.classList.contains('xl-flip')) { showingBack = !showingBack; paint(); }
    });
    document.addEventListener('keydown', e => {
      if (!root.classList.contains('on')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    });
    document.body.appendChild(root);
  }

  function paint() {
    const c = current;
    if (!c || !root) return;
    const sheet = root.querySelector('.xl-sheet');
    sheet.onclick = null;
    const d = dataOf(c);
    const theme = themeName[c.theme] || 'まち';
    const code = c.themeCode || (c.art && '') || '';
    const codeText = c.theme_code || c.themeCode || ({ castle: 'CST', matcha: 'MAT', sea: 'SEA', jinja: 'JNJ', station: 'STN', shop: 'SHP', food: 'FOD', machi: 'TWN' }[c.theme] || 'TWN');
    const area = c.area && c.cityName && c.area !== c.cityName ? c.cityName + '　' + c.area : (c.cityName || c.area || '');
    const pos = (typeof d.lat === 'number' && typeof d.lng === 'number') ? (d.lat.toFixed(5) + ' , ' + d.lng.toFixed(5)) : '';
    const era = d.era || c.era || '';
    const kind0 = d.type || c.category || '', kind = SHURUI[kind0] || kind0;
    const needs = !!(c.needsArt || (c.art && c.art.needsArt));
    const src = artSrc(c);
    const photo = !!(c.photoFace || (c.artSrc && /\.webp$/i.test(c.artSrc)) || /\.webp$/i.test(src));
    const fallback = 'nishio-go/art/card-emblem/' + (c.theme || 'machi') + '.svg';
    if (!showingBack) {
      sheet.innerHTML = `<div class="xl-art"><img class="${photo ? 'xl-photo' : ''}" alt="" src="${esc(src)}" data-fb="${esc(fallback)}" onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb=''}"></div>
        <div class="xl-band">
          ${needs ? '<div class="xl-wait">専用の 絵 準備中</div>' : ''}
          <h2>${esc(c.dai || c.disp || c.name || '')}</h2>
          <div class="xl-meta"><span>${esc(area)}</span><span class="xl-chip">${esc(theme)} ${esc(codeText)}</span><span class="xl-stars" aria-label="めずらしさ">${stars(c.rarity)}</span><span class="xl-no">${esc(numOf(c))}</span></div>
          <div class="xl-foot"><span class="xl-unofficial">非公式 らいすぴあ</span><button type="button" class="xl-flip">うらを 見る</button></div>
        </div>`;
      const wait = sheet.querySelector('.xl-wait');
      if (wait && needs) sheet.querySelector('.xl-art').appendChild(wait);
    } else {
      const license = textOf(d.photo_license);
      const bits = [
        ['こぼれ話', esc(textOf(d.trivia))],
        ['年・時代', esc(era)],
        ['住所', esc(textOf(d.address))],
        ['行き方', esc(textOf(d.access))],
        ['緯度・経度', esc(pos)],
        ['種類', esc(kind)],
        ['ひとこと', esc(storyOf(c))],
        ['ここは', esc(placeOf(c))],
        ['手に 入れ方', esc(howOf(c))],
        ['手に 入れた 日', esc(dayOf(c))],
        ['出典', sourceHtml(c)],
        ['写真', esc(license)],
      ].filter(([, v]) => v);
      sheet.innerHTML = `<div class="xl-back"><h2>${esc(c.dai || c.disp || c.name || '')}</h2>
        ${bits.map(([k, v]) => `<div class="xl-row"><b>${esc(k)}</b><span>${v}</span></div>`).join('')}
        <button type="button" class="xl-flip">おもてを 見る</button>
        <p class="xl-unofficial">非公式・らいすぴあ制作</p></div>`;
    }
  }

  function neighbor(card, dir) {
    if (!card) return null;
    if (neighborsOf) return neighborsOf(card, dir);
    // アプリ内アルバムにも、取得済みカードの順に前後を用意する。
    const G = window.nishioGotouchiCards;
    if (!G || !G.cityCards) return null;
    const got = new Set(G.cityCards.got());
    const owned = G.cityCards.list().filter(c => got.has(c.file));
    const i = owned.findIndex(c => c.file === card.file);
    return i < 0 ? null : owned[i + dir] || null;
  }
  function navState() {
    if (!root) return;
    for (const [sel, dir] of [['.xl-prev', -1], ['.xl-next', 1]]) {
      const b = root.querySelector(sel);
      if (!b) continue;
      const n = neighbor(current, dir);
      b.hidden = !n;
      b.disabled = !n;
    }
  }
  function open(card, opt) {
    if (!card || (opt && opt.reason === 'still')) return;
    ensure();
    current = card;
    showingBack = false;
    root.hidden = false;
    root.classList.add('on');
    paint();
    navState();
    const x = root.querySelector('.xl-x');
    if (x) x.focus();
  }
  function close() {
    if (root) { root.classList.remove('on'); root.hidden = true; }
    current = null;
  }
  // 古い呼び出しにも対応するが、自動で開く予約は作らない。
  function queue() {}
  function step(dir) {
    const nxt = neighbor(current, dir);
    if (nxt) open(nxt, { reason: 'tap' });
  }

  function quiz(list) {
    const Q = window.nishioPhotoQuiz;
    if (!Q || !Array.isArray(list) || list.length < 3) return;
    const day = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
    // 真上から 見た 屋根の 絵では 答えようが なかった（12/29）。名所の カードから 1か所 1枚ずつ。足りなければ 今までどおり
    const meisho = new Map();
    for (const c of list) if (c.meisho && !c.air && c.place) meisho.set(c.place, (meisho.get(c.place) || []).concat(c));
    const nichi = Math.floor(Date.parse(day) / 864e5);
    const toi = meisho.size >= 3 ? [...meisho].map(([place, cs]) => ({ ...cs[nichi % cs.length], dai: place })) : list;
    const picked = Q.pick(toi.map(c => ({ id: c.file || c.id, name: c.dai || c.disp || c.name, area: c.area || '' })), day);
    if (!picked) return;
    const by = new Map(toi.map(c => [c.file || c.id, c]));
    const ans = by.get(picked.id);
    ensure();
    const sheet = root.querySelector('.xl-sheet');
    current = null; navState();
    root.hidden = false;
    root.classList.add('on');
    const choices = picked.choices.map(id => {
      const c = by.get(id);
      return `<button type="button" class="xl-choice" data-qid="${esc(id)}">${esc((c && (c.dai || c.disp || c.name)) || id)}</button>`;
    }).join('');
    sheet.innerHTML = `<div class="xl-art"><img alt="" src="${esc(artSrc(ans || {}))}"></div><div class="xl-band"><h2>どこでしょう</h2><p class="xl-story">きょうの 1問。絵を 見て 名前を えらぶ。</p>${choices}<p class="xl-status" role="status"></p></div>`;
    sheet.onclick = e => {
      const b = e.target.closest && e.target.closest('[data-qid]');
      if (!b) return;
      const ok = Q.judge(picked, b.getAttribute('data-qid'));
      const st = sheet.querySelector('.xl-status');
      if (st) st.textContent = ok ? 'せいかい' : 'もう いちど';
    };
  }

  window.nsgCardXl = {
    open, close, queue, quiz,
    setNeighbors(fn) { neighborsOf = typeof fn === 'function' ? fn : null; },
    current: () => current,
    pending: () => null,
  };
  if (window.__nsgXlQueue) { queue(window.__nsgXlQueue); window.__nsgXlQueue = null; }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', style);
  else style();
})();
