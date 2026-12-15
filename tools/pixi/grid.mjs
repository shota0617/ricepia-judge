// 地形を4×4マスのスプライトに分ける。画面外に出た分は、同じ大きさの新しい区画に回す。
export const SIDE=4;
export function createGrid({make,drop,paint,place,render}) {
  const blocks=new Map(), offset=[0,0];
  let last=null, dirty=false;
  function invalidate(tx,ty) {
    const block=blocks.get(Math.floor(tx/SIDE)+','+Math.floor(ty/SIDE));
    if(block) block.dirty=dirty=true;
  }
  function clear(){
    for(const b of blocks.values()) drop(b);
    blocks.clear();
    last=null;
  }
  function draw(frame) {
    const {x,y,width,height,t,version,phase}=frame;
    const size=SIDE*t;
    const left=Math.floor(-x/size), right=Math.ceil((width-x)/size);
    const top=Math.floor(-y/size), bottom=Math.ceil((height-y)/size);
    const count=(right-left)*(bottom-top);
    // 背景と組み立て用の面の合計。大きすぎる画面では従来の描き方に任せる。
    if (![x,y,width,height,t].every(Number.isSafeInteger) || width<=0 || height<=0 ||
        t<16 || size>1024 || width>4096 || height>4096 || count>512 ||
        width*height+count*size*size>10000000) {clear(); return false;}
    if(last && t!==last.t) clear();
    // 画面の端の区画もまるごと合成する。区画内の移動なら転送位置をずらすだけ。
    // 面の大きさはカメラ移動で変えず、大画面では余白を確保せずに合成する。
    const paddedW=(Math.ceil(width/size)+1)*size, paddedH=(Math.ceil(height/size)+1)*size;
    const padded=paddedW<=4096 && paddedH<=4096 && paddedW*paddedH<=5000000;
    const originX=padded ? -left*size : x, originY=padded ? -top*size : y;
    offset[0]=x-originX;offset[1]=y-originY;
    const move=!last || originX!==last.originX || originY!==last.originY || width!==last.width ||
      height!==last.height || right!==last.right || bottom!==last.bottom;
    const refresh=!last || version!==last.version;
    const changed=last ? phase^last.phase : 0;
    if(!move && !refresh && !dirty && !changed) return true;
    const pool=[];
    for(const [key,b] of blocks) {
      if(b.i<left || b.i>=right || b.j<top || b.j>=bottom){
        blocks.delete(key);
        pool.push(b);
      }
    }
    let redraw=move;
    for(let j=top;j<bottom;j++) for(let i=left;i<right;i++){
      const key=i+','+j;
      let b=blocks.get(key);
      const fresh=!b;
      if(fresh){
        b=pool.pop() || make(size);
        b.i=i; b.j=j;
        blocks.set(key,b);
      }
      if(fresh || refresh || b.dirty || (b.mask & changed)){
        b.dirty=false;
        b.mask=paint(b,i*SIDE || 0,j*SIDE || 0,frame);
        redraw=true;
      }
      if(move || fresh) place(b,originX+i*size,originY+j*size);
    }
    for(const b of pool) drop(b);
    if(redraw) render(padded ? paddedW : width,padded ? paddedH : height);
    dirty=false;
    last={originX,originY,right,bottom,width,height,t,version,phase};
    return true;
  }
  return {clear,draw,blocks,invalidate,offset};
}
