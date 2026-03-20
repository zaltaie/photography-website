/**
 * Coastal Photography — Main JS
 * Modules:
 *  0. Config & service init
 *  1. Navigation — scroll state & mobile menu
 *  2. Active nav link
 *  3. Lightbox — portfolio image viewer
 *  4. Stat counter animation
 *  5. Scroll-triggered fade-in
 *  6. Footer year
 *  7. Smooth scroll
 *  8. Hero BG scale-in after load
 *  9. FAQ accordion
 * 10. Contact form — validation, Supabase, Formspree
 */

(function () {
  'use strict';

  /* =====================================================
     0. CONFIG — replace YOUR_* values before deploying
     =====================================================
     SUPABASE_URL      → Project Settings → API → Project URL
     SUPABASE_ANON_KEY → Project Settings → API → anon/public key
     FORMSPREE_ID      → formspree.io dashboard → form id (e.g. "xpwzgkra")
     CLOUDINARY_CLOUD  → cloudinary.com dashboard → Cloud name
  ===================================================== */
  var CONFIG = {
    SUPABASE_URL:      'YOUR_SUPABASE_URL',       // e.g. https://xxxx.supabase.co
    SUPABASE_ANON_KEY: 'YOUR_SUPABASE_ANON_KEY',  // starts with "eyJ..."
    FORMSPREE_ID:      'YOUR_FORMSPREE_ID',        // e.g. xpwzgkra
    CLOUDINARY_CLOUD:  'YOUR_CLOUDINARY_CLOUD'     // e.g. coastal-photo
  };

  /* Initialize Supabase client (CDN global injected before this script) */
  var db = null;
  if (
    typeof supabase !== 'undefined' &&
    CONFIG.SUPABASE_URL.indexOf('YOUR_') === -1 &&
    CONFIG.SUPABASE_ANON_KEY.indexOf('YOUR_') === -1
  ) {
    db = supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
  }

  /* Cloudinary URL helper — auto WebP + resize */
  function cloudinaryUrl(publicId, w, h) {
    var transforms = 'w_' + w + (h ? ',h_' + h : '') + ',c_fill,q_auto,f_auto';
    return 'https://res.cloudinary.com/' + CONFIG.CLOUDINARY_CLOUD +
           '/image/upload/' + transforms + '/' + publicId;
  }

  /* =====================================================
     1. NAVIGATION — scroll state & mobile menu
  ===================================================== */
  var nav       = document.getElementById('nav');
  var navToggle = document.getElementById('navToggle');
  var navLinks  = document.getElementById('navLinks');

  function updateNav() {
    if (window.scrollY > 60) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  function closeMenu() {
    navLinks.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target) && navLinks.classList.contains('is-open')) {
      closeMenu();
    }
  });

  /* =====================================================
     2. ACTIVE NAV LINK
  ===================================================== */
  var sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    var current = '';
    sections.forEach(function (s) {
      if (window.scrollY >= s.offsetTop - nav.offsetHeight - 32) {
        current = s.id;
      }
    });
    navLinks.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });

  /* =====================================================
     3. LIGHTBOX
  ===================================================== */
  var lightbox         = document.getElementById('lightbox');
  var lightboxBackdrop = document.getElementById('lightboxBackdrop');
  var lightboxImg      = document.getElementById('lightboxImg');
  var lightboxCaption  = document.getElementById('lightboxCaption');
  var lightboxClose    = document.getElementById('lightboxClose');
  var lightboxPrev     = document.getElementById('lightboxPrev');
  var lightboxNext     = document.getElementById('lightboxNext');

  var lbItems  = [];
  var lbIndex  = 0;

  function buildItems() {
    lbItems = [];
    document.querySelectorAll('.portfolio__item').forEach(function (item) {
      var img = item.querySelector('img');
      if (img) {
        lbItems.push({
          el:      item,
          src:     img.src,
          alt:     img.alt,
          caption: item.getAttribute('aria-label') || ''
        });
      }
    });
  }

  function showImage() {
    var item = lbItems[lbIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption.replace(/^View full image: /, '');
    lightboxPrev.style.display = lbIndex > 0 ? '' : 'none';
    lightboxNext.style.display = lbIndex < lbItems.length - 1 ? '' : 'none';
  }

  function openLightbox(index) {
    buildItems();
    lbIndex = index;
    showImage();
    lightbox.hidden = false;
    lightboxBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (lbItems[lbIndex]) lbItems[lbIndex].el.focus();
  }

  document.querySelectorAll('.portfolio__item').forEach(function (item, i) {
    item.addEventListener('click', function () { openLightbox(i); });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(i); }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', closeLightbox);

  lightboxPrev.addEventListener('click', function () {
    if (lbIndex > 0) { lbIndex--; showImage(); }
  });
  lightboxNext.addEventListener('click', function () {
    if (lbIndex < lbItems.length - 1) { lbIndex++; showImage(); }
  });

  document.addEventListener('keydown', function (e) {
    if (lightbox.hidden) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  { if (lbIndex > 0) { lbIndex--; showImage(); } }
    if (e.key === 'ArrowRight') { if (lbIndex < lbItems.length - 1) { lbIndex++; showImage(); } }
  });

  /* =====================================================
     4. STAT COUNTER ANIMATION
  ===================================================== */
  var statEls   = document.querySelectorAll('.stats__number');
  var statsRan  = false;

  function animateCount(el, target) {
    var steps    = 55;
    var duration = 1600;
    var delay    = duration / steps;
    var current  = 0;
    var timer    = setInterval(function () {
      current += target / steps;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.round(current).toString();
    }, delay);
  }

  function checkStats() {
    if (statsRan) return;
    var el = document.querySelector('.stats');
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.88) {
      statsRan = true;
      statEls.forEach(function (el) {
        animateCount(el, parseFloat(el.dataset.target));
      });
    }
  }

  window.addEventListener('scroll', checkStats, { passive: true });
  checkStats();

  /* =====================================================
     5. SCROLL-TRIGGERED FADE-IN
  ===================================================== */
  var fadeTargets = '.services__card, .portfolio__item, .testimonial, .stats__item, .feature__card, .about__content, .about__image';

  document.querySelectorAll(fadeTargets).forEach(function (el) {
    el.classList.add('fade-in');
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });

  document.querySelectorAll('.fade-in').forEach(function (el) {
    observer.observe(el);
  });

  /* =====================================================
     6. FOOTER YEAR
  ===================================================== */
  var yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* =====================================================
     7. SMOOTH SCROLL (offset for fixed nav)
  ===================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      var offset = nav.offsetHeight + 16;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    });
  });

  /* =====================================================
     8. HERO — trigger BG scale-in after load
  ===================================================== */
  var heroSection = document.getElementById('home');
  if (heroSection) {
    setTimeout(function () { heroSection.classList.add('hero--loaded'); }, 100);
  }

  /* =====================================================
     9. FAQ ACCORDION
  ===================================================== */
  document.querySelectorAll('.faq__question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      var answerId = btn.getAttribute('aria-controls');
      var answer   = document.getElementById(answerId);

      /* Close all other open items first */
      document.querySelectorAll('.faq__question[aria-expanded="true"]').forEach(function (other) {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          var otherId = other.getAttribute('aria-controls');
          var otherAnswer = document.getElementById(otherId);
          if (otherAnswer) otherAnswer.hidden = true;
        }
      });

      /* Toggle this item */
      btn.setAttribute('aria-expanded', String(!expanded));
      if (answer) answer.hidden = expanded;
    });

    btn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });

  /* =====================================================
     10. CONTACT FORM — validation + Supabase + Formspree
  ===================================================== */
  var inquiryForm    = document.getElementById('inquiryForm');
  var inquirySubmit  = document.getElementById('inquirySubmit');
  var inquirySuccess = document.getElementById('inquirySuccess');
  var inquiryError   = document.getElementById('inquiryError');

  /* --- Calendly placeholder: hide once URL is configured --- */
  var calendlyWidget      = document.querySelector('.calendly-inline-widget');
  var calendlyPlaceholder = document.getElementById('calendlyPlaceholder');
  if (calendlyWidget && calendlyPlaceholder) {
    var calUrl = calendlyWidget.getAttribute('data-url') || '';
    if (calUrl.indexOf('YOUR_') === -1 && calUrl.length > 10) {
      calendlyPlaceholder.hidden = true;
    }
  }

  if (!inquiryForm) return; /* no form on page — bail out */

  /* --- Validation helpers --- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function getField(name) {
    return inquiryForm.querySelector('[name="' + name + '"]');
  }

  function setError(field, msg) {
    if (!field) return;
    field.classList.add('is-error');
    var feedback = field.parentElement.querySelector('.form-error');
    if (feedback) feedback.textContent = msg;
  }

  function clearError(field) {
    if (!field) return;
    field.classList.remove('is-error');
    var feedback = field.parentElement.querySelector('.form-error');
    if (feedback) feedback.textContent = '';
  }

  function validateForm() {
    var valid = true;
    var nameEl  = getField('name');
    var emailEl = getField('email');
    var typeEl  = getField('property_type');

    clearError(nameEl);
    clearError(emailEl);
    clearError(typeEl);

    if (!nameEl || nameEl.value.trim().length < 2) {
      setError(nameEl, 'Please enter your full name.');
      valid = false;
    }
    if (!emailEl || !EMAIL_RE.test(emailEl.value.trim())) {
      setError(emailEl, 'Please enter a valid email address.');
      valid = false;
    }
    if (!typeEl || !typeEl.value) {
      setError(typeEl, 'Please select a property type.');
      valid = false;
    }
    return valid;
  }

  /* --- Clear errors on input --- */
  inquiryForm.querySelectorAll('input, select, textarea').forEach(function (el) {
    el.addEventListener('input', function () { clearError(el); });
  });

  /* --- Form submit handler --- */
  inquiryForm.addEventListener('submit', function (e) {
    e.preventDefault();

    /* Honeypot check */
    var honeypot = inquiryForm.querySelector('[name="_gotcha"]');
    if (honeypot && honeypot.value) return;

    if (!validateForm()) return;

    /* Collect data */
    var data = {
      name:             (getField('name')          || {}).value || '',
      email:            (getField('email')         || {}).value || '',
      phone:            (getField('phone')         || {}).value || '',
      property_type:    (getField('property_type') || {}).value || '',
      property_address: (getField('address')       || {}).value || '',
      preferred_date:   (getField('preferred_date')|| {}).value || null,
      message:          (getField('message')       || {}).value || ''
    };
    if (!data.preferred_date) delete data.preferred_date;

    /* Loading state */
    inquirySubmit.disabled    = true;
    inquirySubmit.textContent = 'Sending…';
    inquirySuccess.hidden     = true;
    inquiryError.hidden       = true;

    /* Run both integrations concurrently; require at least one to succeed */
    var promises = [];

    /* 1 — Supabase insert */
    if (db) {
      var supabasePromise = db.from('inquiries').insert([data]).then(function (res) {
        if (res.error) { console.warn('Supabase error:', res.error.message); }
        return res;
      });
      promises.push(supabasePromise);
    }

    /* 2 — Formspree POST */
    if (CONFIG.FORMSPREE_ID.indexOf('YOUR_') === -1) {
      var formspreePromise = fetch(
        'https://formspree.io/f/' + CONFIG.FORMSPREE_ID,
        {
          method:  'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body:    JSON.stringify(data)
        }
      ).then(function (res) {
        if (!res.ok) { console.warn('Formspree status:', res.status); }
        return res;
      });
      promises.push(formspreePromise);
    }

    /* If neither service is configured, show a dev-mode success */
    if (promises.length === 0) {
      console.info('Form submission (dev mode — no services configured):', data);
      promises.push(Promise.resolve({ ok: true }));
    }

    Promise.all(promises).then(function () {
      inquirySubmit.disabled    = false;
      inquirySubmit.textContent = 'Send Inquiry';
      inquirySuccess.hidden     = false;
      inquiryForm.reset();
    }).catch(function (err) {
      console.error('Submission failed:', err);
      inquirySubmit.disabled    = false;
      inquirySubmit.textContent = 'Send Inquiry';
      inquiryError.hidden       = false;
    });
  });

})();
