/* Temporary NYE menu prices: +20% rounded up to 5 Kč, hookah 535 -> 595 Kč.
   Active 2026-12-30 16:00 to 2027-01-05 11:00 Europe/Prague (end exclusive).
   Original prices stay in the HTML; this script only swaps the displayed
   price text inside the window and restores it outside. Food is untouched.
   JSON-LD, meta, hero/FAQ "from 160 / hookah 535" mentions keep regular
   prices on purpose (temporary window, crawler-facing text). */
(function () {
  'use strict';
  var START = '2026-12-30T16:00';
  var END = '2027-01-05T11:00';
  var HOME_CATS = ['cat-christmas', 'cat-signature', 'cat-classic', 'cat-wine',
    'cat-shots', 'cat-spirits', 'cat-beer', 'cat-nonalco'];
  var MENU_SECTIONS = ['christmas-menu', 'signature-cocktails',
    'classic-cocktails', 'wine-cocktails-spritz', 'special-shots',
    'spirits', 'beer', 'non-alcoholic'];

  function pragueNow() {
    try {
      var p = {};
      new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Prague', year: 'numeric', month: '2-digit',
        day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      var hour = p.hour === '24' ? '00' : p.hour;
      return p.year + '-' + p.month + '-' + p.day + 'T' + hour + ':' + p.minute;
    } catch (e) { return ''; }
  }
  function isActive() {
    var n = pragueNow();
    return n >= START && n < END;
  }
  function raised(n) { return Math.ceil(n * 1.2 / 5) * 5; }

  function swap(el, hookah) {
    if (!el) return;
    if (el.getAttribute('data-nye-orig') === null) {
      el.setAttribute('data-nye-orig', el.textContent);
    }
    var orig = el.getAttribute('data-nye-orig');
    el.textContent = orig.replace(/\d+/g, function (m) {
      var v = parseInt(m, 10);
      return String(hookah && v === 535 ? 595 : raised(v));
    });
  }
  function restore(el) {
    if (!el) return;
    var orig = el.getAttribute('data-nye-orig');
    if (orig !== null) el.textContent = orig;
  }

  function targets() {
    var drink = [], hookah = [];
    HOME_CATS.forEach(function (id) {
      var cat = document.getElementById(id);
      if (cat) drink.push.apply(drink, cat.querySelectorAll('.mi-price'));
    });
    var flat = document.querySelector('#cat-hookah .cat-flat');
    if (flat) hookah.push(flat);
    function sectionList(id) {
      var h = document.getElementById(id);
      if (!h) return null;
      var n = h.nextElementSibling;
      while (n && n.tagName !== 'H2') {
        if (n.tagName === 'UL' && n.classList.contains('items')) return n;
        n = n.nextElementSibling;
      }
      return null;
    }
    MENU_SECTIONS.forEach(function (id) {
      var ul = sectionList(id);
      if (ul) drink.push.apply(drink, ul.querySelectorAll('li > b > span:last-child'));
    });
    var hh = document.getElementById('hookah');
    var ul2 = sectionList('hookah');
    if (ul2) hookah.push.apply(hookah, ul2.querySelectorAll('li > b > span:last-child'));
    /* Hookah landing pages: blend list with the flat 535 Kč price. */
    if (!hh && !flat) {
      document.querySelectorAll('ul.items li > b > span:last-child').forEach(function (el) {
        if (/^\s*535\s*Kč\s*$/.test(el.textContent)) hookah.push(el);
      });
    }
    return { drink: drink, hookah: hookah };
  }

  function apply() {
    var active = isActive();
    var t = targets();
    t.drink.forEach(function (el) { active ? swap(el, false) : restore(el); });
    t.hookah.forEach(function (el) { active ? swap(el, true) : restore(el); });
    document.querySelectorAll('.cf-dprice').forEach(function (el) {
      active ? swap(el, false) : restore(el);
    });
    return active;
  }

  function schedule() {
    /* Re-check at the next boundary so an open page flips without reload. */
    var now = Date.now();
    [Date.parse('2026-12-30T15:00:00Z'), Date.parse('2027-01-05T10:00:00Z')]
      .forEach(function (t) {
        var d = t - now;
        if (d > 0 && d < 2147483647) setTimeout(function () { apply(); schedule(); }, d + 500);
      });
  }

  function init() {
    apply();
    schedule();
    /* Cocktail finder renders prices after interaction. */
    if (window.MutationObserver) {
      new MutationObserver(function () {
        if (isActive()) {
          document.querySelectorAll('.cf-dprice:not([data-nye-orig])')
            .forEach(function (el) { swap(el, false); });
        }
      }).observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
