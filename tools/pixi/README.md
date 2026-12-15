# さんぽGOの地面描画

7市町が同じ `nishio-go/min/pixel.js` を読み込む。西尾・碧南・安城・岡崎だけで地面が初めて描かれた後に、同じサイトから `nishio-go/pixi-terrain.js` を読み込む。ゲームの入力、最初の画面、手本、目的地、迷路の判定は既存のコードが担当する。

- PixiJS 8.23.0 の CanvasRenderer で4×4マスの Sprite を合成する。盤の上のお米や演出には従来の Canvas 2D を使う。WebGL は使用しない。
- 区画内を移動するときは転送位置をずらす。画面端では外れた区画のテクスチャを再利用する。足跡とアニメーションは該当区画だけ更新し、路地の印は毎フレーム描く。
- 拡大率、地形や季節の変更、画像のロード完了も反映する。追加する面の合計は1,000万画素以内で、超える場合は通常描画に戻す。
- URL に `?pixi=0` を付けると読み込みを省略する。読み込みや描画の例外はコンソールに記録し、そのページでは再試行しない。4色表示、録画用の描画と別画面の迷路盤も既存経路を使う。

## 再生成と確認

リポジトリ直下から実行する。配信用のファイルは直接編集しない。

```sh
(cd tools/pixi && npm ci && npm test && npm run build)
node tools/strip-nishio.js
node tools/strip-nishio.js --check
python3 -m http.server 19864 --bind 127.0.0.1
```

別のターミナルから実行する。ローカルの Chrome、Playwright、Leaflet を使う。テストは外部通信を遮断する。テスト用の依存を別の場所に置く場合は次のように指定する。

```sh
deps=$(mktemp -d)
npm install --prefix "$deps" playwright@1.66.0 leaflet@1.9.4
export NODE_PATH="$deps/node_modules"
MODE=paired node tools/pixi/playtest.cjs
MODE=blocked node tools/pixi/playtest.cjs anjo
MODE=off node tools/pixi/playtest.cjs okazaki
```

`paired` は同じプレイ中に通常描画と PixiJS を6フレームずつ切り替える。端末の負荷変動を減らすための比較で、切り替え直後に複数フレーム分の変化がまとめて反映される場合がある。`ground` は地面から水際・等高線まで、`frame` はゲームのフレーム関数の処理時間。各配列は中央値と95パーセンタイルをミリ秒で表す。画面表示までの待ち時間と実機のFPSは含まない。

既定の4市で、同一時刻・同一座標の地面を4種類の画面サイズで比較する。曲線の縁などのわずかな色差を想定し、チャンネル差が10/255を超えるか、差が出た画素が0.3%を超えると失敗にする。判定値と実際の差は区別して記録する。
