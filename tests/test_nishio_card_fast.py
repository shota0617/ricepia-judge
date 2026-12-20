"""西尾：はじめの 1枚が 早く 出る（運営者 2026-12-09「西尾のカードが出るまでの時間を短くして」）。

前：カードの 部品は 48本の いちばん 後ろ・照合（matchAll）は 開く たびに 計算（2回）で、
さわって から 約 2.2秒。部品が 来る 前に さわった 人は 最初の タッチで 出なかった。
"""
import json, pathlib, re, subprocess, textwrap

ROOT = pathlib.Path(__file__).resolve().parents[1]
HTML = (ROOT / 'nishio-go.html').read_text(encoding='utf-8')
ADDON = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')
PHOTO = (ROOT / 'nishio-go' / 'photodots.js').read_text(encoding='utf-8')


def node(code):
    r = subprocess.run(['node', '-e', textwrap.dedent(code)], cwd=ROOT, capture_output=True, text=True, timeout=120)
    assert r.returncode == 0, r.stderr[-800:]
    return json.loads(r.stdout.strip().splitlines()[-1])


def test_pins_file_is_up_to_date():
    r = subprocess.run(['node', 'tools/make-photodot-pins.js', '--check'], cwd=ROOT, capture_output=True, text=True, timeout=120)
    assert r.returncode == 0, r.stdout + r.stderr   # 登録・場所の 表を 変えたら node tools/make-photodot-pins.js


LOAD = r'''
  const fs = require('fs'), vm = require('vm');
  const win = {}; const ctx = vm.createContext({ window: win, document: { getElementById: () => null, createElement: () => ({}) }, console, Date, Math, Map, Set, JSON, fetch: undefined, Image: function () {} });
  try { vm.runInContext(fs.readFileSync('nishio-go/photodots.js', 'utf8'), ctx); } catch (e) { if (!win.nishioPhotoDotsMap) throw e; }
  const M = win.nishioPhotoDotsMap, J = n => JSON.parse(fs.readFileSync('nishio-go/' + n + '.json', 'utf8'));
  const a = ['photodots', 'spots', 'osm-spots', 'landmarks', 'photodot-places'].map(J), pre = J('photodot-pins');
'''


def test_precomputed_answer_equals_the_calculation_and_is_fast():
    r = node(LOAD + r'''
      const slow = JSON.stringify(M.matchAllSlow(...a));
      const t = Date.now(); const fast = JSON.stringify(M.matchAll(...a, pre)); const ms = Date.now() - t;
      console.log(JSON.stringify({ same: slow === fast, n: JSON.parse(fast).length, ms }));
    ''')
    assert r['same'] and r['n'] > 2000
    assert r['ms'] < 300, r   # 計算は 1秒 前後。作りおき なら しるしを 見る だけ


def test_stale_or_broken_precomputed_falls_back_to_the_calculation():
    r = node(LOAD + r'''
      const slow = JSON.stringify(M.matchAllSlow(...a));
      const list2 = a[0].slice(); list2[0] = Object.assign({}, list2[0], { name: list2[0].name + '（変えた）' });   // 登録が 変わった
      const out = {
        changed: JSON.stringify(M.matchAll(list2, a[1], a[2], a[3], a[4], pre)) === JSON.stringify(M.matchAllSlow(list2, a[1], a[2], a[3], a[4])),
        places: JSON.stringify(M.matchAll(a[0], a[1], a[2], a[3], Object.assign({}, a[4], { 'x_dot.png': [34.8, 137.0] }), pre)) === JSON.stringify(M.matchAllSlow(a[0], a[1], a[2], a[3], Object.assign({}, a[4], { 'x_dot.png': [34.8, 137.0] }))),
        badSig: JSON.stringify(M.matchAll(...a, { sig: 'x', pins: [[0, 1, 2]] })) === slow,
        badRow: JSON.stringify(M.matchAll(...a, { sig: pre.sig, pins: [[999999, 1, 2]] })) === slow,
        none: JSON.stringify(M.matchAll(...a, null)) === slow && JSON.stringify(M.matchAll(...a)) === slow,
      };
      console.log(JSON.stringify(out));
    ''')
    assert all(r.values()), r


def test_cards_part_is_read_first_and_list_is_kept():
    assert 'var first = ["photodots", "gotouchi-cards"];' in HTML
    assert 'files = first.concat(files.filter(' in HTML
    m = re.search(r'var files = \[([^\]]*)\]', HTML)
    names = re.findall(r'"([\w-]+)"', m.group(1)) if m else []
    ai_tail = [
        'ai-narabe', 'ai-mekubase', 'ai-sakimawari', 'ai-kotoba', 'ai-kotoba-btn',
        'ai-kangaeru', 'ai-aizuchi', 'ai-sanpocho', 'ai-kirehashi', 'ai-otetsudai', 'ai-shiori',
    ]
    # もとの 並びは gotouchi-cards まで そのまま。10機能は その うしろだけ
    assert names[names.index('gotouchi-cards') + 1:] == ai_tail
    for u in ('photodots.json', 'spots.json', 'osm-spots.json', 'landmarks.json', 'photodot-places.json', 'photodot-pins.json'):
        assert f'"nishio-go/{u}"' in HTML   # 表は 部品と ならべて 取りはじめる
    assert 'window.__nsgWarm && window.__nsgWarm[u]' in ADDON
    assert "ED.id ? null : J('nishio-go/photodot-pins.json')" in ADDON   # まちの 版は いままで どおり
    assert "J('nishio-go/photodot-pins.json')" in PHOTO


def test_touch_before_the_part_arrives_still_gets_the_first_card():
    i = HTML.index('window.__nsgMapTouch = 1;')
    block = HTML[HTML.rindex('<script>', 0, i):i]
    assert "{ capture: true, passive: true }" in HTML[i:i + 300]      # 見る だけ（タップの 流れ・傾きの 許可は 変えない）
    assert 'preventDefault' not in block and 'stopPropagation' not in block
    assert "button,a,select,input,label,header,nav,[role=\"dialog\"]" in block   # ボタン・帯は 数えない
    assert 'let giftTouch = !!window.__nsgMapTouch;' in ADDON


def test_today_goal_does_not_list_the_same_place_as_another_choice():
    # カードが 早く 読める ように なって 見つかった：きょうの カードが もとの 行き先と 同じ 名所に ある とき、「尚古荘 ⇢ 尚古荘」と 並んだ
    game = (ROOT / 'nishio-go' / 'game.js').read_text(encoding='utf-8')
    i = game.index('function todayGoal(g, from) {')
    body = game[i:game.index('\nfunction ', i + 10)]
    assert "alts: [...(g.kind === 'spot' && g.id === s.id ? [] : [keep(g)]), ...(g.alts || []).filter(a => a.id !== s.id)].slice(0, 2)" in body
