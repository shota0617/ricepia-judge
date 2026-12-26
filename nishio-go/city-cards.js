// まちの 版（岡崎・安城・碧南）の「カード」の 足し（運営者の 500案の「カード」から 大きい もの 5つ：no.79・98・99・94・76）。
// ・no.79 いつ・どこで・何枚め：大きな カードの 下に「◯枚め（ぜんぶで ◯枚）・取った 日・取った とき に いた 名所の ちかく」。
//   日は カードの 記録（あつめた日）に ある もの だけ。場所は これから 取る カード で、お米の いちばん 近い 名所が その カードの 名所の とき だけ 記録する（前に 取った カード・はじめの 1枚・歩いた ごほうび には 出さない・作らない）
// ・no.98 めくる：大きな カードを 開いた まま、左右（‹ ›・スワイプ・矢印キー）で 取った 順の 前・つぎの カードへ
// ・no.99 なかま：アルバムの ますの 名前の 所に 色と 小さな 絵（駅・寺社・公園・館・そのほかの 名所）。分け方は 名所の 表（spots.json）の 分類（cat）だけ。
//   名所に 当たらない カードは 灰色の 点（中立）。まだの カードには 出さない
// ・no.94 地図の しるし：カードを 取った 所に うすい 丸に ✓ の 形（字なし・動かない・押せない・近い 順に MARK_CAP こ まで。名所・行き先の マスの となり には 出さない）
// ・no.76 はじめての 場所：まだ 1枚も 持って いない 名所の カードを 取った とき、めいろの 間の 小さな 知らせ（#gcEarned）の 頭を「✨ はじめて！」に（知らせに 名前が 出る 1枚 が その カードの とき だけ。長さは そのまま。取った 札 #gcGet は さわらない）
// カードの 大きさ・1回に 取る 枚数・区分・番号・もらえる 時と 場所は 変えない。窓・音・始まりの 画面は 足さない。通信は しない。
// 保存（<版>-go:nsg_citycards）は 取った 場所 だけ。無い・こわれて いる・古い ときも 動く（その ときは 場所が 出ない だけ）。
// 西尾・蒲郡・高浜・幸田 では 読みこまない（gotouchi-cards.js の つなぎは この 部品が 無ければ 何も しない）
window.nsgCityCards = (() => {
  'use strict';
  const NEAR_M = 200;        // 取った とき、この 近さ（m）までに 名所が あれば「◯◯の ちかく」と 記録する（無ければ 記録しない）
  const AT_M = 40;           // 着いた あつかいの 近さ（各版の game.js の reach と 同じ）。ここ まで なら「ちかく」を 付けない
  const WHERE_MAX = 3000;    // 記録の 上限（こわれた 保存で ふくらまない ように）
  const MARK_R = 30;         // 地図の しるし：お米から この 距離（マス）まで
  const MARK_CAP = 3;        // 地図の しるし：同時に 出す 数（近い 順）
  const SWIPE_MIN = 40, SWIPE_SLOPE = 1.8, SWIPE_MS = 800;   // スワイプ：横に 40px 以上・たての 1.8倍 以上・0.8秒 以内
  const FIRST_NOTE = '✨ はじめて！ ';       // めいろの 間の 小さな 知らせ（#gcEarned）の 頭（「🎴 」の かわり）
  // 分け方：名所の 表の 分類（cat）→ なかま（行き先の しぼり nishio-go/city-guide.js と 同じ 組）。ここに 無い 分類（castle・sight・historic・townhall など）は other
  const CATS = [
    { id: 'station', label: '駅', cats: ['station'], color: '#2a66a8' },
    { id: 'jisha', label: '寺社', cats: ['shrine', 'temple'], color: '#b0422c' },
    { id: 'park', label: '公園', cats: ['park'], color: '#2c7a44' },
    { id: 'kan', label: '館', cats: ['museum', 'art'], color: '#74489a' },
    { id: 'other', label: 'ほかの 名所', cats: [], color: '#8a6714' },
    { id: 'none', label: '', cats: [], color: '#8b8674' },
  ];
  const CAT_BY = {};
  for (const c of CATS) CAT_BY[c.id] = c;
  // 小さな 絵（16×16。線と 面 だけ・字や ロゴは 入れない）
  const ICONS = {
    station: '<rect x="4" y="2.5" width="8" height="8.5" rx="2" fill="#fff"/><rect x="5.3" y="4" width="5.4" height="2.8" fill="currentColor"/><circle cx="6" cy="9" r=".9" fill="currentColor"/><circle cx="10" cy="9" r=".9" fill="currentColor"/><path d="M5.5 11 4 13.6M10.5 11 12 13.6" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>',
    jisha: '<path d="M2.5 4.2h11M4 6.6h8M5.2 4.4v9M10.8 4.4v9" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none"/>',
    park: '<circle cx="8" cy="6" r="4" fill="#fff"/><rect x="7.2" y="9" width="1.6" height="4.6" fill="#fff"/>',
    kan: '<path d="M8 2.4 13.4 6H2.6z" fill="#fff"/><path d="M4.4 7v4.6M8 7v4.6M11.6 7v4.6" stroke="#fff" stroke-width="1.5"/><rect x="2.8" y="12" width="10.4" height="1.5" fill="#fff"/>',
    other: '<path d="M8 2.6 9.6 6.3l4 .4-3 2.7.9 3.9L8 11.3l-3.5 2 .9-3.9-3-2.7 4-.4z" fill="#fff"/>',
    none: '<circle cx="8" cy="8" r="2.4" fill="#fff"/>',
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ===== 純粋関数（画面・保存に さわらない） ===== */
  // カードの なかま：カードの 名所（card.place＝名所の 表の 名前）の 分類 から。名所に 当たらない カードは 'none'
  function catOf(card, spots) {
    const place = card && typeof card.place === 'string' ? card.place : '';
    if (!place) return 'none';
    const s = (Array.isArray(spots) ? spots : []).find(x => x && x.name === place);
    if (!s) return 'none';
    const c = typeof s.cat === 'string' ? s.cat : '';
    const t = c && CATS.find(x => x.cats.includes(c));
    return t ? t.id : 'other';
  }
  // 名所の 名前 から なかま（カードが まだ 無い 名所の ます 用）
  function catOfPlace(name, spots) { return catOf({ place: String(name || '') }, spots); }
  function iconSVG(id) {
    const k = Object.prototype.hasOwnProperty.call(ICONS, id) ? id : 'none';
    return '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">' + ICONS[k] + '</svg>';
  }
  // 取った 順（記録の 並び の まま）の カード。いまの 表に 無い カード（古い 記録）・同じ ものの 2つめは とばす
  function takenOrder(got, known) {
    const has = known instanceof Set ? known : new Set(Array.isArray(known) ? known : []), seen = new Set(), out = [];
    for (const f of Array.isArray(got) ? got : []) if (typeof f === 'string' && has.has(f) && !seen.has(f)) { seen.add(f); out.push(f); }
    return out;
  }
  // 前・つぎ の カード（はし では ''。回りこまない）。no：何枚め（1 から。順に 無ければ 0）
  function neighbors(order, file) {
    const list = Array.isArray(order) ? order : [], i = list.indexOf(file);
    if (i < 0) return { no: 0, n: list.length, prev: '', next: '' };
    return { no: i + 1, n: list.length, prev: i > 0 ? list[i - 1] : '', next: i < list.length - 1 ? list[i + 1] : '' };
  }
  // 日の 番号（日本時間で 数えた 日。カードの 記録と 同じ）→「2026年12月7日」。数で ない・0 以下・2024〜2100年の 外（こわれた 記録）は ''
  function dayText(day) {
    if (typeof day !== 'number' || !isFinite(day) || day <= 0) return '';
    const t = new Date(Math.floor(day) * 86400000), y = t.getUTCFullYear();
    if (!(y >= 2024 && y <= 2100)) return '';
    return t.getUTCFullYear() + '年' + (t.getUTCMonth() + 1) + '月' + t.getUTCDate() + '日';
  }
  // 取った 場所の 文。記録が 無ければ ''（作らない）
  function whereText(w) {
    const s = w && typeof w.s === 'string' ? w.s.trim() : '';
    if (!s) return '';
    return typeof w.m === 'number' && isFinite(w.m) && w.m <= AT_M ? s + 'で' : s + 'の ちかくで';
  }
  // 大きな カードの 下に 出す 字（[何枚め, ぜんぶで, 日, 場所]。無い ものは ''）
  function infoParts(nb, day, w) {
    if (!nb || !nb.no) return ['', '', '', ''];
    return [nb.no + '枚め', '（ぜんぶで ' + nb.n + '枚）', dayText(day), whereText(w)];
  }
  // いちばん 近い 名所（maxM 以内）。無ければ null。dist：2点の 距離（m）を 返す 関数
  function nearestSpot(pos, spots, dist, maxM) {
    if (!pos || typeof pos.lat !== 'number' || typeof pos.lng !== 'number' || typeof dist !== 'function') return null;
    let best = null;
    for (const s of Array.isArray(spots) ? spots : []) {
      if (!s || typeof s.name !== 'string' || !s.name || typeof s.lat !== 'number' || typeof s.lng !== 'number') continue;
      const m = dist(pos, s);
      if (typeof m === 'number' && isFinite(m) && m <= maxM && (!best || m < best.m)) best = { s: s.name, m: Math.round(m) };
    }
    return best;
  }
  // 保存の 中身を たしかめて 使える 形に（こわれて いる・古い（v が 1 で ない）ときは 空）。{ ファイル: { s: 名所, m: m } }
  const BAD_KEY = k => k === '__proto__' || k === 'constructor' || k === 'prototype';   // 物の しくみ の 名前は 鍵に しない
  function cleanWhere(raw) {
    const out = Object.create(null);
    let v = null;
    try { v = typeof raw === 'string' ? JSON.parse(raw || '{}') : raw; } catch (e) { v = null; }
    const at = v && typeof v === 'object' && v.v === 1 && v.at && typeof v.at === 'object' && !Array.isArray(v.at) ? v.at : null;
    if (!at) return out;
    let n = 0;
    for (const k of Object.keys(at)) {
      if (BAD_KEY(k)) continue;
      const w = at[k];
      if (!w || typeof w !== 'object' || typeof w.s !== 'string' || !w.s.trim() || w.s.length > 60) continue;
      if (n++ >= WHERE_MAX) break;
      out[k] = { s: w.s.trim(), m: typeof w.m === 'number' && isFinite(w.m) && w.m >= 0 ? Math.round(w.m) : NEAR_M };
    }
    return out;
  }
  // 2つの 記録を 合わせる（mine：いま 覚えて いる 分・stored：保存に 先に あった 分。同じ カードは 保存に 先に あった ほうを のこす：はじめて 取った 場所）
  function mergeWhere(mine, stored) {
    const out = Object.create(null);
    for (const src of [mine, stored]) for (const k of Object.keys(src && typeof src === 'object' ? src : {})) if (!BAD_KEY(k) && src[k]) out[k] = src[k];
    return out;
  }
  // はじめての 場所か：取った カード（hits）の 中に、名所の カード で、その 名所の カードを 前に 1枚も 持って いなかった もの が ある
  function firstPlace(hits, before) {
    const had = new Set();
    for (const c of Array.isArray(before) ? before : []) if (c && c.place) had.add(c.place);
    for (const c of Array.isArray(hits) ? hits : []) if (c && c.meisho && c.place && !had.has(c.place)) return c.place;
    return '';
  }
  // 知らせに 名前が 出る 1枚（hits[0]）が「はじめての 場所」の カードか（そう なら 名所の 名前。ちがえば ''）。2枚め 以降 だけ が はじめて の ときは 出さない（名前と 合わなく なる）
  function firstLead(hits, before) { const list = Array.isArray(hits) ? hits : []; return list.length ? firstPlace([list[0]], before) : ''; }
  // めいろの 間の 小さな 知らせの 字：頭の「🎴 」を「✨ はじめて！ 」に（ほかは そのまま。出て いる 時間は 変えない）
  function firstNote(text) { const t = String(text == null ? '' : text); return t.indexOf(FIRST_NOTE) === 0 ? t : FIRST_NOTE + t.replace(/^🎴\s*/, ''); }
  // スワイプの 向き：+1 つぎ（左へ はらう）・-1 前（右へ はらう）・0 ちがう（たて・短い・おそい・2本指）
  function swipeDir(dx, dy, ms, multi) {
    if (multi || !(ms >= 0) || ms > SWIPE_MS) return 0;
    if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy) * SWIPE_SLOPE) return 0;
    return dx < 0 ? 1 : -1;
  }
  // 地図の しるし：取った カードの 所（同じ マスは 1つ）から、お米に 近い 順に cap こ まで（r マス 以内）。
  // avoid（名所・行き先の マス）の 1マス 以内（となり・ななめ も）は 出さない（名所の 絵・行き先の 印に かぶせない）
  function pickMarks(list, rx, ry, r, cap, avoid) {
    const seen = new Set(), near = [], no = new Set();
    for (const a of Array.isArray(avoid) ? avoid : []) {
      if (!a || typeof a.x !== 'number' || typeof a.y !== 'number' || !isFinite(a.x) || !isFinite(a.y)) continue;
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) no.add((Math.round(a.x) + i) + ',' + (Math.round(a.y) + j));
    }
    for (const m of Array.isArray(list) ? list : []) {
      if (!m || typeof m.x !== 'number' || typeof m.y !== 'number' || !isFinite(m.x) || !isFinite(m.y)) continue;
      const k = Math.round(m.x) + ',' + Math.round(m.y);
      if (seen.has(k) || no.has(k)) continue;
      const d2 = (m.x - rx) * (m.x - rx) + (m.y - ry) * (m.y - ry);
      if (d2 > r * r) continue;
      seen.add(k); near.push([d2, m]);
    }
    near.sort((a, b) => a[0] - b[0]);
    return near.slice(0, Math.max(0, cap)).map(x => x[1]);
  }

  const CSS = `#gcDex.gd-city .gd-cell .gc-no{border-top:2px solid transparent;padding-top:2px}
#gcDex .cc-cat{display:inline-block;vertical-align:-3px;width:16px;height:16px;margin-right:3px;border-radius:50%;background:var(--cc,#8b8674);color:var(--cc,#8b8674);line-height:0;font-style:normal}
#gcDex .cc-cat svg{display:block;width:16px;height:16px}
#gcDex .gd-cell.cc-tile .gc-no{border-top-color:var(--cc,#8b8674)}
#gcDex .cc-legend{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:2px 10px;font-size:.72rem;line-height:1.6;color:#5a5340;padding:0 2px}
#gcDex .cc-legend span{white-space:nowrap}
#gcDex footer .cc-nav{display:flex;align-items:center;gap:6px;flex:none;margin-right:auto}
#gcDex footer .cc-nav button{flex:none;min-width:48px;min-height:44px;margin:-2px 0;padding:0 6px;font-size:1.35rem;line-height:1}
#gcDex footer .cc-nav button[disabled]{opacity:.35;cursor:default}
#gcDex footer .cc-nav .cc-cnt{min-width:3.2em;text-align:center;font-size:.9rem;color:#0d2b5c;white-space:nowrap;font-variant-numeric:tabular-nums}
#gcDex.cc-flip footer>span{display:none}
#gcDex .cc-info{flex:1 0 100%;min-width:0;max-width:100%;margin:0;text-align:center;font-size:.76rem;line-height:1.45;color:#3d3828;overflow-wrap:anywhere}
#gcDex .cc-info b{color:#0d2b5c}
#gcDex .cc-info i{display:inline-block;font-style:normal;margin-left:.5em}
#gcDex .cc-info i:first-of-type{margin-left:0}
#gcDex footer .cc-info{flex:1 1 auto;text-align:left;font-size:.72rem;line-height:1.3;margin-left:4px}
#gcDex.gd-city .gd-detail{touch-action:pan-y pinch-zoom}
@media (max-height:440px){#gcDex footer .cc-nav{flex:0 1 auto;min-width:0}#gcDex footer .cc-nav button{margin:-5px 0}}
#gcEarned.cc-first,#gcEarnedText.cc-first{background:#ffe282;color:#142e46;border-color:#142e46}`;

  /* ===== ここから 画面（版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' ? W.NSG_EDITION.id : '';
  const KEY = ED + '-go:nsg_citycards';
  let where = {};            // 取った 場所の 記録（保存 できない 端末では 開いて いる 間 だけ）
  let firstN = 0;            // 確かめ用：「はじめての 場所」を 出した 回数
  const game = () => (W && W.nishioGo) || null;
  const api = () => { const g = W && W.nishioGotouchiCards; return g && g.cityCards ? g.cityCards : null; };
  const spotsNow = () => { const G = game(); return G && Array.isArray(G.spots) ? G.spots : []; };
  function store() { try { return W.localStorage || null; } catch (e) { return null; } }
  function loadWhere() { try { const s = store(); where = mergeWhere(where, cleanWhere(s ? s.getItem(KEY) : null)); } catch (e) { /* 保存が 無い：開いて いる 間 だけ */ } }
  function saveWhere() {
    try { const s = store(); if (!s) return; where = mergeWhere(where, cleanWhere(s.getItem(KEY))); s.setItem(KEY, JSON.stringify({ v: 1, at: where })); } catch (e) { /* 保存 できなくても 遊びは つづく */ }
  }

  // gotouchi-cards.js が、カードを 取った とき（知らせを 出した あと）に 呼ぶ。hits：取った カード（近い 順。hits[0] が 知らせに 名前の 出る 1枚）。
  // pop（取った 札 #gcGet）は さわらない（リボンの 字・×n の 数は カードの 部品の もの）
  function took(hits, pop, o) {
    try {
      const A = api(), list = Array.isArray(hits) ? hits.filter(c => c && typeof c.file === 'string') : [];
      if (!list.length) return '';
      markDirty = true;
      // どこで：お米の いちばん 近い 名所（NEAR_M 以内）が、その カードの 名所 の とき だけ 記録する（ちがう 名所の 名前を 書かない）。
      // ゲームが わたす 1枚（gift）・歩いた ごほうび（walking）は、カードの 所で 取った のでは ない ので 記録しない
      const G = game();
      const near = G && !(o && (o.gift || o.walking)) ? nearestSpot(G.me, spotsNow(), G.dist, NEAR_M) : null;
      if (near) { let add = false; for (const c of list) if (!where[c.file] && !BAD_KEY(c.file) && typeof c.place === 'string' && c.place === near.s) { where[c.file] = near; add = true; } if (add) saveWhere(); }
      // はじめての 場所：前に 持って いた カード（いま 取った 分を のぞく）と くらべる。知らせに 名前が 出る 1枚（list[0]）が その カードの とき だけ
      if (!A) return '';
      const now = new Set(list.map(c => c.file)), all = A.list(), got = new Set(A.got());
      const place = hits[0] === list[0] ? firstLead(list, all.filter(c => got.has(c.file) && !now.has(c.file))) : '';
      const note = o && o.note && o.note.classList ? o.note : null;   // めいろの 間の 小さな 知らせ（いま 出した もの）
      const text = note && typeof note.textContent === 'string' ? note.textContent : '';
      const fresh = !!note && !note.hidden && text.indexOf('🎴') === 0;   // いま 出た 知らせ だけ（かくれて いる・前の 字の まま の ときは さわらない）
      if (note) note.classList.toggle('cc-first', !!place && fresh);   // 前の「はじめて」の 色を のこさない
      if (!place) return '';
      if (fresh) { note.textContent = firstNote(text); firstN++; }
      return place;
    } catch (e) { return ''; }
  }

  // 地図の しるし（gotouchi-cards.js の 重ね描きの こま から 呼ばれる。カードの 印 より 先＝下に 描く）
  let markDirty = true, markAll = [], markSel = [], markAt = null, markTick = 0, markAvoid = null;
  function draw(ctx, P, r, kx, ky, T) {
    try {
      const A = api(), roll = P && P.roll;
      if (!A || !ctx || !roll || roll.x == null || !(T > 2)) return 0;
      if (markDirty || ++markTick > 240) {   // 取った とき と、4秒 ほど ごと（ほかの タブで 取った 分・あとから 場所が 決まった 分）
        const got = new Set(A.got());
        markAll = got.size ? A.list().filter(c => c.tile && got.has(c.file)).map(c => ({ x: c.tile.x + (c.dx || 0), y: c.tile.y + (c.dy || 0) })) : [];
        // 名所の マス（しるし を となりに 出さない）。地図の 部品が マスを 出せない ときは しるし を 出さない（かぶるか どうか 分からない）
        markAvoid = null;
        if (typeof P.toTile === 'function') { markAvoid = []; for (const sp of spotsNow()) if (sp && typeof sp.lat === 'number' && typeof sp.lng === 'number') { const q = P.toTile(sp.lat, sp.lng); if (q) markAvoid.push({ x: q.x, y: q.y }); } }
        markDirty = false; markTick = 0; markAt = null;
      }
      if (!markAll.length || !markAvoid) { markSel = []; return 0; }
      const G = game(), g = G && G.guide, gk = g && typeof g.lat === 'number' && typeof g.lng === 'number' ? g.lat + ',' + g.lng : '';
      if (!markAt || gk !== markAt.g || Math.abs(roll.x - markAt.x) + Math.abs(roll.y - markAt.y) >= 1) {
        const gt = gk ? P.toTile(g.lat, g.lng) : null;   // いまの 行き先（名所で ない 行き先も）
        markSel = pickMarks(markAll, roll.x, roll.y, MARK_R, MARK_CAP, gt ? markAvoid.concat([{ x: gt.x, y: gt.y }]) : markAvoid);
        markAt = { x: roll.x, y: roll.y, g: gk };
      }
      // うすい 丸に ✓ の 形（線で 描く。字では ない）。カードの 印（札の 形）とは ちがう 形・うすい 色に して、押せる 物に 見せない
      const rad = Math.max(3, Math.min(5.5, T * 0.2)) * kx;
      let n = 0;
      ctx.save();
      for (const m of markSel) {
        const q = P.tileToClient(m.x - 0.5, m.y - 0.5);
        const cx = (q.x - r.left) * kx, cy = (q.y - r.top) * ky;
        if (cx < -rad || cx > ctx.canvas.width + rad || cy < -rad || cy > ctx.canvas.height + rad) continue;
        ctx.globalAlpha = 0.5;
        ctx.fillStyle = '#f4ecd0'; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.6;
        ctx.strokeStyle = '#4a5a4a'; ctx.lineWidth = Math.max(1, rad * 0.32); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(cx - rad * 0.5, cy + rad * 0.02); ctx.lineTo(cx - rad * 0.12, cy + rad * 0.42); ctx.lineTo(cx + rad * 0.52, cy - rad * 0.38); ctx.stroke();
        n++;
      }
      ctx.restore();
      ctx.globalAlpha = 1;
      return n;
    } catch (e) { try { ctx.restore(); } catch (e2) { /* noop */ } try { ctx.globalAlpha = 1; } catch (e2) { /* noop */ } return 0; }
  }

  /* ----- アルバム：ますの なかま（色と 小さな 絵）・大きな カードの めくり と「いつ・どこで・何枚め」 ----- */
  let dex = null, dexMo = null, painting = false, swipeAt = -1e9;
  const chip = id => { const el = doc.createElement('i'); el.className = 'cc-cat cc-' + id; el.setAttribute('aria-hidden', 'true'); el.style.setProperty('--cc', CAT_BY[id].color); el.innerHTML = iconSVG(id); return el; };
  function decorateGrid(A) {
    const grid = dex.querySelector('.gd-grid');
    if (!grid || grid.style.display === 'none') return;
    const spots = spotsNow();
    if (!spots.length) return;   // 名所の 表が まだ：分けられない（出さない）
    const all = A.list(), byFile = new Map(all.map(c => [c.file, c])), got = new Set(A.got());
    let any = false;
    for (const cell of grid.querySelectorAll('.gd-cell')) {
      const no = cell.querySelector('.gc-no');
      if (!no || no.querySelector('.cc-cat')) continue;
      let id = '';
      if (cell.classList.contains('gd-eki')) continue;   // 駅の 一覧の ますは 駅 そのもの（分けない）
      if (cell.dataset && cell.dataset.file) {
        const c = byFile.get(cell.dataset.file);
        if (c && (got.has(c.file) || cell.classList.contains('gd-place'))) id = catOf(c, spots);   // まだの カードには 出さない（めぐり帳の ますは 名前が 見えて いる ので 出す）
      } else if (cell.dataset && cell.dataset.place) {
        const K = W.nishioGotouchiCards && W.nishioGotouchiCards.placeKey;
        const c = K ? all.find(x => got.has(x.file) && K(x) === cell.dataset.place) : null;
        if (c) id = catOf(c, spots);
      } else if (cell.classList.contains('gd-nocard')) {
        const t = no.firstChild && no.firstChild.nodeType === 3 ? no.firstChild.nodeValue : '';
        if (t) id = catOfPlace(t, spots);
      }
      if (!id) continue;
      cell.classList.add('cc-tile'); cell.style.setProperty('--cc', CAT_BY[id].color);
      no.insertBefore(chip(id), no.firstChild);
      any = true;
    }
    if (any && !grid.querySelector('.cc-legend')) {
      const lg = doc.createElement('div'); lg.className = 'cc-legend';
      for (const c of CATS) { if (!c.label) continue; const sp = doc.createElement('span'); sp.appendChild(chip(c.id)); sp.appendChild(doc.createTextNode(c.label)); lg.appendChild(sp); }
      grid.insertBefore(lg, grid.firstChild);
    }
  }
  function navState(A) {
    const v = A.view();
    if (!v || !v.file) return null;
    const order = takenOrder(A.got(), new Set(A.list().map(c => c.file)));
    const nb = neighbors(order, v.file);
    return nb.no ? Object.assign(nb, { file: v.file }) : null;
  }
  function go(dir) {
    const A = api();
    if (!A || !dex || dex.hidden) return false;
    const nb = navState(A), to = nb ? (dir > 0 ? nb.next : nb.prev) : '';
    if (!to) return false;
    A.show(to);
    return true;
  }
  // キー・スワイプで めくった あと：めくった 向きの ボタン（はし まで 来て 押せない ときは「もどる」）へ フォーカスを もどす（作り直しで body に 落とさない）
  function goFocus(dir) {
    if (!go(dir)) return false;
    try {
      decorate(); if (dexMo) dexMo.takeRecords();   // ボタンの 押せる・押せない を いまの カードに 合わせて から
      const b = navEl && navEl.parentNode ? navEl.querySelector(dir > 0 ? '.cc-next' : '.cc-prev') : null;
      const t = b && !b.disabled ? b : dex.querySelector('.gd-detail .gd-back');
      if (t && typeof t.focus === 'function') t.focus({ preventScroll: true });
    } catch (e) { /* フォーカスが もどらない だけ */ }
    return true;
  }
  // 大きな カード：下の 帯（とじる の 左）に ‹ n/N ›、ボタンの 下に「◯枚め・日・場所」。まだの カード・一覧の 間は 出さない（帯は もとの 文に もどす）
  let navEl = null, infoEl = null, infoKey = '';
  const LOW_Q = '(max-height:440px)';   // 横向きの 低い 画面（アルバムの 大きな カードが 横ならび に なる 高さ。gotouchi-cards.js と 同じ）
  function lowScreen() { try { return !!(W && W.matchMedia && W.matchMedia(LOW_Q).matches); } catch (e) { return false; } }
  function navBuild() {
    const nav = doc.createElement('div'); nav.className = 'cc-nav'; nav.setAttribute('role', 'group'); nav.setAttribute('aria-label', '取った 順に めくる');
    const btn = (cls, text, label, dir) => {
      const b = doc.createElement('button'); b.type = 'button'; b.className = 'gd-btn ' + cls; b.textContent = text; b.setAttribute('aria-label', label);
      b.addEventListener('click', e => { e.stopPropagation(); go(dir); });
      return b;
    };
    const cnt = doc.createElement('b'); cnt.className = 'cc-cnt'; cnt.setAttribute('aria-hidden', 'true');
    nav.appendChild(btn('cc-prev', '‹', '前に 取った カード', -1)); nav.appendChild(cnt); nav.appendChild(btn('cc-next', '›', 'つぎに 取った カード', 1));
    return nav;
  }
  function decorateDetail(A) {
    const det = dex.querySelector('.gd-detail'), foot = dex.querySelector('footer');
    const nb = det && !det.hidden ? navState(A) : null;
    if (!nb) {   // 一覧・まだの カード：めくり も 記録も 出さない
      if (navEl && navEl.parentNode) navEl.parentNode.removeChild(navEl);
      if (infoEl && infoEl.parentNode) infoEl.parentNode.removeChild(infoEl);
      dex.classList.remove('cc-flip');
      return;
    }
    if (foot) {
      if (!navEl) navEl = navBuild();
      if (navEl.parentNode !== foot) foot.insertBefore(navEl, foot.querySelector('.gd-close'));
      const prev = navEl.querySelector('.cc-prev'), next = navEl.querySelector('.cc-next'), act = doc.activeElement;
      const cnt = navEl.querySelector('.cc-cnt'), label = nb.no + '/' + nb.n;
      if (cnt.textContent !== label) cnt.textContent = label;   // 同じ 字は 書き直さない（見はり を むだに 起こさない）
      prev.disabled = !nb.prev; next.disabled = !nb.next;
      if ((act === prev && prev.disabled) || (act === next && next.disabled)) { try { (prev.disabled ? next : prev).focus({ preventScroll: true }); } catch (e) { /* noop */ } }   // はし まで 来た：押せる ほうへ（フォーカスを 失わない）
      dex.classList.add('cc-flip');
    }
    // 「◯枚め・日・場所」：ふつうは ボタンの 列の 下（写真の 出どころ の 上）。横向きの 低い 画面 では ボタンの 列が 細い ので、下の 帯の ‹ › の 右
    const parts = infoParts(nb, A.when(nb.file), where[nb.file]), key = nb.file + '|' + parts.join('|');
    if (!infoEl) { infoEl = doc.createElement('p'); infoEl.className = 'cc-info'; infoEl.setAttribute('role', 'status'); }
    if (infoKey !== key) {
      infoKey = key; infoEl.textContent = '';
      const head = doc.createElement('b'); head.textContent = parts[0]; infoEl.appendChild(head);
      for (const t of parts.slice(1)) if (t) { const sp = doc.createElement('i'); sp.textContent = t; infoEl.appendChild(sp); }
    }
    const act = det.querySelector('.gd-actions'), home = lowScreen() && navEl && navEl.parentNode ? navEl : (act || det);
    if (infoEl.parentNode !== home) { if (home === act) act.insertBefore(infoEl, act.querySelector('.gd-credit')); else home.appendChild(infoEl); }
  }
  function decorate() {
    if (painting || !dex || dex.hidden) return;
    const A = api();
    if (!A) return;
    painting = true;
    try { decorateGrid(A); decorateDetail(A); } catch (e) { /* 足しが 出ない だけ */ }
    painting = false;
  }
  function watch() {
    if (typeof MutationObserver !== 'function' || !doc.body) return;
    let mo = null;
    const hook = () => {
      if (dex) return true;
      const el = doc.getElementById('gcDex');
      if (!el) return false;
      dex = el;
      mo = dexMo = new MutationObserver(() => { if (!painting) { decorate(); if (mo) mo.takeRecords(); } });
      mo.observe(dex, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
      decorate();
      return true;
    };
    if (hook()) return;
    const bo = new MutationObserver(() => { if (hook()) bo.disconnect(); });
    bo.observe(doc.body, { childList: true });
  }
  // 大きな カードが 開いて いて、めくれる とき だけ
  const inDetail = t => !!(dex && !dex.hidden && t && t.closest && t.closest('#gcDex .gd-detail'));
  function wire() {
    // 矢印キー：大きな カードを 開いて いる 間は 左右で めくる（お米は 動かさない）。字を 打つ 所・えらぶ 所 では 何も しない
    doc.addEventListener('keydown', e => {
      if (!dex || dex.hidden || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (!dex.classList.contains('cc-flip')) return;
      if (e.target && e.target.closest && e.target.closest('input,textarea,select,[contenteditable]')) return;
      e.preventDefault(); e.stopPropagation();
      if (e.repeat) return;   // 押しっぱなし では めくり つづけない（お米も 動かさない）
      goFocus(e.key === 'ArrowRight' ? 1 : -1);
    }, true);
    // スワイプ：指（pointerType が touch）の 1本（主の 指）だけ。マウス・ペンは 字を えらぶ 動きと まぎれる ので めくらない（‹ ›・← → を 使う）。2本め が 置かれたら その 回は 数えない。pointercancel・画面が かくれた ときは 捨てる
    const down = new Set();
    const stamp = e => (typeof e.timeStamp === 'number' && e.timeStamp > 0 ? e.timeStamp : performance.now());   // 指の 時刻（画面が 重くて 知らせが おくれても、はらった 速さで 見る）
    let sw = null;
    doc.addEventListener('pointerdown', e => {
      if (e.isPrimary !== false) down.clear();   // 新しい 主の 指：前の 指は もう 無い（はなした 知らせを 取りこぼして いても のこさない）
      down.add(e.pointerId);
      if (down.size > 1) { if (sw) sw.multi = true; return; }
      sw = null;
      if (e.isPrimary === false || e.pointerType !== 'touch' || !inDetail(e.target)) return;
      if (e.target.closest('a,input,textarea,select,.gd-talk span')) return;   // リンク・字を えらぶ 所 から は 始めない
      sw = { id: e.pointerId, x: e.clientX, y: e.clientY, t: stamp(e), multi: false };
    }, { capture: true, passive: true });
    const end = e => {
      down.delete(e.pointerId);
      const s = sw;
      if (!s || s.id !== e.pointerId) return;
      sw = null;
      if (e.type !== 'pointerup') return;
      const dir = swipeDir(e.clientX - s.x, e.clientY - s.y, stamp(e) - s.t, s.multi);
      if (dir && goFocus(dir)) swipeAt = performance.now();
    };
    doc.addEventListener('pointerup', end, { capture: true, passive: true });
    doc.addEventListener('pointercancel', end, { capture: true, passive: true });
    doc.addEventListener('visibilitychange', () => { down.clear(); sw = null; });
    if (W.addEventListener) W.addEventListener('blur', () => { down.clear(); sw = null; });
    if (W.addEventListener) W.addEventListener('resize', () => { decorate(); if (dexMo) dexMo.takeRecords(); });   // 回した・大きさが 変わった：記録の 行の 置き場を 見直す
    // めくった はらい の あとの click（カードを 裏がえす・ボタン）は 1回 だけ 止める
    doc.addEventListener('click', e => {
      if (performance.now() - swipeAt > 400) return;
      swipeAt = -1e9;
      if (inDetail(e.target)) { e.stopPropagation(); e.preventDefault(); }
    }, true);
  }
  function start() {
    if (!ED || !doc || !doc.createElement) return;
    try { const st = doc.createElement('style'); st.textContent = CSS; (doc.head || doc.documentElement).appendChild(st); } catch (e) { /* 見た目 だけ */ }
    loadWhere();
    try { wire(); } catch (e) { /* めくれない だけ */ }
    try { if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', watch); else watch(); } catch (e) { /* 足しが 出ない だけ */ }
  }
  start();
  return { NEAR_M, AT_M, MARK_R, MARK_CAP, SWIPE_MIN, SWIPE_MS, FIRST_NOTE, CATS, catOf, catOfPlace, iconSVG, takenOrder, neighbors, dayText, whereText, infoParts, nearestSpot, cleanWhere, mergeWhere, firstPlace, firstLead, firstNote, swipeDir, pickMarks,
    took, draw, go, decorate, esc,
    state: () => ({ ed: ED, where: Object.assign({}, where), firstN, marks: markSel.length, markAll: markAll.length }) };
})();
