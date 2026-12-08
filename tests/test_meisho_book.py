"""名所めぐり帳（運営者 2026-12-08「一番おすすめで進めて」）：名所 ごと に 1ます。"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JS = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')


def _run(expr, arg):
    code = """
global.window = { localStorage: { getItem() { return null; }, setItem() {} }, addEventListener() {} };
global.document = { addEventListener() {}, readyState: 'loading', querySelector() { return null; }, getElementById() { return null; } };
try { require(process.argv[1]); } catch (e) { /* 画面の 部分は 動かさない */ }
const G = window.nishioGotouchiCards, a = JSON.parse(process.argv[2]);
console.log(JSON.stringify(%s));
""" % expr
    out = subprocess.run(['node', '-e', code, str(ROOT / 'nishio-go' / 'gotouchi-cards.js'), json.dumps(arg)], capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr[-400:]
    return json.loads(out.stdout.strip().splitlines()[-1])


CARDS = [
    {'file': 'a1', 'meisho': True, 'place': '城'}, {'file': 'a2', 'meisho': True, 'place': '城'}, {'file': 'a3', 'meisho': True, 'place': '城'},
    {'file': 'b1', 'meisho': True, 'place': '駅'},
    {'file': 'x1', 'meisho': False, 'place': ''}, {'file': 'x2', 'meisho': True, 'place': ''},
]


def test_one_row_per_place_with_counts():
    rows = _run("G.placeBook(a[0], a[1], c => c.file === 'a3')", [CARDS, []])
    assert [(r['place'], r['total'], r['got'], r['done'], r['file']) for r in rows] == [('城', 3, 0, False, 'a1'), ('駅', 1, 0, False, 'b1')]


def test_face_is_a_got_card_premium_first_and_done_when_all():
    rows = _run("G.placeBook(a[0], a[1], c => c.file === 'a3')", [CARDS, ['a2', 'b1', 'zzz']])
    assert (rows[0]['got'], rows[0]['file'], rows[0]['done']) == (1, 'a2', False)
    assert (rows[1]['got'], rows[1]['done']) == (1, True)
    rows = _run("G.placeBook(a[0], a[1], c => c.file === 'a3')", [CARDS, ['a2', 'a3']])
    assert rows[0]['file'] == 'a3'                 # あつめた 中に プレミアムが あれば それが 顔


def test_broken_input_gives_no_rows():
    assert _run("[G.placeBook(null, null), G.placeBook([null, {}], 'x')]", []) == [[], []]


def test_album_has_the_book_tab_and_cells_are_escaped_buttons():
    assert '<button type="button" class="gd-btn gd-tab" data-tab="book"></button>' in JS
    assert "`めぐり帳 ${v.placeGot}/${v.placeN}`" in JS
    i = JS.index("if (v.tab === 'book') {")
    block = JS[i:i + 900]
    assert 'data-file="${esc(r.file)}"' in block and '${esc(r.place)}' in block
    assert 'cardFrontHTML(fc, !r.got)' in block     # まだの 名所は「？」の カード（名前は 見える）


def test_new_place_is_announced_without_a_blocking_card():
    assert "placeGotNow() > n0 ? '📍 名所 ' + placeGotNow() + 'か所め！'" in JS
