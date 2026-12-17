/**
 * IDEAL STUDY LIBRARY — MAIN HOMEPAGE ENTRY SCRIPT
 */

import { initNoticeTicker } from './notice-ticker.js';
import { initHeroParticles, initSunMoodSlider, initHeroTypewriter, initHeroCampusShowcase } from './hero-particles.js';
import { initThoughtOracle } from './thought-oracle.js';
import { initCubicleExplorer } from './cubicle-explorer.js';
import { initBatchSection } from './batch-recommender.js';
import { initGallery } from './gallery-lightbox.js';
import { initReviewsCarousel } from './reviews-carousel.js';
import { initSparkTransformer } from './spark-transformer.js';
import { initFocusTimer } from './focus-timer.js';
import { initNotificationCenter } from './notification-center.js';
import { initPwaInstall } from './pwa-install.js';
import { initIdealAi } from './ideal-ai.js';
import { initConcentrationBooster } from './concentration-booster.js';
import { initMindRelaxArcade } from './mind-relax-arcade.js';
import { ApiBridge } from './api-bridge.js';
import { initLenisScroll } from './lenis-scroll.js';
import { initFocusCompare } from './focus-compare.js';
import { initAcademicLuxury } from './academic-lux.js';

function initAll() {
  console.log('🏛️ Initializing Ideal Study Library...');

  const safeInit = (name, fn) => {
    try {
      fn();
    } catch (e) {
      console.error(`❌ [${name}] init failed:`, e);
    }
  };

  // Initialize Smooth Inertia & Master Effects (A + B + C Unified)
  safeInit('LenisScroll', initLenisScroll);
  safeInit('AcademicLuxury', initAcademicLuxury);
  safeInit('FocusCompare', initFocusCompare);

  // Initialize all features
  safeInit('NoticeTicker', initNoticeTicker);
  safeInit('HeroParticles', initHeroParticles);
  safeInit('SunMoodSlider', initSunMoodSlider);
  safeInit('HeroTypewriter', initHeroTypewriter);
  safeInit('HeroCampusShowcase', initHeroCampusShowcase);
  safeInit('ThoughtOracle', initThoughtOracle);
  safeInit('CubicleExplorer', initCubicleExplorer);
  safeInit('BatchSection', initBatchSection);
  safeInit('Gallery', initGallery);
  safeInit('ReviewsCarousel', initReviewsCarousel);
  safeInit('SparkTransformer', initSparkTransformer);
  safeInit('FocusTimer', initFocusTimer);
  safeInit('NotificationCenter', initNotificationCenter);
  safeInit('PwaInstall', initPwaInstall);
  safeInit('IdealAi', initIdealAi);
  safeInit('ConcentrationBooster', initConcentrationBooster);
  safeInit('MindRelaxArcade', initMindRelaxArcade);
  safeInit('HeroFeatureRotator', initHeroFeatureRotator);
  safeInit('HeaderScroll', initHeaderScroll);
  safeInit('MobileMenu', initMobileMenu);
  safeInit('FaqAccordion', initFaqAccordion);
  safeInit('ContactForm', initContactForm);

  // Register Service Worker for PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(err => {
      console.warn('Service worker registration:', err);
    });
  }

  // Render Lucide SVG Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAll);
} else {
  initAll();
}

function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  let lastScrollY = window.scrollY;
  let isHidden = false;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    // Scrolled glass effect
    if (currentScrollY > 35) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    // Direction-aware auto-hiding
    if (currentScrollY > 110 && currentScrollY > lastScrollY && !isHidden) {
      header?.classList.add('header-hidden');
      isHidden = true;
    } else if (currentScrollY < lastScrollY && isHidden) {
      header?.classList.remove('header-hidden');
      isHidden = false;
    }

    lastScrollY = currentScrollY;
  }, { passive: true });
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle-btn');
  const navLinks = document.querySelector('.nav-links-list');
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('mobile-open');
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggleBtn.innerHTML = isOpen ? '✕' : '☰';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.innerHTML = '☰';
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 992 && navLinks.classList.contains('mobile-open')) {
      navLinks.classList.remove('mobile-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.innerHTML = '☰';
    }
  });
}

function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const trigger = item.querySelector('.faq-trigger-btn');
    const content = item.querySelector('.faq-content-box');

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      items.forEach(i => {
        i.classList.remove('active');
        const c = i.querySelector('.faq-content-box');
        if (c) c.style.maxHeight = null;
      });

      if (!isOpen && content) {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById('whatsapp-contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name')?.value.trim();
    const phone = document.getElementById('contact-phone')?.value.trim();
    const exam = document.getElementById('contact-exam')?.value;
    const batch = document.getElementById('contact-batch')?.value;
    const msg = document.getElementById('contact-msg')?.value.trim();

    ApiBridge.trackEvent('whatsapp_clicks');

    const whatsappUrl = `https://wa.me/918452098352?text=${encodeURIComponent(
      `Hi Ideal Study Library! My name is ${name} (Phone: ${phone}).\n` +
      `I am preparing for: ${exam}\n` +
      `Preferred Batch: ${batch}\n` +
      `Message: ${msg || 'I would like to visit for a free study desk walkthrough.'}`
    )}`;

    window.open(whatsappUrl, '_blank');
  });
}

function initHeroFeatureRotator() {
  const track = document.getElementById('hero-feature-rotator');
  if (!track) return;

  const items = track.querySelectorAll('.rotator-item');
  if (items.length <= 1) return;

  let currentIdx = 0;
  setInterval(() => {
    items[currentIdx].classList.remove('active');
    currentIdx = (currentIdx + 1) % items.length;
    items[currentIdx].classList.add('active');
  }, 3000);
}
