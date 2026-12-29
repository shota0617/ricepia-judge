// 迷路用の地名。地点は各市町の spots と、区画・landmarks.json の OpenStreetMap データから取る。
(function () {
  const ranks = new Map(['station','townhall','library','school','post','police','hospital',
    'bank','super','konbini','drug','fuel','cafe','food','shop','store'].map((k,i)=>[k,i]));
  const key = s => s.normalize('NFKC').replace(/\s/g,'').toLowerCase();
  const overlaps = (a,b) => a[0]<b[2] && a[2]>b[0] && a[1]<b[3] && a[3]>b[1];

  function plan({points,spots,guide,toTile,w,h,T,ox,oy,dpr,avoid,measure,hero,meters,reach=5}) {
    const labels=[], blocked=avoid.slice(), names=new Set(), groups=new Set(), candidates=[];
    const limit=Math.max(2,Math.min(7,Math.floor(w*h/(60000*dpr*dpr))));
    const add=(x,y,kind,name,rank)=>{
      const X=Math.round(ox+x*T), Y=Math.round(oy+y*T);
      if(!name || X<0 || X>w || Y<0 || Y>h) return;
      candidates.push({X,Y,kind,name,rank,dist:Math.abs(X-w/2)+Math.abs(Y-h/2)});
    };
    let nearest=null;
    for(const s of spots) {
      const p=toTile(s.lat,s.lng);
      const isGoal=s===guide || (guide && s.id===guide.id);
      const name=s.short||s.name, X=ox+p.x*T, Y=oy+p.y*T;
      if(hero && name) {
        const dx=hero.x-p.x, dy=hero.y-p.y, distance=Math.hypot(dx,dy)*meters;
        if(distance<2000 && (!nearest || distance<nearest.distance)) nearest={name,dx,dy,distance};
      }
      // 旗・輪・ランドマークの絵に小さな施設名をかぶせない。
      if(X>=0&&X<=w&&Y>=0&&Y<=h) {
        const r=isGoal ? Math.max(2*T,reach*T) : 1.45*T;
        blocked.push([X-r,Y-r,X+r,Y+r]);
      }
      add(p.x,p.y,'spot',name,isGoal ? -2 : -1);
    }
    for(const [x,y,k,name] of points) {
      if(ranks.has(k)) add(x,y,k,name,ranks.get(k));
    }
    candidates.sort((a,b)=>a.rank-b.rank || a.dist-b.dist || a.Y-b.Y || a.X-b.X || a.name.localeCompare(b.name));
    for(const {X,Y,kind,name,rank} of candidates) {
      const important=kind==='spot', group=rank>=12?'store':kind;
      if((!important && groups.has(group)) || names.has(key(name))) continue;
      const half=Math.ceil(measure(name)/2)+9*dpr;
      const dy=rank===-2 ? Math.max((reach+.45)*T,55*dpr)+16*dpr : important ? 1.5*T+16*dpr : 16*dpr;
      const height=important?13*dpr:10*dpr;
      if(half>Math.min(.46*w,110*dpr)) continue;
      // 固有の絵は残して上か下に名前を置く。小さな目印は実際の座標から動かさない。
      for(const sign of [-1,1]) {
        const x=Math.round(Math.max(half+3*dpr,Math.min(w-half-3*dpr,X)));
        if(Math.abs(x-X)>half*.75) continue;
        const y=Math.round(Y+sign*dy);
        const box=[x-half,y-height,x+half,y+height];
        if(!important) {
          box[1]=Math.min(box[1],Y-6*dpr);
          box[3]=Math.max(box[3],Y+6*dpr);
        }
        if(box[1]<6*dpr || box[3]>h-6*dpr || blocked.some(b=>overlaps(box,b))) continue;
        labels.push({name,kind,X,Y,x,y,box,goal:rank===-2});
        blocked.push([box[0]-10*dpr,box[1]-14*dpr,box[2]+10*dpr,box[3]+14*dpr]);
        groups.add(group); names.add(key(name));
        break;
      }
      if(labels.length>=limit) break;
    }
    // 近所の目印が画面外の時だけ、実座標から見た現在地を表示。道案内の矢印とは分ける。
    if(nearest && !names.has(key(nearest.name))) {
      const {name,dx,dy,distance}=nearest;
      const side=['東','南東','南','南西','西','北西','北','北東'][(Math.round(Math.atan2(dy,dx)*4/Math.PI)+8)%8];
      const text=distance<30 ? name+' 付近' : name+'の'+side+' 約'+Math.round(distance/10)*10+'m';
      const width=Math.ceil(measure(text))+20*dpr;
      if(width<w*.6 && h>180*dpr) {
        // 左下・右下。どちらも ふさがって いれば 少し 上へ
        for(const [left,up] of [[10*dpr,0],[w-10*dpr-width,0],[10*dpr,34*dpr],[w-10*dpr-width,34*dpr]]) {
          const box=[left,h-40*dpr-up,left+width,h-14*dpr-up];
          if(blocked.some(b=>overlaps(b,box))) continue;
          labels.push({name:text,kind:'spot',x:left+width/2,y:h-27*dpr-up,box});
          break;
        }
      }
    }
    return labels;
  }

  function draw(ctx,view) {
    const {dpr,w,T,ox,oy,avoid,path}=view;
    // 道案内・手本・主人公と左右の操作ボタンを優先する。
    avoid.push([0,0,62*dpr,65*dpr],[w-58*dpr,0,w,58*dpr]);
    // カードの 題・カードを 取った 知らせ・「なぞ」の 札にも 重ねない
    try {
      const cv=document.getElementById('pxCanvas'),r=cv.getBoundingClientRect(),k=w/r.width;
      const yoke=(l,t,rr,b)=>avoid.push([(l-r.left)*k,(t-r.top)*k,(rr-r.left)*k,(b-r.top)*k]);
      for(const m of window.nishioGotouchiCards.tapBoxes()) yoke(m.box[0],m.box[1],m.box[2],m.box[1]+(m.box[3]-m.box[1])*.2);
      for(const s of ['#gcGet.on','#nazoFab:not([hidden])']) { const e=document.querySelector(s),q=e&&e.getBoundingClientRect(); if(q&&q.width) yoke(q.left,q.top,q.right,q.bottom); }
      // 時の 景色（朝市・初日の出など）の 人や 店にも 重ねない
      const P=window.nishioPixel,L=window.nsgKeshiki,t=T/dpr;
      for(const p of (L?L.PLACES:[])) if(p.put&&p.when&&p.put.length<16&&p.when()) for(const m of p.put) {
        const q=P.tileToClient(m.x,m.y);
        if(q.x>r.left-t&&q.x<r.right+t&&q.y>r.top-t&&q.y<r.bottom+t) yoke(q.x-t*.9,q.y-t*1.1,q.x+t*.9,q.y+t*.5);
      }
    } catch(e) { /* よけられない だけ */ }
    for(const [cx,cy] of (path||[]).slice(0,40)) {
      const x=ox+(cx+.5)*T*view.cell,y=oy+(cy+.5)*T*view.cell;
      avoid.push([x-T*.65,y-T*.65,x+T*.65,y+T*.65]);
    }
    ctx.save();
    ctx.font='bold '+Math.round(12*dpr)+'px system-ui, sans-serif';
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
    const labels=plan({...view,measure:name=>ctx.measureText(name).width});
    for(const {name,kind,x,y,X,Y,box,goal} of labels) {
      if(kind==='spot'){
        ctx.fillStyle=goal?'#145abd':'#185272';
        ctx.strokeStyle='#fff';ctx.lineWidth=2*dpr;
        ctx.beginPath();
        const rect=[box[0],box[1]+dpr,box[2]-box[0],box[3]-box[1]-2*dpr];
        if(ctx.roundRect) ctx.roundRect(...rect,6*dpr); else ctx.rect(...rect);
        ctx.fill();ctx.stroke();ctx.fillStyle='#fff';
      } else {
        ctx.fillStyle=kind==='station'?'#165eb1':ranks.get(kind)<8?'#365777':'#8b4915';
        ctx.strokeStyle='#fff';ctx.lineWidth=2*dpr;
        ctx.beginPath();ctx.arc(X,Y,4*dpr,0,Math.PI*2);ctx.fill();ctx.stroke();
        ctx.lineWidth=4*dpr;ctx.strokeText(name,x,y);
      }
      ctx.fillText(name,x,y);
    }
    ctx.restore();
  }
  window.nsgLocalMap={plan,draw};
})();
