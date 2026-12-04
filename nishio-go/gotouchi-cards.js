// にしおさんぽGO：ご当地カード（ダムカードの様式）
// ・登録された写真ドット（photodots.json の全件）を、1枚ずつの「ご当地カード」にする追加モジュール。
//   地図に配置された分（photodots.js の matchAll で置けた分）は 近づくと収集できる。まだ配置されていない分も
//   アルバムには 未収集として載り、配置されたら そのまま収集の対象になる（置く場所は ここでは決めない）
//   既存の写真ドットの配置・表示には一切触らない（カードは その上に重ねる印と、せっていから開くアルバムだけ）
// ・米粒が カードの所まで転がると そのカードを収集する（localStorage nsg_gotouchi）。知らせは 流れを止めない小さな浮き文字だけ。
//   モーダル・ポップ・入力ブロックは出さない。競争・順位も無い
// ・収集と同時に、米粒の姿に そのカードのテーマの「追加パーツ」（被り物・帯など）を重ねる。
//   米粒そのものの絵（pixel.js の drawRiceBall）は一切変えない。パーツだけを 別の canvas に描いて重ねる
// ・カードの様式は ダムカード：表＝濃紺の額縁・左上に黄色の名所名（上に小さなふりがな）・右上にテーマのコード・写真は額縁いっぱい・
//   右下にテーマの印・左下に版表記。裏＝濃紺地に CARD-DATA のデータ行・QR・白い情報ボックス2つ（まめちしき／みどころ）
// ・json が読めない・重ね描きで失敗しても、従来の動きは何も変わらない
(() => {
  'use strict';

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
  // 名前と分類から テーマを決める（上が 優先）。決められないものは「まち」
  function themeOf(name, category) {
    const n = String(name || '');
    if (/城|櫓|本丸|二の丸|天守/.test(n)) return 'castle';
    if (/抹茶|茶園|茶畑|てん茶|碾茶|茶摘/.test(n)) return 'matcha';
    if (/神社|八幡|天満宮|稲荷|神宮|大社|祇園/.test(n)) return 'jinja';
    if (/寺|観音|仏|堂|教会|チャーチ|礼拝/.test(n)) return 'jinja';
    if (/駅|停車場/.test(n)) return 'station';
    if (/佐久島|海|港|海岸|ビーチ|干潟|漁港|さかな村|水産|船|灯台|島/.test(n)) return 'sea';
    if (category === '食べ物' || /うなぎ|えびせん|味噌|もち|餅|菓子|せんべい|カツ|グルメ/.test(n)) return 'food';
    if (category === '店舗' || /店|カフェ|食堂|工房|市場|屋|館|文庫|資料館|美術館|博物館/.test(n)) return 'shop';
    return 'machi';
  }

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
  // 地区（spots.json の area）の 表示名
  const AREA_LABEL = { isshiki: '一色町', kira: '吉良町', hazu: '幡豆町', terazu: '寺津町', hirasaka: '平坂町', yonezu: '米津町', fukuchi: '福地町', sakae: '栄町' };

  /* ===== カード一覧を 作る（純粋関数） ===== */
  // list：photodots.json（file ごとの 説明）／pins：matchAll の結果（地図に 置けた分）／spotsJ：spots.json
  // カードは 登録の 全件ぶん作る。配置できた分は lat/lng と placed=true を持ち、地図で 収集できる。
  // まだ配置されていない分は lat/lng=null・placed=false で、アルバムに 未収集として載るだけ（収集は されない）
  // 並び：テーマの順 → 名前 → ファイル名。番号は No.001 から
  function buildCards(list, pins, spotsJ) {
    const meta = new Map();
    for (const it of list || []) if (it && it.file) meta.set(it.file, it);
    const pinByFile = new Map();
    for (const p of pins || []) if (p && p.file) pinByFile.set(p.file, p);
    const spots = spotsJ && Array.isArray(spotsJ.spots) ? spotsJ.spots : [];
    const spotFor = pin => {
      const pc = coreOf(pin.name);
      for (const s of spots) {
        if (!s || !s.name) continue;
        if (coreOf(s.name) === pc) return s;
        for (const a of s.match || []) if (coreOf(a) === pc) return s;
      }
      for (const s of spots) {
        if (!s || !s.name) continue;
        const sc = coreOf(s.name);
        if (sc.length >= 3 && (pc.includes(sc) || sc.includes(pc))) return s;
        for (const a of s.match || []) { const ac = coreOf(a); if (ac.length >= 2 && pc.includes(ac)) return s; }
      }
      return null;
    };
    const cards = [];
    const seen = new Set();
    const addCard = (file, name, it, pin) => {
      const spot = spotFor({ name });
      // 表示名：名所の 短い 呼び名（match）が 写真の 名前に 含まれていれば それ。無ければ 括弧を 外した 名前
      let disp = '';
      if (spot && Array.isArray(spot.match)) {
        const pc = coreOf(name);
        const hits = spot.match.map(coreOf).filter(a => a && pc.includes(a)).sort((a, b) => a.length - b.length);
        if (hits.length) disp = hits[0];
      }
      if (!disp) disp = coreOf(name) || name;
      if (disp.length > 14) disp = disp.slice(0, 14);
      const theme = themeOf(name, it.category);
      cards.push({
        file, name, disp,
        lat: pin ? pin.lat : null, lng: pin ? pin.lng : null, placed: !!pin,
        theme, subject: it.subject || '', caption: it.caption || '', category: it.category || '',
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
    cards.forEach((c, i) => { c.no = i + 1; c.noLabel = 'No.' + String(i + 1).padStart(3, '0'); });
    return cards;
  }
  // 裏面の データ行（ダムカードの DAM-DATA 風）
  function cardBackFields(card) {
    return [
      ['名　所', card.name],
      ['所在地', '愛知県西尾市' + (card.area ? '（' + card.area + '）' : '')],
      ['テーマ', THEME_OF[card.theme].label],
      ['ひとこと', card.caption || card.subject || ''],
    ];
  }

  /* ===== 米粒への 追加パーツ（モチーフ。米粒そのものは 描かない） ===== */
  // 各テーマ：hat＝頭の 上に 重ねる 被り物（点の 絵。行ごとに 1文字＝1点）／belt＝胴に 重ねる 帯（城の 石垣だけ）
  // 文字と 色の 対応は pal。'.' は 塗らない
  const MOTIFS = {
    castle: {
      hat: [
        '.g............g.',
        '.gg..........gg.',
        '..tttttttttttt..',
        '.tttttttttttttt.',
        '.....wwwwww.....',
        '....tttttttt....',
        '...tttttttttt...',
        '..tttttttttttt..',
      ],
      pal: { g: '#e8b830', t: '#3d4c5e', w: '#f2eee2' },
      under: [
        'aaabbbcccdddaaab',
        'bbcccdddaaabbbcc',
        'cccdddaaabbbcccd',
        'dddaaabbbcccddda',
      ],
      underPal: { a: '#8f979e', b: '#767e85', c: '#a7adb3', d: '#99a0a6' },
      underW: 1.3,
    },
    matcha: {
      hat: [
        '......b.b.......',
        '......bbb.......',
        '......b.b.......',
        '.....bbbbb......',
        '....bbbbbbb.....',
        '..GGGGGGGGGGG...',
        '.GGGGGGGGGGGGG..',
        'GGGGGGGGGGGGGGGG',
      ],
      pal: { b: '#d8b878', G: '#3d7a33' },
      under: [
        'CCCCCCCCCCCCCCCC',
        'GGGGGGGGGGGGGGGG',
        '.GGGGGGGGGGGGGG.',
        '..GGGGGGGGGGGG..',
        '...GGGGGGGGGG...',
        '....GGGGGGGG....',
      ],
      underPal: { C: '#e8dcc0', G: '#3d7a33' },
      underW: 1.35,
      underDy: 4,
    },
    sea: {
      hat: [
        '......FFFF......',
        '....FFBBBBFF....',
        '...FBBBBBBBBF...',
        '..FBBBBBBBBBBF..',
        '..BBFFBBBBBBBB..',
        '.BBBBBBBBBBBBBB.',
        'BBBBBBBBBBBBBBBB',
      ],
      pal: { F: '#ffffff', B: '#1f6fb4' },
      under: [
        'WWWWWWWWWWWWWWWW',
        'BBBBBBBBBBBBBBBB',
        '.BBBBBBBBBBBBBB.',
        '..BBBBBBBBBBBB..',
      ],
      underPal: { W: '#ffffff', B: '#1f6fb4' },
      underW: 1.4,
    },
    jinja: {
      frame: [
        '.vvvvvvvvvvvvvv.',
        'vvvvvvvvvvvvvvvv',
        '......vvvv......',
        '..vv...vv...vv..',
        '..vv...vv...vv..',
        '..vv........vv..',
        '..vv........vv..',
        '..vv........vv..',
        '..vv........vv..',
        '..vv........vv..',
        '..vv........vv..',
        '..vv........vv..',
        '..vv........vv..',
      ],
      pal: { v: '#cf3b27' },
    },
    station: {
      hat: [
        '.WWWWWWWWWWWWWW.',
        'WWWWWWWWWWWWWWWW',
        'WWDDDDDDDDDDDDWW',
        'WWWWWWWWWWWWWWWW',
        '.WWWWWWWWWWWWWW.',
        '...DD......DD...',
        '...DD......DD...',
        '...DD......DD...',
      ],
      pal: { W: '#f8f8f8', D: '#22304a' },
      frame: [
        '.DD..........DD.',
        '.DD..........DD.',
        '.DD..........DD.',
        '.DD..........DD.',
        '.DD..........DD.',
        '.DD..........DD.',
        '.DD..........DD.',
        '.DD..........DD.',
        '.DD..........DD.',
        '.DD..........DD.',
        '.DD..........DD.',
        '.DD..........DD.',
      ],
    },
    shop: {
      hat: [
        'bbbbbbbbbbbbbbbb',
        'NNNNNNNNNNNNNNNN',
        'NNNNNNNWWNNNNNNN',
        'NNNNNNWWWWNNNNNN',
        'NNNNNNNWWNNNNNNN',
        'NNNNNNNNNNNNNNNN',
        'NNN.NNNN.NNNN.NN',
        'NNN.NNNN.NNNN.NN',
      ],
      pal: { b: '#6b4423', N: '#274690', W: '#ffffff' },
      under: [
        'BBBBBBBBBBBBBBBB',
        'BBBBBBBBBBBBBBBB',
        'DDDDDDDDDDDDDDDD',
      ],
      underPal: { B: '#8a5a2b', D: '#6b4423' },
      underW: 1.3,
    },
    food: {
      hat: [
        '.......oo.......',
        '......owwo......',
        '.....owwwwwo....',
        '....owwwwwwwwo...',
        '...owwwwwwwwwwo..',
        '...owwwkkkkwwwo..',
        '...owwwkkkkwwwo..',
        '....owwwwwwwwo...',
      ],
      pal: { o: '#b89b62', w: '#faf6ea', k: '#2b2b2b' },
      under: [
        '....WWWWWWWW....',
        '..WWWWWWWWWWWW..',
        'WWWWWWWWWWWWWWWW',
        '.DDDDDDDDDDDDDD.',
      ],
      underPal: { W: '#f4f1e6', D: '#8a8f96' },
      underW: 1.35,
    },
    machi: {
      hat: [
        '....PPPPPPPP....',
        '..PPPPPPPPPPPP..',
        '.PPPPPPPPPPPPPP.',
        '.PPPPPYYYYPPPPP.',
        '..PPPPYYYYPPPP..',
        '..PPPPPPPPPPPP..',
        '...PPPP..PPPP...',
        '......G..G......',
        '.....GG..GG.....',
      ],
      pal: { P: '#f28bb4', Y: '#ffd94d', G: '#4e8f3a' },
      under: [
        'PP..PP..PP..PP..',
        'BBBBBBBBBBBBBBBB',
        'BBBBBBBBBBBBBBBB',
        '.BBBBBBBBBBBBBB.',
      ],
      underPal: { P: '#f28bb4', B: '#8a5a2b' },
      underW: 1.3,
    },
  };
  // 点の 絵を 描く（x,y は 左上・p は 1点の 大きさ）
  function drawGrid(ctx, rows, pal, x, y, p) {
    if (!rows || !pal) return;
    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      for (let c = 0; c < row.length; c++) {
        const col = pal[row[c]];
        if (!col) continue;
        ctx.fillStyle = col;
        ctx.fillRect(x + c * p, y + r * p, Math.ceil(p), Math.ceil(p));
      }
    }
  }
  // 米粒の 描く範囲（pixel.js の roll.box と 同じ [左,上,右,下]）に 合わせて 追加パーツを 重ねる。
  // 米粒の 絵そのものには 触らない。被り物は 頭の 上に、帯は 胴の 下のほうに 置く
  // 点の 絵を 1色で 描く（ふちどり用）
  function drawGridMono(ctx, rows, x, y, p, color) {
    if (!rows) return;
    ctx.fillStyle = color;
    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      for (let c = 0; c < row.length; c++) if (row[c] !== '.') ctx.fillRect(x + c * p, y + r * p, p + 0.5, p + 0.5);
    }
  }
  function drawMotif(ctx, theme, box, pop) {
    const m = MOTIFS[theme];
    if (!m || !box) return false;
    const [x0, y0, x1] = box;
    const w = x1 - x0, u = w / 26;   // roll.box は はば 26u
    const cx = (x0 + x1) / 2;
    const s = pop && pop > 0 ? pop : 1;   // 変身した しゅんかんの はずみ（1 = ふつうの 大きさ）
    // ふちどり：暗い色で 少し ずらして 先に 描くと、白い 米粒の 上でも パーツの 形が はっきり 見える（店主指示「わかりやすく」）
    const OUT = '#2a2d34';
    const outlined = (rows, pal, gx, gy, cell) => {
      const oo = Math.max(1, cell * 0.22);
      for (const [ox, oy] of [[-oo, 0], [oo, 0], [0, -oo], [0, oo]]) drawGridMono(ctx, rows, gx + ox, gy + oy, cell, OUT);
      drawGrid(ctx, rows, pal, gx, gy, cell);
    };
    // 足もとの パーツ（茶碗・波・石垣の土台・皿・カウンター・花壇）: 底を 足もとに 合わせて 描く（店主指示「もっと大胆に」）
    if (m.under) {
      const urows = m.under, ucols = Math.max(...urows.map(r => r.length));
      const up = (w * (m.underW || 1.3) * s) / ucols;
      outlined(urows, m.underPal || m.pal, cx - (ucols * up) / 2, y0 + (33 + (m.underDy || 0)) * u - urows.length * up, up);
    }
    // 体を 囲む 枠（鳥居・駅名標の 柱）: 足もとまで 届く 大きさで 描く
    if (m.frame) {
      const frows = m.frame, fcols = Math.max(...frows.map(r => r.length));
      const fp = (w * 1.5 * s) / fcols;
      outlined(frows, m.pal, cx - (fcols * fp) / 2, y0 + 34 * u - frows.length * fp, fp);
    }
    if (m.belt) {
      const brows = m.belt, bcols = Math.max(...brows.map(r => r.length));
      const bp = (w * 1.15 * s) / bcols;
      outlined(brows, m.beltPal, cx - (bcols * bp) / 2, y0 + 24.5 * u, bp);
    }
    if (m.hat) {
      const hat = m.hat, cols = Math.max(...hat.map(r => r.length));
      const p = (w * 1.5 * s) / cols;   // 被り物の はばは 米粒の 1.5倍（店主指示「もっと大胆に」）
      const hatW = cols * p, hatH = hat.length * p;
      outlined(hat, m.pal, cx - hatW / 2, y0 + 5 * u - hatH, p);
    }
    return true;
  }

  window.nishioGotouchiCards = { THEMES, THEME_OF, themeOf, coreOf, furiganaOf, buildCards, cardBackFields, MOTIFS, drawGrid, drawMotif };

  /* ===== 記録（この端末だけ） ===== */
  const KEY = 'nsg_gotouchi';
  const loadState = () => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || '{}');
      return { got: Array.isArray(v.got) ? v.got.filter(f => typeof f === 'string') : [], theme: THEME_OF[v.theme] ? v.theme : null };
    } catch (e) { return { got: [], theme: null }; }
  };
  const st = loadState();
  const gotSet = new Set(st.got);
  const saveState = () => { try { localStorage.setItem(KEY, JSON.stringify({ got: [...gotSet], theme: st.theme })); } catch (e) { /* 保存できない端末 */ } };

  /* ===== 地図への カードの印と、米粒への 追加パーツ（重ね描き） ===== */
  const COLLECT_R2 = 1.7 * 1.7;   // カードの マスから この 距離（マス）まで 来たら 収集
  const MARK_TILES = 26;          // カードの印を 出すのは この 距離（マス）まで
  const MARK_MAX = 10;            // 同時に 出す 印は 近い順に この 枚数まで（地図を 覆わない）
  let cards = null;               // buildCards の結果（tile つき）
  function initCards() {
    const base = document.getElementById('pxCanvas');
    if (!base || typeof fetch !== 'function' || !window.nishioPhotoDotsMap) return;
    const J = u => fetch(u).then(r => (r.ok ? r.json() : null)).catch(() => null);
    Promise.all([J('nishio-go/photodots.json'), J('nishio-go/spots.json'), J('nishio-go/osm-spots.json'), J('nishio-go/landmarks.json'), J('nishio-go/photodot-places.json')])
      .then(([list, spotsJ, osmJ, lmJ, placesJ]) => {
        if (!Array.isArray(list) || !list.length) return;
        let pins = null;
        try { pins = window.nishioPhotoDotsMap.matchAll(list, spotsJ, osmJ, lmJ, placesJ); } catch (e) { pins = null; }
        if (!pins) pins = [];   // 照合が できなくても、カードの一覧（アルバム）は 登録の 全件で 作る
        // 写真ドットの 重ね描き（photodots.js）と 同じ 並べ方で、カードの 置き場所を 決める
        const day = Math.floor((Date.now() + 9 * 3600 * 1000) / 86400000);
        const laid = pins.length ? window.nishioPhotoDotsMap.layoutPins(pins, day) : [];
        const byFile = new Map(laid.map(p => [p.file, p]));
        cards = buildCards(list, pins, spotsJ).map(c => {
          const p = byFile.get(c.file);
          return Object.assign(c, { dx: p ? p.dx : 0, dy: p ? p.dy : 0, tile: null });
        });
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
    const imgs = new Map();
    const imgFor = file => {
      if (!imgs.has(file)) {
        const im = new Image();
        window.nishioPhotoDotsMap.loadLight(im, file);
        imgs.set(file, im);
      }
      return imgs.get(file);
    };
    let motifPopT0 = 0;   // 変身が 変わった しゅんかんの 時刻（パーツの はずみ用・保存は しない）
    function collect(P) {
      const roll = P.roll;
      const hits = [];
      for (const c of cards) {
        if (gotSet.has(c.file) || !c.tile) continue;
        const dx = c.tile.x + c.dx - roll.x, dy = c.tile.y + c.dy - roll.y;
        const d2 = dx * dx + dy * dy;
        if (d2 <= COLLECT_R2) hits.push([d2, c]);
      }
      if (!hits.length) return;
      hits.sort((a, b) => a[0] - b[0]);
      for (const [, c] of hits) gotSet.add(c.file);
      const newTheme = hits[0][1].theme;   // いちばん 近かった カードの 姿に なる
      if (newTheme !== st.theme) motifPopT0 = performance.now();   // 姿が 変わったら パーツを はずませる
      st.theme = newTheme;
      saveState();
      paintCount();
      if (typeof P.floatText === 'function') { try { P.floatText(hits.length > 1 ? '🎴 +' + hits.length : '🎴 カード GET！'); } catch (e) { /* noop */ } }
      if (window.nsgTrack) { try { window.nsgTrack('gotouchi_get', { n: hits.length, total: gotSet.size }); } catch (e) { /* noop */ } }
    }
    function frame() {
      requestAnimationFrame(frame);
      try {
        const P = window.nishioPixel;
        if (!P || !P.tileToClient || !P.toTile || document.hidden) return;
        const r = base.getBoundingClientRect();
        if (!r.width || !r.height) return;
        if (cv.width !== base.width || cv.height !== base.height) { cv.width = base.width; cv.height = base.height; }
        const roll = P.roll;
        if (P.worldMode || !roll || roll.x == null || roll.y == null) { ctx.clearRect(0, 0, cv.width, cv.height); return; }
        ctx.clearRect(0, 0, cv.width, cv.height);
        const a = P.tileToClient(0, 0), b = P.tileToClient(1, 0);
        const T = Math.abs(b.x - a.x);
        if (!(T > 2)) return;
        const kx = cv.width / r.width, ky = cv.height / r.height;
        for (const c of cards) if (!c.tile && typeof c.lat === 'number' && typeof c.lng === 'number') c.tile = P.toTile(c.lat, c.lng);
        collect(P);
        // カードの印：まだの カードだけ、近い順に 少しだけ。濃紺の 額縁に ドット絵を 入れた 小さな カードを、その場所に 立てる
        const near = [];
        for (const c of cards) {
          if (gotSet.has(c.file) || !c.tile) continue;   // まだ配置されていない カードは 地図に 印を 出さない
          const dx = c.tile.x + c.dx - roll.x, dy = c.tile.y + c.dy - roll.y, d2 = dx * dx + dy * dy;
          if (d2 <= MARK_TILES * MARK_TILES) near.push([d2, c]);
        }
        near.sort((x, y) => x[0] - y[0]);
        ctx.imageSmoothingEnabled = false;
        for (const [, c] of near.slice(0, MARK_MAX)) {
          const im = imgFor(c.file);
          if (!im.complete || !im.naturalWidth) continue;
          const q = P.tileToClient(c.tile.x + c.dx - 0.5, c.tile.y + c.dy - 0.5);
          const cx = (q.x - r.left) * kx, cy = (q.y - r.top) * ky;
          const w = T * 1.5 * kx, h = w * 1.32;
          if (cx < -w || cx > cv.width + w || cy < -h || cy > cv.height + h) continue;
          const x0 = cx - w / 2, y0 = cy - h;
          ctx.fillStyle = 'rgba(0,0,0,0.25)';
          ctx.fillRect(x0 + w * 0.05, y0 + h * 0.05, w, h);
          ctx.fillStyle = '#0d2b5c';
          ctx.fillRect(x0, y0, w, h);
          const pad = w * 0.09;
          ctx.drawImage(im, x0 + pad, y0 + pad, w - pad * 2, w - pad * 2);
          ctx.fillStyle = '#f5c81e';
          ctx.fillRect(x0 + pad, y0 + h - pad * 1.7, w - pad * 2, pad * 0.8);
        }
        // 米粒への 追加パーツ：いまの テーマが あれば、米粒の 描く範囲に 合わせて 重ねる（米粒の 絵は pixel.js の まま）
        if (st.theme && P.riceBox) {
          const pdt = performance.now() - motifPopT0;
          const pop = pdt >= 0 && pdt < 480 ? 1 + 0.4 * Math.sin(Math.PI * pdt / 480) : 1;   // 変身の しゅんかんだけ ぽんっと はずむ（流れは 止めない）
          drawMotif(ctx, st.theme, P.riceBox, pop);
        }
      } catch (e) { /* 重ね描きで失敗しても ゲームは止めない */ }
    }
    requestAnimationFrame(frame);
  }

  /* ===== アルバム（せっていの 🃏 ご当地カード から開く。任意に開く画面） ===== */
  const css = document.createElement('style');
  css.textContent = `#gcDex{position:fixed;inset:0;z-index:2000;background:rgba(8,16,40,.55);display:flex;align-items:flex-end;justify-content:center}
#gcDex[hidden]{display:none}
#gcDex .gd{background:#f4f1e6;width:min(100%,560px);max-height:88vh;border-radius:18px 18px 0 0;display:flex;flex-direction:column;box-shadow:0 -6px 24px rgba(0,0,0,.25)}
#gcDex header{padding:14px 16px 8px;border-bottom:1px solid #ddd5ba}
#gcDex h3{margin:0 0 4px;font-size:1.1rem}
#gcDex .gd-cnt{font-size:.85rem;color:#6a6250}
#gcDex .gd-rice{display:flex;align-items:center;gap:10px;margin-top:6px;font-size:.82rem;color:#4a5a40}
#gcDex .gd-rice canvas{width:72px;height:72px;image-rendering:auto}
#gcDex .gd-grid{overflow:auto;padding:10px 12px 18px;display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px}
#gcDex .gd-cell{border:none;background:none;padding:0;font:inherit;cursor:pointer;text-align:left}
#gcDex .gd-cell .gc-no{font-size:.68rem;color:#6a6250;margin-top:3px;text-align:center}
#gcDex .gd-detail{overflow:auto;padding:10px 16px 18px;display:flex;flex-direction:column;align-items:center;gap:10px}
#gcDex .gd-detail[hidden]{display:none}
#gcDex .gd-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
#gcDex button.gd-btn{border:2px solid #0d2b5c;background:#fff;border-radius:999px;padding:6px 14px;font:inherit;font-size:.85rem;cursor:pointer}
#gcDex button.gd-btn.on{background:#0d2b5c;color:#fff}
#gcDex footer{padding:8px 16px 14px;border-top:1px solid #ddd5ba;display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:.8rem;color:#6a6250}
.gc-card{position:relative;width:100%;aspect-ratio:5/7;border-radius:10px;background:#0d2b5c;color:#fff;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.3);font-family:inherit}
.gc-card .gc-furi{position:absolute;left:10px;top:6px;font-size:.58rem;letter-spacing:.14em;color:#ffe98a}
.gc-card .gc-name{position:absolute;left:9px;top:19px;font-size:1.02rem;font-weight:700;color:#f5c81e;line-height:1.1}
.gc-card .gc-code{position:absolute;right:10px;top:8px;font-size:.72rem;font-weight:700;color:#f5c81e}
.gc-card .gc-photo{position:absolute;left:7%;right:7%;top:19%;aspect-ratio:1;border:2px solid #a0522d;background:#123;overflow:hidden}
.gc-card .gc-photo img{width:100%;height:100%;object-fit:cover;image-rendering:pixelated;display:block}
.gc-card .gc-mark{position:absolute;right:9%;bottom:23%;width:24px;height:24px;border-radius:50%;background:#cf3b27;color:#fff;font-size:.8rem;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #fff}
.gc-card .gc-ver{position:absolute;left:10px;bottom:7px;font-size:.58rem;color:#dfe6f5}
.gc-card .gc-num{position:absolute;right:10px;bottom:7px;font-size:.58rem;color:#dfe6f5}
.gc-card.gc-back{padding:12px 12px 10px;box-sizing:border-box;display:flex;flex-direction:column}
.gc-card .gc-dtitle{font-size:1rem;font-weight:700;letter-spacing:.08em;text-align:right}
.gc-card .gc-rows{margin-top:8px;font-size:.72rem;line-height:1.5}
.gc-card .gc-rows .k{color:#b9c6e4;margin-right:.5em;white-space:nowrap}
.gc-card .gc-low{display:flex;gap:8px;margin-top:auto;align-items:flex-end}
.gc-card .gc-qr{width:64px;height:64px;background:#fff;padding:4px;box-sizing:border-box;flex:none}
.gc-card .gc-qr img{width:100%;height:100%;display:block}
.gc-card .gc-boxes{flex:1;display:flex;flex-direction:column;gap:6px}
.gc-card .gc-box{background:#fff;color:#22304a;border-radius:4px;padding:5px 7px;font-size:.64rem;line-height:1.45}
.gc-card .gc-box b{display:block;font-size:.62rem;color:#0d2b5c;margin-bottom:2px}
.gc-card.gc-locked{background:#232a38}
.gc-card.gc-locked .gc-photo{background:#39415a;border-color:#59637e}
.gc-card.gc-locked .gc-photo .q{height:100%;display:flex;align-items:center;justify-content:center;font-size:2rem;color:#8b96b5}
.gc-card.gc-locked .gc-name{color:#8b96b5}`;
  document.head.appendChild(css);
  let dex = null, detailFile = null, detailBack = false;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function cardFrontHTML(c, locked) {
    if (locked) return `<div class="gc-card gc-locked"><div class="gc-name">？？？</div><div class="gc-code">${esc(THEME_OF[c.theme].code)}</div>
      <div class="gc-photo"><div class="q">？</div></div><div class="gc-ver">Ver1.0(2026.12)</div><div class="gc-num">${esc(c.noLabel)}</div></div>`;
    const furi = furiganaOf(c.disp);
    return `<div class="gc-card"><div class="gc-furi">${esc(furi)}</div><div class="gc-name">${esc(c.disp)}</div><div class="gc-code">${esc(THEME_OF[c.theme].code)}</div>
      <div class="gc-photo"><img alt="" src="nishio-go/photodots-s/${esc(c.file.replace(/\.[^.]+$/, ''))}.webp" onerror="this.onerror=null;this.src='nishio-go/photodots/${esc(c.file)}'"/></div>
      <div class="gc-mark">${esc(THEME_OF[c.theme].label)}</div><div class="gc-ver">Ver1.0(2026.12)</div><div class="gc-num">${esc(c.noLabel)}</div></div>`;
  }
  function cardBackHTML(c) {
    const rows = cardBackFields(c).map(([k, v]) => `<div><span class="k">${esc(k)}</span>${esc(v)}</div>`).join('');
    return `<div class="gc-card gc-back"><div class="gc-dtitle">CARD-DATA</div><div class="gc-rows">${rows}</div>
      <div class="gc-low"><div class="gc-qr"><img alt="" src="nishio-go/gotouchi-qr.png"/></div>
      <div class="gc-boxes"><div class="gc-box"><b>まめちしき</b>${esc(c.subject || '—')}</div>
      <div class="gc-box"><b>みどころ</b>${esc(c.desc || c.caption || '—')}</div></div></div></div>`;
  }
  function buildDex() {
    dex = document.createElement('div');
    dex.id = 'gcDex'; dex.hidden = true;
    dex.setAttribute('role', 'dialog'); dex.setAttribute('aria-modal', 'true'); dex.setAttribute('aria-label', 'ご当地カード アルバム');
    dex.innerHTML = `<div class="gd"><header><h3>🃏 ご当地カード</h3><div class="gd-cnt"></div>
      <div class="gd-rice"><canvas width="144" height="144"></canvas><span class="gd-rice-t"></span></div></header>
      <div class="gd-grid"></div><div class="gd-detail" hidden></div>
      <footer><span>名所で カードの所まで 転がると あつまります</span><button type="button" class="gd-btn gd-close">とじる</button></footer></div>`;
    dex.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (e.target === dex || (b && b.classList.contains('gd-close'))) { closeDex(); return; }
      if (!b) return;
      if (b.dataset.file) { detailFile = b.dataset.file; detailBack = false; paintDex(); }
      else if (b.classList.contains('gd-back')) { detailFile = null; paintDex(); }
      else if (b.classList.contains('gd-flip')) { detailBack = !detailBack; paintDex(); }
      else if (b.classList.contains('gd-wear')) {
        const c = (cards || []).find(x => x.file === detailFile);
        if (c && gotSet.has(c.file)) { st.theme = c.theme; saveState(); paintDex(); }
      }
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && dex && !dex.hidden) closeDex(); });
    document.body.appendChild(dex);
  }
  function paintCount() {
    const el = document.getElementById('cardsName');
    if (el) el.textContent = cards ? gotSet.size + ' / ' + cards.length + '枚' : '—';
  }
  function paintRicePreview() {
    if (!dex) return;
    const cv = dex.querySelector('.gd-rice canvas'), t = dex.querySelector('.gd-rice-t');
    if (!cv) return;
    const x = cv.getContext('2d');
    x.clearRect(0, 0, cv.width, cv.height);
    const P = window.nishioPixel;
    let ok = false;
    if (P && P.drawRice) { try { ok = P.drawRice(x, 72, 96, 0.1, 0, 'smile'); } catch (e) { ok = false; } }
    if (ok && st.theme) drawMotif(x, st.theme, [72 - 40, 96 - 60, 72 + 40, 96 + 36], 0.9);   // 米粒は 本物の 描き方（drawRice）・パーツだけ 重ねる。小さな 枠に 足もとの パーツまで 収まるよう プレビューだけ 箱を 細くする
    if (t) t.textContent = st.theme ? 'いまの姿：' + THEME_OF[st.theme].label + 'の かっこう' : 'いまの姿：ふつうのお米';
  }
  function paintDex() {
    if (!dex) return;
    paintRicePreview();
    const grid = dex.querySelector('.gd-grid'), det = dex.querySelector('.gd-detail');
    dex.querySelector('.gd-cnt').textContent = cards ? `あつめた ${gotSet.size} / ${cards.length}枚` : 'カードを 読みこみ中…';
    const c = detailFile ? (cards || []).find(x => x.file === detailFile) : null;
    if (c) {
      grid.style.display = 'none'; det.hidden = false;
      const has = gotSet.has(c.file);
      det.innerHTML = `<div style="width:min(300px,86vw)">${has ? (detailBack ? cardBackHTML(c) : cardFrontHTML(c, false)) : cardFrontHTML(c, true)}</div>
        <div class="gd-actions"><button type="button" class="gd-btn gd-back">← もどる</button>
        ${has ? '<button type="button" class="gd-btn gd-flip">' + (detailBack ? '表を 見る' : '裏を 見る') + '</button>' : ''}
        ${has ? '<button type="button" class="gd-btn gd-wear' + (st.theme === c.theme ? ' on' : '') + '">米粒を この姿にする</button>' : ''}</div>`;
    } else {
      det.hidden = true; grid.style.display = '';
      grid.innerHTML = (cards || []).map(c2 => {
        const has = gotSet.has(c2.file);
        return `<button type="button" class="gd-cell" data-file="${esc(c2.file)}">${cardFrontHTML(c2, !has)}<div class="gc-no">${esc(c2.noLabel)}${has ? ' ' + esc(c2.disp) : ''}</div></button>`;
      }).join('');
    }
  }
  function openDex() { if (!dex) buildDex(); dex.hidden = false; detailFile = null; paintDex(); const b = dex.querySelector('.gd-close'); if (b) b.focus(); }
  function closeDex() { if (dex) dex.hidden = true; }
  window.nishioGotouchiCards.open = openDex;
  window.nishioGotouchiCards.close = closeDex;
  window.nishioGotouchiCards.state = () => ({ got: [...gotSet], theme: st.theme });
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.getElementById('cardsOpen');
    if (b) b.addEventListener('click', openDex);
    paintCount();
  });
  initCards();
})();
