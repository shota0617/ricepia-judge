// 7市町でカードを獲得しても迷路が止まらない。西尾の自動表示と手動操作も検査する。
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=process.argv[2] || 'http://127.0.0.1:18764/';
assert.ok(['localhost','127.0.0.1'].includes(new URL(base).hostname));

// 表も裏も縦長。絵の上に名前をかぶせず、説明の長い裏面は縦に伸ばせる。
async function portrait(p, city, back) {
  const face=p.locator('#gcDex .gd-rich-face .gr-'+(back?'back':'front'));
  await face.waitFor();
  await face.evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)));
  const info=await face.evaluate(el=>{
    const box=el.getBoundingClientRect(), panel=el.closest('.gd-detail');
    const img=el.querySelector('img'), title=el.querySelector('strong');
    return {w:box.width,h:box.height,overflow:el.scrollHeight-el.clientHeight,
      side:panel.scrollWidth-panel.clientWidth,
      within:box.top>=panel.getBoundingClientRect().top-1 && box.bottom<=panel.getBoundingClientRect().bottom+1,
      clear:!img || img.getBoundingClientRect().bottom<=title.getBoundingClientRect().top+1,
      fit:img && getComputedStyle(img).objectFit};
  });
  assert.ok(info.w>0 && info.h>=info.w*1.35 && info.side<=1 && info.overflow<=1,
    city+' '+JSON.stringify(info));
  if(!back) assert.ok(info.clear && info.fit==='contain' && info.within,city+' 絵と名前 '+JSON.stringify(info));
}

async function run(browser,city) {
  const ctx=await browser.newContext({viewport:{width:+process.env.WIDTH||390,height:+process.env.HEIGHT||844},hasTouch:true,isMobile:true,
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
  try {
    await p.goto(base+city+'-go.html',{waitUntil:'domcontentloaded'});
    await p.waitForFunction(()=>window.nishioPixel?.maze?.on() && window.nishioGotouchiCards?.tapBoxes &&
      nishioGotouchiCards.layout().length && nishioPixel.tapDemo.on);
    await p.evaluate(()=>{
      const selectors=['#gcGet.on','#gcSpot:not([hidden])','#gcSpotBar:not([hidden])','#gcDone:not([hidden])'];
      window.seen=new Set();
      function check(){ for(const s of selectors) if(document.querySelector(s)) seen.add(s); }
      check();
      new MutationObserver(check).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden']});
    });
    await p.waitForFunction(()=>window.nsgMazePuzzle?.state().target && nishioPixel.maze.routePath()?.length>1);
    await shot('start');
    const tip=await p.locator('#tapDemo').evaluate(el=>[parseFloat(el.style.left),parseFloat(el.style.top)]);
    const start=await p.evaluate(()=>[nishioPixel.roll.x,nishioPixel.roll.y]);
    await p.touchscreen.tap(...tip);
    await p.waitForFunction(([x,y])=>Math.hypot(nishioPixel.roll.x-x,nishioPixel.roll.y-y)>.1,start);
    await p.waitForFunction(()=>nishioGotouchiCards.state().got.length);
    await p.waitForTimeout(350);
    await shot('gift');
    const note=p.locator('#gcEarned');
    assert.equal(await note.evaluate(el=>getComputedStyle(el).pointerEvents),'none');
    assert.match(await note.textContent(),/枚/);
    // 名所認定の通知も同じ画面に割り込まない。
    assert.equal(await p.evaluate(()=>nishioGotouchiCards.certShow(nishioGotouchiCards.certOf(0).next)),true);
    const album=p.locator(city==='nishio'?'#albumTab':'#cardsOpen');
    const file=await p.evaluate(()=>nishioGotouchiCards.state().got[0]);
    const report=await p.evaluate(()=>({seen:[...seen],count:nishioGotouchiCards.state().got.length,paused:nishioPixel.mapCovered()}));
    console.log(city,report);
    await album.tap();
    await p.locator('#gcDex .gd-grid [data-file]').first().waitFor({state:'visible'});
    assert.ok(await p.locator('#gcDex .gd-grid [data-file]').evaluateAll(els=>els.map(e=>e.dataset.file)).then(files=>files.includes(file)));
    // 共有先は開かずに、渡す内容だけを調べる。
    await p.evaluate(()=>{
      window.shares=[];
      Object.defineProperty(navigator,'share',{configurable:true,value:async data=>shares.push(data)});
    });
    await p.locator('#gcDex .gd-grid [data-file]').first().tap();
    await p.locator('#gcDex .gd-talk').waitFor();
    await p.waitForTimeout(400);
    await shot('detail');
    await portrait(p,city,false);
    const size=p.viewportSize();
    for(const [width,height] of [[320,568],[568,320],[844,390],[820,1180]]) {
      await p.setViewportSize({width,height});
      await portrait(p,city,false);
      await p.locator('#gcDex .gd-actions .gd-flip').tap();
      await portrait(p,city,true);
      await p.locator('#gcDex .gd-actions .gd-flip').tap();
      await portrait(p,city,false);
      if(city==='nishio') await shot('size-'+width);
    }
    await p.setViewportSize(size);
    const prompt=await p.locator('#gcDex .gd-talk p').innerText();
    assert.match(prompt,/？$/);
    assert.equal(await p.evaluate(()=>shares.length),0);
    await p.locator('#gcDex .gd-ask').tap();
    const data=await p.evaluate(()=>shares);
    assert.equal(data.length,1);
    assert.ok(data[0].text.endsWith(prompt));
    assert.equal(data[0].url,'https://go.ricepia.jp/'+city+'-go.html');
    // 共有非対応の端末でコピーできるか。OSのクリップボードには書かない。
    await p.evaluate(()=>{
      Object.defineProperty(navigator,'share',{value:undefined});
      Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>window.copied=text}});
    });
    await p.locator('#gcDex .gd-actions .gd-flip').tap();
    await portrait(p,city,true);
    await shot('back');
    await p.locator('#gcDex .gd-ask').tap();
    assert.equal(await p.evaluate(()=>window.copied),data[0].text+'\n'+data[0].url);
    assert.equal(await p.locator('#jumpBtn,#meiroCardBtn,#pxHarvest,#pxHiryo,#pxDankyu,#pqBox,#lmToggle,[data-puzzle]').count(),0);
    assert.ok(await p.evaluate(()=>!window.nsgCardPuzzle && !window.nsgLandmarkPuzzle && !window.NISHIO_JUMP &&
      !window.NISHIO_KIRARA && !window.NISHIO_YATSUMUSHI && !window.NISHIO_MEIRO));
    await p.locator('#gcDex .gd-close').tap();
    await p.waitForFunction(()=>!nishioPixel.mapCovered());
    if(city==='nishio'){
      const log=async()=>{
        await album.tap();
        await p.locator('#gcDex [data-go="log"]').tap();
        await p.locator('#panel-log').waitFor({state:'visible'});
      };
      await p.waitForFunction(()=>window.__nsgLazyDone && window.NISHIO_IDLE_CARD);
      // 時計だけを進め、ほかの窓を閉じた後・地区のしるしが残った状態を再現する。
      await p.evaluate(()=>{
        window.nsgHandMoved=true;
        const now=Date.now;
        Date.now=()=>now()+47000;
      });
      await p.waitForTimeout(1600);
      assert.equal(await p.locator('#idleCard[role=dialog]').count(),0);
      assert.equal(await p.evaluate(()=>nishioPixel.mapCovered()),false);
      const choices=await p.evaluate(()=>{
        const cands=nishioGo.sealCands('nishio');
        nishioGo.state.sealPicks=[{area:'nishio',name:'西尾',cands}];
        document.getElementById('pxInfo').hidden=true;
        return cands;
      });
      await p.waitForTimeout(1300);
      assert.equal(await p.evaluate(()=>nishioPixel.mapCovered()),false);
      await log();
      await shot('log');
      await p.locator('#sealPickBtn').tap();
      await p.locator('[data-pick-dot]').nth(1).tap();
      assert.ok(await p.evaluate(id=>nishioGo.state.dots.includes(id) && !nishioGo.state.sealPicks.length, choices[1]));
      console.log(city,'OK idle, seal');
    }
    await p.reload({waitUntil:'domcontentloaded'});
    await p.waitForFunction(f=>window.nishioGotouchiCards?.state?.().got.includes(f),file);
    // 端末ごとに独立したテスト用保存領域に、既存の名物カードを1枚だけ用意する。
    const [place,topic]={
      nishio:['稲荷山茶園公園','お茶畑'], okazaki:['八丁味噌の蔵','八丁味噌'],
      anjo:['デンパーク','デンパーク'], hekinan:['碧南海浜水族館','生き物'],
      gamagori:['竹島水族館','生き物'], takahama:['かわら美術館','屋根'], kota:['筆柿の里','筆柿']
    }[city];
    const sample=require('../'+city+'-go/photodots.json').find(c=>c.name.includes(place) && c.artist!=='国土地理院');
    assert.ok(sample,place);
    await p.evaluate(([city,file])=>{
      const key=(city==='nishio'?'':city+'-go:')+'nsg_gotouchi';
      window.localStorage.setItem(key,JSON.stringify({got:[file]}));
    },[city,sample.file]);
    await p.reload({waitUntil:'domcontentloaded'});
    await p.waitForFunction(f=>window.nishioGotouchiCards?.state?.().got.includes(f),sample.file);
    await album.tap();
    await p.locator('#gcDex .gd-grid [data-file]').first().tap();
    assert.ok((await p.locator('.gd-talk p').innerText()).includes(topic),place);
    await p.waitForTimeout(420);
    await shot('local');
    await p.locator('#gcDex .gd-actions .gd-flip').tap();
    await p.locator('#gcDex footer .gd-close').tap();
    // アルバムから同じ旅の記録を確認し、ほかの6市町へ移動できること。
    await album.tap();
    await p.locator('#gcDex footer [data-trip="pass"]').tap();
    assert.equal(await p.locator('.trip-seals b').count(),7);
    await p.locator('.trip-panel [data-trip="train"]').tap();
    assert.equal(await p.locator('.trip-ticket').count(),6);
    const dest=await p.locator('.trip-ticket').first().getAttribute('href');
    await p.locator('.trip-ticket').first().tap();
    await p.waitForURL(new URL(dest,base).href);
    await p.waitForFunction(()=>window.nsgMazePuzzle?.state().target);
    assert.equal(await p.evaluate(()=>nsgAdventure.state().city),new URL(dest,base).pathname.slice(1,-8));
    assert.equal(report.paused,false);
    assert.deepEqual(report.seen,[]);
    assert.deepEqual(errors,[]);
    console.log('OK',city,'→',dest);
  } finally { await ctx.close(); }
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
  const cities=process.argv.slice(3);
  try {
    for(const city of cities.length?cities:['nishio','okazaki','anjo','hekinan','gamagori','kota','takahama']){
      try { await run(browser,city); }
      catch(err){ console.error(city,err); process.exitCode=1; }
    }
  } finally { await browser.close(); }
})();
