#!/usr/bin/env python3
# 4つの ゲーム（西尾・岡崎・安城・碧南）の 要素を 1つの CSV に まとめる（店主 2026-12-15「すべての要素をCSVに一元化して」）。
# 読む もの：各版の html が 読みこむ 部品（.js）・名所（spots.json）・カード（photodots.json）・セット（sets.json）・
#           ごほうび（rewards.json）・キャンペーン（campaigns.json）・BGM（nishio-go/bgm）。
# 使い方：python3 tools/game-elements.py         … docs/game-elements.csv を 書く
#         python3 tools/game-elements.py --check … 今の データと 合って いるか だけ 見る（ちがえば 1 で 終わる）
# 字は データの まま（HTML に しない）。秘密は 読まない。
import csv, io, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'docs', 'game-elements.csv')
EDS = [('nishio', '西尾'), ('okazaki', '岡崎'), ('anjo', '安城'), ('hekinan', '碧南')]
COLS = ['区分', 'ID', '名前', '西尾', '岡崎', '安城', '碧南', '分類', '説明', '出典', 'ライセンス', '作者', 'ファイル', '緯度', '経度']


def load(rel):
    p = os.path.join(ROOT, rel)
    if not os.path.exists(p):
        return None
    with open(p, encoding='utf-8') as f:
        return json.load(f)


def one_line(s, n=200):
    s = re.sub(r'\s+', ' ', str(s or '')).strip()
    return s if len(s) <= n else s[:n - 1] + '…'


def head_comment(rel):
    # 部品の いちばん 上の 説明（min/ の ときは 元の ファイルを 読む）
    src = rel.replace('/min/', '/')
    p = os.path.join(ROOT, src if os.path.exists(os.path.join(ROOT, src)) else rel)
    try:
        with open(p, encoding='utf-8') as f:
            for i, line in enumerate(f):
                if i > 12:
                    break
                t = line.strip()
                m = re.match(r'^(?://+|/\*+|\*)\s*(.+?)\s*(?:\*/)?$', t)
                if m and m.group(1) and not m.group(1).startswith('eslint') and not m.group(1).startswith('@'):
                    return one_line(m.group(1))
    except OSError:
        pass
    return ''


def marks(ids):
    return ['○' if e in ids else '' for e, _ in EDS]


def row(kind, id_, name, eds, cat='', desc='', src='', lic='', artist='', file='', lat='', lng=''):
    return [kind, id_, one_line(name, 120), *marks(eds), one_line(cat, 60), one_line(desc), src or '', lic or '', one_line(artist, 80), file, lat, lng]


def scripts_of(ed):
    p = os.path.join(ROOT, f'{ed}-go.html')
    with open(p, encoding='utf-8') as f:
        html = f.read()
    return [s.split('?')[0] for s in re.findall(r'<script[^>]*\ssrc="([^"]+)"', html) if not s.startswith('http')]


def build():
    rows = []
    # 1. 部品（仕組み）：どの 版が 読みこむか
    mods = {}
    for ed, _ in EDS:
        for s in scripts_of(ed):
            mods.setdefault(s, set()).add(ed)
    for s in sorted(mods, key=lambda k: (k.split('/')[0] != 'nishio-go', k)):
        rows.append(row('部品', os.path.basename(s), os.path.basename(s).replace('.js', ''), mods[s], cat=s.split('/')[0], desc=head_comment(s), file=s))
    # 2. 名所
    for ed, _ in EDS:
        d = load(f'{ed}-go/spots.json')
        for sp in (d or {}).get('spots', []):
            rows.append(row('名所', sp.get('id', ''), sp.get('name', ''), {ed}, cat=sp.get('cat') or sp.get('area') or '',
                            desc=sp.get('desc', ''), src=sp.get('src') or sp.get('url') or '', file=f'{ed}-go/spots.json',
                            lat=sp.get('lat', ''), lng=sp.get('lng', '')))
    # 3. セット
    for ed, _ in EDS:
        d = load(f'{ed}-go/sets.json')
        for st in (d or {}).get('sets', []):
            rows.append(row('セット', st.get('id', ''), st.get('name', ''), {ed}, cat=f"{len(st.get('spots', []))}か所",
                            desc=' / '.join(st.get('spots', [])) + ('（' + st['why'] + '）' if st.get('why') else ''), file=f'{ed}-go/sets.json'))
    # 4. カード（写真の ドット絵）
    for ed, _ in EDS:
        for c in load(f'{ed}-go/photodots.json') or []:
            rows.append(row('カード', c.get('file', ''), c.get('name', ''), {ed}, cat=c.get('category', ''),
                            desc=c.get('subject') or c.get('caption') or '', src=c.get('source', ''), lic=c.get('license', ''),
                            artist=c.get('artist', ''), file=f'{ed}-go/photodots.json'))
    # 5. ごほうび・キャンペーン（西尾）
    d = load('nishio-go/rewards.json') or {}
    for r in d.get('rewards', []):
        rows.append(row('ごほうび', r.get('id', ''), r.get('name', ''), {'nishio'}, cat='有効' if r.get('active') else '止めて いる',
                        desc=r.get('desc', ''), file='nishio-go/rewards.json'))
    d = load('nishio-go/campaigns.json') or {}
    for c in d.get('campaigns', []):
        rows.append(row('キャンペーン', c.get('id', ''), c.get('title', ''), {'nishio'}, cat=f"{c.get('from', '')}〜{c.get('to', '')}",
                        desc=c.get('text', ''), src=c.get('url', ''), file='nishio-go/campaigns.json'))
    # 6. BGM
    bdir = os.path.join(ROOT, 'nishio-go', 'bgm')
    if os.path.isdir(bdir):
        for fn in sorted(os.listdir(bdir)):
            if fn.startswith('.') or not fn.lower().endswith(('.mp3', '.ogg', '.m4a', '.wav')):
                continue
            rows.append(row('BGM', fn, os.path.splitext(fn)[0], set(), file=f'nishio-go/bgm/{fn}'))
    buf = io.StringIO()
    w = csv.writer(buf, lineterminator='\n')
    w.writerow(COLS)
    w.writerows(rows)
    return buf.getvalue(), rows


def main():
    text, rows = build()
    if '--check' in sys.argv:
        old = open(OUT, encoding='utf-8-sig').read() if os.path.exists(OUT) else ''
        if old != text:
            print('ちがう：python3 tools/game-elements.py で 作り直して ください')
            sys.exit(1)
        print(f'ok：{len(rows)} 行')
        return
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w', encoding='utf-8-sig', newline='') as f:   # Excel で 字が 化けない ように BOM つき
        f.write(text)
    kinds = {}
    for r in rows:
        kinds[r[0]] = kinds.get(r[0], 0) + 1
    print(f'{OUT}：{len(rows)} 行', kinds)


if __name__ == '__main__':
    main()
