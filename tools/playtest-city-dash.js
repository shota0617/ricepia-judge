// まちの 版（岡崎・安城・碧南）の「時間内に 着く 挑戦」（nishio-go/city-dash.js・docs/city-dash.md）を、ブラウザで 遊んで 数を 出す（2026-12-14）。
// 使い方：リポジトリの いちばん 上で python3 -m http.server 8080 を 動かし、
//   node tools/playtest-city-dash.js [http://localhost:8080/] [--city=okazaki,anjo,hekinan] [--mode=hand,far,tilt] [--runs=3] [--legs=4] [--sec=150] [--size=390x844] [--json=out.json] [--shot=フォルダ] [--ref=origin/main] [--calm=1]
// やる こと（まち × 遊び方 × 回 ごとに 空の 保存・スマホの 形 isMobile/hasTouch・本物の タッチ（CDP）・外の サイトへは つながない）：
//   hand：手本の 指（👆 #tapDemo）の 所を 人の 速さで タップ（はじめての 人）
//   far ：はじめの 1回は 手本、その あとは 道すじの 見えて いる いちばん 先を タップ（なれた 人。止まったら また 先を タップ）
//   tilt：はじめに 1回 タップ → 傾き（deviceorientation の まね）で 道すじの 1マス 先へ
//   どれも：着く たびに 区間（前の 名所 → つぎの 名所）の 秒・道のり（めいろの 道すじ）・まっすぐの 距離・目あての 秒（部品が あれば）・金に なったか を 記録
// --ref=コミット：直す 前と くらべる（字の ファイルを その コミットから 取りだして 開く。作業場は さわらない）
// 本物の スマホでは ない（傾きの センサー・本物の 指・回線の 速さは まね）。ページの エラーが 1つ でも あれば 0 で ない 番号で 終わる
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const opt = name => { const a = args.find(x => x.startsWith('--' + name + '=')); return a ? a.slice(name.length + 3) : ''; };
const base = (args.find(a => /^https?:/.test(a)) || 'http://localhost:8080/').replace(/[^/]*$/, '');
const cities = (opt('city') || 'okazaki,anjo,hekinan').split(',').filter(Boolean);
const MODES = (opt('mode') || 'hand,far,tilt').split(',').filter(Boolean);
const [W, H] = (opt('size') || '390x844').split(/[x×]/).map(Number);
const RUNS = Math.max(1, Number(opt('runs')) || 3), LEGS = Math.max(2, Number(opt('legs')) || 4), SEC = Math.max(30, Number(opt('sec')) || 150);
const jsonOut = opt('json'), shotDir = opt('shot'), REF = opt('ref'), CALM = !!opt('calm');
const ROOT = path.join(__dirname, '..');
const TYPES = { js: 'text/javascript', css: 'text/css', html: 'text/html', json: 'application/json' };
const refCache = new Map();
function refFile(rel) {
  if (!refCache.has(rel)) { let b = null; try { b = execFileSync('git', ['show', REF + ':' + rel], { cwd: ROOT, maxBuffer: 1 << 28 }); } catch (e) { b = null; } refCache.set(rel, b); }
  return refCache.get(rel);
}

// ページの 中で 回る 記録（こま ごと。読む だけ）
function probe() {
  const pr = window.__cd = { t0: performance.now(), ready: null, touch1: null, arrive: [], legs: [], dts: [], lastT: 0, chipSeen: 0, chipBad: 0 };
  addEventListener('pointerdown', e => { if (e.isTrusted && pr.touch1 === null) pr.touch1 = performance.now(); }, true);
  window.__tilt = (gx, gy) => {
    const lr = gx * 9, fb = 40 + gy * 9, ang = (screen.orientation && typeof screen.orientation.angle === 'number' ? screen.orientation.angle : window.orientation) || 0;
    let beta = fb, gamma = lr;
    if (ang === 90 || ang === -270) { beta = lr; gamma = -fb; } else if (ang === -90 || ang === 270) { beta = -lr; gamma = fb; } else if (Math.abs(ang) === 180) { beta = -fb; gamma = -lr; }
    window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 0, beta, gamma }));
  };
  const rects = () => {
    const out = [];
    for (const sel of ['#tapDemo', '#sheet', 'header.bar', '#pxTilt', '#howtoOpen', '#readGoal', '#destination']) {
      const el = document.querySelector(sel);
      if (!el || el.hidden) continue;
      const r = el.getBoundingClientRect();
      if (r.width && r.height) out.push([sel, r.left, r.top, r.right, r.bottom]);
    }
    return out;
  };
  const tick = now => {
    requestAnimationFrame(tick);
    const P = window.nishioPixel, G = window.nishioGo, D = window.nsgCityDash;
    if (!P || !G) return;
    const r = P.roll, dest = document.getElementById('destination');
    if (r && r.x != null) { if (pr.px != null) pr.moved = (pr.moved || 0) + Math.hypot(r.x - pr.px, r.y - pr.py); pr.px = r.x; pr.py = r.y; }
    if (pr.ready === null && r && r.x != null && dest && !dest.disabled && G.guide) pr.ready = now;
    if (pr.ready !== null && pr.lastT) pr.dts.push(now - pr.lastT);
    pr.lastT = now;
    const vn = Object.keys(G.state.visits).length;
    while (pr.arrive.length < vn) {
      pr.arrive.push(now);
      const prev = pr.legs[pr.legs.length - 1];
      if (prev && prev.end === null && G.state.visits[prev.gid]) { prev.end = now; prev.sec = +((now - prev.start) / 1000).toFixed(2); if (D) { const s = D.state(); prev.gold = s.lastGold === prev.gid; prev.goldN = s.goldN; } }
      else if (prev && prev.end === null) { prev.detours = (prev.detours || 0) + 1; continue; }   // 寄り道：区間は つづく
      const g = G.guide;
      if (g && !G.state.visits[g.id]) pr.legs.push({ n: pr.arrive.length, gid: g.id, start: now, end: null, sec: null, routeM: null, straightM: Math.round(G.dist(G.me, g)), target: null, gold: false, detours: 0 });
    }
    { const prev = pr.legs[pr.legs.length - 1]; if (prev && prev.end === null && (!G.guide || G.guide.id !== prev.gid) && !G.state.visits[prev.gid]) { prev.end = now; prev.cancel = true; } }
    const leg = pr.legs[pr.legs.length - 1];
    if (leg && leg.end === null) {
      if (leg.routeM === null && typeof P.cityRoute === 'function') {
        const rt = P.cityRoute(), g = G.guide;
        if (rt && g && rt.gid === g.id && g.id === leg.gid && rt.pts.length) {
          let m = 0, a = G.me; for (const p of (rt.pts.length > 1 ? rt.pts.slice(1) : rt.pts)) { m += G.dist(a, p); a = p; } m += G.dist(a, g);
          leg.routeM = Math.round(m); leg.routeAt = +((now - leg.start) / 1000).toFixed(2);
        }
      }
      if (D && leg.target === null) { const s = D.state(); if (s.leg && s.leg.gid === leg.gid && s.leg.target) leg.target = s.leg.target; }
    }
    // 目あての 札：出て いる こま と、手本・下の 欄・ボタンに かかった こま
    const chip = document.getElementById('dashChip');
    if (chip && !chip.hidden) {
      const c = chip.getBoundingClientRect();
      if (c.width) {
        pr.chipSeen++;
        const hit = rects().filter(q => !(c.right <= q[1] || c.left >= q[3] || c.bottom <= q[2] || c.top >= q[4])).map(q => q[0]);
        const out = c.left < 0 || c.top < 0 || c.right > innerWidth || c.bottom > innerHeight;
        if (hit.length || out) { pr.chipBad++; pr.chipBadWhat = (out ? 'out ' : '') + hit.join(','); }
      }
    }
  };
  requestAnimationFrame(tick);
}

async function play(browser, city, mode, run) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, reducedMotion: CALM ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route(/^https?:\/\/(?!(?:localhost|127\.0\.0\.1)(?::\d+)?(?:\/|$))/, r => r.abort());
  if (REF) await page.route(u => u.href.startsWith(base), r => {
    const rel = decodeURIComponent(new URL(r.request().url()).pathname.slice(new URL(base).pathname.length));
    if (!/\.(js|css|html|json)$/.test(rel)) return r.fallback();
    const b = refFile(rel);
    return b ? r.fulfill({ contentType: TYPES[rel.split('.').pop()], body: b }) : r.fulfill({ status: 404, body: '' });
  });
  await page.addInitScript(probe);
  const cdp = await ctx.newCDPSession(page);
  const out = { city, mode, run, size: W + 'x' + H, ref: REF || '', calm: CALM, ok: false, errors, shots: [] };
  const shot = async name => { if (!shotDir) return; fs.mkdirSync(shotDir, { recursive: true }); const f = path.join(shotDir, `${REF ? 'ref-' : ''}${CALM ? 'calm-' : ''}${city}-${W}x${H}-${mode}${run}-${name}.png`); await page.screenshot({ path: f, type: 'png' }); out.shots.push(f); };
  const tap = async (x, y) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: Math.round(x), y: Math.round(y), id: 1, radiusX: 8, radiusY: 8, force: 0.5 }] });
    await page.waitForTimeout(70);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };
  const look = () => page.evaluate(() => {
    const pr = window.__cd, now = performance.now(), el = document.getElementById('tapDemo'), o = { t: now - pr.t0, done: pr.legs.filter(l => l.end !== null && !l.cancel).length, hand: null, info: null, dex: null, arrive: pr.arrive.length, legs: pr.legs.length, gold: false };
    if (el && !el.hidden) { const r = el.getBoundingClientRect(), x = parseFloat(el.style.left), y = parseFloat(el.style.top); o.hand = { x: isFinite(x) ? x : r.left + r.width / 2, y: isFinite(y) ? y : r.top + r.height / 2 }; }
    const info = document.getElementById('pxInfo');
    if (info && !info.hidden) { const b = info.querySelector('[data-close]'), r = (b || info).getBoundingClientRect(); o.info = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    const D = window.nsgCityDash; if (D) { const s = D.state(); o.gold = !!s.burst; }
    return o;
  });
  // 道すじの 見えて いる いちばん 先（地図の 中・上の 帯の 下・下の 欄の 上）の 画面の 点
  const farPoint = () => page.evaluate(() => {
    const P = window.nishioPixel, rt = P.cityRoute && P.cityRoute(), cv = document.getElementById('pxCanvas');
    if (!rt || rt.pts.length < 2 || !cv) return null;
    const r = cv.getBoundingClientRect(), sh = document.getElementById('sheet'), hd = document.querySelector('header.bar');
    const top = Math.max(r.top, hd ? hd.getBoundingClientRect().bottom : 0) + 24, bottom = Math.min(r.bottom, sh ? sh.getBoundingClientRect().top : innerHeight) - 24;
    let best = null;
    for (let i = rt.pts.length - 1; i >= 1; i--) {
      const q = P.toTile(rt.pts[i].lat, rt.pts[i].lng), c = P.tileToClient(q.x, q.y);
      if (c.x > r.left + 24 && c.x < r.right - 24 && c.y > top && c.y < bottom) { best = { x: c.x, y: c.y, i, n: rt.pts.length }; break; }
    }
    return best;
  });
  try {
    await page.goto(base + city + '-go.html');
    await page.waitForFunction(() => window.__cd && window.__cd.ready !== null, null, { timeout: 30000 });
    out.ok = true;
    await page.waitForTimeout(1500);
    if (run === 1) await shot('00-start');
    let handSince = 0, infoSince = 0, lastTap = 0, taps = 0, firstDone = false, shotChip = false, shotGold = false, misses = 0;
    for (;;) {
      const s = await look();
      if (s.t >= SEC * 1000 || s.done >= LEGS) break;
      if (run === 1 && !shotChip && s.legs >= 1 && s.arrive >= 1) { await page.waitForTimeout(600); await shot('01-chip'); shotChip = true; }
      if (run === 1 && !shotGold && s.gold) { await page.waitForTimeout(150); await shot('02-gold'); shotGold = true; }
      const now = Date.now();
      infoSince = s.info ? infoSince || now : 0;
      if (s.info && now - infoSince >= 1500 && now - lastTap >= 450) { await tap(s.info.x, s.info.y); lastTap = Date.now(); infoSince = 0; continue; }
      if (mode === 'tilt' && firstDone) {
        await page.evaluate(() => {
          const P = window.nishioPixel, r = P.roll, rt = P.cityRoute && P.cityRoute();
          let gx = 0, gy = 0;
          if (rt && rt.pts.length > 1 && r.x != null) { const k = 1, q = P.toTile(rt.pts[k].lat, rt.pts[k].lng), dx = q.x - r.x, dy = q.y - r.y, d = Math.hypot(dx, dy) || 1; gx = dx / d; gy = dy / d; }
          window.__tilt(gx, gy);
        });
        await page.waitForTimeout(40);
        continue;
      }
      if (mode === 'far' && firstDone) {
        const moving = await page.evaluate(() => { const P = window.nishioPixel; return !!P.tapGoal; });
        if (!moving && now - lastTap >= 300) {
          const f = await farPoint();
          if (f) { await tap(f.x, f.y); taps++; lastTap = Date.now(); }
          else if (s.hand) { await tap(s.hand.x, s.hand.y); taps++; lastTap = Date.now(); }
          else misses++;
        }
        await page.waitForTimeout(60);
        continue;
      }
      handSince = s.hand ? handSince || now : 0;
      if (s.hand && now - handSince >= 350 && now - lastTap >= 450) {
        await tap(s.hand.x + (Math.random() * 2 - 1) * 6, s.hand.y + (Math.random() * 2 - 1) * 6); taps++; lastTap = Date.now(); handSince = 0;
        if (!firstDone) { firstDone = true; if (mode === 'tilt') await page.evaluate(() => { for (let i = 0; i < 4; i++) window.__tilt(0, 0); }); }
      }
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(400);
    if (run === 1) await shot('03-end');
    if (opt('album')) {   // アルバムを 開いて 金の ふち と「🥇 金 N」を 見る
      const b = await page.evaluate(() => { const e = document.getElementById('cardsName'), r = e && e.parentElement.getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; });
      if (b) { await tap(b.x, b.y); await page.waitForTimeout(900); out.album = await page.evaluate(() => ({ gold: document.querySelectorAll('#gcDex .gd-cell.dash-gold').length, count: (document.querySelector('#gcDex .dash-count') || {}).textContent || '' })); await shot('04-album'); }
    }
    Object.assign(out, await page.evaluate(() => {
      const pr = window.__cd, d = pr.dts.slice().sort((a, b) => a - b), q = p => (d.length ? +d[Math.min(d.length - 1, Math.floor(d.length * p))].toFixed(1) : null);
      const sec = (a, b) => (a == null || b == null ? null : +((a - b) / 1000).toFixed(2));
      const D = window.nsgCityDash, st = D ? D.state() : null;
      return { ready: sec(pr.ready, pr.t0), touch1: sec(pr.touch1, pr.t0), arrive1: sec(pr.arrive[0], pr.touch1), arrivals: pr.arrive.length,
        legs: pr.legs.filter(l => l.end !== null && !l.cancel).map(l => ({ n: l.n, gid: l.gid, sec: l.sec, routeM: l.routeM, routeAt: l.routeAt, straightM: l.straightM, target: l.target, gold: l.gold, detours: l.detours })),
        moved: Math.round(pr.moved || 0), frameMed: q(0.5), frameP95: q(0.95), frames: d.length, chipSeen: pr.chipSeen, chipBad: pr.chipBad, chipBadWhat: pr.chipBadWhat || '', dash: st };
    }));
    out.taps = taps; out.misses = misses;
  } catch (e) { out.fail = String(e && e.message || e).split('\n')[0]; }
  finally { await ctx.close(); }
  return out;
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  const all = { base, ref: REF || '', size: W + 'x' + H, sec: SEC, calm: CALM, rows: [] };
  let bad = 0;
  try { for (const city of cities) for (const mode of MODES) for (let run = 1; run <= RUNS; run++) { const r = await play(browser, city, mode, run); all.rows.push(r); if (jsonOut) fs.appendFileSync(jsonOut + 'l', JSON.stringify(r) + '\n'); console.error(`${city} ${mode} ${run}: arrive1 ${r.arrive1} legs ${JSON.stringify((r.legs || []).map(l => [l.sec, l.routeM, l.target, l.gold ? 'G' : '']))} err ${r.errors.length}${r.fail ? ' FAIL ' + r.fail : ''}`); } } finally { await browser.close(); }
  for (const r of all.rows) if (r.errors.length || !r.ok || r.fail) bad++;
  if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(all, null, 1));
  console.log(bad ? `\nNG：ページの エラー・開けない が ${bad} 回` : '\nOK：ページの エラー なし');
  process.exitCode = bad ? 1 : 0;
})().catch(e => { console.error(e); process.exitCode = 1; });
