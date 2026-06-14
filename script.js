/* Nutra Ventures — site behaviour */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Mobile nav ---- */
  var toggle = document.querySelector('.nav-toggle');
  var links  = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Scroll reveal ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- Contact form (Web3Forms) ---- */
  var form = document.getElementById('enquiry-form');
  if (form) {
    var status = document.getElementById('form-status');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var data = new FormData(form);
      var key  = data.get('access_key');

      if (!key || String(key).indexOf('YOUR_WEB3FORMS') === 0) {
        status.textContent = 'Form not configured yet — add your Web3Forms key (see README). For now, email us directly above.';
        status.className = 'form-status err';
        return;
      }

      status.textContent = 'Sending…';
      status.className = 'form-status';

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: data
      })
      .then(function (r) { return r.json(); })
      .then(function (json) {
        if (json.success) {
          status.textContent = 'Thanks — your enquiry is in. We reply within one business day.';
          status.className = 'form-status ok';
          form.reset();
        } else {
          status.textContent = 'Something went wrong. Please email us directly above.';
          status.className = 'form-status err';
        }
      })
      .catch(function () {
        status.textContent = 'Network error. Please email us directly above.';
        status.className = 'form-status err';
      });
    });
  }

  /* ---- Footer year ---- */
  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }
});
