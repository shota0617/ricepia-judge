# おかざきさんぽGO

`okazaki-go.html` を開くと、岡崎城・岡崎公園前（34.9560, 137.1585）から始まります。傾き・タップ・矢印キーによる米粒の操作と迷路は、にしおさんぽGOの `nishio-go/min/pixel.js` を直接読み込みます。岡崎市の境界と地形の区画も既存データを参照します。

`okazaki-go/edition.js` は共通の `NSG_EDITION` に岡崎版の設定を渡します。`okazaki-go/game.js` が共通エンジンに位置・名所・到着判定を提供します。進行はページを開いている間だけ保持し、エンジンが保存する設定と地図キャッシュには岡崎版専用の接頭辞を付けます。

`okazaki-go/spots.json` の6か所は仮データです。出典は各項目の `src` に記載しています。次は名所の入口に合わせて座標を調整し、全区間の経路と実機での傾き操作を確認します。岡崎版専用の地図区画・名所データの整備範囲は、その確認結果に合わせて決めます。

ローカルの確認は、リポジトリのルートで `python3 -m http.server 8000` を起動し、`http://localhost:8000/okazaki-go.html` を開きます。自動テストは Playwright と Chromium を利用します。

```sh
OKAZAKI_TEST_URL=http://localhost:8000/okazaki-go.html node tests/test_okazaki_go.cjs
```

共有用の画像は `okazaki-go/ogp.png`（1200×630）。ページの `og:image` と `twitter:image` は `https://go.ricepia.jp/okazaki-go/ogp.png`。
