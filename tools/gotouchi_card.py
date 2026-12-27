#!/usr/bin/env python3
"""【公開のあとの確かめ方】絵は https://go.ricepia.jp/nishio-go/art/gotouchi/<番号>.webp 、一覧は https://go.ricepia.jp/nishio-go/cards.json 。
/nishio-go/ を抜いた場所は、いつも404になる（こわれたのではない。取り消しの理由にしない）。公開から出るまで2分ほど。

にしおさんぽGO：ご当地カードを 1枚 足す 道具（毎日の 自動の 仕事「さんぽGOのカード（毎日1枚）」が 使う）。
見た目・番号の 形・取れ方は いままでの NSO-R の カードと 同じ。ゲームの 動きは 変えない。
使い方: gotouchi_card.py next  REPO                         次の 番号
        gotouchi_card.py dup   REPO 名前 緯度 経度          同じ 名前・近い 所の カードが ないか
        gotouchi_card.py add   REPO card.json photo.jpg     写真の カードを 作り、cards.json・控え・テストの 数を 1つ ふやす
card.json: name kana area category story trivia address access lat lng source_name source_url photo_license photo_author photo_source
写真は 必ず 要る。使えるのは CC0・CC BY・CC BY-SA・パブリックドメイン・店主の 写真（photo_license に「店主撮影」）だけ。
要る もの: playwright（chromium）、Pillow、Noto CJK の 文字
"""
import base64,hashlib,html,io,json,math,os,re,sys
from pathlib import Path
CAT={ # 区分: (theme, code, THEME の 字, 線の 絵を 借りる カード)
 '城・史跡':('castle','CST','城','OKZ-R034'),'寺社':('jinja','JNJ','寺社','OKZ-R016'),'店・商店街':('shop','SHP','店','NSO-R027'),
 '食・名産':('food','FOD','食','NSO-R024'),'海・川':('sea','SEA','海','OKZ-R005'),'駅・交通':('station','STN','駅','NSO-R020'),
 '産業・工芸':('machi','TWN','まち','NSO-R041'),'まち・豆知識':('machi','TWN','まち','NSO-R047'),'文化・施設':('machi','TWN','まち','OKZ-R038'),
 '祭り・行事':('machi','TWN','まち','NSO-R036'),'自然・公園':('machi','TWN','まち','ANJ-R019')}
BANNED=["日本一","最大","最古","最安","No.1","随一","屈指","唯一","有数","一番","最高"]
PHOTO_OK=re.compile(r'^(店主撮影|CC0|CC BY( [234]\.0)?|CC BY-SA( [234]\.0)?|Public [Dd]omain|政府標準利用規約.*)$')
AREAS={'旧西尾','一色町','吉良町','幡豆町','佐久島'}
def pack(r): return json.loads((r/'nishio-go/cards.json').read_text(encoding='utf-8'))
def nxt(r): return 'NSO-R%03d'%(max(int(c['no'][5:]) for c in pack(r)['cards'] if c['no'].startswith('NSO-R'))+1)
def dist(a,b,c,d): return math.hypot((a-c)*111320,(b-d)*111320*math.cos(math.radians(a)))
def norm(s): return re.sub(r'[\s　（）()・]','',s)
def dup(r,name,lat,lng):
    out=[]; p=pack(r)
    for c in p['cards']:
        d=c['data']; m=dist(lat,lng,d['lat'],d['lng']); a,b=norm(name),norm(c['name'])
        if a==b or (len(a)>=4 and len(b)>=4 and (a in b or b in a)): out.append(('名前',c['no'],c['name'],round(m)))
        elif m<15: out.append(('近い',c['no'],c['name'],round(m)))
    sp=r/'nishio-go/spots.json'
    if sp.is_file():
        j=json.loads(sp.read_text(encoding='utf-8')); l=j if isinstance(j,list) else j.get('spots',[])
        for c in l:
            n=norm(str(c.get('name','')))
            if n and n==norm(name): out.append(('名所の一覧に同じ名前',c.get('id'),c.get('name'),''))
    return out
def check(c):
    e=[]
    for k in 'name area category story trivia address lat lng source_name source_url'.split():
        if not c.get(k): e.append(k+' が 無い')
    if e: return e
    if c['category'] not in CAT: e.append('区分が 違う')
    if c['area'] not in AREAS: e.append('area は '+'・'.join(sorted(AREAS)))
    if not c['address'].startswith('愛知県西尾市'): e.append('住所が 西尾市で ない')
    if not(34.68<=c['lat']<=34.94 and 136.96<=c['lng']<=137.18): e.append('座標が 西尾市の 外')
    if not 45<=len(c['story'])<=92: e.append('story は 45〜92字（いま %d）'%len(c['story']))
    if not 15<=len(c['trivia'])<=60: e.append('trivia は 15〜60字（いま %d）'%len(c['trivia']))
    if len(c['name'])>18: e.append('name は 18字まで')
    if not c['source_url'].startswith('https://'): e.append('出典が https で ない')
    b=json.dumps(c,ensure_ascii=False)
    e+=['言いすぎの ことば：'+w for w in BANNED if w in b]
    if re.search(r'[①-⑳㈱]|https?://',c['story']+c['trivia']): e.append('文に 使えない 字')
    return e
CSS='''*{box-sizing:border-box;margin:0}body{width:720px;height:1040px;font-family:"Noto Sans CJK JP";color:#26382b;position:relative;overflow:hidden;
background:linear-gradient(135deg,#2e5a3a,#3d6c48 30%,#2b5637 55%,#42714c 80%,#2e5a3a)}
.ring{position:absolute;inset:11px;border:2px solid rgba(230,240,225,.55);border-radius:20px}
.card{position:absolute;left:22px;top:22px;width:676px;height:996px;border-radius:16px;overflow:hidden;background:#faf6ea}
.h{position:absolute;inset:0 0 auto 0;height:74px;background:linear-gradient(90deg,#f1e6c8,#f3ead0 50%,#eadcb6)}.h svg.p{position:absolute;inset:0}
.r{position:absolute;left:22px;top:12px;width:62px;height:50px;border-radius:9px;background:linear-gradient(145deg,#fbfdf6,#dfead2);box-shadow:0 1px 3px rgba(60,70,40,.35);text-align:center;color:#2f6b3c;font:700 25px/30px "Noto Serif CJK JP";padding-top:2px}.r i{display:block;font:400 12px/14px "Noto Sans CJK JP";letter-spacing:0}
.c1{position:absolute;left:98px;top:13px;font-weight:700;font-size:20px;line-height:28px;letter-spacing:1.2px;color:#2b4a30;white-space:pre}.c2{position:absolute;left:98px;top:43px;font-size:12.5px;line-height:18px;letter-spacing:.8px;color:#4b5d44}
.no{position:absolute;right:22px;top:20px;height:34px;padding:0 10px;border-radius:9px;background:rgba(120,110,70,.28);font-weight:700;font-size:18.5px;line-height:34px;letter-spacing:1px;color:#2d5a35}
.chip{position:absolute;right:148px;top:21px;height:32px;padding:0 12px;border-radius:16px;border:1.5px solid #7fa07c;background:#fdfbf2;font-weight:700;font-size:15px;line-height:29px;color:#26382b}
.kana{position:absolute;left:26px;top:88px;font-size:14px;line-height:22px;letter-spacing:2px;color:#6a5a33}
.name{position:absolute;left:26px;top:108px;font:700 39px/56px "Noto Serif CJK JP";color:#1f4527;white-space:nowrap;transform-origin:0 50%}
.ln{position:absolute;left:0;right:0;top:168px;height:1px;background:#e2dabd}
.pic{position:absolute;left:22px;top:183px;width:632px;height:372px;border:3px solid #b9a56d;border-radius:12px;overflow:hidden;box-shadow:0 2px 5px rgba(80,70,40,.25)}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.cr{position:absolute;right:6px;bottom:6px;background:rgba(20,25,20,.72);color:#fff;font-size:11.5px;line-height:20px;padding:0 8px;border-radius:5px}
.tx{position:absolute;left:26px;right:26px;top:563px;height:314px;display:flex;flex-direction:column;justify-content:center}
.th{display:flex;align-items:center;font:700 20.5px/28px "Noto Serif CJK JP";color:#1f4527}.th:before{content:"";width:8px;height:22px;border-radius:4px;background:#3c7a40;margin-right:10px}.th small{font:700 12px/28px "Noto Sans CJK JP";color:#857648;margin-left:10px;letter-spacing:1px}
.st{font-size:20.5px;line-height:33px;margin-top:12px;color:#222e24;text-align:justify}
.tr{margin-top:14px;border-left:5px solid #3c7a40;background:#fffef9;border-radius:0 8px 8px 0;padding:9px 16px;font-size:17px;line-height:28px;color:#2b372d}.tr b{color:#2f6b3c;font-size:14.5px;letter-spacing:.8px;margin-right:9px}
.ad{position:absolute;left:22px;right:22px;top:885px;height:61px;border-radius:9px;background:#f1ebd8;padding:6px 14px;font-size:15px;line-height:24.5px;color:#3a4637;white-space:nowrap;overflow:hidden}.ad b{color:#2f6b3c;font-size:13px;margin-right:12px}
.f{position:absolute;left:26px;right:26px;top:961px;display:flex;justify-content:space-between;font-size:13px;line-height:22px;color:#6a5a33}.f b{color:#5a4a1f}'''
def seig():
    o='<svg class="p" width="676" height="74"><g fill="none" stroke="#c9b680" stroke-width="1.2" opacity=".55">'
    for y in range(0,6):
        for x in range(-1,18):
            cx=x*40+(20 if y%2 else 0); cy=y*18+6
            for r in (20,14,8): o+=f'<path d="M{cx-r} {cy+20}a{r} {r} 0 0 1 {2*r} 0"/>'
    return o+'</g></svg>'
def draw(r,c,photo):
    from PIL import Image
    from playwright.sync_api import sync_playwright
    th,code,lab,base=CAT[c['category']]
    if photo:
        im=Image.open(photo); im=__import__('PIL.ImageOps',fromlist=['x']).exif_transpose(im).convert('RGB')
        assert min(im.size)>=500,'写真が 小さい'
    else: im=Image.open(r/f'nishio-go/art/gotouchi/{base}.webp').convert('RGB').crop((48,209,672,573))
    b=io.BytesIO(); im.save(b,'JPEG',quality=95); src='data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
    E=html.escape
    cr=f'<div class="cr">Photo: {E(c.get("photo_source","Wikimedia Commons"))} ({E(c["photo_license"])}) / {E(c["photo_author"])}</div>' if photo else ''
    h=f'''<!doctype html><meta charset=utf-8><style>{CSS}</style><div class=ring></div><div class=card><div class=h>{seig()}<div class=r>N<i>★☆☆</i></div><div class=c1>西尾市　{E(c["area"])}</div><div class=c2>特大ご当地カード</div><div class=chip>{E(c["category"])}</div><div class=no>{c["no"]}</div></div>
<div class=kana>{E(c.get("kana") or "")}</div><div class=name>{E(c["name"])}</div><div class=ln></div><div class=pic><img src="{src}">{cr}</div>
<div class=tx><div class=th>{E(c["category"])}<small>THEME：{lab}</small></div><div class=st>{E(c["story"])}</div><div class=tr><b>旬・豆知識</b>{E(c["trivia"])}</div></div>
<div class=ad><div><b>所在地</b>{E(c["address"])}</div><div><b>座標</b>{c["lat"]:.5f} , {c["lng"]:.5f}</div></div><div class=f><b>非公式・近藤米穀店らいすぴあ制作</b><span>出典：{E(c["source_name"])}</span></div></div>
<script>var n=document.querySelector('.name'),w=n.scrollWidth;if(w>624)n.style.transform='scaleX('+624/w+')'</script>'''
    with sync_playwright() as p:
        kw={'executable_path':os.environ['CH']} if os.environ.get('CH') else {}
        br=p.chromium.launch(**kw); pg=br.new_page(viewport={'width':720,'height':1040}); pg.set_content(h); pg.wait_for_timeout(300)
        over=pg.evaluate("()=>{var t=document.querySelector('.tx');return [...t.children].reduce((a,e)=>a+e.offsetHeight,26)>t.clientHeight}")
        assert not over,'文が 長くて はみ出す'
        s=pg.screenshot(); br.close()
    out=r/f'nishio-go/art/gotouchi/{c["no"]}.webp'; Image.open(io.BytesIO(s)).convert('RGB').save(out,'WEBP',quality=88,method=6); return out
def bump(p,pairs):
    s=p.read_text(encoding='utf-8')
    for rx in pairs:
        s,n=re.subn(rx,lambda m:m.group(1)+str(int(m.group(2))+1),s); assert n>=1,(p.name,rx)
    p.write_text(s,encoding='utf-8')
def add(r,c,photo):
    e=check(c)
    if photo:
        if not PHOTO_OK.match(c.get('photo_license','')) or not c.get('photo_author'): e.append('写真の 使用条件か 撮った人が 無い')
    else: e.append('写真が 無い（写真の ない カードは 作らない・公開しない、店主の 決まり 2026-12-27）')
    e+=['重なり：%s'%(d,) for d in dup(r,c['name'],c['lat'],c['lng'])]
    if e: sys.exit('やめました：\n'+'\n'.join(e))
    c['no']=nxt(r); th,code,_,_=CAT[c['category']]; out=draw(r,c,photo)
    data={'lat':c['lat'],'lng':c['lng'],'type':c['category'],'era':None,'related':None,'address':c['address'],'access':c.get('access') or '','trivia':c['trivia']}
    if photo: data['photo_license']=c['photo_license']
    data.update(source_name=c['source_name'],source_url=c['source_url'])
    card={'no':c['no'],'id':c['no'],'source':{'kind':'spot','ref':c['no']},'name':c['name'],'kana':c.get('kana') or None,'area':c['area'],'theme':th,'theme_code':code,'category':c['category'],'rarity':'N',
     'art':{'src':f'nishio-go/art/gotouchi/{c["no"]}.webp','kind':'photo','needs_new_art':False,'needsArt':False},'story':c['story'],'data':data,'unlock':{'type':'arrive','radius_m':40},'credit':c['source_name'],'reinforce':False}
    f=r/'nishio-go/cards.json'; raw=f.read_text(encoding='utf-8'); p=json.loads(raw)
    dump=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':'))
    assert dump(p)==raw.rstrip('\n'),'cards.json の 形が 変わった'
    p['cards'].append(card); f.write_text(dump(p)+('\n' if raw.endswith('\n') else ''),encoding='utf-8')
    f=r/'tests/fixtures/gotouchi_r_manifest.json'; raw=f.read_text(encoding='utf-8'); m=json.loads(raw); assert dump(m)==raw.rstrip('\n')
    m['cards'].append({'no':c['no'],'city':'nishio','name':c['name'],'kind':'新規','rarity':'N','lat':c['lat'],'lng':c['lng'],'image':card['art']['src']}); f.write_text(dump(m)+('\n' if raw.endswith('\n') else ''),encoding='utf-8')
    T=r/'tests'
    bump(T/'test_gotouchi_r_cards.py',[r'(EXPECT = \{[^}]*?"nishio": )(\d+)',r'(len\(by_no\) == )(\d+)',r'(assert n == )(\d+)'])
    for n in ('test_gotouchi_xl_cards.py','test_nonplace_cards.py'): bump(T/n,[r'("nishio": )(\d+)(?=, "okazaki": 621)'])
    print('OK',c['no'],out)
if __name__=='__main__':
    r=Path(sys.argv[2])
    if sys.argv[1]=='next': print(nxt(r))
    elif sys.argv[1]=='dup': print(dup(r,sys.argv[3],float(sys.argv[4]),float(sys.argv[5])) or '重なりなし')
    elif sys.argv[1]=='add': add(r,json.loads(Path(sys.argv[3]).read_text(encoding='utf-8')),sys.argv[4] if len(sys.argv)>4 else None)
