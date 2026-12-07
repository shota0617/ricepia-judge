# ご当地カードの 認定証（10・30・50・100枚）と、カードの 裏の「あつめた日」
# 店主 2026-12-07「それで進めて」（認定証 → キラ の 順）。部品（gotouchi-cards.js）の 実コードを Node で 動かす
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ADDON = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')
STUB = '''
const window = { addEventListener() {}, matchMedia: () => ({ matches: false }) }, document = { readyState: 'loading', addEventListener() {}, createElement: () => ({ style: {}, classList: { add() {} }, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} }, getElementById: () => null, querySelector: () => null };
const localStorage = { getItem: () => %s, setItem() {} }, requestAnimationFrame = () => 0, fetch = () => new Promise(() => {});
'''


def run(expr, saved='null'):
    code = STUB % json.dumps(saved) + ADDON + '\nconst G = window.nishioGotouchiCards;\nconsole.log(JSON.stringify(%s));' % expr
    return json.loads(subprocess.run(['node', '-e', code], capture_output=True, text=True, check=True).stdout)


class Cert(unittest.TestCase):
    def test_steps(self):
        r = run('[0, 9, 10, 29, 30, 50, 99, 100, 2478, -3, "x"].map(n => G.certOf(n))')
        self.assertEqual([x['step'] for x in r], [0, 0, 10, 10, 30, 50, 50, 100, 100, 0, 0])
        self.assertEqual([x['next'] for x in r], [10, 10, 30, 30, 50, 100, 100, 0, 0, 10, 10])
        self.assertEqual((r[1]['left'], r[3]['left'], r[7]['left']), (1, 1, 0))

    def test_crossed_only_when_passing_a_step(self):
        r = run('[[8, 9], [9, 10], [9, 12], [10, 11], [5, 34], [29, 30], [99, 130], [100, 101]].map(a => G.certCrossed(a[0], a[1]))')
        self.assertEqual(r, [0, 10, 10, 0, 30, 30, 100, 0], 'まとめて 取って 2段 こえたら 上の 段 だけ')

    def test_view(self):
        r = run('[G.certView(10, ["a.png", "b.png", "c.png", "d.png"], ["エー", "ビー", "シー", "ディー"]), G.certView(100, [], []), G.certView(11, [], []), G.certView(0, [], [])]')
        v = r[0]
        self.assertEqual((v['title'], v['sub'], v['files'], v['ev']), ('🏅 ご当地カード 10枚 認定', 'つぎは 30枚', ['a.png', 'b.png', 'c.png'], 'gotouchi_cert'))
        self.assertTrue(v['line'].startswith('https://social-plugins.line.me/lineit/share?url=https%3A%2F%2Fgo.ricepia.jp%2Fnishio-go.html&text='))
        self.assertIn('10枚', v['text'])
        self.assertNotIn('つぎは', r[1]['sub'], 'いちばん 上の 段に つぎは 無い')
        self.assertEqual(r[2:], [None, None], '段で ない 数では 出さない')

    def test_collected_day_on_card_back(self):
        r = run('[G.dayText(20794), G.dayText(0), G.dayText("x"), G.dayText(NaN), G.cardBackFields({ name: "n", theme: G.THEMES[0].key, caption: "c" }, 20794).pop(), G.cardBackFields({ name: "n", theme: G.THEMES[0].key, caption: "c" }).length]')
        self.assertEqual(r[:4], ['2026年12月7日', '', '', ''])
        self.assertEqual(r[4], ['あつめた日', '2026年12月7日'])
        self.assertEqual(r[5], 4, '日の 記録が 無い カードには 行を 足さない')

    def test_state_survives_old_and_broken_saves(self):
        got = ['f%d' % i for i in range(12)]
        r = run('G.state()', json.dumps({'got': got}))   # 前の 形（when・cert なし）
        self.assertEqual((r['cert'], r['when'], len(r['got'])), (10, {}, 12), '前から 集めて いた 人に、開いた とたん 札を 出さない')
        r = run('G.state()', json.dumps({'got': got, 'when': {'f0': 20794, 'f1': 'x', 'f2': None}, 'cert': 999}))
        self.assertEqual((r['cert'], r['when']), (10, {'f0': 20794}))
        r = run('G.state()', '{こわれた')
        self.assertEqual((r['cert'], r['when'], r['got']), (0, {}, []))

    def test_wiring(self):
        self.assertIn('for (const [, c] of hits) { gotSet.add(c.file); when[c.file] = dayNow; }', ADDON)
        self.assertIn('if (stepUp > cert) { cert = stepUp; setTimeout(() => certShow(stepUp), DONE_DELAY + 80); }', ADDON, 'その 段は 1回 だけ')
        self.assertIn("if (doneEl && !doneEl.hidden && doneEl.dataset.ev !== 'gotouchi_cert') { certWait = step; return false; }", ADDON, 'きょうの おさんぽ おわり の 札を 消さない')
        self.assertIn('cardBackFields(c, when[c.file])', ADDON)
        i = ADDON.index('function certShow(')
        self.assertNotIn('role="dialog"', ADDON[i:ADDON.index('window.nishioGotouchiCards.certShow')], '窓に しない（お米を 止めない）')


if __name__ == '__main__':
    unittest.main()
