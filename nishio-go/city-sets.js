// まちの 版（岡崎・安城・碧南）の「セットめぐり」：同じ なかまの 名所（3〜6か所）を ぜんぶ めぐると 1セット そろう。
// ・セットの 表は <版>-go/sets.json（名所の 表 spots.json に ある 名所 だけ。分け方は 名所の 表の 分類と、出典つきの 説明に 書いて ある こと だけ）
// ・進みぐあいは さんぽの 記録（state.visits）から その場で 数える（べつの 記録は 持たない・保存も しない）。前に めぐった 人は はじめから 数に 入る
// ・そろった 知らせは 上の 知らせ（toast）に 1行 だけ。着いた 知らせが 消えて から 出す（かぶせない・窓も カードも 出さない・音なし）
//   開いた ときに もう そろって いた セットは 知らせない（その 回の 中で そろった とき だけ 1回）
// ・表が 来ない・おそい・こわれて いる ときは 何も 出さない（遊びは 今まで どおり）。西尾の 版では 読みこまない
// 2026-12-13 の 足し（くわしくは docs/city-sets2.md）：
// ・「地図の はし めぐり」：名所の 表の 中で いちばん 北・東・南・西の 名所（緯度・経度 だけ で その場で 決める。表 sets.json には 書かない）。2つの 向きが 同じ 名所なら 3か所
// ・下の 案内の 文の 右に、いまの 行き先が 入って いる まだの セット 1つ だけ の 進み（「神社 めぐり 2/4」）。3か所 めぐって から・「まず 3か所」が 出て いる 間は 出さない・入らない ときは 出さない
// ・ぜんぶの セットが そろったら、めぐり帳の 見出しに 👑（字 だけ。知らせの 字は 変えない）
// ・「つづけて 3つ」の 知らせと そろった ときの 短い 音は nishio-go/city-sets2.js（ここは 知らせの 列を 貸す だけ）
window.nsgCitySets = (() => {
  'use strict';
  const MIN = 3, MAX = 6;     // 1セットの 名所の 数
  const SHOW_MS = 4500;       // 知らせを 出して おく 長さ（着いた 知らせと 同じ。動きを へらす 設定でも 縮めない）
  const WAIT_MS = 500, WAIT_MAX = 40;   // 前の 知らせが 消える のを 待つ 間隔と 回数（20秒 待っても 消えなければ 出す）
  const KEEP_TICKS = 3;       // 出して から 2秒 より 前（0.5・1.0・1.5秒め）に 字が 変わって いたら、ほかの 知らせに 上書き された：1回 だけ 出し直す
  const RETRY_MS = 800;       // 表が 6秒で 来なかった とき、1回 だけ 静かに 取り直す までの 間
  const EDGE_ID = 'auto-edges', EDGE_NAME = '地図の はし めぐり';
  const EDGE_NEED = 3;        // 北・東・南・西の べつの 名所が 3か所 以上 の とき だけ 作る（2つの 向きが 同じ 名所なら 1つに 数える。同じ 緯度や 経度で 1つに 決まらない ときは 作らない）
  const BADGE_FROM = 3;       // 下の 案内の セットの 進みは 3か所 めぐって から（「まず 3か所」が 終わる まで、はじめての 人の 画面を 変えない）
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // 表を たしかめて 使える 形に する：名所の 表に 無い id が 1つ でも ある セット・数が 3〜6 で ない セット・名前の 無い セット・同じ id の 2つめは 捨てる
  // spots：遊びの 中の 名所（id は 'f-' つき）。表の id は spots.json の まま（'f-' なし）
  function clean(data, spots) {
    const list = data && Array.isArray(data.sets) ? data.sets : [];
    const byId = new Map();
    for (const s of Array.isArray(spots) ? spots : []) if (s && typeof s.id === 'string') { byId.set(s.id, s); if (s.id.startsWith('f-')) byId.set(s.id.slice(2), s); }
    const out = [], seen = new Set();
    for (const x of list) {
      if (!x || typeof x.id !== 'string' || !x.id || seen.has(x.id)) continue;
      const name = typeof x.name === 'string' ? x.name.trim() : '';
      const ids = Array.isArray(x.spots) ? x.spots : [];
      if (!name || ids.length < MIN || ids.length > MAX) continue;
      const members = [];
      let ok = true;
      for (const id of ids) {
        const s = typeof id === 'string' ? byId.get(id) : null;
        if (!s || members.includes(s)) { ok = false; break; }
        members.push(s);
      }
      if (!ok) continue;
      seen.add(x.id);
      out.push({ id: x.id, name, members: members.map(s => ({ id: s.id, name: s.name, short: s.short || '' })) });
    }
    return out;
  }
  // 地図の はし めぐり：名所の 中で いちばん 北・東・南・西（この 順。同じ 名所は 1回 だけ）の 3〜4か所。緯度・経度 だけ で 決める（名所の 事実は 足さない）。作れない ときは null
  function edges(spots) {
    const list = [], ids = new Set();
    for (const s of Array.isArray(spots) ? spots : []) {
      if (!s || typeof s.id !== 'string' || !s.id || ids.has(s.id) || !Number.isFinite(s.lat) || !Number.isFinite(s.lng)) continue;
      ids.add(s.id); list.push(s);
    }
    if (list.length < EDGE_NEED) return null;
    const top = f => { let best = null, v0 = 0, tie = false; for (const s of list) { const v = f(s); if (!best || v > v0) { best = s; v0 = v; tie = false; } else if (v === v0) tie = true; } return tie ? null : best; };
    const four = [top(s => s.lat), top(s => s.lng), top(s => -s.lat), top(s => -s.lng)];
    if (four.some(s => !s)) return null;
    const uniq = [...new Set(four)];
    if (uniq.length < EDGE_NEED) return null;
    return { id: EDGE_ID, name: EDGE_NAME, auto: true, members: uniq.map(s => ({ id: s.id, name: s.name, short: s.short || '' })) };
  }
  // 表の セット ＋ 地図の はし めぐり（表に 同じ id が あれば 表の ほう だけ）
  function build(data, spots) {
    const out = clean(data, spots), e = edges(spots);
    if (e && !out.some(x => x.id === e.id)) out.push(e);
    return out;
  }
  // 進みぐあい：[{ id, name, n, total, done, last, members:[{ id, name, on }] }]。last：あと 1つ の とき、その のこりの 名所の id（ほかは ''）
  function progress(sets, visits, except) {
    const v = visits && typeof visits === 'object' ? visits : {};
    return (Array.isArray(sets) ? sets : []).map(s => {
      const members = s.members.map(m => ({ id: m.id, name: m.name, short: m.short, on: m.id !== except && !!v[m.id] }));
      const n = members.filter(m => m.on).length, total = members.length;
      return { id: s.id, name: s.name, n, total, done: n >= total, last: n === total - 1 ? members.find(m => !m.on).id : '', members };
    });
  }
  // いま そろって いて、まだ 知らせて いない セット（seen：知らせた・はじめから そろって いた セットの id）
  function fresh(rows, seen) { return (rows || []).filter(r => r.done && !(seen && seen[r.id])); }
  function line(row) { return `✨ セット「${row.name}」が そろった！（${row.total}/${row.total}）`; }
  function allDone(rows) { return Array.isArray(rows) && rows.length > 0 && rows.every(r => r && r.done); }
  // いまの 行き先が 入って いる まだの セット 1つ（のこりが 少ない ほう。同じ なら 表の 順）。無ければ null
  function goalSet(rows, goalId) {
    let pick = null;
    for (const r of Array.isArray(rows) ? rows : []) {
      if (!r || r.done || !goalId || !r.members.some(m => m.id === goalId)) continue;
      if (!pick || r.total - r.n < pick.total - pick.n) pick = r;
    }
    return pick;
  }
  // 下の 案内に 出す 字：長い ほう・入らない とき の 短い ほう
  function badgeText(row, short) { return row ? (short === true ? 'セット' : row.name) + ` ${row.n}/${row.total}` : ''; }
  // あと 1つ で そろう セットの、のこりの 名所の id
  function lastOnes(rows) { return [...new Set((rows || []).map(r => r.last).filter(Boolean))]; }
  // アルバムの めぐり帳に 出す 小さな 欄。文字は ぜんぶ esc を 通す。セットが 無ければ ''
  function html(rows, open, short) {
    if (!rows || !rows.length) return '';
    const nm = m => (typeof short === 'function' ? short(m.name, m.short) : m.name);
    const doneN = rows.filter(r => r.done).length, star = rows.some(r => r.last);
    return `<details class="gd-sets"${open === true ? ' open' : ''}><summary>セット めぐり ${doneN}/${rows.length}${allDone(rows) ? ' 👑' : ''}</summary><ul>`
      + rows.map(r => `<li${r.done ? ' class="done"' : ''}><b>${r.done ? '✓ ' : ''}${esc(r.name)} ${r.n}/${r.total}</b><span>`
        + r.members.map(m => `<i${m.on ? ' class="on"' : ''}>${m.on ? '✓' : r.last === m.id ? '★' : '・'} ${esc(nm(m))}</i>`).join('') + '</span></li>').join('')
      + '</ul>' + (star ? '<small>★：あと 1つで そろう 名所（行き先の 表では 名前の 前に ★）</small>' : '') + '</details>';
  }
  const CSS = `#gcDex .gd-sets{grid-column:1/-1;background:#fffdf4;border:1px solid #ddd5ba;border-radius:10px;font-size:.8rem;line-height:1.5;color:#3d3828;min-width:0}
#gcDex .gd-sets summary{min-height:44px;display:flex;align-items:center;gap:6px;padding:0 12px;font-weight:700;cursor:pointer;list-style:none}
#gcDex .gd-sets summary::-webkit-details-marker{display:none}
#gcDex .gd-sets summary::after{content:'▼';margin-left:auto;font-size:.7em}
#gcDex .gd-sets[open] summary::after{content:'▲'}
#gcDex .gd-sets ul{list-style:none;margin:0;padding:0 12px 4px}
#gcDex .gd-sets li{padding:5px 0;border-top:1px dashed #ddd5ba}
#gcDex .gd-sets li b{display:block}
#gcDex .gd-sets li.done b{color:#1f6b3a}
#gcDex .gd-sets li span{display:block;color:#5a5340}
#gcDex .gd-sets li i{font-style:normal;display:inline-block;margin-right:.9em;overflow-wrap:anywhere;max-width:100%}
#gcDex .gd-sets li i.on{color:#1f6b3a}
#gcDex .gd-sets small{display:block;padding:0 12px 8px;color:#5a5340}
.walk-setp{position:absolute;right:0;top:50%;transform:translateY(-50%);padding:0 6px;border-radius:6px;background:#e3f1dc;color:#1f4d2b;font-size:11px;line-height:1.6;font-weight:700;white-space:nowrap}`;

  /* ===== ここから 画面（版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' ? W.NSG_EDITION.id : '';
  let raw = null, sets = [], based = false, open = false, waiting = false;   // open：欄を 開いて いるか（はじめは どの 画面でも 閉じる。見出しを 押した とき だけ 変える）
  const seen = {}, queue = [], again = {};   // again：上書き されて 出し直した 知らせ（1回 まで）
  const ring = {};   // そろった 知らせ（1回の 着きに 1つ）の うち、まだ 音を 鳴らして いない もの（出た ときに 1回 だけ city-sets2.js へ 知らせる）
  const extra = () => { try { return (W && W.nsgCitySets2) || null; } catch (e) { return null; } };
  const game = () => (W && W.nishioGo) || null;
  const visits = () => { const G = game(); return (G && G.state && G.state.visits) || {}; };
  // 表と 名所が そろって から 1回 だけ 組む（名所の 表は あとから 来る）
  function ensure() {
    if (sets.length) return true;
    const G = game();
    if (!raw || !G || !Array.isArray(G.spots) || !G.spots.length) return false;
    sets = build(raw, G.spots);
    if (!sets.length) raw = null;   // 使える セットが 無い：もう 組み直さない
    return sets.length > 0;
  }
  // はじめから そろって いた セットは 知らせない（except：いま 着いた 名所。着く 前の ようすで 数える）
  function baseline(except) {
    if (based || !ensure()) return;
    based = true;
    for (const r of progress(sets, visits(), except)) if (r.done) seen[r.id] = 1;
  }
  function rows() { return ensure() ? progress(sets, visits()) : []; }
  const toastEl = () => (doc && doc.getElementById ? doc.getElementById('toast') : null);
  // いまは 出さない とき：ページが 見えて いない・ぜんぶ めぐった お祝いの 窓・あそびかた や アルバム などの 窓（role="dialog"）が 開いて いる。
  // 読めない 間に 4.5秒が すぎて しまう ので、閉じる まで 待つ（待ち回数には 数えない）
  function held() {
    try {
      if (!doc) return false;
      if (doc.hidden) return true;
      if (doc.getElementById && doc.getElementById('walkClear')) return true;
      const info = doc.getElementById && doc.getElementById('pxInfo');   // 📖・名所の 窓（読んで いる 間は 出さない。city-guide.js・city-trail.js と 同じ）。本物の 部品（hidden の 属性を 聞ける もの）だけ 見る
      if (info && info.hidden === false && typeof info.hasAttribute === 'function' && !info.hasAttribute('hidden')) return true;
      return !!(doc.querySelector && doc.querySelector('[role="dialog"]:not([hidden]):not(#a2hs)'));
    } catch (e) { return false; }
  }
  function pump(n) {
    if (!queue.length) { waiting = false; return; }
    if (held()) { setTimeout(() => pump(n), WAIT_MS); return; }
    const el = toastEl();
    const busy = !!(el && el.classList && el.classList.contains('show'));
    if (busy && n < WAIT_MAX) { setTimeout(() => pump(n + 1), WAIT_MS); return; }   // 着いた 知らせ（ほかの 知らせ）が 出て いる 間は 待つ
    const G = game(), text = queue.shift();
    try { if (G && typeof G.toast === 'function') G.toast(text, SHOW_MS); } catch (e) { /* 知らせられなくても 遊びは つづく */ }
    if (ring[text]) { delete ring[text]; try { const X = extra(); if (X && typeof X.jingle === 'function') X.jingle(); } catch (e) { /* 音が 無い だけ */ } }   // そろった 知らせが 出た とき（出し直し では 鳴らさない）
    try { const X = extra(); if (X && typeof X.shown === 'function') X.shown(text); } catch (e) { /* 覚えない だけ */ }   // 本当に 出た 知らせを city-sets2.js へ（「つづけて 3つ」は 出た とき に 覚える）
    setTimeout(() => keep(text, 1), WAIT_MS);
  }
  // 出した 知らせが 2秒 たつ 前に ほかの 字に 変わって いたら（建物の 名前・カードの 知らせ）、列の 先に もどして 出し直す（1回 まで）
  function keep(text, k) {
    const el = toastEl();
    if (el && el.textContent !== text && !again[text]) { again[text] = 1; queue.unshift(text); pump(0); return; }
    if (k < KEEP_TICKS) { setTimeout(() => keep(text, k + 1), WAIT_MS); return; }
    setTimeout(() => pump(0), WAIT_MS);
  }
  // 各版の game.js が、名所に はじめて 着いた とき に 呼ぶ（着いた 知らせを 出した あと）
  function arrived(id) {
    let n = 0;
    try {
      baseline(id);
      if (based) {
        const got = fresh(progress(sets, visits()), seen);
        got.forEach((r, i) => { seen[r.id] = 1; const t = line(r); queue.push(t); if (!i) ring[t] = 1; });   // 音は 1回の 着きに 1回 まで（2つ いっしょに そろっても はじめの 知らせ だけ）
        n = got.length;
      }
    } catch (e) { n = 0; }
    try { const X = extra(); if (X && typeof X.arrived === 'function') X.arrived(id); } catch (e) { /* 「つづけて 3つ」が 出ない だけ */ }   // セットの 知らせの うしろに 並ぶ
    try { if (queue.length && !waiting) { waiting = true; pump(0); } } catch (e) { /* 知らせが 出ない だけ */ }
    paintBadge();
    return n;
  }
  // ほかの 1行の 知らせ（city-sets2.js の「つづけて 3つ」）を 同じ 列に 並べる：着いた 知らせ・セットの 知らせに かぶせない
  function say(text) {
    try {
      if (!ED || typeof text !== 'string' || !text || queue.includes(text)) return false;
      queue.push(text);
      if (!waiting) { waiting = true; pump(0); }
      return true;
    } catch (e) { return false; }
  }
  // 下の 案内（#walkStatus）の 右の 小さな 進み。各版の game.js が 案内の 文を 書いた あと に 呼ぶ（textContent が 札を 消す ので、その たびに 付け直す）。
  // 出さない とき：行き先が 無い・3か所 めぐる 前・「まず 3か所」の 札が 出て いる・行き先が まだの セットに 入って いない・付けると 案内の 行が ふえる（高さが 変わる）
  let badge = null, lastStatus = null, lastGoal = '';
  function goalBadge(status, goalId) { lastStatus = status || null; lastGoal = typeof goalId === 'string' ? goalId : ''; return paintBadge(); }
  function paintBadge() {
    try {
      const status = lastStatus;
      if (!ED || !doc || !status) return '';
      if (badge && badge.parentNode) badge.parentNode.removeChild(badge);
      if (status.style) status.style.paddingRight = '';
      if (!lastGoal) return '';
      if (status.classList && status.classList.contains('has3')) return '';
      const v = visits(), G = game();
      if (!G || !Array.isArray(G.spots) || G.spots.filter(s => v[s.id]).length < BADGE_FROM) return '';
      const row = goalSet(rows(), lastGoal);
      if (!row) return '';
      if (!badge) { badge = doc.createElement('span'); badge.className = 'walk-setp'; if (badge.setAttribute) badge.setAttribute('aria-hidden', 'true'); }   // 読み上げには 入れない（案内の 文（role="status"）が 札の 付け直しの たびに 読み直されない ように）
      const h0 = status.offsetHeight;
      for (const text of [badgeText(row), badgeText(row, true)]) {
        badge.textContent = text;
        status.appendChild(badge);
        const w = badge.offsetWidth;
        if (status.style) { status.style.position = 'relative'; if (Number.isFinite(w) && w > 0) status.style.paddingRight = (w + 8) + 'px'; }
        if (!(h0 > 0) || status.offsetHeight <= h0) return text;   // 行が ふえない：出す
        status.removeChild(badge);                                  // 行が ふえた：短い 字で ためす。だめなら 出さない（重ねる より 出さない）
        if (status.style) status.style.paddingRight = '';
      }
      return '';
    } catch (e) { return ''; }
  }
  // 行き先の 表の ★（edition-walk.js の setGoalMark に わたす）
  function mark(id) { try { return lastOnes(rows()).includes(id); } catch (e) { return false; } }
  function albumHTML() {
    try {
      const r = rows();
      if (!r.length) return '';
      const WK = W && W.nsgEditionWalk;
      return html(r, open, WK && WK.shortName);
    } catch (e) { return ''; }
  }
  function start() {
    if (!ED || !doc || typeof fetch !== 'function') return;
    try { const st = doc.createElement('style'); st.textContent = CSS; (doc.head || doc.documentElement).appendChild(st); } catch (e) { /* 見た目 だけ */ }
    // 開け閉めは 塗り直し（アルバムは 中身を 作り直す）の あとも 同じに する。覚える のは 見出しを 本当に 押した とき だけ
    try { doc.addEventListener('click', e => { const t = e && e.target, sm = t && t.closest ? t.closest('.gd-sets summary') : null; if (sm) { const d = sm.parentNode; open = !(d && d.open); } }, true); } catch (e) { /* 無くても 開け閉めは できる */ }
    try { if (W.nsgEditionWalk && W.nsgEditionWalk.setGoalMark) W.nsgEditionWalk.setGoalMark(mark); } catch (e) { /* ★ が 出ない だけ */ }
    try { if (W.addEventListener) W.addEventListener('resize', () => { paintBadge(); }); } catch (e) { /* 回した とき に 見直さない だけ */ }   // 画面の 幅が 変わった：入るか どうかを 見直す
    load(0);
  }
  // 表を 取る。6秒で 来ない・つながらない ときは 1回 だけ 静かに 取り直す（返事が 来て 中身が だめな ときは 取り直さない）
  function load(attempt) {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 6000) : 0;   // おそい ときは あきらめる（遊びは 待たせない）
    let p, answered = false;
    const retry = () => { if (!attempt && !answered) setTimeout(() => load(1), RETRY_MS); };
    try { p = fetch(ED + '-go/sets.json', ctrl ? { signal: ctrl.signal } : {}); } catch (e) { clearTimeout(timer); retry(); return; }
    Promise.resolve(p).then(r => { answered = true; if (!r || !r.ok) throw new Error('sets.json'); return r.json(); })
      .then(d => { clearTimeout(timer); if (d && Array.isArray(d.sets)) { raw = d; baseline(); paintBadge(); } })
      .catch(() => { clearTimeout(timer); retry(); });
  }
  start();
  return { MIN, MAX, SHOW_MS, clean, progress, fresh, line, lastOnes, html, arrived, mark, albumHTML, rows,
    EDGE_ID, EDGE_NAME, EDGE_NEED, BADGE_FROM, edges, build, allDone, goalSet, badgeText, goalBadge, say,
    state: () => ({ ed: ED, ready: sets.length > 0, based, open, seen: Object.keys(seen), queued: queue.length, badge: badge && badge.parentNode ? badge.textContent : '' }) };
})();
