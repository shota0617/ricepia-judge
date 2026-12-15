// さんぽGO オリジナル曲「梨の木のこみち」。8分音符で4小節、0は休符。
// 出典：幸田町観光協会。筆柿の 収穫の 月は、ほかの 柿より 約1か月 早い という 紹介から の 見当。年ごとの 日づけは 書かない。
window.NSG_MATSURI = Object.freeze({
  id: 'kota',
  sources: [
    { name: '幸田町観光協会', url: 'https://www.kota-kanko.jp/' },
  ],
  list: [
    { id: 'shidare', name: '幸田しだれ桜まつり', months: [3, 4], when: '3月下旬から 4月上旬ごろ', place: '幸田文化公園', spot: 'kota-bunka-hiroba', art: 'sakura' },
    { id: 'ajisai', name: '本光寺の あじさい', months: [6], when: '6月', place: '本光寺', spot: 'kota-honkoji', art: 'sakura' },
    { id: 'natsu', name: 'こうた夏まつり', months: [7, 8], when: '夏', place: 'ハッピネス・ヒル・幸田', spot: 'kota-happiness-hill' },
    { id: 'fudegaki', name: '筆柿の 収穫', months: [9, 10], when: '秋の はじめ', place: '道の駅 筆柿の里・幸田の まわり', spot: 'kota-michinoeki' },
  ],
  tune: {
    bpm: 96,
    wave: 'sine',
    lead: [
      67, 69, 72, 0, 76, 0, 74, 72,
      69, 0, 64, 0, 67, 0, 0, 0,
      65, 67, 69, 0, 72, 0, 69, 0,
      71, 74, 67, 0, 72, 0, 0, 0,
    ],
    bass: [
      48, 0, 0, 0, 55, 0, 0, 0,
      45, 0, 0, 0, 52, 0, 0, 0,
      41, 0, 0, 0, 48, 0, 0, 0,
      43, 0, 0, 0, 48, 0, 0, 0,
    ],
    iro: { kind: 'hoshi', at: [7, 23] },
  },
});
