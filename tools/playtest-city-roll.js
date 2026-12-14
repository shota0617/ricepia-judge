// まちの 版（岡崎・安城・碧南）の「ころがして ひろう」（nishio-go/city-roll.js・docs/city-roll.md）を、ブラウザで 遊んで 数を 出す（2026-12-14）。
// 使い方：リポジトリの いちばん 上で python3 -m http.server 8080 を 動かし、
//   node tools/playtest-city-roll.js [http://localhost:8080/] [--city=okazaki,anjo,hekinan] [--size=390x844] [--sec=90] [--json=out.json] [--shot=フォルダ] [--ref=origin/main] [--calm=1] [--mode=tap,tilt] [--nomod=1] [--grav=0.45]
//   ページは ?rolltest=1 で 開く（エンジンの 確かめ用 nsgCityRollTest は 3つの まち で この 印が ある とき だけ 出る）。--grav：転がり方の 重さ（korostyle の grav。まちの 版は korostyle を 読まない ので、ページより 先に まねを 入れる）
// やる こと（まち × 遊び方 ごとに 空の 保存・スマホの 形 isMobile/hasTouch・本物の タッチ（CDP）・外の サイトへは つながない）：
//   tap：手本の 指（👆 #tapDemo）の 所を 人の 速さで タップして 2か所めに 着く まで。米つぶの 数・ひろった 数・はじけ・手本・下の 欄の 高さ・こまの 間隔
//   tilt：はじめに 1回 タップ → 傾き（deviceorientation を まねて 送る）で 道すじを たどって 2か所めに 着く まで。うかぶ つぶの 手前で ゆする（devicemotion を まねて 送る）。
//         その あと 確かめ用の nsgCityRollTest.pad(7.5)（びゅんパネルに のった とき と 同じ）で、いちばん 速い 速さ と 4.2 より 速かった 長さ を はかる。
//         nsgCityRollTest が 無い とき（--ref・町の 版）は nishioPixel.rollPut で 同じ 向きに 速さ 7.5 を 入れる（エンジンの パネルと 同じ こと）
//   どちらも：「タップ！」の 手本が 出て いる こま で、描いた つぶ（nsgCityRoll.frame の drawImage）と 指先 の 画面の 点（CSS px）の 近さ を はかる
// --ref=コミット：直す 前と くらべる（字の ファイルを その コミットから 取りだして 開く。作業場は さわらない）。米つぶ・びゅんの 数は 無い（部品が 無い）ので、着く までの 秒と こまの 間隔 だけ
// 本物の スマホでは ない（傾きの センサー・ゆする 強さ・本物の 指・回線の 速さは まね）。ページの エラーが 1つ でも あれば 0 で ない 番号で 終わる
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const opt = name => { const a = args.find(x => x.startsWith('--' + name + '=')); return a ? a.slice(name.length + 3) : ''; };
const base = (args.find(a => /^https?:/.test(a)) || 'http://localhost:8080/').replace(/[^/]*$/, '');
const cities = (opt('city') || 'okazaki,anjo,hekinan').split(',').filter(Boolean);
const [W, H] = (opt('size') || '390x844').split(/[x×]/).map(Number);
const SEC = Math.max(20, Number(opt('sec')) || 90), jsonOut = opt('json'), shotDir = opt('shot'), REF = opt('ref'), CALM = !!opt('calm'), GRAV = Number(opt('grav')) || 0;
const MODES = (opt('mode') || 'tap,tilt').split(',');
const ROOT = path.join(__dirname, '..');
const TYPES = { js: 'text/javascript', css: 'text/css', html: 'text/html', json: 'application/json' };
const refCache = new Map();
function refFile(rel) {
  if (!refCache.has(rel)) { let b = null; try { b = execFileSync('git', ['show', REF + ':' + rel], { cwd: ROOT, maxBuffer: 1 << 28 }); } catch (e) { b = null; } refCache.set(rel, b); }
  return refCache.get(rel);
}

// ページの 中で 回る 記録（こま ごと。読む だけ）
function probe() {
  const pr = window.__cr = { t0: performance.now(), ready: null, arrive: [], dts: [], maxGrains: 0, maxDrawn: 0, grainsBeforeTouch: 0, touch1: null, bursts: [], sheet: [], demo1: null, speed: [], air: [], lastT: 0, floatSeen: 0,
    drawnPts: [], handFrames: 0, handNear: 0, handMin: null, handStopped: 0, hits: 0 };
  // 描いた つぶ の 場所（画面の 点）：エンジンが こま ごとに 呼ぶ nsgCityRoll.frame の 中の drawImage を 見る（読む だけ）
  const wrapFrame = () => {
    const R = window.nsgCityRoll;
    if (!R || R.__wrapped) return;
    const f = R.frame; R.__wrapped = true;
    R.frame = function (ctx, v) {
      const pts = [], di = ctx && ctx.drawImage;
      if (di) ctx.drawImage = function (img, x, y) { pts.push([x + img.width / 2, y + img.height / 2]); return di.apply(this, arguments); };
      try { return f.apply(this, arguments); } finally { if (di) delete ctx.drawImage; const cv = ctx && ctx.canvas, r = cv && cv.getBoundingClientRect(), k = r && r.width ? cv.width / r.width : 1; pr.drawnPts = pts.map(p => [r.left + p[0] / k, r.top + p[1] / k]); }
    };
  };
  addEventListener('pointerdown', e => { if (e.isTrusted && pr.touch1 === null) pr.touch1 = performance.now(); }, true);
  // 傾きの まね：左右 lr・前後 fb（度）を、いまの 画面の 向き（よこ持ち＝90度 など）に 合わせた beta・gamma に して 送る（エンジンの 読み方の 逆）
  window.__tilt = (gx, gy) => {
    const lr = gx * 9, fb = 40 + gy * 9, ang = (screen.orientation && typeof screen.orientation.angle === 'number' ? screen.orientation.angle : window.orientation) || 0;
    let beta = fb, gamma = lr;
    if (ang === 90 || ang === -270) { beta = lr; gamma = -fb; } else if (ang === -90 || ang === 270) { beta = -lr; gamma = fb; } else if (Math.abs(ang) === 180) { beta = -fb; gamma = -lr; }
    window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 0, beta, gamma }));
  };
  const tick = now => {
    requestAnimationFrame(tick);
    const P = window.nishioPixel, G = window.nishioGo, R = window.nsgCityRoll;
    if (!P || !G) return;
    wrapFrame();
    const r = P.roll, dest = document.getElementById('destination');
    if (pr.ready === null && r && r.x != null && dest && !dest.disabled && G.guide) { pr.ready = now; const sh = document.getElementById('sheet'); pr.sheet.push(sh ? Math.round(sh.getBoundingClientRect().height) : null); const d = P.tapDemo; pr.demo1 = d ? { on: d.on, first: d.first } : null; }
    if (pr.ready !== null && pr.lastT) pr.dts.push(now - pr.lastT);
    pr.lastT = now;
    const vn = Object.keys(G.state.visits).length;
    while (pr.arrive.length < vn) { pr.arrive.push(now); const sh = document.getElementById('sheet'); pr.sheet.push(sh ? Math.round(sh.getBoundingClientRect().height) : null); }
    if (R) {
      const s = R.state();
      if (pr.touch1 === null) pr.grainsBeforeTouch = Math.max(pr.grainsBeforeTouch, s.grains.length);
      pr.maxGrains = Math.max(pr.maxGrains, s.grains.length); pr.maxDrawn = Math.max(pr.maxDrawn, s.n.drawn); pr.floatSeen = Math.max(pr.floatSeen, s.grains.filter(g => g.fl).length);
      if (s.burst && (!pr.bursts.length || pr.bursts[pr.bursts.length - 1].t0 !== s.burst.t0)) pr.bursts.push({ t0: s.burst.t0, n: s.burst.n, k: s.burst.k, gold: s.burst.gold, at: now });
    }
    if (pr.rec && r) { pr.speed.push([now, Math.hypot(r.vx, r.vy)]); pr.air.push([now, r.h]); }
    // 強い 当たり：5 マス/秒 より 速い ところ から 0.1秒 の 中で 1 より おそく なった
    if (r) { const v = Math.hypot(r.vx, r.vy); if (v > 5) pr.fastAt = now; else if (v < 1 && pr.fastAt && now - pr.fastAt < 100) { pr.hits++; pr.fastAt = 0; } }
    // 「タップ！」の 手本：出て いる こま で、描いた つぶ と 指先 の 近さ（CSS px）
    const el = document.getElementById('tapDemo');
    if (el && !el.hidden && pr.touch1 !== null) {
      const hx = parseFloat(el.style.left), hy = parseFloat(el.style.top);
      if (isFinite(hx) && isFinite(hy)) {
        pr.handFrames++; if (r && Math.hypot(r.vx, r.vy) < 0.05) pr.handStopped++;
        let m = Infinity; for (const q of pr.drawnPts) m = Math.min(m, Math.hypot(q[0] - hx, q[1] - hy));
        if (pr.drawnPts.length) { pr.handMin = pr.handMin === null ? m : Math.min(pr.handMin, m); if (m < 60) pr.handNear++; }
      }
    }
  };
  requestAnimationFrame(tick);
}

async function play(browser, city, mode) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, reducedMotion: CALM ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route(/^https?:\/\/(?!(?:localhost|127\.0\.0\.1)(?::\d+)?(?:\/|$))/, r => r.abort());
  if (REF) await page.route(u => u.href.startsWith(base), r => {
    const rel = decodeURIComponent(new URL(r.request().url()).pathname.slice(new URL(base).pathname.length));
    if (!/\.(js|css|html|json)$/.test(rel)) return r.fallback();
    const b = refFile(rel);
    return b ? r.fulfill({ contentType: TYPES[rel.split('.').pop()], body: b }) : r.fulfill({ status: 404, body: '' });
  });
  if (opt('nomod')) await page.route(/\/city-roll\.js(\?|$)/, r => r.abort());   // くらべる 用：部品 だけ 読まない（エンジンの 足しは そのまま）
  if (GRAV) await page.addInitScript(g => { window.NISHIO_KOROSTYLE = { current: () => ({ motion: { p: { grav: g } }, trail: null }), addDist() {} }; }, GRAV);   // 転がり方の 重さ だけ の まね
  await page.addInitScript(probe);
  const cdp = await ctx.newCDPSession(page);
  const out = { city, mode, size: W + 'x' + H, ref: REF || '', calm: CALM, grav: GRAV || 1, ok: false, errors };
  const tag = (REF ? 'ref-' : '') + (CALM ? 'calm-' : '') + (GRAV ? 'g' + GRAV + '-' : '');
  const shot = async name => { if (!shotDir) return; fs.mkdirSync(shotDir, { recursive: true }); await page.screenshot({ path: path.join(shotDir, `${tag}${city}-${W}x${H}-${mode}-${name}.png`) }); };
  const tap = async (x, y) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: Math.round(x), y: Math.round(y), id: 1, radiusX: 8, radiusY: 8, force: 0.5 }] });
    await page.waitForTimeout(70);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };
  const look = () => page.evaluate(() => {
    const pr = window.__cr, now = performance.now(), el = document.getElementById('tapDemo'), info = document.getElementById('pxInfo'), R = window.nsgCityRoll, o = { t: now - pr.t0, hand: null, info: null, arrive: pr.arrive.length, grains: 0, burst: false, drawn: 0 };
    if (el && !el.hidden) { const r = el.getBoundingClientRect(), x = parseFloat(el.style.left), y = parseFloat(el.style.top); o.hand = { x: isFinite(x) ? x : r.left + r.width / 2, y: isFinite(y) ? y : r.top + r.height / 2 }; }
    if (info && !info.hidden) { const b = info.querySelector('[data-close]'), r = (b || info).getBoundingClientRect(); o.info = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    if (R) { const s = R.state(); o.grains = s.grains.length; o.burst = !!s.burst; o.drawn = s.n.drawn; }
    return o;
  });
  try {
    await page.goto(base + city + '-go.html?rolltest=1');
    await page.waitForFunction(() => window.__cr && window.__cr.ready !== null, null, { timeout: 30000 });
    out.ok = true;
    await page.waitForTimeout(2200);
    await shot('01-before-touch');
    let handSince = 0, infoSince = 0, lastTap = 0, shotGrain = false, shotBurst = false, taps = 0, lastHop = 0, hops = 0;
    if (mode === 'tilt') {   // はじめの 1回は タップ（手本の とおり）。その あと 傾き
      for (let i = 0; i < 40; i++) { const s = await look(); if (s.hand) { await page.waitForTimeout(350); await tap(s.hand.x, s.hand.y); taps++; break; } await page.waitForTimeout(100); }
      await page.evaluate(() => { for (let i = 0; i < 4; i++) window.__tilt(0, 0); });
    }
    for (;;) {
      const s = await look();
      if (s.t >= SEC * 1000 || s.arrive >= 2) break;
      if (!shotGrain && s.arrive >= 1 && s.drawn >= 4) { shotGrain = true; await shot('02-grains'); }
      if (!shotBurst && s.burst) { shotBurst = true; if (shotDir) { await page.waitForTimeout(250); await shot('03-burst'); } }   // 写真を とらない ときは 待たない（待つ 間 傾きを 送れず、着く までの 秒が のびる）
      const now = Date.now();
      infoSince = s.info ? infoSince || now : 0;
      if (s.info && now - infoSince >= 1500 && now - lastTap >= 450) { await tap(s.info.x, s.info.y); lastTap = Date.now(); infoSince = 0; }
      else if (mode === 'tap') {
        handSince = s.hand ? handSince || now : 0;
        if (s.hand && now - handSince >= 350 && now - lastTap >= 450) { await tap(s.hand.x + (Math.random() * 2 - 1) * 6, s.hand.y + (Math.random() * 2 - 1) * 6); taps++; lastTap = Date.now(); handSince = 0; }
      } else {
        // 傾き：道すじの 1マス 先へ 向けて 傾ける。うかぶ つぶが 1.6マス より 近ければ ゆする（1.5秒に 1回 まで：エンジンの きまり）
        const hop = await page.evaluate(() => {
          const P = window.nishioPixel, r = P.roll, rt = P.cityRoute && P.cityRoute(), R = window.nsgCityRoll;
          let gx = 0, gy = 0;
          if (rt && rt.pts.length > 1 && r.x != null) { const q = P.toTile(rt.pts[1].lat, rt.pts[1].lng), dx = q.x - r.x, dy = q.y - r.y, d = Math.hypot(dx, dy) || 1; gx = dx / d; gy = dy / d; }
          window.__tilt(gx, gy);
          const fl = R ? R.state().grains.filter(g => g.fl && Math.hypot(g.x - r.x, g.y - r.y) < 1.6).length : 0;
          return fl > 0 && r.h <= 0;
        });
        if (hop && now - lastHop > 1600) {
          lastHop = now; hops++;
          await page.evaluate(() => { window.__cr.rec = true; window.dispatchEvent(new DeviceMotionEvent('devicemotion', { acceleration: { x: 0, y: 0, z: 15 }, accelerationIncludingGravity: { x: 0, y: 0, z: 24.8 }, interval: 16 })); });
        }
      }
      await page.waitForTimeout(mode === 'tap' ? 60 : 40);
    }
    await page.waitForTimeout(300);
    if (!shotBurst) await shot('03-after-arrive');
    Object.assign(out, await page.evaluate(() => {
      const pr = window.__cr, R = window.nsgCityRoll, E = window.nsgCityRollTest, d = pr.dts.slice().sort((a, b) => a - b), q = p => (d.length ? +d[Math.min(d.length - 1, Math.floor(d.length * p))].toFixed(1) : null);
      const sec = (a, b) => (a == null || b == null ? null : +((a - b) / 1000).toFixed(2));
      // ゆすって から の いちばん 長い「空中」
      let air = 0, from = null; for (const [t, h] of pr.air) { if (h > 0) { if (from === null) from = t; air = Math.max(air, t - from); } else from = null; }
      const sh = document.getElementById('sheet'), demo = document.getElementById('tapDemo');
      return { ready: sec(pr.ready, pr.t0), arrive1: sec(pr.arrive[0], pr.touch1), arrive2: sec(pr.arrive[1], pr.touch1), leg2: sec(pr.arrive[1], pr.arrive[0]), arrivals: pr.arrive.length,
        frameMed: q(0.5), frameP95: q(0.95), frames: d.length, sheet: pr.sheet, sheetNow: sh ? Math.round(sh.getBoundingClientRect().height) : null, demo1: pr.demo1, demoEl: !!demo,
        grainsBeforeTouch: pr.grainsBeforeTouch, maxGrains: pr.maxGrains, maxDrawn: pr.maxDrawn, floatSeen: pr.floatSeen, bursts: pr.bursts.map(b => ({ n: b.n, k: b.k, gold: b.gold })),
        roll: R ? R.state().n : null, engine: E ? E.state() : null, hopAirMs: Math.round(air),
        hand: { frames: pr.handFrames, stopped: pr.handStopped, near60: pr.handNear, minPx: pr.handMin === null ? null : Math.round(pr.handMin) }, strongHits: pr.hits };
    }));
    out.taps = taps; out.hopsSent = hops;
    if (mode === 'tilt') {   // びゅん：転がって いる とちゅうで パネルと 同じ いきおい
      await page.waitForTimeout(1500);
      const bp = page.evaluate(async () => {
        const P = window.nishioPixel, E = window.nsgCityRollTest, pr = window.__cr;
        const steer = () => { const r = P.roll, rt = P.cityRoute && P.cityRoute(); let gx = 0, gy = 0; if (rt && rt.pts.length > 1 && r.x != null) { const q = P.toTile(rt.pts[1].lat, rt.pts[1].lng), dx = q.x - r.x, dy = q.y - r.y, d = Math.hypot(dx, dy) || 1; gx = dx / d; gy = dy / d; } window.__tilt(gx, gy); };
        const wait = ms => new Promise(r => setTimeout(r, ms));
        for (let i = 0; i < 60 && Math.hypot(P.roll.vx, P.roll.vy) < 3; i++) { steer(); await wait(40); }
        const v0 = Math.hypot(P.roll.vx, P.roll.vy);
        pr.speed = []; pr.rec = true;
        const hits0 = E ? E.state().hits : 0, sh0 = pr.hits;
        let ok = false, how = '';
        if (E) { ok = !!E.pad(7.5); how = 'nsgCityRollTest.pad'; }
        else { const r = P.roll, v = Math.hypot(r.vx, r.vy); if (v >= 0.3 && typeof P.rollPut === 'function') { P.rollPut(r.x, r.y, r.vx * 7.5 / v, r.vy * 7.5 / v); ok = true; how = 'rollPut'; } }
        const t0 = performance.now(); pr.padAt = t0;
        while (performance.now() - t0 < 3200) { steer(); await wait(40); }
        const sp = pr.speed.filter(s => s[0] >= t0);
        let over = 0; for (let i = 1; i < sp.length; i++) if (sp[i][1] > 4.21) over += sp[i][0] - sp[i - 1][0];
        return { ok, how, v0: +v0.toFixed(2), peak: +Math.max(0, ...sp.map(s => s[1])).toFixed(2), overMs: Math.round(over), hits: E ? E.state().hits - hits0 : null, strongHits: pr.hits - sh0, hitsBefore: hits0, end: sp.length ? +sp[sp.length - 1][1].toFixed(2) : null };
      });
      await page.waitForFunction(() => window.__cr.padAt, null, { timeout: 5000 }).catch(() => {}); await page.waitForTimeout(350); await shot('04-boost');   // いきおいの とちゅう
      out.boost = await bp;
      // ジャンプ：転がって いる とちゅうで 1回 ゆする（うかぶ つぶの 手前で ゆすれなかった とき も、ここで 空中の 長さを はかる）
      await page.waitForTimeout(1700);
      const hp = page.evaluate(async () => {
        const P = window.nishioPixel, E = window.nsgCityRollTest, pr = window.__cr;
        const steer = () => { const r = P.roll, rt = P.cityRoute && P.cityRoute(); let gx = 0, gy = 0; if (rt && rt.pts.length > 1 && r.x != null) { const q = P.toTile(rt.pts[1].lat, rt.pts[1].lng), dx = q.x - r.x, dy = q.y - r.y, d = Math.hypot(dx, dy) || 1; gx = dx / d; gy = dy / d; } window.__tilt(gx, gy); };
        const wait = ms => new Promise(r => setTimeout(r, ms));
        for (let i = 0; i < 40 && Math.hypot(P.roll.vx, P.roll.vy) < 2; i++) { steer(); await wait(40); }
        const h0 = E ? E.state().hops : 0; pr.air = []; pr.rec = true;
        const t0 = performance.now(); pr.shookAt = t0;
        window.dispatchEvent(new DeviceMotionEvent('devicemotion', { acceleration: { x: 0, y: 0, z: 15 }, accelerationIncludingGravity: { x: 0, y: 0, z: 24.8 }, interval: 16 }));
        while (performance.now() - t0 < 1200) await wait(30);   // ゆすった あとは 傾きを 送らない（0.25秒 は 読まれない きまり）
        let air = 0, from = null, peak = 0; for (const [t, h] of pr.air) { peak = Math.max(peak, h); if (h > 0) { if (from === null) from = t; air = Math.max(air, t - from); } else from = null; }
        return { hops: E ? E.state().hops - h0 : null, airMs: Math.round(air), peakH: +peak.toFixed(2) };
      });
      await page.waitForFunction(() => window.__cr.shookAt, null, { timeout: 5000 }).catch(() => {}); await page.waitForTimeout(120); await shot('05-hop');   // とんで いる とちゅう
      out.hop = await hp;
    }
  } catch (e) { out.fail = String(e && e.message || e).split('\n')[0]; }
  finally { await ctx.close(); }
  return out;
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  const all = { base, ref: REF || '', size: W + 'x' + H, sec: SEC, calm: CALM, rows: [] };
  let bad = 0;
  try { for (const city of cities) for (const mode of MODES) all.rows.push(await play(browser, city, mode)); } finally { await browser.close(); }
  for (const r of all.rows) {
    if (r.errors.length || !r.ok || r.fail) bad++;
    console.log(`\n## ${r.city}・${r.mode}（${r.size}${r.ref ? '・' + r.ref : ''}${r.calm ? '・動きを へらす' : ''}）${r.fail ? ' 失敗：' + r.fail : ''}`);
    console.log(`エラー ${r.errors.length}／遊べる まで ${r.ready}秒／1つめ ${r.arrive1}秒・2つめ ${r.arrive2}秒（1つめ → 2つめ ${r.leg2}秒）／こま 中央 ${r.frameMed}ms・95% ${r.frameP95}ms（${r.frames}こま）`);
    console.log(`下の 欄の 高さ ${JSON.stringify(r.sheet)}／はじめの 手本 ${JSON.stringify(r.demo1)}／さわる 前の つぶ ${r.grainsBeforeTouch}／手本の こま ${JSON.stringify(r.hand)}／強い 当たり ${r.strongHits}`);
    if (r.roll) console.log(`つぶ：ならんだ 最大 ${r.maxGrains}（うかぶ ${r.floatSeen}）・描いた 最大 ${r.maxDrawn}／ひろった ${r.roll.got}（とんで ${r.roll.air}）・ひとりでに ${r.roll.auto}／はじけ ${JSON.stringify(r.bursts)}／音 ${r.roll.blips}`);
    if (r.mode === 'tilt') console.log(`道で ゆすった ${r.hopsSent}回・ジャンプ ${r.engine ? r.engine.hops : '-'}回・空中 いちばん 長く ${r.hopAirMs}ms／びゅん ${JSON.stringify(r.boost || null)}／あとで 1回 ゆすった ${JSON.stringify(r.hop || null)}`);
    if (r.errors.length) console.log(r.errors.slice(0, 5).join('\n'));
  }
  if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(all, null, 1));
  console.log(bad ? `\nNG：ページの エラー・開けない が ${bad} 回` : '\nOK：ページの エラー なし');
  process.exitCode = bad ? 1 : 0;
})().catch(e => { console.error(e); process.exitCode = 1; });
