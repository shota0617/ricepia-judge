"""迷路と形合わせが動く現行フレームの検査。改行位置に依存しない。"""
import re


def frame(src):
    return src[src.index("function frame(now) {"):src.index("function visiblePois(")]


def maze_layers(src):
    drawing = frame(src)
    first = drawing.index("    drawMzFogTint(")
    return " ".join(drawing[first:drawing.index("\n  }", first)].split())


def assert_inactive(case, src, *names):
    """旧ミニゲームは単独で検査できるが、散歩には割り込まない。"""
    loop = frame(src)
    case.assertIn("window.nsgMazePuzzle.tick(", loop)
    case.assertIn("window.nsgMazePuzzle?.draw(", loop)
    for name in names:
        case.assertIn("function " + name + "(", src)
        case.assertIsNone(re.search(r"\b" + re.escape(name) + r"\s*\(", loop), name)


def cycle_files(test_file, commit=None):
    """各回の変更範囲はそのテストを追加したコミットで検査する。

    HEAD や作業中の変更は別の回・別のゲームも含む。履歴が足りない場合は
    空の差分で合格させず、git fetch --deepen で取得してから再検査する。
    """
    import subprocess
    from pathlib import Path

    path = Path(test_file).resolve()
    root = path.parents[1]
    name = path.relative_to(root).as_posix()

    def git(*args):
        return subprocess.check_output(["git", *args], cwd=root, text=True).splitlines()

    if commit is None:
        commit, = git("log", "-1", "--diff-filter=A", "--format=%H", "--", name)
    changed = git("diff", "--name-only", commit + "^", commit)
    if name not in changed:
        raise AssertionError(f"{name} が {commit} にありません")
    return changed
