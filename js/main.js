/* ========================================
   DMITRY ORLOV WELLNESS — MAIN JS
   Animation system identical to PayPal
   ======================================== */

'use strict';

/* ---- SCROLL ANIMATION (IntersectionObserver) ---- */
function initScrollAnimations() {
  const animatedEls = document.querySelectorAll(
    '.motion-wrapper, .motion-slide-left, .motion-slide-right, .motion-scale, .motion-stagger, .reveal-mask'
  );

  if (!animatedEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  animatedEls.forEach(el => observer.observe(el));
}

/* ---- HERO WORD ANIMATION ---- */
function initHeroAnimation() {
  const words = document.querySelectorAll('.animated-word');
  words.forEach((word, i) => {
    word.style.animationDelay = `${i * 0.12 + 0.3}s`;
  });
}

/* ---- BRAND MOMENT PARALLAX (PayPal sticky pattern) ----
   Top text: slides in from left (-200px → 0) then stays sticky
   Bottom text: slides in from right (+400px → 0) as scroll progresses
   Background: subtle translateY parallax
   ---- */
function initBrandMomentParallax() {
  const moments = document.querySelectorAll('.brand-moment');
  if (!moments.length) return;

  let ticking = false;

  function updateParallax() {
    moments.forEach(section => {
      const rect = section.getBoundingClientRect();
      const viewH = window.innerHeight;
      const sectionH = rect.height;
      // Progress: 0 when section bottom enters viewport, 1 when section top leaves
      const raw = (viewH - rect.top) / (viewH + sectionH);
      const p = Math.max(0, Math.min(1, raw));

      const textTop = section.querySelector('.brand-text-top');
      const textBot = section.querySelector('.brand-text-bottom');
      const bg = section.querySelector('.brand-moment-bg img');

      // PayPal pattern: top text starts at -200px, settles at 0 around p=0.5
      // Bottom text starts at +400px, settles at 0 around p=0.5
      const topX = -200 * (1 - Math.min(1, p * 2));
      const botX = 400 * (1 - Math.min(1, p * 2));

      if (textTop) textTop.style.transform = `translateX(${topX}px) translateZ(0)`;
      if (textBot) textBot.style.transform = `translateX(${botX}px) translateZ(0)`;
      if (bg) bg.style.transform = `translateY(${(p - 0.5) * 25}%) translateZ(0)`;
    });
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });

  updateParallax();
}

/* ---- IMAGE PARALLAX FRAME (PayPal pattern) ----
   Outer hides overflow, inner is 135% tall.
   On scroll, inner translates from -25% to 0% (panning effect through the frame)
   ---- */
function initImageParallax() {
  const frames = document.querySelectorAll('.image-parallax-frame-inner');
  if (!frames.length) return;

  let ticking = false;

  function update() {
    frames.forEach(inner => {
      const outer = inner.parentElement;
      const rect = outer.getBoundingClientRect();
      const viewH = window.innerHeight;
      // Progress 0..1 as the frame travels through viewport
      const p = Math.max(0, Math.min(1, (viewH - rect.top) / (viewH + rect.height)));
      // PayPal pattern: translateY from -25% (at entry) to 0% (at exit)
      const y = -25 + (p * 25);
      inner.style.transform = `translateY(${y}%) scale(1) translateZ(0)`;
    });
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });

  update();
}


/* ---- STICKY HEADER ---- */
function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---- MOBILE NAV ---- */
function initMobileNav() {
  const toggle = document.querySelector('.nav-mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const ctaGroup = document.querySelector('.nav-cta-group');
  if (!toggle || !navLinks) return;

  let open = false;

  function closeNav() {
    open = false;
    navLinks.classList.remove('mobile-open');
    toggle.classList.remove('open');
    if (ctaGroup) ctaGroup.classList.remove('mobile-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', () => {
    open = !open;
    navLinks.classList.toggle('mobile-open', open);
    toggle.classList.toggle('open', open);
    if (ctaGroup) ctaGroup.classList.toggle('mobile-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close when any nav link is clicked (anchors or pages)
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', closeNav);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (open && !e.target.closest('#site-header')) closeNav();
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) closeNav();
  });
}

/* ---- CAROUSEL ---- */
function initCarousels() {
  document.querySelectorAll('[data-carousel]').forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const cards = carousel.querySelectorAll('.product-card');
    const dots = carousel.querySelectorAll('.carousel-dot');
    const prevBtn = carousel.querySelector('.carousel-btn.prev');
    const nextBtn = carousel.querySelector('.carousel-btn.next');

    if (!track || !cards.length) return;

    let current = 0;
    const perView = () => window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;

    function goto(idx) {
      const pv = perView();
      const max = Math.max(0, cards.length - pv);
      current = Math.max(0, Math.min(idx, max));

      const cardW = cards[0].offsetWidth + 24; // 24 = gap
      track.style.transform = `translateX(-${current * cardW}px)`;

      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goto(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goto(current + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => goto(i)));

    // Touch/swipe
    let startX = 0;
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const dx = startX - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 50) goto(current + (dx > 0 ? 1 : -1));
    });

    window.addEventListener('resize', () => goto(current));

    // Init first dot
    if (dots[0]) dots[0].classList.add('active');
  });
}

/* ---- LAYERED CARDS STICKY SCROLL ---- */
function initLayeredCards() {
  const sections = document.querySelectorAll('.layered-card-sticky-wrapper');
  sections.forEach((wrapper, i) => {
    wrapper.style.top = `calc(5.5rem + ${i * 0.75}rem)`;
    wrapper.style.zIndex = 10 + i;
  });
}

/* ---- SMOOTH ANCHOR LINKS ---- */
function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ---- ACTIVE NAV LINK ---- */
function initActiveNavLink() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ---- INIT ALL ---- */
document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileNav();
  initHeroAnimation();
  initScrollAnimations();
  initBrandMomentParallax();
  initImageParallax();
  initCarousels();
  initLayeredCards();
  initSmoothAnchors();
  initActiveNavLink();
});
