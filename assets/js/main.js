/* ============================================
   ATMOS SPA – main.js
   ============================================ */

(function () {
  'use strict';

  /* ── Navbar scroll effect ── */
  const nav = document.getElementById('mainNav');
  function handleNavScroll() {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navHeight = nav ? nav.offsetHeight : 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 12;
      window.scrollTo({ top: top, behavior: 'smooth' });
      // Close mobile menu
      const navCollapse = document.getElementById('navbarNav');
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });

  /* ── Scroll reveal ── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach(function (el) { revealObserver.observe(el); });

  /* ── Form validation & feedback ── */
  function setupForm(formId, alertId) {
    const form = document.getElementById(formId);
    if (!form) return;

    const alert = document.getElementById(alertId);

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        shakeForm(form);
        return;
      }

      // Honeypot check
      const hp = form.querySelector('[name="website"]');
      if (hp && hp.value.trim() !== '') return;

      const btn = form.querySelector('[type="submit"]');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Enviando…';
      btn.disabled = true;

      const data = new FormData(form);

      fetch('contact.php', {
        method: 'POST',
        body: data
      })
        .then(function (res) { return res.json(); })
        .then(function (json) {
          if (json.success) {
            showAlert(alert, 'success', '¡Solicitud enviada! Te contactaremos pronto.');
            form.reset();
            form.classList.remove('was-validated');
          } else {
            showAlert(alert, 'error', json.message || 'Ocurrió un error. Intenta de nuevo.');
          }
        })
        .catch(function () {
          showAlert(alert, 'error', 'Error de conexión. Escríbenos por WhatsApp.');
        })
        .finally(function () {
          btn.innerHTML = originalHTML;
          btn.disabled = false;
        });
    });
  }

  function showAlert(el, type, msg) {
    if (!el) return;
    el.className = 'form-alert ' + type;
    el.textContent = msg;
    el.style.display = 'block';
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    setTimeout(function () { el.style.display = 'none'; }, 7000);
  }

  function shakeForm(form) {
    form.style.animation = 'none';
    form.offsetHeight; // reflow
    form.style.animation = 'shake 0.4s ease';
  }

  setupForm('heroForm', 'heroAlert');
  setupForm('contactForm', 'contactAlert');

  /* ── Active nav link on scroll ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');
  const scrollSpy = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + entry.target.id) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  sections.forEach(function (s) { scrollSpy.observe(s); });

  /* ── WhatsApp float pulse ── */
  const waFloat = document.querySelector('.wa-float');
  if (waFloat) {
    let pulse = true;
    setInterval(function () {
      if (pulse) {
        waFloat.style.boxShadow = '0 6px 28px rgba(37,211,102,0.7), 0 0 0 10px rgba(37,211,102,0.15)';
      } else {
        waFloat.style.boxShadow = '0 6px 28px rgba(37,211,102,0.5)';
      }
      pulse = !pulse;
    }, 1800);
  }

  /* ── Diplomas carousel ── */
  const track = document.getElementById('diplomasTrack');
  const btnPrev = document.getElementById('diplomasPrev');
  const btnNext = document.getElementById('diplomasNext');
  const counter = document.getElementById('diplomasCounter');

  if (track && btnPrev && btnNext) {
    const cardWidth = 300 + 24; // card width + gap
    const total = track.querySelectorAll('.diploma-card').length;
    let current = 0;

    function scrollTo(idx) {
      current = Math.max(0, Math.min(idx, total - 1));
      track.scrollTo({ left: current * cardWidth, behavior: 'smooth' });
      if (counter) counter.textContent = (current + 1) + ' / ' + total;
    }

    btnPrev.addEventListener('click', function () { scrollTo(current - 1); });
    btnNext.addEventListener('click', function () { scrollTo(current + 1); });

    // Sync counter on manual scroll
    track.addEventListener('scroll', function () {
      current = Math.round(track.scrollLeft / cardWidth);
      if (counter) counter.textContent = (current + 1) + ' / ' + total;
    }, { passive: true });
  }

})();

/* ── Shake keyframe ── */
const styleEl = document.createElement('style');
styleEl.textContent = '@keyframes shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-6px)} 40%{transform:translateX(6px)} 60%{transform:translateX(-4px)} 80%{transform:translateX(4px)} }';
document.head.appendChild(styleEl);
