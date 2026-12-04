"""にしおさんぽGO の ご当地カード（ダムカード様式・店主指示 2026-12-03／対象拡大 2026-12-04）。

- 登録された写真ドット（photodots.json の全件）ぜんぶが カードになる（配置は 減らさない・動かさない）
- 地図に配置された分は これまで通り 収集できる。まだ配置されていない分は 座標を持たず、
  アルバムに 未収集として載るだけ（配置されたら そのまま収集の対象になる）
- カードには テーマ（城・抹茶・海・寺社・駅・店・食・まち）が ある
- 変身（カードを あつめると 米粒の姿が 変わる仕組み）は 店主指示 2026-12-04 で 削除。米粒は いつも そのまま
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


def test_every_registered_photo_becomes_a_card(result):
    assert result["cards"] == result["list"], "登録された写真ドット ぜんぶが カードになる"
    assert sorted(result["files"]) == sorted(result["listFiles"]), "カードの 顔ぶれが 登録の 一覧と 同じ"
    assert result["nos"] == list(range(1, result["cards"] + 1)), "番号は No.001 から 連番"


def test_placed_cards_match_the_placement_record(result):
    kept = json.loads((ROOT / "tests" / "nishio_photodot_pins.json").read_text(encoding="utf-8"))
    assert result["placed"] == result["pins"] == len(kept), "配置された分は これまで通り ぜんぶ カードに 残る"
    assert sorted(result["placedFiles"]) == sorted(kept), "配置ぶんの 顔ぶれが 配置の 控えと 同じ"


def test_unplaced_cards_are_listed_without_a_position(result):
    assert result["unplaced"] == result["list"] - result["pins"], "未配置ぶんも カードに 載る"
    assert result["unplaced"] > 0, "未配置の カードが ある前提の テスト"
    assert result["unplacedNoPos"] == result["unplaced"], "未配置の カードは 座標を持たない（地図で 収集できない）"
    s = result["unplacedSample"]
    assert s is not None and s["lat"] is None and s["placed"] is False
    assert s["theme"] in result["themeKeys"] and s["disp"], "未配置でも テーマと 表示名は 付く"


def test_themes_cover_every_card(result):
    assert result["themeKeys"] == ["castle", "matcha", "sea", "jinja", "station", "shop", "food", "machi"]
    assert set(result["themes"]) <= set(result["themeKeys"])
    assert sum(result["themes"].values()) == result["cards"]


def test_no_transformation(result):
    # 店主指示 2026-12-04「変身は削除」: カードを あつめても 米粒の 姿は 変わらない（追加パーツの 仕組み自体が 無い）
    assert result["hasTransform"] is False, "変身（追加パーツ）の 仕組みが 残っている"
    src = (EDITION / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert "drawMotif" not in src and "gd-wear" not in src, "変身の 描き方と 着せ替えボタンが 残っている"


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


def test_module_is_an_addon_and_never_redraws_the_rice():
    src = (EDITION / "gotouchi-cards.js").read_text(encoding="utf-8")
    assert "drawRiceBall(" not in src, "米粒そのものの 描画には 触らない"
    assert "nsg_gotouchi" in src, "収集は この端末に 記録する"
    html = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
    assert 'id="cardsOpen"' in html and 'id="cardsName"' in html, "せっていから アルバムを 開ける"
    lazy = re.search(r"var files = \[(.*?)\];", html, re.S)
    assert lazy and '"gotouchi-cards"' in lazy.group(1), "遅れて 読む 追加モジュールに 入っている"
    assert lazy.group(1).index('"photodots"') < lazy.group(1).index('"gotouchi-cards"'), "写真ドットの 照合（matchAll）を 使うので 後で 読む"
    assert (EDITION / "gotouchi-qr.png").is_file(), "裏面の QR の 絵が ある"
