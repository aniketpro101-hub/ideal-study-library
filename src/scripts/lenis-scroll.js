/**
 * IDEAL STUDY LIBRARY — LENIS SMOOTH MOMENTUM SCROLLING & SCROLL INDICATOR
 * Studio-grade butter-smooth scrolling integrated with GSAP and modal management.
 */

import Lenis from 'lenis';

let lenisInstance = null;

export function initLenisScroll() {
  // Check user motion preferences
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    console.log('⚡ prefers-reduced-motion detected: using native browser scrolling.');
    initScrollProgressBar();
    return null;
  }

  try {
    lenisInstance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Apple-like exponential ease-out
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 0.95,
      smoothTouch: false, // Keep native feel on mobile touchscreens for 60fps responsiveness
      touchMultiplier: 1.5,
      infinite: false,
    });

    // RAF loop
    function raf(time) {
      if (lenisInstance) {
        lenisInstance.raf(time);
      }
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sync scroll progress bar
    lenisInstance.on('scroll', (e) => {
      updateScrollProgress(e.progress);
    });

    // Make available globally for modal handlers
    window.lenis = lenisInstance;

    console.log('✨ Lenis smooth momentum scrolling activated.');
    return lenisInstance;
  } catch (err) {
    console.warn('Lenis scroll initialization fallback to native:', err);
    initScrollProgressBar();
    return null;
  }
}

function updateScrollProgress(progress) {
  const bar = document.getElementById('scroll-progress-bar');
  if (bar) {
    bar.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
  }
}

function initScrollProgressBar() {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const progress = window.scrollY / totalHeight;
      bar.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
    }
  }, { passive: true });
}

export function pauseScroll() {
  if (lenisInstance) lenisInstance.stop();
  document.body.style.overflow = 'hidden';
}

export function resumeScroll() {
  if (lenisInstance) lenisInstance.start();
  document.body.style.overflow = '';
}
