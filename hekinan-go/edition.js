// 共通エンジンへの版設定。西尾の edition.js は西尾市版の NPC を加えるため読み込まない。
window.NSG_EDITION = Object.freeze({
  id: 'hekinan',
  shops: false,
  // 碧南駅の到着半径の外、駅の西がわから始める。
  center: [34.87345, 136.98475],
  region: window.NISHIO_REGION.cities.find(city => city.id === 'hekinan'),
});

// 共通エンジンの設定と地図キャッシュを碧南版の名前空間に保存する。
const localStorage = {
  getItem(key) {
    // せかいちずを持たない版なので、保存できない端末でも歩く地図から始める。
    if (key === 'nsg_world_on') return '0';
    return window.localStorage.getItem('hekinan-go:' + key);
  },
  setItem(key, value) { window.localStorage.setItem('hekinan-go:' + key, value); },
  removeItem(key) { window.localStorage.removeItem('hekinan-go:' + key); },
};
