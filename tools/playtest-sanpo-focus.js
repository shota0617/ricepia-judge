// 先にリポジトリ直下で python3 -m http.server 18849 --bind 127.0.0.1 を起動。
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const base = 'http://127.0.0.1:18849/';
const cities = ['nishio','okazaki','anjo','hekinan','gamagori','takahama','kota'];
const screens = [[390,844],[320,568],[568,320],[844,390],[820,1180]];
async function check(browser, city) {
  const p = await browser.newPage({isMobile:true, hasTouch:true, viewport:{width:390,height:844}});
  try {
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    await p.route('**/*', r => {
      const url = r.request().url();
      if (url.startsWith(base)) return r.continue();
      const dist = 'https://unpkg.com/leaflet@1.9.4/dist/';
      if (url.startsWith(dist)) return r.fulfill({path:path.join(process.env.LEAFLET_DIR || 'node_modules/leaflet/dist',url.slice(dist.length))});
      return r.abort();
    });
    await p.goto(base + city + '-go.html', { waitUntil:'domcontentloaded' });
    await p.waitForFunction(()=>window.nsgMazePuzzle?.state().target, null, { timeout:12000 });
    assert.equal(await p.locator('#pathCoach').isVisible(), false);
    for (const [width,height] of screens) {
      await p.setViewportSize({width,height});
      await p.waitForTimeout(350);
      const result = await p.evaluate(() => {
        const rect = s => document.querySelector(s).getBoundingClientRect();
        const btn = rect('#pathQuest'), sheet = rect('#sheet');
        // 旗をよけて画面下へ移動した状態を再現。タップを受け取らない複製で計測する。
        const toast = document.createElement('div');
        toast.className = 'toast show wlow';
        toast.textContent = '名所に到着！ つぎの名所へ';
        document.body.appendChild(toast);
        const gap = sheet.top - toast.getBoundingClientRect().bottom;
        toast.remove();
        return { gap, hit: btn.height >= 44 && btn.width >= 44 && btn.right <= innerWidth,
          simple: !rect('#pathQuest span').height && !!rect('#pathQuest small').height };
      });
      assert.ok(result.gap >= 0 && result.hit && result.simple, JSON.stringify({city,width,height,...result}));
      await p.locator('#pathQuest').tap({timeout:2500});
      await p.locator('#pathHelp [value=close]').tap({timeout:2500});
      await p.waitForSelector('#pathHelp',{state:'hidden',timeout:1500});
    }
    // 端末に残っている名所3か所分のカードでアルバムを開き、印から詳細に戻れるか。
    await p.setViewportSize({width:390,height:844});
    await p.waitForFunction(() => window.nishioGotouchiCards?.cityCards?.list()?.length > 0);
    const files = await p.evaluate(city => {
      const places = new Map();
      for (const card of window.nishioGotouchiCards.cityCards.list()) {
        if (card.meisho && card.place && !places.has(card.place)) places.set(card.place, card.file);
        if (places.size === 3) break;
      }
      const got = [...places.values()];
      window.localStorage.setItem((city === 'nishio' ? '' : city + '-go:') + 'nsg_gotouchi', JSON.stringify({got}));
      return got;
    }, city);
    assert.equal(files.length, 3);
    await p.reload({waitUntil:'domcontentloaded'});
    await p.waitForFunction(() => window.nishioGotouchiCards?.state().places >= 3, null, {timeout:10000});
    await p.locator(city === 'nishio' ? '#albumTab' : '#cardsOpen').tap();
    await p.locator('#gcDex .gd-stamp-title.done').waitFor({timeout:3500});
    const stamps = p.locator('#gcDex .gd-ink');
    assert.deepEqual(await stamps.evaluateAll(list => list.map(el => el.dataset.file)), files);
    if (process.env.SHOTS) {
      await p.waitForTimeout(600);
      await p.screenshot({path:path.join(process.env.SHOTS, city + '-complete.png')});
    }
    await stamps.first().tap({timeout:2500});
    await p.waitForFunction(f => window.nishioGotouchiCards.cityCards.view().file === f, files[0], {timeout:3000});
    assert.deepEqual(errors, []);
  } finally { await p.close(); }
}
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM || undefined});
  try {
    for (const city of cities) {
      try { await check(browser,city); console.log(city, screens.length, 'OK'); }
      catch (e) { console.error(city,e.message); process.exitCode=1; }
    }
  } finally { await browser.close(); }
})();
