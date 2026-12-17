// まちの 版（岡崎・安城・碧南）の「おかえり」の 帯（2026-12-16 運営者「UI/UX を 改善」。docs/uiux-video-1216.md）
// 西尾には お米の「おかえり」（nishio-go/okaeri.js・pixel.js の okaeriStep）が あるが、まちの 版には もどって きた 人への ひと言が 無かった。
// ・前に 遊んだ 日 から 1日 以上 あけて 開いた とき だけ、遊べる よう に なって から 1回、下の 案内の すぐ 上に 小さな 帯：
//     「おかえり！ 3日ぶりだね」＋「名所 4/20 めぐったよ。あと 16か所」（はじめての 日 から 7・30・100・365日め の 日 は「あそびはじめて 30日め！」）
//   めぐった 数・名所の 数は ゲームの 記録（nishioGo.state.visits・nishioGo.spots）を 読む だけ。
// ・同じ 日に もう一度・はじめて の 人には 出さない。窓（あそびかた・名所の 説明・アルバム）が 開いて いる 間・手本の 指（#tapDemo）に かかる 間は 待つ／よける。
// ・帯は さわれない（pointer-events:none）：上を タップ しても 地図へ とどく（傾きの 許可・手本の タップは 今まで どおり）。窓・音・始まりの 画面・着いた ときの カードは 足さない。
// ・出て いる 長さ：5.5秒（字の 数で のばす。動きを へらす 設定 でも 同じ 長さ。動きは こさ だけ）。字は textContent。
// ・保存：<版>-go:nsg_back（{ v:1, last：最後に 見た 時刻, first：はじめて 見た 時刻 }）。30秒 ごと・かくれた とき に 書く。保存が 無い・こわれて いる ときは 出さない（止まらない）。
// 西尾・蒲郡・高浜・幸田 では 何も しない（版の 名前を 見る。cityEd() は 町も ふくむ ので 使わない）。
// A/B style の simple（nishio-go/ab-style.js）では 帯 を 出さない（記録 は 書く。docs/city-style.md）。
window.nsgCityBack = (() => {
  'use strict';
  const VER = 1;
  const CITIES = ['okazaki', 'anjo', 'hekinan'];
  const DAY = 86400000;
  const LONG = 30;             // この 日数 いじょうは 数えずに「ひさしぶり」
  const SHOW_MS = 5500;        // 帯を 出して おく 長さ
  const PER_CHAR_MS = 80, MAX_MS = 9000;   // 長い 字は のばす
  const SAVE_MS = 30000;
  const WAIT_MAX_MS = 20000;   // 窓が 開いた まま なら、この 長さで あきらめる
  const MARKS = [7, 30, 100, 365];
  const key = id => id + '-go:nsg_back';

  /* ===== 計算 だけ（画面なしで 動く）===== */
  function clean(v) { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : 0; }
  function parse(text) {
    let o = null;
    try { o = typeof text === 'string' ? JSON.parse(text) : null; } catch (e) { o = null; }
    if (!o || typeof o !== 'object' || o.v !== VER) return { last: 0, first: 0 };
    return { last: clean(o.last), first: clean(o.first) };
  }
  // 日づけの 差（同じ 日は 0。はじめて・未来は 0）
  function days(prev, now) {
    const p = clean(prev);
    if (!p || p > now) return 0;
    const a = new Date(p), b = new Date(now);
    return Math.max(0, Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / DAY));
  }
  // 帯の 字 [1行め, 2行め]。n：あいた 日数（1以上）、done／total：めぐった 名所／名所の 数、since：はじめて から の 日数
  function lines(n, done, total, since) {
    if (!(n >= 1)) return null;
    const ago = n >= LONG ? 'ひさしぶりだね' : n === 1 ? 'きのうぶりだね' : n + '日ぶりだね';
    const head = (MARKS.includes(since) ? 'あそびはじめて ' + since + '日め！ ' : '') + 'おかえり！ ' + ago;
    let sub = '';
    if (Number.isFinite(total) && total > 0 && Number.isFinite(done) && done >= 0) {
      const d = Math.min(done, total);
      sub = d >= total ? '名所は ぜんぶ ' + total + 'か所 めぐったよ' : d === 0 ? '名所 ' + total + 'か所、まず 1つめへ' : '名所 ' + d + '/' + total + ' めぐったよ。あと ' + (total - d) + 'か所';
    }
    return [head, sub];
  }
  function showMs(text) { return Math.min(MAX_MS, SHOW_MS + Math.max(0, String(text || '').length - 24) * PER_CHAR_MS); }
  function overlap(a, b) { return !!(a && b) && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom; }

  function editionId(win) {
    try { const id = win.NSG_EDITION && win.NSG_EDITION.id; return CITIES.includes(id) ? id : ''; } catch (e) { return ''; }
  }

  function start(doc, win) {
    const id = editionId(win);
    if (!id) return null;
    let store = null;
    try { store = win.localStorage || null; } catch (e) { store = null; }
    if (!store) return null;
    const now0 = Date.now();
    let saved;
    try { saved = parse(store.getItem(key(id))); } catch (e) { return null; }
    const first = saved.first && saved.first <= now0 ? saved.first : now0;
    const st = { id, gap: days(saved.last, now0), since: days(first, now0), shown: false, text: '', at: 0, done: false };
    function save() { try { store.setItem(key(id), JSON.stringify({ v: VER, last: Date.now(), first })); } catch (e) { /* 書けなくても 遊びは 続く */ } }
    save();
    if (win.setInterval) win.setInterval(() => { if (!doc.hidden) save(); }, SAVE_MS);
    doc.addEventListener('visibilitychange', () => { if (doc.hidden) save(); });
    win.addEventListener('pagehide', save);
    if (!st.gap) { st.done = true; return st; }   // はじめて・同じ 日：出さない
    try { if (win.nsgStyle && win.nsgStyle.simple) { st.done = true; st.off = true; return st; } } catch (e) { /* 今 の とおり */ }   // A/B style simple：おかえり の 帯 を 出さない（記録 は 今 の とおり。docs/city-style.md）

    const t0 = win.performance && win.performance.now ? win.performance.now() : Date.now();
    const now = () => (win.performance && win.performance.now ? win.performance.now() : Date.now());
    let el = null, until = 0, timer = 0;
    function blocked() {
      const q = sel => { try { const e = doc.querySelector(sel); return !!(e && !e.hidden); } catch (er) { return false; } };
      const load = doc.getElementById('nsgLoad');
      return (load && !load.hidden) || q('#howto') || q('#pxInfo') || q('#gcDex') || q('[role="dialog"][aria-modal="true"]:not([hidden])');
    }
    function ready() {
      const P = win.nishioPixel, G = win.nishioGo;
      return !!(P && P.roll && P.roll.x != null && G && Array.isArray(G.spots) && G.spots.length);
    }
    // 置き場：下の 案内の すぐ 上。手本の 指に かかる ときは 上の 帯の 下へ。
    // それでも かかる（よこ長で 低い 画面 など）ときは、手本と 反対の 横へ よせる（下 → 上 の 順）
    function place() {
      if (!el) return;
      const sheet = doc.getElementById('sheet'), bar = doc.querySelector('header.bar'), demo = doc.getElementById('tapDemo');
      const H = win.innerHeight || 0, W = win.innerWidth || 0;
      const sTop = sheet && sheet.getBoundingClientRect ? sheet.getBoundingClientRect().top : H - 80;
      const bBot = bar && bar.getBoundingClientRect ? bar.getBoundingClientRect().bottom : 52;
      const low = Math.max(8, Math.round(H - sTop + 10)) + 'px', high = Math.round(bBot + 60) + 'px';   // 上：傾きの ボタン（44px）の 下
      const d = demo && !demo.hidden && demo.getBoundingClientRect ? demo.getBoundingClientRect() : null;
      const set = (v, side) => {
        el.style.top = v === 'top' ? high : '';
        el.style.bottom = v === 'top' ? '' : low;
        el.style.left = '';
        if (side && W && el.getBoundingClientRect) {
          const w = el.getBoundingClientRect().right - el.getBoundingClientRect().left;
          const dc = d ? (d.left + d.right) / 2 : W;
          el.style.left = Math.round(dc > W / 2 ? 16 + w / 2 : W - 16 - w / 2) + 'px';   // 手本の 反対の 横（はしから 16px）
        }
        return !d || !el.getBoundingClientRect || !overlap(el.getBoundingClientRect(), d);
      };
      if (set('bottom', false) || set('top', false) || set('bottom', true) || set('top', true)) return;
      set('bottom', true);
    }
    function show() {
      const G = win.nishioGo, spots = (G && G.spots) || [], visits = (G && G.state && G.state.visits) || {};
      const done = spots.filter(s => s && visits[s.id]).length;
      const two = lines(st.gap, done, spots.length, st.since);
      if (!two) { st.done = true; return; }
      el = doc.createElement('div');
      el.id = 'nsgBack';
      el.className = 'nsg-back';
      el.setAttribute('role', 'status');
      const b = doc.createElement('b');
      b.textContent = two[0];
      el.appendChild(b);
      if (two[1]) { const s = doc.createElement('span'); s.textContent = two[1]; el.appendChild(s); }
      doc.body.appendChild(el);
      st.text = two.filter(Boolean).join(' ');
      st.shown = true;
      st.at = now();
      until = st.at + showMs(st.text);
      place();
      win.requestAnimationFrame ? win.requestAnimationFrame(() => el.classList.add('show')) : el.classList.add('show');
      try { if (typeof win.nsgTrack === 'function') win.nsgTrack('city_back', { game: id, days: Math.min(st.gap, 999), done, total: spots.length }); } catch (e) { /* noop */ }
    }
    function tick() {
      const t = now();
      if (!st.shown) {
        if (t - t0 > WAIT_MAX_MS + 30000) { st.done = true; win.clearInterval(timer); return; }   // 開けない まま：あきらめる
        if (!ready() || blocked()) return;
        show();
        return;
      }
      if (t >= until) {
        st.done = true;
        win.clearInterval(timer);
        if (el) { el.classList.remove('show'); win.setTimeout(() => { if (el && el.parentNode) el.parentNode.removeChild(el); }, 400); }
        return;
      }
      place();
    }
    timer = win.setInterval(tick, 200);
    return st;
  }

  let state = null;
  try { state = start(document, window); } catch (e) { state = null; }
  return { VER, CITIES, SHOW_MS, key, parse, days, lines, showMs, overlap, start, get state() { return state; } };
})();
