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
    await p.waitForSelector('#pathCoach:not([hidden])', { timeout:12000 });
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
