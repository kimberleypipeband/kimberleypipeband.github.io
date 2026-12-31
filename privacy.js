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
    if (primary) b.className = 'p';
    b.addEventListener('click', fn);
    return b;
  }

  /* First visit: a slim line at the top of the page, in the normal flow, so it never covers a button.
     Opened from the footer link, or when the visitor lands part-way down the page: it floats just
     above the phone ticket bar. Styles are in docs/site.css (.adnote). */
  function showBar(floating) {
    if (bar) bar.remove();
    var out = optedOut();
    bar = document.createElement('div');
    bar.className = floating ? 'adnote float' : 'adnote';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Ad measurement choices');
    var p = document.createElement('p');
    p.textContent = out ? 'Ad measurement is off.' : 'We use the Meta Pixel to measure our ads.';
    var row = document.createElement('div');
    if (out) {
      row.appendChild(btn('Turn on', false, function () { store.set('in'); loadPixel(); bar.remove(); }));
      row.appendChild(btn('Close', true, function () { bar.remove(); }));
    } else {
      row.appendChild(btn('Opt out', false, function () { optOut(); bar.remove(); }));
      row.appendChild(btn('OK', true, function () { store.set('in'); bar.remove(); }));
    }
    bar.appendChild(p); bar.appendChild(row);
    if (floating) document.body.appendChild(bar);
    else document.body.insertBefore(bar, document.body.firstChild);
  }

  function init() {
    if (store.get() === null) showBar(!!location.hash);
    document.querySelectorAll('[data-kpb-privacy]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); showBar(true); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
