/* Draft: publish only after owner approval and comparison with current server files.
 * Browser Pixel ID is public. No API key or customer form data is used.
 * Reference: https://developers.openai.com/ads/measurement-pixel
 */
(function (w, d) {
  'use strict';
  if (w.__ricepiaOpenAIMeasurement) return;
  w.__ricepiaOpenAIMeasurement = true;

  var preferenceKey = 'ricepia_openai_measurement';
  var enabled = true;
  try { enabled = w.localStorage.getItem(preferenceKey) !== 'off'; } catch (_) {}
  var initialized = false;

  function start() {
    if (initialized) {
      w.oaiq('consent', true);
      return;
    }
    if (!w.oaiq) {
      var q = function () { q.q.push(arguments); };
      q.q = [];
      w.oaiq = q;
      var sdk = d.createElement('script');
      sdk.async = true;
      sdk.src = 'https://bzrcdn.openai.com/sdk/oaiq.min.js';
      d.head.appendChild(sdk);
    }
    if (typeof w.oaiq !== 'function') return;
    w.oaiq('init', { pixelId: 'AYN7qhBp4k4ouWqzgyqCPr' });
    initialized = true;
  }
  if (enabled) start();

  var toggle = d.querySelector('[data-openai-measurement-toggle]');
  function updateToggle() {
    if (!toggle) return;
    toggle.textContent = toggle.getAttribute(enabled ? 'data-label-on' : 'data-label-off');
    toggle.setAttribute('aria-pressed', String(enabled));
  }
  if (toggle) {
    updateToggle();
    toggle.addEventListener('click', function () {
      enabled = !enabled;
      try { w.localStorage.setItem(preferenceKey, enabled ? 'on' : 'off'); } catch (_) {}
      if (enabled) start();
      else if (initialized) w.oaiq('consent', false);
      updateToggle();
    });
  }

  function classify(raw) {
    var url;
    try { url = new URL(raw, w.location.href); } catch (_) { return null; }
    if (url.protocol === 'tel:') return 'ricepia_phone_click';
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    var own = url.hostname === 'ricepia.jp' || url.hostname === 'www.ricepia.jp';
    if (url.hostname === 'lin.ee' || (own && /^\/go\/lin\.ee\//.test(url.pathname))) {
      return 'ricepia_line_click';
    }
    if ((own && /^\/(?:pt\/|vn\/|id\/)?map\/(?:index\.html)?$/.test(url.pathname)) ||
        url.hostname === 'maps.app.goo.gl' ||
        (/^(?:www\.|maps\.)?google\.(?:com|co\.jp)$/.test(url.hostname) && /^\/maps(?:\/|$)/.test(url.pathname))) {
      return 'ricepia_map_click';
    }
    return null;
  }

  d.addEventListener('click', function (e) {
    if (!enabled || e.defaultPrevented || (typeof e.button === 'number' && e.button !== 0)) return;
    var target = e.target;
    if (target && target.nodeType === 3) target = target.parentElement;
    var link = target && target.closest ? target.closest('a[href]') : null;
    if (!link) return;
    var name = classify(link.getAttribute('href'));
    if (!name) return;
    try {
      w.oaiq('measure', 'custom', { type: 'custom' }, {
        custom_event_name: name,
        opt_out: true
      });
    } catch (_) {
      // Measurement failure must never block a phone call, LINE, or navigation.
    }
  });
})(window, document);
