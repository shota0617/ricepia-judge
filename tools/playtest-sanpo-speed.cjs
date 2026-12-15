// 7市町の同じ操作を検査する。画面操作は実際のタッチ、外部の地図部品はローカルのみ。
// python3 -m http.server 18764 --bind 127.0.0.1 → node tools/playtest-sanpo-speed.cjs
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base='http://127.0.0.1:18764/';
const cities=['nishio','okazaki','anjo','hekinan','gamagori','takahama','kota'];
async function run(browser,city){
  const ctx=await browser.newContext({isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
  const p=await ctx.newPage(), errors=[], ms={city};
  p.setDefaultTimeout(8000);
  p.on('pageerror',e=>errors.push(e.message));
  try{
    await p.route('**/*',r=>{
      const u=new URL(r.request().url());
      if(u.origin===new URL(base).origin)return r.continue();
      if(u.hostname==='unpkg.com' && u.pathname.includes('/dist/'))return r.fulfill({
        path:(process.env.LEAFLET_DIR||'node_modules/leaflet/dist')+'/'+u.pathname.split('/dist/')[1]});
      return r.abort();
    });
    await p.addInitScript(()=>{
      window.asks=[];
      Object.defineProperty(DeviceOrientationEvent,'requestPermission',{value:async()=>{
        window.asks.push(window.event?.type);
        return 'denied';
      }});
      addEventListener('pointerdown',()=>{window.startedAt=performance.now();},true);
    });
    await p.goto(base+city+'-go.html',{waitUntil:'domcontentloaded'});
    await p.waitForFunction(()=>window.nishioPixel?.tapDemo.on && window.nishioGotouchiCards?.layout().length && window.nsgMazePuzzle?.state().target);
    const first=await p.evaluate(()=>{
      const e=document.getElementById('tapDemo'),r=nishioPixel.roll;
      return {x:r.x,y:r.y,tip:[parseFloat(e.style.left),parseFloat(e.style.top)],ready:Math.round(performance.now())};
    });
    ms.ready=first.ready;
    const elapsed=()=>p.evaluate(()=>Math.round(performance.now()-window.startedAt));
    await p.touchscreen.tap(...first.tip);
    await p.waitForFunction(({x,y})=>Math.hypot(nishioPixel.roll.x-x,nishioPixel.roll.y-y)>.05,first);
    ms.move=await elapsed();
    await p.waitForFunction(()=>nishioGotouchiCards.state().got.length>0);
    ms.card=await elapsed();
    await p.waitForFunction(()=>nsgMazePuzzle.state().holding || nsgMazePuzzle.state().fitted);
    ms.piece=await elapsed();
    // 最後の一歩を指示した時点では絵がまだ約1マス手前。描画位置が追いつくまで待つ。
    await p.waitForFunction(()=>{
      const r=nishioPixel.roll;
      return !nishioPixel.tapGoal && Number.isFinite(r.drawX) && Number.isFinite(r.drawY) &&
        Math.hypot(r.drawX-r.x,r.drawY-r.y)<.05;
    });
    ms.walk=await elapsed();
    const tap=async(key,button,visible)=>{
      await p.locator(button).first().tap();
      await p.waitForFunction(sel=>document.querySelector(sel)?.getClientRects().length,visible);
      ms[key]=await elapsed();
    };
    await tap('help','#pathQuest','#pathHelp[open]');
    await p.locator('#pathHelp [value=close]').tap();
    await p.locator('#pathHelp').waitFor({state:'hidden'});
    ms.resume=await elapsed();
    await tap('album',city==='nishio'?'#albumTab':'#cardsOpen','#gcDex .gd-grid [data-file]');
    await tap('detail','#gcDex .gd-grid [data-file]','.gd-rich-face .gr-front');
    await tap('back','.gd-actions .gd-flip','.gd-rich-face .gr-back');
    await tap('front','.gd-actions .gd-flip','.gd-rich-face .gr-front');
    await tap('list','.gd-actions .gd-back','#gcDex .gd-grid [data-file]');
    await p.locator('#gcDex .gd-close').tap();
    await p.waitForFunction(()=>!nishioPixel.mapCovered());
    ms.close=await elapsed();
    assert.deepEqual(await p.evaluate(()=>window.asks),['click']);
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify(ms));
  }finally{await ctx.close()}
}
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM || undefined});
  try{
    for(const id of cities)try{await run(b,id)}catch(e){console.error(id,e);process.exitCode=1}
  }finally{await b.close()}
})();
