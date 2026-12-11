"""お米の ダイナミックな 転がり（見た目 だけ）。運営者 2026-12-04「ゲームの米粒の転がり方をダイナミックでインパクトあるように変更」。

速さ・曲がり方・はねる 条件・時間・音は 変えない（サイクル68「のんびり転がる」の 数字は tests/test_maze_loop4_68.py が 見はる）。
ブラウザでの 確かめは tools/playtest-roll-dynamic.js（ふつう と「動きを へらす」設定で 道のりを 比べる）。
"""
import math
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PIX = (ROOT / "nishio-go/pixel.js").read_text(encoding="utf-8")
MIN = (ROOT / "nishio-go/min/pixel.js").read_text(encoding="utf-8")


def cfg(calm):
    m = re.search(r"const ROLL_DYN = calmMotion \? \{([^}]*)\}\s*: \{([^}]*)\};", PIX)
    assert m, "ROLL_DYN が 無い"
    return {k: float(v) for k, v in re.findall(r"(\w+): ([\d.]+)", m.group(1 if calm else 2))}


def test_look_is_bigger_than_before():
    d = cfg(False)
    assert d["kotoSq"] >= 0.12, "コトンの つぶれ（前は 0.06）"
    assert 0.15 <= d["kbMs"] <= 0.3 and 0.1 <= d["kbMax"] <= 0.2, "コトンの はずみ"
    assert d["stMax"] >= 0.1 and d["stV"] <= 1.5, "進む 向きへの のび（前は 最高速 近く だけ 0.0175 まで）"
    assert d["dustN"] >= 2
    # いちばん 速い とき（4.2マス/秒）に のびが 上限に とどく
    assert (4.2 - d["stV"]) * d["stK"] >= d["stMax"]


def test_reduced_motion_keeps_the_old_calm_look():
    d = cfg(True)
    assert d["kotoSq"] == 0.06
    assert d["kbMs"] == 0 and d["kbK"] == 0 and d["kbMax"] == 0 and d["stK"] == 0 and d["stMax"] == 0 and d["dustN"] == 0
    assert d["stV"] > 10 and d["dustV"] > 10


def test_bounce_is_drawing_only_and_returns_to_the_ground():
    # はずみは 絵の 高さ だけ：roll.h（とぶ 高さ・あたり判定・影）と 箱（roll.box）は 変えない
    assert "const kbLift = roll.h <= 0 ? rollKotoLift(roll.kb || 0, roll.kbA || 0) * T : 0;" in PIX
    assert "const by = (sy !== 1 ? ground - low * sy - hop : mid) - kbLift;" in PIX
    box = PIX[PIX.index("roll.box = ["):PIX.index("roll.box = [") + 120]
    assert "byB" in box and "kbLift" not in box
    assert "if (roll.kb >= ROLL_DYN.kbMs || speed < 0.3) roll.kb = 0;" in PIX, "止まったら すぐ 地面へ"
    # はずみの 形：はじめと おわりは 0、まん中が いちばん 高い
    ms = cfg(False)["kbMs"]
    lift = lambda t, amp: math.sin(math.pi * t / ms) * amp if 0 < t < ms else 0
    assert lift(0, 0.16) == 0 and lift(ms, 0.16) == 0 and abs(lift(ms / 2, 0.16) - 0.16) < 1e-9
    assert "Math.sin(Math.PI * t / ROLL_DYN.kbMs) * amp" in PIX


def test_physics_and_earlier_decisions_are_untouched():
    for text in (
        "const WADDLE_V = 1.1, HOP_V = 4.6;",
        "roll.hv = (2.2 + (speed - hopV) * 0.4) * (KP.hopPow || 1); roll.h = 0.001; roll.kind = 'hop';",
        "roll.v > 3.5) {",
        "Math.min(0.05 * (KP.stretch || 1), (roll.v - 3.5)",
        "(KP.ghost && roll.v > 0.8)",   # のこりかげは 選んだ 転がり方 だけ（c84）
        "kotoSound(Math.min(1, speed / 5) * g.snd);   // コトンは いつも 同じ",
    ):
        assert text in PIX, text
    block = PIX[PIX.index("const ROLL_DYN ="):PIX.index("const rollKotoLift")]
    assert not re.search(r"ROLL_MAX|ROLL_ACC|TURN_PER_SEC|HOP_V", block)
    # 新しい 見た目は 速さ（rp.vx・rp.vy）・位置を 書きかえない
    for line in PIX.splitlines():
        if "ROLL_DYN." in line or "kbLift" in line:
            assert not re.search(r"rp\.(vx|vy|x|y) [-+*]?= ", line), line[:120]
    assert "土ぼこりを ける" in PIX and "roll.dust.length < 24" in PIX, "土ぼこりは 数を かぎる"


def test_served_copy_has_the_change():
    assert "ROLL_DYN" in MIN and "rollKotoLift" in MIN and "rollDyn" in MIN
