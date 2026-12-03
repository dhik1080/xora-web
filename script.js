(function () {
  'use strict';

  var WA_NUMBER = '6285831154909'; // 0858-3115-4909
  var $ = function (id) { return document.getElementById(id); };
  var waLink = function (text) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text); };

  /* ---------- Data ---------- */
  var SERVICES = [
    ['🚀', 'Landing Page', 'Satu halaman yang fokus mengubah pengunjung menjadi pelanggan.'],
    ['🏢', 'Company Profile', 'Website resmi bisnis Anda yang kredibel dan profesional.'],
    ['🛒', 'Toko Online', 'Katalog produk, keranjang, dan checkout via WhatsApp.'],
    ['🎨', 'Redesign Website', 'Percantik website lama agar modern, cepat, dan responsif.'],
    ['⚡', 'Optimasi Kecepatan', 'Website ringan, cepat dibuka, dan ramah SEO dasar.'],
    ['🛠️', 'Website Custom', 'Fitur khusus sesuai kebutuhan: dashboard, booking, dan lainnya.']
  ];

  var WORKS = [
    ['Landing Page', 'Kopi Nusantara', 'Landing page kafe dengan menu dan pesan WhatsApp.', 'linear-gradient(135deg,#7c3aed,#d946ef)'],
    ['Company Profile', 'BuildPro Studio', 'Profil perusahaan konstruksi dengan galeri proyek.', 'linear-gradient(135deg,#4338ca,#a855f7)'],
    ['Toko Online', 'Fashionista Store', 'Katalog fashion dengan keranjang dan checkout.', 'linear-gradient(135deg,#be185d,#8b5cf6)'],
    ['Landing Page', 'FitLife Gym', 'Halaman promo membership gym yang energik.', 'linear-gradient(135deg,#6d28d9,#ec4899)'],
    ['Company Profile', 'EduSmart Course', 'Website bimbel dengan jadwal dan pendaftaran.', 'linear-gradient(135deg,#1d4ed8,#a855f7)'],
    ['Toko Online', 'Snack Corner', 'Toko jajanan online dengan pesan via WhatsApp.', 'linear-gradient(135deg,#9333ea,#f472b6)']
  ];

  var PLANS = [
    { name: 'Basic', price: 'Rp100.000', note: 'Landing page simpel', feats: ['1 halaman', 'Desain responsif', 'Tombol WhatsApp', 'Revisi 1x'], hot: false },
    { name: 'Standard', price: 'Rp250.000', note: 'Paling diminati', feats: ['Hingga 3 halaman', 'Animasi & efek hover', 'Tombol WhatsApp & Instagram', 'Optimasi kecepatan', 'Revisi 2x'], hot: true },
    { name: 'Premium', price: 'Rp500.000', note: 'Bisnis & toko online', feats: ['Hingga 6 halaman', 'Katalog / keranjang', 'Dark mode', 'SEO dasar', 'Revisi 3x'], hot: false },
    { name: 'Custom', price: 'Nego', note: 'Fitur khusus', feats: ['Sesuai kebutuhan', 'Fitur dinamis', 'Konsultasi gratis', 'Support prioritas'], hot: false }
  ];

  var TESTI = [
    ['Rizky A.', 'Pemilik Kafe', 'Website-nya keren dan cepat jadi. Pelanggan jadi mudah pesan lewat WhatsApp.'],
    ['Nabila S.', 'Owner Online Shop', 'Desain modern, responsif di HP, dan harganya bersahabat. Sangat puas!'],
    ['Fajar M.', 'Mahasiswa', 'Dibuatkan portofolio profesional dengan budget pelajar. Komunikatif dan sabar.']
  ];

  /* ---------- Render ---------- */
  $('services').innerHTML = SERVICES.map(function (s) {
    return '<article class="card reveal"><div class="ico">' + s[0] + '</div><h3>' + s[1] + '</h3><p>' + s[2] + '</p></article>';
  }).join('');

  $('pricing').innerHTML = PLANS.map(function (p) {
    return '<article class="card plan reveal' + (p.hot ? ' hot' : '') + '">' +
      (p.hot ? '<span class="badge">POPULER</span>' : '') +
      '<h3>' + p.name + '</h3><p>' + p.note + '</p>' +
      '<div class="amount">' + p.price + (p.price !== 'Nego' ? ' <small>/ mulai</small>' : '') + '</div>' +
      '<ul>' + p.feats.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' +
      '<a href="#" class="btn ' + (p.hot ? 'btn-main' : 'btn-ghost') + '" data-wa="Halo XORA WEB, saya ingin memesan paket ' + p.name + (p.price !== 'Nego' ? ' (' + p.price + ')' : '') + '.">Pesan Paket</a></article>';
  }).join('');

  $('testi').innerHTML = TESTI.map(function (t) {
    return '<article class="card reveal"><div class="stars">★★★★★</div><p>“' + t[2] + '”</p>' +
      '<div class="who"><i>' + t[0].charAt(0) + '</i><div><b>' + t[0] + '</b><small>' + t[1] + '</small></div></div></article>';
  }).join('');

  var filters = ['Semua', 'Landing Page', 'Company Profile', 'Toko Online'];
  var current = 'Semua';
  function renderFilters() {
    $('filters').innerHTML = filters.map(function (f) {
      return '<button data-f="' + f + '" class="' + (f === current ? 'on' : '') + '">' + f + '</button>';
    }).join('');
  }
  function renderWorks() {
    $('works').innerHTML = WORKS.filter(function (w) { return current === 'Semua' || w[0] === current; })
      .map(function (w, i) {
        return '<article class="card work" style="animation-delay:' + i * 70 + 'ms">' +
          '<div class="shot" style="--g:' + w[3] + '"><div class="bar"><i></i><i></i><i></i></div>' +
          '<div class="l" style="width:70%"></div><div class="l" style="width:45%"></div><div class="b"></div>' +
          '<div class="bx"><i></i><i></i><i></i></div></div>' +
          '<div class="winfo"><small>' + w[0] + '</small><h3>' + w[1] + '</h3><p>' + w[2] + '</p>' +
          '<a href="#" class="btn btn-ghost" data-wa="Halo XORA WEB, saya tertarik dengan desain seperti ' + w[1] + '. Bisa dibuatkan?">Pesan Desain Serupa</a></div></article>';
      }).join('');
  }
  $('filters').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    current = b.dataset.f;
    renderFilters();
    renderWorks();
  });
  renderFilters();
  renderWorks();

  /* ---------- WhatsApp buttons (event delegation) ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-wa]');
    if (!a) return;
    e.preventDefault();
    window.open(waLink(a.getAttribute('data-wa')), '_blank', 'noopener');
  });

  /* ---------- Contact form ---------- */
  $('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('fName').value.trim();
    if (!name) {
      $('fErr').textContent = 'Mohon isi nama Anda.';
      $('fName').focus();
      return;
    }
    $('fErr').textContent = '';
    var msg = 'Halo XORA WEB, saya ' + name + '.\nKebutuhan: ' + $('fType').value;
    if ($('fMsg').value.trim()) msg += '\nDetail: ' + $('fMsg').value.trim();
    window.open(waLink(msg), '_blank', 'noopener');
  });

  /* ---------- Navbar ---------- */
  var burger = $('burger'), menu = $('menu');
  function closeMenu() { menu.classList.remove('open'); burger.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var o = menu.classList.toggle('open');
    burger.classList.toggle('open', o);
    burger.setAttribute('aria-expanded', String(o));
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Scroll effects ---------- */
  var header = $('header'), bar = $('progress');
  function onScroll() {
    var h = document.documentElement;
    header.classList.toggle('scrolled', window.scrollY > 20);
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  $('toTop').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  var links = document.querySelectorAll('.menu a[href^="#"]');
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });

  var rv = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el, i) {
    el.style.transitionDelay = (i % 4) * 90 + 'ms';
    rv.observe(el);
  });

  /* ---------- Counter ---------- */
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target, end = +el.dataset.count, start = null;
      (function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1400, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      })(performance.now());
      cio.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(function (el) { cio.observe(el); });

  /* ---------- Typing effect ---------- */
  var words = ['Profesional', 'Modern', 'Responsif', 'Terjangkau'], wi = 0, ci = 0, del = false, typed = $('typed');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function type() {
    var w = words[wi];
    ci += del ? -1 : 1;
    typed.textContent = w.slice(0, ci);
    var delay = del ? 55 : 110;
    if (!del && ci === w.length) { del = true; delay = 1500; }
    else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; delay = 350; }
    setTimeout(type, delay);
  }
  if (!reduce) { typed.textContent = ''; type(); }

  /* ---------- Cursor glow (desktop only) ---------- */
  var glow = $('glow');
  if (window.matchMedia && matchMedia('(hover: hover)').matches) {
    window.addEventListener('mousemove', function (e) {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    }, { passive: true });
  }
})();
