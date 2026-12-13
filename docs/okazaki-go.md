# おかざきさんぽGO

`okazaki-go.html` を開くと、岡崎城・岡崎公園前（34.9560, 137.1585）から始まります。傾き・タップ・矢印キーによる米粒の操作と迷路は、にしおさんぽGOの `nishio-go/min/pixel.js` を直接読み込みます。岡崎市の境界と地形の区画も既存データを参照します。

`okazaki-go/edition.js` は共通の `NSG_EDITION` に岡崎版の設定を渡します。`okazaki-go/game.js` が共通エンジンに位置・名所・到着判定を提供します。進行はページを開いている間だけ保持し、エンジンが保存する設定と地図キャッシュには岡崎版専用の接頭辞を付けます。

`okazaki-go/spots.json` の6か所は仮データです。出典は各項目の `src` に記載しています。次は名所の入口に合わせて座標を調整し、全区間の経路と実機での傾き操作を確認します。岡崎版専用の地図区画・名所データの整備範囲は、その確認結果に合わせて決めます。

ローカルの確認は、リポジトリのルートで `python3 -m http.server 8000` を起動し、`http://localhost:8000/okazaki-go.html` を開きます。自動テストは Playwright と Chromium を利用します。

```sh
OKAZAKI_TEST_URL=http://localhost:8000/okazaki-go.html node tests/test_okazaki_go.cjs
```

## 2026-12-13：名所を 2か所 足した（18 → 20）

運営者の 主な 名所の 表から。説明は、開いて 確かめた 岡崎市観光協会「岡崎おでかけナビ」の ページから。座標は リポジトリの OpenStreetMap の データ（`nishio-go/osm-spots.json`）から。

- おかざき世界子ども美術博物館：説明 https://okazaki-kanko.jp/point/426 ／座標 OpenStreetMap n1423946666（34.926908, 137.213683。観光協会の ページの 地図と 約10m の ちがい）
- 岡崎市美術博物館：説明 https://okazaki-kanko.jp/point/171 ／座標 OpenStreetMap w464916193（34.947475, 137.217116。西尾版の 名所の 表 `okazaki-museum` と 同じ 名前・座標）
- どちらも はじまりの 場所から 5km より 遠い（いちばん 近い 名所は 藤川宿：1.6km・3.9km）。はじめの 行き先（岡崎城）と、近い 順の つぎの 行き先は 変わらない。
- 名所の 絵は 新しく 作って いない（岡崎市美術博物館は 共通エンジンに 前から ある 絵。子ども美術博物館は 専用の 絵が 無い 名所の 共通の 絵）。ご当地カードは どちらも 0枚。
- 見はり：`tests/test_okazaki_spots_1213.py`
