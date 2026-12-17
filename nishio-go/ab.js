// A/B テストの 共通の しくみ（4つの さんぽGO：西尾・岡崎・安城・碧南。2026-12-16 運営者「UI/UX を 改善」「ゲームの プレイの AB テストを したい」。docs/uiux-video-1216.md）
// 言いかた だけ で なく、遊びの 中身（速さ・手本・行き先 など）も 分けて くらべられる よう に、どの 部品からも 同期で 組を 読める 小さな 口。
// どの html でも、ほかの ゲームの 部品 より 先に 読む（西尾：本文の 同期の スクリプトの いちばん はじめ。まちの 版：defer の いちばん はじめ）。
//
// ・実験（experiment）＝ 名前 と 2つ 以上の 組（arm）。下の EXPERIMENTS に 書く か、部品から nsgAB.define(名前, [組…]) で 足す。
// ・組の 決め方：
//     1) URL の ?ab=名前:組（いくつも なら , で 区切る。例 ?ab=rice:light）→ その 組（ためし・確かめ 用。保存 しない）
//     2) この 端末に おぼえた 組（localStorage の nsg_ab:名前）→ 同じ 組（次に 開いても 同じ）
//     3) 等しい わりあいで くじ（crypto が あれば crypto）→ おぼえる
//   保存が 無い・こわれて いる・こばまれる ときも 止まらない：開いて いる 間 だけ その 組。
// ・部品からの 読み方（同期）：nsgAB.arm('名前') → 組の 名前（知らない 実験は ''）。組を 見せた ところ で nsgAB.expose('名前')。ねらいの 動きは nsgAB.goal('名前', 'step')。
//
// ・集める 先（運営者 2026-12-16 決定）：Cloudflare の Worker https://nsg-ab.ricepia.workers.dev/e（POST。この ページが go.ricepia.jp・ricepia-judge.vercel.app の とき だけ 送る。
//   手元・ヘッドレスの 確かめ では 送らない）。計測オフ（nsg_noanalytics＝1。まちの 版は <版>-go:nsg_noanalytics）の 人 からは 送らない。
//   組と くじの 番号は 4つの 版で 同じ もの（window.localStorage の nsg_ab:名前・nsg_ab_sid。版の edition.js の 名前つけ を 通さない）。
//   1件：{ ed：'nishio'|'okazaki'|'anjo'|'hekinan', sid：この ブラウザの くじの 番号（nsg_ab_sid。保存が 無ければ 開いて いる 間 だけ）, ev, ms：ページを 開いて から の ミリ秒, arms：{ 実験: 組 } }
//   ev：ab_expose（はじめて 実験の 中身を 見せた とき 1回。ぜんぶの 組つき）・first_move（はじめて さわった・キー。自動の 手本は 数えない）・
//       spot1・spot2・spot3（はじめて さわって から 1・2・3か所め の 名所に 着いた）・card（カードを 取った。1回の 開きで 20枚 まで）・
//       leave（ページを はなれる pagehide）・<実験>_<step>（nsgAB.goal）
//   送るのは 決まった 名前・組・ミリ秒 だけ。現在地の 座標・名前・入力した 字は 送らない。
//   ためて おいて、かくれた／はなれる とき（visibilitychange・pagehide）と 10件 たまった とき に まとめて 送る（navigator.sendBeacon・text/plain。だめなら fetch keepalive）。
//   1回に 20件・2048バイト まで（こえる ぶんは 分けて 送る）。
// ・ふだんの 計測（nishio-go/analytics.js の window.nsgTrack）にも のせる（ab_exposure・ab_kpi・ab_goal。今まで どおり 公開の ドメイン だけ）。
// ・ゲームの 動き・時間・絵・音は この 部品 だけ では 変えない（変えるのは 組を 読んだ 部品）。
window.nsgAB = (() => {
  'use strict';
  const PREFIX = 'nsg_ab:';
  const SID_KEY = 'nsg_ab_sid';
  const ENDPOINT = 'https://nsg-ab.ricepia.workers.dev/e';
  const ORIGINS = ['https://go.ricepia.jp', 'https://ricepia-judge.vercel.app'];
  const EDS = ['nishio', 'okazaki', 'anjo', 'hekinan'];
  const NAME = /^[a-z0-9_]{1,24}$/;
  const EV = /^[a-z0-9_]{1,32}$/;
  const BATCH = 20, BYTES = 2048, SOON = 10, CARD_CAP = 20, GA_QUEUE = 40;
  // いま 動いて いる 実験（運営者が 決めた ときに ここへ 足す・外す）。
  // fold_label（2026-12-16〜12-17。おわり）：下の 案内の つまみ の 字「いまの 名物を 見る」／「ほかの 名所を さがす」。
  //   店主 2026-12-17「そろえてから 入れる」で、だれにも「ほかの 名所を さがす」（nishio-go/city-pr.js の FOLD_LABEL）。
  //   見せて いない 組を 記録しない よう に、ここから 外した（端末に のこった nsg_ab:fold_label は 読まない）
  // rice（2026-12-16 運営者「ゲームプレイの 中身にも A/B」）：heavy＝いまの 重い 米つぶの 物理（#1658）／ light＝#1658 より 前の 手ざわり（nishio-go/pixel.js の RICE_AB）
  // hedge：firm＝生け垣の はね返り係数 0.3（いま）／ bouncy＝1.0（ぽよんぽよん。rice が heavy の とき だけ 効く）
  // dash（岡崎・安城・碧南 だけ）：on＝時間内に 着く 挑戦（nishio-go/city-dash.js）が いま の とおり／ off＝挑戦 なし
  // xl（2026-12-17。docs/ab-more-1217.md）：on＝地図 で 遊んで いる 間 に 特大カード が 全画面 で 開く（いま。取って 止まって 2.5秒・地図 の 印 を タップ）／
  //   off＝地図 から は 開かない（印 の タップ で カード を 取る の は 同じ。アルバム・「大きく 見る」は 今 の まま）。
  //   style が rich の とき だけ 効く（simple は もとから 特大 なし）。組 は みんな に 記録 する ので、見る ときは style＝rich に しぼる（shared/card-boot.js・gotouchi-cards.js）
  // cheer：off＝いま／ on＝はじめて 地図 に さわった・キー を 押した とき、お米 に 小さな きらめき と やさしい 音（nishio-go/ab-cheer.js。字・窓 なし・時間 は 変えない）
  // どの 実験も 1つめの 組 が いま の 本番 と 同じ 動き。組は 実験 ごとに べつべつに くじ（50:50）
  // style（2026-12-17。nishio-go/ab-style.js が define する。docs/city-style.md）：simple／rich。dash は style が ある 版 では style に したがう（follow：simple → off・rich → on）
  //   ので 自分の くじ を 引かず、送る 組（arms）にも 入れない（2つが まざって 見分けられなく ならない ように）。ab.js だけ の とき（style が 無い）は 今まで どおり。
  const EXPERIMENTS = {
    rice: { arms: ['heavy', 'light'] },
    hedge: { arms: ['firm', 'bouncy'] },
    dash: { arms: ['on', 'off'], eds: ['okazaki', 'anjo', 'hekinan'] },
    xl: { arms: ['on', 'off'] },
    cheer: { arms: ['off', 'on'] },
  };

  const exps = Object.create(null);   // 名前 → [組…]
  const got = Object.create(null);    // 名前 → { arm, src }
  const once = Object.create(null);
  const out = [], sentLog = [], gaQueue = [];
  const now = () => { try { return performance.now(); } catch (e) { return Date.now(); } };

  /* ===== 計算 だけ（画面なしで 動く）===== */
  function rand() {
    try { const c = window.crypto; if (c && typeof c.getRandomValues === 'function') { const a = new Uint32Array(1); c.getRandomValues(a); return a[0] / 4294967296; } } catch (e) { /* Math.random */ }
    return Math.random();
  }
  function split(arms, r) {
    const n = arms.length;
    return arms[Math.min(n - 1, Math.max(0, Math.floor((Number.isFinite(r) ? r : 0) * n)))];
  }
  function parseUrl(search) {
    const res = Object.create(null);
    let v = '';
    try { v = new URLSearchParams(String(search || '')).get('ab') || ''; } catch (e) { v = ''; }
    for (const part of v.split(',')) {
      const [n, a] = part.split(':');
      if (NAME.test(n || '') && NAME.test(a || '')) res[n] = a;
    }
    return res;
  }
  function okArms(arms) { return Array.isArray(arms) && arms.length >= 2 && arms.every(a => typeof a === 'string' && NAME.test(a)) && new Set(arms).size === arms.length; }
  // 送る 1件を 決まりの 形に そろえる（形が ちがえば null）
  function item(ed, sid, ev, ms, arms) {
    if (!EDS.includes(ed) || !/^[a-z0-9]{8,32}$/.test(String(sid)) || !EV.test(String(ev)) || !Number.isFinite(ms)) return null;
    const a = {};
    for (const [k, v] of Object.entries(arms || {})) if (NAME.test(k) && NAME.test(String(v))) a[k] = String(v);
    return { ed, sid, ev, ms: Math.max(0, Math.round(ms)), arms: a };
  }
  // 20件・2048バイト まで の まとまり に 分ける（1件 で こえる ものは すてる）
  function chunks(items) {
    const res = [];
    let cur = [];
    for (const it of items) {
      if (JSON.stringify([it]).length > BYTES) continue;
      const next = cur.concat([it]);
      if (next.length > BATCH || JSON.stringify(next).length > BYTES) { if (cur.length) res.push(cur); cur = [it]; } else cur = next;
    }
    if (cur.length) res.push(cur);
    return res;
  }
  // 版：html の <script src="nishio-go/ab.js" data-ed="…"> → ページの 名前（/okazaki-go.html・/okazaki-go/）→ 版の 名前 → 西尾
  function edOf(path, ed, tag) {
    if (EDS.includes(tag)) return tag;
    const m = String(path || '').match(/(?:^|\/)(nishio|okazaki|anjo|hekinan)-go(?:\.html|\/)?$/);
    if (m) return m[1];
    return EDS.includes(ed) ? ed : 'nishio';
  }
  let TAG = '';
  try { TAG = (document.currentScript && document.currentScript.dataset && document.currentScript.dataset.ed) || ''; } catch (e) { TAG = ''; }
  function edNow() {
    let hint = '';
    try { hint = window.NSG_EDITION && window.NSG_EDITION.id; } catch (e) { hint = ''; }
    return edOf(window.location && window.location.pathname, hint, TAG);
  }

  /* ===== 組 ===== */
  function store(kind) { try { return window[kind] || null; } catch (e) { return null; } }
  let urlArms = null;
  function define(name, arms) {
    if (!NAME.test(String(name)) || !okArms(arms)) return false;
    if (!exps[name]) exps[name] = arms.slice();
    return true;
  }
  // したがう 実験（2026-12-17 style）：name の 組を、くじ を 引かずに leader の 組から 決める（map：leader の 組 → name の 組）。
  // URL の ?ab=name:組 は ためし 用に そのまま 効く。したがう 実験は 送る 組（arms）に 入れない（leader の 組で 決まる ので）。
  // leader が 無い 版（定義 されて いない）では 今まで どおり 自分の くじ。
  const follows = Object.create(null);
  function follow(name, leader, map) {
    if (!NAME.test(String(name)) || !NAME.test(String(leader)) || name === leader || !map || typeof map !== 'object') return false;
    if (got[name] && got[name].src !== 'url') delete got[name];
    follows[name] = { leader, map: Object.assign(Object.create(null), map) };
    return true;
  }
  function arm(name) {
    if (got[name]) return got[name].arm;
    const arms = exps[name];
    if (!arms) return '';
    if (!urlArms) urlArms = parseUrl(window.location && window.location.search);
    if (urlArms[name] && arms.includes(urlArms[name])) { got[name] = { arm: urlArms[name], src: 'url' }; return got[name].arm; }
    const f = follows[name];
    if (f && exps[f.leader]) {
      const a = f.map[arm(f.leader)];
      if (arms.includes(a)) { got[name] = { arm: a, src: 'follow' }; return a; }
    }
    const s = store('localStorage');
    let a = '', src = 'new';
    if (s) { try { const old = s.getItem(PREFIX + name); if (arms.includes(old)) { a = old; src = 'saved'; } } catch (e) { a = ''; } }
    if (!a) {
      a = split(arms, rand());
      if (s) { try { s.setItem(PREFIX + name, a); } catch (e) { /* 開いて いる 間 だけ */ } }
    }
    got[name] = { arm: a, src };
    return a;
  }
  // 広告 の 印（2026-12-17。docs/ab-more-1217.md）：URL の utm_content → ad、utm_source → src を arms に 足す（どの 広告・リンク から 来た 人 の 遊び か を 見る）。
  // 実験 では ない（くじ・保存 なし）。開いた とき に 1回 だけ URL から 読む。小文字 に して /^[a-z0-9_]{1,24}$/ に 合わない もの は 送らない。
  // Worker が 受ける arms は 8つ まで：こえる ときは src から 外す
  const ARMS_MAX = 8;
  function adTag(v) { const t = typeof v === 'string' ? v.toLowerCase() : ''; return NAME.test(t) ? t : ''; }
  const AD = (() => {
    try { const q = new URLSearchParams(window.location.search || ''); return { ad: adTag(q.get('utm_content')), src: adTag(q.get('utm_source')) }; } catch (e) { return { ad: '', src: '' }; }
  })();
  function arms() {
    const a = {};
    for (const n of Object.keys(exps)) { if (follows[n] && exps[follows[n].leader]) { arm(n); continue; } a[n] = arm(n); }
    const used = Object.keys(a).filter(k => NAME.test(String(a[k]))).length;
    if (AD.ad && used < ARMS_MAX) a.ad = AD.ad;
    if (AD.src && used + (a.ad ? 1 : 0) < ARMS_MAX) a.src = AD.src;
    return a;
  }

  /* ===== 送る ===== */
  function makeSid() { let s = ''; while (s.length < 16) s += Math.floor(rand() * 36).toString(36); return s.slice(0, 16); }
  let sid = '';
  function getSid() {
    if (sid) return sid;
    const s = store('localStorage');
    try { const old = s && s.getItem(SID_KEY); if (/^[a-z0-9]{8,32}$/.test(old || '')) { sid = old; return sid; } } catch (e) { /* 下で 作る */ }
    sid = makeSid();
    try { if (s) s.setItem(SID_KEY, sid); } catch (e) { /* 開いて いる 間 だけ */ }
    return sid;
  }
  // 計測オフ：西尾は nsg_noanalytics、まちの 版は <版>-go:nsg_noanalytics（edition.js が 版の 名前を 前に つけて しまう。edition-walk.js の noAnalyticsKey）
  function analyticsOff() {
    try {
      const s = window.localStorage, ed = edNow();
      return s.getItem('nsg_noanalytics') === '1' || (ed !== 'nishio' && s.getItem(ed + '-go:nsg_noanalytics') === '1');
    } catch (e) { return false; }
  }
  // 自動の ブラウザ（navigator.webdriver が true：Playwright・Selenium など）からは 送らない（2026-12-17、本番の 記録に 試験の 開き が まざって いた）。
  // 運営の 本番 の 見回り（ヘッドレス）も 送らなく なる。遊び・組 は 今 の まま（送らない だけ）
  function botLike() { try { return typeof navigator !== 'undefined' && !!navigator && navigator.webdriver === true; } catch (e) { return false; } }
  function canSend() { let o = ''; try { o = window.location.origin; } catch (e) { o = ''; } return ORIGINS.includes(o) && !analyticsOff() && !botLike(); }
  function post(body) {
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'text/plain' }))) return true;
    } catch (e) { /* fetch へ */ }
    try { if (typeof fetch === 'function') { fetch(ENDPOINT, { method: 'POST', body, keepalive: true, mode: 'cors', credentials: 'omit', headers: { 'Content-Type': 'text/plain' } }).catch(() => {}); return true; } } catch (e) { /* 送れなくても 遊びは 続く */ }
    return false;
  }
  function flush() {
    gaFlush();
    if (!out.length) return 0;
    const items = out.splice(0);
    if (!canSend()) return 0;
    let n = 0;
    for (const c of chunks(items)) { if (post(JSON.stringify(c))) n += c.length; }
    return n;
  }
  function record(ev, ms) {
    const it = item(edNow(), getSid(), ev, ms === undefined ? now() : ms, arms());
    if (!it) return false;
    sentLog.push(it);
    if (sentLog.length > 200) sentLog.shift();
    out.push(it);
    if (out.length >= SOON) flush();
    return true;
  }
  // ふだんの 計測（GA）にも のせる
  function gaFlush() {
    if (typeof window.nsgTrack !== 'function') return;
    let x;
    while ((x = gaQueue.shift())) { try { window.nsgTrack(x[0], x[1]); } catch (e) { /* noop */ } }
  }
  function ga(name, params) { if (gaQueue.length < GA_QUEUE) gaQueue.push([name, params]); gaFlush(); }

  function expose(name) {
    const a = arm(name);
    if (!a || once['x|' + name]) return false;
    once['x|' + name] = true;
    exposeAll();
    ga('ab_exposure', { ab_exp: name, ab_arm: a, ab_src: got[name].src });
    return true;
  }
  function goal(name, step) {
    const a = got[name] && got[name].arm;
    const st = NAME.test(String(step)) ? String(step) : 'goal';
    const ev = (name + '_' + st).slice(0, 32);
    if (!a || once['g|' + ev]) return false;
    once['g|' + ev] = true;
    record(ev);
    ga('ab_goal', { ab_exp: name, ab_arm: a, step: st });
    return true;
  }
  // ab_expose：1回の 開きで 1回、ぜんぶの 組つき（はじめて 実験の 中身を 見せた とき か、はじめて さわった とき の 早い ほう）
  function exposeAll() { if (once.expose) return; once.expose = true; record('ab_expose'); }
  function kpi(step) {
    if (!EV.test(String(step)) || once['k|' + step]) return false;
    once['k|' + step] = true;
    if (step === 'first_move') exposeAll();   // 遊びの 実験（rice・hedge・dash）は 動かした とき に 中身が 出る
    const ms = now();
    record(step, ms);
    ga('ab_kpi', { step, secs: Math.round(ms / 100) / 10 });
    return true;
  }

  for (const [n, x] of Object.entries(EXPERIMENTS)) if (!x.eds || x.eds.includes(edNow())) define(n, x.arms);

  /* ===== 遊びの 数 ===== */
  function cardKey() { const ed = edNow(); return ed === 'nishio' ? 'nsg_gotouchi' : ed + '-go:nsg_gotouchi'; }
  function cardCount() {
    try { const o = JSON.parse(window.localStorage.getItem(cardKey()) || 'null'); return o && Array.isArray(o.got) ? o.got.length : 0; } catch (e) { return null; }
  }
  function watch() {
    if (typeof document === 'undefined' || !document.addEventListener) return;
    const onFirst = e => {
      if (e && e.isTrusted === false) return;   // 自動の 手本・合成の クリックは 数えない
      kpi('first_move');
      for (const t of ['pointerdown', 'keydown']) document.removeEventListener(t, onFirst, true);
    };
    for (const t of ['pointerdown', 'keydown']) document.addEventListener(t, onFirst, { capture: true, passive: true });
    // 名所：はじめて さわって から ふえた 数（保存から 読んだ 前の 記録 は 数えない）。カード：開いた とき の 数 から ふえた 数（20枚 まで）
    let base = null, cards = cardCount(), cardsSent = 0;
    const visits = () => { try { const v = window.nishioGo && window.nishioGo.state && window.nishioGo.state.visits; return v && typeof v === 'object' ? Object.keys(v).length : null; } catch (e) { return null; } };
    const tick = () => {
      const n = visits();
      if (n !== null) {
        if (base === null || !once['k|first_move']) base = n;
        else for (let i = 1; i <= Math.min(3, n - base); i++) kpi('spot' + i);
      }
      const c = cardCount();
      if (c !== null) {
        if (cards === null) cards = c;
        while (c > cards && cardsSent < CARD_CAP) { cards++; cardsSent++; record('card'); }
        if (c > cards) cards = c;
      }
    };
    if (typeof setInterval === 'function') setInterval(tick, 500);
    document.addEventListener('visibilitychange', () => { if (document.hidden) { tick(); flush(); } });
    window.addEventListener('pagehide', () => {
      tick();
      if (!once.leave) { once.leave = true; record('leave'); ga('ab_kpi', { step: 'leave', secs: Math.round(now() / 100) / 10, transport_type: 'beacon' }); }
      flush();
    });
    window.addEventListener('load', gaFlush);
  }
  try { watch(); } catch (e) { /* 数が とれなくても 遊びは 続く */ }

  return { PREFIX, SID_KEY, ENDPOINT, ORIGINS, EXPERIMENTS, ARMS_MAX, adTag, split, parseUrl, item, chunks, edOf, edNow, define, follow, arm, arms, expose, goal, kpi, record, flush, canSend,
    get sent() { return sentLog.slice(); }, get pending() { return out.length; } };
})();
