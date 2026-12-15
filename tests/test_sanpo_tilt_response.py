"""実際の向きイベントと rollStep の平地部分を同じ時計で動かす。"""
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SIM = r"""
const src=require('fs').readFileSync(process.argv[1],'utf8');
const handlers={}, window={nishioRollSync:globalThis.nishioRollSync,
  addEventListener:(k,f)=>handlers[k]=f},screen={orientation:{angle:0}};
require('./nishio-go/rollsync.js');
const document={hidden:false,body:{classList:{contains:()=>false}}};
const rp={}, tiltG={}, rk={right:0,left:0,up:0,down:0}, KP={}, mzSoft={on:false};
const G={demo:true,notePlayInput(){}}, WX_ROLL={}, ROLL_CRR=.9, ROLL_ACC=7, ROLL_MAX=4.2, ROLL_LIN=.28, ROLL_AIR=.12;
const mazeOn=()=>true, sightBusy=()=>false, mapCovered=()=>false, npcSend=false;
const targetTile=()=>rp, idleTouch=()=>{}, mzDentStep=()=>{}, wxKind=()=>'';
const groundAt=()=>({crr:1,drag:1}), slopeAt=()=>({x:0,y:0}), idleRollForce=()=>null,rollAreaAt=()=>'';
const tapWalkTilt=()=>1, holdRollForce=()=>null;
const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const {step,reset}=eval(part('function tiltCurve(', 'function tiltNeedsPermission(')
 +part('function tiltBrake(', '  const mz = mazeOn(), rb =')+'}\n({step:rollStep,reset:tiltReset})');
function run(hz,deg) {
 let t=1000;
 function input(g,b=0){
   handlers.deviceorientation({timeStamp:t+=1000/hz,gamma:g,beta:35+b});
   for(let n=0;n<120/hz;n++){step(1/120);rp.x+=rp.vx/120;rp.y+=rp.vy/120}
 }
 function start(){
   reset();Object.assign(rp,{x:0,y:0,vx:0,vy:0});tiltG.deg=deg;input(0);input(0);
 }
 start();
 for(let i=0;i<hz*3;i++)input(.88+.07*Math.sin(i),-.84);
 const drift=Math.hypot(rp.x,rp.y);
 function change(g) {
   start();
   for(let i=0;i<hz;i++)input(12);
   const startX=rp.x;
   let ms=0;
   while(rp.vx>0 && ms<4000){input(g);ms+=1000/hz}
   return {ms:Math.round(ms),distance:rp.x-startX};
 }
 const stop=change(0),reverse=change(-12);
 start();for(let i=0;i<hz;i++) input(3);
 const gentle=rp.x;
 input(null); const lostForce=tiltG.x;
 start();rk.right=1;for(let i=0;i<hz;i++) input(0);
 rk.right=0;for(let i=0;i<hz/2;i++) input(0);
 return {hz,deg,lostForce,drift,stop,reverse,gentle,coast:rp.vx};
}
console.log(JSON.stringify([30,60,120].flatMap(hz=>[9,12,16].map(deg=>run(hz,deg)))));
"""


class TiltResponse(unittest.TestCase):
    def test_response(self):
        for file in ['nishio-go/pixel.js', 'nishio-go/min/pixel.js']:
            rows = json.loads(subprocess.check_output(['node', '-e', SIM, file], cwd=ROOT))
            for r in rows:
                with self.subTest(file=file, hz=r['hz'], deg=r['deg']):
                    self.assertEqual(r['lostForce'], 0)
                    self.assertLess(r['drift'], .001)
                    self.assertTrue(200 < r['stop']['ms'] <= 650)
                    self.assertLess(r['stop']['distance'], .7)
                    self.assertTrue(80 < r['reverse']['ms'] <= 270)
                    self.assertGreater(r['gentle'], .6)
                    self.assertGreater(r['coast'], 1)
