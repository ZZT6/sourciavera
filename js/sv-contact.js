/* Contact form (home #contact and /contact): service preselect, intl-tel-input (lazy), Formspree submit. */
(function () {
  var form = document.getElementById('contact-form');
  var ES = function () { return document.documentElement.lang === 'es'; };
  var SERVICES = { 'Verificación de fábrica': 'Factory Verification', 'Negociación y compra': 'Direct Factory Sourcing', 'Socio de Compras (largo plazo)': 'Procurement Partner (long-term)' };
  /* $49 Remote Supplier Check CTAs belong to #remote-check-form, never to the free quote form. */
  var isRemoteCheck = function (v) { return /remote-check|\$49|Remota de Proveedor|Remote Supplier/i.test(v || ''); };
  window.svApplyService = function (p) {
    if (!p) return;
    if (isRemoteCheck(p)) {
      var rc = document.getElementById('remote-check-form');
      if (rc) rc.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (!form) return;
    var cats = ['construction', 'auto-parts', 'badges', 'other'];
    if (cats.indexOf(p) !== -1) document.getElementById('category-hidden').value = p;
    else document.getElementById('service-hidden').value = SERVICES[p] || p;
    var el = document.getElementById('contact') || document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };
  if (!form) return;
  var p = new URLSearchParams(location.search).get('service');
  if (!p) { try { var r = JSON.parse(localStorage.getItem('sv-service') || 'null'); localStorage.removeItem('sv-service'); if (r && r.v && Date.now() - r.t < 900000) p = r.v; } catch (e) {} }
  if (p && location.hash !== '#remote-check-form') window.svApplyService(p);

  var iti = null, tel = document.getElementById('f-wa');
  function loadIti() {
    if (iti || !tel || window.__itiLoading) return; window.__itiLoading = true;
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/intl-tel-input@24.5.0/build/js/intlTelInput.min.js';
    s.onload = function () { try { iti = window.intlTelInput(tel, { initialCountry: 'mx', separateDialCode: true, nationalMode: true }); } catch (e) {} };
    document.head.appendChild(s);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { loadIti(); io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(form);
  } else loadIti();
  form.addEventListener('focusin', loadIti, { once: true });

  var WA = 'https://wa.me/8613688057230';
  var btn = document.getElementById('submit-btn'), ok = document.getElementById('form-success');
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var wa = tel ? tel.value.replace(/[^\d]/g, '') : '';
    var full = '';
    if (wa) { var dial = iti && iti.getSelectedCountryData ? iti.getSelectedCountryData().dialCode : ''; full = '+' + (dial || '') + wa; tel.value = full; }
    document.getElementById('contact-hidden').value = full || document.getElementById('f-email').value;
    var errText = ES() ? 'No se envió — reintente (sus datos se conservan)' : 'Not sent — try again (your details are kept)';
    btn.textContent = ES() ? 'Enviando...' : 'Sending...'; btn.disabled = true;
    try {
      var res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (res.ok) {
        window.svTrackLead && window.svTrackLead('contact-form');
        form.reset(); btn.style.display = 'none'; ok.classList.remove('is-hidden');
        /* Stay on the page: no redirect, so the buyer can keep the confirmation and open WhatsApp. */
        ok.innerHTML = ES()
          ? '✓ Recibido — le respondemos en menos de 24 h. ¿Prefiere avanzar ahora? <a href="' + WA + '?text=' + encodeURIComponent('Hola SourciaVera, acabo de enviar el formulario de cotización.') + '" target="_blank" rel="noopener" style="color:#fff;font-weight:700;text-decoration:underline">Escríbanos por WhatsApp</a>'
          : '✓ Received — we\'ll reply within 24 hours. Want to move faster? <a href="' + WA + '?text=' + encodeURIComponent('Hi SourciaVera, I just sent the quote form.') + '" target="_blank" rel="noopener" style="color:#fff;font-weight:700;text-decoration:underline">Message us on WhatsApp</a>';
      } else { btn.textContent = errText; btn.disabled = false; }
    } catch (err) { btn.textContent = errText; btn.disabled = false; }
  });
})();
