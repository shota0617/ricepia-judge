// まちの 版（岡崎・安城・碧南）の 読みこみ中の 画面（2026-12-16 運営者「UI/UX を 改善」。docs/uiux-video-1216.md）
// ・これまで：おそい 回線（4G の おそい 時）で 開くと、地図が 出る まで 約8秒、上の 帯の 下が 何も ない 色の 面 だけ（動く もの・字・進み なし）。
//   下の 案内の「地図を 読みこんでいます」も、案内を しまう 決まり（#sheet の しまった とき）で 見えて いなかった。
// ・いま：html に 書いた 読みこみの 面（#nsgLoad：題字・ころがる お米・字）を、この 部品が 本当の 進み（読めた 部品の 数）で のばし、
//   遊べる よう に なったら（お米が 地図に いて、行き先が えらべる）消す。にせの 進みは 出さない（届かなければ その まま 止まって 見える）。
// ・おそい だけ（8秒 たっても まだ）：「回線が ゆっくりの ようです。この まま 待てば ひらきます」（やり直しは すすめない）。
//   部品が 読めなかった（error）ときだけ「もう一度 読みこむ」を 出す。名所の 表が 読めなかった ときは 下の 案内の「もう一度」に まかせて 面を 消す。
// ・面は さわれない（pointer-events:none）：読みこみ中の タップは 今まで どおり 地図へ。始まりの 画面・窓・音は 足さない。字は textContent。
// ・この 部品が 来なかった ときも、面は 30秒で ひとりでに 消える（nishio-go/style.css の nsgLoadAuto）。
// ・動きを へらす 設定：お米は ころがらず うすく 光る だけ（長さは 同じ）。
// 西尾（題字の 画面 #bootCover が ある）・#nsgLoad の 無い ページ では 何も しない。
window.nsgCityLoad = (() => {
  'use strict';
  const SLOW_MS = 8000;      // この 長さ で まだ なら「ゆっくり」の 字
  const ERR_MS = 4000;       // 部品が 読めなかった あと、この 長さ で まだ なら「もう一度」
  const TICK_MS = 200;
  const OFF_MS = 350;        // 消える 長さ（style.css の transition と 同じ）

  /* ===== 計算 だけ（画面なしで 動く）===== */
  // 進み（0〜1）。scripts：読めた 数／ぜんぶ、spots：名所の 表が 来た、map：お米が 地図に いる。どれも 本当に 起きた こと だけ
  function progress(done, total, spots, map) {
    const t = (Number.isFinite(total) && total > 0 ? total : 0) + 2;
    const d = Math.max(0, Math.min(Number.isFinite(done) ? done : 0, t - 2)) + (spots ? 1 : 0) + (map ? 1 : 0);
    return Math.max(0, Math.min(1, d / t));
  }
  // 遊べるか：お米が 地図に いて、行き先が えらべる（または 名所の 表の「もう一度」が 出て いる）
  function readyOf(P, dest, retry) {
    const onMap = !!(P && P.roll && P.roll.x != null);
    const spots = !!(dest && !dest.disabled && dest.options && dest.options.length > 0);
    const failed = !!(retry && !retry.hidden);
    return { onMap, spots, failed, ready: onMap && (spots || failed) };
  }

  function start(doc, win) {
    const box = doc.getElementById('nsgLoad');
    if (!box || doc.getElementById('bootCover')) return null;
    const bar = box.querySelector('b s');
    const note = box.querySelector('small');
    box.classList.add('js');   // 30秒で ひとりでに 消える しかけを 止める（この 部品が 消す）
    const now = () => (win.performance && win.performance.now ? win.performance.now() : Date.now());
    const t0 = now();
    const st = { t0, readyAt: null, n: 0, total: 0, err: 0, slow: false, retry: false, p: 0, gone: false };
    const scripts = Array.prototype.filter.call(doc.querySelectorAll('script[src]'), s => s.src);
    st.total = scripts.length;
    const got = new Set();
    // もう 読めた もの（この 部品より 先に 来た 部品）：資源の 記録 から
    try {
      const names = new Set((win.performance.getEntriesByType('resource') || []).filter(e => e.responseEnd > 0).map(e => e.name));
      for (const s of scripts) if (names.has(s.src)) got.add(s.src);
    } catch (e) { /* 記録が 無い ブラウザ：load だけで 数える */ }
    function seen(ev) {
      const t = ev && ev.target;
      if (!t || t.tagName !== 'SCRIPT' || !t.src) return;
      if (ev.type === 'error') { st.err++; return; }   // 読めなかった：数えない
      got.add(t.src);
    }
    doc.addEventListener('load', seen, true);
    doc.addEventListener('error', seen, true);
    let errAt = 0, timer = 0;
    function hide() {
      if (st.gone) return;
      st.gone = true;
      st.readyAt = now();
      box.classList.add('off');
      box.setAttribute('aria-busy', 'false');
      doc.removeEventListener('load', seen, true);
      doc.removeEventListener('error', seen, true);
      if (timer) win.clearInterval(timer);
      win.setTimeout(() => { box.hidden = true; }, OFF_MS);
    }
    function tick() {
      if (st.gone) return;
      const r = readyOf(win.nishioPixel, doc.getElementById('destination'), doc.getElementById('spotsRetry'));
      st.n = Math.min(st.total, got.size);
      const p = Math.max(st.p, progress(st.n, st.total, r.spots, r.onMap));   // もどらない
      st.p = p;
      if (bar) bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
      if (r.ready) { hide(); return; }
      const t = now() - t0;
      if (st.err && !errAt) errAt = t;
      if (note && !st.retry && st.err && t - errAt >= ERR_MS) {
        st.retry = true;
        note.textContent = '読みこめない 部品が ありました。';
        const b = doc.createElement('button');
        b.type = 'button';
        b.textContent = 'もう一度 読みこむ';
        b.addEventListener('click', () => { try { win.location.reload(); } catch (e) { /* noop */ } });
        box.appendChild(b);
      } else if (note && !st.slow && !st.err && t >= SLOW_MS) {
        st.slow = true;
        note.textContent = '回線が ゆっくりの ようです。この まま 待てば ひらきます';
      }
    }
    box.setAttribute('aria-busy', 'true');
    tick();
    timer = win.setInterval(tick, TICK_MS);
    return st;
  }

  let state = null;
  try { state = start(document, window); } catch (e) { state = null; }
  return { SLOW_MS, ERR_MS, progress, readyOf, start, get state() { return state; } };
})();
