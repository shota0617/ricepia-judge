// 岡崎版の 写真ドット：共通の nishio-go/edition-photodots.js に、版の ちがい（置き場・版の 名前・市の 名前）だけを 渡す。
(() => {
  'use strict';
  if (window.NSG_EDITION?.id !== 'okazaki') return;
  window.nsgEditionPhotoDots?.start({ id: 'okazaki', directory: 'okazaki-go/', small: true, citySuffix: /(?:（岡崎市）|\(岡崎市\))$/ });
})();
