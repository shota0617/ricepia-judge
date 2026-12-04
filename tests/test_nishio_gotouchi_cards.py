"""にしおさんぽGO の ご当地カード（ダムカード様式・店主指示 2026-12-03／対象拡大 2026-12-04）。

- 登録された写真ドット（photodots.json の全件）ぜんぶが カードになる（配置は 減らさない・動かさない）
- 地図に配置された分は これまで通り 収集できる。まだ配置されていない分は 座標を持たず、
  アルバムに 未収集として載るだけ（配置されたら そのまま収集の対象になる）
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


def test_themes_and_motifs_cover_every_card(result):
    assert result["themeKeys"] == ["castle", "matcha", "sea", "jinja", "station", "shop", "food", "machi"]
    assert set(result["themes"]) <= set(result["themeKeys"])
    assert sum(result["themes"].values()) == result["cards"]
    for key in result["themeKeys"]:
        m = result["motifs"][key]
        assert m and m["hatRows"] >= 4 and m["hatCols"] >= 10 and m["pal"] >= 1, f"{key} の 追加パーツが ある"
    assert result["motifs"]["castle"]["under"], "城には 石垣の 土台も ある"


def test_motifs_are_bold(result):
    # 店主指示 2026-12-04「もっと大胆に」: 全テーマに 頭の 上だけ でない パーツ（体を 囲む 枠・足もとの 土台）も ある
    for key in result["themeKeys"]:
        m = result["motifs"][key]
        assert m["frame"] or m["under"] or m["belt"], f"{key} の 変身が 頭の 上だけに なっている"


def test_motifs_are_drawn_big(result):
    # 店主指示 2026-12-04「大きく変身」「もっとインパクトを」: 被り物は 米粒より 大きく はみ出して 描く
    for key in result["themeKeys"]:
        w = result["motifPaint"][key]["w"]
        assert w >= 0.40, f"{key} の 変身パーツが 小さい（はば {w:.2f}）"
    assert result["motifPaint"]["jinja"]["w"] >= 1.2, "寺社（鳥居が 端から 端まで）で 大きさを 確かめる"
    assert result["motifPaint"]["castle"]["w"] >= 0.95, "城（石垣の 帯が 端から 端まで）で 大きさを 確かめる"


def test_motifs_have_dark_outline(result):
    # 店主指示 2026-12-04「わかりやすく」: 全テーマの パーツに 暗い ふちどりが ある（白い 米粒の 上でも 形が はっきりする）
    for key in result["themeKeys"]:
        assert result["motifOutline"][key], f"{key} の 変身パーツに ふちどりが 無い"


def test_motif_pops_when_transforming(result):
    # 変身の しゅんかんは パーツが はずんで 大きく 描かれる（pop を 渡すと はばが 広がる）
    base = result["motifPaint"]["jinja"]["w"]
    popped = result["motifPaintPop"]["jinja"]["w"]
    assert popped >= base * 1.4, f"はずみが 効いていない（ふつう {base:.2f} → はずみ {popped:.2f}）"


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
