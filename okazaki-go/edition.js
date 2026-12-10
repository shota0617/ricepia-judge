// 共通エンジンへの版設定。西尾の edition.js は西尾市版の NPC を加えるため読み込まない。
window.NSG_EDITION = Object.freeze({
  id: 'okazaki',
  shops: false,
  // 岡崎城の到着判定（reach 40 + ARRIVE_SLACK 34 = 74m）の外から向かう。前の地点は城から57mで判定の中にあり、
  // 無操作でも到着してしまっていた（2026-12-10）。ここは城から約104m・全名所から85m超の道のマスで、
  // ブラウザで歩けることと城への道すじ（8マス）を確認済み。
  center: [34.955194, 137.158388],
  region: window.NISHIO_REGION.cities.find(city => city.id === 'okazaki'),
});

// 共通エンジンの設定と地図キャッシュを岡崎版の名前空間に保存する。
const localStorage = {
  getItem(key) {
    // せかいちずを持たない版なので、保存できない端末でも歩く地図から始める。
    if (key === 'nsg_world_on') return '0';
    return window.localStorage.getItem('okazaki-go:' + key);
  },
  setItem(key, value) { window.localStorage.setItem('okazaki-go:' + key, value); },
  removeItem(key) { window.localStorage.removeItem('okazaki-go:' + key); },
};
