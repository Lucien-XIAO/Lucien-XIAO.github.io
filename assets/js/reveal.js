/* Gentle scroll-reveal: cards and section headings fade/slide in as they enter
   view. Fully motion-safe — if the visitor prefers reduced motion (or has no
   IntersectionObserver), nothing is ever hidden and this does nothing. The
   hidden state is only ever applied once this script has run (html.reveal-ready
   + a data-reveal attribute), so with JS off the page stays fully visible.
   The styles live at the end of soft.css ("html.reveal-ready #site
   [data-reveal]"): hiding is instant, only the reveal is animated. */
(function () {
  var mq = window.matchMedia;
  if (mq && mq('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  function run() {
    var root = document.getElementById('main-content') || document.body;
    var SEL = [
      '.ui-grid > .ui-card', '.ui-grid > .ui-section-head'
    ].join(', ');
    var els = Array.prototype.slice.call(root.querySelectorAll(SEL));
    if (!els.length) return;

    document.documentElement.classList.add('reveal-ready');

    // Stagger the cards of one row from left to right, so rows cascade.
    var rows = {};
    els.forEach(function (el) {
      el.setAttribute('data-reveal', '');
      var box = el.getBoundingClientRect();
      var key = Math.round((box.top + window.pageYOffset) / 8);
      (rows[key] = rows[key] || []).push({ el: el, left: box.left });
    });
    Object.keys(rows).forEach(function (key) {
      rows[key].sort(function (a, b) { return a.left - b.left; });
      rows[key].forEach(function (item, index) {
        // A custom property, not transition-delay: the stylesheet's transition
        // is declared !important, which an inline delay could not override.
        if (index) { item.el.style.setProperty('--reveal-delay', (Math.min(index, 4) * 70) + 'ms'); }
      });
    });

    // Commit the hidden state before anything is revealed.
    void root.offsetHeight;

    // Once an element has faded in, hand it back to the stylesheet: its own
    // hover transitions should not inherit the reveal's timing or delay.
    function release(el) {
      el.removeAttribute('data-reveal');
      el.classList.remove('is-revealed');
      el.style.removeProperty('--reveal-delay');
    }

    function reveal(el) {
      if (el.__revealed) return;
      el.__revealed = true;
      el.classList.add('is-revealed');
      setTimeout(function () { release(el); }, 1100);
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          reveal(e.target);
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    els.forEach(function (el) { io.observe(el); });

    // Safety net: whatever is on screen (or above it) is never left hidden,
    // even if the observer is slow to report.
    function sweep() {
      var limit = window.innerHeight || document.documentElement.clientHeight || 0;
      els.forEach(function (el) {
        if (!el.__revealed && el.getBoundingClientRect().top < limit) reveal(el);
      });
    }
    setTimeout(sweep, 2500);
    window.addEventListener('scroll', function () {
      window.clearTimeout(sweep.__t);
      sweep.__t = window.setTimeout(sweep, 400);
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
