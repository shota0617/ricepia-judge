// にしおさんぽGO：ご当地カード（ダムカードの様式）
// ・登録された写真ドット（photodots.json の全件）を、1枚ずつの「ご当地カード」にする追加モジュール。
//   地図に配置された分（photodots.js の matchAll で置けた分）は 近づくと収集できる。まだ配置されていない分も
//   アルバムには 未収集として載り、配置されたら そのまま収集の対象になる（置く場所は ここでは決めない）
//   既存の写真ドットの配置・表示には一切触らない（カードは その上に重ねる印と、せっていから開くアルバムだけ）
// ・米粒が カードの所まで転がると そのカードを収集する（localStorage nsg_gotouchi）。知らせは 流れを止めない小さな浮き文字だけ。
//   モーダル・ポップ・入力ブロックは出さない。競争・順位も無い
// ・変身：店主指示 2026-12-04 で いちど 削除した（米粒の 絵 そのもの を 取りかえて いた）。店主 2026-12-08「ご当地カードを ゲットすると 米粒が 変身する」
//   「米粒の 基本的な 形は 変えないが、そこに 追加して 変身を 加える」で、形は そのまま・上に かぶりもの を 足す 形で 入れ直した（下の「お米の 変身」）
// ・カードの顔は らいすぴあ の 様式：米の 白・稲わらの 金・田んぼの 緑。絵を 上に、名前を 下の 帯に。
//   裏は データ行・QR・まめちしき／みどころ。保存の 名前と、着いたら 取る 判定は 変えない。
// ・json が読めない・重ね描きで失敗しても、従来の動きは何も変わらない
(() => {
  'use strict';

  /* ===== 版（店主 2026-12-08「安城・岡崎・碧南 なども 名所カードを 充実させる」） ===== */
  // 安城・碧南・岡崎の 版 でも 同じ しくみ で カードを あつめる。版の ちがい は 置き場・名前・保存の 名前 だけ（純粋関数）。
  // 写真は その 版に 登録ずみ の ドット絵（<版>-go/photodots.json）。置き場所は 版の 写真ドット（edition-photodots.js）と 同じ 決め方。西尾は これまでどおり
  const EDITIONS = { anjo: ['あんじょうさんぽGO', '安城'], hekinan: ['へきなんさんぽGO', '碧南'], okazaki: ['おかざきさんぽGO', '岡崎'],
    gamagori: ['がまごおりさんぽGO', '蒲郡'], takahama: ['たかはまさんぽGO', '高浜'], kota: ['こうたさんぽGO', '幸田'] };
  function editionOf(id) {
    const e = typeof id === 'string' && Object.prototype.hasOwnProperty.call(EDITIONS, id) ? EDITIONS[id] : null;
    if (!e) return { id: '', dir: 'nishio-go/', key: 'nsg_gotouchi', app: 'にしおさんぽGO', city: '西尾', url: 'https://go.ricepia.jp/nishio-go.html', credit: 'nishio-go/photodot-credits.html' };
    return { id, dir: id + '-go/', key: id + '-go:nsg_gotouchi', app: e[0], city: e[1], url: 'https://go.ricepia.jp/' + id + '-go.html', credit: id + '-go/photodots.html' };
  }
  const ED = editionOf(typeof window !== 'undefined' && window.NSG_EDITION ? window.NSG_EDITION.id : '');
  // 版の カードの 絵：小さい 絵（photodots-s）は 西尾と 岡崎。ほかの 版は もとの 絵を そのまま 読む（字は esc ずみ の まま 入れかえる だけ）
  // 小さい 絵の ある 版（岡崎。okazaki-go/photodots.js の small）は、版の 小さい 絵を 先に 読み、読めなければ もとの 絵
  const edSmall = () => !!(typeof window !== 'undefined' && window.nsgEditionPhotoDots && window.nsgEditionPhotoDots.small === true);
  const edImg = html => (ED.id ? String(html).replace(/src="nishio-go\/photodots-s\/([^"]*)" onerror="this\.onerror=null;this\.src='nishio-go\/photodots\/([^']*)'"/g,
    (m, sm, f) => edSmall() ? 'src="' + ED.dir + 'photodots-s/' + sm + '" onerror="this.onerror=null;this.src=\'' + ED.dir + 'photodots/' + f + '\'"' : 'src="' + ED.dir + 'photodots/' + f + '"') : html);

  /* ===== テーマ（純粋関数） ===== */
  // コードは ダムカードの右上の記号（FNW など）にならった 3文字。並びは カード番号の 並び順にも使う
  const THEMES = [
    { key: 'castle', label: '城', code: 'CST' },
    { key: 'matcha', label: '抹茶', code: 'MAT' },
    { key: 'sea', label: '海', code: 'SEA' },
    { key: 'jinja', label: '寺社', code: 'JNJ' },
    { key: 'station', label: '駅', code: 'STN' },
    { key: 'shop', label: '店', code: 'SHP' },
    { key: 'food', label: '食', code: 'FOD' },
    { key: 'machi', label: 'まち', code: 'TWN' },
  ];
  const THEME_OF = {};
  for (const t of THEMES) THEME_OF[t.key] = t;
  // 同じ 名所の カードを 1枚に しぼる（近い 順。きょうの カード・行き先の カードは いつも のこし、その 名所の ふつうの カードは まぜない）。hits は [距離の 2乗, カード] の 列
  function onePerPlace(hits, first) {
    const key = h => String(h[1].full || h[1].name || h[1].file);
    const seen = new Set(), keep = [], rest = [];
    for (const h of hits) if (first && first(h[1].file)) { keep.push(h); seen.add(key(h)); }
    for (const h of hits.slice().sort((a, b) => a[0] - b[0])) {
      if (first && first(h[1].file)) continue;
      if (seen.has(key(h))) rest.push(h);
      else { seen.add(key(h)); keep.push(h); }
    }
    return { keep, rest };
  }
  /* ===== まちの 版：1つの 場所で 1回に 1枚（純粋関数。店主の 通し遊び 2026-12-12「同じ 場所の カードが どこまでも 出る」） =====
     写真 1枚が カード 1枚 なので、安城駅 だけ で 125枚 ある。山を タップ する たび・足もとに いる だけ で、同じ 名前の カードが つぎつぎ 出て いた。
     ・1つの 場所（placeKey）で カードを 1枚 もらったら、その 場所の ほかの カードは、お米が 山から COLLECT_LEAVE マス はなれて、もどって 来る まで 取れない（stayNext）
     ・きょうの カード・行き先の カード（first）は いつも 取れる。1回に 取る 枚数（COLLECT_MAX）・カードの 置き場・番号は 変えない */
  const placeKey = c => String((c && (c.full || c.name || c.file)) || '');
  // その 場所の カードの 山から はなれたか：山の どの カード（広げた 先・もとの 1点）からも leave マス より 遠い。場所の 分からない カード だけ の 山は はなれた あつかい
  function stayLeft(list, x, y, leave) {
    for (const c of Array.isArray(list) ? list : []) {
      if (!c || !okPos(c.tile)) continue;
      if (Math.hypot(c.tile.x + (c.dx || 0) - x, c.tile.y + (c.dy || 0) - y) <= leave || Math.hypot(c.tile.x - x, c.tile.y - y) <= leave) return false;
    }
    return true;
  }
  // 止めて いる 場所の つぎの ようす：out（もらった あと、山の 外に 出た ことが あるか）・left（いま 山の 外か）→ 'free'（外に 出て もどった：また 取れる）／true／false。
  // 「はなれたら すぐ 取れる」に しない：遠くから タップで 取った とき（お米は はじめから 山の 外）に、つづけて 何枚でも 取れて しまう
  function stayNext(out, left) { return left ? true : out ? 'free' : false; }
  // いま 1枚 もらった 場所（stay：placeKey を かぎに した Map・Set）の カードか。きょうの カード（first）は 止めない
  function stayBlocks(stay, c, first) {
    return !!c && !!stay && typeof stay.has === 'function' && stay.has(placeKey(c)) && !(typeof first === 'function' && first(c.file));
  }
  // ひとりでに 取って よいか（足もとの カード・お米が かさなった 印）：前に カードを もらった 所（at。はじめは 始まりの 場所）から step マス 動いて から。
  // 何も して いない のに 2枚め・3枚めが 出て いた（安城：無操作で 14秒に 3枚。「あそびかた」を 開いて いる 間にも ふえた）
  function movedSince(at, x, y, step) {
    if (!okPos(at)) return true;
    return [x, y, step].every(v => typeof v === 'number' && isFinite(v)) && Math.hypot(x - at.x, y - at.y) >= step;
  }
  // はじめての 1枚を、さわらない 人に わたす 時刻か：地図が 出そろって（readyAt。ページの 読みこみが 終わった 時刻）から idle ms たった とき。
  // 前は お米の 場所が 決まった 時（seenAt）から 数えて いて、読みこみの おそい 回線では 地図が 出た とたん に 札が 出た（地図の 部品を 4秒 おくらせると、地図が 出て 0.7秒）。
  // いつまでも 読みこみが 終わらない 端末 でも、seenAt から idle + cap ms で わたす
  function giftIdleDue(now, seenAt, readyAt, idle, cap) {
    if (![now, seenAt, idle, cap].every(v => typeof v === 'number' && isFinite(v))) return false;
    if (typeof readyAt === 'number' && isFinite(readyAt) && readyAt > 0) return now - Math.max(seenAt, readyAt) > idle;
    return now - seenAt > idle + cap;
  }
  // 大きな カードを ✕ で とじた あとか：その カードの まま、お米が とじた 所から leave マス 以内に いる 間
  function spotClosed(off, file, x, y, leave) {
    return !!off && off.file === file && okPos(off) && Math.hypot(x - off.x, y - off.y) <= leave;
  }
  // 大きな カードの ✕ の 置き場（左上の 角）：カードの 四角の 外（右どなり → 左どなり → 上）に 置く。どこにも 入らない とき だけ 右上の 角に 重ねる（over）。
  // card・map：[左, 上, 右, 下]。size：✕ の 大きさ（44px）。「見えて いる カードを 押すと 取れる」所を ✕ で ふさがない
  function spotXAt(card, map, size, gap) {
    const ok = a => Array.isArray(a) && a.length === 4 && !a.some(v => typeof v !== 'number' || !isFinite(v));
    if (!ok(card) || !ok(map) || !(size > 0) || map[2] - map[0] < size + gap * 2 || map[3] - map[1] < size + gap * 2) return null;
    const cl = (v, a, b) => Math.max(a, Math.min(b, v));
    const y = cl(card[1], map[1] + gap, map[3] - gap - size);
    if (card[2] + gap + size <= map[2] - gap && card[2] + gap >= map[0] + gap) return { x: card[2] + gap, y, over: false };
    if (card[0] - gap - size >= map[0] + gap && card[0] - gap <= map[2] - gap) return { x: card[0] - gap - size, y, over: false };
    if (card[1] - gap - size >= map[1] + gap) return { x: cl(card[2] - size, map[0] + gap, map[2] - gap - size), y: card[1] - gap - size, over: false };
    return { x: cl(card[2] - size, map[0] + gap, map[2] - gap - size), y, over: true };
  }
  // アルバム：同じ 場所の カードを 1ますに まとめる（items の 順の まま。場所の 順は その 場所の 1枚めが 出た 順）。
  // 返す：[{ key, name, files, total, got, face }]。face：ますの 顔に する カード（あつめた 1枚め。無ければ 1枚め）。カードは 減らさない・番号も 変えない
  function albumGroups(items, got) {
    const has = new Set(Array.isArray(got) ? got : []), by = new Map(), out = [];
    for (const c of Array.isArray(items) ? items : []) {
      if (!c || !c.file) continue;
      const k = placeKey(c);
      let g = by.get(k);
      if (!g) { g = { key: k, name: String(c.full || c.disp || c.name || ''), files: [], total: 0, got: 0, face: '' }; by.set(k, g); out.push(g); }
      g.files.push(c.file); g.total++;
      if (has.has(c.file)) { g.got++; if (!g.face) g.face = c.file; }
    }
    for (const g of out) if (!g.face) g.face = g.files[0];
    return out;
  }
  // まちの 版の アルバムの 切りかえの 名前（数える もの が ちがう ものは 単位を 書く）：
  // 「駅 0/9」（制覇した 駅の 数）と 分類の「駅 15/125」（駅の カードの 枚数）が 同じ「駅」で ならび、数が 合わない ように 見えた
  function cityTabLabel(tab, v, ev) {
    if (tab === 'eki') return ev && ev.n ? '駅制覇 ' + ev.doneN + '/' + ev.n + '駅' : '';
    if (tab === 'meisho') return v && v.meishoN && v.meishoN < v.total ? '名所だけ ' + v.meishoN + '枚' : '';
    return '';
  }
  // まちの 版 だけ の 区分（西尾の 区分と 番号は 変えない）。当てはまらなければ ''
  // 先に 見る もの：橋は まち（桜城橋が 城に なって いた）／神社の 名前に「城」が 入って いても 寺社（龍城神社）。神明社・大神社 も 寺社／みりんは 食（九重味淋）
  function cityThemeFirst(n) {
    if (/橋$|橋（/.test(n)) return 'machi';
    if (/神社|神明社|八幡|天満宮|稲荷|神宮|大社|祇園/.test(n)) return 'jinja';
    if (/味淋|味醂|みりん/.test(n)) return 'food';
    return '';
  }
  // 城・寺社・駅・海・食の きまりの あと、店の きまりの 前に 見る もの：美術館・博物館・図書館・体育館・資料館・市役所 などの 公共の 建物は まち（「館」の 1字で 店に なって いた）。分類が 店舗・食べ物の ものは さわらない
  function cityThemePublic(n, category) {
    if (category === '店舗' || category === '食べ物') return '';
    return /美術館|博物館|図書館|体育館|資料館|科学館|家康館|ドラマ.*館|市役所|警察署/.test(n) ? 'machi' : '';
  }
  // 名前と分類から テーマを決める（上が 優先）。決められないものは「まち」
  function themeOf(name, category) {
    const n = String(name || '');
    if (ED.id) {   // まちの 版 だけ の 直し（西尾の 区分と 番号は 変えない）。実プレイ検証 #015・#068・#091
      const soft = cityThemeFirst(n);
      if (soft) return soft;
    }
    if (/城|櫓|本丸|二の丸|天守/.test(ED.id === 'anjo' ? n.replace(/安城/g, '') : n)) return 'castle';   // 安城版：市の 名前の「城」は 城の カードに しない（安城駅 が 城に なって いた）
    if (/抹茶|茶園|茶畑|てん茶|碾茶|茶摘/.test(n)) return 'matcha';
    if (/神社|八幡|天満宮|稲荷|神宮|大社|祇園/.test(n)) return 'jinja';
    if (/寺|観音|仏|堂|教会|チャーチ|礼拝/.test(n)) return 'jinja';
    if ((/院(?:$|[（(・\s　])/.test(n) || /寺院/.test(n)) && !/病院|医院|美容院|整骨院|接骨院|鍼灸院|治療院|学院|産院|書院|地理院/.test(n)) return 'jinja';   // 龍海院・宝珠院 など（お寺）。「海」の 1字で 海に 入って いた（岡崎の 海 23枚の うち 15枚）
    if (/^西尾市コンベンションホール/.test(n)) return 'machi';   // 名前の かっこの 中の「西尾駅前」で 駅の カードに なって いた
    if (/駅|停車場/.test(n)) return 'station';
    if (/佐久島|海|港|海岸|ビーチ|干潟|漁港|さかな村|水産|船|灯台|島/.test(n.replace(/東海道|東海/g, ''))) return 'sea';   // 「東海道」の「海」は 海では ない（岡崎の 版画 8枚）
    if (category === '食べ物' || /うなぎ|えびせん|味噌|もち|餅|菓子|せんべい|カツ|グルメ/.test(n)) return 'food';
    if (ED.id && cityThemePublic(n, category)) return 'machi';
    if (category === '店舗' || /店|カフェ|食堂|工房|市場|屋|館|文庫|資料館|美術館|博物館/.test(n)) return 'shop';
    return 'machi';
  }

  // 写真の 元の ファイル名（「Keep tower of Okazaki Castle.jpg」など）は カードの 文に 出さない（まちの 版で「まめちしき」「ひとこと」に 英語の ファイル名が 出て いた）
  // カードの 絵（artSrc）を そのまま 出す カードか：写真の カードと、名所の id だけの カード（写真の ファイルが 無い。天竹神社 など 165枚）。
  // 前は 名所の id を 写真の 名前と して 読み、絵が 出ず、地図の 印も 出なかった（2026-12-28 に 遊んで 見つけた）
  const artFace = c => !!c && !!((c.photoFace && c.artSrc) || (c.artSrc && !/\.[a-z]+$/i.test(String(c.file))));
  // みどころの 文の うしろに ついた 出典・加工の ことわりを はずす（同じ ことわりは カードの 下の 1行（creditHTML）と 写真の 一覧に 出る）
  const CREDIT_TAIL = /\s*（(?:[^（）]|（[^（）]*）)*(?:原写真|原題|出典|ドット絵|撮影者|権利者)(?:[^（）]|（[^（）]*）)*）。?\s*$/;
  const noCredit = s => {
    const all = String(s == null ? '' : s).trim(), old = /1923年刊行時の資料『愛知県幡豆郡誌』/.test(all);
    let t = all;
    for (let n = 0; n < 3; n++) {
      const b = t, u = t.replace(CREDIT_TAIL, '').trim();
      if (u) t = u;
      const ps = t.match(/[^。]+。?/g) || [];
      if (ps.length > 1 && /ドット絵|原写真|フォトギャラリー/.test(ps[ps.length - 1])) t = ps.slice(0, -1).join('').trim();
      if (b === t) break;
    }
    return old && t !== all ? t + '（1923年の本『愛知県幡豆郡誌』の写真から）' : t;
  };
  const noFileName = s => { const t = String(s == null ? '' : s).trim(); return /\.(jpe?g|png|gif|tiff?|webp|svg)$/i.test(t) ? '' : t; };

  /* ===== 名前の ならし方（純粋関数） ===== */
  const norm = s => String(s == null ? '' : s).replace(/[\s　]+/g, '').replace(/ヶ/g, 'ケ').replace(/ヵ/g, 'カ');
  function coreOf(s) {
    let t = String(s == null ? '' : s), prev = null;
    while (prev !== t) { prev = t; t = t.replace(/（[^）]*）/g, '').replace(/\([^)]*\)/g, ''); }
    return norm(t);
  }
  // ふりがなは、読みが確かな 名所だけ（推測で 付けない）。無い カードは ふりがなの 行を 出さない
  const FURIGANA = {
    '西尾城': 'にしおじょう',
    '西尾市歴史公園': 'にしおしれきしこうえん',
    '岩瀬文庫': 'いわせぶんこ',
    '西尾市岩瀬文庫': 'にしおしいわせぶんこ',
    '旧近衛邸': 'きゅうこのえてい',
    '伊文神社': 'いぶんじんじゃ',
    '八ツ面山': 'やつおもてやま',
    '佐久島': 'さくしま',
    '久麻久神社': 'くまくじんじゃ',
    '三河一色諏訪神社': 'みかわいっしきすわじんじゃ',
    '一色さかな広場': 'いっしきさかなひろば',
    '三河工芸ガラス美術館': 'みかわこうげいガラスびじゅつかん',
    '愛知こどもの国': 'あいちこどものくに',
    '金蓮寺': 'こんれんじ',
    '妙善寺': 'みょうぜんじ',
    '西尾駅': 'にしおえき',
    '米津駅': 'よねづえき',
    '吉良吉田駅': 'きらよしだえき',
    '近藤米穀店': 'こんどうべいこくてん',
  };
  const furiganaOf = name => FURIGANA[name] || '';
  // 長い 名前を max字 までに する（字の とちゅうで 切らない）。max字に おさまる いちばん うしろの 切れ目で 切る：
  //  ・区切り（・／。、「（※）の 前
  //  ・助詞（の・と・に・を・で・へ）の 前。ただし 4字 以上 のこり、助詞の 前と 次が ひらがなで なく（「この」「にしお」「されている」の 中では 切らない）、
  //    かぎかっこ「」の 中で ない 所 だけ
  //  切れ目が 無い 名前（長い カタカナ・英字の 店名 など）は max字で 切る
  function shortName(text, max) {
    const t = String(text == null ? '' : text);
    if (t.length <= max) return t;
    const kana = ch => /[ぁ-ん]/.test(ch || '');
    let cut = -1, quote = 0;
    for (let i = 0; i <= max && i < t.length; i++) {
      const ch = t[i];
      if (i >= 2 && '・／。、「（※'.includes(ch)) cut = i;
      else if (i >= 4 && !quote && 'のとにをでへ'.includes(ch) && !kana(t[i - 1]) && !kana(t[i + 1])) cut = i;
      if (ch === '「') quote++; else if (ch === '」' && quote) quote--;
    }
    return cut > 0 ? t.slice(0, cut) : t.slice(0, max);
  }
  // カードの 題（12/29）：「神下町で撮影されたうな丼」が「神下町で撮影された」に、「一色町池田・家並みを抜ける小道」が「一色町池田」に なり、何の カードか 分からなかった。
  // 町の 名前より 中身を 先に 出す。もとの 名前は full と 裏面に のこる。番号は もとの 題の 順の まま（buildCards で 並べた あとに つける）
  function midashi(full, disp) {
    let t = String(full || '').replace(/^.{1,12}?で(撮影された|撮った)/, '').replace(/^(写真|風景)$/, '').replace(/^西尾市・/, '');
    if (!t) return disp;
    if (t.length <= 14 && t !== full) return t;
    if (t.length <= 14) return disp;
    const m = /^([^・]{1,9}?(?:町|丁目|[町村]?[^・]{0,4}))・(.+)$/.exec(t);
    const machi = m && /^(.{0,6}町.{0,5}|.{1,7}丁目)$/.test(m[1]);   // 町の 名前だけの ときは「・」の 後ろが 中身
    if (machi) t = m[2];
    t = t.replace(/を(上空|空)から$/, '');
    if (t.length <= 14) return t;
    const head = t.split(/[・／。、「（(※]/)[0].trim();
    if (!machi && head.length >= 4 && head.length <= 14) return head;   // 「西尾中央幼稚園・水路と…」は 名前の ほう
    // 長い 文：後ろの 名前（「岩場でカニを食べるキョウジョシギ」→「キョウジョシギ」）
    const tail = /^.*[一-龠ぁ-ん](?:る|た|ぶ|む|す|い|く)([一-龠ァ-ヶーA-Za-z0-9０-９][^（(]*)$/.exec(t);
    if (tail && tail[1].length >= 3 && tail[1].length <= 14) return tail[1];
    const no = t !== full && !m && t.slice(t.lastIndexOf('の') + 1);   // 「ヤリイカと野菜のペペロンチーノ」は 料理の 名前
    if (no && no.length >= 3 && no.length <= 14) return no;
    let cut = shortName(t, 14);
    const to = cut.lastIndexOf('と');
    if (t[cut.length] === 'の' && to >= 5) cut = cut.slice(0, to);
    if (cut.length > 5) cut = cut.replace(/と$/, '');   // 「外観と（「南安城駅」の 看板）」→「外観」。「路地と青緑（の屋根）」→「路地」
    return cut.length >= 3 ? cut.replace(/[(（「].{0,6}$/, '') || cut : disp;
  }
  // 町の 名前や 店の 名前の 字だけで 種類を まちがえて いた 物を 直す（12/29）：「寺津」「寺嶋」が 寺社、「小島町」「巨海」が 海、「おもちゃ館」が 食べ物に なって いた
  const CHIMEI = /安城|鶴城|名城|城山|大城|王ノ城|寺津|寺嶋|寺部|三洋堂|魁堂|仏壇|小島|十郎島|枇杷島|岡島|宅野島|養[ケヶが]島|松木島|酒手島|三江島|大島|作島|巨海|港町|港前|海老|道の駅|島の駅|おもちゃ|フカツ|西城用水|錦城町|風月堂|橋文堂|高島/g;
  function hontoTheme(c) {
    let n = c.name.replace(CHIMEI, '');
    if (/佐久島|おひるねハウス/.test((c.place || '') + c.name) && themeOf(n, c.category) === 'machi') return 'sea';   // 「おひるねハウス」の 1枚だけ まち だった
    if (/カモメの駐車場|キョウジョシギ/.test(n)) return 'sea';   // 佐久島の アート
    if (/^名鉄(西尾線|\d+系)|モハ52/.test(n) && c.category === '乗り物') return 'station';   // 電車
    if (/^鳥居/.test(n)) return 'jinja';
    if (/葵製茶/.test(n)) return 'matcha';
    if (/^西尾劇場/.test(n)) return 'machi';   // もと 映画館。かっこの 中の「駄菓子屋」で 食べ物に なって いた
    const mise = c.category === '店舗' || c.category === '食べ物';
    if (/うなぎ/.test(n)) n = n.replace(/水産/g, '');
    if (mise) n = n.replace(/駅[^（(]{0,3}店|駅周辺|駅付近|駅東側/g, '');   // 「西尾駅東店」は 駅では なく 店
    else {   // 「屋根」「名古屋」の「屋」や、図書館・公民館が 店に なって いた。神明社・お地蔵さんは 寺社、砂浜や 磯は 海
      if (/^(西尾市資料館|旧西尾郵便局)/.test(n)) return 'machi';
      if (/^勝山寺/.test(n) || (/神明社|地蔵|祠|若宮八社|境内/.test(n) && !/古戦場|前$|バス停/.test(n))) return 'jinja';
      if (/砂浜|浜道|の浜(?!町)|浜沿い|磯|防波堤|波よけ|突堤|桟橋|^波[ヶケ]崎|^小浜$|(寺部|生田|吉田|千間|宮崎|鳥羽|入江)の.{0,4}(護岸|岸壁)/.test(c.name)) return 'sea';
      n = n.replace(/屋根|小屋|屋敷|名古屋|井桁屋|長屋門|二屋/g, '');
      const t = themeOf(n, c.category);
      return t === 'shop' && /(図書|資料|公民|体育|美術|博物|児童|記念|会|びの)館|文庫/.test(n) && !/店|カフェ/.test(n) ? 'machi' : t;
    }
    return themeOf(n, c.category);
  }
  // 地区（spots.json の area）の 表示名
  const AREA_LABEL = { isshiki: '一色町', kira: '吉良町', hazu: '幡豆町', terazu: '寺津町', hirasaka: '平坂町', yonezu: '米津町', fukuchi: '福地町', sakae: '栄町' };

  /* ===== カード一覧を 作る（純粋関数） ===== */
  // list：photodots.json（file ごとの 説明）／pins：matchAll の結果（地図に 置けた分）／spotsJ：spots.json
  // カードは 登録の 全件ぶん作る。配置できた分は lat/lng と placed=true を持ち、地図で 収集できる。
  // まだ配置されていない分は lat/lng=null・placed=false で、アルバムに 未収集として載るだけ（収集は されない）
  // 並び：テーマの順 → 名前 → ファイル名。番号は No.001 から
  function buildCards(list, pins, spotsJ) {
    // coreOf は 同じ 名前で 何万回も 呼ばれる（カード × 名所）。答えを おぼえて おく（答えは 同じ・速さ だけ）
    const coreMemo = new Map();
    const coreM = x => { let v = coreMemo.get(x); if (v === undefined) { v = coreOf(x); coreMemo.set(x, v); } return v; };
    const meta = new Map();
    for (const it of list || []) if (it && it.file) meta.set(it.file, it);
    const pinByFile = new Map();
    for (const p of pins || []) if (p && p.file) pinByFile.set(p.file, p);
    const spots = spotsJ && Array.isArray(spotsJ.spots) ? spotsJ.spots : [];
    const spotFor = pin => {
      const pc = coreM(pin.name);
      for (const s of spots) {
        if (!s || !s.name) continue;
        if (coreM(s.name) === pc) return s;
        for (const a of s.match || []) if (coreM(a) === pc) return s;
      }
      for (const s of spots) {
        if (!s || !s.name) continue;
        const sc = coreM(s.name);
        if (sc.length >= 3 && (pc.includes(sc) || sc.includes(pc))) return s;
        for (const a of s.match || []) { const ac = coreM(a); if (ac.length >= 2 && pc.includes(ac)) return s; }
      }
      return null;
    };
    const cards = [];
    const seen = new Set();
    const addCard = (file, name, it, pin) => {
      let spot = spotFor({ name });
      // 名前の 一部が 同じ だけの ちがう 場所に、名所の 説明を つけない（白山神社に 佐久島の「山神社」、北安城駅に「安城駅」など）。
      // カードの 場所が 名所から 500m より はなれて いたら 結ばない。広い 公園の 中（愛知こどもの国の あさひが丘 など、名前が 名所の 名前で 始まる もの）は 1.2km まで
      if (spot) {
        const pc = coreM(name), sc = coreM(spot.name);
        if (sc === pc + '古墳' || pc === ED.city + '市') spot = null;   // 正法寺（お寺）と 正法寺古墳。市の 旗や しるし
        else if (pin && Number.isFinite(spot.lat) && Number.isFinite(spot.lng)) {
          const far = Math.hypot((pin.lat - spot.lat) * 111000, (pin.lng - spot.lng) * 91000);
          if (far > (pc !== sc && pc.startsWith(sc) ? 1200 : 500)) spot = null;
        } else if (!pin && Array.isArray(it.at)) spot = null;   // 西尾の 外と 確かめた 写真
      }
      // 表示名：名所の 短い 呼び名（match）が 写真の 名前に 含まれていれば それ。無ければ 括弧を 外した 名前
      let disp = '';
      if (spot && Array.isArray(spot.match)) {
        const pc = coreM(name);
        const hits = spot.match.map(coreOf).filter(a => a && pc.includes(a)).sort((a, b) => a.length - b.length);
        if (hits.length) disp = hits[0];
      }
      if (!disp) disp = coreM(name) || name;
      // 14字を こえる 名前は、字の とちゅうで 切らない：「・」「／」の 区切りで 14字に おさまる 所まで（店主 2026-12-05「字が切れている」）。
      // 区切りが 無い ときだけ 14字で 切る。切る 前の 名前は full に のこし、アルバムの 表の 下と 裏面（名所）で ぜんぶ 見せる
      const full = disp;
      if (disp.length > 14) disp = shortName(disp, 14);
      const theme = themeOf(name, it.category);
      // 名所カード（店主 2026-12-06「名所カードを分けて」）：名所の 一覧（spots.json）に 名前が ある 場所の、上空写真で ない カード。
      // 地元の 人が「見たこと ある」と 思える 場所。ほかの カード（風景・上空写真 など）は 消さない・番号も 変えない
      const aerial = it.artist === '国土地理院' || /cyberjapandata/.test(it.source || '');
      cards.push({
        file, name, disp, full, aerial, meisho: !!spot && !aerial, place: spot && !aerial ? spot.name : '',
        air: aerial || fromAir(it) || TODAY_SKIP.has(file),
        major: isMajor({ file, name, subject: it.subject || '', caption: it.caption || '', category: it.category || '', aerial, license: it.license || '', place: spot && !aerial ? spot.name : '' }),
        lat: pin ? pin.lat : null, lng: pin ? pin.lng : null, placed: !!pin,
        theme, subject: noFileName(it.subject), caption: noCredit(noFileName(it.caption)), category: it.category || '',
        license: it.license || '', artist: it.artist || '', source: it.source || '',
        desc: spot ? (spot.desc || '') : '', area: spot ? (AREA_LABEL[spot.area] || '') : '',
        url: spot ? (spot.url || '') : '',
      });
    };
    // 登録の 全件を カードにする（配置できた分には pin の 座標が つく）
    for (const it of list || []) {
      if (!it || !it.file || !it.name || seen.has(it.file)) continue;
      seen.add(it.file);
      addCard(it.file, it.name, it, pinByFile.get(it.file) || null);
    }
    // 一覧に 無い pin が 万一あっても、従来どおり カードにする
    for (const pin of pins || []) {
      if (!pin || !pin.file || seen.has(pin.file)) continue;
      seen.add(pin.file);
      addCard(pin.file, pin.name, meta.get(pin.file) || {}, pin);
    }
    const order = new Map(THEMES.map((t, i) => [t.key, i]));
    cards.sort((a, b) => (order.get(a.theme) - order.get(b.theme))
      || (a.disp < b.disp ? -1 : a.disp > b.disp ? 1 : 0)
      || (a.file < b.file ? -1 : a.file > b.file ? 1 : 0));
    // 「安城」「鶴城」「城山」などの 字だけで 城の カードに なって いた 物（桜井駅・郵便局 など）を、本当の 種類へ。番号は もとの まま
    if (!ED.id) for (const c of cards) c.theme = hontoTheme(c);
    if (!ED.id) for (const c of cards) {   // 見せる 題。disp（もとの 名前の 頭から 切った もの）は 並びと 場所あてに 使う
      if (/方面への案内/.test(c.name)) { c.full = c.name.replace(/（.*$/, ''); c.dai = '源徳寺方面への案内'; continue; }   // 道の 案内板。名前の 中の 寺の 名で「華蔵寺」に なって いた
      c.dai = midashi(c.full, c.disp);
    }
    cards.forEach((c, i) => { c.no = i + 1; c.noLabel = 'No.' + String(i + 1).padStart(3, '0'); });
    return cards;
  }
  // 裏面の データ行（ダムカードの DAM-DATA 風）
  function cardBackFields(card, day) {
    const rows = [
      ['名　所', card.name],
      ['所在地', '愛知県' + ED.city + (ED.id === 'kota' ? '町' : '市') + (card.area ? '（' + card.area + '）' : '')],
      ['テーマ', THEME_OF[card.theme].label],
      ['ひとこと', card.caption || card.subject || ''],
    ];
    const d = dayText(day);
    if (d) rows.push(['あつめた日', d]);   // 取った 日（ダムカードを 集める 人は「行った 日」を 記録に する。docs/gotouchi-cert.md）。記録が 無い カードには 出さない
    return rows;
  }
  // 日の 番号（日本時間で 数えた 日）→「2026年12月7日」。数で ない・0 以下 は ''
  function dayText(day) {
    if (typeof day !== 'number' || !isFinite(day) || day <= 0) return '';
    const t = new Date(day * 86400000);
    return t.getUTCFullYear() + '年' + (t.getUTCMonth() + 1) + '月' + t.getUTCDate() + '日';
  }

  /* ===== 認定証（純粋関数。店主 2026-12-07「それで進めて」：認定証 → キラ の 順） ===== */
  // カードを 取った 名所の 数（か所）が 5・10・30・50 に とどいたら、小さな 札で 知らせる（窓では ない・お米は 動かせる・その 段は 1回 だけ）。LINE で 送れる。
  // 枚数では 数えない：駅の ように 写真が 多い 場所では 1回で 28枚 取れて、「10枚 認定」が 最初の 30秒で 出た（ブラウザの 確かめ 2026-12-07）
  function certStepsFor(total) {
    const steps = [5, 10, 30, 50];
    if (!Number.isInteger(total) || total <= 0 || total >= 50) return steps;
    return [...steps.filter(n => n < total), total];
  }
  const CERT_STEPS = certStepsFor();
  function certOf(n) {
    const k = Math.max(0, Math.floor(Number(n) || 0));
    const step = CERT_STEPS.filter(x => k >= x).pop() || 0, next = CERT_STEPS.find(x => x > k) || 0;
    return { step, next, left: next ? next - k : 0 };
  }
  // before 枚 → after 枚 で こえた いちばん 上の 段（こえて いなければ 0）
  const certCrossed = (before, after) => CERT_STEPS.filter(x => before < x && after >= x).pop() || 0;
  function certView(step, files, names, url) {
    if (!CERT_STEPS.includes(step)) return null;
    const c = certOf(step), u = url || DONE_URL;
    const text = ED.app + ' で ' + ED.city + 'の 名所 ' + step + 'か所の カードを あつめたよ🏅';
    return { title: '🏅 名所 ' + step + 'か所 認定', sub: c.next ? 'つぎは ' + c.next + 'か所' : 'すごい！ いちばん 上の 認定', files: (files || []).slice(0, 3), names: (names || []).slice(0, 3), text, ev: 'gotouchi_cert',
      line: 'https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(u) + '&text=' + encodeURIComponent(text) };
  }

  /* ===== メジャーな 場所の カード（純粋関数。店主指示 2026-12-07「メジャーな 写真 のみ に 絞った 方が いい」「メジャーな 場所で 決めて」） ===== */
  // きょうの 3枚は、見て すぐ 分かる 場所の カード だけ から えらぶ。空から 見た 写真・有名で ない お寺や 神社・一覧に 無い 店や 風景は えらばない
  // （えらばない だけ。地図には 置いた まま で、取れる。数も 場所も 変えない）
  // ・名所の 一覧に ある 場所（お寺・神社は、名の 通った MAJOR_TEMPLES だけ）
  // ・市の 資料・案内サイトで 人が 多い と された 場所（MAJOR_NAMES。調べ：docs/gotouchi-major.md）
  // ・名鉄の 電車（店主「名鉄電車などは 馴染みが ある」）
  const MAJOR_TEMPLES = ['華蔵寺', '金蓮寺', '実相寺', '紅樹院', '妙善寺', '常福寺', '伊文神社', '三ヶ根観音', '幡頭神社'];
  const MAJOR_NAMES = ['憩の農園', 'さかな広場', 'こどもの国', '岡ノ山', '抹茶ミュージアム', 'ガラス美術館', 'みそぱーく', 'ヴェルサウォーク'];   // ヴェルサウォーク：西尾駅の すぐ 前の 商業施設（店主 2026-12-07「その順で進めて」②：駅の 近くに メジャーな カードが 駅 しか 無く、3枚めが 900m 先に なった）
  const RELIGIOUS = /寺|院|神社|八幡|宮$|宮（|社$|社（|堂|観音|不動|天満|古墳/;
  // 空から 撮った 写真（市の フォトギャラリーの「航空写真」など）：国土地理院の 航空写真（aerial）と 同じく、きょうの 3枚に えらばない。
  // 店主 2026-12-07「航空写真は 除外」。ブラウザの 確かめで、きょうの 3枚に 市役所の 航空写真が 入って いた（21枚が すり抜けて いた）。
  // えらばない だけ（地図の 置き場・名所の 数え方・枚数は 変えない）
  const fromAir = c => /空から|航空写真|空撮|上空/.test(String((c && c.name) || '') + String((c && c.subject) || '') + String((c && c.caption) || ''));
  // 名前と 絵が 合わない カード（店主 2026-12-07「西尾市役所の 画像が おかしい。他にも 名前と 合って いない 写真 が ないか 確認して」）：
  // メジャーな カード 387枚を 1枚ずつ 目で 見て、名前の 場所が 絵から 分からない もの を ここに 書いた（docs/gotouchi-face.md）。
  // きょうの 3枚に えらばない・キラに しない だけ（地図の 置き場・枚数・アルバムは 変えない）
  const TODAY_SKIP = new Set([
    // ヴェルサウォーク西尾：看板の 字が ちがう 絵・料理の アップ（2枚）
    'Aichi_Nishio_c20260505_1535_dot.png',
    '19027479984_e775533116_o_dot.png',
    // ものの アップ・空・海・草 だけ（場所が 分からない）（44枚）
    '13914565108_8ec1055a2f_o_dot.png',
    '15502134630_00843850db_o_dot.png',
    '20170222_p7_obj150_dot.png',
    '20413056995_f2fe1d8599_o_dot.png',
    '20798061909_b369e6b2b3_o_dot.png',
    '20798065489_d6b8be427e_o_dot.png',
    '20992342811_ea9ef97e71_o_dot.png',
    '2168134677_f79fa08599_o_dot.png',
    '2168925750_3ed4833c6e_o_dot.png',
    '31856260901_65783062a7_o_dot.png',
    '3280031147_429cb671d8_o_dot.png',
    '3280045447_941c906c49_o_dot.png',
    '3280049267_a880d99ece_o_dot.png',
    '3280853154_73e1dda843_o_dot.png',
    '3280868996_90062f305b_o_dot.png',
    '35umi4siryou_p18_obj162_dot.png',
    '35umi4siryou_p23_obj406_dot.png',
    '35umi4siryou_p7_obj26_dot.png',
    '3914298885_0670865a75_o_dot.png',
    '3914300331_bbdbc9402f_o_dot.png',
    '3914315707_7c54f9dec3_o_dot.png',
    '3914341629_e049b48a4c_o_dot.png',
    '3914342279_93f9328a52_o_dot.png',
    '3914351925_7eed307405_o_dot.png',
    '3915089306_7de23f7820_o_dot.png',
    '3915090888_db0025cdeb_o_dot.png',
    '3915097636_fdb49feb3a_o_dot.png',
    '3915101500_7c8040d7cb_o_dot.png',
    '3915112914_d8f5ec85f3_o_dot.png',
    '3915117402_66af55ea51_o_dot.png',
    '3915120352_ae1246c003_o_dot.png',
    '3915128306_8622848cd3_o_dot.png',
    '3915137666_5e55e19259_o_dot.png',
    '4941080315_6ec76e2361_o_dot.png',
    '4941684174_b48970a7bb_o_dot.png',
    '5siryo-3zentai_p19_obj115_dot.png',
    '7683425934_712bc12310_o_dot.png',
    'NL21umi2_p1_obj76_dot.png',
    'NL28yamaumi_p1_obj66_dot.png',
    'NL35umi_p1_obj70_dot.png',
    'NL47umi_p1_obj687_dot.png',
    'Nishio_20221103145930_52653164376__dot.png',
    'hokoku30_p11_obj90_dot.png',
    'hokoku30_p11_obj91_dot.png',
    // 標識・機械 だけ（9枚）
    'Aichi_Nishio_c20260505_1556a_dot.png',
    'Aichi_Nishio_c20260709_1457a_dot.png',
    'Aichi_Nishio_c20260709_1457b_dot.png',
    'MSN-GN10.svg_dot.png',
    'MSN-GN10_dot.png',
    'MT-Kodomonokuni-station-ticket-vending-machine_dot.png',
    '愛知県西尾市_20250215_1325-3_dot.png',
    '愛知県西尾市_20250215_1331-1_dot.png',
    '愛知県西尾市_20250215_1420-1_dot.png',
    // きっぷ（5枚）
    'MT-Horiuchikoen-station-ticket_dot.png',
    'MT-Kira-Yoshida-platform-ticket_dot.png',
    'MT-Kira-Yoshida-ticket_dot.png',
    'MT-Kodomonokuni-station-ticket_dot.png',
    'MT-Nishio-ticket_dot.png',
    // 白黒・うすい・絵が ほかと ちがう（10枚）
    '4037032910_b20390d0e5_o_dot.png',
    '54271293508_92a4fa5726_o_dot.png',
    '741_p34_photo17_dot.png',
    'AD-Nishio_Station_1931_dot.png',
    'AIYA-Museum-WakuWaku-Nishio-001_dot.png',
    'Daisan_Sachikaze_in_Isshiki_Port_ac_dot.png',
    'Mikawakougei-glass-art-museum_dot.png',
    'NDL978694_R0000011_top_dot.png',
    'NDL978694_R0000013_top_dot.png',
    'Nishio City Iwase Bunko in 1908 (2)_dot.png',
    // 地図・紋・人物の 絵（5枚）
    'Aichi_nishio_it_dot.png',
    'Flag_of_Nishio_Aichi_dot.png',
    'Matsudaira_Noriyasu_dot.png',
    'Nishio_City_Museum_kawara_ac_3__dot.png',
    'Nishio_kamon_dot.png',
    // 空から（2枚）
    'okazaki_stock_p12_obj194_dot.png',
    'okazaki_stock_p12_x197_dot.png',
    // 遊具の アップ（6枚）
    'IrWuUMrVA28aoNcsLmwMI3jBVFvxNiUs06k7tDQm_dot.png',
    'Jv0PaBElbLVX4tN2g7qt5549ScO9RGLdpzLlFvNw_dot.png',
    'UnczZj0g1JmFKqu47wqjMhMlYr1khYwMI8BiDtBj_dot.png',
    'gF674SJ7wxl4jCpvPhZwzDqzawmQvTfOEnwjqmQw_dot.png',
    'mbNOXcbVYSahlDhNZqd5nA0zWXKbe5BZCDowhEtC_dot.png',
    'yXT69HLbWIImClcMiz9I1DHqnvoQuGPdIRcBxuz2_dot.png',
    // 安城市の 駅（西尾の 場所では ない）（10枚）
    'MT-Kita-anjo-station-name-board-002_dot.png',
    'MT-Kita-anjo-station-platform_dot.png',
    'MT-Kita_Anjō_Station-Building_dot.png',
    'MT-Minami_Anjō_Station-Running_in_board_Construction__dot.png',
    'MT-Minami_Anjō_Station-Running_in_board_dot.png',
    'MT-Minami_Anjō_Station_2019_dot.png',
    'MT-Shin-anjo-0-sign_dot.png',
    'MT-Shin-anjo-station-name-board-Ver2_dot.png',
    'MT-Shin-anjo-station-name-board_dot.png',
    '愛知県安城市_新安城駅_西尾線0キロポスト_20250105_1517_dot.png',
  ]);
  function isMajor(c) {
    if (!c || c.aerial || !c.license || fromAir(c) || TODAY_SKIP.has(c.file)) return false;
    const name = String(c.name || ''), place = String(c.place || ''), text = name + String(c.subject || '');
    if (MAJOR_NAMES.some(k => name.includes(k) || place.includes(k))) return true;
    if (/名鉄/.test(text) && /電車|系/.test(text) && c.category === '乗り物') return true;
    if (!place) return false;
    return !RELIGIOUS.test(place) || MAJOR_TEMPLES.some(k => place.includes(k));
  }

  /* ===== 写真の 作者・ライセンス（純粋関数。店主指示 2026-12-07「写真の 著作権関係を チェックして」「セキュリティにも 気を つけて」） ===== */
  // CC BY 系の 写真は、作者と ライセンスを 見える 所に 出す のが 使う 条件（CC BY-SA は 加工した ドット絵も 同じ ライセンス）。国の データは 出典を 出す。
  // 台帳の 文字は そのまま 画面に 流しこまない：文字は esc して 出す・リンクは https で、決まった サイトの とき だけ（ほかは リンクに しない）
  const CREDIT_HOSTS = ['commons.wikimedia.org', 'cyberjapandata.gsi.go.jp', 'openphoto.app', 'www.flickr.com', 'www.cbr.mlit.go.jp', 'dl.ndl.go.jp', 'www.mikawa.pa.cbr.mlit.go.jp',
    'www.inaturalist.org', 'panoramax.osm.tw', 'chubu.env.go.jp', 'www.kaiho.mlit.go.jp', 'nlftp.mlit.go.jp', 'www.mlit.go.jp'];
  const CREDIT_PAGE = ED.credit;
  function safeSource(u) {
    if (typeof u !== 'string' || u.length > 600 || /[\s<>"'`\\]/.test(u)) return '';
    const m = /^https:\/\/([a-z0-9.-]+)\/[^\s]*$/.exec(u);
    return m && CREDIT_HOSTS.includes(m[1]) ? u : '';
  }
  function creditOf(card) {
    const c = card || {}, clean = v => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f\u00a0]+/g, ' ').replace(/\s+/g, ' ').trim();
    const lic = clean(c.license).slice(0, 40), href = safeSource(c.source), who = clean(c.artist).slice(0, 60) || (href ? 'もとの ページに 記載' : '');
    if (!lic) return { text: '', href: '', sa: false, ok: false };   // ライセンスが 分からない 写真：出す 文が 無い（絵も 出さない 側で 止める）
    if (lic === 'ゲームオリジナル') return { text: '絵：' + who, href: '', sa: false, ok: true };
    return { text: '写真：' + (who || '作者 不明') + '（' + lic + '）', href, sa: /^CC BY-SA/.test(lic), ok: true };
  }

  /* ===== アルバムの 見せ方（純粋関数。店主指示 2026-12-05「アルバムにして ゲットした カードを 収集できる ように」） ===== */
  // 前は 登録の 全件（2千枚 以上）を 番号順に 1つの 表で 出して いて、あつめた カードが「？」の 中に うもれて いた。
  // ・tab 'got'：あつめた カード だけ。新しく あつめた 順（got は あつめた 順の ファイル名）
  // ・tab 'all'：ぜんぶ（まだの カードは「？」）。番号順
  // ・theme：テーマ（城・抹茶…）で しぼる。'' は しぼらない
  // ・1度に 出す のは limit 枚 まで（のこりは「もっと 見る」）。カードは 減らさない・番号も 変えない
  const ALBUM_PAGE = 60;
  /* ===== 名所めぐり帳（運営者 2026-12-08「一番おすすめで進めて」：名所 ごと に 1ます。行った 名所に 印が つき、まだの 名所は 名前 だけ 見える） =====
     参考に した 仕組み：位置ゲームの「名所へ 行くと その 土地の 品が 図鑑に のる・地方 ごと に そろえる」（名前・絵・音は 使わない。字と 絵は ぜんぶ 自前） */
  // cards・got → [{ place, total, got, done, file }]（file：その 名所の 顔に する カード。あつめた 中の プレミアム → あつめた 1枚め → 名所の 1枚め）
  function placeBook(cards, got, isPrem) {
    const has = new Set(Array.isArray(got) ? got : []), rows = new Map();
    for (const c of Array.isArray(cards) ? cards : []) {
      if (!c || !c.meisho || !c.place) continue;
      let r = rows.get(c.place);
      if (!r) { r = { place: c.place, total: 0, got: 0, done: false, file: c.file, _g: '', _p: '' }; rows.set(c.place, r); }
      r.total++;
      if (has.has(c.file)) { r.got++; if (!r._g) r._g = c.file; if (!r._p && isPrem && isPrem(c)) r._p = c.file; }
    }
    return [...rows.values()].map(r => ({ place: r.place, total: r.total, got: r.got, done: r.got >= r.total, file: r._p || r._g || r.file }));
  }
  // まちの 版の めぐり帳（500件の 通し遊び #009）：行き先の 表（<版>-go/spots.json）と 同じ 名所を spots.json の 順で 1ます ずつ。
  // 前は カードの ある 名所 だけ を 数えて いた（岡崎 15・安城 16・碧南 17）ので、行き先の 数（18・27・24）と 合わず、ぜんぶ 着いた あとも「2/15」の まま だった。
  // 着いた 名所（arrived）か カードを 1枚 でも 取った 名所に 印（on）。カードが まだ 無い 名所も 1ます（total 0・file ''）。カードの 数え方（placeBook・認定の 段）は 変えない
  // spots：[{ id, name }]／visited(spot) → 着いたか。一覧に 無い 場所の カードが 万一 あっても ますを へらさない（うしろに 足す）
  function cityBook(cards, got, spots, visited, isPrem) {
    const by = new Map(placeBook(cards, got, isPrem).map(r => [r.place, r])), seen = new Set(), rows = [];
    for (const s of Array.isArray(spots) ? spots : []) {
      if (!s || !s.name || seen.has(s.name)) continue;
      seen.add(s.name);
      const r = by.get(s.name) || { place: s.name, total: 0, got: 0, done: false, file: '' };
      let arrived = false;
      try { arrived = !!(typeof visited === 'function' && visited(s)); } catch (e) { arrived = false; }
      rows.push({ place: r.place, total: r.total, got: r.got, done: r.total > 0 && r.done, file: r.file, arrived, on: arrived || r.got > 0 });
    }
    for (const r of by.values()) if (!seen.has(r.place)) rows.push({ place: r.place, total: r.total, got: r.got, done: r.done, file: r.file, arrived: false, on: r.got > 0 });
    return { rows, n: rows.length, onN: rows.filter(r => r.on).length, arrivedN: rows.filter(r => r.arrived).length, noCardN: rows.filter(r => !r.total).length };
  }
  // めぐり帳の ますの 下の 字：着いた しるし（🏁）と カードの 数。カードが 無い 名所は「カードは まだ」
  function cityBookLabel(r) {
    return (r.arrived ? '🏁 ' : '') + (r.total ? (r.got ? (r.done ? '🏅 ' : '✓ ') : '') + r.got + '/' + r.total + '枚' : 'カードは まだ');
  }
  /* ===== 駅 ごとの 制覇（純粋関数。店主 2026-12-09「西尾の 駅 ごとの 制覇を 作って。」） ===== */
  // 2千枚を ぜんぶ あつめる 目当ては 遠い。駅の まわり（EKI_M メートル 以内。いちばん 近い 駅 1つ）の カードを ぜんぶ あつめたら、その 駅を「制覇」と する。
  // 小さな 完成が 11回 来る。カードの 置き場・取り方・番号は 変えない（数える だけ）。駅は 西尾市内の 名鉄 西尾線・蒲郡線の 11駅（北から 順）。
  // 場所は 前から 駅の カードを 置いて いる 座標と 同じ（tests/test_train_cards_at_stations.py・spots.json・OpenStreetMap）
  // まちの 版（店主 2026-12-09「3市にも 駅 ごとの 制覇を 入れて。」）：版の 名所の 一覧（<版>-go/spots.json）に ある 駅と 同じ 座標。
  // まわりに カードが 1枚も 無い 駅は 一覧に 出さない（ekiView）。カードを 足せば ひとりでに 出る
  const EKI_ALL = {
    '': [
      { id: 'yonezu', name: '米津', lat: 34.892935, lng: 137.061038 }, { id: 'sakuramachimae', name: '桜町前', lat: 34.880164, lng: 137.06243 },
      { id: 'nishioguchi', name: '西尾口', lat: 34.870564, lng: 137.06253 }, { id: 'nishio', name: '西尾', lat: 34.863889, lng: 137.057778 },
      { id: 'fukuchi', name: '福地', lat: 34.844321, lng: 137.048563 }, { id: 'kamiyokosuka', name: '上横須賀', lat: 34.830189, lng: 137.072133 },
      { id: 'kirayoshida', name: '吉良吉田', lat: 34.79438, lng: 137.071011 }, { id: 'mikawatoba', name: '三河鳥羽', lat: 34.793347, lng: 137.105182 },
      { id: 'nishihazu', name: '西幡豆', lat: 34.79247, lng: 137.12128 }, { id: 'higashihazu', name: '東幡豆', lat: 34.789552, lng: 137.145686 },
      { id: 'kodomonokuni', name: 'こどもの国', lat: 34.788786, lng: 137.163192 },
    ],
    // 岡崎市内の 駅（場所は nishio-go/osm-spots.json の station。© OpenStreetMap contributors）。カードが 無い 駅は 一覧に 出ない。
    okazaki: [
      { id: 'higashiokazaki', name: '東岡崎', lat: 34.951908, lng: 137.167451 },
      { id: 'okazakikoenmae', name: '岡崎公園前', lat: 34.955136, lng: 137.152884 },
      { id: 'nakaokazaki', name: '中岡崎', lat: 34.95587, lng: 137.152631 },
      { id: 'kitaokazaki', name: '北岡崎', lat: 34.972479, lng: 137.157792 },
      { id: 'daimon', name: '大門', lat: 34.982602, lng: 137.154952 },
      { id: 'kitanomasuzuka', name: '北野桝塚', lat: 34.996587, lng: 137.139208 },
      { id: 'mutsuna', name: '六名', lat: 34.941207, lng: 137.152014 },
      { id: 'okazaki', name: '岡崎', lat: 34.925583, lng: 137.157307 },
      { id: 'nishiokazaki', name: '西岡崎', lat: 34.946691, lng: 137.122658 },
      { id: 'uto', name: '宇頭', lat: 34.971086, lng: 137.118635 },
      { id: 'yahagibashi', name: '矢作橋', lat: 34.961241, lng: 137.139586 },
      { id: 'otogawa', name: '男川', lat: 34.93754, lng: 137.183247 },
      { id: 'miai', name: '美合', lat: 34.923759, lng: 137.196366 },
      { id: 'fujikawa', name: '藤川', lat: 34.913316, lng: 137.21851 },
      { id: 'meidenyamanaka', name: '名電山中', lat: 34.899577, lng: 137.242702 },
      { id: 'motojuku', name: '本宿', lat: 34.893144, lng: 137.259816 },
    ],
    anjo: [
      { id: 'shinanjo', name: '新安城', lat: 34.987088, lng: 137.08528 }, { id: 'mikawaanjo', name: '三河安城', lat: 34.968627, lng: 137.060677 },
      { id: 'kitaanjo', name: '北安城', lat: 34.964771, lng: 137.092057 }, { id: 'anjo', name: '安城', lat: 34.960197, lng: 137.087192 },
      { id: 'minamianjo', name: '南安城', lat: 34.951959, lng: 137.092513 }, { id: 'hekikaifurui', name: '碧海古井', lat: 34.937025, lng: 137.090756 },
      { id: 'horiuchikoen', name: '堀内公園', lat: 34.92745, lng: 137.089634 }, { id: 'sakurai', name: '桜井', lat: 34.918034, lng: 137.088267 },
      { id: 'minamisakurai', name: '南桜井', lat: 34.906199, lng: 137.077107 },
    ],
    gamagori: [
      { id: 'gamagori-station', name: '蒲郡', lat: 34.82313, lng: 137.225906 },
    ],
    takahama: [
      { id: 'takahama-minato-station', name: '高浜港', lat: 34.921182, lng: 136.98932 },
      { id: 'takahama-mikawa-takahama-station', name: '三河高浜', lat: 34.930517, lng: 136.990096 },
      { id: 'takahama-yoshihama-station', name: '吉浜', lat: 34.946399, lng: 136.989057 },
    ],
    kota: [
      { id: 'kota-station', name: '幸田', lat: 34.86007, lng: 137.1644 },
      { id: 'kota-sangane-station', name: '三ケ根', lat: 34.835689, lng: 137.177266 },
      { id: 'kota-aimi-station', name: '相見', lat: 34.887686, lng: 137.16028 },
    ],
    hekinan: [{ id: 'kitashinkawa', name: '北新川', lat: 34.90605, lng: 136.99254 }, { id: 'hekinanchuo', name: '碧南中央', lat: 34.8871, lng: 136.98964 }, { id: 'hekinan', name: '碧南', lat: 34.873525, lng: 136.985377 }],
  };
  const EKI = EKI_ALL[ED.id || ''] || [];
  const EKI_M = 300;
  function ekiOf(lat, lng, list) {
    if (typeof lat !== 'number' || typeof lng !== 'number' || !isFinite(lat) || !isFinite(lng)) return '';
    let best = '', bd = EKI_M;
    for (const e of list || EKI) {
      const d = Math.hypot((lat - e.lat) * 110940, (lng - e.lng) * 91290);   // 北緯 34.8度 の あたりの 1度の 長さ（m）
      if (d <= bd) { bd = d; best = e.id; }
    }
    return best;
  }
  function ekiView(cards, got, list) {
    const have = new Set(Array.isArray(got) ? got : []), st = (list || EKI).map(e => ({ id: e.id, name: e.name, total: 0, got: 0, done: false, face: '' }));
    const by = new Map(st.map(x => [x.id, x]));
    for (const c of Array.isArray(cards) ? cards : []) {
      if (!c) continue;
      if (c.eki === undefined) c.eki = ekiOf(c.lat, c.lng, list);
      const x = by.get(c.eki);
      if (!x) continue;
      x.total++;
      if (have.has(c.file)) { x.got++; if (!x.face) x.face = c.file; }
    }
    const on = st.filter(x => x.total > 0);
    for (const x of on) x.done = x.got >= x.total;
    return { list: on, n: on.length, doneN: on.filter(x => x.done).length };
  }
  const ekiCrossed = (before, after) => { const was = new Set(((before && before.list) || []).filter(x => x.done).map(x => x.id)); return ((after && after.list) || []).filter(x => x.done && !was.has(x.id)).map(x => x.id); };
  function ekiCertView(view, id, files, names, url) {
    const x = view && (view.list || []).find(e => e.id === id);
    if (!x || !x.done) return null;
    const u = url || DONE_URL, text = ED.app + ' で ' + x.name + '駅の まわりの カード ' + x.total + '枚を ぜんぶ あつめたよ🚉';
    return { title: '🚉 ' + x.name + '駅 制覇', sub: view.doneN >= view.n ? 'すごい！ ' + view.n + '駅 ぜんぶ 制覇' : view.n + '駅の うち ' + view.doneN + '駅', files: (files || []).slice(0, 3), names: (names || []).slice(0, 3), text, ev: 'gotouchi_eki',
      line: 'https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(u) + '&text=' + encodeURIComponent(text) };
  }

  function albumView(cards, got, opts) {
    const o = opts || {};
    const list = Array.isArray(cards) ? cards : [];
    const order = new Map();
    (Array.isArray(got) ? got : []).forEach((f, i) => { if (!order.has(f)) order.set(f, i); });
    const has = c => order.has(c.file);
    const themes = THEMES.map(t => ({ key: t.key, label: t.label, got: 0, total: 0 }));
    const tIdx = new Map(themes.map((t, i) => [t.key, i]));
    let gotN = 0, meishoN = 0, meishoGot = 0;
    const places = new Map();   // 名所の 場所 → 1枚 でも あつめたか
    for (const c of list) {
      if (has(c)) gotN++;
      if (c.meisho) { meishoN++; if (has(c)) meishoGot++; if (c.place) places.set(c.place, places.get(c.place) || has(c)); }
    }
    let placeGot = 0;
    for (const v of places.values()) if (v) placeGot++;
    const theme = tIdx.has(o.theme) ? o.theme : '';
    const tab = o.tab === 'all' || o.tab === 'got' || ((o.tab === 'meisho' || o.tab === 'book') && meishoN > 0) || (o.tab === 'eki' && o.ekiOn) ? o.tab : (gotN > 0 ? 'got' : 'all');
    // 分類の 数：名所の 切りかえ では 名所カード だけを 数える（押した 先の 枚数と そろえる）
    for (const c of list) {
      if (tab === 'meisho' && !c.meisho) continue;
      const t = themes[tIdx.get(c.theme)];
      if (t) { t.total++; if (has(c)) t.got++; }
    }
    // tab 'meisho'：名所カード だけ（まだの カードは「？」）。番号順
    let items = list.filter(c => (!theme || c.theme === theme) && (tab === 'all' || (tab === 'eki' ? !!o.eki && c.eki === o.eki : tab === 'meisho' ? c.meisho : has(c))));   // 駅：えらんだ 駅の まわりの カード（まだの カードは「？」）
    if (tab === 'got') items = items.slice().sort((a, b) => order.get(b.file) - order.get(a.file));
    const limit = Math.max(ALBUM_PAGE, Math.floor(o.limit) || 0);
    return { meishoN, meishoGot, placeN: places.size, placeGot, tab, theme, total: list.length, gotN, themes: themes.filter(t => t.total > 0), items, shown: items.slice(0, limit), rest: Math.max(0, items.length - limit) };
  }

  /* ===== きょうの おさんぽ おわり（純粋関数。店主指示 2026-12-06「主婦とか 女の人も やる ように」→ 提案に「はい」） ===== */
  // ゲームを ふだん しない 人 でも 3分 ほど で 区切りが つく ように、きょうの 3枚を そろえた とき に 1回 だけ、
  // そろえた 3枚 と「また あした」を 小さな 札で 見せる（流れは 止めない：窓（dialog）に しない・お米は 動かせる）。LINE で 送る ボタンを 1つ
  const DONE_URL = ED.url;
  const DONE_DELAY = 2300, DONE_MS = 30000;   // 取った カードの 見せ方（SHOW_MS）が 終わって から 出す・さわらなければ 30秒で 消える（動きを へらす 設定 でも 同じ 長さ）
  function todayDoneView(tv, url) {
    if (!tv || !tv.done || !tv.n || !Array.isArray(tv.items) || !tv.items.length) return null;
    const names = tv.items.map(i => i.name), u = url || DONE_URL;
    const text = ED.app + ' で きょうの ' + tv.n + '枚（' + names.join('・') + '）を あつめたよ🎴';
    return { title: '🎉 きょうの おさんぽ おわり', sub: 'また あした、べつの ' + TODAY_N + '枚', files: tv.items.map(i => i.file), names, text,
      line: 'https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(u) + '&text=' + encodeURIComponent(text) };
  }

  /* ===== 取った 場所の 名前（純粋関数。店主指示 2026-12-06「どの カードが 効果的か わからない」→ 場所ごとに 数える） ===== */
  // いっしょに 取った カードの 場所を 1つ 返す：名所カードが あれば その 名所の 名前、無ければ 1枚めの 名前の もと（coreOf）。
  // 計測に 送る だけ（見た目・遊び方は 変えない）。遊ぶ 人の 情報は 入らない（写真の 場所の 名前 だけ）。40字 まで
  function placeOfHits(cs) {
    const list = (Array.isArray(cs) ? cs : []).filter(Boolean);
    const m = list.find(c => c.meisho && c.place), c = m || list[0];
    if (!c) return '';
    return String(m ? m.place : coreOf(c.name || '') || c.name || '').slice(0, 40);
  }

  /* ===== きょうの 3枚（純粋関数。店主指示 2026-12-05「今日の三枚作る」「毎日 少し でも 遊んで 欲しい」） ===== */
  // カードは 2千枚 以上 あり、ぜんぶ あつめる 目当ては 遠い。その日の はじめに、お米の 近くの まだの カードを 3枚 えらび、
  // 「きょうは この 3枚」と いう 小さな 目当てに する。えらぶ だけで、カードの 置き場所・あつめ方・番号は 変えない
  // ・from：お米の いる マス。近い 順に、名所が ちがう カードを n枚（同じ 名所の 写真は いっしょに あつまる ので 1枚に 数える）
  // ・TODAY_MIN マス より 近い カードは えらばない（えらんだ とたんに あつまって しまう）
  const TODAY_N = 3, TODAY_MIN = 3, TODAY_GAP = 4, TODAY_TILE_M = 8, TODAY_MEISHO_FAR = 75, TODAY_MAJOR_FAR = 250;   // 名所カードを 先に えらぶ のは 75マス（600m）以内   // 1マス = 8m（pixel.js の TILE_M）
  const cardPos = c => ({ x: c.tile.x + (c.dx || 0), y: c.tile.y + (c.dy || 0) });
  const okPos = p => !!p && typeof p.x === 'number' && typeof p.y === 'number' && isFinite(p.x) && isFinite(p.y);
  // opt.prefer(card) が 真の カード（名所カード）で、opt.far マス 以内の ものを 先に えらぶ（その 中では 近い 順）。無ければ これまでどおり 近い 順
  function todayPick(cards, got, from, n, opt) {
    if (!okPos(from)) return [];
    const prefer = opt && typeof opt.prefer === 'function' ? opt.prefer : null, far = opt && opt.far > 0 ? opt.far : Infinity;
    const min = Math.max(TODAY_MIN, (opt && opt.min) || 0), gap = Math.max(TODAY_GAP, (opt && opt.gap) || 0);   // opt.min・opt.gap：もっと 先・もっと はなして えらぶ とき
    const has = new Set(Array.isArray(got) ? got : []), want = n > 0 ? Math.floor(n) : TODAY_N, cand = [];
    for (const c of Array.isArray(cards) ? cards : []) {
      if (!c || !c.file || !okPos(c.tile) || has.has(c.file)) continue;
      const q = cardPos(c), d = Math.hypot(q.x - from.x, q.y - from.y);
      if (d >= min) cand.push([d, c]);
    }
    const avoid = opt && typeof opt.avoid === 'function' ? opt.avoid : null;   // opt.avoid(card) が 真の カードは いちばん あと（ほかに 無い とき だけ）
    const first = x => (prefer && x[0] <= far && prefer(x[1]) ? 0 : (avoid && avoid(x[1])) || x[1].air ? 2 : 1);   // air：空から 撮った 写真（市の 航空写真 など）も 後ろへ
    cand.sort((a, b) => first(a) - first(b) || a[0] - b[0] || (a[1].file < b[1].file ? -1 : 1));
    const out = [], names = new Set(), at = [];
    for (const [, c] of cand) {
      const k = coreOf(c.name) || c.file, q = cardPos(c);
      // 同じ 名所・すぐ となり（TODAY_GAP マス 以内。いっしょに あつまる）の カードは 2枚め に えらばない
      if (names.has(k) || at.some(a => Math.hypot(a.x - q.x, a.y - q.y) < gap)) continue;
      names.add(k); at.push(q); out.push(c.file);
      if (out.length >= want) break;
    }
    return out;
  }
  // 方角（マスの 横は 東、たては 南が プラス）
  function dirLabel(dx, dy) {
    if (!dx && !dy) return '';
    return ['東', '南東', '南', '南西', '西', '北西', '北', '北東'][((Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) % 8) + 8) % 8];
  }
  // きょうの 3枚の うち まだの カードの 場所（行き先に する。toLatLng：マス → 緯度経度）。置かれて いない・もう 取った・日が 変わった ものは 出さない
  // 1回に 取る のは COLLECT_MAX 枚 まで（店主 2026-12-07「その順で進めて」①：駅に さわる だけで 28枚 まとめて 取れて、1枚 取った うれしさ が うすかった）。
  // のこりは 地図に のこる。お米が COLLECT_LEAVE マス はなれて もどれば、また COLLECT_MAX 枚 取れる
  const COLLECT_MAX = 3, COLLECT_LEAVE = 4;
  // 取る カードを えらぶ（純粋関数）。hits＝[[距離の2乗, カード]…]。first（きょうの カード・行き先の カード）は ぜんぶ、
  // のこりは メジャーな 場所の カード → 近い 順 で、合わせて max 枚 まで。返す 順は 近い 順（見せる 順）
  // はじめての 1枚（運営者 2026-12-08「初めての人がスタート時に、まず一枚カードをゲットしてアルバムに追加できるように」）：
  // まだ 1枚も 持って いない 人が はじめて 動いた とき、いちばん 近い カードを 1枚 わたす。
  // きょうの 3枚（行き先に なる カード）は えらばない（行き先が 着く 前に 消えない ように）。ほかに 無い とき だけ えらぶ
  // 長い道の途中の1枚。停止・画面復帰・ワープは歩いた時間にも距離にも含めない。
  function walkStep(w, roll, now) {
    const dt = now - w.at, distance = Math.hypot(roll.x - w.x, roll.y - w.y);
    // お米の座標はマス単位。フレーム間でなく、マスが変わるたびに時間を測る。
    if (!distance) return false;
    w.x = roll.x; w.y = roll.y; w.at = now;
    if (!(dt > 0 && dt <= 500 && distance <= dt * 0.025 + 1)) return false;
    w.distance += distance;
    w.ms += dt;
    return w.distance >= 90 && w.ms >= 25000;
  }
  // すでに持っている名所の別の絵だけ。今日の目的地と新たな名所は現地で取る。
  function walkPick(list, got, goals, roll) {
    const known = new Set(list.filter(c => c.meisho && c.place && got.has(c.file)).map(c => c.place));
    const card = list.find(c => c.meisho && known.has(c.place) && c.tile && !c.air &&
      !got.has(c.file) && !goals.includes(c.file) &&
      (!roll || stayLeft([c], roll.x, roll.y, COLLECT_LEAVE)));
    return card ? card.file : '';
  }
  const GIFT_MOVE = 0.6;   // マス。これ より 動いたら わたす（さわった 手ごたえ として）
  const GIFT_IDLE = 5000, GIFT_READY_CAP = 10000;   // まちの 版：さわらずに ながめて いる 人にも、地図が 出そろって から 5秒で わたす（giftIdleDue）
  // 運営者 2026-12-08「ゲーム最初にリッチカードがゲットできるように」：リッチカード（プレミアムの 絵）が あれば、遠くても それを 先に わたす
  function giftPick(list, x, y, skip, isPrem) {
    // えらぶ 順：リッチカード（きょうの 3枚 で ない）→ リッチカード（きょうの 3枚）→ 近い カード（きょうの 3枚 で ない）→ きょうの 3枚
    // まちに リッチカードが 1枚 だけ で、それが きょうの 3枚に 入って いる 日 でも、はじめての 人は リッチカードを もらえる
    const best = [null, null, null, null], dist = [Infinity, Infinity, Infinity, Infinity];
    for (const c of list || []) {
      if (!c || !c.tile) continue;
      const dx = c.tile.x + (c.dx || 0) - x, dy = c.tile.y + (c.dy || 0) - y, d = dx * dx + dy * dy;
      const k = (isPrem && isPrem(c) ? 0 : 2) + ((skip || []).includes(c.file) ? 1 : 0);
      if (d < dist[k]) { dist[k] = d; best[k] = c; }
    }
    return (best[0] || best[1] || best[2] || best[3] || {}).file || '';
  }
  // 再訪時の出発カード。目標と足もとで自動取得する分を避け、近くの未取得の1枚だけを紹介する。
  function departurePick(list, start, got, goals) {
    if (!okPos(start)) return '';
    const nearby = list.filter(c => {
      if (!c || !okPos(c.tile) || got.has(c.file) || goals.includes(c.file) || TODAY_SKIP.has(c.file)) return false;
      const q = cardPos(c);
      return Math.hypot(q.x - start.x, q.y - start.y) <= SPREAD_START;
    });
    return todayPick(nearby, [...got], start, 1)[0] || '';
  }
  // 山を ほぐす（店主 2026-12-09「スタート位置に特に重点的にカードを配置して、他はまんべんなく」→ えらんだ 形「山を ほぐして 広げる」）：
  // 同じ 1点に 何十枚も かさなって いた カード（その日 写真として ならべる 分は のぞく）を、その 名所の まわりに うずまきの 形で 広げる。
  // ・写真の 名所は 変えない（取れる 場所 だけ 近くに ちらす）。順番は ファイル名で 決め、日が 変わっても 同じ 場所
  // ・スタート（SPREAD_START マス 以内の 名所）は 間を つめて 密に（SPREAD_NEAR）、ほかは 間を あけて 広く（SPREAD_FAR）
  // ・広げた 先が 歩けない マス でも 取れなく ならない よう、もとの 1点 でも これまで どおり 取れる（collect の c.sp）
  const SPREAD_NEAR = 2.0, SPREAD_FAR = 3.0, SPREAD_START = 40, SPREAD_SKIP = 4, SPREAD_W = 1.7, SPREAD_H = 2.2, SPREAD_TRY = 600, SPREAD_TURN = 2.399963229728653, NISHIO_START = [34.86253, 137.05725];   // NISHIO_START：game.js の CFG.center と 同じ
  function spreadPiles(list, start) {
    // かさならない（店主 2026-12-09「厳密な位置にこだわる必要はないので、カードは重ならないように」）：
    // 地図の 印（はば 1.5マス・高さ 2マス）どうしが かぶらない よう、はば SPREAD_W・高さ SPREAD_H の 四角が あいて いる 所 だけ に 置く。
    // ふさがって いたら、うずまきの 次の 場所へ（SPREAD_TRY 回 まで）。先に 置く のは その日 写真として ならべる カード（動かさない）
    const cell = new Map(), key = (x, y) => Math.floor(x / SPREAD_W) + ',' + Math.floor(y / SPREAD_H);
    const free = (x, y) => {
      const a = Math.floor(x / SPREAD_W), b = Math.floor(y / SPREAD_H);
      for (let u = a - 1; u <= a + 1; u++) for (let v = b - 1; v <= b + 1; v++) for (const q of cell.get(u + ',' + v) || []) if (Math.abs(q[0] - x) < SPREAD_W && Math.abs(q[1] - y) < SPREAD_H) return false;
      return true;
    };
    const put = (x, y) => { const k = key(x, y); if (!cell.has(k)) cell.set(k, []); cell.get(k).push([x, y]); };
    const groups = new Map();
    for (const c of list || []) {
      if (!c || !c.tile || !okPos(c.tile)) continue;
      const k = c.tile.x + ',' + c.tile.y;
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(c);
    }
    const order = [...groups.values()];
    for (const g of order) g.sort((a, b) => (a.file < b.file ? -1 : a.file > b.file ? 1 : 0));
    order.sort((a, b) => (a[0].file < b[0].file ? -1 : a[0].file > b[0].file ? 1 : 0));
    const fixed = c => !!(c.laid || c.dx || c.dy);
    // ならべる カードどうしが かぶる とき（となりの 名所が 近い）は、あとの 1枚を ほかの カードと 同じ ように 広げる
    for (const g of order) for (const c of g) if (fixed(c)) { const x = c.tile.x + (c.dx || 0), y = c.tile.y + (c.dy || 0); if (free(x, y)) put(x, y); else { c.dx = 0; c.dy = 0; c.laid = false; } }
    let n = 0;
    for (const g of order) {
      const o = g[0].tile, near = okPos(start) && Math.hypot(o.x - start.x, o.y - start.y) <= SPREAD_START, step = near ? SPREAD_NEAR : SPREAD_FAR;
      const skip = g.length > 1 ? SPREAD_SKIP : 0;   // 1枚 だけ の 名所は、あいて いれば その 場所の まま
      let k = 0;
      for (const c of g) {
        if (fixed(c)) { k++; continue; }
        let dx = 0, dy = 0, ok = false;
        for (let t = 0; t < SPREAD_TRY && !ok; t++, k++) {
          const r = step * Math.sqrt(k + skip), a = k * SPREAD_TURN;
          dx = k + skip ? Math.round(r * Math.cos(a) * 10) / 10 : 0; dy = k + skip ? Math.round(r * Math.sin(a) * 10) / 10 : 0;
          ok = free(o.x + dx, o.y + dy);
        }
        if (!ok) continue;   // あいた 所が 見つからない（ふつうは 起きない）：もとの まま
        put(o.x + dx, o.y + dy);
        if (dx || dy) { c.dx = dx; c.dy = dy; c.sp = true; n++; }
      }
    }
    return n;
  }
  // さわったら すぐ 取る（店主 2026-12-09「カードに触れたらすぐにゲットするように修正。」実機の 画面つき）：
  // 地図に 大きく 出して いる カード（drawSpot。はば は 写真＋白い ふち、高さ は その 1.4倍。下の はし が 置き場）に お米が かさなったら、その カードを 取る。
  // 前は カードの 下の まん中 から 1.7マス 以内 まで 行かないと 取れず、カードの 上に 乗って いても 取れなかった。
  // ・ax, ay：カードの 置き場（マス）。wt：写真の はば（マス）。TOUCH_RICE：お米の 大きさの ぶん 広げる
  // ・つづけて 取る のは お米が TOUCH_STEP マス（1マス＝8m）動いて から（立った まま つぎつぎ 取れない。少し でも 動けば 取れる）
  const TOUCH_RICE = 0.6, TOUCH_STEP = 1;
  function touchBox(ax, ay, wt) {
    if (![ax, ay, wt].every(v => typeof v === 'number' && isFinite(v)) || !(wt > 0)) return null;
    const full = wt * 1.1, bottom = ay - 0.5 + wt * 0.05;
    return [ax - 0.5 - full / 2 - TOUCH_RICE, bottom - full * 1.4 - TOUCH_RICE, ax - 0.5 + full / 2 + TOUCH_RICE, bottom + TOUCH_RICE];
  }
  // 小さな 印（はば wt マス・高さ は その 1.32倍。下の まん中 が 置き場）
  const markBox = (ax, ay, wt) => [ax - 0.5 - wt / 2 - TOUCH_RICE, ay - 0.5 - wt * 1.32 - TOUCH_RICE, ax - 0.5 + wt / 2 + TOUCH_RICE, ay - 0.5 + TOUCH_RICE];
  // 地図の 印の 大きさは richMarkPlan（#1681）が きめる。
  // 迷路でも リッチカードを 大きな カード（絵・名前・番号）で 見せる きょり（マス。1マス＝8m）
  const RICH_SPOT_NEAR = 14;
  // その 大きな カードの はば（画面の px）：文字が 読める いちばん 小さい はば・大きすぎ ない 上限（カードの もとの はば は 132px）
  const RICH_SPOT_MIN = 110, RICH_SPOT_MAX = 220;
  // 大きな カードが ボタン（傾きの ボタン など）に 重なるか。四角は [左, 上, 右, 下]。数で ない・つぶれた 四角は 重ならない あつかい
  const SPOT_GAP = 6;
  function boxesHit(a, b, gap) {
    if (!a || !b || a.concat(b).some(v => typeof v !== 'number' || !isFinite(v))) return false;
    if (a[2] <= a[0] || a[3] <= a[1] || b[2] <= b[0] || b[3] <= b[1]) return false;
    const g = gap || 0;
    return a[0] < b[2] + g && a[2] > b[0] - g && a[1] < b[3] + g && a[3] > b[1] - g;
  }
  // タップで 取る（店主 2026-12-10「ゲーム初心者が できるだけ 簡単に」「地元の カードが 簡単に ゲットできる」）：
  // 画面に 見えて いる カード（小さな 印・大きな カード）を 指で タップしたら、お米が そこまで 行けなくても その 1枚を 取る。
  // 四角は 画面の px [左, 上, 右, 下]。指で 押しやすい ように 44px に 足りない 辺は 広げ、まわりに TAP_PAD を 足す。重なる ときは まん中が 近い ほう
  const TAP_MIN = 44, TAP_PAD = 6;
  function tapPick(boxes, x, y) {
    if (!Array.isArray(boxes) || typeof x !== 'number' || typeof y !== 'number' || !isFinite(x) || !isFinite(y)) return '';
    let best = '', bd = Infinity;
    const ok = m => m && m.file && Array.isArray(m.box) && m.box.length === 4 && !m.box.some(v => typeof v !== 'number' || !isFinite(v)) && m.box[2] > m.box[0] && m.box[3] > m.box[1];
    // 大きな カードの 絵の 中を 押した ときは、下に かくれた 小さな 印 より 大きな カードを 先に（押した ものが 取れる）
    for (const m of boxes) if (ok(m) && m.big && x >= m.box[0] && x <= m.box[2] && y >= m.box[1] && y <= m.box[3]) return m.file;
    for (const m of boxes) {
      const b = m && m.box;
      if (!ok(m)) continue;
      const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
      const hw = Math.max(b[2] - b[0], TAP_MIN) / 2 + TAP_PAD, hh = Math.max(b[3] - b[1], TAP_MIN) / 2 + TAP_PAD;
      if (Math.abs(x - cx) > hw || Math.abs(y - cy) > hh) continue;
      const d = Math.hypot(x - cx, y - cy);
      if (d < bd) { bd = d; best = m.file; }
    }
    return best;
  }
  // カードを 取った タップと 同じ タップか：TAP_SAME_MS 以内・TAP_SAME_PX 以内（pointerdown の あとの click で 聞かれる）
  const TAP_SAME_MS = 800, TAP_SAME_PX = 24;
  function cardTapped(at, x, y, now) {
    if (!at || [at.x, at.y, at.t, x, y, now].some(v => typeof v !== 'number' || !isFinite(v))) return false;
    return now - at.t >= 0 && now - at.t <= TAP_SAME_MS && Math.hypot(x - at.x, y - at.y) <= TAP_SAME_PX;
  }
  // タップで 取って よい タップか：地図 そのもの（onMap）を 押した とき だけ。せかいちずの 間（world）と、札の 四角（cover）の 中は 取らない。
  // 「とくてん」などの 画面・名所の 説明の 窓・札の 上の タップで、下に かくれた カードが 取れて いた（2026-12-10 の 検証）
  function tapAllowed(onMap, world, cover, x, y) {
    if (!onMap || world) return false;
    if (Array.isArray(cover) && cover.length === 4 && !cover.some(v => typeof v !== 'number' || !isFinite(v)) && x >= cover[0] && x <= cover[2] && y >= cover[1] && y <= cover[3]) return false;
    return true;
  }
  const touching = (box, x, y) => !!box && x >= box[0] && x <= box[2] && y >= box[1] && y <= box[3];
  function collectPick(hits, max, first) {
    const isFirst = typeof first === 'function' ? first : () => false;
    const list = (Array.isArray(hits) ? hits : []).slice().sort((a, b) => a[0] - b[0]);
    const top = list.filter(h => isFirst(h[1].file)), rest = list.filter(h => !isFirst(h[1].file)).sort((a, b) => (b[1].major ? 1 : 0) - (a[1].major ? 1 : 0) || a[0] - b[0]);
    return top.concat(rest.slice(0, Math.max(0, max - top.length))).sort((a, b) => a[0] - b[0]);
  }
  function todayTargetsOf(cards, got, today, day, toLatLng) {
    if (!today || today.day !== day || !Array.isArray(today.files) || typeof toLatLng !== 'function') return [];
    const have = new Set(got || []), out = [];
    for (const f of today.files) {
      const c = (cards || []).find(x => x.file === f);
      if (!c || !c.tile || have.has(f)) continue;
      const ll = toLatLng(c.tile.x + (c.dx || 0), c.tile.y + (c.dy || 0));
      if (ll && isFinite(ll.lat) && isFinite(ll.lng)) out.push({ file: f, place: c.place || '', name: c.dai || c.disp || c.place || '', lat: ll.lat, lng: ll.lng });
    }
    return out;
  }
  // today＝{ day, files }。日が 変わって いたら 空（えらび直す）。from が あれば まだの カードに「北へ やく 80m」を つける
  function todayView(cards, got, today, day, from) {
    const none = { items: [], n: 0, gotN: 0, done: false };
    if (!today || today.day !== day || !Array.isArray(today.files)) return none;
    const by = new Map();
    for (const c of Array.isArray(cards) ? cards : []) if (c && c.file) by.set(c.file, c);
    const has = new Set(Array.isArray(got) ? got : []);
    const items = [];
    for (const f of today.files) {
      const c = by.get(f);
      if (!c || items.length >= TODAY_N || items.some(it => it.file === f)) continue;
      const g = has.has(f);
      let where = '';
      if (!g && okPos(from) && okPos(c.tile)) {
        const q = cardPos(c), dx = q.x - from.x, dy = q.y - from.y;
        const m = Math.max(10, Math.round(Math.hypot(dx, dy) * TODAY_TILE_M / 10) * 10);
        where = dirLabel(dx, dy) + 'へ やく ' + m + 'm';
      }
      items.push({ file: f, name: c.dai || c.disp || c.full || c.name, got: g, where });   // 名前は カードの 表と 同じ 短い 呼び名（14字 まで）
    }
    const gotN = items.filter(it => it.got).length;
    return { items, n: items.length, gotN, done: items.length > 0 && gotN === items.length };
  }

  /* ===== 取った カードを その場で 見せる（純粋関数。店主 2026-12-05「ご当地カードを 集めたく なる 工夫」→「はい」） ===== */
  // 前は 取った とき「🎴 カード GET！」の 文字 だけで、どの 絵の カードを 取ったかは せってい → アルバム まで 見えなかった。
  // 取った カードの 絵を お米の そばに 小さく SHOW_MS の 間 出す（さわれない 重ね描き。流れ・時間・音は 変えない）
  // age：取って からの ms。返す のは こさ（0〜1）・うき上がり（0〜1）・大きさ（倍）。おわったら null
  // 「動きを へらす」設定（calm）：うき上がり と 大きさの 変化を やめ、こさ だけ。出て いる 長さは 同じ
  const SHOW_MS = 2000, SHOW_IN = 160, SHOW_OUT = 400, SHOW_MAX = 3;
  function showAt(age, calm) {
    if (!(age >= 0) || age >= SHOW_MS) return null;
    const alpha = age < SHOW_IN ? age / SHOW_IN : age > SHOW_MS - SHOW_OUT ? (SHOW_MS - age) / SHOW_OUT : 1;
    if (calm) return { alpha, rise: 0, scale: 1 };
    const k = Math.min(1, age / SHOW_IN);
    return { alpha, rise: Math.min(1, age / SHOW_MS), scale: 0.6 + 0.4 * k * (2 - k) };
  }

  // 取った カードを 出す 場所（純粋関数）：お米の 上 → 下 → 横 の 順で、地図の 中（top〜bottom。下の 案内は bottom の 外）に 入る 所。お米に かぶせない
  const POP_OUT = 420, POP_RIB = 30, POP_GAP0 = 44;
  // カードの 上の はし：上の 知らせ（「◯◯に ついたよ」など。.toast）が 出る 帯の 下から。知らせが「カード GET！」の 札に かぶって 読めなかった（2026-12-08 画面で 2回）。
  // 知らせは 出る とき 20px 下がる・1行で 40px ほど。画面の 上 4わり より 下に ある 知らせ（下へ よけた もの）は 気に しない
  function popTopFor(mapTop, toastTop, toastH, vh) {
    if (!(toastH > 0) || !(toastTop >= 0) || toastTop > vh * 0.4) return mapTop + 4;
    return Math.max(mapTop + 4, toastTop + 20 + Math.max(toastH, 40) + 6);
  }
  // 店主 2026-12-16「カードが大きく表示され」：取った カードは 地図の まん中に 大きく 出す（お米の そばの 小さな 札 だった）。
  // はば：BIG_W まで・画面の はばに 入る（3枚 ならべる ときは 重ねた 分も）・地図の 高さに 入る。上下・左右 とも まん中。お米に かぶっても よい（押せない・2秒・押すと とじる）
  const BIG_W = 240;
  function getBigPlace(vw, top, bottom, n) {
    const ratio = 1 + 0.42 * (Math.max(1, Math.min(3, n)) - 1);
    const w = Math.max(1, Math.floor(Math.min(BIG_W, (vw - 24) / ratio, (bottom - top - POP_RIB) * 5 / 7)));
    const h = Math.round(w * 7 / 5) + POP_RIB, fanW = Math.round(w * ratio);
    return { w, h, fanW, side: 'center', left: Math.round((vw - fanW) / 2), top: Math.round(top + Math.max(0, (bottom - top - h) / 2)) };
  }
  function getPopPlace(vw, top, bottom, rice, n, gap) {
    const POP_GAP = Math.max(POP_GAP0, gap || 0);   // お米の まん中から カードの ふち まで（大きな 画面では お米も 大きい）
    const ratio = 1 + 0.42 * (Math.max(1, Math.min(3, n)) - 1), cl = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const w0 = Math.min(132, vw * 0.34, (bottom - top - POP_RIB) * 5 / 7);
    const up = rice.y - POP_GAP - top, dn = bottom - rice.y - POP_GAP, rt = vw - 8 - (rice.x + POP_GAP + 16), lf = rice.x - POP_GAP - 16 - 8;
    // 上か 下（広い ほう。同じ 大きさ なら 上）と、横（広い ほう）で、カードが 大きく 出せる ほう。入らない ときは 入る 大きさ まで ちぢめる
    const wV = Math.min(w0, (Math.max(up, dn) - POP_RIB) * 5 / 7), wS = Math.min(w0, Math.max(rt, lf) / ratio);
    const vert = wV >= wS, w = Math.max(1, Math.floor(vert ? wV : wS)), h = Math.round(w * 7 / 5) + POP_RIB, fanW = Math.round(w * ratio);
    if (vert) {
      const side = up - POP_RIB >= w * 7 / 5 || up >= dn ? 'up' : 'down';
      return { w, h, fanW, side, left: cl(rice.x - fanW / 2, 8, Math.max(8, vw - fanW - 8)), top: side === 'up' ? rice.y - POP_GAP - h : rice.y + POP_GAP };
    }
    const right = rt >= fanW || rt >= lf;
    return { w, h, fanW, side: right ? 'right' : 'left', left: right ? rice.x + POP_GAP + 16 : rice.x - POP_GAP - 16 - fanW, top: cl(rice.y - h / 2, top, Math.max(top, bottom - h)) };
  }
  /* ===== お米の 変身（店主 2026-12-08「ご当地カードを ゲットすると、それに 応じて 米粒が 変身する」） ===== */
  // 取った カードの 区分（城・抹茶・海・寺社・駅・店・食・まち）の かぶりもの を お米に かぶせる。絵は nishio-go/rice-henshin.png（32×24 点 × 8。tools/make-rice-henshin.py が 作る）。
  // 重ね描き だけ（さわれない・お米の 動き と 当たり・時間・点は 変えない）。つぎの カードを 取る まで その すがた。この 端末に おぼえる
  const HENSHIN = ['castle', 'matcha', 'sea', 'jinja', 'station', 'shop', 'food', 'machi'], HENSHIN_W = 32, HENSHIN_H = 24, HENSHIN_MS = 1200;
  // まちの 版 だけの 変身（店主 2026-12-08「ゆかりのある変身も追加」）。絵は nishio-go/rice-henshin-city.png。名前で 見分ける（カードの 名前は 写真の 記録の まま）。
  // 岡崎：八丁味噌の 蔵 → 石を つんだ みそおけ／藤川宿 → 東海道の たびの かさ。安城：安城駅（七夕まつりの 会場。anjo-go/matsuri.js の 出典）→ ささ かざり／デンパーク → 風車。
  // 碧南：海浜水族館 → 魚／九重味淋 → とっくり。字・紋・ロゴは かかない。
  const HENSHIN_CITY = ['miso', 'kasa', 'tanabata', 'fusha', 'sakana', 'mirin'];
  const CITY_FORM = {
    okazaki: [[/味噌/, 'miso'], [/藤川宿|東海道/, 'kasa']],
    anjo: [[/^安城駅/, 'tanabata'], [/デンパーク/, 'fusha']],
    hekinan: [[/水族館/, 'sakana'], [/味淋/, 'mirin']],
  };
  const FORMS = HENSHIN.concat(HENSHIN_CITY);
  function henshinOf(c, ed) {
    if (!c) return '';
    const hit = (CITY_FORM[ed === undefined ? ED.id : ed] || []).find(r => r[0].test(String(c.name || '')));
    return hit ? hit[1] : HENSHIN.includes(c.theme) ? c.theme : '';
  }
  // かぶりもの の 四角（カンバスの 点）：はばは お米の 1.2倍・下の はしは お米の 上から 3わり 下（頭に のる）。up：タップで お米が のびた 分
  // 米粒を カードの 上に うつす とき の 切りとる 四角（お米の 箱 より 少し 広く・タップの のび ぶん 上へ）
  function riceTopBox(rb, up, W, H) {
    if (!rb || !(rb[2] > rb[0]) || !(rb[3] > rb[1])) return null;
    const g = (rb[2] - rb[0]) * 0.08;
    const x = Math.max(0, Math.floor(rb[0] - g)), y = Math.max(0, Math.floor(rb[1] - g - (up || 0))), x1 = Math.min(W, Math.ceil(rb[2] + g)), y1 = Math.min(H, Math.ceil(rb[3] + g));
    return x1 > x && y1 > y ? [x, y, x1 - x, y1 - y] : null;
  }
  function henshinBox(rb, up) {
    if (!rb || !(rb[2] > rb[0]) || !(rb[3] > rb[1])) return null;
    const rw = rb[2] - rb[0], rh = rb[3] - rb[1], w = rw * 1.2, h = w * HENSHIN_H / HENSHIN_W;
    return [(rb[0] + rb[2]) / 2 - w / 2, rb[1] + rh * 0.3 - h - (up || 0), w, h];
  }
  // 変わった しゅんかん の 出かた（age：ms）：大きく 出て ちぢむ・星が ひろがる。おわったら null。「動きを へらす」設定 では 出さない（すぐ かぶる）
  // 取った しゅんかん、ドット絵が くだけて 消える（店主 2026-12-08「カードをゲットしたら、ドット絵は消える」「動画を…ゲームの参考に取り入れて」）。
  // 参考：GDC の 講演「Juice it or Lose it」（M. Jonasson・P. Purho）の 実演の 設定（juicy-breakout の Settings.as）に ある
  // 「こわれた ブロックが くだける・落ちる・回る・小さく なる」（EFFECT_BLOCK_SHATTER・GRAVITY・ROTATE・SCALE）を、取った ドット絵に 当てた。
  // 絵を 4×4 の かけらに 分け、外へ とんで 落ちながら うすく なる（0.7秒）。遊びは 止めない（講演の「一時停止」は 入れない）。動きを へらす 設定 では 出さない。
  const SHATTER_N = 4, SHATTER_MS = 700;
  function shatterPiece(i, age, calm) {
    if (calm || !(age >= 0) || age >= SHATTER_MS || !(i >= 0 && i < SHATTER_N * SHATTER_N)) return null;
    const t = age / SHATTER_MS, col = i % SHATTER_N, row = Math.floor(i / SHATTER_N), mid = (SHATTER_N - 1) / 2;
    const vx = (col - mid) / mid, vy = (row - mid) / mid;   // まん中から 外へ（-1〜1）
    return { col, row, dx: vx * 0.55 * t, dy: vy * 0.35 * t - 0.25 * t + 0.9 * t * t, rot: (vx + (row % 2 ? 0.4 : -0.4)) * 1.6 * t, scale: 1 - 0.55 * t, alpha: 1 - t * t };
  }
  // 取る たびに 姿が 変わる（店主 2026-12-08「変身はカードをゲットするたびに変わる」）：カードの 姿が いまと ちがえば それに。
  // 同じ（または 姿の 無い カード）なら、区分の かぶりものを 順に 1つ 先へ 回す（いまと 同じ 姿には しない）
  function henshinNext(nf, cur) {
    if (nf && nf !== cur) return nf;
    const i = HENSHIN.indexOf(cur);
    return HENSHIN[(i + 1) % HENSHIN.length];
  }
  // 変身の しゅんかん（店主 2026-12-08「インパクトあるものに」）：1.2秒。光の 玉が ふくらむ → かぶりものが 上から 大きく 落ちて はずむ → 光の すじ・輪 2つ・星 12こ。
  // 遊びは 止めない（絵 だけ）。動きを へらす 設定 では 出さない（かぶりもの だけ 変わる）。
  function henshinFx(age, calm) {
    if (calm || !(age >= 0) || age >= HENSHIN_MS) return null;
    const t = age / HENSHIN_MS, d = Math.min(1, t / 0.45);   // d：落ちて くる 進み
    const scale = d < 1 ? 2.6 - 1.6 * d * d : 1 + 0.22 * Math.exp(-6 * (t - 0.45)) * Math.cos((t - 0.45) * 26);
    return { scale, drop: (1 - d) * (1 - d), flash: Math.max(0, 1 - t / 0.35), ring: t, ring2: Math.max(0, (t - 0.2) / 0.8), rays: t < 0.75 ? 1 - t / 0.75 : 0, alpha: 1 - t };
  }
  // 派手な 変身（運営者の声 2026-12-21「もうちょっと派手な演出と」「動画で流すのではなく、プレイ中にそういう演出を入れる」「変身の演出はそれで実装して」）：
  // 見本（/mnt/project-files/nishio-go-henshin/mock-play-henshin-*.mp4）の とおり、henshinFx の 上に 重ねる。2.2秒。遊びは 止めない（絵 だけ）。
  // 画面が ぱっと 光る・少し ゆれる・虹色の すじ 24本・輪 3つ（金・白・虹）・紙ふぶき（七夕は 短冊）・お米の まわりを 回る きらきら・七夕は 画面に 短冊が ふる。
  // 「動きを へらす」設定 では 出さない
  const HADE_MS = 2200, HADE_N = 60, HADE_COLORS = {
    tanabata: ['#e6465a', '#468ce6', '#facd28', '#aa6edc', '#ffffff', '#5ac878'],
    base: ['#facd28', '#ffffff', '#ff963c', '#78c8ff', '#ff78aa'],
  };
  function hadeFx(age, calm) {
    if (calm || !(age >= 0) || age >= HADE_MS) return null;
    const t = age / HADE_MS;
    return {
      t,
      flash: Math.max(0, 1 - age / 180),                        // 画面ぜんたいの ひらめき（0.18秒）
      shake: age < 350 ? 5 * (1 - age / 350) * Math.sin(age * 0.09) : 0,   // ゆれ（px・0.35秒）
      rays: Math.max(0, 1 - t / 0.8),                          // 虹色の すじ
      rings: [0, 0.12, 0.25].map(q0 => (t - q0) / 0.7),         // 輪 3つ の 進み（0〜1 の 間 だけ 描く）
      burst: 1 - (1 - Math.min(1, t / 0.9)) ** 2,               // 紙ふぶきが 広がる 進み
      fall: 260 * Math.max(0, t - 0.3) ** 2,                    // 紙ふぶきが 落ちる（R に かける 前の 量）
      fade: Math.max(0, 1 - Math.max(0, t - 0.55) / 0.45),      // 紙ふぶきが うすく なる
      spark: Math.max(0, 1 - t),                                // きらきら
    };
  }
  function hadePiece(i) {   // 紙ふぶきの 1つ（毎回 同じ・Math.random を 使わない）
    const h = Math.sin(i * 12.9898) * 43758.5453, r = h - Math.floor(h), h2 = Math.sin(i * 78.233) * 12543.123, r2 = h2 - Math.floor(h2);
    return { a: i * 2.39996, v: 0.75 + r * 1.1, s: 0.05 + r2 * 0.05, long: r2 > 0.4, spin: 3 + r * 8 };
  }
  // 地図に 立てる リッチカードの 大きさ（近い ほど 大きく、遠い ほど 小さく。重なった ら 近い ほう だけ。
  // はばは 画面の 46%・210px まで、いちばん 小さくても 120px（店主 2026-12-17「カードをこのように表示。大きく見やすく。全てのカード」：
  // アルバムの リッチカード そのままの 見た目で、名前が 読める 大きさ）。お米の そばは ちぢめて、自分の 印と 道が かくれきらない ように する。取る 範囲は 変えない。
  // 数は 画面の px（CSS）。
  function markOverlap(a, b) {
    const x = Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0]));
    const y = Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
    const area = r => Math.max(0, r[2] - r[0]) * Math.max(0, r[3] - r[1]);
    const m = Math.min(area(a), area(b));
    return m > 0 ? (x * y) / m : 0;
  }
  const RICH_MARK_OVERLAP = 0.12;   // 重なって よいのは 小さい ほうの カードの 12% まで（はしが ふれる くらい）
  const RICH_MARK_VW = 0.46, RICH_MARK_VH = 0.42, RICH_MARK_MAX = 210, RICH_MARK_MIN = 120, RICH_MARK_RICE_MIN = 100;
  const RICH_MARK_PLAIN = 64;   // A/B style simple の 印 の はば（px。どこ でも 同じ）
  const RICH_MARK_BASE = 200;   // 地図の リッチカードを 組む はば（px）。これを transform で 縮める
  // ガムの おまけカード風（運営者の声 2026-12-21「緑の枠をやめて、ガムカードのように」「カードの数は減らす」「1画面にカードは3枚くらいまで」
  // 「カードの大きさを画面の4分の1ぐらい」「文字は読み取れる大きさで」）：近い 順に 3枚まで、1枚は 画面の 4分の1 くらいの 広さ
  const RICH_MARK_GUM_N = 3, RICH_MARK_GUM_AREA = 0.25, RICH_MARK_GUM_VW = 0.5;
  // 歩いて いる 間（view.walk＝0〜1）は 地図を 先に 見せる（店主 2026-12-29「大きいカードが何枚も出て地図がかくれ、自分がどこにいるか分かりにくい」）：
  // 広さを 半分に、2枚まで、お米の まわりを 広く あける。止まれば もとの 大きさ・3枚。取る 範囲は 変えない
  const WALK_SMALL = 0.7, WALK_N = 2;
  function gumMarkPlan(items, vw, vh, view) {
    const walk = Math.max(0, Math.min(1, Number(view.walk) || 0)), limit = walk > 0.5 ? (vw < 350 ? 1 : WALK_N) : RICH_MARK_GUM_N;   // せまい 画面は 1枚 だけ
    const wide = (4 + 26 * Math.max(0, Math.min(1, (vw - 320) / 70))) * walk;   // お米の 左右の あき。せまい 画面では 小さく（カードが 1枚も 入らなく ならない ように）
    const prev = view.prev instanceof Map ? view.prev : null;   // 前の こまの カード（file → 横へ よけた 幅）。同じ カードを 同じ 側に 出しつづけて、ちらつかせない
    // 前の こまに 出て いた カードは、いちばん 近い カードの 2倍の 遠さまで 先に・同じ 順で（2枚が 左右を 入れかわらない）
    const nearest = prev && items.length ? Math.min(...items.map(it => it.d2)) : 0, turn = prev ? [...prev.keys()] : [];
    const rankOf = it => { const n = turn.indexOf(it.file); return n >= 0 && it.d2 <= nearest * 4 + 9 ? n : 99; };
    // 横向きの スマホは 地図の 高さが 210〜280px しか ない：上の 64px（なぞの 札）の 下に おさまる 高さまで 縮める（2026-12-29：カードが 地図より 高く、道を かくして 下が 切れて いた）。
    // 名前が 読める ように 110px より 小さく しない。縦向きは 今までと 同じ
    const fit = Math.max(110, (vh - 70) / 1.42);
    const target = Math.min(vw * RICH_MARK_GUM_VW, Math.sqrt(vw * vh * RICH_MARK_GUM_AREA / 1.42), fit) * (1 - (1 - WALK_SMALL) * walk);
    const minW = Math.max(target * 0.7, Math.min(target, 100));
    const kept = [];
    const avoid = Array.isArray(view.avoid) ? view.avoid.filter(a => Array.isArray(a) && a.length === 4 && a.every(v => typeof v === 'number' && isFinite(v))) : [];
    const road = Array.isArray(view.road) ? view.road : [];   // 目の前の道はカードより優先する
    const roadBusy = bx => road.some(a => boxesHit(a, bx, 0));
    // その 時だけの 景色（茅の輪・まつり など。keshiki.js）は なるべく かくさない。よける 所が 無い ときは 今までどおり カードを 出す（カードは へらさない）
    const ue0 = Array.isArray(view.ue) && vh >= 500 ? view.ue : null;
    let ue = ue0;   // 左上の「なぞ」の 札。カードの 名前が 下に かくれない ように、札の 下から 置く（横向きの 低い 画面は 今までどおり）
    const mise = Array.isArray(view.mise) ? view.mise : [];
    let yokeru = true, daiMo = false;
    const dai = b => [b[0], b[1], b[2], b[1] + (b[3] - b[1]) * 0.17];   // カードの 題の 所。ほかの カードを ここに かさねない（題が 読めなく なる）
    const onMise = bx => yokeru && mise.some(a => boxesHit(a, bx, 0));
    const fuda = Array.isArray(view.fuda) ? view.fuda : [];   // 宝箱などの 印。カードの 題に かさねない
    const onFuda = bx => daiMo && fuda.some(a => boxesHit(a, dai(bx), 0));
    const names = new Set(view.deteru ? [view.deteru] : []);   // deteru＝大きく 出て いる カードの 名前。同じ 名所の カードは 1枚 だけ（安城駅 が 3枚 ならんで いた）
    const rice = typeof view.riceX === 'number' && typeof view.riceY === 'number';
    for (const it of items.slice().sort((a, b) => rankOf(a) - rankOf(b) || a.d2 - b.d2)) {
      if (kept.length >= limit) break;
      const nm = it.c && String(it.c.dai || it.c.disp || it.c.name || '');
      if (nm && names.has(nm)) continue;
      let w = target, h = w * 1.42;
      if (it.cx < -w || it.cx > vw + w || it.cy < -h || it.cy > vh + h) continue;
      // 画面の 中に おさめる（はしで 切れて 名前が 読めなかった。運営者の声「すべてのカードにカード名を入れて」）
      const cl = (v, a, b) => Math.max(a, Math.min(b, v));
      const boxOf = (ww, hh, dx = 0, dy = 0) => { const x0 = cl(it.cx - ww / 2 + dx, 6, vw - ww - 6), y0 = cl(it.cy - hh + dy, ue && x0 < ue[2] ? ue[3] + 4 : 64, vh - hh - 110); return [x0, y0, x0 + ww, y0 + hh]; };
      const onRice = bx => rice && view.riceX + 40 + wide > bx[0] && view.riceX - 40 - wide < bx[2] && view.riceY + 20 + 40 * walk > bx[1] && view.riceY - 100 - 20 * walk < bx[3];   // お米（足もとから 上へ 100px）を かくさない
      const flag = Array.isArray(view.flag) ? view.flag : null;   // いま めざす 旗も かくさない
      const onFlag = bx => !!flag && boxesHit(flag, bx, 0);
      const busy = bx => roadBusy(bx) || onRice(bx) || onFlag(bx) || onMise(bx) || kept.some(k => markOverlap(k.box, bx) > RICH_MARK_OVERLAP) || avoid.some(a => markOverlap(a, bx) > RICH_MARK_OVERLAP) || (ue0 && !ue && boxesHit(ue0, dai(bx), 0)) || onFuda(bx) || kept.some(k => boxesHit(dai(k.box), bx, 0) || boxesHit(k.box, dai(bx), 0));   // 題の 上に カードを のせない。のせる しか ない 時は 1枚 へらして 待つ（題の 無い カードに 見えて いた）
      // 道にだけ重なるとき、少し横へ避けてから縮める。大きさ・3枚上限・取得の座標は従来どおり。
      let slide = 0;   // 横へ よけた 幅
      const clearBox = (ww, hh) => {
        const orig = boxOf(ww, hh);
        slide = 0;
        if (!roadBusy(orig) && !onFlag(orig) && !onMise(orig) && !onFuda(orig) && !(walk > 0.5 && onRice(orig))) return orig;
        // 歩いて いる 間は、画面の 左右の はしにも 寄せて みる（せまい 画面で 1枚も 出なく ならない ように）。近い ほうの はしから
        const side = walk > 0.5 ? (it.cx < vw / 2 ? [-vw, vw] : [vw, -vw]) : [];
        const tate = onMise(orig) || onFuda(orig) ? [.35, -.35, .7, -.7, 1.05].flatMap(k => [0, -.55, .55].map(m => boxOf(ww, hh, ww * m, hh * k))).find(bx => !busy(bx)) : null;   // その 時だけの 景色は、上か 下へも よける
        if (tate) return tate;
        return [-ww * .55, ww * .55, ...side].map(dx => { const bx = boxOf(ww, hh, dx); return busy(bx) ? null : (slide = dx, bx); }).find(Boolean) || orig;
      };
      let box = null;
      for (const [y, u, dm] of mise.length ? [[true, ue0, true], [true, null, true], [false, ue0, true], [false, ue0]] : [[false, ue0, true], [false, ue0]]) {   // 景色も 名前も → 景色だけ → 名前だけ → 今までどおり
      yokeru = y; ue = u; daiMo = !!dm; w = target; h = w * 1.42; box = null;
      if (prev && prev.has(it.file)) {   // まず 前と 同じ 側で（足りなければ ちぢめて）
        slide = prev.get(it.file);
        for (let ww = w; ; ww = Math.max(minW, ww * 0.9)) {
          const bx = boxOf(ww, ww * 1.42, slide);
          if (!busy(bx)) { box = bx; w = ww; h = ww * 1.42; break; }
          if (ww <= minW + 0.5) break;
        }
      }
      if (!box) box = clearBox(w, h);
      while (busy(box) && w > minW + 0.5) { w = Math.max(minW, w * 0.9); h = w * 1.42; box = clearBox(w, h); }
      if (!busy(box)) break;
      if (ue && ue[2] < vw * .5) {   // 「なぞ」の 札の 右へ ずらして みる（カードの 名前が 札の 下に なって いた）
        let ok = null;
        const sai = Math.min(minW, 106);   // ここだけ 少し 小さく しても よい（名前は 読める）
        for (let ww = target; !ok; ww = Math.max(sai, ww * 0.94)) {
          const dx = ue[2] + 5 - (it.cx - ww / 2), bx = dx > 0 && dx < ww * .7 ? boxOf(ww, ww * 1.42, dx) : null;
          if (bx && !busy(bx)) { ok = box = bx; w = ww; h = ww * 1.42; slide = dx; }
          if (ww <= sai + 0.5) break;
        }
        if (ok) break;
      }
      }
      if (busy(box)) continue;
      if (nm) names.add(nm);
      kept.push({ slide, file: it.file, d2: it.d2, box, w, h, x0: box[0], y0: box[1], c: it.c, star: !!it.star, goal: !!it.goal, dim: !!it.dim });
    }
    return kept;
  }
  function richMarkPlan(items, view) {
    const vw = view && view.w > 0 ? view.w : 1, vh = view && view.h > 0 ? view.h : 1;
    // plain（A/B style の simple。docs/city-style.md）：近さ・ゴール で 大きく しない、同じ 小さな 印（RICH_MARK_PLAIN px）。名前も 出さない（placeMarks の gc-mm-plain）
    const gum = !!(view && view.gum);
    const plain = !gum && !!(view && view.plain);
    if (gum) return gumMarkPlan(items, vw, vh, view);
    const capW = Math.min(vw * RICH_MARK_VW, RICH_MARK_MAX);
    const capH = Math.min(vh * RICH_MARK_VH, capW * 1.42);
    const kept = [];
    const avoid = view && Array.isArray(view.avoid) ? view.avoid.filter(a => Array.isArray(a) && a.length === 4 && a.every(v => typeof v === 'number' && isFinite(v))) : [];
    for (const it of items.slice().sort((a, b) => a.d2 - b.d2)) {
      const nearness = 1 - Math.min(1, Math.sqrt(Math.max(0, it.d2)) / 26);
      let w = plain ? Math.min(RICH_MARK_PLAIN, capW) : Math.max(Math.min(RICH_MARK_MIN, capW), capW * (0.62 + 0.38 * nearness));
      if (it.goal && !plain) w = Math.min(capW, w * 1.08);
      let h = Math.min(capH, w * 1.42);
      w = h / 1.42;
      const rice = view && typeof view.riceX === 'number' && typeof view.riceY === 'number';
      for (let n = 0; rice && n < 6; n++) {
        const x0 = it.cx - w / 2, y0 = it.cy - h, pad = 28;
        const hit = view.riceX > x0 - pad && view.riceX < x0 + w + pad && view.riceY > y0 - pad && view.riceY < y0 + h + pad;
        if (!hit || w <= RICH_MARK_RICE_MIN) break;
        w = Math.max(RICH_MARK_RICE_MIN, w * 0.8);
        h = Math.min(capH, w * 1.42);
        w = h / 1.42;
      }
      if (it.cx < -w || it.cx > vw + w || it.cy < -h || it.cy > vh + h) continue;
      // カード どうしが 重なりすぎない（店主 2026-12-17「カード同士が重なりすぎないように」）：
      // ほかの カード（と 大きく 出て いる カード）に RICH_MARK_OVERLAP より 多く かかる なら、まず 小さく して みる。それでも かかる なら 出さない
      const boxOf = (ww, hh) => [it.cx - ww / 2, it.cy - hh, it.cx + ww / 2, it.cy];
      const busy = bx => kept.some(k => markOverlap(k.box, bx) > RICH_MARK_OVERLAP) || avoid.some(a => markOverlap(a, bx) > RICH_MARK_OVERLAP);
      let box = boxOf(w, h);
      while (busy(box) && w > RICH_MARK_RICE_MIN + 0.5) {
        w = Math.max(RICH_MARK_RICE_MIN, w * 0.85);
        h = Math.min(capH, w * 1.42);
        w = h / 1.42;
        box = boxOf(w, h);
      }
      if (busy(box)) continue;
      kept.push({ file: it.file, d2: it.d2, box, w, h, x0: box[0], y0: box[1], c: it.c, star: !!it.star, goal: !!it.goal, dim: !!it.dim });
    }
    return kept;
  }
  window.nishioGotouchiCards = { richMarkPlan, HADE_MS, hadeFx, hadePiece, RICH_MARK_GUM_N, RICH_MARK_GUM_AREA, RICH_MARK_PLAIN, RICH_MARK_OVERLAP, RICH_MARK_VW, RICH_MARK_VH, RICH_MARK_MAX, RICH_MARK_MIN, RICH_MARK_BASE, BIG_W, RICH_SPOT_MAX, RICH_SPOT_MIN, RICH_SPOT_NEAR, getBigPlace, placeKey, stayLeft, stayNext, stayBlocks, movedSince, giftIdleDue, GIFT_IDLE, GIFT_READY_CAP, spotClosed, spotXAt, albumGroups, cityTabLabel, cityThemeFirst, cityThemePublic, onePerPlace, cardTapped, TAP_SAME_MS, TAP_SAME_PX, tapPick, TAP_MIN, TAP_PAD, boxesHit, SPOT_GAP, placeBook, cityBook, cityBookLabel, riceTopBox, giftPick, GIFT_MOVE, editionOf, edition: ED.id, HENSHIN, HENSHIN_CITY, FORMS, henshinOf, henshinNext, shatterPiece, SHATTER_N, SHATTER_MS, henshinBox, henshinFx, HENSHIN_MS, getPopPlace, popTopFor, POP_OUT, showAt, SHOW_MS, SHOW_MAX, THEMES, THEME_OF, themeOf, coreOf, furiganaOf, shortName, buildCards, midashi, cardBackFields, readFaceHTML, albumView, ALBUM_PAGE, fromAir, TODAY_SKIP, collectPick, COLLECT_MAX, COLLECT_LEAVE, EKI, EKI_ALL, EKI_M, ekiOf, ekiView, ekiCrossed, ekiCertView, touchBox, markBox, touching, TOUCH_STEP, spreadPiles, SPREAD_NEAR, SPREAD_FAR, SPREAD_START, SPREAD_W, SPREAD_H, NISHIO_START, certOf, certCrossed, certView, walkPick, walkStep, certStepsFor, CERT_STEPS, dayText, todayTargetsOf, todayPick, todayView, dirLabel, placeOfHits, isMajor, TODAY_MAJOR_FAR, creditOf, safeSource, CREDIT_PAGE, todayDoneView, DONE_DELAY, DONE_MS, TODAY_N, TODAY_MIN, TODAY_GAP, TODAY_MEISHO_FAR };

  /* ===== 記録（この端末だけ） ===== */
  // 迷路では小さな地図の印・音・浮き文字だけ。大きな札で道やタップをふさがない。
  const onMaze = () => !!window.nishioPixel?.maze?.on?.();
  const KEY = ED.key;
  function cardStorage() {
    try { return window.localStorage || localStorage; } catch (_) { return null; }
  }
  let LS = cardStorage();   // 版は localStorage を 版の 名前つき に 包んで いる（edition.js）。ここ は 名前を 自分で 付ける ので もとの ほう を 使う
  const PENDING = KEY + ':pending';
  const loadState = raw => {
    try {
      const v = raw === undefined ? JSON.parse(LS.getItem(KEY) || '{}') : JSON.parse(raw || '{}');
      const t = v.today;
      const today = t && typeof t.day === 'number' && Array.isArray(t.files) ? { day: t.day, files: t.files.filter(f => typeof f === 'string').slice(0, TODAY_N), shown: !!t.shown } : null;
      const when = {};
      if (v.when && typeof v.when === 'object') for (const k of Object.keys(v.when)) if (typeof v.when[k] === 'number' && isFinite(v.when[k])) when[k] = v.when[k];
      return { got: Array.isArray(v.got) ? v.got.filter(f => typeof f === 'string') : [], today, when, cert: CERT_STEPS.includes(v.cert) ? v.cert : 0, form: FORMS.includes(v.form) ? v.form : '' };
    } catch (e) { return { got: [], today: null, when: {}, cert: 0, form: '' }; }
  };
  const st = loadState();
  const gotSet = new Set(st.got);
  // 取った カードの ドット絵は 地図から 消す（店主 2026-12-08「カードをゲットしたら、ドット絵は消える」）：写真を かく 側（photodots.js・edition-photodots.js）が これを 見る。
  // カードは アルバムに のこる。場所の 記録（photodots.json）は 変えない
  window.nsgCardGot = file => gotSet.has(file);
  let today = st.today;   // きょうの 3枚 { day, files }。保存 できない 端末では 開いて いる 間 だけ
  const when = st.when;   // 取った 日（カードの 裏の「あつめた日」）。この 仕組みの 前に 取った カードには 無い
  let form = st.form, formAt = -1e9;   // お米の いまの すがた（区分の 名前。'' は そのまま）・変わった とき
  let cert = st.cert;   // もう 知らせた 認定の 段
  let certReady = false;   // カードを 読みこんだ あと、前から 集めて いた 分を 数え終えた（開いた とたん 札を 出さない）
  const placeGotNow = () => (cards ? albumView(cards, [...gotSet], {}).placeGot : 0);
  // 取得済みは追加のみ。別タブの記録を取り込み、取得日は早い方を残す。
  function mergeState(other) {
    for (const file of other.got) {
      gotSet.add(file);
      const day = other.when[file];
      if (Number.isFinite(day) && (!Number.isFinite(when[file]) || day < when[file])) when[file] = day;
    }
    cert = Math.max(cert, other.cert);
    if (!form && other.form) form = other.form;
    if (other.today && (!today || other.today.day > today.day)) today = other.today;
    else if (other.today && today.day === other.today.day && other.today.files.length) {
      today = { ...other.today, shown: !!(today.shown || other.today.shown) };
    }
  }
  let notice = null, retrySave = false;
  function saveNotice(message) {
    if (!message && !notice) return;
    if (!notice) {
      if (!document.body || !document.createElement) return;
      notice = document.createElement('div');
      notice.id = 'gcSaveNotice';
      notice.setAttribute('role', 'status');
      notice.style.cssText = 'position:fixed;top:calc(52px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);width:max-content;max-width:95vw;background:#522c18;color:white;font:bold 13px/1.5 sans-serif;padding:3px 6px;border-radius:6px;pointer-events:none;z-index:9999';
      document.body.appendChild(notice);
    }
    notice.textContent = message;
    notice.hidden = !message;
  }
  const snapshot = () => Object.assign({ got: [...gotSet], when, cert }, form ? { form } : {}, today ? { today } : {});
  function saveState() {
    try {
      // 読み出し自体が拒否されたら古い記録に上書きしない。
      if (!LS) LS = cardStorage();
      mergeState(loadState(LS.getItem(KEY)));
      LS.setItem(KEY, JSON.stringify(snapshot()));
      if (retrySave) {
        try { window.sessionStorage.removeItem(PENDING); } catch (_) {}
        retrySave = false;
        saveNotice('');
      }
    } catch (_) {
      retrySave = true;
      try {
        window.sessionStorage.setItem(PENDING, JSON.stringify(snapshot()));
        saveNotice('カードは一時保存中です。このタブを閉じないでください');
      } catch (_) {
        saveNotice('カードを保存できません。再読み込みで記録が消えます');
      }
    }
  }
  let pending;
  try { pending = window.sessionStorage.getItem(PENDING); } catch (_) {}
  if (pending) { mergeState(loadState(pending)); retrySave = true; }
  function syncState() {
    let raw;
    try { raw = LS.getItem(KEY); } catch (_) { if (retrySave) saveState(); return; }
    const other = loadState(raw);
    mergeState(other);
    // 同時書き込みで欠けた分だけ補う。同期済みのタブ間では書き戻さない。
    const lostDay = other.got.some(f => Number.isFinite(when[f]) &&
      (!Number.isFinite(other.when[f]) || when[f] < other.when[f]));
    if (retrySave || (raw && (lostDay || gotSet.size > new Set(other.got).size))) saveState();
    if (cards) { paintCount(); if (dex && !dex.hidden) paintDex(); }
  }
  if (window.addEventListener) {
    window.addEventListener('storage', e => { if (e.key === KEY && e.newValue && e.storageArea === LS) syncState(); });
    window.addEventListener('pageshow', syncState);
    window.addEventListener('focus', () => { if (retrySave) syncState(); });
  }
  const jstDay = () => Math.floor((Date.now() + 9 * 3600 * 1000) / 86400000);
  const rollPos = () => { const P = window.nishioPixel, r = P && !P.worldMode ? P.roll : null; return r && r.x != null && r.y != null ? { x: r.x, y: r.y } : null; };
  const todayNow = () => todayView(cards || [], [...gotSet], today, jstDay(), rollPos());
  let todayTry = -1e9;
  // その日の はじめて お米が 出た とき（日が 変わった ときも）に 3枚 えらぶ。えらべない ときは 2秒 おきに ためす
  function ensureToday(roll) {
    const day = jstDay();
    if (today && today.day === day && today.files.length) return;
    const now = performance.now();
    if (now - todayTry < 2000) return;
    todayTry = now;
    // 西尾は 15マス（120m）より 先・たがいに 20マス はなす：西尾駅の すぐ よこで 3枚とも えらばれ、はじめて 10秒で「きょうの おさんぽ おわり」が 出て いた（2026-12-29）。3枚に 足りない ときは これまでの えらび方
    const how = { prefer: c => c.major, far: TODAY_MAJOR_FAR, avoid: c => c.aerial }, wide = ED.id ? [] : todayPick(cards, [...gotSet], roll, TODAY_N, { ...how, min: 15, gap: 20 });
    const files = wide.length >= TODAY_N ? wide : todayPick(cards, [...gotSet], roll, TODAY_N, how);   // メジャーな 場所の カード（2km 以内）を 先に（近い 順）。3枚に 足りない とき だけ ほかの カード（空から 見た 写真は いちばん あと）
    if (!files.length) return;
    today = { day, files };
    saveState(); paintCount();
  }

  /* ===== 地図への カードの印と、米粒への 追加パーツ（重ね描き） ===== */
  const COLLECT_R2 = 1.7 * 1.7;   // カードの マスから この 距離（マス）まで 来たら 収集
  const MARK_TILES = 40;          // カードの印を 出すのは この 距離（マス）まで（店主 2026-12-16「ご当地カードはたくさん配置」：26 → 40）
  const MARK_MAX = 16;            // 同時に 出す 印は 近い順に この 枚数まで（店主 2026-12-10 に 10 → 6。店主 2026-12-16「ご当地カードはたくさん配置」で 6 → 16。めいろでも 同じ 数）
  window.nishioGotouchiCards.MARK_MAX = MARK_MAX;
  window.nishioGotouchiCards.tapAllowed = tapAllowed;
  let cards = null;               // buildCards の結果（tile つき）
  // 版では、版の 写真ドット（window.nsgEditionPhotoDots）を 西尾の 写真ドット（window.nishioPhotoDotsMap）と 同じ 形に そろえて 使う
  function mapApi() {
    if (!ED.id) return window.nishioPhotoDotsMap || null;
    const E = window.nsgEditionPhotoDots, G = window.nishioGo;
    if (!E || !E.matchPhotos || !E.config || !G || !G.inPlay) return null;
    const opt = (places, all) => ({ citySuffix: E.config.citySuffix, places, all });
    let memo = null;
    return {
      matchAll: (list, spotsJ, o, l, places) => { memo = { list, spots: (spotsJ && spotsJ.spots) || [], places }; return E.matchPhotos(list, memo.spots, G.inPlay, 0, opt(places, true)); },   // ぜんぶの 写真の 場所（かさねの ずれ なし）
      layoutPins: (pins, day) => (memo ? E.matchPhotos(memo.list, memo.spots, G.inPlay, day, opt(memo.places, false)) : []),   // その日 ならべる 写真（ずれ つき）
      nearestPin: E.nearestPin, photoPx: E.photoPx,
      // 小さい 絵の ある 版（岡崎）は 小さい 絵を 先に。読めなければ もとの 絵（西尾の loadLight と 同じ 形）
      loadLight: (im, file) => {
        const full = E.fileURL(ED.dir, file);
        if (edSmall() && E.smallURL) { im.onerror = () => { im.onerror = null; im.src = full; }; im.src = E.smallURL(ED.dir, file); } else im.src = full;
      },
    };
  }
  let M0 = null;
  function initCards() {
    const base = document.getElementById('pxCanvas');
    M0 = mapApi();
    if (!base || typeof fetch !== 'function' || !M0) return;
    const J0 = u => fetch(u).then(r => (r.ok ? r.json() : null)).catch(() => null);
    // 西尾：ページが 先に 取りはじめた 表（window.__nsgWarm。字の まま）が あれば 使う。無い・読めない ときは 自分で 取る
    const J = u => { const w = window.__nsgWarm && window.__nsgWarm[u]; return w && typeof w.then === 'function' ? w.then(t => (t == null ? J0(u) : JSON.parse(t))).catch(() => J0(u)) : J0(u); };
    Promise.all([J(ED.dir + 'photodots.json'), J(ED.dir + 'spots.json'), ED.id ? null : J('nishio-go/osm-spots.json'), ED.id ? null : J('nishio-go/landmarks.json'), J(ED.dir + 'photodot-places.json'), ED.id ? null : J('nishio-go/photodot-pins.json')])
      .then(([list, spotsJ, osmJ, lmJ, placesJ, preJ]) => {
        if (!Array.isArray(list) || !list.length) return;
        let pins = null;
        try { pins = M0.matchAll(list, spotsJ, osmJ, lmJ, placesJ, preJ); } catch (e) { pins = null; }   // preJ：照合の 作りおき（西尾 だけ。合わなければ その場で 計算）
        if (!pins) pins = [];   // 照合が できなくても、カードの一覧（アルバム）は 登録の 全件で 作る
        // 写真ドットの 重ね描き（photodots.js）と 同じ 並べ方で、カードの 置き場所を 決める
        const day = Math.floor((Date.now() + 9 * 3600 * 1000) / 86400000);
        const laid = pins.length ? M0.layoutPins(pins, day) : [];
        const byFile = new Map(laid.map(p => [p.file, p]));
        cards = buildCards(list, pins, spotsJ).map(c => {
          const p = byFile.get(c.file);
          return Object.assign(c, { dx: p ? p.dx : 0, dy: p ? p.dy : 0, laid: !!p, tile: null });
        });
        // めぐり帳と同じ名所数を上限にし、全制覇を最後の認定にする。
        if (ED.id) {
          const total = albumView(cards, [], {}).placeN;
          CERT_STEPS.splice(0, CERT_STEPS.length, ...certStepsFor(total));
          cert = certOf(placeGotNow()).step;
        }
        if (retrySave) saveState();
        paintCount();
        startCardOverlay(base);
      })
      .catch(() => { /* 読めなければ何もしない */ });
  }
  function startCardOverlay(base) {
    const cv = document.createElement('canvas');
    cv.id = 'gotouchiCardsMap';
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block;pointer-events:none;image-rendering:pixelated';
    base.after(cv);
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    // 地図の 印は アルバムの リッチカード（richDetailHTML の 表）そのもの（店主 2026-12-17「カードをこのように表示。大きく見やすく。全てのカード」）。
    // 地図の 上・カンバスの 下の 層に 置く（お米は drawRiceTop で カードの 上を 通る）。さわれない（タップは tapBoxes で 取る）
    let markLayer = null;
    try {
      markLayer = document.createElement('div');
      markLayer.id = 'gcMarks';
      markLayer.setAttribute('aria-hidden', 'true');
      cv.before(markLayer);
    } catch (e) { markLayer = null; /* 層が 作れなくても 取る しくみ（tapBoxes・さわる）は つづく */ }
    const markEls = [];
    function placeMarks(list) {
      if (!markLayer) return;
      try { placeMarks0(list); } catch (e) { /* 見た目が こけても 取る しくみは つづく */ }
    }
    // カードの 置き場所が かわる とき、とばずに すっと 動かす（はじめて 出た ときは その 場所に）
    let shownAt = new Map();
    function eased(m) {
      const a = shownAt.get(m.c.file), k = calm || !a || Math.abs(m.x0 - a.x) > 90 ? 1 : 0.22;   // 遠くへ うつる ときは 横切らない（お米の 前を 通らない）
     
      return a ? { x: a.x + (m.x0 - a.x) * k, y: a.y + (m.y0 - a.y) * k, w: a.w + (m.w - a.w) * k } : { x: m.x0, y: m.y0, w: m.w };
    }
    function placeMarks0(list) {
      const next = new Map(list.map(m => [m.c.file, eased(m)]));
      for (let i = 0; i < list.length; i++) {
        const m = list[i], at = next.get(m.c.file);
        let el = markEls[i];
        if (!el) { el = document.createElement('div'); el.className = 'gc-mm'; markLayer.appendChild(el); markEls.push(el); }
        if (el.dataset.f !== m.c.file) {
          el.dataset.f = m.c.file;
          el.innerHTML = richDetailHTML(m.c, false);
          el.style.setProperty('--chars', String(Math.max(4, String(m.c.dai || m.c.disp || m.c.name || '').length)));
        }
        el.classList.toggle('gc-mm-star', !!m.star);
        el.classList.toggle('gc-mm-dim', !!m.dim);
        el.classList.toggle('gc-mm-plain', !!m.plain);   // A/B style simple：絵 だけ（名前・番号 を 出さない）
        el.classList.add('gc-gum');
        el.style.zIndex = String(i + 1);   // 近い カードほど あと（手前）
        el.style.transform = `translate(${at.x.toFixed(1)}px,${at.y.toFixed(1)}px) scale(${(at.w / RICH_MARK_BASE).toFixed(3)})`;
        if (el.hidden) el.hidden = false;
      }
      shownAt = next;
      for (let i = list.length; i < markEls.length; i++) if (!markEls[i].hidden) markEls[i].hidden = true;
    }
    window.nishioGotouchiCards.marks = () => markEls.filter(el => !el.hidden).map(el => ({ file: el.dataset.f, name: ((el.querySelector('.gr-title strong') || {}).textContent) || '', box: (b => [b.left, b.top, b.right, b.bottom])(el.getBoundingClientRect()) }));
    const imgs = new Map();
    if (!document.getElementById('nsgRichMark') && document.createElement) {
      try {
        const s = document.createElement('script');
        s.id = 'nsgRichMark';
        s.src = 'shared/rich-mark-paint.js';
        s.async = false;
        (document.body || document.head || document.documentElement).appendChild(s);
      } catch (e) { /* 名前が 無くても 絵は 出る */ }
    }
    const imgFor = file => {
      if (!imgs.has(file)) {
        const im = new Image();
        const c = (cards || []).find(x => x && x.file === file);
        // 写真の ご当地カード（art.kind === photo）は カードの 絵を 出す。いままでの ドット絵の 読み方は 変えない
        if (artFace(c)) im.src = c.artSrc;
        else M0.loadLight(im, file);
        imgs.set(file, im);
      }
      return imgs.get(file);
    };
    const shows = [];   // いま 見せて いる 取った カード { c, t0 }
    const calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    window.nishioGotouchiCards.shows = () => shows.map(s => ({ file: s.c.file, age: performance.now() - s.t0, box: s.box || null, mode: s.mode || '' }));
    // 取った カードを 見せる（店主 2026-12-07「カードを 取った 感が ない」「絵柄が カードに なって ない」）：
    // 前は 写真に 金の ふち、または 字の 無い 小さな 札 だけ で、カードに 見えなかった。
    // 今は アルバムと 同じ カード（名前・絵・番号）を お米の そばに ぽんと 出し、光を つけ、おわりに「せってい」（アルバムの ある 所）へ 飛ばす。
    // さわれない（pointer-events:none）・流れ・時間は 変えない。「動きを へらす」設定 では こさ だけ（出て いる 長さは 同じ）
    // 地図に 置いて ある カードを カードの 形で 見せる（店主 2026-12-07「カード形式で配置する」）：
    // お米に いちばん 近い 写真（photodots.js が 大きく 出す 1枚）が まだの カード なら、その 写真の 上に アルバムと 同じ カード（名前・絵・番号）を かさねる。
    // 取った あとは その 写真は 地図から 消える（window.nsgCardGot）。さわれない（地図の 層の 中・pointer-events:none）。場所・取れる 条件・時間は 変えない
    const henshinImg = new Image(); henshinImg.src = 'nishio-go/rice-henshin.png';
    const henshinCity = ED.id ? new Image() : null; if (henshinCity) henshinCity.src = 'nishio-go/rice-henshin-city.png';
    // 米粒は カードの 上を 通る（運営者 2026-12-08「米粒が上でいい」）：カードの 印を かいた あと、下の 画面（お米を かいて いる 画面）の
    // お米の 所 だけ を、だ円に 切って 上に うつす。見た目 だけ（当たり・動き・時間は 変えない）
    function drawRiceTop(P) {
      // 写真ドットの 重ね描き より 上に 置く（あとから 足された 画面が 下に 入る ので、ならべ直す）
      const nx = cv.nextElementSibling;
      if (nx && nx.tagName === 'CANVAS' && /PhotoDots(Map)?$/i.test(nx.id || '')) nx.after(cv);
      const b = riceTopBox(P.riceBox, P.riceTapUp ? P.riceTapUp() : 0, cv.width, cv.height);
      if (!b) return;
      ctx.save();
      ctx.beginPath(); ctx.ellipse(b[0] + b[2] / 2, b[1] + b[3] / 2, b[2] / 2, b[3] / 2, 0, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(base, b[0], b[1], b[2], b[3], b[0], b[1], b[2], b[3]);
      ctx.restore();
    }
    function drawHenshin(P) {
      const ci = HENSHIN_CITY.indexOf(form), i = ci >= 0 ? ci : HENSHIN.indexOf(form), im = ci >= 0 ? henshinCity : henshinImg;
      const b = i < 0 || !im ? null : henshinBox(P.riceBox, P.riceTapUp ? P.riceTapUp() : 0);
      if (!b || !im.complete || !im.naturalWidth) return;
      const fx = henshinFx(performance.now() - formAt, calm), k = fx ? fx.scale : 1, w = b[2] * k, h = b[3] * k, x = b[0] + b[2] / 2 - w / 2, y = b[1] + b[3] - h - (fx ? fx.drop * b[3] * 2.2 : 0);
      if (fx) {
        const cx = b[0] + b[2] / 2, cy = b[1] + b[3] * 1.1, R = b[2];
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        if (fx.flash > 0) {   // 光の 玉
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * (0.8 + 1.6 * (1 - fx.flash)));
          g.addColorStop(0, `rgba(255,250,210,${0.85 * fx.flash})`); g.addColorStop(1, 'rgba(255,220,90,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 2.6, 0, 7); ctx.fill();
        }
        if (fx.rays > 0) {   // 光の すじ（12本・ゆっくり 回る）
          ctx.fillStyle = `rgba(255,236,150,${0.5 * fx.rays})`;
          for (let n = 0; n < 12; n++) { const a = n * Math.PI / 6 + fx.ring * 1.6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R * 2.4, a, a + 0.16); ctx.closePath(); ctx.fill(); }
        }
        ctx.restore();
        ctx.lineWidth = Math.max(2, R * 0.08);
        for (const [q, c] of [[fx.ring, '245,200,30'], [fx.ring2, '255,255,255']]) {   // 輪 2つ
          if (q <= 0 || q >= 1) continue;
          ctx.strokeStyle = `rgba(${c},${1 - q})`; ctx.beginPath(); ctx.ellipse(cx, cy, R * (0.4 + 2 * q), R * (0.4 + 2 * q) * 0.8, 0, 0, 7); ctx.stroke();
        }
        const rr = R * (0.5 + 1.9 * fx.ring), q = Math.max(3, R * 0.11);   // 星 12こ（字なし）
        ctx.globalAlpha = fx.alpha;
        for (let n = 0; n < 12; n++) { const a = n * Math.PI / 6 + fx.ring * 2; ctx.fillStyle = n % 2 ? '#fff' : '#f5c81e'; ctx.fillRect(cx + Math.cos(a) * rr * (n % 2 ? 0.7 : 1) - q / 2, cy + Math.sin(a) * rr * 0.8 * (n % 2 ? 0.7 : 1) - q / 2, q, q); }
        ctx.globalAlpha = 1;
      }
      drawHade(b, performance.now() - formAt);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(im, i * HENSHIN_W, 0, HENSHIN_W, HENSHIN_H, x, y, w, h);
    }
    let hadeShook = false;
    function drawHade(b, age) {
      const hx = hadeFx(age, calm);
      const host = cv.parentElement;
      if (!hx) { if (hadeShook && host) { host.style.translate = ''; hadeShook = false; } return; }
      try {
        if (host) { host.style.translate = hx.shake ? `${hx.shake.toFixed(1)}px ${(-hx.shake / 2).toFixed(1)}px` : ''; hadeShook = !!hx.shake; }
        const W = cv.width, H = cv.height, cx = b[0] + b[2] / 2, cy = b[1] + b[3] * 1.6, R = b[2];
        const cols = HADE_COLORS[form === 'tanabata' ? 'tanabata' : 'base'];
        ctx.save();
        if (hx.flash > 0) { ctx.fillStyle = `rgba(255,250,225,${(0.65 * hx.flash).toFixed(3)})`; ctx.fillRect(0, 0, W, H); }
        if (hx.rays > 0) {   // 虹色の すじ 24本（回る）
          ctx.globalCompositeOperation = 'lighter';
          const L = Math.hypot(W, H), rc = ['255,230,120', '255,160,200', '150,220,255', '190,255,170'];
          for (let n = 0; n < 24; n++) {
            const a = n * Math.PI / 12 + hx.t * 2.2;
            ctx.fillStyle = `rgba(${rc[n % 4]},${(0.45 * hx.rays).toFixed(3)})`;
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, L, a, a + 0.09); ctx.closePath(); ctx.fill();
          }
          ctx.globalCompositeOperation = 'source-over';
        }
        const lw = Math.max(3, R * 0.07);
        hx.rings.forEach((q, k) => {   // 輪 3つ：金・白・虹
          if (!(q > 0 && q < 1)) return;
          const rr = R * (0.3 + 3.6 * q), al = 1 - q;
          if (k < 2) {
            ctx.strokeStyle = k ? `rgba(255,255,255,${al})` : `rgba(245,200,30,${al})`; ctx.lineWidth = lw;
            ctx.beginPath(); ctx.ellipse(cx, cy, rr, rr * 0.8, 0, 0, 7); ctx.stroke();
          } else {
            ['255,90,90', '255,200,60', '90,210,120', '80,160,255', '180,110,255'].forEach((c, j) => {
              ctx.strokeStyle = `rgba(${c},${al})`; ctx.lineWidth = lw * 0.8;
              ctx.beginPath(); ctx.ellipse(cx, cy, rr + lw * 0.8 * j, (rr + lw * 0.8 * j) * 0.8, 0, 0, 7); ctx.stroke();
            });
          }
        });
        if (hx.fade > 0) {   // 紙ふぶき（七夕は 長い 短冊も まぜる）
          ctx.globalAlpha = hx.fade;
          for (let n = 0; n < HADE_N; n++) {
            const p = hadePiece(n), d = R * 3.2 * p.v * hx.burst, s = R * p.s;
            const px = cx + Math.cos(p.a) * d, py = cy + Math.sin(p.a) * d * 0.8 + hx.fall * R / 64;
            const long = form === 'tanabata' && p.long;
            const w = long ? s * 0.8 : s, h = long ? s * 2.6 : s * (0.4 + 0.6 * Math.abs(Math.sin(p.spin * age / 1000)));
            ctx.fillStyle = cols[n % cols.length]; ctx.fillRect(px - w / 2, py - h / 2, w, h);
          }
          ctx.globalAlpha = 1;
        }
        if (hx.spark > 0) {   // お米の まわりを 回る きらきら
          ctx.fillStyle = `rgba(255,255,255,${hx.spark.toFixed(3)})`;
          for (let n = 0; n < 10; n++) {
            const a = n * 0.628 + age / 1000 * (2 + (n % 3)), r = R * (0.8 + 0.3 * (n % 2));
            const sx = cx + Math.cos(a) * r, sy = cy - R * 0.3 + Math.sin(a) * r * 0.7, k = R * (0.05 + 0.03 * Math.sin(age / 80 + n));
            ctx.beginPath(); ctx.moveTo(sx, sy - k * 2); ctx.lineTo(sx + k / 2, sy); ctx.lineTo(sx, sy + k * 2); ctx.lineTo(sx - k / 2, sy); ctx.closePath(); ctx.fill();
            ctx.beginPath(); ctx.moveTo(sx - k * 2, sy); ctx.lineTo(sx, sy + k / 2); ctx.lineTo(sx + k * 2, sy); ctx.lineTo(sx, sy - k / 2); ctx.closePath(); ctx.fill();
          }
        }
        if (form === 'tanabata') {   // 七夕：画面の 上から 短冊が ふる
          ctx.globalAlpha = Math.min(1, (HADE_MS - age) / 600) * 0.9;
          for (let n = 0; n < 26; n++) {
            const p = hadePiece(n + 100), x = ((p.a * 97) % 1 + 1) % 1 * W + R * 0.2 * Math.sin(age / 500 + n);
            const y = ((p.v * H * 0.7 + age / 1000 * (R * 2.2 + R * p.s * 20)) % (H + R)) - R * 0.5;
            ctx.fillStyle = cols[n % cols.length]; ctx.fillRect(x, y, R * 0.1, R * 0.32);
          }
          ctx.globalAlpha = 1;
        }
        ctx.restore();
      } catch (e) { try { ctx.restore(); } catch (e2) { /* */ } /* 演出が こけても 遊びは つづく */ }
    }
    let shatter = null;
    function drawShatter(P, T, kx, ky, r) {
      const c = shatter && shatter.c, age = shatter ? performance.now() - shatter.t0 : -1;
      if (!c || !c.tile || !M0 || !M0.photoPx || !shatterPiece(0, age, calm)) { shatter = null; return; }
      const im = imgFor(c.file);
      if (!im.complete || !im.naturalWidth) return;
      const { w, h } = M0.photoPx(T, kx, ky, cv.width, cv.height), q = P.tileToClient(c.tile.x + (c.dx || 0) - 0.5, c.tile.y + (c.dy || 0) - 0.5);
      const left = (q.x - r.left) * kx - w / 2, top = (q.y - r.top) * ky - h, pw = w / SHATTER_N, ph = h / SHATTER_N;
      const sw = im.naturalWidth / SHATTER_N, sh = im.naturalHeight / SHATTER_N;
      ctx.imageSmoothingEnabled = false;
      for (let i = 0; i < SHATTER_N * SHATTER_N; i++) {
        const f = shatterPiece(i, age, calm);
        ctx.save(); ctx.globalAlpha = f.alpha;
        ctx.translate(left + (f.col + 0.5) * pw + f.dx * w, top + (f.row + 0.5) * ph + f.dy * h); ctx.rotate(f.rot); ctx.scale(f.scale, f.scale);
        ctx.drawImage(im, f.col * sw, f.row * sh, sw, sh, -pw / 2, -ph / 2, pw, ph);
        ctx.restore();
      }
    }
    function prepareGift(roll) {
      // 先に行き先を決め、出発時に表示する1枚と実際に渡す1枚をそろえる。
      ensureToday(roll);
      const file = giftPick(cards, roll.x, roll.y, today ? today.files : [], premiumOf);
      const card = file && cards.find(c => c.file === file);
      if (card && premiumOf(card)) { try { new Image().src = premiumSrc(card); } catch (e) { /* noop */ } }
      return { x: roll.x, y: roll.y, t: performance.now(), file };
    }
    // 出発地点で受け取れる1枚。名所の座標やアルバムの番号は変えない。
    let departure = null, departureChecked = false;
    let spot = null, spotFile = '', spotBox = null, touchAt = null;
    // 歩いて いるか：0（止まって いる）〜1（歩いて いる）。0.9秒 止まったら 大きく もどす。ゆっくり 変える
    const step = { x: null, y: null, moved: -1e9, at: 0, v: 0 };
    function walkNow(roll) {
      const now = performance.now();
      if (step.x !== null && Math.hypot(roll.x - step.x, roll.y - step.y) > 0.004) step.moved = now;
      step.x = roll.x; step.y = roll.y;
      const want = now - step.moved < 900 ? 1 : 0, dt = Math.min(100, now - step.at);
      step.at = now;
      step.v = calm ? want : want ? Math.min(1, step.v + dt / 250) : Math.max(0, step.v - dt / 400);
      return step.v;
    }
    function nazoBox(r) {   // 左上の「なぞ」の 札（地図の 左上から の px）。出て いない ときは null
      const e = document.getElementById('nazoFab'), b = e && !e.hidden ? e.getBoundingClientRect() : null;
      return b && b.width && b.left < r.left + 40 ? [b.left - r.left, b.top - r.top, b.right - r.left, b.bottom - r.top] : null;
    }
    function tapBox(r) {   // 「タップ！」の 札の 四角（地図の 左上から の px）。出て いない ときは []。大きさは style.css の #tapDemo.first::after と 同じ
      const e = document.getElementById('tapDemo');
      if (!e || e.hidden || !e.classList.contains('first')) return [];
      const has = n => e.classList.contains(n), big = has('big'), [w, h, gap, top, below] = big ? [146, 58, 3, 7, 61] : [96, 32, 4, 8, 46], b = e.getBoundingClientRect();
      const x = (has('lr') ? b.right + gap : has('ll') ? b.left - gap - w : (b.left + b.right - w) / 2) - r.left, y = (has('dn') ? b.bottom - top - h : b.top + (has('lr') || has('ll') ? top : below)) - r.top;
      return [[x, y - 4, x + w, y + h + 4]];
    }
    function flagBox(P, r) {   // めざす 旗の まわり（地図の 左上から の px）。画面の 外なら null
      const g = window.nishioGo && window.nishioGo.guide;
      if (!onMaze() || !g || typeof g.lat !== 'number' || typeof g.lng !== 'number') return null;
      const t = P.toTile(g.lat, g.lng), q = okPos(t) ? P.tileToClient(t.x, t.y) : null;
      if (!q || !(q.x > r.left && q.x < r.right && q.y > r.top && q.y < r.bottom)) return null;
      return [q.x - r.left - 34, q.y - r.top - 62, q.x - r.left + 34, q.y - r.top + 22];
    }
    let lastMarks = new Map();   // 前の こまに 出した カード
    const goneAt = new Map();   // 消えた とき
    let roadKeep = [];   // 画面内の次の4マスのみ。フレーム毎に描画と同じ座標で更新
    const roadClear = box => !roadKeep.some(a => boxesHit(a, box, 0));
    // 迷路で 大きく 見せる リッチカード：まだ 取って いない・置き場の ある・いま もらえる（うすく 出す カード で ない）もの の うち、
    // お米から RICH_SPOT_NEAR マス 以内で いちばん 近い 1枚
    function richNear(roll) {
      let best = null, bd = RICH_SPOT_NEAR * RICH_SPOT_NEAR;
      for (const c of cards || []) {
        if (!c.tile || gotSet.has(c.file) || !premiumOf(c) || blocked(c)) continue;
        const d = (c.tile.x + (c.dx || 0) - roll.x) ** 2 + (c.tile.y + (c.dy || 0) - roll.y) ** 2;
        if (d < bd) { bd = d; best = c; }
      }
      return best;
    }
    function drawSpot(P, T, kx, ky, r) {
      const M = M0, roll = P.roll;
      if (departure && (gotSet.has(departure.card.file) ||
          Math.hypot(roll.x - departure.x, roll.y - departure.y) > 5)) departure = null;
      const waiting = pop && pop.classList.contains('on');
      // 迷路の 間は 大きな カードを 出さない（道を ふさがない）。ただし リッチカードは 別（店主 2026-12-15「小さすぎるので、絵柄と文字と
      // カードの詳細がわかるくらいまで大きく」）：近くに まだ 取って いない リッチカードが あれば、その 1枚 だけ 大きな カードで 見せる
      const big = giftQuiet() || waiting ? null : departure ? departure.card : !(M && M.nearestPin && M.photoPx) ? null :
        onMaze() ? richNear(roll) : M.nearestPin(cards, roll.x, roll.y);
      const c = big && !gotSet.has(big.file) ? cards.find(x => x.file === big.file) : null;
      spotBox = null;
      // まちの 版：いま 1枚 もらった 場所の カード・取った 札が 出て いる 間（大きな カードと 札の 2枚が 同時に 出て いた）・✕ で とじた あと は 出さない
      // ✕ で とじた 所から はなれたら、とじた ことは わすれる（もどって 来たら また 出る。前は とじた 所の 近くへ もどる たびに 消えた）
      if (spotOff && !spotClosed(spotOff, spotOff.file, roll.x, roll.y, COLLECT_LEAVE)) spotOff = null;
      const off = !!c && !!ED.id && (blocked(c) || !!(pop && pop.classList.contains('on')) || spotClosed(spotOff, c.file, roll.x, roll.y, COLLECT_LEAVE));
      if (!c || off || !big.tile) { if (spot && !spot.hidden) { spot.hidden = true; } return; }
      if (!spot) { spot = document.createElement('div'); spot.id = 'gcSpot'; spot.setAttribute('aria-hidden', 'true'); const pd = document.getElementById(ED.id ? ED.id + 'PhotoDots' : 'photoDotsMap'); (pd && (cv.compareDocumentPosition(pd) & 4) ? pd : cv).after(spot); }   // 写真の 層（photodots.js）より 上
      if (spotFile !== c.file || spot.classList.contains('gc-departure') !== !!departure) {
        spotFile = c.file;
        spot.classList.toggle('gc-departure', !!departure);
        // 大きな カードも 地図の 印と 同じ リッチカード（店主 2026-12-17「全てのカード」）。はば 132px の 箱に 200px の カードを 縮めて 入れる
        const nm = String(c.dai || c.disp || c.name || '').length;
        spot.innerHTML = `<div class="gc-spot-rich"><div class="gc-mm" style="--chars:${Math.max(4, nm)};transform:scale(${(132 / RICH_MARK_BASE).toFixed(3)})">${richDetailHTML(c, false)}</div></div>`;
        if (departure) {
          const t = spot.querySelector('.gr-title');
          if (t) { let sm = t.querySelector('small'); if (!sm) { sm = document.createElement('small'); t.prepend(sm); } sm.textContent = '出発の１枚'; }
        }
      }
      if (departure) {
        // 手本と米つぶを中央に残し、地図左側に置く。取得は既存のタップ判定を共用。
        // 横の 短い 画面では 右の 案内と 右上の なぞときに かからず、左の 列だけ に おさめる。
        const tilt = document.getElementById('pxTilt'), guide = document.getElementById(ED.id ? 'sheet' : 'guide');
        const tr = tilt && !tilt.hidden && tilt.getBoundingClientRect();
        const gr = guide && !guide.hidden && guide.getBoundingClientRect();
        const nazo = document.getElementById('nazoFab');
        const nr = nazo && !nazo.hidden ? nazo.getBoundingClientRect() : null;
        const land = r.width > r.height && r.height <= 500;
        let top = tr && tr.width ? Math.max(6, tr.bottom - r.top + 4) : 6;
        if (nr && nr.width && nr.left < r.left + 160) top = Math.max(top, nr.bottom - r.top + 6);
        const sideSheet = !!(gr && gr.height && gr.left > r.left + r.width * 0.4);
        const bottom = Math.min(r.height, !sideSheet && gr && gr.height ? gr.top - r.top : r.height) - 5;
        let w = Math.min(land ? 108 : 124, r.width * (land ? 0.24 : 0.32), Math.max(0, bottom - top) / 1.45);
        if (w < 42) { spot.hidden = true; return; }
        const findPlace = ww => {
          const hh = ww * 1.45, y = Math.min(bottom - hh, Math.max(top, (r.height - hh) * (land ? 0.28 : 0.47)));
          const ys = [y, top, bottom - hh], xs = sideSheet ? [12] : [12, r.width - ww - 12];
          return xs.flatMap(xx => ys.map(yy => [xx, yy])).find(([xx, yy]) => roadClear([xx, yy, xx + ww, yy + hh]));
        };
        let pos = findPlace(w);
        if (!pos && w > 64) { w = Math.max(64, w * .75); pos = findPlace(w); }
        if (!pos) { spot.hidden = true; return; }
        spot.style.transform = `translate(${pos[0].toFixed(1)}px,${pos[1].toFixed(1)}px) scale(${(w / 132).toFixed(3)})`;
        spot.hidden = false;
        return;
      }
      const { w, h } = M.photoPx(T, kx, ky, cv.width, cv.height), q = P.tileToClient(big.tile.x + big.dx - 0.5, big.tile.y + big.dy - 0.5);
      const cx = (q.x - r.left) * kx, cy = (q.y - r.top) * ky;
      if (cx < -w || cx > cv.width + w || cy < -h || cy > cv.height + h) { if (!spot.hidden) spot.hidden = true; return; }   // 写真が 画面の 外（はしに 小さく 出る とき）は 出さない
      // 写真（白い ふち こみ：はば w + pad×2・下の はし cy + pad）を ちょうど おおう はば。カードは たて長 なので 上へ のびる
      const pad = w * 0.05;
      let wc = (w + pad * 2) / kx;
      // 迷路で 見せる リッチカード：地図に 入りきらない とき は かくさず、入る 大きさ まで ちぢめる（PC の 画面で 大きすぎて 出なかった）。
      // 文字が 読める はば（RICH_SPOT_MIN）より 小さく なる なら 出さない。大きすぎ ない よう RICH_SPOT_MAX まで
      const fit = onMaze() && premiumOf(c);
      if (fit) {
        const gb = document.getElementById(ED.id ? 'sheet' : 'guide'), gbr = gb && !gb.hidden && gb.getBoundingClientRect();
        const foot = Math.min(q.y + pad / ky, gbr && gbr.height ? gbr.top : Infinity);
        // 傾きの ボタンに かかる 高さ まで のばすと 下で かくされる ので、横に 重なる なら ボタンの 下 まで に おさめる
        const tl = document.getElementById('pxTilt'), tlr = tl && !tl.hidden ? tl.getBoundingClientRect() : null;
        // 左上の「なぞ」の 札にも 題が かくれない ように、横に 重なる なら 札の 下 まで に おさめる
        const nz = document.getElementById('nazoFab'), nzr = nz && !nz.hidden && r.height >= 500 ? nz.getBoundingClientRect() : null;
        const roof = wcx => [tlr, nzr].reduce((y, b) => b && b.width > 0 && q.x - wcx / 2 < b.right + SPOT_GAP && q.x + wcx / 2 > b.left - SPOT_GAP ? Math.max(y, b.bottom + SPOT_GAP) : y, r.top + 4);
        wc = Math.min(wc, RICH_SPOT_MAX, 2 * (q.x - r.left - 4), 2 * (r.right - q.x - 4));
        wc = Math.min(wc, (foot - roof(wc)) / 1.4);
        if (!(wc >= RICH_SPOT_MIN)) { if (!spot.hidden) spot.hidden = true; return; }
      }
      const k = wc / 132;
      // 傾きの ボタンに 重なる 間は 大きな カードを 出さない（小さな 印は そのまま 出る・さわれば 取れる）。店主 2026-12-10：最初の 画面を シンプルに
      const tb = document.getElementById('pxTilt'), tr = tb && !tb.hidden ? tb.getBoundingClientRect() : null;
      const sx = q.x - wc / 2, sy = q.y + pad / ky - wc * 1.4;
      const guide = document.getElementById(ED.id ? 'sheet' : 'guide');
      const gr = guide && !guide.hidden && guide.getBoundingClientRect();
      if (sy < r.top || sx < r.left || sx + wc > r.right || sy + wc * 1.4 > Math.min(r.bottom, gr && gr.height ? gr.top : Infinity)) {
        spot.hidden = true;
        return;
      }
      if (tr && tr.width > 0 && boxesHit([sx, sy, sx + wc, sy + wc * 1.4], [tr.left, tr.top, tr.right, tr.bottom], SPOT_GAP)) { if (!spot.hidden) spot.hidden = true; return; }
      // 道と重なる特大表示だけを見送る。通常のカード印・近接取得・保存はそのまま。
      if (!roadClear([sx - r.left, sy - r.top, sx + wc - r.left, sy + wc * 1.4 - r.top])) { spot.hidden = true; return; }
      spot.hidden = false;
      spotBox = touchBox(big.tile.x + big.dx, big.tile.y + big.dy, fit ? wc / 1.1 / T : w / (T * kx));
      spot.style.transform = `translate(${(q.x - r.left - wc / 2).toFixed(1)}px,${(q.y - r.top + pad / ky - wc * 1.4).toFixed(1)}px) scale(${k.toFixed(3)})`;
    }
    window.nishioGotouchiCards.spot = () => (spot && !spot.hidden ? { file: spotFile, box: (b => [b.left, b.top, b.right, b.bottom])(spot.getBoundingClientRect()) } : null);
    // まちの 版：大きな カードの 上の はしに、名前（カードの 名前が 画面の 上に 切れて いる とき）と ✕（取らずに とじる）を 出す。
    // 大きな カードは 置き場から 上へ のびる ので、PC の 画面では 名前の 行が 画面の 外に 出て、番号 だけ の カードに 見えた。とじる 所も 無かった（タップ すると 取れて、お米も 歩いた）
    let spotBar = null, spotOff = null, spotXY = null;
    const SPOT_X = 44, SPOT_X_GAP = 4;   // ✕ の 大きさ（押しやすい 44px）と、カード・画面の はし との すきま
    function drawSpotBar(P, r) {
      if (!ED.id) return;
      const hide = () => { spotXY = null; if (spotBar && !spotBar.hidden) spotBar.hidden = true; };
      if (!spot || spot.hidden || !spotFile) return hide();
      const pi = document.getElementById('pxInfo');
      if (pi && !pi.hidden) return hide();   // 名所・人の 説明の 窓が 出て いる 間は 出さない（窓の 上に ✕ と 名前が かぶらない ように）
      if (!spotBar) {
        spotBar = document.createElement('div'); spotBar.id = 'gcSpotBar'; spotBar.hidden = true;
        spotBar.innerHTML = '<span class="gs-name"></span><button type="button" class="gs-x" aria-label="この カードを とじる">✕</button>';
        spotBar.querySelector('.gs-x').addEventListener('click', () => {
          const R = window.nishioPixel && window.nishioPixel.roll;
          if (R && R.x != null) spotOff = { file: spotFile, x: R.x, y: R.y };
          spot.hidden = true; spotBar.hidden = true; spotBox = null; spotXY = null;
        });
        spot.after(spotBar);
      }
      const sr = spot.getBoundingClientRect();
      const left = Math.max(sr.left, r.left + 4), right = Math.min(sr.right, r.right - 4), top = Math.max(sr.top, r.top + 4);
      // ✕ は カードの 四角の 外（右どなり → 左どなり → 上）。入らない とき だけ 右上の 角に 重ねる（spotXAt）
      const xy = right - left < 56 || top > Math.min(sr.bottom, r.bottom) - 52 ? null : spotXAt([sr.left, sr.top, sr.right, sr.bottom], [r.left, r.top, r.right, r.bottom], SPOT_X, SPOT_X_GAP);
      if (!xy) return hide();   // 見えて いる 所が せまい：出さない
      // 盤を開くと出発カードの右脇は最初の道と重なる。余白があるときは左寄りの上へ。
      if (document.body.classList.contains('lm-open') && spot.classList.contains('gc-departure')) {
        const tilt = document.getElementById('pxTilt');
        const edge = tilt && !tilt.hidden ? tilt.getBoundingClientRect().bottom : r.top;
        const y = sr.top - SPOT_X - SPOT_X_GAP;
        if (y >= edge + SPOT_X_GAP) { xy.x = left; xy.y = y; xy.over = false; }
      }
      const ne = spot.querySelector('.gr-title strong') || spot.querySelector('.gc-name'), nr = ne ? ne.getBoundingClientRect() : null;
      const c = nr && nr.top < r.top + 2 ? cards.find(x => x.file === spotFile) : null;   // 名前の 行が 画面の 上に 切れて いる
      const text = c ? (c.dai || c.disp) + '　' + c.noLabel : '', nm = spotBar.firstChild, xb = spotBar.querySelector('.gs-x');
      if (nm.textContent !== text) nm.textContent = text;
      spotBar.hidden = false;
      xb.style.transform = `translate(${(xy.x - r.left).toFixed(1)}px,${(xy.y - r.top).toFixed(1)}px)`;
      // 名前：カードの はば では なく 地図の はば まで 使う（せまい カードで 1字ずつ たてに 折れて いた）。地図から はみ出さない・✕ に かぶる ときは ✕ の 下の 段へ
      nm.style.maxWidth = Math.max(60, r.width - 8).toFixed(0) + 'px';
      const nw = nm.offsetWidth || 0, nh = nm.offsetHeight || 0;
      const nx = Math.max(r.left + 4, Math.min(left, r.right - 4 - nw));
      const ny = text && boxesHit([nx, top, nx + nw, top + nh], [xy.x, xy.y, xy.x + SPOT_X, xy.y + SPOT_X], 4) ? xy.y + SPOT_X + 4 : top;
      nm.style.transform = `translate(${(nx - r.left).toFixed(1)}px,${(ny - r.top).toFixed(1)}px)`;
      spotXY = xy;
    }
    window.nishioGotouchiCards.spotBar = () => (spotBar && !spotBar.hidden ? { name: spotBar.firstChild.textContent, x: spotXY ? [spotXY.x, spotXY.y, spotXY.over] : null, box: (b => [b.left, b.top, b.right, b.bottom])(spotBar.querySelector('.gs-x').getBoundingClientRect()) } : null);
    let pop = null;
    let popTimer = 0;
    // 取った ときの 音（店主 2026-12-07「とった時の音もついか」）：上がる 3音（2枚 以上は 4音）。その場で 作る。音の 設定が オフ・画面が かくれて いる ときは 鳴らさない。時間・動きは 変えない
    let popAc = null;
    // 音を 切って いるか（西尾：nsg_bgm が 'false'。まちの 版：<id>-go:bgm が '0'）
    const muted = () => { if (window.NSG_SFX_OFF === true) return true;   /* まちの 版の 🔇：保存が 使えない 端末でも 切る */
      try { return ED.id ? LS.getItem(ED.id + '-go:bgm') === '0' : LS.getItem('nsg_bgm') === 'false'; } catch (e) { return false; } };
    // 変身の 音（下から 上へ かけ上がる 音 ＋ きらっと 2音）。音を 切って いる・画面が かくれて いる ときは 鳴らさない
    function henshinSound() {
      try {
        if (muted() || document.hidden) return;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!popAc) popAc = window.nishioPixel?.soundContext ? window.nishioPixel.soundContext() : new AC();
        if (!popAc) return;
        if (popAc.state === 'suspended') popAc.resume();
        const t = popAc.currentTime + 0.3, o = popAc.createOscillator(), g = popAc.createGain();
        o.type = 'sawtooth'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(1760, t + 0.45);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.035, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
        o.connect(g); g.connect(popAc.destination); o.start(t); o.stop(t + 0.52);
        [1568, 2093].forEach((f, i) => {
          const o2 = popAc.createOscillator(), g2 = popAc.createGain(), d = 0.5 + i * 0.09;
          o2.type = 'sine'; o2.frequency.setValueAtTime(f, t + d);
          g2.gain.setValueAtTime(0.0001, t + d); g2.gain.exponentialRampToValueAtTime(0.06, t + d + 0.012); g2.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.45);
          o2.connect(g2); g2.connect(popAc.destination); o2.start(t + d); o2.stop(t + d + 0.47);
        });
      } catch (e) { /* 鳴らせなくても 遊びは 止めない */ }
    }
    function getSound(n) {
      try {
        if (muted() || document.hidden) return;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!popAc) popAc = window.nishioPixel?.soundContext ? window.nishioPixel.soundContext() : new AC();
        if (!popAc) return;
        if (popAc.state === 'suspended') popAc.resume();
        const t = popAc.currentTime;
        [784, 988, 1319].concat(n > 1 ? [1568] : []).forEach((f, i) => {
          const o = popAc.createOscillator(), g = popAc.createGain(), d = i * 0.075;
          o.type = 'triangle'; o.frequency.setValueAtTime(f, t + d);
          g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.07, t + d + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.3);
          o.connect(g); g.connect(popAc.destination); o.start(t + d); o.stop(t + d + 0.32);
        });
      } catch (e) { /* 音が 出せない 端末 */ }
    }
    // カードが アルバムの 入口（🃏／せってい）に 着いた しゅんかん：入口が はずんで 光り、「+1」が 上へ のぼる（「自分の 物に なった」手ごたえ）。
    // さわれない・0.6秒。動きを へらす 設定 では 出さない。字は textContent
    let landTimer = 0, landN = 0, landAt = -1e9;
    function popLand(tab, n) {
      try {
        if (calm || !tab || !tab.animate) return;
        const r = tab.getBoundingClientRect();
        if (!r.width) return;
        tab.animate([{ transform: 'scale(1)', filter: 'brightness(1)' }, { transform: 'scale(1.35)', filter: 'brightness(1.7)', offset: 0.35 }, { transform: 'scale(1)', filter: 'brightness(1)' }], { duration: 450, easing: 'ease-out' });
        const plus = document.createElement('div');
        plus.setAttribute('aria-hidden', 'true'); plus.textContent = '+' + n;
        const below = r.top < 90;   // 入口が 上の 帯に ある（版）：下へ。下の 帯（西尾）：上へ
        plus.style.cssText = `position:fixed;z-index:1401;pointer-events:none;left:${(r.left + r.width / 2).toFixed(0)}px;top:${(below ? r.bottom + 2 : r.top - 26).toFixed(0)}px;transform:translateX(-50%);font-weight:800;font-size:1.1rem;color:#f5c81e;text-shadow:0 0 3px #0d2b5c,0 1px 0 #0d2b5c,1px 0 0 #0d2b5c,-1px 0 0 #0d2b5c`;
        document.body.appendChild(plus);
        const a = plus.animate([{ opacity: 0, transform: 'translate(-50%,0) scale(.6)' }, { opacity: 1, transform: `translate(-50%,${below ? 6 : -6}px) scale(1.2)`, offset: 0.3 }, { opacity: 0, transform: `translate(-50%,${below ? 22 : -22}px) scale(1)` }], { duration: 650, easing: 'ease-out' });
        const drop = () => plus.remove();
        a.onfinish = drop; setTimeout(drop, 800);
      } catch (e) { /* 出せなくても 遊びは 止めない */ }
    }
    // 帽子やお米に重ならず、直前の通知を置き換える。操作と読み上げのフォーカスは奪わない。
    let earnedNote, earnedText, earnedArt, earnedTimer;
    // 「GET！」の 帯が カードの 題に かかる ときは、上か 下へ ずらす（12/29）。出て いる 間も、カードが 動いて かかったら ずらす。横向きの 低い 画面は 今までどおり
    let noteY = 112;
    const tateMachi = typeof location !== 'undefined' && /[?&](v3d=3|tate=1)(&|$)/.test(location.search || '');
    function placeNote(first) {
      const view = document.getElementById('pxView');
      if (!view || !earnedNote || earnedNote.hidden) return;
      const v = view.getBoundingClientRect(), dais = tapBoxes.map(m => [m.box[0] - v.left, m.box[1] - v.top, m.box[2] - v.left, m.box[1] - v.top + (m.box[3] - m.box[1]) * 0.17]);
      const kara = y => !dais.some(a => boxesHit(a, [v.width * 0.08, y, v.width * 0.92, y + 48], 0));
      if (first) noteY = 112;
      if (v.height < 480 && v.width >= 500) {   // 横向き：左上が ふさがって いたら 左下へ（たての 小さい スマホ 320×568 も ここに 入り、下の 札の うらに かくれて いた）
        const nh = Math.max(56, earnedNote.offsetHeight || 0), sita = Math.floor(v.height - nh - 6);   // 名前が 長くて 高い ときも 下が 切れない ように
        const te = document.querySelector('#toast.show'), q = te && te.getBoundingClientRect();   // 左下の 短い 知らせ（店の 名前）も よける
        if (q && q.left < v.left + 190) dais.push([q.left - v.left, q.top - v.top, q.right - v.left, q.bottom - v.top]);
        const mz = document.getElementById('mzrPop'), z = mz && !mz.hidden && mz.getBoundingClientRect();   // 「めずらしい 話」の 札も よける
        if (z && z.width) dais.push([z.left - v.left, z.top - v.top, z.right - v.left, z.bottom - v.top]);
        const y = [62, sita, 4, sita - 50].find(y => !dais.some(a => boxesHit(a, [8, y, 8 + Math.min(180, v.width * 0.28), y + nh], 0)));
        earnedNote.style.top = y && y !== 62 ? y + 'px' : ''; return;
      }
      { const te = document.querySelector('#toast.show'), q = te && te.getBoundingClientRect(); if (q && q.width) dais.push([0, q.top - v.top - 4, v.width, q.bottom - v.top + 4]); }   // ほかの 知らせと 重なって 読めない ことが あった（12/31）
      if (tateMachi) {   // 縦の 町は 上へ すすむ：行き先の 旗と 道を ふさがない よう、下の あいた 所に 出す（お米の ことばは よける）
        const sh = document.getElementById('sheet'), tk = document.getElementById('gcTalk'), t = tk && !tk.hidden && tk.getBoundingClientRect(), nh = Math.max(48, earnedNote.offsetHeight || 0);
        const soko = Math.floor(Math.min(v.height, sh ? sh.getBoundingClientRect().top - v.top : v.height) - nh - 62), aku = y => y > v.height * 0.5 && kara(y) && !(t && t.width && t.top - v.top < y + nh && t.bottom - v.top > y);
        const y = [soko, soko - 40, soko - 80].find(aku);
        if (y) { earnedNote.style.top = y + 'px'; return; }
      }
      const sh2 = document.getElementById('sheet'), sue = sh2 && !sh2.hidden && sh2.getBoundingClientRect().height ? sh2.getBoundingClientRect().top - v.top - 48 : 1e9;   // 下の 案内を 大きく ひらいた 時に、その うらへ かくれない
      const te2 = document.querySelector('#toast.show'), q2 = te2 && te2.getBoundingClientRect(), hanare = y => !(q2 && q2.width && y < q2.bottom - v.top + 4 && y + 48 > q2.top - v.top - 4);
      if (!kara(noteY) || noteY > sue) noteY = [112, 62, 150, 190, 230].find(y => y <= sue && kara(y)) || [112, 62, 150, 8].find(y => y <= sue && hanare(y)) || noteY;
      earnedNote.style.top = noteY === 112 ? '' : noteY + 'px';
    }
    function announceCard(message, card) {
      const view = document.getElementById('pxView');
      if (!view) return;
      if (!earnedNote) {
        earnedNote = document.createElement('div');
        earnedNote.id = 'gcEarned';
        earnedNote.setAttribute('role', 'status');
        earnedArt = document.createElement('img');
        earnedArt.alt = ''; earnedArt.className = 'gc-earned-art';
        earnedText = document.createElement('span');
        earnedText.id = 'gcEarnedText';
        earnedNote.append(earnedArt, earnedText);
        view.appendChild(earnedNote);
      }
      earnedNote.hidden = false;
      earnedText.textContent = message;
      earnedArt.hidden = !card;
      placeNote(true);   // 字を 入れて から 高さを はかる
      if (card) {
        const fallback = imgFor(card.file).src;
        const emblem = 'nishio-go/art/card-emblem/' + (THEMES.some(t => t.key === card.theme) ? card.theme : 'machi') + '.svg';
        // 元の絵が未整備／不読込のときも、写真と偽らずテーマの記号を出して獲得を伝える。
        const sources = [...new Set([premiumOf(card) ? premiumSrc(card) : '', fallback, emblem].filter(Boolean))];
        let sourceAt = 0;
        earnedArt.onerror = () => { if (++sourceAt < sources.length) earnedArt.src = sources[sourceAt]; else earnedArt.hidden = true; };
        earnedArt.src = sources[0];
      }
      clearTimeout(earnedTimer);
      earnedTimer = setTimeout(() => { earnedNote.hidden = true; }, 2400);
    }
    // カードを 取ると お米が ひとこと しゃべる（店主 2026-12-29「カードをゲットすると米粒がしゃべるように」。11/2 の「しゃべらない」は、カードを 取った とき だけ 外す）。
    // かぶりもの と「GET！」の 札に 重ならない よう、お米の 下に 出す。さわれない・遊びは 止めない。同じ ことばは つづけて 言わない
    const RICE_WORDS = {
      castle: ['おしろだ！', 'おとのさま、いるかな？', 'りっぱだねえ', 'むかしの ひとも 見たかな'],
      matcha: ['おちゃの いい かおり', 'みどりが きれい！', 'ほっと するね', 'ひとやすみ したいな'],
      sea: ['うみの かぜだ！', 'なみの おと、するかな', 'きらきら してるね', 'おふね、いるかな？', 'ひろいなあ'],
      jinja: ['こんにちは、おじゃまします', 'しずかで いいね', '手を あわせよう', 'いい ことが ありそう', '木が 大きいね'],
      station: ['でんしゃ、くるかな？', 'ガタン ゴトン♪', 'つぎは どこへ いこう', 'まどから なにが 見える？', 'いって きます！'],
      shop: ['ちょっと のぞいて みたいな', 'わくわくするね', 'どんな おみせかな？', 'こんにちは！'],
      food: ['おいしそう！', 'ごはんに あうかな？', 'おなかが すいてきた', 'いただきます！'],
      machi: ['いい ながめ！', 'また ひとつ 見つけた！', 'ここ、すきだな', 'てくてく たのしいね', '西尾って ひろいね'],
    };
    const RICE_TALK_MS = 2600;
    let talk = null, talkEl = null, talkLast = [], talkTimer = 0;
    function riceTalk(card, all) {
      if (ED.id) return;   // 西尾だけ
      const list = (RICE_WORDS[card.theme] || RICE_WORDS.machi).filter(t => !talkLast.includes(t));
      const t = all ? 'ぜんぶ そろったね！' : list[Math.floor(Math.random() * list.length)];
      talkLast = [t, ...talkLast].slice(0, 3);
      clearTimeout(talkTimer); talkTimer = setTimeout(() => { if (talkEl) talkEl.hidden = true; }, RICE_TALK_MS + 50);   // せかいちず などで 描く 流れが 止まっても 残さない
      talk = { t, t0: performance.now() };
    }
    function drawTalk(P, kx, ky, r) {
      const view = document.getElementById('pxView'), b = P.riceBox;
      if (!talk || !view || !b || performance.now() - talk.t0 > RICE_TALK_MS) { talk = null; if (talkEl) talkEl.hidden = true; return; }
      if (!talkEl) { talkEl = document.createElement('div'); talkEl.id = 'gcTalk'; talkEl.setAttribute('role', 'status'); view.appendChild(talkEl); }
      if (talkEl.textContent !== talk.t) talkEl.textContent = talk.t;
      talkEl.hidden = false;
      const v = view.getBoundingClientRect(), half = talkEl.offsetWidth / 2 + 6, x = r.left - v.left + (b[0] + b[2]) / 2 / kx, y1 = r.top - v.top + b[3] / ky + 12, sh = document.getElementById('sheet'), s = sh && sh.getBoundingClientRect();
      const kakaru = s && s.left - v.left > 100 && y1 + talkEl.offsetHeight > s.top - v.top;   // 横向き：右下の 黒い 札の うらに かくれる 時は 左へ よける
      const x1 = Math.max(half, Math.min((kakaru ? s.left - v.left : v.width) - half, x));
      const t = document.querySelector('#toast.show'), q = t && t.getBoundingClientRect(), h = talkEl.offsetHeight, y0 = r.top - v.top + b[1] / ky - h - 14;
      const kasanaru = y => q && q.width && q.left - v.left < x1 + half && q.right - v.left > x1 - half && q.top - v.top < y + h + 4 && q.bottom - v.top > y - 4;
      if (!talk.ue && kasanaru(y1) && !kasanaru(y0) && y0 > 60) talk.ue = true;   // 下の 知らせと 重なって どちらも 読めない 時は お米の 頭の 上へ（出て いる 間は 行ったり 来たり しない）
      talkEl.classList.toggle('ue', !!talk.ue);
      talkEl.style.left = x1.toFixed(0) + 'px'; talkEl.style.top = (talk.ue ? y0 : y1).toFixed(0) + 'px';
      talkEl.style.setProperty('--saki', (x - x1).toFixed(0) + 'px');   // 先は いつも お米を さす
    }
    function popCards(P, list0) {
      try {
        getSound(list0.length);
        try { if (!calm && !muted() && navigator.vibrate) navigator.vibrate(30); } catch (e) { /* ふるえなくて よい */ }
        // GETは小さな知らせと入口の+枚数へ。画面の中央を覆わず、地図タップを奪わない。
        // iOSの振動bridgeと既存のカード表示間隔は #gcGet.on を見るため、非表示の合図は残す。
        if (!pop) { pop = document.createElement('div'); pop.id = 'gcGet'; pop.hidden = true; pop.setAttribute('aria-hidden', 'true'); document.body.appendChild(pop); }
        clearTimeout(popTimer);
        pop.className = '';
        void pop.offsetWidth; pop.classList.add('on');
        popTimer = setTimeout(() => { pop.classList.remove('on'); }, SHOW_MS + POP_OUT);
        const nowT = performance.now();
        const tab = document.querySelector('.tabs [data-tab="album"]') || document.querySelector('[data-tab="settings"]') || document.getElementById('cardsOpen');
        clearTimeout(landTimer); landN = (nowT - landAt < SHOW_MS + POP_OUT ? landN : 0) + list0.length; landAt = nowT;
        landTimer = setTimeout(() => { popLand(tab, landN); landN = 0; }, SHOW_MS + POP_OUT);
      } catch (e) { /* 出せなくても 取る ことは 止めない */ }
    }
    window.nishioGotouchiCards.pop = () => null;   // 地図上に遮る獲得カードは出さない
    // 見せて いる 間の 場所（カンバスの 点）を おぼえる（描く のは popCards の カード。ここ では 字・押す 所・窓を 足さない）
    function drawShows(P, T, kx, ky, r) {
      const now = performance.now();
      for (let i = shows.length - 1; i >= 0; i--) if (!showAt(now - shows[i].t0, calm)) shows.splice(i, 1);
      if (!shows.length || !pop) return;
      const q = pop.getBoundingClientRect();
      if (!q.width) return;
      for (const s of shows) { s.box = [(q.left - r.left) * kx, (q.top - r.top) * ky, (q.right - r.left) * kx, (q.bottom - r.top) * ky]; s.mode = 'card'; }
    }
    let spreadDone = false;
    let held = null;   // 1回で 取りきれず のこした カード { x, y, files }（お米が COLLECT_LEAVE マス はなれる まで）
    // まちの 版：1つの 場所で 1回に 1枚（上の stayLeft・stayNext・stayBlocks）。stay：いま 1枚 もらった 場所 → 山の 外に 出たか。お米が 山から はなれて、もどって 来たら 消す（stayTick）
    const stay = new Map();
    let byPlace = null;
    const placeList = k => {
      if (!byPlace) { byPlace = new Map(); for (const c of cards) { const k2 = placeKey(c); if (!byPlace.has(k2)) byPlace.set(k2, []); byPlace.get(k2).push(c); } }
      return byPlace.get(k) || [];
    };
    const isToday = f => !!(today && today.files.includes(f));
    const blocked = c => !!ED.id && stayBlocks(stay, c, isToday);
    const stayTick = roll => { for (const [k, out] of [...stay]) { const nx = stayNext(out, stayLeft(placeList(k), roll.x, roll.y, COLLECT_LEAVE)); if (nx === 'free') stay.delete(k); else if (nx !== out) stay.set(k, nx); } };
    window.nishioGotouchiCards.stay = () => [...stay.keys()];   // 確かめ用：いま 止めて いる 場所
    // まちの 版：窓（あそびかた・アルバム など role="dialog"）が 開いて いる 間は、ひとりでに 取らない・はじめての 1枚も わたさない（見て いない 間に ふえて いた）
    // 毎こま さがさない：0.25秒 おぼえて おく。押した・キーを 打った ときは すぐ 見直す（窓は 押して 開く ので、開いた つぎの こまで 分かる）
    let uiAt = -1e9, uiVal = false;
    const uiOpen = () => {
      const now = performance.now();
      if (now >= uiAt && now - uiAt < 250) return uiVal;
      uiAt = now;
      try { uiVal = !!document.querySelector('[role="dialog"]:not([hidden]):not(#a2hs)'); } catch (e) { uiVal = false; }
      return uiVal;
    };
    let autoAt = null;   // 前に カードを もらった 所（はじめは 始まりの 場所）。ここ から TOUCH_STEP マス 動く までは ひとりでに 取らない（movedSince）
    // まちの 版：ひとりでに 取る（足もと・さわった 印）のを 待たせるか：前に もらった 所から TOUCH_STEP マス 動く まで・窓が 開いて いる 間。タップ・行き先・はじめての 1枚 は 待たせない（collect）
    const autoHold = roll => !!ED.id && (!movedSince(autoAt, roll.x, roll.y, TOUCH_STEP) || uiOpen());
    // まちの 版：取った カードの 場所を 止める（タップ・さわる・行き先 の どれ でも）。collect の 中の「blocked(c)」が、山から はなれて もどる まで その 場所の カードを 取らない。
    // はじめての 1枚（gift：ゲームが わたす）は 数えない：その あと 自分で タップ した・ころがって さわった 1枚めが「何も 起きない」に ならない ように（さわって すぐ 手ごたえ）
    const stayMark = (hits, roll, gift) => { if (!ED.id) return; if (!gift) for (const [, c] of hits) stay.set(placeKey(c), false); autoAt = { x: roll.x, y: roll.y }; };
    let readyAt = 0;   // ページの 読みこみが 終わった 時刻（giftIdleDue）
    let noteAt = -1e9;
    // 止めて いる 場所の カードを タップ した 人へ：何も 起きない ままに しない（わけ と つぎに する こと を 小さく 知らせる。3秒に 1回 まで）
    const stayNote = c => {
      const now = performance.now();
      if (now - noteAt < 3000) return;
      // 「🏁 着いた」の 知らせが 出て いる 間は 上書き しない（着いた ごほうびの 文を 消さない）
      try { const te = document.getElementById('toast'); if (te && te.classList.contains('show') && /^🏁/.test(te.textContent || '')) return; } catch (e) { /* 見られなくても 知らせる */ }
      // セットが そろった 知らせ（nishio-go/city-sets.js の「✨ セット…」）も 同じ：出て いる 間は 上書き しない
      try { const te = document.getElementById('toast'); if (te && te.classList.contains('show') && /^✨ セット/.test(te.textContent || '')) return; } catch (e) { /* 見られなくても 知らせる */ }
      noteAt = now;
      const text = '🎴 ' + (c.dai || c.disp || 'ここ') + 'は 1回に 1枚';   // 文字を 削る（2026-12-21）
      try { const G = window.nishioGo, P = window.nishioPixel; if (G && typeof G.toast === 'function') G.toast(text); else if (P && typeof P.floatText === 'function') P.floatText(text); } catch (e) { /* 知らせられなくても 遊びは 止めない */ }
    };
    let gift0 = null;   // はじめての 1枚：カードが 読めた ときの お米の 場所
    let giftAt = 0;   // はじめての リッチカードを わたした 時刻。札が 出て いる 間（SHOW_MS）は、足もとの ふつうの カードを ひとりでに 取らない（リッチカードの 上に かぶさって いた）
    const giftQuiet = () => !!giftAt && performance.now() - giftAt < SHOW_MS;
    // GIFT_IDLE（上で 決めて いる）：まちの 版：さわらずに ながめて いる 人にも、5秒で わたす（前は 始まりの 場所の ふつうの カードを すぐ 取って いた）
    // まちの 版：ひとりでに 取る のは、前の 札が 消えて から 少し あけて（PACE_MS）。歩きだして 3秒で 8枚（札が 3回 つづけて）出て、遊ぶ 前に 画面が ふさがって いた（岡崎。2026-12-11 の 通し遊び）。
    //   タップで 取る・行き先の カード（take）は 待たせない。1回に 取る 枚数（COLLECT_MAX）は 変えない
    let walk = null;
    function resetWalk(roll) {
      walk = { x: roll.x, y: roll.y, at: performance.now(), distance: 0, ms: 0 };
    }
    function onWalk(P) {
      if (!ED.id || !gotSet.size) return;
      if (!walk) { resetWalk(P.roll); return; }
      if (P.roll.x === walk.x && P.roll.y === walk.y) return;
      if (uiOpen()) { walk = null; return; }
      if (!walkStep(walk, P.roll, performance.now())) return;
      const file = walkPick(cards, gotSet, today ? today.files : [], P.roll);
      resetWalk(P.roll);
      if (file) collect(P, file, 'walk');
    }
    let paceAt = 0;
    let pacedTouch = false;
    let paceHeld = false;   // 待ちの 間で 取らずに 返った（さわった 場所の 記録を もどす ため）
    const PACE_MS = SHOW_MS + 1500;
    const paceQuiet = () => !!ED.id && !!paceAt && performance.now() - paceAt < PACE_MS;
    function collect(P, take, gift) {   // take：行き先に 着いた とき に 取る カード（お米が 円の 中に 入って いなくても 取る）
      const roll = P.roll;
      if ((!take || pacedTouch) && paceQuiet()) { paceHeld = true; return; }   // pacedTouch：お米が さわって 取る（ひとりでに 取る のと 同じく 待つ）
      if ((!take || pacedTouch) && autoHold(roll)) { paceHeld = true; return; }
      const walking = gift === 'walk';
      const first = f => f === take || !!(today && today.files.includes(f));   // きょうの カード・行き先の カードは いつも 取れる
      if (held && Math.hypot(roll.x - held.x, roll.y - held.y) > COLLECT_LEAVE) held = null;   // はなれたら、のこした カードも また 取れる
      if (gift === true && gift0 && gift0.file) take = gift0.file;   // 歩き始めても、予告した1枚を渡す
      let hits = [];
      for (const c of cards) {
        if (gotSet.has(c.file) || !c.tile) continue;
        if (held && held.files.has(c.file) && !first(c.file)) continue;
        if (!first(c.file) && blocked(c)) continue;
        const dx = c.tile.x + c.dx - roll.x, dy = c.tile.y + c.dy - roll.y;
        let d2 = dx * dx + dy * dy;
        if (c.sp) d2 = Math.min(d2, (c.tile.x - roll.x) ** 2 + (c.tile.y - roll.y) ** 2);   // 広げた カードは、もとの 1点 でも 取れる
        if (gift && c.file !== take) continue;   // 出発と道中のごほうびは1枚だけ。足元のカードを混ぜない
        if (d2 <= COLLECT_R2 || c.file === take) hits.push([d2, c]);
      }
      if (ED.id) hits = onePerPlace(hits, first).keep;   // まちの 版：同じ 名所の カードは 1回に 1枚 だけ（実プレイ検証 #083「3枚 とも 安城駅」）。のこりは 取れなく しない：つぎの 回（札が 消えて 1.5秒 あと）に また 1枚 取れる
      if (!hits.length) return;
      const all = hits;
      hits = collectPick(all, COLLECT_MAX, first);
      if (hits.length < all.length) {   // のこした カード：お米が いちど はなれる まで 取らない（その場に いる だけで つぎつぎ 取れない）
        const keep = new Set(hits.map(h => h[1].file));
        held = { x: roll.x, y: roll.y, files: new Set([...(held ? held.files : []), ...all.filter(h => !keep.has(h[1].file)).map(h => h[1].file)]) };
      }
      if (!certReady) { certReady = true; cert = Math.max(cert, certOf(placeGotNow()).step); }
      const n0 = placeGotNow(), dayNow = jstDay(), ek0 = EKI.length ? ekiView(cards, [...gotSet]) : null;
      for (const [, c] of hits) { gotSet.add(c.file); when[c.file] = dayNow; }
      paceAt = performance.now();
      stayMark(hits, roll, gift);
      if (ED.id) resetWalk(roll);
      const stepUp = certCrossed(n0, placeGotNow());
      if (stepUp > cert) { cert = stepUp; setTimeout(() => certShow(stepUp), DONE_DELAY + 80); }
      if (EKI.length) { const ek1 = ekiView(cards, [...gotSet]); for (const id of ekiCrossed(ek0, ek1)) setTimeout(() => ekiShow(id), DONE_DELAY + 160); }   // 駅の 制覇（この 回で そろった 駅 だけ）   // きょうの おさんぽ おわり の 札（DONE_DELAY）と 重なる ときは、その 札が 閉じて から
      const at = performance.now();
      const nf = henshinOf(hits[0][1]);   // いちばん 上に 見せる カード（近い 1枚）の 区分に 変身
      form = henshinNext(nf, form); formAt = at; henshinSound();
      shatter = { c: hits[0][1], t0: at };   // 取った ドット絵が くだけて 消える   // 取る たびに かならず 変わる（店主 2026-12-08「変身はカードをゲットするたびに変わる」）
      for (const [, c] of hits.slice(0, SHOW_MAX)) { imgFor(c.file); shows.push({ c, t0: at }); }   // 近い 順に SHOW_MAX 枚 まで 見せる
      if (shows.length > SHOW_MAX) shows.splice(0, shows.length - SHOW_MAX);
      popCards(P, hits.slice(0, SHOW_MAX).map(h => h[1]));
      saveState();
      paintCount();
      // きょうの 3枚に 入って いた ときは、何枚めかを 知らせる（流れは 止めない 浮き文字 だけ）
      const tv = today && hits.some(([, c]) => today.files.includes(c.file)) ? todayNow() : null;
      riceTalk(hits[0][1], !!(tv && tv.done));
      const text = gift && premiumOf(hits[0][1]) ? '🎁 リッチカード GET！' : tv && tv.n ? (tv.done ? '🎉 きょうの ' + tv.n + '枚 そろった！' : '⭐ きょうの カード ' + tv.gotN + '/' + tv.n) : (gift ? (premiumOf(hits[0][1]) ? '🎁 リッチカード GET！' : '🎁 はじめての カード GET！') : placeGotNow() > n0 ? '📍 名所 ' + placeGotNow() + 'か所め！' : hits.length > 1 ? '🎴 +' + hits.length : '🎴 カード GET！');
      const leadCard = hits[0][1];
      const label = shortName(leadCard.dai || leadCard.disp || leadCard.name, 14);
      const earned = hits.length === 1 ? label + '　' + gotSet.size + '枚目' : label + ' ほか' + (hits.length - 1) + '枚';
      announceCard('🎴 GET！ ' + (walking ? '歩いたごほうび ' : '') + earned, leadCard);
      if (!onMaze() && typeof P.floatText === 'function') { try { P.floatText(walking ? '🎴 歩いたごほうび' : text); } catch (e) { /* noop */ } }
      try { if (ED.id && window.nsgCityCards) window.nsgCityCards.took(hits.map(h => h[1]), pop, { gift: !!gift, walking, note: earnedText }); } catch (e) { /* まちの 版の 足し（nishio-go/city-cards.js：取った 場所の 記録・はじめての 場所の しるし）。無くても・こけても 取る ことは 変わらない */ }
      if (tv && tv.n && window.nsgTrack) { try { window.nsgTrack('gotouchi_today', { n: tv.gotN, of: tv.n, done: tv.done ? 1 : 0 }); } catch (e) { /* noop */ } }
      if (tv && tv.done && today && !today.shown) { today.shown = true; saveState(); setTimeout(doneShow, DONE_DELAY); }   // きょうの おさんぽ おわり：その日 1回 だけ
      if (window.nsgTrack) { try { window.nsgTrack('gotouchi_get', { n: hits.length, total: gotSet.size, meisho: hits.filter(([, c]) => c.meisho).length, place: placeOfHits(hits.map(([, c]) => c)) }); } catch (e) { /* noop */ } }
    }
    // 実際に地図の大きなカードを取るタップだけは二重操作にしない。
    // 獲得通知は非表示の合図と非遮断の札だけなので、通知を閉じるためのタップ横取りはしない。
    let spotTap = null;
    if (ED.id) document.addEventListener('click', e => {
      const st = spotTap; spotTap = null;
      if (e.target !== base || (window.nishioPixel && window.nishioPixel.worldMode)) return;
      if (onMaze()) return;
      if (cardTapped(st, e.clientX, e.clientY, performance.now())) e.stopPropagation();
    }, true);
    document.addEventListener('pointercancel', () => { spotTap = null; tapAt = null; }, { capture: true, passive: true });
    // 窓が 開いて いるか（uiOpen）の おぼえ を、押した・キーを 打った ときに 捨てる
    if (ED.id) for (const t of ['pointerdown', 'click', 'keydown']) document.addEventListener(t, () => { uiAt = -1e9; }, { capture: true, passive: true });
    // 地図に さわった だけ でも わたす（運営者 2026-12-08「スタートすぐにカードがゲットできるように」）：
    // タップした 所が 壁 などで お米が 動かなくても、さわった 手ごたえ として 1枚 もらえる。見る だけ（passive）で、タップの 流れは 変えない
    let giftTouch = !!window.__nsgMapTouch;   // 部品が 来る 前に さわった 人（nishio-go.html の しるし）にも わたす
    document.addEventListener('pointerdown', e => {
      if (giftTouch || gotSet.size) return;
      if (e.isPrimary === false || (e.pointerType === 'mouse' && e.button !== 0)) return;
      const r = base.getBoundingClientRect(), t = e.target;
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;   // 地図の 外
      if (t && t.closest && t.closest('button,a,select,input,label,header,nav,[role="dialog"]')) return;   // ボタン・帯・札は 数えない
      giftTouch = true;
    }, { capture: true, passive: true });
    // タップで 取る：見えて いる カードの 上を 押したら、つぎの こまで その 1枚を 取る。見る だけ（passive）で、タップの 流れ（お米が 動く・傾きの 許可）は 変えない
    let tapBoxes = [], tapFile = '', tapAt = null;
    // いまの タップは カードを 取る タップ だったか（本体 pixel.js が 聞く）：カードの 上の タップで 縁の 矢印の「せかいちず」を 開かない（店主 2026-12-10「せかいちずに 切りかわる 所も 直して」）
    window.nsgCardTapped = (x, y) => cardTapped(tapAt, x, y, performance.now());
    const doneRect = () => { const dn = document.getElementById('gcDone'), dr = dn && !dn.hidden ? dn.getBoundingClientRect() : null; return dr && dr.width > 0 ? [dr.left, dr.top, dr.right, dr.bottom] : null; };
    // 「きょうの おさんぽ おわり」の 札の 四角の 中か（本体 pixel.js が 聞く）：札ごしの タップで 下の 名所・人の 窓を 開かない（お米は 歩く）
    window.nsgCardCover = (x, y) => !tapAllowed(true, false, doneRect(), x, y);
    document.addEventListener('pointerdown', e => {
      if (e.isPrimary === false || (e.pointerType === 'mouse' && e.button !== 0)) return;   // 2本め の 指・右クリック は 数えない
      spotTap = null; tapAt = null;   // 前の タップの しるしは のこさない
      const r = base.getBoundingClientRect(), t = e.target;
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;   // 地図の 外
      if (t && t.closest && t.closest('button,a,select,input,label,header,nav,[role="dialog"]')) return;   // ボタン・帯・札は 数えない
      if (!tapAllowed(t === base, !!(window.nishioPixel && window.nishioPixel.worldMode), doneRect(), e.clientX, e.clientY)) return;   // 地図 そのもの を 押した とき だけ
      // カードより前に描いたピースや穴を押したとき、裏のカードの「1回に1枚」を出さない。
      if (gotSet.size && onMaze() && r.width && r.height &&
          window.nsgMazePuzzle?.hit?.((e.clientX-r.left)*base.width/r.width, (e.clientY-r.top)*base.height/r.height, e.clientX, e.clientY)) return;   // まちの 版：もう 出て いる 札の 上の タップ では 取らない（札を とじる だけ）
      // まちの 版：取れる 印を 先に。重なった うすい 印（いま 1枚 もらった 場所）は、取れる 印が 無い とき だけ（わけを 知らせる）
      const f = tapPick(tapBoxes.filter(m => !m.dim), e.clientX, e.clientY) || tapPick(tapBoxes, e.clientX, e.clientY);
      if (f && !gotSet.has(f)) { tapFile = f; tapAt = { x: e.clientX, y: e.clientY, t: performance.now() }; }
      // 1枚も 無い 間は しるしを 付けない：その タップは はじめての 1枚（gift）に なり、大きな カードは 取らない（歩く のを 止めない）
      if (ED.id && gotSet.size && tapFile === f && f && tapBoxes.some(m => m.big && m.file === f && e.clientX >= m.box[0] && e.clientX <= m.box[2] && e.clientY >= m.box[1] && e.clientY <= m.box[3])) spotTap = tapAt;   // 大きな カードの 絵の 中を 押した
    }, { capture: true, passive: true });
    window.nishioGotouchiCards.tapBoxes = () => tapBoxes.map(m => ({ file: m.file, box: m.box.slice() }));
    // きょうの 3枚を 行き先に する（店主 2026-12-07「カード形式で ゲームに 配置する」）：まだの カードの 場所を 本体（game.js の todayGoal）へ 渡す。
    // 着いたら take で 取る（行き先の 着いた 範囲は カードを 取る 円より 広い ので、着いた のに 取れない ことが 無い ように）
    window.nishioGotouchiCards.todayTargets = () => {
      const P = window.nishioPixel;
      return P && typeof P.toLatLng === 'function' ? todayTargetsOf(cards, [...gotSet], today, jstDay(), (x, y) => P.toLatLng(x, y)) : [];
    };
    window.nishioGotouchiCards.todayDone = () => { const tv = todayNow(); return !!(tv && tv.n && tv.done); };   // きょうの 3枚が そろった（本体の todayGoal が 読む）
    window.nishioGotouchiCards.take = file => {
      const P = window.nishioPixel, c = (cards || []).find(x => x.file === file);
      if (!P || !P.roll || !c || !c.tile || gotSet.has(file)) return false;
      collect(P, file);
      return gotSet.has(file);
    };
    const goalFile = () => window.nishioGotouchiCards.goal || '';   // 本体（game.js の checkGuide）が 書く：いま 向かって いる きょうの カード
    function frame() {
      requestAnimationFrame(frame);
      try {
        const P = window.nishioPixel;
        if (!P || !P.tileToClient || !P.toTile || document.hidden) { walk = null; return; }
        if (onMaze()) {   // 取った カードの 大きな 札は めいろでも 出す（店主 2026-12-16）。きょうの おさんぽ おわり の 札は これまでどおり 出さない
          if (doneEl && !doneEl.hidden) doneHide();
        }
        const r = base.getBoundingClientRect();
        if (!r.width || !r.height) return;
        if (cv.width !== base.width || cv.height !== base.height) { cv.width = base.width; cv.height = base.height; }
        const roll = P.roll;
        if (spotBar && !spotBar.hidden && (P.worldMode || !roll || roll.x == null || roll.y == null)) spotBar.hidden = true;
        if (P.worldMode || !roll || roll.x == null || roll.y == null) { walk = null; ctx.clearRect(0, 0, cv.width, cv.height); placeMarks([]); tapBoxes = []; tapFile = ''; if (spot && !spot.hidden) spot.hidden = true; return; }   // せかいちずの 間は 大きな カードも かくし、タップでも 取らない
        ctx.clearRect(0, 0, cv.width, cv.height);
        const a = P.tileToClient(0, 0), b = P.tileToClient(1, 0);
        const T = Math.abs(b.x - a.x);
        if (!(T > 2)) { placeMarks([]); return; }
        const kx = cv.width / r.width, ky = cv.height / r.height;
        for (const c of cards) if (!c.tile && typeof c.lat === 'number' && typeof c.lng === 'number') c.tile = P.toTile(c.lat, c.lng);
        if (!spreadDone) { spreadDone = true; window.nsgCardsOn = true;   /* カードの 印が 出て いる 間、写真ドットの 層は 白い ふちの 写真を 出さない（置き場が ちがう 2つの 絵が 同時に 出て いた。店主 2026-12-10） */ const st = ED.id && window.NSG_EDITION && Array.isArray(window.NSG_EDITION.center) ? window.NSG_EDITION.center : NISHIO_START; spreadPiles(cards, P.toTile(st[0], st[1])); }   // 山を ほぐす（1回 だけ）
        if (ED.id) { if (!autoAt) autoAt = { x: roll.x, y: roll.y }; if (stay.size) stayTick(roll); if (!readyAt && document.readyState === 'complete') readyAt = performance.now(); }
        if (gotSet.size && !giftQuiet()) collect(P);   // 1枚も 無い 間は ひとりでに 取らない：始まりの 場所に ふつうの カードが あると 先に 取って しまい、はじめての リッチカードを もらえなかった（碧南・安城。動かず 10秒で 2枚）
        if (!gotSet.size) {   // はじめての 1枚：まだ 1枚も 無い 人が 動いたら、近い 1枚を わたす
          if (!gift0) {
            gift0 = prepareGift(roll);
          }
          else if (ED.id && uiOpen()) gift0.t = performance.now();   // 窓が 開いて いる 間は わたさない（閉じて から 数え直す）
          else if (giftTouch || Math.hypot(roll.x - gift0.x, roll.y - gift0.y) > GIFT_MOVE || (ED.id && giftIdleDue(performance.now(), gift0.t, readyAt, GIFT_IDLE, GIFT_READY_CAP))) { const f = giftPick(cards, roll.x, roll.y, today ? today.files : [], premiumOf); if (f) { collect(P, f, true); giftAt = performance.now(); tapFile = ''; /* 同じ タップで 印も 押して いた とき、同じ こまで 2回 取らない */ } else gift0 = null; }
        }
        ensureToday(roll);
        if (!departureChecked) {
          departureChecked = true;
          const center = ED.id ? window.NSG_EDITION.center : NISHIO_START;
          const origin = Array.isArray(center) && P.toTile(center[0], center[1]);
          if (okPos(origin) && Math.hypot(roll.x - origin.x, roll.y - origin.y) <= 5) {
            const file = gift0 ? gift0.file : departurePick(cards, origin, gotSet, today ? today.files : []);
            const card = file && cards.find(c => c.file === file);
            if (card) departure = { card, x: origin.x, y: origin.y };
          }
        }
        const todaySet = today && today.day === jstDay() ? new Set(today.files) : null;
        // カードの印：まだの カードだけ、近い順に。米の 白・わらの 金・田の 緑の リッチカード（絵と 名前）。近い ほど 大きく、重なった ら 近い ほう だけ。はばは 画面の 3割まで
        const near = [];
        for (const c of cards) {
          if (gotSet.has(c.file) || !c.tile) continue;   // まだ配置されていない カードは 地図に 印を 出さない
          const dx = c.tile.x + c.dx - roll.x, dy = c.tile.y + c.dy - roll.y, d2 = dx * dx + dy * dy;
          const star = !!todaySet && todaySet.has(c.file);   // きょうの 3枚は 遠くても 印を 出す（画面の 外なら 描かれない）
          if (star || d2 <= MARK_TILES * MARK_TILES) near.push([d2, c, star]);
        }
        near.sort((x, y) => x[0] - y[0]);
        // まちの 版：いま 1枚 もらった 場所の カードは あとまわし（ほかの 場所の カードを 先に 見せる）。出す ときは うすく
        if (ED.id && stay.size) { const bl = new Map(near.map(m => [m[1].file, blocked(m[1]) ? 1 : 0])); near.sort((x, y) => bl.get(x[1].file) - bl.get(y[1].file) || x[0] - y[0]); }
        ctx.imageSmoothingEnabled = false;
        try { if (ED.id && window.nsgCityCards) window.nsgCityCards.draw(ctx, P, r, kx, ky, T); } catch (e) { /* まちの 版：カードを 取った 所の 小さな しるし（nishio-go/city-cards.js。カードの 印 より 下に 描く）。無くても・こけても、この こまの 残り（カードの 印・取る こと）は つづく */ }
        // きょうの 3枚は 枚数の 上限に 数えず、ほかの 印の 上に、少し 大きく 金の ふちで 描く
        const marks = near.filter(m => !m[2]).slice(0, MARK_MAX).concat(near.filter(m => m[2]));
        // リッチカードは 大きく 描くので、同じ なかま（きょうの 3枚 か どうか）の 中で あとに 描いて 上に 出す
        const rank = m => (m[2] ? 2 : 0) + (premiumOf(m[1]) ? 1 : 0);
        marks.sort((x, y) => rank(x) - rank(y));
        let touchHit = '';
        const tb = [];   // この こまで 画面に 出した 印の 四角（タップで 取る 用）
        const riceAt = P.tileToClient(roll.x, roll.y);
        roadKeep = (onMaze() ? (P.maze?.routeClientPoints?.() || []) : [])
          .filter(q => Number.isFinite(q.x) && Number.isFinite(q.y) && q.x >= r.left && q.x <= r.right && q.y >= r.top && q.y <= r.bottom)
          .map(q => [q.x - r.left - 14, q.y - r.top - 14, q.x - r.left + 14, q.y - r.top + 14]);
        // 縦の 町は 道が 上へ 長く 見えて、5〜12マス 先の 道が カードに かくれて いた（12/31）。そこも あける
        if (tateMachi && roadKeep.length) for (const c of (P.maze?.routePath?.() || []).slice(5, 13)) {
          const q = P.tileToClient(c[0] * 3 + 1, c[1] * 3 + 1);
          if (q && Number.isFinite(q.x) && Number.isFinite(q.y)) roadKeep.push([q.x - r.left - 10, q.y - r.top - 10, q.x - r.left + 10, q.y - r.top + 10]);
        }
        const queued = [];
        for (const [, c, star] of marks) {
          const im = imgFor(c.file);
          if (!im.complete || !im.naturalWidth) continue;
          const q = P.tileToClient(c.tile.x + c.dx - 0.5, c.tile.y + c.dy - 0.5);
          const goal = star && c.file === goalFile();   // いま 向かって いる きょうの カードは さらに 大きく
          const dim = blocked(c);   // まちの 版：いま 1枚 もらった 場所の カード（うすく 出す・お米が かさなっても 取らない・タップ には わけを 知らせる）
          if (!dim && !touchHit && touching(markBox(c.tile.x + c.dx, c.tile.y + c.dy, goal ? 2.6 : star ? 1.9 : 1.5), roll.x, roll.y)) touchHit = c.file;   // 印に お米が かさなった（取る 範囲は 見た目の 大きさでは 変えない）
          const dx = c.tile.x + c.dx - roll.x, dy = c.tile.y + c.dy - roll.y;
          if (spot && !spot.hidden && c.file === spotFile) continue;   // 大きく 出て いる カードと 同じ 1枚は 2枚め を 置かない
          if (performance.now() - (goneAt.get(c.file) || -1e9) < 900) continue;   // 消えた ばかりの カードは 少し 待つ（出たり 消えたり しない）
          queued.push({ d2: dx * dx + dy * dy, file: c.file, cx: q.x - r.left, cy: q.y - r.top, star, goal, dim, c });
        }
        const sr0 = spot && !spot.hidden ? spot.getBoundingClientRect() : null;   // 大きく 出て いる カード（前の こま）にも 重ねない
        const avoid = sr0 && sr0.width > 0 ? [[sr0.left - r.left, sr0.top - r.top, sr0.right - r.left, sr0.bottom - r.top]] : [];
        const plainMarks = !!(window.nsgStyle && window.nsgStyle.simple);   // A/B style simple：小さな 同じ 大きさ の 印・名前 なし（docs/city-style.md）
        const drawn = richMarkPlan(queued, { w: r.width, h: r.height, riceX: riceAt.x - r.left, riceY: riceAt.y - r.top, prev: lastMarks, walk: walkNow(roll), deteru: spot && !spot.hidden ? (c => c ? String(c.dai || c.disp || c.name || '') : '')(cards.find(c => c.file === spotFile)) : '', flag: flagBox(P, r), ue: nazoBox(r), mise: (window.nsgKeshiki && window.nsgKeshiki.mise) || [], fuda: (window.nsgMazePuzzle?.boxes?.() || []).map(m => [m[0] / kx, m[1] / ky, m[2] / kx, m[3] / ky]).concat(tapBox(r)), avoid, road: roadKeep, plain: plainMarks, gum: true });
        for (const f of lastMarks.keys()) if (!drawn.some(p => p.file === f)) goneAt.set(f, performance.now());
        lastMarks = new Map(drawn.map(p => [p.file, p.slide]));
        const placed = [];
        for (const p of drawn.slice().sort((a, b) => b.d2 - a.d2)) {   // 遠い 順に 置く（近い ほど 手前）
          const { x0, y0, w, h, dim } = p;
          tb.push({ file: p.c.file, box: [r.left + x0, r.top + y0, r.left + x0 + w, r.top + y0 + h] });
          if (dim) tb[tb.length - 1].dim = true;   // うすく 出した 印（今は もらえない）は、タップで えらぶ 順を あとに する
          placed.push(p);   // ガムの カード：どちらの 組も 名前を 出す（運営者の声「文字は読み取れる大きさで入れる」）
        }
        placeMarks(placed);
        window.nsgMazePuzzle?.overCards(ctx);
        drawRiceTop(P);
        drawShatter(P, T, kx, ky, r);
        drawHenshin(P);
        drawSpot(P, T, kx, ky, r);
        drawShows(P, T, kx, ky, r);
        drawTalk(P, kx, ky, r);
        drawSpotBar(P, r);
        if (spot && !spot.hidden && spotFile && !gotSet.has(spotFile)) { const sr = spot.getBoundingClientRect(); if (sr.width > 0) tb.unshift({ file: spotFile, big: true, box: [sr.left, sr.top, sr.right, sr.bottom] }); }   // 大きな カードを 先に（下に 描いた 印 より、見えて いる カードを 取る）
        tapBoxes = tb;
        placeNote();
        if (tapFile && ED.id) { const tc = cards.find(c => c.file === tapFile); if (tc && blocked(tc)) { tapFile = ''; stayNote(tc); } }   // まちの 版：いま 1枚 もらった 場所の カードは タップ でも 取らない
        if (tapFile) { const f = tapFile; tapFile = ''; if (!gotSet.has(f)) collect(P, f); }   // タップした カードを 取る
        // さわったら すぐ 取る：大きく 出て いる カード、または 小さな 印に お米が かさなった とき
        const touchFile = spotBox && spot && !spot.hidden && spotFile && !gotSet.has(spotFile) && touching(spotBox, roll.x, roll.y) ? spotFile : touchHit;
        pacedTouch = true;   // 下の 1行で 取る カードは お米が さわった もの
        const touchAt0 = touchAt; paceHeld = false;
        if (touchFile && gotSet.size && !giftQuiet() && (!touchAt || Math.hypot(roll.x - touchAt.x, roll.y - touchAt.y) >= TOUCH_STEP)) { touchAt = { x: roll.x, y: roll.y }; collect(P, touchFile); }   // gotSet.size：1枚も 無い 間は、始まりの 場所で 印に かさなって いる だけ では 取らない（はじめての 1枚は リッチカード）
        pacedTouch = false;
        onWalk(P);
        if (paceHeld) touchAt = touchAt0;   // 待ちで 取れなかった ときは、さわった 場所を 記録しない（待ちが 明けたら 動かなくても 取れる）
      } catch (e) { ctx.globalAlpha = 1; /* 重ね描きで失敗しても ゲームは止めない */ }
    }
    requestAnimationFrame(frame);
  }

  /* ===== アルバム（せっていの 🃏 ご当地カード から開く。任意に開く画面） ===== */
  const css = document.createElement('style');
  css.textContent = `#gcDone{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 60px);transform:translateX(-50%);z-index:1500;width:min(92vw,400px);box-sizing:border-box;background:#f4f1e4;color:#1d2a1d;border:3px solid #0d2b5c;border-radius:16px;box-shadow:0 0 0 2px #f5c81e,0 8px 22px rgba(0,0,0,.35);padding:10px 12px 12px;font-family:inherit}
#gcDone{pointer-events:none}#gcDone .gn-btns>*{pointer-events:auto}
#gcDone.gn-low{top:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 76px)}
#gcDone[hidden]{display:none}
#gcDone b{display:block;font-size:1.05rem;line-height:1.3;text-align:center}
#gcDone .gn-sub{font-size:.82rem;color:#5a5340;text-align:center;margin-top:2px}
#gcDone .gn-row{display:flex;gap:8px;justify-content:center;margin:8px 0}
#gcDone .gn-c{flex:1 1 0;min-width:0;max-width:96px;text-align:center;font-size:.68rem;line-height:1.2}
#gcDone .gn-c img{display:block;width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:8px;border:2px solid #c99a06;background:#ddd5ba;image-rendering:pixelated}
#gcDone .gn-c span{display:block;margin-top:3px;overflow:hidden;max-height:2.4em;word-break:break-all}
#gcDone .gn-btns{display:flex;gap:8px}
#gcDone .gn-btns>*{flex:1 1 0;min-width:0;min-height:44px;display:flex;align-items:center;justify-content:center;border-radius:999px;font:inherit;font-weight:700;font-size:.9rem;text-decoration:none;box-sizing:border-box;cursor:pointer;white-space:nowrap}
#gcDone .gn-line{background:#06c755;color:#fff;border:2px solid #049a41}
#gcDone .gn-close{background:#fff;color:#0d2b5c;border:2px solid #0d2b5c}
@media (max-height:600px){#gcDone{padding:6px 10px 8px}#gcDone b{font-size:.95rem}#gcDone .gn-sub{display:none}#gcDone .gn-row{margin:4px 0 6px;gap:6px}#gcDone .gn-c{flex:0 0 44px;max-width:44px}#gcDone .gn-c span{display:none}}
@media (max-height:440px){#gcDone{top:calc(env(safe-area-inset-top,0px) + 56px);padding:5px 8px;width:min(97vw,640px);display:flex;align-items:center;gap:8px}#gcDone .gn-head{order:2;flex:1 1 auto;min-width:0}#gcDone b{font-size:.84rem;white-space:nowrap}#gcDone .gn-sub{display:none}#gcDone .gn-row{order:1;margin:0;gap:4px;flex:0 0 auto}#gcDone .gn-c{flex:0 0 36px;max-width:36px}#gcDone .gn-c span{display:none}#gcDone .gn-btns{order:3;flex:0 0 auto;gap:6px}#gcDone .gn-btns>*{flex:0 0 auto;min-height:40px;padding:0 12px;font-size:.8rem}}
#gcTalk[hidden]{display:none}#gcTalk{position:absolute;z-index:4;transform:translateX(-50%);width:max-content;max-width:80%;box-sizing:border-box;padding:7px 13px;background:#fffdf4;color:#3a2c1e;border:3px solid #3a2c1e;border-radius:14px;font:bold 16px/1.35 system-ui,sans-serif;pointer-events:none;text-align:center}#gcTalk::before{content:"";position:absolute;left:calc(50% + var(--saki,0px));top:-9px;width:12px;height:12px;margin-left:-6px;background:#fffdf4;border:3px solid #3a2c1e;border-right:0;border-bottom:0;box-sizing:border-box;transform:rotate(45deg)}#gcTalk.ue::before{top:auto;bottom:-9px;transform:rotate(225deg)}
#gcEarned[hidden]{display:none}#gcEarned .gc-earned-art[hidden]{display:none}#gcEarned .gc-earned-art{flex:none;width:38px;height:38px;object-fit:contain;image-rendering:pixelated;border:1px solid #ffe282;border-radius:4px}#gcEarned{display:flex;align-items:center;gap:6px;position:absolute;z-index:4;top:112px;left:50%;transform:translateX(-50%);padding:4px 10px;width:max-content;max-width:85%;box-sizing:border-box;background:#142e46;color:#ffe282;border:1px solid #ffe282;border-radius:16px;font:bold 13px/1.3 system-ui,sans-serif;pointer-events:none;white-space:normal;overflow-wrap:anywhere;text-align:center}
@media(min-width:500px) and (max-height:480px){#gcEarned{left:8px;right:auto;top:62px;transform:none;max-width:min(180px,28vw);font-size:12px}}
#gcDex{position:fixed;inset:0;z-index:2000;background:rgba(8,16,40,.55);display:flex;align-items:flex-end;justify-content:center}
#gcDex .gd-go{display:flex;gap:8px;justify-content:center;padding:6px 12px 0}#gcDex .gd-go .gd-goto{flex:1;min-height:40px;font-size:13px}
#gcDex[hidden]{display:none}
/* アルバムを 開いて いる 間の 知らせは、アルバムに かぶらない いちばん 上へ（「地図を タップして 遊べるよ」が アルバムの 上に 重なって いた。実プレイ検証 #027） */
body:has(#gcDex:not([hidden])) .toast{top:calc(env(safe-area-inset-top,0px) + 6px);bottom:auto;left:50%;max-width:calc(100% - 24px)}
#gcDex .gd{background:#f4f1e6;width:min(100%,560px);max-height:88vh;max-height:min(88dvh,calc(100dvh - env(safe-area-inset-top,0px) - 8px));padding-bottom:env(safe-area-inset-bottom,0px);box-sizing:border-box;border-radius:18px 18px 0 0;display:flex;flex-direction:column;box-shadow:0 -6px 24px rgba(0,0,0,.25)}
#gcDex header{padding:14px 16px 8px;border-bottom:1px solid #ddd5ba}
#gcDex h3{margin:0 0 4px;font-size:1.1rem}
#gcDex .gd-cnt{font-size:.85rem;color:#6a6250}
#gcDex .gd-grid{overflow:auto;padding:10px 12px 18px;display:grid;grid-template-columns:minmax(0,1fr);gap:12px}@media (min-width:360px){#gcDex .gd-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
#gcDex .gd-cell{border:none;background:none;padding:0;font:inherit;cursor:pointer;text-align:left}
#gcDex .gd-ekino{aspect-ratio:1/1.4;display:grid;place-items:center;font-size:2rem;border-radius:8px;background:#e8e4d6;opacity:.6}
#gcDex .gd-ekibar{display:block;height:5px;margin-top:3px;border-radius:3px;background:#d8d2bf;overflow:hidden}
#gcDex .gd-ekibar b{display:block;height:100%;background:#2f7d4f}
#gcDex .gd-eki.done .gd-ekibar b{background:#d4af37}
#gcDex .gd-ekiback{grid-column:1/-1;text-align:left}
#gcDex .gd-cell .gc-ver,#gcDex .gd-cell .gc-furi{display:none}
#gcDex .gd-cell .gc-name{left:6%;right:6%;top:3%;font-size:.62rem;line-height:1.15;word-break:break-all}
#gcDex .gd-cell .gc-code{left:7%;right:auto;top:auto;bottom:4%;font-size:.58rem}
#gcDex .gd-cell .gc-num{right:7%;bottom:4%}
#gcDex .gd-cell .gc-mark{width:20px;height:20px;font-size:.62rem;bottom:20%}
#gcDex .gd-stamps:not([hidden]){display:grid;grid-template-columns:minmax(115px,1.85fr) repeat(3,minmax(0,1fr));align-items:center;gap:5px;margin-top:6px}
#gcDex .gd-stamp-title{color:#183654;line-height:1.35;font-size:12px}
#gcDex .gd-stamp-title.done{color:#934314}
#gcDex .gd-stamp-title small{display:block;font-size:12px;color:#625942}
#gcDex .gd-stamps .gd-ink,#gcDex .gd-blank{box-sizing:border-box;display:grid;place-items:center;min-width:0;min-height:44px;border-radius:10px;background:#faf7eb;border:1px dashed #988c72;color:#746a54;font:bold 13px/1.2 system-ui}
#gcDex .gd-stamps .gd-ink{padding:2px 3px;color:#9c351e;background:#fff7e8;border:3px double currentColor;cursor:pointer;font-size:11px}
#gcDex .gd-ink span{max-width:100%;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}
#gcDex .gd-ink:focus-visible{outline:3px solid #135c82}
#gcDex .gd-stamp-title.done ~ .gd-ink{background:#ffe291;color:#77350a}
#gcDex .gd-bar{height:8px;border-radius:999px;background:#ddd5ba;overflow:hidden;margin-top:6px}
#gcDex .gd-bar i{display:block;height:100%;background:#f5c81e;border-right:2px solid #0d2b5c;box-sizing:border-box}
#gcDex .gd-tabs{display:flex;gap:8px;margin-top:10px}
#gcDex .gd-tabs .gd-btn{flex:1 1 0;min-width:0;min-height:44px;padding:6px 4px;font-size:.9375rem;white-space:nowrap}
#gcDex .gd-tabs .gd-btn[hidden]{display:none}
@media (max-width:520px){#gcDex .gd-tabs{flex-wrap:wrap}#gcDex .gd-tabs .gd-btn{flex:1 1 30%}}
@media (max-width:360px){#gcDex .gd-tabs{gap:5px}#gcDex .gd-tabs .gd-btn{padding:6px 2px;font-size:.9375rem;letter-spacing:-.02em}}
#gcDex header,#gcDex footer,#gcDex .gd-themes{flex:none}
#gcDex .gd-grid,#gcDex .gd-detail{flex:1 1 auto;min-height:0}
#gcDex .gd:has(#prOfficial[open]){overflow-y:auto}#gcDex .gd:has(#prOfficial[open]) .gd-grid,#gcDex .gd:has(#prOfficial[open]) .gd-detail{min-height:160px}
@media (max-width:520px) and (min-height:441px){#gcDex .gd{overflow-y:auto}#gcDex .gd-grid,#gcDex .gd:has(#prOfficial[open]) .gd-grid{min-height:220px}}
/* 縦の スマホ：「とじる」の 列と「きろく・こえ・せってい」の 列は いつも 窓の 下に 見せる（2026-12-28 に 遊んで 見つけた：中身が ふえて「とじる」が 画面の 下に はみ出し、押せなかった） */
@media (max-width:520px) and (min-height:441px){#gcDex .gd>footer,#gcDex .gd>.gd-go{position:sticky;z-index:3;background:#f4f1e6}#gcDex .gd>footer{bottom:0;z-index:4}#gcDex .gd>.gd-go{bottom:62px}}
@media (max-width:359px) and (min-height:441px){#gcDex .gd>.gd-go{bottom:53px}}
#gcDex .gd-themes{display:flex;gap:6px;overflow-x:auto;padding:8px 12px 4px;-webkit-overflow-scrolling:touch}
#gcDex .gd-themes[hidden]{display:none}
#gcDex .gd-themes .gd-btn{flex:none;padding:5px 10px;font-size:.78rem;min-height:36px;border-width:1px;white-space:nowrap}
#gcDex .gd-empty{grid-column:1/-1;text-align:center;color:#6a6250;font-size:.9rem;line-height:1.8;padding:28px 8px}
#gcDex .gd-note{grid-column:1/-1;font-size:.78rem;line-height:1.5;color:#5a5340;padding:0 2px}
#gcDex .gd-nocard{cursor:default}
#gcDex .gd-grp{position:relative}
#gcDex .gd-grp .gc-card{box-shadow:3px 3px 0 #c9bf9c,6px 6px 0 #ddd5ba}
#gcDex .gd-x{position:absolute;right:0;top:0;z-index:2;min-width:30px;box-sizing:border-box;padding:3px 7px;border-radius:999px;background:#c8321e;color:#fff;font-weight:800;font-size:.8rem;line-height:1.2;text-align:center;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.4)}
#gcDex.gd-city .gd-tabs{flex-wrap:wrap}#gcDex.gd-city .gd-tabs .gd-btn{flex:1 1 auto}
#gcDex .gd-more{grid-column:1/-1;justify-self:center;margin-top:4px;min-height:44px}
#gcDex .gd-today{flex:none;padding:8px 12px;background:#fff6cf;border-bottom:1px solid #e6d58a}
#gcDex .gd-today[hidden]{display:none}
#gcDex .gd-today b{display:block;font-size:.85rem;color:#0d2b5c;margin-bottom:6px}
#gcDex .gd-today .gd-trow{display:flex;gap:6px}
#gcDex .gd-today button.gd-tcard{flex:1 1 0;min-width:0;min-height:48px;border-radius:12px;border-color:#c79a00;padding:6px 8px;font-size:.84rem;line-height:1.3;text-align:left;overflow-wrap:anywhere;word-break:auto-phrase}
#gcDex .gd-today button.gd-tcard.on{background:#f5c81e;color:#0d2b5c}
#gcDex .gd-tcard small{display:block;font-size:.72rem;color:#6a6250}
#gcDex .gd-cell .gc-no{font-size:.68rem;color:#6a6250;margin-top:3px;text-align:center}
#gcDex .gd-detail{overflow:auto;padding:10px 16px 18px;display:flex;flex-direction:column;align-items:center;gap:10px}
#gcDex .gd-talk{display:flex;align-items:center;gap:6px 10px;flex-wrap:wrap;width:100%;max-width:390px;padding:9px 12px;border:1px solid #dcc690;border-left:5px solid #e6af23;border-radius:10px;color:#142e4e;background:#fffbec;box-sizing:border-box}
#gcDex .gd-talk div{flex:1 1 150px}
#gcDex .gd-talk b{font-size:12px;color:#74501b}
#gcDex .gd-talk p{font-size:15px;line-height:1.45;margin:2px 0 0}
#gcDex .gd-talk button.gd-ask{min-height:44px;padding:6px 10px;color:#fff;background:#173b54;border-color:#173b54}
#gcDex .gd-talk span{flex:1 0 100%;min-width:0;overflow-wrap:anywhere;white-space:pre-line;user-select:text;-webkit-user-select:text;-webkit-touch-callout:default}
@media(max-height:550px){#gcDex .gd-detail .gd-actions{position:static}}
#gcDex .gd-detail[hidden]{display:none}
#gcDex .gd-credit{flex:1 0 100%;margin:0;font-size:.68rem;line-height:1.5;color:#5a5340;text-align:center;overflow-wrap:anywhere;max-width:100%}
#gcDex .gd-credit a{color:#1d5fb8}
#gcDex .gd-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;position:sticky;bottom:-18px;width:100%;padding:8px 0 18px;margin-bottom:-18px;background:#f4f1e6}
#gcDex .gd-read{flex:0 1 300px;width:100%;max-width:300px;background:#fffdf4;border:1px solid #ddd5ba;border-radius:10px;padding:10px 12px;font-size:15px;line-height:1.75;color:#33302a;text-align:left}
#gcDex .gd-read .gd-read-name{font-weight:700;margin-bottom:2px}
#gcDex .gd-read p{margin:2px 0}
#gcDex button.gd-btn{border:2px solid #0d2b5c;background:#fff;color:#0d2b5c;border-radius:999px;padding:6px 14px;font:inherit;font-size:.85rem;cursor:pointer;min-height:40px}
#gcDex button.gd-btn.on{background:#0d2b5c;color:#fff}
#gcDex footer{padding:8px 16px 14px;border-top:1px solid #ddd5ba;display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:.8rem;color:#6a6250}
.gc-card{position:relative;width:100%;aspect-ratio:5/7;border-radius:10px;background:#f7f1df;color:#243024;overflow:hidden;box-shadow:0 2px 8px rgba(36,48,28,.22);font-family:inherit}
.gc-card .gc-furi{position:absolute;left:10px;top:6px;font-size:.58rem;letter-spacing:.14em;color:#6a5428}
.gc-card .gc-name{position:absolute;left:9px;top:19px;font-size:1.02rem;font-weight:700;color:#1e3a24;line-height:1.1}
.gc-card .gc-code{position:absolute;right:10px;top:8px;font-size:.72rem;font-weight:700;color:#2f5e32}
.gc-card .gc-photo{position:absolute;left:7%;right:7%;top:19%;aspect-ratio:1;border:2px solid #c4a15a;background:#e7f0dc;overflow:hidden}
.gc-card .gc-photo img{width:100%;height:100%;object-fit:cover;image-rendering:pixelated;display:block}
.gc-card .gc-mark{position:absolute;right:9%;bottom:23%;width:24px;height:24px;border-radius:50%;background:#cf3b27;color:#fff;font-size:.8rem;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #fff}
.gc-card .gc-ver{position:absolute;left:10px;bottom:7px;font-size:.58rem;color:#6a5428}
.gc-card .gc-num{position:absolute;right:10px;bottom:7px;font-size:.58rem;color:#6a5428}
.gc-card.gc-back{padding:12px 12px 10px;box-sizing:border-box;display:flex;flex-direction:column}
.gc-card .gc-dtitle{font-size:1rem;font-weight:700;letter-spacing:.08em;text-align:right}
.gc-card .gc-rows{margin-top:8px;font-size:.72rem;line-height:1.5}
.gc-card .gc-rows .k{color:#2f5e32;margin-right:.5em;white-space:nowrap}
.gc-card .gc-low{display:flex;gap:8px;margin-top:auto;align-items:flex-end}
.gc-card .gc-qr{width:64px;height:64px;background:#fff;padding:4px;box-sizing:border-box;flex:none}
.gc-card .gc-qr img{width:100%;height:100%;display:block}
.gc-card .gc-boxes{flex:1;display:flex;flex-direction:column;gap:6px}
.gc-card .gc-box{background:#fff;color:#22304a;border-radius:4px;padding:5px 7px;font-size:.64rem;line-height:1.45}
.gc-card .gc-box b{display:block;font-size:.62rem;color:#2f5e32;margin-bottom:2px}
.gc-card.gc-locked{background:#efe6d2}
.gc-card.gc-locked .gc-photo{background:#e7f0dc;border-color:#c4a15a}
.gc-card.gc-locked .gc-photo .q{height:100%;display:flex;align-items:center;justify-content:center;font-size:2rem;color:#6a5428}
.gc-card.gc-locked .gc-name{color:#6a5428}
/* もっと カードっぽく（店主 2026-12-05）：白い ふち・金の 内わく・つや・アルバムの ポケット・裏がえす 動き。絵と 字の 中身は 変えない。色は 米の 白・稲わらの 金・田んぼの 緑 */
.gc-card{border:3px solid #e7f0dc;box-sizing:border-box;border-radius:12px;background:linear-gradient(180deg,#f7f1df 0%,#f4f7ef 58%,#e7f0dc 100%);box-shadow:0 0 0 1px #c4a15a,0 3px 9px rgba(36,48,28,.22)}
.gc-card::before{content:"";position:absolute;inset:3px;border:1px solid rgba(196,161,90,.75);border-radius:7px;pointer-events:none}
.gc-card:not(.gc-locked):not(.gc-back)::after{content:"";position:absolute;inset:0;background:linear-gradient(118deg,rgba(255,255,255,0) 38%,rgba(255,255,255,.2) 47%,rgba(255,255,255,0) 56%);pointer-events:none}
.gc-card .gc-photo{border:2px solid #c4a15a;box-shadow:0 0 0 1px #e7f0dc,0 2px 4px rgba(36,48,28,.18)}
.gc-card .gc-name{text-shadow:none}
.gc-card .gc-mark{box-shadow:0 0 0 2px #f7f1df,0 2px 3px rgba(36,48,28,.25)}
.gc-card.gc-locked{background:repeating-linear-gradient(45deg,#f4f7ef 0 7px,#e7f0dc 7px 14px);border-color:#c4a15a;box-shadow:0 0 0 1px #c4a15a,0 2px 6px rgba(36,48,28,.18)}
.gc-card.gc-locked::before{border-color:rgba(196,161,90,.45)}
.gc-card.gc-locked .gc-photo{background:rgba(231,240,220,.9);border-color:#c4a15a;box-shadow:none;border-radius:50%;left:22%;right:22%;top:30%}
#gcDex .gd-grid{gap:8px;align-content:start}
#gcDex .gd-cell{background:#e7e0c9;border-radius:12px;padding:6px 6px 5px;box-shadow:inset 0 1px 3px rgba(0,0,0,.22),0 1px 0 #fff}
#gcDex .gd-cell:active .gc-card{transform:scale(.97)}
#gcDex .gd-cell .gc-name{left:9%;right:8%;top:6%}
#gcDex .gd-cell .gc-photo{left:9%;right:9%;top:24.5%}
#gcDex .gd-cell .gc-code{left:10%;bottom:5.5%}
#gcDex .gd-cell .gc-num{right:10%;bottom:5.5%}
#gcDex .gd-cell .gc-mark{right:11%;bottom:17%}
#gcDex .gd-cell .gc-locked .gc-photo{left:22%;right:22%;top:30%}
#gcDex .gd-cell .gc-card{transition:transform .12s}
#gcDex .gd-face{width:min(300px,86vw);border:none;background:none;padding:0;font:inherit;color:inherit;text-align:left;cursor:pointer;perspective:900px;flex:none}
#gcDex .gd-face .gc-card{animation:gcTurn .28s ease-out;box-shadow:0 0 0 1px #c4a15a,0 10px 24px rgba(36,48,28,.22)}
#gcDex .gd-face[disabled]{cursor:default}
@keyframes gcTurn{from{transform:rotateY(80deg)}to{transform:rotateY(0)}}
.gc-card.gc-kira{box-shadow:0 0 0 2px #c4a15a,0 3px 9px rgba(36,48,28,.22)}
#gcSpotBar{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}#gcSpotBar[hidden]{display:none}
#gcSpotBar .gs-name{position:absolute;left:0;top:0;box-sizing:border-box;width:max-content;min-width:6em;overflow-wrap:anywhere;background:#f7f1df;color:#1e3a24;font-weight:800;font-size:.95rem;line-height:1.2;padding:7px 12px;border-radius:18px;border:2px solid #c4a15a;box-shadow:0 2px 6px rgba(36,48,28,.22)}#gcSpotBar .gs-name:empty{display:none}
#gcSpotBar .gs-x{position:absolute;left:0;top:0;pointer-events:auto;width:44px;height:44px;padding:0;border-radius:50%;border:2px solid #2f5e32;background:#f7f1df;color:#1e3a24;font:inherit;font-weight:800;font-size:1.1rem;line-height:1;cursor:pointer;box-shadow:0 2px 6px rgba(36,48,28,.22)}
#gcMarks{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;pointer-events:none;isolation:isolate}
.gc-mm{position:absolute;left:0;top:0;width:200px;height:284px;transform-origin:0 0;pointer-events:none;filter:drop-shadow(0 4px 6px rgba(20,32,20,.35))}.gc-mm[hidden]{display:none}.gc-mm.gc-mm-dim{opacity:.4}.gc-mm.gc-mm-plain .gr-top,.gc-mm.gc-mm-plain .gr-title,.gc-mm.gc-mm-plain .gr-bottom{visibility:hidden}
.gc-mm .gr-card{--gr:#183758;position:relative;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto auto;gap:4px;box-sizing:border-box;width:200px;height:284px;aspect-ratio:auto;padding:10px;overflow:hidden;border:1px solid #152536;border-radius:12px;color:#fff;text-align:left;background:linear-gradient(145deg,#ffffff14,transparent 45%,#0003),var(--gr);box-shadow:inset 0 0 0 3px var(--gr),inset 0 0 0 4px #e4be6e}
.gc-mm .gr-card::before,.gc-mm .gr-card::after{display:none}
.gc-mm.gc-mm-star .gr-card{box-shadow:inset 0 0 0 3px var(--gr),inset 0 0 0 4px #e4be6e,0 0 0 5px #e4be6e}
.gc-mm .gr-gamagori{--gr:#005965}.gc-mm .gr-takahama{--gr:#783122}.gc-mm .gr-kota{--gr:#803810}.gc-mm .gr-anjo{--gr:#1e473e}.gc-mm .gr-hekinan{--gr:#0b3557}.gc-mm .gr-okazaki{--gr:#563a82}
.gc-mm .gr-top,.gc-mm .gr-bottom{display:flex;justify-content:space-between;align-items:center;gap:4px;font-weight:700;white-space:nowrap;overflow:hidden}
.gc-mm .gr-top{font-size:12px;letter-spacing:.03em}.gc-mm .gr-top>span:first-child{overflow:hidden}
.gc-mm .gr-code{border:1px solid #e4be6e;border-radius:4px;color:#ffe090;padding:0 5px;font-size:11px}
.gc-mm .gr-picture{display:block;min-height:0;height:100%;overflow:hidden;border-radius:4px;background:#0c2034;border:2px solid #ebce87;box-sizing:border-box}
.gc-mm .gr-picture img{width:100%;height:100%;object-fit:cover;display:block}.gc-mm .gr-dot img{image-rendering:pixelated;object-fit:contain}.gc-mm .gr-picture img[hidden]{display:none}
.gc-mm .gr-title{display:block;line-height:1.15;white-space:nowrap;overflow:hidden}
.gc-mm .gr-title small{display:block;font-size:10px;color:#ffe090;letter-spacing:.06em;overflow:hidden}
.gc-mm .gr-title strong{display:block;font-size:min(22px,calc(178px / var(--chars,8)));line-height:1.2}
.gc-mm .gr-bottom{font-size:10px;border-top:1px solid #e4be6e99;padding-top:4px}.gc-mm .gr-bottom span:last-child{color:#ffe090;font-variant-numeric:tabular-nums}
#gcSpot{position:absolute;left:0;top:0;width:132px;transform-origin:0 0;pointer-events:none}#gcSpot[hidden]{display:none}#gcSpot .gc-spot-rich{position:relative;width:132px;height:187px}#gcSpot .gc-card{box-shadow:0 0 0 1px #c4a15a,0 4px 10px rgba(36,48,28,.22)}
#gcGet[hidden]{display:none}
#gcGet{position:fixed;z-index:1400;pointer-events:none;opacity:0}
#gcGet.on{opacity:1;animation:ggAll calc(var(--ms) + 420ms) linear both}
#gcGet .gg-fan{position:absolute;left:0;top:30px;right:0;bottom:0}
#gcGet .gg-c{position:absolute;left:50%;top:0;width:var(--w);margin-left:calc(var(--w) / -2);transform-origin:50% 90%}
#gcGet .gg-c .gc-card{width:132px;zoom:var(--k);box-shadow:0 0 0 1px #c4a15a,0 8px 20px rgba(36,48,28,.22)}
#gcGet.on .gg-c{animation:ggIn .6s cubic-bezier(.2,1.3,.4,1) both}
#gcGet .gg-c::after{content:"";position:absolute;inset:0;border-radius:8px;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.85) 50%,transparent 65%);background-size:300% 100%;background-position:120% 0;pointer-events:none;opacity:0}
#gcGet.on .gg-c::after{animation:ggShine .7s .45s ease-out both}
#gcGet.on .gg-c.gg-old::after{animation:none}
#gcGet .gg-dim{position:fixed;inset:0;background:rgba(8,20,44,.42);opacity:0;pointer-events:none}
#gcGet.on .gg-dim{animation:ggFade calc(var(--ms) + 420ms) linear both}
#gcGet .gg-flash{position:fixed;inset:0;background:radial-gradient(circle at 50% 45%,rgba(255,244,190,.55),rgba(255,220,90,.18) 55%,transparent 80%);opacity:0;pointer-events:none}
#gcGet.on .gg-flash{animation:ggFlash .45s ease-out both}
#gcGet .gg-burst{position:absolute;left:50%;top:55%;width:0;height:0}
#gcGet .gg-burst i{position:absolute;left:-4px;top:-4px;width:8px;height:8px;background:var(--c);opacity:0;rotate:var(--a)}
#gcGet.on .gg-burst i{animation:ggBit .8s cubic-bezier(.1,.7,.3,1) both}
@keyframes ggShine{0%{background-position:120% 0;opacity:1}100%{background-position:-20% 0;opacity:0}}
@keyframes ggFlash{0%{opacity:0}18%{opacity:1}100%{opacity:0}}
@keyframes ggBit{0%{transform:translateX(0) scale(.4);opacity:0}15%{opacity:1}100%{transform:translateX(calc(var(--w) * var(--d) * 1.25)) rotate(200deg) scale(1);opacity:0}}
#gcGet .gg-2-0{left:calc(50% - var(--w) * .21);rotate:-5deg}#gcGet .gg-2-1{left:calc(50% + var(--w) * .21);rotate:7deg}
#gcGet .gg-3-0{rotate:0deg}#gcGet .gg-3-1{left:calc(50% - var(--w) * .42);rotate:-9deg}#gcGet .gg-3-2{left:calc(50% + var(--w) * .42);rotate:9deg}
#gcGet .gg-c:nth-last-child(2){animation-delay:.07s}#gcGet .gg-c:nth-last-child(3){animation-delay:.14s}
#gcGet.on .gg-c.gg-old{animation:none}
#gcGet .gg-rib{position:absolute;left:50%;top:0;transform:translateX(-50%);white-space:nowrap;background:#e7f0dc;color:#1e3a24;font-weight:800;font-size:.95rem;line-height:1;padding:7px 13px;border-radius:999px;border:2px solid #c4a15a;box-shadow:0 2px 6px rgba(36,48,28,.22)}
#gcGet.on .gg-rib{animation:ggRib .5s cubic-bezier(.2,1.6,.4,1) both}
#gcGet.compact .gg-rib{font-size:11px;padding:5px 6px}
#gcGet .gg-ray{position:absolute;left:50%;top:55%;width:calc(var(--w) * 2.6);height:calc(var(--w) * 2.6);margin:calc(var(--w) * -1.3) 0 0 calc(var(--w) * -1.3);border-radius:50%;background:repeating-conic-gradient(rgba(255,240,170,.55) 0 9deg,transparent 9deg 24deg);-webkit-mask:radial-gradient(circle,#000 25%,transparent 68%);mask:radial-gradient(circle,#000 25%,transparent 68%)}
#gcGet.on .gg-ray{animation:ggRay calc(var(--ms) + 420ms) linear both}
@keyframes ggIn{0%{transform:translateY(60px) scale(.1) rotateY(540deg);opacity:0}35%{opacity:1}70%{transform:translateY(-8px) scale(1.22) rotateY(0)}100%{transform:none;opacity:1}}
@keyframes ggRib{0%{transform:translateX(-50%) scale(.3);opacity:0}100%{transform:translateX(-50%) scale(1);opacity:1}}
@keyframes ggRay{0%{transform:scale(.3) rotate(0);opacity:0}12%{transform:scale(1) rotate(20deg);opacity:1}70%{opacity:.8}83%,100%{transform:scale(1.05) rotate(150deg);opacity:0}}
@keyframes ggAll{0%,83%{transform:none;opacity:1}100%{transform:translate(var(--tx),var(--ty)) scale(.12);opacity:.2}}
#gcGet.calm.on{animation:ggFade calc(var(--ms) + 420ms) linear both}#gcGet.calm.on .gg-c,#gcGet.calm.on .gg-rib{animation:none}#gcGet.calm .gg-ray,#gcGet.calm .gg-flash,#gcGet.calm .gg-burst{display:none}#gcGet.calm.on .gg-c::after{animation:none}
@keyframes ggFade{0%{opacity:0}8%,83%{opacity:1}100%{opacity:0}}
.gc-card.gc-kira::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.5) 45%,rgba(255,236,150,.32) 51%,transparent 63%);background-size:250% 100%;background-position:120% 0;animation:gcKira 3.2s ease-in-out infinite}
.gc-card .gc-photo.gc-prem{border-color:#d4af37;box-shadow:0 0 0 2px #7a5c00,0 0 12px rgba(212,175,55,.65)}
.gc-card .gc-photo.gc-prem img{image-rendering:auto}
.gc-card .gc-photo .gc-prem-tag{position:absolute;left:6px;top:6px;background:linear-gradient(180deg,#ffe98a,#d4af37);color:#3a2a00;font-size:.56rem;font-weight:800;letter-spacing:.08em;padding:2px 7px;border-radius:999px;box-shadow:0 1px 3px rgba(0,0,0,.4);pointer-events:none}
@keyframes gcKira{0%,55%{background-position:120% 0}100%{background-position:-60% 0}}
#gcDex .gd-cell .gc-kira::after{animation:none;background-position:38% 0}
/* 一覧と同じ縦横比。裏面の長文や拡大文字は切らず、詳細欄でスクロールする。 */
#gcDex .gd-face.gd-rich-face{width:min(100%,clamp(215px,calc(64vh - 262px),304px));min-width:0;flex:none;perspective:none;container-type:inline-size}
#gcDex .gr-card{--gr:#183758}
#gcDex .gr-card::before,#gcDex .gr-card::after{display:none}
#gcDex .gd-rich-face .gr-card{display:block;box-sizing:border-box;width:100%;aspect-ratio:auto;min-height:140cqw;overflow:visible;border:1px solid #152536;border-radius:13px;background:var(--gr);color:#fff;text-align:left;box-shadow:inset 0 0 0 3px var(--gr),inset 0 0 0 4px #e4be6e,0 5px 12px #142e4e38}
#gcDex .gr-gamagori{--gr:#005965}#gcDex .gr-takahama{--gr:#783122}#gcDex .gr-kota{--gr:#803810}
#gcDex .gr-anjo{--gr:#1e473e}#gcDex .gr-hekinan{--gr:#0b3557}#gcDex .gr-okazaki{--gr:#563a82}
#gcDex .gd-rich-face .gr-front{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto 1fr auto;align-items:center;gap:5px;padding:12px;background:linear-gradient(145deg,#ffffff14,transparent 45%,#0003),var(--gr)}
#gcDex .gr-top,#gcDex .gr-bottom,#gcDex .gr-backtop{display:flex;justify-content:space-between;align-items:center;gap:5px;letter-spacing:.035em;font-weight:700;overflow-wrap:anywhere}
#gcDex .gr-top{font-size:clamp(11px,4.9cqw,15px)}
#gcDex .gr-bottom{font-size:clamp(10px,4cqw,12px);border-top:1px solid #e4be6e99;padding-top:5px;letter-spacing:.02em}
#gcDex .gr-bottom span:last-child{color:#ffe090;white-space:nowrap;font-variant-numeric:tabular-nums}
#gcDex .gr-code{border:1px solid #e4be6e;border-radius:4px;color:#ffe090;padding:1px 5px;font-size:.72rem;white-space:nowrap}
/* カードの上端をそろえる。長い名前も番号も絵の外に収め、下には正式名を残す。 */
#gcDex .gd-index{display:contents}
#gcDex .gd-cell{display:flex;flex-direction:column;align-items:stretch;min-width:0}
#gcDex .gd-cell .gc-card{flex:none;container-type:inline-size}
#gcDex .gd-cell .gc-no{overflow-wrap:anywhere;word-break:auto-phrase;font-size:.78rem;line-height:1.35}
#gcDex .gd-cell .gc-name{font-size:clamp(9px,9.6cqw,12px);line-height:1.16}
#gcDex .gd-cell .gc-code,#gcDex .gd-cell .gc-num{font-size:clamp(9px,9.3cqw,11px)}
#gcDex .gd-cell .gc-mark{font-size:clamp(9px,9cqw,11px);width:22cqw;height:22cqw}
/* 小さい カードでは 記号（TWN など）と 番号が 重なって 読めない。種類は 赤い 丸の 字で 分かる */
#gcDex .gd-cell .gc-card:not(.gc-locked) .gc-code{display:none}
#gcDex .gd-cell .gc-photo{box-sizing:border-box}
#gcDex .gd-tabs .gd-btn{font-size:clamp(12px,3.55vw,14px)}
@media (max-width:374px),(max-height:720px){
  #gcDex .gd{max-height:96vh}
  #gcDex .gd-index header{padding:8px 10px 6px}
  #gcDex .gd-index .gd-cnt{font-size:.75rem}
  #gcDex .gd-index .gd-tabs{flex-wrap:nowrap;overflow-x:auto;gap:5px;margin-top:5px}
  #gcDex .gd-index .gd-tabs .gd-tab{flex:1 1 auto;min-width:min-content;white-space:normal;word-break:keep-all;font-size:12px;line-height:1.2;padding:3px;border-radius:14px}
  #gcDex .gd-index .gd-today{padding:4px 8px}
  #gcDex .gd-index .gd-today b{font-size:.75rem;margin-bottom:3px}
  #gcDex .gd-index .gd-trow{overflow-x:auto}
  #gcDex .gd-index .gd-trow .gd-tcard{flex:1 0 max-content;min-height:40px;font-size:.72rem}
  #gcDex .gd-index .gd-themes{padding:5px 8px 0}
  #gcDex .gd-grid{padding:6px 9px 14px}
  #gcDex footer{padding:5px 10px 8px}
}
@media (max-height:440px) and (min-width:480px){
  #gcDex:not(.gd-in-detail) .gd{display:grid;width:min(100%,840px);height:96vh;grid-template-columns:46% 54%;grid-template-rows:minmax(0,1fr) auto auto}
  #gcDex .gd-index{display:block;min-width:0;overflow:auto;grid-area:1/1/2/2}
  #gcDex .gd-index header{display:block}
  #gcDex .gd-index header{padding:5px}
  #gcDex .gd-index .gd-tabs{gap:3px}
  #gcDex .gd-index .gd-tabs .gd-tab{font-size:11px;padding:2px 1px;min-width:36px}
  #gcDex .gd-index .gd-today:not([hidden]){display:block}
  #gcDex .gd-index .gd-themes{padding:3px 5px}
  #gcDex .gd-index .gd-today{padding:2px 5px}
  #gcDex .gd-index .gd-today b{margin:0}
  #gcDex .gd-index h3{font-size:.8rem}
  #gcDex .gd-index .gd-cnt{font-size:.68rem}
  #gcDex .gd-index .gd-today b{max-width:none}
  #gcDex .gd-grid{grid-area:1/2/-1/3;border-left:1px solid #ddd5ba}
  body:has(#gcDex:not([hidden]):not(.gd-in-detail)) .toast{max-width:42vw;left:24%}
  #gcDex .gd-go{grid-area:2/1;padding:4px 6px;gap:4px}
  #gcDex .gd-go .gd-goto{padding:4px}
  #gcDex footer{grid-area:3/1;font-size:.7rem}
}
#gcDex.gd-in-detail:has(.gd-rich-face) .gd-tabs{display:none}
#gcDex .gd-detail:has(.gd-rich-face) .gd-actions{position:static}
#gcDex .gd-rich-face~.gd-actions{flex:none}
#gcDex .gd-rich-face~.gd-talk{flex:none}
#gcSpot .gc-card,#gcGet .gc-card{background:linear-gradient(180deg,#f7f1df,#f4f7ef 55%,#e7f0dc);color:#243024;outline:1px solid #c4a15a;outline-offset:-4px}
#gcSpot .gc-name,#gcGet .gc-name{top:16px;left:9px;right:8px;white-space:nowrap;font-size:min(14px,calc(112px / var(--chars,8)));line-height:18px;color:#1e3a24}
#gcSpot .gc-code,#gcGet .gc-code{top:5px;font-size:9px;color:#2f5e32}
#gcSpot .gc-furi,#gcGet .gc-furi{top:5px;font-size:min(8px,calc(76px / var(--chars,9)));letter-spacing:0;white-space:nowrap}
#gcSpot.gc-departure .gc-furi{font-size:8px;letter-spacing:.06em;font-weight:800;color:#fff}
#gcSpot .gc-photo,#gcGet .gc-photo{border-color:#c4a15a}
#gcSpot .gc-ver,#gcGet .gc-ver{font-size:8px}
#gcSpot .gc-num,#gcGet .gc-num{font-size:9px;color:#6a5428;font-weight:700}
#gcSpot .gc-mm .gr-card{background:linear-gradient(145deg,#ffffff14,transparent 45%,#0003),var(--gr);color:#fff;outline:none;box-shadow:inset 0 0 0 3px var(--gr),inset 0 0 0 4px #e4be6e}
.gr-mark{display:none}
/* 紺の トレカ（運営者の声 2026-12-21「カードの形式や色はこれで」ricepia.jp の 紺の カード・「見本画像のように、プレイ画面とアルバムを作り直して」） */
.gc-mm.gc-gum .gr-card,#gcSpot .gc-mm .gr-card{display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:4px;padding:9px 9px 6px;border:2px solid #10203a;border-radius:12px;color:#fff;background:radial-gradient(circle at 20% 15%,#ffffff12 0 1px,transparent 1.5px) 0 0/7px 7px,linear-gradient(170deg,#3c5f87 0%,#183758 38%,#14304e 100%);box-shadow:inset 0 0 0 3px #183758,inset 0 0 0 5px #e4be6e}
.gc-mm.gc-gum.gc-mm-star .gr-card{box-shadow:inset 0 0 0 3px #183758,inset 0 0 0 5px #e4be6e,0 0 0 5px #ffe090}
.gc-mm.gc-gum .gr-card::after,#gcSpot .gc-mm .gr-card::after{content:"";display:block;position:absolute;inset:0;border-radius:10px;pointer-events:none;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.32) 44%,rgba(180,230,255,.22) 50%,rgba(255,200,240,.18) 55%,transparent 66%)}
.gc-mm.gc-gum .gr-top,#gcSpot .gc-mm .gr-top{position:absolute;right:12px;top:11px;display:block}.gc-mm.gc-gum .gr-top>span:first-child,#gcSpot .gc-mm .gr-top>span:first-child{display:none}
.gc-mm.gc-gum .gr-code,#gcSpot .gc-mm .gr-code{font-size:12px;color:#ffe090;border-color:#e4be6e}
.gc-mm.gc-gum .gr-title,#gcSpot .gc-mm .gr-title{grid-row:1;padding:0 50px 0 2px;color:#fff}
.gc-mm.gc-gum .gr-title small,#gcSpot .gc-mm .gr-title small{display:block;font-size:10px;color:#ffe090}
.gc-mm.gc-gum .gr-title strong,#gcSpot .gc-mm .gr-title strong{font-size:min(24px,max(calc(140px / var(--chars,8)),min(13px,calc(200px / var(--chars,8)))));line-height:1.15;overflow:hidden;white-space:normal;overflow-wrap:anywhere}
.gc-mm.gc-gum .gr-picture,#gcSpot .gc-mm .gr-picture{grid-row:2;position:relative;border:3px solid #ebce87;border-radius:5px;background:#0c2034}
.gc-mm.gc-gum .gr-picture img,#gcSpot .gc-mm .gr-picture img{object-fit:cover}
.gc-mm.gc-gum .gr-mark,#gcSpot .gc-mm .gr-mark{display:flex;position:absolute;right:6px;bottom:6px;z-index:1;width:38px;height:38px;border-radius:50%;align-items:center;justify-content:center;background:#cf2b2b;color:#fff;font-size:17px;font-weight:700;box-shadow:0 0 0 3px #fff}
.gc-mm.gc-gum .gr-bottom,#gcSpot .gc-mm .gr-bottom{grid-row:3;border-top:1px solid #e4be6e88;padding-top:4px;font-size:11px;color:#dfe6f0}
.gc-mm.gc-gum .gr-bottom>span:first-child,#gcSpot .gc-mm .gr-bottom>span:first-child{font-size:0}.gc-mm.gc-gum .gr-bottom>span:first-child::after,#gcSpot .gc-mm .gr-bottom>span:first-child::after{content:"Ver1.0(2026.12)";font-size:11px}
.gc-mm.gc-gum .gr-bottom span:last-child,#gcSpot .gc-mm .gr-bottom span:last-child{color:#ffe090;font-size:13px;font-weight:700}
/* アルバム：カードファイル（3れつの ポケット）と 紺の カード */
#gcDex .gd-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important;background:#e8e4da}
#gcDex .gd-cell{background:#d8d3c6!important;border-radius:10px;padding:5px!important;box-shadow:inset 0 1px 3px rgba(0,0,0,.25),0 1px 0 #fff!important}
.gc-card:not(.gc-back){background:radial-gradient(circle at 20% 15%,#ffffff12 0 1px,transparent 1.5px) 0 0/7px 7px,linear-gradient(170deg,#3c5f87 0%,#183758 38%,#14304e 100%)!important;color:#fff!important;border:2px solid #10203a!important;box-shadow:inset 0 0 0 3px #183758,inset 0 0 0 4px #e4be6e,0 2px 6px rgba(0,0,0,.3)!important;outline:none!important}
.gc-card:not(.gc-back)::before{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.28) 44%,rgba(180,230,255,.2) 50%,rgba(255,200,240,.16) 55%,transparent 66%)}
.gc-card:not(.gc-back) .gc-name{color:#fff!important;font-size:min(1.02rem,calc(78cqw / var(--chars,6)))}
.gc-card:not(.gc-back) .gc-furi,.gc-card:not(.gc-back) .gc-ver{color:#ffe090!important}.gc-card:not(.gc-back) .gc-num{color:#ffe090!important;font-weight:700}
.gc-card:not(.gc-back) .gc-code{color:#ffe090!important;border:1px solid #e4be6e;border-radius:4px;padding:0 4px}
.gc-card:not(.gc-back) .gc-photo{border-color:#ebce87!important;background:#0c2034!important}
.gc-card.gc-locked .gc-photo{background:#0c2034!important}.gc-card.gc-locked .q{color:#ffe090}
.gc-card:not(.gc-back){container-type:inline-size}
#gcDex .gr-picture{display:block;aspect-ratio:1;overflow:hidden;border-radius:4px;background:#0c2034;border:2px solid #ebce87;box-sizing:border-box;width:100%}
#gcDex .gr-picture img{width:100%;height:100%;object-fit:contain;display:block}
#gcDex .gr-dot img{image-rendering:pixelated}
#gcDex .gr-picture img[hidden]{display:none}
#gcDex .gr-title{display:block;overflow-wrap:anywhere}
#gcDex .gr-title small{display:block;font-size:.67rem;color:#ffe090;letter-spacing:.08em}
#gcDex .gr-title strong{display:block;font-size:clamp(16px,7.3cqw,23px);line-height:1.22}
#gcDex .gd-rich-face .gr-back{display:flex;flex-direction:column;gap:4px;background:#fffdf5;color:#172c40;border:4px solid var(--gr);padding:12px;box-shadow:inset 0 0 0 1px #d5ac57,0 5px 12px #142e4e38}
#gcDex .gr-back .gr-bottom{margin-top:auto;color:var(--gr)}
#gcDex .gr-back .gr-bottom span:last-child{color:inherit}
#gcDex .gr-backtop{border-bottom:2px solid var(--gr);padding-bottom:6px;align-items:baseline;overflow-wrap:anywhere}
#gcDex .gr-backtop strong{font-size:1.05rem}#gcDex .gr-backtop small{font-size:.63rem;white-space:nowrap}
#gcDex .gr-meta{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:6px 10px;background:#edf3f6;border-radius:4px;padding:6px 8px;margin:7px 0;font-size:.72rem;overflow-wrap:anywhere}
#gcDex .gr-meta b,#gcDex .gr-fact b{display:block;color:var(--gr);font-size:.69rem}
#gcDex .gr-fact{display:block;font-size:.9rem;line-height:1.42;margin:6px 0;overflow-wrap:anywhere}
#gcDex .gd-rich-face~.gd-read{display:none}
@media (max-height:440px) and (min-width:480px){
  #gcDex.gd-in-detail .gd-detail:has(.gd-rich-face){display:grid;grid-template-columns:clamp(160px,48vh,205px) minmax(0,1fr);grid-template-rows:auto 1fr;align-items:start;gap:6px 14px;padding:6px 12px 12px}
  #gcDex .gd-face.gd-rich-face{grid-row:1/3;width:100%}
  #gcDex .gd-rich-face~.gd-actions{flex-direction:row;width:100%;margin:0;padding:0}
  #gcDex .gd-rich-face .gr-front{padding:9px;gap:3px}
  #gcDex .gr-title strong{font-size:14px}
  #gcDex .gd-rich-face .gr-bottom{font-size:9px}
  #gcDex .gd-rich-face .gr-meta{grid-template-columns:1fr}
  #gcDex.gd-in-detail .gd:has(.gd-rich-face){display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:minmax(0,1fr) auto;height:96vh}
  #gcDex.gd-in-detail .gd:has(.gd-rich-face) .gd-index{display:none}
  #gcDex.gd-in-detail .gd-detail:has(.gd-rich-face){grid-column:1/-1}
  #gcDex.gd-in-detail .gd:has(.gd-rich-face) footer{grid-area:2/2;border:0}
  #gcDex.gd-in-detail .gd-go{padding:2px 6px}
}
@media (prefers-reduced-motion:reduce){#gcDex .gd-face .gc-card{animation:none}#gcDex .gd-cell .gc-card{transition:none}.gc-card.gc-kira::after{animation:none;background-position:38% 0}}
@media (max-height:440px){#gcDex .gd{max-height:96vh}#gcDex header{padding:8px 14px 6px;display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px}#gcDex h3{margin:0;font-size:1rem}#gcDex .gd-bar{display:none}#gcDex .gd-tabs{margin-top:0;flex:1 1 220px}#gcDex .gd-themes{padding-top:6px}#gcDex footer{padding:6px 14px 8px}#gcDex footer span{font-size:.72rem}#gcDex .gd-today{display:flex;align-items:center;gap:8px;padding:3px 12px}#gcDex .gd-today b{flex:none;margin:0;font-size:.72rem;max-width:6em}#gcDex .gd-today .gd-trow{flex:1;min-width:0}#gcDex .gd-today button.gd-tcard{min-height:36px;padding:2px 8px;font-size:.68rem;line-height:1.2}#gcDex .gd-tcard small{font-size:.62rem}#gcDex.gd-in-detail .gd-tabs,#gcDex.gd-in-detail footer span{display:none}#gcDex.gd-in-detail footer{justify-content:flex-end}#gcDex .gd-detail{flex-direction:row;justify-content:center;align-items:flex-start;gap:14px}#gcDex .gd-actions{flex-direction:column;width:auto;top:0;bottom:auto;margin:0;padding:0}}`;
  document.head.appendChild(css);
  let dexBack = null;   // ひらく 前の 所（もどる とき 用：{ key, limit, top }）
  let dexPlace = '';   // まちの 版：ひらいて いる 場所（同じ 場所の カードを 1ますに まとめた もの を ひらいた とき）
  let dex = null, detailFile = null, detailBack = false, dexEki = '', dexTab = '', dexTheme = '', dexLimit = ALBUM_PAGE;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // キラ（店主 2026-12-07「それで進めて」：認定証 → キラ。3D には しない）：メジャーな 場所の カード（isMajor）を 取ったら、金の ふちと 光の すじ。
  // 絵・字・大きさ・押す 所は 変えない（上に かさねる だけ・さわれない）。まだの カード（？？？）には 付けない
  const kiraClass = c => (c && c.major ? ' gc-kira' : '');
  window.nishioGotouchiCards.kiraClass = kiraClass;
  // プレミアム（店主 2026-12-08「カードこの感じで作成配置」）：一部の 名所は 実写を 整えた 大きな 絵で 見せる。
  // 絵だけ 差しかえ、字・大きさ・押す 所は 変えない。まだの カード（？？？）には 付けない。絵が 読めない ときは いままでの ドット絵に もどる
  const PREMIUM = {
    'Nishio-Castle-1_dot.png': 1,
    'Mikawakougei-glass-art-museum_dot.png': 1,
    'Iwase Bunko Library exterior ac (1)_dot.png': 1,
    '8706634021_d6424cc609_o_dot.png': 1,
    'Daisan_Sachikaze_in_Sakushima_East_Port_ac_dot.png': 1,
    'KiraWaikikiBeach01_dot.png': 1,
    'Aoi-Seicha-1_dot.png': 1,
    // なじみの 場所（運営者 2026-12-09「4地域の、おなじみの場所をリッチカードで追加」。tools/rich-cards.txt で 作る）
    'Meitetsu_3609_at_Nishio_Station_dot.png': 1,
    'Inariyama_Tea_Garden_Park_ac_1__dot.png': 1,
    'Konren-Ji_Temple_Mida-Do_Kira-cho_Nishio_2015_dot.png': 1,
    'Hazu-jinja_Nishio_torii_dot.png': 1,
    // 店主 2026-12-09「西尾の リッチカードを ふやして。」
    'Isshiki-Sakana-Hiroba-003_dot.png': 1,
    'C11-296-Aichi-Kodomo-no-kuni-001_dot.png': 1,
    'Nishio-cjk-gate_dot.png': 1,   // 店主 2026-12-10「西尾の リッチカードを ふやして。」（鍮石門・華蔵寺・丑寅櫓）
    'Kezouji1_dot.png': 1,
    'Ninomaru-Ushitora-Yagura-2_dot.png': 1,
    // 店主 2026-12-10「リッチカードを どんどん 追加して。」
    'Iwase_Bunko_Library_old_book_storage_ac_dot.png': 1,
    'NIshio-Castle-4_dot.png': 1,
    'Saihukuji2_dot.png': 1,
    'Yoju-ji_Nishio_2026-06_ac_2__dot.png': 1,
    'Hamakaze_in_Sakushima_East_Port_ac_dot.png': 1,
    'Nishio_City_Museum_2024-05_ac_1__dot.png': 1,
    'Nishio_tea_plantations_2011-05_dot.png': 1,
    'Nishio-Castle-2_dot.png': 1,
    'Koganezutsumi2_dot.png': 1,
    'Hazu-jinja_Nishio_haiden_dot.png': 1,
    'Sakushima_Tsutsushima_Benzaiten_ac_1__dot.png': 1,
    'Kaji_Island_dot.png': 1,
    'Shobo-ji_Kira_bell_tower_ac_1__dot.png': 1,
    'Tokuun-ji_Bentendo_ac_2__dot.png': 1,
    'Ishikiko_dot.png': 1,
    'Mikawa_Isshiki_Suwa-jinja_Shrine_ac_2__dot.png': 1,
    'Mitsurugi-hachimangu_ac_1__dot.png': 1,
    'Sansuitei-Fall-002_dot.png': 1,
    'Oki_Island_Aichi_s2_dot.png': 1,
    'Lighthouse_of_Oki_Island_Aichi__dot.png': 1,
    'Nishio_City_Library_Omocha-kan_2022-01_ac_dot.png': 1,
    // 第1バッチの 実写補正版の 組み込み（2026-12-12。絵は openai_card_lab/batch1 の 補正版を 880×880 に した もの。第2バッチと 同じ やり方）
    'Aichi_Nishio_s20260610_150253_dot.png': 1,
    'MT-Kodomonokuni-station-platform-001_dot.png': 1,
    'Kariyado_daibutu_dot.png': 1,
    '一色大提灯祭り_愛知県西尾市一色町_-_panoramio_11__dot.png': 1,
    '鳥羽神明社_愛知県幡豆郡幡豆町鳥羽_-_panoramio_2__dot.png': 1,
    'Versa_Walk_Nishio_dot.png': 1,
    'Aichi_Nishio_c20260505_1602b_dot.png': 1,
    'Nishio_City_Library_2022-01_ac_1__dot.png': 1,
    '平原の滝_dot.png': 1,
    '160227_Whole_view_of_Shoboji_Kofun_dot.png': 1,
    'Nishio-City-Sakushima-Shiosai-School-1_dot.png': 1,
    'Nishio_Igetaya_Park_Postbox_ac_dot.png': 1,
  };
  // まちの 版の プレミアム（店主 2026-12-08「岡崎、安城、碧南にもプレミアムの絵を追加して」）。絵は <版>-go/premium/。
  // もとの 写真（Wikimedia Commons）を 四角に 切って 整えた もの。碧南は もとの 写真を まだ 取れて いない（docs/edition-cards.md）
  const PREMIUM_ED = {
    okazaki: { 'Keep_tower_of_Okazaki_Castle_dot.png': 1, 'okazaki-fca8ceb98b8cffadafb7.webp': 1, 'okazaki-bdab2f31996f565efb72.webp': 1, 'okazaki-f73ba8e40f644c0c7f61.webp': 1,
      'commons-59353439_dot.webp': 1, 'Okazaki_Kagoda_Park_2020_10_ac_2_dot.png': 1, 'Okazaki_Shououji_1_dot.png': 1 },
    anjo: { 'Den_park3_dot.png': 1, 'Mikawa-Anjo_Station_dot.png': 1, 'Anjo-Jozanen-2_dot.png': 1, 'Norazunomori_jinja_2nd_torii_ac_dot.png': 1, 'SHIN_ANJO_STATION_south_entrance_dot.png': 1,
      'Anjo-Denpark-1_dot.png': 1, 'Anjo-Jozanen-1_dot.png': 1, 'Anforet_2021-04_ac_dot.png': 1, 'Anjo-Tanabata-Matsuri-2023-1_dot.png': 1, 'Ruins_of_anjo_castle_dot.png': 1, 'Ferris_wheel_in_Horiuchi_Park_dot.png': 1, 'Anjo_Park_ac_dot.png': 1 },
    // 碧南：なじみの 名所を ふやす（運営者 2026-12-08「もっと有名なところをリッチカードを追加」）
    hekinan: { 'Hekinan_Seaside_Aquarium_250729_dot.png': 1, 'Kokonoe_Mirin_Head_Office_dot.png': 1, 'Hekinan_City_Akashi_Park_dot.png': 1, 'Hekinan-Rinkai-park-004_dot.png': 1, 'Hekinan_City_Tatsukichi_Fujii_Museum_of_Contemporary_Art_01_dot.png': 1,
      'MT-Hekinan_Station-Building_7-1_dot.png': 1, 'Aoipark1_dot.png': 1,
      'Former_Ohama_Police_Station_2020_ac_1_dot.png': 1, 'Hekinan_City_Hall_2023_12_ac_1_dot.png': 1, 'Ohama_Shojo_in_ac_1_dot.png': 1, 'Shiki_Bishamonten_ac_1_dot.png': 1, 'Rinsen_ji_Hekinan_006_dot.png': 1,
      'HEKINAN_SEA_SIDE_AQUARIUM_dot.png': 1, 'Hekinan-Rinkai-park-001_dot.png': 1, 'HEKINAN_CITY_TATSUKICHI_FUJII_MUSEUM_OF_CONTEMPORARY_ART_dot.png': 1 },
  };
  const premiumOf = c => !!(c && (ED.id ? PREMIUM_ED[ED.id] || {} : PREMIUM)[c.file]);
  const premiumSrc = c => ED.dir + 'premium/' + c.file.replace(/\.[^.]+$/, '').replace(/[^A-Za-z0-9]+/g, '_') + '.jpg';
  window.nishioGotouchiCards.premiumOf = premiumOf;
  function photoHTML(c) {
    const base = c.file.replace(/\.[^.]+$/, '');
    // リッチカードの 絵が 読めない とき：小さい 絵の ある 版（岡崎）は 小さい 絵 → もとの 絵。無い 版は もとの 絵
    if (ED.id && premiumOf(c) && edSmall()) return `<div class="gc-photo gc-prem"><img alt="" src="${esc(premiumSrc(c))}" onerror="this.onerror=function(){this.onerror=null;this.src='${esc(ED.dir)}photodots/${esc(encodeURIComponent(c.file))}'};this.src='${esc(ED.dir)}photodots-s/${esc(encodeURIComponent(base))}.webp'"/><span class="gc-prem-tag">PREMIUM</span></div>`;
    if (ED.id && premiumOf(c)) return `<div class="gc-photo gc-prem"><img alt="" src="${esc(premiumSrc(c))}" onerror="this.onerror=null;this.src='${esc(ED.dir)}photodots/${esc(encodeURIComponent(c.file))}'"/><span class="gc-prem-tag">PREMIUM</span></div>`;
    // 町の cards.json から 来た カード（絵の 場所 artSrc が ある）は、写真の ドット絵が 無いので その 絵を 出す
    if (c.artSrc && !premiumOf(c)) return `<div class="gc-photo"><img alt="" src="${esc(c.artSrc)}"/></div>`;
    if (!premiumOf(c)) return `<div class="gc-photo"><img alt="" src="nishio-go/photodots-s/${esc(base)}.webp" onerror="this.onerror=null;this.src='nishio-go/photodots/${esc(c.file)}'"/></div>`;
    return `<div class="gc-photo gc-prem"><img alt="" src="${esc(premiumSrc(c))}" onerror="this.onerror=function(){this.onerror=null;this.src='nishio-go/photodots/${esc(c.file)}'};this.src='nishio-go/photodots-s/${esc(base)}.webp'"/><span class="gc-prem-tag">PREMIUM</span></div>`;
  }
  function cardFrontHTML(c, locked) {
    if (locked) return `<div class="gc-card gc-locked"><div class="gc-name" style="--chars:${Math.max(1, (c.dai || c.disp).length)}">${esc((c.dai || c.disp))}</div><div class="gc-code">${esc(THEME_OF[c.theme].code)}</div>
      <div class="gc-photo"><div class="q">？</div></div><div class="gc-ver">Ver1.0(2026.12)</div><div class="gc-num">${esc(c.noLabel)}</div></div>`;
    const furi = furiganaOf((c.dai || c.disp));
    return edImg(`<div class="gc-card${kiraClass(c)}"><div class="gc-furi" data-rank="${window.nsgAdventure ? window.nsgAdventure.rank(c.file) : ''}" style="--chars:${Math.max(1, furi.length)}">${esc(furi)}</div><div class="gc-name" style="--chars:${Math.max(1, (c.dai || c.disp).length)}">${esc((c.dai || c.disp))}</div><div class="gc-code">${esc(THEME_OF[c.theme].code)}</div>
      ${photoHTML(c)}
      <div class="gc-mark">${esc(THEME_OF[c.theme].label)}</div><div class="gc-ver">Ver1.0(2026.12)</div><div class="gc-num">${esc(c.noLabel)}</div></div>`);
  }
  // Facts are copy for the existing placed rich cards, not new card IDs or pins.
  const RICH_FEATURES = {
    anjo: { 'Anjo-Jozanen-2_dot.png': ['GD', '安城市和泉町', '庭園・文化', '石川丈山のふるさとに、京都の詩仙堂の趣を再現。', '建物と庭を眺めながら、丈山の世界をたどれます。', '安城市', 'https://www.city.anjo.aichi.jp/shisei/shisetsu/kyoikushisetsu/jozanen.html'] },
    hekinan: { 'Hekinan_City_Akashi_Park_dot.png': ['PK', '碧南市明石町', '公園・遊園地', '衣浦港を見渡す、高さ30mの観覧車。', '観覧車のほか、おとぎ列車やゴーカートも楽しめます。', '碧南市観光協会', 'https://www.hekinan-kanko.jp/highlight/detail/34/'] },
  };
  function richFeatures(c) {
    const edition = RICH_FEATURES[ED.id];
    return edition && Object.prototype.hasOwnProperty.call(edition, c.file) ? edition[c.file] : null;
  }
  function richCreditHTML(c) {
    const feat = richFeatures(c);
    return feat ? `<p class="gd-credit">名所の情報：<a href="${esc(feat[6])}" target="_blank" rel="noopener noreferrer">${esc(feat[5])}</a></p>` : '';
  }
  // アルバムの表裏。専用の実写版がないカードは、ドット絵の全体と番号を見せる。
  function richDetailHTML(c, back) {
    const theme = THEME_OF[c.theme];
    const feat = richFeatures(c);
    const look = 'gc-card gr-card gr-' + (ED.id || 'nishio');
    if (!back && artFace(c)) {
      return `<span class="${look} gr-front gr-dot">
        <span class="gr-top"><span>${esc(ED.city)}${ED.id === 'kota' ? '町' : '市'}　／　${esc(theme.label)}</span><span class="gr-code">${esc(theme.code)}</span></span>
        <span class="gr-picture"><span class="gr-mark">${esc(theme.label)}</span><img alt="${esc(c.full || c.name)}" src="${esc(c.artSrc)}"></span>
        <span class="gr-title"><strong>${esc((c.dai || c.disp))}</strong></span>
        <span class="gr-bottom"><span>SANPO GO　／　ご当地カード</span><span>${esc(c.noLabel)}</span></span></span>`;
    }
    if (!back && !premiumOf(c)) {
      const full = ED.dir + 'photodots/' + encodeURIComponent(c.file);
      const light = !ED.id || edSmall();
      const src = light ? ED.dir + 'photodots-s/' + encodeURIComponent(c.file.replace(/\.[^.]+$/, '')) + '.webp' : full;
      const retry = light ? ` data-full="${esc(full)}" onerror="this.onerror=null;this.src=this.dataset.full"` : '';
      return `<span class="${look} gr-front gr-dot">
        <span class="gr-top"><span>${esc(ED.city)}${ED.id === 'kota' ? '町' : '市'}　／　${esc(theme.label)}</span><span class="gr-code">${esc(theme.code)}</span></span>
        <span class="gr-picture"><span class="gr-mark">${esc(theme.label)}</span><img alt="${esc(c.full || c.name)}" src="${esc(src)}"${retry}></span>
        <span class="gr-title"><strong>${esc((c.dai || c.disp))}</strong></span>
        <span class="gr-bottom"><span>SANPO GO　／　${c.license === 'ゲームオリジナル' ? '絵はがき' : '写真ドット'}</span><span>${esc(c.noLabel)}</span></span></span>`;
    }
    if (!back) {
      const furi = furiganaOf((c.dai || c.disp));
      const fallback = edSmall() ? ED.dir + 'photodots-s/' + encodeURIComponent(String(c.file).replace(/\.[^.]+$/, '')) + '.webp' : ED.dir + 'photodots/' + encodeURIComponent(c.file);
      return `<span class="${look} gr-front"><span class="gr-top"><span>${esc(ED.city)}　／　${esc(theme.label)}</span><span class="gr-code">${esc(feat ? feat[0] : theme.code)}</span></span>
        <span class="gr-picture"><span class="gr-mark">${esc(theme.label)}</span><img alt="" src="${esc(premiumSrc(c))}" data-fallback="${esc(fallback)}"${edSmall() ? ' data-fallback2="' + esc(ED.dir + 'photodots/' + encodeURIComponent(c.file)) + '"' : ''} onerror="if(this.dataset.fallback){const s=this.dataset.fallback;delete this.dataset.fallback;this.src=s}else if(this.dataset.fallback2){const s=this.dataset.fallback2;delete this.dataset.fallback2;this.src=s}else{this.hidden=true}"></span>
        <span class="gr-title">${furi ? '<small>' + esc(furi) + '</small>' : ''}<strong>${esc((c.dai || c.disp))}</strong></span>
        <span class="gr-bottom"><span>SANPO GO / ご当地カード</span><span>${esc(c.noLabel)}</span></span></span>`;
    }
    const fields = cardBackFields(c, when[c.file]).filter(([k]) => k === '所在地' || k === 'テーマ' || k === 'あつめた日');
    if (c.placed && Number.isFinite(c.lat) && Number.isFinite(c.lng)) {
      const at = window.NISHIO_TATE ? window.NISHIO_TATE.realLL(c.lat, c.lng) : c;   // 縦長の 町でも 本物の 位置を 書く
      fields.push(['地図の位置', at.lat.toFixed(4) + '°N ' + at.lng.toFixed(4) + '°E']);
    }
    const rows = fields.map(([k, v]) => {
      const label = feat && k === 'テーマ' ? 'ジャンル' : k;
      const value = feat && k === '所在地' ? feat[1] : feat && k === 'テーマ' ? feat[2] : v;
      return `<span><b>${esc(label)}</b>${esc(value)}</span>`;
    }).join('');
    const mid = feat ? feat[3] : c.desc || c.caption || '';
    const mame = feat ? feat[4] : c.subject || '';
    const facts = (mid ? `<span class="gr-fact"><b>みどころ</b>${esc(mid)}</span>` : '')
      + (mame && mame !== mid ? `<span class="gr-fact"><b>${feat || premiumOf(c) ? 'まめちしき' : '絵の主題'}</b>${esc(mame)}</span>` : '');
    return `<span class="${look} gc-back gr-back"><span class="gr-backtop"><strong>${esc(c.name)}</strong><small>${esc(c.noLabel)}</small></span>
      <span class="gr-meta">${rows}</span>${facts}
      <span class="gr-bottom"><span>SANPO GO</span><span>${esc(ED.city)}　／　${esc(theme.label)}</span></span></span>`;
  }
  function creditHTML(c) {   // カードの 下に 1行：写真の 作者（ライセンス）・もとの 写真・一覧。文字は ぜんぶ esc・リンクは safeSource を 通った もの だけ
    const k = creditOf(c);
    if (!k.ok) return '';
    if (c.license === 'ゲームオリジナル') return `<p class="gd-credit">${esc(k.text)}・<a href="${esc(CREDIT_PAGE)}" target="_blank" rel="noopener">絵はがきと参考資料</a></p>`;
    return `<p class="gd-credit">${esc(k.text)}${k.href ? ` <a href="${esc(k.href)}" target="_blank" rel="noopener noreferrer">もとの 写真</a>` : ''}<br/>ドット絵に 加工${k.sa ? '（ドット絵も 同じ ライセンス）' : ''}・<a href="${esc(CREDIT_PAGE)}" target="_blank" rel="noopener">写真の 一覧</a></p>`;
  }
  // アルバム詳細で裏を見ているときだけ、カードの下に出す「読む面」（2026-12-10 第2周）。
  // カード裏の様式は変えず、既にある文（みどころ＝desc優先・無ければcaption、まめちしき＝subject）を
  // 読める大きさ（15px）でそのまま置く。新規の文は作らない。表向き・未収集では出さない。
  // 位置情報や記録を入れず、カードに描かれた景色から話し始められる一言にする。
  function townQuestion(c) {
    const title = c.name || c.full || c.disp;
    if (c.aerial) return '上から見てもわかる、いつもの目印はどこ？';
    if (/八丁味噌|八丁みそ|カクキュー/.test(title)) return '家で八丁味噌を使うなら、何を作る？';
    if (/かわら美術館/.test(title)) return '高浜を歩いていて、目に留まった屋根はある？';
    if (/デンパーク/.test(title)) return 'デンパークで、友だちを最初に案内したいのはどこ？';
    if (/竹島水族館|碧南海浜水族館/.test(title)) return 'この水族館で、また会いたい生き物はどれ？';
    if (/竹島・八百富神社/.test(title)) return '竹島へ渡るとき、どんな景色が心に残った？';
    if (/九重味淋/.test(title)) return 'みりんの香りで思い出す、わが家の料理は何？';
    if (/筆柿の里/.test(title)) return '幸田の筆柿、誰に食べてもらいたい？';
    if (/茶畑|茶園/.test(title)) return 'お茶畑の景色を見せるなら、どの季節がいい？';
    if (/花火/.test(title)) return '花火を見るなら、どこがおすすめ？';
    if (/祭|まつり/.test(title)) return 'このお祭りで、いちばん楽しみなのは何？';
    if (/公園|緑地/.test(title)) return 'この公園で、ひと休みするならどこが好き？';
    if (/川|橋/.test(title) && c.theme === 'machi') return 'この景色、朝と夕方ならどっちを見せたい？';
    return ({
      station: 'この駅から、どこへ出かけた？',
      castle: 'お城を写真に撮るなら、どこからがおすすめ？',
      matcha: '抹茶と一緒に、どんなおやつを食べたい？',
      sea: '海を眺めるなら、何時ごろが好き？',
      jinja: 'この場所に行くなら、どの季節が好き？',
      shop: '初めて来た人に、何をすすめたい？',
      food: '地元の味をひとつ紹介するなら、何を選ぶ？'
    })[c.theme] || ED.city + 'で、友だちと歩きたい道はどこ？';
  }
  function townTalk(c) {
    const label = window.navigator?.share ? '友だちに聞く' : '質問をコピー';
    return `<div class="gd-talk"><div><b>${esc(ED.city)}の話をしよう</b><p>${esc(townQuestion(c))}</p></div>
      <button type="button" class="gd-btn gd-ask">${label}</button><span role="status" hidden></span></div>`;
  }
  async function shareQuestion(b) {
    const c = cards?.find(x => x.file === detailFile);
    if (!c || !gotSet.has(c.file) || b.disabled) return;
    const msg = ED.app + 'で「' + (c.dai || c.disp || c.name) + '」を見つけたよ。\n' + townQuestion(c);
    const status = b.nextElementSibling;
    b.disabled = true;
    try {
      if (navigator.share) await navigator.share({ title: ED.app, text: msg, url: ED.url });
      else {
        await navigator.clipboard.writeText(msg + '\n' + ED.url);
        status.textContent = 'コピーしました';
        status.hidden = false;
      }
    } catch (error) {
      if (error?.name !== 'AbortError') {
        status.textContent = '長押しでコピーできます。\n' + msg + '\n' + ED.url;
        status.hidden = false;
      }
    } finally { b.disabled = false; }
  }
  function readFaceHTML(c) {
    const midokoro = c.desc || c.caption || '';
    const mame = c.subject || '';
    if (!midokoro && !mame) return '';
    return `<div class="gd-read"><div class="gd-read-name">${esc(c.name || '')}</div>`
      + (midokoro ? `<p>${esc(midokoro)}</p>` : '')
      + (mame ? `<p>${esc(mame)}</p>` : '') + '</div>';
  }
  function cardBackHTML(c) {
    const rows = cardBackFields(c, when[c.file]).map(([k, v]) => `<div><span class="k">${esc(k)}</span>${esc(v)}</div>`).join('');
    return `<div class="gc-card gc-back"><div class="gc-dtitle">CARD-DATA</div><div class="gc-rows">${rows}</div>
      <div class="gc-low"><div class="gc-qr"><img alt="" src="nishio-go/gotouchi-qr.png"/></div>
      <div class="gc-boxes"><div class="gc-box"><b>まめちしき</b>${esc(c.subject || '—')}</div>
      <div class="gc-box"><b>みどころ</b>${esc(c.desc || c.caption || '—')}</div></div></div></div>`;
  }
  let resetTrip;
  function buildDex() {
    dex = document.createElement('div');
    dex.id = 'gcDex'; dex.hidden = true;
    if (ED.id) dex.classList.add('gd-city');
    dex.setAttribute('role', 'dialog'); dex.setAttribute('aria-modal', 'true'); dex.setAttribute('aria-label', 'ご当地カード アルバム');
    dex.innerHTML = `<div class="gd"><div class="gd-index"><header><h3>🃏 ご当地カード アルバム</h3><div class="gd-cnt"></div>
      <div class="gd-bar" aria-hidden="true"><i></i></div>
      <div class="gd-stamps" hidden></div>
      <div class="gd-tabs"><button type="button" class="gd-btn gd-tab" data-tab="got"></button><button type="button" class="gd-btn gd-tab" data-tab="meisho"></button><button type="button" class="gd-btn gd-tab" data-tab="book"></button><button type="button" class="gd-btn gd-tab" data-tab="eki" hidden></button><button type="button" class="gd-btn gd-tab" data-tab="all"></button></div>
      </header>
      <div class="gd-today" hidden></div>
      <div class="gd-themes"></div></div>
      <div class="gd-grid"></div><div class="gd-detail" hidden></div>
      <footer><span>名所で カードの所まで 転がると あつまります</span><button type="button" class="gd-btn gd-close">とじる</button></footer></div>`;
    // 下の 帯は マップ・アルバム・とくてん だけ（運営者 2026-12-08）。帯に 出さない きろく・こえ・せってい は ここ から ひらく
    if (document.querySelector('.tabs .tab-off')) {
      const go = document.createElement('div'); go.className = 'gd-go';
      [['log', 'きろく'], ['voice', 'こえ'], ['settings', 'せってい']].forEach(([t, name]) => {
        if (!document.querySelector('.tabs [data-tab="' + t + '"]')) return;
        const x = document.createElement('button'); x.type = 'button'; x.className = 'gd-btn gd-goto'; x.dataset.go = t; x.textContent = name; go.appendChild(x);
      });
      dex.querySelector('footer').before(go);
    }
    dex.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (e.target === dex || (b && b.classList.contains('gd-close'))) { closeDex(); return; }
      if (!b) return;
      if (b.classList.contains('gd-ask')) { shareQuestion(b); return; }
      if (b.dataset.tab || b.dataset.theme != null || b.dataset.eki != null) { dexPlace = ''; dexBack = null; }
      if (b.dataset.place != null) {   // 場所の ますを ひらく／もどる：もどった ときは、ひらく 前の 所（見て いた 数・スクロール・ます）へ
        const g = dex.querySelector('.gd-grid'), foc = el => { if (el && el.focus) { try { el.focus({ preventScroll: true }); } catch (e2) { /* noop */ } } };
        if (b.dataset.place) {
          dexBack = { key: b.dataset.place, limit: dexLimit, top: (g && g.scrollTop) || 0 };
          dexPlace = b.dataset.place; dexLimit = ALBUM_PAGE; paintDex(true);
          foc(g && g.querySelector('.gd-placeback'));
        } else {
          const bk = dexBack; dexBack = null; dexPlace = ''; dexLimit = bk ? bk.limit : ALBUM_PAGE; paintDex(!bk);
          if (bk && g) { g.scrollTop = bk.top; foc([...g.querySelectorAll('.gd-grp')].find(x => x.dataset && x.dataset.place === bk.key)); }
        }
        return;
      }
      if (b.dataset.go) { const t = document.querySelector('.tabs [data-tab="' + b.dataset.go + '"]'); closeDex(true); if (t) t.click(); return; }
      if (b.dataset.file) {
        const card = (cards || []).find(x => x.file === b.dataset.file);
        // 未取得の「？」は成果を隠す。ゲーム内だけ取得済み判定を通ったカードを特大で開く。
        if (card && gotSet.has(card.file) && window.nsgCardXl && b.closest && b.closest('.gd-grid, .gd-today, .gd-stamps')) {
          try { window.nsgCardXl.open(card, { reason: 'tap' }); return; } catch (e2) { /* 特大が 出せなければ いままで の 詳細 */ }
        }
        detailFile = b.dataset.file; detailBack = false; paintDex();
      }
      else if (b.dataset.eki != null) { dexEki = b.dataset.eki; dexLimit = ALBUM_PAGE; paintDex(true); }
      else if (b.dataset.tab) { dexTab = b.dataset.tab; dexEki = ''; dexLimit = ALBUM_PAGE; paintDex(true); }
      else if (b.dataset.theme != null) { dexTheme = b.dataset.theme; dexLimit = ALBUM_PAGE; paintDex(true); }
      else if (b.classList.contains('gd-more')) { dexLimit += ALBUM_PAGE; paintDex(); }
      else if (b.classList.contains('gd-back')) { detailFile = null; paintDex(); }
      else if (b.classList.contains('gd-flip')) { detailBack = !detailBack; paintDex(); }
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && dex && !dex.hidden) closeDex(); });
    window.nsgMezurashii?.entry(dex);   // 「めずらしい 話」の 入口（nishio-go/mezurashii.js。無ければ 出さない）
    document.body.appendChild(dex);
    resetTrip = window.nsgAdventure?.mount(dex, () => {
      const byFile = new Map((cards || []).map(c => [c.file, c]));
      return [...gotSet].reverse().map(f => byFile.get(f)).filter(Boolean);
    }, cardFrontHTML, file => {
      detailFile = file; detailBack = false; paintDex();
      dex.querySelector('.gd-back').focus({ preventScroll: true });
    });
  }
  // セットめぐりの 欄（中の 字は city-sets.js が ぜんぶ esc を 通す）。無い・こわれて いる ときは 何も 出さない
  function citySetsHTML() {
    try { const S = typeof window !== 'undefined' ? window.nsgCitySets : null; return S && typeof S.albumHTML === 'function' ? String(S.albumHTML() || '') : ''; } catch (e) { return ''; }
  }
  // 歩いた 道の 欄（nishio-go/city-trail.js。中の 字は きまった 文と 数 だけ）。無い・こわれて いる ときは 何も 出さない
  function cityTrailHTML() {
    try { const S = typeof window !== 'undefined' ? window.nsgCityTrail : null; return S && typeof S.albumHTML === 'function' ? String(S.albumHTML() || '') : ''; } catch (e) { return ''; }
  }
  function paintCount() {
    const el = document.getElementById('cardsName');
    const tv = cards ? todayNow() : null;
    const av = cards ? albumView(cards, [...gotSet], {}) : null;
    if (el && ED.id) { el.textContent = cards ? String(gotSet.size) : '—'; return; }   // 版の 上の 帯は せまい：枚数 だけ
    if (el) el.textContent = cards ? gotSet.size + ' / ' + cards.length + '枚' + (av.placeN ? '・名所 ' + av.placeGot + '/' + av.placeN : '') + (tv && tv.n ? '・きょう ' + tv.gotN + '/' + tv.n : '') : '—';
  }
  // 旅の始まりの3か所。認定証と同じ名所だけを数え、取得順から復元する。
  // めぐり帳の「到着」だけでは押さない。保存項目や地図上の通知は増やさない。
  function firstStamps(list, owned, limit) {
    const index = new Map(list.map(c => [c.file, c])), first = new Map();
    for (const f of owned) {
      const c = index.get(f);
      if (!c?.meisho || !c.place || first.has(c.place)) continue;
      first.set(c.place, c);
      if (first.size === limit) break;
    }
    const places = [...first.values()];
    const done = places.length === limit;
    const title = done ? ED.city + 'めぐり 達成！' : '名所カード あと' + (limit - places.length) + 'か所';
    const slots = Array.from({length:limit}, (_, i) => {
      const c = places[i];
      return c ? `<button type="button" class="gd-ink" data-file="${esc(c.file)}" aria-label="${esc(c.place)}のカードを見る"><span>${esc(c.place)}</span></button>`
        : `<span class="gd-blank" aria-hidden="true">${i+1}</span>`;
    });
    return `<div class="gd-stamp-title${done ? ' done' : ''}"><b>${title}</b><small>${done ? '記念のカード' : 'ちがう名所で集めよう'}</small></div>` + slots.join('');
  }
  function paintDex(toTop) {
    if (!dex) return;
    const grid = dex.querySelector('.gd-grid'), det = dex.querySelector('.gd-detail'), themesEl = dex.querySelector('.gd-themes');
    const ev = EKI.length && cards ? ekiView(cards, [...gotSet]) : null;   // 駅 ごとの 制覇
    if (!ev || !ev.list.some(x => x.id === dexEki)) dexEki = '';
    const v = albumView(cards || [], [...gotSet], { tab: dexTab, theme: dexTab === 'eki' ? '' : dexTheme, limit: dexLimit, ekiOn: !!(ev && ev.n), eki: dexEki });
    dexTab = v.tab; dexTheme = v.theme;
    // 数え方：名所（場所の 数）を 先に。棒も 名所の 割合（2千枚の 中の 数枚 では 棒が 動かない）。名所が 無ければ これまでどおり
    // まちの 版：めぐり帳と 上の「名所 ○/○か所」は 行き先の 表と 同じ 名所の 数（着いた か カードを 取った 名所）。名所の 表が まだ 来て いない ときは これまでどおり
    const G0 = ED.id && typeof window !== 'undefined' ? window.nishioGo : null;
    const cb = G0 && cards && Array.isArray(G0.spots) && G0.spots.length ? cityBook(cards, [...gotSet], G0.spots, s => !!(G0.state && G0.state.visits && G0.state.visits[s.id]), premiumOf) : null;
    dex.querySelector('.gd-cnt').textContent = cards ? (cb ? `名所 ${cb.onN} / ${cb.n}か所　` : v.placeN ? `名所 ${v.placeGot} / ${v.placeN}か所　` : '') + `あつめた ${v.gotN} / ${v.total}枚` + (certOf(v.placeGot).step ? `　🏅${cb ? 'カード ' : ''}${certOf(v.placeGot).step}か所 認定` : '') : 'カードを 読みこみ中…';   // まちの 版：左の 数は 着いた 名所も 数える ので、認定は「カード」の 数と 分かる ように 書く
    const part = cb && cb.n ? cb.onN / cb.n : v.placeN ? v.placeGot / v.placeN : v.total ? v.gotN / v.total : 0;
    dex.querySelector('.gd-bar i').style.width = Math.max(v.gotN ? 2 : 0, part * 100) + '%';
    for (const t of dex.querySelectorAll('.gd-tab')) {
      const on = t.dataset.tab === v.tab;
      t.classList.toggle('on', on); t.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (t.dataset.tab === 'eki') { t.hidden = !(ev && ev.n); t.textContent = ev ? `駅 ${ev.doneN}/${ev.n}` : ''; continue; }
      t.textContent = t.dataset.tab === 'got' ? `あつめた ${v.gotN}枚` : t.dataset.tab === 'meisho' ? `名所 ${v.meishoN}枚` : t.dataset.tab === 'book' ? `めぐり帳 ${v.placeGot}/${v.placeN}` : `ぜんぶ ${v.total}枚`;
      if (t.dataset.tab === 'meisho' || t.dataset.tab === 'book') t.hidden = !v.meishoN;
    }
    if (ED.id) for (const t of dex.querySelectorAll('.gd-tab')) { const lab = cityTabLabel(t.dataset.tab, v, ev); if (lab) t.textContent = lab; }   // まちの 版：数える もの が ちがう 切りかえ には 単位を 書く
    if (cb) for (const t of dex.querySelectorAll('.gd-tab')) if (t.dataset.tab === 'book') t.textContent = `めぐり帳 ${cb.onN}/${cb.n}`;
    const c = detailFile ? (cards || []).find(x => x.file === detailFile) : null;
    const stamps = dex.querySelector('.gd-stamps');
    stamps.hidden = !v.placeN || !!c || !!dexPlace || !!v.theme || (v.tab !== 'got' && v.tab !== 'all');
    dex.querySelector('.gd-bar').hidden = !stamps.hidden;
    if (!stamps.hidden) stamps.innerHTML = firstStamps(cards, gotSet, Math.min(3, v.placeN));
    const todayEl = dex.querySelector('.gd-today'), tv = todayNow();
    todayEl.hidden = !tv.n || !!c || v.tab === 'book' || v.tab === 'eki';   // めぐり帳 では ますを 広く 見せる（小さい 画面で ますが かくれない ように）
    todayEl.innerHTML = tv.n ? `<b>⭐ きょうの ${tv.n}枚　${tv.gotN}/${tv.n}${tv.done ? '　そろった！ あしたは べつの ' + TODAY_N + '枚' : ''}</b><div class="gd-trow">`
      + tv.items.map(it => `<button type="button" class="gd-btn gd-tcard${it.got ? ' on' : ''}" data-file="${esc(it.file)}">${it.got ? '✓ ' : ''}${esc(it.name).replace(/喫茶/g, '<span style="white-space:nowrap">喫茶</span>')}${it.where ? '<small>' + esc(it.where) + '</small>' : ''}</button>`).join('') + '</div>' : '';
    if (c) {
      grid.style.display = 'none'; themesEl.hidden = true; det.hidden = false;
      dex.classList.add('gd-in-detail');
      const has = gotSet.has(c.file);
      const rich = has && (c.placed || premiumOf(c));
      if (window.nsgAdventure) det.dataset.rank = has ? window.nsgAdventure.rank(c.file) : '';
      det.innerHTML = `<button type="button" class="gd-face gd-flip${rich ? ' gd-rich-face' : ''}"${has ? (detailBack ? ' aria-label="カードの 表を 見る"' : ' aria-label="カードを 裏がえす"') : ' disabled aria-label="まだ あつめて いない カード"'}>${rich ? richDetailHTML(c, detailBack) : has ? (detailBack ? cardBackHTML(c) : cardFrontHTML(c, false)) : cardFrontHTML(c, true)}</button>
        ${has ? townTalk(c) : ''}
        <div class="gd-actions">${has && window.nsgAdventure ? window.nsgAdventure.badge(c) : ''}<button type="button" class="gd-btn gd-back">← もどる</button>
        ${has ? '<button type="button" class="gd-btn gd-flip">' + (detailBack ? '表を 見る' : '裏を 見る') + '</button>' : ''}
        ${has ? creditHTML(c) : ''}${rich && detailBack ? richCreditHTML(c) : ''}</div>
        ${has && detailBack ? readFaceHTML(c) : ''}`;
      det.scrollTop = 0;
    } else {
      det.hidden = true; grid.style.display = ''; themesEl.hidden = !cards || v.tab === 'book' || v.tab === 'eki';
      dex.classList.remove('gd-in-detail');
      // まちの 版：分類の 数は カードの 枚数。「すべて」にも 合計を 出す（上の「あつめた ○ / ○枚」・えらんだ 切りかえの 枚数と 同じ 数。分類の 数を 足すと この 数）
      const sumAll = ED.id ? ' ' + v.themes.reduce((a, t) => a + t.got, 0) + '/' + v.themes.reduce((a, t) => a + t.total, 0) : '';
      themesEl.innerHTML = `<button type="button" class="gd-btn${v.theme ? '' : ' on'}" data-theme="" aria-pressed="${v.theme ? 'false' : 'true'}">すべて${sumAll}</button>`
        + v.themes.map(t => `<button type="button" class="gd-btn${v.theme === t.key ? ' on' : ''}" data-theme="${esc(t.key)}" aria-pressed="${v.theme === t.key ? 'true' : 'false'}">${esc(t.label)} ${t.got}/${t.total}</button>`).join('');
      if (v.tab === 'book') {   // 名所めぐり帳：名所 ごと に 1ます。押すと その 名所の 顔の カードが ひらく
        const byFile = new Map((cards || []).map(x => [x.file, x]));
        if (cb) {   // まちの 版：行き先の 表と 同じ 名所を spots.json の 順で。カードが まだ 無い 名所は 押せない ます（名前と 着いた しるし だけ）
          grid.innerHTML = `<div class="gd-note">${cb.n}か所　🏁 着いた　✓ カード</div>`
            + citySetsHTML()   // セットめぐり（nishio-go/city-sets.js）の 小さな 欄。読みこんで いない 版・セットが 無い ときは ''
            + cityTrailHTML()   // 歩いた 道（nishio-go/city-trail.js）の 小さな 欄。読みこんで いない 版・3か所 めぐる 前は ''
            + cb.rows.map(r => {
              const fc = r.file ? byFile.get(r.file) : null, cls = `gd-cell gd-place${r.on ? ' on' : ''}${r.done ? ' done' : ''}`, lab = `<div class="gc-no">${esc(r.place)}<br>${esc(cityBookLabel(r))}</div>`;
              return fc ? `<button type="button" class="${cls}" data-file="${esc(r.file)}">${cardFrontHTML(fc, !r.got)}${lab}</button>`
                : `<div class="${cls} gd-nocard"><div class="gd-ekino" aria-hidden="true">${r.arrived ? '🏁' : '📍'}</div>${lab}</div>`;
            }).join('');
          if (toTop) grid.scrollTop = 0;
          return;
        }
        grid.innerHTML = placeBook(cards || [], [...gotSet], premiumOf).map(r => {
          const fc = byFile.get(r.file);
          return `<button type="button" class="gd-cell gd-place${r.got ? ' on' : ''}${r.done ? ' done' : ''}" data-file="${esc(r.file)}">${fc ? cardFrontHTML(fc, !r.got) : ''}<div class="gc-no">${r.got ? (r.done ? '🏅 ' : '✓ ') : ''}${esc(r.place)}<br>${r.got}/${r.total}枚</div></button>`;
        }).join('');
        if (toTop) grid.scrollTop = 0;
        return;
      }
      if (v.tab === 'eki' && !dexEki) {   // 駅の 一覧：駅 ごと に 1ます（北から 順）。押すと その 駅の まわりの カードが ならぶ
        const byFile = new Map((cards || []).map(x => [x.file, x]));
        grid.innerHTML = ev.list.map(x => {
          const fc = byFile.get(x.face);
          return `<button type="button" class="gd-cell gd-place gd-eki${x.got ? ' on' : ''}${x.done ? ' done' : ''}" data-eki="${esc(x.id)}">${fc ? cardFrontHTML(fc, false) : '<div class="gd-ekino">🚉</div>'}<div class="gc-no">${x.done ? '👑 ' : ''}${esc(x.name)}駅<br>${x.got}/${x.total}枚<i class="gd-ekibar"><b style="width:${Math.round(x.got / x.total * 100)}%"></b></i></div></button>`;
        }).join('');
        if (toTop) grid.scrollTop = 0;
        return;
      }
      const ex = v.tab === 'eki' ? ev.list.find(x => x.id === dexEki) : null;
      const ekiHead = ex ? `<button type="button" class="gd-btn gd-ekiback" data-eki="">← 駅の 一覧　${ex.done ? '👑 ' : ''}${esc(ex.name)}駅 ${ex.got}/${ex.total}枚${ex.done ? '　制覇！' : '　駅から ' + EKI_M + 'm の カード'}</button>` : '';
      const cellOf = c2 => {
        const has = gotSet.has(c2.file);
        return `<button type="button" class="gd-cell" data-file="${esc(c2.file)}">${cardFrontHTML(c2, !has)}<div class="gc-no">${esc(c2.noLabel)}${has ? ' ' + esc(c2.full || c2.disp) : ''}</div></button>`;
      };
      if (ED.id && cards && v.items.length) {   // まちの 版：同じ 場所の カードは 1ます（×枚数）。押すと その 場所の カードが 1枚ずつ ならぶ
        const groups = albumGroups(v.items, [...gotSet]), byFile = new Map(cards.map(x => [x.file, x]));
        const gp = dexPlace ? groups.find(g => g.key === dexPlace && g.total > 1) : null;
        if (!gp) dexPlace = '';
        let html = ekiHead;
        if (gp) {
          const list = gp.files.map(f => byFile.get(f)).filter(Boolean), lim = Math.max(ALBUM_PAGE, dexLimit), rest = Math.max(0, list.length - lim);
          html += `<button type="button" class="gd-btn gd-ekiback gd-placeback" data-place="">← もどる　${esc(gp.got ? gp.name : '？？？')} ${v.tab === 'got' ? gp.got + '枚' : gp.got + '/' + gp.total + '枚'}</button>`
            + list.slice(0, lim).map(cellOf).join('') + (rest ? `<button type="button" class="gd-btn gd-more">もっと 見る（のこり ${rest}枚）</button>` : '');
        } else {
          const lim = Math.max(ALBUM_PAGE, dexLimit), rest = Math.max(0, groups.length - lim);
          // 「同じ 場所の カードは 1ますに…」の 説明は 削った（×の 数字で 伝わる。2026-12-21）
          html += groups.slice(0, lim).map(g => {
            const fc = byFile.get(g.face);
            if (g.total < 2 || !fc) return fc ? cellOf(fc) : '';
            const cnt = v.tab === 'got' ? g.got + '枚' : g.got + '/' + g.total + '枚';
            return `<button type="button" class="gd-cell gd-grp" data-place="${esc(g.key)}" aria-label="${esc((g.got ? g.name : 'まだの 場所') + ' ' + cnt + '。ひらく')}">${cardFrontHTML(fc, !g.got)}${g.got > 1 ? '<span class="gd-x">×' + g.got + '</span>' : ''}<div class="gc-no">${esc(g.got ? g.name : '？？？')}<br>${cnt}</div></button>`;
          }).join('') + (rest ? `<button type="button" class="gd-btn gd-more">もっと 見る（のこり ${rest}か所）</button>` : '');
        }
        grid.innerHTML = html;
        if (toTop) grid.scrollTop = 0;
        return;
      }
      const cells = ekiHead + v.shown.map(c2 => {
        const has = gotSet.has(c2.file);
        return `<button type="button" class="gd-cell" data-file="${esc(c2.file)}">${cardFrontHTML(c2, !has)}<div class="gc-no">${esc(c2.noLabel)}${has ? ' ' + esc(c2.full || c2.disp) : ''}</div></button>`;
      }).join('');
      const empty = !cards ? '' : v.items.length ? '' : `<div class="gd-empty">${v.tab === 'got' ? (v.theme ? 'この テーマ 0枚' : '0枚') + '<br>🍚→🃏' : 'カードが ありません'}</div>`;
      const more = v.rest ? `<button type="button" class="gd-btn gd-more">もっと 見る（のこり ${v.rest}枚）</button>` : '';
      grid.innerHTML = cells + empty + more;
      if (toTop) grid.scrollTop = 0;
    }
  }
  let doneEl = null, doneTimer = null;
  let certWait = 0;   // きょうの おさんぽ おわり の 札が 出て いる 間に とどいた 認定（閉じたら 出す）
  function doneHide() { clearTimeout(doneTimer); doneTimer = null; if (doneEl) doneEl.hidden = true; if (certWait) { const k = certWait; certWait = 0; setTimeout(() => certShow(k), 400); } else if (ekiWait.length) { const k = ekiWait.shift(); setTimeout(() => ekiShow(k), 400); } }
  let certNext = null;   // つぎに 出す 認定証の 札の 中身（certShow が 入れる）
  function doneShow() {   // きょうの 3枚が そろった：小さな 札（窓では ない。お米は 動かせる・時計も 止めない）。cv：認定証の 札（同じ 形で 出す）
    const v = certNext || todayDoneView(todayNow(), DONE_URL);
    certNext = null;
    if (!v) return false;
    if (onMaze()) {
      window.nishioPixel.floatText?.(v.title);
      return true;
    }
    if (!doneEl) {
      doneEl = document.createElement('div'); doneEl.id = 'gcDone'; doneEl.setAttribute('aria-live', 'polite'); doneEl.hidden = true;
      doneEl.addEventListener('click', e => {
        const t = e.target.closest ? e.target.closest('.gn-close,.gn-line') : null;
        if (!t) return;
        if (t.classList.contains('gn-line') && window.nsgTrack) { try { window.nsgTrack(doneEl.dataset.ev === 'gotouchi_cert' ? 'gotouchi_cert_share' : 'gotouchi_done_share', { to: 'line' }); } catch (er) { /* noop */ } }
        doneHide();
      });
      document.body.appendChild(doneEl);
    }
    doneEl.innerHTML = edImg(`<div class="gn-head"><b>${esc(v.title)}</b><span class="gn-sub">${esc(v.sub)}</span></div>
      <div class="gn-row">${v.files.map((f, i) => `<div class="gn-c"><img alt="" src="nishio-go/photodots-s/${esc(f.replace(/\.[^.]+$/, ''))}.webp" onerror="this.onerror=null;this.src='nishio-go/photodots/${esc(f)}'"/><span>${esc(v.names[i])}</span></div>`).join('')}</div>
      <div class="gn-btns"><a class="gn-line" href="${esc(v.line)}" target="_blank" rel="noopener">LINE で おくる</a><button type="button" class="gn-close">とじる</button></div>`);
    doneEl.dataset.ev = v.ev || '';
    doneEl.classList.remove('gn-low');
    doneEl.hidden = false;
    try {   // お米に かぶる ときは 下へ（お米が 画面の 上寄りに いる とき・よこ向き）
      const P = window.nishioPixel, r = P && P.roll, b = doneEl.getBoundingClientRect();
      if (r && r.x != null && P.tileToClient) {
        const a0 = P.tileToClient(r.x - 1, r.y - 1), a1 = P.tileToClient(r.x + 1, r.y + 1);
        if (!(b.bottom <= a0.y || b.top >= a1.y || b.right <= a0.x || b.left >= a1.x)) doneEl.classList.add('gn-low');
      }
    } catch (e) { /* 置き場が 決められなくても 出す */ }
    clearTimeout(doneTimer); doneTimer = setTimeout(doneHide, DONE_MS);
    if (window.nsgTrack) { try { window.nsgTrack(v.ev ? 'gotouchi_cert_show' : 'gotouchi_done_show', v.ev ? { step: v.step } : { n: v.files.length }); } catch (e) { /* noop */ } }
    return true;
  }
  let ekiWait = [];   // ほかの 札が 出て いる 間に とどいた 駅の 制覇（閉じたら 出す）
  function ekiShow(id) {   // 駅の 制覇の 札（認定証と 同じ 形・同じ 長さ。窓では ない）
    if (doneEl && !doneEl.hidden) { if (!ekiWait.includes(id)) ekiWait.push(id); return false; }
    const view = ekiView(cards || [], [...gotSet]);
    const last = [...gotSet].reverse().map(f => (cards || []).find(c => c.file === f)).filter(c => c && c.eki === id).slice(0, 3);
    const v = ekiCertView(view, id, last.map(c => c.file), last.map(c => c.dai || c.disp || c.place || ''), DONE_URL);
    if (!v) return false;
    certNext = v;
    return doneShow();
  }
  window.nishioGotouchiCards.ekiShow = ekiShow;
  function certShow(step) {   // 認定証の 札。きょうの おさんぽ おわり の 札が 出て いる 間は 待つ
    if (doneEl && !doneEl.hidden && doneEl.dataset.ev !== 'gotouchi_cert') { certWait = step; return false; }
    // 認定証には、同じ場所の別の写真や名所以外のカードを重ねて出さない。
    const byFile = new Map((cards || []).map(c => [c.file, c]));
    const last = [];
    for (const file of [...gotSet].reverse()) {
      const c = byFile.get(file);
      if (c && c.meisho && c.place && !last.some(x => x.place === c.place)) last.push(c);
      if (last.length === 3) break;
    }
    const v = certView(step, last.map(c => c.file), last.map(c => c.dai || c.disp || c.place || ''), DONE_URL);
    if (!v) return false;
    v.step = step;
    saveState();
    certNext = v;
    return doneShow();
  }
  window.nishioGotouchiCards.certShow = certShow;
  window.nishioGotouchiCards.doneShow = doneShow;
  window.nishioGotouchiCards.doneHide = doneHide;
  function openDex() { if (!dex) buildDex(); resetTrip?.(); dex.hidden = false; dexPlace = ''; dexBack = null; detailFile = null; dexTab = ''; dexEki = ''; dexTheme = ''; dexLimit = ALBUM_PAGE; paintDex(true); const b = dex.querySelector('.gd-close'); if (b) b.focus(); }
  // 下の 帯の「アルバム」から ひらいた ときは、とじたら マップへ もどす（帯の しるしが アルバムの まま のこらない）
  function closeDex(stay) {
    if (dex) dex.hidden = true;
    const at = document.querySelector('.tabs [data-tab="album"].on'), m = document.querySelector('.tabs [data-tab="map"]');
    if (stay !== true && at && m) m.click();
  }
  window.nishioGotouchiCards.open = openDex;
  window.nishioGotouchiCards.close = closeDex;
  window.nishioGotouchiCards.refresh = () => { paintCount(); if (dex && !dex.hidden) paintDex(); };
  window.nishioGotouchiCards.layout = () => (cards || []).filter(c => c.tile).map(c => ({ file: c.file, x: c.tile.x + c.dx, y: c.tile.y + c.dy, ox: c.tile.x, oy: c.tile.y, sp: !!c.sp }));   // 確かめ用：カードの 取れる 場所（マス）
  window.nishioGotouchiCards.meishoOf = files => (files || []).filter(f => (cards || []).some(c => c.file === f && c.meisho));   // 確かめ用：名所カード だけ のこす
  window.nishioGotouchiCards.state = () => ({ form, cert: certReady || !cards ? cert : Math.max(cert, certOf(placeGotNow()).step), places: placeGotNow(), when: Object.assign({}, when), got: [...gotSet], tab: dexTab, theme: dexTheme, limit: dexLimit, today: today ? { day: today.day, files: today.files.slice(), shown: !!today.shown } : null, todayView: todayNow() });
  window.nishioGotouchiCards.cityCards = { list: () => cards || [], got: () => [...gotSet], when: f => when[f], view: () => ({ file: dex && !dex.hidden ? detailFile : null, back: detailBack }), show: f => { if (dex && !dex.hidden && gotSet.has(f)) { detailFile = f; paintDex(); } } };   // まちの 版の カードの 足し（nishio-go/city-cards.js）が 読む。読む だけ・めくる だけ（記録は 変えない）
  // にしおさんぽGO では この 部品は load の あとに 読まれる（DOMContentLoaded は もう 過ぎて いる）ので、その ときは すぐ つなぐ
  const wire = () => {
    // 版には「せってい」が 無い ので、上の 帯に アルバムを ひらく ボタン（🃏 と 枚数）を 足す
    if (ED.id && !document.getElementById('cardsOpen')) {
      const bar = document.querySelector('header.bar'), nb = document.createElement('button');
      nb.type = 'button'; nb.id = 'cardsOpen'; nb.setAttribute('aria-label', 'ご当地カードの アルバム');
      nb.innerHTML = '🃏<span id="cardsName">—</span>'; nb.style.cssText = 'flex:0 0 auto;margin-left:6px;padding:0 8px;white-space:nowrap';
      if (bar) bar.appendChild(nb);
    }
    const b = document.getElementById('cardsOpen');
    if (b) b.addEventListener('click', openDex);
    const at = document.querySelector('.tabs [data-tab="album"]');
    if (at) at.addEventListener('click', openDex);
    paintCount();
    if (at && at.classList.contains('on')) openDex();   // 読みこみ より 先に「アルバム」を 押して いた 人：届いたら ひらく
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
  initCards();
})();
