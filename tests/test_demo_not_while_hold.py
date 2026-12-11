# 押して ころがして いる 間 は「タップ！」の 手本を 出さない（自分で 遊んで 分かった 2026-12-07・店主「そちらで進めて」）
# 前：傾きの 許可を まだ 聞いて いない 端末では、押しっぱなしで 転がして いる 間も 手本が 出つづけた
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = (ROOT / 'nishio-go' / 'pixel.js').read_text(encoding='utf-8')


class DemoNotWhileHold(unittest.TestCase):
    def test_hidden_while_hold_rolling_and_back_after(self):
        i = SRC.index('function tapDemoTick() {')
        body = SRC[i:SRC.index('\n}\n', i)]
        line = "  if (ok && typeof holdS === 'object' && holdS.on) { tapDemo.at = now; tapDemoHide(); return; }\n"
        self.assertIn(line, body)
        # 出す 条件（ok）は 変えない：はなして 止まれば これまでどおり（許可を 聞く 前は すぐ）
        self.assertLess(body.index('(first ? 0 : tapDemo.walked ? DEMO_TAP_MS : DEMO_IDLE_MS)'), body.index(line))
        self.assertLess(body.index(line), body.index('  if (!ok) { tapDemoHide(); return; }'))
        # 傾きの 許可には さわらない
        self.assertNotIn('tiltG.asked =', body)

    def test_min_is_in_step(self):
        m = (ROOT / 'nishio-go' / 'min' / 'pixel.js').read_text(encoding='utf-8')
        self.assertIn("if (ok && typeof holdS === 'object' && holdS.on) { tapDemo.at = now; tapDemoHide(); return; }", m)


if __name__ == '__main__':
    unittest.main()
