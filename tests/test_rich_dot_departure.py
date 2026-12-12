"""4市でカードを開く。実写専用の絵がない写真は元のドット絵を使う。"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def test_placed_dot_cards_and_departure():
    script = r"""
const fs = require('fs'), vm = require('vm'), assert = require('node:assert/strict');
const src = fs.readFileSync('nishio-go/gotouchi-cards.js','utf8');
for (const id of ['', 'okazaki', 'anjo', 'hekinan']) {
  const localStorage = {getItem: () => null};
  const window = {NSG_EDITION:{id}, nsgEditionPhotoDots:{small:id==='okazaki'}, localStorage};
  const document = {readyState:'loading', addEventListener(){}, createElement:()=>({}), head:{appendChild(){}}};
  vm.runInNewContext(src.replace('  initCards();', `
    window.nishioGotouchiCards.departurePick = departurePick;
    window.check = (c, own, back) => {
      cards = [c]; dexTab = 'all'; detailFile = c.file; detailBack = back;
      gotSet.clear(); if (own) gotSet.add(c.file); when[c.file] = 20800;
      const nodes = {};
      dex = {querySelectorAll:()=>[],querySelector:k=>nodes[k] ||= {style:{}},classList:{add(){},remove(){}}};
      paintDex();
      return nodes['.gd-detail'].innerHTML;
    };
  `), {window,document,localStorage});
  const g = window.nishioGotouchiCards, dir=(id||'nishio')+'-go/';
  const c = {file:'a&b_dot.png', placed:true, name:'道<橋>', disp:'道<橋>', theme:'machi',
     noLabel:'No.025',caption:'道と川', subject:'<木>', lat:34.8,lng:137.1, license:'CC0', artist:'作者'};
  const html = window.check(c,true,false);
  assert.match(html,/gd-rich-face/);
  assert(html.includes(dir+'photodots/a%26b_dot.png'));
  assert.equal(html.includes(dir+'photodots-s/a%26b_dot.webp'), !id||id==='okazaki');
  assert(!html.includes('/premium/'));
  assert(html.includes('道&lt;橋&gt;') && html.includes('No.025') && html.includes('作者'));
  const back = window.check(c,true,true);
  assert(back.includes('gr-back') && back.includes('あつめた日') && back.includes('&lt;木&gt;'));
  assert(!window.check(c,false,false).includes('gd-rich-face'));
  const start = {x:10,y:10};
  const list = [ {...c,file:'got',tile:{x:15,y:10}}, {...c,file:'goal',tile:{x:16,y:10}},
    {...c,file:'near',tile:{x:18,y:10}}, {...c,file:'far',tile:{x:120,y:10}}, {...c,file:'none'} ];
  const old = JSON.stringify(list);
  assert.equal(g.departurePick(list,start,new Set(['got']),['goal']), 'near');
  assert.equal(g.departurePick(list,start,new Set(['got','near']),['goal']), '');
  assert.equal(JSON.stringify(list),old);
}
"""
    subprocess.run(["node", "-e", script], cwd=ROOT, check=True)


def test_okazaki_photos_at_their_own_landmarks():
    def read(name):
        return json.loads((ROOT / "okazaki-go" / (name + ".json")).read_text())
    places = read("photodot-places")
    spots = {s["name"]: [s["lat"], s["lng"]] for s in read("spots")["spots"]}
    groups = {"カクキューの八丁味噌": "八丁味噌の蔵（カクキュー）", "まるや八丁味噌の商品": "まるや八丁味噌",
              "龍城神社と岡崎城": "龍城神社", "岡崎城の縄張図": "岡崎城", "三州岡崎城図": "岡崎城"}
    for row in read("photodots"):
        if row["name"] in groups:
            assert places[row["file"]] == spots[groups[row["name"]]]
    assert len(places) >= 30
