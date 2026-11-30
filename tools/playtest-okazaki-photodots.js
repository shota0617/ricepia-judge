// python3 -m http.server 8000 で配信し、node tools/playtest-okazaki-photodots.js で確認する。
'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const url = process.argv[2] || 'http://localhost:8000/okazaki-go.html';
const canvas = '#okazakiPhotoDots';
const castle = { file: 'castle.png', name: '岡崎城（岡崎市）' };
const outOfTown = { file: 'outside.png', name: '市外テスト名所' };

async function check(browser, label, photoResponse, verify, { viewport = { width: 390, height: 844 }, setup } = {}) {
  const page = await browser.newPage({ viewport, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('https://**/*', route => route.abort());
  await page.route('**/okazaki-go/photodots.json', route => route.fulfill(photoResponse));
  try {
    if (setup) await setup(page);
    await page.goto(url);
    await page.waitForFunction(() => window.nishioPixel?.roll?.x != null && !document.querySelector('#destination').disabled);
    await verify(page);
    assert.deepEqual(errors, []);
    console.log('OK ' + label);
  } finally {
    await page.close();
  }
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const requested = [];
    await check(browser, '岡崎城の位置に描画', { json: [castle] }, async page => {
      await page.waitForFunction(() => {
        const overlay = document.querySelector('#okazakiPhotoDots');
        if (!overlay) return false;
        const base = document.querySelector('#pxCanvas');
        const spot = nishioGo.spots.find(item => item.id === 'f-okazaki-castle');
        const tile = nishioPixel.toTile(spot.lat, spot.lng);
        const point = nishioPixel.tileToClient(tile.x - 0.5, tile.y - 0.5);
        const rect = base.getBoundingClientRect();
        const x = (point.x - rect.left) * base.width / rect.width;
        const y = (point.y - rect.top) * base.height / rect.height;
        const pixel = overlay.getContext('2d').getImageData(Math.floor(x), Math.floor(y - 2), 1, 1).data;
        return pixel[0] === 255 && pixel[1] === 0 && pixel[2] === 204 && pixel[3] === 255;
      }, null, { timeout: 5000 });
      assert.deepEqual(requested, ['castle.png']);
      assert.equal(await page.locator(canvas).evaluate(el => getComputedStyle(el).pointerEvents), 'none');
    }, { setup: page => page.route('**/okazaki-go/photodots/*', route => {
      requested.push(new URL(route.request().url()).pathname.split('/').pop());
      return route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><path fill="#ff00cc" d="M0 0h8v8H0z"/></svg>' });
    }) });
    const outsideSpot = page => page.route('**/okazaki-go/spots.json', async route => {
      const response = await route.fetch();
      const data = await response.json();
      data.spots.push({ id: 'outside', name: outOfTown.name, lat: 34.8, lng: 137.05 });
      await route.fulfill({ response, json: data });
    });
    for (const [label, response, options] of [
      ['空のデータ', { json: [] }],
      ['データが見つからない', { status: 404 }, { viewport: { width: 844, height: 390 } }],
      ['壊れた JSON', { body: '[' }],
      ['照合できない名前', { json: [{ file: 'unknown.png', name: '未知の名所' }] }],
      ['市外の名所', { json: [outOfTown] }, { setup: outsideSpot }],
    ]) {
      await check(browser, label, response, async page => {
        await page.waitForLoadState('networkidle');
        assert.equal(await page.locator(canvas).count(), 0);
        assert.equal(await page.locator('#destination').inputValue(), 'f-okazaki-castle');
      }, options);
    }
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
