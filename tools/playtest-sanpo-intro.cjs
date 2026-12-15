// 初回の道案内 → 出発カード → アルバム → 再読み込み後のヒント。ローカル専用。
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const base = new URL(process.argv[2] || 'http://127.0.0.1:18764/');
assert.ok(['localhost', '127.0.0.1'].includes(base.hostname));
const cities = process.argv.slice(3);
if (!cities.length) cities.push('nishio','anjo','okazaki','hekinan','gamagori','takahama','kota');

async function run(browser, city, phone) {
  const ctx = await browser.newContext({
    viewport:phone ? {width:390,height:844} : {width:1280,height:800},
    hasTouch:phone, isMobile:phone, serviceWorkers:'block'
  });
  const p = await ctx.newPage(), errors = [];
  p.setDefaultTimeout(12000);
  p.on('pageerror', e=>errors.push(e.message));
  await p.route('**/*', r=>{
    const u = new URL(r.request().url());
    if (u.origin===base.origin) return r.continue();
    if (u.hostname==='unpkg.com' && u.pathname.includes('/leaflet@1.9.4/dist/')) {
      return r.fulfill({path:(process.env.LEAFLET_DIR||'node_modules/leaflet/dist')+'/'+u.pathname.split('/dist/')[1]});
    }
    return r.abort();
  });
  const ui = phone ? 'touch' : 'pc';
  const shot = label=>process.env.SHOTS && p.screenshot({path:process.env.SHOTS+'/'+city+'-'+ui+'-'+label+'.png'});
  const press = sel=>phone ? p.locator(sel).tap() : p.locator(sel).click();
  const ready = ()=>p.waitForFunction(()=>window.nishioPixel?.tapDemo.on &&
    window.nishioGotouchiCards?.tapBoxes && nishioGotouchiCards.layout().length && window.nsgMazePuzzle?.state().target);
  const pos = ()=>p.evaluate(()=>[nishioPixel.roll.x,nishioPixel.roll.y]);
  const moved = xy=>p.waitForFunction(([x,y])=>Math.hypot(nishioPixel.roll.x-x,nishioPixel.roll.y-y)>.1,xy,{timeout:3000});
  try {
    await p.goto(new URL(city+'-go.html',base).href,{waitUntil:'domcontentloaded'});
    await ready();
    const intro = p.locator('#gcStart');
    await shot('start');
    assert.ok(await intro.isVisible(),'初回の道案内がない');
    const text = await intro.innerText();
    assert.match(text,phone ? /タップ/ : /クリック/);
    assert.match(text,/旗/);
    assert.match(text,/カード/);
    assert.equal(await intro.evaluate(el=>getComputedStyle(el).pointerEvents),'none');
    const start = await pos();
    const tip = await p.locator('#tapDemo').evaluate(el=>[parseFloat(el.style.left),parseFloat(el.style.top)]);
    if (phone) await p.touchscreen.tap(...tip);
    else await p.mouse.click(...tip);
    await moved(start);
    await p.waitForFunction(()=>nishioGotouchiCards.state().got.length);
    const file = await p.evaluate(()=>nishioGotouchiCards.state().got[0]);
    const note = p.locator('#gcEarned');
    await shot('gift');
    assert.match(await note.innerText(),/出発.*1枚目/);
    assert.match(await note.innerText(),/No\.\d+/);
    assert.equal(await note.evaluate(el=>getComputedStyle(el).pointerEvents),'none');
    assert.ok(!await intro.isVisible());
    assert.equal(await p.evaluate(()=>nishioPixel.mapCovered()),false);
    const album = city==='nishio' ? '#albumTab' : '#cardsOpen';
    await press(album);
    await p.waitForFunction(f=>Array.from(document.querySelectorAll('#gcDex [data-file]')).some(el=>el.dataset.file===f),file);
    await p.reload({waitUntil:'domcontentloaded'});
    await ready();
    assert.ok(await p.evaluate(f=>nishioGotouchiCards.state().got.includes(f),file));
    assert.ok(!await intro.isVisible(),'再訪で初回の説明が出た');
    await press('#pathQuest');
    const help = await p.locator('#pathHelp').innerText();
    for (const word of ['矢印キー','出発','近づ','獲得',city==='nishio'?'アルバム':'右上']) assert.ok(help.includes(word),word);
    await shot('help');
    await press('#pathHelp [value=close]');
    await p.waitForFunction(()=>!nishioPixel.mapCovered() && !document.querySelector('#pathHelp').open);
    if (!phone) {
      const before = await pos();
      await p.keyboard.down('ArrowRight');
      try { await moved(before); } finally { await p.keyboard.up('ArrowRight'); }
    }
    assert.deepEqual(errors,[]);
    console.log(city,ui,'OK');
  } finally { await ctx.close(); }
}
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
  try {
    for (const city of cities) for (const phone of [true,false]) {
      try { await run(b,city,phone); }
      catch(e) { console.error(city,phone?'touch':'pc',e); process.exitCode=1; }
    }
  } finally { await b.close(); }
})();
