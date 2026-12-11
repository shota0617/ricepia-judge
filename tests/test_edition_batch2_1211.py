"""2026-12-11 実プレイ検証（大きめの ダメ出し 100）の 3市の 直し：
#001 お米屋への 入口／#003 プライバシーと 解析を 止める／#004・#005・#007 ぜんぶ めぐった ときの 窓／#010 残りの 距離／#034 ロゴ／#087 碧南の 📖／#092・#093"""
import json
import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
CITIES = ('hekinan', 'okazaki', 'anjo')
DOM = r"""
function el(tag) { const e = { tag, children: [], textContent: '', className: '', href: '', hidden: false, attrs: {}, ev: {}, parentNode: null,
  setAttribute(k, v) { this.attrs[k] = v; }, addEventListener(k, f) { this.ev[k] = f; }, focus() {},
  classList: { set: new Set(), toggle(c, on) { if (on) this.set.add(c); else this.set.delete(c); } },
  get firstChild() { return this.children[0] || null; },
  appendChild(c) { c.parentNode = this; this.children = this.children.filter(x => x !== c); this.children.push(c); return c; }, removeChild(c) { this.children = this.children.filter(x => x !== c); c.parentNode = null; },
  insertBefore(c, b) { c.parentNode = this; this.children = this.children.filter(x => x !== c); const i = this.children.indexOf(b); this.children.splice(i < 0 ? this.children.length : i, 0, c); },
  all() { const out = []; (function walk(n) { for (const c of n.children) { out.push(c); walk(c); } })(this); return out; },
  querySelector(q) { return this.all().find(c => (q[0] === '.' ? c.className.split(' ').includes(q.slice(1)) : q[0] === '#' ? c.id === q.slice(1) : c.tag === q)) || null; } }; return e; }
const body = el('body'), box = el('div'), ok = el('button'), foot = el('footer'); ok.id = 'howtoOk'; box.appendChild(ok); body.appendChild(foot);
const doc = { body, createElement: el, createTextNode: t => ({ tag: '#text', textContent: t, className: '', children: [] }), getElementById: id => body.all().find(c => c.id === id) || null,
  querySelector: q => (q === 'footer' ? foot : box) };
function store() { const m = new Map(); return { m, getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) }; }
"""


def run(js):
    src = (ROOT / 'nishio-go' / 'edition-walk.js').read_text(encoding='utf-8')
    out = subprocess.run(['node', '-e', 'const window = {};\n' + src + '\nconst W = window.nsgEditionWalk;\n' + DOM + js], capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout)


def test_distance_badge_shows_what_is_left_and_marks_near():
    r = run("""const b = W.distBadge(doc); const o = [];
for (const m of [650, 120, NaN]) { b.set(m); o.push([b.el.textContent, b.el.hidden, b.el.classList.set.has('near')]); }
console.log(JSON.stringify({ o, hiddenFromReader: b.el.attrs['aria-hidden'] }));""")
    assert r['o'] == [['あと 650m', False, False], ['あと 120m', False, True], ['', True, False]]
    assert r['hiddenFromReader'] == 'true'


def test_analytics_switch_writes_the_key_the_city_page_reads():
    r = run("""const s = store(); W.aboutExtras(doc, 'anjo', s); const again = W.aboutExtras(doc, 'anjo', s);
const p = box.querySelector('.howto-about'), b = p.children.find(c => c.tag === 'button'); const t0 = b.textContent;
b.ev.click(); const t1 = b.textContent, k1 = s.getItem('anjo-go:nsg_noanalytics'); b.ev.click();
const dead = W.setAnalyticsOff('anjo', null, true);
console.log(JSON.stringify({ again, t0, t1, k1, k2: s.getItem('anjo-go:nsg_noanalytics'), nishioKey: W.noAnalyticsKey(''), dead,
  links: p.children.filter(c => c.tag === 'a').map(a => a.href), beforeOk: box.children.indexOf(p) < box.children.indexOf(ok) }));""")
    assert r['again'] is False and r['beforeOk'] is True
    assert r['t0'] == 'アクセス解析：オン' and r['t1'] == 'アクセス解析：オフ'
    assert r['k1'] == '1' and r['k2'] is None and r['nishioKey'] == 'nsg_noanalytics' and r['dead'] is False
    assert r['links'] == ['https://ricepia.jp/?utm_source=go.ricepia.jp&utm_medium=game&utm_campaign=anjo-go', 'nishio-go/privacy.html']


def test_footer_gets_one_privacy_link():
    r = run("""const a = W.footerPrivacy(doc), b = W.footerPrivacy(doc);
console.log(JSON.stringify({ a, b, links: foot.children.filter(c => c.tag === 'a').map(x => [x.textContent, x.href]) }));""")
    assert r == {'a': True, 'b': False, 'links': [['プライバシー', 'nishio-go/privacy.html']]}


def test_clear_card_has_share_towns_and_shop_and_only_fixed_https_hosts():
    r = run("""const first = W.clearCard(doc, 'hekinan', { total: 24, text: 'よう ころがったのん', game: 'へきなんさんぽGO', tag: '#へきなんさんぽGO' });
const again = W.clearCard(doc, 'hekinan', { total: 24 });
const d = doc.getElementById('walkClear'); const as = d.all().filter(c => c.tag === 'a');
const out = { first, again, role: d.attrs.role, n: d.querySelector('.walk-clear-n').textContent, hrefs: as.map(a => a.href), names: as.map(a => a.textContent),
  blank: as.filter(a => /^https:/.test(a.href)).every(a => a.target === '_blank' && a.rel === 'noopener') };
d.all().find(c => c.tag === 'button').ev.click(); out.closed = !doc.getElementById('walkClear');
console.log(JSON.stringify(out));""")
    assert r['first'] is True and r['again'] is False and r['role'] == 'dialog' and r['n'] == '24 / 24'
    assert r['names'] == ['X で ポスト', 'LINE で おくる', '西尾', '岡崎', '安城', 'つくった お米屋さん らいすぴあ']
    assert r['hrefs'][0].startswith('https://twitter.com/intent/tweet?text=') and 'go.ricepia.jp%2Fhekinan-go.html' in r['hrefs'][0]
    assert r['hrefs'][1].startswith('https://social-plugins.line.me/lineit/share?url=')
    assert r['hrefs'][2:5] == ['nishio-go.html', 'okazaki-go.html', 'anjo-go.html']
    assert r['hrefs'][5].startswith('https://ricepia.jp/?utm_source=')
    assert r['blank'] is True and r['closed'] is True


def test_finished_list_shows_a_row_instead_of_blank():
    r = run("""const mk = v => { const o = el('option'); o.value = v; return o; };
const sel = el('select'); sel.ownerDocument = doc; sel.value = ''; for (const v of ['a', 'b']) sel.appendChild(mk(v));
Object.defineProperty(sel, 'options', { get() { return this.children; } });
const spots = [{ id: 'a', name: 'A', x: 1 }, { id: 'b', name: 'B', x: 2 }], dist = (m, s) => s.x * 100;
W.sortGoals(sel, spots, { x: 0 }, dist, { a: { t: 1 }, b: { t: 1 } }); const done = sel.children.map(o => [o.value, o.textContent]);
sel.value = 'a'; W.sortGoals(sel, spots, { x: 0 }, dist, { b: { t: 1 } });
console.log(JSON.stringify({ done, back: sel.children.map(o => o.value) }));""")
    assert r['done'][0] == ['', '✓ ぜんぶ めぐった'] and len(r['done']) == 3
    assert r['back'] == ['a', 'b']


def test_three_cities_use_the_new_pieces():
    for c in CITIES:
        js = (ROOT / f'{c}-go' / 'game.js').read_text(encoding='utf-8')
        assert 'if (distEl) { status.appendChild?.(distEl.el); showDist(); }' in js, c
        assert 'if (distEl && Date.now() - distAt > 500) { distAt = Date.now(); showDist(); }' in js, c
        assert f"if (first && doneN === spots.length && WALK && WALK.clearCard) WALK.clearCard(document, '{c}'," in js, c
        assert f"WALK.aboutExtras(document, '{c}', store); WALK.footerPrivacy(document);" in js, c
        assert "readBtn.id = 'readGoal';" in js, c                       # 碧南にも 📖
        css = (ROOT / f'{c}-go' / 'style.css').read_text(encoding='utf-8')
        assert '.bar h1.brand img {\n  max-width: 100%;' in css, c
        assert '#readGoal {' in css, c


def test_hekinan_idle_line_is_about_the_sea_not_paddies():
    src = (ROOT / 'hekinan-go' / 'lines.js').read_text(encoding='utf-8')
    assert 'たんぼの においが' not in src and "'しおの においが するだら'" in src
