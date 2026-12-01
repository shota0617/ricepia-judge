// python3 -m http.server 8000 で配信し、node tools/playtest-hekinan-photodots.js で確認する。
'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const url = process.argv[2] || 'http://localhost:8000/hekinan-go.html';
const canvas = '#hekinanPhotoDots';
const landmarks = [
  ['station', '碧南駅（碧南市）'], ['aquarium', '碧南海浜水族館・碧南市青少年海の科学館'], ['rinkai-park', '碧南市臨海公園'],
  ['akashi-park', '碧南市明石公園'], ['shomyoji', '称名寺'], ['kaitokuji', '海徳寺'],
  ['kokonoe-mirin', '九重味淋'], ['fujii-museum', '碧南市藤井達吉現代美術館'], ['kumano', '大浜熊野大神社'],
  ['aoi-park', '碧南市農業活性化センター あおいパーク'], ['saihoji', '西方寺'],
];
const outOfTown = { file: 'outside.png', name: '市外テスト名所' };

async function check(browser, label, photoResponse, verify, { viewport = { width: 390, height: 844 }, setup } = {}) {
  const page = await browser.newPage({ viewport, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('https://**/*', route => route.abort());
  await page.route('**/hekinan-go/photodots.json', route => route.fulfill(photoResponse));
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

async function checkGallery(browser) {
  const page = await browser.newPage();
  const gallery = new URL('hekinan-go/photodots.html', url).href;
  const photo = {
    file: 'mirin.png', name: '九重味淋', subject: '蔵', category: '名所', caption: '九重味淋の蔵',
    license: 'CC BY 4.0', artist: '撮影者 <A>', source: 'https://example.org/mirin',
  };
  try {
    let response = { json: [photo] };
    await page.route('**/hekinan-go/photodots.json', route => route.fulfill(response));
    await page.goto(gallery);
    await page.waitForSelector('figure');
    const card = page.locator('figure');
    assert.equal(await card.locator('img').getAttribute('src'), 'photodots/mirin.png');
    assert.equal(await card.locator('img').getAttribute('alt'), photo.subject);
    for (const text of [photo.name, photo.category, photo.caption, photo.license, photo.artist]) {
      assert.ok((await card.textContent()).includes(text));
    }
    assert.equal(await card.locator('a').getAttribute('href'), photo.source);
    assert.equal(await page.locator('#count').textContent(), '（1枚）');

    response = { json: [] };
    await page.reload();
    await page.getByText('写真ドットは準備中です。').waitFor();
    assert.equal(await page.locator('figure').count(), 0);
    assert.equal(await page.locator('#count').textContent(), '（0枚）');

    response = { status: 404 };
    await page.reload();
    await page.getByText('写真の一覧を読み込めませんでした。').waitFor();
    console.log('OK 一覧のカードと出典・準備中・読み込み失敗');
  } finally {
    await page.close();
  }
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    await checkGallery(browser);
    for (const [id, name] of landmarks) {
      const requested = [];
      const photo = { file: id + '.png', name };
      await check(browser, name + 'の位置に描画', { json: [photo] }, async page => {
        // 碧南駅は開始位置の近くから、ほかの名所は各地点へ移って画像の画素を確認する。
        if (id !== 'station') await page.evaluate(id => {
          const spot = nishioGo.spots.find(item => item.id === 'f-hekinan-' + id);
          const tile = nishioPixel.toTile(spot.lat, spot.lng);
          nishioPixel.rollPut(tile.x, tile.y);
        }, id);
        await page.waitForFunction(id => {
          const overlay = document.querySelector('#hekinanPhotoDots');
          if (!overlay) return false;
          const base = document.querySelector('#pxCanvas');
          const spot = nishioGo.spots.find(item => item.id === 'f-hekinan-' + id);
          const tile = nishioPixel.toTile(spot.lat, spot.lng);
          const point = nishioPixel.tileToClient(tile.x - 0.5, tile.y - 0.5);
          const rect = base.getBoundingClientRect();
          const x = (point.x - rect.left) * base.width / rect.width;
          const y = (point.y - rect.top) * base.height / rect.height;
          const pixel = overlay.getContext('2d').getImageData(Math.floor(x), Math.floor(y - 2), 1, 1).data;
          return pixel[0] === 255 && pixel[1] === 0 && pixel[2] === 204 && pixel[3] === 255;
        }, id, { timeout: 5000 });
        assert.deepEqual(requested, [photo.file]);
        assert.equal(await page.locator(canvas).evaluate(el => getComputedStyle(el).pointerEvents), 'none');
      }, { setup: page => page.route('**/hekinan-go/photodots/*', route => {
        requested.push(new URL(route.request().url()).pathname.split('/').pop());
        return route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><path fill="#ff00cc" d="M0 0h8v8H0z"/></svg>' });
      }) });
    }
    const outsideSpot = page => page.route('**/hekinan-go/spots.json', async route => {
      const response = await route.fetch();
      const data = await response.json();
      data.spots.push({ id: 'outside', name: outOfTown.name, lat: 34.8, lng: 137.1 });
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
        assert.equal(await page.locator('#destination').inputValue(), 'f-hekinan-station');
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
