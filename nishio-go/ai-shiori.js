// あそびかた（10機能の しおり）と、さんぽ帳の 7日、おてつだいの 回数。
// 保存は nsg_ai_sanpo_week と nsg_ai_otetsudai_help だけ。nsg_state は 読まない・書かない。
// 近藤米穀店らいすぴあ制作・非公式。
(function (root) {
  'use strict';
  var WEEK = 'nsg_ai_sanpo_week';
  var HELP = 'nsg_ai_otetsudai_help';
  var ROLES = ['chikaku', 'kiroku', 'yasumi'];
  var GUIDE = [
    ['たしかめ算', 'きろくで 順番を 入れかえる', 'きろくの 中。タップで 順番を 入れかえる'],
    ['めくばせ', '止まると お米が 近くを 見る', '地図で 少し 止まると、お米が 近くの ほうを 見る'],
    ['さきまわり', '見るか あとで えらぶ', '地図に つぎの 場所。見るか あとで は 自分で えらぶ'],
    ['かるい ことば', '文を 短く できる', 'きろくの 文を 短く。せっていの「文字を多め」で 少し 足す'],
    ['ことばの ボタン', '💬 から 画面を 開く', '地図の 💬。きろくや アルバムを 1回で 開く'],
    ['かんがえる', 'なぞなぞ。ヒントは あと', 'きろくの なぞなぞ。ヒントは 押した ときだけ'],
    ['あいづち', '歩くと そばで 反応', '歩いたり 止まったり すると、お米が そばで 短く 反応する'],
    ['さんぽ帳', 'きょうを ふりかえる', 'きろくを 開くと、きょうと 7日を ふりかえる'],
    ['きれはし', '帯を もとにもどす', 'きろくの 絵を 帯に 分けて、タップで もどす'],
    ['おてつだい', '3つの 係の 案', 'きろくの ちかく係・きろく係・やすみ係。決めるのは 自分']
  ];

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(ms) {
    try { if (root.__nsgDay && root.__nsgDay.ymd) return root.__nsgDay.ymd(ms); } catch (e) { /* 共通が 無い ときは 下 */ }
    var n = ms == null ? Date.now() : Number(ms);
    if (!isFinite(n)) n = Date.now();
    var t = new Date(n + 9 * 3600 * 1000);
    return t.getUTCFullYear() + '-' + pad(t.getUTCMonth() + 1) + '-' + pad(t.getUTCDate());
  }
  function prevDay(day) {
    var p = String(day || '').split('-');
    var dt = new Date(Date.UTC(+p[0], (+p[1] || 1) - 1, +p[2] || 1));
    if (!isFinite(dt.getTime())) return '';
    dt.setUTCDate(dt.getUTCDate() - 1);
    return dt.getUTCFullYear() + '-' + pad(dt.getUTCMonth() + 1) + '-' + pad(dt.getUTCDate());
  }
  function store() {
    try { return root.localStorage || null; } catch (e) { return null; }
  }
  function readJson(st, key) {
    try {
      var raw = st && st.getItem ? st.getItem(key) : null;
      if (!raw) return null;
      var o = JSON.parse(raw);
      return o && typeof o === 'object' && !Array.isArray(o) ? o : null;
    } catch (e) { return null; }
  }
  function blank() { return { narabe: 0, kire: 0, tetsudai: 0, walk: 0 }; }
  function capWalk(n) {
    n = Number(n);
    if (!isFinite(n) || n < 0) return 0;
    return Math.min(9999, Math.floor(n));
  }
  function cleanRow(row) {
    var o = blank();
    if (!row || typeof row !== 'object' || Array.isArray(row)) return o;
    o.narabe = row.narabe ? 1 : 0;
    o.kire = row.kire ? 1 : 0;
    o.tetsudai = row.tetsudai ? 1 : 0;
    o.walk = capWalk(row.walk);
    return o;
  }
  function book(st) {
    var o = readJson(st, WEEK);
    var src = o && o.v === 1 && o.days && typeof o.days === 'object' && !Array.isArray(o.days) ? o.days : {};
    var keys = [], days = {}, i;
    for (var k in src) if (Object.prototype.hasOwnProperty.call(src, k) && /^\d{4}-\d{2}-\d{2}$/.test(k)) keys.push(k);
    keys.sort();
    if (keys.length > 7) keys = keys.slice(keys.length - 7);
    for (i = 0; i < keys.length; i++) days[keys[i]] = cleanRow(src[keys[i]]);
    return { v: 1, days: days };
  }
  function prune(days) {
    var keys = [];
    for (var k in days) if (Object.prototype.hasOwnProperty.call(days, k) && /^\d{4}-\d{2}-\d{2}$/.test(k)) keys.push(k);
    keys.sort();
    while (keys.length > 7) { delete days[keys[0]]; keys.shift(); }
    return days;
  }
  function walkOf(day) {
    try {
      var S = root.NISHIO_AI_SANPOCHO;
      if (!S || !S.readState || !S.todayCount) return 0;
      var state = S.readState(store()).state;
      return S.todayCount(state && state.visits, day) || 0;
    } catch (e) { return 0; }
  }
  function keep(kind, today) {
    if (kind !== 'narabe' && kind !== 'kire' && kind !== 'tetsudai') return null;
    var st = store();
    if (!st || !st.setItem) return null;
    var day = today || ymd();
    var o = book(st);
    var row = o.days[day] || blank();
    row[kind] = 1;
    row.walk = capWalk(walkOf(day));
    o.days[day] = row;
    prune(o.days);
    try { st.setItem(WEEK, JSON.stringify(o)); } catch (e) { return null; }
    return o;
  }
  function week(today) {
    var day = today || ymd();
    var o = book(store());
    var keys = [];
    for (var k in o.days) if (Object.prototype.hasOwnProperty.call(o.days, k)) keys.push(k);
    keys.sort();
    if (keys.length > 7) keys = keys.slice(keys.length - 7);
    var out = [];
    for (var i = keys.length - 1; i >= 0; i--) out.push({ day: keys[i], row: o.days[keys[i]] });
    return { today: day, yesterday: prevDay(day), items: out };
  }
  function lineOf(item, today, yesterday) {
    var row = item.row || blank();
    var name = item.day === today ? 'きょう' : item.day === yesterday ? 'きのう' : String(item.day).slice(5);
    var bits = [name];
    if (row.walk) bits.push('歩いた ' + row.walk);
    if (row.narabe) bits.push('算');
    if (row.kire) bits.push('パズル');
    if (row.tetsudai) bits.push('おてつだい');
    if (bits.length === 1) bits.push('きろく');
    return bits.join('　');
  }
  function capCount(n) {
    n = Number(n);
    if (!isFinite(n) || n < 0) return 0;
    return Math.min(1000000, Math.floor(n));
  }
  function helpCounts(o) {
    return { v: 1, chikaku: capCount(o && o.chikaku), kiroku: capCount(o && o.kiroku), yasumi: capCount(o && o.yasumi) };
  }
  function help(role) {
    if (ROLES.indexOf(role) < 0) return null;
    var st = store();
    if (!st || !st.setItem) return null;
    var o = readJson(st, HELP);
    if (!o || o.v !== 1) o = { v: 1, chikaku: 0, kiroku: 0, yasumi: 0 };
    o = helpCounts(o);
    o[role] = Math.min(1000000, o[role] + 1);
    try { st.setItem(HELP, JSON.stringify(o)); } catch (e) { return null; }
    return o;
  }
  function helps() {
    var o = readJson(store(), HELP);
    if (!o || o.v !== 1) return { v: 1, chikaku: 0, kiroku: 0, yasumi: 0 };
    return helpCounts(o);
  }
  function easy() {
    try { return !!(root.nsgAiKotoba && root.nsgAiKotoba.more && !root.nsgAiKotoba.more()); } catch (e) { return false; }
  }
  function partOf(h) {
    if (h >= 5 && h < 11) return '朝';
    if (h >= 11 && h < 16) return '昼';
    if (h >= 16 && h < 19) return '夕';
    return '夜';
  }
  function seasonOf(m) {
    if (m >= 3 && m <= 5) return '春';
    if (m >= 6 && m <= 8) return '夏';
    if (m >= 9 && m <= 11) return '秋';
    return '冬';
  }
  function mood(date) {
    var d = date instanceof Date ? date : new Date();
    return { part: partOf(d.getHours()), season: seasonOf(d.getMonth() + 1) };
  }
  function moodLine(date, soft) {
    var x = mood(date);
    var tail = { 朝: 'ゆっくり 出よう', 昼: 'ひと息 つごう', 夕: '空が やわらかい', 夜: '足元を 見て いこう' };
    var sea = { 春: '春の 風', 夏: '木かげ', 秋: '新米の ころ', 冬: '日だまり' };
    if (soft) return x.part + 'の ' + x.season;
    return x.season + 'は ' + sea[x.season] + '。' + x.part + 'は ' + tail[x.part];
  }
  function guideText(row) { return easy() ? row[1] : row[2]; }

  function hook() {
    var S = root.NISHIO_AI_SANPOCHO;
    if (!S || S._week || typeof S.note !== 'function') return;
    var orig = S.note;
    S.note = function (kind, today) {
      var ok = orig(kind, today);
      if (ok) keep(kind, today);
      return ok;
    };
    S.help = help;
    S.helps = helps;
    S.week = week;
    S.weekLine = lineOf;
    S._week = true;
  }

  var CSS = '#aiShioriOpen,#aiShioriHelp,#aiShioriClose,#aiShioriWeek,#aiRestBtn,#aiResetAsk,#aiResetYes,#aiResetNo{box-sizing:border-box;min-height:44px;min-width:44px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}' +
    '#aiRestBtn,#aiResetAsk{display:block;width:100%;margin:8px 0;padding:8px 12px;border-radius:12px;border:2px solid #2f5d3a;background:#fff;color:#1f2a22;font:700 16px/1.3 sans-serif}' +
    '#aiRestBtn[aria-pressed="true"]{background:#efe8d4;border-width:3px}' +
    '#aiResetRow{display:flex;gap:8px}' +
    '#aiResetYes,#aiResetNo{flex:1 1 44px;border:0;border-radius:10px;font:700 16px/1.2 sans-serif}' +
    '#aiResetYes{background:#2f5d3a;color:#fff}#aiResetNo{background:#efe8d4;color:#1f2a22}' +
    '#aiShioriOpen{display:block;width:100%;margin:12px 0;padding:10px 12px;border-radius:12px;border:2px solid #2f5d3a;background:#fff;color:#1f2a22;font:700 16px/1.3 sans-serif}' +
    '#aiShioriWin{position:fixed;inset:0;z-index:2150;box-sizing:border-box;display:flex;flex-direction:column;gap:8px;overflow:hidden;max-width:100vw;max-height:100vh;background:#f6f4ec;color:#1f2a22;' +
    'padding:calc(8px + env(safe-area-inset-top,0px)) calc(8px + env(safe-area-inset-right,0px)) calc(8px + env(safe-area-inset-bottom,0px)) calc(8px + env(safe-area-inset-left,0px))}' +
    '#aiShioriWin[hidden]{display:none!important}' +
    '#aiShioriWin h2,#aiShioriClose{flex:0 0 auto}' +
    '#aiShioriWin h2{margin:0;font-size:18px;line-height:1.3}' +
    '#aiShioriProg,#aiShioriStamp{margin:0;flex:0 0 auto;font:700 16px/1.4 sans-serif}' +
    '#aiShioriStamp{display:flex;align-items:center;gap:8px;max-width:100%;box-sizing:border-box;padding:6px 10px;border:2px solid #2f5d3a;border-radius:999px;background:#fff}' +
    '#aiShioriStamp[hidden]{display:none!important}' +
    '#aiShioriStamp .ai-seal{flex:0 0 auto;width:36px;height:36px;border:2px solid #2f5d3a;border-radius:50%;display:flex;align-items:center;justify-content:center}' +
    '@keyframes nsgStamp{from{opacity:.45}to{opacity:1}}' +
    '#aiShioriStamp{animation:nsgStamp .4s ease}' +
    '#aiShioriWin li .ai-played{font-weight:700}' +
    '#aiShioriWin ol{flex:1 1 auto;min-height:0;overflow:auto;margin:0;padding-left:2.6em}' +
    '#aiShioriWin li{margin:0 0 8px;line-height:1.45;overflow-wrap:anywhere}' +
    '#nsgAiKotoba .kb-list{max-height:min(220px,calc(100vh - 170px));overflow:auto}' +
    '#aiOtetsudai,#aiSanpocho{max-height:calc(100vh - 120px);overflow:auto}' +
    '#aiShioriClose{border:0;border-radius:10px;background:#2f5d3a;color:#fff;font:700 16px/1.2 sans-serif;padding:10px 14px}' +
    '#aiShioriWeek{display:block;width:100%;margin-top:8px;border:0;border-radius:10px;background:#efe8d4;color:#1f2a22;font:700 15px/1.2 sans-serif}' +
    '#aiShioriDays{margin:8px 0 0;font-size:14px;line-height:1.45}' +
    '#aiShioriDays p{margin:0 0 4px}' +
    '@keyframes nsgYay{from{opacity:.55}to{opacity:1}}' +
    '#kireDone.is-yay::before,#aiNarabe.is-yay .ai-narabe-msg::before,#aiKangaeru .ai-kan-say.is-yay::before{content:"✓ "}' +
    '#kireDone.is-yay,#aiNarabe.is-yay .ai-narabe-msg,#aiKangaeru .ai-kan-say.is-yay{animation:nsgYay .45s ease}' +
    '@media (prefers-reduced-motion:reduce){#aiShioriWin,#aiShioriWin *,#aiShioriStamp,#kireDone.is-yay,#aiNarabe.is-yay .ai-narabe-msg,#aiKangaeru .ai-kan-say.is-yay{animation:none!important;transition:none!important}}';

  var PLAY_IDS = ['narabe', 'mekubase', 'sakimawari', 'kotoba', 'btn', 'kangaeru', 'aizuchi', 'sanpocho', 'kire', 'otetsudai'];
  function playedBag() {
    try { return root.__nsgPlay && root.__nsgPlay.read ? root.__nsgPlay.read() : {}; } catch (e) { return {}; }
  }
  function paintGuide(list) {
    while (list.firstChild) list.removeChild(list.firstChild);
    var bag = playedBag(), n = 0, i, id;
    for (i = 0; i < GUIDE.length; i++) {
      id = PLAY_IDS[i];
      var li = root.document.createElement('li');
      var b = root.document.createElement('b');
      b.textContent = GUIDE[i][0];
      li.appendChild(b);
      li.appendChild(root.document.createTextNode('　' + guideText(GUIDE[i])));
      if (bag[id]) {
        n++;
        var mark = root.document.createElement('b');
        mark.className = 'ai-played';
        mark.textContent = ' ✓';
        li.appendChild(mark);
      }
      list.appendChild(li);
    }
    var prog = root.document.getElementById('aiShioriProg');
    if (prog) prog.textContent = 'あそんだ ' + n + ' / 10';
    var stamp = root.document.getElementById('aiShioriStamp');
    if (stamp) {
      stamp.hidden = n < 10;
      var say = stamp.querySelector('.ai-stamp-say');
      if (say) say.textContent = easy() ? 'ぜんぶ あそんだよ！' : 'ぜんぶ あそんだよ。10個 そろった';
    }
  }
  function paintWeek(box) {
    while (box.firstChild) box.removeChild(box.firstChild);
    var view = week(ymd());
    if (!view.items.length) {
      var empty = root.document.createElement('p');
      empty.textContent = easy() ? 'まだ ないよ' : 'まだ 7日の きろくは ないよ';
      box.appendChild(empty);
      return;
    }
    for (var i = 0; i < view.items.length; i++) {
      var p = root.document.createElement('p');
      p.textContent = lineOf(view.items[i], view.today, view.yesterday);
      box.appendChild(p);
    }
  }

  function mount() {
    var doc = root.document;
    if (!doc || !doc.getElementById || doc.getElementById('aiShioriOpen')) return;
    var log = doc.getElementById('panel-log');
    if (!log) return;
    if (!doc.getElementById('aiShioriStyle')) {
      var style = doc.createElement('style');
      style.id = 'aiShioriStyle';
      style.textContent = CSS;
      (doc.head || doc.documentElement).appendChild(style);
    }
    var openBtn = doc.createElement('button');
    openBtn.type = 'button';
    openBtn.id = 'aiShioriOpen';
    openBtn.textContent = 'あそびかた';
    log.appendChild(openBtn);
    var restBtn = doc.createElement('button');
    restBtn.type = 'button';
    restBtn.id = 'aiRestBtn';
    function paintRest() {
      var on = false;
      try { on = !!(root.__nsgAiRest && root.__nsgAiRest.on && root.__nsgAiRest.on()); } catch (e) { on = false; }
      restBtn.textContent = on ? 'おやすみ ON' : 'おやすみ OFF';
      restBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    restBtn.addEventListener('click', function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      var on = false;
      try { on = !!(root.__nsgAiRest && root.__nsgAiRest.on && root.__nsgAiRest.on()); } catch (e) { on = false; }
      try { if (root.__nsgAiRest && root.__nsgAiRest.set) root.__nsgAiRest.set(!on); } catch (e2) { /* 保存が 無くても ボタンは 動く */ }
      paintRest();
    });
    paintRest();
    log.appendChild(restBtn);
    try { if (root.__nsgAiRest) root.__nsgAiRest.listen(paintRest); } catch (e3) { /* 知らせが 無くても 押せる */ }
    try { if (root.__nsgPlay) root.__nsgPlay.listen(function () { if (!win.hidden) paintGuide(list); }); } catch (e4) { /* 印が 無くても 案内は 出る */ }
    var howto = doc.querySelector ? doc.querySelector('#howto .howto-box, #howto') : null;
    if (howto && howto !== log) {
      var helpBtn = doc.createElement('button');
      helpBtn.type = 'button';
      helpBtn.id = 'aiShioriHelp';
      helpBtn.textContent = 'あそびかた';
      howto.appendChild(helpBtn);
      helpBtn.addEventListener('click', function (ev) {
        if (ev && ev.preventDefault) ev.preventDefault();
        open();
      });
    }
    var win = doc.createElement('div');
    win.id = 'aiShioriWin';
    win.hidden = true;
    win.setAttribute('role', 'dialog');
    win.setAttribute('aria-modal', 'true');
    win.setAttribute('aria-label', 'あそびかた');
    var h = doc.createElement('h2');
    h.textContent = 'あそびかた';
    var prog = doc.createElement('p');
    prog.id = 'aiShioriProg';
    prog.textContent = 'あそんだ 0 / 10';
    var stamp = doc.createElement('p');
    stamp.id = 'aiShioriStamp';
    stamp.hidden = true;
    var seal = doc.createElement('span');
    seal.className = 'ai-seal';
    seal.setAttribute('aria-hidden', 'true');
    seal.textContent = '✓';
    var say = doc.createElement('span');
    say.className = 'ai-stamp-say';
    stamp.appendChild(seal);
    stamp.appendChild(say);
    var list = doc.createElement('ol');
    var closeBtn = doc.createElement('button');
    closeBtn.type = 'button';
    closeBtn.id = 'aiShioriClose';
    closeBtn.textContent = 'とじる';
    closeBtn.setAttribute('aria-label', 'とじる');
    var resetAsk = doc.createElement('button');
    resetAsk.type = 'button';
    resetAsk.id = 'aiResetAsk';
    resetAsk.textContent = 'AIの記録を消す';
    var resetRow = doc.createElement('div');
    resetRow.id = 'aiResetRow';
    resetRow.hidden = true;
    var resetYes = doc.createElement('button');
    resetYes.type = 'button';
    resetYes.id = 'aiResetYes';
    resetYes.textContent = 'ほんとうに消す';
    var resetNo = doc.createElement('button');
    resetNo.type = 'button';
    resetNo.id = 'aiResetNo';
    resetNo.textContent = 'やめる';
    resetRow.appendChild(resetYes);
    resetRow.appendChild(resetNo);
    function armReset(on) {
      resetRow.hidden = !on;
      resetAsk.hidden = !!on;
      try { (on ? resetYes : resetAsk).focus(); } catch (e) { /* フォーカスが 無くても 押せる */ }
    }
    resetAsk.addEventListener('click', function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      armReset(true);
    });
    resetNo.addEventListener('click', function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      armReset(false);
    });
    resetYes.addEventListener('click', function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      try { if (root.__nsgAiRest && root.__nsgAiRest.clearAi) root.__nsgAiRest.clearAi(); } catch (e) { /* 消せなくても セーブは 残る */ }
      armReset(false);
      paintRest();
      paintGuide(list);
    });
    win.appendChild(h);
    win.appendChild(prog);
    win.appendChild(stamp);
    win.appendChild(closeBtn);
    win.appendChild(list);
    win.appendChild(resetAsk);
    win.appendChild(resetRow);
    (doc.body || log).appendChild(win);
    var giveBack = function () {};
    function takeFocus(el) {
      var back = null;
      try { back = doc.activeElement; } catch (e) { back = null; }
      if (root.__nsgFocus) {
        try { return root.__nsgFocus(el) || function () {}; } catch (e2) { /* 下で 自分で 戻す */ }
      }
      try { if (el && el.focus) el.focus(); } catch (e3) { /* フォーカスが 無くても さわれる */ }
      return function () { try { if (back && back.focus) back.focus(); } catch (e4) {} };
    }
    function hide() {
      try { if (root.__nsgAiStack) root.__nsgAiStack.shut('shiori'); } catch (e0) { /* 束が 無くても しまえる */ }
      win.hidden = true;
      try { giveBack(); } catch (e) { /* 戻れなくても しまえる */ }
      giveBack = function () {};
    }
    function open() {
      paintGuide(list);
      win.hidden = false;
      giveBack = takeFocus(closeBtn);
      try { if (root.__nsgAiStack) root.__nsgAiStack.open('shiori', hide, 2150); } catch (e1) { /* 束が 無くても 開く */ }
    }
    openBtn.addEventListener('click', function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      if (win.hidden) open(); else hide();
    });
    closeBtn.addEventListener('click', function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      hide();
    });
    if (doc.addEventListener) {
      doc.addEventListener('keydown', function (ev) {
        if (!win.hidden && ev && (ev.key === 'Escape' || ev.key === 'Esc')) {
          if (!resetRow.hidden) { armReset(false); return; }
          hide();
        }
      });
    }
    var card = doc.getElementById('aiSanpocho');
    if (card && !doc.getElementById('aiShioriWeek')) {
      var weekBtn = doc.createElement('button');
      weekBtn.type = 'button';
      weekBtn.id = 'aiShioriWeek';
      weekBtn.textContent = 'この7日間';
      var days = doc.createElement('div');
      days.id = 'aiShioriDays';
      days.hidden = true;
      card.appendChild(weekBtn);
      card.appendChild(days);
      weekBtn.addEventListener('click', function (ev) {
        if (ev && ev.preventDefault) ev.preventDefault();
        days.hidden = !days.hidden;
        if (!days.hidden) paintWeek(days);
      });
    }
  }

  hook();
  function boot() {
    var doc = root.document;
    if (!doc) return;
    var go = function () { try { mount(); } catch (e) { /* しおりが 無くても あそびは つづく */ } };
    if (doc.readyState === 'loading' && doc.addEventListener) doc.addEventListener('DOMContentLoaded', go);
    else go();
  }
  root.nsgAiShiori = {
    WEEK: WEEK, HELP: HELP, GUIDE: GUIDE, ymd: ymd, prevDay: prevDay,
    keep: keep, week: week, lineOf: lineOf, help: help, helps: helps, guideText: guideText, hook: hook,
    mood: mood, moodLine: moodLine, partOf: partOf, seasonOf: seasonOf
  };
  /* 運営者：あそびかたの ボタンと 窓は 出さない。記録の フックだけ 残す */
  try { if (!root.__nsgHideAsobikata) boot(); } catch (e) { /* しおりが 無くても あそびは つづく */ }
})(typeof window !== 'undefined' ? window : globalThis);
