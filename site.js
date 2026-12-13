(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // mobile menu
  var tg = document.querySelector('.nav-toggle'), nl = document.querySelector('.nav-links');
  if (tg && nl) {
    tg.addEventListener('click', function () {
      var o = nl.classList.toggle('open'); tg.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
    nl.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { nl.classList.remove('open'); tg.setAttribute('aria-expanded', 'false'); }); });
  }

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // cursor spotlight on cards
  document.querySelectorAll('.app-card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // lightbox for framed screenshots
  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '<img alt="">';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector('img');
  document.querySelectorAll('a.frame').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      lbImg.src = a.getAttribute('href');
      lbImg.alt = a.querySelector('img').alt;
      lb.classList.add('open');
    });
  });
  lb.addEventListener('click', function () { lb.classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('open'); });

  // drifting gold embers in the hero
  var cv = document.getElementById('embers');
  if (cv && !reduce) {
    var ctx = cv.getContext('2d'), W, H, parts = [], running = true;
    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function make(init) {
      return {
        x: Math.random() * W, y: init ? Math.random() * H : H + 10,
        r: Math.random() * 1.8 + 0.6, vy: -(Math.random() * 0.35 + 0.12),
        vx: (Math.random() - 0.5) * 0.18, a: Math.random() * 0.5 + 0.25, p: Math.random() * 6.28
      };
    }
    size();
    var n = W < 600 ? 28 : 55;
    for (var i = 0; i < n; i++) parts.push(make(true));
    window.addEventListener('resize', size);
    document.addEventListener('visibilitychange', function () { running = !document.hidden; if (running) tick(); });
    var tick = function () {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.p += 0.02; p.x += p.vx + Math.sin(p.p) * 0.15; p.y += p.vy;
        if (p.y < -10) parts[i] = make(false);
        var tw = 0.6 + 0.4 * Math.sin(p.p * 2);
        ctx.beginPath();
        ctx.fillStyle = 'rgba(240,208,128,' + (p.a * tw).toFixed(3) + ')';
        ctx.shadowColor = 'rgba(240,208,128,0.8)';
        ctx.shadowBlur = 8;
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    tick();
  }
})();
