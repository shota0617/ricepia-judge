import shutil
import subprocess
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SCRIPT = r'''
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const src=fs.readFileSync("nishio-go/gotouchi-cards.js","utf8");

const editions={
  nishio:["Nishio-Castle-1_dot.png","西尾"],
  anjo:["Anjo-Jozanen-2_dot.png","安城"],
  hekinan:["Hekinan_City_Akashi_Park_dot.png","碧南"],
  okazaki:["Okazaki_Castle_2023_01_ac.jpg","岡崎"]
};
const mk=()=>({innerHTML:'',textContent:'',style:{},hidden:false,classList:{add(){},remove(){}},setAttribute(){}});
for (const [ed,[filename0,city]] of Object.entries(editions)) {
 const filename=ed==="okazaki" ? src.match(/    okazaki: \{ '([^']+)'/)[1]:filename0;
 const make=code=>{
  const nodes=new Map;
  const dummy={...mk(),querySelector(sel){if(!nodes.has(sel))nodes.set(sel,mk());return nodes.get(sel)},querySelectorAll(){return []}};
  const storage={getItem(){return '{}'}};
  const win={NSG_EDITION:ed==="nishio"?null:{id:ed},localStorage:storage};
  const doc={readyState:'loading',addEventListener(){},createElement:mk,head:{appendChild(){}}};
  const ctx={window:win,document:doc,localStorage:storage,performance:{now(){return 0}}, setTimeout,clearTimeout};
  // Exact module with just the final runtime boot replaced by a fixture entry.
  const injected=code.replace(/  initCards\(\);\n\}\)\(\);/,
  `  window.__exercise = (c, has, back, mock, scriptDate) => {
      cards = [c]; dex = mock; detailFile=c.file; detailBack=back; dexTab='all';
      gotSet.clear(); if(has) gotSet.add(c.file); when[c.file] = scriptDate;
      paintDex(); return {detail:mock.querySelector('.gd-detail').innerHTML, front:cardFrontHTML(c,false), locked:cardFrontHTML(c,true)};
    };
  })();`);
  vm.runInNewContext(injected,ctx);
  return {run:(c,has,back)=>win.__exercise(c,has,back,dummy,20800), premium:win.nishioGotouchiCards.premiumOf};
 };
 const now=make(src);
 const c={name:'名所 & <script>',disp:'名所 & <script>',full:'名所 & <script>',category:'施設', desc:'開園 <b>正門</b>',subject:'豆知識',caption:'別説明', file:filename, theme:'machi', noLabel:'No.018',area:'本町',price:0, license:'CC0',artist:'撮影者',source:'https://commons.wikimedia.org/wiki/File:Fixture.jpg'};
 assert(now.premium(c),ed);
 const front=now.run(c,true,false);
 assert.match(front.detail,/gd-rich-face/);
 assert.match(front.detail,new RegExp(ed+'-go/premium/'));
 assert.match(front.detail,new RegExp(ed+'-go/photodots/'));
 assert.match(front.detail,/No\.018/);
 assert.match(front.detail,/&lt;script&gt;/);
 assert.match(front.detail,/撮影者/);
 assert.doesNotMatch(front.detail,/<script>/);
 const back=now.run(c,true,true);
 assert.match(back.detail,/gr-back/);
 if(ed==='anjo'||ed==='hekinan'){
  assert.match(back.detail,ed==='anjo'?/安城市和泉町.*庭園・文化/s:/碧南市明石町.*公園・遊園地/s);
  assert.match(back.detail,ed==='anjo'?/詩仙堂.*city\.anjo\.aichi\.jp/s:/30mの観覧車.*hekinan-kanko\.jp/s);
 } else {
  assert.match(back.detail,new RegExp('愛知県'+city+'市（本町）'));
  assert.match(back.detail,/開園 &lt;b&gt;正門&lt;\/b&gt;/);
  assert.match(back.detail,/豆知識/);
 }
 assert.match(back.detail,/あつめた日/);
 assert.match(back.detail,/カードの 表を 見る/);
 assert.doesNotMatch(now.run(c,false,false).detail,/gd-rich-face|\/premium\//);
 const ordinary={...c,file:'ordinary_dot.png'};
 assert.doesNotMatch(now.run(ordinary,true,true).detail,/gd-rich-face/);
 assert.doesNotMatch(now.run(c,true,false).front,/gr-front/);
 assert.match(now.run(c,false,false).locked,/gc-locked/);
}
console.log('PASS: 4 editions; detail front/back + fallback + attribution + escaped text + city/date; locked and map/card-tile HTML unchanged.');
'''


class RichCardDetail(unittest.TestCase):
    @unittest.skipUnless(shutil.which('node'), 'Node.js が必要')
    def test_card_detail_in_all_four_editions(self):
        result = subprocess.run(
            ['node', '-e', SCRIPT], cwd=ROOT, text=True, capture_output=True, timeout=15
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
