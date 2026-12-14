// ローカル専用。迷路は実際にタップし、補助の境界条件は同じ移動関数で再現する。
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const base = process.argv[2] || 'http://127.0.0.1:18761/';
assert.ok(['localhost','127.0.0.1'].includes(new URL(base).hostname));
const sizes = [[320,568],[390,844],[568,320],[844,390],[820,1180]];
async function check(browser,city) {
  const ctx = await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const p = await ctx.newPage(), errors=[];
  p.on('pageerror', e=>errors.push(e.message));
  p.setDefaultTimeout(8000);
  await p.route('**/*',r=>{
    const u=new URL(r.request().url());
    if(u.origin===new URL(base).origin) return r.continue();
    if(u.hostname==='unpkg.com' && u.pathname.includes('/dist/')) return r.fulfill({
      path:(process.env.LEAFLET_DIR || 'node_modules/leaflet/dist')+'/'+u.pathname.split('/dist/')[1]});
    return r.abort();
  });
  const tap = async s=>{
    if (s==='#lmToggle' && await p.locator(s).isHidden()) {
      await p.waitForFunction(()=>!!window.nishioGotouchiCards?.open);
      await p.evaluate(()=>nishioGotouchiCards.open());
      await p.locator('[data-trip="file"]:visible').first().tap();
      return p.locator('[data-rotate-landmark]:visible').tap();
    }
    return p.locator(s).tap();
  };
  const ready = ()=>p.waitForFunction(()=>window.nishioPixel?.maze.routePath()?.length>1);
  const shot = name=>process.env.SHOTS && p.screenshot({path:process.env.SHOTS+'/'+city+'-'+name+'.png'});
  try {
    await p.goto(base+city+'-go.html',{waitUntil:'domcontentloaded'});
    await ready();
    assert.equal(await p.locator('#lmToggle').count(),1);
    assert.ok(await p.locator('#lmPuzzle').isHidden());
    await tap('#lmToggle');
    const tiles=p.locator('#lmPuzzle .lm-tile');
    await tiles.first().waitFor();
    const count=()=>p.locator('#lmPuzzle .lm-tile:disabled').count();
    assert.equal(await count(),0);
    await p.waitForFunction(()=>pxCanvas.width === Math.round(pxCanvas.clientWidth * Math.min(devicePixelRatio,3)) && pxCanvas.height === Math.round(pxCanvas.clientHeight * Math.min(devicePixelRatio,3)));
    const point=await p.evaluate(()=>{
      const P=nishioPixel,K=P.maze.K,[x,y]=P.maze.routePath()[1];
      const q=P.maze.near((x+.5)*K,(y+.5)*K);
      return P.tileToClient(q.x-.5,q.y-.5);
    });
    assert.equal(await p.evaluate(q=>document.elementFromPoint(q.x,q.y).id,point),'pxCanvas');
    await p.touchscreen.tap(point.x,point.y);
    await p.waitForFunction(()=>nsgAdventure.state().stamp);
    await shot('walk');
    for (const [width,height] of sizes) {
      await p.setViewportSize({width,height});
      await p.waitForTimeout(180);
      const issues=await p.evaluate(()=>{
        const rect=s=>document.querySelector(s).getBoundingClientRect();
        const box=rect('#lmPuzzle'), map=rect('#pxCanvas');
        const bad=[];
        if(box.right>map.left && box.left<map.right && box.top<map.bottom && box.bottom>map.top) bad.push('地図に重なる');
        for (const b of document.querySelectorAll('#lmPuzzle button,header.bar button,header.bar a')) {
          const r=b.getBoundingClientRect();
          if(!r.width) continue;
          if(r.x<0 || r.y<0 || r.right>innerWidth+1 || r.bottom>innerHeight+1 ||
            !b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))) bad.push(b.id||b.className);
        }
        if(box.height < document.querySelector('#lmPuzzle').scrollHeight-1) bad.push('縦にはみ出す');
        return bad;
      });
      await shot(width);
      assert.deepEqual(issues,[],city+' '+width+' '+issues);
    }
    await p.setViewportSize({width:390,height:844});
    await p.reload({waitUntil:'domcontentloaded'}); await ready();
    await tap('#lmToggle'); await tiles.first().waitFor();
    await p.evaluate(()=>nsgAdventure.reset());
    await tiles.first().waitFor();
    const assists=await p.evaluate(()=>{
      const move=x=>nsgAdventure.step(x,0,1,null,()=>{});
      const count=()=>document.querySelectorAll('#lmPuzzle .lm-tile:disabled').length;
      for(const x of [0,1,2,1,2]) move(x);
      const repeated=count();
      move(3);
      const third=count();
      for(let x=4;x<=15;x++) move(x);
      return [repeated,third,count()];
    });
    assert.deepEqual(assists,[0,1,3]);
    for(let i=0;i<3 && await count()<4;i++) await p.locator('#lmPuzzle .lm-tile:enabled').first().tap();
    assert.equal(await count(),4);
    await shot('done');
    await tap('#lmNext');
    await tiles.first().waitFor();
    assert.equal(await count(),0);
    await tap('#lmToggle');
    await p.reload({waitUntil:'domcontentloaded'}); await ready();
    assert.match(await p.locator('#lmToggle').innerText(),/1\s*\/\s*6/);
    // 2〜6問目は全て手で回す操作だけで解ける。再挑戦しても完成数は増えない。
    await tap('#lmToggle');
    const names=new Set();
    for(let i=0;i<6;i++) {
      await tiles.first().waitFor();
      const name=await p.locator('.lm-heading b').innerText();
      names.add(name);
      await p.evaluate(()=>{
        for(const b of document.querySelectorAll('#lmPuzzle .lm-tile')) {
          for(let j=0;j<3 && !b.disabled;j++) b.click();
        }
      });
      assert.equal(await count(),4);
      assert.equal(await p.locator('#lmToggle small').innerText(),Math.min(i+2,6)+' / 6');
      if(i<5) await tap('#lmNext');
    }
    assert.equal(names.size,6);
    assert.equal(await p.evaluate(()=>nsgCardPuzzle.count(nsgAdventure.state().city)),0);
    await shot('all');
    // 保存ができない端末、壊れた記録、画像の取得失敗からの回復。
    if (city==='anjo' || city==='okazaki') {
      if(city==='anjo') {
        await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('no storage');}}));
      } else {
        await p.evaluate(()=>localStorage.setItem('nsg_landmark_v1:okazaki','{'));
      }
      const image='**/'+city+'-go/photodots*/'+(city==='anjo'?'Den_park3_dot.png':'Keep_tower_of_Okazaki_Castle_dot.webp');
      let fail=true;
      await p.route(image,route=>{
        if(!fail) return route.continue();
        fail=false;
        return route.abort();
      });
      await p.reload({waitUntil:'domcontentloaded'}); await ready();
      await tap('#lmToggle');
      await p.getByRole('button',{name:'再読込'}).tap();
      await tiles.first().waitFor();
      assert.equal(await count(),0);
      for(let t=0;t<4;t++) {
        for(let j=0;j<3 && await tiles.nth(t).isEnabled();j++) await tiles.nth(t).press('Enter');
      }
      assert.equal(await count(),4);
      assert.equal(await p.locator('#lmToggle small').innerText(),'1 / 6');
      if(city==='anjo') assert.match(await p.locator('.lm-status').innerText(),/保存不可/);
    }
    assert.deepEqual(errors,[]);
    console.log('OK',city);
  } finally { await ctx.close(); }
}
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
  try {
    for(const city of process.argv.slice(3).length?process.argv.slice(3):['nishio','okazaki','anjo','hekinan']) {
      try {await check(b,city);} catch(e) {console.error(city,e.stack.slice(0,520));process.exitCode=1;}
    }
  } finally {await b.close();}
})();
