"""3DCG カード（店主 2026-12-09「3DCGで作った3DCGカードも追加」）：Blender で 作った 名所の 立体の 絵を、岡崎・安城・碧南の カードに する。"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WANT = {'okazaki': 7, 'anjo': 13, 'hekinan': 15}


def test_tool_check_passes_and_counts():
    r = subprocess.run([sys.executable, 'tools/make-cg-cards.py', '--check'], cwd=ROOT, capture_output=True, text=True, timeout=120)
    assert r.returncode == 0, r.stdout + r.stderr
    for city, n in WANT.items():
        rows = [x for x in json.loads((ROOT / f'{city}-go' / 'photodots.json').read_text(encoding='utf-8')) if x['category'] == '3DCG']
        assert len(rows) == n, (city, len(rows))
        for x in rows:
            assert x['file'].startswith('cg-') and x['license'] == '自作' and x['artist'] == 'らいすぴあ'
            assert x['source'] == 'https://go.ricepia.jp/nishio-go/art/giant/' + x['file'][3:-8] + '.png'
            assert (ROOT / 'nishio-go' / 'art' / 'giant' / (x['file'][3:-8] + '.png')).is_file()


def test_card_credit_says_it_is_not_a_photo():
    code = r'''
      const vm = require('vm'), fs = require('fs');
      const win = { document: undefined }; win.window = win;
      const src = fs.readFileSync('nishio-go/gotouchi-cards.js', 'utf8');
      const i = src.indexOf('  const CREDIT_HOSTS ='), j = src.indexOf('  /* ===== アルバムの 見せ方');
      const f = new Function('const ED = { credit: "" };' + src.slice(i, j) + '\n return creditOf;')();
      console.log(JSON.stringify([f({ category: '3DCG', license: '自作', artist: 'らいすぴあ', source: 'https://go.ricepia.jp/nishio-go/art/giant/anjo-cityhall.png' }),
                                  f({ category: '名所', license: 'CC0', artist: 'A', source: 'https://commons.wikimedia.org/wiki/File:A.jpg' })]));
    '''
    r = subprocess.run(['node', '-e', code], cwd=ROOT, capture_output=True, text=True, timeout=60)
    assert r.returncode == 0, r.stderr[-600:]
    cg, photo = json.loads(r.stdout)
    assert cg == {'text': '絵：らいすぴあ（3DCG で 自作）', 'href': '', 'sa': False, 'ok': True}
    assert photo['text'] == '写真：A（CC0）' and photo['href'].startswith('https://commons.wikimedia.org/')


def test_list_page_does_not_call_it_a_photo():
    for city in WANT:
        assert "photo.category === '3DCG' ? 'もとの 絵' : '元写真'" in (ROOT / f'{city}-go' / 'photodots.html').read_text(encoding='utf-8')


def test_nishio_cards_sit_on_their_spot():
    """西尾（店主 2026-12-09「西尾にも 3DCG カードを 入れて。」）：西尾市の 名所 79か所。名所の 緯度・経度に そのまま 置く。当店は 入れない"""
    rows = [x for x in json.loads((ROOT / 'nishio-go' / 'photodots.json').read_text(encoding='utf-8')) if x.get('category') == '3DCG']
    spots = {s['name']: s for s in json.loads((ROOT / 'nishio-go' / 'spots.json').read_text(encoding='utf-8'))['spots']}
    places = json.loads((ROOT / 'nishio-go' / 'photodot-places.json').read_text(encoding='utf-8'))
    assert len(rows) == 79
    for x in rows:
        s = spots[x['name']]
        assert not s.get('shop') and s['area'] in ('nishio', 'isshiki', 'sakushima', 'kira', 'hazu')
        assert x['file'] == 'cg-' + s['id'] + '_dot.png' and places[x['file']] == [s['lat'], s['lng']]
        assert (ROOT / 'nishio-go' / 'photodots-s' / (x['file'][:-4] + '.webp')).is_file()
