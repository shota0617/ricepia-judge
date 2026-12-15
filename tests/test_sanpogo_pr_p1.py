"""さんぽGO 7市町の 観光PR（P1）。

第3章の 最上級表現、足した 名所、セットと おまつりが さす 名所、
見出しと 非公式の フッター。直す 前の ファイルでは、足した id が 無くて 落ちる。
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CITIES = ("nishio", "okazaki", "anjo", "hekinan", "gamagori", "takahama", "kota")
FORBIDDEN = ("日本一", "最大", "最古", "最安", "No.1", "随一", "屈指", "唯一", "有数")
# 開始地点の 到着圏（74m）に 入る、または 既存名所と 同じ 点なので 入れない
LEFT_OUT = ("anjo-nankichi-ushi", "takahama-kannonji")
ADDED = {
    "okazaki": ["okazaki-nomi-shinmeigu", "okazaki-iwazu-tenmangu", "okazaki-okudono-jinya", "okazaki-honda-tei", "okazaki-hozoji", "okazaki-kuragari", "okazaki-natsuyama-osugi"],
    "anjo": ["anjo-nankichi-train", "anjo-nankichi-aloha"],
    "hekinan": ["hekinan-shichifuku", "hekinan-ebisen-kazoku", "hekinan-ishikawa-chuzo", "hekinan-asama", "hekinan-aburagafuchi-shobu", "hekinan-kotoen", "hekinan-rail-park"],
    "gamagori": ["gamagori-seida-okusu", "gamagori-palm-beach", "gamagori-katahara-ajisai", "gamagori-orange-park", "gamagori-fantasy-kan", "gamagori-laguna"],
    "kota": ["kota-jodoji", "kota-shokokaikan", "kota-hikoza-park", "kota-fudogataki"],
}
DISCLAIMER = {
    "nishio": "このゲームは、西尾のお米屋さん らいすぴあが つくりました。西尾市・西尾市観光協会の 公式では ありません。",
    "okazaki": "このゲームは らいすぴあが つくった 非公式の ゲームです。岡崎市・岡崎市観光協会とは 関係が ありません。",
    "anjo": "このゲームは らいすぴあが つくった 非公式の ゲームです。安城市・安城市観光協会とは 関係が ありません。",
    "hekinan": "このゲームは らいすぴあが つくった 非公式の ゲームです。碧南市・碧南市観光協会とは 関係が ありません。",
    "gamagori": "このゲームは らいすぴあが つくった 非公式の ゲームです。蒲郡市・蒲郡市観光協会とは 関係が ありません。",
    "takahama": "このゲームは らいすぴあが つくった 非公式の ゲームです。高浜市・高浜市観光協会とは 関係が ありません。",
    "kota": "このゲームは らいすぴあが つくった 非公式の ゲームです。幸田町・幸田町観光協会とは 関係が ありません。",
}
HOWTO = "この ゲームは 非公式です。ほんものの おでかけの 前に、観光協会の サイトで 最新の 情報を 確かめてね。"


def spots(city):
    return json.loads((ROOT / f"{city}-go" / "spots.json").read_text(encoding="utf-8"))["spots"]


def test_spot_json_ids_are_unique_and_new_ones_are_appended():
    for city in CITIES:
        rows = spots(city)
        ids = [s["id"] for s in rows]
        assert len(ids) == len(set(ids)), city
        for sid in ADDED.get(city, []):
            assert sid in ids, sid
            assert ids.index(sid) >= len(ids) - len(ADDED[city]) - 2
        for sid in LEFT_OUT:
            assert sid not in ids
        added = set(ADDED.get(city, []))
        for s in rows:
            if s["id"] in added:
                assert s.get("desc", "").strip()
                assert s["src"].startswith("https://"), s["id"]
            desc = s.get("desc") or ""
            for word in FORBIDDEN:
                assert word not in desc, (s["id"], word)


def test_rewritten_facts_keep_their_sources():
    nishio = {s["id"]: s for s in spots("nishio")}
    assert "金平町一ノ沢1-28" in nishio["gamagori-katahara-ajisai"]["desc"]
    assert nishio["gamagori-katahara-ajisai"]["src"] == "https://www.gamagori.jp/spot/21251"
    assert nishio["gamagori-katahara-ajisai"]["lat"] == 34.81643
    assert "二本木町3丁目" in nishio["hekinan-kotoen"]["desc"]
    assert nishio["hekinan-kotoen"]["src"] == "https://www.hekinan-kanko.jp/highlight/detail/7/"
    assert "公式ではない" in (ROOT / "nishio-go.html").read_text(encoding="utf-8")


def test_sets_and_matsuri_point_at_real_spots():
    for city in ("okazaki", "anjo", "hekinan"):
        ids = {s["id"] for s in spots(city)}
        for s in json.loads((ROOT / f"{city}-go" / "sets.json").read_text(encoding="utf-8"))["sets"]:
            assert 3 <= len(s["spots"]) <= 6, s["id"]
            assert set(s["spots"]) <= ids, (city, s["id"])
    for city in CITIES:
        if city == "nishio":
            continue
        text = (ROOT / f"{city}-go" / "matsuri.js").read_text(encoding="utf-8")
        ids = {s["id"] for s in spots(city)}
        for sid in re.findall(r"spot:\s*'([^']+)'", text):
            assert sid in ids, (city, sid)
        for when in re.findall(r"when:\s*'([^']*)'", text):
            assert not re.search(r"20\d\d", when), (city, when)


def test_pages_say_unofficial_and_keep_the_howto_line():
    for city, line in DISCLAIMER.items():
        html = (ROOT / f"{city}-go.html").read_text(encoding="utf-8")
        assert line in html, city
        assert HOWTO in html, city
        assert "非公式" in html
        for word in FORBIDDEN:
            # 見出し・説明・フッターに 最上級を 入れない（本文の ほかの ゲーム資料は この テストの 外）
            head = html.split("<body", 1)[0]
            assert word not in head, (city, word)
