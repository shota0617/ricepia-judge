"""迷路のピースは実際に通れるマスに置き、正しい門を通ったときだけ加算する。"""
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]


def run_js(test):
    subprocess.run(["node", "-e", """
const assert = require('node:assert/strict');
const {create} = require('./nishio-go/path-puzzle.js');
const messages = [], saves = [];
let now = 0, opened = false, loaded = true;
const map = {
  valid(x,y) { return loaded && Math.abs(x)<=5 && Math.abs(y)<=5; },
  open(x,y,dx,dy) {
    return this.valid(x,y) && this.valid(x+dx,y+dy) &&
      (!dx || Math.min(x,x+dx)!==3 || (opened && y===0));
  },
  unlock(x,y,dx,dy) {
    if (opened || x!==3 || y!==0 || dx!==1 || dy!==0) return false;
    opened=true; return true;
  }
};
function start(data) { return create(data,s=>saves.push(s),(_,line)=>messages.push(line)); }
let game = start(null);
function at(x,y,guide=[]) {
  game.tick(x,y,guide,map,now+=50);
  return game.state();
}
function follow() {
  const steps=game.state().path.slice(1);
  assert.ok(steps.length);
  for(const p of steps) at(...p);
  return game.state();
}
""" + test], cwd=ROOT, check=True)


def test_three_matches_and_gate():
    run_js("""
let s=at(0,0);
for(let i=0;i<3;i++) {
  assert.equal(s.phase,'pick');
  assert.equal(s.shape,i);
  s=follow();
  assert.equal(s.phase,'fit');
  assert.equal(opened,false);
  s=follow();
  assert.equal(s.fitted,i+1);
}
assert.equal(opened,true);
assert.deepEqual(s.gate,[3,0]);
assert.deepEqual(s.target,[4,0]);
assert.equal(at(5,0).treasures,0);
assert.equal(at(4,0).treasures,0); // 裏から
assert.equal(at(3,0).treasures,0);
assert.equal(at(4,0).treasures,1);
assert.equal(at(4,0).fitted,0);
assert.equal(saves.length,7);
assert.equal(saves.at(-1).holding,false);
""")


def test_wrong_shape_resume_and_pause():
    run_js("""
game=start({holding:true,fitted:1,treasures:3});
let s=at(0,0,[[0,0],[1,0],[2,0]]);
assert.notDeepEqual(s.target,[2,0]); // 行き先の道を進むだけではそろわない分岐
assert.ok(s.decoy);
const [x,y]=s.decoy;
at(x-Math.sign(x),y-(x?0:Math.sign(y)));
s=at(x,y);
assert.equal(s.holding,true);
assert.equal(s.fitted,1);
assert.match(messages.at(-1),/別の形/);
now+=1700;
at(x,y);
assert.equal(messages.at(-1),'1 / 3　宝3');
assert.equal(saves.length,0);
s=follow();
assert.deepEqual(saves.at(-1),{holding:false,fitted:2,treasures:3});
game=start(saves.at(-1));
s=at(1,0);
assert.equal(s.fitted,2);
game.pause();
assert.ok(game.state().hidden);
assert.equal(at(...s.target).holding,false);
assert.equal(saves.length,1);
""")


def test_unavailable_tiles_and_corrupt_progress():
    run_js("""
game=start({holding:1,fitted:4,treasures:-2});
loaded=false;
assert.equal(at(0,0).target,null);
loaded=true;
now+=1100;
const s=at(0,0);
assert.ok(s.target);
assert.equal(s.phase,'pick');
assert.equal(s.treasures,0);
assert.equal(at(...s.target).holding,false); // 瞬間移動
game=start({fitted:3,holding:true});
loaded=false;
assert.equal(at(0,0).gate,null);
assert.equal(game.state().holding,false);
loaded=true;
now+=1100;
assert.equal(at(0,0).phase,'chest');
assert.equal(follow().treasures,1);
""")

def test_first_pair_and_guidance():
    run_js("""
const route=[[0,0],[1,0],[2,0],[3,0]];
let s=at(0,0,route);
assert.deepEqual(s.target,[2,0]);
s=follow();
assert.equal(s.decoy,null);
assert.equal(s.assist,'puzzle');
assert.ok(s.path.length<=3);
s=follow();
assert.equal(s.fitted,1);
assert.equal(s.assist,'');
s=follow();
assert.ok(s.decoy);
assert.equal(s.assist,'');
const [x,y]=s.decoy;
const near=[x-Math.sign(x),y-(x?0:Math.sign(y))];
at(...near);
s=at(x,y);
assert.equal(s.assist,'puzzle');
assert.equal(s.holding,true);
assert.equal(s.fitted,1);
assert.equal(follow().fitted,2);
""")


def test_choose_guide_without_collecting():
    run_js("""
const route=[[0,0],[1,0],[2,0],[3,0]];
at(0,0,route);
game.hint('maze');
assert.equal(at(0,0,route).assist,'maze');
game.hint('puzzle');
assert.equal(at(0,0,route).assist,'puzzle');
game.pause();
assert.equal(game.state().hidden,true);
assert.equal(at(0,0,route).assist,'puzzle');
assert.equal(saves.length,0);
game.hint('maze');
assert.equal(at(0,0,[[0,0],[0,1]]).assist,'');
assert.equal(saves.length,0);
""")

def test_first_piece_has_a_trail_and_reward_stays_readable():
    run_js("""
assert.equal(at(0,0).assist,'puzzle');
for(let i=0;i<7;i++) follow();
assert.equal(game.state().treasures,1);
assert.match(messages.at(-1),/お宝/);
now+=2050;
at(...game.state().path[0]);
assert.match(messages.at(-1),/お宝/);
now+=1000;
at(...game.state().path[0]);
assert.equal(messages.at(-1),'0 / 3　宝1');
""")


def test_follow_flag_after_intro():
    run_js("""
const route=[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3],[2,4],[2,5]];
let s=at(0,0,route);
assert.deepEqual(s.target,route[3]);
for(let i=1;i<=6;i++) s=at(...route[i],route.slice(i));
assert.equal(s.fitted,1);
assert.equal(s.assist,'');
assert.equal(s.toFlag,true);
game.hint('puzzle');
assert.equal(game.state().toFlag,false);
""")


def test_accidental_decoy_on_flag_route():
    run_js("""
game=start({fitted:1,holding:true});
const s=at(0,0,[[0,0],[1,0],[2,0],[3,0]]);
const [x,y]=s.decoy;
const near=[x-Math.sign(x),y-(x?0:Math.sign(y))];
at(...near,[near,s.decoy,[3,0]]);
const next=at(x,y,[s.decoy,[3,0]]);
assert.equal(next.toFlag,true);
assert.equal(next.holding,true);
""")


def test_first_destination_leads_to_one_treasure_unless_flag_chosen():
    run_js("""
const route=[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3],[2,4],[2,5]];
for(let i=0;i<=6;i++) at(...route[i],route.slice(i));
assert.equal(game.state().toFlag,true);
game.arrive();
assert.equal(game.state().assist,'puzzle');
for(let i=0;i<5;i++) follow();
assert.equal(game.state().treasures,1);
game.arrive();
assert.equal(game.state().toFlag,true);

game=start({fitted:1,holding:true});
at(0,0,route);
game.hint('maze');
game.arrive();
assert.equal(game.state().assist,'maze');
assert.equal(game.state().holding,true);
""")
