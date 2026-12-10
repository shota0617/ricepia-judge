"""安城：開始地点が到着判定の外にあること（2026-12-10）。

前は center が安城駅（JR）から73.1mで、判定 reach 40 + ARRIVE_SLACK 34 = 74m の中だった。
ブラウザ実測でも無操作のまま安城駅が訪問済みになり、行き先が安城市役所へ切り替わった。
判定は変えず、開始地点だけを全名所から十分外へ移す。
新しい地点はブラウザで実確認済み：無操作で訪問なし・行き先は安城駅のまま・
駅への道すじ（3マス・72m）が開いている。
"""
import json
import math
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def dist(a, b):
    # anjo-go/game.js の dist と同じ式
    rad = math.pi / 180
    d_lat = (b[0] - a[0]) * rad
    d_lng = (b[1] - a[1]) * rad
    h = math.sin(d_lat / 2) ** 2 + math.cos(a[0] * rad) * math.cos(b[0] * rad) * math.sin(d_lng / 2) ** 2
    return 12742000 * math.asin(min(1, math.sqrt(h)))


def test_start_is_outside_every_arrive_radius():
    edition = (ROOT / "anjo-go" / "edition.js").read_text(encoding="utf-8")
    game = (ROOT / "anjo-go" / "game.js").read_text(encoding="utf-8")
    m = re.search(r"center: \[([\d.]+), ([\d.]+)\]", edition)
    start = (float(m.group(1)), float(m.group(2)))
    reach = int(re.search(r"const reach = (\d+)", game).group(1))
    slack = int(re.search(r"const ARRIVE_SLACK = (\d+)", game).group(1))
    assert reach + slack == 74
    spots = json.loads((ROOT / "anjo-go" / "spots.json").read_text(encoding="utf-8"))["spots"]
    ds = {s["name"]: dist(start, (s["lat"], s["lng"])) for s in spots}
    assert all(d >= 85 for d in ds.values()), {k: round(v, 1) for k, v in ds.items() if v < 85}
    assert ds["安城駅（JR）"] <= 120        # 最初のごほうびを遠くしない
    assert min(ds, key=ds.get) == "安城駅（JR）"
