"""安城・碧南の 序盤の 名所（カードが 0枚 だった 所）に 足した 写真カードが、台帳・絵・名所の 名前と 合って いる こと。"""
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
NEW = {
    'anjo': {'不乗森神社': 2, '新安城駅': 2},
    'hekinan': {'旧大浜警察署': 2, '碧南市役所': 2, '清浄院': 2, '林泉寺': 1, '妙福寺': 1},
}


def test_new_cards_match_a_spot_and_have_a_dot_picture_and_a_source():
    for city, want in NEW.items():
        rows = json.loads((ROOT / f'{city}-go' / 'photodots.json').read_text(encoding='utf-8'))
        spots = {s['name'] for s in json.loads((ROOT / f'{city}-go' / 'spots.json').read_text(encoding='utf-8'))['spots']}
        spots |= {n.split('（')[0] for n in spots}
        for name, count in want.items():
            mine = [r for r in rows if r['name'] == name]
            assert len(mine) == count, (city, name, len(mine))
            assert name in spots, (city, name)        # 名前が 名所と 同じ で ない と 置かれない
            for r in mine:
                assert r['source'].startswith('https://commons.wikimedia.org/wiki/File:') and r['license'] and r['artist']
                with Image.open(ROOT / f'{city}-go' / 'photodots' / r['file']) as im:
                    assert im.size == (960, 960) and len(im.convert('RGB').getcolors(100000)) <= 24


def test_no_cg_cards_and_rich_cards_instead():
    """店主 2026-12-09「これだと何だかわからないので、リッチカードに変更。」：3DCG カードは 出さない。序盤の 名所 9か所は 写真の リッチカード"""
    js = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')
    for city in ('okazaki', 'anjo', 'hekinan'):
        rows = json.loads((ROOT / f'{city}-go' / 'photodots.json').read_text(encoding='utf-8'))
        assert not [r['file'] for r in rows if r['category'] == '3DCG' or r['file'].startswith('cg-')]
        assert not list((ROOT / f'{city}-go' / 'photodots').glob('cg-*'))
    rich = {'okazaki': ['Okazaki_Kagoda_Park_2020_10_ac_2_dot', 'Okazaki_Shououji_1_dot'],
            'anjo': ['Norazunomori_jinja_2nd_torii_ac_dot', 'SHIN_ANJO_STATION_south_entrance_dot'],
            'hekinan': ['Former_Ohama_Police_Station_2020_ac_1_dot', 'Hekinan_City_Hall_2023_12_ac_1_dot', 'Ohama_Shojo_in_ac_1_dot', 'Shiki_Bishamonten_ac_1_dot', 'Rinsen_ji_Hekinan_006_dot']}
    for city, names in rich.items():
        for n in names:
            assert f"'{n}.png': 1" in js, n
            with Image.open(ROOT / f'{city}-go' / 'premium' / (n + '.jpg')) as im:
                assert im.size == (880, 880)
