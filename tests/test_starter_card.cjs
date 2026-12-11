const assert = require('node:assert/strict');
const fs = require('node:fs');
const cwd = process.env.STARTER_BASE || '.';
const vm = require('node:vm');
const src = fs.readFileSync(cwd + '/nishio-go/gotouchi-cards.js', 'utf8');
const rect = {left:0,top:50,right:390,bottom:760,width:390,height:710};
const noop=()=>{};
const next = ()=>new Promise(resolve=>setImmediate(resolve));
const cities = ['nishio','anjo','hekinan','okazaki'];

async function scene(city, {before=false, saved=[], placeNear=false, backdrop=false, activate=true, moved=false, rejectedGesture=false, doneBanner=false,swipe=false,noMark=false,cameraSwap=false,worldArrow=false,keyMove=false,tiltMove=false,autoMove=false,covered=false} = {}) {
  const html=fs.readFileSync(cwd+'/'+city+'-go.html','utf8');
  const prefix = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(x=>x[1].includes('__nsgStarterTap') || x[1].includes('__nsgMapTouch'))?.[1];
  const handlers={}; const frames=[]; const timers=[]; const writes=new Map(); let clock=0, cam=0, camY=0, isTilt=false;
  function el(tag){return {tagName:tag.toUpperCase(), width:390,height:710, style:{},hidden:false, classList:{contains:()=>false,add:noop,remove:noop},after:noop,appendChild:noop,addEventListener:noop,setAttribute:noop,compareDocumentPosition:()=>0, getBoundingClientRect:()=>rect, getContext:()=>new Proxy({}, {get:(o,k)=>o[k]??noop})}}
  const base=el('canvas'), toolbar=el('p'), cardsOpen=el('button'), count=el('span');
  const doc={readyState:'complete',hidden:false,head:el('head'),body:el('body'),createElement:el,querySelector:()=>null,
   getElementById:k=>({pxCanvas:base,cardsOpen,cardsName:count,gcDone:doneBanner?el('div'):null}[k]??null),
   elementFromPoint:()=>base,addEventListener:(k,f)=>(handlers[k]??=[]).push(f),
   removeEventListener:(k,f)=>handlers[k]=handlers[k].filter(x=>x!==f)};
  const store={getItem:()=>JSON.stringify({got:saved}),setItem:(k,v)=>writes.set(k,JSON.parse(v))};
  const fixture=[{file:'one.png',name:'市役所',category:'観光'}, {file:'two.png',name:'駅前',category:'観光'}, {file:'outside.png',name:'遠い',category:'観光'}];
  const pins = fixture.map(({file},i)=>({file,lat:i===2?100:placeNear?0.05+i*.05:noMark?60+i:i+3,lng:0}));
  const world = {worldMode:false, roll:{x:0,y:0},tileToClient:(x,y)=>({x:195+x*15+cam,y:370+y*15+camY}),toTile:(lat,lng)=>({x:lat,y:lng}),toLatLng:(x,y)=>({lat:x,lng:y}),mapCovered:()=>covered,meiroApi:{tilt:()=>({on:isTilt,x:isTilt?.8:0,y:0})},floatText:noop};
  let requests=0, requestPermission=0; const tasks=[];
  const window={nishioPixel:world,nishioGo:{inPlay:()=>true},
    NSG_EDITION:city==='nishio'?null:{id:city,center:[0,0]}, localStorage:store,innerWidth:390,innerHeight:844,
    nishioPhotoDotsMap:{matchAll:()=>pins,layoutPins:()=>[],loadLight:(im,file)=>{im.src=file}},
    nsgEditionPhotoDots:{config:{},matchPhotos:(...xs)=>xs.at(-1).all?pins:[],fileURL:(d,f)=>d+f}};
  const sandbox=vm.createContext({window,localStorage:store, document:doc,navigator:{},
    Image:class {constructor(){this.complete=true;this.naturalWidth=64}},requestAnimationFrame:f=>frames.push(f),performance:{now:()=>180},
    fetch:url=>{requests++;return new Promise(resolve=>tasks.push(()=>resolve({ok:true,json:async()=>url.endsWith('/photodots.json')?fixture:{spots:[]}})))},
    setTimeout:(f,ms)=>{if(ms===0)timers.push(f);return 0},clearTimeout:noop});
  if(prefix) vm.runInContext(prefix,sandbox);
  // Model the same trusted click-only activation boundary as the untouched pixel.js listener.
  doc.addEventListener('click',e=>{if(e.isTrusted && !requestPermission) requestPermission++});
  const invoke=(kind,target=base,details={})=>{const e={target,clientX:215,clientY:300,isPrimary:true,isTrusted:true,button:0,detail:1,pointerType:'touch',pointerId:1,timeStamp:++clock,...details};for(const f of [...(handlers[kind]??[])]) f(e)};
  const flushTimers=()=>{while(timers.length)timers.shift()()};
  if(activate && before){invoke('pointerdown',backdrop?toolbar:base);invoke('click',backdrop?toolbar:base,rejectedGesture?{isTrusted:false}:{})}
  vm.runInContext(src,sandbox); for(const f of tasks) f(); await next();
  assert.ok(requests>=3 && frames.length,'overlay initialized: '+city);
  const frame=()=>frames.shift()();
  frame();
  const idle=window.nishioGotouchiCards.state().got.slice();
  if(cameraSwap) {
    const mark=window.nishioGotouchiCards.tapBoxes().find(x=>x.file==='one.png').box;
    const cell={clientX:(mark[0]+mark[2])/2,clientY:(mark[1]+mark[3])/2};
    invoke('pointerdown',base,cell);
    const other=window.nishioGotouchiCards.tapBoxes().find(x=>x.file==='two.png').box;
    cam=cell.clientX-(other[0]+other[2])/2; camY=cell.clientY-(other[1]+other[3])/2;frame();
    const now=window.nishioGotouchiCards.tapBoxes();
    assert.equal(window.nishioGotouchiCards.tapPick(now,cell.clientX,cell.clientY),'two.png','fixture must shift another card into the pointer');
    invoke('click',base,cell);
  } else if(activate && !before){invoke('pointerdown',backdrop?toolbar:base);if(swipe)invoke('pointermove',base,{clientX:250});invoke('click',backdrop?toolbar:base,rejectedGesture?{isTrusted:false}:{})}
  let beforeLocal;
  if(worldArrow) {
    world.worldMode=true; flushTimers(); frame();
    world.worldMode=false; frame(); frame();
    beforeLocal=window.nishioGotouchiCards.state().got.length;
    invoke('pointerdown',base);invoke('click',base);
  }
  if(moved) world.roll.x=1;
  if(keyMove) {invoke('keydown',base,{key:'ArrowRight'}); world.roll.x=3.1}
  if(tiltMove) {isTilt=true; world.roll.x=3.1}
  if(autoMove) world.roll.x=3.1;
  flushTimers();
  frame(); frame();
  return {idle,beforeLocal,got:[...window.nishioGotouchiCards.state().got],saved:[...writes.values()].at(-1)?.got,requestPermission};
}
(async()=>{
  const results=await Promise.all(cities.map(async c=>({c,early:await scene(c,{before:true}),ready:await scene(c),idle:await scene(c,{activate:false,placeNear:true}),toolbar:await scene(c,{backdrop:true,before:true}),fake:await scene(c,{rejectedGesture:true}),done:await scene(c,{doneBanner:true}),swipe:await scene(c,{swipe:true}),none:await scene(c,{noMark:true,before:true}),camera:await scene(c,{cameraSwap:true}),world:await scene(c,{worldArrow:true}),key:await scene(c,{activate:false,keyMove:true}),tilt:await scene(c,{activate:false,tiltMove:true}),settle:await scene(c,{activate:false,autoMove:true}),coverMove:await scene(c,{activate:false,keyMove:true,covered:true}),ret:await scene(c,{saved:['existing.png'],before:true})})));
  const failures=[];
  function check(c,name,fn){try{fn();}catch(e){failures.push(c+' '+name+': '+e.message)}}
  for(const {c,early,ready,idle,toolbar,fake,done,swipe,none,camera,world,key,tilt,settle,coverMove,ret} of results) {
    check(c,'early tap',()=>assert.equal(early.got.length,1));
    check(c,'album storage',()=>assert.equal(early.saved?.length,1));
    check(c,'only visible nearby file',()=>assert.deepEqual(ready.got,['one.png']));
    check(c,'click not cancelled',()=>assert.equal(ready.requestPermission,1));
    check(c,'stationary load',()=>assert.equal(idle.got.length,0));
    check(c,'toolbar',()=>assert.equal(toolbar.got.length,0));
    check(c,'synthetic click',()=>assert.equal(fake.got.length,0));
    check(c,'swipe returns to its origin',()=>assert.equal(swipe.got.length,0));
    check(c,'completion banner',()=>assert.equal(done.got.length,0));
    check(c,'starter badge fallback',()=>assert.equal(none.got.length,1));
    check(c,'returning album',()=>assert.deepEqual(ret.got,['existing.png']));
    check(c,'pointerdown file survives camera shift',()=>assert.deepEqual(camera.got,['one.png']));
    check(c,'world arrow not carried back',()=>assert.equal(world.beforeLocal,0));
    check(c,'new local tap after world works',()=>assert.equal(world.got.length,1));
    check(c,'keyboard contact collects a single card',()=>assert.equal(key.got.length,1));
    check(c,'tilt contact collects a single card',()=>assert.equal(tilt.got.length,1));
    check(c,'startup reposition without input does not grant',()=>assert.equal(settle.got.length,0));
    check(c,'keyboard contact behind modal does not grant',()=>assert.equal(coverMove.got.length,0));
    console.log(c + ': 18 startup checks completed');
  }
  if(failures.length) throw Error(failures.join('\n'));
})().catch(e=>{console.error(e.message);process.exit(1)});
