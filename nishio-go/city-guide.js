// まちの 版（岡崎・安城・碧南）の「行き先と 道案内」（2026-12-13）。くわしくは docs/city-guide.md
// ・しぼり：行き先の 表の 上に 小さな ボタン（駅・寺社・公園・館・☀ きょう。3か所 めぐって から 出す・もう 1回 押すと ぜんぶ に もどる）。分け方は 名所の 表（spots.json）の 分類（cat）だけ。
//   分けられない 名所（城・見どころ・史跡・役所）は しぼらない とき に だけ 出る。いまの 行き先は しぼっても 表に のこす（行き先は 勝手に 変えない）
// ・道のり：「あと ◯m」（まっすぐ）の 札の 下に、めいろの 道すじに そった 残り「道のり ◯m」。まっすぐの 数 より 小さく ならない
// ・寄り道：道すじから 40m 以内の まだの 名所に 小さな 札（地図の 上は ひし形 と 距離の 数字 だけ）。そこへ 着いたら いつもの ように めぐった ことに なる
// ・きょうの 3か所：その 日（日本の 日づけ）と まちで 決まる 3か所。保存は 使わない（さんぽの 記録の 時刻 だけ 見る）。表の 行に ☀
// ・遠い 行き先（まっすぐ 500m より 遠い）を えらんだ とき、道すじの そばに まだの 名所が あれば 上の 知らせで 1回 だけ すすめる（行き先は 変えない）
// ・止まって いる 間の 手本（📱）を 下の 案内の 上に 置く（案内の 本当の 高さを 手本 自身に 入れる）
// 窓・カード・音は 足さない。名所の 表・道すじが 来ない 間は 何も 出さない（遊びは 今まで どおり）。西尾と ほかの まちでは 読みこまない
window.nsgCityGuide = (() => {
  'use strict';
  const DETOUR_M = 40;      // 道すじから これ 以内の まだの 名所を 寄り道に する（m）。着いた あつかいの 近さ（reach）と 同じ：道すじを たどれば 必ず 着ける 名所 だけ に 札を 出す
  const ROUTE_NEAR = 17;    // 道すじの「いちばん 近い 点」に いる と みなす 近さ（m。マス 24m の 対角の 半分）
  const ROUTE_SLACK = 34;   // その 点に いる ときは、行き先と 同じ ゆるめ（マス 1つの 対角）で 着いた ことに する
  const CHIPS_FROM = 3;     // しぼりの ボタンは 3か所 めぐって から（「まず 3か所」が 終わる まで、はじめての 人の 画面を 変えない）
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

  // きょうの 3か所：日づけ（日本の 時刻）と まちの 名前 から 決まる 並び。きのう までに めぐった 名所は 入れない（きょう めぐった 名所は ✓ で のこる）
  function hash(str) {   // FNV-1a（32bit）
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return h >>> 0;
  }
  // 日づけは エンジンと 同じ 日本の 時刻（各版の game.js の ymd と 同じ 出し方）。'YYYY-MM-DD'
  function ymdTokyo(date) {
    const d = date instanceof Date && Number.isFinite(date.getTime()) ? date : new Date();
    try { const t = d.toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' }); if (/^\d{4}-\d{2}-\d{2}$/.test(t)) return t; } catch (e) { /* 下の 出し方へ */ }
    return new Date(d.getTime() + 9 * 3600000).toISOString().slice(0, 10);
  }
  const okDay = day => (typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : ymdTokyo());
  function dayStart(day) { return Date.parse(okDay(day) + 'T00:00:00+09:00'); }   // その 日の 日本の 0時
  function today3(spots, visits, city, day0) {
    const v = visits && typeof visits === 'object' ? visits : {}, day = okDay(day0), t0 = dayStart(day);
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
    try {
      const id = walk.firstGoal(p, me, dist, visits, walk.NEXT_FAR) || '', s = id && p.find(x => x.id === id);
      // なかまの のこりが すぐ そば（NEXT_FAR 以内）しか 無い ときは ''：続けて 着いて しまう ので、いつもの えらび方に まかせる
      return s && dist(me, s) > walk.NEXT_FAR ? id : '';
    } catch (e) { return ''; }
  }

  // 道のり：いまの 場所 → 道すじの マス → 行き先 を つないだ 長さ（m）。まっすぐの 距離と 同じ はかり方（dist）なので、まっすぐ より 短く ならない
  function routeMeters(pts, me, goal, dist) {
    if (!Array.isArray(pts) || !pts.length || !me || !goal || typeof dist !== 'function') return NaN;
    // お米の いる マスの まん中（pts[0]）は とばす：マスの 中を 前へ 進む 間に 数が ふえない（うしろの まん中へ もどる ぶんを 足さない）
    let m = 0, a = me;
    for (const p of (pts.length > 1 ? pts.slice(1) : pts)) { if (!p || !Number.isFinite(p.lat) || !Number.isFinite(p.lng)) return NaN; m += dist(a, p); a = p; }
    m += dist(a, goal);
    return Number.isFinite(m) ? m : NaN;
  }
  // 名所に いちばん 近い 道すじ（折れ線）の 上の 点：{ off：そこ までの はなれ（m）, at：道すじの はじめ から そこ までの 長さ（m）, total：道すじの 長さ（m）}。近い 所 だけ なので 平らな 面で はかる
  function nearOnRoute(pts, spot) {
    if (!Array.isArray(pts) || !pts.length || !spot) return { off: Infinity, at: 0, total: 0, near: null };
    const ky = 110574, kx = 111320 * Math.cos(spot.lat * Math.PI / 180);
    const xy = p => [(p.lng - spot.lng) * kx, (p.lat - spot.lat) * ky];
    let a = xy(pts[0]), off = Math.hypot(a[0], a[1]), at = 0, run = 0, q = a;
    for (let i = 1; i < pts.length; i++) {
      const b = xy(pts[i]), dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy, L = Math.sqrt(L2);
      const t = L2 ? Math.max(0, Math.min(1, -(a[0] * dx + a[1] * dy) / L2)) : 0;
      const d = Math.hypot(a[0] + dx * t, a[1] + dy * t);
      if (d < off) { off = d; at = run + L * t; q = [a[0] + dx * t, a[1] + dy * t]; }
      run += L; a = b;
    }
    return { off, at, total: run, near: { lat: spot.lat + q[1] / ky, lng: spot.lng + q[0] / kx } };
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
      if (n.off <= lim) out.push({ id: s.id, name: s.name, short: s.short || '', lat: s.lat, lng: s.lng, off: n.off, at: n.at, near: n.near, frac: n.total > 0 ? n.at / n.total : 0, d: dist(me, s) });
    }
    return out.sort((a, b) => a.d - b.d);
  }
  // 短く（320px の 画面で 2行 まで）：距離と 名所の 短い 名前 だけ。知らせは 空白で だけ 折り返す（style.css の word-break:keep-all）ので、1行め「🧭 とちゅう（◯m）に」・2行め 名前 に なる ように 並べる
  function suggestLine(spotName, spotText) { return `🧭 とちゅう${spotText ? '（' + spotText + '）' : ''}に ${spotName}`; }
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
@media (max-width:360px){#walkThemes button{min-width:40px;padding:0 4px}}
@media (orientation:landscape) and (max-height:480px){#walkThemes{display:none}}`;
  const SHORT_Q = '(orientation:landscape) and (max-height:480px)';   // 横向きの 低い 画面：地図が せまい ので しぼりの 行は 出さない（しぼりも かけない）

  /* ===== ここから 画面（版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' ? W.NSG_EDITION.id : '';
  let theme = '', row = null, routeEl = null, straightM = NaN, list = [], routeNow = null;
  const stash = [];          // しぼりで 表から 外して ある 行（option）
  let due = {}, sgText = '';   // due：着いた のに 窓・知らせで 数えられなかった 寄り道（消えたら 数える）・sgText：自分が 出した「とちゅうに …」の 文
  let seenFar = {}, goalId = null, pickedId = null, said = null;   // pickedId：遊ぶ 人が 表で えらんだ 行き先・said：寄り道の 知らせ（すぐ 上書き されたら 1回 出し直す）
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
    const keep = new Set(pool(spots, vis, th, ED, today()).map(s => s.id));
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
  const today = () => { const G = game(); try { return G && typeof G.ymd === 'function' ? G.ymd() : ''; } catch (e) { return ''; } };
  function paint() {
    if (!row) return;
    const G = game(), t3 = G && Array.isArray(G.spots) ? today3(G.spots, visits(), ED, today()) : [];
    for (const b of row.children || []) {
      const id = b.guideTheme || '';
      if (id === TODAY) { const t = '☀ きょう ' + t3.filter(x => x.done).length + '/' + t3.length; if (b.textContent !== t) b.textContent = t; b.hidden = !t3.length; }
      if (b.setAttribute) b.setAttribute('aria-pressed', id === theme ? 'true' : 'false');
    }
  }
  // ボタンを 押す：その なかまに しぼる。押して ある ボタンを もう 1回 押すと ぜんぶに もどる
  function setTheme(id) {
    const want = id === TODAY || THEMES.some(t => t.id === id) ? id : '';
    theme = want === theme ? '' : want;
    paint(); relist();
    return theme;
  }
  // しぼって いる なかまに まだの 名所が 無く なった（☀ は きょうの 3か所を ぜんぶ めぐった・3か所が 無い）：しぼりを 外す（押して ある ボタンの まま 表が ぜんぶ に 見えない ように）
  function checkTheme() {
    if (!theme) return false;
    const G = game();
    if (!G || !Array.isArray(G.spots)) return false;
    const v = visits();
    if (pool(G.spots, v, theme, ED, today()).some(s => !v[s.id])) return false;
    theme = ''; paint();
    const s = sel();
    if (stash.length && !(doc && doc.activeElement === s)) relist();   // 表を 開いて いる 間は さわらない（つぎに 開く 前に game.js が 並べ直す）
    return true;
  }
  // 道のりの 札を 作る（名所の 表が 来て から 1回）。しぼりの 行は CHIPS_FROM か所 めぐって から（着いた ときに ふえる 数 なので、歩いて いる とちゅうで 画面が 動かない）
  function mount() {
    if (!doc || !doc.createElement) return false;
    const G = game(), sheet = doc.getElementById && doc.getElementById('sheet');
    if (!G || !Array.isArray(G.spots) || !G.spots.length) return false;
    try {
      const lab = doc.querySelector && doc.querySelector('label[for="destination"]');
      if (lab && lab.appendChild && !routeEl) {
        routeEl = doc.createElement('span'); routeEl.className = 'walk-route'; routeEl.hidden = true;
        if (routeEl.setAttribute) routeEl.setAttribute('aria-hidden', 'true');   // 動く たびに 読み上げない（「あと ◯m」の 札と 同じ）
        lab.appendChild(routeEl);
      }
      if (row || !sheet || !sheet.insertBefore || Object.keys(visits()).length < CHIPS_FROM) return !!row;
      const r = doc.createElement('div');
      r.id = 'walkThemes';
      if (r.setAttribute) { r.setAttribute('role', 'group'); r.setAttribute('aria-label', '行き先を しぼる（もう 1回 押すと ぜんぶ）'); }
      const add = (id, label) => {
        const b = doc.createElement('button');
        b.type = 'button'; b.guideTheme = id; b.textContent = label;
        b.addEventListener('click', () => setTheme(id));
        r.appendChild(b);
      };
      for (const t of themesIn(G.spots)) add(t.id, t.label);
      add(TODAY, '☀ きょう');
      sheet.insertBefore(r, sheet.firstChild);
      row = r;
      paint();
    } catch (e) { /* しぼりが 出ない だけ */ }
    return !!row;
  }
  // 止まって いる 間の 手本（ゆれる 📱＝#tiltHint。pixel.js が 作る）を、本当の 下の 案内の 上に 置く。
  // style.css は --sheet-h（無ければ 80px）で 高さを 決めるが、まちの 版は それを 入れて いない ので、案内が 80px より 高いと 手本が うしろに かくれた。
  // 入れる のは #tiltHint 自身 に だけ（ほかの 部品の 置き場は 変えない）
  function liftHint() {
    try {
      const h = doc.getElementById('tiltHint'), sh = doc.getElementById('sheet');
      if (!h || !sh || !h.style || !h.style.setProperty) return false;
      const px = Math.round(sh.offsetHeight || 0) + 'px';
      if (px !== '0px' && h.style.getPropertyValue('--sheet-h') !== px) h.style.setProperty('--sheet-h', px);
      return true;
    } catch (e) { return false; }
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
      const info = doc.getElementById && doc.getElementById('pxInfo');   // 📖・名所の 窓
      if (info && info.hidden === false) return true;
      return !!(doc.querySelector && doc.querySelector('[role="dialog"]:not([hidden]):not(#a2hs)'));
    } catch (e) { return false; }
  }
  const toastOn = () => { const el = toastEl(); return !!(el && el.classList && el.classList.contains('show')); };
  // 行き先が 変わったら：寄り道の「はなれて 見た」記録を 消す（着いて すぐ となりの 名所に 続けて 着かない）・すすめる 知らせを 待ちに する
  function goalChanged(id) {
    goalId = id; seenFar = {}; due = {};
    sg.id = id; sg.state = id && pickedId === id ? 'wait' : 'done';   // 遊ぶ 人が 表で えらんだ 行き先 だけ（開いて すぐ・着いた あとの 自動の 行き先では すすめない）
  }
  // 各版の game.js が、表で 行き先を えらんだ とき に 呼ぶ
  function chosen() { const G = game(); pickedId = G && G.guide ? G.guide.id : null; }
  // 寄り道の 名所に 着いた あつかいか：reach 以内、または 道すじの いちばん 近い 点に いて 行き先と 同じ ゆるめ の 中
  function arrived(G, d, reach) {
    const dd = G.dist(G.me, d);
    if (dd <= reach) return 1;
    return d.near && dd <= reach + ROUTE_SLACK && G.dist(G.me, d.near) <= ROUTE_NEAR ? 2 : 0;
  }
  function refresh() {
    const G = game();
    if (!G || !Array.isArray(G.spots) || !G.spots.length) return;
    const g = G.guide, id = g ? g.id : '';
    if (id !== goalId) goalChanged(id);
    routeNow = route();
    const reach = typeof G.reachOf === 'function' ? G.reachOf(g) : 40;
    const all = routeNow ? detours(routeNow.pts, G.spots, visits(), id, G.me, G.dist) : [];
    // いちど 着いた あつかいの 外 から 見た 名所 だけ を 寄り道に する（開いて すぐ・着いて すぐ、何も しないで「着いた」に しない）
    for (const d of all) if (!arrived(G, d, reach)) seenFar[d.id] = 1;
    list = all.filter(d => seenFar[d.id]);
    G.cityDetours = list.slice(0, MARK_MAX).map(d => ({ id: d.id, lat: d.lat, lng: d.lng, text: dtext(d.d) }));
  }
  // 各版の game.js が 動く たびに 呼ぶ：寄り道の 名所の 着いた あつかいの 中に 入ったら、めぐった ことに する（行き先は そのまま）
  function moved() {
    try {
      const G = game();
      if (!G || !Array.isArray(G.spots) || (!list.length && !Object.keys(due).length) || typeof G.checkinDetour !== 'function') return 0;
      if ((G.guide ? G.guide.id : '') !== goalId) return 0;   // 行き先が 変わった ばかり（着いた 直後 など）：前の 行き先の 寄り道では 数えない。つぎの 見直しで 作り直す
      const reach = typeof G.reachOf === 'function' ? G.reachOf(G.guide) : 40;
      let n = 0;
      // 窓（📖・あそびかた・アルバム）・ほかの 知らせ（行き先に 着いた 知らせ など）が 出て いる 間は 数えない（かぶせない）。
      // その 間に 着いた 名所は おぼえて おき（due）、消えた あと の 動き・見直しで、まだ 近く（行き先と 同じ ゆるめ の 中）に いれば 数える。
      // 自分が 出した「とちゅうに …」の 知らせ だけ は 上書き して よい（その 名所に 着いた 知らせ なので）
      const el0 = toastEl(), restT = W && W.nsgCityTrail && W.nsgCityTrail.REST_TEXT;   // 「ひとやすみ」の 知らせ（city-trail.js）は 寄り道を 止めない（着いた 知らせで 上書き して よい）
      const runT = W && W.nsgCitySets2 && W.nsgCitySets2.TEXT;   // 「つづけて 3つ」の 知らせ（city-sets2.js）も 寄り道を 止めない（着いた 知らせで 上書き して よい。city-sets.js が 1回 出し直す）
      const skyT = W && W.nsgCitySky && W.nsgCitySky.TEXT;   // 季節の あいさつ（city-sky.js）も 寄り道を 止めない（着いた 知らせで 上書き して よい。city-sky.js が 1回 出し直す）
      const wait = held() || (toastOn() && !(sgText && el0 && el0.textContent === sgText) && !(restT && el0 && el0.textContent === restT) && !(runT && el0 && el0.textContent === runT) && !(skyT && el0 && el0.textContent === skyT));
      for (const d of list.slice()) {
        if (n) break;   // 1回に 1つ（知らせを 重ねない）
        const how = arrived(G, d, reach);
        if (wait) { if (how) due[d.id] = 1; continue; }
        if (how && G.checkinDetour(d.id, how === 2)) n++;
      }
      // おぼえて おいた 名所（通りすぎて 道すじの 表から 外れて いても）：まだ 近ければ 数える。はなれて いたら わすれる
      if (!wait) for (const id of Object.keys(due)) {
        const sp = G.spots.find(x => x.id === id);
        if (!sp || visits()[id] || G.dist(G.me, sp) > reach + ROUTE_SLACK) { delete due[id]; continue; }
        if (!n && G.checkinDetour(id, true)) { n++; delete due[id]; }
      }
      if (n) { const el = toastEl(); said = el ? { text: el.textContent, at: Date.now(), again: false } : null; refresh(); showRoute(); mount(); checkTheme(); paint(); }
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
    sgText = suggestLine(nm(pick), dtext(pick.d));
    try { if (typeof G.toast === 'function') G.toast(sgText, SUGGEST_MS); } catch (e) { /* 知らせられなくても 遊びは つづく */ }
    return true;
  }
  // 寄り道の 知らせが 2秒 たつ 前に ほかの 知らせ（すぐ あとに 着いた 行き先 など）に 上書き されたら、その 知らせが 消えて から 1回 だけ 出し直す
  function resay() {
    if (!said) return;
    const el = toastEl(), G = game();
    if (!said.again) {
      if (Date.now() - said.at >= 2000) { said = null; return; }
      if (el && toastOn() && el.textContent !== said.text) said.again = true;
      return;
    }
    if (held() || toastOn()) return;
    const t = said.text; said = null;
    try { if (G && typeof G.toast === 'function') G.toast(t, 4500); } catch (e) { /* 知らせられなくても 遊びは つづく */ }
  }
  function tick() {
    try {
      liftHint();
      if (doc && doc.hidden) return;
      const G = game();
      if (!G || !Array.isArray(G.spots) || !G.spots.length) return;
      mount(); checkTheme();
      refresh(); showRoute(); resay(); moved(); suggest(); paint();
    } catch (e) { /* 道案内が 出ない だけ */ }
  }
  function nextGoal(WK, spots, me, dist, vis) { try { return nextIn(WK, spots, me, dist, vis, themeNow(), ED, today()); } catch (e) { return ''; } }
  function dayMark(id) { try { const G = game(); return !!(G && Array.isArray(G.spots) && today3(G.spots, visits(), ED, today()).some(x => x.id === id && !x.done)); } catch (e) { return false; } }
  function start() {
    if (!ED || !doc || !W) return;
    try { const st = doc.createElement('style'); st.textContent = CSS; (doc.head || doc.documentElement).appendChild(st); } catch (e) { /* 見た目 だけ */ }
    try { if (typeof setInterval === 'function') setInterval(tick, TICK_MS); } catch (e) { /* 見直しが 動かない だけ */ }
    // 下の 案内の 高さが 変わったら すぐ 手本の 置き場を 直す（ResizeObserver が 無い 端末は 上の 0.5秒 ごとの 見直しと、画面の 大きさが 変わった とき）
    try { const sh = doc.getElementById && doc.getElementById('sheet'); if (sh && typeof W.ResizeObserver === 'function') new W.ResizeObserver(liftHint).observe(sh); } catch (e) { /* 0.5秒 ごとの 見直しが 直す */ }
    try { if (W.addEventListener) W.addEventListener('resize', liftHint); } catch (e) { /* 同上 */ }
  }
  start();
  return { DETOUR_M, FAR_M, DAY_N, MARK_MAX, SUGGEST_MS, ROUTE_NEAR, ROUTE_SLACK, CHIPS_FROM, THEMES, TODAY, themeOf, themesIn, hash, ymdTokyo, dayStart, today3, pool, nextIn, routeMeters, nearOnRoute, offRoute, detours, suggestLine, suggestPick,
    unfilter, ensure, filter, relist, setTheme, checkTheme, liftHint, chosen, shown, moved, tick, nextGoal, dayMark,
    state: () => ({ ed: ED, theme, mounted: !!row, stashed: stash.length, detours: list.map(d => ({ id: d.id, d: Math.round(d.d), off: Math.round(d.off), at: Math.round(d.at), frac: Math.round(d.frac * 100) / 100 })), route: routeEl ? routeEl.textContent : '', suggest: sg.state, goal: goalId }) };
})();
