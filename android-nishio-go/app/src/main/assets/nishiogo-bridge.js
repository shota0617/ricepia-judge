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
    try {
      if (typeof window.__nsgCloseTopAiModal === 'function' && window.__nsgCloseTopAiModal()) return true;
    } catch (e) { /* モーダルが 無くても 下の 窓を 見る */ }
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
