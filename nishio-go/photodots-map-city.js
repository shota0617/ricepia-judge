// 配置マップ：どの まちの カードを 見るか（?city=）。ご当地カードの 部品（gotouchi-cards.js）が 読みこまれる 前に 版を 知らせる。
// カードの 区分・番号を ゲームと 同じに する ため（安城の「城」の 見分け など）。知らない 名前は 西尾に する。
(() => {
  'use strict';
  const asked = new URLSearchParams(location.search).get('city');
  if (asked === 'okazaki' || asked === 'anjo' || asked === 'hekinan') window.NSG_EDITION = { id: asked };
})();
