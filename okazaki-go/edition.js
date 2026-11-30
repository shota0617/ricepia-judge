// 共通エンジンへの版設定。西尾の edition.js は西尾市版の NPC を加えるため読み込まない。
window.NSG_EDITION = Object.freeze({
  id: 'okazaki',
  shops: false,
  // 岡崎城の到着半径の外から、すぐ近くの入口へ向かう。
  center: [34.95564, 137.15839],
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
