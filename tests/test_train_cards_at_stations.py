# 店主 2026-12-07「名鉄電車などは 馴染みが ある ので、そういう 写真を 増やしたい」→「電車も」：
# 撮った 場所が「沿線」と しか 分からない 名鉄電車の カードを、走って いる 路線（西尾線・蒲郡線）の 西尾市内の 駅に 置く。
# 電車 だけ の 例外（ほかの 写真は これまでどおり、確かめた 場所に だけ 置く）。
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
J = lambda p: json.loads((ROOT / p).read_text(encoding="utf-8"))
TRAINS = J("tests/nishio_train_cards.json")
PINS = J("tests/nishio_photodot_pins.json")
PLACES = J("nishio-go/photodot-places.json")
CARDS = {it["file"]: it for it in J("nishio-go/photodots.json")}
STATIONS = {(34.863889, 137.057778), (34.870564, 137.06253), (34.880164, 137.06243), (34.844321, 137.048563),
            (34.892935, 137.061038), (34.830189, 137.072133), (34.79438, 137.071011)}   # 西尾・西尾口・桜町前・福地・米津・上横須賀・吉良吉田


def test_train_cards_are_placed_at_stations_of_their_line():
    assert len(TRAINS) == 21
    for f, at in TRAINS.items():
        assert f in CARDS, f
        assert tuple(at) in STATIONS, f"{f}：西尾市内の 駅に 置く"
        assert PLACES.get(f) == at and PINS.get(f) == at, f"{f}：置けて いない"
        c = CARDS[f]
        assert "名鉄" in c["name"] + c["subject"], f"{f}：名鉄の 電車 だけ"
        assert c.get("license") and c.get("source"), f"{f}：出典と ライセンス"


def test_station_coordinates_already_had_cards_before():
    # 駅の 場所は、前から 置いて ある 駅の カードと 同じ 所（新しい 場所を 作らない）
    others = {tuple(v) for f, v in PINS.items() if f not in TRAINS}
    assert STATIONS <= others


def test_trains_of_other_lines_and_signs_stay_unplaced():
    for f in ("MT-Narumi_Station-Temporary_Platform_dot.png", "JGR_Moha52_firstmodel_dot.png", "Meitetsu_Ltd.Exp._R1200_Series-O_3_dot.png",
              "Anjo-sports-park-002_dot.png", "NP-GN_dot.png"):
        assert f in CARDS and f not in PINS and f not in PLACES and f not in TRAINS, f"{f}：西尾線・蒲郡線と 分からない ものは 置かない"


def test_mikawa_asahi_nakabata_stays_on_its_own_section():
    # #1552 で区間が分かる写真として配置。西尾線・蒲郡線の駅への割り当て対象外。
    f = "Meitetsu32_HekinanLocal_MikawaAsahi-Nakabata_20020616_dot.png"
    assert f not in TRAINS
    assert PINS[f] == PLACES[f] == [34.86984, 137.00408]
    assert tuple(PLACES[f]) not in STATIONS
    assert "名鉄三河線" in CARDS[f]["name"] and "三河旭〜中畑" in CARDS[f]["name"]
    assert CARDS[f]["source"].endswith("MikawaAsahi-Nakabata_20020616.jpg")
