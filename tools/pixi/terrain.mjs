// PixiJS の CanvasRenderer で地面のスプライトを合成。元のキャンバスは入力・迷路・お米・写真用に維持する。
import {CanvasRenderer} from './node_modules/pixi.js/lib/rendering/renderers/canvas/CanvasRenderer.mjs';
import {CanvasSource} from './node_modules/pixi.js/lib/rendering/renderers/shared/texture/sources/CanvasSource.mjs';
import {Texture} from './node_modules/pixi.js/lib/rendering/renderers/shared/texture/Texture.mjs';
import {Container} from './node_modules/pixi.js/lib/scene/container/Container.mjs';
import {Sprite} from './node_modules/pixi.js/lib/scene/sprite/Sprite.mjs';
import {createGrid,SIDE} from './grid.mjs';

export async function createTerrain(paintTiles) {
  const renderer=new CanvasRenderer();
  await renderer.init({width:1,height:1,resolution:1,backgroundAlpha:0,antialias:false,
    skipExtensionImports:true,roundPixels:true});
  const scene=new Container();
  const grid=createGrid({
    make(size) {
      const resource=document.createElement('canvas');
      resource.width=resource.height=size;
      const source=new CanvasSource({resource,scaleMode:'nearest',resolution:1});
      const sprite=new Sprite(new Texture({source}));
      scene.addChild(sprite);
      const pen=resource.getContext('2d');
      pen.imageSmoothingEnabled=false;
      return {sprite,pen,hints:[]};
    },
    paint({sprite,pen,hints},tx,ty,frame) {
      pen.clearRect(0,0,pen.canvas.width,pen.canvas.height);
      hints.length=0;
      const mask=paintTiles(pen,tx,ty,SIDE,frame,hints);
      sprite.texture.source.update();
      return mask;
    },
    place({sprite},x,y) { sprite.position.set(x,y); },
    drop({sprite,pen}) {
      sprite.destroy({texture:true,textureSource:true});
      pen.canvas.width=pen.canvas.height=1;
    },
    render(width,height) {
      if(renderer.width!==width || renderer.height!==height) renderer.resize(width,height);
      renderer.render({container:scene,clear:true});
    }
  });
  return {
    invalidate:grid.invalidate,
    draw(ctx,frame,drawHint) {
      if(!grid.draw(frame)) {
        if(renderer.width!==1 || renderer.height!==1) renderer.resize(1,1);
        return false;
      }
      ctx.drawImage(renderer.canvas,grid.offset[0],grid.offset[1]);
      for(const b of grid.blocks.values()) for(const [x,y] of b.hints) drawHint(x,y,frame);
      return true;
    },
    destroy() {
      grid.clear();
      scene.destroy();
      renderer.destroy();
    }
  };
}
