// へきなんさんぽGO の おまつり（毎年の もの）と BGM。しくみは 共通の nishio-go/edition-matsuri.js。
// 出典：愛知県の 公式観光サイト Aichi Now（2026-12-03 に 検索の 結果で 確かめた。ページの 本文は 作業場から 開けなかった）。
// months：行われる月（1〜12）。spot：会場の 名所（hekinan-go/spots.json の id）。art：会場の よこに 置く ドット絵の 種類。
// 年ごとの 日づけは 書かない（毎年 変わる。when の 文で 案内する）。
// 保留（入れて いない）：大浜てらまちウォーキング（会場が 1つの 名所に 決まらない）・元気ッス！へきなん（時期が 夏から 秋へ 変わった）・大浜の 秋の まつり（出典を 確かめられて いない）。
// tune：碧南版の 曲（この ゲームの ために 作った しらべ。海辺の まちの ゆったりした ゆれ。ほかの 曲の 写しでは ない）。音の 高さは MIDI の 番号・0 は 休み・32きざみ
window.NSG_MATSURI = Object.freeze({
  id: 'hekinan',
  sources: [
    { name: 'Aichi Now 花しょうぶまつり', url: 'https://aichinow.pref.aichi.jp/events/detail/1535/' },
    { name: 'Aichi Now 油ヶ淵 花しょうぶ園', url: 'https://aichinow.pref.aichi.jp/spots/detail/1205/' },
  ],
  list: [
    { id: 'shobu', name: '花しょうぶまつり', months: [5, 6], when: '5月下旬〜6月上旬', place: '油ヶ淵の 花しょうぶ園・応仁寺', spot: 'hekinan-oninji', art: 'shobu' },
  ],
  tune: {
    bpm: 84, wave: 'triangle',
    lead: [69, 0, 72, 74, 0, 72, 69, 0, 67, 0, 69, 72, 0, 0, 65, 0, 74, 0, 77, 74, 0, 72, 69, 0, 67, 69, 67, 65, 0, 0, 65, 0],
    bass: [41, 0, 0, 48, 0, 0, 41, 0, 43, 0, 0, 48, 0, 0, 41, 0, 50, 0, 0, 45, 0, 0, 41, 0, 48, 0, 0, 0, 41, 0, 0, 0],
  },
});
