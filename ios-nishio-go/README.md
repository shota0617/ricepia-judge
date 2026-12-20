# にしおさんぽGO iOS

西尾のお米屋さん、近藤米穀店 らいすぴあが作った非公式のご当地ゲームを、iPhone のアプリとしてビルドするための入れ物です。西尾市・西尾市観光協会の公式アプリではありません。

Web 版（`nishio-go.html` と `nishio-go/`、`shared/`）のファイルは変えません。公開サイトの表示とデプロイも、このフォルダだけでは変わりません。

## 選んだ構成

SwiftUI と `WKWebView` です。Capacitor は使いません。

- このリポジトリは、npm のパッケージの中のスクリプトを動かさない方針です。Capacitor は依存が多く、生成される Xcode プロジェクトが Web 側と別に古くなりやすいです。
- ネイティブ側は、画面を出す・同梱ファイルを渡す・振動・共有シート・記録のファイル保存だけです。Xcode で開いて署名し、Archive して TestFlight へ出せます。
- ゲームの絵とプログラムは、ビルドのたびにリポジトリの `nishio-go/` と `shared/` からコピーします。アプリ用にゲームをコピーして二重管理しません。

## フォルダ

| 場所 | 役割 |
| --- | --- |
| `NishioGo.xcodeproj` | Xcode のプロジェクト。スキーム名は `NishioGo` |
| `NishioGo/` | Swift、Info.plist、アイコン、プライバシーマニフェスト |
| `WebBridge/nsg-ios-bridge.js` | 振動・共有・記録の橋。Web 版は読みません |
| `vendor/leaflet/` | Leaflet 1.9.4。Web 版の照合値（SRI）と同じファイル |
| `privacy.html` | App Store 用プライバシーポリシーの本文。提出前に公開 URL へ置く |
| `scripts/stage-web.sh` | ビルド時に Web 資産をアプリへコピーする |
| `scripts/check-ios.js` | このリポジトリ上で構成とパスを確かめる |
| `APP_STORE_CONNECT.md` | ストアの入力文と審査メモ |
| `store-copy.json` | 文字数を機械で確かめるための同じ文 |

Bundle ID は `jp.ricepia.nishiogo` です。

## アプリの中で足していること

Web のラップだけにしないため、次をアプリ側で行います。

- **オフライン**。地図の区画（`chunks/`）、小さいドット絵（`photodots-s/`）、音、カード、`shared/`、Leaflet をアプリに入れます。ページのアドレスは `nsgapp://localhost/` です。
- **外への通信を止める**。アプリの画面の中からの `http` / `https` / `ws` はコンテンツルールで止めます。ウェブサイト版のアクセス解析は、公開サイトのホスト名のときだけ動く作りなので、このアドレスでは送りません。店のサイトなどへのリンクは、タップしたときだけ Safari で開きます。
- **振動**。名所に着いたとき（`nsg_mzgoals` が増えた、チェックインやたからばこが増えた）、カードを取ったとき（`nsg_gotouchi` の枚数が増えた、または `#gcGet` が出た）、アルバムでカードをめくったとき（`.gd-flip`）に、iOS の触覚を鳴らします。
- **共有シート**。`navigator.share` と、シェア画像の保存ボタンを、iOS の共有シートに繋ぎます。押したときだけ開きます。
- **記録**。`nsg_` で始まる `localStorage` を、アプリの Application Support `NishioGo/progress.json` にも書きます。WebKit の保存が空のとき、またはファイルの方が新しいときは、起動時に戻します。
- **傾きと音声**。傾きの利用目的を Info.plist に書いています。音声は環境音（マナーモードでは鳴らない）です。`WKWebView` はインライン再生を許し、最初の操作のあとゲーム側が音を解錠します。
- **セーフエリア**。Web 版は `viewport-fit=cover` と、上の帯の高さ `--bar-h: calc(52px + env(safe-area-inset-top))`（PR #1699）です。アプリは画面いっぱいに Web ビューを置き、システム側の余白の二重掛けを止めます（`contentInsetAdjustmentBehavior = .never`）。余白は Web の CSS が見ます。

原寸の写真フォルダ `nishio-go/photodots/`（約 4.1GB）は入れません。App Store のアプリサイズの上限に収めるためです。ゲームが先に読むのは長い辺 480px の `photodots-s/` です。原寸 PNG への参照が来たときは、同じ名前の webp を返します。

Google Fonts は取りに行きません。字はシステムフォントに落ちます。地理院タイル、天気、Overpass もアプリの中では取りません。めいろは同梱した区画で動きます。「おたより」は送る先がアプリ内に無いので、届きません。ほかのまち（碧南、岡崎、安城、蒲郡、高浜、幸田）の HTML は入れません。そのリンクを開くと、西尾のアプリであることだけを伝えて戻るリンクを出します。

## Mac で実機ビルドする

必要なもの：Mac、Xcode 16 以降、iOS 16 以降の iPhone、Apple Developer Program（TestFlight と審査提出に必要です）。

1. このリポジトリを Mac に置く。`ios-nishio-go/` が `nishio-go/` の兄弟になる位置のままにする（ビルドスクリプトが `../nishio-go` を見ます）。
2. `ios-nishio-go/NishioGo.xcodeproj` を Xcode で開く。
3. ターゲット `NishioGo` の Signing & Capabilities で、Team を自分のチームにする。Automatically manage signing をオンにする。Bundle Identifier は `jp.ricepia.nishiogo`。App Store Connect に作る ID と揃える。
4. スキーム `NishioGo`、接続した iPhone を選んで Run。最初のビルドは Web 資産のコピーで時間がかかります（目安は数百 MB。`scripts/check-ios.js` がバイト数を出します）。
5. 起動したら、タップの手本に従って画面を押す。傾きの許可が出たら、許可するか、画面の矢印でも進める。
6. 機内モードにしてアプリを消し、もう一度開く。題字のあと、めいろとカードの絵が出ることを見る。共有ボタンで共有シートが開くことを見る。

音が出ないときは、マナーモードを外して、もう一度画面を押す。

シミュレータでも起動はできます。傾きのセンサーは実機で確認してください。この作業場は Linux なので、Xcode でのコンパイルは未実施です。

Safari の開発メニューから、Mac の Safari で実機の Web インスペクタを開けます（Debug ビルドだけ `isInspectable`）。

## TestFlight に上げる

1. Xcode の Product > Archive。設定は Release。
2. Organizer の Distribute App > App Store Connect > Upload。
3. 暗号化の質問は「いいえ」（Info.plist の `ITSAppUsesNonExemptEncryption` は false）。独自の暗号は使っていません。
4. 処理が終わるまで App Store Connect の TestFlight を待つ。輸出コンプライアンスは「暗号化を使っていない」。
5. 内部テスターに自分を追加して、実機にインストールする。
6. 上の機内モードの確認を、TestFlight のビルドでもう一度行う。

バージョンはターゲットの `MARKETING_VERSION`（いま 1.0）、ビルド番号は `CURRENT_PROJECT_VERSION`（いま 1）です。上げ直すときはビルド番号を増やす。

## 審査提出

ストアに貼る文、年齢、カテゴリ、スクリーンショットの撮り方、審査メモは `APP_STORE_CONNECT.md` にあります。プライバシーポリシーの URL は、提出前に `privacy.html` の本文を公開してから、その URL を入れます。この作業では ricepia.jp へは上げていません。

## ここで確かめたこと

リポジトリのルートで次を実行します。

```bash
node ios-nishio-go/scripts/check-ios.js
```

見ること：

- Leaflet の js / css が、Web 版の SRI と一致する
- アイコンが 1024×1024 の PNG で、アルファが無い
- ステージした `Web/` に、入口 HTML、`min/` のゲーム、`shared/`、Leaflet、小さいドット絵、音、地図の区画が入る
- 原寸の `photodots/` は入らない
- 入口 HTML と主なスクリプトの相対パスが、ステージ先でファイルになる（原寸 PNG は webp に読み替え）
- 配信する HTML だけ Leaflet とプライバシーの文を差し替え、リポジトリの `nishio-go.html` は unpkg のまま
- `git status` の変更が `ios-nishio-go/` の中だけ

2026-12-20 にこの作業場で `node ios-nishio-go/scripts/check-ios.js` を実行し、失敗 0 でした。ステージした Web は 351,560,554 バイト（335 MiB）。カードの台帳は 3238 件、地図の区画は 1378 個、静的な相対パスの欠けは 0 でした。アイコンは 1024×1024、色の型は RGB（アルファなし）です。Xcode での実機ビルドは、この Linux の作業場には Xcode が無いので未実施です。

ゲームのプレイテスト（`tools/playtest.js`）は、`nishio-go/` を変えていないので回していません。
