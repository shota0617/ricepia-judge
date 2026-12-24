# ricepia.jp トップページの更新

ricepia.jp（さくらのレンタルサーバ）の `www/index.html` に、にしおさんぽGO のお知らせ欄（`game-section.html`）と、トラクターで田んぼを耕そう のお知らせ欄（`tractor-section.html`）を入れます。

| ファイル | 中身 |
| --- | --- |
| `game-section.html` | にしおさんぽGO のお知らせ欄。「動画で見る らいすぴあ」の欄のすぐ上に入れる |
| `tractor-section.html` | トラクターのゲーム（go.ricepia.jp/tractor.html）のお知らせ欄。にしおさんぽGO の欄のすぐ下に入れる。絵は go.ricepia.jp/tractor/shots/ |
| `current.html` | 公開中のトップページを保存したもの（`.github/workflows/ricepia-jp-snapshot.yml` が保存） |
| `index.html` | `current.html` にお知らせ欄を入れた案（`python3 tools/build-ricepia-jp.py` で作る）。確認用で、手でアップロードするときはこれを使う |
| `x-ads-snippet.html` | X広告の基本ピクセル（`rnh8t`）と、価格表クリック・LINEクリックの計測。`python3 tools/inject-ricepia-x-ads.py` が各HTMLの `<head>` に1回だけ入れる |
| そのほかの HTML | 公開中の ricepia.jp のページ写し（トップ以外）。上げるときはサーバーの同じパスへ置く |
| `llms.txt` | AI検索向けの店舗案内。上げるときは `www/llms.txt` |
| `sitemap.xml` | 公開ページのサイトマップ。上げるときは `www/sitemap.xml` |

## いまの作り（2026-12-01 から）

公開中のトップページは、ゲームの紹介が「らいすぴあのゲーム」の欄（`<!-- games-compact:start` 〜 `games-compact:end -->`。にしおさんぽGO のカード1枚。2026-11-29 店主決定）になっている。
`tools/build-ricepia-jp.py` は、その欄の にしおさんぽGO のカードのすぐ下に `games-city.html`（あんじょうさんぽGO・へきなんさんぽGO のカード。2026-12-01 店主「安城碧南も公開」）を入れる。ほかの所は変えない。
欄の形が変わっているときは、何も書かずに止まる。上の表の `game-section.html`・`tractor-section.html`（前の大きなお知らせ欄）は、もう入れない（ファイルは残してある）。`current.html` は古い写しで、いまの作りとは合わない。

3枚とも、名前は各版のタイトルロゴ、カードの右がわ（名前・説明・「あそぶ」）は各版のメインカラーで ぬる（西尾＝緑 #2f5d3a、安城＝稲穂のこがね色 #e6ad2e、碧南＝海のあお #1d5f8f。2026-12-01 店主「西尾散歩もタイトルロゴを。それぞれメインカラーを」「メインカラーはっきりつける」）。にしおさんぽGO のカード（欄の 1枚め）は、道具が `games-nishio.html` に まるごと 置きかえる（絵と「あそぶ」の行き先は 変えない）。

カードの絵は go.ricepia.jp の `anjo-go/shots/play.webp`・`hekinan-go/shots/play.webp`。にしおさんぽGO の絵も go.ricepia.jp の `nishio-go/shots/play.webp`（2026-12-08 店主「西尾版の絵も変更して」。前は サーバーの `games_nishio_play.webp`）。カードだけ消すときは、`<!-- games-city:start` から `<!-- games-city:end -->` までを消す。

## GitHub Actions でアップロードする

`.github/workflows/ricepia-jp.yml` が FTPS でつなぎます。シークレット `SAKURA_FTP_SERVER`・`SAKURA_FTP_USER`・`SAKURA_FTP_PASSWORD` が必要です。

1. このフォルダを変えてプッシュすると、サーバーのいまの `index.html` をダウンロードしてログに出します（サイトは変わりません）。
2. `deploy.txt` に `deploy` と書いてプッシュしたときだけ、ダウンロードした `index.html` にお知らせ欄を入れてアップロードします。元のファイルはサーバーに `index.html.bak-日時` として残します。このとき、公開中トップに X広告タグが無ければ `tools/inject-ricepia-x-ads.py` が入れ、`tools/apply-ricepia-jp-home-seo.py` が alt・FAQ・JSON-LD を揃えます。古い `ricepia-jp/index.html` では上書きしません。あわせて、トップ以外の公開HTMLと `llms.txt`・`sitemap.xml` も同じパスへ上げます。`deploy.txt` に `deploy` と書かない限り、サイトは変わりません。

さくらの「国外IPアドレスフィルタ」が有効だと、GitHub（海外のサーバー）からの FTP は止められます（あいさつ「220」の直後に切られる）。そのときは、アップロードする間だけフィルタを「無効」にする（さくらのコントロールパネル →「セキュリティ」→「国外IPアドレスフィルタ」。終わったら「有効」に戻す）か、さくらのファイルマネージャーで `index.html` を手で置き換えます。

## 米づくり365 の転送（ricepia.jp/kome365/ → go.ricepia.jp/kome365/）

2026-11-07 店主の判断で、米づくり365 の正式なアドレスを go.ricepia.jp/kome365/ にした。ricepia.jp/kome365/ 以下は、パスとクエリをそのままに 301 で転送する。

1. さくらの「国外IPアドレスフィルタ」を一時的に「無効」にする
2. GitHub の Actions →「ricepia.jp kome365 redirect」→「Run workflow」（main）
3. `www/kome365/.htaccess` が上がり、転送を確かめる（だめなら自動で元に戻す。元の .htaccess があれば `.htaccess.bak-日時` に残す）
4. フィルタを「有効」に戻す

元に戻すときは、サーバーの `www/kome365/.htaccess` を消す（古いゲームのファイルはサーバーに残してある）。

## 元に戻す

サーバーの `www/index.html.bak-日時` を `www/index.html` に名前を戻します。お知らせ欄だけ消すときは、`<!-- nishio-go:start` から `<!-- nishio-go:end -->` まで（トラクターは `<!-- tractor:start` から `<!-- tractor:end -->` まで）を消します。

## 記録

- 2026-12-01 14:33：「らいすぴあのゲーム」の欄に、あんじょうさんぽGO・へきなんさんぽGO のカード（タイトルロゴ入り）を入れてアップロード（元のファイルは `www/index.html.bak-20261201-143314`）。店主が 国外IPアドレスフィルタを一時的に無効にし、作業ブランチの `deploy.txt` で GitHub Actions を手で動かした（run 46583631323。main には `deploy.txt` を入れていない）
- 2026-12-01 15:43：3枚のカードを、タイトルロゴ（西尾も）と各版のメインカラー（カードの右がわを ぬる）にしてアップロード（元のファイルは `www/index.html.bak-20261201-154339`。run 46592546275）。その前の 15:27 の実行（run 46590512182）は、国外IPアドレスフィルタが有効で FTP につながらず、何も変えずに止まった

- 2026-10-16 17:03：お知らせ欄を入れてアップロード（元のファイルは `www/index.html.bak-20261016-170334`）。アップロード後は `deploy.txt` を消してある（ふだんはフィルタを有効にしておくので、確認だけの実行で FTP につながらなくても失敗にしない）。
- 2026-10-22 14:04：お知らせ欄を「スマホを傾けて、お米を転がすゲーム。」に書きかえてアップロード（元のファイルは `www/index.html.bak-20261022-140428`）。国外IPアドレスフィルタを一時的に無効にし、作業ブランチに `deploy.txt` を置いて GitHub Actions を手で動かした（main には `deploy.txt` を入れていない）。終わったらフィルタを有効に戻す
- 2026-10-22 15:05：お知らせ欄に「😆 表情が かわる お米」と表情のことを足してアップロード（元のファイルは `www/index.html.bak-20261022-150532`）。前回と同じく、作業ブランチの `deploy.txt` で GitHub Actions を手で動かした
- 2026-10-24 10:37：お知らせ欄を めいろの説明・写真と新しいタイトルロゴに書きかえてアップロード（元のファイルは `www/index.html.bak-20261024-103724`）。国外IPアドレスフィルタを一時的に無効にし、作業ブランチの `deploy.txt` で GitHub Actions を手で動かした。終わったらフィルタを有効に戻す
- 2026-10-24 11:21：お知らせ欄を「スマホを傾けて、お米を転がす西尾の めいろ。」に書きかえてアップロード（元のファイルは `www/index.html.bak-20261024-112105`）。前回と同じく、作業ブランチの `deploy.txt` で GitHub Actions を手で動かし、終わったら `deploy.txt` を消した（main には入れていない）
- 2026-10-29 10:31：お知らせ欄の めいろ図の 写真（roll.webp）を「めいろで ゴールへ」（meiro-board.webp）に差し替えてアップロード（元のファイルは `www/index.html.bak-20261029-103106`）。ゴールまでの めいろ図を ゲームから なくしたため。国外IPアドレスフィルタを一時的に無効にし、作業ブランチの `deploy.txt` で GitHub Actions を手で動かし、終わったら `deploy.txt` を消した（main には入れていない）。フィルタは 運営者が 有効に 戻した
- 2026-11-07 10:08：米づくり365 の転送（`www/kome365/.htaccess`）を GitHub Actions「ricepia.jp kome365 redirect」で上げた（run 42322323018）。`https://ricepia.jp/kome365/?from=check` → 301 → `https://go.ricepia.jp/kome365/?from=check`、転送先は 200。トップ（ricepia.jp/）と /pt/ は 200 のまま。元の `.htaccess` は無かった
