// にしおさんぽGO：写真ドット（西尾の写真から作ったドット絵）
// ・photodots.json（写真→ドット絵の変換ループが作る一覧）を読み、ドット絵帳の下に「写真ドット」欄を足す追加モジュール
// ・既存のドット絵帳（dots.js の番号・セーブ・配布）には一切触らない。json が読めなければ何もしない
// ・歩く地図への表示：spots.json / osm-spots.json / landmarks.json の地名と写真の名前を照合し、座標が決まった写真だけを
//   その場所の真上に、白ふちの写真のように重ねて描く。照合できない写真は地図に出さない（無理に置かない）
//   名前で決まらない写真は、photodot-places.json（出典ページの座標を確かめた分だけ）で置く。座標の無い写真は地図に出さない
//   照合の規則は window.nishioPhotoDotsMap.matchAll（テスト用に公開）。地図が読めない・重ね描きで失敗しても、従来の動きは何も変わらない
(() => {
  'use strict';

  /* ===== 名前照合（純粋関数） ===== */
  const norm = s => String(s == null ? '' : s).replace(/[\s　]+/g, '').replace(/ヶ/g, 'ケ').replace(/ヵ/g, 'カ');
  function bracketsOf(s) {
    const out = [], re = /（([^）]*)）|\(([^)]*)\)/g;
    let m;
    while ((m = re.exec(String(s == null ? '' : s)))) out.push(m[1] !== undefined ? m[1] : m[2]);
    return out;
  }
  function coreOf(s) {
    let t = String(s == null ? '' : s), prev = null;
    while (prev !== t) { prev = t; t = t.replace(/（[^）]*）/g, '').replace(/\([^)]*\)/g, ''); }
    return norm(t);
  }
  // 地名の一覧：spots.json（名所・優先）→ osm-spots.json → landmarks.json の順で、名前をキーに座標を集める
  function buildPlaces(spotsJ, osmJ, lmJ) {
    const places = new Map();
    const add = (name, lat, lng, prio) => {
      if (typeof name !== 'string' || !name) return;
      if (typeof lat !== 'number' || typeof lng !== 'number' || !isFinite(lat) || !isFinite(lng)) return;
      const ks = new Set([norm(name), coreOf(name)]);
      for (const k of [...ks]) if (k.startsWith('名鉄') && k.length > 4) ks.add(k.slice(2));
      for (const k of ks) {
        if (k.length < 2) continue;
        if (!places.has(k)) places.set(k, []);
        places.get(k).push([lat, lng, prio, name]);
      }
    };
    if (spotsJ && Array.isArray(spotsJ.spots)) for (const s of spotsJ.spots) if (s) add(s.name, s.lat, s.lng, 0);
    if (osmJ && Array.isArray(osmJ.items)) for (const it of osmJ.items) if (Array.isArray(it)) add(it[1], it[3], it[4], 1);
    if (lmJ && Array.isArray(lmJ.items)) for (const it of lmJ.items) if (Array.isArray(it)) add(it[3], it[0], it[1], 2);
    return places;
  }
  // 同じ名前の座標が 近く（約500m以内）に固まっていれば 1か所とみなす
  function clusterOf(coords) {
    const sorted = coords.slice().sort((a, b) => a[2] - b[2]);
    const cs = [];
    for (const c of sorted) {
      let hit = null;
      for (const cl of cs) if (Math.abs(cl[0][0] - c[0]) < 0.005 && Math.abs(cl[0][1] - c[1]) < 0.005) { hit = cl; break; }
      if (hit) hit.push(c); else cs.push([c]);
    }
    return cs;
  }
  // 同じ名前の座標が ほぼ同じ点（約50m以内）だけなら 1つの施設。近くに同名の別施設（久麻久神社と久麻久神社（熊味町）など）が
  // まざっているクラスタは 1つの施設とみなさない
  const isOneSite = cl => cl.every(c => Math.abs(c[0] - cl[0][0]) < 0.0005 && Math.abs(c[1] - cl[0][1]) < 0.0005);
  const NISHI_B = [34.70, 34.935, 136.99, 137.19];   // 西尾市の およその範囲（緯度・経度の順）
  const inNishio = (lat, lng) => lat >= NISHI_B[0] && lat <= NISHI_B[1] && lng >= NISHI_B[2] && lng <= NISHI_B[3];
  const OTHER_CITY = /西尾市外|刈谷市|半田市|安城市|岡崎市|幸田町|蒲郡市|知立市|碧南市|高浜市|西尾市ではない/;
  const CLAIM = /西尾市|西尾店|西尾支店|西尾本店|西尾駅|平坂|一色町|吉良町|幡豆町|寺津町/;
  const claimsNishio = name => CLAIM.test(name) && !OTHER_CITY.test(name);
  const GENERIC = new Set(['自販機', '駐車場', 'トイレ', 'バス停', '交差点', '橋', '川', '公園', '駅', '食堂', '神社', '寺', '教会', '学校', '病院', '郵便局', '銀行', 'コンビニ']);
  // 写真の名前から 照合のキーを作る（強い順）
  const CITY_STOP = new Set(['西尾市', '愛知県', '西尾', '岡崎市', '安城市', '刈谷市', '蒲郡市', '幸田町', '碧南市', '高浜市', '知立市', '名古屋市']);
  const PD_SUFFIX = ['のホーム', 'の駅舎', 'の駅名標', 'の改札口', 'の入口', 'の外観', 'の正門', 'の境内', '境内', 'の本堂', '本堂', 'の山門', '山門', 'の鐘楼', '鐘楼', 'の手水舎', '手水舎', 'の別アングル', 'の全景', 'の構内', 'の駐車場', 'の駐輪場', 'のロータリー', '付近', '周辺', 'の周辺', 'の前'];
  function pdKeys(name) {
    const c = coreOf(name);
    const cand = [norm(name), c];
    for (const p of String(name).split(/[／/]/)) cand.push(coreOf(p));
    // 括弧の中の市町村名だけの言葉は 場所を特定できない（候補が大量に割れて照合を止めてしまう）のでキーにしない
    for (const seg of bracketsOf(name)) if (seg.length >= 2 && seg.length <= 12 && !seg.includes('、') && !seg.includes('・') && !CITY_STOP.has(seg)) cand.push(norm(seg));
    cand.push(c.replace(/(西尾|岡崎|安城|刈谷|蒲郡|幸田|一色|吉良|幡豆)?(支店|本店|駅前店|店)$/, ''));
    cand.push(c.replace(/^(西尾市|西尾)の/, ''));
    cand.push(c.replace(/^(愛知県立|愛知県|県立|西尾市立|市立)/, ''));
    // 名鉄の線名を落とす（名鉄西尾線福地駅 → 福地駅）
    const lm = c.match(/^名鉄(?:西尾線|蒲郡線)(.+)$/);
    if (lm) cand.push(lm[1]);
    // 末尾の説明的な言葉（〜の鐘楼・〜のホーム など）を落とした形も候補にする
    for (const base of (lm ? [c, lm[1]] : [c])) {
      let t = base;
      for (let n = 0; n < 3; n++) {
        const suf = PD_SUFFIX.find(s => t.length > s.length + 1 && t.endsWith(s));
        if (!suf) break;
        t = t.slice(0, -suf.length);
        cand.push(t);
      }
    }
    for (let i = 0; i < cand.length; i++) { const k = cand[i]; if (k.startsWith('名鉄') && k.length > 4) cand.push(k.slice(2)); }
    const out = [];
    for (const k of cand) if (k.length >= 2 && !out.includes(k)) out.push(k);
    return out;
  }
  // 追加照合だけに適用する。従来のキーと座標の優先順位は変えない。
  const KANJI_VARIANTS = { 圓: '円', 國: '国', 澤: '沢', 濱: '浜', 濵: '浜', 舘: '館',
    觀: '観', 實: '実', 壽: '寿', 覺: '覚', 藏: '蔵', 證: '証', 剱: '剣', 劔: '剣', 劍: '剣', 驛: '駅' };
  const foldName = s => norm(s).replace(/[圓國澤濱濵舘觀實壽覺藏證剱劔劍驛]/g, c => KANJI_VARIANTS[c]);
  const RELIGIOUS_PART = /^(.+?(?:寺|神社|八幡社|大社|神宮|天満宮))(?:の)?(?:山門と鐘楼|鐘楼門|山門|鐘楼|本堂|境内社|境内|手水舎|拝殿|本殿|参道入口|参道|鳥居|摂社|末社|社務所|方丈の梵鐘|方丈|梵鐘|釈迦堂|御影堂|付近|周辺)$/;
  const STATION_NAME = /^(?:名古屋鉄道|名鉄)(?:(?:西尾線|蒲郡線)[・:：]?)?([^駅・／/〜～、。]+駅)(?:の?(?:駅舎|駅名標|ホーム|改札口|東口|西口|北口|南口|構内|ロータリー|付近|周辺))?$/;
  const LOCAL_PREFIX = /^(?:愛知県)?西尾市(?:(?:一色町|吉良町|幡豆町|寺津町|平坂町))?(?:の|[\s・:：]+)\s*/;
  // 写真と地名データで異なる、個別の施設の呼び名。
  const PLACE_ALIASES = new Map([
    ['妙善寺ハズ観音', '妙善寺'],
    ['ハズ観音', '妙善寺'],
    ['かぼちゃ寺', '妙善寺'],
    ['岩瀬文庫', '西尾市岩瀬文庫'],
    ['西尾市立幡豆図書館', '幡豆町立図書館'],
    ['金蓮寺弥陀堂', '金蓮寺'],
    ['金蓮寺の弥陀堂', '金蓮寺'],
    ['吉良山安泰寺の梵鐘', '安泰寺'],
    ['海会山願成寺', '願成寺'],
    ['西尾市立幡豆図書館・幡豆児童館', '幡豆町立図書館'],
    ['佐久島崇運寺付近', '崇運寺'],
    ['佐久島筒島弁財天', '弁財天'],
    ['佐久島島弁天', '弁財天'],
    ['諏訪神社の一色大提灯まつり', '三河一色諏訪神社'],
    ['養寿寺の参道・山門', '養寿寺'],
  ]);
  // 市外の明記や所在地が不明な写真は追加照合の対象から外す。
  const NONLOCAL_HINT = /市外|直方|西尾市ではな|名古屋市|豊田市|豊橋市|豊川市|額田郡|知多郡|武豊町|大府市|東海市|知多市|常滑市|他県|(?:場所|所在地|社名|寺名|駅名)(?:は|が)?不明/;
  const BRANCH = /(?:支店|本店|駅前店|営業所|店)(?:$|[、・／/])/;
  function expandedKeys(name) {
    const key = foldName(coreOf(name.replace(LOCAL_PREFIX, '')));
    const keys = [key];
    const station = key.match(STATION_NAME);
    const part = key.match(RELIGIOUS_PART);
    if (station) keys.push(station[1]);
    if (part) keys.push(part[1]);
    if (PLACE_ALIASES.has(key)) keys.push(PLACE_ALIASES.get(key));
    // 祭り名だけでは場所を決めず、写真名に会場の明記がある場合だけ対応させる。
    if (/^(?:一色大提灯祭り|一色大提灯まつり|諏訪神社の一色大提灯まつり)$/.test(key)
        && /[（(](?:西尾市)?一色町[・、]諏訪神社(?:境内|周辺)?[）)]/.test(name)) keys.push('三河一色諏訪神社');
    return keys;
  }
  function addExpandedMatches(list, places, matched, blocked) {
    const eligible = list.filter(it => it && it.file && it.name && !matched.has(it.file) && !blocked.has(it.file)
      && (claimsNishio(it.name) || /佐久島/.test(it.name)) && !NONLOCAL_HINT.test(it.name)
      && !bracketsOf(it.name).some(h => BRANCH.test(h)));
    if (!eligible.length) return;

    const foldedPlaces = new Map();
    for (const [key, coords] of places) {
      const folded = foldName(key);
      if (!foldedPlaces.has(folded)) foldedPlaces.set(folded, []);
      foldedPlaces.get(folded).push(...coords);
    }
    for (const { file, name } of eligible) {
      if (matched.has(file)) continue;
      for (const key of expandedKeys(name)) {
        if (key.length < 2 || GENERIC.has(key) || !foldedPlaces.has(key)) continue;
        const clusters = clusterOf(foldedPlaces.get(key));
        // 同名が複数地点にあれば、地名が西尾を含んでいても追加しない。
        if (clusters.length !== 1) break;
        const [lat, lng] = clusters[0][0];
        if (clusters[0].every(([y, x]) => inNishio(y, x))) matched.set(file, { name, lat, lng });
        break;
      }
    }
  }
  // 座標つきの一覧（photodot-places.json）による配置：名前で決まらなかった写真だけを、その写真の出典で確かめた座標に置く。
  // 名前で決まった写真は動かさない。座標が西尾の範囲の外・数でないものは使わない
  // 名前照合で「決められない」と止めた写真（blocked）でも、一覧にその写真の座標の明示があれば置く。
  // 支店名の曖昧さ（フカツ一色店と西尾本店など同名の別支店）で止めた分も、支店ごとの座標が一覧で分かっているなら置ける。
  // 名前だけで決める照合（上の照合と追加照合）の止める条件は変えない（blocked 引数は、呼び出しの形をそろえるためだけに受ける）
  function addCoordinateMatches(list, matched, blocked, placesJ) {
    if (!placesJ || typeof placesJ !== 'object') return;
    for (const it of list) {
      if (!it || !it.file || !it.name || matched.has(it.file)) continue;
      const c = placesJ[it.file];
      if (!Array.isArray(c) || c.length !== 2) continue;
      const [lat, lng] = c;
      if (typeof lat !== 'number' || typeof lng !== 'number' || !isFinite(lat) || !isFinite(lng)) continue;
      if (!inNishio(lat, lng)) continue;
      matched.set(it.file, { name: it.name, lat, lng });
    }
  }
  // 写真の一覧 → 地図に置けるものだけ [{file, name, lat, lng}]
  /* ===== 照合の 作りおき（運営者 2026-12-09「西尾のカードが出るまでの時間を短くして」） =====
     照合（下の matchAllSlow）は 2478枚 × 場所の 表 を なめる ので、スマホでは 数秒 画面が 止まる（写真ドットと カードで 2回）。
     同じ 入力 なら 同じ 答え なので、答えを 前もって 作って おく（tools/make-photodot-pins.js → nishio-go/photodot-pins.json）。
     入力の しるし（pinSig）が 合う とき だけ 使い、合わない・読めない ときは いままで どおり その場で 計算する（答えは 変わらない） */
  function pinSig(list, spotsJ, osmJ, lmJ, placesJ) {
    let h = 2166136261;
    const eat = s => { for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= 124; h = Math.imul(h, 16777619); };
    for (const it of list || []) eat(it && it.file && it.name ? it.file + '\n' + it.name + (it.at ? '\n' + it.at : '') : '-');   // 照合が 読む のは file と name だけ
    for (const j of [spotsJ, osmJ, lmJ, placesJ]) eat(JSON.stringify(j === undefined ? null : j));
    return (h >>> 0).toString(16) + ':' + (list ? list.length : 0);
  }
  function pinsFromPre(list, pre) {
    if (!pre || !Array.isArray(pre.pins)) return null;
    const out = [];
    for (const row of pre.pins) {
      const it = Array.isArray(row) ? list[row[0]] : null;
      if (!it || !it.file || !it.name || typeof row[1] !== 'number' || typeof row[2] !== 'number') return null;
      out.push({ file: it.file, name: it.name, lat: row[1], lng: row[2] });
    }
    return out;
  }
  function matchAll(...a) {   // 縦長の 町（nishio-go/tate/tate.js）では カードの 場所も 読みかえる（町に 無い 場所の カードは 出さない）
    const pins = matchAllReal(...a), t = window.NISHIO_TATE;
    return t ? pins.flatMap(p => { const q = t.fakeLL(p.lat, p.lng); return q ? [{ ...p, lat: q.lat, lng: q.lng }] : []; }) : pins;
  }
  function matchAllReal(list, spotsJ, osmJ, lmJ, placesJ, pre) {
    if (pre && typeof pre.sig === 'string') {
      try { if (pre.sig === pinSig(list, spotsJ, osmJ, lmJ, placesJ)) { const p = pinsFromPre(list, pre); if (p) return p; } } catch (e) { /* 下で 計算する */ }
    }
    return matchAllSlow(list, spotsJ, osmJ, lmJ, placesJ);
  }
  function matchAllSlow(list, spotsJ, osmJ, lmJ, placesJ) {
    const places = buildPlaces(spotsJ, osmJ, lmJ);
    const matched = new Map();
    const blocked = new Set();
    const nameOfFile = new Map();
    for (const it of list) if (it && it.file && it.name) nameOfFile.set(it.file, it.name);
    for (const it of list) {
      if (!it || !it.file || !it.name) continue;
      const name = it.name;
      if (Array.isArray(it.at)) { if (it.at.length === 2 && inNishio(it.at[0], it.at[1])) matched.set(it.file, { name, key: '', lat: it.at[0], lng: it.at[1], method: 'at' }); else blocked.add(it.file); continue; }   // at：撮った 所・住所を 確かめた 写真。空（[]）は 西尾の 外なので 置かない
      if (name.includes('直方')) continue;   // 直方市（福岡）の西尾郵便局など、西尾ではない同名を避ける
      if (/所在地は\s*不明/.test(name)) { blocked.add(it.file); continue; }   // 名前に「所在地は不明」と ある 写真は 置かない（保留）。同じ 名前の 店が 市外に あると そこへ 置かれて しまう（和食さと。店主 2026-12-06）
      let done = false, specificAmbiguous = false;
      for (const k of pdKeys(name)) {
        if (GENERIC.has(k)) continue;
        const coords = places.get(k);
        if (!coords || !coords.length) continue;
        const cs = clusterOf(coords);
        let place = null;
        if (cs.length === 1) place = cs[0][0];
        else {
          const inn = cs.filter(cl => inNishio(cl[0][0], cl[0][1]));
          if (inn.length === 1 && name.includes('西尾')) place = inn[0][0];
        }
        if (!place) { if (k.length >= 4) specificAmbiguous = true; continue; }   // このキーでは決められない。別のキーで決まるかもしれないので打ち切らない
        if (claimsNishio(name) && !inNishio(place[0], place[1])) { blocked.add(it.file); done = true; break; }   // 西尾の場所のはずが 座標が市外
        matched.set(it.file, { name, key: k, lat: place[0], lng: place[1], method: 'strict' });
        done = true; break;
      }
      if (done) continue;
      if (specificAmbiguous) { blocked.add(it.file); continue; }   // 具体的な名前が複数の場所に割れている写真は、広い包含では推測しない
      // 包含での照合：地名が写真の名前の中にある（名鉄西尾駅東口 → 名鉄西尾駅）／写真の名前が地名の中にある
      const c = coreOf(name);
      const hits = new Map();
      const oneSite = new Map();   // 候補の座標 → その名前の座標が 1つの施設にまとまっているか
      for (const [k, coords] of places) {
        // 4文字以上の地名に加え、3文字の駅名（福地駅・米津駅など）も候補にする
        if (((k.length >= 4) || (k.length >= 3 && k.endsWith('駅'))) && !GENERIC.has(k) && c.includes(k)) {
          const cs = clusterOf(coords);
          if (cs.length === 1) { hits.set(k, cs[0][0]); oneSite.set(cs[0][0], isOneSite(cs[0])); }
        }
      }
      if (!hits.size && c.length >= 4) {
        const containing = [];
        for (const k of places.keys()) if (k.includes(c)) containing.push(k);
        if (containing.length <= 3) for (const k of containing) {   // 大きな組織名（JA西三河など）は 施設を決めない
          const cs = clusterOf(places.get(k));
          if (cs.length === 1) { hits.set(k, cs[0][0]); oneSite.set(cs[0][0], isOneSite(cs[0])); }
        }
      }
      if (hits.size) {
        // いちばん長いキー（いちばん具体的な名前）を優先し、その長さで場所が1つに定まれば置く
        const maxLen = Math.max(...[...hits.keys()].map(k => k.length));
        const winners = [...hits.entries()].filter(([k]) => k.length === maxLen);
        if (new Set(winners.map(([, p]) => p[0] + ',' + p[1])).size === 1) {
          const [k, place] = winners[0];
          if (!(claimsNishio(name) && !inNishio(place[0], place[1]))) {
            matched.set(it.file, { name, key: k, lat: place[0], lng: place[1], method: 'contain', spot: place[2] === 0 && oneSite.get(place) === true });
          } else blocked.add(it.file);
        } else blocked.add(it.file);
      }
    }
    // 支店名を落とした照合で、違う支店の写真が同じ地点に来たら、その分は置かない（フカツ一色店と西尾本店など）
    const byPlace = new Map();
    for (const [f, v] of matched) {
      const pk = v.lat.toFixed(4) + ',' + v.lng.toFixed(4);
      if (!byPlace.has(pk)) byPlace.set(pk, []);
      byPlace.get(pk).push(f);
    }
    const reject = new Set();
    for (const fs of byPlace.values()) {
      const rems = new Map();
      for (const f of fs) {
        const v = matched.get(f), c = coreOf(nameOfFile.get(f)), k = v.key;
        if (v.method === 'strict' && c !== k && c.startsWith(k) && /(支店|本店|駅前店|店)$/.test(c.slice(k.length))) rems.set(f, c.slice(k.length));
      }
      if (new Set(rems.values()).size >= 2) for (const f of rems.keys()) reject.add(f);
    }
    for (const f of reject) matched.delete(f);
    // 包含の照合で、同じ候補に違う地区（〜町）の写真が来たら置かない（別店舗の取り違え防止）
    const groups = new Map();
    for (const [f, v] of matched) {
      if (v.method !== 'contain') continue;
      const gk = v.key + '|' + v.lat + '|' + v.lng;
      if (!groups.has(gk)) groups.set(gk, []);
      groups.get(gk).push(f);
    }
    const reject2 = new Set();
    for (const fs of groups.values()) {
      if (fs.length < 2) continue;
      const hints = new Set(fs.map(f => bracketsOf(nameOfFile.get(f)).filter(h => h.includes('町')).join('|')));
      // 名所（spots.json）の名前で決まり、その名前の座標が1つの施設にまとまっている写真は、地区の記載がないだけでは別の場所とみなさない（寺津八幡社の拝殿など）。
      // 記載のある地区が2つ以上に割れたときは、これまでどおり置かない
      if (fs.every(f => matched.get(f).spot)) hints.delete('');
      if (hints.size > 1) for (const f of fs) reject2.add(f);
    }
    for (const f of reject2) matched.delete(f);
    for (const f of reject) blocked.add(f);
    for (const f of reject2) blocked.add(f);
    addExpandedMatches(list, places, matched, blocked);
    addCoordinateMatches(list, matched, blocked, placesJ);
    return [...matched.entries()].map(([file, v]) => ({ file, name: v.name, lat: v.lat, lng: v.lng }));
  }
  /* ===== 地図に 出す 写真を えらんで 並べる（純粋関数） ===== */
  // 1か所に 何十枚も 積むと、道と まわりの 名所を かくして しまう（吉良吉田駅 21枚で 7段。店主「問題を修正」2026-12-01）。
  // 地図に 出すのは 1か所 4枚（2列 × 2段）まで。写真を 特大（マス 6.8個分）に した ので、6枚から 4枚に へらした（かたまりは 約 10×10マス）。
  // 5枚 以上 ある 場所は、日ごとに 出す 4枚を 1枚ずつ ずらして、ぜんぶの 写真に 順番が 回る ように する。
  // 照合の 結果（matchAll）は 変えない。出さない 写真も、一覧（photodots.html）と ドット絵帳には 出る
  const STACK_MAX = 4;
  const PHOTO_TILES = 8.5;   // 写真の 1枚の 大きさ（マス）。前は 6.8。「一目でわかるドット絵に・大きく」（店主 2026-12-02/03）で さらに拡大
  // 同時に 画面へ 出る 写真は、いちばん近い 名所の 1枚だけ（店主指示 2026-12-02：大きな写真が 何枚も 重なって 地図を 覆って いた）。
  // 積み重ねの ずれ（dx,dy）も 含めた 位置で、いま いる所（マス）から いちばん近い 1枚を 選ぶ。出す 写真を 決めるだけの 純粋関数
  function nearestPin(pins, x, y) {
    let best = null, bestD2 = Infinity;
    for (const p of pins || []) {
      if (!p || !p.tile) continue;
      const dx = p.tile.x + (p.dx || 0) - x, dy = p.tile.y + (p.dy || 0) - y, d2 = dx * dx + dy * dy;
      if (d2 < bestD2) { bestD2 = d2; best = p; }
    }
    return best;
  }
  // 写真の 描く 大きさ（canvas の px）。特大（マス 6.8個分）が 基本だが、画面を 覆わないよう
  // はば 45%・高さ 60% を 上限に する（店主指示 2026-12-02）。写真は 正方形のまま（ゆがめない）
  const PHOTO_MAX_W = 0.55, PHOTO_MAX_H = 0.68;   // 画面を 覆いすぎない 上限（幅 55%・高さ 68%）。スマホでも 写真の 大きさが 効くように 緩めた
  function photoPx(T, kx, ky, cw, ch) {
    const s = Math.min(T * PHOTO_TILES * kx, T * PHOTO_TILES * ky, cw * PHOTO_MAX_W, ch * PHOTO_MAX_H);
    return { w: s, h: s };
  }
  // 地図と ドット絵帳には 小さい 絵（photodots-s/<名前>.webp。長い 辺 480px・1枚 およそ 45KB）を 読む。もとの 絵は 1枚 平均 1.4MB で、
  // スマホの 回線では 出る までが おそい（2026-12-03 設計の 見直し 1番）。小さい 絵が 無い（あとから 足された 写真）・読めない（WebP を 読めない 古い 端末）ときは、
  // 1回 だけ もとの 絵に 切りかえる。もとの 絵も 読めなければ 今まで どおり 出さない
  const smallURL = file => 'nishio-go/photodots-s/' + String(file).replace(/\.[^.]+$/, '') + '.webp';
  const fullURL = file => 'nishio-go/photodots/' + file;
  function loadLight(img, file) {
    let fell = false;
    img.addEventListener('error', () => { if (!fell) { fell = true; img.src = fullURL(file); } });
    img.src = smallURL(file);
  }
  // 近くの 写真の うち、読みこみを はじめる 分（近い 順に PRELOAD_MAX 枚）。[きょりの 2乗, 写真] の 並びを 受けて、写真 だけ 返す（純粋関数）
  const PRELOAD_MAX = 8;
  function preloadPick(near) {
    return (near || []).slice().sort((a, b) => a[0] - b[0]).slice(0, PRELOAD_MAX).map(e => e[1]);
  }
  const dayNumber = () => Math.floor((Date.now() + 9 * 3600 * 1000) / 86400000);   // 日本時間の 日の 通し番号
  function layoutPins(pins, day) {
    const groups = new Map();
    for (const p of pins) {
      const pk = p.lat.toFixed(4) + ',' + p.lng.toFixed(4);
      if (!groups.has(pk)) groups.set(pk, []);
      groups.get(pk).push(p);
    }
    const out = [];
    for (const g of groups.values()) {
      const n = g.length, show = Math.min(n, STACK_MAX), start = n > STACK_MAX ? ((day % n) + n) % n : 0;
      for (let j = 0; j < show; j++) {
        const p = g[(start + j) % n];
        out.push({ file: p.file, name: p.name, lat: p.lat, lng: p.lng, dx: ((j % 2) - 0.5) * 3.0, dy: -Math.floor(j / 2) * 3.2, tile: null });
      }
    }
    return out;
  }
  window.nishioPhotoDotsMap = { matchAll, matchAllSlow, pinSig, buildPlaces, layoutPins, STACK_MAX, nearestPin, photoPx, smallURL, fullURL, loadLight, preloadPick, PRELOAD_MAX };

  // 表（JSON）は 1回 だけ 取る：ページが 先に 取りはじめた 表（window.__nsgWarm。字の まま。gotouchi-cards.js と 同じ）が あれば 使う。
  // 前は ドット絵帳・地図・ご当地カードが べつべつに 取り、photodots.json（1.6MB）を 1回の 起動で 3回 取って いた（実プレイ検証 #023）。無い・読めない ときは 自分で 取る
  const fetchJ = u => fetch(u).then(r => (r.ok ? r.json() : null)).catch(() => null);
  const warmJ = u => { const w = window.__nsgWarm && window.__nsgWarm[u]; return w && typeof w.then === 'function' ? w.then(t => (t == null ? fetchJ(u) : JSON.parse(t))).catch(() => fetchJ(u)) : fetchJ(u); };

  /* ===== ドット絵帳への追加（従来どおり） ===== */
  const grid = document.getElementById('dotGrid');
  if (grid && !document.getElementById('photoDots')) {
    warmJ('nishio-go/photodots.json').then(list => {
      if (!Array.isArray(list) || !list.length) return;
      // きろくは隠れたまま始まるのに、起動時に全件（2,500枚超）ぶんの figure/img/figcaption を
      // 作っていた。きろくを開いてドット絵帳に近づいたとき初めて1回だけ作る（2026-12-10）。
      // 「開いた瞬間」にしないのは、レベルのボタンが開いてすぐバッジへ飛ぶため
      // （上に写真ドット帳が差し込まれると着地がずれる）。見た目・並び・枚数は従来どおり
      let built = false;
      const buildOnce = () => {
      if (built) return;
      built = true;
      const h = document.createElement('h3');
      h.id = 'photoDots';
      h.textContent = '📷 写真ドット ';
      const sm = document.createElement('small');
      sm.textContent = list.length + '枚';
      h.appendChild(sm);
      const note = document.createElement('p');
      note.className = 'note';
      note.textContent = '西尾の写真から作ったドット絵。これから ふえていく';
      const box = document.createElement('div');
      box.className = 'dot-grid';
      for (const it of list) {
        if (!it || !it.file) continue;
        const fig = document.createElement('figure');
        const img = document.createElement('img');
        img.alt = it.name || '';
        img.width = 96; img.height = 96; img.loading = 'lazy'; img.decoding = 'async';
        loadLight(img, it.file);   // src は lazy/async のあと（先だと読み込みが始まってしまう）
        const cap = document.createElement('figcaption');
        cap.textContent = it.name || it.caption || '';
        fig.appendChild(img); fig.appendChild(cap);
        box.appendChild(fig);
      }
      grid.after(h, note, box);
      };
      const panel = document.getElementById('panel-log');
      if (typeof IntersectionObserver === 'function' && panel) {
        const io = new IntersectionObserver(entries => {
          if (!entries.some(e => e.isIntersecting)) return;
          io.disconnect();
          buildOnce();
        }, { root: panel, rootMargin: '800px' });
        io.observe(grid);
      } else buildOnce();   // 古い端末は従来どおりすぐ作る
    }).catch(() => { /* 読めなければ何もしない */ });
  }

  /* ===== 歩く地図への重ね描き ===== */
  function initPhotoMap() {
    const view = document.getElementById('pxView');
    const base = document.getElementById('pxCanvas');
    if (!view || !base || typeof fetch !== 'function') return;
    const J = warmJ;
    Promise.all([J('nishio-go/photodots.json'), J('nishio-go/spots.json'), J('nishio-go/osm-spots.json'), J('nishio-go/landmarks.json'), J('nishio-go/photodot-places.json'), J('nishio-go/photodot-pins.json')])
      .then(([list, spotsJ, osmJ, lmJ, placesJ, preJ]) => {
        if (!Array.isArray(list) || !list.length) return;
        let pins = null;
        try { pins = matchAll(list, spotsJ, osmJ, lmJ, placesJ, preJ); } catch (e) { pins = null; }
        if (!pins || !pins.length) return;
        startOverlay(base, pins);
      })
      .catch(() => { /* 読めなければ何もしない */ });
  }
  function startOverlay(base, pins) {
    const cv = document.createElement('canvas');
    cv.id = 'photoDotsMap';
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block;pointer-events:none;image-rendering:pixelated';
    base.after(cv);
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    // 同じ場所の写真は、少しずつずらして並べる。地図に出すのは 1か所 STACK_MAX 枚まで（残りは 一覧で 見る）
    pins = layoutPins(pins, dayNumber());
    let born = -1;   // 待つ 時間は、見えて いる 最初の こま から 数える（うらの タブで 開いた ときは 絵が 動かない のに 時間 だけ 進み、もどった とたん 8枚 読んで いた）
    const CARDS_WAIT_MS = 3000;
    const cardsComing = () => !!(window.nishioGotouchiCards || (window.__nsgWarm && !window.__nsgLazyDone));
    const imgs = new Map();
    const imgFor = p => {
      if (!imgs.has(p.file)) {
        const im = new Image();
        loadLight(im, p.file);
        imgs.set(p.file, im);
      }
      return imgs.get(p.file);
    };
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
        const T = Math.abs(b.x - a.x);   // 1マスの画面の大きさ（px）
        if (!(T > 2)) return;
        const kx = cv.width / r.width, ky = cv.height / r.height;
        const { w, h } = photoPx(T, kx, ky, cv.width, cv.height);   // 写真の大きさ：特大（マス約6.8個分）が基本。画面を覆わない上限つき（店主指示 2026-12-02）
        ctx.imageSmoothingEnabled = false;
        // 同時に出す写真は、いちばん近い名所の1枚だけ（店主指示 2026-12-02：何枚も重なって地図を覆っていた）。
        // 近くの写真の読み込みだけ 先に すすめる（出すのは その中の 1枚）
        // 読みこむ 写真は 近い 順に PRELOAD_MAX 枚 まで（実プレイ検証 #141）：前は 80マス 以内の 写真を ぜんぶ 読んで いて、
        // 西尾駅の まわり では 開いた だけで 134枚・5.8MB（出すのは その 中の 1枚 だけ）。ご当地カードの 印が 出て いる 間（nsgCardsOn）は
        // この 層は 何も 描かない ので、新しく 読みはじめない（カードの 層が 自分で 近い 6枚を 読む）。出す 1枚の えらび方・場所・大きさは 変えない
        // カードの 部品（gotouchi-cards.js）が 来て いる・これから 来る（ページが 部品を 順に 読んで いる とちゅう）ときは、印が 出る（nsgCardsOn）まで
        // CARDS_WAIT_MS だけ 待つ：この 層の ほうが 先に 動きだし、すぐ 使わなく なる 8枚を 読んで いた。待っても 印が 出ない とき（カードが 動かない）は 今まで どおり 写真を 出す
        if (born < 0) born = performance.now();
        const quiet = !!window.nsgCardsOn || (cardsComing() && performance.now() - born < CARDS_WAIT_MS);
        const ready = [];
        const nearPins = [];
        for (const p of pins) {
          if (window.nsgCardGot && window.nsgCardGot(p.file)) continue;   // 取った カードの ドット絵は 出さない（店主 2026-12-08）
          if (!p.tile) p.tile = P.toTile(p.lat, p.lng);
          const ddx = p.tile.x + p.dx - roll.x, ddy = p.tile.y + p.dy - roll.y;
          if (ddx * ddx + ddy * ddy > 80 * 80) continue;   // 遠い写真は まだ読み込まない
          if (!quiet) nearPins.push([ddx * ddx + ddy * ddy, p]);   // 読まない 間は ためない（こま ごとに 配列を 作って すてない）
        }
        if (!quiet) for (const p of preloadPick(nearPins)) {
          const im = imgFor(p);
          if (im.complete && im.naturalWidth) ready.push(p);
        }
        if (window.nsgCardsOn) return;   // ご当地カードの 印が 出て いる 間は 写真を 出さない（同じ 絵が カードで 出る。山を ほぐした あと 置き場が ずれて 2つ 出て いた。店主 2026-12-10「順番に 改善して」）
        const pick = nearestPin(ready, roll.x, roll.y);
        if (!pick) return;
        const im = imgFor(pick);
        const q = P.tileToClient(pick.tile.x + pick.dx - 0.5, pick.tile.y + pick.dy - 0.5);
        const cx = (q.x - r.left) * kx, cy = (q.y - r.top) * ky;
        if (cx < -w || cx > cv.width + w || cy < -h || cy > cv.height + h) {
          // いちばん近い写真が画面の外にあるときは、画面の端っこに小さく出して そちらへ転がれば会えることを知らせる（1枚だけ・文字なし。45マス以内だけ）
          const ddx = pick.tile.x + pick.dx - roll.x, ddy = pick.tile.y + pick.dy - roll.y;
          if (ddx * ddx + ddy * ddy >= 45 * 45) return;
          const ew = T * 1.3 * kx, eh = T * 1.3 * ky, m = ew * 0.75;
          const ex = Math.max(m, Math.min(cv.width - m, cx));
          const ey = Math.max(m, Math.min(cv.height - m, cy));
          const pad = ew * 0.06;
          ctx.fillStyle = 'rgba(0,0,0,0.25)';
          ctx.fillRect(ex - ew / 2 - pad + ew * 0.04, ey - eh / 2 - pad + eh * 0.05, ew + pad * 2, eh + pad * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(ex - ew / 2 - pad, ey - eh / 2 - pad, ew + pad * 2, eh + pad * 2);
          ctx.drawImage(im, ex - ew / 2, ey - eh / 2, ew, eh);
          return;
        }
        const pad = w * 0.05;
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        ctx.fillRect(cx - w / 2 - pad + w * 0.04, cy - h - pad + h * 0.05, w + pad * 2, h + pad * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(cx - w / 2 - pad, cy - h - pad, w + pad * 2, h + pad * 2);
        ctx.drawImage(im, cx - w / 2, cy - h, w, h);
      } catch (e) { /* 重ね描きで失敗しても ゲームは止めない */ }
    }
    requestAnimationFrame(frame);
  }
  initPhotoMap();
})();
