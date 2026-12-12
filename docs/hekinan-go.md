# へきなんさんぽGO（碧南市版）の土台

あんじょうさんぽGO と同じ作りの、碧南市版の試作です（`docs/anjo-go.md` を参照）。
ページは `hekinan-go.html`、版ごとのファイルは `hekinan-go/` にあります。

- **主人公とセリフ**：安城版と同じ。あいちのかおりの こめつぶ、三河弁だけ、一人称なし、のんびり・平和（`hekinan-go/lines.js`）。
- **メインカラー**：海のあお（`hekinan-go/style.css`）。
- **地図の範囲**：碧南市の市域（`nishio-go/region.js` の `hekinan`）。南西 34.819, 136.943 〜 北東 34.937, 137.042。はじまりは碧南駅の西がわ。
- **名所24か所**（2026-12-02 に 無我苑・応仁寺・碧南中央駅・碧南市役所の 4か所を足した。運営者「碧南安城のドット絵が少ないので追加して」）：座標・説明・出典は `nishio-go/spots.json` の碧南の名所と同じ。
  碧南駅・碧南海浜水族館・碧南市臨海公園・碧南市明石公園・称名寺・海徳寺・九重味淋・碧南市藤井達吉現代美術館・大浜熊野大神社・あおいパーク・西方寺（清澤満之記念館）。
- **名所のドット絵**：はじめの 15か所は共通エンジンに専用の絵がある。あおいパークと西方寺の絵は 2026-12-01 に足した（参考にした写真は `docs/landmark-photos.md`）。
- **写真ドットの受け入れ**：安城版と同じ。`python3 tools/import-okazaki-photodots.py metadata.json converted/ --output hekinan-go`。
- **タイトルロゴ**：`python3 tools/make-logo-city.py --kana へきなんさんぽ --label へきなんさんぽGO --out hekinan-go/logo-title.svg`。

## 確かめ方

- `python3 -m pytest tests/test_hekinan_go.py`
- `python3 -m http.server 8000` を動かしてから `node tests/test_hekinan_go.cjs`、`node tools/playtest-hekinan-photodots.js`

## 共有用の画像

`hekinan-go/ogp.png`（1200×630）。ページの `og:image` と `twitter:image` は `https://go.ricepia.jp/hekinan-go/ogp.png`。

## まだないもの

- 写真ドット（0枚）

## 2026-12-02 に足した名所（5か所）

運営者「碧南安城のドット絵が少ないので追加して」。名所の絵は Wikimedia Commons の写真から作った（`nishio-go/art/spot/sources.json`）。説明の出典は、調べ役が検索の要約で確かめたもの（出典のページそのものは作業場から開けていない）。

- 旧大浜警察署：https://www.city.hekinan.lg.jp/soshiki/kyouiku/bunkazai/bunkazaikakari/bunkazaisisetu/1098.html
- 碧南市民図書館：https://www.library.city.hekinan.aichi.jp/facility/overview
- 妙福寺（志貴毘沙門天）：https://www.city.hekinan.lg.jp/soshiki/kyouiku/bunkazai/bunkazaikakari/1_6/13584.html
- 林泉寺：https://www.city.hekinan.lg.jp/soshiki/kyouiku/bunkazai/bunkazaikakari/1_6/13643.html
- 宝珠寺：https://www.hekinan-kanko.jp/saneiketsu/spot/
- 清浄院：https://www.ohama-teramachi.jp/about/
- 中山神明社：https://n-shinmeisya.jp/yui.htm
- 北新川駅：https://en.wikipedia.org/wiki/Kita_Shinkawa_Station

本伝寺は、座標が推定で、創建年が資料の要約どうしで食い違ったので見送った。

同じ日に、さらに 1か所（光輪寺）を足した。座標は Wikimedia Commons のカテゴリのページに出ている値。出典（検索が返した要約で確かめた。原文は直接は開けていない）：
- 光輪寺：https://www.city.hekinan.lg.jp/soshiki/kyouiku/bunkazai/bunkazaikakari/1_6/13583.html

## 写真ドットの 重ね描きは 共通の 1本（2026-12-03）

- 地図に 写真を 重ねる コードは `nishio-go/edition-photodots.js` の 1本（安城・碧南・岡崎で 同じ）。`hekinan-go/photodots.js` は 設定（置き場・版の 名前・市の 名前）だけ。
- 置き場の 決め方：① 写真の `name` が 名所の 名前と ぴったり 同じ（名所 ちょうど 1つ）→ ② 決まらない 写真 だけ、`hekinan-go/photodot-places.json`（`{ "ファイル名": [緯度, 経度] }`。今は 空）の 座標へ。部分一致では 広げない。
- 座標の 表に 書くのは、出典で 場所を 確かめた 写真 だけ。名前で 決まった 写真は 表が あっても 動かない。
- 見はり：`tests/test_edition_photodots_shared.py`

## 同時に 出す 写真は いちばん 近い 1枚（2026-12-03・設計の 見直し 8番）

- 前は はじまりの 駅に 写真が 4枚（特大）かたまって 出て、はじめての 行き先の 絵と 輪・「タップ！」の 手本に かぶって いた。
- 西尾版（店主指示 2026-12-02）と 同じ 決まりに そろえた：画面に 出すのは いま いる 所から いちばん 近い 1枚 だけ。大きさは マス 6.8個分（はば 45%・高さ 60% まで）。
- 手本の 指と「タップ！」の 札に かぶる 間は 出さない（動きだして 手本が 消えたら 出る）。
- 置き場（どの 写真が どの 名所か）と 1か所 4枚までの 回し方は 変えて いない。出て いない 写真は 一覧（photodots.html）で 見られる。
- 前と 後の 画面：`docs/shots/edition-photo-one-*.png`。実機では 未確認。
