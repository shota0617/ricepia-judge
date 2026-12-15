// リポジトリ直下で実行。計測用のコードはローカルテストの応答だけに挿入する。
const {chromium}=require('playwright');
const fs=require('node:fs'), path=require('node:path');
const assert=require('node:assert/strict');
const base='http://127.0.0.1:19864';
const cities=process.argv.slice(2);
if(!cities.length) cities.push('nishio','hekinan','anjo','okazaki');
const mode=process.env.MODE || 'pixi';
const paired=mode==='paired';
const accelerated=mode==='pixi' || paired;
const source=fs.readFileSync(process.env.PIXEL || 'nishio-go/min/pixel.js','utf8');
const leaflet=path.dirname(require.resolve('leaflet'));
const instrumented=profile(source);

// 同じ時刻・カメラ位置で通常描画を再現し、合成後の地面と全画素を照合。
function compare(){
  const original=ctx;
  function canvas(){
    const c=document.createElement('canvas');
    c.width=width;c.height=height;
    const pen=c.getContext('2d');
    pen.imageSmoothingEnabled=false;
    return pen;
  }
  const before=canvas(),after=canvas();
  try {
    ctx=before;
    for(let j=Math.floor(-y/t);j<Math.ceil((height-y)/t);j++){
      for(let i=Math.floor(-x/t);i<Math.ceil((width-x)/t);i++){
        drawTile(i,j,x+i*t,y+j*t,t,f,now);
      }
    }
    ctx=after;
    const used=terrain.draw(ctx,{x,y,t,width,height,phase,now,version},groundHint);
    const pixels=c=>new Uint32Array(c.getImageData(0,0,width,height).data.buffer);
    const a=pixels(before),b=pixels(after);
    let diff=0,max=0,large=0,sample=[];
    for(let i=0;i<a.length;i++) if(a[i]!==b[i]){
      diff++;
      const d=Math.max(...[0,8,16,24].map(k=>Math.abs(((a[i]>>>k)&255)-((b[i]>>>k)&255))));
      if(d>max){max=d;sample=[i%width,Math.floor(i/width),a[i].toString(16),b[i].toString(16)];}
      if(d>2) large++;
    }
    window.comparison={width,height,t,used,diff,max,large,sample};
  } finally { ctx=original;window.compareNext=false; }
}
function profile(src){
  const anchor=src.indexOf('function frame(now) {');
  assert.ok(anchor>0);
  let code=src.slice(anchor);
  for(const [needle,key] of [['  const tx0 = Math.floor(-ox / T)','tiles'],['  rpVOn();','wall']]){
    assert.ok(code.includes(needle),needle);
    code=code.replace(needle,'  window._timing.'+key+'=performance.now();\n'+needle);
  }
  // 連続する6フレームずつで描画方式を交替し、同じゲーム状態で測る。
  if(paired) code=code.replace('if (!drawGround(', 'if (window._timing.plain || !drawGround(');
  return src.slice(0,anchor).replace('try { return terrain.draw(ctx,',
    'try { window.pixiCalls++; if(window.compareNext) ('+compare.toString()+')(); return terrain.draw(ctx,')+code;
}
async function check(browser,city){
  const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,
    hasTouch:true,isMobile:true,serviceWorkers:'block'});
  const page=await context.newPage(),errors=[];
  let requests=0,warnings=0;
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',e=>{if(e.text().includes('地面は通常描画を続けます')) warnings++;});
  await page.route('**/*',route=>{
    const u=new URL(route.request().url());
    if(u.origin===base){
      if(u.pathname==='/nishio-go/min/pixel.js') return route.fulfill({contentType:'application/javascript',body:instrumented});
      if(u.pathname==='/nishio-go/pixi-terrain.js'){
        requests++;
        if(mode==='blocked') return route.abort();
      }
      // 大文字と小文字だけが違う2枚を macOS の同じフォルダに展開できない場合。
      if(/^\/hekinan-go\/photodots\/hekinan_city_tatsukichi_fujii_museum_of_contemporary_art_dot\.png$/i.test(u.pathname)){
        const body=require('node:child_process').execFileSync('git',['show','HEAD:'+u.pathname.slice(1)]);
        return route.fulfill({body,contentType:'image/png'});
      }
      return route.continue();
    }
    if(u.hostname==='unpkg.com' && u.pathname.includes('/dist/')){
      return route.fulfill({path:path.join(leaflet,u.pathname.split('/dist/')[1])});
    }
    return route.abort();
  });
  await page.addInitScript(alternate=>{
    const raf=requestAnimationFrame.bind(window);
    window.samples=[];window.pixiCalls=0;
    window.requestAnimationFrame=fn=>raf(t=>{
      const v=window._timing={start:performance.now(),plain:alternate && Math.floor(window.samples.length/6)%2===1};
      try{return fn(t)}finally{
        if(v.wall) window.samples.push([v.wall-v.tiles,performance.now()-v.start,v.plain]);
      }
    });
    Object.defineProperty(DeviceOrientationEvent,'requestPermission',{value:async()=>'denied'});
  },paired);
  await page.goto(base+'/'+city+'-go.html'+(mode==='off'?'?pixi=0':''),{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.nishioPixel?.tapDemo.on && window.nsgMazePuzzle?.state().target,null,{timeout:15000});
  await page.waitForTimeout(3300);
  async function measure(tap){
    const pos=await page.evaluate(()=>{
      window.samples=[];
      const e=document.querySelector('#tapDemo');
      return [parseFloat(e.style.left),parseFloat(e.style.top)];
    });
    if(tap){assert.ok(pos.every(Number.isFinite));await page.touchscreen.tap(...pos);}
    await page.waitForTimeout(tap?2200:1900);
    const all=await page.evaluate(()=>window.samples);
    for(const plain of paired?[true,false]:[false]){
      const rows=all.filter(r=>r[2]===plain);
      assert.ok(rows.length>10);
      const metrics=idx=>{
        const data=rows.map(r=>r[idx]).sort((a,b)=>a-b);
        return [.5,.95].map(p=>+data[Math.floor(p*data.length)].toFixed(2));
      };
      console.log(JSON.stringify({city,mode:plain?'plain':mode,tap,frames:rows.length,ground:metrics(0),frame:metrics(1)}));
    }
  }
  if(process.env.CHECK_ONLY) await page.touchscreen.tap(...await page.evaluate(()=>{
    const e=document.querySelector('#tapDemo');return [parseFloat(e.style.left),parseFloat(e.style.top)];
  }));
  else {await measure(false);await measure(true);}
  if(accelerated){
    for(const [width,height] of [[390,844],[320,568],[844,390],[820,1180]]){
      await page.setViewportSize({width,height});
      await page.waitForTimeout(500);
      await page.evaluate(()=>{window.compareNext=true;});
      await page.waitForFunction(()=>!window.compareNext,null,{timeout:3000});
      const result=await page.evaluate(()=>window.comparison);
      console.log(JSON.stringify({city,...result}));
      // 曲線の縁の丸め差を許容する。差の大きさと面積を別々に確認する。
      if(!result.used || result.max>10 || result.diff>result.width*result.height*0.003) process.exitCode=1;
    }
  }
  assert.equal(requests,accelerated || mode==='blocked'?1:0);
  assert.equal(warnings,mode==='blocked'?1:0);
  assert.equal(await page.evaluate(()=>window.pixiCalls>0),accelerated);
  assert.deepEqual(errors,[]);
  await context.close();
}
(async()=>{
  const b=await chromium.launch({channel:process.env.CHANNEL||'chrome',headless:true,args:['--disable-background-networking']});
  try {for(const city of cities) await check(b,city);}
  finally {await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
