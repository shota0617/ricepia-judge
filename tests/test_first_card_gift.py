"""はじめての 1枚（運営者 2026-12-08「初めての人がスタート時に、まず一枚カードをゲットしてアルバムに追加できるように」）。"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JS = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')


def _pick(cards, x, y, skip, prem=None):
    code = """
global.window = { localStorage: { getItem() { return null; }, setItem() {} }, addEventListener() {} };
global.document = { addEventListener() {}, readyState: 'loading', querySelector() { return null; }, getElementById() { return null; } };
try { require(process.argv[1]); } catch (e) { /* 画面の 部分は 動かさない */ }
const G = window.nishioGotouchiCards, a = JSON.parse(process.argv[2]);
console.log(JSON.stringify({ f: G.giftPick(a[0], a[1], a[2], a[3], a[4] ? c => a[4].includes(c.file) : null), move: G.GIFT_MOVE }));
"""
    out = subprocess.run(['node', '-e', code, str(ROOT / 'nishio-go' / 'gotouchi-cards.js'), json.dumps([cards, x, y, skip, prem])],
                         capture_output=True, text=True, timeout=60)
    assert out.returncode == 0, out.stderr[-400:]
    return json.loads(out.stdout.strip().splitlines()[-1])


CARDS = [{'file': 'a', 'tile': {'x': 1, 'y': 0}}, {'file': 'b', 'tile': {'x': 3, 'y': 0}}, {'file': 'c'}, {'file': 'd', 'tile': {'x': 9, 'y': 9}}]


def test_gives_the_nearest_card():
    r = _pick(CARDS, 0, 0, [])
    assert r['f'] == 'a' and 0 < r['move'] <= 1


def test_does_not_take_todays_goal_cards_when_another_exists():
    assert _pick(CARDS, 0, 0, ['a'])['f'] == 'b'
    assert _pick(CARDS, 0, 0, ['a', 'b', 'd'])['f'] == 'a'     # ほかに 無い とき だけ きょうの カード


def test_no_card_with_a_place_gives_nothing():
    assert _pick([{'file': 'c'}], 0, 0, [])['f'] == ''


def test_only_for_people_with_no_card_and_after_they_moved():
    i = JS.index('if (!gotSet.size) {   // はじめての 1枚')
    block = JS[i:i + 1200]
    assert 'giftTouch || Math.hypot(roll.x - gift0.x, roll.y - gift0.y) > GIFT_MOVE' in block   # さわった だけ でも（運営者 2026-12-08「スタートすぐに」）
    assert "collect(P, f, true)" in block
    assert "'🎁 はじめての カード GET！'" in JS


def test_touching_the_map_is_enough_and_only_watches():
    i = JS.index("document.addEventListener('pointerdown', e => {\n      if (giftTouch || gotSet.size) return;")
    block = JS[i:i + 700]
    assert "{ capture: true, passive: true }" in block          # 見る だけ。タップの 流れ（傾きの 許可 など）は 変えない
    assert 'preventDefault' not in block and 'stopPropagation' not in block
    assert "t.closest('button,a,select,input,label,header,nav,[role=\"dialog\"]')" in block


def test_rich_card_comes_first_even_if_far():
    # 運営者 2026-12-08「ゲーム最初にリッチカードがゲットできるように」
    assert _pick(CARDS, 0, 0, [], ['d'])['f'] == 'd'
    assert _pick(CARDS, 0, 0, [], ['b', 'd'])['f'] == 'b'          # リッチカードが 2枚 なら 近い ほう
    assert _pick(CARDS, 0, 0, ['d'], ['b', 'd'])['f'] == 'b'       # きょうの 3枚 で ない リッチカードが 先
    assert _pick(CARDS, 0, 0, ['d'], ['d'])['f'] == 'd'            # リッチカードが それ だけ なら、きょうの 3枚 でも わたす（岡崎で 起きた）
    assert _pick(CARDS, 0, 0, [], ['c'])['f'] == 'a'               # 場所の 無い リッチカードは えらべない
    assert "giftPick(cards, roll.x, roll.y, today ? today.files : [], premiumOf)" in JS
    assert "const text = gift && premiumOf(hits[0][1]) ? '🎁 リッチカード GET！' : tv && tv.n ? (" in JS
