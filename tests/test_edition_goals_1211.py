"""2026-12-11 通し遊びの 指摘 1・2・28：行き先の 表は 近い 順・めぐった 所に ✓、あそびかた から ほかの まちへ 行ける。"""
import json
import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
CITIES = ('hekinan', 'okazaki', 'anjo')


def run(js):
    src = (ROOT / 'nishio-go' / 'edition-walk.js').read_text(encoding='utf-8')
    code = 'const window = {};\n' + src + '\nconst W = window.nsgEditionWalk;\n' + js
    out = subprocess.run(['node', '-e', code], capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout)


def test_goal_order_near_first_and_visited_last():
    r = run('''
const spots = [{id:'a',name:'A',x:500},{id:'b',name:'B',x:100},{id:'c',name:'C',x:50},{id:'d',name:'D',x:2400}];
const dist = (m, s) => Math.abs(s.x - m.x);
const o = W.goalOrder(spots, {x:0}, dist, {c:{t:1}});
console.log(JSON.stringify({ids:o.map(x=>x.s.id), labels:o.map(x=>W.goalLabel(x.s.name,x.d,x.v))}));
''')
    assert r['ids'] == ['b', 'a', 'd', 'c']
    assert r['labels'] == ['B（100m）', 'A（500m）', 'D（2.4km）', '✓ C（50m）']


def test_sort_goals_keeps_selection_and_all_options():
    r = run('''
const mk = (v) => ({ value: v, textContent: v });
const sel = { options: [mk('a'), mk('b'), mk('c')], value: 'a',
  appendChild(o) { this.options = this.options.filter(x => x !== o); this.options.push(o); } };
const spots = [{id:'a',name:'A',x:500},{id:'b',name:'B',x:100},{id:'c',name:'C',x:50}];
const ok = W.sortGoals(sel, spots, {x:0}, (m, s) => Math.abs(s.x - m.x), {});
console.log(JSON.stringify({ok, order: sel.options.map(o => o.value), value: sel.value, text: sel.options.map(o => o.textContent), empty: W.sortGoals(sel, [], {x:0}, () => 0, {})}));
''')
    assert r['ok'] is True and r['empty'] is False
    assert r['order'] == ['c', 'b', 'a'] and r['value'] == 'a'
    assert r['text'][0] == 'C（50m）'


def test_dist_text_never_shows_zero_or_nan():
    r = run('console.log(JSON.stringify([W.distText(0), W.distText(4), W.distText(994), W.distText(1000), W.distText(NaN)]));')
    assert r == ['10m', '10m', '990m', '1km', '']


def test_howto_extras_links_only_to_the_other_six_towns():
    r = run('''
function el(tag) { return { tag, children: [], textContent: '', className: '', href: '', appendChild(c) { this.children.push(c); }, insertBefore(c, b) { this.children.splice(this.children.indexOf(b), 0, c); },
  querySelector(q) { const all = []; (function walk(n) { for (const c of n.children) { all.push(c); walk(c); } })(this); return all.find(c => (q[0] === '.' ? c.className === q.slice(1) : q[0] === '#' ? c.id === q.slice(1) : false)) || null; } }; }
const box = el('div'), list = el('ol'), ok = el('button'); list.className = 'howto-list'; ok.id = 'howtoOk'; box.appendChild(list); box.appendChild(ok);
const doc = { createElement: el, querySelector: () => box };
const out = {};
for (const id of ['hekinan']) { out.first = W.howtoExtras(doc, id, 'カードの 行', 'ほかの まち'); out.again = W.howtoExtras(doc, id, 'カードの 行', 'ほかの まち'); }
const p = box.children.find(c => c.className === 'howto-towns');
out.hrefs = p.children.filter(c => c.tag === 'a').map(a => a.href); out.names = p.children.filter(c => c.tag === 'a').map(a => a.textContent);
out.beforeOk = box.children.indexOf(p) < box.children.indexOf(ok); out.li = list.children.length;
console.log(JSON.stringify(out));
''')
    assert r['first'] is True and r['again'] is False
    assert r['hrefs'] == ['nishio-go.html', 'okazaki-go.html', 'anjo-go.html', 'gamagori-go.html', 'takahama-go.html', 'kota-go.html']
    assert r['names'] == ['西尾', '岡崎', '安城', '蒲郡', '高浜', '幸田']
    assert r['beforeOk'] is True and r['li'] == 1


def test_three_cities_sort_goals_and_show_towns():
    for c in CITIES:
        src = (ROOT / f'{c}-go' / 'game.js').read_text(encoding='utf-8')
        assert 'WALK.sortGoals(destination, spots, position, dist, state.visits)' in src, c
        assert src.count('listGoals();') >= 2, c
        assert f"WALK.howtoExtras(document, '{c}'," in src, c


def test_nishio_howto_links_to_2d_and_3d_only():   # 店主 2026-12-27「西尾の 2D と 3D だけ 公開」
    page = (ROOT / 'nishio-go.html').read_text(encoding='utf-8')
    for href in ('nishio-go.html', 'nishio-go.html?v3d=1'):
        assert f'<a href="{href}">' in page
    for c in ('hekinan', 'okazaki', 'anjo', 'gamagori', 'takahama', 'kota'):
        assert f'href="{c}-go.html"' not in page
    for f in ('style.css', 'min/style.css'):
        assert '.howto-towns a{' in (ROOT / 'nishio-go' / f).read_text(encoding='utf-8')
