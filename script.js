/* ============================================================
   SERENITY CANGGU VILLAS — script.js
   Vanilla JS · Smooth · Luxury Interactions
   ============================================================ */

'use strict';

/* ============================================================
   1. SCROLL PROGRESS BAR
   ============================================================ */
const scrollProgress = document.getElementById('scrollProgress');

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = progress + '%';
}

/* ============================================================
   2. NAVBAR — transparent → solid on scroll
   ============================================================ */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateNavbar() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// Active nav link on scroll (section highlight)
function updateActiveLink() {
  const scrollPos = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

/* ============================================================
   3. HAMBURGER MENU
   ============================================================ */
const hamburger = document.getElementById('navHamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  hamburger.classList.toggle('open');
});

// Close menu on link click
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

/* ============================================================
   4. HERO SLIDER
   ============================================================ */
const heroSlides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideInterval;

function goToSlide(index) {
  heroSlides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (index + heroSlides.length) % heroSlides.length;
  heroSlides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function startSlider() {
  slideInterval = setInterval(nextSlide, 6000);
}

function resetSlider() {
  clearInterval(slideInterval);
  startSlider();
}

// Dot click
dots.forEach(dot => {
  dot.addEventListener('click', () => {
    goToSlide(parseInt(dot.dataset.index));
    resetSlider();
  });
});

startSlider();

/* ============================================================
   5. REVEAL ON SCROLL — Intersection Observer
   ============================================================ */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
);

revealElements.forEach(el => revealObserver.observe(el));

/* ============================================================
   6. PARALLAX EFFECT (hero bg subtle)
   ============================================================ */
function applyParallax() {
  const scrollY = window.scrollY;
  const heroSlideEls = document.querySelectorAll('.hero-slide.active');
  heroSlideEls.forEach(slide => {
    slide.style.transform = `scale(1.04) translateY(${scrollY * 0.25}px)`;
  });
}

/* ============================================================
   7. STICKY BOOK BUTTON
   ============================================================ */
const stickyBook = document.getElementById('stickyBook');

function updateStickyBook() {
  if (window.scrollY > 600) {
    stickyBook.classList.add('visible');
  } else {
    stickyBook.classList.remove('visible');
  }
}

/* ============================================================
   8. GALLERY — Drag to scroll + button nav
   ============================================================ */
const galleryTrack = document.getElementById('galleryTrack');
const galLeft = document.getElementById('galLeft');
const galRight = document.getElementById('galRight');

// Button nav
galLeft.addEventListener('click', () => {
  galleryTrack.scrollBy({ left: -360, behavior: 'smooth' });
});

galRight.addEventListener('click', () => {
  galleryTrack.scrollBy({ left: 360, behavior: 'smooth' });
});

// Drag to scroll
let isDown = false;
let startX;
let scrollLeft;

galleryTrack.addEventListener('mousedown', (e) => {
  isDown = true;
  galleryTrack.style.cursor = 'grabbing';
  startX = e.pageX - galleryTrack.offsetLeft;
  scrollLeft = galleryTrack.scrollLeft;
});

galleryTrack.addEventListener('mouseleave', () => {
  isDown = false;
  galleryTrack.style.cursor = 'grab';
});

galleryTrack.addEventListener('mouseup', () => {
  isDown = false;
  galleryTrack.style.cursor = 'grab';
});

galleryTrack.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - galleryTrack.offsetLeft;
  const walk = (x - startX) * 1.6;
  galleryTrack.scrollLeft = scrollLeft - walk;
});

/* ============================================================
   9. TESTIMONIALS SLIDER
   ============================================================ */
const testiSlides = document.querySelectorAll('.testi-slide');
const testiDots = document.querySelectorAll('.t-dot');
const testiPrev = document.getElementById('testiPrev');
const testiNext = document.getElementById('testiNext');
let currentTesti = 0;
let testiInterval;

function goToTesti(index) {
  testiSlides[currentTesti].classList.remove('active');
  testiDots[currentTesti].classList.remove('active');
  currentTesti = (index + testiSlides.length) % testiSlides.length;
  testiSlides[currentTesti].classList.add('active');
  testiDots[currentTesti].classList.add('active');
}

testiPrev.addEventListener('click', () => {
  goToTesti(currentTesti - 1);
  resetTestiInterval();
});

testiNext.addEventListener('click', () => {
  goToTesti(currentTesti + 1);
  resetTestiInterval();
});

testiDots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    goToTesti(i);
    resetTestiInterval();
  });
});

function startTestiInterval() {
  testiInterval = setInterval(() => goToTesti(currentTesti + 1), 5500);
}

function resetTestiInterval() {
  clearInterval(testiInterval);
  startTestiInterval();
}

startTestiInterval();

// Touch swipe support for testimonials
let testiTouchStartX = 0;

document.getElementById('testiSlider').addEventListener('touchstart', (e) => {
  testiTouchStartX = e.touches[0].clientX;
});

document.getElementById('testiSlider').addEventListener('touchend', (e) => {
  const diff = testiTouchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) {
    goToTesti(diff > 0 ? currentTesti + 1 : currentTesti - 1);
    resetTestiInterval();
  }
});

/* ============================================================
   10. BOOKING FORM SUBMISSION
   ============================================================ */
const bookingForm = document.getElementById('bookingForm');
const toast = document.getElementById('toast');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Simple validation feedback
  const inputs = bookingForm.querySelectorAll('input[required], select[required]');
  let valid = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.style.borderColor = '#e53e3e';
      valid = false;
      setTimeout(() => { input.style.borderColor = ''; }, 2500);
    }
  });

  if (!valid) return;

  // Show success toast
  showToast();

  // Reset form after delay
  setTimeout(() => bookingForm.reset(), 600);
});

function showToast() {
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4500);
}

/* ============================================================
   11. SMOOTH SCROLL for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  });
});

/* ============================================================
   12. UNIFIED SCROLL HANDLER (throttled)
   ============================================================ */
let ticking = false;

function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateScrollProgress();
      updateNavbar();
      updateActiveLink();
      updateStickyBook();
      applyParallax();
      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener('scroll', onScroll, { passive: true });

/* ============================================================
   13. VILLA CARD — subtle tilt effect
   ============================================================ */
document.querySelectorAll('.villa-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -4;
    const rotateY = ((x - cx) / cx) * 4;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    // Restore featured card offset
    if (card.classList.contains('villa-featured')) {
      card.style.transform = 'translateY(-10px)';
      setTimeout(() => { card.style.transform = ''; }, 1);
    }
  });
});

/* ============================================================
   14. EXPERIENCE CARDS — entrance stagger
   ============================================================ */
const expCards = document.querySelectorAll('.exp-card');

const expObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 100);
        expObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

expCards.forEach(card => expObserver.observe(card));

/* ============================================================
   15. INIT — run on load
   ============================================================ */
window.addEventListener('DOMContentLoaded', () => {
  updateNavbar();
  updateStickyBook();
  // Set min date on date inputs to today
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(input => {
    input.setAttribute('min', today);
  });
});

/* ============================================================
   16. KEYBOARD ACCESSIBILITY — close menu on Escape
   ============================================================ */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
  }
});

/* ============================================================
   17. LAZY IMAGE LOAD FADE-IN
   ============================================================ */
document.querySelectorAll('img[loading="lazy"]').forEach(img => {
  img.style.opacity = '0';
  img.style.transition = 'opacity 0.5s ease';
  img.addEventListener('load', () => {
    img.style.opacity = '1';
  });
  if (img.complete) {
    img.style.opacity = '1';
  }
});
