# -*- coding: utf-8 -*-
"""ミニゲームボタンは無効化せず薄くするだけ（押すと案内トーストが出る）ことと、
あそびかたの小さい文字が大見出しの繰り返しになっていないことの回帰テスト。"""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]

def test_jump_button_not_disabled():
    for rel in ("nishio-go/game.js", "nishio-go/min/game.js"):
        src = (ROOT / rel).read_text(encoding="utf-8")
        assert "$('jumpBtn').disabled" not in src, rel
        assert "$('jumpBtn').style.opacity" in src, rel
        # 押したときに案内が出る経路が残っていること
        assert "ミニゲームであそべます" in src, rel
        assert "addEventListener('click', openJump)" in src, rel

def test_howto_small_text_not_duplicate():
    html = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
    assert "<small>着くと ポイントと ドット絵</small>" not in html
    assert "名所ごとに ちがう絵が もらえる" in html
