"""rollNoDemo（開いて すぐ 傾ける 確かめ）は、傾きを 少しずつ ふやして 送り、こまが おそい ときは 30こま まで 見る。

ゲームは pageshow で 傾きの 基準を 取りなおす（nishio-go/pixel.js の tiltPause）。
お米が pageshow の 直前に 出ると、「まっすぐ」を 送った 直後に 基準が 消え、
あとの 8度が「まっすぐ」に なって 転がらず、確かめ だけが 落ちて いた。
"""
import re
from pathlib import Path

PIXEL = (Path(__file__).resolve().parent.parent / "nishio-go" / "pixel.js").read_text(encoding="utf-8")
SRC = (Path(__file__).resolve().parent.parent / "tools" / "playtest.js").read_text(encoding="utf-8")


def _init():
    m = re.search(r"const T = window\.__c210 = \{.*?\}, tilt \|\| 0\);", SRC, re.S)
    assert m, "__c210 の 初期化が 見つからない"
    return m.group(0)


def test_tilt_ramps_in_small_steps():
    """傾きは 0度から 2度ずつ（基準を もどす 幅 4度 より 小さく）ふやす。いきなり 8度を 送らない。"""
    src = _init()
    assert "ev(tilt, 40 + tilt)" not in src, "0度→8度 と とばさない"
    m = re.search(r"T\.k = Math\.min\(tilt, T\.k \+ (\d+)\); ev\(T\.k, 40 \+ T\.k\);", src)
    assert m, "少しずつ ふやす 形が 見つからない"
    keep = re.search(r"const TILT_KEEP_DEG = (\d+)", PIXEL)
    assert keep and int(m.group(1)) < int(keep.group(1))


def test_tilt_is_sent_from_the_watch_loop():
    """傾きは 見はりの くり返しから 送る（中で 新しい setInterval を 作らない。日づけ固定の ページで 2秒 おくれた）。"""
    src = _init()
    assert "T.tiv = setInterval" not in src
    assert "if (T.k != null && now - T.te >= 30)" in src


def test_tilt_starts_with_rice():
    """お米が 出たら すぐ 傾けはじめる（待って いる 間に 手本が 先に 出ない ように）。"""
    assert "if (T.rice == null && P.roll.x !== null) { T.rice = now; T.fr0 = fr; if (tilt) {" in _init()


def test_watch_window_is_never_shorter_than_before():
    """見る 間は 3秒 より 短く ならない（こまが おそい とき だけ 30こま まで のびる）。"""
    assert "if (now - T.rice < 3000 || fr - T.fr0 < 30)" in _init()


def test_roll_check_not_loosened():
    assert "ok: t.done && t.rice != null && t.vmax >= 1 && t.fresh === false && t.bad === 0" in SRC
