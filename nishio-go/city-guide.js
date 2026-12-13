// まちの 版（岡崎・安城・碧南）の「行き先と 道案内」（2026-12-13）。くわしくは docs/city-guide.md
// ・しぼり：行き先の 表の 上に 小さな ボタン（ぜんぶ・☀ きょう・駅・寺社・公園・館）。分け方は 名所の 表（spots.json）の 分類（cat）だけ。
//   分けられない 名所（城・見どころ・史跡・役所）は「ぜんぶ」に だけ 出る。いまの 行き先は しぼっても 表に のこす（行き先は 勝手に 変えない）
// ・道のり：「あと ◯m」（まっすぐ）の 札の 下に、めいろの 道すじに そった 残り「道のり ◯m」。まっすぐの 数 より 小さく ならない
// ・寄り道：道すじから 50m 以内の まだの 名所に 小さな 札（地図の 上は ひし形 と 距離の 数字 だけ）。そこへ 着いたら いつもの ように めぐった ことに なる
// ・きょうの 3か所：その 日（端末の 日づけ）と まちで 決まる 3か所。保存は 使わない（さんぽの 記録の 時刻 だけ 見る）。表の 行に ☀
// ・遠い 行き先（まっすぐ 500m より 遠い）を えらんだ とき、道すじの そばに まだの 名所が あれば 上の 知らせで 1回 だけ すすめる（行き先は 変えない）
// 窓・カード・音は 足さない。名所の 表・道すじが 来ない 間は 何も 出さない（遊びは 今まで どおり）。西尾と ほかの まちでは 読みこまない
window.nsgCityGuide = (() => {
  'use strict';
  const DETOUR_M = 50;      // 道すじから これ 以内の まだの 名所を 寄り道に する（m）
  const FAR_M = 500;        // 行き先が まっすぐで これより 遠い とき だけ、とちゅうの 名所を すすめる（m）
  const DAY_N = 3;          // きょうの ◯か所
  const MARK_MAX = 3;       // 地図に 札を 出す 寄り道の 数
  const SUGGEST_MS = 6500;  // すすめる 知らせを 出して おく 長さ（長い 文 なので「すぐ そば」の 知らせと 同じ。動きを へらす 設定でも 縮めない）
  const TICK_MS = 500;      // 道のり・寄り道を 見直す 間隔
  // 分け方：名所の 表の 分類（cat）→ ボタン。ここに 無い 分類（castle・sight・historic・townhall など）は「ぜんぶ」に だけ 出る
  const THEMES = [
    { id: 'station', label: '駅', cats: ['station'] },
    { id: 'jisha', label: '寺社', cats: ['shrine', 'temple'] },
    { id: 'park', label: '公園', cats: ['park'] },
    { id: 'kan', label: '館', cats: ['museum', 'art'] },
  ];
  const TODAY = 'today';
  function themeOf(spot) {
    const c = spot && typeof spot.cat === 'string' ? spot.cat : '';
    const t = c && THEMES.find(x => x.cats.includes(c));
    return t ? t.id : '';
  }
  // その まちの 名所に 1つ でも ある 分け方 だけ（無い ボタンは 出さない）
  function themesIn(spots) { return THEMES.filter(t => (spots || []).some(s => themeOf(s) === t.id)); }

  // きょうの 3か所：日づけ（端末の 時計）と まちの 名前 から 決まる 並び。きのう までに めぐった 名所は 入れない（きょう めぐった 名所は ✓ で のこる）
  function hash(str) {   // FNV-1a（32bit）
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return h >>> 0;
  }
  const two = n => (n < 10 ? '0' : '') + n;
  function ymdLocal(date) { const d = date instanceof Date && Number.isFinite(date.getTime()) ? date : new Date(); return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
  function dayStart(date) { const d = date instanceof Date && Number.isFinite(date.getTime()) ? date : new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
  function today3(spots, visits, city, date) {
    const v = visits && typeof visits === 'object' ? visits : {}, day = ymdLocal(date), t0 = dayStart(date);
    return (Array.isArray(spots) ? spots : []).filter(s => s && typeof s.id === 'string')
      .filter(s => !v[s.id] || (Number.isFinite(v[s.id].t) && v[s.id].t >= t0))
      .map(s => ({ s, h: hash(String(city || '') + '|' + day + '|' + s.id) }))
      .sort((a, b) => (a.h - b.h) || (a.s.id < b.s.id ? -1 : 1))
      .slice(0, DAY_N).map(x => ({ id: x.s.id, name: x.s.name, done: !!v[x.s.id] }));
  }
  // しぼった 名所：'' は ぜんぶ・'today' は きょうの 3か所・ほかは 分け方
  function pool(spots, visits, theme, city, date) {
    const all = Array.isArray(spots) ? spots : [];
    if (!theme) return all;
    if (theme === TODAY) { const ids = new Set(today3(all, visits, city, date).map(x => x.id)); return all.filter(s => ids.has(s.id)); }
    return all.filter(s => themeOf(s) === theme);
  }
  // 着いた あとの つぎの 行き先：しぼって いる 間は その なかまの まだの 名所 から（edition-walk.js の firstGoal と 同じ えらび方）。
  // しぼって いない・なかまを ぜんぶ めぐった ときは ''（今まで どおり ぜんぶ から）
  function nextIn(walk, spots, me, dist, visits, theme, city, date) {
    if (!theme || !walk || typeof walk.firstGoal !== 'function') return '';
    const p = pool(spots, visits, theme, city, date);
    try { return walk.firstGoal(p, me, dist, visits, walk.NEXT_FAR) || ''; } catch (e) { return ''; }
  }

  // 道のり：いまの 場所 → 道すじの マス → 行き先 を つないだ 長さ（m）。まっすぐの 距離と 同じ はかり方（dist）なので、まっすぐ より 短く ならない
  function routeMeters(pts, me, goal, dist) {
    if (!Array.isArray(pts) || !pts.length || !me || !goal || typeof dist !== 'function') return NaN;
    let m = 0, a = me;
    for (const p of pts) { if (!p || !Number.isFinite(p.lat) || !Number.isFinite(p.lng)) return NaN; m += dist(a, p); a = p; }
    m += dist(a, goal);
    return Number.isFinite(m) ? m : NaN;
  }
  // 名所に いちばん 近い 道すじ（折れ線）の 上の 点：{ off：そこ までの はなれ（m）, at：道すじの はじめ から そこ までの 長さ（m）, total：道すじの 長さ（m）}。近い 所 だけ なので 平らな 面で はかる
  function nearOnRoute(pts, spot) {
    if (!Array.isArray(pts) || !pts.length || !spot) return { off: Infinity, at: 0, total: 0 };
    const ky = 110574, kx = 111320 * Math.cos(spot.lat * Math.PI / 180);
    const xy = p => [(p.lng - spot.lng) * kx, (p.lat - spot.lat) * ky];
    let a = xy(pts[0]), off = Math.hypot(a[0], a[1]), at = 0, run = 0;
    for (let i = 1; i < pts.length; i++) {
      const b = xy(pts[i]), dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy, L = Math.sqrt(L2);
      const t = L2 ? Math.max(0, Math.min(1, -(a[0] * dx + a[1] * dy) / L2)) : 0;
      const d = Math.hypot(a[0] + dx * t, a[1] + dy * t);
      if (d < off) { off = d; at = run + L * t; }
      run += L; a = b;
    }
    return { off, at, total: run };
  }
  function offRoute(pts, spot) { return nearOnRoute(pts, spot).off; }
  // 寄り道：道すじから lim m 以内の、まだ めぐって いない 名所（いまの 行き先は のぞく）。いまの 場所から 近い 順。frac：道すじの どの あたりか（0 はじめ 〜 1 おわり）
  function detours(pts, spots, visits, goalId, me, dist, lim = DETOUR_M) {
    if (!Array.isArray(pts) || !pts.length || !me || typeof dist !== 'function') return [];
    const v = visits && typeof visits === 'object' ? visits : {};
    const out = [];
    for (const s of Array.isArray(spots) ? spots : []) {
      if (!s || s.id === goalId || v[s.id] || !Number.isFinite(s.lat) || !Number.isFinite(s.lng)) continue;
      const n = nearOnRoute(pts, s);
      if (n.off <= lim) out.push({ id: s.id, name: s.name, short: s.short || '', lat: s.lat, lng: s.lng, off: n.off, at: n.at, frac: n.total > 0 ? n.at / n.total : 0, d: dist(me, s) });
    }
    return out.sort((a, b) => a.d - b.d);
  }
  function suggestLine(goalName, goalText, spotName, spotText) {
    return `🧭 ${goalName}は 遠い${goalText ? '（' + goalText + '）' : ''}。とちゅうの ${spotName}${spotText ? '（' + spotText + '）' : ''}に よって いけるよ`;
  }
  // すすめるか：行き先が まっすぐで FAR_M より 遠い とき だけ。すすめる のは、行き先 より 近くて（まっすぐ）、道すじの おわり 2割 に 入って いない 寄り道の うち、道すじで いちばん 手前の もの
  // （行き先の すぐ そばの 名所・行き先 より 遠い 名所を「とちゅう」と 言わない）
  const SUGGEST_FRAC = 0.8;
  function suggestPick(goalM, list) {
    if (!(Number.isFinite(goalM) && goalM > FAR_M) || !Array.isArray(list)) return null;
    const ok = list.filter(d => d && Number.isFinite(d.d) && d.d < goalM && !(d.frac > SUGGEST_FRAC));
    if (!ok.length) return null;
    return ok.slice().sort((a, b) => ((Number.isFinite(a.at) ? a.at : a.d) - (Number.isFinite(b.at) ? b.at : b.d)))[0];
  }

  const CSS = `#walkThemes{grid-column:1/-1;display:flex;gap:3px;min-width:0;overflow-x:auto;scrollbar-width:none;margin:0;padding:0 0 2px}
#walkThemes::-webkit-scrollbar{display:none}
#walkThemes[hidden]{display:none}
#walkThemes button{flex:0 0 auto;min-width:44px;min-height:44px;padding:0 7px;border:1px solid currentColor;border-radius:22px;background:transparent;color:inherit;font:inherit;font-size:13px;line-height:1;white-space:nowrap;opacity:.85}
#walkThemes button[aria-pressed="true"]{background:#ffd84a;border-color:#ffd84a;color:#3a2a00;font-weight:700;opacity:1}
.walk-route{display:block;padding:0 4px;font-size:11px;line-height:1.15;font-weight:700;white-space:nowrap;text-align:center}
.walk-route[hidden]{display:none}
label.has-route{line-height:1.1}
label.has-route .walk-dist{margin-top:0;line-height:1.15}
@media (orientation:landscape) and (max-height:480px){#walkThemes{display:none}}`;
  const SHORT_Q = '(orientation:landscape) and (max-height:480px)';   // 横向きの 低い 画面：地図が せまい ので しぼりの 行は 出さない（しぼりも かけない）

  /* ===== ここから 画面（版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' ? W.NSG_EDITION.id : '';
  let theme = '', row = null, routeEl = null, straightM = NaN, list = [], routeNow = null;
  const stash = [];          // しぼりで 表から 外して ある 行（option）
  let seenFar = {}, goalId = null, firstGoalSeen = false;
  const sg = { id: '', state: 'done' };   // すすめる 知らせ：行き先を えらぶ たびに 1回 まで（wait → done）
  const game = () => (W && W.nishioGo) || null;
  const walk = () => (W && W.nsgEditionWalk) || null;
  const visits = () => { const G = game(); return (G && G.state && G.state.visits) || {}; };
  const sel = () => (doc && doc.getElementById ? doc.getElementById('destination') : null);
  function shortScreen() { try { return !!(W && W.matchMedia && W.matchMedia(SHORT_Q).matches); } catch (e) { return false; } }
  const themeNow = () => (row && !shortScreen() ? theme : '');
  const nm = s => { const WK = walk(); return WK && WK.shortName ? WK.shortName(s.name, s.short) : s.name; };
  const dtext = m => { const WK = walk(); return WK && WK.distText ? WK.distText(m) : ''; };

  // しぼりで 外した 行を 表に もどす（並べ直しの 前に 各版の game.js が 呼ぶ）
  function unfilter(select) {
    if (!select || !stash.length) return 0;
    const cur = select.value, n = stash.length;
    for (const o of stash.splice(0)) select.appendChild(o);
    select.value = cur;
    return n;
  }
  // この id の 行が 外して あれば、その 行 だけ もどす（着いた あとの つぎの 行き先が しぼりの 外でも えらべる ように）
  function ensure(select, id) {
    if (!select || !id) return false;
    const i = stash.findIndex(o => o.value === id);
    if (i < 0) return false;
    const cur = select.value;
    select.appendChild(stash.splice(i, 1)[0]);
    select.value = cur;
    return true;
  }
  // 表を しぼる（並べ直しの あと に 呼ぶ）。いまの 行き先・見出し・「ぜんぶ めぐった」の 行は のこす。しぼった なかまが 0 なら しぼらない
  function filter(select, spots, vis) {
    const th = themeNow();
    if (!select || !th) return 0;
    const keep = new Set(pool(spots, vis, th, ED).map(s => s.id));
    if (!keep.size) return 0;
    const WK = walk(), SEP = WK ? WK.SEP : '-visited-', cur = select.value;
    let n = 0;
    for (const o of Array.from(select.options || [])) {
      const v = o.value;
      if (!v || v === SEP || v === cur || keep.has(v) || !o.parentNode) continue;
      o.parentNode.removeChild(o); stash.push(o); n++;
    }
    select.value = cur;
    return n;
  }
  // ボタンを 押した とき：表を 並べ直して しぼる（表を 開く 前にも game.js が 同じ 順で 行う）
  function relist() {
    const G = game(), WK = walk(), s = sel();
    if (!G || !WK || !s || !WK.sortGoals || !Array.isArray(G.spots) || !G.spots.length) return false;
    unfilter(s);
    WK.sortGoals(s, G.spots, G.me, G.dist, visits());
    filter(s, G.spots, visits());
    if (WK.goalSep) WK.goalSep(s, visits());
    return true;
  }
  function paint() {
    if (!row) return;
    const G = game(), t3 = G && Array.isArray(G.spots) ? today3(G.spots, visits(), ED) : [];
    for (const b of row.children || []) {
      const id = b.guideTheme || '';
      if (id === TODAY) { const t = '☀ きょう ' + t3.filter(x => x.done).length + '/' + t3.length; if (b.textContent !== t) b.textContent = t; b.hidden = !t3.length; }
      if (b.setAttribute) b.setAttribute('aria-pressed', id === theme ? 'true' : 'false');
    }
  }
  function setTheme(id) {
    theme = id === TODAY || THEMES.some(t => t.id === id) ? id : '';
    paint(); relist();
    return theme;
  }
  // しぼりの 行と 道のりの 札を 作る（名所の 表が 来て から 1回）
  function mount() {
    if (row || !doc || !doc.createElement) return !!row;
    const G = game(), sheet = doc.getElementById && doc.getElementById('sheet');
    if (!G || !Array.isArray(G.spots) || !G.spots.length) return false;
    try {
      const lab = doc.querySelector && doc.querySelector('label[for="destination"]');
      if (lab && lab.appendChild && !routeEl) {
        routeEl = doc.createElement('span'); routeEl.className = 'walk-route'; routeEl.hidden = true;
        if (routeEl.setAttribute) routeEl.setAttribute('aria-hidden', 'true');   // 動く たびに 読み上げない（「あと ◯m」の 札と 同じ）
        lab.appendChild(routeEl);
      }
      if (!sheet || !sheet.insertBefore) return false;
      const r = doc.createElement('div');
      r.id = 'walkThemes';
      if (r.setAttribute) { r.setAttribute('role', 'group'); r.setAttribute('aria-label', '行き先を しぼる'); }
      const add = (id, label) => {
        const b = doc.createElement('button');
        b.type = 'button'; b.guideTheme = id; b.textContent = label;
        b.addEventListener('click', () => setTheme(id));
        r.appendChild(b);
      };
      add('', 'ぜんぶ');
      for (const t of themesIn(G.spots)) add(t.id, t.label);
      add(TODAY, '☀ きょう');   // きょうの 3か所は おわりに（せまい 画面でも 駅・寺社・公園・館 が 先に 見える）
      sheet.insertBefore(r, sheet.firstChild);
      row = r;
      paint();
    } catch (e) { /* しぼりが 出ない だけ */ }
    return !!row;
  }
  // 行き先への 道すじ（pixel.js の cityRoute。いまの 行き先の もの だけ）
  function route() {
    try {
      const G = game(), P = W && W.nishioPixel, g = G && G.guide;
      if (!g || !P || typeof P.cityRoute !== 'function') return null;
      const r = P.cityRoute();
      return r && r.gid === g.id && Array.isArray(r.pts) && r.pts.length ? r : null;
    } catch (e) { return null; }
  }
  function showRoute() {
    if (!routeEl) return;
    const G = game(), g = G && G.guide;
    let m = routeNow && g ? routeMeters(routeNow.pts, G.me, g, G.dist) : NaN;
    if (Number.isFinite(m) && Number.isFinite(straightM) && m < straightM) m = straightM;   // 出て いる「あと ◯m」より 小さい 数は 出さない（札の 書き直しの ずれ）
    const d = Number.isFinite(m) ? dtext(m) : '', t = d ? '道のり ' + d : '';
    if (routeEl.textContent !== t) routeEl.textContent = t;
    routeEl.hidden = !t;
    const lab = routeEl.parentNode;   // 3行に なる 間 だけ 行を つめる（下の 案内の 高さを 変えない）
    if (lab && lab.classList && lab.classList.toggle) lab.classList.toggle('has-route', !!t);
  }
  // 各版の game.js が「あと ◯m」の 札を 書き直す たびに 呼ぶ（同じ 時・同じ 場所で 道のりも 書き直す）
  function shown(m) { straightM = Number.isFinite(m) ? m : NaN; try { routeNow = route(); showRoute(); } catch (e) { /* 札が 出ない だけ */ } }
  const toastEl = () => (doc && doc.getElementById ? doc.getElementById('toast') : null);
  function held() {
    try {
      if (!doc) return false;
      if (doc.hidden) return true;
      if (doc.getElementById && doc.getElementById('walkClear')) return true;
      return !!(doc.querySelector && doc.querySelector('[role="dialog"]:not([hidden]):not(#a2hs)'));
    } catch (e) { return false; }
  }
  // 行き先が 変わったら：寄り道の「はなれて 見た」記録を 消す（着いて すぐ となりの 名所に 続けて 着かない）・すすめる 知らせを 待ちに する
  function goalChanged(id) {
    goalId = id; seenFar = {};
    sg.id = id; sg.state = id && firstGoalSeen ? 'wait' : 'done';   // 開いて すぐの 行き先（自分で えらんで いない）では すすめない
    if (id) firstGoalSeen = true;
  }
  function refresh() {
    const G = game();
    if (!G || !Array.isArray(G.spots) || !G.spots.length) return;
    const g = G.guide, id = g ? g.id : '';
    if (id !== goalId) goalChanged(id);
    routeNow = route();
    const reach = typeof G.reachOf === 'function' ? G.reachOf(g) : 40;
    const all = routeNow ? detours(routeNow.pts, G.spots, visits(), id, G.me, G.dist) : [];
    // いちど 着いた あつかいの 外（reach より 遠く）から 見た 名所 だけ を 寄り道に する（開いて すぐ・着いて すぐ、何も しないで「着いた」に しない）
    for (const d of all) if (d.d > reach) seenFar[d.id] = 1;
    list = all.filter(d => seenFar[d.id]);
    G.cityDetours = list.slice(0, MARK_MAX).map(d => ({ id: d.id, lat: d.lat, lng: d.lng, text: dtext(d.d) }));
  }
  // 各版の game.js が 動く たびに 呼ぶ：寄り道の 名所の 着いた あつかいの 中に 入ったら、めぐった ことに する（行き先は そのまま）
  function moved() {
    try {
      const G = game();
      if (!G || !list.length || typeof G.checkinDetour !== 'function') return 0;
      if ((G.guide ? G.guide.id : '') !== goalId) return 0;   // 行き先が 変わった ばかり（着いた 直後 など）：前の 行き先の 寄り道では 数えない。つぎの 見直しで 作り直す
      const reach = typeof G.reachOf === 'function' ? G.reachOf(G.guide) : 40;
      let n = 0;
      for (const d of list.slice()) if (G.dist(G.me, d) <= reach && G.checkinDetour(d.id)) n++;
      if (n) { refresh(); showRoute(); paint(); }
      return n;
    } catch (e) { return 0; }
  }
  function suggest() {
    const G = game(), g = G && G.guide;
    if (sg.state !== 'wait' || !g || !routeNow) return false;
    const far = G.dist(G.me, g), pick = suggestPick(far, list);
    if (!pick) { sg.state = 'done'; return false; }   // 近い・とちゅうに 名所が 無い：この 行き先では もう すすめない
    const el = toastEl();
    if (held() || (el && el.classList && el.classList.contains('show'))) return false;   // ほかの 知らせ・窓が 出て いる 間は 待つ（かぶせない）
    sg.state = 'done';
    try { if (typeof G.toast === 'function') G.toast(suggestLine(nm(g), dtext(far), nm(pick), dtext(pick.d)), SUGGEST_MS); } catch (e) { /* 知らせられなくても 遊びは つづく */ }
    return true;
  }
  function tick() {
    try {
      if (doc && doc.hidden) return;
      const G = game();
      if (!G || !Array.isArray(G.spots) || !G.spots.length) return;
      mount();
      refresh(); showRoute(); suggest(); paint();
    } catch (e) { /* 道案内が 出ない だけ */ }
  }
  function nextGoal(WK, spots, me, dist, vis) { try { return nextIn(WK, spots, me, dist, vis, themeNow(), ED); } catch (e) { return ''; } }
  function dayMark(id) { try { const G = game(); return !!(G && Array.isArray(G.spots) && today3(G.spots, visits(), ED).some(x => x.id === id && !x.done)); } catch (e) { return false; } }
  function start() {
    if (!ED || !doc || !W) return;
    try { const st = doc.createElement('style'); st.textContent = CSS; (doc.head || doc.documentElement).appendChild(st); } catch (e) { /* 見た目 だけ */ }
    try { if (typeof setInterval === 'function') setInterval(tick, TICK_MS); } catch (e) { /* 見直しが 動かない だけ */ }
  }
  start();
  return { DETOUR_M, FAR_M, DAY_N, MARK_MAX, SUGGEST_MS, THEMES, TODAY, themeOf, themesIn, hash, ymdLocal, dayStart, today3, pool, nextIn, routeMeters, nearOnRoute, offRoute, detours, suggestLine, suggestPick,
    unfilter, ensure, filter, relist, setTheme, shown, moved, tick, nextGoal, dayMark,
    state: () => ({ ed: ED, theme, mounted: !!row, stashed: stash.length, detours: list.map(d => ({ id: d.id, d: Math.round(d.d), off: Math.round(d.off), at: Math.round(d.at), frac: Math.round(d.frac * 100) / 100 })), route: routeEl ? routeEl.textContent : '', suggest: sg.state, goal: goalId }) };
})();
