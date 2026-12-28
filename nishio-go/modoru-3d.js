// 3D で 遊んで いた 人が、写真や 説明の 頁から「もどる」を 押したら、3D の まま ゲームへ もどす（2026-12-29：2D に かわって いた）
// どこから 来たかは document.referrer で 見る（記録は 作らない）。2D から 来た 人・外から 来た 人は 今までと 同じ
(() => {
  'use strict';
  try {
    if (!document.referrer) return;
    const r = new URL(document.referrer);
    if (r.origin !== location.origin || !/\/nishio-go(\.html)?$/.test(r.pathname) || r.searchParams.get('v3d') !== '1') return;
    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.origin !== location.origin || !/\/nishio-go(\.html)?$/.test(a.pathname)) return;
      const u = new URL(a.href);
      if (u.searchParams.has('ed') || u.searchParams.has('v3d')) return;
      u.searchParams.set('v3d', '1'); a.href = u.href;
    }, true);
  } catch (e) { /* だめでも ふつうに もどれる */ }
})();
