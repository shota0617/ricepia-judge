// 地図の現在地、落ちているピース、穴、開いた戸の両側を、実際の迷路と照合する。
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=process.argv[2] || 'http://127.0.0.1:18764/';
assert.ok(['localhost','127.0.0.1'].includes(new URL(base).hostname));
async function run(browser,city) {
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const p=await ctx.newPage(), errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(12000);
  await p.route('**/*',r=>{
    const u=new URL(r.request().url());
    if(u.origin===new URL(base).origin) return r.continue();
    if(u.hostname==='unpkg.com' && u.pathname.includes('/dist/')) return r.fulfill({
      path:(process.env.LEAFLET_DIR||'node_modules/leaflet/dist')+'/'+u.pathname.split('/dist/')[1]});
    return r.abort();
  });
  const shot=name=>process.env.SHOTS && p.screenshot({path:process.env.SHOTS+'/'+city+'-'+name+'.png'});
  const state=()=>p.evaluate(()=>nsgMazePuzzle.state());
  try {
    await p.goto(base+city+'-go.html',{waitUntil:'domcontentloaded'});
    await p.waitForFunction(()=>window.nishioPixel?.maze.routePath()?.length>1);
    assert.ok(await p.evaluate(()=>!!window.nsgMazePuzzle),'迷路上のパズルがない');
    await p.waitForFunction(()=>nsgMazePuzzle.state().target);
    await shot('start');
    assert.ok(await p.locator('#lmPuzzle').isHidden());
    for (const [width,height] of [[320,568],[568,320],[844,390],[820,1180],[390,844]]) {
      await p.setViewportSize({width,height});
      await p.waitForTimeout(180);
      const fits=await p.evaluate(()=>{
        const r=document.querySelector('#pathQuest').getBoundingClientRect();
        const bar=document.querySelector('header.bar');
        return r.width>0 && r.left>=0 && r.right<=innerWidth && r.bottom<=bar.getBoundingClientRect().bottom+1 &&
          [...bar.querySelectorAll('a,button')].every(b=>{
            const q=b.getBoundingClientRect();
            return b.id==='pathQuest' || !q.width || q.left>=r.right-1 || q.right<=r.left+1;
          });
      });
      assert.ok(fits,city+' '+width);
      await p.locator('#pathQuest').tap();
      await p.locator('#pathHelp').waitFor();
      const valid=await p.evaluate(()=>[...document.querySelectorAll('#pathHelp button')].every(b=>{
        const q=b.getBoundingClientRect();
        return q.height>=44 && q.top>=0 && q.bottom<=innerHeight && q.left>=0 && q.right<=innerWidth &&
          b.contains(document.elementFromPoint(q.x+q.width/2,q.y+q.height/2));
      }));
      await shot('help-'+width);
      assert.ok(valid,city+' hint layout '+width);
      const mode=width===320 ? 'maze' : width===390 ? 'puzzle' : 'close';
      await p.locator('#pathHelp [value="'+mode+'"]').tap();
      await p.waitForFunction(()=>!nsgMazePuzzle.state().hidden && document.querySelector('#pathHelp').hidden);
      const guide=await state();
      await p.waitForFunction(mode=>mode==='puzzle' ?
        nishioPixel.maze.help().dots===0 : nishioPixel.maze.help().dots>0,mode);
      assert.equal(guide.assist,mode==='puzzle'?'puzzle':'maze');
      assert.equal(guide.fitted,0);
      assert.equal(guide.holding,false);
    }
    await p.locator('#pathQuest').focus();
    await p.keyboard.press('Enter');
    await p.locator('#pathHelp').waitFor();
    await p.keyboard.press('Escape');
    await p.waitForFunction(()=>document.querySelector('#pathHelp').hidden && !nsgMazePuzzle.state().hidden);
    assert.equal((await state()).assist,'puzzle');
    const first=await state();
    assert.equal(first.phase,'pick');
    const point=await p.evaluate(()=>{
      const P=nishioPixel, K=P.maze.K,[x,y]=nsgMazePuzzle.state().path[1];
      const q=P.maze.near((x+.5)*K,(y+.5)*K);
      return P.tileToClient(q.x-.5,q.y-.5);
    });
    if(await p.evaluate(q=>document.elementFromPoint(q.x,q.y)?.matches('.gs-x'),point))
      await p.locator('.gs-x').tap();
    await p.touchscreen.tap(point.x,point.y);
    await p.waitForFunction(()=>nsgAdventure.state().stamp);
    // 以降は一歩ずつ、実際に開いている道を使って接続を確かめる。
    await play(p,state,shot,city);
    assert.deepEqual(errors,[]);
  } finally { await ctx.close(); }
}
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
  try {
    for(const city of process.argv.slice(3).length?process.argv.slice(3):['nishio','okazaki','anjo','hekinan']) {
      try {await run(b,city);} catch(e) {console.error(city,e.stack.slice(0,600));process.exitCode=1;}
    }
  } finally {await b.close();}
})();

async function play(p,state,shot,city) {
  await p.waitForTimeout(650);
  const visited=new Set();
  let crossed=false;
  for(let step=0;step<75;step++) {
    const s=await state();
    if(s.treasures) break;
    if (s.holding && !s.fitted) {
      assert.equal(s.decoy,null);
      assert.equal(s.assist,'puzzle');
    }
    assert.ok(s.target,city+' '+JSON.stringify(s));
    if (!visited.has(s.phase)) {
      await shot(s.phase);
      visited.add(s.phase);
      console.log(city,s.phase,JSON.stringify(s.path));
    }
    const [from,to]=s.path;
    assert.ok(to && from);
    assert.equal(Math.abs(from[0]-to[0])+Math.abs(from[1]-to[1]),1);
    if(s.gate && s.path.length===2) {
      assert.deepEqual(from,s.gate);
      assert.deepEqual(to,s.target);
      assert.equal(s.fitted,3);
      assert.ok(await p.evaluate(([a,b])=>{
        const m=nishioPixel.maze;
        return m.gates().includes(Math.min(a[0],b[0])+','+Math.min(a[1],b[1])+(a[0]===b[0]?'d':'r'));
      },s.path));
      crossed=true;
      await shot('gate');
    }
    const point=await p.evaluate(([from,to])=>{
      const P=nishioPixel,M=P.maze,K=M.K;
      const dx=to[0]-from[0],dy=to[1]-from[1];
      if(!M.open(...from,dx,dy)||!M.open(...to,-dx,-dy)) return false;
      const q=M.near((to[0]+.5)*K,(to[1]+.5)*K);
      return P.tileToClient(q.x-.5,q.y-.5);
    },s.path);
    assert.ok(point);
    await p.waitForFunction(({x,y})=>{
      const r=nishioGotouchiCards.pop?.();
      return !r || x<r.left || x>r.right || y<r.top || y>r.bottom;
    },point);
    await p.touchscreen.tap(point.x,point.y);
    await p.waitForFunction(([x,y])=>{
      const a=nsgMazePuzzle.state();
      return !a.hidden && (a.treasures || (a.path[0]?.[0]===x && a.path[0]?.[1]===y));
    },to,{timeout:3800}).catch(async e=>{await shot('stuck');throw Error(e.message+JSON.stringify(point)+' '+JSON.stringify(await state()));});
    await p.waitForTimeout(420);
  }
  assert.ok(crossed);
  assert.equal((await state()).treasures,1);
  assert.equal((await state()).fitted,0);
  await shot('reward');
  await p.reload({waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.nsgMazePuzzle?.state().target);
  assert.equal((await state()).treasures,1);
  await p.evaluate(()=>nsgAdventure.reset());
  await p.waitForFunction(()=>nsgMazePuzzle.state().target);
  assert.equal((await state()).treasures,0);
  assert.equal((await state()).phase,'pick');
  console.log('OK',city);
}
