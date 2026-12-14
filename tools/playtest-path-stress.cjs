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
  const state=()=>p.evaluate(()=>window.nsgMazePuzzle.state());
  const ready=()=>p.waitForFunction(()=>window.nsgMazePuzzle?.state().target && nishioPixel.maze.routePath()?.length>1);
  const say=async label=>{
    const s=await state();
    console.log(city,label,s.phase,s.fitted,s.treasures,s.assist,await p.locator('#pathQuest').textContent(),
      await p.locator('#pathCoach').count()?await p.locator('#pathCoach').innerText():'');
    const coach=p.locator('#pathCoach');
    assert.ok(await coach.isVisible());
    const safe=await coach.evaluate(el=>{
      const b=el.getBoundingClientRect(),tilt=document.querySelector('#pxTilt').getBoundingClientRect();
      return b.left>=0 && b.right<=innerWidth && b.bottom<innerHeight && b.left>=tilt.right &&
        el.scrollWidth<=el.clientWidth+1 && el.scrollHeight<=el.clientHeight+1;
    });
    assert.ok(safe,label+' 案内の重なり');
    const text=await coach.innerText();
    if(label==='first') assert.match(text,/タップ[\s\S]*1組で宝箱/);
    if(label==='held' || label==='wrong') assert.match(text,/穴をタップ/);
    if(label==='opened') assert.match(text,/門が開いた/);
    if(label==='win') assert.match(text,/宝箱ゲット/);
    await shot(label);
    if(city==='nishio'){
      await p.setViewportSize({width:320,height:568});
      await p.waitForTimeout(180);
      const narrow=await coach.evaluate(el=>[el.clientWidth,el.scrollWidth,el.clientHeight,el.scrollHeight]);
      await shot(label+'-320');
      assert.ok(narrow[1]<=narrow[0]+1 && narrow[3]<=narrow[2]+1,label+' 320px '+narrow);
      await p.setViewportSize({width:390,height:844});
      await p.waitForTimeout(180);
    }
  };
  const point=cell=>p.evaluate(([x,y])=>{
    const m=nishioPixel.maze, q=m.near((x+.5)*m.K,(y+.5)*m.K);
    return nishioPixel.tileToClient(q.x-.5,q.y-.5);
  },cell);
  async function tap(cell) {
    const q=await point(cell);
    assert.ok(q.x>0 && q.y>0 && q.x<390 && q.y<844,JSON.stringify(q));
    await p.touchscreen.tap(q.x,q.y);
  }
  const progress=s=>[s.fitted,s.holding,s.treasures];
  const key=s=>progress(s).join();
  let missed=0;
  async function advance() {
    const s=await state();
    // 初心者は画面上の目標を直接押す。反応がない場合は道を1マスずつ試す。
    await tap(s.target);
    for(let i=0;i<12;i++){
      await p.waitForTimeout(i?820:1500);
      const t=await state();
      if(key(t)!==key(s)) return t;
      if(!i && String(t.path[0])===String(s.path[0])) missed++;
      assert.ok(!t.hidden && t.path[1],JSON.stringify(t));
      await tap(t.path[1]);
    }
    throw Error('目標へ進めない '+JSON.stringify(await state()));
  }
  try {
    await p.goto(base+city+'-go.html',{waitUntil:'domcontentloaded'});await ready();
    await p.waitForTimeout(1500);
    // 別の新規プレイで、指が示す場所だけを押して最初の名所へ着くか確認する。
    if(process.env.FOLLOW_HAND==='1'){
      const goal=await p.evaluate(()=>nishioGo.guide.id);
      const arrived=id=>!!nishioGo.state.visits[id] || +localStorage.getItem('nsg_mzgoals')>0;
      const start=Date.now();
      for(let taps=0;taps<=7;taps++){
        await p.waitForFunction(id=>!!nishioGo.state.visits[id] || +localStorage.getItem('nsg_mzgoals')>0 ||
          (nishioPixel.tapDemo.on && !nishioPixel.tapGoal),goal);
        if(await p.evaluate(arrived,goal)){
          assert.ok(taps>0);
          assert.deepEqual(errors,[]);
          console.log('OK',city,goal,taps,'taps',(Date.now()-start)/1000,'s');
          await shot('arrival');
          return;
        }
        if(taps===7) break;
        const tip=await p.locator('#tapDemo').evaluate(el=>[parseFloat(el.style.left),parseFloat(el.style.top)]);
        await p.touchscreen.tap(...tip);
        await p.waitForTimeout(900);
      }
      throw Error('手本を7回押しても最初の名所に着かない '+goal);
    }
    assert.equal(await p.locator('#pathCoach').isVisible(),false);
    await p.locator('#pathQuest').tap();
    await p.locator('#pathHelp [value=puzzle]').tap();
    await p.locator('#pathCoach').waitFor({state:'visible'});
    await say('first');
    const before=await state();
    // 2本指がキャンセルされたら、ピースも宝箱も増やさない。
    const cdp=await ctx.newCDPSession(p);
    const two=[await point(before.target),{x:100,y:280}];
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:two});
    await cdp.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
    await p.waitForTimeout(350);
    assert.equal(key(await state()),key(before));
    const held=await advance();
    assert.ok(held.holding && !held.decoy);
    await say('held');
    await p.reload({waitUntil:'domcontentloaded'});await ready();
    assert.equal(key(await state()),key(held));
    await p.locator('#pathQuest').tap();
    await p.setViewportSize({width:568,height:320});
    await p.waitForTimeout(260);
    await shot('turned');
    await p.locator('#pathHelp [value=puzzle]').tap();
    await p.setViewportSize({width:390,height:844});
    await p.waitForTimeout(340);
    for(let i=0;i<3;i++){
      await p.locator('#pathQuest').tap();
      await p.locator('#pathHelp [value=close]').tap();
      await p.waitForFunction(()=>document.querySelector('#pathHelp').hidden);
    }
    assert.equal(key(await state()),key(held));
    await p.waitForTimeout(450);
    // 違う方向に歩いてもピースを失わず、正しい穴とそこへの案内だけが残る。
    const next=await state();
    assert.equal(next.decoy,null);
    const away=await p.evaluate(()=>{
      const [[x,y],toward]=nsgMazePuzzle.state().path;
      const dir=[[1,0],[0,1],[-1,0],[0,-1]].find(([dx,dy])=>
        (x+dx!==toward[0] || y+dy!==toward[1]) && nishioPixel.maze.open(x,y,dx,dy));
      return dir && [x+dir[0],y+dir[1]];
    });
    if(away){
      await tap(away);
      await p.waitForFunction(cell=>String(nsgMazePuzzle.state().path[0])===String(cell),away);
    }
    const wrong=await state();
    await say('wrong');
    assert.equal(key(wrong),key(next));
    assert.equal(wrong.assist,'puzzle');
    assert.deepEqual(wrong.target,next.target);
    const matched=await advance();
    assert.equal(matched.fitted,1);
    assert.ok(matched.gate && !matched.holding && !matched.decoy);
    assert.equal(matched.treasures,0);
    await say('opened');
    await advance();
    assert.equal((await state()).treasures,1);
    await say('win');
    await p.reload({waitUntil:'domcontentloaded'});await ready();
    assert.equal((await state()).treasures,1);
    // 宝箱の後は旗の方向に戻る。自分でヒントを選べば再び次の形合わせへ。
    assert.equal(await p.evaluate(()=>nsgMazePuzzle.free()),true);
    assert.equal(await p.evaluate(()=>nsgMazePuzzle.guide(true)),'maze');
    await p.locator('#pathQuest').tap();
    await p.locator('#pathHelp [value=puzzle]').tap();
    await p.waitForFunction(()=>!nsgMazePuzzle.free());
    assert.equal((await state()).assist,'puzzle');
    assert.deepEqual(await p.evaluate(()=>nsgMazePuzzle.guide(true)),(await state()).path);
    // 保存できない新規プレイでも手詰まりにならない。元の記録は消さない。
    await p.addInitScript(()=>{
      Object.defineProperty(window,'localStorage',{get(){throw new DOMException('テスト','SecurityError')}});
    });
    await p.reload({waitUntil:'domcontentloaded'});await ready();
    assert.equal((await state()).treasures,0);
    assert.ok((await advance()).holding);
    assert.deepEqual(errors,[]);
    console.log('OK',city,'firstMiss',missed);
  } catch(e) {
    await shot('failure');
    console.log('FAILED',city,e.stack.slice(0,450),errors.slice(0,3));
    process.exitCode=1;
  } finally { await ctx.close(); }
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
  const cities=process.argv.slice(3);
  try { for(const city of cities.length?cities:['nishio','okazaki','anjo','hekinan']) await run(browser,city); }
  finally { await browser.close(); }
})();
