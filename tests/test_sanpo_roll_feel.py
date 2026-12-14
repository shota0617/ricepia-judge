"""7市町共通のころがり。平地での切り返しと旅コインのはずみ。"""
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def run_js(code):
    subprocess.run(['node', '-e', """
const assert = require('node:assert/strict');
const src = require('node:fs').readFileSync('nishio-go/pixel.js','utf8');
""" + code], cwd=ROOT, check=True)


def test_reverse_tilt_stops_sooner_without_assisting_other_inputs():
    run_js(r"""
// rollStep のうち、壁に当たる前までを同じ平地・同じ初速で比較する。
const begin = src.indexOf('function rollStep(dt)');
const end = src.indexOf('  const mz = mazeOn(), rb =',begin);
assert.ok(begin>0 && end>begin);
const window = {}, document = {body:{classList:{contains:()=>false}}};
const rp={}, tiltG={}, rk={right:0,left:0,up:0,down:0}, KP={}, mzSoft={on:false};
const G={notePlayInput(){}}, WX_ROLL={}, ROLL_CRR=.9, ROLL_ACC=7, ROLL_MAX=4.2, ROLL_LIN=.28, ROLL_AIR=.12;
const mazeOn=()=>true, sightBusy=()=>false, mapCovered=()=>false, npcSend=false;
const targetTile=()=>rp, idleTouch=()=>{}, mzDentStep=()=>{}, wxKind=()=>'';
const groundAt=()=>({crr:1,drag:1}), slopeAt=()=>({x:0,y:0}), idleRollForce=()=>null;
let walking=false, hold=null;
const tapWalkTilt=()=>walking?0:1, holdRollForce=()=>hold;
const brake=src.indexOf('function tiltBrake(');
const step=eval((brake<0?'':src.slice(brake,begin)) + src.slice(begin,end)+'}\nrollStep');
function distance(x,y,key,dt=1/120) {
  Object.assign(rp,{x:0,y:0,vx:4,vy:0});
  Object.assign(tiltG,{x,y});
  rk.left=Math.max(0,key); rk.right=Math.max(0,-key);
  let d=0;
  for(let i=0;i<1/dt && rp.vx>0;i++){step(dt);d+=Math.max(0,rp.vx)*dt}
  return d;
}
const manual=distance(0,0,1), reverse=distance(-1,0,0);
assert.ok(reverse>0 && reverse<manual*.8,JSON.stringify({manual,reverse}));
assert.ok(Math.abs(distance(-1,0,0,1/240)-reverse)<.02);
assert.equal(distance(-1,0,1),manual);
hold={x:-1,y:0};
assert.equal(distance(0,0,0),manual);
hold=null; walking=true;
assert.equal(distance(-.5,0,0),distance(0,0,0));
walking=false;
assert.equal(distance(1,0,0),distance(0,0,-1));
assert.equal(distance(0,1,0),distance(0,-1,0));
""")


def test_road_coin_hop_respects_motion_and_existing_flight():
    run_js(r"""
const roll = {h:0, hv:0, happyT:0}, mzFx = [], KP = {};
let calmMotion = false, sounds = 0;
function dotSound(){sounds++}
const hop = eval('(' + src.slice(src.indexOf('function tripCoinHop('),src.indexOf('function riceFeel(')) + ')');
hop(1,100);
const low = roll.hv;
assert.ok(low>0 && roll.h>0);
assert.equal(mzFx.length,0);
roll.h = .1; roll.hv = .9;
hop(2,300);
// 走行中の小さな跳ねと重なっても、地上からと同じ頂点を目指す。
assert.ok(roll.hv>.9 && roll.hv<low);
assert.ok(Math.abs(roll.hv**2+44*roll.h-low**2)<1e-6);
assert.equal(roll.h,.1);
roll.h = .5; roll.hv = -1;
hop(3,400);
assert.equal(roll.hv,-1);
assert.equal(roll.h,.5);
mzFx.length = 0;
roll.h = 0;
hop(3,500);
const high = roll.hv;
assert.ok(high>low && high<4);
assert.equal(mzFx.length,4);
KP.grav = .45;
roll.h = roll.hv = 0;
hop(4,700);
assert.ok(Math.abs(roll.hv**2/KP.grav-low**2)<1e-6);
calmMotion = true;
roll.h = roll.hv = roll.happyT = 0;
hop(6,900);
assert.equal(roll.h,0);
assert.equal(roll.hv,0);
assert.ok(roll.happyT>0);
assert.equal(mzFx.length,4);
assert.equal(sounds,6);
""")


def test_trip_coin_phrase_restarts_after_pause_and_leaves_regular_grains_alone():
    run_js(r"""
const roll = {h:0, hv:0, happyT:0}, mzFx = [], KP = {}, calmMotion = true, notes = [];
function sfxCtx(){
  const param = {setValueAtTime(){},exponentialRampToValueAtTime(){}};
  return {currentTime:0,createGain:()=>({gain:param,connect(){}}),
    createOscillator:()=>({frequency:{setValueAtTime:f=>notes.push(f)},connect(){},start(){},stop(){}})};
}
const dotSound = eval('(' + src.slice(src.indexOf('function dotSound('),src.indexOf('function chordSound(')) + ')');
const hop = eval('(' + src.slice(src.indexOf('function tripCoinHop('),src.indexOf('function riceFeel(')) + ')');
[0,650,1300,1950,2600,6000].forEach((t,i)=>hop(i+1,t));
assert.ok(notes[0]<notes[1] && notes[1]<notes[2]);
assert.equal(notes[3],notes[0]);
assert.equal(notes[5],notes[0]);
dotSound(1);dotSound(7);
assert.deepEqual(notes.slice(-2),[1046.5,1046.5]);
assert.equal(roll.h,0);
""")


def test_corner_spring_responds_to_bends_only():
    run_js(r"""
const st={};
const bend=eval('('+src.slice(src.indexOf('function riceBend('),src.indexOf('function riceSpin('))+')');
for (const hz of [30,60,120]){
 const dt=1/hz;
 for(let i=0;i<hz;i++)bend(st,3*dt,0,dt,false);
 assert.ok(st.bend<0.001);
 for(let i=0;i<hz/12;i++)bend(st,0,3*dt,dt,false);
 assert.ok(st.bend>.03 && st.bend<=.10);
 for(let i=0;i<hz;i++)bend(st,0,0,dt,false);
 assert.ok(st.bend<.001);
 bend(st,0,7,dt,false);assert.equal(st.bend,0);
 bend(st,0,3*dt,dt,false);bend(st,3*dt,0,dt,true);
 assert.equal(st.bend,0);
}
""")


def test_discovery_text_starts_above_rolling_rice():
    run_js(r"""
const line = src.match(/(?:const rice = mazeOn\(\) && roll.box;[\s\S]*?)?const fy0 = .*?;/)[0];
const y = new Function('cy','T','age','dpr','mazeOn','roll','window',line+'return fy0;');
for (const scale of [1,2,3]) {
  const head = 150 * scale, roll = {box:[0,head,40,210*scale]};
  const pos = (age, maze, box=roll) => y(200*scale,24*scale,age,scale,()=>maze,box,{});
  const window = {nishioGotouchiCards:{henshinBox:(rb,up)=>[0,rb[1]-20*scale-up]}};
  const jumping = {...roll,tapUp:4*scale,poseUp:2*scale};
  assert.equal(y(200*scale,24*scale,0,scale,()=>true,jumping,window),head-32*scale);
  assert.ok(pos(0,true) <= head-6*scale);
  assert.ok(pos(1,true) < pos(0,true));
  assert.equal(pos(0,false),Math.round((200-24*1.15)*scale));
  assert.equal(pos(0,true,{}),pos(0,false));
}
""")
