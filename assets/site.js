// Progressive enhancement only: the site is fully readable without this file.
(function () {
  var root = document.documentElement;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reducedMotion) {
    document.querySelectorAll('[data-typewriter]').forEach(function (el) {
      var words = el.getAttribute('data-typewriter').split('|');
      var wordIndex = 0;
      var position = words[0].length;
      var deleting = true;

      function step() {
        var word = words[wordIndex];
        if (deleting) {
          position -= 1;
          el.textContent = word.slice(0, position);
          if (position === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            window.setTimeout(step, 260);
          } else {
            window.setTimeout(step, 90);
          }
        } else {
          word = words[wordIndex];
          position += 1;
          el.textContent = word.slice(0, position);
          if (position === word.length) {
            deleting = true;
            window.setTimeout(step, 2200);
          } else {
            window.setTimeout(step, 120);
          }
        }
      }

      window.setTimeout(step, 2200);
    });
  }

  if (!('IntersectionObserver' in window) || reducedMotion) return;
  root.classList.add('js');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
})();
