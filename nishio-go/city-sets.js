// まちの 版（岡崎・安城・碧南）の「セットめぐり」：同じ なかまの 名所（3〜6か所）を ぜんぶ めぐると 1セット そろう。
// ・セットの 表は <版>-go/sets.json（名所の 表 spots.json に ある 名所 だけ。分け方は 名所の 表の 分類と、出典つきの 説明に 書いて ある こと だけ）
// ・進みぐあいは さんぽの 記録（state.visits）から その場で 数える（べつの 記録は 持たない・保存も しない）。前に めぐった 人は はじめから 数に 入る
// ・そろった 知らせは 上の 知らせ（toast）に 1行 だけ。着いた 知らせが 消えて から 出す（かぶせない・窓も カードも 出さない・音なし）
//   開いた ときに もう そろって いた セットは 知らせない（その 回の 中で そろった とき だけ 1回）
// ・表が 来ない・おそい・こわれて いる ときは 何も 出さない（遊びは 今まで どおり）。西尾の 版では 読みこまない
window.nsgCitySets = (() => {
  'use strict';
  const MIN = 3, MAX = 6;     // 1セットの 名所の 数
  const SHOW_MS = 4500;       // 知らせを 出して おく 長さ（着いた 知らせと 同じ。動きを へらす 設定でも 縮めない）
  const WAIT_MS = 500, WAIT_MAX = 40;   // 前の 知らせが 消える のを 待つ 間隔と 回数（20秒 待っても 消えなければ 出す）
  const KEEP_TICKS = 3;       // 出して から 2秒 より 前（0.5・1.0・1.5秒め）に 字が 変わって いたら、ほかの 知らせに 上書き された：1回 だけ 出し直す
  const RETRY_MS = 800;       // 表が 6秒で 来なかった とき、1回 だけ 静かに 取り直す までの 間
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
  // あと 1つ で そろう セットの、のこりの 名所の id
  function lastOnes(rows) { return [...new Set((rows || []).map(r => r.last).filter(Boolean))]; }
  // アルバムの めぐり帳に 出す 小さな 欄。文字は ぜんぶ esc を 通す。セットが 無ければ ''
  function html(rows, open, short) {
    if (!rows || !rows.length) return '';
    const nm = m => (typeof short === 'function' ? short(m.name, m.short) : m.name);
    const doneN = rows.filter(r => r.done).length, star = rows.some(r => r.last);
    return `<details class="gd-sets"${open === true ? ' open' : ''}><summary>セット めぐり ${doneN}/${rows.length}</summary><ul>`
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
#gcDex .gd-sets small{display:block;padding:0 12px 8px;color:#5a5340}`;

  /* ===== ここから 画面（版の ページで だけ 動く）===== */
  const W = typeof window !== 'undefined' ? window : null, doc = typeof document !== 'undefined' ? document : null;
  const ED = W && W.NSG_EDITION && typeof W.NSG_EDITION.id === 'string' ? W.NSG_EDITION.id : '';
  let raw = null, sets = [], based = false, open = false, waiting = false;   // open：欄を 開いて いるか（はじめは どの 画面でも 閉じる。見出しを 押した とき だけ 変える）
  const seen = {}, queue = [], again = {};   // again：上書き されて 出し直した 知らせ（1回 まで）
  const game = () => (W && W.nishioGo) || null;
  const visits = () => { const G = game(); return (G && G.state && G.state.visits) || {}; };
  // 表と 名所が そろって から 1回 だけ 組む（名所の 表は あとから 来る）
  function ensure() {
    if (sets.length) return true;
    const G = game();
    if (!raw || !G || !Array.isArray(G.spots) || !G.spots.length) return false;
    sets = clean(raw, G.spots);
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
    try {
      baseline(id);
      if (!based) return 0;
      const got = fresh(progress(sets, visits()), seen);
      for (const r of got) { seen[r.id] = 1; queue.push(line(r)); }
      if (got.length && !waiting) { waiting = true; pump(0); }
      return got.length;
    } catch (e) { return 0; }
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
      .then(d => { clearTimeout(timer); if (d && Array.isArray(d.sets)) { raw = d; baseline(); } })
      .catch(() => { clearTimeout(timer); retry(); });
  }
  start();
  return { MIN, MAX, SHOW_MS, clean, progress, fresh, line, lastOnes, html, arrived, mark, albumHTML, rows,
    state: () => ({ ed: ED, ready: sets.length > 0, based, open, seen: Object.keys(seen), queued: queue.length }) };
})();
