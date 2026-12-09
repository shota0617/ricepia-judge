# きょうの 3枚に 空から 撮った 写真を えらばない（店主 2026-12-07「航空写真は 除外」）
# 国土地理院の 航空写真は 外して いた が、市の フォトギャラリーの「航空写真」が すり抜けて いた（ブラウザの 確かめで 見つけた）
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ADDON = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')
STUB = '''
const window = { addEventListener() {}, matchMedia: () => ({ matches: false }) }, document = { readyState: 'loading', addEventListener() {}, createElement: () => ({ style: {}, classList: { add() {} }, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} }, getElementById: () => null, querySelector: () => null };
const localStorage = { getItem: () => null, setItem() {} }, requestAnimationFrame = () => 0, fetch = () => new Promise(() => {});
'''


def node_run(code):
    # gotouchi-cards.js が 大きく なり、node -e の 引数の 上限（128KB）に 当たる ことが ある ので、ファイルに 書いて 読ませる（中身と 確かめる ことは 同じ）
    import os, tempfile
    fd, tmp = tempfile.mkstemp(suffix='.js')
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as fh:
            fh.write(code)
        return subprocess.run(['node', tmp], capture_output=True, text=True, check=True)
    finally:
        os.unlink(tmp)
class NoAir(unittest.TestCase):
    def test_city_air_photos_are_not_major(self):
        code = STUB + ADDON + '''
const G = window.nishioGotouchiCards, list = JSON.parse(require('fs').readFileSync(%s, 'utf8'));
const cards = G.buildCards(list, [], []);
const air = cards.filter(c => c.air), geo = cards.filter(c => c.aerial);
const it = list.find(x => x.file === 'vMyqZUGNxkRSbd5miaSdjVBljjf2SU9vCiMHTzXk_dot.png'), c = cards.find(x => x.file === it.file);
console.log(JSON.stringify({ n: cards.length, air: air.length, geo: geo.length, airMajor: air.filter(x => x.major).length, city: { air: c.air, major: c.major, aerial: c.aerial },
  plain: G.isMajor({ name: '憩の農園', subject: '売り場', caption: '', license: 'CC BY 4.0', place: '' }), sky: G.isMajor({ name: '憩の農園', subject: '上空から見た 憩の農園', caption: '', license: 'CC BY 4.0', place: '' }) }));
''' % json.dumps(str(ROOT / 'nishio-go' / 'photodots.json'))
        r = json.loads(node_run(code).stdout)
        self.assertEqual(r['airMajor'], 0, '空から 撮った 写真は メジャーに 数えない')
        self.assertGreaterEqual(r['air'] - r['geo'], 20, '市の 航空写真 など も 見つける')
        self.assertEqual(r['city'], {'air': True, 'major': False, 'aerial': False}, '西尾市役所の 航空写真。aerial（置き場・名所の 数え方）は 変えない')
        self.assertEqual((r['plain'], r['sky']), (True, False))

    def test_today_pick_avoids_them(self):
        code = STUB + ADDON + '''
const G = window.nishioGotouchiCards, mk = (f, x, air) => ({ file: f, tile: { x, y: 0 }, dx: 0, dy: 0, air, place: f, theme: 'town' });
const cards = [mk('air1', 3, true), mk('a', 30, false), mk('b', 60, false), mk('c', 90, false), mk('air2', 5, true)];
console.log(JSON.stringify([G.todayPick(cards, [], { x: 0, y: 0 }, 3, {}), G.todayPick(cards.slice(0, 3), [], { x: 0, y: 0 }, 3, {})]));
'''
        r = json.loads(node_run(code).stdout)
        self.assertEqual(sorted(r[0]), ['a', 'b', 'c'], '近くに あっても 空からの 写真は 後ろ')
        self.assertIn('air1', r[1], 'ほかに 無ければ 入る（3枚に 足りなく しない）')


if __name__ == '__main__':
    unittest.main()
