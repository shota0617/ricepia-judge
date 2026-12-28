"""公開のコードに、鍵やパスワードが混じっていないかを見る道具（読むだけ）。
使い方: python3 -I tools/kagi_check.py <gitで写し取ったフォルダ>
出るのは種類・ファイル・行・初めの14字だけ。pdf.min.js、world.json、field.wasm、mishin.html、テスト用の値は、2026-12-28に確かめた当たりちがい。
"""
import re,sys,os,subprocess
P={'stripe':r'(sk|rk)_live_[0-9A-Za-z]{10,}','stripe_wh':r'whsec_[0-9A-Za-z]{16,}','aws':r'AKIA[0-9A-Z]{16}','google':r'AIza[0-9A-Za-z_\-]{35}','openai/anthropic':r'sk-(ant-|proj-)?[0-9A-Za-z_\-]{24,}','github':r'gh[pousr]_[0-9A-Za-z]{30,}','slack':r'xox[baprs]-[0-9A-Za-z-]{10,}','privkey':r'-----BEGIN [A-Z ]*PRIVATE KEY','jwt':r'eyJ[\w-]{15,}\.eyJ[\w-]{15,}\.[\w-]{10,}','line_token':r'[0-9A-Za-z+/]{150,}=','meta':r'EAA[0-9A-Za-z]{40,}','pw_assign':r'''(?i)\b(password|passwd|passcode|secret|admin_?key|stats_?key|api_?key|token|pin|パスワード|暗証)\b['"]?\s*[:=]\s*['"][^'"$<{}\s]{4,60}['"]'''}
root=sys.argv[1]
for f in subprocess.run(['git','-C',root,'ls-files','-z'],capture_output=True,text=True).stdout.split('\0'):
    p=os.path.join(root,f)
    if not f or not os.path.isfile(p) or re.search(r'\.(jpe?g|png|webp|mp[34]|pdf|ico|woff2?|gif|mov)$|package-lock',f,re.I):continue
    t=open(p,errors='ignore').read()
    for k,r in P.items():
        for m in list(re.finditer(r,t))[:4]:
            s=m[0]
            if k=='line_token' and ('base64' in t[max(0,m.start()-200):m.start()] or len(s)>400):continue
            print(k,f,t.count('\n',0,m.start())+1,(s[:14]+'…%d字'%len(s)))
