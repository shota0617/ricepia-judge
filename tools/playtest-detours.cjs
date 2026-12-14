// 形合わせの寄り道と復帰。移動・獲得は画面のタッチだけで行う。
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=process.argv[2] || 'http://127.0.0.1:18764/';
assert.ok(['localhost','127.0.0.1'].includes(new URL(base).hostname));

async function run(browser,city) {
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,
    reducedMotion:city==='hekinan'?'reduce':'no-preference'});
  const p=await ctx.newPage(),errors=[];
  p.setDefaultTimeout(12000);
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',r=>{
    const u=new URL(r.request().url());
    if(u.origin===new URL(base).origin) return r.continue();
    if(u.hostname==='unpkg.com' && u.pathname.includes('/dist/')) return r.fulfill({
      path:(process.env.LEAFLET_DIR||'node_modules/leaflet/dist')+'/'+u.pathname.split('/dist/')[1]});
    return r.abort();
  });
  const shot=label=>process.env.SHOTS && p.screenshot({path:process.env.SHOTS+'/'+city+'-'+label+'.png'});
  try{
    // 初めの宝箱を取った記録から再開。そのあとはゲーム画面へのタップと保存だけ。
    await p.addInitScript(id=>{
      localStorage.setItem((id==='nishio'?'':id+'-go:')+'nsg_path_puzzle_v1:'+id,JSON.stringify({treasures:1}));
      Object.defineProperty(DeviceOrientationEvent,'requestPermission',{value:async()=>'denied'});
    },city);
    await p.goto(base+city+'-go.html',{waitUntil:'domcontentloaded'});
    await p.waitForFunction(()=>window.nsgMazePuzzle?.souvenir?.().side && window.nishioGotouchiCards?.cityCards?.list().length && nsgMazePuzzle.places?.length);
    await p.waitForTimeout(1000);
    const detail=()=>p.evaluate(()=>{
      const puzzle=window.nsgMazePuzzle, s=puzzle.souvenir(),m=nishioPixel.maze;
      if(!s.side)return {count:s.count};
      const [x,y]=s.side, q=m.near((x+.5)*m.K,(y+.5)*m.K);
      return {...nishioPixel.tileToClient(q.x-.5,q.y-.5),count:s.count,side:s.side,here:puzzle.state().path[0],names:puzzle.places.map(p=>p.name)};
    });
    await p.locator('#pathQuest').tap();
    await p.locator('.street-places summary').tap();
    const links=await p.locator('.street-places a').evaluateAll(as=>as.map(a=>[a.textContent,a.href]));
    assert.ok(links.length);
    for(const [name,href] of links){
      const url=new URL(href);
      assert.equal(url.origin,'https://www.google.com');
      assert.equal(url.pathname,'/maps/search/');
      const [lat,lng]=url.searchParams.get('query').split(',').map(Number);
      assert.ok(name && lat>34 && lat<36 && lng>136 && lng<138);
    }
    // 名所のピンを通路やゲーム用の旗の位置へ丸めない。
    const goal=await p.evaluate(()=>{
      const g=window.nishioGo.guide;
      return g && {name:g.name,lat:g.lat,lng:g.lng};
    });
    assert.ok(goal?.name,'行き先がある');
    const pin=links.find(([name])=>name===goal.name+' ↗');
    assert.ok(pin,'行き先を地図の場所一覧に表示 '+goal.name);
    const [lat,lng]=new URL(pin[1]).searchParams.get('query').split(',').map(Number);
    assert.ok(Math.abs(lat-goal.lat)<1e-6 && Math.abs(lng-goal.lng)<1e-6);
    await shot('places');
    await p.locator('#pathHelp [value="close"]').tap();
    for(let i=0;i<3;i++){
      // 一本道では旗の方へ戻って分岐を探す。
      for(let step=0;step<6;step++){
        await p.waitForFunction(()=>!nishioPixel.tapGoal);
        await p.waitForFunction(()=>nsgMazePuzzle.souvenir().side,null,{timeout:3000}).catch(()=>{});
        const next=await p.evaluate(()=>{
          if(nsgMazePuzzle.souvenir().side) return null;
          const m=nishioPixel.maze,[x,y]=m.routePath()[1],q=m.near((x+.5)*m.K,(y+.5)*m.K);
          return nishioPixel.tileToClient(q.x-.5,q.y-.5);
        });
        if(!next) break;
        await p.touchscreen.tap(next.x,next.y);
        await p.waitForTimeout(500);
      }
      await p.waitForFunction(()=>nsgMazePuzzle.souvenir().side && !nishioPixel.tapGoal);
      await p.waitForTimeout(450);
      const s=await detail();
      console.log(city,i,JSON.stringify(s));
      await shot('side'+i);
      assert.ok(s.x>0 && s.x<390 && s.y>58 && s.y<720,'★ が画面外');
      await p.touchscreen.tap(s.x,s.y);
      await p.waitForFunction(n=>nsgMazePuzzle.souvenir().count===n,i+1,{timeout:6500});
      await p.waitForTimeout(200);
      assert.ok(await p.locator('#pathCoach[data-kind=rare]').isVisible());
      await shot('prize'+i);
    }
    await p.reload({waitUntil:'domcontentloaded'});
    await p.waitForFunction(()=>window.nsgMazePuzzle?.souvenir().count===3 && window.nishioGotouchiCards?.cityCards?.list().length);
    await p.locator(city==='nishio'?'#albumTab':'#cardsOpen').tap();
    await p.locator('.gd-rare summary').tap();
    assert.equal(await p.locator('.gd-trio button').count(),3);
    await p.waitForTimeout(350);
    await shot('album');
    await p.locator('[data-rare="1"]').tap();
    await p.waitForFunction(()=>document.querySelector('.gd-keepsake img')?.naturalWidth>0);
    assert.ok(await p.locator('.gd-keepsake .gd-credit').count());
    await shot('card');
    assert.deepEqual(errors,[]);
    console.log('OK',city);
  }catch(e){
    await shot('error');
    console.error('FAIL',city,e.stack,errors.slice(0,2));
    process.exitCode=1;
  }finally{await ctx.close()}
}
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM || undefined});
  try{
    const ids=process.argv.slice(3);
    for(const id of ids.length?ids:['nishio','okazaki','anjo','hekinan','gamagori','takahama','kota']) await run(b,id);
  }finally{await b.close()}
})();
