// 最初の駅から約100m。止まったまま到着しないよう、判定範囲の外から出発。
window.NSG_EDITION = Object.freeze({
  id: 'gamagori', shops: false, first: 'f-gamagori-station',
  center: [34.82223, 137.225906],
  // 竹島橋の歩道は市域ポリゴンの海上。chunks/29_20.json の道路を迷路の3×3マスに換算。
  // (1270,858)→(1269,859) は斜めにつながるため、角の1マスも橋に含める。
  bridgeCell(x, y) {
    if (y < 856 || y > 870) return false;
    const row = [[1270,1271],[1270,1270],[1269,1270],[1269,1269],[1269,1269],
      [1268,1269],[1268,1268],[1267,1268],[1267,1267],[1266,1267],[1266,1266],
      [1265,1266],[1265,1265],[1264,1265],[1263,1264]][y-856];
    return !!row && x >= row[0] && x <= row[1];
  },
  region: window.NISHIO_REGION.cities.find(city => city.id === 'gamagori'),
});
