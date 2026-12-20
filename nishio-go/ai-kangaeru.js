// きろくの なぞなぞ。答えは 押してから。ヒントは 押した ときだけ。
// ポイント・行き先・ゴール・カードは 変えない。保存は nsg_ai_kangaeru だけ。
(function (root) {
  'use strict';
  var KEY = 'nsg_ai_kangaeru';
  var VER = 1;
  var LIST = [
    { id: 'tencha', q: '抹茶の もとは どっち？', a: 'てん茶', b: 'ほうじ茶', hints: ['葉を 蒸して 乾かす', '石臼で ひく まえ'] },
    { id: 'chatsumi', q: '茶摘みは いつごろ？', a: '4月末〜5月', b: '11月ごろ', hints: ['あたたかく なって から', '新芽が のびる ころ'] },
    { id: 'kiri', q: 'てん茶を 育てる 霧の 川は？', a: '矢作川', b: '木曽川', hints: ['西尾を 流れる 川', '南の 海へ 向かう'] },
    { id: 'saijo', q: '西尾城の はじめを 築いた 人は？', a: '足利義氏', b: '吉良義央', hints: ['鎌倉の はじめの 人', '西条城が もと'] },
    { id: 'rokuman', q: '城下町は 何万石？', a: '6万石', b: '3万石', hints: ['大給松平家の 城下', '3つでは 足りない'] },
    { id: 'gion', q: '城下の まつりは どっち？', a: '西尾祇園祭', b: '大提灯まつり', hints: ['城下町の にぎわい', '西尾の まちの まつり'] },
    { id: 'unagi', q: '一色の うなぎは 全国の どのくらい？', a: '約2割', b: '約8割', hints: ['半分より 少ない', '10のうち 2つくらい'] },
    { id: 'yoman', q: '一色の 養鰻は いつから？', a: '明治27年', b: '昭和27年', hints: ['明治の ころ', '1894年と 同じ 年'] },
    { id: 'chochin', q: '一色の 大きな まつりは？', a: '大提灯まつり', b: '祇園祭', hints: ['夜に あかりが ともる', '大きな ちょうちん'] },
    { id: 'kogane', q: '吉良の 田を 守る 堤は？', a: '黄金堤', b: '銀の堤', hints: ['稲が 金色に なった あと', '1686年に 築いた と 伝わる'] },
    { id: 'mange', q: '吉良の ガラスの 大きな ものは？', a: '万華鏡', b: '風車', hints: ['筒の 中で 模様が まわる', 'のぞいて 見る'] },
    { id: 'saku', q: '一色港から 佐久島は 船で どのくらい？', a: '約20分', b: '約2時間', hints: ['高速船で わたる', '1時間より みじかい'] },
    { id: 'kabe', q: '佐久島の 集落の 壁は？', a: '黒壁', b: '白壁', hints: ['明るい 色では ない', '島の 家なみ'] },
    { id: 'yama', q: '幡豆の 山並みは どの 山？', a: '三ヶ根山', b: '富士山', hints: ['幡豆から 見える 山', '山の 上に 道が のぼる'] },
    { id: 'hana', q: '幡豆で 知られる 花は？', a: 'カーネーション', b: 'チューリップ', hints: ['花きの 産地の 花', '畑で 育てる 花'] },
    { id: 'yahagi', q: '矢作川は 西尾で どこへ 注ぐ？', a: '三河湾', b: '伊勢湾', hints: ['まちの 南の 海', '名前に 三河が 入る'] },
    { id: 'medaka', q: '田んぼに いる 絶滅危惧II類の 魚は？', a: 'メダカ', b: 'ドジョウ', hints: ['田んぼの 水に すむ', '小さい 淡水の 魚'] },
    { id: 'togu', q: 'お米を といだ あとは？', a: '炊く', b: '乾かす', hints: ['水を きって から', 'お鍋か 炊飯器'] },
    { id: 'ho', q: '稲が 黄金色に なる ころは？', a: '秋', b: '春', hints: ['すずしく なる ころ', '実が 入った あと'] }
  ];

  function num(v) {
    return (typeof v === 'number' && isFinite(v) && v >= 0) ? Math.min(1000000, Math.floor(v)) : 0;
  }
  function parse(text) {
    var o = null;
    try { o = typeof text === 'string' ? JSON.parse(text || 'null') : text; } catch (e) { o = null; }
    if (!o || typeof o !== 'object' || o.v !== VER) return { ok: 0, tried: 0 };
    var tried = num(o.tried), ok = num(o.ok);
    if (ok > tried) ok = tried;
    return { ok: ok, tried: tried };
  }
  function pack(mem) {
    var tried = num(mem && mem.tried), ok = num(mem && mem.ok);
    if (ok > tried) ok = tried;
    return { v: VER, ok: ok, tried: tried };
  }
  function readStore(store) {
    try {
      if (!store || typeof store.getItem !== 'function') return { ok: 0, tried: 0 };
      return parse(store.getItem(KEY));
    } catch (e) { return { ok: 0, tried: 0 }; }
  }
  function writeStore(store, mem) {
    try {
      if (!store || typeof store.setItem !== 'function') return false;
      store.setItem(KEY, JSON.stringify(pack(mem)));
      return true;
    } catch (e) { return false; }
  }
  function start(item, rnd) {
    var r = typeof rnd === 'function' ? rnd : Math.random;
    var flip = r() < 0.5;
    return {
      id: item.id, q: item.q,
      choices: flip ? [item.b, item.a] : [item.a, item.b],
      answer: flip ? 1 : 0,
      hints: item.hints.slice(), step: 0, done: false, hit: false
    };
  }
  function sayOf(q) {
    if (!q || !q.done) return '';
    if (!q.hit) return 'こたえは ' + q.choices[q.answer];
    try { var t = root.nsgAiKotoba.tone('kanHit', q.id.length); if (t) return t; } catch (e) {}
    return 'そのとおり';
  }
  function view(q) {
    if (!q) return null;
    var hints = [], i;
    for (i = 0; i < q.step && i < q.hints.length; i++) hints.push(q.hints[i]);
    return {
      id: q.id, q: q.q, choices: [q.choices[0], q.choices[1]],
      hints: hints, done: !!q.done, hit: q.done ? !!q.hit : null, say: sayOf(q)
    };
  }
  function hint(q) {
    if (!q || q.done) return q;
    if (q.step < q.hints.length) q.step += 1;
    return q;
  }
  function answer(q, side, mem) {
    if (!q || q.done || (side !== 0 && side !== 1)) return q;
    q.done = true;
    q.hit = side === q.answer;
    if (mem && typeof mem === 'object') {
      mem.tried = num(mem.tried) + 1;
      if (q.hit) mem.ok = num(mem.ok) + 1;
    }
    return q;
  }
  function pick(list, seen, rnd) {
    var r = typeof rnd === 'function' ? rnd : Math.random;
    var have = Array.isArray(seen) ? seen : [];
    var left = [], i;
    for (i = 0; i < list.length; i++) if (have.indexOf(list[i].id) < 0) left.push(list[i]);
    if (!left.length) { have.length = 0; left = list.slice(); }
    var item = left[Math.min(left.length - 1, Math.floor(r() * left.length))];
    have.push(item.id);
    return item;
  }
  function blocked(doc) {
    try {
      if (!doc || doc.hidden) return true;
      var boot = doc.getElementById('bootCover');
      if (boot && !(boot.classList && boot.classList.contains('off'))) return true;
      var intro = doc.getElementById('intro');
      if (intro && !intro.hidden) return true;
      var log = doc.getElementById('panel-log');
      if (!log || log.hidden) return true;
      var ids = ['howto', 'share', 'coupon', 'pxInfo', 'nazoWin', 'reward'];
      for (var i = 0; i < ids.length; i++) {
        var el = doc.getElementById(ids[i]);
        if (!el || el.hidden) continue;
        // ごほうびの 枠は いつも ページに ある。出ている とき（show）だけ 止める
        if (ids[i] === 'reward' && el.classList && el.classList.contains && !el.classList.contains('show')) continue;
        return true;
      }
      return false;
    } catch (e) { return true; }
  }

  var api = {
    KEY: KEY, VER: VER, LIST: LIST, parse: parse, pack: pack,
    readStore: readStore, writeStore: writeStore,
    start: start, view: view, hint: hint, answer: answer, pick: pick, blocked: blocked
  };
  root.NISHIO_AI_KANGAERU = api;

  if (!root.document || typeof root.document.getElementById !== 'function' || root.__nsgAiKan) return;

  function mount() {
    var doc = root.document;
    var log = doc.getElementById('panel-log');
    if (!log || root.__nsgAiKan) return;
    root.__nsgAiKan = 1;
    var css = '#aiKangaeru{margin:16px auto}' +
      '#aiKangaeru .ai-kan-q{margin:0 0 8px;font-weight:700;line-height:1.5}' +
      '#aiKangaeru .ai-kan-hints{margin:0 0 4px;line-height:1.5;white-space:pre-line}' +
      '#aiKangaeru .ai-kan-hints:empty{display:none}' +
      '#aiKangaeru button.btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;margin-top:8px;white-space:normal;line-height:1.35;padding:8px 12px;box-sizing:border-box;touch-action:manipulation;-webkit-tap-highlight-color:transparent}' +
      '#aiKangaeru .ai-kan-say{margin:8px 0 0;line-height:1.5}' +
      '@media (prefers-reduced-motion:reduce){#aiKangaeru,#aiKangaeru *{animation:none!important;transition:none!important}}';
    var style = doc.createElement('style');
    style.id = 'aiKangaeruStyle';
    style.textContent = css;
    (doc.head || doc.documentElement).appendChild(style);

    function node(tag, cls, text) {
      var n = doc.createElement(tag);
      if (cls) n.className = cls;
      if (text) n.textContent = text;
      return n;
    }
    function button(text) {
      var b = node('button', 'btn', text);
      b.type = 'button';
      return b;
    }
    var card = node('section', 'card');
    card.id = 'aiKangaeru';
    card.hidden = true;
    var qEl = node('p', 'ai-kan-q');
    var hEl = node('p', 'ai-kan-hints');
    var hintBtn = button('ヒント');
    var b0 = button('');
    var b1 = button('');
    var sayEl = node('p', 'ai-kan-say');
    sayEl.hidden = true;
    var nextBtn = button('つぎ');
    nextBtn.hidden = true;
    var title = node('p', 'ai-kan-title', '🤔 かんがえる なぞなぞ');
    title.id = 'aiKanTitle';
    card.appendChild(title);
    card.appendChild(qEl);
    card.appendChild(hEl);
    card.appendChild(hintBtn);
    card.appendChild(b0);
    card.appendChild(b1);
    card.appendChild(sayEl);
    card.appendChild(nextBtn);
    log.appendChild(card);

    var mem = { ok: 0, tried: 0 };
    try { mem = readStore(root.localStorage); } catch (e) { mem = { ok: 0, tried: 0 }; }
    var seen = [];
    var cur = null;

    function paint() {
      if (!cur) return;
      var v = view(cur);
      qEl.textContent = v.q;
      hEl.textContent = v.hints.join('\n');
      b0.textContent = v.choices[0];
      b1.textContent = v.choices[1];
      sayEl.textContent = v.say;
      sayEl.className = 'ai-kan-say' + (v.hit ? ' is-yay' : '');
      sayEl.hidden = !v.done;
      nextBtn.hidden = !v.done;
      b0.disabled = v.done;
      b1.disabled = v.done;
      hintBtn.disabled = v.done || cur.step >= cur.hints.length;
    }
    function ensure() {
      if (cur) return;
      cur = start(pick(LIST, seen, Math.random), Math.random);
      paint();
    }
    function sync() {
      if (doc.hidden) {
        if (!card.hidden) card.hidden = true;
        return;
      }
      var show = !blocked(doc);
      if (show) ensure();
      if (card.hidden !== !show) card.hidden = !show;
      if(show)try{root.__nsgPlay&&root.__nsgPlay('kangaeru')}catch(e){}
    }
    function choose(side) {
      if (!cur || cur.done) return;
      answer(cur, side, mem);
      try { writeStore(root.localStorage, mem); } catch (e) { /* 保存が 使えなくても つづける */ }
      paint();
    }
    hintBtn.addEventListener('click', function () { hint(cur); paint(); });
    b0.addEventListener('click', function () { choose(0); });
    b1.addEventListener('click', function () { choose(1); });
    nextBtn.addEventListener('click', function () {
      cur = start(pick(LIST, seen, Math.random), Math.random);
      paint();
    });
    doc.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.closest && t.closest('[data-tab="log"], #panel-log')) sync();
    }, true);
    doc.addEventListener('visibilitychange', sync);
    if (root.addEventListener) { root.addEventListener('pagehide', sync); root.addEventListener('pageshow', sync); }
    root.setInterval(sync, 400);
    sync();
  }

  if (root.document.getElementById('panel-log')) mount();
  else if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
