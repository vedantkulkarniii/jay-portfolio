/**
 * KUMA PHOTOGRAPHY – script.js
 * Premium Luxury Portfolio – Pure Vanilla JS
 * ============================================================
 */

(function () {
  'use strict';

  /* ============================================================
     PRELOADER
  ============================================================ */
  const preloader    = document.getElementById('preloader');
  const preloaderFill = document.getElementById('preloaderFill');

  // Animate the loading bar
  let progress = 0;
  const loadInterval = setInterval(() => {
    progress += Math.random() * 12;
    if (progress >= 100) { progress = 100; clearInterval(loadInterval); }
    preloaderFill.style.width = progress + '%';
  }, 80);

  // Collect all images on the page
  const allImages = Array.from(document.querySelectorAll('img'));
  let loaded = 0;

  function imageLoaded() {
    loaded++;
    const pct = Math.round((loaded / allImages.length) * 100);
    preloaderFill.style.width = Math.max(progress, pct) + '%';
    if (loaded >= allImages.length) { hidePreloader(); }
  }

  function hidePreloader() {
    clearInterval(loadInterval);
    preloaderFill.style.width = '100%';
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.classList.add('loaded');
    }, 500);
  }

  if (allImages.length === 0) {
    setTimeout(hidePreloader, 1200);
  } else {
    allImages.forEach(img => {
      if (img.complete) { imageLoaded(); }
      else {
        img.addEventListener('load',  imageLoaded);
        img.addEventListener('error', imageLoaded); // count even failed loads
      }
    });
  }

  // Fallback – hide after 4 s regardless
  setTimeout(hidePreloader, 4000);


  /* ============================================================
     CUSTOM CURSOR  (desktop only)
  ============================================================ */
  const cursorDot  = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  if (window.innerWidth > 768) {
    let ringX = 0, ringY = 0;
    let dotX  = 0, dotY  = 0;

    document.addEventListener('mousemove', e => {
      dotX = e.clientX; dotY = e.clientY;
      cursorDot.style.left  = dotX + 'px';
      cursorDot.style.top   = dotY + 'px';
    });

    // Smooth ring follow
    function animateRing() {
      ringX += (dotX - ringX) * 0.12;
      ringY += (dotY - ringY) * 0.12;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top  = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Expand on interactive elements
    const hoverEls = document.querySelectorAll('a, button, .slider-btn, .proj-img, .exp-img, .hero-cta, .cta-btn');
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }

  /* ============================================================
     SCROLL PROGRESS BAR
  ============================================================ */
  const scrollProgress = document.getElementById('scrollProgress');

  function updateScrollProgress() {
    const scrollTop    = window.scrollY || document.documentElement.scrollTop;
    const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
    const pct          = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = pct + '%';
  }

  /* ============================================================
     NAVBAR – scroll behaviour + active link
  ============================================================ */
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function updateNavbar() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  function updateActiveLink() {
    let current = '';
    sections.forEach(section => {
      const top    = section.offsetTop - 100;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.dataset.section === current) { link.classList.add('active'); }
    });
  }

  /* ============================================================
     MOBILE MENU TOGGLE
  ============================================================ */
  const navToggle = document.getElementById('navToggle');
  const navMenu   = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  /* ============================================================
     SMOOTH SCROLL for nav links
  ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  /* ============================================================
     SCROLL REVEAL
  ============================================================ */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ============================================================
     EXPERIENCE SLIDER  (images 3 & 4)
  ============================================================ */
  const expImgs   = document.querySelectorAll('.exp-img');
  const expBtns   = document.querySelectorAll('[data-exp]');

  expBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.exp, 10) - 1;

      // Swap images with fade
      expImgs.forEach(img => img.classList.remove('active'));
      expImgs[idx].classList.add('active');

      // Update button states
      expBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  /* ============================================================
     PROJECTS SLIDER  (images 5–9)
  ============================================================ */
  const projImgs = document.querySelectorAll('.proj-img');
  const projBtns = document.querySelectorAll('[data-proj]');

  function showProject(idx) {
    projImgs.forEach(img => img.classList.remove('active'));
    projBtns.forEach(b  => b.classList.remove('active'));
    projImgs[idx].classList.add('active');
    projBtns[idx].classList.add('active');
    currentLightboxIndex = idx; // keep lightbox in sync
  }

  projBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      showProject(parseInt(btn.dataset.proj, 10) - 1);
    });
  });

  /* ============================================================
     LIGHTBOX
  ============================================================ */
  const lightbox        = document.getElementById('lightbox');
  const lightboxImg     = document.getElementById('lightboxImg');
  const lightboxClose   = document.getElementById('lightboxClose');
  const lightboxPrev    = document.getElementById('lightboxPrev');
  const lightboxNext    = document.getElementById('lightboxNext');
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxCounter = document.getElementById('lightboxCounter');

  // Collect project image sources
  const projSources = Array.from(projImgs).map(img => ({ src: img.src, alt: img.alt }));
  let currentLightboxIndex = 0;

  function openLightbox(index) {
    currentLightboxIndex = index;
    lightboxImg.src = projSources[index].src;
    lightboxImg.alt = projSources[index].alt;
    lightboxCounter.textContent = (index + 1) + ' / ' + projSources.length;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { lightboxImg.src = ''; }, 400);
  }

  function lightboxNavigate(direction) {
    currentLightboxIndex = (currentLightboxIndex + direction + projSources.length) % projSources.length;
    // Fade swap
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
      lightboxImg.src = projSources[currentLightboxIndex].src;
      lightboxImg.alt = projSources[currentLightboxIndex].alt;
      lightboxCounter.textContent = (currentLightboxIndex + 1) + ' / ' + projSources.length;
      lightboxImg.style.opacity = '1';
      // Sync slider
      showProject(currentLightboxIndex);
    }, 250);
  }

  lightboxImg.style.transition = 'opacity 0.25s ease';

  // Open on image click
  projImgs.forEach((img, i) => {
    img.addEventListener('click', () => openLightbox(i));
    img.style.cursor = 'zoom-in';
  });

  // Controls
  lightboxClose.addEventListener('click',   closeLightbox);
  lightboxOverlay.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click',    () => lightboxNavigate(-1));
  lightboxNext.addEventListener('click',    () => lightboxNavigate(1));

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')     { closeLightbox(); }
    if (e.key === 'ArrowLeft')  { lightboxNavigate(-1); }
    if (e.key === 'ArrowRight') { lightboxNavigate(1); }
  });


  /* ============================================================
     COMBINED SCROLL HANDLER
  ============================================================ */
  function onScroll() {
    updateScrollProgress();
    updateNavbar();
    updateActiveLink();
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // Run once on init
  onScroll();

  /* ============================================================
     HERO SECTION – initial reveal on load
  ============================================================ */
  window.addEventListener('load', () => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
      setTimeout(() => { heroContent.classList.add('visible'); }, 800);
    }
  });

})();
/* ============================================================
   END OF SCRIPT
============================================================ */
