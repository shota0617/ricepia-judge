"""Godot の 記録係（?godot=1 の ためし）：特大の 絵の 下地（drawGiantWash）・米の 流れの 絵（drawRiceJourney）が
画面に 入ると、記録係に ない 曲線の 命令（quadraticCurveTo）で その こまの 絵が とちゅうで 止まって いた。"""
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REC = (ROOT / "nishio-go" / "godot-field.js").read_text(encoding="utf-8")
PX = (ROOT / "nishio-go" / "pixel.js").read_text(encoding="utf-8")


def rec_src():
    i = REC.index("  const rec = {")
    j = REC.index("\n  };", i)
    return REC[i:j + 5]


def body(name):
    i = PX.index("function " + name + "(")
    j = PX.index("\n}\n", i)
    return PX[i:j]


def test_rec_takes_curves_as_lines():
    js = "const parseColor = () => [0, 1];\n" + rec_src() + """
rec.pt = rec.pt || ((x, y) => [x, y]);
rec.beginPath(); rec.moveTo(0, 0); rec.quadraticCurveTo(5, 9, 10, 0); rec.bezierCurveTo(1, 1, 2, 2, 20, 0); rec.closePath();
console.log(JSON.stringify(rec.path));
"""
    out = subprocess.run(["node", "-e", js], capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr[-400:]
    path = json.loads(out.stdout)
    assert len(path) == 3 and path[1][:2] == [10, 0] and path[2][:2] == [20, 0], path


def test_giant_art_commands_are_all_in_rec():
    src = rec_src()
    for fn in ("drawGiantWash", "drawRiceJourney"):
        for m in sorted(set(re.findall(r"\bctx\.(\w+)\(", body(fn)))):
            assert re.search(r"\b" + m + r"\(", src), f"{fn}: ctx.{m} が 記録係に 無い"
