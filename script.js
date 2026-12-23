/* ==========================================================================
   Menna Allah Muhammad Abd Alhamed — portfolio behaviour
   Vanilla JavaScript, no dependencies. Everything here is an enhancement:
   with JavaScript off, the page still renders, navigates and reads correctly.
   ========================================================================== */

(function () {
  'use strict';

  var root = document.documentElement;
  root.dataset.booted = '1';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----------------------------------------------------------------------
     1. Theme toggle
     The saved or system theme is applied by the inline script in <head>.
     This block keeps the button label in sync and handles clicks.
     ---------------------------------------------------------------------- */
  var themeToggle = document.getElementById('theme-toggle');
  var themeText = themeToggle ? themeToggle.querySelector('.theme-toggle-text') : null;
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function paintThemeButtons() {
    var isDark = root.dataset.theme === 'dark';
    if (!themeToggle) return;
    themeToggle.setAttribute('aria-pressed', String(isDark));
    if (themeText) themeText.textContent = isDark ? 'Light' : 'Dark';
    themeToggle.setAttribute(
      'aria-label',
      isDark ? 'Switch to light theme' : 'Switch to dark theme'
    );
    if (themeMeta) themeMeta.setAttribute('content', isDark ? '#101312' : '#f7f4ef');
  }

  if (themeToggle) {
    paintThemeButtons();
    themeToggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked: theme still applies */ }
      paintThemeButtons();
    });
  }

  /* ----------------------------------------------------------------------
     2. Mobile navigation
     ---------------------------------------------------------------------- */
  var navToggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('primary-nav');

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  function openNav() {
    if (!nav || !navToggle) return;
    nav.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      if (nav.classList.contains('is-open')) {
        closeNav();
      } else {
        openNav();
      }
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      closeNav();
    });

    // Reset when the layout switches to the desktop nav, so the panel never
    // stays "open" behind a visible menu.
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 896) closeNav();
    });
  }

  /* ----------------------------------------------------------------------
     3. Reveal on scroll
     ---------------------------------------------------------------------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealItems.forEach(function (item) { revealObserver.observe(item); });
  }

  /* ----------------------------------------------------------------------
     4. Active section in the nav
     Scroll position decides the current section: the last section whose top
     has passed under the header. At the very top of the page nothing is
     marked, because the hero is not one of the nav targets.
     ---------------------------------------------------------------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-list a'));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute('href');
      return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var isActive = id !== null && link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (sections.length) {
    var header = document.querySelector('.site-header');
    var ticking = false;

    var updateActive = function () {
      ticking = false;
      var headerHeight = header ? header.offsetHeight : 0;
      var probe = window.scrollY + headerHeight + 96;
      var current = null;

      sections.forEach(function (section) {
        var top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = section.id;
      });

      var atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;
      if (atBottom) current = sections[sections.length - 1].id;

      setActive(current);
    };

    var requestTick = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateActive);
    };

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick);
    updateActive();
  }

  /* ----------------------------------------------------------------------
     5. Copy email address
     ---------------------------------------------------------------------- */
  var copyButton = document.querySelector('.copy-email');
  var copyStatus = document.getElementById('copy-status');

  function announce(message) {
    if (!copyStatus) return;
    copyStatus.textContent = message;
  }

  function fallbackCopy(text) {
    var field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.top = '-1000px';
    document.body.appendChild(field);
    field.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(field);
    return ok;
  }

  if (copyButton) {
    var label = copyButton.querySelector('.copy-email-label');
    var originalLabel = label ? label.textContent : '';

    copyButton.addEventListener('click', function () {
      var email = copyButton.getAttribute('data-email') || '';

      function done(ok) {
        if (ok) {
          if (label) label.textContent = 'Copied';
          announce('Email address copied: ' + email);
          window.setTimeout(function () {
            if (label) label.textContent = originalLabel;
            announce('');
          }, 2400);
        } else {
          announce('Could not copy automatically. The address is ' + email);
        }
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () { done(true); },
          function () { done(fallbackCopy(email)); }
        );
      } else {
        done(fallbackCopy(email));
      }
    });
  }

  /* ----------------------------------------------------------------------
     6. Footer year
     ---------------------------------------------------------------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
