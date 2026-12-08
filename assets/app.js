/* Brian Galvez — Portfolio
   - ES/EN: Spanish lives in the HTML (crawlable); English in data-en* attributes.
   - Theme + language persist in localStorage (wrapped: it can throw in private mode). */
(function () {
  'use strict';

  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };

  /* ---------- language ---------- */
  var textNodes = document.querySelectorAll('[data-en]');
  var attrNodes = document.querySelectorAll('[data-en-aria], [data-en-href], [data-en-alt]');

  // remember the Spanish originals once
  textNodes.forEach(function (el) {
    if (el.tagName === 'META') { el.dataset.es = el.getAttribute('content'); }
    else { el.dataset.es = el.innerHTML; }
  });
  attrNodes.forEach(function (el) {
    if (el.hasAttribute('data-en-aria')) el.dataset.esAria = el.getAttribute('aria-label') || '';
    if (el.hasAttribute('data-en-href')) el.dataset.esHref = el.getAttribute('href');
    if (el.hasAttribute('data-en-alt')) el.dataset.esAlt = el.getAttribute('alt') || '';
  });

  var titles = {
    es: 'Brian Galvez — Zoho CRM & Deluge Developer | Full Stack',
    en: 'Brian Galvez — Zoho CRM & Deluge Developer | Full Stack'
  };

  function setLang(lang) {
    var en = lang === 'en';
    root.lang = en ? 'en' : 'es';
    document.title = titles[en ? 'en' : 'es'];

    textNodes.forEach(function (el) {
      var value = en ? el.getAttribute('data-en') : el.dataset.es;
      if (el.tagName === 'META') el.setAttribute('content', value);
      else el.innerHTML = value;
    });
    attrNodes.forEach(function (el) {
      if (el.hasAttribute('data-en-aria')) el.setAttribute('aria-label', en ? el.getAttribute('data-en-aria') : el.dataset.esAria);
      if (el.hasAttribute('data-en-href')) el.setAttribute('href', en ? el.getAttribute('data-en-href') : el.dataset.esHref);
      if (el.hasAttribute('data-en-alt')) el.setAttribute('alt', en ? el.getAttribute('data-en-alt') : el.dataset.esAlt);
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    store.set('lang', lang);
  }

  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });

  var saved = store.get('lang');
  var initial = saved || ((navigator.language || 'es').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  if (initial === 'en') setLang('en');

  /* ---------- theme ---------- */
  var themeBtn = document.getElementById('theme-btn');
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    store.set('theme', next);
  });

  /* ---------- mobile menu ---------- */
  var menuBtn = document.getElementById('menu-btn');
  var links = document.getElementById('nav-links');
  var rail = document.getElementById('rail');
  var scrim = document.getElementById('scrim');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
  scrim.addEventListener('click', function () { setMenu(false); });
  rail.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- active section highlight ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = {};
  links.querySelectorAll('a').forEach(function (a) { navLinks[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          Object.keys(navLinks).forEach(function (k) { navLinks[k].classList.remove('active'); });
          if (navLinks[en.target.id]) navLinks[en.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { spy.observe(s); });

    /* ---------- reveal on scroll ---------- */
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }
})();
