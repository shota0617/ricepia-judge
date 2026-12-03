"""写真ドットの 変換バッチの 形を 受け取る 前に 確かめる 道具（tools/check-photodot-batch.py。設計の 見直し 7番）。"""
import importlib.util
import json
import zipfile
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("check_photodot_batch", ROOT / "tools" / "check-photodot-batch.py")
tool = importlib.util.module_from_spec(spec)
spec.loader.exec_module(tool)

GOOD = {"file": "a.jpg", "landmark": "ためしの駅", "subject": "駅舎", "category": "駅", "caption": "駅の 入口。",
        "source": "https://commons.wikimedia.org/wiki/File:A_(1).jpg", "artist": "だれか", "license": "CC BY-SA 4.0"}


@pytest.fixture
def repo(tmp_path):
    edition = tmp_path / "anjo-go"
    edition.mkdir()
    (edition / "spots.json").write_text(json.dumps({"spots": [
        {"name": "ためしの駅"}, {"name": "同じ名前"}, {"name": "同じ名前"}]}), encoding="utf-8")
    (edition / "photodots.json").write_text(json.dumps([
        {"file": "old_dot.png", "source": "https://commons.wikimedia.org/wiki/File:Old_%282%29.jpg"}]), encoding="utf-8")
    return tmp_path


def batch(tmp_path, rows, files, as_zip=False, name="b"):
    folder = tmp_path / name
    folder.mkdir()
    for file in files:
        (folder / file).write_bytes(b"x")
    if rows is not None:
        (folder / "tags_b.jsonl").write_text("\n".join(r if isinstance(r, str) else json.dumps(r, ensure_ascii=False) for r in rows) + "\n", encoding="utf-8")
    if not as_zip:
        return folder
    path = tmp_path / (name + ".zip")
    with zipfile.ZipFile(path, "w") as archive:
        for item in folder.iterdir():
            archive.write(item, "inner/" + item.name)
    return path


def test_a_well_formed_batch_is_accepted_from_folder_and_zip(repo, tmp_path):
    for as_zip in (False, True):
        result = tool.check(batch(tmp_path, [GOOD], ["a.jpg"], as_zip, "ok" + str(as_zip)), "anjo", repo)
        assert result == {"ok": ["a.jpg"], "hold": [], "registered": [], "bad": []}


def test_missing_fields_files_and_tags_are_reported(repo, tmp_path):
    rows = [dict(GOOD, file="no-artist.jpg", artist=""), dict(GOOD, file="gone.jpg"), dict(GOOD, file="http.jpg", source="http://example.org/x"),
            GOOD, GOOD, "{こわれた 行", "[1]"]
    result = tool.check(batch(tmp_path, rows, ["no-artist.jpg", "http.jpg", "a.jpg", "untagged.png"]), "anjo", repo)
    assert result["ok"] == ["a.jpg"]
    bad = "\n".join(result["bad"])
    for word in ("no-artist.jpg：欄が 無い・空（artist）", "gone.jpg：タグは あるが 写真の ファイルが 無い", "http.jpg：出典が https://",
                 "a.jpg：同じ 写真が 2行", "6行め：JSON と して 読めない", "7行め", "untagged.png：写真は あるが タグの 行が 無い"):
        assert word in bad, word
    assert len(result["bad"]) == 7


def test_unplaceable_photos_are_held_not_dropped(repo, tmp_path):
    rows = [dict(GOOD, file="none.jpg", landmark="どこにも ない"), dict(GOOD, file="two.jpg", landmark="同じ名前"),
            dict(GOOD, file="part.jpg", landmark="ためし"), dict(GOOD, file="at.jpg", landmark="どこにも ない", lat=34.9, lng=137.0),
            dict(GOOD, file="sign.jpg", hold="看板の 字が 読めない"), dict(GOOD, file="bool.jpg", landmark="どこにも ない", lat=True, lng=True)]
    result = tool.check(batch(tmp_path, rows, [r["file"] for r in rows]), "anjo", repo)
    assert result["ok"] == ["at.jpg"] and result["bad"] == []
    held = [item.split("：")[0] for item in result["hold"]]
    assert held == ["none.jpg", "two.jpg", "part.jpg", "sign.jpg", "bool.jpg"], "名所に ぴったり 当たらない 写真は 保留（部分一致で 広げない）"


def test_already_registered_sources_are_not_added_twice(repo, tmp_path):
    rows = [dict(GOOD, file="old.jpg", source="https://commons.wikimedia.org/wiki/File:Old_(2).jpg")]
    result = tool.check(batch(tmp_path, rows, ["old.jpg"]), "anjo", repo)
    assert result == {"ok": [], "hold": [], "registered": ["old.jpg"], "bad": []}


def test_zip_over_10mb_and_missing_tags_fail(repo, tmp_path, monkeypatch):
    monkeypatch.setattr(tool, "MAX_ZIP", 100)
    big = batch(tmp_path, [GOOD], ["a.jpg"], True, "big")
    assert any("10MB まで" in item for item in tool.check(big, "anjo", repo)["bad"])
    none = batch(tmp_path, None, ["a.jpg"], False, "none")
    assert any("tags_….jsonl が 0こ" in item for item in tool.check(none, "anjo", repo)["bad"])
    assert tool.check(tmp_path / "nothing", "anjo", repo)["bad"]


def test_exit_code_is_1_only_for_malformed_batches(repo, tmp_path, monkeypatch, capsys):
    real = tool.check
    monkeypatch.setattr(tool, "check", lambda path, edition: real(path, edition, repo))
    held = batch(tmp_path, [dict(GOOD, landmark="どこにも ない")], ["a.jpg"], False, "held")
    assert tool.main(["--edition", "anjo", str(held)]) == 0
    assert "登録できる 0枚・保留 1枚・登録ずみ 0枚・形が ちがう 0件" in capsys.readouterr().out
    broken = batch(tmp_path, [dict(GOOD, license="")], ["a.jpg"], False, "broken")
    assert tool.main(["--edition", "anjo", str(held), str(broken)]) == 1
    assert "[形が ちがう] a.jpg：欄が 無い・空（license）" in capsys.readouterr().out


def test_the_written_rule_names_the_tool_and_every_field():
    doc = (ROOT / "docs" / "photodot-batch.md").read_text(encoding="utf-8")
    assert "tools/check-photodot-batch.py" in doc and "10MB" in doc
    for field in tool.NEED + ("lat", "lng", "hold"):
        assert f"`{field}`" in doc, field
