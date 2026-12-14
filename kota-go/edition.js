// 最初の駅から約100m。止まったまま到着しないよう、判定範囲の外から出発。
window.NSG_EDITION = Object.freeze({
  id: 'kota', shops: false, first: 'f-kota-station',
  center: [34.85917, 137.1644],
  region: window.NISHIO_REGION.cities.find(city => city.id === 'kota'),
});
