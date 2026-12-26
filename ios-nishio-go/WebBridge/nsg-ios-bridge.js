/* にしおさんぽGO の iOS アプリだけが読み込む橋。
   Web 版のファイルは変えない。WKWebView が文書の先頭でこのファイルを足す。
   ここにある関数は、Mac 以外でも node の check-ios.js が同じ規則を確かめる。 */
(function (root) {
  'use strict';

  function rewriteOfflineHtml(html, pairs) {
    var s = String(html);
    var list = pairs || [];
    for (var i = 0; i < list.length; i++) {
      if (!list[i] || list[i].length < 2) continue;
      s = s.split(String(list[i][0])).join(String(list[i][1]));
    }
    return s;
  }

  function safeRelativePath(pathname) {
    if (typeof pathname !== 'string') return null;
    if (pathname.indexOf('\\') >= 0 || pathname.indexOf('\0') >= 0) return null;
    var path = pathname;
    try { path = decodeURIComponent(pathname); } catch (e) { return null; }
    if (path.indexOf('\\') >= 0 || path.indexOf('\0') >= 0) return null;
    if (/^[a-zA-Z]:/.test(path)) return null;
    var parts = path.split('/');
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (p === '' || p === '.') continue;
      if (p === '..') return null;
      out.push(p);
    }
    if (!out.length) return null;
    return out.join('/');
  }

  function photodotFallback(rel) {
    var m = /^nishio-go\/photodots\/(.+)\.(png|jpe?g|webp)$/i.exec(rel);
    if (!m) return null;
    return 'nishio-go/photodots-s/' + m[1] + '.webp';
  }

  function parseByteRange(header, total) {
    if (typeof header !== 'string' || !(total > 0)) return null;
    var h = header.replace(/^\s+|\s+$/g, '').toLowerCase();
    if (h.indexOf('bytes=') !== 0) return null;
    var part = h.slice(6).split(',')[0];
    var bits = part.split('-');
    if (bits.length !== 2) return null;
    var start, end;
    if (bits[0] === '') {
      var n = Number(bits[1]);
      if (!(n > 0)) return null;
      start = Math.max(0, total - n);
      end = total;
    } else {
      start = Number(bits[0]);
      if (!(start >= 0) || start >= total || bits[0] === '' || !isFinite(start)) return null;
      if (bits[1] === '') end = total;
      else {
        end = Number(bits[1]);
        if (!isFinite(end)) return null;
        end = Math.min(total, end + 1);
      }
    }
    if (!(end > start)) return null;
    return { start: start, end: end };
  }

  function gotCount(raw) {
    if (raw == null || raw === '') return 0;
    try {
      var v = JSON.parse(raw);
      return v && Array.isArray(v.got) ? v.got.length : 0;
    } catch (e) { return 0; }
  }

  function stateScore(raw) {
    if (raw == null || raw === '') return 0;
    try {
      var v = JSON.parse(raw);
      if (!v || typeof v !== 'object') return 0;
      return (Number(v.checkins) || 0) + (Number(v.treasureGot) || 0);
    } catch (e) { return 0; }
  }

  function hapticForStorage(key, prev, next) {
    if (typeof key !== 'string' || key.indexOf('nsg_') !== 0) return null;
    if (key === 'nsg_mzgoals') {
      var a = prev == null || prev === '' ? 0 : Number(prev);
      var b = Number(next);
      if (isFinite(a) && isFinite(b) && b > a) return 'success';
      return null;
    }
    if (key === 'nsg_gotouchi' || /:nsg_gotouchi$/.test(key)) {
      if (gotCount(next) > gotCount(prev)) return 'card';
      return null;
    }
    if (key.indexOf('nsg_state') === 0) {
      if (stateScore(next) > stateScore(prev)) return 'success';
    }
    return null;
  }

  function countNsg(ls) {
    var n = 0;
    for (var i = 0; i < ls.length; i++) {
      var k = ls.key(i);
      if (k && k.indexOf('nsg_') === 0) n++;
    }
    return n;
  }

  function applySnapshot(ls, snapshot) {
    if (!snapshot || !snapshot.keys || typeof snapshot.keys !== 'object') return { restored: false };
    var localAt = Number(ls.getItem('nsg_ios_saved_at') || '0') || 0;
    var snapAt = Number(snapshot.savedAt) || 0;
    var names = Object.keys(snapshot.keys).filter(function (k) { return k.indexOf('nsg_') === 0; });
    if (!names.length) return { restored: false };
    if (countNsg(ls) === 0 || snapAt > localAt) {
      for (var i = 0; i < names.length; i++) ls.setItem(names[i], String(snapshot.keys[names[i]]));
      return { restored: true, savedAt: snapAt };
    }
    return { restored: false, savedAt: localAt };
  }

  function collectKeys(ls) {
    var keys = {};
    for (var i = 0; i < ls.length; i++) {
      var k = ls.key(i);
      if (k && k.indexOf('nsg_') === 0) keys[k] = ls.getItem(k);
    }
    return keys;
  }

  // WebKit の localStorage は、setItem への代入を「メソッドの差し替え」ではなく
  // キー setItem への保存にする。原型のメソッドを包む。
  function storageOriginals(ls) {
    var proto = Object.getPrototypeOf(ls) || {};
    function pick(name) {
      return typeof proto[name] === 'function' ? proto[name] : ls[name];
    }
    return {
      proto: proto,
      get: pick('getItem'),
      set: pick('setItem'),
      remove: pick('removeItem'),
      clear: pick('clear')
    };
  }

  function noteWrite(postHaptic, schedule, k, prev, next) {
    if (String(k).indexOf('nsg_') !== 0) return;
    var kind = hapticForStorage(String(k), prev, String(next));
    if (kind) postHaptic(kind);
    if (k !== 'nsg_ios_saved_at') schedule();
  }

  function hookStorage(ls, raw, postHaptic, schedule) {
    ['setItem', 'removeItem', 'clear'].forEach(function (name) {
      try {
        var junk = raw.get.call(ls, name);
        if (typeof junk === 'string' && junk.indexOf('function') >= 0) raw.remove.call(ls, name);
      } catch (e) { /* 残骸が無くてもよい */ }
    });
    var saw = false;
    var token = 'nsg_ios_hook_probe';
    var assignWorks = typeof raw.proto.setItem !== 'function';
    if (!assignWorks) {
      try {
        ls.setItem = function (k, v) { saw = true; return raw.set.call(ls, k, v); };
        if (typeof ls.setItem === 'function' && ls.setItem !== raw.proto.setItem) ls.setItem(token, '1');
      } catch (e) { saw = false; }
      assignWorks = saw && raw.get.call(ls, token) === '1';
      try { raw.remove.call(ls, token); } catch (e2) { /* 試し書きは消す */ }
      try {
        var leftover = raw.get.call(ls, 'setItem');
        if (typeof leftover === 'string' && leftover.indexOf('function') >= 0) raw.remove.call(ls, 'setItem');
      } catch (e3) { /* 試しの代入がキーに残っても、次の起動で消す */ }
      if (!assignWorks) { try { delete ls.setItem; } catch (e4) { /* 消せない実装は原型を包む */ } }
    }
    if (assignWorks) {
      ls.setItem = function (k, v) {
        var prev = null;
        try { prev = raw.get.call(ls, k); } catch (e) { prev = null; }
        var out = raw.set.call(ls, k, v);
        noteWrite(postHaptic, schedule, k, prev, v);
        return out;
      };
      ls.removeItem = function (k) {
        var out = raw.remove.call(ls, k);
        if (String(k).indexOf('nsg_') === 0) schedule();
        return out;
      };
      ls.clear = function () {
        var out = raw.clear.call(ls);
        schedule();
        return out;
      };
      return 'instance';
    }
    var proto = raw.proto;
    proto.setItem = function (k, v) {
      var prev = null;
      var mine = this === ls;
      if (mine) { try { prev = raw.get.call(this, k); } catch (e) { prev = null; } }
      var out = raw.set.call(this, k, v);
      if (mine) noteWrite(postHaptic, schedule, k, prev, v);
      return out;
    };
    proto.removeItem = function (k) {
      var out = raw.remove.call(this, k);
      if (this === ls && String(k).indexOf('nsg_') === 0) schedule();
      return out;
    };
    proto.clear = function () {
      var out = raw.clear.call(this);
      if (this === ls) schedule();
      return out;
    };
    return 'prototype';
  }

  function install(post, opts) {
    opts = opts || {};
    var win = opts.window || (typeof window !== 'undefined' ? window : null);
    if (!win || !win.localStorage || typeof post !== 'function') return { ok: false };
    var ls = win.localStorage;
    var snapshot = opts.snapshot || win.__NSG_IOS_PROGRESS__ || null;
    applySnapshot(ls, snapshot);

    var raw = storageOriginals(ls);
    var timer = null;
    var lastHaptic = {};

    function postHaptic(kind) {
      var now = Date.now();
      if (lastHaptic[kind] && now - lastHaptic[kind] < 450) return;
      lastHaptic[kind] = now;
      post({ type: 'haptic', kind: kind });
    }

    function flush() {
      timer = null;
      var savedAt = Date.now();
      try { raw.set.call(ls, 'nsg_ios_saved_at', String(savedAt)); } catch (e) { /* 保存できなくても遊びは続ける */ }
      var keys = collectKeys(ls);
      keys.nsg_ios_saved_at = String(savedAt);
      post({ type: 'progress', savedAt: savedAt, keys: keys });
    }

    function schedule() {
      if (timer) clearTimeout(timer);
      timer = setTimeout(flush, 350);
    }

    var hooked = 'none';
    try { hooked = hookStorage(ls, raw, postHaptic, schedule); } catch (e) { hooked = 'none'; }

    if (win.navigator) {
      win.navigator.share = function (data) {
        data = data || {};
        var files = data.files || [];
        var job = Promise.resolve([]);
        if (files.length && typeof FileReader !== 'undefined') {
          job = Promise.all([].slice.call(files, 0, 1).map(function (f) {
            return f.arrayBuffer().then(function (buf) {
              var bytes = new Uint8Array(buf), bin = '', step = 0x8000;
              for (var i = 0; i < bytes.length; i += step) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + step));
              return { name: f.name || 'nishio-go.png', type: f.type || 'image/png', base64: btoa(bin) };
            });
          }));
        } else if (files.length && files[0] && files[0].base64) {
          job = Promise.resolve([{ name: files[0].name || 'nishio-go.png', type: files[0].type || 'image/png', base64: files[0].base64 }]);
        }
        return job.then(function (fs) {
          post({ type: 'share', text: data.text || '', url: data.url || '', title: data.title || 'にしおさんぽGO', files: fs });
        });
      };
      win.navigator.canShare = function () { return true; };
    }

    var doc = opts.document || (typeof document !== 'undefined' ? document : null);
    if (doc && doc.addEventListener) {
      doc.addEventListener('click', function (e) {
        var t = e.target;
        if (!t || !t.closest) return;
        if (t.closest('.gd-flip')) postHaptic('flip');
        if (t.closest('[data-share="image"]')) {
          var canvas = doc.getElementById && doc.getElementById('shareCard');
          if (canvas && canvas.toDataURL) {
            if (e.preventDefault) e.preventDefault();
            if (e.stopPropagation) e.stopPropagation();
            var url = canvas.toDataURL('image/png');
            var b64 = String(url).split(',')[1] || '';
            var textEl = doc.getElementById('shareText');
            post({ type: 'share', text: textEl ? textEl.textContent || '' : '', url: '', title: 'にしおさんぽGO', files: [{ name: 'nishio-go.png', type: 'image/png', base64: b64 }] });
          }
        }
      }, true);
      if (typeof MutationObserver !== 'undefined' && doc.documentElement) {
        var obs = new MutationObserver(function (recs) {
          for (var i = 0; i < recs.length; i++) {
            var el = recs[i].target;
            if (el && el.id === 'gcGet' && el.classList && el.classList.contains('on')) postHaptic('card');
          }
        });
        try { obs.observe(doc.documentElement, { subtree: true, attributes: true, attributeFilter: ['class'] }); } catch (e) { /* 観察できなくても保存の橋は残る */ }
      }
    }

    var leave = function () { if (timer) { clearTimeout(timer); flush(); } };
    if (win.addEventListener) win.addEventListener('pagehide', leave);
    return { ok: true, flush: flush, hooked: hooked };
  }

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

  root.NSGIOS = {
    stopVoiceSend: stopVoiceSend,
    rewriteOfflineHtml: rewriteOfflineHtml,
    safeRelativePath: safeRelativePath,
    photodotFallback: photodotFallback,
    parseByteRange: parseByteRange,
    hapticForStorage: hapticForStorage,
    applySnapshot: applySnapshot,
    install: install
  };

  if (typeof window !== 'undefined' && window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.nsg) {
    install(function (msg) { window.webkit.messageHandlers.nsg.postMessage(msg); });
    try { window.localStorage.setItem('nsg_noanalytics', '1'); } catch (e) { /* 解析は送らない */ }
    stopVoiceSend(window, document);
    markPrivacyLink(window, document);
    document.addEventListener('DOMContentLoaded', function () {
      // 置きかえの設定が読めなくても、ウェブ版だけの説明を残さない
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
      if (link) link.textContent = 'プライバシーポリシー（iOSアプリ版）';
      });
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
