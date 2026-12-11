"""はじめての 1枚は リッチカード：1枚も 無い 間は、始まりの 場所の ふつうの カードを ひとりでに 取らない。
（碧南・安城：動かず 10秒で ふつうの カードを 2枚 取り、はじめての リッチカードを もらえなかった）"""
from pathlib import Path

JS = (Path(__file__).resolve().parent.parent / "nishio-go" / "gotouchi-cards.js").read_text(encoding="utf-8")


def test_no_auto_collect_before_first_gift():
    i = JS.index("if (!gotSet.size) {   // はじめての 1枚")
    line = JS[:i].rstrip().split("\n")[-1].strip()
    assert line.startswith("if (gotSet.size) collect(P);"), line[:60]


def test_no_touch_collect_before_first_gift():
    assert "if (touchFile && gotSet.size && (!touchAt ||" in JS
