"""にしおさんぽGO の ご当地カード（ダムカード様式・店主指示 2026-12-03）。

- 地図に配置された写真ドット（matchAll で置けた分）ぜんぶが カードになる（配置は 減らさない・動かさない）
- カードには テーマ（城・抹茶・海・寺社・駅・店・食・まち）と、米粒への追加パーツ（モチーフ）が ある
- 米粒そのものの描画（pixel.js）には 触らない。変身は 追加パーツの 重ね描きだけ
- ふりがなは 読みが確かな 名所だけに 付く
"""
import json
import re
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
EDITION = ROOT / "nishio-go"


@pytest.fixture(scope="module")
def result():
    if shutil.which("node") is None:
        pytest.skip("node が 無い")
    done = subprocess.run(["node", str(ROOT / "tests" / "nishio_gotouchi_cards.cjs")],
                          capture_output=True, text=True, timeout=180)
    assert done.returncode == 0, done.stderr
    return json.loads(done.stdout)


def test_every_placed_photo_becomes_a_card(result):
    kept = json.loads((ROOT / "tests" / "nishio_photodot_pins.json").read_text(encoding="utf-8"))
    assert result["cards"] == result["pins"] == len(kept), "配置された写真ドット ぜんぶが カードになる"
    assert sorted(result["files"]) == sorted(kept), "カードの 顔ぶれが 配置の 控えと 同じ"
    assert result["nos"] == list(range(1, result["cards"] + 1)), "番号は No.001 から 連番"


def test_themes_and_motifs_cover_every_card(result):
    assert result["themeKeys"] == ["castle", "matcha", "sea", "jinja", "station", "shop", "food", "machi"]
    assert set(result["themes"]) <= set(result["themeKeys"])
    assert sum(result["themes"].values()) == result["cards"]
    for key in result["themeKeys"]:
        m = result["motifs"][key]
        assert m and m["hatRows"] >= 4 and m["hatCols"] >= 10 and m["pal"] >= 1, f"{key} の 追加パーツが ある"
    assert result["motifs"]["castle"]["belt"], "城には 石垣の 帯も ある"


def test_castle_card_is_dam_card_style(result):
    c = result["castle"]
    assert c is not None, "西尾城本丸丑寅櫓の カードが ある"
    assert c["theme"] == "castle"
    assert c["disp"] == "西尾城"
    assert c["furi"] == "にしおじょう", "読みが確かな 名所には ふりがな"
    back = dict(c["back"])
    assert back["名　所"].startswith("西尾城本丸丑寅櫓")
    assert back["テーマ"] == "城"
    assert back["所在地"].startswith("愛知県西尾市")


def test_module_is_an_overlay_and_never_redraws_the_rice():
    src = (EDITION / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert "drawRiceBall(" not in src, "米粒そのものの 描画には 触らない（追加パーツの 重ね描きだけ）"
    assert "nsg_gotouchi" in src, "収集は この端末に 記録する"
    assert "riceBox" in src, "追加パーツは 米粒の 描く範囲に 合わせて 重ねる"
    html = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
    assert 'id="cardsOpen"' in html and 'id="cardsName"' in html, "せっていから アルバムを 開ける"
    lazy = re.search(r"var files = \[(.*?)\];", html, re.S)
    assert lazy and '"gotouchi-cards"' in lazy.group(1), "遅れて 読む 追加モジュールに 入っている"
    assert lazy.group(1).index('"photodots"') < lazy.group(1).index('"gotouchi-cards"'), "写真ドットの 照合（matchAll）を 使うので 後で 読む"
    assert (EDITION / "gotouchi-qr.png").is_file(), "裏面の QR の 絵が ある"
