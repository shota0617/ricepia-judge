# へきなんさんぽGO（碧南市版）の土台

あんじょうさんぽGO と同じ作りの、碧南市版の試作です（`docs/anjo-go.md` を参照）。
ページは `hekinan-go.html`、版ごとのファイルは `hekinan-go/` にあります。

- **主人公とセリフ**：安城版と同じ。あいちのかおりの こめつぶ、三河弁だけ、一人称なし、のんびり・平和（`hekinan-go/lines.js`）。
- **メインカラー**：海のあお（`hekinan-go/style.css`）。
- **地図の範囲**：碧南市の市域（`nishio-go/region.js` の `hekinan`）。南西 34.819, 136.943 〜 北東 34.937, 137.042。はじまりは碧南駅の西がわ。
- **名所15か所**（2026-12-02 に 無我苑・応仁寺・碧南中央駅・碧南市役所の 4か所を足した。運営者「碧南安城のドット絵が少ないので追加して」）：座標・説明・出典は `nishio-go/spots.json` の碧南の名所と同じ。
  碧南駅・碧南海浜水族館・碧南市臨海公園・碧南市明石公園・称名寺・海徳寺・九重味淋・碧南市藤井達吉現代美術館・大浜熊野大神社・あおいパーク・西方寺（清澤満之記念館）。
- **名所のドット絵**：15か所とも共通エンジンに専用の絵がある。あおいパークと西方寺の絵は 2026-12-01 に足した（参考にした写真は `docs/landmark-photos.md`）。
- **写真ドットの受け入れ**：安城版と同じ。`python3 tools/import-okazaki-photodots.py metadata.json converted/ --output hekinan-go`。
- **タイトルロゴ**：`python3 tools/make-logo-city.py --kana へきなんさんぽ --label へきなんさんぽGO --out hekinan-go/logo-title.svg`。

## 確かめ方

- `python3 -m pytest tests/test_hekinan_go.py`
- `python3 -m http.server 8000` を動かしてから `node tests/test_hekinan_go.cjs`、`node tools/playtest-hekinan-photodots.js`

## まだないもの

- OGP の画像（`tools/make-ogp-city.py` が使う文字の形が作業場所になく、作れなかった。`og:image` は入れていない）
- 写真ドット（0枚）
