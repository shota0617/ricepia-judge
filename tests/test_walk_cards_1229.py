"""歩いて いる 間は、カードより 地図と お米を 先に 見せる（店主 2026-12-29）。

「大きいカードが何枚も出て地図がかくれ、自分がどこにいるか分かりにくい」を もどさない ための 見張り。
"""
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RUN = r"""
global.window = { localStorage: { getItem() { return null; }, setItem() {} }, addEventListener() {} };
global.document = { addEventListener() {}, readyState: 'loading', querySelector() { return null; }, getElementById() { return null; } };
try { require(process.argv[1]); } catch (e) {}
const G = window.nishioGotouchiCards;
const it = [[60, 300], [330, 320], [120, 560], [300, 600]].map(([cx, cy], i) => ({ file: 'f' + i, d2: 9 + i, cx, cy, c: { name: 'なまえ' + i } }));
const area = l => l.reduce((a, p) => a + p.w * p.h, 0);
const plan = (w, h, o) => G.richMarkPlan(it, { w, h, riceX: w / 2, riceY: h * .45, gum: true, ...o });
const hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
const flag = [170, 480, 240, 560];
const stop = plan(390, 740, {}), walk = plan(390, 740, { walk: 1, flag });
const small = G.richMarkPlan([{ file: 's', d2: 9, cx: 150, cy: 200, c: { name: 'え' } }], { w: 320, h: 458, riceX: 168, riceY: 206, gum: true, walk: 1 });
const prev = new Map(walk.map(p => [p.file, p.slide]));
const swap = it.map((q, i) => ({ ...q, d2: i === 0 ? 10.5 : q.d2 }));   // 1番と 2番の 近さが 入れかわる
const after = G.richMarkPlan(swap, { w: 390, h: 740, riceX: 195, riceY: 333, gum: true, walk: 1, flag, prev });
console.log(JSON.stringify({ stopN: stop.length, walkN: walk.length, stopA: area(stop), walkA: area(walk),
  rice: walk.some(p => hit(p.box, [195 - 40, 333 - 100, 195 + 40, 333 + 20])), flag: walk.some(p => hit(p.box, flag)), small: small.length,
  before: walk.map(p => [p.file, Math.round(p.x0)]), after: after.map(p => [p.file, Math.round(p.x0)]) }));
process.exit(0);
"""


class WalkCards(unittest.TestCase):
    def test_walking_keeps_map_rice_and_flag_visible(self):
        r = subprocess.run(["node", "-e", RUN, str(ROOT / "nishio-go/gotouchi-cards.js")], capture_output=True, text=True, timeout=60)
        assert r.returncode == 0, r.stderr
        o = json.loads(r.stdout.strip().splitlines()[-1])
        assert 1 <= o["walkN"] <= 2   # カードは なくさない・多くても 2枚
        assert o["walkA"] < o["stopA"] * 0.7
        assert not o["rice"] and not o["flag"]
        assert o["small"] == 1   # せまい 画面でも 出る
        assert o["before"] == o["after"]   # 近さが 入れかわっても、左右を 入れかえない


if __name__ == '__main__':
    unittest.main()
