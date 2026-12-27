#!/usr/bin/env python3
"""ricepia.jp トップ(index.html)のセクションを並べ替える。中身は1文字も変えない。
使い方: section_order.py list index.html
        section_order.py apply index.html order.txt   (order.txt は1行1つ。書いていない物は元の順で最後の手前に残す)
        section_order.py remove index.html ID         (1つだけ外す。戻すのは git から)
"""
import re,sys
from html.parser import HTMLParser
VOID={'img','br','hr','meta','link','input','source','area','base','col','embed','track','wbr'}
TOP=['hero','noshi-yoyaku']          # いつも一番上
BOTTOM=['contact']                   # いつも一番下
GRAIN=['rice-outline-compare','hitotsubu','hitotsubu-yumeshizuku','hitotsubu-junkan','hitotsubu-akitakomachi-2','hitotsubu-akitakomachi-3']
def parse(s):
    ls=[0]+[m.end() for m in re.finditer('\n',s)]
    class P(HTMLParser):
        def __init__(p): super().__init__(convert_charrefs=False); p.st=[]; p.out=[]; p.cur=None
        def off(p): l,c=p.getpos(); return ls[l-1]+c
        def handle_starttag(p,t,a):
            if t in VOID: return
            if t=='section' and p.st==['html','body']:
                d=dict(a); p.cur=(d.get('id') or d.get('data-sec'),p.off())
            p.st.append(t)
        def handle_endtag(p,t):
            if t in p.st:
                while p.st.pop()!=t: pass
                if t=='section' and p.st==['html','body']: p.out.append((p.cur[0],p.cur[1],p.off()+len('</section>')))
    p=P(); p.feed(s); return p.out
def blocks(s):
    o=parse(s); assert all(n for n,_,_ in o) and len({n for n,_,_ in o})==len(o),'IDの無い/重なるセクション'
    cuts=[o[0][1]]
    for (n,a,b),(n2,a2,b2) in zip(o,o[1:]):
        g=s[b:a2]; e=0
        for m in re.finditer(r'</script>|<!--(?:(?!-->).)*?(?::end|ここまで)(?:(?!-->).)*?-->',g,re.S): e=m.end()
        cuts.append(b+e)
    cuts.append(o[-1][2])
    return s[:cuts[0]],[(o[i][0],s[cuts[i]:cuts[i+1]]) for i in range(len(o))],s[cuts[-1]:]
def write(f,head,bl,tail):
    # 塊のつなぎ目で行がくっつかないように、改行だけ補う
    open(f,'w',encoding='utf8',newline='').write(head+''.join(b if b.endswith('\n') or i==len(bl)-1 or bl[i+1][1].startswith(('\n',' ')) else b+'\n' for i,(n,b) in enumerate(bl))+tail)
def main():
    cmd,f=sys.argv[1:3]; s=open(f,encoding='utf8',newline='').read(); head,bl,tail=blocks(s); names=[n for n,_ in bl]
    if cmd=='list': print('\n'.join(names)); return
    d=dict(bl)
    if cmd=='apply':
        want=[]
        for x in open(sys.argv[3],encoding='utf8').read().split():
            if x=='grain': want+=[g for g in GRAIN if g in d]
            else:
                assert x in d,'無いセクション: '+x; want.append(x)
        assert len(set(want))==len(want),'重なりあり'
        mid=[x for x in want if x not in TOP+BOTTOM]; mid+=[n for n in names if n not in mid+TOP+BOTTOM]
        order=[n for n in TOP if n in d]+mid+[n for n in BOTTOM if n in d]
        assert sorted(order)==sorted(names)
    elif cmd=='remove':
        x=sys.argv[3]; assert x in d and x not in TOP+BOTTOM; order=[n for n in names if n!=x]
    write(f,head,[(n,d[n]) for n in order],tail)
    s2=open(f,encoding='utf8',newline='').read(); h2,b2,t2=blocks(s2)
    norm=lambda t:re.sub(r'\s+','',t)
    if cmd=='apply': assert sorted(norm(s))==sorted(norm(s2)),'中身が変わった'
    assert [n for n,_ in b2]==order and all(norm(dict(b2)[n])==norm(d[n]) for n in order) and norm(h2)==norm(head) and norm(t2)==norm(tail),'確かめに失敗'
    print('OK',len(order))
if __name__=='__main__': main()
