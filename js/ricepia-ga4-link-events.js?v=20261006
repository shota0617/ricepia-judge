(function () {
  'use strict';
  if (window.ricepiaGA4LinksInstalled) return;
  window.ricepiaGA4LinksInstalled = true;

  document.addEventListener('click', function (event) {
    var element = event.target;
    if (!element || typeof element.closest !== 'function') return;
    var link = element.closest('a[href]');
    if (!link) return;
    var url;
    try { url = new URL(link.getAttribute('href'), window.location.href); }
    catch (_) { return; }

    var name = '';
    var ownSite = url.hostname === 'ricepia.jp' || url.hostname === 'www.ricepia.jp';
    var webLink = url.protocol === 'https:' || url.protocol === 'http:';
    if (url.protocol === 'tel:') {
      name = 'phone_click';
    } else if (webLink && (url.hostname === 'lin.ee' || url.hostname === 'line.me' ||
        (ownSite && /^\/go\/(lin\.ee|line\.me)\//.test(url.pathname)))) {
      name = 'line_click';
    } else if (webLink && ((ownSite && /^\/map(?:\/|$)/.test(url.pathname)) ||
        (url.hostname === 'www.google.com' && /^\/maps(?:\/|$)/.test(url.pathname)) ||
        url.hostname === 'maps.google.com' || url.hostname === 'maps.app.goo.gl' ||
        (url.hostname === 'goo.gl' && /^\/maps(?:\/|$)/.test(url.pathname)))) {
      name = 'map_click';
    }
    if (!name || typeof window.gtag !== 'function') return;
    window.gtag('event', name, {
      send_to: 'G-3R0SBHBEW4',
      page_path: window.location.pathname,
      link_destination: name === 'line_click' ? 'line' : name === 'map_click' ? 'map' : 'phone',
      transport_type: 'beacon'
    });
  }, true);
}());
