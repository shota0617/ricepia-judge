#!/usr/bin/env node
// ご当地カード「きょうの 3枚」（nishio-go/gotouchi-cards.js）の ブラウザの 確かめ
//   先に リポジトリの いちばん 上で python3 -m http.server 8000。LEAFLET_DIR に 手元の leaflet（dist）。SHOTS に 画面写真の 置き場（無ければ とらない）
//   見る こと（5つの 画面）：お米が 出たら 3枚 えらぶ・地図に 金の ふちの 印・あつめると 浮き文字で n/3・3枚で「そろった」・
//   アルバムの 上の 段（はみ出さない・押せる）・開き直しても 同じ 3枚・日が 変わると えらび直す・保存が こわれて いても 止まらない・ページの エラーが 無い
'use strict';
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const BASE = process.env.PLAY_BASE || 'http://localhost:8000', LEAFLET = process.env.LEAFLET_DIR || path.join(__dirname, '..', 'node_modules', 'leaflet', 'dist'), SHOTS = process.env.SHOTS || '';
const SIZES = (process.env.SIZES ? process.env.SIZES.split(',').map(x => x.split('x').map(Number)) : [[320, 568], [390, 844], [568, 320], [844, 390], [820, 1180]]);

(async () => {
  const browser = await chromium.launch();
  let n = 0;
  try {
    for (const [width, height] of SIZES) {
      const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: SHOTS ? 2 : 1, isMobile: true, hasTouch: true, locale: 'ja-JP', timezoneId: 'Asia/Tokyo' });
      const page = await ctx.newPage(), errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.route('https://**/*', r => {
        const u = r.request().url();
        if (u.startsWith('https://unpkg.com/leaflet')) { const f = path.join(LEAFLET, u.split('/dist/')[1].split('?')[0]); return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith('.css') ? 'text/css' : f.endsWith('.js') ? 'text/javascript' : 'image/png' }) : r.abort(); }
        return r.abort();
      });
      await page.addInitScript(() => { localStorage.setItem('nsg_howto', '1'); });
      await page.goto(BASE + '/nishio-go.html');
      const tag = `${width}x${height}`;
      const picked = () => page.waitForFunction(() => { const G = window.nishioGotouchiCards, s = G && G.state && G.state(); return !!(s && s.today && s.today.files.length); }, null, { timeout: 60000 });
      const state = () => page.evaluate(() => window.nishioGotouchiCards.state());
      const shot = async name => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `today-${name}-${tag}.png`) }); };
      const tapSel = async sel => { const b = await page.locator(sel).first().boundingBox(); await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(150); };

      // ① お米が 出たら 3枚 えらぶ。せっていの 数に「きょう 0/3」
      await picked();
      let s = await state();
      assert.equal(s.today.files.length, 3, tag + ' 3枚'); assert.equal(new Set(s.today.files).size, 3);
      assert.deepEqual([s.todayView.n, s.todayView.gotN, s.todayView.done], [3, 0, false]);
      assert.ok(s.todayView.items.every(it => /へ やく \d+m$/.test(it.where)), JSON.stringify(s.todayView.items));
      assert.ok(/きょう 0\/3/.test(await page.evaluate(() => document.getElementById('cardsName').textContent)));
      const files0 = s.today.files;
      await page.evaluate(() => { const P = window.nishioPixel, f = P.floatText; window.__ft = []; P.floatText = t => { window.__ft.push(t); return f(t); }; });   // 浮き文字に 出した 文を 順に 書きとめる

      // ② 地図：金の ふちの 印（重ね描きの 中に 金色の 点。画面に 入って いる カードが ある とき）
      const mark = async () => page.evaluate(async files => {
        const P = window.nishioPixel, cv = document.getElementById('gotouchiCardsMap'), r = cv.getBoundingClientRect();
        const cards = await (await fetch('nishio-go/photodots.json')).json(); void cards;
        const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
        let gold = 0;
        for (let i = 0; i < d.length; i += 4) if (d[i] === 245 && d[i + 1] === 200 && d[i + 2] === 30 && d[i + 3] === 255) gold++;
        return { gold, w: cv.width, h: cv.height, rw: r.width, files: files.length, roll: P.roll.x };
      }, files0);
      await page.waitForTimeout(1500);
      const m0 = await mark();
      await shot('map');

      // ③ 1枚めの 所へ お米を 置く → 浮き文字「きょうの カード 1/3」・計測は 止まらない
      const posOf = f => page.evaluate(async file => {
        const P = window.nishioPixel, G = window.nishioGotouchiCards;
        const [list, spots, osm, lm, places] = await Promise.all(['photodots.json', 'spots.json', 'osm-spots.json', 'landmarks.json', 'photodot-places.json'].map(u => fetch('nishio-go/' + u).then(x => x.json()).catch(() => null)));
        const pins = window.nishioPhotoDotsMap.matchAll(list, spots, osm, lm, places);
        const day = Math.floor((Date.now() + 9 * 3600 * 1000) / 86400000);
        // 同じ 場所に 写真が 多い 名所 では、その日 ならべない 写真の カードは 場所の まん中に ある（gotouchi-cards.js と 同じ）
        const p = window.nishioPhotoDotsMap.layoutPins(pins, day).find(x => x.file === file) || Object.assign({ dx: 0, dy: 0 }, pins.find(x => x.file === file)), t = P.toTile(p.lat, p.lng); void G;
        return { x: t.x + p.dx, y: t.y + p.dy };
      }, f);
      const goTo = async f => { const p = await posOf(f); await page.evaluate(q => window.nishioPixel.rollPut(q.x, q.y), p); };
      await goTo(files0[0]);
      await page.waitForFunction(() => window.nishioGotouchiCards.state().todayView.gotN >= 1, null, { timeout: 30000 });
      // ③' 取った カードの 絵が お米の そばに 出る（画面の 中・2秒で 消える・さわれない）
      await page.waitForFunction(() => window.nishioGotouchiCards.shows().some(x => x.box), null, { timeout: 10000 });
      const sh = await page.evaluate(() => { const cv = document.getElementById('gotouchiCardsMap'); return { list: window.nishioGotouchiCards.shows(), w: cv.width, h: cv.height, pe: getComputedStyle(cv).pointerEvents, rice: window.nishioPixel.riceBox }; });
      assert.ok(sh.list.length >= 1 && sh.list.length <= 3 && sh.pe === 'none', tag + ' 絵：' + JSON.stringify(sh));
      assert.ok(sh.list.some(x => x.mode === 'frame') || sh.list.every(x => x.mode === 'card'), tag + ' 出し方：' + JSON.stringify(sh.list));
      for (const x of sh.list.filter(x => x.box && x.mode === 'card')) {
        assert.ok(x.box[0] >= 0 && x.box[1] >= 0 && x.box[2] <= sh.w && x.box[3] <= sh.h, tag + ' 絵が 画面の 外：' + JSON.stringify(sh));
        assert.ok(x.box[3] <= sh.rice[1] || x.box[1] >= sh.rice[3] || x.box[0] >= sh.rice[2] || x.box[2] <= sh.rice[0], tag + ' 絵が お米に かぶる：' + JSON.stringify(sh));
      }
      await shot('show');
      await page.waitForFunction(() => window.nishioGotouchiCards.shows().length === 0, null, { timeout: 15000 });
      s = await state();
      const floats1 = await page.evaluate(() => window.__ft.slice());
      assert.ok(floats1.some(t => /きょうの (カード \d\/3|3枚 そろった)/.test(t)), tag + ' 浮き文字：' + JSON.stringify(floats1));
      assert.deepEqual(s.today.files, files0, 'あつめても きょうの 3枚は 変わらない');
      await shot('one');

      // ④ アルバムの 上の 段：3つ・あつめた ものに ✓・はみ出さない・押せる 大きさ
      await page.evaluate(() => window.nishioGotouchiCards.open());
      const row = await page.evaluate(() => {
        const d = document.getElementById('gcDex'), t = d.querySelector('.gd-today'), box = d.querySelector('.gd').getBoundingClientRect(), g = d.querySelector('.gd-grid').getBoundingClientRect();
        const bs = [...t.querySelectorAll('.gd-tcard')].map(b => { const r = b.getBoundingClientRect(); return { w: r.width, h: r.height, l: r.left, r: r.right, on: b.classList.contains('on'), text: b.textContent, clip: b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1 }; });
        return { hidden: t.hidden, head: t.querySelector('b').textContent, bs, out: box.left < -0.5 || box.right > innerWidth + 0.5 || box.top < -0.5 || box.bottom > innerHeight + 0.5, wide: document.documentElement.scrollWidth > innerWidth + 1, gridH: Math.round(g.height) };
      });
      assert.equal(row.hidden, false); assert.equal(row.bs.length, 3); assert.ok(/きょうの 3枚/.test(row.head));
      assert.ok(row.bs.every(b => b.h >= 36 && b.w >= 60 && b.l >= -0.5 && b.r <= width + 0.5 && !b.clip), tag + ' 段：' + JSON.stringify(row));
      assert.ok(row.bs.some(b => b.on && b.text.startsWith('✓')), 'あつめた カードに ✓');
      assert.ok(!row.out && !row.wide && row.gridH >= 80, tag + ' ④：' + JSON.stringify(row));
      await page.waitForTimeout(500); await shot('album');
      await tapSel('#gcDex .gd-tcard');
      assert.ok(await page.evaluate(() => document.querySelector('#gcDex .gd-today').hidden && !document.querySelector('#gcDex .gd-detail').hidden), '段の カードを 押すと その カード');
      await page.evaluate(() => window.nishioGotouchiCards.close());

      // ⑤ のこりも あつめる →「そろった」
      for (const f of files0.slice(1)) { await goTo(f); await page.waitForFunction(file => window.nishioGotouchiCards.state().got.includes(file), f, { timeout: 30000 }); }
      s = await state();
      assert.deepEqual([s.todayView.gotN, s.todayView.done], [3, true]);
      const floats3 = await page.evaluate(() => window.__ft.slice());
      assert.ok(floats3.some(t => /きょうの 3枚 そろった/.test(t)), tag + ' そろった：' + JSON.stringify(floats3));
      assert.ok(/きょう 3\/3/.test(await page.evaluate(() => document.getElementById('cardsName').textContent)));
      // ⑤' 「きょうの おさんぽ おわり」の 札：1回 出る・画面の 中・3枚の 絵・LINE と とじる が 押せる 大きさ・お米は 動かせる（窓では ない）・とじると 消える
      await page.waitForFunction(() => { const e = document.getElementById('gcDone'); return e && !e.hidden; }, null, { timeout: 10000 });
      await page.waitForTimeout(600);
      const dn = await page.evaluate(() => {
        const e = document.getElementById('gcDone'), r = e.getBoundingClientRect(), bx = q => { const b = e.querySelector(q).getBoundingClientRect(); return { w: b.width, h: b.height, l: b.left, r: b.right, t: b.top, b: b.bottom }; };
                return { box: [r.left, r.top, r.right, r.bottom], vw: innerWidth, vh: innerHeight, title: e.querySelector('b').textContent, sub: e.querySelector('.gn-sub').textContent, imgs: [...e.querySelectorAll('img')].map(i => i.complete && i.naturalWidth > 0 && i.getBoundingClientRect().width >= 32),
          line: bx('.gn-line'), close: bx('.gn-close'), href: e.querySelector('.gn-line').href, role: e.getAttribute('role'), wide: document.documentElement.scrollWidth > innerWidth + 1,
          clip: e.scrollHeight > e.clientHeight + 1, rice: (() => { const P = window.nishioPixel, a = P.tileToClient(P.roll.x - 0.5, P.roll.y - 0.5), b = P.tileToClient(P.roll.x + 0.5, P.roll.y + 0.5); return [a.x, a.y, b.x, b.y]; })(), dialogs: document.querySelectorAll('[role="dialog"]:not([hidden])').length };
      });
      assert.ok(/きょうの 3枚 そろった/.test(dn.title), tag + ' 題：' + dn.title);
      assert.ok(/めいろは まだまだ つづくよ/.test(dn.sub) && /あしたは べつの 3枚/.test(dn.sub), tag + ' 副題：' + dn.sub);
      assert.ok(dn.box[0] >= -0.5 && dn.box[1] >= -0.5 && dn.box[2] <= dn.vw + 0.5 && dn.box[3] <= dn.vh + 0.5 && !dn.wide && !dn.clip, tag + ' 札が はみ出す：' + JSON.stringify(dn));
      assert.deepEqual(dn.imgs, [true, true, true], tag + ' 3枚の 絵');
      for (const b of [dn.line, dn.close]) assert.ok(b.h >= 40 && b.w >= 64 && b.l >= dn.box[0] && b.r <= dn.box[2] && b.b <= dn.box[3], tag + ' 押す 所：' + JSON.stringify(dn));
      assert.ok(dn.href.startsWith('https://social-plugins.line.me/lineit/share?url=https%3A%2F%2Fgo.ricepia.jp%2Fnishio-go.html&text='), dn.href);
      assert.ok(dn.rice && (dn.box[3] <= dn.rice[1] || dn.box[1] >= dn.rice[3] || dn.box[0] >= dn.rice[2] || dn.box[2] <= dn.rice[0]), tag + ' 札が お米に かぶる：' + JSON.stringify(dn));
      assert.equal(dn.role, null); assert.equal(dn.dialogs, 0, 'お米を 止める 窓を 出さない');
      await shot('sheet');
      const r0 = await page.evaluate(() => { const P = window.nishioPixel; return { x: P.roll.x, y: P.roll.y }; });
      await page.keyboard.down('ArrowRight'); await page.waitForTimeout(700); await page.keyboard.up('ArrowRight');
      await page.keyboard.down('ArrowDown'); await page.waitForTimeout(700); await page.keyboard.up('ArrowDown');
      const r1 = await page.evaluate(() => { const P = window.nishioPixel; return { x: P.roll.x, y: P.roll.y }; });
      assert.ok(Math.hypot(r1.x - r0.x, r1.y - r0.y) > 0.05, tag + ' 札が 出て いても お米は 動く：' + JSON.stringify([r0, r1]));
      await tapSel('#gcDone .gn-close');
      assert.equal(await page.evaluate(() => document.getElementById('gcDone').hidden), true, 'とじる で 消える');
      assert.equal((await state()).today.shown, true);

      await page.evaluate(() => window.nishioGotouchiCards.open());
      assert.ok(/そろった/.test(await page.evaluate(() => document.querySelector('#gcDex .gd-today b').textContent)));
      await page.waitForTimeout(500); await shot('done');

      // ⑥ 開き直しても 同じ 3枚（そろった まま・えらび直さない）
      await page.reload(); await picked(); await page.waitForTimeout(2500);
      s = await state();
      assert.deepEqual(s.today.files, files0, '開き直しても 同じ 3枚'); assert.equal(s.todayView.done, true);
      assert.ok(await page.evaluate(() => { const e = document.getElementById('gcDone'); return !e || e.hidden; }), '開き直した あと は もう 出さない');

      // ⑦ きのうの 記録 → えらび直す（あつめた カードは えらばない）
      await page.evaluate(() => { const v = JSON.parse(localStorage.getItem('nsg_gotouchi')); v.today.day -= 1; localStorage.setItem('nsg_gotouchi', JSON.stringify(v)); });
      await page.reload(); await picked();
      await page.waitForFunction(d => window.nishioGotouchiCards.state().today.day > d, s.today.day - 1, { timeout: 60000 });
      const s2 = await state();
      assert.equal(s2.today.day, s.today.day); assert.equal(s2.today.files.length, 3);
      assert.ok(s2.today.files.every(f => !s2.got.includes(f)), 'あつめた カードは えらばない');

      // ⑧ 保存が こわれて いる → 止まらず えらぶ
      await page.evaluate(() => localStorage.setItem('nsg_gotouchi', '{"got":"x","today":{"day":"a","files":7}'));
      await page.reload(); await picked();
      assert.equal((await state()).today.files.length, 3);

      assert.deepEqual(errors, [], tag + ' ページの エラー');
      console.log(`ok ${tag}　金の 点 ${m0.gold}　きょうの 3枚 ${JSON.stringify(s.todayView.items.map(it => it.name))}`);
      n++;
      await ctx.close();
    }
  } finally { await browser.close(); }
  console.log(`playtest-gotouchi-today: ${n} 画面 ok`);
})().catch(e => { console.error(e); process.exit(1); });
