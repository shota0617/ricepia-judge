"""はじめての 1枚は リッチカード：1枚も 無い 間は、始まりの 場所の ふつうの カードを ひとりでに 取らない。
（碧南・安城：動かず 10秒で ふつうの カードを 2枚 取り、はじめての リッチカードを もらえなかった）"""
from pathlib import Path

JS = (Path(__file__).resolve().parent.parent / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")


def test_no_auto_collect_before_first_gift():
    i = JS.index("if (!gotSet.size) {   // はじめての 1枚")
    line = JS[:i].rstrip().split("\n")[-1].strip()
    assert line.startswith("if (gotSet.size && !giftQuiet()) collect(P);"), line[:60]


def test_no_touch_collect_before_first_gift():
    assert "if (touchFile && gotSet.size && !giftQuiet() && (!touchAt ||" in JS


def test_gift_holds_other_pickups_while_its_card_is_shown():
    assert "const giftQuiet = () => !!giftAt && performance.now() - giftAt < SHOW_MS;" in JS
    i = JS.index("if (!gotSet.size) {   // はじめての 1枚")
    block = JS[i:JS.index("ensureToday(roll);", i)]
    assert "collect(P, f, true); giftAt = performance.now(); tapFile = '';" in block


def test_gift_takes_only_its_own_card():
    assert "if (gift && c.file !== take) continue;" in JS
    assert "if (d2 <= COLLECT_R2 || c.file === take) hits.push([d2, c]);" in JS
