// まちの 版（岡崎・安城・碧南・蒲郡・高浜・幸田）の 名所に 本当に 着けるか を ぜんぶの 名所で 確かめる（2026-12-12「ゴールに 着けない」の 指摘から）。
// 使い方：リポジトリの いちばん 上で python3 -m http.server 8000 を 動かし、
//   node tools/playtest-city-reach.js [http://localhost:8000/] [--city=okazaki,anjo,hekinan,gamagori,takahama,kota] [--dirs=NESW] [--only=castle] [--json=out.json] [--pixel=古い min/pixel.js]
// やる こと（スマホの 形 390×844・本物に 近い 指の タップ。外の サイトへは つながない）：
//   1. 縁の 矢印（ゴールが 画面の 外の とき の 黄色い 矢印）を タップしても めいろの まま か（まちの 版には せかいちずから もどる ボタンが 無い）
//   2. 名所ごとに、北・東・南・西へ 約300m はなれた 所（まちの 外は とばす）に お米を 置き、その 名所を 行き先に えらぶ →
//      道すじが 出るか → 道すじの 先（5マス先 まで）を タップして たどり、「ついたよ」（めぐった 記録）に なるか。いちばん 近づいた 距離と かかった 秒を 表に する
//   3. 縁の 矢印の 向き（390×844 と 568×320）：遠い 名所へ 道すじを タップで たどる 間（--aimsec=20 秒）、矢印の 向きが「お米 → 道すじの 2マス先」の 向きから
//      90度 より 大きく ずれないか。ずれの 大きさ（中央・最大）と、0.1秒の 間に 向きが とぶ 大きさも 出す（MZ_AIM_AHEAD を 変えた ときの くらべ用）
// 着けない 名所・矢印の わな・うしろ向きの 矢印 が 1つ でも あれば、また --only= が どの 名所にも 当たらなければ、0 で ない 番号で 終わる。
// --pixel：min/pixel.js を 手元の 別の ファイルに 差しかえて 開く（直す 前と くらべる とき）
'use strict';
const fs = require('node:fs');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const opt = name => { const a = args.find(x => x.startsWith('--' + name + '=')); return a ? a.slice(name.length + 3) : ''; };
const base = (args.find(a => /^https?:/.test(a)) || 'http://localhost:8000/').replace(/[^/]*$/, '');
const cities = (opt('city') || 'okazaki,anjo,hekinan,gamagori,takahama,kota').split(',').filter(Boolean);
const dirs = (opt('dirs') || 'NESW').toUpperCase().split('').filter(d => 'NESW'.includes(d));
const only = opt('only'), jsonOut = opt('json'), pixelFile = opt('pixel');
const DIR = { N: [1, 0], E: [0, 1], S: [-1, 0], W: [0, -1] };
const FROM_M = 300;          // 名所から この 距離の 所に 置く
const ROUTE_WAIT = 15000;    // 道すじを 待つ（地図の 区域は あとから 読みこむ。道さがしは 1.5秒 おきに やり直す）
const WALK_LIMIT = 90000;    // たどる 時間の 上限
const STALL_TICKS = 45;      // 道すじの のこりが へらない まま の 回数（1回 0.3秒）

async function open(browser, city, viewport = { width: 390, height: 844 }) {
  const page = await browser.newPage({ viewport, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route(/^https?:\/\/(?!(?:localhost|127\.0\.0\.1)(?::\d+)?(?:\/|$))/, r => r.abort());   // localhost.example の ような 名前は 通さない
  if (pixelFile) await page.route('**/nishio-go/min/pixel.js*', r => r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(pixelFile, 'utf8') }));
  await page.goto(base + city + '-go.html');
  await page.waitForFunction(() => window.nishioPixel?.roll?.x != null && !document.querySelector('#destination').disabled, null, { timeout: 30000 });
  return { page, errors };
}

// 1. 縁の 矢印の タップ
async function arrowTap(browser, city) {
  const { page } = await open(browser, city);
  try {
    await page.evaluate(() => {   // 5ばんめに 近い 名所（5か所未満は一番遠い名所）（画面の 外）を 行き先に
      const G = window.nishioGo, far = G.spots.map(s => [G.dist(G.me, s), s]).sort((a, b) => a[0] - b[0])[Math.min(4, G.spots.length-1)][1];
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

// 3. 縁の 矢印の 向き
const AIM_SEC = Number(opt('aimsec')) || 20;
async function arrowAim(browser, city, viewport) {
  const { page } = await open(browser, city, viewport);
  const out = { city, vp: viewport.width + '×' + viewport.height, n: 0, back: 0, max: 0, med: 0, jump: 0 };
  try {
    await page.evaluate(() => {   // いちばん 遠い 名所（歩いて いる 間 ずっと 画面の 外）
      const G = window.nishioGo, far = G.spots.map(s => [G.dist(G.me, s), s]).sort((a, b) => b[0] - a[0])[0][1];
      const d = document.getElementById('destination'); d.value = far.id; d.dispatchEvent(new Event('change'));
    });
    const devs = [];
    let prev = null, lastTap = 0;
    const t0 = Date.now();
    while (Date.now() - t0 < AIM_SEC * 1000) {
      const s = await page.evaluate(() => {
        const P = window.nishioPixel, path = P.maze.routePath(), a = P.goalArrowAngle ? P.goalArrowAngle() : null, r = P.roll, o = { a: null };
        const info = document.getElementById('pxInfo'); if (info && !info.hidden) { info.click(); info.hidden = true; }
        if (path && path.length >= 3 && a !== null && r.x !== null) { const c = path[2]; o.a = a; o.ref = Math.atan2((c[1] + 0.5) * 3 - r.y, (c[0] + 0.5) * 3 - r.x); }
        if (path && path.length > 1) {
          const cv = document.getElementById('pxCanvas');
          for (let i = Math.min(5, path.length - 1); i >= 1; i--) { const c = P.tileToClient(path[i][0] * 3 + 1, path[i][1] * 3 + 1); if (c && document.elementFromPoint(c.x, c.y) === cv) { o.tap = { x: c.x, y: c.y }; break; } }
        }
        return o;
      });
      const turn = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) * 180 / Math.PI;
      if (s.a !== null) {
        const d = turn(s.a, s.ref);
        devs.push(d); if (d > 90) out.back++;
        if (prev !== null) out.jump = Math.max(out.jump, turn(s.a, prev));
        prev = s.a;
      } else prev = null;
      if (s.tap && Date.now() - lastTap > 600) { await page.touchscreen.tap(s.tap.x, s.tap.y); lastTap = Date.now(); }
      await page.waitForTimeout(100);
    }
    devs.sort((a, b) => a - b);
    out.n = devs.length; out.max = Math.round(devs[devs.length - 1] || 0); out.med = Math.round(devs[devs.length >> 1] || 0); out.jump = Math.round(out.jump);
  } finally { await page.close(); }
  return out;
}

// 2. 名所ごとに 着けるか
async function reach(browser, city) {
  const { page, errors } = await open(browser, city);
  const rows = [];
  try {
    const spots = await page.evaluate(() => window.nishioGo.spots.map(s => ({ id: s.id, name: s.name, lat: s.lat, lng: s.lng })));
    for (const sp of spots) {
      if (only && !sp.id.includes(only)) continue;
      // 竹島の周囲300mは海。4方向の試行に、陸側の竹島水族館から橋を渡る試行を加える。
      const bridge = city === 'gamagori' && sp.id === 'f-gamagori-takeshima';
      for (const dn of bridge ? [...dirs, '竹島水族館'] : dirs) {
        const [dla, dln] = DIR[dn] || [0,0];
        const o = dn === '竹島水族館' ? spots.find(s=>s.id === 'f-gamagori-aquarium') : { lat: sp.lat + dla * FROM_M / 111000, lng: sp.lng + dln * FROM_M / (111000 * Math.cos(sp.lat * Math.PI / 180)) };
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
  const all = { arrow: [], aim: [], rows: [], errors: {} };
  try {
    all.arrow = await Promise.all(cities.map(c => arrowTap(browser, c)));
    all.aim = [];
    for (const vp of [{ width: 390, height: 844 }, { width: 568, height: 320 }]) all.aim.push(...await Promise.all(cities.map(c => arrowAim(browser, c, vp))));
    const res = await Promise.all(cities.map(c => reach(browser, c)));
    console.log('\n## 縁の 矢印の タップ');
    for (const a of all.arrow) { console.log(`${a.ok ? 'OK ' : 'NG '} ${a.city}：${a.note}`); if (!a.ok) bad++; }
    console.log('\n## 縁の 矢印の 向き（お米 → 道すじの 2マス先 との ずれ。度）');
    for (const a of all.aim) {
      const ok = a.n > 0 && !a.back;
      console.log(`${ok ? 'OK ' : 'NG '} ${a.city} ${a.vp}：見た ${a.n} 回・中央 ${a.med}・最大 ${a.max}・90度 より 大きい ${a.back} 回・0.1秒の とび 最大 ${a.jump}` + (a.n ? '' : '（矢印が 出なかった）'));
      if (!ok) bad++;
    }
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
    if (!all.rows.length) bad++;   // --only= が どの 名所にも 当たらない：何も 確かめて いない のに OK に しない
    if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(all, null, 1));
  } finally { await browser.close(); }
  console.log(bad ? `\nNG：着けない 名所・わな が ${bad} 件` : '\nOK：ぜんぶの 名所に 着けた');
  process.exitCode = bad ? 1 : 0;
})().catch(e => { console.error(e); process.exitCode = 1; });
