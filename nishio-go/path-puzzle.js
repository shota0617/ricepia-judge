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
  function create(saved,save,display,float) {
    // 進捗だけを引き継ぎ、座標は再開した場所の迷路から選び直す。
    const number=(n,max)=>Number.isSafeInteger(n) && n>=0 && n<=max ? n : 0;
    // 旧版で1〜3組をはめた人は門から再開。お宝は実際に門を通った時だけ増やす。
    let fitted=Math.min(1,number(saved?.fitted,3)), holding=!fitted && saved?.holding===true;
    let treasures=number(saved?.treasures,Number.MAX_SAFE_INTEGER);
    let last=null, target=null, gate=null, path=[], retry=0, hidden=true;
    // 案内はこの場だけ。名所の行き先が変わったら通常の表示に戻す。
    let choice=!fitted ? 'intro' : '', destination=null;
    // hold：安城・碧南の 2つめ・3つめ（pixel.js の demoNextEd）。手本は 行き先への 道すじ なので、門は 開けず（宝箱への 寄り道を 出さない）旗を めざす 案内に そろえる
    let hold=false;
    // 最初の旗への途中でそろったら、引き返さずに旗のそばで門を開く。
    // 「パズルのヒント」を選んだ場合は今いる場所から宝箱へ進める。
    const flagFirst=()=>choice==='flagFirst';
    const toFlag=()=>choice==='maze' || flagFirst() || (!choice && !gate && !!destination);
    function assist() {
      if(choice==='maze') return 'maze';
      return path.length>1 && (choice==='puzzle' || choice==='intro' || gate) ? 'puzzle' : '';
    }
    function hint(mode) {
      if(flagFirst()) retry=0;
      choice=mode;
      notice=event='';
      update();
    }
    const phase=()=>fitted?'chest':holding?'fit':'pick';
    const shape=()=>treasures%symbols.length;
    const persist=()=>save({fitted,holding,treasures});
    function clear() {
      if (choice==='intro' && fitted) choice='';
      target=gate=null;
      path=[];
      retry=0;
    }
    // 旅コイン等の吹き出しで前の目標が遅れて出ないよう、帯でその場の結果を返す。
    let notice='', until=0, event='';
    function update() {
      const mark=symbols[shape()];
      let title=holding ? mark+'の穴へ' : mark+'を拾う';
      if(fitted) title=gate?'宝箱へ':'門を探そう';
      if(toFlag()) title='旗をめざす';
      const goal=toFlag() ? 'maze' : !target ? 'wait' : phase();
      display(title,notice || '宝箱 '+treasures+'個',{goal,event,mark,fitted,treasures,shape:shape(),flagFirst:flagFirst()});
    }
    function place(here,guide,map,avoid,previous) {
      const options=[];
      search(here,map,4,n=>{ if(n.d) options.push(n); });
      if (!options.length) return;
      // 最初は行き先の道沿い。コインの宝箱・今来た方・米つぶのすぐ脇をできるだけ避ける。
      const ahead=guide?.slice(1,5) || [];
      const score=n=>Math.abs(n.d-2)*2 + (String(n.p)===avoid ? 12:0) +
        (previous && same(pathTo(n)[1],previous) ? 3:0) +
        (ahead.some(p=>same(p,n.p)) ? -2 : 0);
      options.sort((a,b)=>score(a)-score(b));
      // 旗に向かう手本は通常3マス先。初回のピースと穴をその道に置く。
      const index=guide?.findIndex(p=>same(here,p)) ?? -1;
      const forward=index<0 ? [] : guide.slice(index+1,index+4);
      const along=choice==='intro' && forward.length===3 && guide.length>index+4 &&
        options.find(n=>same(n.p,forward[2]) && n.d===3 && String(n.p)!==avoid);
      const best=along || options[0];
      target=best.p;
      path=pathTo(best);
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
      const end=guide?.[guide.length-1];
      // 手本で約5回分（15マス）より遠い旗まで、宝箱を待たせない。
      const nearFlag=guide?.length>1 && guide.length<=16;
      if(end && !same(destination,end)) {
        if(flagFirst()) hint('puzzle');
        else if(choice==='maze' && destination) hint('');
        destination=end;
      }
      if(flagFirst() && !nearFlag) hint('puzzle');
      if (notice && now>=until) { notice=event=''; update(); }
      if (same(last,here) && (target || now<retry)) return;
      const say=(kind,text)=>{
        event=kind;
        notice=text;
        until=now+(kind==='win' || kind==='open' ? 2800 : 1600);
      };
      const previous=last;
      if(choice==='intro' && previous && distance(previous,here)>1) choice='';
      last=here;
      // 初期配置・再開・ワープで取得しない。門は必ず入口から実際にまたぐ。
      const walked=previous && distance(previous,here)===1 &&
        map.open(...previous,x-previous[0],y-previous[1]);
      if (walked && same(target,here) && (!gate || same(previous,gate))) {
        if (gate) {
          if(choice==='puzzle') choice='';
          treasures++;
          fitted=0;
          say('win','お宝 ＋1！');
          // 開けた瞬間に、迷路の中の小さな浮き表示でも「何をもらったか＋いまのお宝数」を出す（F3）。
          // 帯（コーチ）は案内と兼用で見落としやすい。流れは止めない・窓は出さない。
          if (typeof float==='function') float('🎁 お宝 ＋1！（お宝 '+treasures+'個）');
        } else if (holding) {
          if(choice==='intro' && !treasures && nearFlag) choice='flagFirst';
          fitted=1;
          holding=false;
          say('match','正解！');
        } else {
          holding=true;
          say('held',symbols[shape()]+'を拾った');
        }
        persist();
        clear();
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
        if (fitted) {
          if (!flagFirst() && !(hold && choice!=='puzzle') && unlock(here,map)) say('open','門が開いた！');
        } else place(here,guide,map,getAvoid?.(),previous);
        if (!target) retry=now+1000;
      }
      update();
    }
    function state() {
      return {toFlag:toFlag(),flagFirst:flagFirst(),choice,assist:assist(),phase:phase(),fitted,holding,treasures,shape:shape(),target,decoy:null,gate,path,hidden};
    }
    // 先に旗に着いた場合も、最初の宝箱まで手本と金の点をそろえる。
    function arrive() {
      if(!treasures && (choice==='intro' || flagFirst() || !choice)) hint('puzzle');
    }
    // 安城・碧南の 2つめ・3つめ（pixel.js の demoNextEd が 毎こま on を わたす）：手本の 指は 行き先への 道すじを 指す ので、
    // はじめの 案内（intro）の 金の 点と「◆をタップ」を やめて「旗をめざそう」に そろえ、そろっても 門は 開けない（宝箱への 寄り道を くり返して 2つめ まで 40秒 を こえた）。
    // ピースは 置いて 拾える まま。遊ぶ 人が えらんだ「パズルのヒント」（puzzle）・「旗までの道」（maze）・旗の 先の 宝箱（flagFirst）・もう 開いた 門は そのまま。on が false に なれば 前と 同じ
    function flag(on=true) {
      const was=hold;
      hold=!!on;
      if(hold && choice==='intro') hint('');
      else if(was!==hold) update();
    }
    return {tick,state,hint,arrive,flag,pause(){last=null;hidden=true;}};
  }
  if (typeof module!=='undefined' && module.exports) { module.exports={create}; return; }

  const city=window.nsgAdventure?.state().city;
  const header=document.querySelector('header.bar');
  if (!header || !city) return;
  const key='nsg_path_puzzle_v1:'+city;
  const info=document.createElement('button');
  info.type='button';
  info.id='pathQuest';
  info.setAttribute('aria-haspopup','dialog');
  info.setAttribute('aria-controls','pathHelp');
  info.innerHTML='<span></span><small></small>';
  header.insertBefore(info,header.querySelector('.home-btn, #howtoOpen'));
  function read() {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }
  function save(v) {
    try { localStorage.setItem(key,JSON.stringify(v)); } catch { /* この回は続けられる */ }
  }
  // 傾きボタンと音ボタンの間に、次の一手と宝箱までの進み具合を置く。
  const coach=document.createElement('div');
  coach.id='pathCoach';
  coach.hidden=true;
  coach.setAttribute('role','status');
  coach.setAttribute('aria-atomic','true');
  coach.innerHTML='<b></b><span></span>';
  document.getElementById('pxView').appendChild(coach);
  const tilt=document.getElementById('pxTilt');
  if(tilt && window.ResizeObserver) {
    new ResizeObserver(()=>{
      coach.style.setProperty('--tilt-edge',Math.max(8,tilt.offsetLeft+tilt.offsetWidth+6)+'px');
    }).observe(tilt);
  }
  // 西尾は本体で案内帯を測る。ほかの版は行き先や名所の数で高さが変わる。
  const sheet=document.getElementById('destination')?.closest('#sheet');
  if(sheet && window.ResizeObserver) {
    const measure=()=>{
      const edge=Math.ceil(window.innerHeight-sheet.getBoundingClientRect().top);
      document.body.style.setProperty('--walk-edge',Math.max(0,edge)+'px');
    };
    new ResizeObserver(measure).observe(sheet);
    window.addEventListener('resize',measure);
    measure();
  }
  let lastGoal='';
  function display(title,progress,{goal,event,mark,fitted,treasures,shape,flagFirst}) {
    const line=goal==='maze'?'旗まで':fitted?'宝箱':goal==='fit'?'穴へ':'形合わせ';
    if(info.firstChild.textContent!==line) info.firstChild.textContent=line;
    if(!info.lastChild.textContent) info.lastChild.textContent='ヒント';
    info.setAttribute('aria-label',title+'、'+progress+'。ヒントを開く');
    let action=mark+' をタップ';
    let sub='1組で宝箱';
    if(goal==='fit'){
      action=mark+' の穴をタップ';
      sub='同じ形に重ねよう';
    } else if(goal==='maze'){
      action='旗をめざそう';
      sub=flagFirst ? '正解！ 旗の先に宝箱' : '水色の線をたどる';
    } else if(goal==='chest'){
      action=event==='open' ? '門が開いた！' : '宝箱まであと少し';
      sub='宝箱をタップ';
    } else if(goal==='wait'){
      action='道を進もう';
      sub=fitted?'門を探そう':'旗をめざそう';
    }
    let kind=goal;
    if(event==='match' && goal==='wait'){
      kind='match';
      action='正解！';
      sub='道を進もう';
    } else if(event==='win'){
      kind='win';
      action='宝箱ゲット！';
      sub='お宝 '+treasures+'個';
    }
    if(coach.firstChild.textContent!==action || coach.lastChild.textContent!==sub){
      coach.dataset.kind=kind;
      coach.style.setProperty('--piece',colors[shape]);
      coach.firstChild.textContent=action;
      coach.lastChild.textContent=sub;
    }
    const id=goal+shape+fitted;
    if(id!==lastGoal){
      lastGoal=id;
      window.dispatchEvent(new Event('path-goal'));
    }
  }
  // 浮き表示は pixel.js の floatText（金の宝箱と同じ置き場）。無い版では帯だけ（今までどおり）
  const floatSay=text=>{ try { window.nishioPixel?.floatText?.(text); } catch { /* 出なくても遊びは続く */ } };
  let game=create(read(),save,display,floatSay);
  const help=document.createElement('dialog');
  help.id='pathHelp';
  help.hidden=true;
  help.setAttribute('role','dialog');
  help.setAttribute('aria-labelledby','pathHelpTitle');
  help.innerHTML=`
    <form method="dialog">
      <h2 id="pathHelpTitle">どこへ行く？</h2>
      <p>道をタップすると、そこまで進むよ。<br>パズルはあとまわしでも大丈夫。</p>
      <button value="maze"><b>旗までの道</b><span>水色の線をたどろう</span></button>
      <button value="puzzle"><b>パズルのヒント</b><span></span></button>
      <p class="path-count"></p>
      <button value="close">とじる</button>
    </form>`;
  document.body.appendChild(help);
  const mazeBtn=help.querySelector('[value="maze"]');
  const puzzleBtn=help.querySelector('[value="puzzle"]');
  info.onclick=()=>{
    const s=game.state();
    const mark=symbols[s.shape];
    const tip=s.gate ? '門を通って宝箱を取ろう' : s.holding ? mark+'の穴をタップしよう' : mark+'を拾って、同じ形の穴にはめよう';
    mazeBtn.disabled=!window.nishioPixel?.maze.routePath()?.[1] || s.hidden;
    puzzleBtn.disabled=(!s.path[1] && !s.flagFirst) || s.hidden;
    const waiting=s.fitted ? '正解！ 道を進んで門を探そう' : '迷路の道に出ると遊べるよ';
    puzzleBtn.lastElementChild.textContent=puzzleBtn.disabled ? waiting : s.flagFirst ? '今いる場所から宝箱へ向かう' : '金の点をたどって、'+tip;
    help.querySelector('.path-count').textContent='1組で門が開くよ　宝箱 '+s.treasures+'個';
    help.returnValue='';
    help.hidden=false;
    help.showModal();
  };
  help.onkeydown=e=>{
    // 窓の中で矢印を押しても、後ろの迷路を動かさない。
    if(e.key.startsWith('Arrow')) e.stopPropagation();
  };
  help.onclose=()=>{
    help.hidden=true;
    if(help.returnValue==='maze' || help.returnValue==='puzzle') game.hint(help.returnValue);
  };
  window.addEventListener('storage',e=>{
    if(e.key===key || e.key===null) game=create(read(),save,display,floatSay);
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
    const size=Math.max(18*dpr,Math.min(34*dpr,T*K*.74));
    ctx.save();
    if (s.assist==='puzzle') {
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
      const hit={x,y,p,w:size*.55,h:size*.5,size,shape,hole,chest:!!s.gate,
        highlight:p===s.target && s.assist==='puzzle'};
      hits.push(hit);
      paint(ctx,hit);
    }
    if(!same(s.target,s.path[0])) marker(s.target,s.shape,s.holding);
    ctx.restore();
  }
  function paint(ctx,{x,y,size,shape,hole,chest,highlight}) {
    ctx.save();
    ctx.translate(x,y);ctx.scale(size/20,size/20);
    const box=(color,a,b,w,h)=>{ctx.fillStyle=color;ctx.fillRect(a,b,w,h);};
    const color=colors[shape];
    if(highlight){
      // 金色の角飾りは色だけに頼らず、正しい穴を見つけられるようにする。
      for(const dx of [-1,1]) for(const dy of [-1,1]){
        ctx.save(); ctx.scale(dx,dy);
        box('#563519',8,9,7,4); box('#563519',11,6,4,6);
        box('#ffdf4a',9,10,5,2); box('#ffdf4a',12,7,2,4);
        ctx.restore();
      }
    }
    box('#14233c',-9,-8,18,18);box('#14233c',-11,-6,22,14);
    box(hole?color:'#fffbe4',-8,-7,16,15);
    box(hole?color:'#fffbe4',-10,-5,20,11);
    if(chest) {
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
  const coinChest=()=>window.nsgAdventure?.state().target;
  window.nsgMazePuzzle={
    tick(...args){
      game.tick(...args,coinChest);
      if(coach.hidden) coach.hidden=false;
    },
    arrive(){game.arrive();},
    flag(on){game.flag(on);},
    // 地図と同じ大きさのカード層の上にも印を描き、裏に隠れないようにする。
    overCards(ctx){ for(const hit of hits) paint(ctx,hit); },
    guide(forHand=false){
      const s=game.state();
      if(s.hidden) return null;
      if(s.toFlag) return 'maze';
      if(s.assist==='puzzle' || (forHand && s.path.length>1)) return s.path;
      return null;
    },
    hit(x,y,clientX,clientY){
      // 上部の「◆ をタップ」を押した人も、道の同じ印へ。なぞりや長押しの判定は地図に任せる。
      if(!coach.hidden && ['pick','fit','chest'].includes(coach.dataset.kind)) {
        const r=coach.getBoundingClientRect();
        if(clientX>=r.left && clientX<=r.right && clientY>=r.top && clientY<=r.bottom) return game.state().target;
      }
      return hits.find(m=>Math.abs(x-m.x)<=m.w && Math.abs(y-m.y)<=m.h)?.p;
    },
    draw,state:()=>game.state(),pause(){if(!coach.hidden) coach.hidden=true;hits.length=0;game.pause();},
    reset(){
      try {localStorage.removeItem(key);} catch { /* メモリーだけリセット */ }
      hits.length=0;
      game=create(null,save,display,floatSay);
    }
  };
})();
