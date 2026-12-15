// さんぽGO オリジナル曲「瓦のこだま」。8分音符で4小節、0は休符。
// 出典：高浜市観光協会の トップ。行事の 月は 投稿の 時期から の 見当で、when は 季節だけ。
window.NSG_MATSURI = Object.freeze({
  id: 'takahama',
  sources: [
    { name: '高浜市観光協会', url: 'https://kankou-takahama.gr.jp/' },
  ],
  list: [
    { id: 'sakura', name: '大山の 千本桜', months: [3, 4], when: '3月下旬〜4月上旬ごろ', place: '大山緑地', spot: 'takahama-oyama', art: 'sakura' },
    { id: 'hina', name: '人形小路 雛めぐり', months: [1, 2, 3], when: '1月ごろから 3月ごろ', place: '人形小路', spot: 'takahama-ningyo-koji' },
    { id: 'tennou', name: '天王祭・茅の輪くぐり', months: [6, 7, 8], when: '夏', place: '春日神社', spot: 'takahama-kasuga' },
    { id: 'omanto', name: '高浜おまんと祭り', months: [9, 10], when: '秋', place: '春日神社', spot: 'takahama-kasuga' },
    { id: 'kiku', name: '人形小路 菊まつり', months: [10, 11], when: '秋', place: '人形小路', spot: 'takahama-ningyo-koji' },
    { id: 'momiji', name: '大山緑地の もみじライトアップ', months: [11], when: '11月ごろ', place: '大山緑地', spot: 'takahama-oyama' },
  ],
  tune: {
    bpm: 108,
    wave: 'triangle',
    lead: [
      62, 0, 69, 69, 66, 0, 64, 0,
      62, 0, 69, 0, 71, 69, 66, 0,
      67, 0, 71, 74, 71, 0, 69, 0,
      66, 64, 62, 0, 64, 0, 69, 0,
    ],
    bass: [
      50, 0, 0, 0, 57, 0, 0, 0,
      47, 0, 0, 0, 54, 0, 0, 0,
      43, 0, 0, 0, 50, 0, 0, 0,
      45, 0, 0, 0, 49, 0, 0, 0,
    ],
    iro: { kind: 'hoshi', at: [3, 11, 19] },
  },
});
