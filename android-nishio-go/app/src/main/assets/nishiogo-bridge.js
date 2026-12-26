/* にしおさんぽGO の Android アプリが、ページの先頭に差し込む橋。
   ゲームのファイルは変えない。記録・共有・振動・戻る・外のリンクだけを足す。 */
(function () {
  if (window.__nishiogoReady) return;
  window.__nishiogoReady = true;
  var N = window.Nishiogo;
  function call(name, arg) {
    try {
      if (!N || typeof N[name] !== 'function') return '';
      var v = arg === undefined ? N[name]() : N[name](arg);
      return v == null ? '' : String(v);
    } catch (e) {
      return '';
    }
  }
  try {
    var raw = call('loadProgress');
    if (raw && raw.charAt(0) === '{') {
      var saved = JSON.parse(raw);
      for (var k in saved) {
        if (!Object.prototype.hasOwnProperty.call(saved, k)) continue;
        if (k.indexOf('nsg_') < 0 || k === 'nsg_noanalytics') continue;
        if (typeof saved[k] !== 'string') continue;
        if (localStorage.getItem(k) == null) localStorage.setItem(k, saved[k]);
      }
    }
  } catch (e) { /* 記録が無くても始める */ }
  try { localStorage.setItem('nsg_noanalytics', '1'); } catch (e) { /* 解析は送らない */ }

  /* アプリ版では おたより・ひとこと・★ を送らない（店主の決定 2026-12-26）。
     過去のおたよりの記録と「みんなの声で かわったこと」は残す。ウェブ版は変えない。 */
  function stopVoiceSend(win, doc) {
    var realFetch = win.fetch;
    if (typeof realFetch === 'function') {
      win.fetch = function (input) {
        var url = '';
        try { url = new URL(typeof input === 'string' ? input : (input && input.url) || String(input), win.location.href).pathname; } catch (e) { url = ''; }
        if (url === '/api/feedback') return Promise.resolve(new win.Response('{}', { status: 404, headers: { 'Content-Type': 'application/json' } }));
        return realFetch.apply(win, arguments);
      };
    }
    doc.addEventListener('submit', function (e) {
      if (e.target && e.target.id === 'fbForm') { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
    doc.addEventListener('DOMContentLoaded', function () {
      var style = doc.createElement('style');
      style.textContent = '#fbCard,#voiceTheme,#voiceMe,#reactBar,[data-voice-spot]{display:none!important}';
      doc.head.appendChild(style);
      var hero = doc.querySelector('#panel-voice .voice-hero p');
      if (hero) hero.textContent = 'みんなの声で かわったことを 見られます。アプリ版から おたよりは 送れません。';
      // たずねる札は、出たらすぐ「とじる」。見えない札が ほかの案内を待たせないようにする
      var bar = doc.getElementById('reactBar');
      if (bar && typeof win.MutationObserver === 'function') {
        new win.MutationObserver(function () {
          var x = !bar.hidden && bar.querySelector('[data-play-x], [data-react-x]');
          if (x) x.click();
        }).observe(bar, { attributes: true, attributeFilter: ['hidden'] });
      }
    });
  }

  /* 説明のページの「アプリに戻る」のための印。ゲームから直接開いたときだけ、前の画面へ戻してよい */
  function markPrivacyLink(win, doc) {
    doc.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || !/(^|\/)privacy[^\/]*\.html$/.test((a.getAttribute('href') || '').split(/[?#]/)[0])) return;
      try { win.sessionStorage.setItem('app_from_game', '1'); } catch (err) { /* 印が無ければ ゲームを開きなおす */ }
    }, true);
  }
  stopVoiceSend(window, document);
  markPrivacyLink(window, document);

  /* 出典を書けず入れていない写真など、最後の絵も読めないときは、同梱のテーマの絵を出す */
  var EMBLEM = { CST: 'castle', MAT: 'matcha', SEA: 'sea', JNJ: 'jinja', STN: 'station', SHP: 'shop', FOD: 'food' };
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG' || !/\/nishio-go\/photodots\//.test(img.src)) return;
    var card = img.closest('.gc-card');
    var code = card && card.querySelector('.gc-code, .gr-code');
    // ゲーム側の後始末（絵を隠す）が済んでから差しかえる
    setTimeout(function () {
      img.hidden = false;
      img.src = 'nishio-go/art/card-emblem/' + (EMBLEM[code ? code.textContent.trim() : ''] || 'machi') + '.svg';
    }, 0);
  }, true);

  document.addEventListener('DOMContentLoaded', function () {
    // ウェブ版だけに当てはまる文を、アプリに合う文へ替える
    var notes = document.querySelectorAll('p.note');
    for (var n = 0; n < notes.length; n++) {
      if ((notes[n].textContent || '').indexOf('現在地は送らない。') === 0) notes[n].textContent = '現在地や記録を、お店へ送る機能はありません。記録はこの端末に保存され、端末のバックアップに入ることがあります。';
    }
    var toggle = document.getElementById('anaToggle');
    if (!toggle) return;
    toggle.disabled = true;
    toggle.style.display = 'none';
    var note = toggle.parentElement.querySelector('small');
    if (note && note.firstChild && note.firstChild.nodeType === 3) note.firstChild.nodeValue = 'アプリ版ではアクセス解析の設定は利用できません。 ';
    var link = note && note.querySelector('a');
    if (link) link.textContent = 'プライバシーポリシー（Androidアプリ版）';
  });

  function dump() {
    try {
      var o = {};
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (key && key.indexOf('nsg_') >= 0) o[key] = localStorage.getItem(key);
      }
      call('saveProgress', JSON.stringify(o));
    } catch (e) { /* 保存できなくても遊びは続く */ }
  }
  var timer = 0;
  function soon() {
    clearTimeout(timer);
    timer = setTimeout(dump, 250);
  }
  try {
    var setItem = localStorage.setItem.bind(localStorage);
    localStorage.setItem = function (key, value) {
      setItem(key, value);
      if (String(key).indexOf('nsg_') >= 0) soon();
    };
    var removeItem = localStorage.removeItem.bind(localStorage);
    localStorage.removeItem = function (key) {
      removeItem(key);
      if (String(key).indexOf('nsg_') >= 0) soon();
    };
  } catch (e) { /* そのまま遊ぶ */ }
  document.addEventListener('visibilitychange', function () { if (document.hidden) dump(); });
  window.addEventListener('pagehide', dump);
  window.__nishiogoDumpProgress = dump;

  function open(el) {
    if (!el || el.hidden) return false;
    try {
      var s = getComputedStyle(el);
      if (s.display === 'none' || s.visibility === 'hidden') return false;
    } catch (e) { return false; }
    return true;
  }
  window.__nishiogoOnBack = function () {
    var nodes = document.querySelectorAll('#share, #coupon, #pxInfo, #meetBox, .jump, [role="dialog"]');
    for (var i = nodes.length - 1; i >= 0; i--) {
      var el = nodes[i];
      if (!open(el)) continue;
      var btn = el.querySelector('[data-share="close"], #cpClose, [data-close], .dq-close');
      if (btn && btn.id !== 'cpUse') { btn.click(); return true; }
      el.hidden = true;
      return true;
    }
    return false;
  };

  navigator.share = function (data) {
    data = data || {};
    var parts = [];
    if (data.title) parts.push(String(data.title));
    if (data.text) parts.push(String(data.text));
    if (data.url) parts.push(String(data.url));
    var text = parts.join('\n');
    return new Promise(function (resolve, reject) {
      try {
        if (!text) { reject(new Error('empty')); return; }
        call('share', text);
        resolve();
      } catch (e) { reject(e); }
    });
  };
  navigator.canShare = function (data) {
    if (data && data.files && data.files.length) return false;
    return true;
  };

  navigator.vibrate = function (pattern) {
    if (pattern === 0 || (pattern && pattern.length === 0)) return true;
    var spec = '';
    if (typeof pattern === 'number') spec = String(pattern);
    else if (pattern && pattern.length) spec = Array.prototype.join.call(pattern, ',');
    if (!spec) return false;
    call('vibrate', spec);
    return true;
  };

  document.addEventListener('click', function (e) {
    var t = e.target;
    var a = t && t.closest ? t.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#') return;
    var u;
    try { u = new URL(a.href, location.href); } catch (err) { return; }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return;
    if (u.host === location.host) return;
    e.preventDefault();
    call('openExternal', u.href);
  }, true);
})();
