# 2つめの ゴールも 近く（運営者 2026-12-05「2つ目のゴールもちかく」）
# game.js の 実コード（secondGoal・decideGuide・decideGuide0）を 切り出して Node で 動かす
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GAME = (ROOT / 'nishio-go' / 'game.js').read_text(encoding='utf-8')


def cut(head):
    i = GAME.index(head)
    return GAME[i:GAME.index('\n}\n', i) + 2]


def run(goals, spots, refer=False, visits=None, done=None):
    sg = cut('function secondGoal(') if 'function secondGoal(' in GAME else ''
    consts = ('const SECOND_MIN = 150, SECOND_MAX = 300;' + (re.search(r'const SECOND_FAR = \d+;', GAME).group(0) if 'SECOND_FAR' in GAME else '')) if sg else ''
    code = """
const FIRST_MIN = 120, FIRST_MAX = 200, MAZE_NEAR_MIN = 350, MAZE_NEAR = 900, GUIDE_RANGE = { walk: 2000, play: 3000 };
%s
const demo = true, mazeNow = () => true, window = {}, store = { get: (k, d) => k === 'nsg_mzgoals' ? %d : d };
const me = { lat: 0, lng: 0 }, dist = (a, b) => Math.abs(a.lat - b.lat) * 111320, S = { guideDone: %s, visits: %s, guides: 0 };
const spots = %s.map((s, i) => ({ id: 's' + i, name: 'n' + i, lat: s[0] / 111320, lng: 0, featured: s[1] === 'f', cat: s[1] === 'p' ? 'park' : 'shrine', shop: s[1] === 'shop' }));
const mzNoPathIds = () => [], guideRadius = () => 40, weatherNow = () => null, KO = null, upcomingEvents = () => [];
const placeNpcs = () => %s, npcMet = () => false;
const ISLAND_SPOTS = new Set(), CATS = {}, firstClause = t => '', evSpotId = e => '';
%s
%s
%s
const from = %s;
const g = decideGuide(from);
console.log(JSON.stringify(g && { id: g.id, d: Math.round(dist(me, g)), near: !!g.near, why: g.why, alts: (g.alts || []).map(a => a.id) }));
""" % (consts, goals, json.dumps(done or []), json.dumps(visits or {}), json.dumps(spots),
       "[{ id: 'p1', name: 'ひと', spot: 'x', spotName: 'x', lat: 600 / 111320, lng: 0 }]" if refer else '[]',
       sg, cut('function decideGuide0('), cut('function decideGuide('),
       "{ id: 'p0', name: 'はなす人', refer: [['p1', 'あの人に 会ってみりん']] }" if refer else 'null')
    return json.loads(subprocess.run(['node', '-e', code], capture_output=True, text=True, check=True).stdout)


class SecondGoalNear(unittest.TestCase):
    def test_second_goal_is_the_near_spot(self):
        r = run(1, [[500, 'f'], [220, 's'], [1500, 'f']])
        self.assertEqual((r['id'], r['d'], r['near']), ('s1', 220, True))
        self.assertEqual(r['alts'][0], 's0', 'もとの 行き先は ほかの 候補に のこす')
        self.assertTrue(r['why'])

    def test_first_and_third_goals_are_unchanged(self):
        self.assertEqual(run(0, [[500, 'f'], [220, 's'], [150, 'f']])['id'], 's2')   # はじめて：120〜200m
        self.assertEqual(run(2, [[500, 'f'], [220, 's']])['id'], 's0')               # 3つめ：350〜900m（基本 5分）の まま
        self.assertEqual(run(5, [[500, 'f'], [220, 's']])['id'], 's0')

    def test_band_and_order(self):
        self.assertEqual(run(1, [[500, 'f'], [100, 's'], [320, 's']])['id'], 's0', '150〜300m に 無ければ もとの まま')
        self.assertEqual(run(1, [[500, 'f'], [200, 'p'], [280, 's']])['id'], 's2', '公園 より 神社・お寺 など を 先に')
        self.assertEqual(run(1, [[500, 'f'], [200, 's'], [290, 'f']])['id'], 's2', '注目スポットを 先に')
        self.assertEqual(run(1, [[500, 'f'], [200, 's'], [260, 's']])['id'], 's1', '同じ 中では 近い 順')

    def test_skips_shops_visited_and_recent(self):
        self.assertEqual(run(1, [[500, 'f'], [200, 'shop']])['id'], 's0')
        self.assertEqual(run(1, [[500, 'f'], [200, 's']], visits={'s1': 1})['id'], 's0')
        self.assertEqual(run(1, [[500, 'f'], [200, 's']], done=['s1'])['id'], 's0')

    def test_a_far_recommendation_also_becomes_near_on_the_second_goal(self):
        # 店主 2026-12-06「はい」：1つめに 着いた すぐ あと だけ、人の すすめ（600m 先）でも 近い 名所に する。
        # もとの すすめ は ほかの 候補に のこす。3つめ から は 人の すすめ の まま（前は 2つめ も そのまま だった）
        r = run(1, [[500, 'f'], [220, 's']], refer=True)
        self.assertEqual(r['id'], 's1', '遠い すすめ は 近い 名所に')
        self.assertEqual(r['alts'][0], 'p1', 'もとの すすめ は ほかの 候補に のこす')
        self.assertEqual(run(2, [[500, 'f'], [220, 's']], refer=True)['id'], 'p1', '3つめ から は 人の すすめ の まま')
        self.assertEqual(run(1, [[900, 'f']], refer=True)['id'], 'p1', '近くに 名所が 無ければ すすめ の まま')

    def test_widens_to_500m_when_the_band_is_empty(self):
        # 自分で 遊んで 分かった 2026-12-06：西尾駅の まわり は 150〜300m に 名所が 無い（公園 343m・市役所 460m）。
        # 駅で すすめられた 先（まっすぐ 651m。ここ では 600m）が そのまま に なって いた
        r = run(1, [[700, 'f'], [460, 'f'], [343, 'p']], refer=True)
        self.assertEqual(r['id'], 's1', '帯に 無ければ 500m まで（注目スポットを 先に）')
        self.assertEqual(r['alts'][0], 'p1', 'もとの すすめ は ほかの 候補に のこす')
        self.assertEqual(run(1, [[700, 'f'], [460, 'f'], [220, 'p']], refer=True)['id'], 's2', '帯に あれば 帯の 中 から')
        self.assertEqual(run(1, [[700, 'f'], [560, 's']], refer=True)['id'], 'p1', '500m より 先 へは 広げない')
        self.assertEqual(run(2, [[700, 'f'], [460, 'f']], refer=True)['id'], 'p1', '3つめ から は そのまま')
        self.assertIn('const SECOND_FAR = 500;', GAME)

    def test_old_constants_are_untouched(self):
        self.assertIn('const MAZE_NEAR_MIN = 350, MAZE_NEAR = 900;', GAME)
        self.assertIn('const FIRST_MIN = 120, FIRST_MAX = 200;', GAME)
        self.assertIn('const SECOND_MIN = 150, SECOND_MAX = 300;', GAME)


if __name__ == '__main__':
    unittest.main()
