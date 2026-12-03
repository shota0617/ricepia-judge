"""版（安城・碧南・岡崎）の 写真ドットの 重ね描きは、共通の 1本（nishio-go/edition-photodots.js）で 動く（2026-12-03 設計の 見直し 3番・4番）。

- 版の photodots.js は 設定 だけ（置き場・版の 名前・市の 名前）。同じ コードの 写しを 版ごとに 持たない
- 置き場は ① 名所の 名前と ぴったり 同じ → ② 決まらない 写真 だけ 座標の 表（photodot-places.json）。あいまい照合は しない
- 英数で ない ファイル名の 写真も、だまって 落とさない（フォルダを またぐ 名前は 使わない）
- 1か所の 枚数・写真の 大きさ・日ごとの 回し方は 西尾版と 同じ
"""
import json
import re
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
EDITIONS = {"anjo": "安城市", "hekinan": "碧南市", "okazaki": "岡崎市"}
SHARED = "nishio-go/edition-photodots.js"


@pytest.fixture(scope="module")
def result():
    if shutil.which("node") is None:
        pytest.skip("node が 無い")
    run = subprocess.run(["node", str(ROOT / "tests" / "edition_photodots_shared.cjs")], capture_output=True, text=True, timeout=120)
    assert run.returncode == 0, run.stderr
    return json.loads(run.stdout)


def test_each_edition_file_only_passes_its_settings():
    for edition in EDITIONS:
        text = (ROOT / f"{edition}-go" / "photodots.js").read_text(encoding="utf-8")
        code = [line for line in text.splitlines() if line.strip() and not line.strip().startswith("//")]
        assert len(code) <= 6, f"{edition}: 設定 だけに する（{len(code)}行）"
        for word in ("function", "getContext", "requestAnimationFrame", "fetch(", "drawImage"):
            assert word not in text, f"{edition}: {word} は 共通の 1本に 置く"
        page = (ROOT / f"{edition}-go.html").read_text(encoding="utf-8")
        order = [page.index(f'<script defer src="{src}"></script>') for src in ("nishio-go/min/pixel.js", SHARED, f"{edition}-go/photodots.js")]
        assert order == sorted(order), f"{edition}: 共通の 1本を 版の 設定より 先に 読む"
        assert page.count(SHARED) == 1
    shared = (ROOT / SHARED).read_text(encoding="utf-8")
    assert not re.search(r"anjo|hekinan|okazaki", shared), "共通の 1本に 版の 名前を 書かない"


def test_settings_reach_the_shared_code_only_on_their_own_edition(result):
    for edition, city in EDITIONS.items():
        got = result["editions"][edition]
        assert got["config"] == {"id": edition, "directory": f"{edition}-go/", "suffix": f"(?:（{city}）|\\({city}\\))$"}
        assert got["other"] == "not called", "ほかの 版の ページでは 始めない"


def test_registered_photos_still_land(result):
    # 安城の付近の店や道路標識は、駅・公園と同じ場所として表示しない。
    anjo_gallery_only = set(json.loads((Path(__file__).with_name("anjo_photodot_gallery_only.json")).read_text(encoding="utf-8")))
    for edition, expected in (("anjo", anjo_gallery_only), ("hekinan", set())):
        got = result["editions"][edition]
        assert set(got["galleryOnly"]) == expected
        assert got["placed"] == got["ledger"] - len(expected) > 0, got
    okazaki = result["editions"]["okazaki"]
    assert okazaki["placed"] >= 173, "岡崎の 置ける 写真が へった"
    for edition in EDITIONS:
        table = json.loads((ROOT / f"{edition}-go" / "photodot-places.json").read_text(encoding="utf-8"))
        ledger = {row["file"] for row in json.loads((ROOT / f"{edition}-go" / "photodots.json").read_text(encoding="utf-8"))}
        assert isinstance(table, dict) and set(table) <= ledger, "座標の 表に、台帳に 無い 写真を 書かない"
        for at in table.values():
            assert isinstance(at, list) and len(at) == 2 and all(isinstance(v, (int, float)) for v in at)


def test_coordinate_table_only_places_what_names_could_not(result):
    placed = {file: (lat, lng) for file, lat, lng in result["table"]}
    assert placed["a_dot.png"] == (35, 137), "名前で 決まった 写真は 表が あっても 動かさない"
    assert placed["b_dot.png"] == (35.3, 137.1), "名前で 決まらない 写真は 表の 座標へ"
    assert placed["two_dot.png"] == (35.25, 137.2), "名所 2つに 当たる 名前は、表に あれば 表の 座標へ"
    for dropped in ("far_dot.png", "bad_dot.png", "none_dot.png"):
        assert dropped not in placed, dropped
    assert result["noTable"] == ["a_dot.png"], "表が 無ければ 名前 だけで 決める"


def test_file_names_are_not_silently_dropped_but_stay_inside_the_folder(result):
    files = [row[0] for row in result["table"]]
    assert "Anjō 駅.png" in files, "英数で ない 名前の 写真も 地図に 出す"
    assert result["url"] == "anjo-go/photodots/Anj%C5%8D%20%E9%A7%85.png"
    assert result["asciiUrl"] == "anjo-go/photodots/anjo_station_1_dot.png", "今の 名前の 読み先は 変えない"
    for bad in ("../x.png", ".hidden.png", "a\\b.png", "note.txt"):
        assert bad not in files, bad
    assert files.count("a_dot.png") == 1, "同じ ファイルは 1回 だけ"


def test_stack_size_and_rotation_match_the_nishio_edition(result):
    same = result["same"]
    assert same["stackShared"] == same["stackNishio"] == 4
    assert same["tilesShared"] == pytest.approx(same["tilesNishio"])
    for day, shared, nishio in same["days"]:
        assert shared == nishio and len(shared) == 4, f"{day}日め"


def test_only_the_nearest_photo_is_shown_like_the_nishio_edition(result):
    # 8番：版の はじまりの 駅に 4枚 かたまって、はじめての 行き先の 絵と 輪・手本に かぶって いた。西尾版（店主指示 2026-12-02）と 同じ 決まりに そろえる
    one = result["one"]
    assert one, "いちばん 近い 1枚を 選ぶ 関数が 無い"
    assert [pick[0] for pick in one["picks"]] == ["a", "b", "c", "c"]
    for shared, nishio in one["picks"]:
        assert shared == nishio
    assert one["none"] == [None, None]
    for shared, nishio in one["sizes"]:
        assert shared == nishio and shared["w"] == shared["h"], "大きさの 上限（はば 45%・高さ 60%）が 西尾版と ちがう"
    assert one["sizes"][1][0]["w"] == pytest.approx(16 * 6.8 * 2), "ふつうの 画面では マス 6.8個分"
    assert one["sizes"][2][0]["w"] == pytest.approx(320 * 0.45), "せまい 画面では はばの 45% まで"
    overlay = (ROOT / SHARED).read_text(encoding="utf-8")
    frame = overlay[overlay.index("function frame()"):]
    assert frame.count("ctx.drawImage(") == 1 and "nearestPin(ready" in frame, "1こまに 描く 写真は 1枚"
    assert frame.index("demoBox(") < frame.index("ctx.fillRect("), "手本に かぶるかを 見てから 描く"


def test_photo_keeps_clear_of_the_tap_demo(result):
    demo = result["one"]["demo"]
    assert demo["none"] == [None, None, None], "出て いない 手本は よけない"
    assert demo["plain"] == [84, 84, 160, 154], "指 だけ（押す 動きと 輪の ぶん 16px 広げる）"
    assert demo["below"] == [74, 84, 170, 178], "札は 指の 下（96×32・指の 上から 46px 下）"
    assert demo["above"] == [74, 60, 170, 154], "さかさの 指：札は 上"
    assert demo["right"] == [84, 84, 244, 154], "札は 右よこ"
    assert demo["left"] == [-54, 84, 176, 172], "大きい 形：札（146×58）は 左よこ"
    assert result["one"]["overlaps"] == [True, False, False]
