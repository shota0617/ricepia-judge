const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const url = new URL(process.env.ANJO_TEST_URL || 'http://localhost:8000/anjo-go.html');
const ANJO_IDLE = ['いそがんでも ええでね、ゆっくり いこまい'];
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
      assert.equal((await page.goto(url.href)).status(), 200, '安城版のページが開く');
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
        center: [34.9593, 137.0873], city: '安城市', nishio: false,
        spots: ['安城駅（JR）', '三河安城駅', 'デンパーク（安城産業文化公園）', '丈山苑', '本證寺', '安祥城址', '堀内公園', '二子古墳', '安城公園', '安城市歴史博物館', '姫小川古墳', '南安城駅', '安城市役所', '新安城駅', '桜井駅', '南桜井駅', '明治川神社', '桜井神社', '不乗森神社', '北安城駅', '安城市体育館（東祥アリーナ安城）', '西心寺', '碧海古井駅', '堀内公園駅', '蓮泉寺', '円光寺', '菩提寺'],
        npcs: 0, shop: false,
      });
      // セリフは 三河弁（anjo-go/lines.js）。あそびかたを 開いても 共通エンジンの 標準語に 書きかわらない
      assert.equal(await page.locator('#walkStatus').textContent(), '🏁 安城市役所へ のんびり いこまい');
      assert(ANJO_IDLE.includes(await page.locator('#komeTalk').textContent()));
      assert(requests.includes('/nishio-go/min/pixel.js'));
      assert(!requests.some(path => /\/(osm-spots\.json|npcs\.js|campaigns\.json|rewards\.json)$/.test(path)));

      const start = await page.evaluate(() => nishioGo.me);
      await page.keyboard.down('ArrowUp');
      await page.waitForFunction(({ lat, lng }) => nishioGo.me.lat !== lat || nishioGo.me.lng !== lng, start);
      await page.keyboard.up('ArrowUp');
      await page.locator('#howtoOpen').tap();
      assert(await page.locator('#howto').isVisible());
      assert.deepEqual(await page.locator('#howto .howto-list span').allTextContents(), [
        'スマホを かたむけるか、いきたい ほうを タップ しりん', 'キーボードなら 矢印キーで ころがるでね', '黄色い▼と 水色の 道しるべを たどって いこまい', 'きそわんでも ええでね。じぶんの はやさで ころがりん', '写真の しるしに ふれると ご当地カードが もらえるでね。🃏 で 見りん']);
      const sheet = await page.locator('#sheet').boundingBox(), credit = await page.locator('.anjo-credit').boundingBox();
      assert(sheet.y + sheet.height <= credit.y + 1 && credit.y + credit.height <= height + 1, '案内と クレジットが 重ならない・はみ出さない');
      await page.locator('#howtoOk').tap();
      await page.selectOption('#destination', 'f-anjo-denpark');
      assert.equal(await page.evaluate(() => nishioGo.guide.name), 'デンパーク（安城産業文化公園）');
      assert.deepEqual(errors, []);
      await page.close();
      console.log(`${width}×${height} OK`);
    }
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
