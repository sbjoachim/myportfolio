/* =======================================================================
   Portfolio interactions
   Nothing here is required to read the page: if this file fails to load,
   every section is still visible and every link still works.
   ======================================================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------- current year */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

  /* ------------------------------------------------------ mobile nav */
  var toggle = document.querySelector('.nav-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  function setNav(open) {
    if (!toggle || !mobileNav) { return; }
    mobileNav.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    var icon = toggle.querySelector('i');
    if (icon) { icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'; }
  }

  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      setNav(mobileNav.hidden);
    });
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setNav(false); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mobileNav.hidden) { setNav(false); toggle.focus(); }
    });
  }

  /* --------------------------------------------- highlight active nav */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a'));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        navLinks.forEach(function (link) {
          var active = link.getAttribute('href') === '#' + entry.target.id;
          if (active) { link.setAttribute('aria-current', 'true'); }
          else { link.removeAttribute('aria-current'); }
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (section) { spy.observe(section); });
  }

  /* ------------------------------------------------- reveal on scroll */
  /* Items start visible. Only the ones below the fold are hidden first,
     so the page never loads as a blank shell. */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    var belowFold = items.filter(function (el) {
      return el.getBoundingClientRect().top > window.innerHeight * 0.92;
    });

    if (belowFold.length) {
      document.documentElement.classList.add('js-anim');
      items.forEach(function (el) {
        if (belowFold.indexOf(el) === -1) { el.classList.add('is-in'); }
      });

      var revealer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) { return; }
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -10% 0px' });

      belowFold.forEach(function (el) { revealer.observe(el); });
    }
  }

  /* --------------------------------------------- CV link, if no file */
  /* Until a CV is dropped at assets/cv.pdf, the button points at the
     contact section instead of a dead link. */
  var cvLink = document.querySelector('a[href="assets/cv.pdf"]');
  if (cvLink && location.protocol.indexOf('http') === 0) {
    fetch(cvLink.getAttribute('href'), { method: 'HEAD' })
      .then(function (res) {
        if (res.ok) { return; }
        cvLink.setAttribute('href', '#contact');
        cvLink.removeAttribute('target');
        cvLink.innerHTML = '<i class="fa-solid fa-envelope" aria-hidden="true"></i> Ask me for my CV';
      })
      .catch(function () { /* offline or blocked: leave the link alone */ });
  }
})();
