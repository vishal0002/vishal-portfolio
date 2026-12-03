/* EVO shared site script: reading progress, scroll reveal, back-to-top.
   Progressive enhancement: pages work the same without it. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reading progress bar
  var bar = document.createElement('div');
  bar.className = 'evo-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  // Back to top button
  var top = document.createElement('button');
  top.className = 'evo-top';
  top.type = 'button';
  top.setAttribute('aria-label', 'Back to top');
  top.textContent = '↑';
  top.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
  document.body.appendChild(top);

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var y = h.scrollTop || document.body.scrollTop;
      bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
      top.classList.toggle('show', y > 900);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll reveal: only for blocks that start below the fold, so nothing flashes.
  if (reduce || !('IntersectionObserver' in window)) return;
  var sel = '.section-header, .card, .callout, .tl-item, .result-item, .gallery-item, .fault-table, .layer-table, .code-block, .diagram-wrap, .state-diagram, .feature-list';
  var vh = window.innerHeight;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var t = e.target;
      t.classList.add('evo-in');
      io.unobserve(t);
      setTimeout(function () { t.style.transitionDelay = ''; }, 1000);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  var n = 0;
  document.querySelectorAll(sel).forEach(function (el) {
    if (el.classList.contains('reveal') || el.closest('.reveal')) return;
    if (el.parentElement && el.parentElement.closest('.evo-rv')) return;
    if (el.getBoundingClientRect().top < vh) return;
    el.classList.add('evo-rv');
    el.style.transitionDelay = (n++ % 4) * 70 + 'ms';
    io.observe(el);
  });
})();
