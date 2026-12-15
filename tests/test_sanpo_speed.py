"""タップ経路を実際にたどり、迷路の歩幅と歩く時間を検査する。"""
import json
from pathlib import Path
import subprocess
import unittest

ROOT = Path(__file__).resolve().parents[1]


def walk(file, maze=True, interval=230):
    src = (ROOT / "nishio-go" / file).read_text()
    start = src.index("const TAP_STEP_MS = ")
    end = src.index("\n}\n", src.index("function tapWalk(", start))
    script = """
const G={demo:true,notePlayInput(){},autoInterval:()=>INTERVAL}, idleTouch=()=>{};
const mazeOn=()=>MAZE, mzType=()=>1, MZ_K=3, BLOCK=new Set(),codeAt=()=>0;
const active=true,worldMode=false,driving=false,mapCovered=()=>false;
const tapDemo={},tapS={},tiltG={x:0,y:0},TAP_TILT_OVER=1,rp={},mzSoft={};
let t=100,x=0,timer;
const performance={now:()=>t};
const setTimeout=(fn,ms)=>timer=()=>{t+=ms;fn()}, clearTimeout=()=>{timer=null};
const targetTile=()=>({x,y:0}),steps=[];
const planPath=()=>Array.from({length:9},(_,i)=>[i+1,0]);
function step(dir){ if(dir!=='right')throw Error(dir); steps.push([++x,t]);return true }
""".replace("INTERVAL",str(interval)).replace("MAZE", json.dumps(maze))
    stop = next(l for l in src.splitlines() if l.startswith("function tapWalkStop()"))
    script += stop + "\n" + src[start:end+2] + """
tapWalk(9,0);
while(tapS.goal && x<10)timer();
console.log(JSON.stringify(steps));
"""
    return json.loads(subprocess.check_output(["node","-e",script],text=True))


class SanpoWalkSpeed(unittest.TestCase):
    def test_maze_walk(self):
        for file in ("pixel.js", "min/pixel.js"):
            with self.subTest(file=file):
                steps = walk(file)
                self.assertEqual([x for x,t in steps],list(range(1,10)))
                self.assertEqual(steps[0][1],100)
                self.assertEqual(steps[-1][1]-100,8*108)
                for base in (160,135):
                    boosted = walk(file,interval=base)
                    self.assertAlmostEqual(boosted[-1][1]-100,8*base*0.6)
                self.assertLess(walk(file,interval=135)[-1][1],steps[-1][1])
                self.assertEqual(walk(file,maze=False)[-1][1]-100,8*180)
