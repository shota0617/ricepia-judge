// あんじょうさんぽGO の おまつり（毎年の もの）と BGM。しくみは 共通の nishio-go/edition-matsuri.js。
// 出典：愛知県の 公式観光サイト Aichi Now と 安城七夕まつりの 公式サイト（2026-12-03 に 検索の 結果で 確かめた。ページの 本文は 作業場から 開けなかった）。
// months：行われる月（1〜12）。spot：会場の 名所（anjo-go/spots.json の id）。art：会場の よこに 置く ドット絵の 種類。
// 年ごとの 日づけは 書かない（毎年 変わる。when の 文で 案内する）。
// tune：安城版の 曲（この ゲームの ために 作った しらべ。七夕の 星を 思わせる すんだ 音。ほかの 曲の 写しでは ない）。音の 高さは MIDI の 番号・0 は 休み・32きざみ
window.NSG_MATSURI = Object.freeze({
  id: 'anjo',
  sources: [
    { name: 'Aichi Now 安城七夕まつり', url: 'https://aichinow.pref.aichi.jp/events/detail/136/' },
    { name: '安城七夕まつり 公式サイト', url: 'https://anjo-tanabata.jp/' },
    { name: 'Aichi Now 安城桜まつり', url: 'https://aichinow.pref.aichi.jp/spots/detail/1299/' },
    { name: '安城市観光協会', url: 'https://kanko.anjo-tanabata.jp/' },
  ],
  list: [
    { id: 'tanabata', name: '安城七夕まつり', months: [8], when: '8月上旬の 金・土・日曜日', place: 'JR安城駅の まわりの まち', spot: 'anjo-station', art: 'tanabata' },
    { id: 'sakura', name: '安城桜まつり', months: [3, 4], when: '3月下旬〜4月上旬', place: '安城公園 ほか', spot: 'anjo-park', art: 'sakura' },
  ],
  tune: {
    bpm: 96, wave: 'sine',
    lead: [76, 0, 79, 0, 81, 79, 76, 0, 72, 0, 74, 76, 79, 0, 0, 0, 81, 0, 84, 0, 81, 79, 76, 0, 74, 76, 74, 72, 69, 0, 72, 0],
    bass: [48, 0, 0, 0, 55, 0, 0, 0, 45, 0, 0, 0, 52, 0, 0, 0, 53, 0, 0, 0, 48, 0, 0, 0, 55, 0, 0, 0, 48, 0, 55, 0],
    iro: { kind: 'hoshi', at: [6, 14, 22, 30] },   // まちの 音（しくみは nishio-go/edition-matsuri.js）
  },
});
