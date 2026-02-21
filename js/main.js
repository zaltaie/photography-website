/**
 * Zaltaie Photography – Main JS
 * Handles: navigation scroll state, mobile menu, portfolio filter,
 * lightbox, FAQ accordion, contact form validation, stat counters,
 * scroll-triggered animations.
 */

(function () {
  'use strict';

  /* =====================================================
     1. NAVIGATION – scroll state & mobile menu
  ===================================================== */
  const nav        = document.getElementById('nav');
  const navToggle  = document.getElementById('navToggle');
  const navLinks   = document.getElementById('navLinks');

  // Add scrolled class once user scrolls past the hero
  function updateNavState() {
    if (window.scrollY > 60) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }

  window.addEventListener('scroll', updateNavState, { passive: true });
  updateNavState();

  // Mobile menu toggle
  navToggle.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close mobile menu on outside click
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target) && navLinks.classList.contains('is-open')) {
      navLinks.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  /* =====================================================
     2. ACTIVE NAV LINK – highlight section in viewport
  ===================================================== */
  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    let currentId = '';
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - var_navHeight() - 24;
      if (window.scrollY >= sectionTop) {
        currentId = section.id;
      }
    });
    navLinks.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.classList.toggle(
        'is-active',
        link.getAttribute('href') === '#' + currentId
      );
    });
  }

  function var_navHeight() {
    return nav ? nav.offsetHeight : 72;
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });

  /* =====================================================
     3. PORTFOLIO FILTER
  ===================================================== */
  const filterBtns  = document.querySelectorAll('.portfolio__filter');
  const portfolioItems = document.querySelectorAll('.portfolio__item');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.dataset.filter;

      // Update button states
      filterBtns.forEach(function (b) {
        b.classList.remove('portfolio__filter--active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('portfolio__filter--active');
      btn.setAttribute('aria-selected', 'true');

      // Show/hide items
      portfolioItems.forEach(function (item) {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('is-hidden');
        } else {
          item.classList.add('is-hidden');
        }
      });
    });
  });

  /* =====================================================
     4. LIGHTBOX
  ===================================================== */
  const lightbox        = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxImg     = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose   = document.getElementById('lightboxClose');
  const lightboxPrev    = document.getElementById('lightboxPrev');
  const lightboxNext    = document.getElementById('lightboxNext');

  let lightboxItems = [];
  let lightboxIndex = 0;

  function openLightbox(index) {
    lightboxIndex = index;
    showLightboxImage();
    lightbox.hidden = false;
    lightboxBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxBackdrop.hidden = true;
    document.body.style.overflow = '';
    // Return focus to triggering element
    if (lightboxItems[lightboxIndex]) {
      lightboxItems[lightboxIndex].element.focus();
    }
  }

  function showLightboxImage() {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxPrev.style.display = lightboxIndex > 0 ? '' : 'none';
    lightboxNext.style.display = lightboxIndex < lightboxItems.length - 1 ? '' : 'none';
  }

  // Build lightbox items from visible portfolio items
  function buildLightboxItems() {
    lightboxItems = [];
    document.querySelectorAll('.portfolio__item:not(.is-hidden)').forEach(function (item) {
      const img = item.querySelector('img');
      const caption = item.querySelector('.portfolio__caption-title');
      if (img) {
        lightboxItems.push({
          element: item,
          src: img.src,
          alt: img.alt,
          caption: caption ? caption.textContent : '',
        });
      }
    });
  }

  portfolioItems.forEach(function (item) {
    item.addEventListener('click', function () {
      buildLightboxItems();
      const visibleItems = document.querySelectorAll('.portfolio__item:not(.is-hidden)');
      let idx = 0;
      visibleItems.forEach(function (vi, i) {
        if (vi === item) idx = i;
      });
      openLightbox(idx);
    });

    // Keyboard support
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', closeLightbox);

  lightboxPrev.addEventListener('click', function () {
    if (lightboxIndex > 0) {
      lightboxIndex--;
      showLightboxImage();
    }
  });

  lightboxNext.addEventListener('click', function () {
    if (lightboxIndex < lightboxItems.length - 1) {
      lightboxIndex++;
      showLightboxImage();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && lightboxIndex > 0) { lightboxIndex--; showLightboxImage(); }
    if (e.key === 'ArrowRight' && lightboxIndex < lightboxItems.length - 1) { lightboxIndex++; showLightboxImage(); }
  });

  /* =====================================================
     5. FAQ ACCORDION
  ===================================================== */
  document.querySelectorAll('.faq__question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const answer = btn.nextElementSibling;
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Close all others
      document.querySelectorAll('.faq__question').forEach(function (other) {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          other.nextElementSibling.hidden = true;
        }
      });

      btn.setAttribute('aria-expanded', String(!isOpen));
      answer.hidden = isOpen;
    });
  });

  /* =====================================================
     6. CONTACT FORM VALIDATION
  ===================================================== */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn   = document.getElementById('submitBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      let isValid = true;

      // Validate name
      const nameInput = document.getElementById('name');
      const nameError = document.getElementById('name-error');
      if (!nameInput.value.trim()) {
        nameError.textContent = 'Please enter your name.';
        nameInput.classList.add('is-error');
        isValid = false;
      } else {
        nameError.textContent = '';
        nameInput.classList.remove('is-error');
      }

      // Validate email
      const emailInput = document.getElementById('email');
      const emailError = document.getElementById('email-error');
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailPattern.test(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email address.';
        emailInput.classList.add('is-error');
        isValid = false;
      } else {
        emailError.textContent = '';
        emailInput.classList.remove('is-error');
      }

      // Validate property type
      const propType = document.getElementById('property-type');
      const propTypeError = document.getElementById('property-type-error');
      if (!propType.value) {
        propTypeError.textContent = 'Please select a property type.';
        propType.classList.add('is-error');
        isValid = false;
      } else {
        propTypeError.textContent = '';
        propType.classList.remove('is-error');
      }

      if (!isValid) return;

      // Simulate form submission (replace with actual fetch/API call)
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';

      setTimeout(function () {
        formSuccess.hidden = false;
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Inquiry';
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 1200);
    });

    // Clear individual field errors on input
    contactForm.querySelectorAll('.form__input, .form__select').forEach(function (input) {
      input.addEventListener('input', function () {
        this.classList.remove('is-error');
        const errorEl = document.getElementById(this.id + '-error');
        if (errorEl) errorEl.textContent = '';
      });
    });
  }

  /* =====================================================
     7. STAT COUNTER ANIMATION
  ===================================================== */
  function animateCounter(el, target, isDecimal) {
    const duration = 1800;
    const steps    = 60;
    const stepTime = duration / steps;
    let current    = 0;
    const increment = target / steps;

    const timer = setInterval(function () {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = isDecimal
        ? current.toFixed(1)
        : Math.round(current).toString();
    }, stepTime);
  }

  const statNumbers = document.querySelectorAll('.stats__number');
  let statsAnimated = false;

  function checkStatsVisible() {
    if (statsAnimated) return;
    const statsSection = document.querySelector('.stats');
    if (!statsSection) return;
    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      statsAnimated = true;
      statNumbers.forEach(function (el) {
        const target  = parseFloat(el.dataset.target);
        const decimal = el.dataset.decimal === 'true';
        animateCounter(el, target, decimal);
      });
    }
  }

  window.addEventListener('scroll', checkStatsVisible, { passive: true });
  checkStatsVisible();

  /* =====================================================
     8. SCROLL-TRIGGERED FADE-IN ANIMATIONS
  ===================================================== */
  // Add .fade-in to animatable elements
  const animatableSelectors = [
    '.services__card',
    '.process__step',
    '.portfolio__item',
    '.pricing__card',
    '.testimonial',
    '.faq__item',
  ];

  document.querySelectorAll(animatableSelectors.join(',')).forEach(function (el) {
    el.classList.add('fade-in');
  });

  const fadeObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.fade-in').forEach(function (el) {
    fadeObserver.observe(el);
  });

  /* =====================================================
     9. FOOTER – CURRENT YEAR
  ===================================================== */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* =====================================================
     10. SMOOTH SCROLL POLYFILL for older browsers
  ===================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = var_navHeight() + 16;
        const targetY = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });

})();
