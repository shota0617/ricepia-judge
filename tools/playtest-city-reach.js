// まちの 版（岡崎・安城・碧南）の 名所に 本当に 着けるか を ぜんぶの 名所で 確かめる（2026-12-12「ゴールに 着けない」の 指摘から）。
// 使い方：リポジトリの いちばん 上で python3 -m http.server 8000 を 動かし、
//   node tools/playtest-city-reach.js [http://localhost:8000/] [--city=okazaki,anjo,hekinan] [--dirs=NESW] [--only=castle] [--json=out.json] [--pixel=古い min/pixel.js]
// やる こと（スマホの 形 390×844・本物に 近い 指の タップ。外の サイトへは つながない）：
//   1. 縁の 矢印（ゴールが 画面の 外の とき の 黄色い 矢印）を タップしても めいろの まま か（まちの 版には せかいちずから もどる ボタンが 無い）
//   2. 名所ごとに、北・東・南・西へ 約300m はなれた 所（まちの 外は とばす）に お米を 置き、その 名所を 行き先に えらぶ →
//      道すじが 出るか → 道すじの 先（5マス先 まで）を タップして たどり、「ついたよ」（めぐった 記録）に なるか。いちばん 近づいた 距離と かかった 秒を 表に する
// 着けない 名所・矢印の わな が 1つ でも あれば 0 で ない 番号で 終わる。
// --pixel：min/pixel.js を 手元の 別の ファイルに 差しかえて 開く（直す 前と くらべる とき）
'use strict';
const fs = require('node:fs');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const opt = name => { const a = args.find(x => x.startsWith('--' + name + '=')); return a ? a.slice(name.length + 3) : ''; };
const base = (args.find(a => /^https?:/.test(a)) || 'http://localhost:8000/').replace(/[^/]*$/, '');
const cities = (opt('city') || 'okazaki,anjo,hekinan').split(',').filter(Boolean);
const dirs = (opt('dirs') || 'NESW').toUpperCase().split('').filter(d => 'NESW'.includes(d));
const only = opt('only'), jsonOut = opt('json'), pixelFile = opt('pixel');
const DIR = { N: [1, 0], E: [0, 1], S: [-1, 0], W: [0, -1] };
const FROM_M = 300;          // 名所から この 距離の 所に 置く
const ROUTE_WAIT = 15000;    // 道すじを 待つ（地図の 区域は あとから 読みこむ。道さがしは 1.5秒 おきに やり直す）
const WALK_LIMIT = 90000;    // たどる 時間の 上限
const STALL_TICKS = 45;      // 道すじの のこりが へらない まま の 回数（1回 0.3秒）

async function open(browser, city) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, r => r.abort());
  if (pixelFile) await page.route('**/nishio-go/min/pixel.js*', r => r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(pixelFile, 'utf8') }));
  await page.goto(base + city + '-go.html');
  await page.waitForFunction(() => window.nishioPixel?.roll?.x != null && !document.querySelector('#destination').disabled, null, { timeout: 30000 });
  return { page, errors };
}

// 1. 縁の 矢印の タップ
async function arrowTap(browser, city) {
  const { page } = await open(browser, city);
  try {
    await page.evaluate(() => {   // 5ばんめに 近い 名所（画面の 外）を 行き先に
      const G = window.nishioGo, far = G.spots.map(s => [G.dist(G.me, s), s]).sort((a, b) => a[0] - b[0])[4][1];
      const d = document.getElementById('destination'); d.value = far.id; d.dispatchEvent(new Event('change'));
    });
    let rect = null;
    for (let i = 0; i < 30 && !rect; i++) {
      await page.waitForTimeout(300);
      rect = await page.evaluate(() => {
        const cv = document.getElementById('pxCanvas'), r = cv.getBoundingClientRect(), k = r.width / cv.width, a = window.nishioPixel.goalArrowRect, p = window.nishioPixel.goalArrowPin;
        return a && p ? { x: r.left + p[0] * k, y: r.top + p[1] * k } : null;
      });
    }
    if (!rect) return { city, ok: false, note: '縁の 矢印が 出なかった' };
    await page.touchscreen.tap(rect.x, rect.y);
    await page.waitForTimeout(700);
    const st = await page.evaluate(() => ({ maze: window.nishioPixel.maze.on(), world: document.body.classList.contains('pxw') }));
    return { city, ok: st.maze && !st.world, note: st.maze && !st.world ? 'めいろの まま' : 'せかいちずが 開いて もどれない' };
  } finally { await page.close(); }
}

// 2. 名所ごとに 着けるか
async function reach(browser, city) {
  const { page, errors } = await open(browser, city);
  const rows = [];
  try {
    const spots = await page.evaluate(() => window.nishioGo.spots.map(s => ({ id: s.id, name: s.name, lat: s.lat, lng: s.lng })));
    for (const sp of spots) {
      if (only && !sp.id.includes(only)) continue;
      for (const dn of dirs) {
        const [dla, dln] = DIR[dn];
        const o = { lat: sp.lat + dla * FROM_M / 111000, lng: sp.lng + dln * FROM_M / (111000 * Math.cos(sp.lat * Math.PI / 180)) };
        const row = { city, id: sp.id, spot: sp.name, dir: dn };
        rows.push(row);
        const other = spots.find(s => s.id !== sp.id).id;
        const put = await page.evaluate(({ o, other }) => {
          const G = window.nishioGo, P = window.nishioPixel;
          if (!G.inPlay(o.lat, o.lng)) return false;
          for (const k of Object.keys(G.state.visits)) delete G.state.visits[k];   // 毎回 はじめから（めぐった 記録を 持ちこさない）
          const info = document.getElementById('pxInfo'); if (info) info.hidden = true;
          const d = document.getElementById('destination'); d.value = other; d.dispatchEvent(new Event('change'));   // いちど ほかの 行き先に（同じ 行き先を 続けて えらぶと 道さがしが 前の まま）
          const t = P.toTile(o.lat, o.lng); P.rollPut(t.x, t.y);
          return true;
        }, { o, other });
        if (!put) { row.skip = 'まちの 外'; continue; }
        await page.waitForTimeout(250);
        await page.evaluate(id => { const d = document.getElementById('destination'); d.value = id; d.dispatchEvent(new Event('change')); }, sp.id);
        let st = null;
        const t0 = Date.now();
        while (Date.now() - t0 < ROUTE_WAIT) {
          await page.waitForTimeout(300);
          st = await page.evaluate(id => {
            const G = window.nishioGo, P = window.nishioPixel, g = G.guide;
            return { r: P.routeOf() === id ? P.maze.route() : null, d: g ? G.dist(G.me, g) : -1, v: !!G.state.visits[id] };
          }, sp.id);
          if (st.v || (st.r && Date.now() - t0 > 1200)) break;
        }
        row.from = Math.round(st.d); row.route = st.r ? st.r.cells : 0;
        if (st.v) { row.arrived = true; row.sec = 0; row.closest = row.from; continue; }
        if (!st.r) { row.arrived = false; row.closest = row.from; row.note = '道すじが 出ない'; continue; }
        const t1 = Date.now();
        let closest = st.d, lastLen = -1, same = 0, skipIdx = 0, taps = 0;
        row.arrived = false;
        while (Date.now() - t1 < WALK_LIMIT) {
          const s = await page.evaluate(({ id, skipIdx }) => {
            const G = window.nishioGo, P = window.nishioPixel, spot = G.spots.find(x => x.id === id), path = P.maze.routePath();
            const out = { v: !!G.state.visits[id], d: G.dist(G.me, spot), len: path ? path.length : -1, world: document.body.classList.contains('pxw'), info: false };
            const info = document.getElementById('pxInfo');
            if (info && !info.hidden) { out.info = true; info.click(); info.hidden = true; }   // タップで 開いた 説明の 窓は とじて 進む
            if (path && path.length > 1) {
              const cv = document.getElementById('pxCanvas');
              for (let i = Math.max(1, Math.min(5, path.length - 1) - skipIdx); i >= 1; i--) {
                const c = P.tileToClient(path[i][0] * 3 + 1, path[i][1] * 3 + 1);
                if (c && document.elementFromPoint(c.x, c.y) === cv) { out.tap = { x: c.x, y: c.y }; break; }
              }
            }
            return out;
          }, { id: sp.id, skipIdx });
          closest = Math.min(closest, s.d);
          if (s.v) { row.arrived = true; break; }
          if (s.world) { row.note = 'せかいちずが 開いて もどれない'; await page.keyboard.press('ArrowUp'); break; }   // つぎの 名所の ために 矢印キーで めいろに もどす（タップでは もどれない）
          if (s.info) skipIdx = (skipIdx + 1) % 5;   // 絵に 当たって 窓が 開いた：ちがう マスを タップ
          if (s.len === lastLen) same++; else { same = 0; lastLen = s.len; }
          if (same > STALL_TICKS) { row.note = '道すじの のこり ' + s.len + 'マスで 進まない'; break; }
          if (s.tap) { await page.touchscreen.tap(s.tap.x, s.tap.y); taps++; }
          await page.waitForTimeout(300);
        }
        row.sec = +((Date.now() - t1) / 1000).toFixed(1); row.closest = Math.round(closest); row.taps = taps;
        if (!row.arrived && !row.note) row.note = WALK_LIMIT / 1000 + '秒で 着かない';
      }
    }
  } finally { await page.close(); }
  return { rows, errors };
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  let bad = 0;
  const all = { arrow: [], rows: [], errors: {} };
  try {
    all.arrow = await Promise.all(cities.map(c => arrowTap(browser, c)));
    const res = await Promise.all(cities.map(c => reach(browser, c)));
    console.log('\n## 縁の 矢印の タップ');
    for (const a of all.arrow) { console.log(`${a.ok ? 'OK ' : 'NG '} ${a.city}：${a.note}`); if (!a.ok) bad++; }
    cities.forEach((city, i) => {
      const { rows, errors } = res[i];
      all.rows.push(...rows); all.errors[city] = errors;
      console.log(`\n## ${city}（名所ごと。方向 ${dirs.join('')}：道すじ・着いた は「出来た 数/ためした 数」）`);
      console.log('| 名所 | 道すじ | 着いた | いちばん 近づいた m（わるい 方向） | いちばん 長い 秒 | メモ |');
      console.log('|---|---|---|---|---|---|');
      const ids = [...new Set(rows.map(r => r.id))];
      for (const id of ids) {
        const rs = rows.filter(r => r.id === id && !r.skip), fail = rs.filter(r => !r.arrived);
        const worst = fail.length ? Math.max(...fail.map(r => r.closest)) : rs.length ? Math.max(...rs.map(r => r.closest)) : '-';
        const notes = fail.map(r => r.dir + '：' + r.note).join('／') + (rs.length ? '' : 'ためせる 方向が 無い');
        console.log(`| ${rows.find(r => r.id === id).spot} | ${rs.filter(r => r.route || r.arrived).length}/${rs.length} | ${rs.length - fail.length}/${rs.length} | ${worst} | ${rs.length ? Math.max(...rs.map(r => r.sec || 0)) : '-'} | ${notes} |`);
        if (fail.length || !rs.length) bad++;
      }
      const t = rows.filter(r => !r.skip);
      console.log(`${city}：ためした ${t.length} 回・着いた ${t.filter(r => r.arrived).length} 回・道すじ なし ${t.filter(r => !r.route && !r.arrived).length} 回・ページの エラー ${errors.length}`);
      if (errors.length) { bad++; console.log(errors.slice(0, 5).join('\n')); }
    });
    if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(all, null, 1));
  } finally { await browser.close(); }
  console.log(bad ? `\nNG：着けない 名所・わな が ${bad} 件` : '\nOK：ぜんぶの 名所に 着けた');
  process.exitCode = bad ? 1 : 0;
})().catch(e => { console.error(e); process.exitCode = 1; });
