// へきなんさんぽGO の おまつり（毎年の もの）と BGM。しくみは 共通の nishio-go/edition-matsuri.js。
// 出典：愛知県の 公式観光サイト Aichi Now（2026-12-03 に 検索の 結果で 確かめた。ページの 本文は 作業場から 開けなかった）。
// months：行われる月（1〜12）。spot：会場の 名所（hekinan-go/spots.json の id）。art：会場の よこに 置く ドット絵の 種類。
// 年ごとの 日づけは 書かない（毎年 変わる。when の 文で 案内する）。
// 2026-12-03 運営者「保留の祭りも入れる」で 足した：
//   大浜てらまちウォーキング：会場は「碧南駅 以西の 大浜てらまち地区」（Aichi Now）なので、絵は 碧南駅に 置く。
//   元気ッス！へきなん：会場は 碧南市役所 前の 道と その まわり。第26回（2025年）までは 8月の はじめ、第27回（2026年）は 11月（「秋にお引越し」）。次の 年の 時期は 未確認。
// 保留（入れて いない）：大浜の 秋の まつり（出典が 見つからない。神社・日どり・山車の 名前を 確かめられて いない）。
// tune：碧南版の 曲（この ゲームの ために 作った しらべ。海辺の まちの ゆったりした ゆれ。ほかの 曲の 写しでは ない）。音の 高さは MIDI の 番号・0 は 休み・32きざみ
window.NSG_MATSURI = Object.freeze({
  id: 'hekinan',
  sources: [
    { name: 'Aichi Now 花しょうぶまつり', url: 'https://aichinow.pref.aichi.jp/events/detail/1535/' },
    { name: 'Aichi Now 油ヶ淵 花しょうぶ園', url: 'https://aichinow.pref.aichi.jp/spots/detail/1205/' },
    { name: 'Aichi Now 大浜てらまちウォーキング', url: 'https://aichinow.pref.aichi.jp/events/detail/1795/' },
    { name: 'Aichi Now 元気ッス！へきなん', url: 'https://aichinow.pref.aichi.jp/spots/detail/1356/' },
    { name: 'へきなん観光ナビ 碧南花まつり', url: 'https://www.hekinan-kanko.jp/news/detail/110/' },
    { name: 'へきなん観光ナビ', url: 'https://www.hekinan-kanko.jp/' },
  ],
  list: [
    { id: 'shobu', name: '花しょうぶまつり', months: [5, 6], when: '5月下旬〜6月上旬', place: '油ヶ淵の 花しょうぶ園・応仁寺', spot: 'hekinan-oninji', art: 'shobu' },
    { id: 'teramachi', name: '大浜てらまちウォーキング', months: [10], when: '10月の 日曜日', place: '碧南駅の 西がわ 大浜てらまち', spot: 'hekinan-station', art: 'chochin' },
    { id: 'genkissu', name: '元気ッス！へきなん', months: [11], when: '11月（前の 回までは 8月の はじめ）', place: '碧南市役所の 前の 道と その まわり', spot: 'hekinan-cityhall', art: 'taiko' },
    { id: 'fuji', name: '碧南花まつり 広藤園の 藤まつり', months: [4], when: '4月', place: '広藤園', spot: 'hekinan-kotoen', art: 'sakura' },
    { id: 'akashi-sakura', name: '明石公園の 桜まつり', months: [3, 4], when: '3月下旬〜4月上旬', place: '明石公園', spot: 'hekinan-akashi-park', art: 'sakura' },
  ],
  tune: {
    bpm: 84, wave: 'triangle',
    lead: [69, 0, 72, 74, 0, 72, 69, 0, 67, 0, 69, 72, 0, 0, 65, 0, 74, 0, 77, 74, 0, 72, 69, 0, 67, 69, 67, 65, 0, 0, 65, 0],
    bass: [41, 0, 0, 48, 0, 0, 41, 0, 43, 0, 0, 48, 0, 0, 41, 0, 50, 0, 0, 45, 0, 0, 41, 0, 48, 0, 0, 0, 41, 0, 0, 0],
    iro: { kind: 'nami', at: [0, 8, 16, 24] },   // まちの 音（しくみは nishio-go/edition-matsuri.js）
  },
});
