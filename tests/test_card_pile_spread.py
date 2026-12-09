"""山を ほぐす（店主 2026-12-09「スタート位置に特に重点的にカードを配置して、他はまんべんなく」→ えらんだ 形「山を ほぐして 広げる」）。

同じ 1点に かさなって いた カードを、その 名所の まわりに 広げる。写真の 名所は 変えない。
"""
import json
import math
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JS = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')


def _spread(cards, start):
    code = """
global.window = { localStorage: { getItem() { return null; }, setItem() {} }, addEventListener() {} };
global.document = { addEventListener() {}, readyState: 'loading', querySelector() { return null; }, getElementById() { return null; } };
try { require(process.argv[1]); } catch (e) { /* 画面の 部分は 動かさない */ }
const G = window.nishioGotouchiCards, a = JSON.parse(process.argv[2]);
const n = G.spreadPiles(a[0], a[1]);
console.log(JSON.stringify({ n, cards: a[0], near: G.SPREAD_NEAR, far: G.SPREAD_FAR, start: G.SPREAD_START, home: G.NISHIO_START }));
"""
    out = subprocess.run(['node', '-e', code, str(ROOT / 'nishio-go' / 'gotouchi-cards.js'), json.dumps([cards, start])],
                         capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr[-400:]
    return json.loads(out.stdout.strip().splitlines()[-1])


def _pile(n, x, y, laid=0):
    return [{'file': 'f%03d' % i, 'tile': {'x': x, 'y': y}, 'dx': (i % 2) * 3.0 if i < laid else 0, 'dy': -(i // 2) * 3.2 if i < laid else 0, 'laid': i < laid} for i in range(n)]


def _pos(c):
    return (c['tile']['x'] + c['dx'], c['tile']['y'] + c['dy'])


def test_a_pile_is_spread_around_its_place_and_no_two_cards_share_a_point():
    r = _spread(_pile(68, 500, 500, laid=4), {'x': 9000, 'y': 9000})
    assert r['n'] == 64                                    # その日 写真として ならべる 4枚は 動かさない
    pts = [_pos(c) for c in r['cards']]
    assert len(set(pts)) == 68                             # 前は 65枚が 同じ 1点（直す 前の ファイルでは ここで 落ちる）
    far = max(math.hypot(x - 500, y - 500) for x, y in pts)
    assert 10 < far <= r['far'] * math.sqrt(68 + 4) + 0.1   # その 名所の まわり（68枚で 26マス＝約 200m まで）


def test_laid_cards_keep_their_place():
    r = _spread(_pile(10, 0, 0, laid=4), {'x': 0, 'y': 0})
    assert [(c['dx'], c['dy']) for c in r['cards'][:4]] == [(0, 0), (3.0, 0), (0, -3.2), (3.0, -3.2)]
    assert not any(c.get('sp') for c in r['cards'][:4]) and all(c.get('sp') for c in r['cards'][4:])


def test_the_start_is_packed_closer_than_other_places():
    near = _spread(_pile(40, 10, 10), {'x': 0, 'y': 0})
    away = _spread(_pile(40, 10, 10), {'x': 500, 'y': 0})
    reach = lambda r: max(math.hypot(c['dx'], c['dy']) for c in r['cards'])
    assert near['near'] < near['far'] and reach(near) < reach(away)
    inside = lambda r, d: sum(math.hypot(c['dx'], c['dy']) <= d for c in r['cards'])
    assert inside(near, 10) > inside(away, 10)             # スタートの まわり 10マス（80m）に ある 枚数が 多い


def test_same_place_every_day_and_single_cards_do_not_move():
    a = _spread(_pile(12, 3, 3, laid=4), None)
    b = _spread(list(reversed(_pile(12, 3, 3))), None)      # ならべる 写真が 日で 変わっても・順が 変わっても
    pa = {c['file']: (c['dx'], c['dy']) for c in a['cards'] if c.get('sp')}
    pb = {c['file']: (c['dx'], c['dy']) for c in b['cards'] if c.get('sp')}
    assert all(pb[f] == v for f, v in pa.items())
    one = _spread([{'file': 'x', 'tile': {'x': 1, 'y': 1}, 'dx': 0, 'dy': 0}, {'file': 'y', 'dx': 0, 'dy': 0}], None)
    assert one['n'] == 0 and one['cards'][0]['dx'] == 0


def test_spread_cards_can_still_be_taken_at_the_place_itself():
    i = JS.index('function collect(P, take, gift) {')
    body = JS[i:i + 1500]
    assert 'if (c.sp) d2 = Math.min(d2, (c.tile.x - roll.x) ** 2 + (c.tile.y - roll.y) ** 2);' in body
    assert 'spreadPiles(cards, P.toTile(st[0], st[1]))' in JS and 'laid: !!p' in JS


def test_nishio_start_is_the_games_center():
    game = (ROOT / 'nishio-go' / 'game.js').read_text(encoding='utf-8')
    m = re.search(r'center: \[([\d.]+), ([\d.]+)\]', game)
    assert [float(m[1]), float(m[2])] == _spread([], None)['home']


def _overlaps(cards, w, h):
    pts = [_pos(c) for c in cards]
    return sum(1 for i in range(len(pts)) for j in range(i) if abs(pts[i][0] - pts[j][0]) < w and abs(pts[i][1] - pts[j][1]) < h)


def test_no_two_cards_overlap_even_between_neighbouring_places():
    # 店主 2026-12-09「厳密な位置にこだわる必要はないので、カードは重ならないように」
    cards = _pile(60, 100, 100, laid=4)
    cards += [dict(c, file='g' + c['file']) for c in _pile(40, 103, 101)]            # すぐ となりの 名所の 山
    cards += [{'file': 'one%d' % i, 'tile': {'x': 100.4 + i * 0.3, 'y': 100.2}, 'dx': 0, 'dy': 0} for i in range(5)]   # 1枚ずつの 名所が 近くに 5つ
    r = _spread(cards, {'x': 100, 'y': 100})
    w, h = 1.6, 2.1                                        # 地図の 印（はば 1.5マス・高さ 2マス）より 少し 広い 四角
    assert _overlaps(r['cards'], w, h) == 0                # 直す 前（うずまき だけ）では となりの 山と かぶる
    assert max(math.hypot(c['dx'], c['dy']) for c in r['cards']) < 40   # それでも 名所の 近く（40マス＝320m より 内）


def test_a_single_card_with_room_stays_where_it_is():
    r = _spread([{'file': 'a', 'tile': {'x': 5, 'y': 5}, 'dx': 0, 'dy': 0}, {'file': 'b', 'tile': {'x': 50, 'y': 5}, 'dx': 0, 'dy': 0}], None)
    assert r['n'] == 0 and all(c['dx'] == 0 and c['dy'] == 0 for c in r['cards'])


def test_laid_cards_of_two_close_places_do_not_overlap_either():
    cards = _pile(6, 10, 10, laid=4) + [dict(c, file='h' + c['file']) for c in _pile(6, 10.5, 10.3, laid=4)]
    r = _spread(cards, None)
    assert _overlaps(r['cards'], 1.6, 2.1) == 0
