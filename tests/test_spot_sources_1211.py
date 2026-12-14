"""3市の 名所の 出典：1つの ページを 別の 名所に 使い回さない・まとめサイトを 使わない。

2026-12-11 の 実プレイ検証（#029・#077・#088・#096）より。差しかえ先は ページを 開いて、
説明の 事実が 書いて ある ことを 確かめた もの だけ（県・市の 観光協会の 公式ページ）。
開けなかった 駅の ページ（名鉄・JR・市の サイト）は そのまま のこして ある。
"""
import collections
import json
from pathlib import Path
from urllib.parse import urlparse

import pytest

ROOT = Path(__file__).resolve().parents[1]


def _spots(c):
    return json.loads((ROOT / f"{c}-go/spots.json").read_text(encoding="utf-8"))["spots"]


@pytest.mark.parametrize("c", ["anjo", "hekinan", "okazaki"])
def test_no_source_page_is_shared_by_two_spots(c):
    by = collections.defaultdict(list)
    for s in _spots(c):
        by[s["src"]].append(s["name"])
    assert {u: n for u, n in by.items() if len(n) > 1} == {}


@pytest.mark.parametrize("c", ["anjo", "hekinan", "okazaki"])
def test_no_roundup_or_weather_site_as_source(c):
    for s in _spots(c):
        host = urlparse(s["src"]).hostname
        assert s["src"].startswith("https://")
        assert host not in {"rurubu.jp", "newt.net", "weathernews.jp"}, s["name"]


FIXED = {
    "anjo": {"蓮泉寺": "kanko.anjo-tanabata.jp", "円光寺": "kanko.anjo-tanabata.jp", "菩提寺": "kanko.anjo-tanabata.jp"},
    "hekinan": {"碧南駅": "www.hekinan-kanko.jp", "九重味淋": "www.hekinan-kanko.jp", "碧南市臨海公園": "www.hekinan-kanko.jp",
                "称名寺": "www.hekinan-kanko.jp", "大浜熊野大神社": "www.hekinan-kanko.jp"},
    "okazaki": {"岡崎城": "okazaki-kanko.jp", "八丁味噌の蔵（カクキュー）": "aichinow.pref.aichi.jp"},
}
# 出典の ページに 書いて いなかった ので 説明から 外した ことば
DROPPED = {"円光寺": ["太鼓楼", "自害"], "菩提寺": ["歴代の墓所"], "大浜熊野大神社": ["下の宮", "初もうで"],
           "八丁味噌の蔵（カクキュー）": ["初期", "天然醸造"], "碧南市臨海公園": ["いこいの場"], "碧南駅": ["約5分"]}


@pytest.mark.parametrize("c", list(FIXED))
def test_fixed_spots_point_to_official_tourism_pages(c):
    spots = {s["name"]: s for s in _spots(c)}
    for name, host in FIXED[c].items():
        s = spots[name]
        assert urlparse(s["src"]).hostname == host, name
        assert 10 <= len(s["desc"]) <= 90
        for word in DROPPED.get(name, []):
            assert word not in s["desc"], (name, word)
