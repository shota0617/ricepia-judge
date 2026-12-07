# きょうの 3枚を 行き先に する（店主 2026-12-07「カード形式で ゲームに 配置する」）
# game.js の 実コード（todayGoal・secondGoal・decideGuide・decideGuide0・guideTarget）を 切り出して Node で 動かす
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GAME = (ROOT / 'nishio-go' / 'game.js').read_text(encoding='utf-8')
ADDON = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')


def cut(head):
    if head not in GAME:
        return ''
    i = GAME.index(head)
    return GAME[i:GAME.index('\n}\n', i) + 2]


def run(goals, spots, cards, no_path=None):
    tg = cut('function todayGoal(')
    m = re.search(r'const TODAY_GOAL_MIN = [^\n]+', GAME)
    code = """
const FIRST_MIN = 120, FIRST_MAX = 200, MAZE_NEAR_MIN = 350, MAZE_NEAR = 900, GUIDE_RANGE = { walk: 2000, play: 3000 };
const SECOND_MIN = 150, SECOND_MAX = 300; %s
%s
const todayTried = new Set();
const window = { nishioGotouchiCards: { todayTargets: () => %s.map((c, i) => ({ file: 'c' + i + '.png', place: 'p', name: 'カード' + i, lat: c[0] / 111320, lng: (c[1] || 0) / 111320 })) } };
const demo = true, mazeNow = () => true, store = { get: (k, d) => k === 'nsg_mzgoals' ? %d : d };
const me = { lat: 0, lng: 0 }, dist = (a, b) => Math.hypot(a.lat - b.lat, a.lng - b.lng) * 111320, S = { guideDone: [], visits: {}, guides: 0 };
const spots = %s.map((s, i) => ({ id: 's' + i, name: 'n' + i, lat: s[0] / 111320, lng: 0, featured: s[1] === 'f', cat: 'shrine' }));
const mzNoPathIds = () => %s, guideRadius = () => 40, weatherNow = () => null, KO = null, upcomingEvents = () => [];
const placeNpcs = () => [], npcMet = () => false;
const ISLAND_SPOTS = new Set(), CATS = {}, firstClause = t => '', evSpotId = e => '';
%s
%s
%s
%s
const g = decideGuide(null);
console.log(JSON.stringify(g && { id: g.id, name: g.name, card: g.card || '', d: Math.round(dist(me, g)), near: !!g.near, why: g.why || '', alts: (g.alts || []).map(a => a.id) }));
""" % (re.search(r'const SECOND_FAR = \d+;', GAME).group(0), m.group(0) if m else '', json.dumps(cards), goals, json.dumps(spots), json.dumps(no_path or []),
       tg, cut('function secondGoal('), cut('function decideGuide0('), cut('function decideGuide('))
    return json.loads(subprocess.run(['node', '-e', code], capture_output=True, text=True, check=True).stdout)


class TodayCardGoal(unittest.TestCase):
    def test_third_goal_is_the_nearest_today_card(self):
        # 名所：500m（いつもの 行き先）・810m・1210m。きょうの カード：1200m と 800m（それぞれ 名所の 10m 先）
        r = run(2, [[500, 'f'], [810, 's'], [1210, 's']], [[1200], [800]])
        self.assertEqual((r['card'], r['id'], r['d'], r['near']), ('c1.png', 's1', 800, True), '近い ほうの カード。場所は カード・id は そばの 名所')
        self.assertEqual(r['alts'][0], 's0', 'もとの 行き先は ほかの 候補に のこす')
        self.assertIn('カード', r['why'])

    def test_first_goal_is_unchanged(self):
        r = run(0, [[150, 'f'], [810, 's']], [[800]])
        self.assertEqual((r['id'], r['card']), ('s0', ''), 'はじめての ゴールは 120〜200m の 名所の まま')

    def test_second_goal_stays_near(self):
        r = run(1, [[600, 'f'], [220, 's'], [810, 's'], [410, 's']], [[800]])
        self.assertEqual((r['id'], r['card']), ('s1', ''), '2つめは 近く：500m より 遠い カードには しない')
        r = run(1, [[600, 'f'], [220, 's'], [410, 's']], [[400]])
        self.assertEqual((r['id'], r['card'], r['d']), ('s2', 'c0.png', 400), '500m まで に カードが あれば カード')

    def test_skips_cards_it_cannot_lead_to(self):
        base = [[500, 'f'], [810, 's']]
        self.assertEqual(run(2, base, [])['card'], '', 'きょうの カードが 無い（3枚 そろった）')
        self.assertEqual(run(2, base, [[20]])['card'], '', '近すぎる（30m より 近い）')
        self.assertEqual(run(2, base, [[1600]])['card'], '', '遠すぎる（1500m より 遠い）')
        self.assertEqual(run(2, base, [[800, 400]])['card'], '', 'そばに 名所が 無い（150m より 遠い）')
        self.assertEqual(run(2, base, [[800]], no_path=['s1'])['card'], '', '道すじが 出なかった 名所の カード')

    def test_arrival_takes_the_card_and_target_keeps_card_position(self):
        self.assertIn("return s && !g.card ? { ...g, lat: s.lat, lng: s.lng } : g;", GAME, '行き先の 場所を 名所の 位置に 書きかえない')
        i = GAME.index('function checkGuide(')
        body = GAME[i:GAME.index('\n}\n', i)]
        a, b, c = body.index('const pts = guideReward(g);'), body.index('nishioGotouchiCards.take(g.card)'), body.index('const next = decideGuide(null);')
        self.assertTrue(a < b < c, '着いた → カードを 取る → 次を 決める の 順')
        self.assertIn('todayTried.add(g.card)', body, '取れなくても 同じ カードへ 何度も 向けない')

    def test_addon_gives_targets_and_takes(self):
        self.assertIn('window.nishioGotouchiCards.todayTargets = () => {', ADDON)
        self.assertIn('window.nishioGotouchiCards.take = file => {', ADDON)
        self.assertIn('if (d2 <= COLLECT_R2 || c.file === take) hits.push([d2, c]);', ADDON)
        self.assertIn('if (!c || !c.tile || gotSet.has(f)) continue;', ADDON, 'もう 取った カードは 行き先に 出さない')


if __name__ == '__main__':
    unittest.main()
