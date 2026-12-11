"""PR 1577 の レビューで 出た 指摘の 確かめ。"""
import json
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
GC = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')
GAME = (ROOT / 'nishio-go' / 'game.js').read_text(encoding='utf-8')
CITIES = {'hekinan': 'f-hekinan-station', 'anjo': 'f-anjo-station', 'okazaki': 'f-okazaki-castle'}


def node(code):
    out = subprocess.run(['node', '-e', code], capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout)


def test_in_rule_is_only_for_temples():
    m = re.search(r"if \(\((/院.*?/)\.test\(n\) \|\| /寺院/\.test\(n\)\) && !(/.*?/)\.test\(n\)\) return 'jinja';", GC)
    assert m, 'the 院 rule'
    r = node(f"""const yes = {m.group(1)}, no = {m.group(2)};
const is = n => (yes.test(n) || /寺院/.test(n)) && !no.test(n);
console.log(JSON.stringify(['龍海院', '宝珠院（西尾市）', '千手院(三河新四国霊場)', '清浄院', 'まつだ整骨院（西尾市内）', '西尾市民病院', '宮崎医院', '書院造の建物', '国土地理院の写真', '寺院の本堂'].map(is)));""")
    assert r == [True, True, True, True, False, False, False, False, False, True]


def test_fiscal_year_note_lives_until_next_march():
    i = GAME.index('const evWhenText = ')
    line = GAME[i:GAME.index('\n', i)]
    r = node(line + """
const w = '11月下旬〜1月中旬（2026年度は11月21日〜1月12日）', c = '7月下旬（2026年は7月26日）';
console.log(JSON.stringify([evWhenText(w, new Date(2027, 0, 5)), evWhenText(w, new Date(2027, 3, 1)), evWhenText(c, new Date(2026, 11, 31)), evWhenText(c, new Date(2027, 0, 1))]));""")
    assert r == ['11月下旬〜1月中旬（2026年度は11月21日〜1月12日）', '11月下旬〜1月中旬', '7月下旬（2026年は7月26日）', '7月下旬']


def test_fact_pool_uses_the_cleaned_when_and_town_name():
    i = GAME.index('function factPool() {')
    blk = GAME[i:GAME.index('return m;', i)]
    assert 'evWhenText(e.when)' in blk and "evCity(e) ? '【' + evCity(e) + '】' : ''" in blk
    assert '（${e.when}・' not in blk


def test_touch_spot_is_not_recorded_when_pacing_held_the_pickup():
    i = GC.index('pacedTouch = true;')
    blk = GC[i:GC.index('} catch (e)', i)]
    assert 'const touchAt0 = touchAt; paceHeld = false;' in blk
    assert blk.index('collect(P, touchFile)') < blk.index('if (paceHeld) touchAt = touchAt0;')
    assert 'if ((!take || pacedTouch) && paceQuiet()) { paceHeld = true; return; }' in GC


def test_cities_do_not_overwrite_or_restart_a_finished_walk():
    for c, old in CITIES.items():
        js = (ROOT / f'{c}-go' / 'game.js').read_text(encoding='utf-8')
        assert 'if (WALK && spots.length && Date.now() - posSavedAt > WALK.POS_GAP)' in js, c
        assert f"|| (Object.keys(state.visits).length ? '' : '{old}'));" in js, c
        assert "if (!ev && document.activeElement === destination) { goalsStale = true; return; }" in js, c
        assert "destination.addEventListener('blur', ev => { if (goalsStale) listGoals(ev); });" in js, c


def test_empty_building_label_shows_no_toast():
    for f in ('pixel.js', 'min/pixel.js'):
        src = (ROOT / 'nishio-go' / f).read_text(encoding='utf-8')
        assert "if (lab) G.toast(lab);" in src, f


def test_dist_text_rounds_before_choosing_the_unit():
    src = (ROOT / 'nishio-go' / 'edition-walk.js').read_text(encoding='utf-8')
    r = node('const window = {};' + src + ';const W = window.nsgEditionWalk; console.log(JSON.stringify([W.distText(994), W.distText(997), W.distText(1049), W.distText(1051)]));')
    assert r == ['990m', '1km', '1km', '1.1km']
