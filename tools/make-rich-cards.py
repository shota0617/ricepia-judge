#!/usr/bin/env python3
"""リッチカード（プレミアムの 絵）を 台本 から 作る。

運営者 2026-12-08「このリッチカードを作成するスクリプト言語を一から作成」。
台本（tools/rich-cards.txt）は 小さな ことば で 書く：まち・カード・写真・切る・色・明暗。
この ファイルが その ことば を 読んで（字を 分ける → 文に 組む → 確かめる → 動かす）、
<まち>-go/premium/ に 880×880 の 絵を 作る。

きまり：
- 写真は その カードの 出典（photodots.json の source）と 同じ もの だけ。ちがえば 止まる（別の 場所の 写真を まちがえて 使わない）。
- 写真を 取る 先は Wikimedia Commons だけ（https・きまった 2つの ホスト）。サイト名 だけ を 名のり、間を あけて、きまった 大きさ（1280px）で 取る。
- 台本の 字は ファイル名と 数 だけ。命令として 動かす ことは しない。
"""
import argparse
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPT = ROOT / 'tools' / 'rich-cards.txt'
CITIES = {'西尾': 'nishio', '岡崎': 'okazaki', '安城': 'anjo', '碧南': 'hekinan',
          'nishio': 'nishio', 'okazaki': 'okazaki', 'anjo': 'anjo', 'hekinan': 'hekinan'}
SIZE = 880            # できあがりの 大きさ
WIDTH = 1280          # 取る 写真の 幅（Wikimedia が すすめる 大きさ の 1つ）
WAIT = 6              # 1枚 ごと の 間（秒）
AGENT = 'RicepiaCardTool/1.0 (https://go.ricepia.jp/)'   # サイト名 だけ。人の 名前・メールは 入れない
NAME = re.compile(r'^[A-Za-z0-9][A-Za-z0-9._()\-]*\.(?:jpe?g|png|webp)$', re.I)   # カード（岡崎は .webp）
# 写真：Commons の 名前は「,」や「ō」も 使う。道（/ \\）・「..」・URL の 記号は 通さない
PHOTO = re.compile(r'^(?!.*\.\.)[^\W_][\w.,()\-]*\.(?:jpe?g|png)$', re.I)


class ScriptError(Exception):
    """台本の まちがい（何行めか つき）。"""


# ---- 1. 字を 分ける ----
def tokens(text):
    """台本を (行の 番号, [ことば…]) に 分ける。# から 右と 空の 行は すてる。"""
    out = []
    for no, line in enumerate(text.splitlines(), 1):
        words = line.split('#', 1)[0].split()
        if words:
            out.append((no, words))
    return out


# ---- 2. 文に 組む ----
def _number(word, no, what, lo, hi, kind=int):
    try:
        value = kind(word)
    except ValueError:
        raise ScriptError(f'{no}行め：{what} は 数で 書く（{word}）') from None
    if not lo <= value <= hi:
        raise ScriptError(f'{no}行め：{what} は {lo}〜{hi}（{word}）')
    return value


def parse(text):
    """台本 → カードの 表 [{city, card, photo, left, top, width, color, contrast, line}]。"""
    cards, city, cur = [], None, None
    for no, words in tokens(text):
        head, rest = words[0], words[1:]
        if head == 'まち':
            if len(rest) != 1 or rest[0] not in CITIES:
                raise ScriptError(f'{no}行め：まち は 西尾・岡崎・安城・碧南 の どれか')
            city, cur = CITIES[rest[0]], None
        elif head == 'カード':
            if city is None:
                raise ScriptError(f'{no}行め：カード の 前に まち を 書く')
            if len(rest) != 1 or not NAME.match(rest[0]):
                raise ScriptError(f'{no}行め：カード は ドット絵の ファイル名 を 1つ')
            if any(c['city'] == city and c['card'] == rest[0] for c in cards):
                raise ScriptError(f'{no}行め：同じ カードが 2回 ある（{rest[0]}）')
            cur = {'city': city, 'card': rest[0], 'photo': None, 'left': None, 'top': None, 'width': None,
                   'color': 1.08, 'contrast': 1.04, 'line': no}
            cards.append(cur)
        elif cur is None:
            raise ScriptError(f'{no}行め：「{head}」の 前に カード を 書く')
        elif head == '写真':
            if len(rest) != 1 or not PHOTO.match(rest[0]):
                raise ScriptError(f'{no}行め：写真 は Wikimedia Commons の ファイル名 を 1つ')
            cur['photo'] = rest[0]
        elif head == '切る':
            if len(rest) != 6 or rest[0::2] != ['左', '上', '幅']:
                raise ScriptError(f'{no}行め：切る は「切る 左 <数> 上 <数> 幅 <数>」')
            cur['left'] = _number(rest[1], no, '左', 0, WIDTH)
            cur['top'] = _number(rest[3], no, '上', 0, 4000)
            cur['width'] = _number(rest[5], no, '幅', 200, WIDTH)
        elif head == '色':
            if len(rest) != 1:
                raise ScriptError(f'{no}行め：色 は 数を 1つ')
            cur['color'] = _number(rest[0], no, '色', 0.5, 1.5, float)
        elif head == '明暗':
            if len(rest) != 1:
                raise ScriptError(f'{no}行め：明暗 は 数を 1つ')
            cur['contrast'] = _number(rest[0], no, '明暗', 0.5, 1.5, float)
        else:
            raise ScriptError(f'{no}行め：知らない ことば「{head}」')
    for c in cards:
        if c['photo'] is None or c['width'] is None:
            raise ScriptError(f"{c['line']}行め：カード {c['card']} に 写真 と 切る が いる")
        if c['left'] + c['width'] > WIDTH:
            raise ScriptError(f"{c['line']}行め：切る 所が 写真の 幅（{WIDTH}）を はみ出す")
    return cards


# ---- 3. 確かめる ----
def out_name(card):
    """ゲーム（gotouchi-cards.js の premiumSrc）と 同じ 名前の 決め方。"""
    return re.sub(r'[^A-Za-z0-9]+', '_', re.sub(r'\.[^.]+$', '', card)) + '.jpg'


def out_path(c):
    return ROOT / f"{c['city']}-go" / 'premium' / out_name(c['card'])


def photo_of_source(source):
    """出典の URL（…/wiki/File:名前）→ ファイル名。"""
    m = re.search(r'/wiki/File:(.+)$', source or '')
    return urllib.parse.unquote(m.group(1)).replace(' ', '_') if m else ''


def validate(cards):
    """カードが 登録に あり、写真が その 出典と 同じ か。出典の 行（作者・ライセンス）を 足して 返す。"""
    books = {}
    for c in cards:
        if c['city'] not in books:
            books[c['city']] = {p['file']: p for p in json.loads((ROOT / f"{c['city']}-go" / 'photodots.json').read_text(encoding='utf-8'))}
        entry = books[c['city']].get(c['card'])
        if not entry:
            raise ScriptError(f"{c['line']}行め：カード {c['card']} は {c['city']}-go/photodots.json に 無い")
        if photo_of_source(entry.get('source')) != c['photo'].replace(' ', '_'):
            raise ScriptError(f"{c['line']}行め：写真 {c['photo']} は この カードの 出典（{photo_of_source(entry.get('source'))}）と ちがう")
        c.update(name=entry.get('name', ''), artist=entry.get('artist', ''), license=entry.get('license', ''))
    return cards


def table_has(c):
    """ゲームの 表（PREMIUM／PREMIUM_ED）に この カードが あるか。"""
    src = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')
    if c['city'] == 'nishio':
        block = src[src.index('const PREMIUM = {'):src.index('const PREMIUM_ED = {')]
    else:
        block = src[src.index('const PREMIUM_ED = {'):src.index('const premiumOf')]
        m = re.search(r'\b' + c['city'] + r': \{([^}]*)\}', block)
        block = m.group(1) if m else ''
    return f"'{c['card']}'" in block


# ---- 4. 動かす ----
def _get(url):
    host = urllib.parse.urlsplit(url)
    if host.scheme != 'https' or host.hostname not in ('commons.wikimedia.org', 'upload.wikimedia.org'):
        raise ScriptError(f'取りに 行けない 先：{host.hostname}')
    req = urllib.request.Request(url, headers={'User-Agent': AGENT})
    with urllib.request.urlopen(req, timeout=40) as res:
        return res.read()


def fetch(photo, cache):
    """写真（幅 1280）を 取る。前に 取った ものが あれば 使う。"""
    path = cache / photo
    if path.is_file() and path.stat().st_size > 10_000:
        return path
    api = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({
        'action': 'query', 'format': 'json', 'prop': 'imageinfo', 'iiprop': 'url', 'iiurlwidth': WIDTH, 'titles': 'File:' + photo})
    pages = json.loads(_get(api).decode('utf-8'))['query']['pages']
    info = next(iter(pages.values())).get('imageinfo')
    if not info:
        raise ScriptError(f'Wikimedia Commons に 写真が 無い：{photo}')
    url = info[0]['thumburl'].split('?', 1)[0].replace('https://thumb.wikimedia.org/', 'https://upload.wikimedia.org/')
    if '/thumb/' not in url:   # もとが 1280 より 小さい 写真は、きまった 大きさの 道に 直す
        url = url.replace('/commons/', '/commons/thumb/', 1) + f'/{WIDTH}px-' + url.rsplit('/', 1)[1]
    time.sleep(WAIT)
    cache.mkdir(parents=True, exist_ok=True)
    path.write_bytes(_get(url))
    return path


def render(c, photo_path):
    from PIL import Image, ImageEnhance
    im = Image.open(photo_path).convert('RGB')
    if im.width != WIDTH:
        im = im.resize((WIDTH, round(im.height * WIDTH / im.width)), Image.LANCZOS)
    if c['top'] + c['width'] > im.height:
        raise ScriptError(f"{c['line']}行め：切る 所が 写真の 高さ（{im.height}）を はみ出す")
    im = im.crop((c['left'], c['top'], c['left'] + c['width'], c['top'] + c['width'])).resize((SIZE, SIZE), Image.LANCZOS)
    im = ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(c['color'])).enhance(c['contrast'])
    path = out_path(c)
    path.parent.mkdir(parents=True, exist_ok=True)
    # 重すぎない 絵に する（tests/test_gotouchi_premium.py：400KB 未満）。細かい 絵（桜 など）は 質を 少しずつ 下げる
    for q in (84, 80, 76, 72, 68):
        im.save(path, quality=q, optimize=True, progressive=True)
        if path.stat().st_size < 380_000:
            break
    return path


def main(argv=None):
    ap = argparse.ArgumentParser(description='リッチカード（プレミアムの 絵）を 台本 から 作る')
    ap.add_argument('--script', default=str(SCRIPT))
    ap.add_argument('--check', action='store_true', help='網を 使わず、台本・絵・表が そろって いるか 見る')
    ap.add_argument('--cache', default='', help='取った 写真を 置く 所（無ければ 作業用の 場所）')
    ap.add_argument('--only', default='', help='この カード だけ 作る')
    a = ap.parse_args(argv)
    try:
        cards = validate(parse(Path(a.script).read_text(encoding='utf-8')))
        if a.only:
            cards = [c for c in cards if c['card'] == a.only]
        bad = 0
        for c in cards:
            if not a.check:
                import tempfile
                cache = Path(a.cache) if a.cache else Path(tempfile.gettempdir()) / 'rich-card-photos'
                try:
                    render(c, fetch(c['photo'], cache))
                except OSError as e:   # 取りすぎ（429）・網が 無い など
                    bad += 1
                    print(f"取れなかった：{c['photo']}（{e}）")
                    continue
            ok_file, ok_table = out_path(c).is_file(), table_has(c)
            bad += (not ok_file) + (not ok_table)
            print(f"{'○' if ok_file and ok_table else '✗'} {c['city']} {c['name']}　{out_path(c).relative_to(ROOT)}"
                  f"{'' if ok_file else '　絵が 無い'}{'' if ok_table else '　ゲームの 表（gotouchi-cards.js）に 無い'}"
                  f"　出典：{c['photo']}・{c['artist']}・{c['license']}")
        print(f'{len(cards)}枚　そろって いない：{bad}')
        return 1 if bad else 0
    except ScriptError as e:
        print(f'台本の まちがい：{e}')
        return 2


if __name__ == '__main__':
    sys.exit(main())
