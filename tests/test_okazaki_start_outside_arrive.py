"""岡崎：開始地点が到着判定の外にあること（2026-12-10）。

前は center が岡崎城から57.3mで、判定 reach 40 + ARRIVE_SLACK 34 = 74m の中だった。
ブラウザ実測でも無操作のまま岡崎城が訪問済みになり、行き先が龍城神社へ切り替わった。
判定は変えず、開始地点だけを全名所から十分外へ移す。
新しい地点はブラウザで実確認済み：道のマス（tile 8）・blocked でない・
岡崎城への道すじ8マスが全部開いている・無操作5秒で訪問なし・終点で到着する。
"""
import json
import math
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def dist(a, b):
    # okazaki-go/game.js の dist と同じ式
    rad = math.pi / 180
    d_lat = (b[0] - a[0]) * rad
    d_lng = (b[1] - a[1]) * rad
    h = math.sin(d_lat / 2) ** 2 + math.cos(a[0] * rad) * math.cos(b[0] * rad) * math.sin(d_lng / 2) ** 2
    return 12742000 * math.asin(min(1, math.sqrt(h)))


def test_start_is_outside_every_arrive_radius():
    edition = (ROOT / "okazaki-go" / "edition.js").read_text(encoding="utf-8")
    game = (ROOT / "okazaki-go" / "game.js").read_text(encoding="utf-8")
    m = re.search(r"center: \[([\d.]+), ([\d.]+)\]", edition)
    start = (float(m.group(1)), float(m.group(2)))
    reach = int(re.search(r"const reach = (\d+)", game).group(1))
    slack = int(re.search(r"const ARRIVE_SLACK = (\d+)", game).group(1))
    assert reach + slack == 74
    spots = json.loads((ROOT / "okazaki-go" / "spots.json").read_text(encoding="utf-8"))["spots"]
    ds = {s["name"]: dist(start, (s["lat"], s["lng"])) for s in spots}
    assert all(d >= 85 for d in ds.values()), {k: round(v, 1) for k, v in ds.items() if v < 85}
    assert ds["岡崎城"] <= 120        # 最初のごほうびを遠くしない
    assert min(ds, key=ds.get) == "岡崎城"
