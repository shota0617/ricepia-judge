"""落ちた テストを「もとから 落ちる・差分を 見る テスト・新しく 落ちた」に 分ける 道具（tools/test-signal.py。設計の 見直し 5番）。"""
import importlib.util
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("test_signal", ROOT / "tools" / "test-signal.py")
tool = importlib.util.module_from_spec(spec)
spec.loader.exec_module(tool)


def git(repo, *args):
    return subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", *args],
                          cwd=repo, check=True, capture_output=True, text=True).stdout


@pytest.fixture
def repo(tmp_path):
    repo = tmp_path / "repo"
    (repo / "tests").mkdir(parents=True)
    git(repo, "init", "-q", "-b", "main")
    (repo / "value.txt").write_text("1\n")
    (repo / ".gitignore").write_text("__pycache__/\n")
    (repo / "tests" / "test_a.py").write_text(
        "from pathlib import Path\nimport subprocess\nR = Path(__file__).resolve().parents[1]\n"
        "def test_always_broken():\n    assert False\n"
        "def test_value():\n    assert (R / 'value.txt').read_text() == '1\\n'\n"
        "def test_fine():\n    assert True\n")
    (repo / "tests" / "test_scope.py").write_text(
        "from pathlib import Path\nimport subprocess\nR = Path(__file__).resolve().parents[1]\n"
        "def test_nothing_changed():\n"
        "    out = subprocess.run(['git', 'diff', '--name-only', 'base'], cwd=R, capture_output=True, text=True).stdout\n"
        "    assert out.strip() == ''\n")
    git(repo, "add", "-A")
    git(repo, "commit", "-q", "-m", "base")
    git(repo, "branch", "base")
    (repo / "value.txt").write_text("2\n")
    (repo / "tests" / "test_new.py").write_text("def test_added_here():\n    assert False\n")
    git(repo, "add", "-A")
    git(repo, "commit", "-q", "-m", "change")
    return repo


def test_failed_ids_are_read_from_pytest_output():
    text = ("FAILED tests/test_a.py::test_x - assert 1 == 2\nFAILED tests/test_a.py::T::test_y\nERROR tests/test_b.py::test_z - boom\n"
            "FAILED tests/test_a.py::test_x - again\nERROR tests/test_c.py\n3 failed, 1 error in 0.1s\n")
    assert tool.failed_ids(text) == ["tests/test_a.py::test_x", "tests/test_a.py::T::test_y", "tests/test_b.py::test_z"]


def test_failures_are_split_into_old_diff_and_new(repo, capsys):
    code = tool.main(["--base", "base", "tests"], root=repo)
    out = capsys.readouterr().out
    assert code == 1
    assert "落ちた テスト 4本" in out and "新しく 落ちた 2・差分を 見る テスト 1・もとから 落ちる 1" in out
    assert "[もとから 落ちる] tests/test_a.py::test_always_broken" in out
    assert "[新しく 落ちた] tests/test_a.py::test_value" in out
    assert "[差分を 見る テスト] tests/test_scope.py::test_nothing_changed" in out
    assert "[新しく 落ちた（相手に 無い テスト）] tests/test_new.py::test_added_here" in out
    assert "test_fine" not in out
    assert git(repo, "worktree", "list").count("\n") == 1, "くらべる ための 作業場を のこさない"
    assert git(repo, "status", "--porcelain") == "", "作業場を 書きかえない"


def test_exit_codes_and_reading_a_saved_run(repo, tmp_path, capsys):
    saved = tmp_path / "run.txt"
    saved.write_text("FAILED tests/test_a.py::test_always_broken - assert False\n1 failed in 0.01s\n")
    assert tool.main(["--base", "base", "--from", str(saved)], root=repo) == 0
    assert "新しく 落ちた 0・差分を 見る テスト 0・もとから 落ちる 1" in capsys.readouterr().out
    saved.write_text("FAILED tests/test_scope.py::test_nothing_changed\n")
    assert tool.main(["--base", "base", "--from", str(saved)], root=repo) == 2
    saved.write_text("3 passed in 0.01s\n")
    assert tool.main(["--base", "base", "--from", str(saved)], root=repo) == 0
    assert "落ちた テスト 0本" in capsys.readouterr().out


def test_the_tool_never_skips_or_deselects_tests():
    source = (ROOT / "tools" / "test-signal.py").read_text(encoding="utf-8")
    for word in ("--deselect", "-k", "xfail", "skip(", "--ignore"):
        assert f'"{word}"' not in source and f"'{word}'" not in source, word
