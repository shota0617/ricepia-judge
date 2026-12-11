# カードは 1回に 3枚 まで（店主 2026-12-07「その順で進めて」①）：駅に さわる だけで 28枚 まとめて 取れた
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
def run(expr):
    code = STUB + ADDON + '\nconst G = window.nishioGotouchiCards, h = (d, f, major) => [d, { file: f, major: !!major }], names = a => a.map(x => x[1].file);\nconsole.log(JSON.stringify(%s));' % expr
    return json.loads(node_run(code).stdout)


class CollectThree(unittest.TestCase):
    def test_pick(self):
        r = run('''[G.COLLECT_MAX, G.COLLECT_LEAVE,
  names(G.collectPick([h(0.5, 'a'), h(0.1, 'b'), h(0.9, 'c'), h(0.3, 'd'), h(0.2, 'e')], 3)),
  names(G.collectPick([h(0.1, 'a'), h(0.2, 'b'), h(0.3, 'c'), h(0.9, 'm', true)], 3)),
  names(G.collectPick([h(0.1, 'a'), h(0.2, 'b'), h(0.3, 'c'), h(0.9, 't')], 3, f => f === 't')),
  names(G.collectPick([h(0.1, 't1'), h(0.2, 't2'), h(0.3, 't3'), h(0.4, 't4'), h(0.05, 'a')], 3, f => f[0] === 't')),
  names(G.collectPick([h(0.2, 'a'), h(0.1, 'b')], 3)), names(G.collectPick([], 3)), names(G.collectPick(null, 3))]''')
        self.assertEqual(r[:2], [3, 4])
        self.assertEqual(r[2], ['b', 'e', 'd'], '近い 順に 3枚')
        self.assertEqual(r[3], ['a', 'b', 'm'], 'メジャーな 場所の カードを 先に')
        self.assertEqual(r[4], ['a', 'b', 't'], 'きょうの カードは 遠くても 入る')
        self.assertEqual(r[5], ['t1', 't2', 't3', 't4'], 'きょうの カード・行き先の カードは ぜんぶ（3枚を こえても）')
        self.assertEqual(r[6:], [['b', 'a'], [], []])

    def test_wiring(self):
        i = ADDON.index('    function collect(P, take, gift) {')
        body = ADDON[i:ADDON.index('saveState();', i)]
        self.assertIn('hits = collectPick(all, COLLECT_MAX, first);', body)
        self.assertIn('if (held && Math.hypot(roll.x - held.x, roll.y - held.y) > COLLECT_LEAVE) held = null;', body, 'はなれたら また 取れる')
        self.assertIn('if (held && held.files.has(c.file) && !first(c.file)) continue;', body, 'その場に いる だけで つぎつぎ 取れない。きょうの カードは 別')
        self.assertIn("const first = f => f === take || !!(today && today.files.includes(f));", body)


if __name__ == '__main__':
    unittest.main()
