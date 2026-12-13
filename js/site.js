(function () {
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* language ------------------------------------------------------------ */
  function setLang(l) {
    root.dataset.lang = l; root.lang = l;
    localStorage.setItem('lang', l);
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.set === l));
    });
  }
  setLang(localStorage.getItem('lang') === 'en' ? 'en' : 'ro');
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.set); });
  });

  /* reveal --------------------------------------------------------------- */
  var items = document.querySelectorAll('.fade, .open-img');
  if (!('IntersectionObserver' in window) || reduce) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* the light that sweeps across each piece as it passes the viewport ---- */
  var lit = [].slice.call(document.querySelectorAll('.lit'));
  if (lit.length && !reduce) {
    var ticking = false;
    var sweep = function () {
      var h = innerHeight;
      lit.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > h + 200) return;
        var p = (h - r.top) / (h + r.height);
        el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(3));
      });
      ticking = false;
    };
    addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(sweep); }
    }, { passive: true });
    addEventListener('resize', sweep, { passive: true });
    sweep();
  }

  /* the cursor lights the hero like a lamp in a dark room ----------------- */
  var hero = document.querySelector('.hero');
  var lamp = document.querySelector('.lamp');
  if (hero && lamp && matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      lamp.style.setProperty('--x', (e.clientX - r.left) + 'px');
      lamp.style.setProperty('--y', (e.clientY - r.top) + 'px');
    });
  }

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
