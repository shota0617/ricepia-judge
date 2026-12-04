// お米の ダイナミックな 転がり（見た目 だけ）を ブラウザで 確かめる。
// python3 -m http.server 8000 で 配信し、node tools/playtest-roll-dynamic.js [URL] で 走らせる（版の ページ：anjo-go・hekinan-go・okazaki-go。西尾版は 通しの プレイテストで 見る）。
// 右へ 3秒 転がし、ふつうの 設定と「動きを へらす」設定で、見た目の 値と 進んだ 道のりを 比べる。
'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const url = process.argv[2] || 'http://localhost:8000/anjo-go.html';

async function run(browser, calm) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: calm ? 'reduce' : 'no-preference' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('https://**/*', route => route.abort());
  await page.goto(url);
  await page.waitForFunction(() => window.nishioPixel?.roll?.x != null && window.nishioPixel.rollDyn && !document.querySelector('#destination').disabled);
  await page.waitForTimeout(800);
  const box0 = await page.evaluate(() => window.nishioPixel.riceBox);
  await page.keyboard.down('ArrowRight');
  const log = [];
  for (let i = 0; i < 60; i++) {
    await page.waitForTimeout(50);
    log.push(await page.evaluate(() => { const P = window.nishioPixel, r = P.roll, d = P.rollDyn(); return { v: r.v, x: r.x, y: r.y, kb: d.kb, kbA: d.kbA, st: d.st, n: d.kotoN, dust: d.dust, h: r.h }; }));
  }
  await page.keyboard.up('ArrowRight');
  await page.waitForTimeout(1500);
  const rest = await page.evaluate(() => { const P = window.nishioPixel, d = P.rollDyn(); return { v: P.roll.v, kb: d.kb, st: d.st, cfg: d.cfg, calm: d.calm }; });
  await page.close();
  const max = key => Math.max(...log.map(o => Math.abs(o[key] || 0)));
  return { errors, rest, box0, vMax: max('v'), dist: Math.hypot(log[59].x - log[0].x, log[59].y - log[0].y), kbA: max('kbA'), st: max('st'), koto: log[59].n, dust: max('dust') };
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    const dyn = await run(browser, false), calm = await run(browser, true);
    assert.deepEqual(dyn.errors, []); assert.deepEqual(calm.errors, []);
    // ふつうの 設定：コトンで はずみ、進む 向きへ のびる
    assert.ok(dyn.koto >= 3, 'コトンが 少ない ' + dyn.koto);
    assert.ok(dyn.kbA >= 0.04 && dyn.kbA <= 0.16, 'はずみの 高さ ' + dyn.kbA);   // 速さ × 0.04（道が 曲がって おそい 版では 低い）
    assert.ok(dyn.st >= 0.03 && dyn.st <= 0.12 + 1e-9, 'のび ' + dyn.st);
    assert.ok(dyn.dust <= 32, '土ぼこりが 多すぎる ' + dyn.dust);   // ける 土ぼこりは 24個 まで しか 足さない（ほかの 土ぼこりと 合わせた 数）
    // 止まったら 地面に もどる
    assert.equal(dyn.rest.kb, 0); assert.equal(dyn.rest.st, 0);
    // 「動きを へらす」設定：前の 見た目の まま
    assert.equal(calm.rest.calm, true);
    assert.equal(calm.kbA, 0); assert.equal(calm.st, 0); assert.equal(calm.koto, 0);
    assert.equal(calm.rest.cfg.kotoSq, 0.06);
    // 速さ・進む 道のりは 変わらない（見た目 だけ）
    // いちばん 速い 速さは、変更が 無くても 走る たびに 4.5〜5.0 で ゆれる（50ms ごとに 見て いる ため）ので 比べない。道のりも 前から 6% ほど ゆれる
    assert.ok(Math.abs(dyn.dist - calm.dist) / calm.dist < 0.12, `道のり ${dyn.dist} / ${calm.dist}`);
    console.log(`OK ふつう：コトン ${dyn.koto}回・はずみ ${dyn.kbA.toFixed(3)}マス・のび ${dyn.st.toFixed(3)}・道のり ${dyn.dist.toFixed(2)}マス／おだやか：はずみ 0・のび 0・道のり ${calm.dist.toFixed(2)}マス`);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
