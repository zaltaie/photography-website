/**
 * Coastal Photography — Main JS
 * Modules:
 *  1. Navigation — scroll state & mobile menu
 *  2. Active nav link
 *  3. Lightbox — portfolio image viewer
 *  4. Stat counter animation
 *  5. Scroll-triggered fade-in
 *  6. Footer year
 *  7. Smooth scroll
 *  8. Hero parallax (subtle)
 */

(function () {
  'use strict';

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

})();
