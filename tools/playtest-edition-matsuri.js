// 版（安城・碧南・岡崎）の おまつりの 絵と BGM を ブラウザで 確かめる。
// python3 -m http.server 8000 で 配信し、node tools/playtest-edition-matsuri.js [もとの URL] [画面写真の 置き場] で 走らせる。
'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const base = process.argv[2] || 'http://localhost:8000/';
const shots = process.argv[3] || '';
const EDITIONS = [
  { id: 'anjo', spot: 'anjo-park', far: 'anjo-denpark' },
  { id: 'hekinan', spot: 'hekinan-oninji', far: 'hekinan-aoi-park' },
  { id: 'okazaki', spot: 'okazaki-park', far: 'okazaki-daijuji' },
  // 2026-12-03「保留の祭りも入れる」で 足した 会場（たての 画面 だけ）
  { id: 'hekinan', spot: 'hekinan-station', far: 'hekinan-aoi-park', sizes: [[390, 844]], shot: 'teramachi' },
  { id: 'hekinan', spot: 'hekinan-cityhall', far: 'hekinan-aoi-park', sizes: [[390, 844]], shot: 'genkissu' },
  { id: 'okazaki', spot: 'okazaki-castle', far: 'okazaki-daijuji', sizes: [[390, 844]], shot: 'hanabi' },
];
const SIZES = [[390, 844], [844, 390], [320, 568], [568, 320], [820, 1180]];

async function put(page, id, edition, dx = 0) {
  await page.evaluate(async ([id, edition, dx]) => {
    const spots = (await (await fetch(edition + '-go/spots.json')).json()).spots;
    const s = spots.find(x => x.id === id), P = window.nishioPixel, q = P.toTile(s.lat, s.lng);
    P.rollPut(q.x + dx, q.y + 1.5);
  }, [id, edition, dx]);
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--autoplay-policy=user-gesture-required'] });
  let n = 0;
  try {
    for (const ed of EDITIONS) {
      for (const [width, height] of ed.sizes || SIZES) {
        const page = await browser.newPage({ viewport: { width, height }, isMobile: true, hasTouch: true });
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.route('https://**/*', route => route.abort());
        await page.goto(base + ed.id + '-go.html');
        await page.waitForFunction(() => window.nishioPixel?.roll?.x != null && !document.querySelector('#destination').disabled && document.querySelector('#bgmToggle'));
        const M = () => page.evaluate(() => window.nsgEditionMatsuri.state);

        await put(page, ed.far, ed.id);
        await page.waitForFunction(() => getComputedStyle(document.getElementById('bgmToggle')).visibility === 'visible' && parseFloat(document.getElementById('bgmToggle').style.top) > 0);
        // さわる 前は 鳴らない。🔊 の ボタンは 帯の 中に おさまり、あそびかた と 重ならない
        let s = await M();
        assert.equal(s.running, false, 'さわる 前に 鳴って いる');
        const box = await page.evaluate(() => {
          const rect = el => { const b = el.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; };
          const bgm = rect(document.getElementById('bgmToggle')), view = rect(document.getElementById('pxView'));
          const hit = [...document.querySelectorAll('#pxView button, #pxView .px-msg, #tapDemo, header.bar, #sheet, #toast')].filter(el => el.id !== 'bgmToggle' && !el.hidden && el.getClientRects().length)
            .filter(el => { const r = rect(el); return r[0] < bgm[2] && r[2] > bgm[0] && r[1] < bgm[3] && r[3] > bgm[1]; }).map(el => el.id || el.className);
          const top = document.elementFromPoint((bgm[0] + bgm[2]) / 2, (bgm[1] + bgm[3]) / 2);
          return { bgm, view, hit, top: top && top.id };
        });
        assert.deepEqual(box.hit, [], 'ボタンが ほかの 部品に 重なる');
        assert.equal(box.top, 'bgmToggle', 'ボタンが 押せない');
        assert.ok(box.bgm[0] >= box.view[0] && box.bgm[2] <= box.view[2] && box.bgm[1] >= box.view[1] && box.bgm[3] <= box.view[3], 'ボタンが 地図から はみ出す');
        assert.ok(box.bgm[2] - box.bgm[0] >= 40 && box.bgm[3] - box.bgm[1] >= 40, 'ボタンが 小さい');

        // 会場から 遠い 所：ふだんの 曲 だけ
        await put(page, ed.far, ed.id);
        await page.touchscreen.tap(width / 2, height / 2);
        await page.waitForFunction(() => window.nsgEditionMatsuri.state.running && window.nsgEditionMatsuri.state.steps > 4, null, { timeout: 8000 });
        s = await M();
        assert.equal(s.level, 0, '遠いのに にぎやか');
        const rate0 = await page.evaluate(async () => { const a = window.nsgEditionMatsuri.state.steps; await new Promise(r => setTimeout(r, 2000)); return window.nsgEditionMatsuri.state.steps - a; });

        // 会場の そば：絵が 出て、にぎやかさが 1 に なる。速さは 変わらない
        await put(page, ed.spot, ed.id);
        await page.waitForFunction(() => window.nsgEditionMatsuri.state.level === 1 && window.nsgEditionMatsuri.state.art.length > 0, null, { timeout: 8000 });
        s = await M();
        assert.ok(s.art.every(a => a.size >= 20), '絵が 小さすぎる');
        const rate1 = await page.evaluate(async () => { const a = window.nsgEditionMatsuri.state.steps; await new Promise(r => setTimeout(r, 2000)); return window.nsgEditionMatsuri.state.steps - a; });
        assert.ok(Math.abs(rate1 - rate0) <= 2, `速さが 変わった ${rate0} → ${rate1}`);
        const painted = await page.evaluate(id => { const c = document.getElementById(id + 'Matsuri'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let k = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) k++; return k; }, ed.id);
        assert.ok(painted > 200, '絵が かかれて いない');
        if (shots && width === 390) await page.screenshot({ path: `${shots}/matsuri-${ed.id}${ed.shot ? '-' + ed.shot : ''}.png` });

        // 🔇 で 止まり、読みこみ直しても 止まった まま
        await page.locator('#bgmToggle').tap();
        s = await M();
        assert.equal(s.on, false);
        await page.waitForFunction(() => !window.nsgEditionMatsuri.state.running);
        await page.reload();
        await page.waitForFunction(() => document.querySelector('#bgmToggle'));
        assert.equal((await M()).on, false, '切った ことを おぼえて いない');
        assert.deepEqual(errors, []);
        await page.close();
        n++;
        console.log(`OK ${ed.id} ${ed.spot} ${width}x${height} きざみ/2秒 ${rate0}→${rate1}`);
      }
    }
    console.log(`${n} 通り 通った`);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
