/* Gentle scroll-reveal: sections and cards fade/slide in as they enter view.
   Fully motion-safe — if the visitor prefers reduced motion (or has no
   IntersectionObserver), nothing is ever hidden and this does nothing. The
   hidden state is only ever applied once this script has run (html.reveal-ready
   + a data-reveal attribute), so with JS off the page stays fully visible. */
(function () {
  var mq = window.matchMedia;
  if (mq && mq('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  function run() {
    var root = document.getElementById('main-content') || document.body;
    var SEL = [
      '.section-title', '.home-office', '.card',
      '.notebook-card', '.lab-card', '.empty-state-card',
      '.publications-hero-photo', '.cv-document-section',
      '.teaching-period', '.translation-card'
    ].join(', ');
    var els = Array.prototype.slice.call(root.querySelectorAll(SEL));
    if (!els.length) return;

    document.documentElement.classList.add('reveal-ready');

    // Stagger elements that share a parent, so rows of cards cascade.
    var counts = {};
    var uid = 0;
    els.forEach(function (el) {
      el.setAttribute('data-reveal', '');
      var p = el.parentNode;
      if (!p.__revKey) { p.__revKey = ++uid; }
      var i = counts[p.__revKey] || 0;
      counts[p.__revKey] = i + 1;
      var step = Math.min(i, 4);
      if (step) { el.style.transitionDelay = (step * 70) + 'ms'; }
    });

    // Commit the hidden state before anything is revealed.
    void root.offsetHeight;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-revealed');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    els.forEach(function (el) { io.observe(el); });

    // Safety net: never leave content hidden if something goes wrong.
    setTimeout(function () {
      els.forEach(function (el) { el.classList.add('is-revealed'); });
    }, 3000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
