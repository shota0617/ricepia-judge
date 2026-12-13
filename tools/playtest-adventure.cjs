const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const url = process.argv[2] || 'http://127.0.0.1:18746/';
assert.ok(['localhost', '127.0.0.1'].includes(new URL(url).hostname));
const ready = p => p.waitForFunction(() => window.nishioGotouchiCards?.layout().length && window.nishioPixel?.maze.routePath()?.length > 1);
async function check(browser, city, width, height, reducedMotion) {
  const ctx = await browser.newContext({ viewport: { width, height }, isMobile: true, hasTouch: true, reducedMotion });
  const errors = [];
  ctx.on('page', p => p.on('pageerror', e => errors.push(e.message)));
  await ctx.route('**/*', r => {
    const u = new URL(r.request().url());
    if (u.origin === new URL(url).origin) return r.continue();
    if (u.hostname === 'unpkg.com' && u.pathname.includes('/dist/')) {
      return r.fulfill({ path: (process.env.LEAFLET_DIR || 'node_modules/leaflet/dist') + '/' + u.pathname.split('/dist/')[1] });
    }
    return r.abort();
  });
  try {
    const p = await ctx.newPage();
    p.setDefaultTimeout(12000);
    await p.goto(url + city + '-go.html', { waitUntil: 'domcontentloaded' });
    await ready(p);
    const shot = async name => {
      if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/' + city + width + '-' + name + '.png' });
    };
    await shot('map');
    const state = () => p.evaluate(() => nsgAdventure.state());
    await p.waitForFunction(() => window.nsgAdventure?.state().target);
    const start = await state();
    assert.equal(start.city, city);
    assert.equal(start.coins,0);
    assert.ok(start.line.length > 0);
    const point = await p.evaluate(() => {
      const P = nishioPixel, K = P.maze.K, [x,y] = P.maze.routePath()[1];
      const q = P.maze.near((x+.5)*K, (y+.5)*K);
      return P.tileToClient(q.x-.5, q.y-.5);
    });
    await p.touchscreen.tap(point.x, point.y);
    await p.waitForFunction(() => nsgAdventure.state().coins > 0, undefined, {timeout:4000});
    const touch = (await state()).coins;
    await p.waitForTimeout(900);
    // 以降は実際の道のマスにテスト用の移動で置き、各市で同じ条件を作る。
    for (let i=0; i<20; i++) {
      await p.waitForFunction(() => {
        const s = nsgAdventure.state();
        return (s.chest && s.menu === 3) || nishioPixel.maze.routePath()?.length > 1;
      });
      if ((await state()).menu === 3) break;
      await p.evaluate(() => {
        const P = nishioPixel, K = P.maze.K;
        const next = P.maze.routePath()?.[1];
        if (next) P.rollPut((next[0]+.5)*K, (next[1]+.5)*K);
      });
      await p.waitForTimeout(200);
    }
    const after = await state();
    assert.ok(after.chest && after.stamp && after.menu === 3);
    console.log('移動', city,width,'タッチ後',touch, '旅コイン',after.coins);
    await p.evaluate(() => {
      const g = nishioGotouchiCards;
      for (const row of g.layout().slice(0,12)) g.take(row.file);
      g.open();
    });
    const tap = sel => p.locator(sel).tap();
    const button = tab => tap('[data-trip="'+tab+'"]:visible');
    await shot('album');
    assert.ok(await p.locator('#gcDex footer').evaluate(f => f.scrollWidth<=f.clientWidth+1), 'アルバムの操作列');
    assert.equal(await p.locator('[data-trip="pass"]:visible').count(), 1);
    await button('file');
    await shot('file');
    await p.locator('[data-pocket]').first().dispatchEvent('pointermove',{isPrimary:true,clientX:100,clientY:340});
    assert.equal(await p.evaluate(() => !!document.querySelector('#gcDex').style.getPropertyValue('--trip-shine')), reducedMotion !== 'reduce');
    for (const selector of ['.trip-panel','.trip-sheet','.trip-bar']) {
      assert.ok(await p.locator(selector).evaluate(el=>el.scrollWidth<=el.clientWidth+1), selector);
    }
    await tap('[data-page="1"]');
    assert.match(await p.locator('.trip-nav').innerText(), /2 \/ /);
    await tap('[data-page="-1"]');
    if (city === 'nishio') {
      const cdp = await ctx.newCDPSession(p);
      const box = await p.locator('.trip-sheet').boundingBox();
      const touchAt = (type,dx) => cdp.send('Input.dispatchTouchEvent', {
        type, touchPoints: dx ? [{x: box.x+box.width*dx,y:box.y+50}] : []
      });
      await touchAt('touchStart',.86);
      await touchAt('touchMove',.56);
      await touchAt('touchMove',.24);
      await touchAt('touchEnd');
      await p.waitForFunction(() => document.querySelector('.trip-nav b')?.textContent.startsWith('2 /'));
      await tap('[data-page="-1"]');
    }
    const rare = p.locator('[data-pocket]:has(.tr-1,.tr-2,.tr-3)').first();
    const hologram = await rare.count();
    await (hologram ? rare : p.locator('[data-pocket]').first()).tap();
    await p.waitForTimeout(350);
    await shot('detail');
    if (hologram) {
      const shine = await p.locator('.gd-face .gc-card').evaluate(card => {
        const css = getComputedStyle(card,'::after');
        return css.display !== 'none' && css.backgroundImage.includes('linear-gradient') && css.pointerEvents==='none';
      });
      assert.ok(shine,'ホログラム');
    }
    assert.ok(await p.locator('.gd-detail .trip-rank').isVisible());
    await tap('.gd-face');
    await tap('.gd-back');
    assert.ok(await p.locator('.trip-sheet').isVisible());
    await button('pass');
    await shot('pass');
    assert.ok(await p.evaluate(() => {
      const t=document.querySelector('.toast.show');
      return !t || t.getBoundingClientRect().bottom<=document.querySelector('.trip-bar').getBoundingClientRect().top;
    }), 'お知らせとボタン');
    assert.equal(await p.locator('.trip-seals .earned').count(),1);
    assert.equal(await p.locator('.trip-book li.earned').count(),2);
    await tap('[data-buddy="kani"]');
    assert.equal((await state()).buddy,'kani');
    await button('train');
    await shot('train');
    assert.equal(await p.locator('.trip-ticket').count(),6);
    assert.ok(await p.evaluate(() => {
      const box=document.querySelector('.trip-panel');
      return box.scrollWidth<=box.clientWidth+1;
    }));
    const dest = city === 'nishio' ? 'okazaki' : 'nishio';
    await tap('a[href="./'+dest+'-go.html"]');
    await ready(p);
    assert.equal((await state()).city,dest);
    await p.evaluate(() => nishioGotouchiCards.open());
    await button('pass');
    assert.ok(await p.locator('.seal-'+city+'.earned').isVisible());
    await p.goto(url+city+'-go.html',{waitUntil:'domcontentloaded'});
    await ready(p);
    assert.ok((await state()).chest);
    assert.equal((await state()).buddy,'kani');
    await p.evaluate(() => nishioPixel.setWorld(true));
    await p.waitForTimeout(1000);
    await shot('world');
    assert.deepEqual(errors, []);
    console.log('OK', city, width);
  } catch (e) {
    console.error('NG', city, width, e.stack.slice(0, 450), errors.slice(0,3));
    process.exitCode = 1;
  } finally { await ctx.close(); }
}
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
  try {
    for (const args of [['nishio',390,844],['okazaki',320,568],['anjo',844,390],['hekinan',568,320,'reduce'],['anjo',820,1180]]) await check(browser, ...args);
  } finally { await browser.close(); }
})();
