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

  function install(post, opts) {
    opts = opts || {};
    var win = opts.window || (typeof window !== 'undefined' ? window : null);
    if (!win || !win.localStorage || typeof post !== 'function') return { ok: false };
    var ls = win.localStorage;
    var snapshot = opts.snapshot || win.__NSG_IOS_PROGRESS__ || null;
    applySnapshot(ls, snapshot);

    var rawGet = ls.getItem.bind(ls);
    var rawSet = ls.setItem.bind(ls);
    var rawRemove = ls.removeItem.bind(ls);
    var rawClear = ls.clear.bind(ls);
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
      try { rawSet('nsg_ios_saved_at', String(savedAt)); } catch (e) { /* 保存できなくても遊びは続ける */ }
      var keys = collectKeys(ls);
      keys.nsg_ios_saved_at = String(savedAt);
      post({ type: 'progress', savedAt: savedAt, keys: keys });
    }

    function schedule() {
      if (timer) clearTimeout(timer);
      timer = setTimeout(flush, 350);
    }

    try {
      ls.setItem = function (k, v) {
        var prev = null;
        try { prev = rawGet(k); } catch (e) { prev = null; }
        rawSet(k, v);
        if (String(k).indexOf('nsg_') !== 0) return;
        var kind = hapticForStorage(String(k), prev, String(v));
        if (kind) postHaptic(kind);
        if (k !== 'nsg_ios_saved_at') schedule();
      };
      ls.removeItem = function (k) {
        rawRemove(k);
        if (String(k).indexOf('nsg_') === 0) schedule();
      };
      ls.clear = function () {
        rawClear();
        schedule();
      };
    } catch (e) { /* 包めなくても Web の保存はそのまま動く */ }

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
    return { ok: true, flush: flush };
  }

  root.NSGIOS = {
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
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
