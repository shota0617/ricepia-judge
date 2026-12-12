# ご当地カードの 認定証（名所 5・10・30・50か所）と、カードの 裏の「あつめた日」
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
def run(expr, saved='null'):
    code = STUB % json.dumps(saved) + ADDON + '\nconst G = window.nishioGotouchiCards;\nconsole.log(JSON.stringify(%s));' % expr
    return json.loads(node_run(code).stdout)


class Cert(unittest.TestCase):
    def test_steps(self):
        r = run('[0, 4, 5, 9, 10, 30, 49, 50, 2478, -3, "x"].map(n => G.certOf(n))')
        self.assertEqual([x['step'] for x in r], [0, 0, 5, 5, 10, 30, 30, 50, 50, 0, 0])
        self.assertEqual([x['next'] for x in r], [5, 5, 10, 10, 30, 50, 50, 0, 0, 5, 5])
        self.assertEqual((r[1]['left'], r[3]['left'], r[7]['left']), (1, 1, 0))

    def test_crossed_only_when_passing_a_step(self):
        r = run('[[3, 4], [4, 5], [4, 7], [5, 6], [3, 12], [29, 30], [49, 80], [50, 51]].map(a => G.certCrossed(a[0], a[1]))')
        self.assertEqual(r, [0, 5, 5, 0, 10, 30, 50, 0], 'まとめて 取って 2段 こえたら 上の 段 だけ')

    def test_view(self):
        r = run('[G.certView(10, ["a.png", "b.png", "c.png", "d.png"], ["エー", "ビー", "シー", "ディー"]), G.certView(50, [], []), G.certView(11, [], []), G.certView(0, [], [])]')
        v = r[0]
        self.assertEqual((v['title'], v['sub'], v['files'], v['ev']), ('🏅 名所 10か所 認定', 'つぎは 30か所', ['a.png', 'b.png', 'c.png'], 'gotouchi_cert'))
        self.assertTrue(v['line'].startswith('https://social-plugins.line.me/lineit/share?url=https%3A%2F%2Fgo.ricepia.jp%2Fnishio-go.html&text='))
        self.assertIn('10か所', v['text'])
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
        self.assertEqual((r['cert'], r['when'], len(r['got'])), (0, {}, 12))
        r = run('G.state()', json.dumps({'got': got, 'when': {'f0': 20794, 'f1': 'x', 'f2': None}, 'cert': 999}))
        self.assertEqual((r['cert'], r['when']), (0, {'f0': 20794}), '段で ない 数は 0 に')
        r = run('G.state()', json.dumps({'got': got, 'cert': 10}))
        self.assertEqual(r['cert'], 10)
        r = run('G.state()', '{こわれた')
        self.assertEqual((r['cert'], r['when'], r['got']), (0, {}, []))

    def test_wiring(self):
        self.assertIn('for (const [, c] of hits) { gotSet.add(c.file); when[c.file] = dayNow; }', ADDON)
        self.assertIn('if (!certReady) { certReady = true; cert = Math.max(cert, certOf(placeGotNow()).step); }', ADDON, '前から 集めて いた 人に、開いた とたん 札を 出さない')
        self.assertIn('const stepUp = certCrossed(n0, placeGotNow());', ADDON, '枚数では なく 名所の 数で 数える')
        self.assertIn('if (stepUp > cert) { cert = stepUp; setTimeout(() => certShow(stepUp), DONE_DELAY + 80); }', ADDON, 'その 段は 1回 だけ')
        self.assertIn("if (doneEl && !doneEl.hidden && doneEl.dataset.ev !== 'gotouchi_cert') { certWait = step; return false; }", ADDON, 'きょうの おさんぽ おわり の 札を 消さない')
        self.assertIn('cardBackFields(c, when[c.file])', ADDON)
        i = ADDON.index('function certShow(')
        self.assertNotIn('role="dialog"', ADDON[i:ADDON.index('window.nishioGotouchiCards.certShow')], '窓に しない（お米を 止めない）')


if __name__ == '__main__':
    unittest.main()


def test_local_edition_goals():
    assert run('[3,5,10,15,16,17,30,35,50,75].map(G.certStepsFor)') == [
        [3], [5], [5,10], [5,10,15], [5,10,16], [5,10,17],
        [5,10,30], [5,10,30,35], [5,10,30,50], [5,10,30,50]]


def test_walk_reward_requires_motion_and_elapsed_time():
    assert run("""(() => {
      const w = { x:0, y:0, at:0, distance:0, ms:0 };
      const move = (x, at) => G.walkStep(w, {x,y:0}, at);
      const idle = move(0, 35000), warp = move(150, 35100);
      for (let i=1;i<=200;i++) move(150+i,35100+i*100);
      const early = move(350,55300), paused = move(350,90000);
      for (let i=1;i<=60;i++) move(350+i,90000+i*100);
      return [idle,warp,early,paused,move(411,96100),move(411,96200)];
    })()""") == [False,False,False,False,True,False]


def test_walk_reward_never_claims_a_new_place_or_today_goal():
    assert run("""(() => {
      const cards = ['a','b','c','d','e'].map(file =>
        ({file, tile:{x:3,y:2}, meisho:true, place:file==='b'?'別の駅':'安城駅', air:file==='d'}));
      const pick = owned => G.walkPick(cards, new Set(owned), ['c']);
      return [pick([]), pick(['a']), pick(['a','e'])];
    })()""") == ['', 'e', '']


def test_walk_time_counts_tile_changes_between_stationary_frames():
    assert run("""(() => {
      const w = {x:0,y:0,at:0,distance:0,ms:0};
      for (let t=20;t<26000;t+=20) G.walkStep(w,{x:Math.floor(t/200),y:0},t);
      return G.walkStep(w,{x:130,y:0},26000);
    })()""")
