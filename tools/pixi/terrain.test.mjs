import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createGrid } from './grid.mjs';
function fake(){
  const seen=[],state={x:0,y:0,width:128,height:128,t:16,version:1,phase:0};
  let created=0,released=0,renders=0;
  const grid=createGrid({
    make:()=>{created++;return {};},
    drop:()=>released++,
    paint:(b,x,y)=>{seen.push([x,y]);return x===0&&y===0?1:0;},
    place:(b,x,y)=>{b.position=[x,y];},
    render:()=>renders++
  });
  return {grid,state,seen,get counts(){return [created,released,renders]}};
}
test('stationary frames reuse sprites, panning repaints only newly visible blocks',()=>{
  const {grid,state,seen}=fake();
  grid.draw(state); assert.equal(seen.length,4);
  seen.length=0; assert.equal(grid.draw(state),true); assert.equal(seen.length,0);
  state.x=-1;grid.draw(state);assert.deepEqual(seen,[[8,0],[8,4]]);
  seen.length=0;state.x=-2;grid.draw(state);assert.equal(seen.length,0);
  state.x=1;grid.draw(state);assert.deepEqual(seen,[[-4,0],[-4,4]]);
});
test('animate only matching blocks; changed data, zoom and resize invalidate',()=>{
  const f=fake(),{grid,state,seen}=f;grid.draw(state);
  state.phase=2;grid.draw(state);assert.deepEqual(f.counts,[4,0,1]);
  state.phase=3;grid.draw(state);assert.equal(seen.length,5);
  state.version++;grid.draw(state);assert.equal(seen.length,9);
  state.t=32;grid.draw(state);assert.equal(seen.length,10);
  state.width=256;grid.draw(state);assert.equal(seen.length,11);
  grid.clear();assert.equal(f.counts[0],f.counts[1]);
});
test('irrelevant or unusually large surfaces fall back without retaining sprites',()=>{
  const f=fake();f.grid.draw(f.state);
  for(const width of [0,8192,NaN]) assert.equal(f.grid.draw({...f.state,width}),false);
  assert.equal(f.counts[0],f.counts[1]);
});
test('seven cities share pixel.js, but only the four selected games load PixiJS',()=>{
  for(const id of ['nishio','hekinan','anjo','okazaki','gamagori','kota','takahama']){
    assert.match(readFileSync('../../'+id+'-go.html','utf8'),/nishio-go\/min\/pixel.js/);
  }
  const source=readFileSync('../../nishio-go/min/pixel.js','utf8');
  const gate=source.match(/function usePixiGround\(pathname, search\) \{[^}]*\}/);
  assert.ok(gate);
  const enabled=Function('return ('+gate[0]+')')();
  for(const id of ['nishio','hekinan','anjo','okazaki']){
    assert.equal(enabled('/'+id+'-go.html','?ed=city'),true);
    assert.equal(enabled('/'+id+'-go.html','?pixi=0'),false);
  }
  for(const id of ['gamagori','kota','takahama','other']){
    assert.equal(enabled('/'+id+'-go.html','?pixi=1'),false);
  }
  assert.ok(source.includes('usePixiGround(location.pathname, location.search)'));
  assert.ok(source.includes('pixi-terrain.js'));
  assert.ok(source.includes('drawTile(tx, ty, ox + tx * T'));
});
test('footprints only repaint the block containing the new step',()=>{
  const {grid,state,seen}=fake();
  state.x=1; grid.draw(state);seen.length=0;
  grid.invalidate(-1,3);grid.invalidate(-3,2);grid.invalidate(1000,1000);
  grid.draw(state);grid.draw(state);
  assert.deepEqual(seen,[[-4,0]]);
});
test('movement inside a block only shifts the composed background',()=>{
  const f=fake(), {grid,state}=f;
  state.x=-1;state.y=1;grid.draw(state);
  state.x=-17;state.y=31;grid.draw(state);
  assert.equal(f.counts[2],1);
  assert.deepEqual(grid.offset,[-17,-33]);
  assert.deepEqual(grid.blocks.get('0,0').position,[0,64]);
});
