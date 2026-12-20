"""きれはし：きろくの帯を、タイトルの絵の順にもどす。

ポイント・カード・ゴール・行き先・nsg_state は変えない。絵は logo-title.svg だけ。
"""
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JS = ROOT / "nishio-go" / "ai-kirehashi.js"
HTML = (ROOT / "nishio-go.html").read_text(encoding="utf-8")
SRC = JS.read_text(encoding="utf-8")

# きれはしを足す前の遅延一覧。この順は変えない。
PREVIOUS = [
    "komebanashi", "michikusa", "otomo", "nimotsu", "yume", "deai", "kobore", "otedama", "kasa", "meguri",
    "tsun", "kage", "nedoko", "yuami", "horidashi", "chasetsu", "shimatabi", "isshiki", "chochinyoru", "hazusanpo",
    "kawabe", "tombolo", "mangekyo", "youkoso", "shirushi", "monosashi", "okaeri", "furusato", "jokamachi",
    "chatsumi", "tsutsumi", "kiri", "shopmap", "shomai", "idlecard",
    "movie", "dots", "photodots", "dotlike", "godot-field", "gotouchi-cards",
]
# 10機能を 同時に 読む。前の 並びは そのまま、うしろに この 順で 足す。
AI_TAIL = [
    "ai-narabe", "ai-mekubase", "ai-sakimawari", "ai-kotoba", "ai-kotoba-btn",
    "ai-kangaeru", "ai-aizuchi", "ai-sanpocho", "ai-kirehashi", "ai-otetsudai", "ai-shiori",
]


def lazy_names():
    m = re.search(r"var files = \[([^\]]*)\]", HTML)
    assert m, "遅延一覧が無い"
    return re.findall(r'"([a-z0-9-]+)"', m.group(1))


def test_lazy_list_appends_only_kirehashi():
    names = lazy_names()
    assert [n for n in names if n not in AI_TAIL] == PREVIOUS
    assert [n for n in names if n in AI_TAIL] == AI_TAIL
    assert names.count("ai-kirehashi") == 1
    assert JS.is_file()


def test_source_stays_inside_the_rules():
    assert "nsg_state" not in SRC
    assert "nsg_puzzle" not in SRC
    assert "aria-live" not in SRC
    assert "fetch(" not in SRC
    assert "XMLHttpRequest" not in SRC
    assert "WebSocket" not in SRC
    assert "sendBeacon" not in SRC
    assert not re.search(r"https?:", SRC)
    assert "prefers-reduced-motion:reduce" in SRC.replace(" ", "")
    assert "animation:none" in SRC.replace(" ", "")
    assert "transition:none" in SRC.replace(" ", "")
    assert "min-height:44px" in SRC
    assert "🧩 きれはし" in SRC
    assert "そろった" in SRC
    assert "panel-log" in SRC
    imgs = set(re.findall(r"[\w./-]+\.(?:svg|png|webp|jpe?g|gif)", SRC))
    assert imgs == {"nishio-go/logo-title.svg"}
    assert re.findall(r"setItem\(\s*([^,)]+)", SRC) == ["KEY", "PLAY"]
    assert re.findall(r"getItem\(\s*([^,)]+)", SRC) == ["KEY", "PLAY", "PLAY"]
    for word in ["最高", "No.1", "日本一", "一番", "任天堂", "カービィ", "Kirby"]:
        assert word not in SRC
    settings = HTML.split('id="panel-settings"', 1)[1].split("</section>", 1)[0]
    assert "kire" not in settings and "きれはし" not in settings
    assert 'id="kireOpen"' not in HTML  # 入口は遅延の js がきろくへ足す。せっていには足さない


def test_play_solves_and_saves_only_its_key():
    script = r"""
const assert = require('node:assert/strict');
const api = require('./nishio-go/ai-kirehashi.js');
assert.ok(api.N >= 4 && api.N <= 6);
assert.equal(api.KEY, 'nsg_ai_kirehashi');
assert.equal(api.SRC, 'nishio-go/logo-title.svg');
assert.match(api.CSS, /prefers-reduced-motion:\s*reduce/);
assert.match(api.CSS, /animation:\s*none/);
assert.match(api.CSS, /transition:\s*none/);
assert.match(api.CSS, /min-height:44px/);
assert.match(api.CSS, /overflow:auto/);
assert.doesNotMatch(api.CSS, /aria-live/);

function isPerm(a) {
  return a.length === api.N && a.slice().sort((x, y) => x - y).every((v, i) => v === i);
}
for (let i = 0; i < 40; i++) {
  const a = api.shuffle(api.N, Math.random);
  assert.ok(isPerm(a));
  assert.equal(api.isSolved(a), false);
}
assert.deepEqual(api.shuffle(5, () => 0.999999), [1, 0, 2, 3, 4]);
assert.equal(api.isSolved(api.shuffle(5, () => 0)), false);

function memStore(seed) {
  const m = Object.assign({}, seed || {});
  const calls = [];
  return {
    mem: m, calls,
    getItem(k) { calls.push(['get', k]); return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
    setItem(k, v) { calls.push(['set', k]); m[k] = String(v); },
    removeItem(k) { calls.push(['del', k]); delete m[k]; }
  };
}
assert.equal(api.readSolved(null), 0);
assert.equal(api.readSolved(memStore()), 0);
assert.equal(api.readSolved(memStore({ nsg_ai_kirehashi: '{' })), 0);
assert.equal(api.readSolved(memStore({ nsg_ai_kirehashi: '[]' })), 0);
assert.equal(api.readSolved(memStore({ nsg_ai_kirehashi: '{"v":2,"solved":1}' })), 0);
assert.equal(api.readSolved(memStore({ nsg_ai_kirehashi: '{"v":1,"solved":0}' })), 0);
assert.equal(api.readSolved(memStore({ nsg_ai_kirehashi: '{"v":1,"solved":1}' })), 1);
assert.equal(api.readSolved({ getItem() { throw new Error('broken'); } }), 0);
const wrote = memStore({ nsg_state: '{"pts":3}', nsg_state_demo: 'keep', 'nsg_puzzle_v1:nishio': '[]' });
api.writeSolved(wrote);
assert.equal(wrote.mem.nsg_state, '{"pts":3}');
assert.equal(wrote.mem.nsg_state_demo, 'keep');
assert.equal(wrote.mem['nsg_puzzle_v1:nishio'], '[]');
assert.deepEqual(JSON.parse(wrote.mem.nsg_ai_kirehashi), { v: 1, solved: 1 });
assert.deepEqual(wrote.calls.map(c => c[0] + ':' + c[1]), ['set:nsg_ai_kirehashi']);
assert.doesNotThrow(() => api.writeSolved(null));
assert.doesNotThrow(() => api.writeSolved({ setItem() { throw new Error('full'); } }));

function el(tag) {
  const node = {
    tagName: String(tag).toUpperCase(), id: '', className: '', hidden: false, type: '',
    textContent: '', open: false, parentNode: null, childNodes: [], style: {}, attrs: {}, _ls: {}
  };
  node.classList = {
    contains(c) { return node.className.split(/\s+/).filter(Boolean).includes(c); },
    add(c) { if (!node.classList.contains(c)) node.className = (node.className + ' ' + c).trim(); },
    remove(c) { node.className = node.className.split(/\s+/).filter(x => x && x !== c).join(' '); }
  };
  node.getAttribute = (k) => (Object.prototype.hasOwnProperty.call(node.attrs, k) ? node.attrs[k] : null);
  node.setAttribute = (k, v) => { node.attrs[k] = String(v); if (k === 'id') node.id = String(v); };
  node.addEventListener = (ev, fn) => { (node._ls[ev] = node._ls[ev] || []).push(fn); };
  node.click = () => { (node._ls.click || []).forEach(fn => fn({ type: 'click', target: node })); };
  node.appendChild = (ch) => { ch.parentNode = node; node.childNodes.push(ch); return ch; };
  node.insertBefore = (ch, ref) => {
    ch.parentNode = node;
    const i = ref ? node.childNodes.indexOf(ref) : -1;
    if (i < 0) node.childNodes.push(ch); else node.childNodes.splice(i, 0, ch);
    return ch;
  };
  node.removeChild = (ch) => {
    const i = node.childNodes.indexOf(ch);
    if (i >= 0) node.childNodes.splice(i, 1);
    ch.parentNode = null;
    return ch;
  };
  Object.defineProperty(node, 'children', { get() { return node.childNodes.slice(); } });
  Object.defineProperty(node, 'firstChild', { get() { return node.childNodes[0] || null; } });
  Object.defineProperty(node, 'nextSibling', { get() {
    if (!node.parentNode) return null;
    const s = node.parentNode.childNodes;
    return s[s.indexOf(node) + 1] || null;
  }});
  node.focus = () => {};
  node.querySelector = (sel) => queryAll(node, sel)[0] || null;
  node.querySelectorAll = (sel) => queryAll(node, sel);
  return node;
}
function walk(root, acc) {
  acc = acc || [];
  for (const ch of root.childNodes || []) { acc.push(ch); walk(ch, acc); }
  return acc;
}
function matches(node, sel) {
  const notIds = [...sel.matchAll(/:not\(#([\w-]+)\)/g)].map(m => m[1]);
  if (notIds.includes(node.id)) return false;
  if (sel.includes(':not([hidden])') && node.hidden) return false;
  if (/^[a-z][a-z0-9]*$/i.test(sel)) return node.tagName === sel.toUpperCase();
  if (sel.startsWith('dialog')) return node.tagName === 'DIALOG' && !!node.open;
  const cls = sel.match(/^\.([\w-]+)/);
  if (cls && !node.classList.contains(cls[1])) return false;
  const role = sel.match(/\[role="([^"]+)"\]/);
  if (role && node.getAttribute('role') !== role[1]) return false;
  if (!cls && !role) return false;
  return true;
}
function queryAll(root, sel) {
  const parts = sel.split(',').map(s => s.trim()).filter(Boolean);
  return walk(root).filter(node => parts.some(p => matches(node, p)));
}
function makeDoc(opt) {
  opt = opt || {};
  const head = el('head'), body = el('body');
  const doc = {
    readyState: opt.readyState || 'complete', head, body,
    createElement: (t) => el(t),
    getElementById(id) { return walk(head).concat(walk(body)).find(e => e.id === id) || null; },
    querySelector: (sel) => queryAll(body, sel)[0] || null,
    querySelectorAll: (sel) => queryAll(body, sel)
  };
  const intro = el('div'); intro.id = 'intro'; intro.hidden = !!opt.introHidden;
  body.appendChild(intro);
  if (!opt.noBoot) {
    const boot = el('div'); boot.id = 'bootCover'; if (opt.bootOff) boot.className = 'off';
    body.appendChild(boot);
  }
  const panel = el('section'); panel.id = 'panel-log'; panel.className = 'panel'; panel.hidden = false;
  const h2 = el('h2'); h2.textContent = 'きろく'; panel.appendChild(h2); body.appendChild(panel);
  if (opt.reward) { const r = el('div'); r.id = 'reward'; r.className = 'show'; body.appendChild(r); }
  if (opt.howto) { const h = el('div'); h.id = 'howto'; h.hidden = false; h.setAttribute('role', 'dialog'); body.appendChild(h); }
  if (opt.album) { const a = el('section'); a.id = 'panel-album'; a.className = 'panel'; a.hidden = false; body.appendChild(a); }
  if (opt.medashi) { const m = el('div'); m.className = 'medashi'; m.hidden = false; body.appendChild(m); }
  return doc;
}
function solve(doc) {
  let guard = 0;
  const board = () => doc.getElementById('kireBoard');
  while (board() && [...board().children].length && guard++ < 40) {
    const strips = [...board().children];
    const order = strips.map(s => {
      const img = s.querySelector('img');
      assert.equal(img.getAttribute('src'), 'nishio-go/logo-title.svg');
      return Number(s.getAttribute('data-piece'));
    });
    if (order.every((v, i) => v === i)) return order;
    const slot = order.findIndex((v, i) => v !== i);
    const from = order.indexOf(slot);
    strips[from].click();
    [...board().children][slot].click();
  }
  return null;
}

const blocked = makeDoc({ introHidden: false });
const early = api.attach(blocked, memStore());
assert.equal(api.busy(blocked), true);
assert.equal(early.open(), false);
assert.equal(blocked.getElementById('kireWin').hidden, true);
assert.equal(blocked.getElementById('kireOpen').textContent, '🧩 きれはし');
assert.ok(blocked.getElementById('kireOpen').style.minHeight === '44px');

assert.equal(api.busy(makeDoc({ readyState: 'loading', introHidden: true, bootOff: true })), true);
assert.equal(api.busy(makeDoc({ introHidden: true })), true); // 読みこみの題字がまだある
assert.equal(api.busy(makeDoc({ introHidden: true, bootOff: true })), false);
assert.equal(api.busy(makeDoc({ introHidden: true, noBoot: true, reward: true })), true);
assert.equal(api.busy(makeDoc({ introHidden: true, noBoot: true, howto: true })), true);
assert.equal(api.busy(makeDoc({ introHidden: true, noBoot: true, album: true })), true);

const st = memStore({ nsg_state: '{"pts":9}', 'nsg_puzzle_v1:nishio': '["a"]' });
const doc = makeDoc({ introHidden: true, bootOff: true });
const ui = api.attach(doc, st);
assert.equal(ui.open(), true);
assert.equal(doc.getElementById('kireWin').hidden, false);
assert.equal(doc.getElementById('kireDone').hidden, true);
assert.equal(st.calls.filter(c => c[0] === 'set').length, 0);
const strips = [...doc.getElementById('kireBoard').children];
assert.equal(strips.length, api.N);
for (const s of strips) {
  assert.equal(s.style.minHeight, '44px');
  assert.equal(s.style.height, '44px');
  assert.equal(s.querySelector('img').getAttribute('src'), 'nishio-go/logo-title.svg');
  assert.equal(s.getAttribute('aria-live'), null);
}
assert.match(doc.getElementById('kireStyle').textContent, /prefers-reduced-motion:\s*reduce/);
assert.equal(api.busy(doc), false);
ui.guard();
assert.equal(doc.getElementById('kireWin').hidden, false);

const doneOrder = solve(doc);
assert.ok(doneOrder && doneOrder.every((v, i) => v === i));
assert.equal(doc.getElementById('kireDone').hidden, false);
assert.equal(doc.getElementById('kireDone').textContent, 'そろった');
assert.equal(doc.getElementById('kireAgain').hidden, false);
assert.deepEqual(JSON.parse(st.mem.nsg_ai_kirehashi), { v: 1, solved: 1 });
assert.equal(st.mem.nsg_state, '{"pts":9}');
assert.equal(st.mem['nsg_puzzle_v1:nishio'], '["a"]');
assert.ok(st.calls.every(c => c[1] === 'nsg_ai_kirehashi' || c[1] === 'nsg_ai_kire_play'));
assert.equal(JSON.parse(st.mem.nsg_ai_kire_play).v, 1);
assert.ok(JSON.parse(st.mem.nsg_ai_kire_play).best > 0);
assert.ok(!st.calls.some(c => c[0] === 'del'));

const med = el('div'); med.className = 'medashi'; med.hidden = false; doc.body.appendChild(med);
ui.guard();
assert.equal(doc.getElementById('kireWin').hidden, true);

const boom = { getItem() { throw new Error('no'); }, setItem() { throw new Error('no'); } };
const doc2 = makeDoc({ introHidden: true, noBoot: true });
assert.doesNotThrow(() => {
  const ui2 = api.attach(doc2, boom);
  assert.equal(ui2.open(), true);
  solve(doc2);
});
assert.equal(doc2.getElementById('kireDone').hidden, false);
assert.equal(doc2.getElementById('kireDone').textContent, 'そろった');
console.log('ok');
"""
    r = subprocess.run(["node", "-e", script], cwd=ROOT, capture_output=True, text=True, timeout=30)
    assert r.returncode == 0, r.stderr[-2000:] or r.stdout[-2000:]
    assert "ok" in r.stdout


def test_script_parses():
    subprocess.run(["node", "--check", str(JS)], cwd=ROOT, check=True)
