// 共通エンジンへの版設定。西尾の edition.js は西尾市版の NPC を加えるため読み込まない。
window.NSG_EDITION = Object.freeze({
  id: 'hekinan',
  shops: false,
  // 碧南駅の到着半径（40+34=74m）の外、駅の西がわから始める。前の地点は57.8mで無操作でも到着した。
  center: [34.8733, 136.9844],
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
