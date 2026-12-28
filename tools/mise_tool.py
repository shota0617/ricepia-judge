#!/usr/bin/env python3
"""お店の毎晩の集計と点検の道具（自動の仕事「毎晩の集計と点検」が使う。読むだけ、何も書きかえない）
使い方:
  mise_tool.py zaiko  cells.txt log.txt [YYYY-MM-DD]   倉庫の銘柄ごとの俵数・出た数・あと何日分・動いていない米
     cells.txt / log.txt は Artifact db_list（collection cells / log、as_file true）で保存されたファイル
  mise_tool.py uriage uriage.json [YYYY-MM-DD]          前の日の売上のくらべ（表の values を [[見出し],[行]...] で保存した物）
  mise_tool.py site   サイトのフォルダ [YYYY-MM-DD]        値段PDFとのちがい・開かないリンク・営業時間・すぎた日付・「新米」
日付を省くと日本時間の今日。
"""
import sys,re,json,os,glob,subprocess,datetime as dt
from collections import defaultdict
JST=dt.timezone(dt.timedelta(hours=9))
def day(a,i): return dt.date.fromisoformat(a[i]) if len(a)>i else dt.datetime.now(JST).date()
def docs(p):
    out={}
    for l in open(p,encoding='utf-8'):
        i=l.find('{')
        if i<0: continue
        try: d=json.loads(l[i:])
        except ValueError:
            try: d,_=json.JSONDecoder().raw_decode(l[i:])
            except ValueError: continue
        if isinstance(d,dict) and 'id' in d and 'data' in d: out[d['id']]=d
    return out
def zaiko(a):
    C,L,T=docs(a[0]),docs(a[1]),day(a,2)
    if not C: sys.exit('在庫のファイルが読めません')
    st=defaultdict(float); unk=0; old=[]
    for d in C.values():
        u=dt.datetime.fromisoformat(d['updatedAt'][:19]+'+00:00').astimezone(JST).date()
        for i in d['data'].get('i',[]):
            if 'q' not in i: unk+=1; continue
            st[i['v']]+=i['q']
            if '年産' in i.get('t','') or '古米' in i.get('t',''): old.append((i['v'],i.get('t'),i['q'],d['id'],(T-u).days))
    outs=defaultdict(float); last={}; first=None
    for d in L.values():
        for e in d['data'].get('entries',[]):
            t=dt.datetime.fromtimestamp(e['ts']/1000,JST).date()
            first=min(first or t,t)
            if e['type']=='out':
                if (T-t).days<28: outs[e['v']]+=e['q']
                last[e['v']]=max(last.get(e['v'],t),t)
    span=min(28,(T-first).days+1) if first else 0
    print(f'# 倉庫の在庫 {T}  合計 {sum(st.values()):g}俵（kgで書いた物 {unk}件は入れていない）\n出た数は直近{span}日。小売の売れ行きではなく、倉庫から出した数')
    if first and (T-first).days<14: print('記録が14日より短いので「あと何日」は目安にもならない')
    print('銘柄\t俵\t出た俵\tあと何日\t最後に出た日')
    for v,q in sorted(st.items(),key=lambda x:-x[1]):
        o=outs.get(v,0); print(f'{v}\t{q:g}\t{o:g}\t{round(q/(o/span)) if o else "-"}\t{last.get(v,"記録なし")}')
    print('## 先に使う候補（7年産・古米など、印のある物）')
    for r in sorted(old,key=lambda r:r[1]): print(f'{r[0]}（{r[1]}）{r[2]:g}俵 場所{r[3]} 最後の変更から{r[4]}日')
def num(x):
    try: return int(str(x).replace(',','') or 0)
    except ValueError: return 0
def uriage(a):
    R=json.load(open(a[0],encoding='utf-8')); H=R[0]; T=day(a,1); Y=T-dt.timedelta(1)
    D=defaultdict(dict)
    for r in R[1:]:
        r=dict(zip(H,r)); D[r['日付']][r['お店']]=r
    def tot(d,k='売上合計（円）'): return sum(num(x.get(k)) for x in D.get(str(d),{}).values()) if str(d) in D else None
    print(f'# 売上 {Y}  記録のある日 {len(D)}日')
    if str(Y) not in D: print('昨日の分は、まだ表にありません')
    else:
        for s,x in D[str(Y)].items():
            n=num(x['会計数']); print(f"{s}: {num(x['売上合計（円）']):,}円 {n}件"+(f" 1件平均{num(x['売上合計（円）'])//n:,}円" if n else ''))
        print(f'合計 {tot(Y):,}円')
        try: ly=Y.replace(year=Y.year-1)
        except ValueError: ly=Y-dt.timedelta(365)
        for name,d in(('先週の同じ曜日',Y-dt.timedelta(7)),('去年の同じ曜日',Y-dt.timedelta(364))):
            t=tot(d); print(f'{name}（{d}）: '+('記録なし' if not t else f'{t:,}円 → {100*tot(Y)/t-100:+.0f}%'))
        for s,x in D[str(Y)].items():
            p=[abs(num(D[k][s]['割引'])) for k in D if k<str(Y) and s in D[k]]
            v=abs(num(x['割引']))
            if len(p)>=14 and v>1000 and v>3*sum(p)/len(p): print(f'注意: {s} の割引 {v:,}円（いつもの平均 {sum(p)//len(p):,}円）')
        pays=['現金','PayPay','クレジットカード','新米購入券','その他の支払い']
        bad=[s for s,x in D[str(Y)].items() if abs(sum(num(x[p]) for p in pays)-num(x['売上合計（円）']))>0]
        if bad: print('注意: 支払いの合計が売上と合わない: '+'、'.join(bad))
    M=[d for d in D if d[:7]==str(Y)[:7]]
    if M:
        import calendar
        s=sum(tot(d) for d in M); print(f'今月の記録 {len(M)}日分 {s:,}円（{min(M)}〜{max(M)}）')
        if min(M)[8:]=='01' and len(M)>=7: print(f'今月の着地の見こみ {round(s/len(M)*calendar.monthrange(Y.year,Y.month)[1],-4):,}円（1日平均×日数）')
        for p in['現金','PayPay','クレジットカード']: print(f"{p} {100*sum(tot(d,p) for d in M)/s:.0f}%",end='  ')
        print()
AL={'姫さま':['姫さま'],'幻の米':['幻の米'],'富山コシヒカリ':['富山コシヒカリ'],'山形雪若丸':['雪若丸'],'佐賀夢しずく':['夢しずく'],'岩手ひとめぼれ':['ひとめぼれ'],
'ミルキークイーン':['ミルキークイーン','Milky Queen'],'減農薬コシヒカリ':['減農薬コシヒカリ'],'安城ハツシモ':['ハツシモ'],'おにぎりがうまい米':['おにぎりがうまい米'],
'のどか（愛知コシヒカリ）':['のどか','Nodoka'],'あいちのかおり':['あいちのかおり','Aichi no Kaori'],'つやっこ':['つやっこ'],'西尾にこまる':['にこまる'],'花子':['花子'],'コスパ米':['コスパ米','Cospa']}
def pdfprices(p):
    t=subprocess.run(['pdftotext','-layout',p,'-'],capture_output=True,text=True).stdout; P={}
    for l in t.splitlines():
        m=re.match(r'\s*(\S.*?)\s{3,}(.*\d.*)$',l)
        if not m: continue
        n=re.sub(r'\s','',m[1]); v={int(x) for x in re.findall(r'(?<![\d.])\d{3,5}(?!\d|kg)',m[2])}
        if n and v and '価格' not in n: P.setdefault(n,set()).update(v)
    return P
def plain(t):
    t=re.sub(r'<script.*?</script>|<style.*?</style>|<!--.*?-->','',t,flags=re.S)
    return re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',t))
def site(a):
    root,T=a[0],day(a,1); os.chdir(root)
    F=[f for f in glob.glob('**/*.html',recursive=True) if not f.startswith('_mirror/')]
    X={f:open(f,encoding='utf-8',errors='ignore').read() for f in F}; Q={f:plain(t) for f,t in X.items()}
    P=pdfprices('kakaku.pdf'); print(f'# サイトの点検 {T}  {len(F)}ページ  価格表PDFの銘柄 {len(P)}')
    if len(P)<15: print('注意: 価格表PDFがうまく読めていません。値段の比べは信じないでください')
    ok={}
    for k in AL:
        s=set()
        for n,v in P.items():
            if any(x in n for x in AL[k]): s|=v
        ok[k]=s
    names=[(x,k) for k in AL for x in AL[k]]
    bad=defaultdict(list); n=0
    for f,t in Q.items():
        if f.startswith('tokyo/'): continue
        for m in re.finditer(r'(?:¥ ?(\d{1,2},?\d{3})|(\d{1,2},?\d{3}) ?円)',t):
            pre=t[max(0,m.start()-110):m.start()]
            best=max(((pre.rfind(x),len(x),k) for x,k in names if x in pre),default=None)
            if not best or not ok[best[2]]: continue
            p=int((m[1] or m[2]).replace(',',''))
            if ('翔米' in pre[-60:] or '定期便' in pre) and p>=10000: continue   # ふるさと納税の寄付額
            ti=re.search(r'<title>(.*?)</title>',X[f],re.S); ti=ti[1] if ti else ''
            if any(x in ti and p in ok[k] for x,k in names): n+=1; continue
            n+=1
            if p not in ok[best[2]]: bad[(best[2],p)].append((f,t[max(0,m.start()-40):m.end()]))
    print(f'## 値段: {n}か所を価格表PDFとくらべた。ちがい {len(bad)}種類')
    for (k,p),v in bad.items(): print(f'{k} {p:,}円（PDF: {sorted(ok[k])}） {len(v)}か所 例 {v[0][0]}: {v[0][1]}')
    V=defaultdict(int)
    for t in X.values():
        for m in re.findall(r'kakaku\.pdf\?[^"\'\s]*?v=([\w-]+)',t): V[m]+=1
    print('価格表PDFの版の印:',dict(V))
    red=open('_redirects',encoding='utf-8').read() if os.path.exists('_redirects') else ''
    miss=defaultdict(list)
    for f,t in X.items():
        t=re.sub(r'<!--.*?-->|<script(?![^>]*src).*?</script>','',t,flags=re.S)
        for u in re.findall(r'(?:href|src)=["\']([^"\'#?]+)',t):
            if re.match(r'(?!https?://(?:www\.)?ricepia\.jp)(?:[a-z][a-z0-9+.-]*:|//)',u) or '${' in u or '{{' in u: continue
            u=re.sub(r'^https?://(www\.)?ricepia\.jp','',u) or '/'
            from urllib.parse import unquote
            import html
            q=unquote(html.unescape(u)); p=q.lstrip('/') if q.startswith('/') else os.path.normpath(os.path.join(os.path.dirname(f),q))
            p=p or '.'
            if any(os.path.isfile(x) for x in(p,p+'.html',os.path.join(p,'index.html'))): continue
            if any(l.split() and l.split()[0].rstrip('*').rstrip('/') and ('/'+p).startswith(l.split()[0].rstrip('*').rstrip('/')) for l in red.splitlines() if l.startswith('/')): continue
            miss[u].append(f)
    print(f'## ファイルが見つからないリンク {len(miss)}種類（functions で動く住所もあるので、本物のページで確かめる）')
    for u,v in sorted(miss.items(),key=lambda x:-len(x[1]))[:25]: print(f'{u}  {len(v)}ページ 例 {v[0]}')
    H=defaultdict(set)
    for f,t in Q.items():
        for m in re.finditer(r'(\d{1,2})[:：](\d\d) ?[〜～~\-–—] ?(\d{1,2})[:：](\d\d)',t):
            H[f'{int(m[1])}:{m[2]}-{int(m[3])}:{m[4]}'].add((f,t[max(0,m.start()-35):m.end()+5]))
    print('## 営業時間（本店 9:00-19:30、永吉 10:00-19:00 とちがう書き方だけ）')
    for k,v in H.items():
        if k not in('9:00-19:30','10:00-19:00'): f,s=sorted(v)[0]; print(f'{k} {len(v)}か所 例 {f}: {s}')
    print('## すぎた日付（30日以内にすぎた物。残っていてよい記録もあるので読んで決める）')
    seen=set()
    for f,t in Q.items():
        for m in re.finditer(r'(?:(20\d\d)年)?(\d{1,2})月(\d{1,2})日',t):
            try: d=dt.date(int(m[1]) if m[1] else T.year,int(m[2]),int(m[3]))
            except ValueError: continue
            if not m[1] and (d-T).days>200: d=d.replace(year=d.year-1)
            s=t[max(0,m.start()-25):m.end()+20]
            if 0<(T-d).days<=30 and s not in seen: seen.add(s); print(f'{d} {f}: {s}')
    c={f:len(re.findall('新米',t)) for f,t in Q.items() if '新米' in t}
    print(f'## 「新米」 {len(c)}ページ {sum(c.values())}か所'+('（2027年1月1日から、2026年産を新米と書けない。説明の文は残してよい）' if T>=dt.date(2026,12,25) else ''))
    print('、'.join(f'{f}({n})' for f,n in sorted(c.items(),key=lambda x:-x[1])))
if __name__=='__main__':
    a=sys.argv[1:]
    f={'zaiko':zaiko,'uriage':uriage,'site':site}.get(a[0] if a else '')
    if not f: sys.exit(__doc__)
    f(a[1:])
