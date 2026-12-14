const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const url = new URL(process.env.OKAZAKI_TEST_URL || 'http://localhost:8000/okazaki-go.html');
const sizes = [[320, 568], [390, 844], [568, 320], [844, 390], [820, 1180]];

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    for (const [width, height] of sizes) {
      const page = await browser.newPage({ viewport: { width, height }, isMobile: true, hasTouch: true });
      const errors = [];
      const requests = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.route('**/*', route => {
        const request = new URL(route.request().url());
        requests.push(request.pathname);
        return request.origin === url.origin ? route.continue() : route.abort();
      });
      await page.addInitScript(() => window.localStorage.setItem('nsg_world_on', '1'));
      assert.equal((await page.goto(url.href)).status(), 200, '岡崎版のページが開く');
      await page.waitForFunction(() => window.nishioPixel?.roll.drawn && window.nishioPixel.maze.route());

      const initial = await page.evaluate(() => ({
        center: nishioGo.CFG.center,
        city: nishioGo.cityAt(...nishioGo.CFG.center)?.name,
        nishio: nishioGo.inPlay(34.86253, 137.05725),
        spots: nishioGo.spots.map(spot => spot.name),
        npcs: nishioGo.npcs.length,
        shop: NSG_EDITION.shops,
      }));
      assert.deepEqual(initial, {
        center: [34.955194, 137.158388], city: '岡崎市', nishio: false,
        spots: ['岡崎城', '岡崎公園', '八丁味噌の蔵（カクキュー）', '伊賀八幡宮', '大樹寺', '六所神社', '滝山寺', '藤川宿', '東岡崎駅', '龍城神社', '三河武士のやかた家康館', '菅生神社', 'まるや八丁味噌', '龍海院', '桜城橋', '籠田公園', '徳川家康公像', '松應寺'],
        npcs: 0, shop: false,
      });
      assert(requests.includes('/nishio-go/min/pixel.js'));
      assert(!requests.some(path => /\/(osm-spots\.json|npcs\.js|campaigns\.json|rewards\.json)$/.test(path)));

      const start = await page.evaluate(() => nishioGo.me);
      // 出発点の 北は 生け垣（上の 矢印では 動かない）。右へ 転がす
      await page.keyboard.down('ArrowRight');
      await page.waitForFunction(({ lat, lng }) => nishioGo.me.lat !== lat || nishioGo.me.lng !== lng, start);
      await page.keyboard.up('ArrowRight');
      await page.locator('#howtoOpen').tap();
      assert(await page.locator('#howto').isVisible());
      await page.locator('#howtoOk').tap();
      await page.selectOption('#destination', 'f-okazaki-kakukyu');
      assert.equal(await page.evaluate(() => nishioGo.guide.name), '八丁味噌の蔵（カクキュー）');
      assert.deepEqual(errors, []);
      await page.close();
      console.log(`${width}×${height} OK`);
    }
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
