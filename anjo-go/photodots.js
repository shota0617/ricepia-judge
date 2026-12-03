// 安城版の 写真ドット：共通の nishio-go/edition-photodots.js に、版の ちがい（置き場・版の 名前・市の 名前）だけを 渡す。
(() => {
  'use strict';
  if (window.NSG_EDITION?.id !== 'anjo') return;
  window.nsgEditionPhotoDots?.start({ id: 'anjo', directory: 'anjo-go/', citySuffix: /(?:（安城市）|\(安城市\))$/ });
})();
