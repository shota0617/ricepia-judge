"""岡崎：はじめの 数分で 出会う 名所と カードを ふやす（運営者 2026-12-09「岡崎、安城、碧南もカードを充実させる」「特にプレイ初期のカード」）。

前：名所は 9つ だけ。登録ずみの カード 27枚（龍城神社 5・まるや八丁味噌 7・龍海院 15）は、名所が 無くて 地図に 置かれて いなかった。
座標は 岡崎市観光協会「岡崎おでかけナビ」の 観光スポットの 地図（https://okazaki-kanko.jp/point/<番号>）。
"""
import json, math, pathlib, subprocess, textwrap

ROOT = pathlib.Path(__file__).resolve().parents[1]
SPOTS = json.loads((ROOT / 'okazaki-go' / 'spots.json').read_text(encoding='utf-8'))['spots']
START = (34.955194, 137.158388)   # okazaki-go/edition.js の center
NEW = ['龍城神社', '三河武士のやかた家康館', '菅生神社', 'まるや八丁味噌', '龍海院', '桜城橋', '籠田公園', '徳川家康公像', '松應寺']


def metres(a, b):
    return 6371000 * math.hypot(math.radians(b[1] - a[1]) * math.cos(math.radians(a[0])), math.radians(b[0] - a[0]))


def test_new_spots_have_official_sources_and_are_near_the_start():
    by = {s['name']: s for s in SPOTS}
    assert len(SPOTS) == 20 and len({s['id'] for s in SPOTS}) == 20   # 2026-12-13：おかざき世界子ども美術博物館・岡崎市美術博物館を 足した（18 → 20。出典は okazaki-kanko.jp/point/426・171）
    for name in NEW:
        s = by[name]
        assert s['src'].startswith('https://okazaki-kanko.jp/point/'), name      # 出典：観光協会の ページ
        assert metres(START, (s['lat'], s['lng'])) < 1100, name                 # 歩きはじめの 1km ほど
    assert sum(1 for s in SPOTS if metres(START, (s['lat'], s['lng'])) < 500) >= 5   # 前は 2（岡崎城・岡崎公園）
    assert SPOTS[0]['id'] == 'okazaki-castle'                                    # はじめの 行き先は 岡崎城の まま


def test_registered_cards_are_now_placed():
    code = textwrap.dedent(r'''
      const fs = require('fs'), vm = require('vm'); const win = {};
      const ctx = vm.createContext({ window: win, document: { getElementById: () => null, createElement: () => ({}) }, console, Date, Math, Map, Set, JSON, fetch: undefined, Image: function () {} });
      vm.runInContext(fs.readFileSync('nishio-go/edition-photodots.js', 'utf8'), ctx);
      const list = JSON.parse(fs.readFileSync('okazaki-go/photodots.json', 'utf8')), spots = JSON.parse(fs.readFileSync('okazaki-go/spots.json', 'utf8')).spots;
      const citySuffix = vm.runInContext('/(?:（岡崎市）|\\(岡崎市\\))$/', ctx);
      const pins = win.nsgEditionPhotoDots.matchPhotos(list, spots, () => true, 0, { citySuffix, places: {}, all: true });
      const n = {}; for (const p of pins) n[p.name] = (n[p.name] || 0) + 1;
      console.log(JSON.stringify({ total: pins.length, n }));
    ''')
    r = subprocess.run(['node', '-e', code], cwd=ROOT, capture_output=True, text=True, timeout=60)
    assert r.returncode == 0, r.stderr[-500:]
    out = json.loads(r.stdout)
    assert out['n'].get('龍城神社') == 5 and out['n'].get('まるや八丁味噌') == 7 and out['n'].get('龍海院（岡崎市）') == 15
    assert out['n'].get('籠田公園') == 1 and out['n'].get('松應寺') == 1 and out['n'].get('菅生神社') == 1   # 2026-12-09 に 足した 3枚
    assert out['total'] == 203          # 前は 173（299枚の うち）→ 名所を 足して 200 → 写真カード 3枚で 203（3DCG カード 7枚は 2026-12-09 に 外した：店主「これだと何だかわからないので、リッチカードに変更。」）
    assert out['n']['岡崎城'] == 98     # もとの 配置は へらさない・動かさない
