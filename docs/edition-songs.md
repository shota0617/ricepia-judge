# さんぽGO 3市のBGM

市内で演奏されたり、公園で流れたりするおなじみの旋律を選んだ。市の公式の歌ではない。録音・歌詞・既存の伴奏は使わず、主旋律にゲーム用の低音とお祭りの音を合わせてWeb Audioで演奏する。

| 版 | 曲と地元での例 | 主旋律の確認先 |
| --- | --- | --- |
| 岡崎 | 「さくらさくら」日本古謡。[市内の小学校の箏体験](https://cms.oklab.ed.jp/el/tokiwahigashi/index.cfm/1%2C4305%2C19%2C162%2Chtml)と[岡崎の桜まつり](https://okazaki-kanko.jp/feature/sakuramaturi/top/)にちなむ。最後の2小節は折り返し用に加えた。 | [文部省『うたのほん 下』8–9頁](https://upload.wikimedia.org/wikipedia/commons/c/c5/NDL1083480_%E3%81%86%E3%81%9F%E3%81%AE%E3%81%BB%E3%82%93_%E4%B8%8B.pdf#page=7) |
| 安城 | 「たなばたさま」下總皖一作曲。[安城七夕まつり](https://www.city.anjo.aichi.jp/tanoshimu/kanko/tanabata.html)での[演奏者の記録](https://ameblo.jp/shisyun/entry-12815240746.html)。 | [同書18–19頁](https://upload.wikimedia.org/wikipedia/commons/c/c5/NDL1083480_%E3%81%86%E3%81%9F%E3%81%AE%E3%81%BB%E3%82%93_%E4%B8%8B.pdf#page=12) |
| 碧南 | 「夕焼小焼」草川信作曲。[明石公園のからくり時計](https://www.akashi-park.jp/custom.html)の夕方の曲。細かい付点はゲームの拍に合わせた。 | [河合楽器の資料106頁](https://www2.kawai.co.jp/download_demo/product/ep/manual/PN4_200503.pdf#page=106) |

[文化庁の保護期間の説明](https://www.bunka.go.jp/seisaku/chosakuken/hokaisei/kantaiheiyo_chosakuken/1411890.html)を参照。日本古謡と、[下總皖一](https://www.pref.saitama.lg.jp/documents/254935/ongakusyour6.pdf)（1962年没）、[草川信](https://kotobank.jp/word/%E8%8D%89%E5%B7%9D%E4%BF%A1-1071464)（1948年没）の旋律を使用。

各市の `matsuri.js` で、冒頭の32きざみの後に `more` を順に演奏する。各節は8分音符32個分。0は新しく音を鳴らさない位置。星・花火・波の音と、会場に近づくと重なる祭りの音は各節に共通。音の設定は各市ごとに端末に残る。テストは `tests/test_edition_matsuri.py` と `tools/playtest-edition-matsuri.js`。
