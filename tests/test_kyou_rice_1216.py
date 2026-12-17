"""きょうの お米・日ごとに うごく かくれ星（店主 2026-12-16「他の AI、グロックボットやミューズに聞いて、よりゲームを面白くして」→ Grok の 案）"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PX = (ROOT / 'nishio-go' / 'pixel.js').read_text(encoding='utf-8')
MIN = (ROOT / 'nishio-go' / 'min' / 'pixel.js').read_text(encoding='utf-8')


def block(name):
    i = PX.index('function ' + name + '(')
    j = PX.index('\nfunction ', i + 10)
    return PX[i:j]


def test_wired_into_tick_draw_and_min():
    assert 'mzStarTick(now);   // かくれ星（店主 2026-12-16）\n      mzKyouTick(now);' in PX
    assert 'drawMzKyou(ox, oy, T, now);' in block('drawMzYasashi')
    for f in ('mzKyouTick', 'drawMzKyou', 'mzKyouPlace', 'mzDayNum'):
        assert 'function ' + f + '(' in MIN, f


def test_stars_move_by_day_but_found_ones_stay():
    place = block('mzStarPlace')
    assert 'mzDayNum()' in place
    tick = block('mzStarTick')
    assert 'got.has(s.id)' in tick and "mzStarKey()" in tick   # みつけた 星は 名所ごと（日づけ なし）で のこる


def test_today_rice_is_once_a_day_per_edition_and_not_on_the_first_walk():
    tick = block('mzKyouTick')
    assert 'mzFlowerOff()' in tick                       # はじめてのさんぽ の 間は 出さない
    assert 'mzKyouDays().includes(day)' in tick          # 1日 1つぶ
    assert "'nsg_kyou_' + ((e && e.id) || 'nishio')" in PX
    place = block('mzKyouPlace')
    for avoid in ('mzSpotCell', 'mzGrainAt', 'mzStar.cells', 'mzFlowerAt', 'mzType(cx, cy) !== 1'):
        assert avoid in place, avoid


def test_gentle_drawing_and_no_rice_facts():
    code = block('drawMzKyou') + block('mzKyouTick') + PX[PX.index('const MZ_KYOU_COLS'):PX.index('const MZ_KYOU_NEAR')]
    assert 'fillText' not in code and 'fillRect' not in code
    for bad in ('#000', '#111', '#1a1a1a', '#222', 'ダメージ', '時間切れ', '赤米', '黒米', '緑米'):
        assert bad not in code, bad
    assert len(re.findall(r"name: '", code)) == 7
