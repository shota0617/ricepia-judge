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
    // 再開時の手本は旗へ向かう。手前にピースがあっても、指先のマスまで進む。
    if(city==='anjo'){
      await p.waitForFunction(()=>nishioPixel.tapDemo.on && nsgMazePuzzle.free());
      const {tip,cell}=await p.evaluate(()=>{
        const m=nishioPixel.maze,el=document.querySelector('#tapDemo');
        const tip=[parseFloat(el.style.left),parseFloat(el.style.top)];
        const route=m.routePath();
        const cell=route.find(([x,y])=>{
          const q=nishioPixel.tileToClient(x*m.K+1,y*m.K+1);
          const edge=nishioPixel.tileToClient((x+1)*m.K+1,y*m.K+1).x-q.x;
          return Math.max(Math.abs(q.x-tip[0]),Math.abs(q.y-tip[1]))<edge/2;
        });
        return {tip,cell};
      });
      assert.ok(cell);
      await p.touchscreen.tap(...tip);
      await p.waitForFunction(()=>nishioPixel.tapGoal);
      assert.deepEqual(await p.evaluate(()=>nishioPixel.tapGoal.map(t=>Math.floor(t/nishioPixel.maze.K))),cell,'手本のマスまで歩く');
      await p.reload({waitUntil:'domcontentloaded'});
      await p.waitForFunction(()=>window.nsgMazePuzzle?.souvenir().side && nsgMazePuzzle.places.length);
    }
    if(city==='takahama'){
      // 立ち止まったまま名所データが届き、★を通る道に変わった場合。
      assert.equal(await p.evaluate(()=>{
        const g=nsgMazePuzzle, m=nishioPixel.maze, [x,y]=m.routePath()[0], old=g.souvenir().side;
        const map={valid:(a,b)=>m.type(a,b)===1,open:m.open,unlock:()=>false};
        const mid=[[x+1,y],[x-1,y],[x,y+1],[x,y-1]].find(([a,b])=>
          m.open(x,y,a-x,b-y) && Math.abs(a-old[0])+Math.abs(b-old[1])===1 && m.open(a,b,old[0]-a,old[1]-b));
        if(!mid) throw Error('★までの道が変わりました');
        g.tick(x,y,[[x,y],mid,old],map,performance.now());
        return String(g.souvenir().side)===String(old);
      }),false,'道が遅れて決まっても★をよける');
      await p.reload({waitUntil:'domcontentloaded'});
      await p.waitForFunction(()=>window.nsgMazePuzzle?.souvenir().side && nsgMazePuzzle.places.length);
    }
    if(city==='nishio'){
      const fourColors=on=>p.evaluate(on=>{
        const toggle=document.querySelector('#gbToggle');
        toggle.checked=on;
        toggle.dispatchEvent(new Event('change'));
      },on);
      await fourColors(true);
      await p.waitForFunction(()=>!nsgMazePuzzle.places.length,null,{timeout:2000});
      await p.locator('#pathQuest').tap();
      assert.equal(await p.locator('.street-places a').count(),0);
      await p.locator('#pathHelp [value="close"]').tap();
      await fourColors(false);
      await p.waitForFunction(()=>nsgMazePuzzle.places.length);
    }
    if(city==='gamagori'){
      // 同じオリジンの別タブで、いま表示中の★の獲得・消去を再現。
      const other=await ctx.newPage(), key='nsg_detours_v1:'+city;
      await other.route(base+'sync-test',r=>r.fulfill({contentType:'text/html',body:'<!doctype html>'}));
      await other.goto(base+'sync-test');
      const cell=await p.evaluate(()=>String(nsgMazePuzzle.souvenir().side));
      await other.evaluate(([k,c])=>localStorage.setItem(k,JSON.stringify([c])),[key,cell]);
      await p.bringToFront();
      await p.waitForFunction(()=>nsgMazePuzzle.souvenir().count===1);
      assert.notEqual(await p.evaluate(()=>String(nsgMazePuzzle.souvenir().side)),cell,'別タブで取った★を消す');
      await other.evaluate(k=>localStorage.removeItem(k),key);
      await other.close();
      await p.waitForFunction(()=>!nsgMazePuzzle.souvenir().count && nsgMazePuzzle.souvenir().side);
    }
    const detail=()=>p.evaluate(()=>{
      const puzzle=window.nsgMazePuzzle, s=puzzle.souvenir(),m=nishioPixel.maze;
      if(!s.side)return {count:s.count};
      const [x,y]=s.side, q=m.near((x+.5)*m.K,(y+.5)*m.K);
      return {...nishioPixel.tileToClient(q.x-.5,q.y-.5),count:s.count,side:s.side,here:puzzle.state().path[0],names:puzzle.places.map(p=>p.name)};
    });
    assert.equal(await p.evaluate(()=>nishioPixel.maze.routePath().some(
      cell=>String(cell)===String(nsgMazePuzzle.souvenir().side))),false,'旗の道に★を置かない');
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
    // 旗へのヒントを選んだままでも次の★が出る。
    await p.locator(city==='hekinan'?'#pathHelp [value="maze"]':'#pathHelp [value="close"]').tap();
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
      if(city==='hekinan' && i===0) await p.waitForFunction(()=>nsgMazePuzzle.souvenir().side,null,{timeout:4000});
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
