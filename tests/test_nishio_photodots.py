"""にしおさんぽGO の 写真ドット：登録・配置・一覧が そろって いるか。

- 地図に 置かれる 写真（名前照合の 結果）は tests/nishio_photodot_pins.json に 控えて ある。
  控えに ある 写真が 消える・別の 座標へ 動く 変更は 落とす（配置は 減らさない・動かさない きまり）。
  配置を 増やした ときは、増えた 分を 目で 確かめてから 控えを 作りなおす：
    node tests/nishio_photodot_match.cjs > /tmp/pins.json して 中身を 確かめ、控えに 足す
- photodots.json と 画像フォルダー、一覧ページ（photodots.html）が 合って いる こと。
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
EDITION = ROOT / "nishio-go"
FIELDS = ("file", "name", "subject", "category", "caption", "license", "artist", "source")


# 2026-12-01 に 見つけた、出典の 項目が 欠けて いる 登録（出典ページで 確かめてから うめる。うめたら ここから 消す）。
# ここに 無い 欠けが 新しく 入ったら 落とす
KNOWN_GAPS = {
    "NagoyaRailwayCompanyType6000_dot.png": ["artist"],
    "本堂と観音堂_dot.png": ["artist"],
    "藤波畷古戦場碑_dot.png": ["artist"],
    "The_owl_IA_owl1936fres_.pdf_dot.png": ["license", "artist", "source"],
    "地図-愛知県西尾市-2006_dot.png": ["license", "artist", "source"],
}


def photos():
    return json.loads((EDITION / "photodots.json").read_text(encoding="utf-8"))


def test_entries_and_images_agree():
    rows = photos()
    files = [row["file"] for row in rows]
    assert len(files) == len(set(files)), "同じ 画像名が 2回 登録されて いる"
    gaps = []
    for row in rows:
        missing = [key for key in FIELDS if not (isinstance(row.get(key), str) and row[key].strip())]
        if missing:
            gaps.append((row["file"], missing))
        elif not row["source"].startswith("https://"):
            gaps.append((row["file"], ["source"]))
    assert {name: keys for name, keys in gaps} == KNOWN_GAPS
    on_disk = {path.name for path in (EDITION / "photodots").iterdir() if path.is_file() and not path.name.startswith(".")}
    assert set(files) == on_disk


def test_gallery_page_matches_json():
    done = subprocess.run([sys.executable, str(ROOT / "tools" / "make-nishio-photodots-html.py"), "--check"],
                          capture_output=True, text=True)
    assert done.returncode == 0, done.stderr or done.stdout


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_placements_are_not_lost_or_moved():
    done = subprocess.run(["node", str(ROOT / "tests" / "nishio_photodot_match.cjs")], capture_output=True, text=True, check=True)
    now = json.loads(done.stdout)
    kept = json.loads((ROOT / "tests" / "nishio_photodot_pins.json").read_text(encoding="utf-8"))
    lost = sorted(name for name in kept if name not in now)
    moved = sorted(name for name in kept if name in now and now[name] != kept[name])
    assert not lost, f"地図から 消えた 写真：{lost[:10]}"
    assert not moved, f"座標が 動いた 写真：{moved[:10]}"
    added = sorted(name for name in now if name not in kept)
    assert not added, f"控えに 無い 配置（目で 確かめてから 控えに 足す）：{added[:10]}"


@pytest.mark.skipif(shutil.which("node") is None, reason="node が 無い")
def test_spot_photos_without_district_note_are_placed():
    # 名所（寺津八幡社）の 写真は、名前に 地区（西尾市寺津町）の 記載が ある 物と 無い 物が まざって いても 置く
    done = subprocess.run(["node", str(ROOT / "tests" / "nishio_photodot_match.cjs")], capture_output=True, text=True, check=True)
    now = json.loads(done.stdout)
    shrine = [34.841389, 137.013889]
    for name in ("Terazu_Hachimansha_haiden_ac_1__dot.png", "Terazu_Hachimansha_sessha_ac_2__dot.png", "Teraduhachiman_haiden_dot.png"):
        assert now.get(name) == shrine, name
