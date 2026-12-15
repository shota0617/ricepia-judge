#!/usr/bin/env python3
# 4つの ゲーム（西尾・岡崎・安城・碧南）の 要素を ぜんぶ 1つの CSV に まとめる
# （店主 2026-12-15「すべての要素をCSVに一元化して」「全てを一つのCSVにまとめて」）。
# 読む もの：
#   ・各版の html が 読みこむ 部品（.js）：部品 ごとに 1行、中の 関数（仕組み）と 設定値 も 1つずつ 1行
#   ・名所（spots.json）・セット（sets.json）・カード（photodots.json ＋ 置き場所）・地区（areas.json）
#   ・街の 目印（landmarks.json）・OSM の スポット（osm-spots.json）
#   ・ごほうび（rewards.json）・キャンペーン（campaigns.json）・BGM（nishio-go/bgm ＋ list.json）
# 「西尾・岡崎・安城・碧南」の ○ は、その 版の html か 読みこむ 部品が その もの（ファイル名）を 使って いる こと。
# 使い方：python3 tools/game-elements.py         … docs/game-elements.csv を 書く
#         python3 tools/game-elements.py --check … 今の データと 合って いるか だけ 見る（ちがえば 1 で 終わる）
# 字は データの まま（HTML に しない）。秘密は 読まない。
import csv, io, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'docs', 'game-elements.csv')
EDS = [('nishio', '西尾'), ('okazaki', '岡崎'), ('anjo', '安城'), ('hekinan', '碧南')]
COLS = ['区分', 'ID', '名前', '西尾', '岡崎', '安城', '碧南', '分類', '値', '説明', '出典', 'ライセンス', '作者', 'ファイル', '緯度', '経度']
OSM = '© OpenStreetMap contributors（ODbL）'


def path(rel):
    return os.path.join(ROOT, rel)


def load(rel):
    if not os.path.exists(path(rel)):
        return None
    with open(path(rel), encoding='utf-8') as f:
        return json.load(f)


def text(rel):
    try:
        with open(path(rel), encoding='utf-8') as f:
            return f.read()
    except OSError:
        return ''


def one_line(s, n=240):
    s = re.sub(r'\s+', ' ', str(s if s is not None else '')).strip()
    return s if len(s) <= n else s[:n - 1] + '…'


def marks(ids):
    return ['○' if e in ids else '' for e, _ in EDS]


def row(kind, id_, name, eds, cat='', val='', desc='', src='', lic='', artist='', file='', lat='', lng=''):
    return [kind, one_line(id_, 160), one_line(name, 120), *marks(eds), one_line(cat, 80), one_line(val, 160), one_line(desc), src or '',
            lic or '', one_line(artist, 80), file, lat, lng]


def scripts_of(ed):
    html = text(f'{ed}-go.html')
    return [s.split('?')[0] for s in re.findall(r'<script[^>]*\ssrc="([^"]+)"', html) if not s.startswith('http')]


def src_of(rel):
    # min/ は 元の ファイルを 読む（説明・行の 番号は 元の ファイルで）
    s = rel.replace('/min/', '/')
    return s if os.path.exists(path(s)) else rel


COMMENT = re.compile(r'^\s*(?://+|/\*+|\*)\s?(.*?)\s*(?:\*/)?\s*$')


def head_comment(rel):
    for i, line in enumerate(text(src_of(rel)).splitlines()[:12]):
        m = COMMENT.match(line)
        if m and m.group(1) and not m.group(1).startswith(('eslint', '@', 'global ')):
            return m.group(1)
    return ''


def trailing_comment(line):
    # 行の おわりの // コメント（文字列の 中の // は ざっくり よける）
    m = re.search(r'(?<![:"\'\\])//\s?(.*)$', line)
    return m.group(1).strip() if m else ''


def before_comment(lines, i):
    out = []
    j = i - 1
    while j >= 0 and len(out) < 4:
        m = COMMENT.match(lines[j])
        if not m or not lines[j].strip().startswith(('//', '/*', '*')):
            break
        if m.group(1):
            out.insert(0, m.group(1))
        j -= 1
    return ' '.join(out)


def split_decl(name, val):
    # const A = 1, B = 2 を 2行に（かっこの 中の , では 切らない）
    parts, depth, cur, q = [], 0, '', ''
    for ch in val:
        if q:
            cur += ch
            if ch == q:
                q = ''
            continue
        if ch in '\'"`':
            q = ch
        elif ch in '([{':
            depth += 1
        elif ch in ')]}':
            depth -= 1
        if ch == ',' and depth == 0:
            parts.append(cur)
            cur = ''
            continue
        cur += ch
    parts.append(cur)
    out = [(name, parts[0].strip())]
    for p in parts[1:]:
        m = re.match(r'\s*([A-Za-z_$][\w$]*)\s*=\s*(.*)$', p)
        if not m or depth != 0:
            return [(name, val)]
        out.append((m.group(1), m.group(2).strip()))
    return out


FUNC = re.compile(r'^(?:async\s+)?function\s*\*?\s*([A-Za-z_$][\w$]*)\s*\(')
DECL = re.compile(r'^(?:const|let|var)\s+(.+?)\s*=\s*(.*)$')
PROP_FUNC = re.compile(r'^\s{2}(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(')
PROP_DECL = re.compile(r'^\s{2}(?:const|let)\s+([A-Z][A-Z0-9_]+)\s*=\s*(.*)$')


def code_rows(rel, eds):
    # 部品の 中の 仕組み（いちばん 外の 関数）と 設定値（いちばん 外の const・let）。
    # 部品 全体を (() => { … })() で つつむ 書き方では、2字 さげた 関数と 大文字の 定数を 見る
    src = src_of(rel)
    lines = text(src).splitlines()
    wrapped = sum(1 for l in lines if FUNC.match(l)) == 0
    out = []
    for i, line in enumerate(lines):
        f = (PROP_FUNC if wrapped else FUNC).match(line)
        if f:
            desc = trailing_comment(line) or before_comment(lines, i)
            out.append(row('仕組み', f.group(1), f.group(1), eds, cat=os.path.basename(rel), desc=desc, file=f'{src}:{i + 1}'))
            continue
        d = (PROP_DECL if wrapped else DECL).match(line)
        if d:
            names, val = d.group(1), d.group(2)
            if names.startswith(('{', '[')) and not wrapped:
                names = names.strip('{}[] ')
            desc = trailing_comment(line) or before_comment(lines, i)
            v = re.sub(r'\s*//.*$', '', val).rstrip(';').strip()
            for n2, v2 in split_decl(names, v):
                out.append(row('設定値', n2, n2, eds, cat=os.path.basename(rel), val=v2, desc=desc, file=f'{src}:{i + 1}'))
    return out


def users_of(name, ed_code):
    # その ファイル名を 使う 版（html と 読みこむ 部品の 中に 名前が ある）
    return {ed for ed, code in ed_code.items() if name in code}


def git_files(prefix):
    try:
        r = subprocess.run(['git', 'ls-files', prefix], cwd=ROOT, capture_output=True, text=True, check=True)
        return [l for l in r.stdout.splitlines() if l]
    except (OSError, subprocess.CalledProcessError):
        return []


def build():
    rows = []
    mods = {}
    for ed, _ in EDS:
        for s in scripts_of(ed):
            mods.setdefault(s, set()).add(ed)
    order = sorted(mods, key=lambda k: (k.split('/')[0] != 'nishio-go', k))
    ed_code = {ed: text(f'{ed}-go.html') + '\n'.join(text(src_of(s)) for s in order if ed in mods[s]) for ed, _ in EDS}

    # 1. 部品（ファイル ごと）と 中の 仕組み・設定値
    for s in order:
        rows.append(row('部品', os.path.basename(s), os.path.basename(s).replace('.js', ''), mods[s], cat=s.split('/')[0],
                        val=f'{len(text(src_of(s)).splitlines())}行', desc=head_comment(s), file=src_of(s)))
    for s in order:
        rows.extend(code_rows(s, mods[s]))

    # 2. 名所・セット
    for ed, _ in EDS:
        for sp in (load(f'{ed}-go/spots.json') or {}).get('spots', []):
            rows.append(row('名所', sp.get('id', ''), sp.get('name', ''), {ed}, cat=sp.get('cat') or sp.get('area') or '',
                            val=sp.get('icon', ''), desc=sp.get('desc', ''), src=sp.get('src') or sp.get('url') or '',
                            file=f'{ed}-go/spots.json', lat=sp.get('lat', ''), lng=sp.get('lng', '')))
    for ed, _ in EDS:
        for st in (load(f'{ed}-go/sets.json') or {}).get('sets', []):
            rows.append(row('セット', st.get('id', ''), st.get('name', ''), {ed}, val=f"{len(st.get('spots', []))}か所",
                            desc=' / '.join(st.get('spots', [])) + ('（' + st['why'] + '）' if st.get('why') else ''), file=f'{ed}-go/sets.json'))

    # 3. カード（写真の ドット絵）と 置き場所
    for ed, _ in EDS:
        cards = load(f'{ed}-go/photodots.json') or []
        places = load(f'{ed}-go/photodot-places.json') or {}
        pins = {}
        if ed == 'nishio':
            for p in (load('nishio-go/photodot-pins.json') or {}).get('pins', []):
                if isinstance(p, list) and len(p) >= 3:
                    pins[p[0]] = (p[1], p[2])
        for i, c in enumerate(cards):
            ll = places.get(c.get('file', '')) or pins.get(i) or ['', '']
            rows.append(row('カード', c.get('file', ''), c.get('name', ''), {ed}, cat=c.get('category', ''),
                            desc=c.get('subject') or c.get('caption') or '', src=c.get('source', ''), lic=c.get('license', ''),
                            artist=c.get('artist', ''), file=f'{ed}-go/photodots.json', lat=ll[0], lng=ll[1]))

    # 4. 地区（西尾）
    a = load('nishio-go/areas.json') or {}
    for ar in a.get('areas', []):
        rows.append(row('地区', ar.get('id', ''), ar.get('name', ''), users_of('areas.json', ed_code), cat=ar.get('catch', ''),
                        val=f"人口 {ar.get('population', '')}・{ar.get('areaKm2', '')}km²", desc=ar.get('summary', ''),
                        src=' '.join(ar.get('sources', [])[:2]), file='nishio-go/areas.json', lat=ar.get('lat', ''), lng=ar.get('lng', '')))

    # 5. 街の 目印・OSM の スポット（地図に 出る もの）
    lm_eds = users_of('landmarks.json', ed_code)
    for i, it in enumerate((load('nishio-go/landmarks.json') or {}).get('items', [])):
        if isinstance(it, list) and len(it) >= 4:
            rows.append(row('目印', f'lm{i}', it[3], lm_eds, cat=it[2], lic=OSM, file='nishio-go/landmarks.json', lat=it[0], lng=it[1]))
    os_eds = users_of('osm-spots.json', ed_code)
    for it in (load('nishio-go/osm-spots.json') or {}).get('items', []):
        if isinstance(it, list) and len(it) >= 5:
            rows.append(row('OSMスポット', it[0], it[1], os_eds, cat=it[2], val=it[5] if len(it) > 5 else '', lic=OSM,
                            file='nishio-go/osm-spots.json', lat=it[3], lng=it[4]))

    # 6. ごほうび・キャンペーン
    for r in (load('nishio-go/rewards.json') or {}).get('rewards', []):
        rows.append(row('ごほうび', r.get('id', ''), r.get('name', ''), users_of('rewards.json', ed_code), cat='有効' if r.get('active') else '止めて いる',
                        val=f"{r.get('cost', '')}pt", desc=r.get('desc', ''), file='nishio-go/rewards.json'))
    for c in (load('nishio-go/campaigns.json') or {}).get('campaigns', []):
        rows.append(row('キャンペーン', c.get('id', ''), c.get('title', ''), users_of('campaigns.json', ed_code),
                        cat=f"{c.get('from', '')}〜{c.get('to', '')}", desc=c.get('text', ''), src=c.get('url', ''), file='nishio-go/campaigns.json'))

    # 7. BGM（ファイルと 曲の 表）
    for f in git_files('nishio-go/bgm'):
        if not f.lower().endswith(('.mp3', '.ogg', '.m4a', '.wav')) or '/bgm/s/' in f:
            continue
        name = os.path.basename(f)
        rows.append(row('BGM', name, os.path.splitext(name)[0], users_of(os.path.splitext(name)[0], ed_code) & users_of('bgm/', ed_code), file=f))
    song_eds = users_of('bgm/s', ed_code) | users_of('list.json', ed_code)
    for s in load('nishio-go/bgm/list.json') or []:
        rows.append(row('BGM曲', s.get('f', ''), s.get('t', ''), song_eds, cat=f"{s.get('m', '')}・{s.get('style', '')}",
                        val=f"{s.get('bpm', '')}bpm・{s.get('key', '')}", file=f"nishio-go/bgm/s/{s.get('f', '')}.mp3"))

    buf = io.StringIO()
    w = csv.writer(buf, lineterminator='\n')
    w.writerow(COLS)
    w.writerows(rows)
    return buf.getvalue(), rows


def main():
    out_text, rows = build()
    if '--check' in sys.argv:
        old = open(OUT, encoding='utf-8-sig').read() if os.path.exists(OUT) else ''
        if old != out_text:
            print('ちがう：python3 tools/game-elements.py で 作り直して ください')
            sys.exit(1)
        print(f'ok：{len(rows)} 行')
        return
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w', encoding='utf-8-sig', newline='') as f:   # Excel で 字が 化けない ように BOM つき
        f.write(out_text)
    kinds = {}
    for r in rows:
        kinds[r[0]] = kinds.get(r[0], 0) + 1
    print(f'{OUT}：{len(rows)} 行', kinds)


if __name__ == '__main__':
    main()
