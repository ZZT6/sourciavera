/* SourciaVera - GA4 key events + floating WhatsApp button. Loaded (deferred) by every page.
 * Sends nothing to GA4 unless gtag.js is loaded, which only happens on the production hostname
 * (see the Google tag block in each page's <head>), so previews, localhost and file:// stay out of GA4.
 *
 *   whatsapp_click  a click on a wa.me link; parameter button_location says where it was:
 *                     floating     the floating button added below
 *                     article_cta  inside a .cta-box / .cta-btns block (article action area, other CTA boxes)
 *                     footer       inside <footer>
 *                     small_buyer_cta_top / small_buyer_cta_bottom   the two small-quantity catalog cards in the small-buyer articles
 *                                (set with data-wa-location on the link; any link may set its own value the same way)
 *                     other        any other wa.me link on a page (home page sections etc.)
 *   email_click     a click on a mailto: link
 *   generate_lead   svTrackLead(formId), called by the page's form handler only after Formspree
 *                   confirms the submission (response.ok); a failed submission sends nothing
 *
 * PDF downloads are recorded by GA4 Enhanced Measurement (file_download), so they are not sent from here.
 *
 * Floating WhatsApp button (every page that loads this file, i.e. every page, so new pages get it by default):
 *   - bottom right, 56px under 768px wide and 44px above; inline SVG, WhatsApp green, no external library
 *   - pre-filled message with the current page title so the owner can see which page the visitor came from
 *   - sits above the cookie banner while it is showing, hides itself while it would cover a button, a form field,
 *     a footer link or while a form field has focus / the cookie preferences are open
 */
(function () {
  'use strict';
  var PROD_HOST = 'sourciavera.com';
  var GA4_ID = 'G-TV9FH98VZK';
  var WA_NUMBER = '8613688057230';   // +86 13688057230

  var LANG = (/^es/i.test(document.documentElement.lang || '') || /^\/es(\/|$)/.test(location.pathname)) ? 'es' : 'en';

  /* Events go through gtag() on every host: gtag.js itself is only loaded on the production hostnames (head block of each page),
   * so on localhost / previews the call just fills dataLayer and nothing leaves the browser. */
  function send(name, params) {
    if (typeof window.gtag !== 'function') return;
    params.page_path = location.pathname;
    params.page_language = LANG;
    params.send_to = GA4_ID;               // GA4 only: do not forward these events to the Google Ads tag that shares gtag.js
    params.transport_type = 'beacon';      // survives the jump to the WhatsApp app / new tab
    try { window.gtag('event', name, params); } catch (e) { /* analytics must never break the page */ }
  }

  window.svTrackLead = function (formId) {
    send('generate_lead', { form_location: location.pathname, form_id: formId || '', link_location: 'form' });
  };

  /* where on the page a link sits: hero | header | footer | float | article_end (CTA box) | article_inline | other */
  function linkLocation(a) {
    var d = a.getAttribute('data-wa-location');
    if (d === 'floating') return 'float';
    if (a.closest('footer, .sv-footer')) return 'footer';
    if (a.closest('.cta-box, .cta-btns')) return 'article_end';
    if (a.closest('.sv-inline-cta')) return 'article_inline';
    if (a.closest('.article-body')) return 'article_inline';
    if (a.closest('[class*="hero"]')) return 'hero';
    if (a.closest('header, nav, .sv-header')) return 'header';
    return 'other';
  }

  function waLocation(a) {
    var d = a.getAttribute('data-wa-location');
    if (d) return d;
    if (a.closest('footer, .sv-footer')) return 'footer';
    if (a.closest('.sv-inline-cta')) return 'article_inline';
    if (a.closest('.cta-box, .cta-btns')) return 'article_cta';
    return 'other';
  }

  var SERVICE_PATHS = /^\/(es\/)?(verification-services|verificacion-fabricas|china-sourcing-agent|agente-de-compras-china|live-video-factory-verification|verificacion-fabrica-videollamada-en-vivo|supply-chain-supervision-china|supervision-fabricas-china|small-batch|lotes-pequenos|engagement-models|modelos-de-colaboracion|case-studies|casos-de-exito|partners|aliados)(\/|$)/;
  var IS_ARTICLE = /^\/blog(\/|$)/.test(location.pathname);

  function onLinkClick(e) {
    var el = e.target;
    var a = el && el.closest ? el.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/^mailto:/i.test(href)) {
      send('email_click', { link_url: 'mailto:' + href.replace(/^mailto:/i, '').split('?')[0], link_location: linkLocation(a) });
    } else if (a.hostname === 'wa.me' || a.hostname === 'api.whatsapp.com') {
      send('whatsapp_click', { link_url: 'https://' + a.hostname + a.pathname, button_location: waLocation(a), link_location: linkLocation(a) });
    } else if (IS_ARTICLE && !a.closest('header, nav, footer, .sv-header, .sv-footer') && (a.hostname === location.hostname || !a.hostname)) {
      if (SERVICE_PATHS.test(a.pathname)) {
        send('service_cta_click', { target_path: a.pathname, link_location: linkLocation(a) });
      } else if (a.hash === '#remote-check') {
        send('service_cta_click', { target_path: '/#remote-check', link_location: linkLocation(a) });
      }
    }
  }

  document.addEventListener('click', onLinkClick, true);

  /* CTA links no longer carry ?service= in the URL. They carry data-service="..." instead: a click either preselects the
   * contact form straight away (home pages define window.svApplyService) or leaves the choice for the home page to pick up
   * (localStorage 'sv-service', valid 15 minutes). */
  function onServiceClick(e) {
    var a = e.target && e.target.closest ? e.target.closest('a[data-service]') : null;
    if (!a) return;
    var v = a.getAttribute('data-service');
    if (!v) return;
    if (typeof window.svApplyService === 'function') { window.svApplyService(v); return; }
    try { localStorage.setItem('sv-service', JSON.stringify({ v: v, t: Date.now() })); } catch (err) { /* storage blocked: the form simply opens without a preselection */ }
  }
  document.addEventListener('click', onServiceClick, true);
  document.addEventListener('auxclick', function (e) { if (e.button === 1) onServiceClick(e); }, true);
  document.addEventListener('auxclick', function (e) { if (e.button === 1) onLinkClick(e); }, true);

  /* ------------------------------------------------------------ cookie banner answers -> GA4
   * The head block of every page sets Consent Mode by region (EEA/UK/CH start denied, the rest granted).
   * Here the banner's answers are applied at once: Reject All (or analytics switched off in Manage Preferences)
   * turns collection off completely (ga-disable flag + consent denied); Accept turns it on. Ads stay denied. */
  function applyConsent(detail) {
    var cats = [];
    try { cats = (detail && detail.cookie && detail.cookie.categories) || []; } catch (e) { /* ignore */ }
    var ok = cats.indexOf('analytics') > -1;
    window['ga-disable-' + GA4_ID] = !ok;
    if ((location.hostname === PROD_HOST || location.hostname === 'www.' + PROD_HOST) && typeof window.gtag === 'function') {
      window.gtag('consent', 'update', { analytics_storage: ok ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    }
  }
  ['cc:onFirstConsent', 'cc:onConsent', 'cc:onChange'].forEach(function (name) {
    window.addEventListener(name, function (e) { var d = e.detail; window.setTimeout(function () { applyConsent(d); }, 0); });
  });

  /* ------------------------------------------------------------ floating WhatsApp button */
  var ES = /^es/i.test(document.documentElement.lang || '') || /^\/es(\/|$)/.test(location.pathname);
  var LABEL = ES ? 'Escríbanos por WhatsApp' : 'Chat on WhatsApp';
  var ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" aria-hidden="true" focusable="false"><path fill="#fff" d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>';
  var CSS = '.sv-wa{position:fixed;right:max(1rem,env(safe-area-inset-right));bottom:calc(var(--sv-wa-lift,0px) + 1rem + env(safe-area-inset-bottom));' +
    'width:3.5rem;height:3.5rem;border-radius:50%;background:#25D366;display:flex;align-items:center;justify-content:center;box-shadow:0 .1875rem .75rem rgba(0,0,0,.3);' +
    'z-index:9000;text-decoration:none;transition:opacity .2s ease,transform .2s ease,bottom .2s ease;-webkit-tap-highlight-color:transparent}' +
    '.sv-wa svg{width:1.875rem;height:1.875rem;display:block}' +
    '.sv-wa:focus-visible{outline:3px solid #0D2240;outline-offset:3px}' +
    '.sv-wa.sv-wa-off{opacity:0;transform:translateY(.625rem) scale(.9);pointer-events:none}' +
    '@media(min-width:768px){.sv-wa{width:2.75rem;height:2.75rem;right:max(1.5rem,env(safe-area-inset-right));bottom:calc(var(--sv-wa-lift,0px) + 1.5rem + env(safe-area-inset-bottom))}.sv-wa svg{width:1.5rem;height:1.5rem}}' +
    '@media(prefers-reduced-motion:reduce){.sv-wa{transition:none}}' +
    '@media print{.sv-wa{display:none}}' +
    /* footer icon row: one row on phones (smaller icons), the text links (Privacy, Terms, Cookie Settings) on the row below */
    '.sv-fbr{display:none}' +
    '@media(max-width:600px){.footer-links{column-gap:.5rem!important;row-gap:.6rem!important}.footer-links a svg{width:1.9em!important;height:1.9em!important}' +
    '.sv-fbr{display:block;flex-basis:100%;height:0}.footer-links a:not(:has(svg)){margin:0 .4rem}}';
  var COVER = 'a[class*="btn"], button, input, select, textarea, footer a, footer div, .sv-footer a, .sv-footer div, table td, table th, .section-lead, .form-group label, .who-founder-text, .cm a';   // things the button must never sit on
  var btn, covered = [], raf = 0;

  function pageTitle() {
    var t = (document.title || '').replace(/\s+[|–—-]\s+SourciaVera\s*$/i, '').replace(/["“”]/g, "'").replace(/\s+/g, ' ').trim();
    return t.length > 120 ? t.slice(0, 117) + '...' : t;
  }

  function message() {
    var t = pageTitle();
    return ES ? 'Hola, estoy leyendo "' + t + '" y tengo una consulta.' : 'Hi, I\'m reading "' + t + '" and have a question.';
  }

  function refreshHref() {
    btn.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message());
  }

  function lift() {            // keep clear of the cookie banner (vanilla-cookieconsent bar) while it is showing
    var h = 0, root = document.documentElement;
    if (root.classList.contains('show--consent')) {
      var cm = document.querySelector('#cc-main .cm');
      if (cm) {
        var r = cm.getBoundingClientRect();
        if (r.height > 0 && r.bottom > window.innerHeight - 4) h = Math.max(0, window.innerHeight - r.top);
      }
    }
    root.style.setProperty('--sv-wa-lift', h + 'px');
  }

  function overlaps() {
    var a = btn.getBoundingClientRect(), pad = 10;
    for (var i = 0; i < covered.length; i++) {
      var r = covered[i].getBoundingClientRect();
      if (r.width && r.height && r.bottom > a.top - pad && r.top < a.bottom + pad && r.right > a.left - pad && r.left < a.right + pad) return true;
    }
    return false;
  }

  function update() {
    raf = 0;
    lift();
    var root = document.documentElement, ae = document.activeElement;
    var typing = ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) && ae.type !== 'checkbox' && ae.type !== 'radio';
    var off = typing || root.classList.contains('disable--interaction') || overlaps();
    btn.classList.toggle('sv-wa-off', !!off);
    btn.tabIndex = off ? -1 : 0;
  }

  function schedule() { if (!raf) raf = window.requestAnimationFrame(update); }

  function init() {
    if (btn || !document.body) return;
    var s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);
    btn = document.createElement('a');
    btn.className = 'sv-wa';
    btn.id = 'sv-wa-float';
    btn.target = '_blank';
    btn.rel = 'noopener';
    btn.setAttribute('aria-label', LABEL);
    btn.title = LABEL;
    btn.setAttribute('data-wa-location', 'floating');
    btn.innerHTML = ICON;
    refreshHref();
    btn.addEventListener('click', refreshHref, true);          // title may have changed since load
    var fl = document.querySelectorAll('a[data-wa-location="footer"]');   // footer WhatsApp links carry the page title too
    for (var k = 0; k < fl.length; k++) fl[k].href = btn.href;
    document.body.appendChild(btn);
    covered = Array.prototype.slice.call(document.querySelectorAll(COVER));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('orientationchange', schedule);
    document.addEventListener('focusin', schedule);
    document.addEventListener('focusout', function () { window.setTimeout(schedule, 50); });
    if (window.MutationObserver) {
      new MutationObserver(function () {      // cookie banner appears / is dismissed, preferences modal opens
        covered = Array.prototype.slice.call(document.querySelectorAll(COVER));
        schedule();
      }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'], childList: false });
    }
    window.addEventListener('load', function () { covered = Array.prototype.slice.call(document.querySelectorAll(COVER)); schedule(); });
    document.addEventListener('transitionend', schedule, true);   // cookie banner slides in / out
    document.addEventListener('animationend', schedule, true);
    window.setTimeout(schedule, 800);          // banner is created a moment after load
    window.setTimeout(schedule, 2500);
    window.setTimeout(schedule, 5000);
    schedule();
  }

  function later() { (window.requestIdleCallback || function (f) { window.setTimeout(f, 200); })(init, { timeout: 2000 }); }   // floating button is not needed for first paint
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
})();
