"""写真ドットの 台帳から 登録が 消える 書きこみを 止める・もどす（tools/photodot-guard.py）。

2026-12-02、古い 状態から 走る 定期の 作業が 西尾の 台帳を 1915 → 1100枚に 上書き した。配置は 減らさない きまり。
小さな git の 箱を 作って、道具を そのまま 動かす。
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
pytestmark = pytest.mark.skipif(shutil.which("git") is None, reason="git が 無い")


def row(name):
    return {"file": name, "name": "名所", "subject": "s", "category": "名所", "caption": "c", "license": "CC0", "artist": "a", "source": "https://example.org/" + name}


def make_repo(tmp_path):
    (tmp_path / "tools").mkdir()
    shutil.copy(ROOT / "tools" / "photodot-guard.py", tmp_path / "tools" / "photodot-guard.py")
    for edition in ("nishio-go", "anjo-go"):
        (tmp_path / edition / "photodots").mkdir(parents=True)
    run(tmp_path, "git", "init", "-q")
    run(tmp_path, "git", "config", "user.email", "t@example.org")
    run(tmp_path, "git", "config", "user.name", "t")
    return tmp_path


def run(cwd, *cmd, ok=True):
    done = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True)
    assert not ok or done.returncode == 0, done.stderr or done.stdout
    return done


def commit(repo, message, **editions):
    for edition, names in editions.items():
        folder = repo / edition.replace("_", "-")
        if names is None:
            (folder / "photodots.json").write_text("{こわれた", encoding="utf-8")
            continue
        (folder / "photodots.json").write_text(json.dumps([row(n) for n in names], ensure_ascii=False), encoding="utf-8")
        for name in names:
            (folder / "photodots" / name).write_bytes(b"png")
    run(repo, "git", "add", "-A")
    run(repo, "git", "commit", "-q", "-m", message)
    return run(repo, "git", "rev-parse", "HEAD").stdout.strip()


def guard(repo, before, *more):
    return run(repo, sys.executable, "tools/photodot-guard.py", "--before", before, *more, ok=False)


def names(repo, edition):
    return [r["file"] for r in json.loads((repo / edition / "photodots.json").read_text(encoding="utf-8"))]


def test_overwrite_with_old_ledger_is_caught_and_restored(tmp_path):
    repo = make_repo(tmp_path)
    first = commit(repo, "登録", nishio_go=["a_dot.png", "b_dot.png", "c_dot.png"], anjo_go=["x_dot.png"])
    commit(repo, "写真ドット追加: 0枚", nishio_go=["a_dot.png", "new_dot.png"], anjo_go=["x_dot.png"])
    done = guard(repo, first)
    assert done.returncode == 1 and "消えた 登録 2 枚" in done.stdout and "anjo-go" not in done.stdout
    done = guard(repo, first, "--restore")
    assert done.returncode == 0, done.stderr
    assert names(repo, "nishio-go") == ["a_dot.png", "new_dot.png", "b_dot.png", "c_dot.png"]   # 足された 分は のこし、消えた 分 だけ もどす
    assert names(repo, "anjo-go") == ["x_dot.png"]


def test_adding_photos_passes(tmp_path):
    repo = make_repo(tmp_path)
    first = commit(repo, "登録", nishio_go=["a_dot.png"], anjo_go=[])
    commit(repo, "足す", nishio_go=["a_dot.png", "b_dot.png"], anjo_go=["x_dot.png"])
    done = guard(repo, first)
    assert done.returncode == 0 and "消えた" not in done.stdout


def test_removal_on_purpose_needs_the_word(tmp_path):
    repo = make_repo(tmp_path)
    first = commit(repo, "登録", nishio_go=["a_dot.png", "wrong_dot.png"])
    commit(repo, "文字が ちがう 写真を 外す [photodot-remove]", nishio_go=["a_dot.png"])
    done = guard(repo, first, "--restore")
    assert done.returncode == 0 and names(repo, "nishio-go") == ["a_dot.png"]


def test_broken_ledger_is_restored_even_with_the_word(tmp_path):
    repo = make_repo(tmp_path)
    first = commit(repo, "登録", nishio_go=["a_dot.png", "b_dot.png"])
    commit(repo, "こわす [photodot-remove]", nishio_go=None)
    assert guard(repo, first).returncode == 1
    assert guard(repo, first, "--restore").returncode == 0
    assert names(repo, "nishio-go") == ["a_dot.png", "b_dot.png"]


def test_deleted_image_comes_back_with_its_entry(tmp_path):
    repo = make_repo(tmp_path)
    first = commit(repo, "登録", nishio_go=["a_dot.png", "b_dot.png"])
    (repo / "nishio-go" / "photodots" / "b_dot.png").unlink()
    commit(repo, "上書き", nishio_go=["a_dot.png"])
    assert not (repo / "nishio-go" / "photodots" / "b_dot.png").exists()
    assert guard(repo, first, "--restore").returncode == 0
    assert (repo / "nishio-go" / "photodots" / "b_dot.png").exists() and names(repo, "nishio-go") == ["a_dot.png", "b_dot.png"]


def test_new_branch_without_previous_commit_is_skipped(tmp_path):
    repo = make_repo(tmp_path)
    commit(repo, "登録", nishio_go=["a_dot.png"])
    done = guard(repo, "0" * 40)
    assert done.returncode == 0 and "見ない" in done.stdout


def test_workflow_runs_the_guard_on_main_for_every_edition():
    text = (ROOT / ".github" / "workflows" / "photodot-guard.yml").read_text(encoding="utf-8")
    for edition in ("nishio-go", "okazaki-go", "anjo-go", "hekinan-go"):
        assert f"- {edition}/photodots.json" in text
    assert "tools/photodot-guard.py --before \"$BEFORE\" --after HEAD --restore" in text and "- main" in text
    assert "fetch-depth: 0" in text   # 前の コミットを 読む ので 履歴が いる
