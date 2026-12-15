// おかざきさんぽGO の おまつり（毎年の もの）と BGM。しくみは 共通の nishio-go/edition-matsuri.js。
// 出典：愛知県の 公式観光サイト Aichi Now（2026-12-03 に 検索の 結果で 確かめた。ページの 本文は 作業場から 開けなかった）。
// months：行われる月（1〜12）。spot：会場の 名所（okazaki-go/spots.json の id）。art：会場の よこに 置く ドット絵の 種類。
// 年ごとの 日づけは 書かない（毎年 変わる。when の 文で 案内する）。
// 2026-12-03 運営者「保留の祭りも入れる」で 足した：花火大会（打ち上げは 乙川（殿橋の 下流）と 矢作川の 河畔。絵は 乙川の そばの 岡崎城に 置く。2025年・2026年とも 8月の 最初の 土曜日）。
// tune：岡崎版の 曲（この ゲームの ために 作った しらべ。城下町を 思わせる 和の 音階。ほかの 曲の 写しでは ない）。音の 高さは MIDI の 番号・0 は 休み・32きざみ
window.NSG_MATSURI = Object.freeze({
  id: 'okazaki',
  sources: [
    { name: 'Aichi Now 家康公行列（岡崎の桜まつり）', url: 'https://aichinow.pref.aichi.jp/events/detail/90/' },
    { name: 'Aichi Now 岡崎城下家康公夏まつり 花火大会', url: 'https://aichinow.pref.aichi.jp/spots/detail/1602/' },
    { name: '岡崎おでかけナビ 家康公行列', url: 'https://okazaki-kanko.jp/event/671' },
    { name: '岡崎おでかけナビ 伝統行事', url: 'https://okazaki-kanko.jp/feature/hayawakari/traditional' },
    { name: '岡崎おでかけナビ 岡崎城下家康公夏まつり', url: 'https://okazaki-kanko.jp/event/674' },
    { name: '岡崎おでかけナビ 能見神明宮', url: 'https://okazaki-kanko.jp/point/546' },
    { name: '岡崎おでかけナビ 家康公生誕月間', url: 'https://okazaki-kanko.jp/feature/iyeyasuko-seitangekkan/top' },
  ],
  list: [
    { id: 'sakura', name: '岡崎の桜まつり・家康公行列', months: [3, 4], when: '3月下旬〜4月上旬（行列は 4月の 第1か 第2日曜日）', place: '岡崎公園と 伊賀川ぞい（出陣式は 大樹寺）', spot: 'okazaki-park', art: 'sakura' },
    { id: 'hanabi', name: '岡崎城下家康公夏まつり 花火大会', months: [8], when: '8月の はじめの 土曜日', place: '乙川と 矢作川の 河畔（岡崎城の そば）', spot: 'okazaki-castle', art: 'hanabi' },
    { id: 'oni', name: '滝山寺 鬼まつり', months: [2], when: '2月', place: '滝山寺', spot: 'okazaki-takisanji', art: 'taiko' },
    { id: 'nomi', name: '能見神明宮の 大祭', months: [5], when: '5月の 第2日曜日と その前日', place: '能見神明宮', spot: 'okazaki-nomi-shinmeigu', art: 'chochin' },
    // 光の 絵は 無いので art は 省略（絵が 無い 行事は 描かない）
    { id: 'seitan', name: '家康公 生誕月間', months: [12], when: '12月（家康公の 生まれた 12月26日に ちなむ 月間）', place: '岡崎城公園の まわりと 松應寺', spot: 'okazaki-shooji' },
  ],
  tune: {
    bpm: 104, wave: 'triangle',
    lead: [62, 0, 64, 67, 69, 0, 67, 0, 71, 69, 67, 0, 64, 0, 62, 0, 69, 0, 71, 74, 71, 0, 69, 0, 67, 64, 62, 0, 57, 0, 62, 0],
    bass: [38, 0, 0, 0, 45, 0, 0, 0, 43, 0, 0, 0, 38, 0, 0, 0, 45, 0, 0, 0, 50, 0, 0, 0, 43, 0, 45, 0, 38, 0, 0, 0],
    iro: { kind: 'hanabi', at: [12, 28] },   // まちの 音（しくみは nishio-go/edition-matsuri.js）
  },
});
