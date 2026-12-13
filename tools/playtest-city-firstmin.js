// まちの 版（岡崎・安城・碧南・蒲郡・高浜・幸田）の「はじめの 1分」を、はじめての 人の つもりで 遊んで 数を 出す（2026-12-13 店主「最初の 1分」）。
// 使い方：リポジトリの いちばん 上で python3 -m http.server 8080 を 動かし、
//   node tools/playtest-city-firstmin.js [http://localhost:8080/] [--city=okazaki,anjo,hekinan] [--size=390x844] [--runs=3] [--sec=60] [--json=out.json] [--shot=フォルダ] [--visits=2] [--pixel=古い min/pixel.js]
// やる こと（1回 ごとに 空の 保存・スマホの 形 isMobile/hasTouch・外の サイトへは つながない）：
//   画面に 出る 手本の 指（👆 #tapDemo）が 見えたら、人の 速さ（見えて 0.35秒 あと・指は 6px ほど ぶれる・0.07秒 おして はなす）で 指先の 所を 本物の タッチ（CDP の Input.dispatchTouchEvent）で たたく。
//   名所の 窓（#pxInfo）が 1.5秒 開いた まま なら とじる。ほかは 何も しない（待つ）。
// 出す 数（どれも ページの 中の 時計 performance.now() で はかる。秒）：
//   ready：開いて から 遊べる まで／touch1：はじめて さわった 時／feedback：はじめの タッチ から 手ごたえ（お米が 動く・知らせ・カード）まで／
//   arrive1・2・3：はじめの タッチ から 1・2・3つめの 名所に 着く まで／card1：はじめの タッチ から はじめての カード まで（さわる 前に もらって いれば 負の 数）／
//   taps：タッチの 数／dead：何も 起きなかった タッチ（1.5秒の 間に お米が 動かない・歩きださない・窓も カードも 変わらない）／noHand：遊べる のに 手本も 動きも 無かった いちばん 長い 秒／
//   status：下の 案内の 文の うつり変わり（行の 数つき）／errors：ページの エラー
// --ref=origin/main：直す 前と くらべる。字の ファイル（js・css・html・json）を その コミットから git show で 取りだして 差しかえて 開く（作業場の ファイルは さわらない。絵は 作業場の もの）
// --visits=N：もどって きた 人の つもり。開く 前に 近い 順に N か所 めぐった 記録（行き先は 入れない）を 入れて から 開く（はじめの 行き先が どこに なるか を 見る）
//   --stale=1 を 足すと、残して あった 行き先を「もう めぐった いちばん 近い 名所」に する（めぐった 名所を えらんだ まま 閉じた 人）
// ページの エラーが 1つ でも あれば、また 遊べる 所まで 開けなければ、0 で ない 番号で 終わる。
// 本物の スマホでは ない（傾きの センサー・本物の 指・回線の 速さは まね）。
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const opt = name => { const a = args.find(x => x.startsWith('--' + name + '=')); return a ? a.slice(name.length + 3) : ''; };
const base = (args.find(a => /^https?:/.test(a)) || 'http://localhost:8080/').replace(/[^/]*$/, '');
const cities = (opt('city') || 'okazaki,anjo,hekinan').split(',').filter(Boolean);
const [W, H] = (opt('size') || '390x844').split(/[x×]/).map(Number);
const RUNS = Math.max(1, Number(opt('runs')) || 3), SEC = Math.max(5, Number(opt('sec')) || 60);
const jsonOut = opt('json'), shotDir = opt('shot'), pixelFile = opt('pixel'), VISITS = Math.max(0, Number(opt('visits')) || 0), STALE = !!opt('stale');
const REF = opt('ref');
const { execFileSync } = require('node:child_process');
const ROOT = path.join(__dirname, '..');
const TYPES = { js: 'text/javascript', css: 'text/css', html: 'text/html', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp' };
// 直す 前の ファイル：字の ファイル（js・css・html・json）は ぜんぶ REF から（走らせて いる 間に 作業場の ファイルを 変えても まざらない）。REF に 無い ファイルは 404
const REF_TEXT = /\.(js|css|html|json)$/;
const refCache = new Map();
function refFile(rel) {
  if (!refCache.has(rel)) { let b = null; try { b = execFileSync('git', ['show', REF + ':' + rel], { cwd: ROOT, maxBuffer: 1 << 28 }); } catch (e) { b = null; } refCache.set(rel, b); }
  return refCache.get(rel);
}
const SEE_MS = 350, HOLD_MS = 70, JITTER = 6, TAP_GAP = 450, INFO_MS = 1500, DEAD_MS = 1500;

// ページの 中で 回る 記録（こま ごと）。ゲームの 動きは 変えない（読む だけ）
function probe(city) {
  const fm = window.__fm = { t0: performance.now(), ready: null, touches: [], moved: null, arrive: [], cards: [], status: [], goals: [], noHand: 0, toast: null };
  let last = null, idleFrom = null, cardAt = 0, cardN = 0;
  const G0 = () => window.nishioGo;
  const cards = () => { try { const v = JSON.parse(window.localStorage.getItem(city + '-go:nsg_gotouchi') || '{}'); return Array.isArray(v.got) ? v.got.length : 0; } catch (e) { return 0; } };
  addEventListener('pointerdown', e => {
    if (!e.isTrusted) return;
    const P = window.nishioPixel, r = P && P.roll, info = document.getElementById('pxInfo');
    fm.touches.push({ t: performance.now(), x: Math.round(e.clientX), y: Math.round(e.clientY), rx: r ? r.x : null, ry: r ? r.y : null, v: G0() ? Object.keys(G0().state.visits).length : 0, c: cards(), info: !!(info && !info.hidden), hit: null, on: e.target && (e.target.id || e.target.tagName),
      d: G0() && G0().guide ? Math.round(G0().dist(G0().me, G0().guide)) : null, route: P && P.maze && P.maze.route() ? P.maze.route().cells : null, walking: !!(P && P.tapGoal), first: !!(P && P.tapDemo && P.tapDemo.first) });
  }, true);
  const tick = () => {
    requestAnimationFrame(tick);
    const P = window.nishioPixel, G = window.nishioGo, now = performance.now();
    if (!P || !G) return;
    const r = P.roll, dest = document.getElementById('destination'), st = document.getElementById('walkStatus'), info = document.getElementById('pxInfo'), toast = document.getElementById('toast');
    if (fm.ready === null && r && r.x != null && dest && !dest.disabled && G.guide) fm.ready = now;
    if (st) {
      const text = st.textContent, cs = getComputedStyle(st), lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.4, lines = Math.max(1, Math.round(st.getBoundingClientRect().height / lh));
      const s = fm.status[fm.status.length - 1];
      if (!s || s.text !== text || s.lines !== lines) fm.status.push({ t: now, text, lines, over: st.scrollWidth > st.clientWidth + 1 });
    }
    const gid = G.guide ? G.guide.id : '';
    if (fm.ready !== null && (!fm.goals.length || fm.goals[fm.goals.length - 1].id !== gid)) fm.goals.push({ t: now, id: gid, name: G.guide ? G.guide.name : '', d: G.guide ? Math.round(G.dist(G.me, G.guide)) : null });
    const vn = Object.keys(G.state.visits).length;
    while (fm.arrive.length < vn) fm.arrive.push(now);
    if (now - cardAt > 100) { cardAt = now; const n = cards(); while (fm.cards.length < n) fm.cards.push(now); cardN = n; }
    const shown = !!(toast && toast.classList.contains('show'));
    const t1 = fm.touches[0];
    if (t1 && fm.moved === null && r && r.x != null && t1.rx != null && Math.hypot(r.x - t1.rx, r.y - t1.ry) > 0.05) fm.moved = now;
    if (t1 && fm.toast === null && shown) fm.toast = now;
    // タッチ ごとに：何か 起きたか
    for (let i = fm.touches.length - 1; i >= 0; i--) {
      const t = fm.touches[i];
      if (now - t.t > 1500) break;
      if (t.hit) continue;
      if (r && r.x != null && t.rx != null && Math.hypot(r.x - t.rx, r.y - t.ry) > 0.05) t.hit = 'move';
      else if (P.tapGoal) t.hit = 'walk';
      else if (vn > t.v) t.hit = 'arrive';
      else if (cards() > t.c) t.hit = 'card';
      else if (!!(info && !info.hidden) !== t.info) t.hit = 'window';
      else if (t.on && t.on !== 'pxCanvas' && t.on !== 'BODY' && t.on !== 'MAIN') t.hit = 'ui';
      if (t.hit) t.hitMs = Math.round(now - t.t);
    }
    // 遊べる のに 手本も 動きも 無い 時間
    const hand = document.getElementById('tapDemo'), handOn = !!(hand && !hand.hidden);
    const moving = !!(last && r && r.x != null && Math.hypot(r.x - last.x, r.y - last.y) > 0.002) || !!P.tapGoal;
    if (r && r.x != null) last = { x: r.x, y: r.y };
    if (fm.ready === null || handOn || moving) idleFrom = null;
    else { if (idleFrom === null) idleFrom = now; fm.noHand = Math.max(fm.noHand, now - idleFrom); }
  };
  requestAnimationFrame(tick);
}

// もどって きた 人：近い 順に n か所 めぐった 記録を 入れる（行き先・いた 場所は 入れない）
function seedVisits({ city, n, spots, center, stale }) {
  try {
    const localStorage = window.localStorage;   // 版の edition.js が 包む 前の もの
    if (localStorage.getItem(city + '-go:walk')) return;
    const rad = Math.PI / 180, d = s => Math.hypot((s.lat - center[0]) * 111000, (s.lng - center[1]) * 111000 * Math.cos(center[0] * rad));
    const visits = {};
    for (const s of spots.slice().sort((a, b) => d(a) - d(b)).slice(0, n)) visits['f-' + s.id] = { t: Date.now() - 864e5 };
    localStorage.setItem(city + '-go:walk', JSON.stringify({ v: 1, visits, guide: stale ? Object.keys(visits)[0] || '' : '', pos: null }));
  } catch (e) { /* 保存が 使えない */ }
}

async function play(browser, city, run) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true });   // 1回 ごとに 新しい 入れ物（空の 保存）
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route(/^https?:\/\/(?!(?:localhost|127\.0\.0\.1)(?::\d+)?(?:\/|$))/, r => r.abort());
  if (REF) await page.route(u => u.href.startsWith(base), r => {
    const rel = decodeURIComponent(new URL(r.request().url()).pathname.slice(new URL(base).pathname.length));
    if (!REF_TEXT.test(rel)) return r.fallback();
    const b = refFile(rel);
    return b ? r.fulfill({ contentType: TYPES[rel.split('.').pop()] || 'application/octet-stream', body: b }) : r.fulfill({ status: 404, body: '' });
  });
  if (pixelFile) await page.route('**/nishio-go/min/pixel.js*', r => r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(pixelFile, 'utf8') }));
  if (VISITS) {
    const spots = JSON.parse(fs.readFileSync(path.join(__dirname, '..', city + '-go', 'spots.json'), 'utf8')).spots;
    const m = fs.readFileSync(path.join(__dirname, '..', city + '-go', 'edition.js'), 'utf8').match(/center: \[([\d.]+), ([\d.]+)\]/);
    await page.addInitScript(seedVisits, { city, n: VISITS, spots: spots.map(s => ({ id: s.id, lat: s.lat, lng: s.lng })), center: [+m[1], +m[2]], stale: STALE });
  }
  await page.addInitScript(probe, city);
  const cdp = await ctx.newCDPSession(page);
  const out = { city, run, size: W + 'x' + H, ok: false, errors };
  const shots = [10, 30, 60].filter(s => s <= SEC);
  try {
    await page.goto(base + city + '-go.html');
    await page.waitForFunction(() => window.__fm && window.__fm.ready !== null, null, { timeout: 30000 });
    out.ok = true;
    const tap = async (x, y) => {
      const pt = [{ x: Math.round(x), y: Math.round(y), id: 1, radiusX: 8, radiusY: 8, force: 0.5 }];
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pt });
      await page.waitForTimeout(HOLD_MS);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    };
    let handSince = 0, infoSince = 0, lastTap = 0;
    for (;;) {
      const s = await page.evaluate(() => {
        const fm = window.__fm, now = performance.now(), el = document.getElementById('tapDemo'), info = document.getElementById('pxInfo'), o = { t: now - fm.t0, hand: null, info: null };
        if (el && !el.hidden) { const r = el.getBoundingClientRect(), x = parseFloat(el.style.left), y = parseFloat(el.style.top); o.hand = { x: isFinite(x) ? x : r.left + r.width / 2, y: isFinite(y) ? y : r.top + r.height / 2 }; }
        if (info && !info.hidden) { const b = info.querySelector('[data-close]'), r = (b || info).getBoundingClientRect(); o.info = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
        return o;
      });
      if (s.t >= SEC * 1000) break;
      if (shotDir && shots.length && s.t >= shots[0] * 1000) { const sec = shots.shift(); fs.mkdirSync(shotDir, { recursive: true }); await page.screenshot({ path: path.join(shotDir, `${city}-${W}x${H}-r${run}-${sec}s.png`) }); }
      const now = Date.now();
      handSince = s.hand ? handSince || now : 0;
      infoSince = s.info ? infoSince || now : 0;
      if (s.hand && now - handSince >= SEE_MS && now - lastTap >= TAP_GAP) {
        await tap(s.hand.x + (Math.random() * 2 - 1) * JITTER, s.hand.y + (Math.random() * 2 - 1) * JITTER);
        lastTap = Date.now(); handSince = 0;
      } else if (s.info && !s.hand && now - infoSince >= INFO_MS && now - lastTap >= TAP_GAP) {
        await tap(s.info.x, s.info.y);
        lastTap = Date.now(); infoSince = 0;
      }
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(DEAD_MS > 1000 ? 300 : 0);
    const fm = await page.evaluate(() => window.__fm);
    const sec = (a, b) => (a == null || b == null ? null : +((a - b) / 1000).toFixed(2));
    const t1 = fm.touches[0] ? fm.touches[0].t : null;
    const fb = [fm.moved, fm.toast, fm.cards.find(c => t1 !== null && c >= t1)].filter(v => v != null);
    Object.assign(out, {
      ready: sec(fm.ready, fm.t0), touch1: sec(t1, fm.t0),
      feedback: fb.length ? sec(Math.min(...fb), t1) : null,
      arrive1: sec(fm.arrive[0], t1), arrive2: sec(fm.arrive[1], t1), arrive3: sec(fm.arrive[2], t1), arrivals: fm.arrive.length,
      card1: sec(fm.cards[0], t1), cards: fm.cards.length,
      taps: fm.touches.length, dead: fm.touches.filter(t => !t.hit).length,
      deadAt: fm.touches.map((t, i) => (t.hit ? null : { n: i + 1, t: sec(t.t, t1), on: t.on })).filter(Boolean),
      tapsTo1: fm.arrive[0] == null ? null : fm.touches.filter(t => t.t <= fm.arrive[0]).length,
      noHand: +(fm.noHand / 1000).toFixed(2),
      touches: fm.touches.map(t => ({ t: sec(t.t, t1), x: t.x, y: t.y, d: t.d, route: t.route, hit: t.hit, ms: t.hitMs == null ? null : t.hitMs, on: t.on })),
      goals: fm.goals.map(g => ({ t: sec(g.t, t1 === null ? fm.t0 : t1), name: g.name, d: g.d })),
      status: fm.status.map(s => ({ t: sec(s.t, t1 === null ? fm.t0 : t1), text: s.text, lines: s.lines, over: s.over })),
    });
  } catch (e) { out.fail = String(e && e.message || e).split('\n')[0]; }
  finally { await ctx.close(); }
  return out;
}

const med = a => { const b = a.filter(v => v != null).sort((x, y) => x - y); return b.length ? b[b.length >> 1] : null; };
const span = a => { const b = a.filter(v => v != null); return b.length ? `${med(b)}（${Math.min(...b)}〜${Math.max(...b)}・${b.length}/${a.length}回）` : `-（0/${a.length}回）`; };

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  const all = { base, ref: REF || '', size: W + 'x' + H, sec: SEC, runs: RUNS, visits: VISITS, rows: [], summary: {} };
  let bad = 0;
  try {
    for (let run = 1; run <= RUNS; run++) for (const city of cities) all.rows.push(await play(browser, city, run));   // 1つ ずつ（同時に 開くと 秒が ぶれる）。まちを かわりばんこに
  } finally { await browser.close(); }
  for (const city of cities) {
    const rs = all.rows.filter(r => r.city === city), col = k => rs.map(r => (r[k] === undefined ? null : r[k]));
    const sum = { runs: rs.length };
    for (const k of ['ready', 'touch1', 'feedback', 'arrive1', 'arrive2', 'arrive3', 'card1', 'taps', 'dead', 'tapsTo1', 'noHand']) sum[k] = { med: med(col(k)), min: Math.min(...col(k).filter(v => v != null)), max: Math.max(...col(k).filter(v => v != null)), n: col(k).filter(v => v != null).length };
    sum.errors = rs.reduce((n, r) => n + r.errors.length, 0); sum.failed = rs.filter(r => !r.ok || r.fail).length;
    sum.maxStatusLines = Math.max(0, ...rs.flatMap(r => (r.status || []).map(s => s.lines)));
    all.summary[city] = sum;
    console.log(`\n## ${city}（${all.size}・${SEC}秒・${rs.length}回${VISITS ? '・めぐった 記録 ' + VISITS + 'か所' : ''}。中央（小〜大・出来た 回））`);
    console.log(`遊べる まで ${span(col('ready'))} 秒／はじめの タッチ ${span(col('touch1'))} 秒`);
    console.log(`手ごたえ ${span(col('feedback'))} 秒／1つめ ${span(col('arrive1'))}・2つめ ${span(col('arrive2'))}・3つめ ${span(col('arrive3'))} 秒／カード ${span(col('card1'))} 秒`);
    console.log(`タッチ ${span(col('taps'))} 回／何も 起きない ${span(col('dead'))} 回／1つめ までの タッチ ${span(col('tapsTo1'))} 回／手本も 動きも 無い ${span(col('noHand'))} 秒／案内の 行 ${sum.maxStatusLines}`);
    const g = rs[0] && rs[0].goals; if (g) console.log('行き先：' + g.map(x => `${x.name}（${x.d}m）`).join(' → '));
    const st = rs[0] && rs[0].status; if (st) console.log('案内：' + st.map(x => x.text).join(' ｜ '));
    if (sum.errors) { bad++; console.log('ページの エラー：\n' + rs.flatMap(r => r.errors).slice(0, 5).join('\n')); }
    if (sum.failed) { bad++; console.log('開けなかった：' + rs.filter(r => r.fail).map(r => r.fail).join(' / ')); }
  }
  if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(all, null, 1));
  console.log('\n' + JSON.stringify(all.summary));
  console.log(bad ? `\nNG：ページの エラー・開けない が ${bad} まち` : '\nOK：ページの エラー なし');
  process.exitCode = bad ? 1 : 0;
})().catch(e => { console.error(e); process.exitCode = 1; });
