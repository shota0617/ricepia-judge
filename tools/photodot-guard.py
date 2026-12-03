"""写真ドットの 台帳（<版>-go/photodots.json）から、登録が 消えて いないかを 見る。

  python3 tools/photodot-guard.py --before <前の コミット> [--after <あとの コミット>]            … 消えた 登録が あれば 1 で 終わる
  python3 tools/photodot-guard.py --before <前の コミット> [--after <あとの コミット>] --restore  … 消えた 登録を 作業場の 台帳に もどす（絵と 西尾の 一覧ページも）

2026-12-02、古い 状態から 走る 定期の 作業が 西尾の 台帳を 上書きし、登録が 1915 → 1100枚に へった（1時間 ごとに くり返した）。
配置は 減らさない きまり なので、登録が 消える 書きこみは ここで 止める・もどす。
わざと 消す とき（文字が ちがう 写真を 外す など）は、コミットの 題か 本文に [photodot-remove] と 書く。
もどし方：あとの 台帳は そのまま（足された 分は のこす）に して、消えた 登録 だけ を 前の 台帳から 足す。
"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EDITIONS = ("nishio-go", "okazaki-go", "anjo-go", "hekinan-go")
ALLOW = "[photodot-remove]"


def lost_rows(before, after):
    """前の 台帳に あって、あとの 台帳に 無い 登録（前の 順の まま）"""
    kept = {row.get("file") for row in after if isinstance(row, dict)}
    return [row for row in before if isinstance(row, dict) and row.get("file") not in kept]


def merged(before, after):
    """あとの 台帳 ＋ 消えた 登録"""
    return list(after) + lost_rows(before, after)


def git(*args, check=True):
    done = subprocess.run(["git", *args], cwd=ROOT, capture_output=True)
    if check and done.returncode:
        raise SystemExit(done.stderr.decode("utf-8", "replace"))
    return done


def rows_at(rev, path):
    done = git("show", f"{rev}:{path}", check=False)
    if done.returncode:
        return []   # その コミットに 台帳が 無い
    try:
        rows = json.loads(done.stdout.decode("utf-8"))
    except ValueError:
        return None   # こわれた 台帳
    return rows if isinstance(rows, list) else None


def main(argv):
    def arg(name, default=None):
        return argv[argv.index(name) + 1] if name in argv else default
    before, after, restore = arg("--before"), arg("--after", "HEAD"), "--restore" in argv
    if not before or set(before) == {"0"}:
        print("前の コミットが 無い（新しい ブランチ）ので 見ない")
        return 0
    message = git("log", "-1", "--format=%B", after).stdout.decode("utf-8", "replace")
    bad = 0
    for edition in EDITIONS:
        path = f"{edition}/photodots.json"
        old, new = rows_at(before, path), rows_at(after, path)
        if old is None:
            continue   # 前が こわれて いた なら 比べられない
        broken = new is None
        lost = old if broken else lost_rows(old, new)
        if not lost:
            continue
        print(f"{edition}: 登録 {len(old)} → {'こわれた 台帳' if broken else len(new)}。消えた 登録 {len(lost)} 枚（例 {[row['file'] for row in lost[:3]]}）")
        if ALLOW in message and not broken:
            print(f"  コミットに {ALLOW} が ある ので、わざと 消した もの と みる")
            continue
        bad += len(lost)
        if restore:
            rows = old if broken else merged(old, new)
            (ROOT / path).write_text("[\n" + ",\n".join("  " + json.dumps(row, ensure_ascii=False) for row in rows) + "\n]\n", encoding="utf-8")
            for row in lost:   # 絵も 消されて いたら もどす
                image = f"{edition}/photodots/{row['file']}"
                if not (ROOT / image).exists():
                    git("checkout", before, "--", image, check=False)
            if edition == "nishio-go" and (ROOT / "tools" / "make-nishio-photodots-html.py").exists():
                subprocess.run([sys.executable, str(ROOT / "tools" / "make-nishio-photodots-html.py")], cwd=ROOT, check=True)
            print(f"  もどした：{edition} 登録 {len(rows)} 枚")
    if bad and not restore:
        print(f"消えた 登録が {bad} 枚 ある。わざと なら コミットに {ALLOW} と 書く")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
