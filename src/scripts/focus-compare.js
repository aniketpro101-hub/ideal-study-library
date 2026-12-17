/**
 * IDEAL STUDY LIBRARY — FOCUS COMPARISON, SPOTLIGHT, 3D TILT & SENSORY CHIME
 * Powers Before/After slider, desk spotlight, tilt physics & Web Audio chimes.
 */

export function initFocusCompare() {
  initSlider();
  initDeskSpotlight();
  init3DTiltCards();
  initGlobalCopyFeedback();
}

/**
 * 1. BEFORE / AFTER FOCUS COMPARISON SLIDER
 */
function initSlider() {
  const container = document.getElementById('focus-compare-slider');
  const overlay = document.getElementById('focus-compare-overlay');
  const handle = document.getElementById('focus-compare-handle');

  if (!container || !overlay || !handle) return;

  function syncOverlayImage() {
    const w = container.offsetWidth;
    const overlayImg = overlay.querySelector('.focus-compare-image');
    if (overlayImg && w > 0) {
      overlayImg.style.width = `${w}px`;
      overlayImg.style.maxWidth = `${w}px`;
    }
  }
  syncOverlayImage();
  window.addEventListener('resize', syncOverlayImage);

  let isSliding = false;

  function updateSliderPosition(clientX) {
    const rect = container.getBoundingClientRect();
    const offsetX = clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (offsetX / rect.width) * 100));

    overlay.style.width = `${percentage}%`;
    handle.style.left = `${percentage}%`;
  }

  container.addEventListener('mousedown', (e) => {
    isSliding = true;
    updateSliderPosition(e.clientX);
  });

  window.addEventListener('mousemove', (e) => {
    if (!isSliding) return;
    updateSliderPosition(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isSliding = false;
  });

  // Touch Support
  container.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isSliding = true;
      updateSliderPosition(e.touches[0].clientX);
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isSliding || e.touches.length !== 1) return;
    updateSliderPosition(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isSliding = false;
  });
}

/**
 * 2. INTERACTIVE DESK LAMP CURSOR SPOTLIGHT
 */
function initDeskSpotlight() {
  const canvas = document.getElementById('workstation-photo-canvas');
  if (!canvas) return;

  canvas.classList.add('has-spotlight');

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    canvas.style.setProperty('--lamp-x', `${x}%`);
    canvas.style.setProperty('--lamp-y', `${y}%`);
    canvas.style.setProperty('--lamp-spotlight-opacity', '1');
  });

  canvas.addEventListener('mouseleave', () => {
    canvas.style.setProperty('--lamp-spotlight-opacity', '0');
  });
}

/**
 * 3. 3D TILT CARDS WITH SPECULAR GLARE
 */
export function init3DTiltCards() {
  const cards = document.querySelectorAll('.tilt-card-3d');
  cards.forEach(card => {
    // Add specular glare overlay if missing
    if (!card.querySelector('.card-specular-glare')) {
      const glare = document.createElement('div');
      glare.className = 'card-specular-glare';
      card.appendChild(glare);
    }

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8; // subtle 8 deg max
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      card.style.setProperty('--glare-x', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--glare-y', `${(y / rect.height) * 100}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

/**
 * 4. SYNTHESIZED SACRED TEMPLE SINGING-BOWL CHIME (WEB AUDIO API)
 * 528Hz Solfeggio / Saraswati wisdom harmonic resonance. Zero audio file weight.
 */
export function playTempleChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    const now = ctx.currentTime;
    const duration = 3.2;

    // Fundamental (528 Hz - Solfeggio Transformation & Clarity)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(528, now);

    // Harmonic Overtones
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1056, now);

    const osc3 = ctx.createOscillator();
    const gain3 = ctx.createGain();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(1584, now);

    // Master volume envelope (gentle bell strike + long ringing decay)
    gain1.gain.setValueAtTime(0, now);
    gain1.gain.linearRampToValueAtTime(0.22, now + 0.04);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    gain2.gain.setValueAtTime(0, now);
    gain2.gain.linearRampToValueAtTime(0.09, now + 0.03);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.7);

    gain3.gain.setValueAtTime(0, now);
    gain3.gain.linearRampToValueAtTime(0.04, now + 0.02);
    gain3.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.5);

    osc1.connect(gain1);
    osc2.connect(gain2);
    osc3.connect(gain3);

    gain1.connect(ctx.destination);
    gain2.connect(ctx.destination);
    gain3.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);

    osc1.stop(now + duration);
    osc2.stop(now + duration);
    osc3.stop(now + duration);
  } catch (err) {
    console.warn('Audio chime unsupported:', err);
  }
}

/**
 * 5. GLOBAL COPY TOAST FEEDBACK
 */
function initGlobalCopyFeedback() {
  document.querySelectorAll('[data-copy-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-copy-target');
      if (target) {
        showCopyToast(target);
      }
    });
  });
}

export function showCopyToast(msg = 'Copied to clipboard!') {
  const toast = document.getElementById('global-copy-toast');
  const msgEl = document.getElementById('copy-toast-msg');
  if (!toast) return;

  if (msgEl) msgEl.textContent = msg;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}
