// 迷路の中で完結する形合わせ。通路の判定と門の開通は pixel.js に任せる。
(() => {
  'use strict';
  const dirs = [[1,0],[0,1],[-1,0],[0,-1]];
  const symbols = ['◆','●','▲'];
  const colors = ['#ff815e','#50e4ee','#ffda46'];
  const same = (p,q) => p && q && p[0]===q[0] && p[1]===q[1];
  const distance = (a,b) => Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);

  // 未読の区域、海、壁を除外。現在地から実際に転がって行けるマスだけを探す。
  function search(from, map, limit, visit) {
    const queue = [{p:from,parent:null,d:0}], seen = new Set([String(from)]);
    for(let i=0;i<queue.length && i<512;i++) {
      const node=queue[i];
      if (visit(node)) return node;
      if (node.d>=limit) continue;
      const [x,y]=node.p;
      for(const [dx,dy] of dirs) {
        const p=[x+dx,y+dy], key=String(p);
        if(seen.has(key) || !map.valid(...p) || !map.open(x,y,dx,dy)) continue;
        seen.add(key);
        queue.push({p,parent:node,d:node.d+1});
      }
    }
    return null;
  }
  function pathTo(node) {
    const out=[];
    for(let n=node;n;n=n.parent) out.push(n.p);
    return out.reverse();
  }
  function create(saved,save,display) {
    // 進捗だけを引き継ぎ、座標は再開した場所の迷路から選び直す。
    const number=(n,max)=>Number.isSafeInteger(n) && n>=0 && n<=max ? n : 0;
    let fitted=number(saved?.fitted,3), holding=fitted<3 && saved?.holding===true;
    let treasures=number(saved?.treasures,Number.MAX_SAFE_INTEGER);
    let last=null, target=null, decoy=null, gate=null, path=[], retry=0, hidden=true;
    const phase=()=>fitted===3?'chest':holding?'fit':'pick';
    const shape=()=> (treasures+fitted)%3;
    const persist=()=>save({fitted,holding,treasures});
    function clear() { target=decoy=gate=null; path=[]; retry=0; }
    // 旅コイン等の吹き出しで前の目標が遅れて出ないよう、帯でその場の結果を返す。
    let notice='', until=0;
    function update() {
      const mark=symbols[shape()];
      const title=fitted===3 ? (gate?'宝箱へ':'門を探そう') : holding ? mark+'の穴へ' : mark+'を拾う';
      display(title, notice || fitted+' / 3　宝'+treasures);
    }
    function place(here,guide,map,avoid,previous) {
      const options=[];
      search(here,map,4,n=>{ if(n.d) options.push(n); });
      if (!options.length) return;
      // 最初は行き先の道沿い。コインの宝箱・今来た方・米つぶのすぐ脇をできるだけ避ける。
      const ahead=guide?.slice(1,5) || [];
      const score=n=>Math.abs(n.d-2)*2 + (String(n.p)===avoid ? 12:0) +
        (previous && same(pathTo(n)[1],previous) ? 3:0) +
        (ahead.some(p=>same(p,n.p)) ? (holding ? 4 : -2) : 0);
      options.sort((a,b)=>score(a)-score(b));
      const best=options[0];
      target=best.p;
      path=pathTo(best);
      if (holding) {
        // 行き止まりでも正解を先に確保する。違う形を通り抜けても持ち物は減らない。
        const other=options.find(n=>distance(n.p,target)>=2 && n.d>=2 && String(n.p)!==avoid);
        decoy=other?.p || null;
      }
    }
    function unlock(here,map) {
      const door=search(here,map,24,({p:[x,y]})=>{
        for (const [dx,dy] of dirs) {
          const beyond=[x+dx,y+dy];
          if(same(beyond,here) || !map.unlock(x,y,dx,dy)) continue;
          gate=[x,y];
          target=beyond;
          return true;
        }
        return false;
      });
      if (door) path=pathTo(door).concat([target]);
      return !!door;
    }
    function tick(x,y,guide,map,now,getAvoid) {
      const here=[x,y];
      hidden=false;
      if (notice && now>=until) { notice=''; update(); }
      if (same(last,here) && (target || now<retry)) return;
      const say=text=>{ notice=text; until=now+1600; };
      const previous=last;
      last=here;
      // 初期配置・再開・ワープで取得しない。門は必ず入口から実際にまたぐ。
      const walked=previous && distance(previous,here)===1 &&
        map.open(...previous,x-previous[0],y-previous[1]);
      if (walked && same(target,here) && (!gate || same(previous,gate))) {
        if (gate) {
          treasures++;
          fitted=0;
          say('お宝 ＋1！');
        } else if (holding) {
          fitted++;
          holding=false;
          say('正解 '+fitted+' / 3');
        } else {
          holding=true;
          say(symbols[shape()]+'を拾った');
        }
        persist();
        clear();
      } else if (walked && same(decoy,here)) {
        say('別の形だよ');
      }
      if (target) {
        // 離れすぎたときは近くの道で続行。通常の移動では盤面を動かさない。
        const goal=gate || target;
        const node=search(here,map,gate?32:10,n=>same(n.p,goal));
        if (!node || (gate && !map.open(...gate,target[0]-gate[0],target[1]-gate[1]))) clear();
        else {
          path=pathTo(node);
          if(gate) path.push(target);
        }
      }
      if (!target) {
        if (fitted===3) {
          if (unlock(here,map)) say('門が開いた！');
        } else place(here,guide,map,getAvoid?.(),previous);
        if (!target) retry=now+1000;
      }
      update();
    }
    function state() {
      return {phase:phase(),fitted,holding,treasures,shape:shape(),target,decoy,gate,path,hidden};
    }
    return {tick,state,pause(){last=null;hidden=true;}};
  }
  if (typeof module!=='undefined' && module.exports) { module.exports={create}; return; }

  const city=window.nsgAdventure?.state().city;
  const header=document.querySelector('header.bar');
  if (!header || !['nishio','okazaki','anjo','hekinan'].includes(city)) return;
  const key='nsg_path_puzzle_v1:'+city;
  const info=document.createElement('div');
  info.id='pathQuest';
  info.setAttribute('role','status');
  info.innerHTML='<span></span><small></small>';
  header.insertBefore(info,header.querySelector('.home-btn, #howtoOpen'));
  function read() {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }
  function save(v) {
    try { localStorage.setItem(key,JSON.stringify(v)); } catch { /* この回は続けられる */ }
  }
  function display(title,progress) {
    if (info.firstChild.textContent!==title) info.firstChild.textContent=title;
    if (info.lastChild.textContent!==progress) info.lastChild.textContent=progress;
  }
  let game=create(read(),save,display);
  window.addEventListener('storage',e=>{
    if(e.key===key || e.key===null) game=create(read(),save,display);
  });
  // 1マスの中心を実際の曲がった道に寄せる。印を押したら背後の名所を開かず、従来のタップ移動を使う。
  const hits=[];
  function draw(ctx,ox,oy,T,K,snap,dpr) {
    hits.length=0;
    const s=game.state();
    if(s.hidden || !s.target) return;
    const pos=([x,y])=>{
      const [a,b]=snap((x+.5)*K,(y+.5)*K);
      return [Math.round(ox+a*T),Math.round(oy+b*T)];
    };
    const size=Math.max(16*dpr,Math.min(30*dpr,T*K*.69));
    ctx.save();
    if (s.gate) {
      ctx.lineJoin='round'; ctx.lineCap='round';
      ctx.beginPath();
      s.path.forEach((p,i)=>{const q=pos(p); if(i)ctx.lineTo(...q);else ctx.moveTo(...q);});
      ctx.setLineDash([1,8*dpr]);
      ctx.strokeStyle='#633811';ctx.lineWidth=7*dpr;ctx.stroke();
      ctx.strokeStyle='#ffdf4a';ctx.lineWidth=4*dpr;ctx.stroke();
      ctx.setLineDash([]);
    }
    function marker(p,shape,hole) {
      const [x,y]=pos(p);
      hits.push({x,y,p,w:size*.55,h:size*.5});
      ctx.save();
      ctx.translate(x,y);ctx.scale(size/20,size/20);
      const box=(color,a,b,w,h)=>{ctx.fillStyle=color;ctx.fillRect(a,b,w,h);};
      const color=colors[shape];
      box('#14233c',-9,-8,18,18);box('#14233c',-11,-6,22,14);
      box(hole?color:'#fffbe4',-8,-7,16,15);
      box(hole?color:'#fffbe4',-10,-5,20,11);
      if(s.gate) {
        box('#9d3713',-8,-5,16,12);box('#ffc329',-7,-4,14,10);
        box('#b74012',-5,-4,10,10);box('#ffe970',-7,-4,14,2);
        box('#421f26',-8,0,16,2);box('#fff9ac',-2,-1,4,5);box('#43202a',-1,0,2,2);
      } else {
        ctx.beginPath();
        if(shape===0) {ctx.moveTo(0,-6);ctx.lineTo(7,.5);ctx.lineTo(0,7);ctx.lineTo(-7,.5);}
        else if(shape===1) ctx.arc(0,.5,6.3,0,2*Math.PI);
        else {ctx.moveTo(0,-6);ctx.lineTo(7,6);ctx.lineTo(-7,6);}
        ctx.closePath();ctx.lineWidth=1.5;ctx.strokeStyle='#12243d';
        ctx.fillStyle=hole?'#132c45':color;ctx.fill();ctx.stroke();
        if(!hole) box('#fffdec',-2,-2,3,2);
      }
      ctx.restore();
    }
    if(s.decoy && !same(s.decoy,s.path[0])) marker(s.decoy,(s.shape+1)%3,true);
    if(!same(s.target,s.path[0])) marker(s.target,s.shape,s.holding);
    ctx.restore();
  }
  const coinChest=()=>window.nsgAdventure?.state().target;
  window.nsgMazePuzzle={
    tick:(...args)=>game.tick(...args,coinChest),
    hit(x,y){
      return hits.find(m=>Math.abs(x-m.x)<=m.w && Math.abs(y-m.y)<=m.h)?.p;
    },
    draw,state:()=>game.state(),pause(){hits.length=0;game.pause();},
    reset(){
      try {localStorage.removeItem(key);} catch { /* メモリーだけリセット */ }
      hits.length=0;
      game=create(null,save,display);
    }
  };
})();
