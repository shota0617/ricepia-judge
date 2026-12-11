#!/usr/bin/env node
// ご当地カードの アルバム（nishio-go/gotouchi-cards.js）の ブラウザの 確かめ
//   先に リポジトリの いちばん 上で python3 -m http.server 8000。LEAFLET_DIR に 手元の leaflet（dist）。SHOTS に 画面写真の 置き場（無ければ とらない）
//   見る こと（5つの 画面）：あつめた カードが 開いて すぐ 見える・1度に ならべる 数・テーマ・もっと 見る・カードの 表と 裏・
//   はみ出さない・押す 所が 小さすぎない・ページの エラーが 無い
'use strict';
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const BASE = process.env.PLAY_BASE || 'http://localhost:8000', LEAFLET = process.env.LEAFLET_DIR || path.join(__dirname, '..', 'node_modules', 'leaflet', 'dist'), SHOTS = process.env.SHOTS || '';
const SIZES = [[320, 568], [390, 844], [568, 320], [844, 390], [820, 1180]];

(async () => {
  const browser = await chromium.launch();
  let n = 0;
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
      const ready = () => page.waitForFunction(() => window.nishioGotouchiCards && document.getElementById('cardsName') && /枚/.test(document.getElementById('cardsName').textContent), null, { timeout: 40000 });
      await ready();
      const files = await page.evaluate(async () => (await (await fetch('nishio-go/photodots.json')).json()).map(x => x.file));
      const shot = async name => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `album-${name}-${width}x${height}.png`) }); };
      const look = () => page.evaluate(() => {
        const d = document.getElementById('gcDex'), g = d.querySelector('.gd-grid'), box = d.querySelector('.gd').getBoundingClientRect();
        const small = [...d.querySelectorAll('button')].filter(b => b.offsetParent && !b.classList.contains('gd-cell')).map(b => b.getBoundingClientRect()).filter(r => r.height < 36 || r.width < 36).length;
        return { state: window.nishioGotouchiCards.state(), cells: g.querySelectorAll('.gd-cell').length, imgs: g.querySelectorAll('img').length, locked: g.querySelectorAll('.gc-locked').length,
          cnt: d.querySelector('.gd-cnt').textContent, tabs: [...d.querySelectorAll('.gd-tab')].map(t => t.textContent + (t.classList.contains('on') ? '*' : '')), themes: d.querySelectorAll('.gd-themes button').length,
          more: (d.querySelector('.gd-more') || {}).textContent || '', empty: (d.querySelector('.gd-empty') || {}).textContent || '', small,
          out: box.left < -0.5 || box.right > innerWidth + 0.5 || box.top < -0.5 || box.bottom > innerHeight + 0.5, wide: document.documentElement.scrollWidth > innerWidth + 1, gridH: Math.round(g.getBoundingClientRect().height) };
      });
      const tapSel = async sel => { const b = await page.locator(sel).first().boundingBox(); await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(150); };

      // ① 1枚も あつめて いない 人：ぜんぶ の 表（少しずつ）
      await page.evaluate(() => window.nishioGotouchiCards.open());
      let v = await look();
      assert.equal(v.state.tab, 'all'); assert.equal(v.cells, 60); assert.equal(v.locked, 60); assert.ok(/もっと 見る/.test(v.more));
      assert.ok(!v.out && !v.wide && v.small === 0 && v.gridH >= 80, `${width}x${height} ①：${JSON.stringify(v)}`);
      await tapSel('#gcDex .gd-tab[data-tab="got"]');
      v = await look();
      assert.equal(v.cells, 0); assert.ok(/まだ 0枚/.test(v.empty), 'から の ときの 案内');
      await shot('empty');

      // ② 12枚 あつめた 人：開いて すぐ あつめた カード（新しい 順）
      const got = files.filter((f, i) => i % 191 === 0).slice(0, 12);
      await page.evaluate(g => localStorage.setItem('nsg_gotouchi', JSON.stringify({ got: g })), got);
      await page.reload(); await ready();
      await page.evaluate(() => window.nishioGotouchiCards.open());
      v = await look();
      assert.equal(v.state.tab, 'got'); assert.equal(v.cells, 12); assert.equal(v.locked, 0); assert.equal(v.imgs, 12);
      assert.ok(/あつめた 12 \/ \d+枚/.test(v.cnt)); assert.ok(v.tabs[0].endsWith('*'));
      assert.ok(!v.out && !v.wide && v.small === 0 && v.gridH >= 80, `${width}x${height} ②：${JSON.stringify(v)}`);
      const first = await page.evaluate(() => document.querySelector('#gcDex .gd-cell').dataset.file);
      assert.equal(first, got[got.length - 1], 'いちばん 新しく あつめた カードが 先頭');
      await page.waitForTimeout(700); await shot('got');

      // ②' 名前の 字が 切れない・絵に かからない（店主 2026-12-05「字が切れている」）：120枚 あつめた 人の 表で ぜんぶ 見る
      await page.evaluate(g => localStorage.setItem('nsg_gotouchi', JSON.stringify({ got: g })), files.filter((f, i) => i % 19 === 0).slice(0, 120));
      await page.reload(); await ready();
      await page.evaluate(() => window.nishioGotouchiCards.open());
      await page.evaluate(() => document.querySelector('#gcDex .gd-more').click());
      const cut = await page.evaluate(() => {
        const bad = [], cells = [...document.querySelectorAll('#gcDex .gd-cell')];
        for (const c of cells) {
          const nm = c.querySelector('.gc-name'), ph = c.querySelector('.gc-photo').getBoundingClientRect(), card = c.querySelector('.gc-card').getBoundingClientRect();
          const r = document.createRange(); r.selectNodeContents(nm); const tr = r.getBoundingClientRect();
          if (nm.scrollWidth > nm.clientWidth + 1 || tr.right > card.right - 2 || tr.left < card.left + 2 || tr.bottom > ph.top + 0.5 || getComputedStyle(nm).textOverflow === 'ellipsis') bad.push(nm.textContent + ' ' + Math.round(tr.bottom - ph.top));
          const code = c.querySelector('.gc-code').getBoundingClientRect(), num = c.querySelector('.gc-num').getBoundingClientRect();
          if (code.right > num.left - 2 || code.top < ph.bottom) bad.push('記号 ' + nm.textContent);
        }
        return { n: cells.length, bad, longest: Math.max(...cells.map(c => c.querySelector('.gc-name').textContent.length)) };
      });
      assert.equal(cut.n, 120); assert.deepEqual(cut.bad, [], `${width}x${height} 字が 切れる・かかる：${cut.bad.slice(0, 5)}`);
      await page.evaluate(() => { document.querySelector('#gcDex .gd-grid').scrollTop = 0; });
      await page.waitForTimeout(600); await shot('names');
      await page.evaluate(g => localStorage.setItem('nsg_gotouchi', JSON.stringify({ got: g })), got);
      await page.reload(); await ready();
      await page.evaluate(() => window.nishioGotouchiCards.open());

      // ③ テーマで しぼる → ぜんぶ → もっと 見る
      await tapSel('#gcDex .gd-themes button:nth-child(2)');
      const th = await look();
      assert.ok(th.state.theme && th.cells <= 12);
      await tapSel('#gcDex .gd-themes button:nth-child(1)');
      await tapSel('#gcDex .gd-tab[data-tab="all"]');
      v = await look();
      assert.equal(v.cells, 60);
      await page.evaluate(() => document.querySelector('#gcDex .gd-more').scrollIntoView());
      await tapSel('#gcDex .gd-more');
      v = await look();
      assert.equal(v.cells, 120, 'もっと 見る で 60枚 ふえる');
      await page.evaluate(() => { document.querySelector('#gcDex .gd-grid').scrollTop = 0; });
      await shot('all');

      // ④ カードを ひらく：表 → 裏 → もどる（まだの カードは「？」の まま）
      await tapSel('#gcDex .gd-tab[data-tab="got"]');
      await tapSel('#gcDex .gd-cell');
      let d = await page.evaluate(() => ({ front: !!document.querySelector('#gcDex .gd-detail .gc-card:not(.gc-back):not(.gc-locked)'), flip: !!document.querySelector('#gcDex .gd-btn.gd-flip'), themesHidden: document.querySelector('#gcDex .gd-themes').hidden }));
      assert.ok(d.front && d.flip && d.themesHidden);
      await page.waitForTimeout(400); await shot('front');
      const seen = await page.evaluate(() => { const c = document.querySelector('#gcDex .gd-detail .gc-card').getBoundingClientRect(), d = document.querySelector('#gcDex .gd-detail').getBoundingClientRect(); return Math.round(Math.min(c.bottom, d.bottom) - Math.max(c.top, d.top)); });
      assert.ok(seen >= 150, `${width}x${height} カードの 見える 高さ ${seen}px`);
      const vis = await page.evaluate(() => { const r = document.querySelector('#gcDex .gd-btn.gd-flip').getBoundingClientRect(), f = document.querySelector('#gcDex footer').getBoundingClientRect(); return r.top >= 0 && r.bottom <= f.top + 0.5; });
      assert.ok(vis, '「裏を 見る」が スクロール なしで 見える');
      await tapSel('#gcDex .gd-btn.gd-flip');
      assert.ok(await page.evaluate(() => !!document.querySelector('#gcDex .gd-detail .gc-back')));
      // カード そのものを 押しても 裏がえる（もっと カードっぽく。店主 2026-12-05）
      const faceTap = async () => { const b = await page.locator('#gcDex .gd-face').boundingBox(), d = await page.locator('#gcDex .gd-detail').boundingBox(); await page.touchscreen.tap(b.x + b.width / 2, Math.max(b.y, d.y) + 30); await page.waitForTimeout(380); };
      await faceTap();
      assert.ok(await page.evaluate(() => !document.querySelector('#gcDex .gd-detail .gc-back')), 'カードを 押すと 表に もどる');
      await faceTap();
      assert.ok(await page.evaluate(() => !!document.querySelector('#gcDex .gd-detail .gc-back')), 'もう 一度 押すと 裏');
      const look2 = await page.evaluate(() => { const c = getComputedStyle(document.querySelector('#gcDex .gd-detail .gc-card')); return { border: c.borderTopWidth, moving: c.transform }; });
      assert.equal(look2.border, '3px'); assert.ok(look2.moving === 'none' || /matrix\(1, 0, 0, 1, 0, 0\)/.test(look2.moving), `裏がえしの 動きが 終わって いない ${look2.moving}`);
      await shot('back');
      const fit = await page.evaluate(() => { const a = document.querySelector('#gcDex .gd-actions').getBoundingClientRect(), b = document.querySelector('#gcDex .gd').getBoundingClientRect(); return { reach: document.querySelector('#gcDex .gd-detail').scrollHeight, out: b.bottom > innerHeight + 0.5 || b.top < -0.5, a: Math.round(a.bottom) }; });
      assert.ok(!fit.out, `${width}x${height} ④ はみ出し ${JSON.stringify(fit)}`);
      await page.evaluate(() => document.querySelector('#gcDex .gd-back').scrollIntoView());
      await tapSel('#gcDex .gd-back');
      v = await look();
      assert.equal(v.state.tab, 'got'); assert.equal(v.cells, 12, 'もどると 同じ 表');
      await tapSel('#gcDex .gd-close');
      assert.ok(await page.evaluate(() => document.getElementById('gcDex').hidden));
      assert.deepEqual(errors, [], `ページの エラー ${errors}`);
      console.log(`OK ${width}x${height} あつめた 12枚 が 開いて すぐ・ぜんぶ は 60枚ずつ・テーマ ${v.themes}こ・名前 120枚（いちばん 長い ${cut.longest}字）切れない・カードの 見える 高さ ${seen}px`);
      n++;
      await ctx.close();
    }
  } finally { await browser.close(); }
  console.log(`${n} つの 画面 通った`);
})().catch(e => { console.error(e); process.exit(1); });
