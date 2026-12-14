// 初心者が「タップ！」の文字や上の図形を直接押しても、指先と同じように進めるか。
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
// TRIP=1 で手本を追う。通常は各市町で新規に5通りの初手を試す。
const base='http://127.0.0.1:18764/';
const cities=process.argv.slice(2);
// 正解座標はゲームから取得しない。画面に出た手本だけを追って旗と初回のお宝を確認。
async function follow(p,city,start,goal) {
  let taps=1,flagMs=0,flagTaps=0;
  while(Date.now()-start<60000){
    const s=await p.evaluate(goal=>{
      const el=document.querySelector('#tapDemo');
      const hand=el && !el.hidden && nishioPixel.tapDemo.on && !nishioPixel.tapGoal;
      return {flag:!!nishioGo.state.visits[goal] || +localStorage.getItem('nsg_mzgoals')>0,treasure:nsgMazePuzzle.state().treasures,
        tip:hand?[parseFloat(el.style.left),parseFloat(el.style.top)]:null,covered:nishioPixel.mapCovered()};
    },goal);
    if(s.flag && !flagMs){flagMs=Date.now()-start;flagTaps=taps;}
    if(s.treasure){
      const chestMs=Date.now()-start;
      console.log('TRIP',city,flagMs,flagTaps,chestMs,taps);
      assert.ok(await p.locator('#pathCoach[data-kind=win]').isVisible());
      assert.equal(await p.locator('#gcEarned').isVisible(),false);
      assert.equal(await p.locator('#toast.show[data-walk-reward]').isVisible(),false);
      assert.ok(taps<=8 && chestMs<=20000,'1組で宝箱');
      if(process.env.SHOTS) await p.screenshot({path:process.env.SHOTS+'/'+city+'-win.png'});
      assert.ok(flagMs>0 && flagMs<=15000 && flagTaps<=7,'最初の旗');
      return;
    }
    if(s.tip && !s.covered){
      await p.touchscreen.tap(...s.tip);
      taps++;
    }
    await p.waitForTimeout(250);
  }
  if(process.env.SHOTS) await p.screenshot({path:process.env.SHOTS+'/'+city+'-stuck.png'});
  throw Error('手本だけで60秒以内に宝箱に到達できない '+JSON.stringify({flagMs,flagTaps,taps}));
}

async function run(browser,city,mode) {
  const [width,height]=mode.startsWith('side')?[844,390]:[390,844];
  const ctx=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,
    reducedMotion:city==='hekinan'?'reduce':'no-preference'});
  const p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(8000);
  await p.route('**/*',r=>{
    const u=new URL(r.request().url());
    if(u.origin===new URL(base).origin)return r.continue();
    if(u.hostname==='unpkg.com' && u.pathname.includes('/dist/'))return r.fulfill({
      path:(process.env.LEAFLET_DIR||'node_modules/leaflet/dist')+'/'+u.pathname.split('/dist/')[1]});
    return r.abort();
  });
  try {
    await p.addInitScript(()=>{
      window.asks=[];
      // 音は実際に鳴らす処理を通す。転がり・カード・ご当地BGMで音の初期化を重ねない。
      window.audioStarts=0;
      window.AudioContext=new Proxy(window.AudioContext,{
        construct(AC,args){
          window.audioStarts++;
          return new AC(...args);
        }
      });
      Object.defineProperty(DeviceOrientationEvent,'requestPermission',{value:async()=>{
        window.asks.push(window.event?.type);return 'denied';
      }});
    });
    await p.goto(base+city+'-go.html',{waitUntil:'domcontentloaded'});
    await p.waitForFunction(()=>window.nsgMazePuzzle?.state().target && window.nishioGotouchiCards?.layout?.().length &&
      window.nishioPixel?.tapDemo.on && document.querySelector('#tapDemo.first:not([hidden])'));
    assert.equal(await p.locator('#pathCoach').isVisible(), false);
    assert.equal(await p.locator('#pxTilt .tx').isVisible(), false);
    assert.equal(await p.locator('#toast[data-walk-intro]').isVisible(), false);
    assert.deepEqual(await p.evaluate(()=>window.asks),[]);
    if(mode==='coach'){
      await p.locator('#pathQuest').tap();
      await p.locator('#pathHelp [value=puzzle]').tap();
      await p.locator('#pathCoach').waitFor({state:'visible'});
    }
    const pos=await p.evaluate(mode=>{
      const hand=document.querySelector('#tapDemo'),r=hand.getBoundingClientRect();
      const sign=getComputedStyle(hand,'::after');
      const w=parseFloat(sign.width),h=parseFloat(sign.height);
      const px=parseFloat(sign.left)+parseFloat(sign.marginLeft)+new DOMMatrix(sign.transform).m41;
      const py=parseFloat(sign.top)+parseFloat(sign.marginTop)+h/2;
      const coach=document.querySelector('#pathCoach'),b=coach.getBoundingClientRect();
      const x=mode==='coach'?b.left+b.width/2:(mode==='tip'||mode==='sideTip')?parseFloat(hand.style.left):r.left+px+w/2;
      const y=mode==='coach'?b.top+b.height/2:(mode==='tip'||mode==='sideTip')?parseFloat(hand.style.top):hand.classList.contains('dn')?r.bottom-py:r.top+py;
      return {x,y,ready:performance.now(),hint:coach.hidden?sign.content:coach.innerText,asks:asks.length,goal:nishioGo.guide.id};
    },mode);
    assert.ok(pos.x>=0 && pos.x<width && pos.y>=0 && pos.y<height,JSON.stringify(pos));
    assert.equal(pos.asks,mode==='coach'?1:0);  // ヒントのボタンも本物の最初のタップ
    if(mode==='coach') assert.match(pos.hint,/タップ[\s\S]*1組で宝箱/);
    else assert.match(pos.hint,/タップ！/);
    const initial=await p.evaluate(()=>[nishioPixel.roll.x,nishioPixel.roll.y]);
    const start=Date.now();
    await p.touchscreen.tap(pos.x,pos.y);
    const moved=await p.waitForFunction(([x,y])=>Math.hypot(nishioPixel.roll.x-x,nishioPixel.roll.y-y)>.05,initial,{timeout:1000}).then(()=>Date.now()-start,()=>null);
    await p.waitForFunction(()=>nsgMazePuzzle.state().holding || nsgMazePuzzle.state().fitted,null,{timeout:3000});
    const result=await p.evaluate(()=>{
      const s=nsgMazePuzzle.state();
      return {audioStarts,got:nishioGotouchiCards.state().got.length,piece:s.holding||!!s.fitted,blocked:nishioPixel.mapCovered(),asks};
    });
    console.log(JSON.stringify({city,mode,ready:Math.round(pos.ready),hint:pos.hint,moved,ms:Date.now()-start,...result,errors}));
    if (process.env.SHOTS && (city==='nishio'||!result.piece)) await p.screenshot({path:process.env.SHOTS+'/'+city+'-'+mode+'.png'});
    if(process.env.TRIP && mode==='tip') await follow(p,city,start,pos.goal);
    assert.deepEqual(errors,[]);
    assert.deepEqual(result.asks,['click']);
    assert.equal(result.audioStarts,1,'音の初期化は初回タップに1回');
    assert.ok(result.got>=1,'最初のカード');
    assert.ok(moved!==null && moved<500 && result.piece && !result.blocked);
  } finally {await ctx.close()}
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
  try{
    for(const city of cities.length?cities:['nishio','okazaki','anjo','hekinan','gamagori','takahama','kota']) {
      for(const mode of process.env.TRIP?['tip']:['tip','label','side','coach','sideTip']) {
        try{await run(browser,city,mode)}catch(e){console.error(city,mode,e.message);process.exitCode=1}
      }
    }
  }finally{await browser.close()}
})();
