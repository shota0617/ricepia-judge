/* Ricepia flyer measurement v1. No cookies/storage or navigation changes. */
(function () {
  'use strict';
  if (window.__ricepiaFlyerTrackingV1) return;
  window.__ricepiaFlyerTrackingV1 = true;
  var destination = 'G-3R0SBHBEW4';
  function send(name, params) {
    if (typeof window.gtag !== 'function') return;
    params.send_to = destination;
    params.transport_type = 'beacon';
    window.gtag('event', name, params);
  }
  var query = new URLSearchParams(window.location.search);
  var campaign = query.get('utm_campaign') || '';
  // Legacy printed QR has no month. Never relabel it as an October campaign.
  var legacy = window.location.pathname === '/' &&
    window.location.hash === '#shinmai' &&
    !Array.from(query.keys()).some(function (key) { return /^utm_/i.test(key); });
  if (legacy) {
    send('flyer_legacy_landing', { flyer_qr: 'legacy_shinmai' });
    var target = document.getElementById('shinmai-news');
    if (target) target.scrollIntoView({ block: 'start' });
  }
  if (query.get('utm_source') === 'newspaper' &&
      query.get('utm_medium') === 'flyer' &&
      /^20\d{2}_(0[1-9]|1[0-2])_sale$/.test(campaign) &&
      query.get('utm_content') === 'shinmai') {
    send('flyer_qr_landing', {
      flyer_campaign: campaign,
      flyer_qr: 'shinmai'
    });
  }
  document.addEventListener('click', function (event) {
    var element = event.target;
    if (!element) return;
    if (!element.closest) element = element.parentElement;
    var anchor = element && element.closest ? element.closest('a[href]') : null;
    if (!anchor) return;
    var url;
    try { url = new URL(anchor.href, window.location.href); } catch (_) { return; }
    if (url.protocol !== 'https:') return;
    var direct = url.hostname === 'lin.ee' ||
      (url.hostname === 'line.me' && /^\/R\/ti\/p\//.test(url.pathname));
    var viaSite = (url.hostname === 'ricepia.jp' || url.hostname === 'www.ricepia.jp') &&
      /^\/go\/lin\.ee\/[a-zA-Z0-9]+\/?$/.test(url.pathname);
    if (!direct && !viaSite) return;
    // Built-in GA4 session campaign/content dimensions attribute this click.
    // A click is NOT a completed LINE friendship or coupon redemption.
    send('line_click', { link_domain: 'lin.ee', link_kind: viaSite ? 'site_go' : 'direct',
      flyer_entry: legacy ? 'legacy_shinmai' : 'other' });
  }, true);
}());

/* Ricepia intent measurement v1. Clicks indicate intent, not completed visits/sales.
 * Replace the existing shared file; do not load this as a second script.
 * Existing LINE/flyer events above are preserved. No new cookies/storage.
 */
(function () {
  'use strict';
  if (window.__ricepiaIntentTrackingV1) return;
  window.__ricepiaIntentTrackingV1 = true;
  var siteHosts = ['ricepia.jp', 'www.ricepia.jp'];
  var pageLanguage = /^\/(pt|vn|id)(?:\/|$)/.exec(window.location.pathname);
  var language = pageLanguage ? pageLanguage[1] : 'ja';
  document.addEventListener('click', function (event) {
    var element = event.target;
    if (element && !element.closest) element = element.parentElement;
    var anchor = element && element.closest ? element.closest('a[href]') : null;
    if (!anchor || typeof window.gtag !== 'function') return;
    var url;
    try { url = new URL(anchor.href, window.location.href); } catch (_) { return; }
    var name;
    var kind;
    var store = 'not_applicable';
    var onSite = siteHosts.indexOf(url.hostname) !== -1;
    if (url.protocol === 'tel:' && /^\+?81563544001$|^0563544001$/.test(url.pathname.replace(/[\s()-]/g, ''))) {
      name = 'phone_click'; kind = 'store_phone'; store = 'shared';
    } else if (url.protocol === 'https:' && url.hostname === 'maps.app.goo.gl' &&
        /^\/(jwSHhSN4M6YjR8Av7|iMMQEKQfuXeABnVd8)\/?$/.test(url.pathname)) {
      name = 'map_click'; kind = 'google_maps';
      store = url.pathname.indexOf('jwSHhSN4M6YjR8Av7') !== -1 ? 'yonezu' : 'nagayoshi';
    } else if (url.protocol === 'https:' && url.hostname === 'www.google.com' &&
        url.pathname === '/maps/dir/' &&
        url.searchParams.get('destination') === '愛知県西尾市永吉4丁目62') {
      name = 'map_click'; kind = 'google_directions'; store = 'nagayoshi';
    } else if (url.protocol === 'https:' && onSite && url.pathname === '/kakaku.pdf') {
      name = 'price_pdf_click'; kind = anchor.hasAttribute('download') ? 'download_link' : 'open_link';
    } else if (url.protocol === 'https:' && onSite &&
        url.pathname === window.location.pathname && url.hash === '#pricelist-pdf') {
      name = 'price_list_click'; kind = 'section_link';
    }
    if (!name) return;
    // Only fixed labels are added; do not send phone numbers, link text or query strings.
    window.gtag('event', name, {
      send_to: 'G-3R0SBHBEW4', transport_type: 'beacon',
      page_language: language, link_kind: kind, store_id: store
    });
  }, true);
}());

/* ricepia-qr-live v1: チラシQR(utm_source=chirashi_○○)で来た訪問だけを数える。
 * 乱数はこのタブの中だけ(sessionStorage)。氏名・電話・LINEのIDは送らない。失敗しても画面に影響しない。 */
(function () {
  'use strict';
  try {
    if (window.__ricepiaQrLive || navigator.webdriver) return;
    window.__ricepiaQrLive = true;
    var KEY = 'rp_qr_live', URL_ = 'https://ricepia-qr-live.ricepia.workers.dev/e';
    var now = (new URLSearchParams(location.search).get('utm_source') || '').toLowerCase();
    var ok = /^chirashi_[a-z0-9_]{4,20}$/, visit = null, store = null;
    try { store = window.sessionStorage; visit = JSON.parse(store.getItem(KEY)); } catch (e) {}
    if (ok.test(now) && (!visit || visit.s !== now)) {
      var a = new Uint8Array(8); crypto.getRandomValues(a);
      visit = { s: now, vid: Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('') };
      try { store.setItem(KEY, JSON.stringify(visit)); } catch (e) {}
    }
    if (!visit || !ok.test(visit.s)) return;
    var send = function (ev) {
      try { navigator.sendBeacon(URL_, JSON.stringify({ s: visit.s, vid: visit.vid, ev: ev, m: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 1 : 0 })); } catch (e) {}
    };
    if (ok.test(now)) send('view');
    document.addEventListener('click', function (e) {
      var t = e.target; if (t && !t.closest) t = t.parentElement;
      var link = t && t.closest ? t.closest('a[href]') : null; if (!link) return;
      var h = link.href;
      var ev = /^tel:/i.test(h) ? 'tel' : /\/\/(lin\.ee|line\.me)\/|\/go\/lin\.ee\//.test(h) ? 'line' :
        /\.pdf([?#]|$)/i.test(h) ? 'pdf' : /maps\.app\.goo\.gl|google\.[a-z.]+\/maps/.test(h) ? 'map' : '';
      if (ev) send(ev);
    }, true);
  } catch (e) {}
}());
