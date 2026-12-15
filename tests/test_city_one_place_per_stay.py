# まちの 版（安城・碧南・岡崎）：1つの 場所で 1回に 1枚・何も して いない のに ふえない・アルバムは 同じ 場所を 1ますに
# （店主の 通し遊び 2026-12-12：「同じ 場所の カードが どこまでも 出る」「何も して いない のに カードが 出た」「あそびかたを 開いたら 1枚 ふえた」
#   「駅 0/9 と 駅 15/125 で 数が 合わない」「アルバムが 安城駅 ばかり」）
# gotouchi-cards.js を、にせの 画面（カンバス・時計・タップ）の 上で 本当に 動かして 確かめる（文字の さがし では なく 動き）。
import json
import os
import subprocess
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ADDON = (ROOT / 'nishio-go' / 'gotouchi-cards.js').read_text(encoding='utf-8')

# にせの 画面：1マス = 20px・カンバスは 画面の 左上から 2000×2000px。写真の 緯度・経度を そのまま マスの 場所に 使う。
HARNESS = r'''
let CLOCK = 1000;
const performance = { now: () => CLOCK };
const T = 20, handlers = {}, env = { dialog: null, ready: 'complete', toasts: [] };
function Fake(tag) {
  const kids = {}, cls = new Set(), hs = {};
  const el = { tagName: tag, style: {}, dataset: {}, hidden: false, innerHTML: '', textContent: '', width: 2000, height: 2000, handlers: hs,
    classList: { add: c => cls.add(c), remove: c => cls.delete(c), contains: c => cls.has(c), toggle: (c, on) => (on ? cls.add(c) : cls.delete(c)) },
    setAttribute() {}, appendChild() {}, after() {}, before() {}, remove() {}, focus() {}, click() {},
    addEventListener: (t, f) => { (hs[t] = hs[t] || []).push(f); },
    getContext: () => new Proxy({}, { get: (o, k) => (k in o ? o[k] : () => {}), set: (o, k, v) => { o[k] = v; return true; } }),
    getBoundingClientRect: () => ({ left: 0, top: 0, right: el.rw, bottom: el.rh, width: el.rw, height: el.rh }),
    querySelector: s => (kids[s] = kids[s] || Fake(s)),
    querySelectorAll: s => (s === '.gd-tab' ? ['got', 'meisho', 'book', 'eki', 'all'].map(t => { const k = el.querySelector('tab:' + t); k.dataset.tab = t; return k; }) : []),
    get firstChild() { return el.querySelector(':first'); }, rw: 2000, rh: 2000 };
  return el;
}
const base = Fake('canvas'), made = [];
class Image { constructor() { this.complete = false; this.naturalWidth = 0; } set src(v) { this._s = v; this.complete = true; this.naturalWidth = 8; } get src() { return this._s; } }
const store = {};
const document = { get readyState() { return env.ready; }, hidden: false, head: Fake('head'), body: Fake('body'),
  addEventListener: (t, f) => { (handlers[t] = handlers[t] || []).push(f); },
  createElement: t => { const e = Fake(t); if (t === 'div') { e.rw = 100; e.rh = 140; } made.push(e); return e; },
  getElementById: id => (id === 'pxCanvas' ? base : null),
  querySelector: s => (/role="dialog"/.test(s) ? env.dialog : null) };
const window = { addEventListener() {}, matchMedia: () => ({ matches: false }), innerWidth: 2000, innerHeight: 2000, NSG_EDITION: { id: 'anjo', center: [25, 25] },
  localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
  nishioGo: { inPlay: () => true, toast: t => env.toasts.push(String(t)) },
  nsgEditionPhotoDots: { small: false, config: { citySuffix: '市' }, fileURL: (d, f) => d + 'photodots/' + f,
    matchPhotos: (list, spots, inPlay, day, o) => (o && o.all ? list.map(p => ({ file: p.file, lat: p.lat, lng: p.lng, name: p.name, dx: 0, dy: 0 })) : []),
    nearestPin: (pins, x, y) => { let b = null, bd = Infinity; for (const p of pins || []) { if (!p || !p.tile) continue; const d = (p.tile.x + (p.dx || 0) - x) ** 2 + (p.tile.y + (p.dy || 0) - y) ** 2; if (d < bd) { bd = d; b = p; } } return b; },
    photoPx: () => ({ w: 170, h: 170 }) },
  nishioPixel: { worldMode: false, roll: { x: 25, y: 25 }, riceBox: null, floatText() {}, tileToClient: (x, y) => ({ x: x * T, y: y * T }), toTile: (lat, lng) => ({ x: lng, y: lat }), toLatLng: (x, y) => ({ lat: y, lng: x }) } };
const localStorage = window.localStorage, navigator = {};
let RAF = null;
const requestAnimationFrame = f => { RAF = f; return 1; };
const DATA = {};
const fetch = u => Promise.resolve({ ok: u in DATA, json: () => Promise.resolve(DATA[u]) });
const DAY = Math.floor((Date.now() + 9 * 3600 * 1000) / 86400000);
// 安城駅の 写真 12枚（同じ 1点）・デンパーク 1枚（はなれた 所）・遠くの 2枚（もう 持って いる 1枚・きょうの カードに して おく 1枚）
const LIST = [];
for (let i = 0; i < 12; i++) LIST.push({ file: 'eki' + String(i).padStart(2, '0') + '.png', name: '安城駅', lat: 25, lng: 25, license: 'CC0' });
LIST.push({ file: 'den.png', name: 'デンパーク', lat: 25, lng: 90, license: 'CC0' });
LIST.push({ file: 'far_got.png', name: '本證寺', lat: 900, lng: 900, license: 'CC0' });
LIST.push({ file: 'far_today.png', name: '丈山苑', lat: 950, lng: 950, license: 'CC0' });
DATA['anjo-go/photodots.json'] = LIST; DATA['anjo-go/spots.json'] = { spots: [] };
const seed = got => { store['anjo-go:nsg_gotouchi'] = JSON.stringify({ got, when: {}, cert: 0, today: { day: DAY, files: ['far_today.png'], shown: true } }); };
const tick = async () => { for (let i = 0; i < 6; i++) await new Promise(r => setImmediate(r)); };
// ms ぶん 時計を 進めながら こまを 回す（1こま 50ms）
const run = ms => { for (let t = 0; t < ms; t += 50) { CLOCK += 50; const f = RAF; if (f) f(CLOCK); } };
const G = () => window.nishioGotouchiCards;
const gotN = () => G().state().got.length;
const ekiGot = () => G().state().got.filter(f => /^eki/.test(f)).length;
// 画面に 出て いる 印の うち、まだの 安城駅の カードを 1つ タップ（k 番め）
const tapEki = k => {
  const bs = G().tapBoxes().filter(m => /^eki/.test(m.file) && !G().state().got.includes(m.file));
  if (!bs.length) return false;
  const b = bs[k % bs.length].box, e = { clientX: (b[0] + b[2]) / 2, clientY: (b[1] + b[3]) / 2, target: base, isPrimary: true, pointerType: 'touch', button: 0 };
  for (const h of handlers.pointerdown || []) h(e);
  return true;
};
const stayNow = () => (G().stay ? G().stay() : []);   // いま 止めて いる 場所
const moveTo = (x, y) => { window.nishioPixel.roll = { x, y }; };
'''


def node(body, got='["far_got.png"]', pre=''):
    code = HARNESS + '\nseed(' + got + ');\n' + pre + '\n' + ADDON + '\n(async () => { await tick(); run(300);\n' + body + '\nprocess.exit(0); })().catch(e => { console.error(e); process.exit(1); });'
    fd, tmp = tempfile.mkstemp(suffix='.js')
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as fh:
            fh.write(code)
        r = subprocess.run(['node', tmp], capture_output=True, text=True, timeout=120)
        assert r.returncode == 0, r.stderr[-2000:]
        return json.loads(r.stdout.strip().split('\n')[-1])
    finally:
        os.unlink(tmp)


class MapCardSize(unittest.TestCase):
    # 1マス20px。安城駅の山を除き、米つぶから10マス東に1枚を置く。
    single = """
      LIST.splice(0, 12);
      LIST[0].lng = 35;
      window.nishioPixel.maze = { on: () => true };
    """

    def test_wider_picture_and_tap_at_new_corner(self):
        r = node("""
          const [x,y,u,v] = G().tapBoxes().find(m => m.file === 'den.png').box;
          const tap = (a,b) => {
            for (const f of handlers.pointerdown) f({clientX:a, clientY:b, target:base, isPrimary:true, pointerType:'touch'});
            run(100);
          };
          tap(u+18,y+8);
          const outside = gotN();
          tap(u-3,y+3);
          console.log(JSON.stringify([u-x,v-y,(x+u)/2,v,outside,G().state().got]));
        """, pre=self.single)
        w,h,cx,bottom,outside,got = r
        self.assertGreaterEqual(w, 56)
        self.assertAlmostEqual(h, w * 1.32)
        self.assertEqual([cx,bottom,outside,got], [690,490,1,['far_got.png','den.png']])

    def test_rice_touch_at_new_top_and_no_pickup_outside(self):
        r = node("""
          moveTo(34.5,18); run(300);
          const outside = gotN();
          moveTo(34.5,21); run(300);
          console.log(JSON.stringify([outside,G().state().got]));
        """, pre=self.single)
        self.assertEqual(r, [1,['far_got.png','den.png']])

    def test_tap_inside_wide_card_beats_padding_of_small_neighbor(self):
        picked = node("""
          const boxes = [{file:'wide',box:[0,0,60,79]}, {file:'near',box:[62,32,96,77]}];
          console.log(JSON.stringify(G().tapPick(boxes,59,54)));
        """, pre=self.single)
        self.assertEqual(picked, 'wide')

    def test_packed_cards_keep_their_anchors_and_separate_targets(self):
        r = node("""
          const marks = G().tapBoxes();
          console.log(JSON.stringify(marks.map(({box:[x,y,u,v]}) => [(x+u)/2,v,u-x,v-y])));
        """, pre=self.single + """
          LIST.push({file:'west.png',name:'西',lat:25,lng:33,license:'CC0'},
                    {file:'south.png',name:'南',lat:27.5,lng:35,license:'CC0'});
        """)
        self.assertEqual(sorted((x,y) for x,y,_,_ in r), [(650,490),(690,490),(690,540)])
        for x,y,w,h in r:
            self.assertGreater(w, 30)
            for a,b,u,v in r:
                if (a,b) != (x,y):
                    self.assertTrue(abs(x-a) >= (w+u)/2 or y-h >= b or b-v >= y)


class OnePlacePerStay(unittest.TestCase):
    def test_tapping_the_pile_gives_one_card_of_that_place(self):
        """安城駅の 山を 6回 タップ（4秒 おき）：前は 6枚 ぜんぶ 安城駅。いまは 1枚 だけ で、のこりの タップ には わけを 知らせる"""
        r = node('''
          const seq = [], n0 = gotN(), boxes = G().tapBoxes().length;
          for (let i = 0; i < 6; i++) { tapEki(i); run(4000); seq.push(ekiGot()); }
          console.log(JSON.stringify({ ed: G().edition, n0, boxes, seq, stay: stayNow(), toasts: env.toasts }));''')
        self.assertEqual([r['ed'], r['n0']], ['anjo', 1]); self.assertGreaterEqual(r['boxes'], 6, '印が 出て いる')
        self.assertEqual(r['seq'], [1, 1, 1, 1, 1, 1], 'タップ しても 同じ 場所の 2枚め は 取れない')
        self.assertEqual(r['stay'], ['安城駅'])
        self.assertTrue(r['toasts'] and all('安城駅' in t and '1回に 1枚' in t for t in r['toasts']), '何も 起きない ままに しない')

    def test_leaving_the_pile_and_coming_back_gives_one_more(self):
        r = node('''
          tapEki(0); run(4000); const a = ekiGot();
          moveTo(27, 25); run(4000); tapEki(0); run(4000); const near = ekiGot();   // 2マス 動いた だけ：まだ 山の 中
          moveTo(90, 25); run(4000); const stayFar = stayNow(), den = G().state().got.includes('den.png');   // 山から 出た（デンパークの 所）
          moveTo(25, 25); run(500); tapEki(1); run(4000); const back = ekiGot();   // もどって 来た（足もとの 1枚 か タップの 1枚）
          tapEki(2); run(4000); const again = ekiGot();
          console.log(JSON.stringify({ a, near, stayFar, den, back, again }));''')
        self.assertEqual(r['a'], 1); self.assertEqual(r['near'], 1, '山の 中を 動いた だけ では 取れない')
        self.assertIn('安城駅', r['stayFar'], 'はなれて いる 間も まだ（もどって 来たら）'); self.assertTrue(r['den'], 'ほかの 場所の カードは 取れる')
        self.assertEqual(r['back'], 2, 'もどって 来たら 1枚'); self.assertEqual(r['again'], 2, 'その 回も 1枚 だけ')

    def test_tapping_from_far_away_is_also_one_card(self):
        """山の 外（20マス 先）から 印を タップ：お米は はじめから 山の 外。それでも 1枚 だけ（「はなれたら すぐ 取れる」だと 何枚でも 取れる）"""
        r = node('''
          moveTo(45, 25); run(500); const boxes = G().tapBoxes().filter(m => /^eki/.test(m.file)).length;
          const seq = []; for (let i = 0; i < 4; i++) { tapEki(i); run(4000); seq.push(ekiGot()); }
          moveTo(49, 25); run(2000); tapEki(0); run(4000); seq.push(ekiGot());   // 外を 歩いても 同じ
          moveTo(25, 25); run(500); tapEki(0); run(4000); seq.push(ekiGot());   // 山に 入ったら 1枚
          console.log(JSON.stringify({ boxes, seq }));''')
        self.assertGreaterEqual(r['boxes'], 1, '遠くの 印が 見えて いる')
        self.assertEqual(r['seq'], [1, 1, 1, 1, 1, 2])

    def test_nothing_is_collected_without_input(self):
        """お米が 山の 上に いる まま 40秒 何も しない：前は 3.5秒 ごとに 1枚ずつ ふえた"""
        r = node('''
          run(40000); const idle = gotN();
          moveTo(26.2, 25); run(40000); const moved = ekiGot();   // 1.2マス 動いた（足もとの カードを 1枚）
          console.log(JSON.stringify({ idle, moved }));''')
        self.assertEqual(r['idle'], 1, '何も して いない 間は ふえない')
        self.assertEqual(r['moved'], 1, '動けば 足もとの 1枚（同じ 場所は 1枚 だけ）')

    def test_open_dialog_never_collects(self):
        """「あそびかた」などの 窓（role="dialog"）が 開いて いる 間は、ひとりでに 取らない"""
        r = node('''
          env.dialog = {}; moveTo(26.2, 25); run(20000); const open = gotN();
          env.dialog = null; run(4000); const closed = gotN();
          console.log(JSON.stringify({ open, closed }));''')
        self.assertEqual(r['open'], 1, '窓が 開いて いる 間は ふえない'); self.assertEqual(r['closed'], 2)

    def test_first_gift_waits_for_the_map_and_is_the_only_free_card(self):
        """はじめての 1枚（さわらない 人にも 5秒で）は のこす。数える のは 地図が 出そろって から。その あと 何も しなければ 2枚めは 出ない"""
        r = node('''
          const n0 = gotN(); run(4000); const at4 = gotN(); run(1500); const at5 = gotN(); run(40000); const at45 = gotN();
          console.log(JSON.stringify({ n0, at4, at5, at45 }));''', got='[]')
        self.assertEqual([r['n0'], r['at4'], r['at5']], [0, 0, 1], '5秒で 1枚')
        self.assertEqual(r['at45'], 1, 'その あと 何も しなければ ふえない（前は 14秒で 3枚）')
        # はじめての 1枚 の あと、自分で タップ した 1枚めは 取れる（その 場所は そこで 止まる）
        r = node('''run(6000); const gift = gotN(), giftEki = ekiGot(), stay0 = stayNow(); const seq = []; for (let i = 0; i < 3; i++) { tapEki(i); run(4000); seq.push(ekiGot() - giftEki); }
          console.log(JSON.stringify({ gift, stay0, seq, toasts: env.toasts.length }));''', got='[]')
        self.assertEqual(r['gift'], 1); self.assertEqual(r['stay0'], [], 'ゲームが わたした 1枚 は 数えない')
        self.assertEqual(r['seq'], [1, 1, 1], '自分で 取った 1枚めは 取れる・2枚めから は 止まる'); self.assertGreaterEqual(r['toasts'], 1)
        # 読みこみが 終わる 前は 数えない（地図が 出た とたん に 札が 出て いた）
        r = node('''
          run(8000); const loading = gotN(); env.ready = 'complete'; run(4000); const early = gotN(); run(1500); const due = gotN();
          console.log(JSON.stringify({ loading, early, due }));''', got='[]', pre='env.ready = "loading";')
        self.assertEqual([r['loading'], r['early'], r['due']], [0, 0, 1])
        # いつまでも 読みこみが 終わらない 端末 でも わたす（5秒 + 10秒）
        r = node('''run(14000); const a = gotN(); run(1500); const b = gotN(); console.log(JSON.stringify({ a, b }));''', got='[]', pre='env.ready = "loading";')
        self.assertEqual([r['a'], r['b']], [0, 1])
        # 窓が 開いて いる 間は わたさない
        r = node('''env.dialog = {}; run(9000); const a = gotN(); env.dialog = null; run(4000); const b = gotN(); run(1500); const c = gotN(); console.log(JSON.stringify({ a, b, c }));''', got='[]')
        self.assertEqual([r['a'], r['b'], r['c']], [0, 0, 1])

    def test_touching_the_map_still_gives_the_first_card_at_once(self):
        r = node('''
          const e = { clientX: 300, clientY: 300, target: base, isPrimary: true, pointerType: 'touch', button: 0 };
          for (const h of handlers.pointerdown || []) h(e);
          run(200); console.log(JSON.stringify({ n: gotN() }));''', got='[]')
        self.assertEqual(r['n'], 1, '地図に さわったら すぐ 1枚（店主 2026-12-08）')

    def test_today_card_is_never_blocked(self):
        """きょうの カード（行き先）は、その 場所で もう 1枚 もらって いても 取れる。ふつうの カードは 止まった まま"""
        r = node('''
          moveTo(45, 25); run(500);
          const plain = () => G().state().got.filter(f => /^eki/.test(f) && f !== 'eki11.png').length;
          const b = G().tapBoxes().find(m => /^eki/.test(m.file) && m.file !== 'eki11.png').box;
          for (const h of handlers.pointerdown || []) h({ clientX: (b[0] + b[2]) / 2, clientY: (b[1] + b[3]) / 2, target: base, isPrimary: true, pointerType: 'touch', button: 0 });
          run(4000); const a = plain(), before = G().state().got.includes('eki11.png'), stay = stayNow();
          const ok = G().take('eki11.png'); run(4000);
          console.log(JSON.stringify({ a, before, stay, ok, after: plain() }));''',
                 pre='store["anjo-go:nsg_gotouchi"] = JSON.stringify({ got: ["far_got.png"], when: {}, cert: 0, today: { day: DAY, files: ["eki11.png"], shown: true } });')
        self.assertEqual(r['a'], 1); self.assertFalse(r['before']); self.assertEqual(r['stay'], ['安城駅'])
        self.assertTrue(r['ok'], 'きょうの カード（行き先）は いつも 取れる'); self.assertEqual(r['after'], 1)

    def test_pure_rules(self):
        r = node('''
          const g = G(), pile = [{ tile: { x: 10, y: 10 }, dx: 6, dy: 0, sp: true }, { tile: { x: 10, y: 10 }, dx: 0, dy: 0 }];
          console.log(JSON.stringify({
            key: [g.placeKey({ full: 'A', name: 'A（x）', file: 'f' }), g.placeKey({ name: 'B', file: 'f' }), g.placeKey({ file: 'f' }), g.placeKey(null)],
            next: [g.stayNext(false, false), g.stayNext(false, true), g.stayNext(true, true), g.stayNext(true, false)],
            left: [g.stayLeft(pile, 10, 10, 4), g.stayLeft(pile, 19, 10, 4), g.stayLeft(pile, 20.5, 10, 4), g.stayLeft(pile, 10, 14.5, 4), g.stayLeft([], 0, 0, 4), g.stayLeft([{ tile: null }], 0, 0, 4)],
            blocks: [g.stayBlocks(new Map([['A', false]]), { full: 'A', file: 'f' }), g.stayBlocks(new Set(['A']), { full: 'A', file: 'f' }, f => f === 'f'), g.stayBlocks(new Set(), { full: 'A', file: 'f' }), g.stayBlocks(null, { full: 'A' }), g.stayBlocks(new Set(['A']), null)],
            moved: [g.movedSince(null, 1, 1, 1), g.movedSince({ x: 1, y: 1 }, 1.5, 1, 1), g.movedSince({ x: 1, y: 1 }, 2, 1, 1), g.movedSince({ x: 1, y: 1 }, NaN, 1, 1)],
            idle: [g.giftIdleDue(6000, 500, 0, 5000, 10000), g.giftIdleDue(6000, 500, 900, 5000, 10000), g.giftIdleDue(9000, 500, 4900, 5000, 10000), g.giftIdleDue(9950, 500, 4900, 5000, 10000), g.giftIdleDue(15600, 500, 0, 5000, 10000), g.giftIdleDue(NaN, 0, 0, 5000, 10000)],
            closed: [g.spotClosed({ file: 'a', x: 1, y: 1 }, 'a', 3, 1, 4), g.spotClosed({ file: 'a', x: 1, y: 1 }, 'b', 3, 1, 4), g.spotClosed({ file: 'a', x: 1, y: 1 }, 'a', 9, 1, 4), g.spotClosed(null, 'a', 1, 1, 4)],
            consts: [g.GIFT_IDLE, g.COLLECT_MAX, g.COLLECT_LEAVE] }));''')
        self.assertEqual(r['key'], ['A', 'B', 'f', ''])
        self.assertEqual(r['next'], [False, True, True, 'free'], '外に 出て、もどって 来たら また 取れる')
        self.assertEqual(r['left'], [False, False, True, True, True, True], '広げた 先 からも もとの 1点 からも 4マス より 遠い とき だけ「はなれた」')
        self.assertEqual(r['blocks'], [True, False, False, False, False])
        self.assertEqual(r['moved'], [True, False, True, False])
        self.assertEqual(r['idle'], [False, True, False, True, True, False])
        self.assertEqual(r['closed'], [True, False, False, False])
        self.assertEqual(r['consts'], [5000, 3, 4], 'さわらない 人への 5秒・1回に 3枚 まで・4マス は 変えない')


class CityAlbum(unittest.TestCase):
    GOT = '["eki00.png", "eki01.png", "eki02.png", "eki03.png", "eki04.png", "den.png"]'
    OPEN = '''
      G().open(); const dex = made.find(e => e.id === 'gcDex'), grid = dex.querySelector('.gd-grid'), count = s => (grid.innerHTML.match(new RegExp(s, 'g')) || []).length;
      const click = ds => { for (const h of dex.handlers.click || []) h({ target: { closest: () => ({ dataset: ds, classList: { contains: () => false } }) } }); };
    '''

    def test_same_place_is_one_tile_with_a_count(self):
        """あつめた 6枚（安城駅 5・デンパーク 1）：前は 6ます（安城駅が 5ます）。いまは 2ます で、安城駅には ×5"""
        r = node(self.OPEN + '''
          const a = { cells: count('class="gd-cell'), grp: count('gd-grp'), x5: grid.innerHTML.includes('×5'), ekiNames: count('安城駅<br>5枚'), cnt: dex.querySelector('.gd-cnt').textContent };
          click({ place: '安城駅' });
          const b = { cells: count('class="gd-cell'), back: grid.innerHTML.includes('← もどる　安城駅 5枚'), files: count('data-file="eki0') };
          click({ place: '' });
          const c = { cells: count('class="gd-cell') };
          click({ tab: 'all' });
          const d = { cells: count('class="gd-cell'), eki: grid.innerHTML.includes('安城駅<br>5/12枚') };
          console.log(JSON.stringify({ a, b, c, d }));''', got=self.GOT)
        self.assertEqual(r['a']['cells'], 2, '同じ 場所は 1ます'); self.assertEqual(r['a']['grp'], 1); self.assertTrue(r['a']['x5'], '枚数の しるし')
        self.assertEqual(r['a']['ekiNames'], 1); self.assertIn('あつめた 6 / 15枚', r['a']['cnt'], '枚数の 数え方は 変えない')
        self.assertEqual(r['b']['cells'], 5, '押すと 1枚ずつ'); self.assertTrue(r['b']['back']); self.assertEqual(r['b']['files'], 5)
        self.assertEqual(r['c']['cells'], 2, 'もどる')
        self.assertEqual(r['d']['cells'], 4, 'ぜんぶ：15枚 が 4か所'); self.assertTrue(r['d']['eki'])

    def test_tab_and_chip_numbers_say_what_they_count(self):
        r = node(self.OPEN + '''
          const tabs = {}; for (const t of dex.querySelectorAll('.gd-tab')) tabs[t.dataset.tab] = t.textContent;
          console.log(JSON.stringify({ tabs, chips: dex.querySelector('.gd-themes').innerHTML, lab: !G().cityTabLabel ? null : [G().cityTabLabel('eki', {}, { n: 9, doneN: 0 }), G().cityTabLabel('eki', {}, null), G().cityTabLabel('meisho', { meishoN: 248, total: 302 }), G().cityTabLabel('meisho', { meishoN: 233, total: 233 }), G().cityTabLabel('got', {})] }));''', got=self.GOT)
        self.assertEqual(r['tabs']['got'], 'あつめた 6枚'); self.assertEqual(r['tabs']['all'], 'ぜんぶ 15枚')
        self.assertIn('>すべて 6/15<', r['chips'], '「すべて」の 数は 上の「あつめた 6 / 15枚」と 同じ')
        self.assertEqual(r['lab'], ['駅制覇 0/9駅', '', '名所だけ 248枚', '', ''], '駅の 切りかえ は「制覇した 駅の 数」と 分かる 名前')
        import re
        nums = [tuple(map(int, m)) for m in re.findall(r'>[^<>]+ (\d+)/(\d+)</button>', r['chips'])]
        self.assertEqual(nums[0], (sum(a for a, _ in nums[1:]), sum(b for _, b in nums[1:])), '分類の 数を 足すと「すべて」の 数')

    def test_groups_are_pure_and_keep_every_card(self):
        r = node('''
          const cards = [{ file: 'a', full: 'X', disp: 'X' }, { file: 'b', full: 'Y' }, { file: 'c', full: 'X' }, { file: 'd', name: 'Z' }, null, { file: 'e', full: 'X' }];
          console.log(JSON.stringify([G().albumGroups(cards, ['c', 'e']), G().albumGroups(null, null), G().albumGroups(cards, 'x').map(g => g.face)]));''')
        self.assertEqual(r[0], [{'key': 'X', 'name': 'X', 'files': ['a', 'c', 'e'], 'total': 3, 'got': 2, 'face': 'c'}, {'key': 'Y', 'name': 'Y', 'files': ['b'], 'total': 1, 'got': 0, 'face': 'b'}, {'key': 'Z', 'name': 'Z', 'files': ['d'], 'total': 1, 'got': 0, 'face': 'd'}])
        self.assertEqual(r[1], []); self.assertEqual(r[2], ['a', 'b', 'd'])

    def test_real_data_album_is_not_a_wall_of_one_name(self):
        """本物の 台帳：安城駅 15枚・碧南駅 9枚・岡崎城 34枚 を 持って いても、ますは 1つ"""
        for ed, name, n in (('anjo', '安城駅', 15), ('hekinan', '碧南駅', 9), ('okazaki', '岡崎城', 34)):
            data = json.loads((ROOT / (ed + '-go') / 'photodots.json').read_text(encoding='utf-8'))
            code = "const window = { addEventListener() {}, matchMedia: () => ({ matches: false }), NSG_EDITION: { id: '%s' } }, document = { readyState: 'loading', addEventListener() {}, createElement: () => ({ style: {}, classList: { add() {} }, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} }, getElementById: () => null, querySelector: () => null };\nconst localStorage = { getItem: () => null, setItem() {} }, requestAnimationFrame = () => 0, fetch = () => new Promise(() => {});\n" % ed
            code += ADDON + "\nconst G = window.nishioGotouchiCards, cards = G.buildCards(%s, [], { spots: [] });\nconst same = cards.filter(c => G.placeKey(c) === '%s').slice(0, %d).map(c => c.file);\nconst v = G.albumView(cards, same, { tab: 'got' }), gs = G.albumGroups(v.items, same);\nconsole.log(JSON.stringify({ same: same.length, items: v.items.length, groups: gs.length, got: gs[0] && gs[0].got, places: G.albumGroups(cards, same).length, total: cards.length }));" % (json.dumps(data, ensure_ascii=False), name, n)
            fd, tmp = tempfile.mkstemp(suffix='.js')
            try:
                with os.fdopen(fd, 'w', encoding='utf-8') as fh:
                    fh.write(code)
                r = json.loads(subprocess.run(['node', tmp], capture_output=True, text=True, check=True).stdout)
            finally:
                os.unlink(tmp)
            self.assertEqual(r['same'], n, ed); self.assertEqual(r['items'], n, ed + '：カードは 減らさない')
            self.assertEqual(r['groups'], 1, ed + '：1ます'); self.assertEqual(r['got'], n, ed)
            self.assertLess(r['places'], r['total'] / 2, ed + '：ぜんぶ の ますも 半分 より 少ない')


class BigCardAndGetPop(unittest.TestCase):
    """大きな カード（いちばん 近い 写真の カード）と 取った 札：2枚を 同時に 出さない・札の タップは とじる だけ・大きな カードは ✕ で とじられる"""

    def test_big_card_hides_while_the_get_pop_is_shown_and_pop_closes_on_tap(self):
        r = node('''
          moveTo(90, 30); run(600);   // デンパークの カードの 5マス 下：いちばん 近い カードが 大きく 出る
          const before = G().spot() && G().spot().file, n0 = gotN();
          G().take('eki11.png'); run(200);   // 行き先に 着いて 1枚 取った：札が 出る
          const pop = made.find(e => e.id === 'gcGet'), popOn = !!G().pop(), spotWithPop = !!G().spot(), n1 = gotN();
          let stopped = 0; const ev = { clientX: 50, clientY: 70, target: base, isPrimary: true, pointerType: 'touch', button: 0, stopPropagation() { stopped++; } };   // 札の 上を タップ
          for (const h of handlers.pointerdown || []) h(ev);
          for (const h of handlers.click || []) h(ev);
          run(200);
          console.log(JSON.stringify({ before, popOn, spotWithPop, added: n1 - n0, popAfterTap: !!G().pop(), spotAfter: G().spot() && G().spot().file, n2: gotN() - n1, stopped, listeners: Object.keys(pop.handlers).length }));''',
                 pre='store["anjo-go:nsg_gotouchi"] = JSON.stringify({ got: ["far_got.png"], when: {}, cert: 0, today: { day: DAY, files: ["eki11.png"], shown: true } });')
        self.assertEqual(r['before'], 'den.png'); self.assertTrue(r['popOn']); self.assertEqual(r['added'], 1)
        self.assertFalse(r['spotWithPop'], '札が 出て いる 間は 大きな カードを 出さない（2枚 同時に 出て いた）')
        self.assertFalse(r['popAfterTap'], '札の タップは 札を とじる'); self.assertEqual(r['n2'], 0, '札の タップでは 取らない')
        self.assertEqual(r['spotAfter'], 'den.png', '札が 消えたら 大きな カードは もどる')
        self.assertEqual(r['stopped'], 1, '札の 上の タップは 地図の タップに しない（お米を 歩かせない）'); self.assertEqual(r['listeners'], 0, '札 そのもの は さわれない まま')

    def test_big_card_has_a_close_button_that_takes_nothing(self):
        r = node('''
          moveTo(90, 30); run(600);
          const bar = made.find(e => e.id === 'gcSpotBar'), shown = !!(G().spotBar && G().spotBar()), n0 = gotN();
          for (const h of (bar && bar.querySelector('.gs-x').handlers.click) || []) h({});   // ✕
          run(600); const closed = !G().spot(), n1 = gotN();
          moveTo(90, 31); run(600); const stillClosed = !G().spot();   // 1マス 動いた だけ
          moveTo(90, 36); run(600); const back = G().spot() && G().spot().file;   // 4マス より はなれた
          console.log(JSON.stringify({ shown, closed, took: n1 - n0, stillClosed, back, html: bar ? bar.innerHTML : '' }));''')
        self.assertTrue(r['shown'], '大きな カードに とじる 所が ある'); self.assertIn('aria-label="この カードを とじる"', r['html']); self.assertIn('type="button"', r['html'])
        self.assertTrue(r['closed']); self.assertEqual(r['took'], 0, '✕ では 取らない'); self.assertTrue(r['stillClosed'])
        self.assertEqual(r['back'], 'den.png', 'はなれたら また 出る（取れなく しない）')

    def test_tapping_the_big_card_takes_it_and_does_not_walk(self):
        """大きな カードの 絵を タップ：その 1枚を 取る（タップで 取る は のこす）。同じ タップで お米を 歩かせない（前は 歩いて 行き先に 着く ことも あった）"""
        r = node('''
          moveTo(90, 30); run(600); const n0 = gotN();
          let stopped = 0; const ev = { clientX: 50, clientY: 70, target: base, isPrimary: true, pointerType: 'touch', button: 0, stopPropagation() { stopped++; } };
          for (const h of handlers.pointerdown || []) h(ev);
          for (const h of handlers.click || []) h(ev);
          run(200); const got = G().state().got.includes('den.png');
          // 小さな 印の タップは これまでどおり 地図の タップ（取って、そこへ 歩く）
          moveTo(45, 25); run(4000); let stopped2 = 0; const b = G().tapBoxes().find(m => /^eki/.test(m.file)).box, ev2 = { clientX: (b[0] + b[2]) / 2, clientY: (b[1] + b[3]) / 2, target: base, isPrimary: true, pointerType: 'touch', button: 0, stopPropagation() { stopped2++; } };
          for (const h of handlers.pointerdown || []) h(ev2);
          for (const h of handlers.click || []) h(ev2);
          run(200);
          console.log(JSON.stringify({ got, added: gotN() - n0, stopped, stopped2, eki: ekiGot() }));''')
        self.assertTrue(r['got'], 'タップ した 大きな カードは 取れる'); self.assertEqual(r['stopped'], 1, '同じ タップで 歩かせない')
        self.assertEqual(r['stopped2'], 0, '小さな 印の タップは 地図の タップの まま'); self.assertEqual(r['eki'], 1)

    def test_big_card_is_not_shown_for_a_place_already_given(self):
        r = node('''
          run(600); const a = G().spot() && G().spot().file;   // 安城駅の 山の まん中（始まりの 場所）
          tapEki(0); run(200); for (const h of handlers.click || []) h({ clientX: 50, clientY: 70, target: base, stopPropagation() {} }); run(4000);
          console.log(JSON.stringify({ a: /^eki/.test(a || ''), n: ekiGot(), spot: G().spot() && G().spot().file }));''')
        self.assertTrue(r['a']); self.assertEqual(r['n'], 1)
        self.assertIsNone(r['spot'], '1枚 もらった 場所の のこりの カードは 大きく 出さない（押しても 取れない もの を 出さない）')


class NishioUnchanged(unittest.TestCase):
    def test_nishio_keeps_its_rules_and_album(self):
        """西尾は 変えない：同じ 場所の タップ でも これまでどおり 取れる・アルバムは 1枚 1ます"""
        h = HARNESS.replace("NSG_EDITION: { id: 'anjo', center: [25, 25] },", "nishioPhotoDotsMap: null,").replace("DATA['anjo-go/photodots.json'] = LIST; DATA['anjo-go/spots.json'] = { spots: [] };", "DATA['nishio-go/photodots.json'] = LIST; DATA['nishio-go/spots.json'] = { spots: [] };")
        h = h.replace("const seed = got => { store['anjo-go:nsg_gotouchi']", "const seed = got => { store['nsg_gotouchi']")
        h += "\nwindow.nishioPhotoDotsMap = { matchAll: list => list.map(p => ({ file: p.file, lat: p.lat, lng: p.lng, name: p.name })), layoutPins: () => [], nearestPin: window.nsgEditionPhotoDots.nearestPin, photoPx: window.nsgEditionPhotoDots.photoPx, loadLight: (im, f) => { im.src = f; } };\n"
        body = '''
          const seq = []; for (let i = 0; i < 3; i++) { tapEki(i); run(4000); seq.push(ekiGot()); }
          G().open(); const dex = made.find(e => e.id === 'gcDex'), grid = dex.querySelector('.gd-grid');
          const tabs = {}; for (const t of dex.querySelectorAll('.gd-tab')) tabs[t.dataset.tab] = t.textContent;
          console.log(JSON.stringify({ ed: G().edition, seq, stay: stayNow(), cells: (grid.innerHTML.match(/class="gd-cell/g) || []).length, n: gotN(), grp: grid.innerHTML.includes('gd-grp'), all: tabs.all, chips: dex.querySelector('.gd-themes').innerHTML.includes('>すべて<') }));'''
        code = h + '\nseed(["far_got.png"]);\n' + ADDON + '\n(async () => { await tick(); run(300);\n' + body + '\nprocess.exit(0); })().catch(e => { console.error(e); process.exit(1); });'
        fd, tmp = tempfile.mkstemp(suffix='.js')
        try:
            with os.fdopen(fd, 'w', encoding='utf-8') as fh:
                fh.write(code)
            p = subprocess.run(['node', tmp], capture_output=True, text=True, timeout=120)
            self.assertEqual(p.returncode, 0, p.stderr[-1500:])
            r = json.loads(p.stdout.strip().split('\n')[-1])
        finally:
            os.unlink(tmp)
        self.assertEqual(r['ed'], ''); self.assertEqual(r['stay'], [])
        self.assertGreaterEqual(r['seq'][-1], 3, '西尾：タップ した カードは これまでどおり 取れる')
        self.assertEqual(r['cells'], r['n'], '西尾：1枚 1ます'); self.assertFalse(r['grp']); self.assertTrue(r['chips'], '西尾：「すべて」は そのまま')


class FirstThreeStamps(unittest.TestCase):
    def test_only_first_card_from_each_place_gets_a_stamp(self):
        for files, count in [('["eki00.png","eki01.png","unknown"]', 1), (CityAlbum.GOT, 2),
                             ('["eki00.png","den.png","far_got.png","far_today.png"]', 3)]:
            html = node(CityAlbum.OPEN + """
              console.log(JSON.stringify(dex.querySelector('.gd-stamps').innerHTML));""", got=files,
              pre="DATA['anjo-go/spots.json'].spots = LIST.map(p => ({name:p.name}));")
            self.assertEqual(html.count('class="gd-ink"'), count)
            self.assertEqual(html.count('class="gd-blank"'), 3-count)
            self.assertIn('安城駅', html)
            self.assertNotIn('eki01.png', html)
            self.assertNotIn('far_today.png', html)
            self.assertEqual('安城めぐり 達成！' in html, count == 3)


if __name__ == '__main__':
    unittest.main()


EV = "{ clientX: %s, clientY: %s, target: base, isPrimary: true, pointerType: 'touch', button: 0, stopPropagation() { stopped++; } }"
TODAY_EKI = 'store["anjo-go:nsg_gotouchi"] = JSON.stringify({ got: ["far_got.png"], when: {}, cert: 0, today: { day: DAY, files: ["eki11.png"], shown: true } });'


class TapThatEarnsACardStillWalks(unittest.TestCase):
    """カードを もらう タップ（はじめての 1枚・小さな 印）は、その タップで 出た 札が 指の 下に 来ても 地図の タップの まま（お米が 歩く・札は すぐ 消えない）。
    指を 置いて から click まで に こまが 1つ 回る（本物の 指は 0.1秒 ほど）。止めて よい のは、指を 置いた とき もう 出て いた 札の 上の タップ だけ"""

    def test_first_touch_gift_pop_under_the_finger_does_not_swallow_the_tap(self):
        r = node('''
          const sp = made.find(e => e.id === 'gcSpot'); if (sp) sp.rw = 0;   // 大きな カードは 出て いない もの と する（札 だけ を 見る）
          let stopped = 0; const ev = ''' + EV % (50, 70) + ''';
          for (const h of handlers.pointerdown || []) h(ev);
          run(100); const n = gotN(), popOn = !!G().pop();   // 指を はなす までに こまが 回る：はじめての 1枚の 札が 指の 下に 出る
          for (const h of handlers.click || []) h(ev);
          run(50);
          console.log(JSON.stringify({ n, popOn, stopped, popAfter: !!G().pop() }));''', got='[]')
        self.assertEqual(r['n'], 1); self.assertTrue(r['popOn'])
        self.assertEqual(r['stopped'], 0, 'はじめての タップは 地図の タップの まま（お米が 歩く）')
        self.assertTrue(r['popAfter'], 'もらった 札を 同じ タップで 消さない')

    def test_small_mark_tap_pop_under_the_finger_does_not_swallow_the_tap(self):
        r = node('''
          moveTo(45, 25); run(4000);
          const ce = document.createElement; document.createElement = t => { const e = ce(t); e.rw = 2000; e.rh = 2000; return e; };   // 札は 画面 いっぱい（指の 下に 出る）
          const p0 = made.find(e => e.id === 'gcGet'); if (p0) { p0.rw = 2000; p0.rh = 2000; }
          const b = G().tapBoxes().find(m => /^eki/.test(m.file)).box; let stopped = 0; const ev = ''' + EV % ('(b[0] + b[2]) / 2', '(b[1] + b[3]) / 2') + ''';
          for (const h of handlers.pointerdown || []) h(ev);
          run(100); const eki = ekiGot(), popOn = !!G().pop();
          for (const h of handlers.click || []) h(ev);
          run(50);
          console.log(JSON.stringify({ eki, popOn, stopped, popAfter: !!G().pop() }));''')
        self.assertEqual(r['eki'], 1); self.assertTrue(r['popOn'])
        self.assertEqual(r['stopped'], 0, '小さな 印の タップは 取って、そこへ 歩く'); self.assertTrue(r['popAfter'])

    def test_first_tap_on_the_big_card_with_no_cards_is_the_gift_and_walks(self):
        r = node('''
          const ce = document.createElement; document.createElement = t => { const e = ce(t); e.rw = 0; e.rh = 0; return e; };   // 札は 指の 下に 無い（大きな カード だけ を 見る）
          const p0 = made.find(e => e.id === 'gcGet'); if (p0) p0.rw = 0;
          const spot = !!G().spot(); let stopped = 0; const ev = ''' + EV % (50, 70) + ''';
          for (const h of handlers.pointerdown || []) h(ev);
          run(100); const n = gotN();
          for (const h of handlers.click || []) h(ev);
          console.log(JSON.stringify({ spot, n, stopped }));''', got='[]')
        self.assertTrue(r['spot'], '大きな カードが 出て いる'); self.assertEqual(r['n'], 1, 'もらう のは はじめての 1枚 だけ')
        self.assertEqual(r['stopped'], 0, '大きな カードを 取らなかった タップは 止めない')

    def test_stale_or_world_map_taps_are_never_swallowed(self):
        r = node('''
          G().take('eki11.png'); run(200); const popOn = !!G().pop();
          let stopped = 0; const ev = ''' + EV % (50, 70) + ''';
          window.nishioPixel.worldMode = true;   // せかいちずの 間
          for (const h of handlers.pointerdown || []) h(ev);
          for (const h of handlers.click || []) h(ev);
          const world = stopped; window.nishioPixel.worldMode = false;
          for (const h of handlers.pointerdown || []) h(ev);
          for (const h of handlers.pointercancel || []) h(ev);   // 指が とり消された
          for (const h of handlers.click || []) h(ev);
          const cancelled = stopped - world, stillOn = !!G().pop();
          for (const h of handlers.pointerdown || []) h(ev);
          for (const h of handlers.click || []) h(ev);   // もう 出て いる 札の 上の タップ：とじる
          const shut = stopped - world - cancelled, off = !G().pop();
          for (const h of handlers.click || []) h(ev);   // 指を 置かない click（しるしは 1回 かぎり）
          console.log(JSON.stringify({ popOn, world, cancelled, stillOn, shut, off, after: stopped - world - cancelled - shut }));''', pre=TODAY_EKI)
        self.assertTrue(r['popOn']); self.assertEqual(r['world'], 0, 'せかいちずの 間は 止めない')
        self.assertEqual(r['cancelled'], 0, 'とり消された 指の しるしは のこさない'); self.assertTrue(r['stillOn'])
        self.assertEqual(r['shut'], 1); self.assertTrue(r['off']); self.assertEqual(r['after'], 0)


class BigCardBarPlacement(unittest.TestCase):
    """大きな カードの ✕ と 名前：✕ は カードの 四角の 外・説明の 窓に かぶらない・とじた あと はなれて もどれば また 出る"""

    def test_close_button_sits_outside_the_card(self):
        r = node('''
          moveTo(90, 30); run(600);
          const f = G().spotXAt, hit = (p, c) => !!p && p.x < c[2] && p.x + 44 > c[0] && p.y < c[3] && p.y + 44 > c[1];
          const map = [0, 52, 390, 700], cases = { mid: [100, 100, 200, 240], right: [300, 100, 388, 220], top: [2, 200, 388, 500], full: [2, -200, 388, 400] }, out = {};
          for (const k in cases) { const p = f ? f(cases[k], map, 44, 4) : null; out[k] = p && { x: p.x, y: p.y, over: p.over, hit: hit(p, cases[k]), inMap: p.x >= 4 && p.x + 44 <= 386 && p.y >= 56 && p.y + 44 <= 696 }; }
          console.log(JSON.stringify({ bar: G().spotBar(), out, bad: f ? [f(null, map, 44, 4), f([0, 0, 10, 10], [0, 0, 30, 30], 44, 4)] : 0 }));''')
        self.assertEqual(r['bar']['x'], [104, 4, False], 'にせの 画面：カード（0〜100px）の 右どなり')
        o = r['out']
        self.assertEqual([o['mid']['x'], o['mid']['y']], [204, 100]); self.assertEqual(o['right']['x'], 252); self.assertEqual(o['top']['y'], 152)
        for k in ('mid', 'right', 'top'):
            self.assertFalse(o[k]['hit'], k + '：✕ が カードの 上に 乗らない'); self.assertFalse(o[k]['over'])
        self.assertTrue(o['full']['over'], '入る 所が 無い とき だけ 角に 重ねる')
        for k in o:
            self.assertTrue(o[k]['inMap'], k + '：地図の 中')
        self.assertEqual(r['bad'], [None, None])

    def test_bar_hides_under_the_spot_info_window_and_card_returns_after_leaving(self):
        r = node('''
          moveTo(90, 30); run(600);
          const info = { hidden: false }, g0 = document.getElementById; document.getElementById = id => (id === 'pxInfo' ? info : g0(id));
          run(100); const underInfo = !!G().spotBar(), cardStays = !!G().spot();
          info.hidden = true; run(100); const back = !!G().spotBar();
          const bar = made.find(e => e.id === 'gcSpotBar');
          for (const h of bar.querySelector('.gs-x').handlers.click || []) h({});   // ✕
          run(200); const closed = !G().spot();
          moveTo(90, 36); run(300); const away = !!G().spot();
          moveTo(90, 30); run(300);   // とじた 所へ もどった
          console.log(JSON.stringify({ underInfo, cardStays, back, closed, away, again: !!G().spot(), css: (document.head.lastCss || '') }));''')
        self.assertFalse(r['underInfo'], '説明の 窓が 出て いる 間は ✕ と 名前を 出さない'); self.assertTrue(r['cardStays']); self.assertTrue(r['back'])
        self.assertTrue(r['closed']); self.assertTrue(r['away'])
        self.assertTrue(r['again'], 'はなれて もどったら また 出る（前は とじた 所へ もどる たびに 消えた）')
        css = ADDON.split('#gcSpotBar{')[1].split('}')[0]
        self.assertNotIn('z-index', css, '説明の 窓より 上に 出さない')


class SmallCityFixes(unittest.TestCase):
    def test_blocked_tap_note_does_not_overwrite_an_arrival_toast(self):
        r = node('''
          run(600); tapEki(0); run(200);
          const t = { textContent: '🏁 安城駅に 着いた！', classList: { contains: c => c === 'show' } }, g0 = document.getElementById; document.getElementById = id => (id === 'toast' ? t : g0(id));
          tapEki(1); run(200); const during = env.toasts.filter(x => /^🎴/.test(x)).length;
          t.textContent = '👣 歩いた道 100m'; tapEki(2); run(200);
          console.log(JSON.stringify({ n: ekiGot(), during, after: env.toasts.filter(x => /^🎴/.test(x)).length }));''')
        self.assertEqual(r['n'], 1); self.assertEqual(r['during'], 0, '「🏁 着いた」の 知らせを 上書き しない'); self.assertEqual(r['after'], 1)

    def test_open_window_is_not_searched_every_frame_and_still_holds_the_gift(self):
        r = node('''
          let q = 0; const q0 = document.querySelector; document.querySelector = s => { q++; return q0(s); };
          run(1000); const calls = q;   // 20こま
          run(3600);   // まだ 5秒に ならない
          const btn = { clientX: 50, clientY: 70, target: { closest: () => ({}) }, isPrimary: true, pointerType: 'touch', button: 0 };
          for (const h of handlers.pointerdown || []) h(btn);   // ボタンを 押して 窓を 開いた
          env.dialog = {}; run(4000);
          console.log(JSON.stringify({ calls, n: gotN() }));''', got='[]')
        self.assertLessEqual(r['calls'], 6, '窓を さがす のは 0.25秒に 1回 まで（前は 毎こま）'); self.assertGreaterEqual(r['calls'], 1)
        self.assertEqual(r['n'], 0, '窓が 開いた つぎの こま から わたさない')

    def test_album_back_returns_to_the_same_tile_count_and_scroll(self):
        r = node('''
          G().open(); const dex = made.find(e => e.id === 'gcDex'), grid = dex.querySelector('.gd-grid'), cells = () => (grid.innerHTML.match(/class="gd-cell/g) || []).length;
          const click = (ds, cl) => { for (const h of dex.handlers.click || []) h({ target: { closest: () => ({ dataset: ds, classList: { contains: c => c === cl } }) } }); };
          const foc = []; grid.querySelector('.gd-placeback').focus = () => foc.push('back');
          grid.querySelectorAll = s => (s === '.gd-grp' ? [{ dataset: { place: 'ほか' }, focus() { foc.push('x'); } }, { dataset: { place: '安城駅' }, focus() { foc.push('tile'); } }] : []);
          click({ tab: 'all' }); const first = cells();
          click({}, 'gd-more'); const more = cells(); grid.scrollTop = 333;
          click({ place: '安城駅' }); const inPlace = cells(), topIn = grid.scrollTop;
          click({ place: '' });
          console.log(JSON.stringify({ first, more, inPlace, topIn, back: cells(), top: grid.scrollTop, foc }));''',
                 got='["far_got.png","eki00.png","eki01.png"]',
                 pre="for (let i = 0; i < 70; i++) LIST.push({ file: 'p' + i + '.png', name: 'ばしょ' + i, lat: 300 + i * 9, lng: 300, license: 'CC0' });")
        self.assertGreater(r['more'], r['first'], '「もっと 見る」で ふえる'); self.assertEqual(r['inPlace'], 12); self.assertEqual(r['topIn'], 0)
        self.assertEqual(r['back'], r['more'], 'もどったら ひらく 前の 数の まま'); self.assertEqual(r['top'], 333, 'スクロールも もどす')
        self.assertEqual(r['foc'], ['back', 'tile'], 'ひらいたら「もどる」へ・もどったら もとの ますへ フォーカス')

    def test_city_tabs_wrap_only_when_they_do_not_fit(self):
        rule = ADDON.split('#gcDex.gd-city .gd-tabs{flex-wrap:wrap}')[1].split('\n')[0]
        self.assertIn('#gcDex.gd-city .gd-tabs .gd-btn{flex:1 1 auto}', rule, 'はばを 30% に 決めない（入る ときは 1段）')
        name = ADDON.split('#gcSpotBar .gs-name{')[1].split('}')[0]
        self.assertIn('width:max-content', name); self.assertIn('min-width:6em', name, '名前を 1字ずつ たてに 折らない')


def test_long_walk_can_earn_another_view_without_claiming_a_new_landmark():
    r = node("""
      moveTo(200, 200); run(2000);
      const before = gotN();
      for (let i=1; i<=130; ++i) { moveTo(200+i,200); run(200); }
      const after = gotN();
      run(60000);
      console.log(JSON.stringify([before,after,gotN(),ekiGot(),G().state().places,G().state().got.includes('far_today.png')]));
    """, got='["eki00.png"]', pre="DATA['anjo-go/spots.json'].spots.push({name:'安城駅'});")
    assert r == [1, 2, 2, 2, 1, False]
