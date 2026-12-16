"""地図の 印を リッチカード そのままに（運営者 2026-12-16「こういうリッチカードをそのまま配置」→「ゲームのマップ上」）。

直す 前：地図の 印は 絵と 緑の 帯 だけの 小さな 札（カンバスに 描いた もの）で、名前・種類・番号が 無かった。
直した あと：「カード GET！」で 出る カードと 同じ 表（.gc-card・名前・番号）を 地図の 置き場に 立てる。
出す 枚数（6枚）・お米が さわって 取れる はんい（マス）・タップで 取る ことは 変えない。

ブラウザ（Python の Playwright と Chromium）で 本物の ページを 開いて 見る。外の サイトには つながない（Leaflet は 手元の もの。
LEAFLET_DIR で 場所を 教える。無い ときは 地図の 部品 なしで 開く）。
"""
import json
import mimetypes
import os
import re
from pathlib import Path
from urllib.parse import unquote, urlparse

import pytest

ROOT = Path(__file__).resolve().parent.parent
JS = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')
ORIGIN = 'http://nishio.test'


def test_marks_are_the_same_card_face_as_the_get_card():
    body = JS[JS.index('    function placeMarks(list) {'):JS.index('    window.nishioGotouchiCards.marks =')]
    assert 'el.innerHTML = cardFrontHTML(m.c);' in body          # 取った ときの カードと 同じ 表
    assert 'cv.before(markLayer);' in JS                          # カンバス（お米を うつす 層）の 下
    assert '#gcSpot .gc-card,.gc-mm .gc-card,#gcGet .gc-card{' in JS   # 見た目も 同じ 決まり
    # 取れる はんい（マス）は 前と 同じ 1.5・1.9・2.6
    assert 'const wt = goal ? 2.6 : star ? 1.9 : 1.5;' in JS
    assert 'touching(markBox(c.tile.x + c.dx, c.tile.y + c.dy, wt), roll.x, roll.y)' in JS
    # 印を カンバスに 描く 古い 札（緑の 帯）は もう 無い
    assert "ctx.fillStyle = '#3f7a3a';" not in JS
    m = re.search(r'const MARK_PX = (\d+), MARK_PX_STAR = (\d+), MARK_PX_GOAL = (\d+);', JS)
    assert m and 60 <= int(m.group(1)) <= int(m.group(2)) <= int(m.group(3)) <= 110   # 名前が 読める 大きさ・地図を 覆いすぎない


def _serve(route):
    u = urlparse(route.request.url)
    leaf = os.environ.get('LEAFLET_DIR', '')
    if u.scheme + '://' + u.netloc == ORIGIN:
        base, rel = ROOT, u.path
    elif u.netloc == 'unpkg.com' and u.path.startswith('/leaflet@1.9.4/dist/') and leaf:
        base, rel = Path(leaf), u.path[len('/leaflet@1.9.4/dist'):]
    else:
        return route.fulfill(status=204, body='')
    f = (base / ('.' + unquote(rel))).resolve()
    if not str(f).startswith(str(base.resolve())) or not f.is_file():
        return route.fulfill(status=404, body='')
    ct = {'.js': 'text/javascript', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json'}.get(f.suffix) or mimetypes.guess_type(str(f))[0] or 'application/octet-stream'
    return route.fulfill(status=200, body=f.read_bytes(), headers={'content-type': ct})


@pytest.mark.parametrize('page_name', ['nishio-go.html', 'okazaki-go.html'])
def test_map_shows_rich_cards_with_name_and_number(page_name):
    pw = pytest.importorskip('playwright.sync_api')
    exe = os.environ.get('CHROMIUM_EXECUTABLE') or ('/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None)
    with pw.sync_playwright() as p:
        b = p.chromium.launch(executable_path=exe, args=['--no-sandbox'])
        try:
            ctx = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, service_workers='block')
            ctx.route('**/*', _serve)
            page = ctx.new_page()
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.goto(ORIGIN + '/' + page_name, wait_until='load', timeout=30000)
            page.wait_for_function('() => window.nishioGotouchiCards && typeof window.nishioGotouchiCards.marks === "function" && window.nishioGotouchiCards.marks().length > 0', timeout=30000)
            r = page.evaluate('''() => {
              const G = window.nishioGotouchiCards, ms = G.marks();
              const els = [...document.querySelectorAll('#gcMarks .gc-mm:not([hidden])')];
              const base = document.getElementById('gcMarks'), cv = document.getElementById('gotouchiCardsMap');
              return { n: ms.length, max: G.MARK_MAX, names: ms.map(m => m.name), files: ms.map(m => m.file),
                faces: els.map(e => !!e.querySelector('.gc-card .gc-name') && !!e.querySelector('.gc-card .gc-num') && !!e.querySelector('.gc-card .gc-photo img')),
                widths: ms.map(m => m.box[2] - m.box[0]), ratio: ms.map(m => (m.box[3] - m.box[1]) / (m.box[2] - m.box[0])),
                under: !!(base && cv && (base.compareDocumentPosition(cv) & 4)),
                taps: (G.tapBoxes ? G.tapBoxes() : []).map(t => t.file) };
            }''')
            assert errors == [], errors
            assert 1 <= r['n'] <= r['max'] + 3, r                      # 6枚（きょうの 3枚は 別）まで
            assert all(r['faces']), r                                  # 名前・番号・絵の ある カード
            assert all(n.strip() for n in r['names']), r
            assert all(w >= 60 for w in r['widths']), r                # 読める 大きさ
            assert all(1.3 < q < 1.5 for q in r['ratio']), r           # カードの 形（5:7）
            assert r['under'], r                                       # カンバス（お米）の 下
            assert len(set(r['files'])) == len(r['files']), r          # 同じ カードを 2枚 置かない
        finally:
            b.close()
