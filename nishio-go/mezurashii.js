// 西尾の めずらしい 話の カード（店主 2026-12-28「珍しい話のカードもゲーム内に実装配置」）
// ・話の ゆかりの 場所に 小さな カードを 置く。お米が そばまで 来ると 見つかり、アルバムの「めずらしい 話」で いつでも 読める
// ・知らせは 小さな カード 1枚 だけ。お米は 止めない・道は ふさがない・数や 順位は 出さない
// ・表と 絵は nishio-go/mezurashii.json と nishio-go/mezurashii/（元は 物語の フォルダ。出どころは カードごとに 入って いる）
// ・読めない・こけた とき でも、ゲームの ほかの 動きは 変わらない
(() => {
  'use strict';
  if (window.NSG_EDITION && window.NSG_EDITION.id !== 'shop') return;   // 西尾 だけ（西尾の ページの 版の 名前は shop）
  const DIR = 'nishio-go/mezurashii/', KEY = 'nsg_mezurashii';
  const NEAR = 7, SEE = 34, SHOW_MS = 4200, MARK_W = 58;   // マス・マス・ミリ秒・px
  const got = new Set();
  try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(v)) v.forEach(x => typeof x === 'string' && got.add(x)); } catch (e) { /* こわれて いたら はじめから */ }
  // 別の タブで 見つけた 分も のこす（読んで たして から 書く）
  const save = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(v)) v.forEach(x => typeof x === 'string' && got.add(x)); } catch (e) { /* noop */ } try { localStorage.setItem(KEY, JSON.stringify([...got])); } catch (e) { /* 保存が 使えない：この 間 だけ おぼえる */ } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  let cards = [], layer = null, pop = null, popT = 0, dlg = null, back = null;
  const wait = [];

  const css = document.createElement('style');
  css.textContent = `#mzrMarks{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.mzr-m{position:absolute;left:0;top:0;width:${MARK_W}px;margin:${-MARK_W * 1.25}px 0 0 ${-MARK_W / 2}px;will-change:transform}
.mzr-m i{display:block;border:4px solid var(--k);border-radius:9px;background:#fffdf6;overflow:hidden;box-shadow:0 2px 5px rgba(20,30,20,.45);animation:mzrYura 3.6s ease-in-out infinite}
.mzr-m img{display:block;width:100%;aspect-ratio:1.27;object-fit:cover;image-rendering:pixelated}
.mzr-m b{display:block;height:9px;background:#fffdf6}
@keyframes mzrYura{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-5px) rotate(2deg)}}
#mzrPop{position:fixed;z-index:1450;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 172px);transform:translateX(-50%);display:flex;align-items:center;gap:10px;width:min(330px,calc(100vw - 24px));min-height:64px;box-sizing:border-box;padding:7px 12px 7px 7px;border:4px solid var(--k);border-radius:16px;background:#fffdf6;color:#1f2925;font:700 16px/1.35 inherit;font-family:inherit;text-align:left;cursor:pointer;box-shadow:0 5px 16px rgba(0,0,0,.35)}
#mzrPop[hidden]{display:none}#mzrPop img{flex:none;width:76px;border-radius:8px;image-rendering:pixelated}#mzrPop small{display:block;font-size:13px;color:#56615b}
#mzrDlg{position:fixed;inset:0;z-index:4100;background:rgba(8,16,40,.6);display:flex;align-items:center;justify-content:center;padding:calc(env(safe-area-inset-top,0px) + 8px) 8px calc(env(safe-area-inset-bottom,0px) + 8px);box-sizing:border-box}
#mzrDlg[hidden]{display:none}#mzrDlg .mzr-in{width:min(100%,560px);max-height:100%;display:flex;flex-direction:column;background:#f4f1e6;color:#1f2925;border-radius:18px;overflow:hidden}
#mzrDlg h3{margin:0;padding:14px 16px 10px;font-size:1.15rem}#mzrDlg .mzr-body{overflow:auto;padding:2px 12px 12px;-webkit-overflow-scrolling:touch}
#mzrDlg .mzr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
#mzrDlg .mzr-c{appearance:none;border:0;padding:0;margin:0;background:none;font:inherit;color:inherit;cursor:pointer;min-width:0}
#mzrDlg .mzr-c img,#mzrDlg .mzr-big{display:block;width:100%;aspect-ratio:5/7;border-radius:12px;background:#ddd5ba}
#mzrDlg .mzr-no{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;aspect-ratio:5/7;border:3px dashed #a89c7c;border-radius:12px;box-sizing:border-box;padding:8px;cursor:default;text-align:center;font-size:.9rem;font-weight:700;color:#5a5340;min-width:0;line-break:anywhere;overflow-wrap:anywhere}
#mzrDlg .mzr-no span{font-size:2rem;line-height:1}
#mzrDlg .mzr-big{width:min(100%,max(260px,calc((100dvh - 210px) * 5 / 7)),400px);margin:0 auto}#mzrDlg .mzr-src{display:block;margin:10px auto 0;text-align:center;color:#1d6b78;font-size:.9rem;padding:8px}
#mzrDlg footer{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #ddd5ba}#mzrDlg footer button,.mzr-open{flex:1;min-height:46px;border-radius:999px;border:2px solid #0d2b5c;background:#fff;color:#0d2b5c;font:inherit;font-weight:700;cursor:pointer}
.mzr-open{display:block;width:calc(100% - 24px);margin:8px 12px 0;flex:none}#gcDex:has(.gd-detail:not([hidden])) .mzr-open{display:none}
@media (max-height:600px) and (min-height:481px){#mzrPop{bottom:calc(env(safe-area-inset-bottom,0px) + 126px);width:min(256px,calc(100vw - 24px));min-height:48px;padding:4px 10px 4px 4px;border-width:3px;font-size:14px}#mzrPop img{width:52px}#mzrPop small{font-size:12px}}
@media (max-height:480px){#mzrPop{left:calc(50% + 55px);bottom:auto;top:calc(env(safe-area-inset-top,0px) + 60px);width:min(280px,calc(100vw - 24px));min-height:52px;font-size:14px}#mzrPop img{width:56px}}
/* 横向きの 小さい スマホ（幅 600 まで）：左の「かたむけて ころがす」と 右の「なぞ」の 間に おさめる（568×320 で「なぞ」に 重なって いた） */
@media (max-height:480px) and (max-width:600px){#mzrPop{left:calc(50% + 30px);width:min(250px,calc(100vw - 24px))}}
@media (prefers-reduced-motion:reduce){.mzr-m i{animation:none}}`;
  document.head.appendChild(css);

  /* ===== アルバム ===== */
  function build() {
    dlg = document.createElement('div');
    dlg.id = 'mzrDlg'; dlg.hidden = true;
    dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-label', '西尾の めずらしい 話');
    dlg.innerHTML = '<div class="mzr-in"><h3></h3><div class="mzr-body"></div><footer><button type="button" class="mzr-back" hidden>ほかの 話</button><button type="button" class="mzr-close">とじる</button></footer></div>';
    dlg.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (e.target === dlg || (b && b.classList.contains('mzr-close'))) { close(); return; }
      if (b && b.classList.contains('mzr-back')) paint();
      else if (b && b.dataset.id) paint(b.dataset.id);
    });
    dlg.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
      if (e.key !== 'Tab') return;
      const f = [...dlg.querySelectorAll('button:not([hidden]),a')], at = f.indexOf(document.activeElement);
      if (e.shiftKey ? at <= 0 : at === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
    });
    document.body.appendChild(dlg);
  }
  function paint(id) {
    const c = id && got.has(id) && cards.find(x => x.id === id), body = dlg.querySelector('.mzr-body');
    dlg.querySelector('h3').textContent = c ? c.title : '西尾の めずらしい 話';
    dlg.querySelector('.mzr-back').hidden = !c;
    body.innerHTML = c
      ? `<img class="mzr-big" src="${DIR}${esc(c.id)}.webp" alt="${esc(c.title + '。' + c.text)}"><a class="mzr-src" href="${esc(c.src)}" target="_blank" rel="noopener">出どころ：${esc(c.srcName)}</a>`
      : `<div class="mzr-grid">${cards.map(x => got.has(x.id)
        ? `<button type="button" class="mzr-c" data-id="${esc(x.id)}"><img loading="lazy" src="${DIR}${esc(x.id)}.webp" alt="${esc(x.title)}"></button>`
        : `<div class="mzr-no"><span aria-hidden="true">🌾</span>${esc(x.place)}</div>`).join('')}</div>`;
    body.scrollTop = 0;
  }
  function open(id) { if (!cards.length) return; if (!dlg) build(); if (dlg.hidden) back = document.activeElement; hidePop(); paint(id); dlg.hidden = false; dlg.querySelector('.mzr-close').focus({ preventScroll: true }); }
  function close() { if (!dlg || dlg.hidden) return; dlg.hidden = true; try { if (back && back.isConnected) back.focus({ preventScroll: true }); } catch (e) { /* noop */ } }

  /* ===== 見つけた 知らせ（さわると 読める。さわらなければ ひとりでに 消える） ===== */
  function hidePop() { clearTimeout(popT); popT = 0; if (pop) pop.hidden = true; }
  const mado = () => { const e = document.getElementById('pxInfo'); return !!(e && !e.hidden && e.getClientRects().length); };   // 名所や 人の 話の 窓
  function busy() {   // ほかの 窓・知らせが 出て いる 間は 待つ
    if (mado()) return true;
    const G = window.nishioGo, C = window.nishioGotouchiCards;
    if (document.querySelector('[role="dialog"]:not([hidden]):not(#mzrDlg)')) { for (const el of document.querySelectorAll('[role="dialog"]:not([hidden])')) if (el.getClientRects().length) return true; }
    return !!((G && G.rewardBusy && G.rewardBusy()) || (C && C.shows && C.shows().length));
  }
  function nextPop() {
    if (popT || !wait.length || busy()) return;
    const c = wait.shift();
    if (!pop) { pop = document.createElement('button'); pop.type = 'button'; pop.id = 'mzrPop'; document.body.appendChild(pop); pop.addEventListener('click', () => open(pop.dataset.id)); }
    pop.dataset.id = c.id; pop.style.setProperty('--k', c.color);
    pop.innerHTML = `<img src="${DIR}${esc(c.id)}-s.webp" alt=""><span><small>めずらしい 話</small>${esc(c.title)}</span>`;
    pop.style.bottom = pop.style.left = pop.style.width = ''; pop.hidden = false;
    hidari();
    popT = setTimeout(hidePop, SHOW_MS);
  }
  function hidari() {   // 横向きの 小さい スマホ：札が まん中の 道を かくすので、左上が 空いて いれば そこへ（「かたむけて ころがす」などの ボタンが あれば そのまま）
    if (window.innerHeight > 480) return;
    const b = pop.getBoundingClientRect();
    for (const x of [10, 60, 110, 160]) for (const y of [b.top + 4, b.bottom - 4]) { const e = document.elementFromPoint(x, y); if (e && e !== pop && !pop.contains(e) && e.closest('button,a')) return; }
    const g = document.getElementById('gcEarned'), q = g && !g.hidden && g.getBoundingClientRect();   // カードの 知らせが 左上に 出て いる 間は かさねない
    if (q && q.width && q.top < b.bottom && q.left < 220) return;
    pop.style.left = '113px'; pop.style.width = '210px';
  }
  function matsu() {   // 窓が 開いたら 札は いったん ひっこみ、とじた あとで また 出る（窓の「とじる」に かさねない）
    if (!pop || pop.hidden || !mado()) return;
    const c = cards.find(x => x.id === pop.dataset.id);
    hidePop(); if (c) wait.unshift(c);
  }
  function yokeru() {   // 下の 短い 知らせ（バッジ など）と かさなったら、札が 上へ よける（上の ぼうには かからない 所まで）
    const te = pop && !pop.hidden && document.querySelector('#toast.show');
    if (!te) return;
    const a = te.getBoundingClientRect(), b = pop.getBoundingClientRect(), y = a.top - 8 - b.height;
    if (window.innerHeight <= 480 && a.width && a.top < b.bottom && a.bottom > b.top && a.left < b.right && a.right > b.left && a.right + 8 + b.width < window.innerWidth) { pop.style.left = Math.ceil(a.right + 8 + b.width / 2) + 'px'; return; }   // 横向き：上へは よけられないので、知らせの 右どなりへ
    if (a.width && a.top < b.bottom && a.bottom > b.top && a.left < b.right && a.right > b.left && y > 120) pop.style.bottom = Math.ceil(window.innerHeight - a.top + 8) + 'px';
  }
  function find(c) { if (got.has(c.id)) return; got.add(c.id); save(); wait.push(c); }

  /* ===== 地図の しるし ===== */
  const kazu = {};   // 縦の 町：一つの 名所に かさねるのは 2まいまで。お店の 所には 置かない（一度に たくさん 出ない ように）
  function place(P, G) {
    for (const c of cards) {
      if (c.at) continue;
      const t = window.NISHIO_TATE, q = t ? t.fakeLL(c.lat, c.lng) || (t.nearLL && t.nearLL(c.lat, c.lng, id => kazu[id] >= 2 || id === 'f-ricepia')) : c;   // 縦の 町でも 同じ 場所
      if (!q) { c.at = null; c.off = true; continue; }
      if (t && q.id) kazu[q.id] = (kazu[q.id] || 0) + 1;
      const p = P.toTile(q.lat, q.lng);
      c.at = p; c.off = false;
    }
  }
  function frame() {
    requestAnimationFrame(frame);
    try {
      if (document.hidden) return;
      const P = window.nishioPixel, G = window.nishioGo, r = P && !P.worldMode ? P.roll : null, base = document.getElementById('pxCanvas');
      if (!P || !G || !base || !P.tileToClient || !r || !(r.x != null && r.y != null)) { if (layer) layer.hidden = true; return; }
      if (!layer) {
        layer = document.createElement('div'); layer.id = 'mzrMarks'; layer.setAttribute('aria-hidden', 'true');
        (document.getElementById('gotouchiCardsMap') || base).after(layer);
      }
      layer.hidden = false;
      const fuda = document.getElementById('gcMarks');   // カードの 題を かくさない ように、しるしは カードの 下
      if (fuda && fuda.previousElementSibling !== layer) fuda.before(layer);
      place(P, G);
      const b = base.getBoundingClientRect();
      for (const c of cards) {
        const d = c.off ? 1e9 : Math.hypot(c.at.x - r.x, c.at.y - r.y), on = d <= SEE && !got.has(c.id);
        if (!got.has(c.id) && (d <= NEAR || (d <= 16 && c.spot && c.was === false && visited(G, c.spot)))) find(c);
        if (d <= 60) c.was = visited(G, c.spot);
        if (on && !c.el) {
          const el = c.el = document.createElement('div'); el.className = 'mzr-m'; el.style.setProperty('--k', c.color);
          el.innerHTML = `<i><img src="${DIR}${esc(c.id)}-s.webp" alt=""><b></b></i>`; layer.appendChild(el);
        }
        if (!c.el) continue;
        if (c.el.hidden === on) c.el.hidden = !on;
        if (on) { const q = P.tileToClient(c.at.x, c.at.y); c.el.style.transform = `translate(${(q.x - b.left).toFixed(1)}px,${(q.y - b.top).toFixed(1)}px)`; }
      }
      matsu(); nextPop(); yokeru();
    } catch (e) { /* 見た目が こけても ゲームは 止めない */ }
  }
  const visited = (G, id) => !!(id && G.state && G.state.visits && (G.state.visits[id] || G.state.visits['f-' + id]));

  window.nsgMezurashii = {
    open, close, get cards() { return cards; }, got: () => [...got],
    entry(dex) {   // ご当地カードの アルバムの 上に 入口を 足す（gotouchi-cards.js の buildDex から）
      const at = dex && dex.querySelector('.gd-themes');
      if (!at || dex.querySelector('.mzr-open')) return;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'mzr-open'; b.textContent = '📜 めずらしい 話';
      b.addEventListener('click', e => { e.stopPropagation(); open(); });
      at.before(b);   // 一覧の 中（1枚を 見て いる 間は いっしょに かくれる）
    },
  };
  const dex = document.getElementById('gcDex'); if (dex) window.nsgMezurashii.entry(dex);
  fetch('nishio-go/mezurashii.json').then(r => (r.ok ? r.json() : [])).then(v => {
    cards = (Array.isArray(v) ? v : []).filter(c => c && /^[a-z0-9-]+$/.test(c.id) && Number.isFinite(c.lat) && Number.isFinite(c.lng) && /^https:\/\//.test(c.src || ''));
    if (cards.length) requestAnimationFrame(frame);
  }).catch(() => { /* 読めなければ 何も しない */ });
})();
