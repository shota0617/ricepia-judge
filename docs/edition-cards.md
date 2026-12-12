# まちの 版（安城・碧南・岡崎）の ご当地カード・変身・まちの 音

店主 2026-12-08「安城岡崎碧南なども名所カードを充実させる」「米粒の変身をインパクトあるものに。カードをゲットした時のアクションもインパクトあるものに」「ゆかりのあるBGMとゆかりのある変身も追加」。

## カード
- 3つの 版でも `nishio-go/gotouchi-cards.js` を 読みこむ。カードは 版ごとの `photodots.json`、保存は `<id>-go:nsg_gotouchi`。
- 帯に 🃏 の ボタン（取った 数）。押すと アルバム。

## 変身
- お米の 形は 変えない。かぶりものを 重ねる だけ。
- まちの 版 だけの 絵 6つ（`nishio-go/rice-henshin-city.png`・`tools/make-rice-henshin.py` で 作る。字・紋・ロゴなし）。
  - 岡崎：名前に「味噌」→ 石を つんだ みそおけ（カードの 写真「味噌の重石」「八丁味噌の蔵」に うつって いる）／「藤川宿」「東海道」→ 旅の かさ
  - 安城：「安城駅」→ 七夕の ささ（安城七夕まつりの 会場。出典は `anjo-go/matsuri.js`）／「デンパーク」→ 風車
  - 碧南：「水族館」→ 魚／「味淋」→ とっくり
- 変わる しゅんかん：1.2秒。光の 玉・2.6倍から 落ちて はずむ・光の すじ 12本・輪 2つ・星 12こ・音。遊びは 止めない。動きを へらす 設定 では 出さない。

## カード GET
- 回りながら 飛び出す・画面の 光・紙ふぶき 18こ・カードの きらり・短い ふるえ（30ms）。さわれない（pointer-events:none）。動きを へらす 設定 では こさ だけ。

## まちの 音
- 曲（この ゲームの ために 作った しらべ）の 上に 小さく 重ねる：安城＝星の ような 高い 音／碧南＝波／岡崎＝遠くの 花火（花火大会の 出典は `okazaki-go/matsuri.js`）。
- 本物の 曲（民謡 など）は、楽ふを 確かめられない ので 入れて いない。
- 🔇 の とき は 鳴らさない（西尾：`nsg_bgm`、まちの 版：`<id>-go:bgm`）。

## 出典（2026-12-08 に 検索の 結果で 確かめた）
- デンパークの シンボルは 高さ 19m の デンマーク風車：Aichi Now https://aichinow.pref.aichi.jp/spots/detail/121/
- 九重味淋は 碧南市浜寺町の みりんの 蔵元：Aichi Now https://aichinow.pref.aichi.jp/spots/detail/2731/

## サイトの プレイ画像
- `<id>-go/shots/play.webp`（1280×720）を、カードGET と 変身の 画面に 差しかえた（店主 2026-12-08「この感じでサイトにもプレイ画像を載せる」）。ricepia.jp の ゲームの カードは この 絵を go.ricepia.jp から 読むので、ricepia.jp への アップロードは いらない。
- 撮り方：640×360（2倍）で 版を 開き、きょうの カードの 場所へ お米を 置いて 0.5秒 後。

## プレミアムの 絵（まちの 版）
店主 2026-12-08「岡崎、安城、碧南にもプレミアムの絵を追加して」。絵は `<id>-go/premium/`（880×880）。もとの 写真（Wikimedia Commons）を 四角に 切り、色を 少し 整えた。表は `gotouchi-cards.js` の `PREMIUM_ED`。配置マップにも 出る。
- 岡崎：岡崎城（Keep_tower_of_Okazaki_Castle.jpg・長岡外史・CC BY-SA 3.0）
- 安城：デンパーク（Den_park3.jpg・Bariston・CC BY-SA 4.0）
- 碧南（運営者 2026-12-08「もっと有名なところをリッチカードを追加」。4枚）：
  - 碧南海浜水族館（Hekinan_Seaside_Aquarium_250729.jpg・Totti・CC BY-SA 4.0）
  - 九重味淋（Kokonoe_Mirin_Head_Office.JPG・Abasaa・Public domain）
  - 明石公園の 観覧車（Hekinan_City_Akashi_Park.jpg・愛知の暇人・CC0）
  - 臨海公園の クジラ（Hekinan-Rinkai-park-004.jpg・HQA02330・CC BY-SA 4.0）
- 作り方（運営者 2026-12-08「このリッチカードを作成するスクリプト言語を一から作成」）：台本 `tools/rich-cards.txt`（まち・カード・写真・切る・色・明暗）を `python3 tools/make-rich-cards.py` が 読んで 絵を 作る。`--check` は 網を 使わず、台本・絵・ゲームの 表が そろって いるか を 見る。写真は その カードの 出典と 同じ もの で ないと 止まる。ゲームの 表（`PREMIUM_ED`）は 手で 足す（`--check` が 足し忘れを 知らせる）。
- 写真の 取り方：Wikimedia Commons は 名のらない 機械を ことわる（429）。運営者の 許し（2026-12-08）で、サイト名（go.ricepia.jp）だけ を 名のって、きまった 大きさ（1280px）の 絵を 間を あけて 取る。`thumb.wikimedia.org` は 作業場の 網で 止まる ので `upload.wikimedia.org` の 同じ 道を 使う。
- なじみの 場所（運営者 2026-12-09「4地域の、おなじみの場所をリッチカードで追加」。11枚。出典は どれも Wikimedia Commons）：
  - 岡崎：八丁味噌の蔵（Hatcho-Miso-Kakukyu-1.jpg・Evelyn-rose・CC0）／岡崎公園の 大手門（Okazaki-Park-Otemon-1.jpg・Evelyn-rose・CC0）／大樹寺の 山門（Daiju-ji_Temple_Sammon_01,_Kamoda-cho_Okazaki_2019.jpg・Tomio344456・CC BY-SA 4.0）／東岡崎駅（Higashi-Okazaki-Station-1.jpg・Evelyn-rose・CC0）
  - 安城：三河安城駅（Mikawa-Anjō_Station.jpg・EXECUTOR・CC0）／丈山苑（Anjo-Jozanen-2.jpg・Evelyn-rose・CC0）
  - 碧南：藤井達吉現代美術館（Hekinan_City_Tatsukichi_Fujii_Museum_of_Contemporary_Art_01.JPG・Abasaa・Public domain）／碧南駅（MT-Hekinan_Station-Building_7-1.jpg・ButuCC・CC BY-SA 4.0）／あおいパーク（Aoipark1.JPG・Bariston・CC BY-SA 4.0）
  - 西尾：名鉄 西尾駅の 赤い 電車（Meitetsu_3609_at_Nishio_Station.jpg・Suikotei・CC BY-SA 4.0）／稲荷山茶園公園（Inariyama_Tea_Garden_Park_ac_(1).jpg・Asturio Cantabrio・CC BY-SA 4.0）／一色さかな広場（Isshiki-Sakana-Hiroba-003.jpg・HQA02330・CC BY-SA 4.0）／愛知こどもの国の 蒸気機関車 C11 296（C11-296-Aichi-Kodomo-no-kuni-001.jpg・HQA02330・CC BY-SA 4.0）／西尾城 鍮石門（Nishio-cjk-gate.jpg・名古屋太郎・CC BY-SA 3.0）／華蔵寺 山門（Kezouji1.jpg・Bariston・CC BY-SA 4.0）／西尾城 二之丸 丑寅櫓（Ninomaru-Ushitora-Yagura-2.jpg・Evelyn-rose・CC0）／岩瀬文庫 旧書庫（Iwase_Bunko_Library_old_book_storage_ac.jpg・Asturio Cantabrio・CC BY-SA 4.0）／旧近衛邸から 見る 西尾城（NIshio-Castle-4.jpg・Evelyn-rose・CC0）／西福寺 鐘楼（Saihukuji2.jpg・Bariston・CC BY-SA 4.0）／養寿寺 鐘楼門（Yoju-ji_Nishio_2026-06_ac_(2).jpg・Asturio Cantabrio・CC BY-SA 4.0）／佐久島 東港の 船（Hamakaze_in_Sakushima_East_Port_ac.jpg・ブルーノ・プラス・CC BY 4.0）／西尾市資料館（Nishio_City_Museum_2024-05_ac_(1).jpg・Asturio Cantabrio・CC BY-SA 4.0）／西尾の 茶畑（Nishio_tea_plantations_2011-05.JPG・At by At・CC BY-SA 3.0）／西尾城 本丸丑寅櫓（Nishio-Castle-2.jpg・Evelyn-rose・CC0）／黄金堤の 桜（Koganezutsumi2.jpg・Bariston・CC BY-SA 4.0）／幡頭神社 拝殿（Hazu-jinja_(Nishio),_haiden.jpg・Saigen Jiro・CC0）／佐久島 筒島弁財天（Sakushima_Tsutsushima_Benzaiten_ac_(1).jpg・Asturio Cantabrio・CC BY-SA 4.0）／梶島（Kaji_Island.JPG・Alpsdake・CC BY-SA 4.0）／正法寺の 鐘楼（Shobo-ji_Kira_bell_tower_ac_(1).jpg・Asturio Cantabrio・CC BY-SA 4.0）／徳雲寺 弁天堂（Tokuun-ji_Bentendo_ac_(2).jpg・Asturio Cantabrio・CC BY-SA 4.0）／一色港 佐久島行き 船のりば（Ishikiko.jpg・ブルーノ・プラス・CC BY-SA 4.0）／三河一色 諏訪神社 拝殿（Mikawa_Isshiki_Suwa-jinja_Shrine_ac_(2).jpg・Asturio Cantabrio・CC BY-SA 4.0）／御剱八幡宮（Mitsurugi-hachimangu_ac_(1).jpg・Asturio Cantabrio・CC BY-SA 4.0）／三水亭の 庭の 滝（Sansuitei-Fall-002.jpg・HQA02330・CC BY-SA 4.0）／沖島（Oki_Island_(Aichi)_s2.JPG・Alpsdake・CC BY-SA 4.0）／沖島灯台（Lighthouse_of_Oki_Island_(Aichi).JPG・Alpsdake・CC BY-SA 4.0）／おもちゃ館（Nishio_City_Library_Omocha-kan_2022-01_ac.jpg・Asturio Cantabrio・CC BY-SA 4.0）
- 序盤の 名所（店主 2026-12-09「これだと何だかわからないので、リッチカードに変更。」。3DCG カード 35枚は 外して、写真の リッチカード 9枚に した。出典は どれも Wikimedia Commons）：
  - 岡崎：籠田公園（Okazaki_Kagoda_Park_2020-10_ac_(2).jpg・Asturio Cantabrio・CC BY-SA 4.0）／松應寺（Okazaki-Shououji-1.jpg・Evelyn-rose・CC0）
  - 安城：不乗森神社の 二の鳥居（Norazunomori-jinja_2nd_torii_ac.jpg・Asturio Cantabrio・CC BY-SA 4.0）／新安城駅の 南口（SHIN_ANJO_STATION_south_entrance.jpg・PekePON・CC BY-SA 3.0）
  - 碧南：旧大浜警察署（Former_Ohama_Police_Station_2020_ac_(1).jpg）／碧南市役所（Hekinan_City_Hall_2023-12_ac_(1).jpg）／清浄院（Ohama_Shojo-in_ac_(1).jpg）／妙福寺（Shiki-Bishamonten_ac_(1).jpg）── 4枚とも Asturio Cantabrio・CC BY-SA 4.0／林泉寺（Rinsen-ji-Hekinan-006.jpg・HQA02330・CC BY-SA 4.0）
- まだ（取りすぎ の 制限で 取れなかった）：安城駅の デッキ・称名寺・ヴェルサウォーク西尾。保留：本證寺（Anjo-Honshoji-4.jpg は 子どもが 大きく うつる ので 大きな 絵に しない。別の 写真で）。

## プレミアムご当地カード 第2バッチ（実写補正版、2026-12-09）
店主「ゲーム組み込み公開して」。台帳は 作業場の `openai_card_lab/batch2/batch2_list.md`（38件）。絵は もとの 写真を 実写の まま 明るく 鮮明に 整えた もの（880×880）。組み込みは いままでの 仕組み（`PREMIUM`／`PREMIUM_ED` と `<版>-go/premium/`）に 乗せた だけ。
- 新しく プレミアムに した（12枚）：西尾＝金蓮寺弥陀堂・幡頭神社／安城＝デンパーク（Anjo-Denpark-1）・丈山苑（Anjo-Jozanen-1）・アンフォーレ・安城七夕まつり・安祥城址・堀内公園・安城公園／碧南＝碧南海浜水族館（HEKINAN SEA SIDE AQUARIUM）・臨海公園（Hekinan-Rinkai-park-001）・藤井達吉現代美術館（HEKINAN CITY…の 写真）
- 絵を 第2バッチの 補正版に 差しかえた（7枚。もとの 写真は 同じ）：西尾＝稲荷山茶園公園／岡崎＝岡崎城・八丁味噌の蔵・東岡崎駅／碧南＝九重味淋・明石公園・あおいパーク。`tools/make-rich-cards.py` を 回すと 切り抜き版に もどる。
- もう プレミアムが あるので 入れなかった（2件）：岡崎＝大樹寺（別の 写真の 三門で プレミアム済み）／碧南＝毘沙門さん（妙福寺として プレミアム済み）
- まだ（17件）：その 写真の 写真ドットが まだ 登録されて いないので、カードに できなかった。写真ドットの 登録（ドット化と 配置）が 先：西尾＝前島・三ヶ根山スカイライン・道の駅にしお岡ノ山・憩の農園／岡崎＝滝山寺・藤川宿・NEKKO OKAZAKI・オトリバーサイドテラス・正願寺・東公園のゾウふじ子・家康館／安城＝ららぽーと安城・マーメイドパレス・油ヶ淵水辺公園／碧南＝広藤園・白しょうゆ（ヤマシン醸造）。本證寺は 保留の まま（第2バッチの 写真 Anjo-Honshoji-1.jpg も 人が 多く うつる。人の いない 写真で）。

## プレミアムご当地カード 第1バッチ組み込み（2026-12-12）
第1バッチ（openai_card_lab/batch1、No.008–027 の 実写補正版）の うち、残って いた 12件を 第2バッチと 同じ やり方で 組み込み（絵は 補正版を 880×880 の JPEG に して `nishio-go/premium/` へ、表は `PREMIUM` に 足す。西尾の プレミアムは 37 → 49枚）。
- 米津駅（Aichi_Nishio_s20260610_150253・円周率３パーセント・CC BY-SA 4.0）／こどもの国駅（MT-Kodomonokuni-station-platform-001・HQA02330・CC BY-SA 4.0）／苅宿の大仏（Kariyado_daibutu・HQA02330・CC BY-SA 4.0）／一色大提灯祭り（一色大提灯祭り_愛知県西尾市一色町_-_panoramio_11_・gundam2345・CC BY 3.0）／鳥羽の火祭り（鳥羽神明社_愛知県幡豆郡幡豆町鳥羽_-_panoramio_2_・gundam2345・CC BY 3.0）／ヴェルサウォーク西尾（Versa_Walk_Nishio・Kiyok・CC BY-SA 4.0）／炭火職人 うなみ（Aichi_Nishio_c20260505_1602b・円周率３パーセント・CC BY-SA 4.0）／西尾市立図書館（Nishio_City_Library_2022-01_ac_1_・Asturio Cantabrio・CC BY-SA 4.0。おもちゃ館とは 別の 写真）／平原の滝（平原の滝・Onaonan・CC BY-SA 3.0）／正法寺古墳（160227_Whole_view_of_Shoboji_Kofun・名古屋太郎・CC BY-SA 3.0。正法寺の 鐘楼とは 別の 写真）／佐久島しおさい学校（Nishio-City-Sakushima-Shiosai-School-1・Evelyn-rose・CC0）／井桁屋公園 抹茶色ポスト（Nishio_Igetaya_Park_Postbox_ac・Asturio Cantabrio・CC BY-SA 4.0）
- 第1バッチの 残り 8件（二の丸丑寅櫓・旧近衛邸・御剱八幡宮・華蔵寺・一色さかな広場・沖島灯台・茶畑・C11）は、すでに プレミアム化 ずみ（同じ 写真の リッチカード版、または 別の 写真で）なので 入れて いない。

## まだ
- 実機では 未確認。よこ画面では カードが「タップ！」の 札に かかる ことが ある（岡崎の 絵で 見えた）。

## 4市の出発カードとアルバム（2026-12-12）

- 西尾・岡崎・安城・碧南で「出発の１枚」を地図左側に表示。初回は今日の行き先を考慮して選んだ最初のプレゼントと同じ絵。再訪時は出発点から5マス以内で開始した場合、近くの未取得カードを1枚紹介する。タップしても、本来の場所へ歩いても集められる。出発点から離れると通常表示に戻る。
- 一覧はスマホの縦画面では幅に応じて2〜3列。横画面では操作欄とカードを左右に分ける。集めた配置済みのカードを開くと表に絵と番号、裏に名所の情報、地図上の位置、集めた日が出る。撮影者・出典は操作欄に残す。
- 岡崎の追加分は既存の写真台帳のファイル名と名所台帳の位置を対応させた。岡崎城関連31枚、龍城神社2枚、カクキュー1枚、まるや2枚。絵図や商品は関連する名所・蔵で集める。表示する位置はゲーム上の名所の位置で、撮影地点を表すものではない。
- 確認は `tests/test_rich_dot_departure.py` と `tools/playtest-gotouchi-album.js`。既存の画像名・取得記録・番号の決め方はそのまま。
