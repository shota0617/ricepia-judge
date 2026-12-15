"""初期地点の実データで、迷路の目印の重複・重なりを確認。"""
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class LocalMap(unittest.TestCase):
    def test_anjo(self):
        subprocess.run(['node', '-e', r"""
const assert = require('node:assert/strict');
const toTile=(lat,lng)=>({x:(lng-136.9)*111320*Math.cos(34.86*Math.PI/180)/8,y:(35-lat)*110950/8});
const pts=require('./nishio-go/landmarks.json').items.map(([lat,lng,k,n])=>{
  const p=toTile(lat,lng);return [p.x,p.y,k,n];
}).filter(([x,y])=>Math.abs(x-2138)<15 && Math.abs(y-564)<24);
const spots=require('./anjo-go/spots.json').spots, guide=spots[0];
assert.ok(pts.length>25);
global.window={};
require('./nishio-go/local-map.js');
const {plan,draw}=window.nsgLocalMap;
const rects=[[145,300,245,420],[180,180,330,275]];
const place=(points=pts)=>plan({points,spots,guide,toTile,w:390,h:685,T:16,
  ox:195-2138*16,oy:340-564*16,dpr:1,avoid:rects,measure:s=>s.length*12});
const result=place();
assert.ok(result.length<=5,'安城駅付近のアイコン過密 '+result.length);
assert.ok(result.some(r=>r.name===guide.short));
assert.ok(result.some(r=>r.kind!=='spot'));
const boxes=rects.slice();
for(const {box:[x,y,r,b]} of result){
  assert.ok(x>=0&&r<=390&&y>=0&&b<=685);
  assert.ok(!boxes.some(a=>x<a[2]&&r>a[0]&&y<a[3]&&b>a[1]));
  boxes.push([x,y,r,b]);
}
assert.equal(new Set(result.map(r=>r.name)).size,result.length);
assert.deepEqual(place([...pts,...pts]),result);
assert.deepEqual(place(pts.slice().reverse()),result);
const station=toTile(guide.lat,guide.lng);
const view={points:[],spots:[guide],guide,toTile,w:844,h:230,T:16,ox:422-station.x*16,
  oy:115-(station.y+12.5)*16,hero:{x:station.x,y:station.y+12.5},meters:8,dpr:1,
  avoid:[],measure:s=>s.length*12};
assert.equal(plan(view)[0].name,guide.short+'の南 約100m');

// 実際にキャンバスへ書かれた文字と位置を検査。候補・手本・道案内の重なりも再現。
function render(v){
  const printed=[];
  const ctx={save(){},restore(){},beginPath(){},rect(){},arc(){},fill(){},stroke(){},
    strokeText(){},measureText:s=>({width:s.length*12}),
    fillText:(name,x,y)=>printed.push([name,x,y])};
  draw(ctx,{...v,avoid:v.avoid.slice()});
  return printed;
}
assert.deepEqual(render(view).map(t=>t[0]),[guide.short+'の南 約100m']);
const scene={points:[...pts,...pts],spots,guide,toTile,w:390,h:685,T:16,
  ox:195-2138*16,oy:340-564*16,dpr:1,avoid:rects};
const printed=render(scene);
assert.ok(printed.some(([name])=>name===guide.short));
assert.ok(printed.length>1 && printed.length<=4);
assert.equal(new Set(printed.map(t=>t[0])).size,printed.length);
for(const [name,x,y] of printed){
  assert.ok(name===guide.short || pts.some(p=>p[3]===name));
  assert.ok(!rects.some(b=>x>=b[0]&&x<=b[2]&&y>=b[1]&&y<=b[3]));
}
assert.deepEqual(render({...scene,avoid:[[0,0,390,685]]}),[]);
const road={...scene,spots:[],guide:null,ox:0,oy:0,T:16,cell:3,avoid:[],
  points:[[10.5,10.5,'bank','銀行'],[10.5,10.5,'shop','お店']]};
assert.deepEqual(render(road),[['銀行',168,152]]);
assert.deepEqual(render({...road,path:[[3,3]]}),[]);
"""], cwd=ROOT, check=True)

    def test_scripts(self):
        for city in ['nishio','anjo','okazaki','hekinan','gamagori','kota','takahama']:
            html=(ROOT / f'{city}-go.html').read_text()
            self.assertEqual(html.count('nishio-go/local-map.js'), 1)
            self.assertLess(html.index('nishio-go/local-map.js'),html.index('nishio-go/min/pixel.js'))
