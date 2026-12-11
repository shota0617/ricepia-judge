#!/usr/bin/env node
// ご当地カードの 認定証の 札（nishio-go/gotouchi-cards.js）の ブラウザの 確かめ
//   先に リポジトリの いちばん 上で python3 -m http.server 8000。LEAFLET_DIR に 手元の leaflet（dist）。SHOTS に 画面写真の 置き場（無ければ とらない）
//   見る こと（5つの 画面）：名所 4か所の カードを 持って いる 人が つぎの 名所の カードを 取ると 札が 出る・画面の 中・お米に かぶらない・押せる 大きさ・窓では ない（お米は 動く）・
//   とじると 消える・開き直しても 同じ 段は 出ない・取った 日が 残る・ページの エラーが 無い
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
      const page = await ctx.newPage(), errors = [], tag = `${width}x${height}`;
      page.on('pageerror', e => errors.push(e.message));
      await page.route('https://**/*', r => {
        const u = r.request().url();
        if (u.startsWith('https://unpkg.com/leaflet')) { const f = path.join(LEAFLET, u.split('/dist/')[1].split('?')[0]); return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith('.css') ? 'text/css' : f.endsWith('.js') ? 'text/javascript' : 'image/png' }) : r.abort(); }
        return r.abort();
      });
      await page.addInitScript(() => { localStorage.setItem('nsg_howto', '1'); });
      await page.goto(BASE + '/nishio-go.html');
      const picked = () => page.waitForFunction(() => { const G = window.nishioGotouchiCards, s = G && G.state && G.state(); return !!(s && s.today && s.today.files.length); }, null, { timeout: 60000 });
      await picked();
      // 名所 4か所の カードを 持って いる 人に する（きょうの 3枚の 場所は 外す。前の 形の 保存：when・cert なし）→ 開き直す
      const seed = await page.evaluate(async () => {
        const G = window.nishioGotouchiCards, M = window.nishioPhotoDotsMap, st = G.state();
        const [list, spots, osm, lm, places] = await Promise.all(['photodots.json', 'spots.json', 'osm-spots.json', 'landmarks.json', 'photodot-places.json'].map(u => fetch('nishio-go/' + u).then(x => x.json()).catch(() => null)));
        const cards = G.buildCards(list, M.matchAll(list, spots, osm, lm, places), spots);
        const skip = new Set(cards.filter(c => st.today.files.includes(c.file)).map(c => c.place)), seen = new Set(), got = [];
        for (const c of cards) if (c.meisho && c.place && !skip.has(c.place) && !seen.has(c.place) && got.length < 4) { seen.add(c.place); got.push(c.file); }
        const v = JSON.parse(localStorage.getItem('nsg_gotouchi') || '{}'); v.got = got; delete v.when; delete v.cert;
        localStorage.setItem('nsg_gotouchi', JSON.stringify(v));
        return got;
      });
      assert.equal(seed.length, 4, tag + ' 名所の カードが 足りない');
      await page.reload(); await picked(); await page.waitForTimeout(2500);
      let s = await page.evaluate(() => window.nishioGotouchiCards.state());
      assert.equal(s.places, 4, tag + ' 名所 4か所');
      assert.equal(s.cert, 0, tag + ' 4か所では まだ');
      assert.equal(await page.evaluate(() => { const e = document.getElementById('gcDone'); return !e || e.hidden; }), true, tag + ' 開いた とたん には 出さない');
      const posOf = file => page.evaluate(async f => {
        const P = window.nishioPixel;
        const [list, spots, osm, lm, places] = await Promise.all(['photodots.json', 'spots.json', 'osm-spots.json', 'landmarks.json', 'photodot-places.json'].map(u => fetch('nishio-go/' + u).then(x => x.json()).catch(() => null)));
        const pins = window.nishioPhotoDotsMap.matchAll(list, spots, osm, lm, places), day = Math.floor((Date.now() + 9 * 3600 * 1000) / 86400000);
        const p = window.nishioPhotoDotsMap.layoutPins(pins, day).find(x => x.file === f) || Object.assign({ dx: 0, dy: 0 }, pins.find(x => x.file === f)), t = P.toTile(p.lat, p.lng);
        return { x: t.x + p.dx, y: t.y + p.dy };
      }, file);
      // きょうの カードを 順に 取る。名所が 5か所に なった ところで 札（きょうの おさんぽ おわり の 札が 先に 出たら とじる → その あと 出る）
      const certUp = () => page.evaluate(() => { const e = document.getElementById('gcDone'); return !!e && !e.hidden && e.dataset.ev === 'gotouchi_cert'; });
      let target = '';
      for (const f of s.today.files) {
        const q = await posOf(f); await page.evaluate(p => window.nishioPixel.rollPut(p.x, p.y), q);
        await page.waitForFunction(x => window.nishioGotouchiCards.state().got.includes(x), f, { timeout: 30000 });
        target = f;
        if ((await page.evaluate(() => window.nishioGotouchiCards.state().places)) >= 5) break;
      }
      for (let i = 0; i < 40 && !(await certUp()); i++) {
        await page.waitForTimeout(500);
        const other = await page.evaluate(() => { const e = document.getElementById('gcDone'); return !!e && !e.hidden && e.dataset.ev !== 'gotouchi_cert'; });
        if (other) { const b = await page.locator('#gcDone .gn-close').boundingBox(); await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); }
      }
      assert.ok(await certUp(), tag + ' 認定証の 札が 出ない：' + JSON.stringify(await page.evaluate(() => { const t = window.nishioGotouchiCards.state(); return { places: t.places, cert: t.cert, got: t.got.length }; })));
      await page.waitForTimeout(600);
      const dn = await page.evaluate(() => {
        const e = document.getElementById('gcDone'), r = e.getBoundingClientRect(), bx = q => { const b = e.querySelector(q).getBoundingClientRect(); return { w: b.width, h: b.height, l: b.left, r: b.right, t: b.top, b: b.bottom }; };
        return { box: [r.left, r.top, r.right, r.bottom], vw: innerWidth, vh: innerHeight, title: e.querySelector('b').textContent, imgs: [...e.querySelectorAll('img')].map(i => i.complete && i.naturalWidth > 0 && i.getBoundingClientRect().width >= 32),
          line: bx('.gn-line'), close: bx('.gn-close'), href: e.querySelector('.gn-line').href, role: e.getAttribute('role'), wide: document.documentElement.scrollWidth > innerWidth + 1, clip: e.scrollHeight > e.clientHeight + 1,
          rice: (() => { const P = window.nishioPixel, a = P.tileToClient(P.roll.x - 0.5, P.roll.y - 0.5), b = P.tileToClient(P.roll.x + 0.5, P.roll.y + 0.5); return [a.x, a.y, b.x, b.y]; })(), dialogs: document.querySelectorAll('[role="dialog"]:not([hidden])').length, st: window.nishioGotouchiCards.state() };
      });
      const step = dn.st.cert;
      assert.equal(step, 5, tag + ' 段：' + step + '（名所 ' + dn.st.places + 'か所・' + dn.st.got.length + '枚）');
      assert.equal(dn.title, '🏅 名所 5か所 認定', tag);
      assert.ok(dn.box[0] >= -0.5 && dn.box[1] >= -0.5 && dn.box[2] <= dn.vw + 0.5 && dn.box[3] <= dn.vh + 0.5 && !dn.wide && !dn.clip, tag + ' 札が はみ出す：' + JSON.stringify(dn.box));
      assert.ok(dn.imgs.length >= 1 && dn.imgs.every(Boolean), tag + ' 絵：' + JSON.stringify(dn.imgs));
      for (const b of [dn.line, dn.close]) assert.ok(b.h >= 40 && b.w >= 64 && b.l >= dn.box[0] && b.r <= dn.box[2] && b.b <= dn.box[3], tag + ' 押す 所：' + JSON.stringify(b));
      assert.ok(dn.href.startsWith('https://social-plugins.line.me/lineit/share?url=https%3A%2F%2Fgo.ricepia.jp%2Fnishio-go.html&text='), dn.href);
      assert.ok(dn.box[3] <= dn.rice[1] || dn.box[1] >= dn.rice[3] || dn.box[0] >= dn.rice[2] || dn.box[2] <= dn.rice[0], tag + ' 札が お米に かぶる：' + JSON.stringify([dn.box, dn.rice]));
      assert.equal(dn.role, null); assert.equal(dn.dialogs, 0, 'お米を 止める 窓を 出さない');
      const day = Math.floor((Date.now() + 9 * 3600 * 1000) / 86400000);
      assert.equal(dn.st.when[target], day, tag + ' 取った 日');
      if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `cert-${tag}.png`) });
      const r0 = await page.evaluate(() => { const P = window.nishioPixel; return { x: P.roll.x, y: P.roll.y }; });
      await page.keyboard.down('ArrowRight'); await page.waitForTimeout(700); await page.keyboard.up('ArrowRight');
      await page.keyboard.down('ArrowDown'); await page.waitForTimeout(700); await page.keyboard.up('ArrowDown');
      const r1 = await page.evaluate(() => { const P = window.nishioPixel; return { x: P.roll.x, y: P.roll.y }; });
      assert.ok(Math.hypot(r1.x - r0.x, r1.y - r0.y) > 0.05, tag + ' 札が 出て いても お米は 動く');
      const b = await page.locator('#gcDone .gn-close').boundingBox(); await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(300);
      assert.equal(await page.evaluate(() => document.getElementById('gcDone').hidden), true, tag + ' とじる');
      // 開き直し：同じ 段は もう 出ない・段と 日は 残る
      await page.reload(); await picked(); await page.waitForTimeout(4000);
      s = await page.evaluate(() => window.nishioGotouchiCards.state());
      assert.equal(s.cert, step); assert.equal(s.when[target], day);
      assert.equal(await page.evaluate(() => { const e = document.getElementById('gcDone'); return !e || e.hidden; }), true, tag + ' 開き直して もう 1回 出る');
      assert.deepEqual(errors, [], tag + ' ページの エラー');
      console.log(`ok ${tag}　名所 ${step}か所 認定（${dn.st.got.length}枚）`);
      n++; await ctx.close();
    }
    console.log(`playtest-gotouchi-cert: ${n} 画面 ok`);
  } catch (e) { console.error(e); process.exitCode = 1; } finally { await browser.close(); }
})();
