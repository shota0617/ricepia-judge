#!/usr/bin/env python3
"""3DCG カード：Blender で 作った 名所の 立体の 絵（nishio-go/art/giant/<id>.png・96×96）を、西尾と 版（岡崎・安城・碧南）の カードに する。

  python3 tools/make-cg-cards.py          … 絵（<版>-go/photodots/cg-<id>_dot.png・960×960）と 台帳の 行を 作る（ある ものは 作り直す だけ・行は 足さない）
  python3 tools/make-cg-cards.py --check  … 書かずに、絵と 台帳が 表と 合って いるか だけ 見る

・カードの 名前は 版の 名所（spots.json）の 名前と 同じに する（同じで ないと 置かれない）。表に 無い 名所には 作らない。
・もとの 絵には 字・マークが 無い（tools/blender/giant*.py の きまり）。写真では ない ので、出典は 自作と 書く。
"""
import json
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
GIANT = ROOT / 'nishio-go' / 'art' / 'giant'
SKY, GROUND = (203, 232, 245), (176, 214, 150)
# 版 → [(版の 名所の 名前（カードの 名前）, 立体の 絵の id)]
CARDS = {
    'okazaki': [('岡崎城', 'okazaki-castle'), ('大樹寺', 'okazaki-daijuji'), ('伊賀八幡宮', 'okazaki-iga-hachimangu'), ('六所神社', 'okazaki-rokusho-jinja'),
                ('東岡崎駅', 'okazaki-higashi-okazaki-sta'), ('まるや八丁味噌', 'okazaki-maruya'), ('松應寺', 'okazaki-shooji')],
    'anjo': [('安城駅', 'anjo-station'), ('三河安城駅', 'anjo-mikawa-anjo-station'), ('デンパーク', 'anjo-denpark'), ('丈山苑', 'anjo-jozanen'), ('本證寺', 'anjo-honshoji'),
             ('安祥城址', 'anjo-castle'), ('堀内公園', 'anjo-horiuchi-park'), ('二子古墳', 'anjo-futago-kofun'), ('安城公園', 'anjo-park'), ('安城市歴史博物館', 'anjo-museum'),
             ('姫小川古墳', 'anjo-himeogawa-kofun'), ('南安城駅', 'anjo-minami-anjo-station'), ('安城市役所', 'anjo-cityhall')],
    'hekinan': [('碧南駅', 'hekinan-station'), ('碧南海浜水族館・碧南市青少年海の科学館', 'hekinan-aquarium'), ('碧南市臨海公園', 'hekinan-rinkai-park'), ('碧南市明石公園', 'hekinan-akashi-park'),
                ('称名寺', 'hekinan-shomyoji'), ('海徳寺', 'hekinan-kaitokuji'), ('九重味淋', 'hekinan-kokonoe-mirin'), ('碧南市藤井達吉現代美術館', 'hekinan-fujii-museum'),
                ('大浜熊野大神社', 'hekinan-kumano'), ('碧南市農業活性化センター あおいパーク', 'hekinan-aoi-park'), ('西方寺', 'hekinan-saihoji'), ('哲学たいけん村 無我苑', 'hekinan-mugaen'),
                ('応仁寺', 'hekinan-oninji'), ('碧南中央駅', 'hekinan-chuo-station'), ('碧南市役所', 'hekinan-cityhall')],
}


# 西尾：名所の 表（nishio-go/spots.json）の うち、西尾市の 地区に あって 立体の 絵が ある 名所 ぜんぶ（当店は 入れない）。
# 西尾の カードは 名前では なく 場所の 表（photodot-places.json）で 置く（名所の 緯度・経度を そのまま 書く）
NISHIO_AREAS = ('nishio', 'isshiki', 'sakushima', 'kira', 'hazu')


def nishio_cards():
    spots = json.loads((ROOT / 'nishio-go' / 'spots.json').read_text(encoding='utf-8'))['spots']
    return [(s['name'], s['id'], [s['lat'], s['lng']]) for s in spots
            if s.get('area') in NISHIO_AREAS and not s.get('shop') and (GIANT / f"{s['id']}.png").is_file()]


def nishio(check):
    """西尾の 台帳・絵・場所の 表。もどり値：合って いない ファイル名"""
    ledger, table = ROOT / 'nishio-go' / 'photodots.json', ROOT / 'nishio-go' / 'photodot-places.json'
    text = ledger.read_text(encoding='utf-8')
    rows, places = json.loads(text), json.loads(table.read_text(encoding='utf-8'))
    if json.dumps(rows, ensure_ascii=False, indent=1) + '\n' != text:
        raise SystemExit('nishio-go/photodots.json の 書き方が 変わった（字下げ 1 の 形で ない）')
    cards, bad, added = nishio_cards(), [], []
    for name, gid, at in cards:
        row, path = row_of('nishio', name, gid), ROOT / 'nishio-go' / 'photodots' / file_of(gid)
        have = next((r for r in rows if r['file'] == row['file']), None)
        if check:
            if have != row or places.get(row['file']) != at or not path.is_file() or Image.open(path).convert('RGB').tobytes() != picture(gid).convert('RGB').tobytes():
                bad.append('nishio/' + row['file'])
            continue
        picture(gid).save(path, optimize=True)
        places[row['file']] = at
        if not have:
            added.append(row)
    if not check:
        ledger.write_text(json.dumps(rows + added, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
        table.write_text(json.dumps(places, ensure_ascii=False, indent=1), encoding='utf-8')   # この 表は おわりに 改行が 無い
        print(f'nishio：{len(cards)}枚（足した 行 {len(added)}）')
    return bad, len(cards)


def file_of(gid):
    return f'cg-{gid}_dot.png'


def picture(gid):
    """空と 地面の 上に、立体の 絵を 8倍（ぼかさない）で 置いた 960×960 の 絵"""
    art = Image.open(GIANT / f'{gid}.png').convert('RGBA')
    if art.size != (96, 96):
        raise SystemExit(f'{gid}.png の 大きさが 96×96 で ない：{art.size}')
    small = Image.new('RGBA', (120, 120), SKY + (255,))
    small.paste(Image.new('RGBA', (120, 50), GROUND + (255,)), (0, 70))
    small.alpha_composite(art, (12, 14))
    return small.convert('RGB').quantize(32, dither=Image.Dither.NONE).resize((960, 960), Image.NEAREST)


def row_of(city, name, gid):
    short = name.split('・')[0]
    return {'file': file_of(gid), 'name': name, 'subject': '3DCG で 作った 立体の 絵', 'category': '3DCG',
            'caption': f'{short}を 3DCG（Blender）で 形から 作り、ドット絵に した もの。らいすぴあの 自作。',
            'license': '自作', 'artist': 'らいすぴあ', 'source': f'https://go.ricepia.jp/nishio-go/art/giant/{gid}.png'}


def spot_names(city):
    names = {s['name'] for s in json.loads((ROOT / f'{city}-go' / 'spots.json').read_text(encoding='utf-8'))['spots']}
    return names | {n.split('（')[0] for n in names}


def main(argv):
    check, bad = '--check' in argv, []
    for city, cards in CARDS.items():
        ledger = ROOT / f'{city}-go' / 'photodots.json'
        text = ledger.read_text(encoding='utf-8')
        rows, names, added = json.loads(text), spot_names(city), []
        for name, gid in cards:
            if name not in names:
                raise SystemExit(f'{city}：名所の 表に 無い 名前：{name}')
            row, path = row_of(city, name, gid), ROOT / f'{city}-go' / 'photodots' / file_of(gid)
            have = next((r for r in rows if r['file'] == row['file']), None)
            if check:
                if have != row or not path.is_file() or Image.open(path).convert('RGB').tobytes() != picture(gid).convert('RGB').tobytes():
                    bad.append(f'{city}/{row["file"]}')
                continue
            picture(gid).save(path, optimize=True)
            if not have:
                added.append(row)
        if added:
            body = text.rstrip()
            if not body.endswith(']'):
                raise SystemExit(f'{ledger} の おわりが ] で ない')
            ledger.write_text(body[:-1].rstrip() + ''.join(',\n  ' + json.dumps(r, ensure_ascii=False) for r in added) + '\n]\n', encoding='utf-8')
            json.loads(ledger.read_text(encoding='utf-8'))
        if not check:
            print(f'{city}：{len(cards)}枚（足した 行 {len(added)}）')
    more, n_nishio = nishio(check)
    bad += more
    if bad:
        raise SystemExit('表と 合って いない：' + '、'.join(bad))
    if check:
        print('3DCG カードは 表と 合って います（' + '・'.join(f'{c} {len(v)}' for c, v in CARDS.items()) + f'・nishio {n_nishio}）')


if __name__ == '__main__':
    main(sys.argv[1:])
