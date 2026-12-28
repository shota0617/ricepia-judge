#!/usr/bin/env python3
"""かおりちゃん（にしおさんぽGOの米粒）の公式の絵を作る道具。

絵のもと（全部、店のゲームの中にある手描きの絵。AIの画像は使わない）:
  nishio-go/art/rice.png（体と顔）  nishio-go/rice-henshin.png（かぶりもの8つ）  nishio-go/art/intro/*.png（西尾の景色12枚）
描き方はゲーム（nishio-go/pixel.js の riceBallInit・drawRiceBall）と同じ。形と顔は変えない。

使い方:
  npm i --prefix /tmp/kf @fontsource/dotgothic16     （文字の形。1回だけ）
  python3 kaori_e.py --game リポジトリのmain --font /tmp/kf 注文.json 出す先フォルダ
  注文.json は [{...}, ...]。1つの注文:
    name  ファイル名
    kind  post（1080×1080）／story（1080×1920）／sticker（透明。文字なし）／nurie（ぬりえ A4たて 1240×1754）
    scene autumn beach castle hydrangea island lantern matcha paddy sunflower teafield train unagi のどれか
    x     景色を切り取る場所 0〜1（まん中は0.5）
    hat   なし "" ／ castle かぶと matcha お茶の葉 sea 船の帽子 jinja えぼし station 駅の帽子 shop はちまき food コック machi さんぽ帽
    pose  stand ／ hop ／ left ／ right
    face  smile ／ happy ／ blink（いつも笑顔。ほかの顔は作れない）
    size  体の大きさ 0.5〜1.2（ふつう 1）
    side  left ／ center ／ right（立つ場所）
    text  せりふ。2行まで、1行14字まで（改行は \\n）
はみ出しや決まりちがいは、作らずに止まる。
"""
import argparse, base64, glob, json, os, sys, pathlib
SCENES = 'autumn beach castle hydrangea island lantern matcha paddy sunflower teafield train unagi'.split()
HATS = 'castle matcha sea jinja station shop food machi'.split()
POSES = {'stand': (0, 1, 1, 0), 'hop': (-.08, .95, 1.06, .16), 'left': (-.2, 1, 1, 0), 'right': (.2, 1, 1, 0)}
SIZE = {'post': (1080, 1080), 'story': (1080, 1920), 'sticker': (1000, 1000), 'nurie': (1240, 1754)}
JS = r'''
const load=s=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>j('絵が読めない');i.src=s});
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const TONE=[[178,182,192],[208,211,219],[231,232,234],[246,245,239],[252,251,247],[255,255,255]],MILK=[236,237,236],CORE=[251,250,246];
const nrm=v=>{const n=Math.hypot(...v);return v.map(c=>c/n)},LI=nrm([-.5,-.7,.75]),HF=nrm([LI[0],LI[1],LI[2]+1]);
const FCOL={E:[14,14,14],P:[246,160,176],R:[184,52,64],T:[240,124,140],W:[255,255,255]};
const PARTS={shut:'E 0,2 1,2 7,2 8,2',arcUp:'E -1,1 0,0 1,0 2,1 6,1 7,0 8,0 9,1',cheeks:'P -2,3 -1,3 -2,4 -1,4 11,3 12,3 11,4 12,4',smile:'E 1,4 2,5 3,5 4,5 5,5 6,5 7,4',
 open:'E 1,4 2,4 3,4 4,4 5,4 6,4 7,4 1,5 7,5 2,6 6,6 3,7 4,7 5,7|R 2,5 3,5 4,5 5,5 6,5|T 3,6 4,6 5,6'},SET={blink:'shut cheeks smile',happy:'arcUp cheeks open'};
let R;
async function init(src){
  const im=await load(src),N=im.height/2,c=cvs(N,N),g=c.getContext('2d');g.drawImage(im,0,0,N,N,0,0,N,N);
  const sd=g.getImageData(0,0,N,N).data,face=cvs(N,N),fg=face.getContext('2d'),gd=fg.createImageData(N,N);
  let L=N,Rr=-1,T=N,B=-1,ex=N,ey=N;
  for(let i=0;i<N*N;i++){const r=sd[i*4],q=sd[i*4+1],b=sd[i*4+2];if(!sd[i*4+3]||(r===26&&q===26&&b===26))continue;const x=i%N,y=(i-x)/N;
    if((r===14&&q===14&&b===14)||(r===246&&q===160&&b===176))gd.data.set([r,q,b,255],i*4);
    if(r===14&&q===14&&b===14&&(y<ey||(y===ey&&x<ex))){ey=y;ex=x}
    L=Math.min(L,x);Rr=Math.max(Rr,x);T=Math.min(T,y);B=Math.max(B,y)}
  for(const dx of[0,7])gd.data.set([255,255,255,255],(ey*N+ex+dx)*4);
  fg.putImageData(gd,0,0);const faces={smile:face};
  for(const[k,p]of Object.entries(SET)){const cc=cvs(N,N),h=cc.getContext('2d'),d=h.createImageData(N,N);
    for(const a of p.split(' '))for(const run of PARTS[a].split('|')){const[col,...pt]=run.split(' ');for(const q of pt){const[dx,dy]=q.split(',').map(Number);d.data.set([...FCOL[col],255],((ey+dy)*N+ex+dx)*4)}}
    h.putImageData(d,0,0);faces[k]=cc}
  R={N,faces,gx:(L+Rr+1)/2,gy:(T+B+1)/2,a:(Rr-L+1)/2,b:(B-T+1)/2,nx:Rr+1.5,ny:T+(B-T)*.2+.5,nr:(Rr-L)*.26,line:0};
}
// 体の形：だ円から胚芽のくぼみを引き、絵の1点ぶんぼかす（ゲームと同じ値）
function soft(F){if(R['s'+F])return R['s'+F];const pd=3,M=(R.N+2*pd)*F,A=R.a,Bv=R.b-.1,nr=R.nr*.96,a0=new Float32Array(M*M),a1=new Float32Array(M*M),out=new Float32Array(M*M),rad=F*3,K=[];
  for(let q=-rad;q<=rad;q++)K.push(Math.exp(-q*q/(2*F*F)));const ks=K.reduce((x,y)=>x+y,0);
  for(let y=0;y<M;y++)for(let x=0;x<M;x++){const X=(x+.5)/F-pd,Y=(y+.5)/F-pd;a0[y*M+x]=((X-R.gx)/A)**2+((Y-R.gy)/Bv)**2<1&&(X-R.nx)**2+(Y-R.ny)**2>nr*nr?1:0}
  for(let y=0;y<M;y++)for(let x=0;x<M;x++){let t=0;for(let q=-rad;q<=rad;q++){const v=x+q;if(v>=0&&v<M)t+=K[q+rad]*a0[y*M+v]}a1[y*M+x]=t/ks}
  for(let y=0;y<M;y++)for(let x=0;x<M;x++){let t=0;for(let q=-rad;q<=rad;q++){const v=y+q;if(v>=0&&v<M)t+=K[q+rad]*a1[v*M+x]}out[y*M+x]=t/ks}
  return R['s'+F]={M,F,pd,out}}
function rice(dst,X,Y,u,th,sx,sy,mood,flat){
  const S=Math.ceil(46*u),cv=cvs(S,S),g=cv.getContext('2d'),im=g.createImageData(S,S),d=im.data,s0=soft(8),c=Math.cos(th),s=Math.sin(th),A=R.a,Bb=R.b,Cc=R.a*.88,w1=Math.min(.6,.4/u),w2=Math.min(.3,.24/u);
  const at=(px,py)=>{const x=(R.gx+px+s0.pd)*s0.F-.5,y=(R.gy+py+s0.pd)*s0.F-.5,i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,G=(p,q)=>p<0||q<0||p>=s0.M||q>=s0.M?0:s0.out[q*s0.M+p];return(G(i,j)*(1-a)+G(i+1,j)*a)*(1-b)+(G(i,j+1)*(1-a)+G(i+1,j+1)*a)*b};
  for(let j=0;j<S;j++)for(let i=0;i<S;i++){const ux=(i+.5-S/2)/(u*sx),uy=(j+.5-S/2)/(u*sy),px=c*ux+s*uy,py=-s*ux+c*uy,f=at(px,py),k=(j*S+i)*4;if(!f)continue;
    const ao=Math.min(1,Math.max(0,(f-.16)/w2+.5)),ab=Math.min(1,Math.max(0,(f-.5)/w1+.5));if(ao<=0)continue;let r=26,q=26,bl=26;
    if(ab>0){let cr=255,cg=255,cb=255;if(!flat){const ex=px/A,ey=py/Bb,ez=Math.sqrt(Math.max(0,1-ex*ex-ey*ey));let nx=ex/A,ny=ey/Bb,nz=ez/Cc;const qx=R.gx+px-R.nx,qy=R.gy+py-R.ny,qd=Math.hypot(qx,qy),nb=Math.min(1,Math.max(0,R.nr+1.6-qd));
      if(nb>0){const n0=Math.hypot(nx,ny,nz)||1;nx=nx/n0*(1-nb)-qx/(qd||1)*.8*nb;ny=ny/n0*(1-nb)-qy/(qd||1)*.8*nb;nz=nz/n0*(1-nb)+.6*nb}
      let wx=c*nx-s*ny,wy=s*nx+c*ny;const nn=Math.hypot(wx,wy,nz);wx/=nn;wy/=nn;const wz=nz/nn,dif=Math.max(0,wx*LI[0]+wy*LI[1]+wz*LI[2]),sp=Math.max(0,wx*HF[0]+wy*HF[1]+wz*HF[2])**28;
      const tf=Math.min(4,Math.max(0,(.28+.76*dif-.34)/.16)),t0=Math.min(3,Math.floor(tf)),tt=tf-t0,T0=TONE[t0],T1=TONE[t0+1],sh=Math.min(1,Math.max(0,(sp-.35)/.35));
      const e1=(ex-.38)/.075,e2=(ex+.38)/.075,st=(Math.exp(-e1*e1)+Math.exp(-e2*e2))*Math.max(0,1-ey*ey*1.15)*.055*(1-nb),rim=(1-ez)**3*.35*(1-nb),co=ez*ez*.14*(1-nb);
      const mix=n=>{let v=T0[n]+(T1[n]-T0[n])*tt;v+=(MILK[n]-v)*rim+(CORE[n]-v)*co;v*=1-st;return v+(255-v)*sh};cr=mix(0);cg=mix(1);cb=mix(2)}
      const al=ab+ao*(1-ab);r=(cr*ab+26*ao*(1-ab))/al;q=(cg*ab+26*ao*(1-ab))/al;bl=(cb*ab+26*ao*(1-ab))/al}
    d[k]=r;d[k+1]=q;d[k+2]=bl;d[k+3]=255*ao}
  g.putImageData(im,0,0);dst.drawImage(cv,X-S/2,Y-S/2);
  dst.save();dst.translate(X,Y);dst.scale(sx,sy);dst.rotate(th);dst.imageSmoothingEnabled=false;
  if(flat){const t=cvs(R.N,R.N),h=t.getContext('2d');h.drawImage(R.faces[mood],0,0);const z=h.getImageData(0,0,R.N,R.N);for(let i=0;i<z.data.length;i+=4)if(z.data[i]>100)z.data[i+3]=0;h.putImageData(z,0,0);dst.drawImage(t,-R.gx*u,-R.gy*u,R.N*u,R.N*u)}
  else dst.drawImage(R.faces[mood],-R.gx*u,-R.gy*u,R.N*u,R.N*u);dst.restore();
}
function hat(dst,img,i,X,Y,u,th,sx,sy,flat){const w=R.a*2*1.2*u,h=w*24/32;let t=cvs(32,24),g=t.getContext('2d');g.drawImage(img,i*32,0,32,24,0,0,32,24);
  if(flat){const z=g.getImageData(0,0,32,24);for(let k=0;k<z.data.length;k+=4)if(z.data[k+3]&&z.data[k]+z.data[k+1]+z.data[k+2]>150)z.data.set([255,255,255,255],k);g.putImageData(z,0,0)}
  // 絵の下の空きを詰めて、頭にのせる
  const z=g.getImageData(0,0,32,24).data;let bt=0;for(let y=0;y<24;y++)for(let x=0;x<32;x++)if(z[(y*32+x)*4+3])bt=y+1;
  const drop=[.30,.12,.27,.24,.27,.44,.22,.27][i];
  dst.save();dst.translate(X,Y);dst.scale(sx,sy);dst.rotate(th);dst.imageSmoothingEnabled=false;dst.drawImage(t,-w/2-u*.9,-R.b*u-h*bt/24+R.b*2*u*drop,w,h);dst.restore()}
async function draw(o){
  const[W,H]=o.wh,c=cvs(W,H),g=c.getContext('2d'),flat=o.kind==='nurie',[th,sx,sy,up]=o.p;
  const bandH=o.kind==='post'?230:o.kind==='story'?330:0;
  if(o.kind==='post'||o.kind==='story'){const s=await load(o.sceneSrc),z=Math.ceil((H-bandH)/36),w=W/z,x0=Math.max(0,Math.min(80-w,o.x*80-w/2));g.imageSmoothingEnabled=false;g.drawImage(s,x0,0,w,36,0,0,W,36*z)}
  if(flat){g.fillStyle='#fff';g.fillRect(0,0,W,H)}
  const u=(o.kind==='post'?19:o.kind==='story'?25:o.kind==='nurie'?33:21)*o.size,X=o.kind==='sticker'||flat?W/2:W*({left:.3,center:.5,right:.7}[o.side]);
  const ground=o.kind==='sticker'?H*.93:flat?H*.8:H-bandH-(o.kind==='story'?90:46),Y=ground-R.b*u*sy-up*R.b*2*u;
  if(!flat&&o.kind!=='sticker'){g.fillStyle='rgba(20,30,40,.28)';g.beginPath();g.ellipse(X,ground,R.a*u*(1-up),u*1.5*(1-up),0,0,7);g.fill()}
  rice(g,X,Y,u,th,sx,sy,o.face,flat);if(o.hatI>=0)hat(g,await load(o.hatSrc),o.hatI,X,Y,u,th,sx,sy,flat);
  if(bandH){g.fillStyle='#fffdf3';g.fillRect(0,H-bandH,W,bandH);g.fillStyle='#1a1a1a';g.fillRect(0,H-bandH,W,8)}
  const L=(o.text||'').split('\n').filter(Boolean),fs=o.kind==='story'?72:66;
  if(L.length&&(bandH||flat)){g.fillStyle='#1a1a1a';g.font=(flat?70:fs)+'px DotGothic16';g.textAlign='center';g.textBaseline='middle';
    const lh=fs*1.32,cy=flat?H*.905:H-bandH/2+2;L.forEach((t,i)=>{if(g.measureText(t).width>W-90)throw'文字がはみ出す: '+t;g.fillText(t,W/2,cy+(i-(L.length-1)/2)*lh)})}
  if(flat){g.fillStyle='#1a1a1a';g.font='44px DotGothic16';g.textAlign='center';g.fillText('なまえ（　　　　　　　　　　　）',W/2,110)}
  const box=g.getImageData(0,0,W,H).data;if(o.kind==='sticker'){for(let x=0;x<W;x++)if(box[x*4+3]||box[((H-1)*W+x)*4+3])throw'上か下が切れる';for(let y=0;y<H;y++)if(box[y*W*4+3]||box[(y*W+W-1)*4+3])throw'横が切れる'}
  if(Y-R.b*u-(o.hatI>=0?R.b*u*.95:0)<0)throw'頭が切れる。sizeを小さく';
  return c.toDataURL('image/png')}
'''
def uri(p):
    return 'data:image/png;base64,' + base64.b64encode(pathlib.Path(p).read_bytes()).decode()
def check(o):
    def no(m): sys.exit(f"{o.get('name')}: {m}")
    o = {'kind': 'post', 'scene': 'paddy', 'x': .5, 'hat': '', 'pose': 'stand', 'face': 'smile', 'size': 1, 'side': 'center', 'text': '', **o}
    if not o.get('name') or '/' in o['name']: no('name が要る')
    if o['kind'] not in SIZE: no('kind がちがう')
    if o['scene'] not in SCENES: no('scene がちがう')
    if o['hat'] and o['hat'] not in HATS: no('hat がちがう')
    if o['pose'] not in POSES: no('pose がちがう')
    if o['face'] not in ('smile', 'happy', 'blink'): no('かおりちゃんは、いつも笑顔')
    if o['side'] not in ('left', 'center', 'right'): no('side がちがう')
    if not .5 <= o['size'] <= 1.2: no('size は 0.5〜1.2')
    ls = [t for t in o['text'].split('\n') if t]
    if len(ls) > 2 or any(len(t) > 14 for t in ls): no('せりふは2行、1行14字まで')
    return o
def main():
    a = argparse.ArgumentParser(); a.add_argument('order'); a.add_argument('out'); a.add_argument('--game', required=True); a.add_argument('--font', required=True); a = a.parse_args()
    from playwright.sync_api import sync_playwright
    G = pathlib.Path(a.game) / 'nishio-go'; os.makedirs(a.out, exist_ok=True)
    css = pathlib.Path(a.font) / 'node_modules/@fontsource/dotgothic16/files/dotgothic16-japanese-400-normal.woff2'
    lat = css.with_name('dotgothic16-latin-400-normal.woff2')
    f = lambda p: 'data:font/woff2;base64,' + base64.b64encode(p.read_bytes()).decode()
    orders = [check(o) for o in json.loads(pathlib.Path(a.order).read_text())]
    with sync_playwright() as p:
        exe = sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome'))
        b = p.chromium.launch(executable_path=os.environ.get('CH') or (exe[-1] if exe else None))
        pg = b.new_page()
        pg.set_content(f"<style>@font-face{{font-family:DotGothic16;src:url({f(css)})}}@font-face{{font-family:DotGothic16;src:url({f(lat)});unicode-range:U+0-FF}}</style><p style='font-family:DotGothic16'>あaA</p>")
        pg.evaluate("document.fonts.load('20px DotGothic16','あア米a1').then(()=>document.fonts.ready).then(()=>1)")
        pg.add_script_tag(content=JS); pg.evaluate('s=>init(s)', uri(G / 'art/rice.png'))
        for o in orders:
            o.update(wh=SIZE[o['kind']], p=POSES[o['pose']], sceneSrc=uri(G / f"art/intro/{o['scene']}.png"), hatSrc=uri(G / 'rice-henshin.png'), hatI=HATS.index(o['hat']) if o['hat'] else -1)
            try: d = pg.evaluate('o=>draw(o)', o)
            except Exception as e: sys.exit(f"{o['name']}: {str(e).splitlines()[0]}")
            q = pathlib.Path(a.out) / (o['name'] + '.png'); q.write_bytes(base64.b64decode(d.split(',')[1])); print('OK', q)
        b.close()
if __name__ == '__main__': main()
