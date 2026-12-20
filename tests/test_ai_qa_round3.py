"""Phase 3 Round 3：10機能の 連携。

さんぽ帳は たしかめ算・きれはし・おてつだいを その日の 記録に 足す。
かるい ことばが ある ときは 案内を 短く する。ことばの ボタンから 3つに 届く。
お米の ひと言は、席を 取り、8秒 あける。
"""
import json
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

NODE = r"""
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const root = process.argv[1];
function load(name, extra) {
  const sb = Object.assign({
    console, Math, JSON, Object, Array, Number, String, parseInt, parseFloat, isFinite,
    setTimeout() { return 1; }, clearTimeout() {}, setInterval() { return 1; }, clearInterval() {}
  }, extra || {});
  sb.globalThis = sb;
  sb.window = sb;
  sb.global = sb;
  vm.runInNewContext(fs.readFileSync(root + '/nishio-go/' + name, 'utf8'), sb, { filename: name });
  return sb;
}

const bag = { nsg_state: '{"visits":{}}' };
const wrote = [];
const storage = {
  getItem(k) { return Object.prototype.hasOwnProperty.call(bag, k) ? bag[k] : null; },
  setItem(k, v) { wrote.push(k); if (k === 'nsg_state') throw new Error('state write'); bag[k] = String(v); }
};
const san = load('ai-sanpocho.js', { localStorage: storage });
const S = san.NISHIO_AI_SANPOCHO;
const today = '2026-12-20';
assert.strictEqual(JSON.stringify(S.summary(null, [], null, today).lines), JSON.stringify(['これから はじめよう']));
assert.strictEqual(S.note('narabe', today), true);
assert.strictEqual(S.note('narabe', today), false);
assert.strictEqual(S.note('nope', today), false);
assert.strictEqual(S.note('kire', today), true);
assert.strictEqual(S.note('tetsudai', today), true);
const start = S.summary(null, [], null, today).lines;
assert.strictEqual(start[0], 'これから はじめよう');
assert.ok(start.indexOf('たしかめ算 できた') > 0);
assert.ok(start.indexOf('きれはし もどした') > 0);
assert.ok(start.indexOf('おてつだい みた') > 0);
const saved = S.dismiss(storage, today);
assert.strictEqual(JSON.stringify(saved), JSON.stringify({ v: 1, closedDay: today }));
assert.ok(bag.nsg_ai_sanpo_note && bag.nsg_ai_sanpo_note.indexOf('narabe') > 0);
assert.ok(wrote.indexOf('nsg_state') < 0);
assert.strictEqual(bag.nsg_state, '{"visits":{}}');

const lead = { textContent: 'タップで 入れかえ' };
const title = { textContent: '🤔 かんがえる なぞなぞ' };
const btn = {
  textContent: 'きろくを ひらく', hidden: true,
  getAttribute(k) { return { 'data-full': 'きろくを ひらく', 'data-easy': 'きろく' }[k] || null; }
};
const kotobaDoc = {
  readyState: 'complete', hidden: false,
  getElementById(id) {
    if (id === 'aiNarabeLead') return lead;
    if (id === 'aiKanTitle') return title;
    return null;
  },
  querySelectorAll(sel) { return sel === '#nsgAiKotoba .kb-act' ? [btn] : []; },
  querySelector() { return null; },
  createElement() { return { textContent: '', appendChild() {} }; },
  addEventListener() {},
  head: { appendChild() {} },
  documentElement: { appendChild() {} }
};
const ko = load('ai-kotoba.js', { document: kotobaDoc, localStorage: { getItem() { return null; }, setItem() {} } });
assert.strictEqual(ko.nsgAiKotoba.more(), false);
assert.ok(ko.nsgAiKotoba.text('narabe').length < ko.nsgAiKotoba.line('narabe').long.length);
ko.nsgAiKotoba.place();
assert.strictEqual(lead.textContent, 'タップで いれかえ');
assert.strictEqual(title.textContent, '🤔 なぞなぞ');
assert.strictEqual(btn.textContent, 'きろく');

const saki = load('ai-sakimawari.js');
assert.strictEqual(saki.nsgAiSakimawari.line('西尾城跡'), '🍚 つぎは 西尾城跡 を 見に行く？');
saki.nsgAiKotoba = { more() { return false; } };
assert.strictEqual(saki.nsgAiSakimawari.line('西尾城跡'), '🍚 西尾城跡？');
saki.nsgAiKotoba = { more() { return true; } };
assert.strictEqual(saki.nsgAiSakimawari.line('西尾城跡'), '🍚 つぎは 西尾城跡 を 見に行く？');

const kb = load('ai-kotoba-btn.js');
const labels = kb.nsgAiKotobaBtn.ACTIONS.map((a) => a.label);
assert.strictEqual(JSON.stringify(labels.slice(0, 4)), JSON.stringify(['きろくを ひらく', 'アルバムを ひらく', 'せっていを ひらく', 'いまの 場所の まわり']));
assert.strictEqual(JSON.stringify(labels.slice(4)), JSON.stringify(['さんぽ帳', 'きれはし', 'おてつだい']));

let now = 50000;
function FakeDate() { return new Date(); }
FakeDate.now = () => now;
const nodes = {};
function fakeEl() {
  const node = {
    id: '', hidden: false, style: {}, attrs: {}, text: '', className: '', children: [],
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k]; },
    appendChild(c) { this.children.push(c); if (c.id) nodes[c.id] = c; return c; }
  };
  Object.defineProperty(node, 'textContent', { get() { return this.text; }, set(v) { this.text = String(v); } });
  return node;
}
const intro = fakeEl();
intro.id = 'intro';
intro.hidden = true;
const px = fakeEl();
px.id = 'pxView';
px.getBoundingClientRect = () => ({ left: 0, top: 40, right: 320, bottom: 500, width: 320, height: 460 });
nodes.intro = intro;
nodes.pxView = px;
const body = fakeEl();
const doc = {
  hidden: false, body, head: fakeEl(),
  getElementById(id) { return nodes[id] || null; },
  querySelector() { return null; },
  createElement() { return fakeEl(); },
  addEventListener() {}
};
body.appendChild = function (c) { if (c.id) nodes[c.id] = c; return c; };
let allow = true;
const claims = [];
const win = {
  document: doc, Date: FakeDate, innerWidth: 320, innerHeight: 568,
  matchMedia() { return { matches: false }; },
  nishioPixel: { roll: { x: 2, y: 3 }, tileToClient() { return { x: 120, y: 180 }; }, mapCovered() { return false; } },
  __nsgAiSay: {
    holder() { return allow ? null : 'sakimawari'; },
    claim(kind) { claims.push(kind); return allow; },
    release() {},
    onLose() {}
  },
  setTimeout() { return 1; }, clearTimeout() {}, setInterval() { return 1; }, clearInterval() {},
  addEventListener() {}
};
const ai = load('ai-aizuchi.js', win);
assert.strictEqual(ai.NISHIO_AI_AIZUCHI.cheer('できた'), true);
assert.strictEqual(nodes.nsgAiAizuchi.textContent, 'できた');
assert.strictEqual(nodes.nsgAiAizuchi.attrs['aria-hidden'], 'true');
assert.ok(!nodes.nsgAiAizuchi.attrs['aria-live']);
assert.strictEqual(ai.NISHIO_AI_AIZUCHI.cheer('できた'), false);
now += 8000;
assert.strictEqual(ai.NISHIO_AI_AIZUCHI.cheer('もどった'), true);
allow = false;
now += 8000;
assert.strictEqual(ai.NISHIO_AI_AIZUCHI.cheer('いいね'), false);
assert.ok(claims.indexOf('aizuchi') >= 0);
console.log(JSON.stringify({ ok: true, lines: start.length, labels: labels.length }));
"""


class AiQaRound3Tests(unittest.TestCase):
    def test_links_stay_on_ai_keys_and_share_the_rice(self):
        for name, kind, word in (
            ("ai-narabe.js", "narabe", "できた"),
            ("ai-kirehashi.js", "kire", "もどった"),
            ("ai-otetsudai.js", "tetsudai", "いいね"),
        ):
            src = (ROOT / "nishio-go" / name).read_text(encoding="utf-8")
            self.assertIn("note('" + kind + "')", src)
            self.assertIn("cheer('" + word + "')", src)
            self.assertNotIn("setItem('nsg_state'", src)
            self.assertNotIn('setItem("nsg_state"', src)
        san = (ROOT / "nishio-go" / "ai-sanpocho.js").read_text(encoding="utf-8")
        self.assertIn("nsg_ai_sanpo_note", san)
        self.assertIn("たしかめ算 できた", san)
        btn = (ROOT / "nishio-go" / "ai-kotoba-btn.js").read_text(encoding="utf-8")
        for label in ("さんぽ帳", "きれはし", "おてつだい"):
            self.assertIn(label, btn)
        self.assertIn("#aiSanpocho", btn)
        self.assertIn("#kireOpen", btn)
        self.assertIn("#aiOtetsudai", btn)
        proc = subprocess.run(["node", "-e", NODE, str(ROOT)], capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, proc.stderr)
        last = proc.stdout.strip().splitlines()[-1]
        data = json.loads(last)
        self.assertTrue(data["ok"])
        self.assertEqual(data["labels"], 7)
