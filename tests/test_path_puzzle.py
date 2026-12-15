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


def test_one_match_and_gate():
    run_js("""
let s=at(0,0);
assert.equal(s.phase,'pick');
assert.equal(s.shape,0);
s=follow();
assert.equal(s.phase,'fit');
assert.equal(opened,false);
s=follow();
assert.equal(s.fitted,1);
assert.equal(opened,true);
assert.deepEqual(s.gate,[3,0]);
assert.deepEqual(s.target,[4,0]);
assert.equal(at(5,0).treasures,0);
assert.equal(at(4,0).treasures,0); // 裏から
assert.equal(at(3,0).treasures,0);
assert.equal(at(4,0).treasures,1);
assert.equal(at(4,0).fitted,0);
assert.equal(saves.length,3);
assert.equal(saves.at(-1).holding,false);
""")


def test_wrong_turn_resume_and_pause():
    run_js("""
game=start({holding:true,fitted:0,treasures:3});
let s=at(0,0,[[0,0],[1,0],[2,0]]);
assert.deepEqual(s.target,[2,0]); // 分岐があっても道沿いの正解だけ
assert.equal(s.decoy,null);
s=at(0,1);
assert.equal(s.holding,true);
assert.equal(s.fitted,0);
assert.equal(s.assist,'puzzle');
assert.equal(messages.at(-1),'宝箱 3個');
assert.equal(saves.length,0);
s=follow();
assert.deepEqual(saves.at(-1),{holding:false,fitted:1,treasures:3});
opened=false;
game=start(saves.at(-1));
s=at(1,0);
assert.equal(s.fitted,1);
assert.equal(s.phase,'chest');
game.pause();
assert.ok(game.state().hidden);
assert.equal(at(...s.target).treasures,3);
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
assert.equal(s.phase,'chest');
assert.equal(s.assist,'puzzle');
assert.equal(s.decoy,null);
s=follow();
assert.equal(s.treasures,1);
assert.equal(s.toFlag,true);
assert.equal(s.shape,1);
assert.equal(s.fitted,0);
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
for(let i=0;i<3;i++) follow();
assert.equal(game.state().treasures,1);
assert.match(messages.at(-1),/お宝/);
now+=2050;
at(...game.state().path[0]);
assert.match(messages.at(-1),/お宝/);
now+=1000;
at(...game.state().path[0]);
assert.equal(messages.at(-1),'宝箱 1個');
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
assert.equal(opened,false);
game.hint('puzzle');
assert.equal(game.state().toFlag,false);
assert.equal(at(...route[6],route.slice(6)).assist,'puzzle');
assert.equal(opened,true);
assert.equal(follow().treasures,1);
""")


def test_accidental_pick_on_flag_route():
    run_js("""
const route=[[0,0],[1,0],[2,0],[3,0]];
at(0,0,route);
game.hint('maze');
at(1,0,route.slice(1));
const next=at(2,0,route.slice(2));
assert.equal(next.decoy,null);
assert.equal(next.toFlag,true);
assert.equal(next.assist,'maze');
assert.equal(next.holding,true);
assert.equal(saves.length,1);
""")


def test_first_destination_leads_to_one_treasure_unless_flag_chosen():
    run_js("""
const route=[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3],[2,4],[2,5]];
for(let i=0;i<=6;i++) at(...route[i],route.slice(i));
assert.equal(game.state().toFlag,true);
assert.equal(opened,false);
game.arrive();
assert.equal(at(...route[7],route.slice(7)).assist,'puzzle');
assert.equal(opened,true);
follow();
assert.equal(game.state().treasures,1);
game.arrive();
assert.equal(game.state().toFlag,true);

game=start({fitted:0,holding:true});
at(0,0,route);
game.hint('maze');
game.arrive();
assert.equal(game.state().assist,'maze');
assert.equal(game.state().holding,true);
""")


def test_one_pair_per_chest_even_after_first_win():
    run_js("""
for(let i=0;i<4;i++) {
  opened=false;
  game=start({treasures:i});
  let s=at(0,0);
  assert.equal(s.shape,i%3);
  s=follow();
  assert.equal(s.phase,'fit');
  assert.equal(s.decoy,null);
  assert.equal(s.assist,'puzzle');
  s=follow();
  assert.equal(s.phase,'chest');
  assert.equal(s.assist,'puzzle');
  assert.equal(s.treasures,i);
  assert.equal(follow().treasures,i+1);
  assert.equal(saves.length,3*(i+1));
}
""")


def test_old_matches_resume_at_the_gate_but_do_not_auto_collect():
    run_js("""
for(const fitted of [1,2,3]) {
  opened=false;
  game=start({fitted,holding:fitted!==3,treasures:4});
  const s=at(0,0);
  assert.equal(s.phase,'chest');
  assert.equal(s.holding,false);
  assert.equal(s.treasures,4);
  assert.equal(saves.length,fitted-1);
  assert.equal(follow().treasures,5);
}
""")


def test_win_float_shows_what_was_got():
    # 宝箱を開けた瞬間、流れを止めない小さな浮き表示で「何をもらったか＋いまのお宝数」を出す（F3）。
    # 拾った・はめただけでは出さない。門を通ったそのときだけ、1回だけ。
    run_js("""
const floats = [];
game = create(null, s=>saves.push(s), (_,line)=>messages.push(line), t=>floats.push(t));
let s=at(0,0);
s=follow();
assert.equal(s.phase,'fit');
assert.deepEqual(floats, []); // 拾っただけ
s=follow();
assert.equal(s.fitted,1);
assert.deepEqual(floats, []); // はめただけ
at(5,0); at(4,0); at(3,0);
s=at(4,0);
assert.equal(s.treasures,1);
assert.deepEqual(floats, ['🎁 お宝 ＋1！（お宝 1個）']);
opened=false;
game = create({treasures:1}, s=>saves.push(s), (_,line)=>messages.push(line), t=>floats.push(t));
at(0,0);
follow();
follow();
at(5,0); at(4,0); at(3,0);
assert.equal(at(4,0).treasures,2);
assert.deepEqual(floats, ['🎁 お宝 ＋1！（お宝 1個）','🎁 お宝 ＋1！（お宝 2個）']);
""")


def test_distant_or_lost_flag_does_not_hold_up_the_chest():
    run_js("""
for(const far of [true,false]){
  opened=false;
  game=start({holding:true});
  const route=Array.from({length:far?40:8},(_,y)=>[0,y]);
  for(let y=0;y<=3;y++) at(0,y,route.slice(y));
  assert.equal(game.state().fitted,1);
  if(!far){
    assert.equal(game.state().flagFirst,true);
    at(0,3,[]);
  }
  assert.equal(game.state().assist,'puzzle');
  assert.equal(follow().treasures,1);
}
""")


def test_tapping_chest_uses_gate_even_when_chest_is_closer():
    run_js(r"""
const src = require('fs').readFileSync('nishio-go/pixel.js','utf8');
const G={notePlayInput(){}}, idleTouch=()=>{}, tapWalkStop=()=>{}, tapWalkTick=()=>{};
const mzType=()=>1, mazeOn=()=>true, MZ_K=3, driving=false, tapS={}, navigator={};
const tiltG={x:0,y:0}, TAP_TILT_OVER=1, rp={}, mzSoft={on:false};
const puzzle={gate:[0,-1],target:[0,0]}, window={nsgMazePuzzle:{state:()=>puzzle}};
let startX=4, blocked=false;
const targetTile=()=>({x:startX,y:1});
function planPath(x,y,gx,gy) {
  const steps=[];
  while(x!==gx) steps.push([x+=Math.sign(gx-x),y]);
  if(!blocked) while(y!==gy) steps.push([x,y+=Math.sign(gy-y)]);
  return steps;
}
const walk=eval('('+src.match(/function tapWalk\(gx, gy\) \{[\s\S]*?\n\}/)[0]+')');
assert.ok(walk(1,1));
assert.deepEqual(tapS.path,[[3,1],[2,1],[1,1],[1,0],[1,-1],[1,-2],[1,-1],[1,0],[1,1]]);
assert.ok(walk(2,1));
assert.deepEqual(tapS.path,[[3,1],[2,1]]);
startX=1;
assert.ok(walk(1,1));
assert.deepEqual(tapS.path,[[1,0],[1,-1],[1,-2],[1,-1],[1,0],[1,1]]);
blocked=true;
assert.equal(walk(1,1),false);
""")


def test_pair_on_a_short_bending_walk_without_selecting_a_hint():
    run_js("""
const route=[[0,0],[0,-1],[1,-1]];
assert.deepEqual(at(0,0,route).target,route[1]);
const carried=at(0,-1,route.slice(1));
assert.ok(carried.holding);
assert.deepEqual(carried.target,route[2]);
assert.equal(at(1,-1,route.slice(2)).fitted,1);
assert.equal(saves.length,2);
assert.equal(game.state().treasures,0);
""")


def test_follow_the_route_again_after_a_treasure():
    run_js("""
game=start({fitted:1});
at(3,0);
const route=[[4,0],[4,1],[4,2],[4,3],[5,3],[5,4],[5,5]];
let s=at(4,0,route);
assert.equal(s.treasures,1);
assert.deepEqual(s.target,route[3]);
for (let i=1;i<route.length;i++) s=at(...route[i],route.slice(i));
assert.equal(s.fitted,1);
assert.equal(s.treasures,1);
assert.equal(saves.length,3);
""")


def test_guide_arrives_after_initial_placement_and_respects_explicit_hint():
    run_js("""
const route=[[0,0],[0,1],[0,2],[0,3],[0,4]];
const first=at(0,0);
assert.notDeepEqual(first.target,route[3]);
assert.deepEqual(at(0,0,route).path,route.slice(0,4));
game.hint('puzzle');
assert.deepEqual(at(0,0,[[0,0],[1,0],[2,0]]).target,route[3]);
assert.equal(saves.length,0);
""")
