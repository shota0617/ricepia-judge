// あんじょうさんぽGO の おまつり（毎年の もの）と BGM。しくみは 共通の nishio-go/edition-matsuri.js。
// 出典：愛知県の 公式観光サイト Aichi Now と 安城七夕まつりの 公式サイト（2026-12-03 に 検索の 結果で 確かめた。ページの 本文は 作業場から 開けなかった）。
// months：行われる月（1〜12）。spot：会場の 名所（anjo-go/spots.json の id）。art：会場の よこに 置く ドット絵の 種類。
// 年ごとの 日づけは 書かない（毎年 変わる。when の 文で 案内する）。
// tune：「たなばたさま」下總皖一作曲。安城七夕まつりの星空を思わせる音色。8分音符32個ごとに区切る。出典は docs/edition-songs.md。
window.NSG_MATSURI = Object.freeze({
  id: 'anjo',
  sources: [
    { name: 'Aichi Now 安城七夕まつり', url: 'https://aichinow.pref.aichi.jp/events/detail/136/' },
    { name: '安城七夕まつり 公式サイト', url: 'https://anjo-tanabata.jp/' },
    { name: 'Aichi Now 安城桜まつり', url: 'https://aichinow.pref.aichi.jp/spots/detail/1299/' },
  ],
  list: [
    { id: 'tanabata', name: '安城七夕まつり', months: [8], when: '8月上旬の 金・土・日曜日', place: 'JR安城駅の まわりの まち', spot: 'anjo-station', art: 'tanabata' },
    { id: 'sakura', name: '安城桜まつり', months: [3, 4], when: '3月下旬〜4月上旬', place: '安城公園 ほか', spot: 'anjo-park', art: 'sakura' },
  ],
  tune: {
    title: 'たなばたさま',
    bpm: 98, wave: 'sine',
    lead: [62, 0, 62, 0, 67, 0, 69, 0, 71, 0, 71, 71, 71, 0, 0, 0, 71, 0, 74, 0, 74, 0, 71, 0, 67, 0, 71, 0, 69, 0, 0, 0],
    bass: [43, 0, 0, 50, 47, 0, 50, 0, 43, 0, 50, 0, 47, 0, 50, 0, 43, 0, 50, 0, 47, 0, 50, 0, 48, 0, 52, 0, 50, 0, 45, 0],
    more: [
      { lead: [71, 0, 71, 71, 74, 0, 71, 0, 69, 0, 67, 67, 64, 0, 0, 0, 67, 0, 64, 0, 62, 0, 67, 0, 69, 0, 71, 0, 67, 0, 0, 0],
        bass: [43, 0, 50, 0, 47, 0, 50, 0, 48, 0, 55, 0, 48, 0, 52, 0, 48, 0, 52, 0, 47, 0, 43, 0, 50, 0, 45, 0, 43, 0, 0, 0] },
    ],
    iro: { kind: 'hoshi', at: [6, 14, 22, 30] },   // まちの 音（しくみは nishio-go/edition-matsuri.js）
  },
});
