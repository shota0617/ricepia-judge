/* 案内の 文を 短く 出す 共通の 部品（同じ 中身を、少ない 文字で）。
   せってい「文字を多めに出す」（nsg_text_more）が オフの ときは 短い 文、オンの ときは 少し 足す。
   ほかの ai-*.js は nsgAiKotoba.text(id) で この 表を 使う。
   保存は しない。いまの セーブは 読まない・書かない。外へは 出さない。ポイントや 行き先は 変えない。 */
(function () {
  'use strict';

  var TEXT_KEY = 'nsg_text_more';
  /* 短い 文は 20字 前後。長い 文は 同じ 文に、少し だけ 足す。 */
  var LINES = {
    walk: ['きょうは 近くの 道を ゆっくり 歩こう', 'きょうは 近くの 道を ゆっくり 歩こう。いそがなくて いいよ'],
    narabe: ['じゅんばんを タップで いれかえよう', 'じゅんばんを タップで いれかえよう。まちがえても そのまま'],
    mekubase: ['近くの ほうを そっと 見て みよう', '近くの ほうを そっと 見て みよう。行き先は かわらないよ'],
    sakimawari: ['つぎに 見る ばしょを ひとつ 出そう', 'つぎに 見る ばしょを ひとつ 出そう。見るか あとで えらぶ'],
    kangaeru: ['こたえの まえに じぶんで 考えよう', 'こたえの まえに じぶんで 考えよう。こたえは あとから 出る'],
    aizuchi: ['いっしょに ゆっくり あるいて いるよ', 'いっしょに ゆっくり あるいて いるよ。せかさずに ついて いく'],
    sanpocho: ['きょう 歩いた 分を ふりかえろう', 'きょう 歩いた 分を ふりかえろう。記録は この 端末だけ'],
    kirehashi: ['ばらばらの 帯を もとへ もどそう', 'ばらばらの 帯を もとへ もどそう。そのままで いいよ'],
    otetsudai: ['三つの 案から すきな のを 見よう', '三つの 案から すきな のを 見よう。記録は かわらないよ'],
    btn: ['ことばの ボタンで たのんで みよう', 'ことばの ボタンで たのんで みよう。声は 使わないよ']
  };
  var CSS = [
    '#aiKotoba{position:static;max-width:100%;box-sizing:border-box;margin:12px 0 16px}',
    '#aiKotoba .ai-kotoba-h{margin:0 0 6px;font-size:16px;line-height:1.4}',
    '#aiKotoba .ai-kotoba-h,#aiKotoba .ai-kotoba-line{word-break:keep-all;line-height:1.5}',
    '#aiKotoba .ai-kotoba-line{margin:0 0 10px;font-size:16px}',
    '#aiKotoba .ai-kotoba-close{display:block;width:100%;max-width:100%;min-height:48px;box-sizing:border-box;padding:12px 14px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}',
    '@media (prefers-reduced-motion: reduce){#aiKotoba,#aiKotoba *{animation:none !important;transition:none !important}}'
  ].join('');

  var live = null;   /* せっていを 押した 直後だけ。保存の 書きこみには 頼らない */
  var closed = false;

  function storedOn() {
    try {
      if (typeof localStorage === 'undefined' || !localStorage || !localStorage.getItem) return false;
      return localStorage.getItem(TEXT_KEY) === '1';
    } catch (e) {
      return false;   /* 読めなくても 短い 文。遊びは 止めない */
    }
  }

  function more() {
    if (live === true || live === false) return live;
    return storedOn();
  }

  function text(id) {
    var row = LINES[id];
    if (!row) return '';
    return more() ? row[1] : row[0];
  }

  /* 短い 文が かるい ことば。長い 文は「文字を多め」。名所の 名前や 数字は 入れない。 */
  var ALT = {
    mekubase: [['近くを 見る', '近くを そっと 見る'], ['あっちを 見る', 'あっちの ほうを 見る'], ['お米が 見た', 'お米が そっと 見た']],
    sakiS: [['🍚 %s？', '🍚 %s？'], ['🍚 %s を 見る？', '🍚 %s を 見て みる？'], ['🍚 %s はどう？', '🍚 %s に 行って みる？']],
    saki: [['🍚 つぎは %s を 見に行く？', '🍚 つぎは %s を 見に行く？'], ['🍚 %s に 寄る？', '🍚 よかったら %s に 寄って みる？'], ['🍚 つぎは %s？', '🍚 つぎの さんぽは %s を 見に行く？']],
    kanHit: [['そのとおり', 'そのとおり。つぎも どうぞ'], ['わかったね', 'わかったね。つぎも どうぞ'], ['そうそう', 'そうそう。つぎも どうぞ']],
    yasumi: [['ひと休み', 'ひと息 ついて、また ころころ'], ['お茶を 思いうかべて', 'お茶を 思いうかべて、ゆっくり'], ['空を 見て', '空を 見て、また 歩こう']],
    sanpo: [['歩こう', 'いっしょに 歩こう'], ['ゆっくり', 'きょうは ゆっくり'], ['いい 風', 'いい 風が ふいている']]
  };

  function tone(id, i) {
    var rows = ALT[id];
    if (!rows || !rows.length) return '';
    var n = i == null ? 0 : Math.abs(i | 0) % rows.length;
    var row = rows[n];
    return more() ? row[1] : row[0];
  }

  function put(id, shortText, longText) {
    if (typeof id !== 'string' || typeof shortText !== 'string' || typeof longText !== 'string') return false;
    if (!shortText || longText.indexOf(shortText) !== 0 || longText.length <= shortText.length) return false;
    LINES[id] = [shortText, longText];
    return true;
  }

  function starting() {
    if (!document || document.readyState === 'loading') return true;
    var intro = document.getElementById('intro');
    if (intro && !intro.hidden) return true;
    var boot = document.getElementById('bootCover');
    if (boot && !(boot.classList && boot.classList.contains('off'))) return true;
    return false;
  }

  function dialogOn() {
    if (!document.querySelectorAll) return false;
    var nodes = document.querySelectorAll('[role="dialog"]');
    for (var i = 0; i < nodes.length; i++) if (nodes[i] && !nodes[i].hidden) return true;
    return false;
  }

  function ensureCss() {
    if (document.getElementById('aiKotobaCss')) return;
    var s = document.createElement('style');
    s.id = 'aiKotobaCss';
    s.textContent = CSS;
    var parent = document.head || document.documentElement;
    if (parent) parent.appendChild(s);
  }

  function apply() {
    var line = document.getElementById('aiKotobaLine');
    if (!line) return;
    var next = text('walk');
    if (line.textContent !== next) line.textContent = next;
  }

  function swapText(id, easy, full) {
    var el = document.getElementById(id);
    if (!el) return;
    var now = el.textContent;
    if (now !== easy && now !== full) return;
    var next = more() ? full : easy;
    if (now !== next) el.textContent = next;
  }

  function friends() {
    swapText('aiNarabeLead', 'タップで いれかえ', 'タップで 入れかえ');
    swapText('aiKanTitle', '🤔 なぞなぞ', '🤔 かんがえる なぞなぞ');
    swapText('aiOteLead', '3つの 案。すきな のを 見てね。', '3つの 係の 案。決めるのは あなた。');
    swapText('aiSanpoTitle', '📒 きょうの さんぽ', '📒 きょうの さんぽ帳');
    swapText('kireHint', 'タップで いれかえ', 'タップで 入れかえ');
    if (!document.querySelectorAll) return;
    var btns = document.querySelectorAll('#nsgAiKotoba .kb-act');
    var soft = !more();
    for (var i = 0; i < btns.length; i++) {
      var full = btns[i].getAttribute('data-full');
      var easy = btns[i].getAttribute('data-easy');
      if (!full || !easy || full === easy) continue;
      var next = soft ? easy : full;
      if (btns[i].textContent !== next) btns[i].textContent = next;
    }
  }

  function build(log) {
    ensureCss();
    var card = document.createElement('div');
    card.id = 'aiKotoba';
    card.className = 'card ai-kotoba';
    var h = document.createElement('p');
    h.className = 'ai-kotoba-h';
    var b = document.createElement('b');
    b.textContent = '🪶 かるい ことば';
    h.appendChild(b);
    var line = document.createElement('p');
    line.id = 'aiKotobaLine';
    line.className = 'ai-kotoba-line';
    line.textContent = text('walk');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'aiKotobaClose';
    btn.className = 'btn ai-kotoba-close';
    btn.textContent = 'とじる';
    btn.addEventListener('click', function () {
      closed = true;
      card.hidden = true;
    });
    card.appendChild(h);
    card.appendChild(line);
    card.appendChild(btn);
    log.appendChild(card);
    return card;
  }

  function place() {
    try {
      friends();
      if (closed) return;
      if (starting()) {
        var early = document.getElementById('aiKotoba');
        if (early) early.hidden = true;
        return;
      }
      var log = document.getElementById('panel-log');
      if (!log) return;
      var card = document.getElementById('aiKotoba');
      if (!card) card = build(log);
      var hide = dialogOn();
      if (card.hidden !== hide) card.hidden = hide;
      if (!hide) { try { window.__nsgPlay && window.__nsgPlay('kotoba'); } catch (eP) {} }
      apply();
    } catch (e) { /* 画面が 足りなくても 遊びは 止めない */ }
  }

  function arm() {
    try {
      place();
      var box = document.getElementById('textToggle');
      if (box && box.addEventListener) box.addEventListener('change', function (ev) {
        live = !!(ev && ev.target && ev.target.checked);
        place();
      });
      if (typeof setInterval === 'function') {
        var timer = setInterval(function () { if (document.hidden) return; place(); }, 1000);
        if (timer && typeof timer.unref === 'function') timer.unref();
      }
    } catch (e) { /* 読めなくても ゲームは 止まらない */ }
  }

  window.nsgAiKotoba = {
    text: text,
    more: more,
    tone: tone,
    put: put,
    place: place,
    ids: function () { return Object.keys(LINES); },
    line: function (id) { return LINES[id] ? { short: LINES[id][0], long: LINES[id][1] } : null; },
    css: CSS,
    key: TEXT_KEY
  };

  if (typeof document === 'undefined') return;
  if (document.readyState === 'loading' && document.addEventListener) document.addEventListener('DOMContentLoaded', arm);
  else arm();
})();
