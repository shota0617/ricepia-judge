const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const url = new URL(process.env.HEKINAN_TEST_URL || 'http://localhost:8000/hekinan-go.html');
const HEKINAN_IDLE = ['いそがんでも ええでね、ゆっくり いこまい'];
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
      assert.equal((await page.goto(url.href)).status(), 200, '碧南版のページが開く');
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
        center: [34.8733, 136.9844], city: '碧南市', nishio: false,
        spots: ['碧南駅', '碧南海浜水族館・碧南市青少年海の科学館', '碧南市臨海公園', '碧南市明石公園', '称名寺', '海徳寺', '九重味淋', '碧南市藤井達吉現代美術館', '大浜熊野大神社', '碧南市農業活性化センター あおいパーク', '西方寺（清澤満之記念館）', '哲学たいけん村 無我苑', '応仁寺', '碧南中央駅', '碧南市役所', '旧大浜警察署', '碧南市民図書館', '妙福寺（志貴毘沙門天）', '林泉寺', '宝珠寺', '清浄院', '中山神明社', '北新川駅', '光輪寺'],
        npcs: 0, shop: false,
      });
      // セリフは 三河弁（hekinan-go/lines.js）。あそびかたを 開いても 共通エンジンの 標準語に 書きかわらない
      assert.equal(await page.locator('#walkStatus').textContent(), '🏁 碧南市藤井達吉現代美術館へ のんびり いこまい');
      assert(HEKINAN_IDLE.includes(await page.locator('#komeTalk').textContent()));
      assert(requests.includes('/nishio-go/min/pixel.js'));
      assert(!requests.some(path => /\/(osm-spots\.json|npcs\.js|campaigns\.json|rewards\.json)$/.test(path)));

      const start = await page.evaluate(() => nishioGo.me);
      await page.keyboard.down('ArrowUp');
      await page.waitForFunction(({ lat, lng }) => nishioGo.me.lat !== lat || nishioGo.me.lng !== lng, start);
      await page.keyboard.up('ArrowUp');
      await page.locator('#howtoOpen').tap();
      assert(await page.locator('#howto').isVisible());
      assert.deepEqual(await page.locator('#howto .howto-list span').allTextContents(), [
        'スマホを かたむけるか、いきたい ほうを タップ しりん', 'キーボードなら 矢印キーで ころがるでね', '黄色い▼と 水色の 道しるべを たどって いこまい', '写真の しるしに ふれると ご当地カードが もらえるでね。🃏 で 見りん']);
      const sheet = await page.locator('#sheet').boundingBox(), credit = await page.locator('.hekinan-credit').boundingBox();
      assert(sheet.y + sheet.height <= credit.y + 1 && credit.y + credit.height <= height + 1, '案内と クレジットが 重ならない・はみ出さない');
      await page.locator('#howtoOk').tap();
      await page.selectOption('#destination', 'f-hekinan-kokonoe-mirin');
      assert.equal(await page.evaluate(() => nishioGo.guide.name), '九重味淋');
      assert.deepEqual(errors, []);
      await page.close();
      console.log(`${width}×${height} OK`);
    }
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
