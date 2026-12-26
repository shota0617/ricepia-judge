"""Regression of deliberate card opens, owned-card navigation, and nonblocking cues."""
import json
from pathlib import Path
import subprocess
import unittest

ROOT = Path(__file__).resolve().parents[1]
PIX = (ROOT / 'nishio-go/pixel.js').read_text()
MIN = (ROOT / 'nishio-go/min/pixel.js').read_text()
CARD = ROOT / 'nishio-go/card-xl.js'

DOM = r"""
const assert=require('node:assert/strict');
function el(tag) {
 const classes=new Set(), attrs={}, events={}, queries=new Map();
 const e={tagName:tag,id:'',hidden:false,disabled:false,children:[],style:{},
  classList:{add:c=>classes.add(c),remove:c=>classes.delete(c),contains:c=>classes.has(c)},
  setAttribute(k,v){attrs[k]=String(v)},getAttribute:k=>attrs[k],
  addEventListener(k,f){events[k]=f},appendChild(x){e.children.push(x);return x},
  querySelector(sel){if(sel==='.xl-wait')return null;if(!queries.has(sel)){const a=el(sel);a.classList.add(sel.slice(1));queries.set(sel,a)}return queries.get(sel)},
  fire(k,target){events[k]?.({target})},focus(){},set innerHTML(v){e.html=v},get innerHTML(){return e.html}};
 return e
}
global.window=global;
const body=el('body'),head=el('head');
global.document={body,head,createElement:el,getElementById:id=>[...body.children,...head.children].find(e=>e.id===id),readyState:'complete',addEventListener(){}};
const aa={file:'a',name:'A'},bb={file:'b',name:'B'},cc={file:'c',name:'C'};
global.nishioGotouchiCards={cityCards:{list:()=>[aa,bb,cc],got:()=>['a','c']}};
require(process.argv[1]);
const X=global.nsgCardXl;
X.queue(aa);assert.equal(X.pending(),null);assert.equal(document.getElementById('gcXl'),undefined);
X.open(aa,{reason:'still'});assert.equal(document.getElementById('gcXl'),undefined);
X.open(aa,{reason:'tap'});
let r=document.getElementById('gcXl'),prev=r.querySelector('.xl-prev'),next=r.querySelector('.xl-next');
assert.equal(r.hidden,false);assert.equal(X.current().file,'a');assert.equal(prev.hidden,true);assert.equal(next.hidden,false);
r.fire('click',r.querySelector('.xl-flip'));assert.ok(r.querySelector('.xl-sheet').innerHTML.includes('xl-back'));
r.fire('click',next);assert.equal(X.current().file,'c');assert.equal(next.hidden,true);assert.equal(prev.hidden,false);
r.fire('click',prev);assert.equal(X.current().file,'a');
X.close();assert.equal(r.hidden,true);assert.equal(X.current(),null);assert.equal(r.classList.contains('on'),false);
console.log('OK');
"""
NPC = r"""
const assert=require('node:assert/strict');
const G={demo:true,npcs:[{id:'one'}],npcMet:()=>false,sound:{jingle:k=>jingles.push(k)}};
let dirty=false,driving=false,worldMode=false,facing='right',jingles=[],stops=0;const tapS={goal:[4,1]},npcEmotes=new Map();
const performance={now:()=>1000},document={body:{classList:{contains:()=>false}}},$=()=>({hidden:true}),medashiShown=()=>false,mazeOn=()=>false;
const sightBusy=()=>false,targetTile=()=>({x:4,y:1}),npcTile=()=>({x:1,y:1,ok:true}),BLOCK=new Set(),codeAt=()=>0,npcAt=()=>null,tapWalkStop=()=>{stops++;tapS.goal=null};
"""

class NonblockingPlay(unittest.TestCase):
    def test_owned_card_navigation_and_no_auto_open(self):
        r = subprocess.run(['node','-e',DOM,str(CARD)], text=True,capture_output=True,timeout=20)
        self.assertEqual(r.returncode,0,r.stderr)

    def test_npc_sight_is_cue_only_in_source_and_min(self):
        for src in (PIX,MIN):
            i=src.index('const SIGHT = ')
            j=src.index('\nfunction sightBusy()',i)
            # Min strips comments, but preserves the production body.
            code=NPC+src[i:j]+r"""
assert.equal(sightCheck(),false);assert.equal(stops,0);assert.deepEqual(tapS.goal,[4,1]);
assert.equal(facing,'right');assert.equal(sight.n,null);assert.equal(npcEmotes.get('one').k,'!');
assert.deepEqual(jingles,['eye']);assert.equal(sightCheck(),false);assert.deepEqual(jingles,['eye']);
console.log('OK');
"""
            r=subprocess.run(['node','-e',code],text=True,capture_output=True,timeout=20)
            self.assertEqual(r.returncode,0,r.stderr)

    def test_game_album_requires_ownership_but_public_catalog_does_not(self):
        game=(ROOT/'nishio-go/gotouchi-cards.js').read_text()
        catalog=(ROOT/'shared/card-album.js').read_text()
        self.assertIn("card && gotSet.has(card.file) && window.nsgCardXl",game)
        self.assertIn("disabled aria-label=\"まだ あつめて いない カード\"",game)
        self.assertIn("window.nsgCardXl.open(toView(c), { reason: 'tap' });",catalog)
        self.assertNotIn('gotSet.has(c.file)',catalog)

    def test_world_return_is_independent_of_hidden_legacy_controls(self):
        for src in (PIX,MIN):
            self.assertIn("worldReturn.id = 'pxWorldReturn'",src)
            self.assertIn("$('pxView').appendChild(worldReturn)",src)
            self.assertIn('worldReturn.hidden = !on',src)
            self.assertIn("worldReturn.addEventListener('click', () => {",src)
            self.assertIn("if (document.querySelector('#nazoWin:not([hidden])')) window.nsgNazo?.close()",src)
            self.assertIn("roadHintAt = performance.now(); G.toast('道をタップして進もう')",src)
        css=(ROOT/'nishio-go/style.css').read_text()
        self.assertIn('#pxWorldReturn[hidden]{display:none}',css)
        self.assertIn('min-height:44px',css[css.index('#pxWorldReturn{'):])

if __name__=='__main__':
    unittest.main()
