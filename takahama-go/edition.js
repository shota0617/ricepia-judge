// 最初の駅から約100m。止まったまま到着しないよう、判定範囲の外から出発。
window.NSG_EDITION = Object.freeze({
  id: 'takahama', shops: false, first: 'f-takahama-minato-station',
  center: [34.920282, 136.98932],
  region: window.NISHIO_REGION.cities.find(city => city.id === 'takahama'),
});
