// 共通エンジンへの版設定。西尾の edition.js は西尾市版の NPC を加えるため読み込まない。
window.NSG_EDITION = Object.freeze({
  id: 'anjo',
  shops: false,
  // 安城駅（JR）の到着半径の外、駅の南がわから始める。
  center: [34.95955, 137.08705],
  region: window.NISHIO_REGION.cities.find(city => city.id === 'anjo'),
});

// 共通エンジンの設定と地図キャッシュを安城版の名前空間に保存する。
const localStorage = {
  getItem(key) {
    // せかいちずを持たない版なので、保存できない端末でも歩く地図から始める。
    if (key === 'nsg_world_on') return '0';
    return window.localStorage.getItem('anjo-go:' + key);
  },
  setItem(key, value) { window.localStorage.setItem('anjo-go:' + key, value); },
  removeItem(key) { window.localStorage.removeItem('anjo-go:' + key); },
};
