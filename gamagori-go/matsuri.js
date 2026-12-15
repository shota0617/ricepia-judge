// さんぽGO オリジナル曲「竹島に寄せる波」。8分音符で4小節、0は休符。
// 出典：蒲郡市観光協会（モデルコース・イベントカレンダー・竹島・蒲郡駅）。年ごとの 日づけは 書かない。三谷祭は 会場の 住所が 取れないので 入れない。
window.NSG_MATSURI = Object.freeze({
  id: 'gamagori',
  sources: [
    { name: 'がまごおり、ナビ モデルコース', url: 'https://www.gamagori.jp/modelcourse' },
    { name: 'がまごおり、ナビ 竹島', url: 'https://www.gamagori.jp/special/takeshima' },
    { name: 'がまごおり、ナビ イベントカレンダー', url: 'https://www.gamagori.jp/special/eventcalendar' },
    { name: 'がまごおり、ナビ 蒲郡駅', url: 'https://www.gamagori.jp/spot/69' },
  ],
  list: [
    { id: 'tsutsuji', name: '竹島の つつじまつり', months: [4], when: '4月', place: '竹島', spot: 'gamagori-takeshima', art: 'sakura' },
    { id: 'shiohigari', name: '竹島の 潮干狩り', months: [3, 4, 5], when: '3月なかばから 初夏まで', place: '竹島の 浜辺', spot: 'gamagori-takeshima' },
    { id: 'ajisai', name: '形原温泉 あじさい祭り', months: [6], when: '6月', place: '形原温泉 あじさいの里', spot: 'gamagori-katahara-ajisai', art: 'sakura' },
    { id: 'gamagori-matsuri', name: '蒲郡まつり・納涼花火大会', months: [7], when: '7月の 最後の 土・日曜日', place: '蒲郡駅と 竹島埠頭の まわり', spot: 'gamagori-station', art: 'hanabi' },
    { id: 'illumi', name: '冬の イルミネーション', months: [11, 12, 1, 2], when: '11月ごろから 2月ごろ', place: '蒲郡駅前 ほか', spot: 'gamagori-station' },
  ],
  tune: {
    bpm: 84,
    wave: 'sine',
    lead: [
      69, 0, 0, 72, 76, 0, 74, 0,
      72, 0, 0, 67, 69, 0, 0, 0,
      65, 0, 0, 69, 72, 0, 76, 0,
      74, 0, 72, 0, 67, 0, 0, 0,
    ],
    bass: [
      53, 0, 0, 0, 60, 0, 0, 0,
      48, 0, 0, 0, 55, 0, 0, 0,
      50, 0, 0, 0, 57, 0, 0, 0,
      43, 0, 0, 0, 48, 0, 0, 0,
    ],
    iro: { kind: 'nami', at: [0, 16] },
  },
});
