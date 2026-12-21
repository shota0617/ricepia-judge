// まちの 版（岡崎・安城・碧南）の「アルバム」の 足し（運営者の 500案の「アルバム」から 4つ：no.107・113・118・123）。
// ・no.107 ここへ 行く：アルバムの 中の 名所（カードを 持って いる 名所・めぐり帳の ます）から、その 名所を 行き先に して アルバムを とじる。
//   行き先は 行き先の 表（#destination）を えらんだ とき と 同じ 道（表の 値を 変えて change を 起こす＝各版の game.js の selectGoal）。お米は 動かさない（歩くのは 遊ぶ 人）。
//   行き先の 表に 無い 場所（名所の 表に 無い 場所）には 出さない
// ・no.113 あと 少し：あと 1枚で その 名所の カードが そろう 名所を 3か所 まで（名前と n/N）。押すと 上と 同じ「ここへ 行く」。無ければ 出さない
//   上の 欄（あと 少し・きょう／この 7日・証）は めぐり帳の 切りかえ だけ に 出す
// ・no.118 きょう・この 7日：カードの 記録（あつめた日）と さんぽの 記録（着いた 時刻）から 数える 1行。新しい 保存は 持たない（日の 記録が 無い カードは 数えない）
// ・no.123 ぜんぶ 集めた 証：その まちの カードを ぜんぶ 持って いる とき、アルバムの いちばん 上に 証の 欄（まちの 名前・そろった 日・枚数）。字は DOM（絵の 中に 字は 入れない・外の 絵なし・通信なし）。
//   窓では ない・遊んで いる 間は 出さない（アルバムの 中 だけ）
// ・地図に 置いて いない カード（2026-12-14。岡崎：302枚の うち 63枚）：台帳には あるが 置き場が 無く、歩いても 取れない。アルバムには「？」で のって いた。
//   数える のは「地図で 取れる か、もう 持って いる カード」だけ（あと 少し・証・めぐり帳の ますの 枚数）。取れない カードの ますは うすく して（読み上げ用の 名前も 付ける）、下に 1行 ことわる（上の 数との 差を 1行で 言う：「302枚の うち 63枚は 地図に 出て いません」）。うすく する のは 絵 だけ（字は こい まま）。
//   この 数え方を する のは、名所の 表（spots.json）と 座標の 表（photodot-places.json）が 読めた と 確かめられた とき だけ（Resource Timing の 記録を 読む。自分では 何も 取りに 行かない）。
//   確かめられない（記録が 無い・読めなかった・古い ブラウザ）・取れる カードが 1枚も 無い（置き場が まだ 来て いない）ときは 何も しない＝前と 同じ（台帳の 枚数で 数える・ことわりも うすい ますも 無い）。
//   上の「あつめた ○ / ○枚」・切りかえ・分類の 数（カードの 部品が 書く。台帳の 枚数）は さわらない。持って いる カードは へらさない・そろって いた 名所は そろった まま
// カードの 部品（gotouchi-cards.js）は さわらない：アルバム（#gcDex）が 塗り直された あとに 足す（city-cards.js と 同じ やり方）。読む のは nishioGotouchiCards.cityCards（カードの 表・取った 順・取った 日・開いて いる カード）だけ。
// 保存は しない。カードの 記録・さんぽの 記録が 無い・こわれて いる・古い ときは、その 欄が 出ない だけ（遊びも アルバムも 今まで どおり）。
// 西尾・蒲郡・高浜・幸田 では 読みこまない（読んでも この 3つの 版 で なければ 何も しない）
window.nsgCityAlbum = (() => {
  'use strict';
  const CITIES = ['okazaki', 'anjo', 'hekinan'];
  const NEAR_CAP = 3;        // 「あと 少し」に 出す 名所の 数
  const WEEK = 7;            // 「この 7日」：きょうを 入れて 7日
  const JST = 9 * 3600 * 1000, DAY = 86400000;
  const GO_TEXT = '🏁 ここへ 行く';
  const NEAR_HEAD = '★ あと 1枚';   // 文字を 削る（運営者の声「文字は削れるだけ削って」2026-12-21）
  const BAD_KEY = k => k === '__proto__' || k === 'constructor' || k === 'prototype';

  /* ===== 純粋関数（画面・保存に さわらない） ===== */
  // 日の 番号（日本時間で 数えた 日。カードの 記録と 同じ 数え方）
  function jstDay(ms) { return Math.floor(((typeof ms === 'number' && isFinite(ms) ? ms : Date.now()) + JST) / DAY); }
  // 日の 番号 →「2026年12月13日」。数で ない・2024〜2100年の 外（こわれた 記録）は ''
  function dayText(day) {
    if (typeof day !== 'number' || !isFinite(day) || day <= 0) return '';
    const t = new Date(Math.floor(day) * DAY), y = t.getUTCFullYear();
    if (!(y >= 2024 && y <= 2100)) return '';
    return y + '年' + (t.getUTCMonth() + 1) + '月' + t.getUTCDate() + '日';
  }
  const okCard = c => !!c && typeof c.file === 'string' && !!c.file;
  const whenFn = w => (typeof w === 'function' ? w : f => (w && typeof w === 'object' && !BAD_KEY(f) && Object.prototype.hasOwnProperty.call(w, f) ? w[f] : undefined));
  // 名所の 名前 → 行き先に できる 名所（名所の 表に ある もの）。無ければ null
  function spotOf(place, spots) {
    const name = typeof place === 'string' ? place : '';
    if (!name) return null;
    return (Array.isArray(spots) ? spots : []).find(s => s && typeof s.id === 'string' && s.id && s.name === name) || null;
  }
  // 地図で 取れる カードか：置き場（tile）が 決まって いる か、置く 場所（lat・lng）を 持って いる（gotouchi-cards.js は lat・lng の ある カード だけ を 地図に 置く。無い カードは アルバムに のる だけ で 取れない）
  const fin = v => typeof v === 'number' && isFinite(v);
  function takeable(c) { return !!c && ((!!c.tile && typeof c.tile === 'object' && fin(c.tile.x) && fin(c.tile.y)) || (fin(c.lat) && fin(c.lng))); }
  // 数える カードか：地図で 取れる か、もう 持って いる（地図に 置いて いない カードは 歩いても 取れない ので 数えない。持って いる カードは へらさない）
  const counted = (c, has) => takeable(c) || has.has(c.file);
  // 置き場の 表が 読めたか（Resource Timing の 記録から。画面・通信に さわらない）：perf は performance（無ければ false）。ed は 版の 名前。
  // <版>-go/ の spots.json と photodot-places.json の 記録が どちらも あって、どの 記録も「読めた」と 分かる とき だけ true。
  // 読めた：responseStatus が 200（304＝手元の 写しを 使った）。responseStatus が 無い ブラウザ では 大きさ（decodedBodySize・encodedBodySize・transferSize）の どれかが 0 より 大きい。
  // 記録が 無い（記録の 入れ物が 空に された・あふれた）・404 など・performance が 無い → false（確かめられない ときは 数え方を 変えない）
  const LOAD_FILES = ['spots.json', 'photodot-places.json'];
  function entryOk(e) {
    if (!e) return false;
    const st = e.responseStatus;
    if (typeof st === 'number' && st > 0) return st === 200 || st === 304;
    return [e.decodedBodySize, e.encodedBodySize, e.transferSize].some(n => typeof n === 'number' && n > 0);
  }
  function tableLoaded(perf, ed) {
    if (typeof ed !== 'string' || !ed) return false;
    let list = null;
    try { list = perf && typeof perf.getEntriesByType === 'function' ? perf.getEntriesByType('resource') : null; } catch (e) { list = null; }
    if (!list || typeof list.length !== 'number') return false;
    const path = e => (e && typeof e.name === 'string' ? e.name.split('#')[0].split('?')[0] : '');
    return LOAD_FILES.every(f => { const hit = Array.from(list).filter(e => path(e).endsWith('/' + ed + '-go/' + f)); return hit.length > 0 && hit.every(entryOk); });
  }
  // 数え方を 変えて よいか：置き場の 表が 読めた（honest）＋ 取れる カードが 1枚 でも ある（1枚も 無い のは「置き場が まだ 来て いない」＝取れない カード では ない）
  const honestOn = (cards, honest) => honest === true && (Array.isArray(cards) ? cards : []).some(c => okCard(c) && takeable(c));
  // 名所 ごとの カードの 数（アルバムの めぐり帳と 同じ 数え方：名所カード だけ）。[{ place, total, got, miss, can, left }]（カードの 表の 順。miss：まだの カードの さいごの 1枚）
  // can：数える カードの 枚数（取れる か 持って いる）。left：まだの カードの うち 地図で 取れる さいごの 1枚（無ければ null）。total は 台帳の 枚数の まま
  // honest が true で ない（置き場の 表が 読めた と 確かめられない）・取れる カードが 1枚も 無い ときは 前と 同じ：can＝total
  function placeCounts(cards, got, honest) {
    const hon = honestOn(cards, honest);
    const has = new Set(Array.isArray(got) ? got : []), rows = new Map();
    for (const c of Array.isArray(cards) ? cards : []) {
      if (!okCard(c) || !c.meisho || typeof c.place !== 'string' || !c.place) continue;
      let r = rows.get(c.place);
      if (!r) { r = { place: c.place, total: 0, got: 0, miss: null, can: 0, left: null }; rows.set(c.place, r); }
      r.total++;
      if (!hon || counted(c, has)) r.can++;
      if (has.has(c.file)) r.got++; else { r.miss = c; if (takeable(c)) r.left = c; }
    }
    return [...rows.values()];
  }
  // 地図に 置いて いない カード：{ n, can, files }。n：取れない・持って いない カードの 枚数。can：数える カードの 枚数。files：取れない カードの ファイル名（Set）
  // honest が true で ない・取れる カードが 1枚も 無い ときは n＝0（何も ことわらない）
  function heldBack(cards, got, honest) {
    const hon = honestOn(cards, honest);
    const has = new Set(Array.isArray(got) ? got : []), files = new Set(), ok = new Set();
    for (const c of Array.isArray(cards) ? cards : []) { if (!okCard(c)) continue; if (!hon || counted(c, has)) ok.add(c.file); else files.add(c.file); }
    for (const f of ok) files.delete(f);   // 同じ ファイルが 2行 あって 片方が 取れる なら 取れる
    return { n: files.size, can: ok.size, files };
  }
  // 1行の ことわり（めぐり帳 と ほかの 切りかえ）。取れない カードが 無ければ ''
  function heldText(h, tab) {
    if (!h || !(h.n > 0)) return '';
    const head = (h.n + h.can) + '枚の うち ' + h.n + '枚は 地図に 出て いません';   // 上の「あつめた ○ / ○枚」（台帳の 枚数）との 差を ここで 言う
    return tab === 'book' ? head + '（名所の 枚数にも 数えて いません）。いま 集められる のは ' + h.can + '枚'
      : head + '（うすい ます）。いま 集められる のは ' + h.can + '枚';
  }
  // うすい ますの 読み上げ用の 名前（前の 名前・カードの 番号の うしろに 付ける）
  const OFF_LABEL = '地図に 出て いない カード（いまは 集められません）';
  function offLabel(before) { const b = typeof before === 'string' ? before.trim() : ''; return b.includes(OFF_LABEL) ? b : (b ? b + '。' : '') + OFF_LABEL; }
  // めぐり帳の ますの 字（「🏁 ✓ 3/134枚」）を、数える 枚数で 書き直す：{ text, done }。変える 所が 無ければ null（字は その まま）
  function bookLabel(text, r) {
    if (typeof text !== 'string' || !r || !(r.can > 0) || !(r.can < r.total)) return null;
    const m = /(\d+)\/(\d+)枚/.exec(text);
    if (!m || +m[1] !== r.got || (+m[2] !== r.total && +m[2] !== r.can)) return null;   // カードの 部品の 数と 合わない ときは さわらない
    const done = r.got >= r.can;
    let t = text.slice(0, m.index) + r.got + '/' + r.can + '枚' + text.slice(m.index + m[0].length);
    if (done) t = t.replace('✓ ', '🏅 ');
    return { text: t, done };
  }
  // あと 少し：カードが 2枚 以上 ある 名所で、あと 1枚で そろう もの（1枚も 持って いない 名所は 出さない）。行き先に できる 名所 だけ。
  // 数える のは 地図で 取れる か 持って いる カード だけ（置き場の 無い カードが まざる 名所も、のこりの 取れる 1枚で そろう なら 出す。n/N の N も 数える 枚数）。
  // のこりが 地図で 取れない カード だけ の 名所は 出さない（行っても そろわない）。
  // 近い 順（距離が 分からない 名所は うしろ。同じ なら 名所の 表の 順）に cap か所 まで。[{ id, place, got, total, m }]（m：距離 m。分からなければ -1）
  function nearly(cards, got, spots, cap, me, dist, honest) {
    const list = Array.isArray(spots) ? spots : [], out = [];
    for (const r of placeCounts(cards, got, honest)) {
      if (r.can < 2 || r.got !== r.can - 1 || !r.left) continue;
      const s = spotOf(r.place, list);
      if (!s) continue;
      let m = NaN;
      try { if (me && typeof dist === 'function') m = dist(me, s); } catch (e) { m = NaN; }
      out.push({ id: s.id, place: r.place, got: r.got, total: r.can, m: typeof m === 'number' && isFinite(m) ? Math.round(m) : -1, i: list.indexOf(s) });
    }
    const far = r => (r.m < 0 ? Infinity : r.m);
    out.sort((a, b) => (far(a) === far(b) ? 0 : far(a) < far(b) ? -1 : 1) || a.i - b.i);
    const n = typeof cap === 'number' && cap >= 0 ? cap : NEAR_CAP;
    return out.slice(0, n).map(r => ({ id: r.id, place: r.place, got: r.got, total: r.total, m: r.m }));
  }
  // きょう・この 7日：{ cardsToday, cardsWeek, placesToday, placesWeek }。
  // カード：いまの 表に ある・持って いる カードで、あつめた日の 記録が ある もの（先の 日＝時計が ずれた 記録 は 数えない）。
  // 名所：さんぽの 記録の 着いた 時刻（t）。名所の 表に ある 名所 だけ
  function recent(cards, got, when, visits, spots, today) {
    const out = { cardsToday: 0, cardsWeek: 0, placesToday: 0, placesWeek: 0 };
    if (typeof today !== 'number' || !isFinite(today)) return out;
    const w = whenFn(when), has = new Set(Array.isArray(got) ? got : []), seen = new Set(), from = today - (WEEK - 1);
    for (const c of Array.isArray(cards) ? cards : []) {
      if (!okCard(c) || !has.has(c.file) || seen.has(c.file)) continue;
      seen.add(c.file);
      let d;
      try { d = w(c.file); } catch (e) { d = undefined; }
      if (typeof d !== 'number' || !isFinite(d)) continue;
      d = Math.floor(d);
      if (d > today || d < from) continue;
      out.cardsWeek++;
      if (d === today) out.cardsToday++;
    }
    const v = visits && typeof visits === 'object' ? visits : {}, ids = new Set();
    for (const s of Array.isArray(spots) ? spots : []) {
      if (!s || typeof s.id !== 'string' || BAD_KEY(s.id) || ids.has(s.id)) continue;
      ids.add(s.id);
      const x = Object.prototype.hasOwnProperty.call(v, s.id) ? v[s.id] : null, t = x && typeof x === 'object' ? x.t : NaN;
      if (typeof t !== 'number' || !isFinite(t) || t <= 0) continue;
      const d = jstDay(t);
      if (d > today || d < from) continue;
      out.placesWeek++;
      if (d === today) out.placesToday++;
    }
    return out;
  }
  // 1行の 字（[きょうの 分, この 7日の 分]）。どれも 0 の ときは []（出さない）
  function recentParts(r) {
    if (!r || !(r.cardsWeek > 0 || r.placesWeek > 0)) return [];
    return ['きょう：カード ' + r.cardsToday + '枚・名所 ' + r.placesToday + 'か所', 'この ' + WEEK + '日：カード ' + r.cardsWeek + '枚・名所 ' + r.placesWeek + 'か所'];
  }
  // ぜんぶ 集めたか：{ done, n, day }。day：そろった 日（持って いる カードの あつめた日の いちばん あと）。日の 記録が 1枚 でも 無い・こわれて いる ときは 0（日は 出さない・作らない）。
  // today（きょうの 日の 番号）が あって、そろった 日が それ より 先（時計が ずれた 記録）の ときも 0。
  // 「ぜんぶ」は 数える カード（地図で 取れる か 持って いる）ぜんぶ。地図に 置いて いない カードは 入れない（入れると いつまでも そろわない）
  // honest が true で ない・取れる カードが 1枚も 無い ときは 前と 同じ（台帳の カード ぜんぶ）
  function complete(cards, got, when, today, honest) {
    const has = new Set(Array.isArray(got) ? got : []), w = whenFn(when), hon = honestOn(cards, honest);
    const every = (Array.isArray(cards) ? cards : []).filter(okCard), list = hon ? every.filter(c => counted(c, has)) : every;
    const files = [...new Set(list.map(c => c.file))];
    if (!files.length || !files.every(f => has.has(f))) return { done: false, n: files.length, day: 0 };
    let day = 0;
    for (const f of files) {
      let d;
      try { d = w(f); } catch (e) { d = undefined; }
      if (!dayText(d)) { day = 0; break; }
      if (d > day) day = Math.floor(d);
    }
    if (fin(today) && day > today) day = 0;
    return { done: true, n: files.length, day };
  }
  // 証の 字（[見出し, まち, 枚数, 日]。日の 記録が 無ければ 日は ''）
  function certParts(city, c, held) {
    if (!c || !c.done) return [];
    const name = typeof city === 'string' ? city.trim() : '';
    return ['ぜんぶ 集めた 証', name ? name + 'の ご当地カード' : 'ご当地カード', held > 0 ? 'いま 集められる ' + c.n + '枚 ぜんぶ' : 'ぜんぶで ' + c.n + '枚', c.day ? dayText(c.day) + 'に そろいました' : ''];
  }
  // 大きな カードに「ここへ 行く」を 出すか：その カードの 名所が 行き先に できて、その 名所の カードを 1枚 でも 持って いる か、めぐり帳（名前の 見えて いる ます）から 開いた とき。
  // 出す なら 名所の id。出さない なら ''（まだの カードの 名前を ボタンで 明かさない）
  function showGo(card, cards, got, spots, tab) {
    if (!okCard(card) || typeof card.place !== 'string' || !card.place) return '';
    const s = spotOf(card.place, spots);
    if (!s) return '';
    if (tab === 'book') return s.id;
    const has = new Set(Array.isArray(got) ? got : []);
    return (Array.isArray(cards) ? cards : []).some(c => okCard(c) && c.place === card.place && has.has(c.file)) ? s.id : '';
  }
  // 行き先の 表（select）で id を えらぶ：表を 押して えらんだ とき と 同じ（値を 変えて change）。えらべた とき だけ true。
  // 表が 無い・まだ 使えない・その 行が 無い（しぼりで 外して ある 行は guide.ensure で もどす）・押せない 行 の ときは 何も しないで false
  function pick(select, id, guide) {
    if (!select || select.disabled || typeof id !== 'string' || !id) return false;
    try { if (guide && typeof guide.ensure === 'function') guide.ensure(select, id); } catch (e) { /* しぼりの 部品が こけても 表に ある 行は えらべる */ }
    const o = Array.from(select.options || []).find(x => x && x.value === id);
    if (!o || o.disabled) return false;
    select.value = id;
    if (select.value !== id) return false;
    const ev = typeof Event === 'function' ? new Event('change', { bubbles: true }) : { type: 'change' };
    select.dispatchEvent(ev);
    return true;
  }

  const CSS = `#gcDex.gd-city .gd-grid{overflow-anchor:none}
#gcDex .ca-top{grid-column:1/-1;min-width:0;display:flex;flex-direction:column;gap:6px;font-size:.8rem;line-height:1.5;color:#3d3828}
#gcDex .ca-cert{border:3px double #8a6714;border-radius:10px;background:#fffdf4;padding:10px 12px;text-align:center;overflow-wrap:anywhere}
#gcDex .ca-cert b,#gcDex .ca-cert span{display:block}
#gcDex .ca-cert b{font-size:.95rem;color:#0d2b5c;letter-spacing:.06em}
#gcDex .ca-cert .ca-city{font-size:1.1rem;font-weight:700;color:#3d3828}
#gcDex .ca-near{background:#fffdf4;border:1px solid #ddd5ba;border-radius:10px;padding:6px 10px 8px;min-width:0}
#gcDex .ca-near b{display:block;margin-bottom:4px}
#gcDex .ca-near .ca-row{display:flex;flex-wrap:wrap;gap:6px}
#gcDex .ca-recent{margin:0;padding:0 2px;color:#5a5340;overflow-wrap:anywhere}
#gcDex .ca-recent span{display:inline-block;margin-right:1em}
#gcDex button.ca-go{min-height:44px;min-width:44px;max-width:100%;white-space:normal;overflow-wrap:anywhere;line-height:1.25}
#gcDex .ca-near button.ca-go{flex:1 1 auto;text-align:left}
#gcDex .gd-nocard.ca-has .gd-ekino{aspect-ratio:auto;flex:1 1 auto;min-height:56px}
#gcDex .gd-nocard button.ca-go{width:100%;margin-top:4px;padding:2px 4px;font-size:.72rem}
#gcDex .gd-cell.ca-off>:not(.gc-no){opacity:.45}
#gcDex .ca-held{grid-column:1/-1;min-width:0;margin:0;padding:0 2px;font-size:.78rem;line-height:1.5;color:#5a5340;overflow-wrap:anywhere}`;

  /* ===== ここから 画面（3つの 版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED0 = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' ? W.NSG_EDITION.id : '';
  const ED = CITIES.includes(ED0) ? ED0 : '';
  let goN = 0;               // 確かめ用：「ここへ 行く」で 行き先に した 回数
  const game = () => (W && W.nishioGo) || null;
  const cardsApi = () => (W && W.nishioGotouchiCards) || null;
  const api = () => { const g = cardsApi(); return g && g.cityCards ? g.cityCards : null; };
  const spotsNow = () => { const G = game(); return G && Array.isArray(G.spots) ? G.spots : []; };
  const selectEl = () => (doc && doc.getElementById ? doc.getElementById('destination') : null);
  const cityName = () => { const r = W && W.NSG_EDITION && W.NSG_EDITION.region; return r && typeof r.name === 'string' ? r.name : ''; };
  // 行き先の 表が 使える 間 だけ ボタンを 出す（名所の 表が まだ・読めなかった ときは 出さない）
  const canGo = () => { const s = selectEl(); return !!(s && !s.disabled && spotsNow().length); };

  // 「ここへ 行く」：行き先に して アルバムを とじる。行き先が 変えられなかった ときは とじない で 知らせる。お米は 動かさない
  function goTo(id) {
    try {
      const G = game();
      if (!G || !spotsNow().some(s => s && s.id === id)) return false;
      const at = () => !!(G.guide && G.guide.id === id);
      if (!at()) pick(selectEl(), id, W.nsgCityGuide);   // もう 行き先 なら 表は さわらない（とじる だけ）
      if (!at()) { try { if (typeof G.toast === 'function') G.toast('行き先を 変えられませんでした'); } catch (e) { /* noop */ } return false; }
      goN++;
      const C = cardsApi();
      if (C && typeof C.close === 'function') C.close();
      focusLater();
      return true;
    } catch (e) { return false; }
  }

  // とじた あとの フォーカスは 行き先の 表へ（かくれた ボタンに のこさない。運営者 2026-12-13）。
  // すぐ には 移さない：つぎの こま で 移す。キーを 押した まま の 間は はなす まで 待つ。押しっぱなし（くり返し）で 押された ときは 移さない（Enter が 表に 入らない ように）。
  // 移す 時に アルバムが また 開いて いる・表が 使えない・フォーカス できない ときは 何も しない
  let keyDown = false, keyRepeat = false, focusWait = false;
  const later = f => { try { if (typeof requestAnimationFrame === 'function') requestAnimationFrame(f); else if (typeof setTimeout === 'function') setTimeout(f, 0); } catch (e) { /* 移さない だけ */ } };
  function focusNow() {
    try {
      if (keyDown || keyRepeat || (dex && !dex.hidden)) return;
      const s = selectEl();
      if (s && !s.disabled && !s.hidden && typeof s.focus === 'function') s.focus({ preventScroll: true });
    } catch (e) { /* フォーカスが 動かない だけ */ }
  }
  function focusLater() {
    if (keyRepeat) return;
    if (keyDown) { focusWait = true; return; }
    later(focusNow);
  }
  const isPress = e => !!e && (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar');
  // いま 開いて いる 切りかえ（got・meisho・book・eki・all）。分からなければ ''
  function tabNow() { try { const C = cardsApi(); const t = C && typeof C.state === 'function' ? C.state().tab : ''; return typeof t === 'string' ? t : ''; } catch (e) { return ''; } }
  let dex = null, dexMo = null, painting = false, topEl = null, topKey = '', detBtn = null;
  const el = (tag, cls, text) => { const x = doc.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = text; return x; };
  function goButton(id, text, label) {
    const b = el('button', 'gd-btn ca-go', text);
    b.type = 'button'; b.setAttribute('data-ca-spot', id); b.setAttribute('aria-label', label);
    return b;
  }
  const goLabel = name => name + 'を 行き先に して アルバムを とじる';
  // 上の 欄（証・あと 少し・きょう／この 7日）。出す ものが 無ければ null
  function buildTop(A, v) {
    const G = game(), cards = v.cards, got = v.got, spots = v.spots, today = jstDay();
    if (!cards.length) return { key: '', node: null };
    const cert = complete(cards, got, A.when, today, v.honest), cp = certParts(cityName(), cert, heldBack(cards, got, v.honest).n);
    const near = !cert.done && v.can ? nearly(cards, got, spots, NEAR_CAP, G && G.me, G && G.dist, v.honest) : [];
    const rp = recentParts(recent(cards, got, A.when, G && G.state && G.state.visits, spots, today));
    const key = JSON.stringify([cp, near.map(r => [r.id, r.got, r.total]), rp]);
    if (!cp.length && !near.length && !rp.length) return { key, node: null };
    if (key === topKey && topEl) return { key, node: topEl };
    const top = el('div', 'ca-top');
    if (cp.length) {
      const c = el('div', 'ca-cert'); c.setAttribute('role', 'group'); c.setAttribute('aria-label', cp[0]);
      c.appendChild(el('b', '', '🏅 ' + cp[0])); c.appendChild(el('span', 'ca-city', cp[1])); c.appendChild(el('span', '', cp[2]));
      if (cp[3]) c.appendChild(el('span', '', cp[3]));
      top.appendChild(c);
    }
    if (near.length) {
      const n = el('div', 'ca-near'); n.setAttribute('role', 'group'); n.setAttribute('aria-label', 'あと 少し');
      n.appendChild(el('b', '', NEAR_HEAD));
      const row = el('div', 'ca-row');
      for (const r of near) row.appendChild(goButton(r.id, '🏁 ' + r.place + ' ' + r.got + '/' + r.total + '枚', r.place + ' ' + r.got + '/' + r.total + '枚。' + goLabel(r.place)));
      n.appendChild(row); top.appendChild(n);
    }
    if (rp.length) { const p = el('p', 'ca-recent'); for (const t of rp) p.appendChild(el('span', '', t)); top.appendChild(p); }
    return { key, node: top };
  }
  function decorateGrid(A, v) {
    const grid = dex.querySelector('.gd-grid');
    if (!grid || grid.style.display === 'none') return;
    // 上の 欄は めぐり帳 だけ（運営者 2026-12-13。ほかの 切りかえ では ますを 下へ 押さない）。1つの 場所・1つの 駅の 中を 見て いる 間も 出さない
    const drill = v.tab !== 'book' || !!grid.querySelector('.gd-ekiback');
    const t = drill ? { key: topKey, node: null } : buildTop(A, v);
    if (!t.node) { if (topEl && topEl.parentNode) topEl.parentNode.removeChild(topEl); if (!drill) { topEl = null; topKey = t.key; } }
    else {
      if (t.node !== topEl) {   // 中身が 変わった：前の 欄と 入れかえる
        const had = topEl && doc.activeElement && topEl.contains(doc.activeElement) ? doc.activeElement.getAttribute('data-ca-spot') : '';
        if (topEl && topEl.parentNode) topEl.parentNode.removeChild(topEl);
        topEl = t.node; topKey = t.key;
        if (had) { grid.insertBefore(topEl, grid.firstChild); const b = [...topEl.querySelectorAll('.ca-go')].find(x => x.getAttribute('data-ca-spot') === had); if (b) { try { b.focus({ preventScroll: true }); } catch (e) { /* noop */ } } }
      }
      if (grid.firstElementChild !== topEl) grid.insertBefore(topEl, grid.firstChild);
    }
    // めぐり帳の「カードが まだ 無い 名所」の ます（押せない ます）：ますの 中に「ここへ 行く」
    if (!v.can) return;
    const spots = v.spots;
    for (const cell of grid.querySelectorAll('.gd-cell.gd-nocard')) {
      if (cell.querySelector('.ca-go')) continue;
      const no = cell.querySelector('.gc-no');
      let name = '';
      for (const n of no ? no.childNodes : []) if (n.nodeType === 3 && n.nodeValue) { name = n.nodeValue; break; }
      const s = spotOf(name, spots);
      if (!s) continue;
      cell.classList.add('ca-has');
      cell.appendChild(goButton(s.id, GO_TEXT, goLabel(s.name)));
    }
  }
  // 地図に 置いて いない カード：ますを うすく（ぜんぶ・名所 の 切りかえ）・めぐり帳の ますの 枚数を 数える 枚数に・ならびの 下に 1行（ますを 下へ 押さない）。
  // あつめた・駅 の 切りかえ には 出さない（取れない カードは ならばない）。取れない カードが 無い まち（安城・碧南）では 何も 足さない
  let heldEl = null, loadedOk = false;
  // 置き場の 表が 読めた と 確かめられたか。いちど 確かめられたら おぼえて おく（記録の 入れ物が あとで 空に されても 変えない）
  function loadedNow() {
    if (loadedOk) return true;
    try { loadedOk = tableLoaded(W && W.performance ? W.performance : (typeof performance !== 'undefined' ? performance : null), ED); } catch (e) { loadedOk = false; }
    return loadedOk;
  }
  function decorateHeld(v) {
    const grid = dex.querySelector('.gd-grid');
    const drop = () => { if (heldEl && heldEl.parentNode) heldEl.parentNode.removeChild(heldEl); };
    if (!grid || grid.style.display === 'none' || !(v.tab === 'all' || v.tab === 'meisho' || v.tab === 'book')) { drop(); return; }
    const h = heldBack(v.cards, v.got, v.honest);   // 置き場の 表が 読めた と 確かめられない・取れる カードが 1枚も 無い ときは n＝0（何も 足さない・書き直さない）
    if (!h.n) { drop(); return; }
    if (v.tab === 'book') {
      const by = new Map(placeCounts(v.cards, v.got, true).map(r => [r.place, r]));
      for (const cell of grid.querySelectorAll('.gd-cell.gd-place')) {
        const no = cell.querySelector('.gc-no'), tx = [];
        for (const n of no ? no.childNodes : []) if (n.nodeType === 3 && n.nodeValue) tx.push(n);
        if (tx.length < 2) continue;
        // 名前の 前の しるし（「✓ 」「🏅 」。しぼりの 無い 形の ます）は 外して から 名所を さがす
        const mark = /^(?:✓|🏅) /.exec(tx[0].nodeValue), r = by.get(mark ? tx[0].nodeValue.slice(mark[0].length) : tx[0].nodeValue);
        const b = bookLabel(tx[1].nodeValue, r);
        if (!b) continue;
        if (tx[1].nodeValue !== b.text) tx[1].nodeValue = b.text;
        if (b.done && mark && mark[0] !== '🏅 ') tx[0].nodeValue = '🏅 ' + tx[0].nodeValue.slice(mark[0].length);
        if (b.done && !cell.classList.contains('done')) cell.classList.add('done');
      }
    } else {
      const C = cardsApi(), key = c => { try { return C && typeof C.placeKey === 'function' ? C.placeKey(c) : String(c.full || c.name || c.file); } catch (e) { return ''; } };
      const groups = new Map();   // ますの 山（同じ 名前）→ 取れる か 持って いる カードが 1枚 でも あるか
      for (const c of v.cards) if (okCard(c)) { const k = key(c); groups.set(k, groups.get(k) || !h.files.has(c.file)); }
      for (const cell of grid.querySelectorAll('.gd-cell')) {
        const f = cell.getAttribute('data-file'), p = cell.getAttribute('data-place');
        const off = f ? h.files.has(f) : !!p && groups.get(p) === false;
        if (!off) continue;
        if (!cell.classList.contains('ca-off')) cell.classList.add('ca-off');
        const c = f ? v.cards.find(x => okCard(x) && x.file === f) : null;
        const name = offLabel(cell.getAttribute('aria-label') || (c && typeof c.noLabel === 'string' ? c.noLabel : ''));
        if (cell.getAttribute('aria-label') !== name) cell.setAttribute('aria-label', name);
        if (cell.getAttribute('title') !== OFF_LABEL) cell.setAttribute('title', OFF_LABEL);
      }
    }
    const text = heldText(h, v.tab);
    if (!heldEl) heldEl = el('p', 'ca-held', text);
    if (heldEl.textContent !== text) heldEl.textContent = text;
    if (heldEl.parentNode !== grid) grid.appendChild(heldEl);
  }
  // 大きな カード：ボタンの 列（もどる・裏を 見る の うしろ）に「ここへ 行く」
  function decorateDetail(A, v) {
    const det = dex.querySelector('.gd-detail'), act = det && !det.hidden ? det.querySelector('.gd-actions') : null;
    let id = '', name = '';
    if (act && v.can) {
      const w = A.view(), c = w && w.file ? v.cards.find(x => x.file === w.file) : null;
      id = c ? showGo(c, v.cards, v.got, v.spots, v.tab) : '';
      name = id ? c.place : '';
    }
    if (!id) { if (detBtn && detBtn.parentNode) detBtn.parentNode.removeChild(detBtn); return; }
    if (!detBtn) detBtn = goButton(id, GO_TEXT, goLabel(name));
    if (detBtn.getAttribute('data-ca-spot') !== id) { detBtn.setAttribute('data-ca-spot', id); detBtn.setAttribute('aria-label', goLabel(name)); }
    if (detBtn.parentNode !== act) act.insertBefore(detBtn, act.querySelector('.cc-info,.gd-credit'));
  }
  function decorate() {
    if (painting || !dex || dex.hidden) return;
    const A = api();
    if (!A) return;
    painting = true;
    let v = null;   // 1回の 塗り で 1回 だけ 読む（切りかえ・カードの 表・持って いる カード・名所・行き先の 表が 使えるか）
    try { v = { tab: tabNow(), cards: A.list(), got: A.got(), spots: spotsNow(), can: canGo(), honest: loadedNow() }; } catch (e) { v = null; }
    if (v) {
      try { decorateGrid(A, v); } catch (e) { /* 足しが 出ない だけ */ }
      try { decorateDetail(A, v); } catch (e) { /* 足しが 出ない だけ */ }
      try { decorateHeld(v); } catch (e) { /* 足しが 出ない だけ */ }
    }
    painting = false;
  }
  function watch() {
    if (typeof MutationObserver !== 'function' || !doc.body) return;
    const hook = () => {
      if (dex) return true;
      const x = doc.getElementById('gcDex');
      if (!x) return false;
      dex = x;
      dexMo = new MutationObserver(() => { if (!painting) { decorate(); dexMo.takeRecords(); } });
      dexMo.observe(dex, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
      decorate();
      return true;
    };
    if (hook()) return;
    const bo = new MutationObserver(() => { if (hook()) bo.disconnect(); });
    bo.observe(doc.body, { childList: true });
  }
  function start() {
    if (!ED || !doc || !doc.createElement) return;
    try { const st = doc.createElement('style'); st.textContent = CSS; (doc.head || doc.documentElement).appendChild(st); } catch (e) { /* 見た目 だけ */ }
    // 押した とき（マウス・指・ペン・キーボードの Enter／Space は どれも click）。アルバムの ほかの 押し方（ますを 開く など）へは わたさない
    try {
      doc.addEventListener('click', e => {
        const t = e && e.target, b = t && t.closest ? t.closest('#gcDex .ca-go') : null;
        if (!b || e.defaultPrevented) return;   // ほかの 部品が もう 止めた 押し方（めくった はらい の あとの click など）は 受けない
        e.stopPropagation(); e.preventDefault();
        goTo(b.getAttribute('data-ca-spot') || '');
      }, true);
    } catch (e) { /* 押せない だけ */ }
    // Enter・Space を 押して いる 間・押しっぱなし の しるし（フォーカスを 移す 時を 決める）
    try {
      doc.addEventListener('keydown', e => { if (isPress(e)) { keyDown = true; if (e.repeat) keyRepeat = true; } }, true);
      doc.addEventListener('keyup', e => { if (!isPress(e)) return; const move = focusWait && !keyRepeat; keyDown = false; keyRepeat = false; focusWait = false; if (move) later(focusNow); }, true);
      const drop = () => { keyDown = false; keyRepeat = false; focusWait = false; };   // はなした 知らせを 取りこぼした（画面が かくれた・前面で なくなった）
      doc.addEventListener('visibilitychange', drop);
      if (W.addEventListener) W.addEventListener('blur', drop);
    } catch (e) { /* フォーカスを 移さない だけ */ }
    try { if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', watch); else watch(); } catch (e) { /* 足しが 出ない だけ */ }
  }
  start();
  return { CITIES, NEAR_CAP, WEEK, GO_TEXT, jstDay, dayText, spotOf, takeable, placeCounts, tableLoaded, heldBack, heldText, offLabel, bookLabel, nearly, recent, recentParts, complete, certParts, showGo, pick, goTo, decorate,
    state: () => ({ ed: ED, goN, top: !!(topEl && topEl.parentNode) }) };
})();
