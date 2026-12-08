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
  ],
  list: [
    { id: 'sakura', name: '岡崎の桜まつり', months: [3, 4], when: '3月下旬〜4月上旬', place: '岡崎公園', spot: 'okazaki-park', art: 'sakura' },
    { id: 'hanabi', name: '岡崎城下家康公夏まつり 花火大会', months: [8], when: '8月の はじめの 土曜日', place: '乙川と 矢作川の 河畔（岡崎城の そば）', spot: 'okazaki-castle', art: 'hanabi' },
  ],
  tune: {
    bpm: 104, wave: 'triangle',
    lead: [62, 0, 64, 67, 69, 0, 67, 0, 71, 69, 67, 0, 64, 0, 62, 0, 69, 0, 71, 74, 71, 0, 69, 0, 67, 64, 62, 0, 57, 0, 62, 0],
    bass: [38, 0, 0, 0, 45, 0, 0, 0, 43, 0, 0, 0, 38, 0, 0, 0, 45, 0, 0, 0, 50, 0, 0, 0, 43, 0, 45, 0, 38, 0, 0, 0],
    iro: { kind: 'hanabi', at: [12, 28] },   // まちの 音（しくみは nishio-go/edition-matsuri.js）
  },
});
