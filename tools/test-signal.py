#!/usr/bin/env python3
"""pytest の 落ちた テストを「もとから 落ちる」「この ブランチで 落ちる」に 分けて 出す（2026-12-03 設計の 見直し 5番）。

main でも 落ちる テストが 20本 あまり あり、ブランチで 走らせると 何が 新しく 落ちたのか 見分けにくい。
この 道具は テストを 消さない・ゆるめない・とばさない。落ちた テスト だけを origin/main の きれいな 作業場で もう 1回 走らせて、分けて 見せる だけ。

  python3 tools/test-signal.py                    全テスト（tests tools）を 走らせて 分ける（30分 あまり）
  python3 tools/test-signal.py tests/test_x.py    えらんだ テスト だけ
  python3 tools/test-signal.py --from 結果.txt     もう 走らせた pytest の 出力（-rf つき）から 落ちた テストを 読む（走らせ直さない）
  --base origin/main                              くらべる 相手（既定 origin/main）

出す もの：
  もとから 落ちる      … 相手でも 落ちる。この ブランチの せいでは ない
  差分を 見る テスト   … 相手では 通る。テストが git diff で「変えた ファイル・行」を 見て いる（ブランチが 相手と ちがう だけで 落ちる ことが ある。中身を 読んで 決める）
  新しく 落ちた        … 相手では 通る。この ブランチの 変更を うたがう
終了コード：「新しく 落ちた」が 1つでも あれば 1。「差分を 見る テスト」だけなら 2。ほかは 0。
"""
import argparse
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FAILED = re.compile(r"^(?:FAILED|ERROR) (\S+?)(?: - .*)?$", re.M)
DIFF_WORDS = re.compile(r"git[\"', ]+(?:diff|merge-base)|origin/main|--name-only")


def failed_ids(text):
    """pytest -rf の 出力から、落ちた テストの 名前（ファイル::テスト）を 出た 順に（重なりなし）"""
    seen = []
    for node in FAILED.findall(text):
        if "::" in node and node not in seen:
            seen.append(node)
    return seen


def run_pytest(cwd, targets):
    done = subprocess.run([sys.executable, "-m", "pytest", "-q", "-p", "no:cacheprovider", "-rfE", "--tb=no", *targets],
                          cwd=cwd, capture_output=True, text=True)
    return done.stdout + done.stderr


def looks_at_diff(root, node):
    path = Path(root) / node.split("::")[0]
    try:
        return bool(DIFF_WORDS.search(path.read_text(encoding="utf-8")))
    except OSError:
        return False


def split(root, failed, base):
    """落ちた テストを 相手（base）の きれいな 作業場で 走らせ直して 3つに 分ける"""
    result = {"old": [], "diff": [], "new": [], "missing": []}
    if not failed:
        return result
    with tempfile.TemporaryDirectory(prefix="test-signal-") as tmp:
        tree = Path(tmp) / "base"
        subprocess.run(["git", "worktree", "add", "-q", "--detach", str(tree), base], cwd=root, check=True, capture_output=True)
        try:
            here = [node for node in failed if (tree / node.split("::")[0]).is_file()]
            still = set(failed_ids(run_pytest(tree, here))) if here else set()
        finally:
            subprocess.run(["git", "worktree", "remove", "--force", str(tree)], cwd=root, capture_output=True)
    for node in failed:
        if node not in here:
            result["missing"].append(node)   # 相手に 無い テスト（この ブランチで 足した）。新しく 落ちた に 数える
        elif node in still:
            result["old"].append(node)
        elif looks_at_diff(root, node):
            result["diff"].append(node)
        else:
            result["new"].append(node)
    return result


def report(result, total_note=""):
    lines = []
    new = result["new"] + result["missing"]
    lines.append(f"落ちた テスト {sum(len(v) for v in result.values())}本{total_note}：新しく 落ちた {len(new)}・差分を 見る テスト {len(result['diff'])}・もとから 落ちる {len(result['old'])}")
    for label, items in (("新しく 落ちた", result["new"]), ("新しく 落ちた（相手に 無い テスト）", result["missing"]),
                         ("差分を 見る テスト", result["diff"]), ("もとから 落ちる", result["old"])):
        for node in items:
            lines.append(f"  [{label}] {node}")
    return "\n".join(lines)


def main(argv=None, root=ROOT):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("targets", nargs="*", default=[])
    parser.add_argument("--from", dest="source")
    parser.add_argument("--base", default="origin/main")
    args = parser.parse_args(argv)
    if args.source:
        text = Path(args.source).read_text(encoding="utf-8", errors="replace")
    else:
        text = run_pytest(root, args.targets or ["tests", "tools"])
    tail = text.strip().splitlines()[-1] if text.strip() else ""
    result = split(root, failed_ids(text), args.base)
    print(report(result, f"（{tail.strip('= ')}）" if tail else ""))
    return 1 if result["new"] or result["missing"] else 2 if result["diff"] else 0


if __name__ == "__main__":
    sys.exit(main())
