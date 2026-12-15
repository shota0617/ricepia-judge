"""7市町の寄り道。ゲームの手本・カードの座標・実際の訪問と分ける。"""
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def js(code):
    subprocess.run(["node", "-e", """
const assert = require("node:assert/strict");
const {findDetour, journeys, exploration, souvenirBook} = require("./nishio-go/path-puzzle.js");
""" + code], cwd=ROOT, check=True)


def test_choose_reachable_dead_end_never_on_goal_or_other_prizes():
    js("""
const route=[[0,0],[1,0],[2,0],[3,0]];
const tiles=route.concat([[1,1],[1,2],[3,1]]);
const map={valid(x,y){return tiles.some(([a,b])=>a===x&&b===y)},
  open(x,y,dx,dy){return this.valid(x+dx,y+dy)}};
const pick=(avoid,seen=[])=>findDetour([0,0],route,map,avoid,seen);
assert.deepEqual(pick([]),[1,2]);
assert.deepEqual(pick(['1,2'],['1,1']),[3,1]);
assert.equal(pick(['1,2','1,1'],['3,1']),null);
map.open=()=>false;
assert.equal(pick([]),null);
""")


def test_keep_first_hand_and_explicit_help_then_allow_exploration():
    js("""
assert.equal(exploration(0,false),false);
assert.equal(exploration(1,false),true);
assert.equal(exploration(1,true),false);
""")


def test_three_existing_illustrations_per_city_and_separate_progress():
    js("""
const fs=require("node:fs");
assert.deepEqual(Object.keys(journeys).sort(),['anjo','gamagori','hekinan','kota','nishio','okazaki','takahama']);
const store=new Map(), storage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
for(const [id,[theme,...items]] of Object.entries(journeys)){
  assert.ok(theme);
  assert.equal(new Set(items).size,3);
  const meta=require('./'+id+'-go/photodots.json');
  for(const f of items){
    assert.ok(meta.some(it=>it.file===f && it.name && it.license));
    assert.ok(fs.existsSync(id+'-go/photodots/'+f));
  }
  const book=souvenirBook(id,storage);
  assert.equal(book.found().length,0);
  for(let i=0;i<3;i++) {
    assert.equal(book.add([i,5]),true);
    assert.equal(book.add([i,5]),false);
  }
  assert.equal(book.add([3,5]),false);
  assert.deepEqual(souvenirBook(id,storage).found(),['0,5','1,5','2,5']);
}
assert.equal(store.size,7);
const bad=souvenirBook('kota',{getItem:()=>'{',setItem:()=>{throw Error()}});
assert.ok(bad.add([0,0]));
assert.equal(bad.found().length,1);
""")
