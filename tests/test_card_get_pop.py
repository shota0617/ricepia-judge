# 取った カードを カードの 形で 見せる（店主 2026-12-07「カードを 取った 感が ない」「絵柄が カードに なって ない」）
# 前は 写真に 金の ふち、または 字の 無い 小さな 札 だけ。今は アルバムと 同じ カード（名前・絵・番号）を お米の そばに 出す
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
# 画面（はば・高さ）・地図の 上と 下・お米の まん中
SIZES = [(320, 568, 52, 446, 160, 231), (390, 844, 52, 720, 195, 400), (568, 320, 48, 250, 284, 150), (844, 390, 48, 320, 422, 180), (820, 1180, 56, 1050, 410, 560)]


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
    code = STUB + ADDON + '\nconst G = window.nishioGotouchiCards;\nconsole.log(JSON.stringify(%s));' % expr
    return json.loads(node_run(code).stdout)


class CardGetPop(unittest.TestCase):
    def test_place_inside_map_and_off_the_rice(self):
        for vw, vh, top, bottom, rx, ry in SIZES:
            for n in (1, 2, 3):
                p = run('G.getPopPlace(%d, %d, %d, { x: %d, y: %d }, %d)' % (vw, top, bottom, rx, ry, n))
                tag = '%dx%d n=%d %s' % (vw, vh, n, p)
                self.assertGreaterEqual(p['w'], 50, tag)
                self.assertTrue(p['left'] >= 8 and p['left'] + p['fanW'] <= vw - 8, tag)
                self.assertTrue(p['top'] >= top and p['top'] + p['h'] <= bottom, tag)
                clear = p['top'] + p['h'] <= ry - 24 or p['top'] >= ry + 24 or p['left'] >= rx + 24 or p['left'] + p['fanW'] <= rx - 24
                self.assertTrue(clear, 'お米に かぶる ' + tag)
        # 大きな 画面：お米も 大きい（半分 47px）。その ぶん はなす
        p = run('G.getPopPlace(820, 56, 1050, { x: 410, y: 455 }, 3, 61)')
        self.assertTrue(p['top'] + p['h'] <= 455 - 61 or p['top'] >= 455 + 61, p)

    def test_compact_card_get_never_blocks_play_or_loses_feedback(self):
        i = ADDON.index('    function popCards(P, list0) {')
        body = ADDON[i:ADDON.index('    // 見せて いる 間の 場所', i)]
        self.assertIn("pop.hidden = true", body, "獲得の振動合図だけを残し、全画面を覆わない")
        self.assertIn("pop.classList.add('on')", body)
        self.assertNotIn('cardFrontHTML(c)', body)
        self.assertNotIn('addEventListener', body)
        self.assertIn('#gcGet[hidden]{display:none}', ADDON)
        note = ADDON[ADDON.index('    function announceCard(message, card)'):i]
        self.assertIn("earnedArt.src", note)
        self.assertIn("earnedText.textContent = message", note)
        self.assertIn("earnedNote.setAttribute('role', 'status')", note)
        self.assertIn('pointer-events:none', ADDON.split('#gcEarned{',1)[1].split('}',1)[0])
        j = ADDON.index('    function collect(P, take, gift) {')
        self.assertIn('popCards(P, hits.slice(0, SHOW_MAX).map(h => h[1]));', ADDON[j:ADDON.index('saveState();', j)])
        self.assertIn("announceCard('🎴 GET！ '", ADDON)
        self.assertIn("saveState();", ADDON[j:])
        self.assertNotIn("popHit(", ADDON)

    def test_ribbon_keeps_clear_of_the_top_notice_and_album_door_reacts(self):
        """2026-12-08：「◯◯に ついたよ」の 知らせが「カード GET！」の 札に かぶって いた。カードは 知らせの 帯の 下から 出す。着いたら 入口が はずむ。"""
        import json, subprocess
        js = """
const window = { addEventListener() {}, matchMedia: () => ({ matches: false }) }, document = { readyState: 'loading', addEventListener() {}, createElement: () => ({ style: {}, classList: { add() {} }, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} }, getElementById: () => null, querySelector: () => null };
const localStorage = { getItem: () => null, setItem() {} }, requestAnimationFrame = () => 0, fetch = () => new Promise(() => {});
""" + ADDON + """
const G = window.nishioGotouchiCards;
console.log(JSON.stringify([G.popTopFor(100, 112, 40, 844), G.popTopFor(100, 112, 0, 844), G.popTopFor(100, -1, 0, 844), G.popTopFor(100, 700, 40, 844), G.popTopFor(300, 112, 40, 844), G.popTopFor(100, 112, 64, 844)]));
"""
        r = json.loads(node_run(js).stdout)
        self.assertEqual(r, [178, 104, 104, 104, 304, 202])
        self.assertNotIn("positionPop(P, n)", ADDON)  # 全画面レイアウトの代わりに小さな通知
        k = ADDON.index('    function popLand(tab, n) {'); body = ADDON[k:ADDON.index('    function popCards(P, list0) {', k)]
        self.assertIn('if (calm || !tab || !tab.animate) return;', body, '動きを へらす 設定 では 出さない')
        self.assertIn('pointer-events:none', body); self.assertIn("plus.textContent = '+' + n;", body)
        self.assertNotIn('innerHTML', body); self.assertNotIn('addEventListener', body)
        self.assertIn('landTimer = setTimeout(() => { popLand(tab, landN); landN = 0; }, SHOW_MS + POP_OUT);', ADDON)

    def test_reduced_motion_keeps_time_and_sound_respects_mute(self):
        i = ADDON.index('    function getSound(n) {')
        self.assertIn("if (muted() || document.hidden) return;", ADDON[i:i + 200], '🔇 では 鳴らさない')
        self.assertIn('getSound(list0.length);', ADDON)
        # 店主 2026-12-08「カードをゲットした時のアクションもインパクトあるものに」：光・紙ふぶき・カードの きらり。動きを へらす 設定 では 出さない・さわれない
        for k in ['gg-flash', 'gg-burst', 'ggShine', 'ggBit']:
            self.assertIn(k, ADDON)
        self.assertIn('#gcGet.calm .gg-ray,#gcGet.calm .gg-flash,#gcGet.calm .gg-burst{display:none}', ADDON)
        self.assertIn('if (!calm && !muted() && navigator.vibrate) navigator.vibrate(30);', ADDON)
        self.assertIn('#gcGet.calm.on{animation:ggFade calc(var(--ms) + 420ms) linear both}', ADDON, '動きを へらす：こさ だけ・長さは 同じ')
        self.assertIn('@keyframes ggFade{0%{opacity:0}8%,83%{opacity:1}100%{opacity:0}}', ADDON)

    def test_card_on_the_map_is_a_card_until_taken(self):
        i = ADDON.index('    function drawSpot(P, T, kx, ky, r) {')
        body = ADDON[i:ADDON.index('    window.nishioGotouchiCards.spot', i)]
        self.assertIn('const c = big && !gotSet.has(big.file) ? cards.find(x => x.file === big.file) : null;', body, 'まだの カード だけ')
        self.assertIn('${richDetailHTML(c, false)}</div></div>`;', body)   # 大きな カードも リッチカード（店主 2026-12-17「全てのカード」）
        self.assertNotIn('addEventListener', body)
        self.assertIn('#gcSpot{position:absolute;left:0;top:0;width:132px;transform-origin:0 0;pointer-events:none}', ADDON, 'さわれない')
        self.assertIn('        drawSpot(P, T, kx, ky, r);\n        drawShows(P, T, kx, ky, r);', ADDON)

if __name__ == '__main__':
    unittest.main()
