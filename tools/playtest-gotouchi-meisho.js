#!/usr/bin/env node
// ご当地カード「名所カード」（nishio-go/gotouchi-cards.js）の ブラウザの 確かめ
//   先に リポジトリの いちばん 上で python3 -m http.server 8000。LEAFLET_DIR に 手元の leaflet（dist）。SHOTS に 画面写真の 置き場（無ければ とらない）
//   見る こと（5つの 画面）：アルバムに 切りかえが 3つ（はみ出さない・字が 切れない・押せる）・「名所」を 押すと 名所の カード だけ・
//   上の 字に「名所 n / か所」・きょうの 3枚に 名所が 入る・ページの エラーが 無い
'use strict';
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const BASE = process.env.PLAY_BASE || 'http://localhost:8000', LEAFLET = process.env.LEAFLET_DIR || path.join(__dirname, '..', 'node_modules', 'leaflet', 'dist'), SHOTS = process.env.SHOTS || '';
const SIZES = (process.env.SIZES ? process.env.SIZES.split(',').map(x => x.split('x').map(Number)) : [[320, 568], [390, 844], [568, 320], [844, 390], [820, 1180]]);

(async () => {
  const browser = await chromium.launch();
  try {
    for (const [width, height] of SIZES) {
      const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: SHOTS ? 2 : 1, isMobile: true, hasTouch: true, locale: 'ja-JP', timezoneId: 'Asia/Tokyo' });
      const page = await ctx.newPage(), errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.route('https://**/*', r => {
        const u = r.request().url();
        if (u.startsWith('https://unpkg.com/leaflet')) { const f = path.join(LEAFLET, u.split('/dist/')[1].split('?')[0]); return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith('.css') ? 'text/css' : f.endsWith('.js') ? 'text/javascript' : 'image/png' }) : r.abort(); }
        return r.abort();
      });
      await page.addInitScript(() => { localStorage.setItem('nsg_howto', '1'); });
      await page.goto(BASE + '/nishio-go.html');
      const tag = `${width}x${height}`;
      await page.waitForFunction(() => { const G = window.nishioGotouchiCards, s = G && G.state && G.state(); return !!(s && s.today && s.today.files.length); }, null, { timeout: 60000 });
      const st = await page.evaluate(() => { const G = window.nishioGotouchiCards, s = G.state(); return { today: s.today.files, meisho: G.meishoOf(s.today.files).length }; });
      await page.evaluate(() => window.nishioGotouchiCards.open());
      await page.waitForTimeout(300);
      const tabs = await page.evaluate(() => {
        const d = document.getElementById('gcDex'), box = d.querySelector('.gd').getBoundingClientRect();
        return { head: d.querySelector('header').textContent.replace(/\s+/g, ' ').trim().slice(0, 120), tabs: [...d.querySelectorAll('.gd-tab')].filter(b => !b.hidden).map(b => { const r = b.getBoundingClientRect(); return { tab: b.dataset.tab, text: b.textContent, w: Math.round(r.width), h: Math.round(r.height), inBox: r.left >= box.left - 0.5 && r.right <= box.right + 0.5, inView: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight, cut: b.scrollWidth > b.clientWidth + 1 }; }) };
      });
      assert.equal(tabs.tabs.length, 3, tag + ' 切りかえが 3つ');
      for (const t of tabs.tabs) assert.ok(t.inBox && t.inView && !t.cut && t.h >= 36 && t.w >= 60, tag + ' 切りかえが はみ出さない・押せる ' + JSON.stringify(t));
      assert.match(tabs.head, /名所/, tag + ' 上の 字に 名所');
      if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `meisho-${tag}-got.png`) });
      const b = await page.locator('#gcDex .gd-tab[data-tab="meisho"]').boundingBox();
      await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
      await page.waitForTimeout(400);
      const grid = await page.evaluate(() => {
        const G = window.nishioGotouchiCards, s = G.state(), d = document.getElementById('gcDex');
        const files = [...d.querySelectorAll('.gd-grid .gd-cell')].map(c => c.dataset.file);
        return { n: files.length, notMeisho: files.length - G.meishoOf(files).length, on: d.querySelector('.gd-tab[data-tab="meisho"]').className, overflowX: document.documentElement.scrollWidth > innerWidth + 1 };
      });
      assert.ok(grid.n > 0, tag + ' 名所の カードが ならぶ');
      assert.equal(grid.notMeisho, 0, tag + ' 名所で ない カードは ならばない');
      assert.ok(!grid.overflowX, tag + ' 横に はみ出さない');
      assert.ok(st.meisho >= 1, tag + ' きょうの 3枚に 名所が 入る ' + JSON.stringify(st));
      if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `meisho-${tag}-tab.png`) });
      assert.deepEqual(errors, [], tag + ' ページの エラー');
      console.log(tag, 'ok', JSON.stringify({ head: tabs.head, tabs: tabs.tabs.map(t => t.text + ' ' + t.w + 'x' + t.h), grid: grid.n, todayMeisho: st.meisho }));
      await ctx.close();
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
