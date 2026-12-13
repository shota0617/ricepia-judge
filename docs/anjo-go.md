# あんじょうさんぽGO（安城市版）の土台

にしおさんぽGO・おかざきさんぽGO と同じ共通エンジン（`nishio-go/min/pixel.js`）の上に置いた、安城市版の試作です。
ページは `anjo-go.html`、版ごとのファイルは `anjo-go/` にあります。

## つくりの方針

`docs/game-dev-notes-shincode.md`（運営者の参考メモ）から取り入れた。

1. **一人でも楽しいが先。** 米つぶを転がして名所へ着くこと自体を土台にする。人に見せる・共有する導線は、あとから任意の画面に置く。
2. **のんびり・平和・競わない。** 順位・点数・時間制限・ほかの人との比べを出さない。これを好みではなく、この版の特ちょうとして説明文とセリフに出す。
3. **流れを止めない。** 着いたときは短い知らせだけ。見せたくなる絵（写真ドット）は、任意に開く一覧で見る。
4. **軽く保つ。** 静的なファイルだけで動かす。機能は増やすより減らす。

## 主人公とセリフ

- 主人公は「あいちのかおりの こめつぶ」。
- セリフは三河弁だけ。自分のことを「ぼく」と言わない（一人称を使わない）。のんびり・平和な調子。
- セリフは `anjo-go/lines.js` にまとめてある。`game.js` やページにじかに書かない。
- 品種の特ちょうや名所の由来などの事実は、セリフに書かない（書くときは出典をつける）。
- 共通エンジンが出す操作の案内（「タップ！」の手本、「かたむけて ころがす」のボタン）は、ほかの版と同じ文のまま。

## 地図の範囲

安城市の市域（`nishio-go/region.js` の `anjo`。国土数値情報の行政区域を加工）。
南西 34.888, 137.010 〜 北東 35.011, 137.127。市の外へは転がれない。
はじまりは安城駅（JR）の南がわ（駅の到着半径40mの外）。

## 名所28か所

座標・説明・出典は、`nishio-go/spots.json` の安城の名所と同じ（`tests/test_anjo_go.py` がずれを見る）。
名所のドット絵は、共通エンジンにすでにあるものを使う。

| 名所 | 分類 | 出典 |
| --- | --- | --- |
| 安城駅（JR） | 駅 | https://aichinow.pref.aichi.jp/events/detail/136/ |
| 三河安城駅 | 駅 | https://tabi-mag.jp/mikawaanjost/ |
| デンパーク（安城産業文化公園） | 公園 | https://www.pref.aichi.jp/uploaded/attachment/554128.pdf |
| 丈山苑 | 庭園 | https://aichinow.pref.aichi.jp/spots/detail/122/ |
| 本證寺 | 寺 | https://online.bunka.go.jp/heritages/detail/278366 |
| 安祥城址 | 城あと | https://www.city.anjo.aichi.jp/shisei/shisetsu/kyoikushisetsu/documents/ieyasukankokaido.pdf |
| 堀内公園 | 公園 | https://www.aichinow.pref.aichi.jp/spots/detail/2472/ |
| 二子古墳 | 古墳 | https://www.city.anjo.aichi.jp/shisei/shisetsu/kyoikushisetsu/documents/1hozonkanrikeikakunomokuteki.pdf |
| 安城公園 | 公園 | https://aichinow.pref.aichi.jp/events/detail/1299/ |
| 安城市歴史博物館 | 博物館 | https://www.city.anjo.aichi.jp/shisei/koho/202101/documents/12.pdf |
| 姫小川古墳 | 古墳 | https://www.pref.aichi.jp/uploaded/attachment/553933.pdf |
| 南安城駅 | 駅 | https://aichinow.pref.aichi.jp/spots/detail/2894/ |
| 安城市役所 | 市役所 | https://www.city.anjo.aichi.jp/shisei/shokai/index.html |
| 新安城駅 | 駅 | https://en.wikipedia.org/wiki/Shin_Anj%C5%8D_Station |
| 桜井駅 | 駅 | https://en.wikipedia.org/wiki/Sakurai_Station_(Aichi) |
| 南桜井駅 | 駅 | https://www.pref.aichi.jp/uploaded/attachment/26651.pdf |
| 明治川神社 | 神社 | https://www.city.anjo.aichi.jp/shisei/shisetsu/kyoikushisetsu/documents/2tokaidotokamakurakaido.pdf |
| 桜井神社 | 神社 | https://www.city.anjo.aichi.jp/shisei/shisetsu/kyoikushisetsu/documents/r4-2hogoiinkaishiryo.pdf |
| 不乗森神社 | 神社 | https://www.aichinow.pref.aichi.jp/spots/detail/1626/ |

2026-12-02：運営者「碧南安城のドット絵が少ないので追加して」で、絵のある 4か所（安城市歴史博物館・姫小川古墳・南安城駅・安城市役所）を足した。

入れかえの候補（同じく `nishio-go/spots.json` にある）：安城市歴史博物館（安祥城址と同じ公園の中）、姫小川古墳、南安城駅、安城市役所。

## 写真ドットの受け入れ

岡崎版と同じ形です。

- 画像を `anjo-go/photodots/` に置き、`anjo-go/photodots.json`（はじめは空の配列 `[]`）に項目を足す。
- 取り込みは岡崎版のツールに出力先を渡す：
  `python3 tools/import-okazaki-photodots.py metadata.json converted/ --output anjo-go`
- `name` が名所の名前と一致した写真だけを、その名所の上に描く。空白と「ヶ／ヵ」のゆれ、末尾の「（安城市）」、名所名の括弧の前まで（「デンパーク」「安城駅」）を吸収する。部分一致では広げない。
- 一覧は `anjo-go/photodots.html`（`photodots.json` を読んで、出典・ライセンス・作者つきで並べる）。

## 確かめ方

- `python3 -m pytest tests/test_anjo_go.py`（ブラウザなし）
- `python3 -m http.server 8000` を動かしてから
  - `node tests/test_anjo_go.cjs`（画面5とおり）
  - `node tools/playtest-anjo-photodots.js`（写真ドットの描画・一覧・読めないとき）

## まだないもの

- OGP の画像（`og:image` は入れていない）
- 名所の説明の表示、到着の記録の保存、せかいちず（岡崎版と同じく試作の範囲）
- 写真ドット（0枚）
同じ日に、新しい名所 6か所（新安城駅・桜井駅・南桜井駅・明治川神社・桜井神社・不乗森神社）も足した。名所の絵は Wikimedia Commons の写真から作った（`nishio-go/art/spot/sources.json`）。説明の出典は、調べ役が検索の要約で確かめたもので、出典のページそのものは開けていない（新安城駅・桜井駅は Wikipedia が出典）。
さらに 2か所（北安城駅・安城市体育館）を足した（アンフォーレは、出典が http のページで確かめられず見送り）。出典：
- 北安城駅：https://en.wikipedia.org/wiki/Kita_Anj%C5%8D_Station
- 安城市体育館（東祥アリーナ安城）：https://www.city.anjo.aichi.jp/shisei/shisetsu/undoshisetsu/taiikukan.html

同じ日に、さらに 6か所（西心寺・碧海古井駅・堀内公園駅・蓮泉寺・円光寺・菩提寺）を足した。座標はリポジトリの OpenStreetMap のデータ（`nishio-go/osm-spots.json`）から。出典（調べた時は、検索が返した要約で確かめた。原文は直接は開けていない）：
- 西心寺：https://www.pref.aichi.jp/uploaded/attachment/398126.pdf
- 碧海古井駅：https://en.wikipedia.org/wiki/Hekikai_Furui_Station
- 堀内公園駅：https://en.wikipedia.org/wiki/Horiuchik%C5%8Den_Station
- 蓮泉寺・円光寺・菩提寺：https://www.city.anjo.aichi.jp/shisei/shisetsu/kyoikushisetsu/documents/2sakuraikohungun.pdf

2026-12-13：運営者の 主な 名所の 表（駅が 多い という 声 #322 から）で、1か所（安城七夕神社）を足した。
- 安城七夕神社：説明と座標は https://aichinow.pref.aichi.jp/spots/detail/206/ （愛知県の公式観光サイト。ページを開いて確かめた。座標はページの地図の 34.957532, 137.078942。リポジトリの OpenStreetMap のデータには無い）。安城市観光協会のページ（https://kanko.anjo-tanabata.jp/gosyuin/gosyuin-02/ ）にも載っている。
- 名所の絵は新しく作っていない（専用の絵が無い名所の、共通の絵で出る。岡崎版の龍城神社などと同じ）。ご当地カードは 0枚。
- 安城公園の印から約70m。着いたあとのつぎの行き先は、80m より近いとなりをとばす（`nishio-go/edition-walk.js` の `NEXT_FAR`）ので、続けては着かない。
- 見送り：安城神社（座標は OpenStreetMap の n2388670306 にあるが、説明を確かめられる公式の観光ページが無い。安城七夕神社から約15m）、アンフォーレ（座標は n6455797835 にあるが、同じく公式の観光ページが無い）。
- 見はり：`tests/test_anjo_spots_1213.py`

## 写真ドットの 重ね描きは 共通の 1本（2026-12-03）

- 地図に 写真を 重ねる コードは `nishio-go/edition-photodots.js` の 1本（安城・碧南・岡崎で 同じ）。`anjo-go/photodots.js` は 設定（置き場・版の 名前・市の 名前）だけ。
- 置き場の 決め方：① 写真の `name` が 名所の 名前と ぴったり 同じ（名所 ちょうど 1つ）→ ② 決まらない 写真 だけ、`anjo-go/photodot-places.json`（`{ "ファイル名": [緯度, 経度] }`。今は 空）の 座標へ。部分一致では 広げない。
- 座標の 表に 書くのは、出典で 場所を 確かめた 写真 だけ。名前で 決まった 写真は 表が あっても 動かない。
- 見はり：`tests/test_edition_photodots_shared.py`

## 同時に 出す 写真は いちばん 近い 1枚（2026-12-03・設計の 見直し 8番）

- 前は はじまりの 駅に 写真が 4枚（特大）かたまって 出て、はじめての 行き先の 絵と 輪・「タップ！」の 手本に かぶって いた。
- 西尾版（店主指示 2026-12-02）と 同じ 決まりに そろえた：画面に 出すのは いま いる 所から いちばん 近い 1枚 だけ。大きさは マス 6.8個分（はば 45%・高さ 60% まで）。
- 手本の 指と「タップ！」の 札に かぶる 間は 出さない（動きだして 手本が 消えたら 出る）。
- 置き場（どの 写真が どの 名所か）と 1か所 4枚までの 回し方は 変えて いない。出て いない 写真は 一覧（photodots.html）で 見られる。
- 前と 後の 画面：`docs/shots/edition-photo-one-*.png`。実機では 未確認。
