/* ============================================================
   deKor — Premium Homepage Interactions
   ============================================================ */
(function () {
  'use strict';

  /* ---------- IMAGE DATA ---------- */
  var IMG = {
    sofa: 'https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=800',
    sofa2: 'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=800',
    armchair: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=800',
    coffee: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800',
    lamp: 'https://images.pexels.com/photos/29236098/pexels-photo-29236098.jpeg?auto=compress&cs=tinysrgb&w=800',
    rug: 'https://images.pexels.com/photos/3270225/pexels-photo-3270225.jpeg?auto=compress&cs=tinysrgb&w=800',
    shelf: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800',
    chair: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    bed: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800',
    room1: 'https://images.pexels.com/photos/1918292/pexels-photo-1918292.jpeg?auto=compress&cs=tinysrgb&w=800',
    room2: 'https://images.pexels.com/photos/2631746/pexels-photo-2631746.jpeg?auto=compress&cs=tinysrgb&w=800',
    room3: 'https://images.pexels.com/photos/3144580/pexels-photo-3144580.jpeg?auto=compress&cs=tinysrgb&w=800',
    stool: 'https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg?auto=compress&cs=tinysrgb&w=800',
    living: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800',
    mood1: 'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=600',
    mood2: 'https://images.pexels.com/photos/2440471/pexels-photo-2440471.jpeg?auto=compress&cs=tinysrgb&w=600',
    mood3: 'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=600',
    mood4: 'https://images.pexels.com/photos/7166931/pexels-photo-7166931.jpeg?auto=compress&cs=tinysrgb&w=600',
    mood5: 'https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&cs=tinysrgb&w=600',
    social1: 'https://images.pexels.com/photos/6958126/pexels-photo-6958126.jpeg?auto=compress&cs=tinysrgb&w=400',
    social2: 'https://images.pexels.com/photos/5490367/pexels-photo-5490367.jpeg?auto=compress&cs=tinysrgb&w=400',
    social3: 'https://images.pexels.com/photos/4947736/pexels-photo-4947736.jpeg?auto=compress&cs=tinysrgb&w=400',
    social4: 'https://images.pexels.com/photos/10408437/pexels-photo-10408437.jpeg?auto=compress&cs=tinysrgb&w=400',
    social5: 'https://images.pexels.com/photos/6758245/pexels-photo-6758245.jpeg?auto=compress&cs=tinysrgb&w=400',
    social6: 'https://images.pexels.com/photos/6970059/pexels-photo-6970059.jpeg?auto=compress&cs=tinysrgb&w=400',
    custom1: 'https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=500',
    custom2: 'https://images.pexels.com/photos/3270225/pexels-photo-3270225.jpeg?auto=compress&cs=tinysrgb&w=500',
    custom3: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=500'
  };

  /* ---------- PRODUCT DATA ---------- */
  var newArrivals = [
    { name: 'Linen Slipcover Sofa', price: 1890, img: IMG.sofa, badge: 'New', rating: 12 },
    { name: 'Travertine Coffee Table', price: 740, img: IMG.coffee, badge: 'New', rating: 10 },
    { name: 'Bouclé Lounge Chair', price: 1240, img: IMG.armchair, badge: 'New', rating: 8 },
    { name: 'Sculptural Floor Lamp', price: 320, img: IMG.lamp, badge: 'New', rating: 5 },
    { name: 'Hand-Knotted Wool Rug', price: 560, img: IMG.rug, badge: 'New', rating: 7 },
    { name: 'Marble Accent Table', price: 399, img: IMG.coffee, badge: 'New', rating: 9 },
    { name: 'Walnut Stool', price: 180, img: IMG.stool, badge: 'New', rating: 6 }
  ];

  var mostLoved = [
    { name: 'Walnut Bookshelf', price: 890, img: IMG.shelf, rating: 15 },
    { name: 'Modular Sectional Sofa', price: 2450, img: IMG.sofa2, rating: 9 },
    { name: 'Oak Dining Table', price: 1180, img: IMG.coffee, rating: 11 },
    { name: 'Rattan Accent Chair', price: 460, img: IMG.chair, rating: 6 },
    { name: 'Platform Bed', price: 1390, img: IMG.bed, rating: 14 }
  ];

  var categories = [
    { name: 'Living Room', img: IMG.room1 },
    { name: 'Dining', img: IMG.coffee },
    { name: 'Bedroom', img: IMG.bed },
    { name: 'Lighting', img: IMG.lamp },
    { name: 'Art & Ceramics', img: IMG.rug },
    { name: 'Accessories', img: IMG.shelf }
  ];

  var moods = [
    { name: 'Warm & Organic', img: IMG.mood1 },
    { name: 'Modern & Sculptural', img: IMG.mood2 },
    { name: 'Vintage & Collected', img: IMG.mood3 },
    { name: 'Coastal & Relaxed', img: IMG.mood4 },
    { name: 'Bold & Eclectic', img: IMG.mood5 }
  ];

  var socialImages = [IMG.social1, IMG.social2, IMG.social3, IMG.social4, IMG.social5, IMG.social6];

  var customSteps = [
    { num: '01', title: 'Choose Your Piece', desc: 'Select from our curated collection of frames and silhouettes.', img: IMG.custom1 },
    { num: '02', title: 'Customize It', desc: 'Pick from 200+ fabrics, leathers, and finishes.', img: IMG.custom2 },
    { num: '03', title: 'Make It Yours', desc: 'We craft and deliver with white-glove service.', img: IMG.custom3 }
  ];

  /* ---------- HELPERS ---------- */
  function stars() {
    var s = '';
    for (var i = 0; i < 5; i++) {
      s += '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
    return s;
  }

  function money(n) { return '$' + n.toLocaleString('en-US'); }

  function arrowSvg() {
    return '<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
  }

  function productCard(p, idx) {
    return '' +
      '<div class="product-card reveal reveal-delay-' + ((idx % 5) + 1) + '">' +
        '<div class="product-card__media">' +
          '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy">' +
          (p.badge ? '<span class="product-card__badge">' + p.badge + '</span>' : '') +
          '<button class="product-card__wishlist" aria-label="Save"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></button>' +
        '</div>' +
        '<div class="product-card__body">' +
          '<div class="product-card__title">' + p.name + '</div>' +
          '<div class="product-card__price">' + money(p.price) + '</div>' +
          '<div class="product-card__stars">' + stars() + '<span>(' + p.rating + ')</span></div>' +
          '<button class="btn add-cart" data-add="' + p.name + '" data-price="' + p.price + '">Add to Cart</button>' +
        '</div>' +
      '</div>';
  }

  /* ============================================================
     SECTION RENDERING
     ============================================================ */

  /* --- Section 1: Shop Your Style --- */
  var styleGrid = document.getElementById('styleGrid');
  if (styleGrid) {
    styleGrid.innerHTML = categories.map(function (c, i) {
      return '<a class="style-card reveal reveal-delay-' + ((i % 6) + 1) + '" href="#edit">' +
        '<img src="' + c.img + '" alt="' + c.name + '" loading="lazy">' +
        '<span class="style-card__veil"></span>' +
        '<span class="style-card__name">' + c.name + '</span>' +
        '<span class="style-card__cta">Explore ' + arrowSvg() + '</span>' +
      '</a>';
    }).join('');
  }

  /* --- Section 3: New Arrivals Carousel --- */
  var arrivalsRail = document.getElementById('arrivalsRail');
  if (arrivalsRail) {
    arrivalsRail.innerHTML = newArrivals.map(function (p, i) { return productCard(p, i); }).join('');

    function getArrivalsStep() {
      var card = arrivalsRail.querySelector('.product-card');
      if (!card) return 320;
      return card.offsetWidth + 22;
    }

    document.getElementById('arrivalsPrev') && document.getElementById('arrivalsPrev').addEventListener('click', function () {
      arrivalsRail.scrollBy({ left: -getArrivalsStep(), behavior: 'smooth' });
    });
    document.getElementById('arrivalsNext') && document.getElementById('arrivalsNext').addEventListener('click', function () {
      arrivalsRail.scrollBy({ left: getArrivalsStep(), behavior: 'smooth' });
    });

    /* Touch swipe */
    var aDown = false, aStartX = 0, aStartLeft = 0;
    arrivalsRail.addEventListener('touchstart', function (e) {
      aDown = true; aStartX = e.touches[0].clientX; aStartLeft = arrivalsRail.scrollLeft;
    }, { passive: true });
    arrivalsRail.addEventListener('touchmove', function (e) {
      if (!aDown) return;
      arrivalsRail.scrollLeft = aStartLeft - (e.touches[0].clientX - aStartX);
    }, { passive: true });
    arrivalsRail.addEventListener('touchend', function () {
      aDown = false;
      var card = arrivalsRail.querySelector('.product-card');
      if (!card) return;
      var step = card.offsetWidth + 22;
      var snapped = Math.round(arrivalsRail.scrollLeft / step) * step;
      arrivalsRail.scrollTo({ left: snapped, behavior: 'smooth' });
    });

    /* Desktop drag */
    var dDown = false, dStartX = 0, dStartLeft = 0;
    arrivalsRail.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch') return;
      dDown = true; dStartX = e.clientX; dStartLeft = arrivalsRail.scrollLeft;
      arrivalsRail.style.cursor = 'grabbing';
      arrivalsRail.setPointerCapture(e.pointerId);
    });
    arrivalsRail.addEventListener('pointerup', function (e) {
      if (e.pointerType === 'touch') return;
      dDown = false; arrivalsRail.style.cursor = '';
      var card = arrivalsRail.querySelector('.product-card');
      if (!card) return;
      var step = card.offsetWidth + 22;
      var snapped = Math.round(arrivalsRail.scrollLeft / step) * step;
      arrivalsRail.scrollTo({ left: snapped, behavior: 'smooth' });
    });
    arrivalsRail.addEventListener('pointermove', function (e) {
      if (!dDown) return;
      arrivalsRail.scrollLeft = dStartLeft - (e.clientX - dStartX);
    });
  }

  /* --- Section 4: Shop By Mood --- */
  var moodGrid = document.getElementById('moodGrid');
  if (moodGrid) {
    moodGrid.innerHTML = moods.map(function (m, i) {
      return '<a class="mood-card reveal reveal-delay-' + ((i % 5) + 1) + '" href="#edit">' +
        '<img src="' + m.img + '" alt="' + m.name + '" loading="lazy">' +
        '<span class="mood-card__overlay">' +
          '<span class="mood-card__title">' + m.name + '</span>' +
          '<span class="mood-card__link">Explore ' + arrowSvg() + '</span>' +
        '</span>' +
      '</a>';
    }).join('');
  }

  /* --- Section 5: Custom Steps --- */
  var customStepsEl = document.getElementById('customSteps');
  if (customStepsEl) {
    customStepsEl.innerHTML = customSteps.map(function (s, i) {
      return '<div class="custom-step reveal reveal-delay-' + (i + 1) + '">' +
        '<img src="' + s.img + '" alt="' + s.title + '" loading="lazy">' +
        '<div class="custom-step__info">' +
          '<span class="custom-step__num">' + s.num + '</span>' +
          '<h4>' + s.title + '</h4>' +
          '<p>' + s.desc + '</p>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  /* --- Section 7: Social Grid --- */
  var socialGrid = document.getElementById('socialGrid');
  if (socialGrid) {
    socialGrid.innerHTML = socialImages.map(function (img, i) {
      return '<a class="social-item reveal reveal-delay-' + ((i % 6) + 1) + '" href="#" aria-label="View on Instagram">' +
        '<img src="' + img + '" alt="Customer styled photo" loading="lazy">' +
        '<span class="social-item__icon"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></span>' +
      '</a>';
    }).join('');
  }

  /* ============================================================
     PRESERVED FUNCTIONALITY
     ============================================================ */

  /* ---------- Header scroll ---------- */
  var header = document.getElementById('siteHeader');
  var parallax = document.querySelector('[data-parallax]');
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 30);
    var prog = document.getElementById('scrollProgress');
    var h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
    if (parallax) parallax.style.transform = 'translateY(' + (window.scrollY * 0.25) + 'px)';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mega menu: per-item image preview ---------- */
  if (window.matchMedia('(min-width:769px)').matches) {
    document.querySelectorAll('.mega-panel').forEach(function (panel) {
      var cardImg = panel.querySelector('.mega-panel__card > img');
      var cardTitle = panel.querySelector('.mega-panel__card-body strong');
      if (!cardImg) return;
      if (!cardImg.dataset.original) cardImg.dataset.original = cardImg.getAttribute('src');
      if (cardTitle && !cardTitle.dataset.original) cardTitle.dataset.original = cardTitle.textContent;
      panel._pending = '';

      panel.querySelectorAll('.mega-panel__links a[data-img]').forEach(function (link) {
        var target = link.getAttribute('data-img');
        var name = link.getAttribute('data-name') || '';
        link.addEventListener('mouseenter', function () {
          panel._pending = target;
          if (cardImg.getAttribute('src') === target) return;
          cardImg.classList.add('is-swapping');
          setTimeout(function () {
            if (panel._pending === target) {
              cardImg.setAttribute('src', target);
              cardImg.classList.remove('is-swapping');
              if (cardTitle && name) cardTitle.textContent = name;
              panel._pending = '';
            }
          }, 160);
        });
      });

      panel.addEventListener('mouseleave', function () {
        var orig = cardImg.dataset.original;
        panel._pending = orig;
        if (cardImg.getAttribute('src') === orig) { panel._pending = ''; return; }
        cardImg.classList.add('is-swapping');
        setTimeout(function () {
          if (panel._pending === orig) {
            cardImg.setAttribute('src', orig);
            cardImg.classList.remove('is-swapping');
            if (cardTitle && cardTitle.dataset.original) cardTitle.textContent = cardTitle.dataset.original;
            panel._pending = '';
          }
        }, 160);
      });
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var mobileMenu = document.getElementById('mobileMenu');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var open = mobileMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Wishlist ---------- */
  document.addEventListener('click', function (e) {
    var w = e.target.closest('.product-card__wishlist');
    if (w) {
      e.preventDefault();
      e.stopPropagation();
      w.classList.toggle('active');
    }
  });

  /* ---------- Cart ---------- */
  var cart = [];
  var drawer = document.getElementById('cartDrawer');
  var overlay = document.getElementById('cartOverlay');
  var countEl = document.getElementById('cartCount');
  var bodyEl = document.getElementById('cartBody');
  var footEl = document.getElementById('cartFoot');

  function openCart() { drawer.classList.add('open'); overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeCart() { drawer.classList.remove('open'); overlay.classList.remove('open'); document.body.style.overflow = ''; }

  document.getElementById('openCart').addEventListener('click', openCart);
  document.getElementById('closeCart').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCart(); });

  function renderCart() {
    countEl.textContent = cart.reduce(function (s, i) { return s + i.qty; }, 0);
    if (!cart.length) {
      bodyEl.innerHTML = '<p class="cart-empty">Your cart is empty.<br>Discover our collection.</p>';
      footEl.style.display = 'none';
      return;
    }
    var total = 0;
    bodyEl.innerHTML = cart.map(function (i) {
      total += i.price * i.qty;
      return '<div class="cart-item"><img src="' + i.img + '" alt=""><div style="flex:1;">' +
        '<div class="ci-title">' + i.name + '</div><div class="ci-meta">Qty ' + i.qty + '</div>' +
        '<div class="ci-price">' + money(i.price * i.qty) + '</div></div></div>';
    }).join('');
    footEl.style.display = 'block';
    document.getElementById('cartSubtotal').textContent = money(total);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add]');
    if (!b) return;
    var name = b.getAttribute('data-add');
    var price = parseInt(b.getAttribute('data-price'), 10);
    var img = b.closest('.product-card').querySelector('img').src;
    var found = cart.find(function (i) { return i.name === name; });
    if (found) found.qty++; else cart.push({ name: name, price: price, img: img, qty: 1 });
    renderCart();
    openCart();
  });

  /* ---------- Newsletter ---------- */
  function handleNews(form, msgEl, text) {
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      msgEl.textContent = text;
      form.reset();
      setTimeout(function () { msgEl.textContent = ''; }, 4000);
    });
  }
  handleNews(document.getElementById('newsletterForm'), document.getElementById('newsletterMsg'), 'Thank you for subscribing!');
  handleNews(document.getElementById('footerNews'), document.getElementById('newsletterMsg'), 'Thank you for subscribing!');

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          setTimeout(function () { entry.target.classList.add('visible'); }, i * 60);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- Count-up stats ---------- */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    function runCount(el) {
      var target = parseInt(el.getAttribute('data-count'), 10);
      var dur = 1400, start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window) {
      var coinc = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { runCount(entry.target); coinc.unobserve(entry.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { coinc.observe(el); });
    } else {
      counters.forEach(runCount);
    }
  }

  /* ---------- Year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
