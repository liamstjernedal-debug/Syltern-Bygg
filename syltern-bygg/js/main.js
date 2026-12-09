/* Eneste skript: tegner målelinjene inn når de kommer i bildet.
   Uten JS (eller med redusert bevegelse) står alt ferdig tegnet. */
(function () {
  var root = document.documentElement;
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.classList.add('js');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('er-tegnet'); io.unobserve(e.target); }
    });
  }, { threshold: 0.35 });
  document.querySelectorAll('[data-tegn]').forEach(function (el) { io.observe(el); });
})();
