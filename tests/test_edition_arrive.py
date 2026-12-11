"""岡崎・安城・碧南：道すじの おわりの マスに 入ったら 着く（40m ちょうどで 切らない）。

道すじは「ゴールに 近い マス」で おわるが、マスは 24m 四方。マスの 中の お米は 40m より
少し 遠い（岡崎城で 44m）。前は 40m で 切って いたので、着かず・手本も 出ず に 止まった。
"""
import pathlib
import pytest

ROOT = pathlib.Path(__file__).resolve().parents[1]
CITIES = ['okazaki', 'anjo', 'hekinan']

@pytest.mark.parametrize('city', CITIES)
def test_slack_is_in_arrival_only(city):
    s = (ROOT / f'{city}-go' / 'game.js').read_text(encoding='utf-8')
    assert 'const reach = 40;' in s
    assert 'const ARRIVE_SLACK = 34;' in s
    assert 'dist(position, spot) > reach + ARRIVE_SLACK' in s
    assert 'reachOf: () => reach,' in s and 'guideRadius: () => reach,' in s   # 道すじ・案内の 半径は そのまま


@pytest.mark.parametrize('city', CITIES)
def test_meet_critter_hook_exists(city):
    # pixel.js は 歩く たびに G.meetCritter を 呼ぶ。無いと「is not a function」で その こまが 止まる（岡崎の よこ画面で 出た）
    s = (ROOT / f'{city}-go' / 'game.js').read_text(encoding='utf-8')
    assert 'meetCritter: () => null,' in s
