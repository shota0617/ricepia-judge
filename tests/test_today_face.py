# 名前と 絵が 合わない カードを きょうの 3枚に えらばない（店主 2026-12-07）。点検の 記録：docs/gotouchi-face.md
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
class Face(unittest.TestCase):
    def test_skipped_cards_exist_and_are_never_major(self):
        code = STUB + ADDON + '''
const G = window.nishioGotouchiCards, list = JSON.parse(require('fs').readFileSync(%s, 'utf8'));
const cards = G.buildCards(list, [], []), skip = [...G.TODAY_SKIP], files = new Set(list.map(x => x.file));
console.log(JSON.stringify({ n: cards.length, skip: skip.length, unknown: skip.filter(f => !files.has(f)), major: cards.filter(c => G.TODAY_SKIP.has(c.file) && c.major).length,
  air: cards.filter(c => G.TODAY_SKIP.has(c.file) && !c.air).length, kira: cards.filter(c => G.TODAY_SKIP.has(c.file) && G.kiraClass(c)).length, left: cards.filter(c => c.major).length }));
''' % json.dumps(str(ROOT / 'nishio-go' / 'photodots.json'))
        r = json.loads(node_run(code).stdout)
        ledger = json.loads((ROOT / 'nishio-go' / 'photodots.json').read_text())
        self.assertEqual(len(ledger), 3234, '3238枚から、店の人が 決めて 外した 4枚（2026-12-30）を 引いた 数')
        self.assertEqual(r['n'], len(ledger), '台帳の全件を1枚ずつカード化する')
        self.assertEqual(r['skip'], 93, '91枚 ＋ ヴェルサウォーク西尾の 2枚（字が ちがう 絵・料理）')
        self.assertEqual(r['unknown'], [], '一覧の 名前は ぜんぶ 登録に ある')
        self.assertEqual((r['major'], r['air'], r['kira']), (0, 0, 0), 'えらばない・後ろへ 回す・キラに しない')
        self.assertGreater(r['left'], 50, 'メジャーな カードは 十分 のこる（置き場 なしで 数えた 数。置き場つき では 296枚）')

    def test_examples(self):
        for f in ['Mikawakougei-glass-art-museum_dot.png', 'AIYA-Museum-WakuWaku-Nishio-001_dot.png', 'Aichi_nishio_it_dot.png', 'MT-Shin-anjo-station-name-board-Ver2_dot.png', 'okazaki_stock_p12_obj194_dot.png']:
            self.assertIn("'%s'," % f, ADDON)


if __name__ == '__main__':
    unittest.main()
