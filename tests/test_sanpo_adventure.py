"""さんぽの旅。時計と保存先だけを置き換えて4市共通の処理を通す。"""
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]


def test_adventure():
    subprocess.run(['node', '-e', r"""
const assert = require('node:assert/strict'), vm = require('node:vm');
const src = require('node:fs').readFileSync('nishio-go/adventure.js','utf8');
let now = Date.parse('2026-12-13T23:59:59+09:00');
const data = new Map();
function game(id, blocked = false) {
  const window = {
    NSG_EDITION:{ id }, matchMedia:()=>({matches:false}), addEventListener(){},
    get localStorage() {
      if (blocked) throw Error('保存不可');
      return {getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
    }
  };
  vm.runInNewContext(src, {window, Date:{now:()=>now}});
  return window.nsgAdventure;
}
const path = Array.from({length:12},(_,i)=>[i,1]);
function walk(g,x) { g.step(3*x+1.5,4.5,3,path.slice(x),()=>{}); }
const g = game('shop');
walk(g,0);
assert.equal(g.state().city,'nishio');
assert.equal(g.state().line.length,5);
const goal = Number(g.state().target.split(',')[0]);
for (let x=1;x<=6;x++) {
  walk(g,x); walk(g,x);
  assert.equal(g.state().coins, x+(x>=goal ? 4 : 0));
}
assert.equal(g.state().menu,3);
assert.equal(g.state().target,null);
const again = game('nishio');
walk(again,0); walk(again,1);
assert.equal(again.state().coins,10);
assert.equal(again.state().target,null);
const other = game('okazaki');
walk(other,0); walk(other,8);
assert.equal(other.state().stamp,false);
assert.equal(other.state().coins,0);
now+=1000;
walk(g,6);
assert.equal(g.state().coins,0);
assert.ok(g.state().target);
assert.equal(g.state().menu,3);
assert.equal(g.state().stamp,true);
const h = game('hekinan', true);
walk(h,0); walk(h,1);
assert.equal(h.state().coins,1);
data.set('nsg_trip_v1:anjo','{');
const a = game('anjo');
walk(a,0); walk(a,1);
assert.equal(a.state().coins,1);
a.reset();
assert.equal(a.state().coins,0);
assert.equal(game('nishio').state().stamp,true);
assert.equal(new Set(path.concat(Array.from({length:500},(_,i)=>i)).map(i=>g.rank('photo'+i+'.png'))).size,4);
assert.equal(g.rank('foo.png'),again.rank('foo.png'));
const visits = {};
const G = {spots:[0,1,128].map(i=>({id:i,featured:true,lat:i,lng:0})),state:{visits}};
const tile = (x,y)=>({x,y});
assert.equal(g.regions(G,tile).length,2);
assert.equal(g.regions(G,tile).filter(a=>a.visited).length,0);
visits[1]={n:1};
assert.equal(g.regions(G,tile).filter(a=>a.visited).length,1);
"""], cwd=ROOT, check=True)


def test_coin_hop_only_on_fresh_road_coins():
    subprocess.run(['node', '-e', r"""
const assert = require('node:assert/strict');
const data = new Map();
global.window = {
  matchMedia:()=>({matches:false}), addEventListener(){},
  localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)}
};
require('./nishio-go/adventure.js');
const g = window.nsgAdventure;
const route = Array.from({length:12}, (_,x)=>[x,0]);
const walk = x => g.step(x*3+1.5,1.5,3,route.slice(x),()=>{});
assert.ok(!walk(0));
const chest = Number(g.state().target.split(',')[0]);
let n = 0;
for (let x=1; x<=7; x++) {
  const pickup = walk(x);
  if (x===chest) assert.ok(!pickup);
  else assert.equal(pickup,++n);
  assert.ok(!walk(x));
}
assert.equal(n,6);
assert.equal(g.state().coins,11);
g.reset(false);
assert.ok(!walk(0));
assert.ok(!walk(1));
assert.ok(!walk(5));
"""], cwd=ROOT, check=True)
