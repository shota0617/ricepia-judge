# へきなんさんぽGO（碧南市版）の土台

あんじょうさんぽGO と同じ作りの、碧南市版の試作です（`docs/anjo-go.md` を参照）。
ページは `hekinan-go.html`、版ごとのファイルは `hekinan-go/` にあります。

- **主人公とセリフ**：安城版と同じ。あいちのかおりの こめつぶ、三河弁だけ、一人称なし、のんびり・平和（`hekinan-go/lines.js`）。
- **メインカラー**：海のあお（`hekinan-go/style.css`）。
- **地図の範囲**：碧南市の市域（`nishio-go/region.js` の `hekinan`）。南西 34.819, 136.943 〜 北東 34.937, 137.042。はじまりは碧南駅の西がわ。
- **名所11か所**：座標・説明・出典は `nishio-go/spots.json` の碧南の名所と同じ。
  碧南駅・碧南海浜水族館・碧南市臨海公園・碧南市明石公園・称名寺・海徳寺・九重味淋・碧南市藤井達吉現代美術館・大浜熊野大神社・あおいパーク・西方寺（清澤満之記念館）。
- **名所のドット絵**：はじめの9か所は共通エンジンに専用の絵がある。あおいパークと西方寺は専用の絵がまだなく、分類ごとの絵で出る。専用の絵を描くには、見た目の参考にする写真（出典つき）がいる（`docs/landmark-photos.md` の決まり）。
- **写真ドットの受け入れ**：安城版と同じ。`python3 tools/import-okazaki-photodots.py metadata.json converted/ --output hekinan-go`。
- **タイトルロゴ**：`python3 tools/make-logo-city.py --kana へきなんさんぽ --label へきなんさんぽGO --out hekinan-go/logo-title.svg`。

## 確かめ方

- `python3 -m pytest tests/test_hekinan_go.py`
- `python3 -m http.server 8000` を動かしてから `node tests/test_hekinan_go.cjs`、`node tools/playtest-hekinan-photodots.js`

## まだないもの

- OGP の画像（`tools/make-ogp-city.py` が使う文字の形が作業場所になく、作れなかった。`og:image` は入れていない）
- あおいパーク・西方寺の専用のドット絵
- 写真ドット（0枚）
