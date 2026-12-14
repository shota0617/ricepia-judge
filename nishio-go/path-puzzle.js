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
  // 既存の絵と出典を使った寄り道限定版。写真の位置、訪問、通常の所持数には加えない。
  const journeys={
    nishio:["西尾のお茶めぐり", "Nishio_tea_plantations_2011-05_dot.png", "Inariyama_Tea_Garden_Park_ac_1__dot.png", "Aoi-Seicha-1_dot.png"],
    okazaki:["岡崎の城と寺", "Keep_tower_of_Okazaki_Castle_dot.png", "okazaki-4a739ebf02323bf968b3.webp", "okazaki-2ebfbdb1dac3ac9d1d84.webp"],
    anjo:["安城の緑めぐり", "Den_park3_dot.png", "Aichi_Jozanen_s_dot.png", "Anjo-Shimin-Gallery-1_dot.png"],
    hekinan:["碧南のまち歩き", "Abudefduf_sexfasciatus_Hekinan_1_dot.png", "Akashi_Park_-_panoramio_-_kcomiida_dot.png", "Saiho-ji_Hekinan_bell_ac_4_dot.png"],
    gamagori:["蒲郡の海辺へ", "gamagori-station_dot.png", "gamagori-takeshima_dot.png", "gamagori-aquarium_dot.png"],
    takahama:["高浜の駅めぐり", "takahama-minato-station_dot.png", "takahama-mikawa-takahama-station_dot.png", "takahama-yoshihama-station_dot.png"],
    kota:["幸田の駅めぐり", "kota-sangane-station_dot.png", "kota-station_dot.png", "kota-aimi-station_dot.png"],
  };
  const exploration=(treasures,explained)=>treasures>0 && !explained;
  function souvenirBook(id,storage) {
    const key='nsg_detours_v1:'+id;
    let found=[], temporary=false;
    function sync(){
      try {
        const rows=JSON.parse((storage || window.localStorage).getItem(key));
        if(Array.isArray(rows)) found=[...new Set(rows.filter(v=>typeof v==='string' && /^-?\d+,-?\d+$/.test(v)).concat(found))].slice(0,3);
      } catch { /* 読めないときは手元の記録で続ける */ }
    }
    sync();
    return {key,found:()=>found.slice(), temporary:()=>temporary, sync,
      add(p){
        sync();
        if(found.length===3 || found.includes(String(p))) return false;
        found.push(String(p));
        try { (storage || window.localStorage).setItem(key,JSON.stringify(found)); temporary=false; }
        catch { temporary=true; }
        return true;
      }
    };
  }
  function findDetour(here,guide,map,avoid,seen) {
    const busy=new Set([...avoid,...seen,...(guide||[]).map(String)]);
    let best=null, score=Infinity;
    search(here,map,5,n=>{
      if(n.d<2 || busy.has(String(n.p))) return;
      const exits=dirs.filter(([dx,dy])=>map.open(...n.p,dx,dy)).length;
      // 見つけられる範囲の行き止まりを優先。袋小路が無いときは脇道へ。
      const cost=(exits===1?0:5)+n.d+distance(here,n.p);
      if(cost<score){best=n.p;score=cost;}
    });
    return best;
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
      // 旗までの道をそのまま歩けばそろう。短い道でも穴のために最後の1マスを残す。
      // 同じマスへ別の道からも行けるので、幅優先探索の親ではなく、案内の曲がり角をたどる。
      const index=guide?.findIndex(p=>same(here,p)) ?? -1;
      if(index>=0) {
        const remaining=guide.length-index-1;
        const steps=Math.min(3, Math.max(1,remaining-(holding ? 0 : 1)));
        const route=[here];
        for(const next of guide.slice(index+1,index+1+steps)) {
          const prev=route[route.length-1];
          if(distance(prev,next)!==1 || !map.valid(...next) ||
             !map.open(...prev,next[0]-prev[0],next[1]-prev[1])) break;
          route.push(next);
        }
        while(route.length>1 && String(route[route.length-1])===avoid) route.pop();
        if(route.length>1) {
          path=route;
          target=route[route.length-1];
          return;
        }
      }
      target=options[0].p;
      path=pathTo(options[0]);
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
        // 名所データが遅れて届いたときも、歩き出す前に同じ道へ置き直す。
        if(same(last,here) && !fitted && choice!=='puzzle') clear();
        destination=end;
      }
      if(flagFirst() && !nearFlag) hint('puzzle');
      if (notice && now>=until) { notice=event=''; update(); }
      if (same(last,here) && (target || now<retry)) return;
      const say=(kind,text)=>{
        if(event==='win' && kind!=='win') return;  // 次のピースを拾っても宝箱の知らせは読み切れる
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
          // 帯を表示しない呼び出し元では、任意の通知先に個数を渡せる。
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
          if (!flagFirst() && unlock(here,map)) say('open','門が開いた！');
        } else place(here,guide,map,getAvoid?.(),previous);
        if (!target) retry=now+1000;
      }
      update();
    }
    function state() {
      return {toFlag:toFlag(),flagFirst:flagFirst(),assist:assist(),phase:phase(),fitted,holding,treasures,shape:shape(),target,decoy:null,gate,path,hidden};
    }
    // 先に旗に着いた場合も、最初の宝箱まで手本と金の点をそろえる。
    function arrive() {
      if(!treasures && (choice==='intro' || flagFirst() || !choice)) hint('puzzle');
    }
    return {tick,state,hint,arrive,refresh:update,pause(){last=null;hidden=true;}};
  }
  if (typeof module!=='undefined' && module.exports) { module.exports={create,findDetour,journeys,exploration,souvenirBook}; return; }

  const city=window.nsgAdventure?.state().city;
  const header=document.querySelector('header.bar');
  if (!header || !city) return;
  let book=souvenirBook(city), side=null, from=null, retrySide=0;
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
  // ふだんは手本だけ。詳しい説明は自分でヒントを選んだときに出す。
  let lastGoal='', explained=false, walkRoute=null;
  const toast=document.getElementById('toast');
  if(tilt && !tilt.hasAttribute('aria-label')) tilt.setAttribute('aria-label','かたむけて ころがす');
  if(toast) {
    // ほかの遊び方を勧める起動時の文だけを省く。保存や通信の警告は残す。
    const tagNotice=()=>{
      const text=toast.textContent;
      toast.toggleAttribute('data-walk-intro',/^(🎁 すぐ近くに たからばこ！|🌀 スマホを傾けて、迷路を 進もう)/.test(text));
      toast.toggleAttribute('data-walk-reward',/^(🏅|🎁|🎴|🏁|✨)/u.test(text));
    };
    tagNotice();
    new MutationObserver(tagNotice).observe(toast,{childList:true,characterData:true,subtree:true});
  }
  function display(title,progress,{goal,event,mark,fitted,treasures,shape,flagFirst}) {
    const line=goal==='maze'?'旗まで':fitted?'宝箱':goal==='fit'?'穴へ':'形合わせ';
    if(prizeUntil>performance.now()) return;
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
    if(kind==='win') explained=false;
    coach.hidden=!explained && kind!=='win';
    const id=goal+shape+fitted;
    if(id!==lastGoal){
      lastGoal=id;
      window.dispatchEvent(new Event('path-goal'));
    }
  }
  // 宝箱の獲得は帯の1か所だけに出す。
  let prizeUntil=0;
  let game=create(read(),save,display);
  const free=()=>exploration(game.state().treasures,explained);
  function sideStep(here,map,now) {
    const s=game.state(), prev=from;
    from=here;
    if(!s.treasures || book.found().length===3) {side=null;return;}
    if(side && same(side,here)){
      // ワープ・読み込み直後には渡さない。手前の道から実際に入ったときだけ。
      if(prev && distance(prev,here)===1 && map.open(...prev,here[0]-prev[0],here[1]-prev[1]) && book.add(here)){
        const count=book.found().length;
        prizeUntil=now+2600;
        coach.dataset.kind='rare';
        coach.firstChild.textContent=count===3?'寄り道 3枚完成！':'★ レアカード '+count+' / 3';
        coach.lastChild.textContent=journeys[city][0]+(book.temporary()?'（今回のみ）':'');
        coach.hidden=false;
      }
      side=null;
      retrySide=now+1500;
      return;
    }
    const busy=[String(s.gate),String(s.target),coinChest()];
    // 選んだ★へ歩いている途中に旗への道が引き直されても、その一枚は残す。
    if(side){
      const pixel=window.nishioPixel, goal=pixel?.tapGoal, k=pixel?.maze?.K;
      const chosen=goal && Math.floor(goal[0]/k)===side[0] && Math.floor(goal[1]/k)===side[1];
      if(distance(here,side)>6 || busy.includes(String(side)) ||
          (!chosen && walkRoute?.some(p=>same(p,side)))) side=null;
    }
    // ヒントの表示中も寄り道は続けられる。金の点で案内している道も空けておく。
    if(!side && now>=retrySide && coach.dataset.kind!=='win'){
      if(explained && s.assist==='puzzle') busy.push(...s.path.map(String));
      side=findDetour(here,walkRoute,map,busy,book.found());
      retrySide=now+1000;
    }
  }

  const help=document.createElement('dialog');
  help.id='pathHelp';
  help.hidden=true;
  help.setAttribute('role','dialog');
  help.setAttribute('aria-labelledby','pathHelpTitle');
  help.innerHTML=`
    <form method="dialog">
      <h2 id="pathHelpTitle">どこへ行く？</h2>
      <p>道をタップすると、そこまで進むよ。<br>同じ形を通ると、宝箱への門が開くよ。<br>最初の宝箱のあと、脇道の★でレアカードを集めよう。</p>
      <button value="maze"><b>旗までの道</b><span>水色の線をたどろう</span></button>
      <button value="puzzle"><b>パズルのヒント</b><span></span></button>
      <p class="path-count"></p>
      <details class="street-places"><summary>地図の場所を Google マップで見る</summary><div></div></details>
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
    const places=help.querySelector('.street-places');
    places.open=false;
    const links=places.querySelector('div');
    links.replaceChildren();
    for(const {name,lat,lng} of window.nsgMazePuzzle.places || []){
      if(!Number.isFinite(lat+lng)) continue;
      const a=document.createElement('a');
      a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(lat+','+lng);
      a.target='_blank';a.rel='noopener noreferrer';a.textContent=name+' ↗';
      links.appendChild(a);
    }
    places.hidden=!links.childElementCount;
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
    if(help.returnValue==='maze' || help.returnValue==='puzzle') {
      prizeUntil=0;
      explained=true;
      game.hint(help.returnValue);
    }
  };
  window.addEventListener('storage',e=>{
    if(e.key===book.key || e.key===null){
      if(e.newValue==null) book=souvenirBook(city);
      else book.sync();
      // 別タブで獲得した★は、立ち止まっている時も当たり判定ごと消す。
      const found=book.found();
      if(e.newValue==null || found.length===3 || found.includes(String(side))){
        side=null;
        retrySide=0;
        const index=hits.findIndex(hit=>hit.rare);
        if(index>=0) hits.splice(index,1);
      }
    }
    if(e.key===key || e.key===null) game=create(read(),save,display);
  });
  // 1マスの中心を実際の曲がった道に寄せる。印を押したら背後の名所を開かず、従来のタップ移動を使う。
  const hits=[];
  // 通り道にある印には旗の水色の道だけを引く。金の点は寄り道と宝箱専用。
  function onWalk(s) {
    return !explained && !s.gate && !!s.target &&
      (same(walkRoute?.[1],s.target) || same(walkRoute?.[2],s.target) || same(walkRoute?.[3],s.target));
  }
  function draw(ctx,ox,oy,T,K,snap,dpr) {
    hits.length=0;
    const s=game.state();
    if(s.hidden) return;
    // 旗を追う間、別の枝道にある印は案内しない。道の途中の形は通過で取得できる。

    const pos=([x,y])=>{
      const [a,b]=snap((x+.5)*K,(y+.5)*K);
      return [Math.round(ox+a*T),Math.round(oy+b*T)];
    };
    const size=Math.max(18*dpr,Math.min(34*dpr,T*K*.74));
    if(side){
      const [x,y]=pos(side);
      const mark={x,y,p:side,rare:true,w:Math.max(size*.62,19*dpr),h:Math.max(size*.7,21*dpr),size};
      hits.push(mark);paint(ctx,mark);
    }
    if(!s.target || (s.toFlag && !onWalk(s))) return;
    ctx.save();
    if (!free() && s.assist==='puzzle' && !onWalk(s)) {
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
  function paint(ctx,{x,y,size,shape,hole,chest,highlight,rare}) {
    ctx.save();
    ctx.translate(x,y);ctx.scale(size/20,size/20);
    const box=(color,a,b,w,h)=>{ctx.fillStyle=color;ctx.fillRect(a,b,w,h);};
    if(rare){
      box('#3a215e',-10,-13,20,26);box('#ffd665',-9,-12,18,24);
      box('#7235a2',-7,-10,14,20);box('#522483',-6,2,12,7);
      ctx.fillStyle='#ffed89';ctx.beginPath();
      for(let i=0;i<10;i++){
        const angle=Math.PI*i/5-Math.PI/2,r=i%2?3.2:7;
        ctx.lineTo(r*Math.cos(angle),r*Math.sin(angle));
      }
      ctx.fill();box('#fff',4,-9,2,2);box('#fff',-6,7,2,1);
      ctx.restore();return;
    }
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
  // 道路はゲームで通れる曲線そのもの。実在する道路の経路案内には使わない。
  function drawStreetPlan(ctx,C,rawAt,MZ_K,mzCurves,tx0,ty0,tx1,ty1,ox,oy,T) {
    ctx.save();
    const land = ['#e4efe0','#dceacc','#ebecf0','#b3dfbc','#c1e7c0','#90d1f5','#f9edcf',
      '#e9e8e4','#eeeef0','#efeee9','#e8e6eb','#efeeec','#eff1f2','#bfdbb6','#dbeacb','#bee2b8',
      '#e0ebbf','#e2e3e9','#faebd2','#dce7da','#eee8d5','#e4ebcf','#ebeae8'];
    for (let y=ty0;y<ty1;y++) for(let x=tx0;x<tx1;x++){
      const code=rawAt(x,y)&31, px=ox+x*T, py=oy+y*T;
      ctx.fillStyle=land[code] || '#ecedef';
      ctx.fillRect(px,py,T+0.5,T+0.5);
      if(code===C.B || code===C.I || code===C.T || code===C.Q){
        const inset=T*(code===C.B || code===C.I ? .04 : .14);
        ctx.fillStyle=code===C.I?'#cccdd9':'#d5d5d0';
        ctx.fillRect(px+inset,py+inset,T-2*inset,T-2*inset);
        ctx.fillStyle='#deded9';
        ctx.fillRect(px+inset+1,py+inset+1,T-2*inset-2,T-2*inset-3);
      }
    }
    const roads=new Path2D();
    for(let y=Math.floor(ty0/MZ_K)-1;y<=Math.ceil(ty1/MZ_K);y++){
      for(let x=Math.floor(tx0/MZ_K)-1;x<=Math.ceil(tx1/MZ_K);x++){
        const lines=mzCurves(x,y);
        if(!lines) continue;
        for(const line of lines){
          roads.moveTo(ox+line[0][0]*T,oy+line[0][1]*T);
          for(let i=1;i<line.length;i++) roads.lineTo(ox+line[i][0]*T,oy+line[i][1]*T);
        }
      }
    }
    ctx.lineCap='round';ctx.lineJoin='round';
    const width=T*1.22;
    ctx.strokeStyle='#b0bac5';ctx.lineWidth=width+Math.max(2,T*.13);ctx.stroke(roads);
    ctx.strokeStyle='#fff';ctx.lineWidth=width;ctx.stroke(roads);
    ctx.restore();
  }

  // 緯度経度がある名所と地図データの施設のみ。人物やゲーム内の報酬は地名にしない。
  function drawStreetNames(ctx,toTile,toLatLng,spots,pois,board,ox,oy,T,w,h,dpr) {
    const labels=[],seen=new Set(), places=[];
    const guideId=window.nishioGo?.guide?.id;
    function add(x,y,name,kind,priority) {
      if(!name || !Number.isFinite(x+y) || x<0 || y<0 || x>w || y>h) return;
      labels.push({x,y,name,kind,priority});
    }
    for(const s of spots){
      if(s.kind==='npc' || !Number.isFinite(s.lat) || !Number.isFinite(s.lng)) continue;
      const p=toTile(s.lat,s.lng);
      add(ox+p.x*T,oy+p.y*T,s.name,s.cat||s.kind,s.id && s.id===guideId ? 0:s.featured ? 1:2);
    }
    for(const [x,y,kind,name] of pois) add(ox+x*T,oy+y*T,name,kind,3);
    labels.sort((a,b)=>a.priority-b.priority);
    ctx.save();ctx.lineJoin='round';ctx.textBaseline='middle';ctx.textAlign='center';
    const limit=Math.min(9,Math.max(3,Math.floor(w*h/dpr/dpr/41000)));
    for(const {x,y,name,kind,priority} of labels){
      if(seen.has(name)) continue;
      const ink=priority===0?'#ae302b':kind==='station'?'#1759ab':kind==='park'?'#17653c':priority===3?'#824316':'#364c69';
      ctx.font='bold '+(priority<2?13:11)*dpr+'px system-ui,sans-serif';
      const title=Array.from(name).slice(0,13).join('')+(Array.from(name).length>13?'…':'');
      const half=ctx.measureText(title).width/2;
      const center=Math.max(half+19*dpr,Math.min(x+7*dpr,w-half-5*dpr));
      if(Math.abs(center-x-7*dpr)>half+3*dpr) continue;
      for(const mid of [y+T*.94,y-T*1.72]){
        if(!board(center,mid-8*dpr,title,null,ink)) continue;
        seen.add(name);
        const ll=toLatLng((x-ox)/T,(y-oy)/T);
        places.push({name,lat:ll.lat,lng:ll.lng});
        break;
      }
      if(seen.size>=limit) break;
    }
    window.nsgMazePuzzle.places=places;
    ctx.restore();
  }

  const coinChest=()=>window.nsgAdventure?.state().target;
  window.nsgMazePuzzle={
    drawStreetPlan, drawStreetNames, places:[],
    tick(x,y,guide,map,now){
      // 立ち止まっていても名所データの到着で旗への道が変わる。
      const routeChanged=guide!==walkRoute;
      walkRoute=guide;
      if(prizeUntil && now>=prizeUntil){prizeUntil=0;game.refresh();}
      game.tick(x,y,guide,map,now,coinChest);
      if(!same(from,[x,y]) || (side && routeChanged) || (!side && now>=retrySide)){
        sideStep([x,y],map,now);
        if(!side) retrySide=Math.max(retrySide,now+750);
      }
      if(coach.hidden && (explained || coach.dataset.kind==='win')) coach.hidden=false;
    },
    arrive(){game.arrive();},
    free, souvenir:()=>({title:journeys[city][0],files:journeys[city].slice(1),count:book.found().length,temporary:book.temporary(),side:side?.slice()}),
    // 地図と同じ大きさのカード層の上にも印を描き、裏に隠れないようにする。
    overCards(ctx){ for(const hit of hits) paint(ctx,hit); },
    guide(forHand=false){
      const s=game.state();
      if(s.hidden) return null;
      if(free() && walkRoute?.length>1) return 'maze';
      if(s.toFlag || (!forHand && onWalk(s))) return 'maze';
      if(s.assist==='puzzle' || (forHand && s.path.length>1)) return s.path;
      return null;
    },
    hit(x,y,clientX,clientY){
      // 上部の「◆ をタップ」を押した人も、道の同じ印へ。なぞりや長押しの判定は地図に任せる。
      if(!coach.hidden && ['pick','fit','chest'].includes(coach.dataset.kind)) {
        const r=coach.getBoundingClientRect();
        if(r.width && clientX>=r.left && clientX<=r.right && clientY>=r.top && clientY<=r.bottom) return game.state().target;
      }
      return hits.find(m=>Math.abs(x-m.x)<=m.w && Math.abs(y-m.y)<=m.h)?.p;
    },
    noticeActive(){
      return (!coach.hidden && ['win','rare'].includes(coach.dataset.kind)) ||
        document.getElementById('gcEarned')?.hidden===false ||
        (toast?.classList.contains('show') && toast.hasAttribute('data-walk-reward') && !toast.hasAttribute('data-walk-intro'));
    },
    draw,state:()=>game.state(),
    pause(){
      if(!coach.hidden) coach.hidden=true;
      hits.length=0;
      walkRoute=from=null;
      game.pause();
    },
    reset(){
      side=from=null;prizeUntil=retrySide=0;
      try {window.localStorage.removeItem(book.key);}catch {}
      book=souvenirBook(city);
      explained=false;
      coach.hidden=true;
      try {localStorage.removeItem(key);} catch { /* メモリーだけリセット */ }
      hits.length=0;
      game=create(null,save,display);
    }
  };
})();
