#!/usr/bin/env node
// 遊んだ 人の 数（nishio-go/play-count.js）の ブラウザの 確かめ：安城・碧南・岡崎さんぽGO・米づくり365
//   先に リポジトリの いちばん 上で python3 -m http.server 8000。LEAFLET_DIR に 手元の leaflet（dist）を 入れる
//   見る こと：ページの エラーが 無い・開いた ことを 数える・本物の 指で さわると 1回 だけ 数える・
//   手元（localhost）では 外へ 送らない・analytics.js が 来なくても 止まらない
'use strict';
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const BASE = process.env.PLAY_BASE || 'http://localhost:8000', LEAFLET = process.env.LEAFLET_DIR || path.join(__dirname, '..', 'node_modules', 'leaflet', 'dist');
const PAGES = [['anjo-go', '/anjo-go.html'], ['hekinan-go', '/hekinan-go.html'], ['okazaki-go', '/okazaki-go.html'], ['kome365', '/kome365/index.html']];

(async () => {
  const browser = await chromium.launch();
  let n = 0;
  try {
    for (const [game, url] of PAGES) {
      for (const mode of ['ふつう', 'analytics.js なし']) {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'ja-JP', timezoneId: 'Asia/Tokyo' });
        const page = await ctx.newPage(), errors = [], outside = [];
        page.on('pageerror', e => errors.push(e.message));
        await page.route('https://**/*', r => {
          const u = r.request().url();
          if (u.startsWith('https://unpkg.com/leaflet')) { const f = path.join(LEAFLET, u.split('/dist/')[1].split('?')[0]); return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith('.css') ? 'text/css' : f.endsWith('.js') ? 'text/javascript' : 'image/png' }) : r.abort(); }
          if (/googletagmanager|google-analytics|flvcdn|facebook/.test(u)) outside.push(u);
          return r.abort();
        });
        if (mode !== 'ふつう') await page.route('**/nishio-go/analytics.js', r => r.fulfill({ status: 404, body: '' }));
        await page.goto(BASE + url);
        await page.waitForFunction(() => window.nsgPlayCount, null, { timeout: 15000 });
        await page.waitForTimeout(1500);
        const before = await page.evaluate(() => ({ sent: window.nsgPlayCount.sent, game: window.nsgPlayCount.game, on: window.nsgAnalytics ? window.nsgAnalytics.on : null, queued: window.nsgPlayCount.queued }));
        assert.equal(before.game, game);
        assert.deepEqual(before.sent, ['play_open'], `${game} ${mode}：開いた だけ で ${before.sent}`);
        if (mode === 'ふつう') { assert.equal(before.on, false, '手元では 送らない'); assert.equal(before.queued, 0); } else assert.equal(before.on, null);
        await page.touchscreen.tap(195, 520); await page.waitForTimeout(300); await page.touchscreen.tap(195, 520); await page.waitForTimeout(300);
        const after = await page.evaluate(() => ({ sent: window.nsgPlayCount.sent, queued: window.nsgPlayCount.queued }));
        assert.equal(after.sent.filter(x => x === 'play_first_touch').length, 1, `${game} ${mode}：さわった 数 ${after.sent}`);
        assert.ok(after.queued <= 20);
        assert.deepEqual(outside, [], `${game} ${mode}：外へ つなごうと した ${outside}`);
        assert.deepEqual(errors, [], `${game} ${mode}：ページの エラー ${errors}`);
        console.log(`OK ${game} ${mode} 送る 名前：${after.sent.join('・')}　ためた 数 ${after.queued}`);
        n++;
        await ctx.close();
      }
    }
  } finally { await browser.close(); }
  console.log(`${n} 通り 通った`);
})().catch(e => { console.error(e); process.exit(1); });
