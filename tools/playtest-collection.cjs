// node tools/playtest-collection.cjs http://127.0.0.1:8000/ （ローカルだけ）
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const base = process.argv[2] || 'http://localhost:8000/';
assert.ok(['localhost', '127.0.0.1'].includes(new URL(base).hostname));
const key = 'anjo-go:nsg_gotouchi';
const ready = p => p.waitForFunction(() => window.nishioGotouchiCards?.layout().length > 0);
const state = p => p.evaluate(() => nishioGotouchiCards.state());
async function open(ctx, city = 'anjo') {
  const p = await ctx.newPage();
  await p.goto(base + city + '-go.html', { waitUntil: 'domcontentloaded' });
  await ready(p);
  return p;
}
async function take(p, index) {
  return p.evaluate(i => {
    const g = nishioGotouchiCards, f = g.layout()[i].file;
    if (!g.take(f)) throw Error('取得できない ' + f);
    return f;
  }, index);
}
async function check(browser, label, fn) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const errors = [];
  ctx.on('page', p => p.on('pageerror', e => errors.push(e.message)));
  await ctx.route('https://**/*', r => {
    const url = new URL(r.request().url());
    if (url.hostname === 'unpkg.com' && url.pathname.includes('/dist/')) {
      return r.fulfill({ path: (process.env.LEAFLET_DIR || 'node_modules/leaflet/dist') + '/' + url.pathname.split('/dist/')[1] });
    }
    return r.abort();
  });
  try {
    await fn(ctx);
    assert.deepEqual(errors, []);
    console.log('OK', label);
  } catch (e) {
    console.error('NG', label, e.message.slice(0, 235), errors);
    process.exitCode = 1;
  } finally { await ctx.close(); }
}
(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM || undefined});
  try {
    await check(browser, '2タブの取得日とカードを合流', async ctx => {
      const p = await open(ctx), q = await open(ctx);
      const a = await take(q, 84);
      await p.waitForFunction(f => nishioGotouchiCards.state().got.includes(f), a, { timeout: 5000 });
      const b = await take(p, 124);
      await q.waitForFunction(f => nishioGotouchiCards.state().got.includes(f), b, { timeout: 5000 });
      const pair = await Promise.all([take(p, 32), take(q, 68)]);
      for (const page of [p,q]) {
        await page.waitForFunction(files => files.every(f => nishioGotouchiCards.state().got.includes(f)), pair, { timeout: 5000 });
      }
      for (const s of [await state(p), await state(q), await p.evaluate(k => JSON.parse(window.localStorage.getItem(k)), key)]) {
        for (const f of [a,b,...pair]) assert.ok(s.got.includes(f) && s.when[f], f);
        assert.equal(new Set(s.got).size, s.got.length);
      }
    });
    await check(browser, '一時保存と再読込・復旧', async ctx => {
      await ctx.addInitScript(k => {
        const set = Storage.prototype.setItem;
        Storage.prototype.setItem = function (name, v) {
          if (name === k && !window.canSave) throw new DOMException('test','QuotaExceededError');
          return set.call(this, name, v);
        };
      }, key);
      const p = await open(ctx), a = await take(p, 84);
      assert.ok(await p.locator('#gcSaveNotice').isVisible(), '一時保存の表示なし');
      await p.reload(); await ready(p);
      assert.ok((await state(p)).got.includes(a));
      await p.evaluate(() => { window.canSave = true; });
      const b = await take(p, 124);
      const saved = await p.evaluate(k => JSON.parse(window.localStorage.getItem(k)), key);
      assert.ok(saved.got.includes(a) && saved.got.includes(b));
      assert.ok(!await p.locator('#gcSaveNotice').isVisible());
    });
    await check(browser, '放置では最初の1枚だけ・横向きでも案内に重ねない', async ctx => {
      const p = await open(ctx);
      await p.waitForTimeout(10500);
      assert.equal((await state(p)).got.length, 1);
      await p.setViewportSize({width: 844, height: 390});
      await p.waitForTimeout(300);
      await take(p, 84);
      await p.waitForTimeout(650);
      assert.ok((await state(p)).got.length >= 2);
      const pos = await p.evaluate(() => {
        const r = s => document.querySelector(s).getBoundingClientRect();
        return [r('#gcGet').top, r('#pxCanvas').top, r('#gcGet').bottom, r('#sheet').top];
      });
      assert.ok(pos[0] >= pos[1] && pos[2] <= pos[3], JSON.stringify(pos));
    });
    await check(browser, '4市で認定の上限と横向きの実寸を確認', async ctx => {
      for (const [city, end] of Object.entries({okazaki:15, anjo:16, hekinan:17, nishio:50})) {
        const p = await open(ctx, city);
        const meta = await p.evaluate(() => {
          const g = nishioGotouchiCards, last = g.CERT_STEPS.at(-1);
          return { last, next: g.certOf(10).next, done: g.certOf(last).next, sub: g.certView(10, [], []).sub };
        });
        const next = city === 'nishio' ? 30 : end;
        assert.deepEqual(meta, { last:end, next, done:0, sub:'つぎは ' + next + 'か所' });
        await p.setViewportSize({width:568, height:320});
        await p.waitForTimeout(400);
        assert.equal((await state(p)).got.length, 0);
        await p.touchscreen.tap(280, 105);
        await p.waitForSelector('#gcGet.on');
        await p.waitForTimeout(560);
        const m = await p.evaluate(() => {
          const rect = s => document.querySelector(s).getBoundingClientRect();
          const map = rect('#pxCanvas'), sheet = rect('#sheet, #guide');
          const face = rect('.gg-fan .gg-c:last-child'), ribbon = rect('.gg-rib');
          return { width:face.width, top:ribbon.top-map.top, gap:sheet.top-face.bottom,
            inside:face.left>=map.left && face.right<=map.right };
        });
        assert.ok(m.width >= 40 && m.top >= 0 && m.gap >= 0 && m.inside, city + JSON.stringify(m));
        await p.setViewportSize({width:390, height:844});
        await p.waitForTimeout(200);
        const rect = await p.locator('#gcGet.on').boundingBox({timeout:1200});
        assert.ok(rect && rect.x >= 0 && rect.x + rect.width <= 390 && rect.width >= 40, city + ' 回転後の位置');
        await p.close();
      }
    });
    await check(browser, '永続保存と一時保存の両方に失敗したら警告し、メモリ内では遊べる', async ctx => {
      await ctx.addInitScript(k => {
        const set = Storage.prototype.setItem;
        Storage.prototype.setItem = function (name, value) {
          if (name === k || name === k + ':pending') throw new DOMException('test', 'QuotaExceededError');
          return set.call(this, name, value);
        };
      }, key);
      const p = await open(ctx), a = await take(p, 84);
      assert.ok((await state(p)).got.includes(a));
      assert.match(await p.locator('#gcSaveNotice').innerText(), /保存できません/);
    });
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
