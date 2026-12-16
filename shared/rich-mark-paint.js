// 地図の リッチカードの 名前。キャンバスの 文字は ここだけ（ご当地カードの 部品は 文字を 足さない）。
(() => {
  'use strict';
  function letter(ctx, text, x, y, maxW) {
    if (!ctx || typeof ctx.measureText !== 'function' || typeof ctx.fillText !== 'function') return;
    let label = String(text || '');
    let measured;
    try { measured = ctx.measureText(label); } catch (e) { return; }
    if (!measured || typeof measured.width !== 'number') return;
    while (label.length > 1 && ctx.measureText(label).width > maxW) label = label.slice(0, -1);
    ctx.fillText(label, x, y);
  }
  window.nsgRichMark = { letter };
})();
