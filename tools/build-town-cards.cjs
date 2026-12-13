// 既存の名所ドットを主役にしたゲーム内の絵はがき。背景は架空の風景。
// リポジトリ直下で node tools/build-town-cards.cjs（Playwright、Chromium）
const fs = require('node:fs');
const { chromium } = require('playwright');
async function postcard({ city, sprite, index }) {
  const hero = new Image();
  hero.src = sprite;
  await hero.decode();
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const c = canvas.getContext('2d');
  c.imageSmoothingEnabled = false;
  function box(color,x,y,w,h) {
    c.fillStyle = color;
    c.fillRect(x,y,w,h);
  }
  let seed = 1321 + index * 601;
  function random(n) {
    seed = (seed*16807)%2147483647;
    return Math.floor(seed*n/2147483647);
  }
  const sea = city === 'gamagori', autumn = city === 'kota';
  const sky = ['#56b5ef','#7bcff6','#a0e4fa','#c9f1ff','#fff9cc'];
  sky.forEach((color,i)=>box(color,0,12*i,128,12));
  const sun = index%2 ? 22 : 106;
  for(let y=-8;y<=8;y++) {
    const r = Math.round(Math.sqrt(64-y*y));
    box('#ffea88',sun-r,16+y,2*r+1,1);
  }
  for(let i=0;i<4;i++) {
    const x = random(12)+i*33-6, y = (x < sun && x+28 > sun ? 28 : 6+random(20));
    box('#def5ff',x,y,28,3);
    for(let j=0;j<5;j++) {
      const h = random(6)+2;
      box('#fffef5',x+j*5,y-h,7,h+1);
    }
  }
  for(let x=0;x<128;x+=3) {
    const y = Math.round(44 + Math.sin(x/11+index)*4+Math.cos(x/6)*3)+random(2);
    box('#66a7ac',x,y,3,60-y);
    box('#397f87',x,y+6,3,60-y);
  }
  box(sea?'#37bacc':autumn?'#ecca63':'#93c776',0,54,128,74);
  for(let i=0;i<260;i++) box(sea?'#8ceded':autumn?'#fff294':'#c0e977',random(128),54+random(74),2+random(8),1);
  for(const x of [4,115]) {
    const y = 53+random(18);
    if (sea) {
      box('#17456d',x,y,9,2);
      for(let i=0;i<7;i++) box('#fffcef',x+7-i,y-8+i,i+1,1);
    } else {
      box('#865640',x+3,y,3,12);
      box('#386e52',x-3,y-8,16,11);
      box(autumn?'#ec7336':'#60aa54',x-2,y-12,14,11);
      box(autumn?'#ffb742':'#a9d557',x+1,y-14,8,6);
    }
  }
  // 透明な余白を除く。土台を含め、もとの縦横比を保つ。
  const tmp = document.createElement('canvas');
  tmp.width = hero.width; tmp.height = hero.height;
  const t = tmp.getContext('2d');
  t.drawImage(hero,0,0);
  const pixels = t.getImageData(0,0,tmp.width,tmp.height).data;
  let left=tmp.width, top=tmp.height, right=0, bottom=0;
  for(let y=0;y<tmp.height;y++) for(let x=0;x<tmp.width;x++) {
    if(!pixels[(y*tmp.width+x)*4+3]) continue;
    left=Math.min(left,x); top=Math.min(top,y); right=Math.max(right,x); bottom=Math.max(bottom,y);
  }
  const w=right-left+1, h=bottom-top+1;
  const scale=Math.min(112/w,94/h), dw=Math.round(w*scale), dh=Math.round(h*scale);
  c.drawImage(hero,left,top,w,h,Math.round((128-dw)/2),Math.round(70-dh/2),dw,dh);
  for(const x of [0,103]) for(let i=0;i<18;i++) {
    const xx=x+random(23), yy=114+random(13);
    box(sea?'#147695':'#287455',xx,yy,5,15);
    box(sea?'#4cb7b0':'#7fb83f',xx,yy,4,2);
    if(i%4===0) box(autumn?'#ff9643':'#fff7af',xx+1,yy-2,3,3);
  }
  return canvas.toDataURL().split(',')[1];
}
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
  try {
    const page = await browser.newPage();
    for (const city of ['gamagori','takahama','kota']) {
      const dir = city+'-go/';
      const cards = JSON.parse(fs.readFileSync(dir+'photodots.json','utf8'));
      for (const [index,card] of cards.entries()) {
        const png = fs.readFileSync('nishio-go/art/giant/'+card.file.replace(/_dot\.png$/,'.png'));
        const sprite = 'data:image/png;base64,' + png.toString('base64');
        const result = await page.evaluate(postcard, { city, index, sprite });
        fs.writeFileSync(dir+'photodots/'+card.file,Buffer.from(result,'base64'));
      }
      // ホーム画面と共有用にも、同じ絵はがきを使う。
      const app = JSON.parse(fs.readFileSync(city+'-go.webmanifest','utf8'));
      const art = cards.slice(0,3).map(card=>'data:image/png;base64,'+fs.readFileSync(dir+'photodots/'+card.file).toString('base64'));
      for (const size of [192,512,1200]) {
        const data = await page.evaluate(async ({size,app,art})=>{
          const canvas=document.createElement('canvas');
          canvas.width=size; canvas.height=size===1200 ? 630 : size;
          const c=canvas.getContext('2d');
          c.imageSmoothingEnabled=false;
          c.fillStyle=app.theme_color; c.fillRect(0,0,size,canvas.height);
          async function draw(i,x,y,w) {
            const image=new Image();
            image.src=art[i]; await image.decode();
            c.fillStyle='#fff8e3'; c.fillRect(x-6,y-6,w+12,w+12);
            c.drawImage(image,x,y,w,w);
          }
          if(size===1200) {
            c.textAlign='center';
            c.fillStyle='#ffdf85'; c.font='bold 32px sans-serif';
            c.fillText('三 河　／　迷 路 と 絵 パ ズ ル',600,70);
            c.fillStyle='white'; c.font='bold 92px sans-serif';
            c.fillText(app.name,600,186);
            for (let i=0;i<3;i++) await draw(i,66+i*364,248,340);
          } else await draw(1,size/16,size/16,size*7/8);
          return canvas.toDataURL().split(',')[1];
        },{size,app,art});
        fs.writeFileSync(dir+(size===1200?'ogp':'icon-'+size)+'.png',Buffer.from(data,'base64'));
      }
      console.log(city, cards.length);
    }
  } finally { await browser.close(); }
})();
