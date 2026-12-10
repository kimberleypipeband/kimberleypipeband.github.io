(function () {
  var PIXEL_ID = '1146108854793366';
  var KEY = 'kpb_ad_measurement';
  var store = {
    get: function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
    set: function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  };

  function loadPixel() {
    if (window.fbq) return;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
  }

  function clearMetaCookies() {
    ['_fbp', '_fbc'].forEach(function (name) {
      var host = location.hostname.split('.');
      var domains = ['', 'domain=' + location.hostname + ';'];
      if (host.length > 2) domains.push('domain=.' + host.slice(-2).join('.') + ';');
      if (host.length === 2) domains.push('domain=.' + location.hostname + ';');
      domains.forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; ' + d;
      });
    });
  }

  function optedOut() { return store.get() === 'out'; }

  function optOut() {
    store.set('out');
    clearMetaCookies();
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-goatcounter-click^="tickets-"]');
    if (a && window.fbq && !optedOut()) {
      fbq('track', 'InitiateCheckout', { content_name: a.getAttribute('data-goatcounter-click') });
    }
  });

  if (!optedOut()) loadPixel();

  var bar;
  function btn(label, primary, fn) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = 'font:inherit;font-size:13px;cursor:pointer;padding:7px 16px;border-radius:6px;border:1px solid #0b1230;' +
      (primary ? 'background:#0b1230;color:#fff;' : 'background:#fff;color:#0b1230;');
    b.addEventListener('click', fn);
    return b;
  }

  function showBar() {
    if (bar) bar.remove();
    var out = optedOut();
    bar = document.createElement('div');
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Ad measurement choices');
    bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#fff;color:#1a1a1a;border-top:2px solid #c9a227;' +
      'padding:12px 16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;font:13px/1.5 system-ui,sans-serif;box-shadow:0 -2px 8px rgba(0,0,0,.15);';
    var p = document.createElement('p');
    p.style.cssText = 'flex:1;min-width:220px;margin:0;';
    p.textContent = out
      ? 'Ad measurement is off. We still count visits with GoatCounter, which uses no cookies.'
      : 'We use GoatCounter and the Meta Pixel (Facebook) to see how many people visit and how our ads perform. You can opt out at any time.';
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;';
    if (out) {
      row.appendChild(btn('Turn on', false, function () { store.set('in'); loadPixel(); bar.remove(); }));
      row.appendChild(btn('Close', true, function () { bar.remove(); }));
    } else {
      row.appendChild(btn('Opt out', false, function () { optOut(); bar.remove(); }));
      row.appendChild(btn('OK', true, function () { store.set('in'); bar.remove(); }));
    }
    bar.appendChild(p); bar.appendChild(row);
    document.body.appendChild(bar);
  }

  function init() {
    if (store.get() === null) showBar();
    document.querySelectorAll('[data-kpb-privacy]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); showBar(); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
