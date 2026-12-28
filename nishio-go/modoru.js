// スマホの「戻る」で、ひらいて いる 窓を とじて 地図へ もどる（2026-12-29 に 遊んで 見つけた：
// アルバムや とくてん を 見て いる ときに「戻る」を おすと、地図へ もどらず、ゲームの 頁から 出て しまって いた）。
// ・窓を ひらいた ときに、頁の 記録（history）を 1つ 足す。「戻る」で それが 消えたら、いちばん 上の 窓を とじる
// ・ふつうに とじた ときは、足した 1つを 自分で 戻す（地図で「戻る」を 2回 おさなくて よい ように）
// ・窓が 出て いない ときの「戻る」は 今まで どおり（頁から 出られる。引きとめない）
(() => {
  'use strict';
  if (typeof history === 'undefined' || !history.pushState) return;
  const $ = id => document.getElementById(id);
  const shown = el => !!el && !el.hidden && el.getClientRects().length > 0;
  // 上に 重なる 窓から 順に：[ひらいて いるか, とじる]
  const MADO = [
    [() => shown($('mzrDlg')), () => $('mzrDlg').querySelector('.mzr-close').click()],
    [() => shown($('pathHelp')), () => $('pathHelp').close()],
    [() => shown($('gcXl')), () => $('gcXl').querySelector('.xl-x').click()],
    [() => shown($('gcDex')), () => window.nishioGotouchiCards.close()],
    [() => !!document.querySelector('.panel:not([hidden])'), () => document.querySelector('.tabs [data-tab="map"]').click()],
  ];
  const top = () => MADO.find(m => m[0]());
  const mine = () => { try { return !!(history.state && history.state.nsgMado); } catch (e) { return false; } };
  let waiting = 0;   // 自分で 戻して いる 途中（その 間に ひらいた 窓を まちがえて とじない）
  function sync() {
    if (waiting) return;
    const open = !!top();
    try {
      if (open && !mine()) history.pushState({ nsgMado: 1 }, '');
      else if (!open && mine()) { waiting = setTimeout(() => { waiting = 0; }, 1000); history.back(); }
    } catch (e) { /* 記録に 足せない 所（アプリの 中の 窓 など）では 何も しない */ }
  }
  window.addEventListener('popstate', () => {
    if (waiting) { clearTimeout(waiting); waiting = 0; sync(); return; }
    if (mine()) return;
    const m = top();
    if (!m) return;
    try { m[1](); } catch (e) { /* noop */ }
    sync();   // 下に まだ 窓が あれば、もう 1つ 足す
  });
  // 窓は さわった とき・キーを おした とき に 変わる。変わりおわるのを 少し 待って 見る（こま ごとには 見ない）
  const later = () => setTimeout(sync, 80);
  document.addEventListener('click', later, true);
  document.addEventListener('keyup', later, true);
})();
// 3D で 遊んで いる ときは、カードアルバムの 頁へ「3D で 来た」ことを わたす（もどった とき 2D に かわらない ように。受けとるのは nishio-go/cards.html）
(() => {
  'use strict';
  if (new URLSearchParams(location.search).get('v3d') !== '1') return;
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.origin !== location.origin || !/\/nishio-go\/cards(\.html)?$/.test(a.pathname)) return;
    const u = new URL(a.href); u.searchParams.set('v3d', '1'); a.href = u.href;
  }, true);
})();
