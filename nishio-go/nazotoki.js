// まちの なぞとき（運営者の声「マップ上を歩いてヒントを集めて謎を解く。地元ならではの謎」「相当な謎を解かないといけない、結構なハードル」2026-12-17、
//   「西尾さんぽGOの謎の導入は、順次進めて」「景品は今のところなしで」2026-12-18）
// ・名所に 着く（チェックインで きろくに 入る）と、その 名所の ヒントの 札が 手に 入る。札は 次の 場所を 指す。
// ・指された 場所に 着くと、こたえを 書ける。こたえは 現地の 札や 展示で 見つかる もの（現地に 書いて あるかは 要確認の ものが ある）。
// ・4つの こたえの 1文字ずつを ならべかえて 合言葉。合言葉が わかると「なぞとき証」。そのあと 裏の なぞ 4問。
// ・景品は いまは なし。足す ときは PRIZE に 書くと、なぞとき証の 窓に 出る（受けとり方は 運営者が 決める）。
// ・ポイントは つけない。ほかの 人と くらべない（数は 自分の 進み だけ）。記録は localStorage（nsg_nazo_<版>）。
// ・町ごとに 順に 入れる：西尾（お店の版・西尾市版）、安城、岡崎、碧南。
// ・はじまりは マップの 上（運営者の声「アルバムとかではなくて、マップ上に自然に始まるようにしたい」2026-12-18）：
//   ヒントの ある 名所に 近づくと「なにか ありそう」と 知らせ、着くと ヒントを 小さく 知らせる。窓は 自分で 開く。
//   マップの 左上に「🔎 なぞ」の 札が 出て、いつでも ひらける（きろく の 札は のこす）。
// ・西尾市版（?ed=city）は 店を 出さない きまり なので、なぞにも お店は 出さない。
(() => {
  'use strict';
  const PRIZE = null;   // 例：{ main: 'お米 2合', ura: '精米ファイター タオル', how: '…' }。null の あいだは 景品の 文を 出さない

  // 出典（事実の もと）。現地の 札・展示に こたえが 書いて あるかは、check に 書いた とおり 要確認
  const SRC = {
    castle: ['西尾城と旧近衛邸（Aichi Now）', 'https://aichinow.pref.aichi.jp/spots/detail/213/'],
    jisso: ['実相寺（旅する愛知）', 'https://tabi-mag.jp/ai0369'],
    kogane: ['黄金堤（旅する愛知）', 'https://tabi-mag.jp/ai0360/'],
    chochin: ['三河一色大提灯まつり（旅する愛知）', 'https://tabi-mag.jp/mikawaissiki-chochin/'],
    iwase: ['西尾市岩瀬文庫（インターネットミュージアム）', 'https://www.museum.or.jp/museum/11501'],
    // 安城（出典は anjo-go/spots.json の 名所の src と 同じ）
    a_station: ['安城七夕まつり（Aichi Now）', 'https://aichinow.pref.aichi.jp/events/detail/136/'],
    a_park: ['安城桜まつり（Aichi Now）', 'https://aichinow.pref.aichi.jp/events/detail/1299/'],
    a_den: ['デンパーク（愛知県の資料）', 'https://www.pref.aichi.jp/uploaded/attachment/554128.pdf'],
    a_meiji: ['明治川神社（安城市の資料）', 'https://www.city.anjo.aichi.jp/shisei/shisetsu/kyoikushisetsu/documents/2tokaidotokamakurakaido.pdf'],
    a_honsho: ['本證寺境内（文化遺産オンライン）', 'https://online.bunka.go.jp/heritages/detail/278366'],
    a_castle: ['安祥城址（安城市の資料）', 'https://www.city.anjo.aichi.jp/shisei/shisetsu/kyoikushisetsu/documents/ieyasukankokaido.pdf'],
    a_horiuchi: ['堀内公園（Aichi Now）', 'https://www.aichinow.pref.aichi.jp/spots/detail/2472/'],
    a_shinkansen: ['三河安城駅（旅する愛知）', 'https://tabi-mag.jp/mikawaanjost/'],
    a_jozan: ['丈山苑（Aichi Now）', 'https://aichinow.pref.aichi.jp/spots/detail/122/'],
    // 岡崎（出典は okazaki-go/spots.json の 名所の src と 同じ）
    o_daiju: ['大樹寺（Aichi Now）', 'https://aichinow.pref.aichi.jp/spots/detail/38/'],
    o_kakukyu: ['八丁味噌の蔵 カクキュー（Aichi Now）', 'https://aichinow.pref.aichi.jp/spots/detail/1818/'],
    o_tatsumi: ['竜美ヶ丘公園（岡崎市）', 'https://www.city.okazaki.lg.jp/shisei/machi/1002990/1012419/1003024.html'],
    o_sugo: ['菅生神社（岡崎おでかけナビ）', 'https://okazaki-kanko.jp/point/496'],
    o_tatsuki: ['龍城神社（岡崎おでかけナビ）', 'https://okazaki-kanko.jp/point/6'],
    o_bashi: ['桜城橋（岡崎おでかけナビ）', 'https://okazaki-kanko.jp/point/3741'],
    o_statue: ['徳川家康公像（岡崎おでかけナビ）', 'https://okazaki-kanko.jp/point/3605'],
    o_ryukai: ['龍海院（岡崎おでかけナビ）', 'https://okazaki-kanko.jp/point/505'],
    // 碧南（出典は hekinan-go/spots.json の 名所の src と 同じ）
    h_kaitoku: ['海徳寺の 阿弥陀如来坐像（文化遺産オンライン）', 'https://online.bunka.go.jp/db/heritages/detail/158558'],
    h_rinsen: ['林泉寺（碧南市）', 'https://www.city.hekinan.lg.jp/soshiki/kyouiku/bunkazai/bunkazaikakari/1_6/13643.html'],
    h_myofuku: ['妙福寺（碧南市）', 'https://www.city.hekinan.lg.jp/soshiki/kyouiku/bunkazai/bunkazaikakari/1_6/13584.html'],
    h_nakayama: ['中山神明社の 由緒', 'https://n-shinmeisya.jp/yui.htm'],
    h_shomyo: ['称名寺（へきなん観光ナビ）', 'https://www.hekinan-kanko.jp/highlight/detail/23/'],
    h_akashi: ['碧南市明石公園（Aichi Now）', 'https://aichinow.pref.aichi.jp/spots/detail/1015/'],
    h_kokonoe: ['九重味淋（へきなん観光ナビ）', 'https://www.hekinan-kanko.jp/highlight/detail/39/'],
    h_police: ['旧大浜警察署（碧南市）', 'https://www.city.hekinan.lg.jp/soshiki/kyouiku/bunkazai/bunkazaikakari/bunkazaisisetu/1098.html'],
    h_aoi: ['あおいパーク（Aichi Now）', 'https://aichinow.pref.aichi.jp/spots/detail/1286/'],
    shop: ['翔米（ricepia.jp）', 'https://ricepia.jp/shomai/'],
  };

  // 町の なぞ。from＝ヒントが 見つかる 名所、to＝こたえが 見つかる 名所（spots.json の id）。letter＝合言葉の 1文字、rule＝こたえの どこを とるか
  const TOWNS = {
    nishio: {
      name: '西尾', word: 'しんまい', shuf: ['い', 'ま', 'ん', 'し'],
      wordHint: 'お米の 農家さんが 一年で いちばん 待ちわびる もの。',
      quests: [
        // 最初の ヒントは 出発の 駅で 見つかる（運営者の 「はい、お願いします」2026-12-18：「最初の ヒントを 名鉄西尾駅の そばに」）
        { id: 'q1', part: 1, from: 'nishio-station', to: 'jissoji', letter: 'し', rule: 'こたえの はじめの 文字', src: ['jisso'],
          cards: ['ようこそ 西尾へ。この まちの 名物の 抹茶は、吉良氏が 建てた 古い 寺に 植えた 茶の 実が 始まりと 伝わる。',
            'その 寺は 駅から 北西へ 2.5kmほど。寺の 名前は、地図で さがして ごらん。'],
          q: '境内の まんなかに 建つ、県の 文化財の お堂の 名前は？', a: ['しゃかどう', '釈迦堂'] },
        { id: 'q2', part: 1, from: 'iwase-bunko', to: 'nishio-castle', letter: 'ん', rule: 'こたえの おわりの 文字', src: ['iwase', 'castle'],
          cards: ['古い 本には、真鍮（しんちゅう）を「鍮石（ちゅうじゃく）」と よぶ 書き方が 出て くる。',
            'その よび名を もつ 門が、お城の 跡に 建って いるよ。二の丸の 表門さ。'],
          q: '二の丸の 表門の 名前は？（漢字3文字か ひらがなで）', a: ['ちゅうじゃくもん', '鍮石門'] },
        { id: 'q3', part: 1, from: 'isshiki-suwa', to: 'isshiki-manabi', letter: 'ま', rule: 'こたえの はじめの 文字', src: ['chochin'],
          cards: ['永禄の ころ、海の 魔物を 追いはらう ため、村人は かがり火を たいた。その 火は、やがて 大きな 灯りに かわった。',
            '祭りの 日で なくても、町の 学びの館で その すがたが 見られるよ。6つの 組の うち、いちばん 大きいのは どこだろう。'],
          q: 'いちばん 大きい 大提灯を もつ 組は？（ひらがなで）', a: ['まはまぐみ', '間浜組', 'まはま'] },
        { id: 'q4', part: 1, from: 'kogane-zutsumi', to: 'kogane-zutsumi', letter: 'い', rule: 'こたえの はじめの 文字', src: ['kogane'],
          cards: ['1686年、吉良上野介が 村を 洪水から まもる ため、自分の お金で 築いた 堤。名前の 色を よく 見て。',
            'この 堤の おかげで、まわりの 田んぼは その 色に 実るように なったと 伝わる。'],
          q: '堤が できてから、黄金色に 実るように なった ものは？', a: ['いなほ', '稲穂', 'いね', '稲'] },
        { id: 'u1', part: 2, from: 'iwase-bunko', to: 'iwase-bunko', src: ['iwase'],
          cards: ['明治41年、古い 本を だれでも 無料で 読めるように した 人が いる。', '館の 中で、始めた 人の 名前を さがして ごらん。'],
          q: 'この 文庫を 始めた 人の 名前は？（ひらがな、名字と 名前）', a: ['いわせやすけ', '岩瀬弥助'] },
        { id: 'u2', part: 2, from: 'kogane-zutsumi', to: 'kogane-zutsumi', src: ['kogane'],
          cards: ['黄金堤は 高さ およそ 4メートル。瀬戸山と 岡山の あいだを むすぶ。', '歩いて みると、思ったより 長いよ。'],
          q: '黄金堤の 長さは、およそ 何メートル？（数字で）', a: ['180'] },
        { id: 'u3', part: 2, from: 'isshiki-manabi', to: 'isshiki-manabi', src: ['chochin'],
          cards: ['いちばん 大きい 大提灯は、胴まわりの 直径が 5.6メートル。', '長さの ほうも、展示で たしかめて ごらん。'],
          q: 'いちばん 大きい 大提灯の 長さは 何メートル？（数字で）', a: ['10'] },
        { id: 'u4', part: 2, from: 'konoe-tei', to: 'konoe-tei', src: ['castle'],
          cards: ['歴史公園には、数寄屋風の 屋敷と、京風の 庭が ある。', '抹茶が 飲める ほうの 屋敷は、ある 公家の 名前が ついて いるよ。'],
          q: '抹茶が 飲める、数寄屋風の 屋敷の 名前は？', a: ['きゅうこのえてい', '旧近衛邸', 'このえてい', '近衛邸'] },
      ],
      // あちこちに ちらした ひとこと（その 名所に 着くと ふえる）
      tips: [
        { spot: 'nishio-station', t: 'この まちには なぞが かくれて いる。お城の 跡は 駅から 歩いて 15分ほど。' },
        { spot: 'nishio-castle', t: '本丸の すみには、鬼門を まもる 丑寅櫓が ある。丑は 牛、寅は 虎の こと。' },
        { spot: 'konoe-tei', t: 'この 屋敷では 西尾の 抹茶が 飲める。抹茶の 始まりの 話は、北の ほうの 古い 寺に 伝わる。' },
        { spot: 'jissoji', t: 'この 寺は 1271年に 吉良満氏が 建てた。吉良氏の 名は、東の 吉良町にも 残る。' },
        { spot: 'isshiki-manabi', t: '一色の 大提灯は、いちばん 大きい もので 長さ 10メートル。' },
        { spot: 'nishio-station', t: '合言葉は ひらがな 4文字。お米の 農家さんが 一年で いちばん 待ちわびる もの。' },
      ],
    },
    anjo: {
      name: '安城', word: 'ようすい', shuf: ['す', 'い', 'よ', 'う'],
      wordHint: '安城の かわいた 台地に 水を ひき、田んぼを ふやした もの。',
      quests: [
        { id: 'q1', part: 1, from: 'anjo-station', to: 'anjo-park', letter: 'よ', rule: 'こたえの 4番めの 文字', src: ['a_station', 'a_park'],
          cards: ['この 駅の まわりは、夏の 七夕まつりの 会場。でも 春の 主役は、桜町の 公園だ。',
            'その 公園には、桜が およそ 170本 ある。どんな 桜か、行って 見て みよう。'],
          q: 'この 公園に およそ 170本 ある 桜の 種類は？（ひらがなか カタカナで）', a: ['そめいよしの', 'ソメイヨシノ'] },
        { id: 'q2', part: 1, from: 'anjo-castle', to: 'anjo-denpark', letter: 'う', rule: 'こたえの 2番めの 文字', src: ['a_den'],
          cards: ['安城は むかし、農業の すすんだ 北の 国に たとえられ「日本デンマーク」と よばれた。',
            'その 名に ちなむ 花の 公園に、高さ 19メートルの 大きな ものが 立って いる。'],
          q: '高さ 19メートルの、羽の ついた 建物は？（ひらがなで）', a: ['ふうしゃ', '風車'] },
        { id: 'q3', part: 1, from: 'anjo-museum', to: 'anjo-meijigawa-jinja', letter: 'す', rule: 'こたえの はじめの 文字', src: ['a_meiji'],
          cards: ['明治の ころ、安城の かわいた 台地に 水を ひいて、田んぼを ふやした 用水が できた。',
            'その 用水を ひらいた 都築弥厚らを まつる 神社が ある。むかしの 名前に、水の 字が 入って いるよ。'],
          q: 'この 神社の もとの 名前は？（漢字3文字か ひらがなで）', a: ['すいじんしゃ', '水神社'] },
        { id: 'q4', part: 1, from: 'anjo-meijigawa-jinja', to: 'anjo-honshoji', letter: 'い', rule: 'こたえの はじめの 文字', src: ['a_honsho'],
          cards: ['安城には、二重の 堀と 土塁に かこまれた、お城の ような お寺が ある。',
            '戦国の ころ、三河で おきた 大きな 争いの 拠点に なった お寺だ。行って、その 名を たしかめよう。'],
          q: 'この お寺が 拠点に なった 争いは「三河一向〇〇」。〇〇は？（ひらがな3文字）', a: ['いっき', '一揆', 'みかわいっこういっき', '三河一向一揆'] },
        { id: 'u1', part: 2, from: 'anjo-castle', to: 'anjo-castle', src: ['a_castle'],
          cards: ['安城松平家は、この 城を およそ 50年の あいだ 本拠に した。', '何代 つづいたか、城あとで たしかめて ごらん。'],
          q: '安城松平家は 何代、ここを 本拠に した？（数字で）', a: ['4', '四'] },
        { id: 'u2', part: 2, from: 'anjo-horiuchi-park', to: 'anjo-horiuchi-park', src: ['a_horiuchi'],
          cards: ['この 公園は 入園無料。電動汽車の「メルヘン号」も 走る。', 'いちばん 目立つ 乗りものを 見上げて ごらん。'],
          q: '大観覧車の 高さは 何メートル？（数字で）', a: ['35'] },
        { id: 'u3', part: 2, from: 'anjo-mikawa-anjo-station', to: 'anjo-mikawa-anjo-station', src: ['a_shinkansen'],
          cards: ['この 新幹線の 駅は、地元が 工事費を 出した「請願駅」。', 'ひらいた 年は、昭和の おわりごろ。'],
          q: '三河安城駅が ひらいたのは 何年？（西暦の 数字で）', a: ['1988'] },
        { id: 'u4', part: 2, from: 'anjo-jozanen', to: 'anjo-jozanen', src: ['a_jozan'],
          cards: ['ここは、江戸の はじめの 文人・石川丈山が 生まれた 町。', 'この 庭は、丈山が 京都に のこした お堂を お手本に つくられた。'],
          q: 'お手本に なった、京都の お堂の 名前は？', a: ['しせんどう', '詩仙堂'] },
      ],
      tips: [
        { spot: 'anjo-station', t: 'この まちにも なぞが かくれて いる。名所を めぐって、ヒントを あつめよう。' },
        { spot: 'anjo-denpark', t: 'この 公園の 名は「日本デンマーク」から。安城の 農業の 歩みが わかる。' },
        { spot: 'anjo-tanabata-jinja', t: '願いごとは 短冊に 書いて、境内の 笹に 奉納できる。' },
        { spot: 'anjo-museum', t: 'この 博物館は 安祥城址公園の 中。城あとは すぐ そば。' },
        { spot: 'anjo-station', t: '合言葉は ひらがな 4文字。安城の 田んぼを うるおした もの。' },
      ],
    },
    okazaki: {
      name: '岡崎', word: 'いえやす', shuf: ['や', 'す', 'い', 'え'],
      wordHint: '岡崎城で 生まれ、のちに 天下を とった 人の 名前。',
      quests: [
        { id: 'q1', part: 1, from: 'okazaki-castle', to: 'okazaki-daijuji', letter: 'い', rule: 'こたえの はじめの 文字', src: ['o_daiju'],
          cards: ['城の 北に、松平家と 徳川将軍家の 菩提寺が ある。1475年に 松平親忠が 建てたと 伝わる 寺だ。',
            'その 寺には、歴代将軍の 背の 高さに あわせた ものが ならぶ。行って たしかめよう。'],
          q: '歴代将軍の 等身大の「〇〇〇」が 安置されて いる。〇〇〇は？（ひらがな3文字か 漢字で）', a: ['いはい', '位牌'] },
        { id: 'q2', part: 1, from: 'okazaki-castle', to: 'okazaki-kakukyu', letter: 'え', rule: 'こたえの はじめの 文字', src: ['o_kakukyu'],
          cards: ['城から 西へ 八丁（およそ 870メートル）。その 町の 名が ついた 味噌が ある。',
            '大豆と 塩だけで 仕込み、二夏二冬 ねかせる。その 蔵は、いつの 時代から 造って いるのだろう。'],
          q: 'この 蔵が 八丁味噌を 造って きたのは、何時代から？', a: ['えど', '江戸', 'えどじだい', '江戸時代'] },
        { id: 'q3', part: 1, from: 'okazaki-higashi-okazaki-sta', to: 'okazaki-tatsumi-park', letter: 'や', rule: 'こたえの はじめの 文字', src: ['o_tatsumi'],
          cards: ['駅の 南の 丘に、まちを 見わたす 展望台の ある 公園が ある。',
            'その 公園には、鳥たちの すむ 森も ある。森の 名前を 見て こよう。'],
          q: '竜美ヶ丘公園に ある「〇〇の森」。〇〇は？（ひらがなか 漢字で）', a: ['やちょう', '野鳥'] },
        { id: 'q4', part: 1, from: 'okazaki-tatsuki-jinja', to: 'okazaki-sugo-jinja', letter: 'す', rule: 'こたえの はじめの 文字', src: ['o_sugo'],
          cards: ['岡崎三大祭の ひとつに、乙川に 鉾船を うかべ、花火を ささげる 祭りが ある。',
            'その 祭りを おこなう 神社は、城の 東、乙川の そば。家康公も 厄除けを 祈ったと 伝わる。'],
          q: '鉾船と 花火の、その 祭りの 名前は？（〇〇祭）', a: ['すごうまつり', '菅生祭', 'すごう', '菅生', '菅生まつり'] },
        { id: 'u1', part: 2, from: 'okazaki-tatsuki-jinja', to: 'okazaki-tatsuki-jinja', src: ['o_tatsuki'],
          cards: ['家康公が 生まれた 朝、城の 上に ある ものが 現れたと 伝わる。', '神社の 名前の 1文字めが、こたえの 手がかり。'],
          q: '家康公 生誕の 朝、城の 上に 現れたと 伝わる ものは？', a: ['りゅう', '龍', '竜', 'きんのりゅう', '金の龍', '金の竜', 'きんりゅう', '金龍'] },
        { id: 'u2', part: 2, from: 'okazaki-sakuranoshiro-bashi', to: 'okazaki-sakuranoshiro-bashi', src: ['o_bashi'],
          cards: ['乙川に かかる、人だけが 通れる 橋。表面には 岡崎 額田の 木が 使われて いる。', '端から 端まで 歩くと、思ったより 長い。'],
          q: '桜城橋の 長さは 何メートル？（数字で）', a: ['121.5'] },
        { id: 'u3', part: 2, from: 'okazaki-ieyasu-statue', to: 'okazaki-ieyasu-statue', src: ['o_statue'],
          cards: ['東岡崎駅の デッキの 上に、大きな 騎馬像が 立って いる。', '天下を とる ずっと 前、若いころの すがただ。'],
          q: 'この 像の 家康公は、何歳の ときの すがたと される？（数字で）', a: ['25', '25歳', '二十五'] },
        { id: 'u4', part: 2, from: 'okazaki-ryukaiin', to: 'okazaki-ryukaiin', src: ['o_ryukai'],
          cards: ['松平清康公が、ある 字を にぎる 夢を 見たと 伝わる 寺。', 'その 夢から、別の 名前で よばれて いる。'],
          q: 'この 寺の 別名は「〇之字寺」。〇に 入る 漢字1文字は？（ひらがなでも）', a: ['是', 'ぜ'] },
      ],
      tips: [
        { spot: 'okazaki-higashi-okazaki-sta', t: 'この まちにも なぞが かくれて いる。まずは 岡崎城へ。' },
        { spot: 'okazaki-ieyasukan', t: 'ここでは 刀や 兜の 重さを ためせる。三河武士の 話が わかる。' },
        { spot: 'okazaki-maruya', t: 'この 蔵は 1337年 創業と 伝わる。木桶の 上に、職人が 石を 積む。' },
        { spot: 'okazaki-sakuranoshiro-bashi', t: '橋を わたると、駅から 籠田公園まで 歩いて いける。' },
        { spot: 'okazaki-higashi-okazaki-sta', t: '合言葉は ひらがな 4文字。岡崎城で 生まれた 人の 名前。' },
      ],
    },
    hekinan: {
      name: '碧南', word: 'にんじん', shuf: ['ん', 'じ', 'ん', 'に'],
      wordHint: '碧南の 畑で そだつ、だいだい色の 野菜。',
      quests: [
        { id: 'q1', part: 1, from: 'hekinan-station', to: 'hekinan-kaitokuji', letter: 'に', rule: 'こたえの はじめの 文字', src: ['h_kaitoku'],
          cards: ['駅から 歩いて すぐの 大浜てらまち。明治の はじめ、伊勢の 寺から 仏さまが うつって きた 寺が ある。',
            'その 仏さまは 国の 重要文化財。どんな 仏さまか、行って たしかめよう。'],
          q: '本尊の「阿弥陀〇〇坐像」。〇〇は？（漢字2文字か ひらがなで）', a: ['にょらい', '如来'] },
        { id: 'q2', part: 1, from: 'hekinan-shomyoji', to: 'hekinan-rinsenji', letter: 'ん', rule: 'こたえの おわりの 文字', src: ['h_rinsen'],
          cards: ['同じ てらまちに、鎌倉時代の 仏画を もつ 曹洞宗の 寺が ある。',
            'その 絵は 2024年に 国の 重要文化財に なった。絹に 描かれた 絵だよ。'],
          q: '国の 重要文化財「〇〇著色釈迦三尊像」。〇〇は？（漢字2文字か ひらがなで）', a: ['けんぽん', '絹本'] },
        { id: 'q3', part: 1, from: 'hekinan-rail-park', to: 'hekinan-myofukuji', letter: 'じ', rule: 'こたえの はじめの 文字', src: ['h_myofuku'],
          cards: ['線路の あとの 公園を 東へ。「志貴毘沙門天」で 知られる 寺が ある。',
            '元禄2年、毘沙門天を 別の お堂に うつした。市の 文化財の 仏さまも いる。'],
          q: '市の 指定文化財「木造〇〇菩薩半跏像」。〇〇は？（漢字2文字か ひらがなで）', a: ['じぞう', '地蔵'] },
        { id: 'q4', part: 1, from: 'hekinan-cityhall', to: 'hekinan-nakayama-shinmeisha', letter: 'ん', rule: 'こたえの 2番めの 文字', src: ['h_nakayama'],
          cards: ['1948年、4つの 町と 村が 合わさって 碧南市が できた。その ひとつが 棚尾村。',
            '棚尾村の 神社は、1622年に 今の 場所へ うつったと 伝わる。もとの 名前には、ある 武士の 一族の 名が 入って いた。'],
          q: 'この 神社の もとの 名前「〇〇神明宮」。〇〇は？（漢字2文字か ひらがなで）', a: ['げんじ', '源氏'] },
        { id: 'u1', part: 2, from: 'hekinan-shomyoji', to: 'hekinan-shomyoji', src: ['h_shomyo'],
          cards: ['のちの 家康公の 子どもの ころの 名前は、この 寺の 和尚が 名づけたと される。', '岡崎や 安城でも 聞く 名前だよ。'],
          q: '家康公の 幼名は？（ひらがなか 漢字で）', a: ['たけちよ', '竹千代'] },
        { id: 'u2', part: 2, from: 'hekinan-akashi-park', to: 'hekinan-akashi-park', src: ['h_akashi'],
          cards: ['入園は 無料。1回 100円で 乗れる 乗りものが ならぶ。', '衣浦港が 見わたせる 観覧車を 見上げて ごらん。'],
          q: '観覧車の 高さは 何メートル？（数字で）', a: ['30'] },
        { id: 'u3', part: 2, from: 'hekinan-kokonoe-mirin', to: 'hekinan-kokonoe-mirin', src: ['h_kokonoe'],
          cards: ['安永元年に 始まった みりんの 蔵。時代館では 古い 道具を 見られる（見学は 予約が いる）。', '安永元年は 西暦で いうと…。'],
          q: '九重味淋の 創業は 西暦 何年？（数字で）', a: ['1772'] },
        { id: 'u4', part: 2, from: 'hekinan-old-ohama-police', to: 'hekinan-old-ohama-police', src: ['h_police'],
          cards: ['鉄筋コンクリート造の 2階建て（一部 3階）。1948年まで 警察署だった。', '大正13年から 使われた。西暦では？'],
          q: 'この 建物が 大浜警察署に なったのは 西暦 何年？（数字で）', a: ['1924'] },
      ],
      tips: [
        { spot: 'hekinan-station', t: 'この まちにも なぞが かくれて いる。まずは 駅の 西の 大浜てらまちへ。' },
        { spot: 'hekinan-fujii-museum', t: 'この 美術館は 2008年、市制60周年の 記念日に ひらいた。' },
        { spot: 'hekinan-saihoji', t: '明治の 思想家・清沢満之が 最後の 日々を すごした 寺。' },
        { spot: 'hekinan-aoi-park', t: 'ここでは 野菜の 直売と、もぎとり体験が できる。' },
        { spot: 'hekinan-station', t: '合言葉は ひらがな 4文字。碧南の 畑で そだつ 野菜。' },
      ],
    },
  };

  // 町ごとの おみやげ図鑑（運営者の声「順に実装していって、この一覧から」2026-12-21。一覧の 1番め：歩く RPG の ご当地おみやげ図鑑）
  // ・町の 合言葉が とけると、その 町の 名物の おみやげが 図鑑に 入る。西尾・安城・岡崎・碧南の 4つが そろうと 図鑑が 完成（金の ふち）。
  // ・記録は 新しく 作らない：町ごとの nsg_nazo_<版> の 合言葉（word）を 読むだけ（4町とも 同じ サイトなので 読める）。西尾は お店の版・西尾市版の どちらでも よい。
  // ・文字は 最小限（運営者の声「文字は削れるだけ削って」2026-12-21）：ドット絵と 町の 名前だけ。名物の 名前は 読み上げ（aria-label）だけ。
  // ・景品・ポイント・常連さまポイントとは つなげない。ほかの 人と くらべない（数は 自分の 進み だけ）。
  // ・名物の 出典：西尾＝抹茶（SRC.castle・jisso）、安城＝七夕（a_station）、岡崎＝八丁味噌（o_kakukyu）、碧南＝にんじん（h_aoi）。
  // ドット絵は 12×12。. は 透明。まだの おみやげは 同じ 形を うすい 色の かげで 出す（この 先が 見える）
  const ZUKAN = [
    { town: 'nishio', keys: ['shop', 'city'], page: 'nishio-go.html', thing: '抹茶', emoji: '🍵', src: ['castle', 'jisso'],
      pal: { g: '#cfe39a', G: '#6f9e2e', b: '#8a5a3a', d: '#5b3a24' },
      px: ['............', '............', '............', '..gggggggg..', '.bGGGGGGGGb.', '.bbbbbbbbbb.', '.bbbbbbbbbb.', '..bbbbbbbb..', '...bbbbbb...', '....dddd....', '...dddddd...', '............'] },
    { town: 'anjo', keys: ['anjo'], page: 'anjo-go.html', thing: '七夕', emoji: '🎋', src: ['a_station'],
      pal: { G: '#4f8a3a', g: '#7cc04e', r: '#e0574a', y: '#f2c230', u: '#4a86d8', p: '#e98ab4' },
      px: ['.....g......', '....ggg.....', '...g.G.g....', '..g..G..g...', '.r...G...y..', '.r..gG...y..', '.....Gg..u..', '..g..G...u..', '.p...G......', '.p...G......', '.....G......', '.....G......'] },
    { town: 'okazaki', keys: ['okazaki'], page: 'okazaki-go.html', thing: '八丁味噌', emoji: '🪣', src: ['o_kakukyu'],
      pal: { s: '#9a9a92', S: '#6e6e68', w: '#b07a44', W: '#8a5a30', k: '#4a3020' },
      px: ['....ss......', '...sSss.s...', '..ssssSsss..', '.kkkkkkkkkk.', '.WwwwwwwwwW.', '.WwwwwwwwwW.', '.kkkkkkkkkk.', '.WwwwwwwwwW.', '.WwwwwwwwwW.', '.kkkkkkkkkk.', '..WwwwwwwW..', '............'] },
    { town: 'hekinan', keys: ['hekinan'], page: 'hekinan-go.html', thing: 'にんじん', emoji: '🥕', src: ['h_aoi'],
      pal: { g: '#5aa040', o: '#f08a24', O: '#c96a14' },
      px: ['......g.g...', '.....ggg....', '......g.....', '.....ooo....', '.....oOo....', '....ooo.....', '....oOo.....', '....oo......', '...oOo......', '...oo.......', '...o........', '............'] },
  ];
  // 最後の なぞは お米屋さんの 中（運営者の声「順に実装していって、この一覧から」2026-12-21。参考ゲーム一覧の 2番め：お店の 中の 謎解き）
  // ・お店の版（ED.shops。西尾）だけ。西尾市版・ほかの 町では 出さない（西尾市版は 店を 出さない きまり）。
  // ・西尾の 合言葉が とけると あらわれる。ヒントの 名所は いらない。こたえは お店（米津町の 本店 か 永吉の 店）に 着くと 書ける。
  // ・こたえは 店に 並ぶ ブランド米の 名前（仮。運営者が 店の ほかの 物に かえられる）。景品・ポイントは つけない。文字は 最小限。
  const SHOP_Q = { id: 's1', part: 3, to: ['ricepia', 'kondo-beikoku'], src: ['shop'],
    cards: ['🌾 さいごの なぞは、お米屋さんの 中。'],
    q: '店の お米の 袋で さがして。五代目の 名前の 1字が 入った お米は？', a: ['しょうまい', '翔米'] };
  window.NSG_NAZO_TOWNS = TOWNS;   // プレイテスト（tools/playtest.js の nazotoki）が 中身を 確かめる
  window.NSG_NAZO_ZUKAN = ZUKAN; window.NSG_NAZO_SRC = SRC; window.NSG_NAZO_SHOP = SHOP_Q;   // おみやげ図鑑も（町・出典・絵の 大きさ）
  const ED = window.NSG_EDITION || { id: 'shop' };
  const townId = ED.id === 'shop' || ED.id === 'city' ? 'nishio' : ED.id;
  const Z = TOWNS[townId];
  if (!Z) return;   // まだ なぞの ない 町では 何も しない

  const KEY = 'nsg_nazo_' + (ED.id || 'shop');
  const load = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } };
  let S = load();
  S.solved = S.solved && typeof S.solved === 'object' ? S.solved : {};
  S.seen = Array.isArray(S.seen) ? S.seen : null;   // null：まだ 一度も 見て いない（はじめは 知らせない）
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  // こたえの くらべ方：空白・句読点を ぬき、カタカナ→ひらがな、全角数字→半角、おわりの 単位を ぬく
  const norm = s => String(s || '').trim().replace(/[\s\u3000・、。]/g, '').replace(/[ァ-ン]/g, c => String.fromCharCode(c.charCodeAt(0) - 96))
    .replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 65248)).replace(/．/g, '.').toLowerCase()
    .replace(/(メートル|めーとる|ｍ|m|キロ|きろ|km|年|分|種類|種)$/, '');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const G = () => window.nishioGo;
  const visits = () => { try { return (G() && G().state && G().state.visits) || {}; } catch (e) { return {}; } };
  // 西尾の 版は 名所の id に「f-」が つく。安城などの 版は spots.json の id の まま
  const been = id => { if (Array.isArray(id)) return id.some(been); const v = visits(); return !!(v['f-' + id] || v[id]); };   // 配列は どれか 1つ
  const spotOf = id => { try { return G().spots.find(x => x.id === 'f-' + id || x.id === id) || null; } catch (e) { return null; } };
  const spotName = id => { if (Array.isArray(id)) id = id[0]; const s = spotOf(id); return s ? s.name : id; };
  const meters = (a, b) => { const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2; return 12742000 * Math.asin(Math.min(1, Math.sqrt(h))); };
  const here = () => { try { const m = G().me; return m && Number.isFinite(m.lat) && Number.isFinite(m.lng) ? m : null; } catch (e) { return null; } };

  const part1 = () => Z.quests.filter(q => q.part === 1);
  const part2 = () => Z.quests.filter(q => q.part === 2);
  const shopOn = !!(ED.shops && townId === 'nishio');   // お店の 中の なぞは お店の版だけ
  const allQ = () => shopOn ? [...Z.quests, SHOP_Q] : Z.quests;
  const live = q => q.part === 1 || !!S.word && (q.part !== 3 || shopOn);
  const gotHint = q => live(q) && (!q.from || been(q.from));
  const canAnswer = q => gotHint(q) && been(q.to);
  const allPart1 = () => part1().every(q => S.solved[q.id]);
  const items = () => [...allQ().filter(gotHint).map(q => 'q:' + q.id), ...allQ().filter(q => canAnswer(q) && !S.solved[q.id]).map(q => 'a:' + q.id),
    ...Z.tips.map((t, i) => been(t.spot) ? 't:' + i : '').filter(Boolean)];

  // おみやげ図鑑の 中身は 上の ZUKAN（町の なぞの すぐ あと）
  const zukanHas = z => z.town === townId && !!S.word || z.keys.some(k => {
    try { const o = JSON.parse(localStorage.getItem('nsg_nazo_' + k) || '{}'); return !!(o && o.word); } catch (e) { return false; }
  });
  const zukanImg = {};   // 'town:on' → 絵の data URL（canvas が 使えない ときは '' で 絵文字に する）
  function zukanPic(z, on) {
    const k = z.town + ':' + (on ? 1 : 0);
    if (k in zukanImg) return zukanImg[k];
    let url = '';
    try {
      const c = document.createElement('canvas'), n = 12, u = 4; c.width = c.height = n * u;
      const x = c.getContext && c.getContext('2d');
      if (x) {
        z.px.forEach((row, j) => [...row].forEach((ch, i) => {
          if (ch === '.') return;
          x.fillStyle = on ? z.pal[ch] || '#888' : '#cfc4a6';
          x.fillRect(i * u, j * u, u, u);   // 四角で 描く（ドット絵の 手ざわり）
        }));
        url = c.toDataURL('image/png');
      }
    } catch (e) { url = ''; }
    return (zukanImg[k] = url);
  }
  let zukanFresh = '';   // いま 入った おみやげ（窓を 開いた とき 1度だけ ぽんと 出す）
  // 公開して いるのは 西尾だけ（店主 2026-12-27）：西尾では、行けない 町の おみやげを 出さない（押すと 西尾の はじめに もどされて いた）。もう もって いる おみやげは のこす
  const zukanList = () => ZUKAN.filter(z => townId !== 'nishio' || z.town === townId || zukanHas(z));
  function zukanHtml() {
    const list = zukanList(), got = list.filter(zukanHas).length, full = got === list.length;
    const cells = list.map(z => {
      const on = zukanHas(z), me = z.town === townId, url = zukanPic(z, on), nm = TOWNS[z.town] ? TOWNS[z.town].name : z.town;
      const pic = url ? `<img src="${url}" alt="" width="40" height="40">` : `<span aria-hidden="true">${on ? z.emoji : '？'}</span>`;
      const cls = `nazo-zk${on ? ' on' : ''}${me ? ' zk-me' : ''}${on && zukanFresh === z.town ? ' new' : ''}`;
      const lab = esc(`${nm} ${on ? z.thing : '未獲得'}`);
      const caption = `<small class="nazo-zk-name">${esc(nm)}</small>`;
      // まだの ほかの 町は、その 町の ゲームへ（押すと 町が かわる）
      return me || on ? `<span class="${cls}" role="img" aria-label="${lab}">${pic}${caption}</span>`   // 町の名前と獲得状態を区別する
        : `<a class="${cls}" href="${esc(z.page)}" aria-label="${lab}">${pic}${caption}</a>`;
    }).join('');
    return `<p class="nazo-section">おみやげ図鑑 ${got}/${list.length}</p><div class="nazo-zukan${full ? ' full' : ''}" aria-label="おみやげ図鑑 ${got}/${list.length}">${cells}</div>`;
  }

  // 見た 目（ゲームの 色に 合わせ、文字は 大きめ・少なめ）
  const css = document.createElement('style');
  css.textContent = `.nazo-win{position:fixed;inset:0;z-index:4000;background:rgba(20,16,8,.55);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;overflow:hidden;box-sizing:border-box;padding-top:max(8px,env(safe-area-inset-top,0px))}
.nazo-win[hidden]{display:none}
.nazo-box{background:var(--card,#fffaf0);color:var(--ink,#3a2e1f);width:min(560px,100%);box-sizing:border-box;flex:0 1 auto;min-height:0;max-height:88vh;max-height:min(88dvh,calc(100dvh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px) - 8px));overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;scroll-padding-bottom:16px;border-radius:16px 16px 0 0;padding:14px 14px max(28px,calc(20px + env(safe-area-inset-bottom,0px)));box-shadow:0 -4px 20px rgba(0,0,0,.25)}
.nazo-box h2{font-size:1.15em;margin:0 0 8px;display:flex;justify-content:space-between;align-items:center}
.nazo-word{display:flex;gap:8px;justify-content:center;margin:6px 0 12px}
.nazo-word i{font-style:normal;width:2.2em;height:2.2em;border:2px solid #c9a75a;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:1.3em;background:#fff6dc}
.nazo-q{border:1px solid #e3d3a8;border-radius:10px;padding:10px;margin:8px 0;background:rgba(255,255,255,.6)}
.nazo-q.done{opacity:.8;background:#f2f7e8}
.nazo-q p{margin:4px 0;line-height:1.55}
.nazo-q .say{padding-left:.6em;border-left:3px solid #c9a75a}
.nazo-q form{display:flex;gap:6px;margin-top:6px;align-items:center}
.nazo-win .nazo-box h2{position:sticky;top:0;z-index:1;background:var(--card,#fffaf0);margin:0 0 8px;padding-bottom:6px}
.nazo-win .nazo-box .btn{min-height:44px;box-sizing:border-box}
.nazo-win .nazo-box .nazo-go{display:inline-flex;min-width:56px;margin-top:8px;align-items:center;justify-content:center;font-size:1.5em;padding:4px 10px}
.nazo-locks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:6px 0 10px}.nazo-lock{min-width:0}.nazo-win .nazo-box .nazo-go{font-size:13px;gap:6px;width:100%;text-align:left;justify-content:flex-start;white-space:normal;overflow-wrap:anywhere;line-height:1.3;padding:6px}.nazo-go-icon{font-size:20px;flex:none}.nazo-go b{font-size:13px;display:block}.nazo-go small{font-size:11px;display:block}.nazo-go[data-preview="true"]{outline:2px solid #ffe282;outline-offset:1px}.nazo-section,.nazo-intro,.nazo-preview{font-size:12px;margin:4px 0;line-height:1.45}.nazo-zk-name{font-size:10px;line-height:1.1}.nazo-win .nazo-box h2{gap:8px;font-size:15px}.nazo-win .nazo-box h2 span{min-width:0}.nazo-preview:empty{display:none}
.nazo-locks .nazo-go{margin-top:0}
.nazo-pad{height:max(20px,env(safe-area-inset-bottom,0px));flex:none;pointer-events:none}
@media (max-width:360px),(max-height:640px){.nazo-box{max-height:calc(100dvh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px) - 12px);max-height:calc(100svh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px) - 12px)}}
.nazo-q input{flex:1;font-size:1em;padding:6px;border:1px solid #c9a75a;border-radius:6px;min-width:0}
.nazo-q small,.nazo-src{color:#7a6a50}
.nazo-src{font-size:.8em;margin-top:12px}
.nazo-src a{color:inherit}
.nazo-cert{text-align:center;border:3px double #c9a75a;border-radius:12px;padding:12px;margin:10px 0;background:#fff6dc}
.nazo-q.now{border:2px solid #c9a75a;background:#fff6dc}
.nazo-fab{position:absolute;left:8px;top:8px;z-index:8;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;background:rgba(0,0,0,.75);color:#fff;font:13px/1.2 "DotGothic16",monospace;padding:0 12px;border:2px solid #fff;border-radius:8px;cursor:pointer}
#pxTilt:not([hidden]) ~ .nazo-fab,:has(> #pxTilt:not([hidden])) > .nazo-fab{top:62px}
@media (orientation:landscape) and (max-height:500px){.nazo-fab{left:auto;right:10px;top:8px}}
.nazo-zukan{display:flex;gap:6px;justify-content:center;margin:0 0 10px;padding:4px;border-radius:10px}
.nazo-zukan.full{outline:3px double #d4a017;background:#fff3c4}
.nazo-zk{display:flex;flex-direction:column;align-items:center;gap:2px;width:58px;padding:4px 0;border:2px dashed #d8c89a;border-radius:8px;color:#9a8a6a;text-decoration:none;font-size:.85em;background:rgba(255,255,255,.5)}
.nazo-zk img{width:40px;height:40px;image-rendering:pixelated}
.nazo-zk span{font-size:30px;line-height:40px}
.nazo-zk.on{border-style:solid;border-color:#c9a75a;color:var(--ink,#3a2e1f);background:#fff6dc}
.nazo-zk.zk-me{box-shadow:0 0 0 2px rgba(201,167,90,.45)}
.nazo-zk.new{animation:nazoGot .9s ease-out 1}
@keyframes nazoGot{0%{transform:scale(.5)}60%{transform:scale(1.15)}100%{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.nazo-zk.new{animation:none}}
.nazo-fab[hidden]{display:none}
.nazo-fab.ping{animation:nazoPing 1s ease-in-out 4}
@keyframes nazoPing{50%{transform:scale(1.15);background:#8a6a1e}}
body:has(#pxInfo:not([hidden])) .nazo-fab{visibility:hidden}
/* 白い 窓を やめる（運営者の声「この白いカードのようなもの自体を削除して、ゲームが止まる」2026-12-21）：
   地図を ふさがない・暗く しない・ゲームを 止めない。左上の「🔎」の 下に 小さな 半とうめいの 札で 出す */
.nazo-win{background:transparent;pointer-events:none;justify-content:flex-start;align-items:flex-start;padding:calc(112px + env(safe-area-inset-top,0px)) 8px 0}
.nazo-win .nazo-box{pointer-events:auto;background:rgba(20,16,8,.8);color:#fff;width:min(340px,calc(100vw - 16px));max-height:46vh;max-height:46dvh;border-radius:12px;padding:6px 10px 10px;box-shadow:0 2px 10px rgba(0,0,0,.35)}
.nazo-win .nazo-box h2{background:#1d180d;margin:0 -10px 4px;padding:2px 10px}
.nazo-win .nazo-q{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.25)}
.nazo-win .nazo-q.now{background:rgba(201,167,90,.3);border-color:#c9a75a}
.nazo-win .nazo-q.done{background:rgba(120,180,90,.2)}
.nazo-win .nazo-zk{background:transparent;border-color:rgba(255,255,255,.35);color:#fff;width:48px}
.nazo-win .nazo-zk img{width:32px;height:32px}
.nazo-win .nazo-zk.on{background:rgba(255,246,220,.15)}
.nazo-win .nazo-word i{background:rgba(255,246,220,.2);color:#fff}
.nazo-win .nazo-cert{background:rgba(255,246,220,.15)}
.nazo-win .nazo-q small,.nazo-win .nazo-src{color:#e8dcc0}
.nazo-win .nazo-pad{height:0}
@media (orientation:landscape) and (max-height:500px){.nazo-win{padding-top:calc(60px + env(safe-area-inset-top,0px));justify-content:flex-start;align-items:flex-end}.nazo-win .nazo-box{max-height:70vh}}`;
  document.head.appendChild(css);

  const win = document.createElement('div');
  win.className = 'nazo-win'; win.id = 'nazoWin'; win.hidden = true; win.setAttribute('role', 'region'); win.setAttribute('aria-label', 'まちの なぞとき');   // dialog に しない：地図の 上の 窓（role=dialog）は ゲームを 止める（pixel.js の mapCovered）。運営者の声「この白いカードのようなもの自体を削除して、ゲームが止まる」2026-12-21
  win.innerHTML = '<div class="nazo-box" id="nazoBox"></div>';
  document.body.appendChild(win);
  const box = win.querySelector('#nazoBox');
  win.addEventListener('click', e => { if (e.target === win) close(); });

  let preview = '';   // 最後に地図で表示した場所。今のゴールや現在地とは別。
  let focus = '';   // いま 見つけた なぞ（窓を 開いた とき その 札まで 送る）
  // 行き先の ボタン（俯瞰で その 場所を 見る。記録・ポイント・いまの ゴールは 変えない）
  // 文字は 削れるだけ 削る（運営者の声「ゲーム上の文字は最小限に、削除していって」「文字は削れるだけ削って」2026-12-21）：
  // 説明の 行は 出さず、行き先の ボタン・絵文字・短い ことばで 伝える。読み上げには 長い ことば（aria-label）を のこす
  const ruleShort = r => (/はじめ/.test(r) ? '1文字め' : /おわり/.test(r) ? 'さいごの 字' : ((r.match(/(\d+)番め/) || [])[1] || '?') + '文字め');
  // 場所の 種類で 絵が かわる（運営者の声「順に実装していって、この一覧から」2026-12-21。参考ゲーム一覧の 4番め：近くの 場所の 種類で もらえる 飾りが かわる 歩く ゲーム）
  // 名前から 種類を 見て、行き先の ボタンと ヒントの 札の 頭の 絵を かえる。字は 足さない。わからない ときは 📍
  const PLACE_ICONS = [[/城址|城跡|城$/, '🏯'], [/神社|神明社|天満宮/, '⛩'], [/寺|院/, '🔔'], [/駅/, '🚉'], [/橋/, '🌉'],
    [/公園|パーク|苑|堤/, '🌳'], [/文庫|博物館|美術館|館|邸/, '🏛'], [/味噌|味淋|蔵/, '🏺'], [/市役所|警察署/, '🏢'], [/店|秀幸/, '🍚'], [/像/, '🗿']];
  const placeIcon = ids => { const n = spotName(ids); const hit = PLACE_ICONS.find(([re]) => re.test(n)); return hit ? hit[1] : '📍'; };
  const goBtn = (ids, kind = 'ヒント') => { const id = Array.isArray(ids) ? ids[0] : ids, name = spotName(id); return `<button type="button" class="btn nazo-go" data-nazo-go="${esc(id)}" data-preview="${preview === id}" aria-label="${esc(kind + 'の場所 ' + name + 'を地図で見る')}"><span class="nazo-go-icon" aria-hidden="true">${placeIcon(id)}</span><span><b>${esc(name)}</b><small>${esc(kind)}の場所を地図で見る</small></span></button>`; };   // 場所と目的は短い文字で示す
  function questHtml(q) {
    if (!gotHint(q)) return `<span class="nazo-lock" data-q="${q.id}">${goBtn(q.from)}</span>`;   // 白い 札は 出さない（運営者の声「白いカードの…画面表示は削除」2026-12-21）
    const say = q.cards.map((t, i) => `<p class="${i ? 'say' : ''}">${i ? '🗣 ' : (q.from ? placeIcon(q.from) : '🪧') + ' '}${esc(t)}</p>`).join('');
    if (S.solved[q.id]) return `<div class="nazo-q done" data-q="${q.id}">${say}<p>✅ <b>${esc(q.a[0])}</b>${q.letter ? ` 🔑${esc(q.letter)}` : ''}</p></div>`;
    const ask = `<p><b>${esc(q.q)}</b></p>`;
    if (!canAnswer(q)) return `<div class="nazo-q${focus === q.id ? ' now' : ''}" data-q="${q.id}">${say}${ask}${goBtn(q.to, 'こたえ')}</div>`;
    return `<div class="nazo-q${focus === q.id ? ' now' : ''}" data-q="${q.id}">${say}${ask}${q.rule ? `<p><small aria-label="合言葉には ${esc(q.rule)}">🔑 ${esc(ruleShort(q.rule))}</small></p>` : ''}<form data-ans="${q.id}"><input name="a" autocomplete="off" aria-label="こたえ"><button type="submit" class="btn" aria-label="こたえる">OK</button></form><p class="nazo-msg" aria-live="polite"></p></div>`;
  }

  // まだの 問いは 絵の ボタンを 1列に ならべる だけ。見つけた 問いは 札で 出す
  function qList(qs) {
    const lock = qs.filter(q => !gotHint(q)), open = qs.filter(gotHint);
    return open.map(questHtml).join('') + (lock.length ? `<div class="nazo-locks">${lock.map(questHtml).join('')}</div>` : '');
  }
  function render() {
    const got = part1().filter(q => S.solved[q.id]).map(q => q.letter);
    // 合言葉の マスは、とけた 文字だけ 出す（「？」の 白い マスは 出さない。運営者の声「このハテナのある白いカードのような画面は削除」2026-12-21）
    const left = [...got];   // 同じ 字が 2つ ある 町（にんじん）でも、とけた 数だけ 出す
    const letters = Z.shuf.filter(c => { const i = left.indexOf(c); if (i < 0) return false; left.splice(i, 1); return true; }).map(c => `<i>${esc(c)}</i>`).join('');
    let h = `<h2><span>🔎 ${esc(Z.name)}のなぞとき ${got.length}/${part1().length}</span><button type="button" class="btn mini" data-nazo-close aria-label="とじる">✕</button></h2><p class="nazo-intro">名所でヒントを集め、4つのなぞを解こう。ボタンは広域地図で場所を見るだけ。お米や行き先は変わりません。👣で戻って転がそう。</p><p class="nazo-preview" role="status">${preview ? '最後に地図で表示：' + esc(spotName(preview)) : ''}</p>`;
    h += zukanHtml();
    if (letters) h += `<div class="nazo-word" aria-label="合言葉の 文字">${letters}</div>`;
    if (allPart1() && !S.word) h += `<div class="nazo-q"><p><b>🔀 合言葉は？</b></p><p><small>${esc(Z.wordHint)}</small></p><form data-word="1"><input name="a" autocomplete="off" aria-label="4つの 文字を ならべかえた 合言葉"><button type="submit" class="btn" aria-label="こたえる">OK</button></form><p class="nazo-msg" aria-live="polite"></p></div>`;
    if (S.word) h += `<div class="nazo-cert" aria-label="${esc(Z.name)} なぞとき証"><p>📜 <b>${esc(Z.word)}</b></p>${PRIZE && PRIZE.main ? `<p>🎁 ${esc(PRIZE.main)}</p>` : ''}</div>`;
    if (S.word && typeof window.nsgLineBox === 'function') h += window.nsgLineBox('nazo');   // お店の版（西尾）だけ：LINE の 友だち登録と お店の地図
    if (S.word && shopOn) h += questHtml(SHOP_Q);   // 最後の なぞ（お店の 中）
    h += qList(part1());
    if (S.word) {
      h += `<h2><span aria-label="裏の なぞ">🌙</span></h2>` + qList(part2());
      if (part2().every(q => S.solved[q.id])) h += `<div class="nazo-cert" aria-label="${esc(Z.name)} 裏の なぞとき証"><p>🌕</p>${PRIZE && PRIZE.ura ? `<p>🎁 ${esc(PRIZE.ura)}</p>` : ''}</div>`;
    }
    const tips = Z.tips.filter(t => been(t.spot));
    if (tips.length) h += `<h2><span aria-label="あつめた ひとこと">💬</span></h2>` + tips.map(t => `<p class="nazo-q">💬 ${esc(t.t)}</p>`).join('');
    const used = [...new Set([...allQ().filter(gotHint).flatMap(q => q.src || []), ...ZUKAN.filter(zukanHas).flatMap(z => z.src)])];
    if (used.length) h += `<p class="nazo-src">📚 ${used.map(k => `<a href="${SRC[k][1]}" target="_blank" rel="noopener">${esc(SRC[k][0])}</a>`).join('・')}</p>`;
    // 縦の 町には せかいちずが 無い（押しても 何も 起きなかった 2026-12-30）。ここから いくつ先かを 答える
    if (window.NISHIO_TATE) h = h.replace('ボタンは広域地図で場所を見るだけ。お米や行き先は変わりません。👣で戻って転がそう。', 'ボタンで、ここから いくつ先か わかるよ。').split('の場所を地図で見る').join('の場所は どこ？').split('を地図で見る').join('は どこ？').replace(/最後に地図で表示：[^<]*/, preview ? esc(tateDoko(preview)) : '');
    box.innerHTML = h + '<div class="nazo-pad" aria-hidden="true"></div>';
  }

  // 縦の 町：お米の いる 所から 何か所 上（下）か
  function tateDoko(id) {
    const T = window.NISHIO_TATE_TOWN, r = window.nishioPixel && window.nishioPixel.roll, p = T && (T.spots['f-' + id] || T.spots[id]);
    if (!p || !r || !Number.isFinite(r.y)) return spotName(id) + '：この 町には ありません';
    const up = p[1] < r.y, a = Math.min(p[1], r.y), b = Math.max(p[1], r.y);
    const n = T.order.filter(k => { const q = T.spots[k]; return q && q !== p && q[1] > a && q[1] < b; }).length + 1;
    return Math.abs(p[1] - r.y) < 12 ? spotName(id) + '：すぐ そこ！' : `${spotName(id)}：${up ? '⬆ 上' : '⬇ 下'}へ ${n}か所め`;
  }
  box.addEventListener('click', e => {
    if (e.target.closest('[data-nazo-close]')) { close(); return; }
    const go = e.target.closest('[data-nazo-go]');
    if (!go) return;
    if (window.NISHIO_TATE) {
      preview = go.getAttribute('data-nazo-go');
      const note = box.querySelector('.nazo-preview');
      if (note) { note.textContent = tateDoko(preview); note.scrollIntoView({ block: 'nearest' }); }
      for (const b of box.querySelectorAll('[data-nazo-go]')) b.dataset.preview = String(b === go);
      return;
    }
    const sp = spotOf(go.getAttribute('data-nazo-go'));
    const P = window.nishioPixel;
    if (sp && P && typeof P.showOnWorld === 'function' && P.showOnWorld(sp.lat, sp.lng) === true) {
      preview = go.getAttribute('data-nazo-go');
      const note = box.querySelector('.nazo-preview');
      if (note) note.textContent = '最後に地図で表示：' + spotName(preview);
      for (const b of box.querySelectorAll('[data-nazo-go]')) b.dataset.preview = String(b.getAttribute('data-nazo-go') === preview);
    }
  });
  box.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, inp = f.querySelector('input'), v = norm(inp && inp.value), msg = f.parentNode.querySelector('.nazo-msg');
    if (!v) return;
    if (f.dataset.word) {
      if (v === norm(Z.word)) {
        S.word = Date.now(); save(); zukanFresh = townId; render(); zukanFresh = ''; markSeen(); funnel();   // 開いて いる 窓で 見えて いる ので、新しい 札として 知らせ直さない
        const me = ZUKAN.find(z => z.town === townId);
        toast(ZUKAN.every(zukanHas) ? '🏆 4/4' : `📜🎁 ${me ? me.thing : ''}`);
      }
      else if (msg) msg.textContent = '✗ ちがうみたい';
      return;
    }
    const q = allQ().find(x => x.id === f.dataset.ans);
    if (!q || !canAnswer(q)) return;
    if (q.a.some(a => norm(a) === v)) { S.solved[q.id] = Date.now(); save(); render(); markSeen(); funnel(); toast(q.part === 3 ? '🌾 ✅' : '✅'); }
    else if (msg) msg.textContent = '✗ ちがうみたい';
  });

  const toast = t => { try { G().toast(t); } catch (e) {} };
  let coverAtOpen = false;   // 開いた とき、すでに ほかの 窓が 地図を おおう か（きろく から ひらいた ときは すぐ とじない）
  function open(qid) {
    focus = typeof qid === 'string' ? qid : '';
    render(); win.hidden = false; if (fab) fab.setAttribute('aria-expanded', 'true'); markSeen();
    if (!S.opened) { S.opened = Date.now(); save(); }
    funnel();
    coverAtOpen = otherCover();
    const el = focus && box.querySelector(`[data-q="${focus}"]`);
    if (el && el.scrollIntoView) { try { el.scrollIntoView({ block: 'center' }); } catch (e) {} }
  }
  function close() { win.hidden = true; if (fab) fab.setAttribute('aria-expanded', 'false'); focus = ''; coverAtOpen = false; refreshCard(); refreshFab(); }

  // マップの 左上の 札「🔎 なぞ 1/4」。なにか 見つけるまでは 出さない（歩いて いると 自然に 出会う）
  let fab = null;
  function mountFab() {
    const map = document.getElementById('pxView');
    if (fab || !map) return;
    fab = document.createElement('button');
    fab.type = 'button'; fab.className = 'nazo-fab'; fab.id = 'nazoFab'; fab.hidden = true;
    fab.setAttribute('aria-label', 'まちの なぞとき を ひらく'); fab.setAttribute('aria-controls', 'nazoWin'); fab.setAttribute('aria-expanded', 'false');
    fab.addEventListener('click', () => { if (!win.hidden) { close(); return; } open(focus || undefined); });   // もう一度 押すと とじる
    map.appendChild(fab);
    refreshFab();
  }
  function refreshFab() {
    if (!fab) return;
    const n = part1().filter(q => S.solved[q.id]).length;
    fab.hidden = false;   // はじめから 見せる（西尾で 入口が 見えないと わかった 2026-12-18。ヒントの 場所は 窓の 中に 出る）
    fab.textContent = S.word ? '🔎 なぞ 📜' : `🔎 なぞ ${n}/${part1().length}`;
  }
  function ping() { if (!fab) return; fab.classList.remove('ping'); void fab.offsetWidth; fab.classList.add('ping'); }
  // ほかの 窓（名所の 札・カード など）が 出て いる 間は、なぞの 窓を 重ねない
  const busy = () => !!document.querySelector('dialog[open], #pxInfo:not([hidden]), .howto:not([hidden]), [aria-modal="true"]:not([hidden]):not(#nazoWin)');
  // 地図を おおう ほかの 窓（パネル・ダイアログ・名所の 札）。なぞの 一覧 自身は 入れない。俯瞰（worldMode）も 入れない。
  const otherCover = () => {
    try {
      return !!document.querySelector('dialog[open], #pxInfo:not([hidden]), .howto:not([hidden]), .panel:not([hidden]), [aria-modal="true"]:not([hidden]):not(#nazoWin), [role="dialog"]:not([hidden]):not(#nazoWin):not(#a2hs)');
    } catch (e) { return false; }
  };
  // 0.35秒 ごとの 見回り。俯瞰へ 切りかえた だけでは とじない（一覧を 開いた まま 行き先を さわれる）。
  // 開いた あと に、ほかの 窓が 地図を おおう ときだけ とじる。開いた とき すでに おおう 窓が ある（きろく から）ときは そのまま。
  function watchCover() {
    if (win.hidden || coverAtOpen) return;
    if (otherCover()) close();
  }
  function markSeen() { S.seen = items(); save(); }

  // きろく の 画面に 入口の 札を 置く（モデルコースの 札の あと）
  let card = null;
  function refreshCard() {
    if (!card) return;
    const n = part1().filter(q => S.solved[q.id]).length;
    const note = card.querySelector('small');
    if (note) note.textContent = S.word ? ' 📜' : ` ${n}/${part1().length}`;
  }
  function mount() {
    if (card || !document.getElementById('panel-log')) return;
    card = document.createElement('div');
    card.className = 'card jump-card nazo-card';
    card.innerHTML = '<p><b>🔎 なぞとき</b><small></small></p><button type="button" class="btn" id="nazoBtn">ひらく</button>';
    const after = document.querySelector('#panel-log .course-card');
    if (after && after.parentNode) after.parentNode.insertBefore(card, after.nextSibling);
    else document.getElementById('panel-log').appendChild(card);
    card.querySelector('#nazoBtn').addEventListener('click', open);
    refreshCard();
  }

  // 名所に 着いて 新しい ヒントが ふえたら、小さく 知らせる（はじめて 読み込んだ ときは、もう ある ぶんを 知らせない）
  // 近づいたら「なにか ありそう」（ヒントの まだ ない 名所から 250m 以内。名所ごとに 1度だけ）
  const NEAR = 250;
  function nearCheck() {
    const me = here();
    if (!me) return;
    S.near = Array.isArray(S.near) ? S.near : [];
    for (const q of Z.quests) {
      if (!q.from || !live(q) || gotHint(q) || S.near.includes(q.from)) continue;
      const sp = spotOf(q.from);
      if (!sp || !Number.isFinite(sp.lat) || meters(me, sp) > NEAR) continue;
      S.near.push(q.from); save();
      toast(`🔎 ${placeIcon(q.from)}？`);
      refreshFab(); ping();
      return;
    }
  }

  // 段階ごとに 何人 のこったかを 数える（運営者の声「順に実装していって、この一覧から」2026-12-21。参考ゲーム一覧の 3番め：区の スタンプラリーの 段階ごとの 人数）
  // ・はじめた（窓を ひらいた か ヒントを 見つけた）→ ヒント3つ → 合言葉 → お店に 着いた（お店の版）→ 裏の なぞ ぜんぶ → 図鑑 4町。
  // ・A/B の 物差しに する：nsgAB.kpi（Worker と GA の ab_kpi。組つき）に のせる。1人 1段階 1回（記録は nsg_nazo_<版> の fun）。
  // ・この しくみが 入る 前に もう 進んで いた 段階は 送らない（1回めに しるしだけ つける。数が いちどに ふくらまない ように）。
  // ・送るのは 段階の 名前だけ。現在地・こたえの 字は 送らない。計測オフの 人からは ab.js が 送らない。遊ぶ 人には 何も 見せない。
  const FUNNEL = [
    ['nazo_start', () => !!S.opened || part1().some(gotHint)],
    ['nazo_hint3', () => part1().filter(gotHint).length >= 3],
    ['nazo_word', () => !!S.word],
    ['nazo_shop', () => shopOn && canAnswer(SHOP_Q)],
    ['nazo_ura', () => !!S.word && part2().every(q => S.solved[q.id])],
    ['nazo_zukan4', () => ZUKAN.every(zukanHas)],
  ];
  function funnel() {
    if (!G() || !G().state) return;   // ゲームの 記録が 読めるまで 待つ（名所の 記録なしで しるしを つけない）
    const first = !S.fun || typeof S.fun !== 'object';
    if (first) S.fun = {};
    let changed = first;
    for (const [step, reached] of FUNNEL) {
      if (S.fun[step] || !reached()) continue;
      S.fun[step] = first ? -1 : Date.now(); changed = true;   // -1：入る 前から（送らない）
      if (!first) { try { window.nsgAB && window.nsgAB.kpi(step); } catch (e) {} }
    }
    if (changed) save();
  }

  function watch() {
    if (!G() || !G().state) return;
    const now = items();
    if (!S.seen) { S.seen = now; save(); refreshFab(); funnel(); return; }
    nearCheck(); funnel();
    const fresh = now.filter(k => !S.seen.includes(k));
    if (fresh.length) {
      S.seen = [...S.seen, ...fresh]; save();
      const q = fresh.find(k => k[0] === 'q'), a = fresh.find(k => k[0] === 'a');
      if (q || a) { focus = (a || q).slice(2); toast(a ? '✍ こたえ' : '🔎 ヒント'); }   // 窓は ひとりでに 開かない（ゲームを 止めない。2026-12-21）。「🔎」を 押すと その 問いから
      else toast('💬');
      refreshFab(); ping();
      if (!win.hidden) render();
    }
  }

  const start = () => { mount(); mountFab(); watch(); setInterval(watch, 2000); setInterval(watchCover, 350); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();

  window.nsgNazo = { open, close, render, norm, watch, get state() { return S; }, TOWNS, get town() { return townId; }, PRIZE, ZUKAN, zukanHas, SHOP_Q, get shopOn() { return shopOn; }, FUNNEL, funnel, placeIcon };   // テスト用
})();
