"""遊んで いる 地図の 上に ときどき 出る 大きな 場面（nishio-go/kakomi.js。ファイルの 名前は 前の「かこみ線」の まま）。

店主 2026-12-15 に 入れた もの のうち、2026-12-16「囲み線はいらない」「米の価格表、クリスマス、サンタクロースなどもいらない」
「農家さんも削除」「循環式精米機の削除」で、かこみ線・価格表・クリスマス・農家さん・精米機 を 外した。
「店主の写真もいらない」で はじめの 店主も 外した。のこるのは 当店の お米・雪。取った カードを 大きく 見せる のは gotouchi-cards.js の 札。
"""
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'nishio-go' / 'kakomi.js'
JS = SRC.read_text(encoding='utf-8')
CITIES = ['nishio', 'okazaki', 'anjo', 'hekinan', 'gamagori', 'takahama', 'kota']
TAG = '<script defer src="nishio-go/kakomi.js"></script>'


def _run(expr):
    code = """
global.window = {};
require(process.argv[1]);
const K = window.nsgKakomi;
console.log(JSON.stringify(%s));
""" % expr
    out = subprocess.run(['node', '-e', code, str(SRC)], capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr[-400:]
    return json.loads(out.stdout.strip().splitlines()[-1])


def test_all_seven_games_load_it_once():
    for c in CITIES[1:]:   # 西尾は あとから 読む 並び（下の テスト）
        html = (ROOT / f'{c}-go.html').read_text(encoding='utf-8')
        assert html.count(TAG) == 1, c
    assert TAG not in (ROOT / 'nishio-go.html').read_text(encoding='utf-8')
    for c in CITIES[1:]:   # まちの 版：カードの 部品の すぐ あと
        html = (ROOT / f'{c}-go.html').read_text(encoding='utf-8')
        assert html.index('<script defer src="nishio-go/gotouchi-cards.js"></script>') < html.index(TAG), c


def test_nishio_reads_it_after_the_card_module():
    html = (ROOT / 'nishio-go.html').read_text(encoding='utf-8')
    m = re.search(r"var files = \[([^\]]*)\];", html)
    names = re.findall(r'"([\w-]+)"', m.group(1))
    assert names[-1] == 'gotouchi-cards' and 'kakomi' not in names   # もとの 並びは そのまま（test_nishio_card_fast）
    assert html.index('files = first.concat(') < html.index('files.push("kakomi");')   # カードの 部品の あとに 読む


def test_shop_rice_appears_sometimes_without_sales_words():
    # 店主 2026-12-15「時々、当店のお米が大きくインパクトのある形で登場する」。値段・押し売り・配達・約束は 書かない（お店の 信頼の きまり）
    t = _run('K.RICE_TEXT')
    assert t == '近藤米穀店 らいすぴあ の お米'
    for bad in ('円', '¥', '限定', 'お得', '今すぐ', '配達', '発送', '送料', '新米', 'クーポン', '特典', 'レシート', '★'):
        assert bad not in t, bad
    assert 'RICE_FIRST_MS = 60000, RICE_EVERY_MS = 240000, RICE_MS = 3200' in JS   # ときどき（1分・その あと 約4分 ごと・3秒）
    assert "const shopOn = () => !(W.NSG_EDITION && W.NSG_EDITION.id === 'city');" in JS   # 町の 版でも 出す（店主「西尾以外でも登場させる」）。西尾の 提案用デモ だけ 出さない
    assert 'if (!shopOn()) return;' in JS


def test_never_stops_the_game():
    # 窓を 開かない・押せない・音を 出さない・お米や 行き先を 動かさない・保存や 通信を しない
    assert "pointer-events:none" in JS
    for bad in ('localStorage', 'sessionStorage', 'fetch(', 'XMLHttpRequest', 'sendBeacon', 'rollPut', '.click()', 'dialog', 'alert(', 'confirm(',
                'Audio', 'vibrate', 'addEventListener(\'click', 'destination', 'G.toast', '.open('):
        assert bad not in JS, bad


def test_removed_parts_stay_removed():
    # 店主 2026-12-16：かこみ線・価格表・クリスマス（サンタ・トナカイ）・農家さん・精米機 は 出さない
    for gone in ('hull', 'perimeter', 'かこみ線 ', 'kakomiTag', 'kakomiMap', 'ただ乗り', 'log2', 'Arithmetic tensor', 'drawPop',
                 'kakaku', '価格表', 'drawPrice', 'xmas', 'XMAS', 'サンタ', 'トナカイ', 'クリスマス！', 'drawFarm', 'たがやす 農家さん',
                 'drawMill', 'MILL_', '精米機 ＝', 'millScene', 'farmScene', 'drawOwner', 'owner-start', 'いってらっしゃい'):
        code = '\n'.join(l for l in JS.split('\n') if not l.lstrip().startswith('//'))   # 外した わけを 書いた コメントは 見ない
        assert gone not in code, gone
    assert not (ROOT / 'nishio-go' / 'kakaku-1215.webp').exists() and not (ROOT / 'nishio-go' / 'owner-start.png').exists()
    frame = JS.split('function frame(now) {', 1)[1].split('\n  }\n', 1)[0]
    assert [c for c in ('drawSnow', 'drawRice') if c + '(now)' in frame] == ['drawSnow', 'drawRice']


def test_kept_scenes_rice_snow():
    assert _run('K.SNOW_N') == 40
    jst = lambda y, m, d, h=12: 'Date.UTC(%d,%d,%d,%d)' % (y, m - 1, d, h - 9)
    assert _run('[K.snowOn(%s), K.snowOn(%s), K.snowOn(%s), K.snowOn(%s)]' % (jst(2026, 12, 15), jst(2027, 2, 28), jst(2027, 3, 1, 0), jst(2026, 11, 30, 23))) == [True, True, False, False]
    # 大きな 場面は 1つ ずつ・カードの 札が 出て いる 間は 待つ・いちばん 上の 押せない 1枚に
    assert "const busy = () => cardUp() || riceT0 >= 0;" in JS
    assert "cv.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;display:block;pointer-events:none;z-index:60';" in JS
    for fn in ('drawRice',):   # お店の 場面は 西尾の 提案用デモ では 出さない
        body = JS.split('function %s(now) {' % fn, 1)[1].split('\n  }\n', 1)[0]
        assert 'shopOn()' in body, fn
    assert 'if (!snowOn() || calm()) return;' in JS

