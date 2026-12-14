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
  links: p.children.filter(c => c.tag === 'a').map(a => [a.href, a.target, a.className]), afterOk: box.children.indexOf(p) > box.children.indexOf(ok) }));""")
    assert r['again'] is False and r['afterOk'] is True   # 「とじる」を 画面の 外へ 押し出さない
    assert r['t0'] == 'アクセス解析：オン' and r['t1'] == 'アクセス解析：オフ'
    assert r['k1'] == '1' and r['k2'] is None and r['nishioKey'] == 'nsg_noanalytics' and r['dead'] is False
    assert r['links'] == [['https://ricepia.jp/', '_blank', 'shop-link'], ['nishio-go/privacy.html', '_blank', '']]   # UTM なし・別の タブ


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
let prevented = 0; d.ev.keydown({ key: 'Escape', preventDefault() { prevented++; } }); out.esc = !doc.getElementById('walkClear') && prevented === 1;
W.clearCard(doc, 'hekinan', { total: 24 }); doc.getElementById('walkClear').all().find(c => c.tag === 'button').ev.click(); out.closed = !doc.getElementById('walkClear');
console.log(JSON.stringify(out));""")
    assert r['first'] is True and r['again'] is False and r['role'] == 'dialog' and r['n'] == '24 / 24'
    assert r['names'] == ['X で ポスト', 'LINE で おくる', '西尾', '岡崎', '安城', '蒲郡', '高浜', '幸田', 'つくった お米屋さん らいすぴあ']
    assert r['hrefs'][0].startswith('https://twitter.com/intent/tweet?text=') and 'go.ricepia.jp%2Fhekinan-go.html' in r['hrefs'][0]
    assert r['hrefs'][1].startswith('https://social-plugins.line.me/lineit/share?url=')
    assert r['hrefs'][2:8] == ['nishio-go.html', 'okazaki-go.html', 'anjo-go.html', 'gamagori-go.html', 'takahama-go.html', 'kota-go.html']
    assert r['hrefs'][8] == 'https://ricepia.jp/'
    assert r['blank'] is True and r['closed'] is True and r['esc'] is True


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
        assert "document.querySelector?.('label[for=\"destination\"]')?.appendChild(distEl.el);" in js, c   # 案内の 文を 2行に しない
        assert 'if (distEl && Date.now() - distAt > 500) { distAt = Date.now(); showDist(); }' in js, c
        assert 'WALK.clearCard(' in js and js.count('WALK.clearCard(') == 1 and "WALK.clearButton(document, status, '🎉 おいわいを 見る', () => WALK.clearCard(document, '" + c + "'," in js, c   # 押した とき だけ 開く
        assert f"WALK.aboutExtras(document, '{c}', store); WALK.footerPrivacy(document);" in js, c
        assert "readBtn.id = 'readGoal';" in js, c                       # 碧南にも 📖
        css = (ROOT / f'{c}-go' / 'style.css').read_text(encoding='utf-8')
        assert '.bar h1.brand img {\n  max-width: 100%;' in css, c
        assert '#readGoal {' in css, c


def test_hekinan_idle_line_is_about_the_sea_not_paddies():
    src = (ROOT / 'hekinan-go' / 'lines.js').read_text(encoding='utf-8')
    assert 'たんぼの においが' not in src and "'しおの においが するだら'" in src


VM = r"""
const fs = require('fs'), vm = require('vm');
const CITY = process.argv[1], LINES = process.argv[2];
const flush = async () => { for (let i = 0; i < 10; i++) await new Promise(r => setImmediate(r)); };
const made = [];
class El {
  constructor(tag) { this.tag = tag; this.children = []; this.textContent = ''; this.className = ''; this.disabled = false; this.hidden = false; this.ev = {}; this.attrs = {};
    this.classList = { add() {}, remove() {}, toggle() {} }; made.push(this); }
  appendChild(c) { this.children.push(c); return c; } setAttribute(k, v) { this.attrs[k] = v; } addEventListener(k, f) { this.ev[k] = f; }
  get outerHTML() { return '<' + this.tag + '>' + (this.children.length ? this.children.map(c => c.outerHTML).join('') : this.textContent) + '</' + this.tag + '>'; }
}
const destination = new El('select'); destination.options = []; destination.value = ''; destination.add = function (o) { this.options.push(o); };
let readBtn = null; destination.after = el => { readBtn = el; };
const pxInfo = new El('div'); pxInfo.hidden = true; const pxInfoBody = new El('div');
const status = new El('p'); let clearBtn = null; status.after = el => { if (el.id === 'walkClearOpen') clearBtn = el; };
const els = { destination, walkStatus: status, toast: new El('div'), komeTalk: new El('p'), pxInfo, pxInfoBody };
const mem = new Map();
const win = { localStorage: { getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, v), removeItem: k => mem.delete(k) },
  NSG_EDITION: { center: [1, 1], region: { rings: [[[0, 0], [0, 10], [10, 10], [10, 0]]], bbox: {} } } };
win[LINES] = { loading: 'LOADING', failed: 'FAILED', done: 'DONE', retry: 'RETRY', goal: n => 'GOAL ' + n, arrive: n => 'ARRIVE ' + n, idle: ['x'], howto: [], festival: () => '', festivalNow: () => '', festivalHere: () => '' };
const SPOTS = process.env.CITY_SPOTS ? JSON.parse(process.env.CITY_SPOTS) : { spots: [{ id: 's1', name: 'いち', lat: 1.002, lng: 1, desc: 'いちの 説明' }, { id: 's2', name: 'に', lat: 1.004, lng: 1 }] };
const document = { title: 'T｜x', body: null, activeElement: null, getElementById: id => els[id] || null, querySelectorAll: () => [], querySelector: () => null, createElement: t => new El(t), createTextNode: t => ({ textContent: t }) };
const ctx = vm.createContext({ window: win, console, URL, document, AbortController, Date, fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve(SPOTS) }),
  Option: class { constructor(name, id) { this.textContent = name; this.value = id; } }, setInterval: () => 0, setTimeout: () => 0, clearTimeout: () => {} });
vm.runInContext(fs.readFileSync('nishio-go/edition-walk.js', 'utf8'), ctx);
const out = { before: readBtn ? null : 'no button yet' };
vm.runInContext(fs.readFileSync(CITY + '-go/game.js', 'utf8'), ctx);
out.disabledWhileLoading = readBtn && readBtn.disabled;
(async () => {
  await flush();
  const G = win.nishioGo;
  if (process.env.CITY_SPOTS) { const g = G.guide; out.status = status.textContent; G.moveTo(g.lat, g.lng); out.first = g.id; out.arrived = G.checkinSpot(g.id); out.next = G.guide && G.guide.id; console.log(JSON.stringify(out)); return; }
  out.goal = G.guide && G.guide.id; out.disabledWithGoal = readBtn.disabled; out.clearHiddenAtStart = clearBtn && clearBtn.hidden;
  readBtn.ev.click(); out.opened = pxInfo.hidden === false && /いちの 説明/.test(pxInfoBody.innerHTML || ''); pxInfo.hidden = true;
  const dist = made.find(e => e.className === 'walk-dist'); out.dist0 = dist && dist.textContent;
  for (const s of G.spots) { G.moveTo(s.lat, s.lng); if (G.guide && G.guide.id !== s.id) { destination.value = s.id; destination.ev.change(); } out['arrive_' + s.id] = G.checkinSpot(s.id); }
  out.done = !G.guide; out.status = status.textContent; out.disabledWhenDone = readBtn.disabled; out.clearShownWhenDone = clearBtn && clearBtn.hidden === false;
  out.noDialogByItself = !made.some(e => e.id === 'walkClear'); out.infoStillHidden = pxInfo.hidden; out.distDone = dist && dist.textContent;
  console.log(JSON.stringify(out));
})().catch(e => { console.error(e); process.exit(1); });
"""


def vm_city(city, lines):
    out = subprocess.run(['node', '-e', VM, city, lines], cwd=ROOT, capture_output=True, text=True, timeout=30)
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout)


def test_cities_read_button_and_celebration_behave():
    for city, lines in (('hekinan', 'HEKINAN_LINES'), ('anjo', 'ANJO_LINES'), ('okazaki', 'OKAZAKI_LINES')):
        r = vm_city(city, lines)
        assert r['disabledWhileLoading'] is True, city           # 名所が 来る 前は 📖 を 押せない
        assert r['goal'] and r['disabledWithGoal'] is False and r['opened'] is True, city
        assert r['dist0'].startswith('あと '), city              # 残りの 距離が 出て いる
        assert r['clearHiddenAtStart'] is True, city
        assert r['arrive_f-s1'] is True and r['arrive_f-s2'] is True and r['done'] is True, city
        assert r['disabledWhenDone'] is True, city               # ぜんぶ めぐった あとは 📖 を 押せない
        assert r['clearShownWhenDone'] is True, city             # 「おいわいを 見る」が 出る
        assert r['noDialogByItself'] is True and r['infoStillHidden'] is True, city   # 着いた だけ では 窓は 開かない
        assert r['distDone'] == '', city


def test_shop_click_is_counted_only_for_the_shop_site():
    src = (ROOT / 'nishio-go' / 'analytics.js').read_text(encoding='utf-8')
    assert "if (host === 'ricepia.jp' || host === 'www.ricepia.jp') window.nsgTrack('shop_link'" in src
    assert "if (/ricepia\\.jp/.test(a.href)) window.nsgTrack('shop_link'" not in src
    r = subprocess.run(['node', '-e', """const H = u => new URL(u, 'https://go.ricepia.jp/anjo-go.html').hostname; const is = u => H(u) === 'ricepia.jp' || H(u) === 'www.ricepia.jp';
console.log(JSON.stringify(['https://ricepia.jp/', 'nishio-go/privacy.html', 'hekinan-go.html', 'https://twitter.com/intent/tweet?url=https%3A%2F%2Fgo.ricepia.jp%2Fanjo-go.html', 'https://go.ricepia.jp/nishio-go.html'].map(is)));"""], capture_output=True, text=True, timeout=30)
    assert json.loads(r.stdout) == [True, False, False, False, False]


def test_privacy_page_tells_city_players_where_the_switch_is():
    page = (ROOT / 'nishio-go' / 'privacy.html').read_text(encoding='utf-8')
    assert '「あそびかた」の下の「アクセス解析：オン／オフ」' in page
