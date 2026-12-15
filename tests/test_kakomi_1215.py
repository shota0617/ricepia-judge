"""遊んで いる 地図の 上の「かこみ線」（店主 2026-12-15「算術的テンソル幾何について調査して、それをこのゲームに組み込んで」
「7つのゲームすべてに組み込む」「テンソル幾何学的な面白さを、初心者でもわかるような形にして実装」
「カードやアルバム形式で出すのではなく、ゲーム上のプレイ中のマップに出す」「ゲームを止めない」）。

ひろがり点 ＝ あつめた 場所の 凸包の まわり ÷ 2 × log2（テーマの 数）。
（OpenAI「Arithmetic tensor geometry」2026-12 の 価格 Perimeter(Conv(S))/2 × log2 d を まねた もの）
なるほど 3つ：① 内がわは ただ乗り ② 2か所 ずつ の 糸 より 1本の 輪 ③ log2 は はい／いいえ の 質問の 数。
"""
import json
import math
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


def test_paper_price_examples():
    # 論文の 例：距離 4 の 2点・d=2 → 4。1辺 1 の 正三角形・d=2 → 1.5
    r = _run("""[K.price(K.perimeter(K.hull([{x:0,y:0},{x:4,y:0}])), 2),
      K.price(K.perimeter(K.hull([{x:0,y:0},{x:1,y:0},{x:0.5,y:Math.sqrt(3)/2}])), 2),
      K.price(10, 1), K.price(0, 4), K.price(8, 4)]""")
    assert abs(r[0] - 4) < 1e-9 and abs(r[1] - 1.5) < 1e-9
    assert r[2] == 0 and r[3] == 0 and abs(r[4] - 8) < 1e-9


def test_inner_points_ride_free():
    # ① ただ乗り：正方形の 中に 点を 足しても まわりは 同じ
    r = _run("""(() => { const sq = [{x:0,y:0},{x:10,y:0},{x:10,y:10},{x:0,y:10}];
      return [K.perimeter(K.hull(sq)), K.perimeter(K.hull(sq.concat([{x:5,y:5},{x:2,y:8},{x:10,y:5}]))), K.hull(sq.concat([{x:5,y:5}])).length,
        K.inside(K.hull(sq), {x:5,y:5}), K.inside(K.hull(sq), {x:11,y:5})]; })()""")
    assert r[0] == 40 and r[1] == 40 and r[2] == 4
    assert r[3] is True and r[4] is False


def test_live_zone_inside_or_outside_on_map_tiles():
    # マス（y 下向き）でも どちら 回りでも：内がわ true・外 false・かどが 3つ 未満 null
    r = _run("""(() => { const h = [{tx:0,ty:0},{tx:10,ty:0},{tx:10,ty:10},{tx:0,ty:10}], rev = h.slice().reverse();
      return [K.zone(h,5,5), K.zone(rev,5,5), K.zone(h,15,5), K.zone(h.slice(0,2),5,5), K.zone([{tx:0,ty:0},{x:1},{tx:1,ty:1}],0.5,0.5),
        K.zoneText(true), K.zoneText(false), K.zoneText(null)]; })()""")
    assert r[:5] == [True, True, False, None, None]
    assert 'ただ乗り' in r[5] and '線が のびる' in r[6] and r[7] == ''


def test_one_loop_is_shorter_than_pair_strings():
    # ② 正三角形（1辺 1）：2か所 ずつ の 糸 3本＝3、1本の 輪＝まわりの 半分 1.5
    r = _run("""(() => { const t = [{x:0,y:0},{x:1,y:0},{x:0.5,y:Math.sqrt(3)/2}]; return [K.pairSum(t), K.perimeter(K.hull(t)) / 2]; })()""")
    assert abs(r[0] - 3) < 1e-9 and abs(r[1] - 1.5) < 1e-9


def test_log2_is_yes_no_questions():
    # ③ 2つ→1問、3つ→2問、4つ→2問、8つ→3問、1つ→0問
    assert _run('[1,2,3,4,8].map(K.questions)') == [0, 1, 2, 2, 3]


def test_summary_from_cards_and_next_spot():
    # 3か所（三角）を 持って いる。まだの 名所：内がわ 1つ・外がわ 遠い 1つ・場所 無し 1つ。
    # 次の 名所は 外がわの 名所 だけ（内がわは のびない・お店や 3km より 遠い 所は すすめない）。同じ 場所の 2枚めは 1か所 と 数える
    cards = [
        dict(file='a', lat=34.86, lng=137.05, theme='castle', place='A'),
        dict(file='a2', lat=34.86, lng=137.05, theme='castle', place='A'),
        dict(file='b', lat=34.86, lng=137.07, theme='sea', place='B'),
        dict(file='c', lat=34.88, lng=137.06, theme='matcha', place='C'),
        dict(file='in', lat=34.865, lng=137.06, theme='castle', place='まんなか', meisho=True),
        dict(file='far', lat=34.90, lng=137.06, theme='flower', place='とおく', meisho=True),
        dict(file='toofar', lat=34.99, lng=137.06, theme='flower', place='とおすぎ', meisho=True),   # 3km より 遠い：すすめない
        dict(file='shop', lat=34.95, lng=137.06, theme='shop', name='お店（市の 外）', place=''),       # 名所で ない：すすめない
        dict(file='none', lat=None, lng=None, theme='sea', place='場所なし', meisho=True),
    ]
    r = _run('(() => { const s = K.summary(%s, ["a","a2","b","c"]); return { n: s.n, d: s.d, q: s.q, inner: s.inner, per: s.per, score: s.score, next: s.next, head: K.head(s), hints: K.hints(s) }; })()' % json.dumps(cards))
    assert r['n'] == 3 and r['d'] == 3 and r['q'] == 2 and r['inner'] == 0
    assert abs(r['score'] - round(r['per'] / 2 * math.log2(3))) <= 1
    assert r['next']['name'] == 'とおく' and r['next']['gain'] > 0
    assert r['head'].startswith('🧭 かこみ線 ')
    h = ' / '.join(r['hints'])
    assert 'log2(テーマ 3つ)' in h and 'ただ乗り' in h and '1本の 輪' in h and 'はい/いいえ 2問' in h and 'とおく' in h


def test_pop_words_when_a_card_is_taken():
    # 内がわの 場所を 取った → ただ乗り。外へ のびた → のびた +点。2か所め → スタート
    cards = [dict(file=f, lat=la, lng=ln, theme=t, place=f) for f, la, ln, t in [
        ('a', 34.86, 137.05, 'castle'), ('b', 34.86, 137.07, 'sea'), ('c', 34.88, 137.06, 'matcha'),
        ('in', 34.865, 137.06, 'castle'), ('out', 34.90, 137.06, 'castle')]]
    r = _run("""(() => { const C = %s, S = g => K.summary(C, g);
      return [K.popText(S(['a','b','c']), S(['a','b','c','in'])), K.popText(S(['a','b','c']), S(['a','b','c','out'])), K.popText(S(['a']), S(['a','b'])),
        K.popText(S(['a','b','c']), S(['a','b','c'])), K.head(S(['a'])), K.hints(S(['a']))]; })()""" % json.dumps(cards))
    assert r[0] == 'ただ乗り！ 線は のびない'
    assert r[1].startswith('線が のびた +')
    assert r[2].startswith('線が のびた +') or r[2] == 'かこみ線 スタート！'
    assert r[3] == '' and r[4] == '' and r[5] == []


def test_nothing_shown_without_cards_and_no_crash_on_bad_values():
    r = _run("""[K.hints(K.summary([], [])), K.hints(K.summary(null, null)), K.summary([{file:'x',lat:'a',lng:999,theme:'sea'}], ['x']).n,
      K.hints(K.summary([{file:'x',lat:34.9,lng:137,theme:'sea'},{file:'y',lat:34.91,lng:137,theme:'sea'}], ['x','y']))]""")
    assert r[0] == [] and r[1] == [] and r[2] == 0
    assert any('テーマが 2つ に なると' in t for t in r[3])


def test_never_stops_the_game_and_reads_only():
    # 窓を 開かない・押せない・音を 出さない・お米や 行き先を 動かさない・保存や 通信を しない
    assert JS.count("pointer-events:none") >= 2
    for bad in ('localStorage', 'sessionStorage', 'fetch(', 'XMLHttpRequest', 'sendBeacon', 'rollPut', '.click()', 'dialog', 'alert(', 'confirm(',
                'Audio', 'vibrate', 'addEventListener(\'click', 'destination', 'G.toast', '.open('):
        assert bad not in JS, bad
    assert "cards.parentNode.insertBefore(cv, cards)" in JS   # カードの 印の 下に 描く
    assert 'gcDex' not in JS                                   # アルバムには 出さない
    # 画面に 出る 字に 論文の 未検証の 主張（abc予想・証明）は 書かない。出典は 正直に（まだ 査読 前）
    cards = [dict(file=f, lat=34.86 + i * 0.01, lng=137.05 + (i % 2) * 0.02, theme=t, place=f) for i, (f, t) in enumerate([('a', 'castle'), ('b', 'sea'), ('c', 'matcha')])]
    shown = ' '.join(_run('(() => { const s = K.summary(%s, ["a","b","c"]); return [K.SOURCE, K.head(s)].concat(K.hints(s)); })()' % json.dumps(cards)))
    for bad in ('abc', 'ABC', '予想', '証明'):
        assert bad not in shown, bad
    assert '査読 前' in shown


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


def test_cards_are_drawn_big_at_the_loop_corners():
    # 店主 2026-12-15「ご当地カードも大きくインパクトある感じに入れる。全てのカード、7つのゲームで」
    assert "cardAt(q.file, nm, v[0], v[1] - (3 + 3 * Math.sin(now / 500 + i)) * dpr, (54 + 6 * glow) * dpr, dpr, true);" in JS
    assert "cardAt(q.file, '', v[0], v[1], 26 * dpr, dpr, false);" in JS
    assert "cardAt(pop.file, c.place || c.name || '', x, y - cw * 0.95, cw, dpr, true);" in JS


def test_big_scenes_owner_farmer_xmas_snow_price_mill():
    # 店主 2026-12-15 の 依頼：はじめに 店主の 写真・田んぼを たがやす 農家さん・クリスマス（サンタ・トナカイ）・雪・お米の 価格表・循環式 精米機
    root = SRC.parent.parent
    assert (root / 'nishio-go' / 'owner-start.png').stat().st_size < 400_000
    assert (root / 'nishio-go' / 'kakaku-1215.webp').stat().st_size < 200_000
    t = _run('[K.OWNER_TEXT, K.FARM_TEXT, K.XMAS_TEXT, K.PRICE_SRC, K.PRICE_DATE, K.PRICE_FOOT, K.MILL_TEXT, K.SNOW_N]')
    assert t == ['いってらっしゃい！', '田んぼを たがやす 農家さん', 'メリークリスマス！', 'nishio-go/kakaku-1215.webp',
                 '2026年12月15日 時点', '最新は 店頭・ricepia.jp で', '循環式 精米機', 40]
    # 時期：クリスマスは 日本時間の 12月1〜25日、雪は 12〜2月
    jst = lambda y, m, d, h=12: 'Date.UTC(%d,%d,%d,%d)' % (y, m - 1, d, h - 9)
    assert _run('[K.xmasOn(%s), K.xmasOn(%s), K.xmasOn(%s), K.xmasOn(%s)]' % (jst(2026, 12, 1, 0), jst(2026, 12, 25, 23), jst(2026, 12, 26, 0), jst(2026, 11, 30))) == [True, True, False, False]
    assert _run('[K.snowOn(%s), K.snowOn(%s), K.snowOn(%s), K.snowOn(%s)]' % (jst(2026, 12, 15), jst(2027, 2, 28), jst(2027, 3, 1, 0), jst(2026, 11, 30, 23))) == [True, True, False, False]
    # 大きな 場面は 1つ ずつ・いちばん 上の 押せない 1枚に
    assert "const busy = () => !!pop || riceT0 >= 0 || farmT0 >= 0 || ownerT0 >= 0 || xmasT0 >= 0 || priceT0 >= 0 || millT0 >= 0;" in JS
    assert "fx.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;display:block;pointer-events:none;z-index:60';" in JS
    # 価格表・店主・お米 は 西尾の 提案用デモ（お店を 出さない）では 出さない。農家さん・サンタ・精米機・雪 は 7つ ぜんぶ
    for fn in ('drawPrice', 'drawOwner', 'drawRice'):
        body = JS.split('function %s(now) {' % fn, 1)[1].split('\n  }\n', 1)[0]
        assert 'shopOn()' in body, fn
    for fn in ('drawFarm', 'drawXmas', 'drawMill', 'drawSnow'):
        body = JS.split('function %s(now) {' % fn, 1)[1].split('\n  }\n', 1)[0]
        assert 'shopOn()' not in body, fn
    # 動きを へらす 設定では 雪を ふらせない・1枚目の カードでも 大きく 出す（線が まだ 無くても）
    assert 'if (!snowOn() || calm()) return;' in JS
    assert 'drawPop(now);' in JS


def test_stuck_pop_never_blocks_the_scenes():
    # 1枚目（線が まだ 無い）で 出た 大きな 字が 消えずに 残り、ほかの 場面が ずっと 出ない、を ふせぐ
    body = JS.split('function drawPop(now) {', 1)[1].split('\n  }\n', 1)[0]
    assert body.lstrip().startswith('if (pop && !(now - pop.t0 < POP_MS)) { pop = null; return; }')
