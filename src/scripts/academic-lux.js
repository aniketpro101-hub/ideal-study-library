/**
 * IDEAL STUDY LIBRARY — ACADEMIC LUXURY MICRO-INTERACTIONS
 * Magnetic CTA buttons, scroll-triggered metric counters, marker sweep & milestone confetti.
 */

import confetti from 'canvas-confetti';
import { playTempleChime } from './focus-compare.js';

export function initAcademicLuxury() {
  initMagneticButtons();
  initMetricCounters();
  initMarkerSweep();
  initMilestoneConfettiHooks();
}

/**
 * 1. MAGNETIC CTA BUTTONS
 */
function initMagneticButtons() {
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouchDevice) return; // Skip on mobile touchscreens

  const magneticTargets = document.querySelectorAll(
    '.hero-cta-bar .btn, .nav-actions-group .btn, .career-nav-pill, .btn-pulse, .fab-call-float, .fab-whatsapp-float'
  );

  magneticTargets.forEach((btn) => {
    btn.classList.add('magnetic-btn');

    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * 0.22;
      const deltaY = (e.clientY - centerY) * 0.22;

      btn.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });
}

/**
 * 2. SCROLL-TRIGGERED METRIC COUNTERS
 */
function initMetricCounters() {
  const stats = [
    { selector: '.stat-luxury-item:nth-child(1) .stat-num-luxury', target: 8, suffix: '+ Years', decimals: 0 },
    { selector: '.stat-luxury-item:nth-child(3) .stat-num-luxury', target: 4.7, suffix: ' ★', decimals: 1 },
    { selector: '.stat-luxury-item:nth-child(5) .stat-num-luxury', target: 750, suffix: '+', decimals: 0 }
  ];

  let triggered = false;
  const strip = document.querySelector('.hero-stats-strip-luxury');
  if (!strip) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !triggered) {
        triggered = true;
        stats.forEach((item) => {
          const el = document.querySelector(item.selector);
          if (el) animateCount(el, item.target, item.suffix, item.decimals);
        });
        observer.unobserve(strip);
      }
    });
  }, { threshold: 0.25 });

  observer.observe(strip);
}

function animateCount(el, target, suffix, decimals) {
  const duration = 1800; // 1.8s smooth duration
  const startTime = performance.now();
  const startVal = 0;

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Smooth ease-out cubic
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    const currentVal = startVal + (target - startVal) * easeProgress;

    el.textContent = `${currentVal.toFixed(decimals)}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = `${target.toFixed(decimals)}${suffix}`;
    }
  }

  requestAnimationFrame(update);
}

/**
 * 3. MARKER HIGHLIGHTER SWEEP
 */
function initMarkerSweep() {
  const sweepTargets = document.querySelectorAll('.marker-sweep');
  if (!sweepTargets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('swept');
      }
    });
  }, { threshold: 0.4 });

  sweepTargets.forEach((target) => observer.observe(target));
}

/**
 * 4. CELEBRATORY SACRED GOLD & PURPLE CONFETTI
 */
export function fireScholarConfetti() {
  try {
    const count = 70;
    const defaults = {
      origin: { y: 0.75 },
      colors: ['#FFA000', '#4A148C', '#FFD54F', '#D81B60', '#FFFFFF'],
      disableForReducedMotion: true
    };

    confetti({
      ...defaults,
      particleCount: Math.floor(count * 0.65),
      spread: 60,
      startVelocity: 45,
    });

    confetti({
      ...defaults,
      particleCount: Math.floor(count * 0.35),
      spread: 100,
      decay: 0.91,
      scalar: 0.8
    });

    playTempleChime();
  } catch (err) {
    console.warn('Confetti effect fallback:', err);
  }
}

function initMilestoneConfettiHooks() {
  // 1. WhatsApp form submit hook
  const contactForm = document.getElementById('whatsapp-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', () => {
      fireScholarConfetti();
    });
  }

  // Make globally accessible for Arcade and Focus Timer
  window.fireScholarConfetti = fireScholarConfetti;
}
