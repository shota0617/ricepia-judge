// ローカルの7市町で、カード取得からパズル、保存、乗車まで。地図の外部部品は手元のものだけ。
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const url = process.argv[2] || 'http://127.0.0.1:18746/';
assert.ok(['localhost','127.0.0.1'].includes(new URL(url).hostname));
const towns = [
  ['gamagori',390,844,3], ['takahama',320,568,8], ['kota',568,320,10],
  ['nishio',390,844], ['okazaki',844,390], ['anjo',820,1180], ['hekinan',390,844]
];
const ready = p=>p.waitForFunction(()=>window.nishioGotouchiCards?.layout().length && window.nishioPixel?.maze.routePath()?.length>1);
async function solve(p,n) {
  const tiles = p.locator('.puz-board button');
  await tiles.nth(n*n-1).waitFor();
  const order = () => tiles.evaluateAll(nodes=>nodes.map(b=>Number(b.dataset.piece)));
  const pieces = await order();
  assert.ok(pieces.every((v,i)=>v!==i));
  await tiles.first().tap();
  await tiles.first().tap();
  assert.deepEqual(await order(),pieces);
  for (let i=0; i<pieces.length; i++) {
    if (pieces[i] === i) continue;
    const j = pieces.indexOf(i);
    await tiles.nth(j).tap();
    await tiles.nth(i).tap();
    [pieces[i],pieces[j]] = [pieces[j],pieces[i]];
  }
  assert.deepEqual(await order(),pieces);
  assert.ok(await p.locator('.puz-board.finished').isVisible());
  assert.match(await p.locator('.puz-seal').innerText(),/1枚完成/);
}
async function run(browser,[city,width,height,count],dest) {
  const ctx = await browser.newContext({ viewport:{width,height},isMobile:true,hasTouch:true,
    reducedMotion:height===320?'reduce':'no-preference' });
  try {
    const p = await ctx.newPage(), errors = [];
    p.setDefaultTimeout(9000);
    p.on('pageerror',e=>errors.push(e.message));
    p.on('response',r=>{if (r.status()>=400) errors.push(r.url());});
    await p.route('**/*',r=>{
      const u = new URL(r.request().url());
      if(u.origin === new URL(url).origin) return r.continue();
      if(u.hostname==='unpkg.com' && u.pathname.includes('/dist/')) return r.fulfill({
        path:(process.env.LEAFLET_DIR||'node_modules/leaflet/dist')+'/'+u.pathname.split('/dist/')[1]});
      return r.abort();
    });
    const tap = sel=>p.locator(sel+':visible').first().tap();
    const shot = name=>process.env.SHOTS && p.screenshot({path:process.env.SHOTS+'/'+city+'-'+name+'.png'});
    await p.goto(url+city+'-go.html',{waitUntil:'domcontentloaded'});
    await ready(p);
    const route = await p.evaluate(()=>nishioPixel.maze.routePath().length);
    if (count) {
      assert.equal(await p.evaluate(()=>nishioGotouchiCards.layout().length),count);
      assert.match(await p.evaluate(()=>nishioGo.guide.name),/駅$/);
      await shot('map');
      const point = await p.evaluate(()=>{
        const P=nishioPixel,K=P.maze.K,[x,y]=P.maze.routePath()[1];
        const q=P.maze.near((x+.5)*K,(y+.5)*K);
        return P.tileToClient(q.x-.5,q.y-.5);
      });
      await p.touchscreen.tap(point.x,point.y);
      await p.waitForFunction(()=>nsgAdventure.state().stamp);
    }
    // 同じ操作で検証するため、既存の取得用APIで1枚を確実に持たせる。
    await p.evaluate(()=>{
      const g = nishioGotouchiCards;
      g.take(g.layout()[0].file);
      g.open();
    });
    await tap('[data-trip="file"]');
    await tap('[data-pocket="0"]');
    await p.waitForTimeout(350); // 表をめくるアニメーションの終了後に撮る
    await shot('detail');
    await tap('.gd-actions [data-puzzle]');
    await solve(p,2);
    await tap('[data-size="3"]');
    await shot('puzzle');
    const rect = await p.locator('.puz-board').boundingBox();
    assert.ok(rect.y >= 0 && rect.y + rect.height <= height, '盤が画面内にある');
    assert.ok(await p.locator('.trip-panel').evaluate(e=>e.scrollWidth<=e.clientWidth+1));
    await tap('[data-hint]');
    await solve(p,3);
    await shot('done');
    await tap('[data-puzzle-back]');
    await tap('.gd-back');
    assert.equal(await p.locator('.puz-done').count(),1);
    await tap('.trip-play');
    await tap('[data-puzzle-back]');
    await tap('[data-trip="pass"]');
    await shot('passport');
    assert.equal(await p.locator('.trip-seals b').count(),7);
    assert.equal(await p.locator('.trip-book li').count(),14);
    await p.reload({waitUntil:'domcontentloaded'});
    await ready(p);
    assert.equal(await p.evaluate(()=>nsgCardPuzzle.count(nsgAdventure.state().city)),1);
    await p.evaluate(()=>nishioGotouchiCards.open());
    await tap('[data-trip="train"]');
    assert.equal(await p.locator('.trip-ticket').count(),6);
    await tap('.trip-ticket.seal-'+dest);
    await ready(p);
    assert.equal(await p.evaluate(()=>nsgAdventure.state().city),dest);
    assert.equal(await p.evaluate(()=>nsgCardPuzzle.count(nsgAdventure.state().city)),0);
    assert.deepEqual(errors,[]);
    console.log('OK',city,width,height,route,'→',dest);
  } catch(e) {
    console.error('NG',city,e.stack.slice(0,640));
    process.exitCode = 1;
  } finally { await ctx.close(); }
}
(async()=>{
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
  try {
    for (const [i,params] of towns.entries()) {
      if (!process.env.CITY || process.env.CITY===params[0]) await run(browser,params,towns[(i+1)%towns.length][0]);
    }
  } finally { await browser.close(); }
})();
