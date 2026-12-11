"""アルバムを 開いて いる 間の 知らせは、アルバムに かぶらない いちばん 上へ。実プレイ検証 #027。

ブラウザで はかった 数（2026-12-11・安城と 西尾）：320×568 と 390×844 で 重なり 0px
（知らせ 上6〜下46px・アルバムの 上端 68px／251px）。844×390・568×320 は アルバムが 画面いっぱい
（上端 16px・13px）なので 見出しの 帯に 30〜33px かかる（前は カードの 上に 出て いた）。
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JS = (ROOT / "nishio-go/gotouchi-cards.js").read_text(encoding="utf-8")
CSS = (ROOT / "nishio-go/style.css").read_text(encoding="utf-8")


def _rule():
    m = re.search(r"body:has\(#gcDex:not\(\[hidden\]\)\) \.toast\{([^}]*)\}", JS)
    assert m, "アルバムを 開いて いる 間の 知らせの 置き場が 無い"
    return dict(kv.split(":", 1) for kv in m.group(1).split(";") if kv)


def test_toast_moves_to_the_very_top_while_album_is_open():
    r = _rule()
    assert r["top"] == "calc(env(safe-area-inset-top,0px) + 6px)"
    # 下に 置く きまり（.wlow・.low など の bottom）を 打ち消す。横へ ずらす きまり（.wside の left）も
    assert r["bottom"] == "auto" and r["left"] == "50%"
    # 知らせは 消さない（読めなく しない）
    assert "display" not in r and "visibility" not in r and "opacity" not in r


def test_rule_beats_every_other_toast_position_rule():
    # ほかの 置き場の きまりは id を 1つ まで しか 使わない（:has の 中の id も 1つと 数える）。こちらは あとから 読まれる
    others = re.findall(r"([^{}]*\.toast[^{}]*)\{[^}]*(?:top|bottom)\s*:", CSS)
    assert len(others) >= 5
    for sel in others:
        for one in sel.split(","):
            assert one.count("#") <= 1, one
    # 西尾の ページでは style.css が 先・この きまり（スクリプトが 足す）が あと
    html = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
    assert html.index("nishio-go/min/style.css") < html.index("gotouchi-cards.js")


def test_album_is_below_toast_layer():
    z_album = int(re.search(r"#gcDex\{[^}]*z-index:(\d+)", JS).group(1))
    z_toast = int(re.search(r"\.toast\{[^}]*z-index:(\d+)", CSS).group(1))
    assert z_toast > z_album
