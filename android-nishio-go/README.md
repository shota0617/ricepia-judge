# にしおさんぽGO（Android）

西尾のお米屋さん、近藤米穀店らいすぴあが作ったお散歩ゲームを、Android アプリとして包んだものです。

**近藤米穀店らいすぴあ制作・非公式**です。西尾市・西尾市観光協会の公式アプリではありません。市のロゴやマスコットは使っていません。

ウェブのファイル（`nishio-go/`、`shared/`、`nishio-go.html`）は、このアプリのために書き換えません。ビルドのときにコピーするだけです。

## しくみ

Capacitor は使っていません。Kotlin と Android の WebView（`WebViewAssetLoader`）です。Gradle だけで Debug APK と、Google Play 用の Release AAB を作れます。

ゲームの画面は、アプリの中のファイルから開きます。アドレスは `https://appassets.androidplatform.net/` で、実在のサーバーではありません。機内モードでも、同梱したファイルで遊べます。

アプリが足すものは次です。

- 画面いちばん上の「近藤米穀店らいすぴあ制作・非公式」
- 端末の振動（ページの `navigator.vibrate`）
- Android の共有シート（`Intent.ACTION_SEND`）
- 戻るボタン（開いている窓を閉じる。無ければアプリを背面へ）
- 画面の端から端まで描き、ステータスバー・ナビゲーションバー・切り欠き・キーボードの分だけ中身を下げる
- `nsg_` の記録を `nsg-progress.json` に書き、Android のバックアップに含める
- 解析タグ・地図タイル・おたよりの送信は、アプリの外へ出さない

位置情報は、ページが聞いたときだけ許可を求めます。座標は端末の中だけで使い、アプリからは送りません。

## 用意するもの

- JDK 17 以上
- Android SDK（platform `android-36`、build-tools `35.0.0` 以上）
- Node.js 20 以上（素材のコピーと Leaflet の取得）
- 環境変数 `ANDROID_HOME`（Android Studio を使うときは、Studio が SDK を知っていれば不要）

## 素材をコピーする

リポジトリのいちばん上ではなく、このディレクトリで動かします。

```bash
cd android-nishio-go
node scripts/sync-assets.js
```

`./gradlew assembleDebug` と `./gradlew bundleRelease` は、ビルドの前に同じコピーをします。

コピー先は `app/src/main/assets/www/` です。ここは git に入れません。ゲーム本体はリポジトリの `nishio-go/` と `shared/` が正です。

Leaflet 1.9.4 は、ページが unpkg に書いている integrity と同じファイルを、ビルド用のキャッシュから同梱します。ページの HTML は変えません。

### 入れないもの

- `nishio-go/photodots/`（原寸。約 4GB）
- 許可・出典・作者を書けない写真（`photodots.json` に記録が無いもの）。代わりに同梱のテーマの絵が出ます
- `nishio-go/photodots-map.webp`（写真の寄せ集め）
- `*.mp4`（ゲームのスクリプトから参照していない動画）

道のめいろに使う区画（`nishio-go/chunks/`）や、描画・音・スクリプトは入れます。写真のカードは、小さい版（`nishio-go/photodots-s/`、約 164MB）と `nishio-go/premium/` を入れて表示します（店主決定 2026-12-26）。Play の基本モジュールの上限は圧縮後 500MB です（2026-12-26 に Play Console ヘルプで確認）。200MB を超えるので、モバイル回線で入れる人には大きさの確認が出ます。

## 形を確かめる

```bash
node scripts/check-android.js
```

アイコンを作り直すとき（`nishio-go/icon-512.png` から。外の絵は使いません）:

```bash
python3 scripts/gen-icons.py
```

Pillow が要ります。

## Debug APK

```bash
cd android-nishio-go
export ANDROID_HOME="$HOME/Android/Sdk"   # 自分の SDK の場所
chmod +x ./gradlew
./gradlew assembleDebug
```

できたファイル:

`app/build/outputs/apk/debug/app-debug.apk`

Debug の applicationId は `jp.ricepia.nishiogo.debug` です。リリース用の `jp.ricepia.nishiogo` と並べて入れられます。Play に上げるのは Release AAB だけです。

端末へ入れる例:

```bash
adb install -r app/build/outputs/apk/debug/app-debug.apk
```

## アップロード用の鍵

鍵とパスワードは git に入れません。`.gitignore` が `*.jks` と `keystore.properties` を除きます。

鍵は、このリポジトリの外に作ります。`keytool` がパスワードを聞きます。コマンドには書きません。

```bash
keytool -genkeypair -v \
  -keystore "$HOME/keys/nishiogo-upload.jks" \
  -alias upload \
  -keyalg RSA -keysize 2048 -validity 10000
```

`keystore.properties.example` を `android-nishio-go/keystore.properties` にコピーし、次の4つを書きます。

- `storeFile` … 上で作った jks の絶対パス
- `storePassword`
- `keyAlias` … `upload`
- `keyPassword`

環境変数でも渡せます。環境変数があるときは、ファイルよりこちらを使います。

- `NISHIOGO_KEYSTORE_FILE`
- `NISHIOGO_KEYSTORE_PASSWORD`
- `NISHIOGO_KEY_ALIAS`
- `NISHIOGO_KEY_PASSWORD`

この鍵は、Play に上げるためのアップロード鍵です。アプリの署名鍵は、Play アプリ署名に預けます。アップロード鍵をなくすと、自分では上げられなくなります。安全な場所に控えを置いてください。

## Release AAB

鍵が無いと、リリースの署名ができず `bundleRelease` は失敗します。

```bash
cd android-nishio-go
./gradlew bundleRelease
```

できたファイル:

`app/build/outputs/bundle/release/app-release.aab`

applicationId は `jp.ricepia.nishiogo` です。Play に一度出すと、この ID は変えられません。

`targetSdk` は 36（Android 16）です。Google Play が新しいアプリに求めている対象です（2026-12 時点）。`minSdk` は 26（Android 8.0）なので、Android 16 より前の端末にも入ります。

限界：Android Gradle Plugin は 8.7.3 のままで、これは compileSdk 35 までしか検証されていません。ビルドのたびに「We recommend using a newer Android Gradle plugin to use compileSdk = 36」の警告が出ます。抑止設定は入れていません。手元では `--offline` のデバッグビルドが通り、`aapt dump badging` で `targetSdkVersion 36` を確認しましたが、実機と Release AAB、Play の審査では未確認です。AGP を 8.9.1 以上に上げるには新しいプラグインの取得（ネット接続）が要ります。

## Play に出す

手順、掲載文、データの安全性、12人・14日のクローズドテストは `GOOGLE_PLAY_CONSOLE.md` に書いてあります。

このリポジトリから `ricepia.jp` や `go.ricepia.jp` へは出しません。
