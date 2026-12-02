"""見張り（.claude/skills/ricepia-flow/scripts/guard.js）の deploy.txt の 見方。

ricepia.jp を 書きかえる 合図は、「deploy」と だけ 書いた 行の ある ricepia-jp/deploy.txt（ワークフローの grep -qx deploy と 同じ）。
- 合図の ある deploy.txt が 比べる元（main）に あれば ✖
- 空の deploy.txt は 合図に ならない ので 止めない（運営者 2026-12-01「見張りの決まりを変える」）
"""
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
GUARD = ROOT / ".claude" / "skills" / "ricepia-flow" / "scripts" / "guard.js"
pytestmark = pytest.mark.skipif(shutil.which("node") is None or shutil.which("git") is None, reason="node か git が 無い")


def run_guard(tmp_path, base_content, branch_content=None, extra=()):
    repo = tmp_path / "repo"
    (repo / "ricepia-jp").mkdir(parents=True)
    git = lambda *a: subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@example.com", *a], cwd=repo, check=True, capture_output=True, text=True)
    git("init", "-q", "-b", "main")
    (repo / "a.txt").write_text("a\n")
    if base_content is not None:
        (repo / "ricepia-jp" / "deploy.txt").write_text(base_content)
    git("add", "-A")
    git("commit", "-q", "-m", "base\n\nCo-Authored-By: x <noreply@anthropic.com>\nClaude-Session: https://example.com/s")
    git("branch", "base")
    git("checkout", "-q", "-b", "claude/work")
    (repo / "b.txt").write_text("b\n")
    if branch_content is not None:
        (repo / "ricepia-jp" / "deploy.txt").write_text(branch_content)
    git("add", "-A")
    git("commit", "-q", "-m", "work\n\nCo-Authored-By: x <noreply@anthropic.com>\nClaude-Session: https://example.com/s")
    done = subprocess.run(["node", str(GUARD), "base", *extra], cwd=repo, capture_output=True, text=True,
                          env={**__import__("os").environ, "RICEPIA_BRANCH": "claude/work"})
    return done.returncode, done.stdout + done.stderr


def test_armed_deploy_txt_on_base_blocks(tmp_path):
    code, out = run_guard(tmp_path, "deploy\n")
    assert code != 0 and "ricepia-jp/deploy.txt が base に ある" in out


def test_empty_deploy_txt_on_base_does_not_block(tmp_path):
    code, out = run_guard(tmp_path, "")
    assert code == 0 and "deploy.txt" not in out


def test_no_deploy_txt_passes(tmp_path):
    code, out = run_guard(tmp_path, None)
    assert code == 0 and "deploy.txt" not in out


def test_armed_deploy_txt_on_branch_warns_and_blocks_before_merge(tmp_path):
    code, out = run_guard(tmp_path, "", "deploy\n")
    assert code == 0 and "ricepia-jp/deploy.txt が ブランチに ある" in out
    code, out = run_guard(tmp_path / "pre", "", "deploy\n", extra=("--pre-merge",))
    assert code != 0 and "ブランチに 残っている" in out
