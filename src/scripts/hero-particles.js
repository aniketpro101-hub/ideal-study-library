export function initHeroParticles() {
  const canvas = document.getElementById('hero-particles-canvas') || document.getElementById('site-constellation-canvas');
  if (!canvas) {
    console.warn('Hero particles canvas not found');
    return;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let animationFrameId = null;

  function resize() {
    const parent = canvas.parentElement || document.getElementById('hero') || document.body;
    width = parent ? parent.offsetWidth : window.innerWidth;
    height = parent ? parent.offsetHeight : window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
  }

  resize();

  const isMobile = window.innerWidth < 768;
  const nodeCount = isMobile ? 65 : 110;
  const maxDistance = isMobile ? 100 : 140;
  const mouseDistance = isMobile ? 130 : 200;

  class FocusNode {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = initial ? Math.random() * width : (Math.random() > 0.5 ? 0 : width);
      this.y = initial ? Math.random() * height : Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.55;
      this.vy = (Math.random() - 0.5) * 0.55;
      this.radius = 1.6 + Math.random() * 2.0;
      this.pulseSpeed = 0.02 + Math.random() * 0.035;
      this.pulse = Math.random() * Math.PI;
      const rand = Math.random();
      if (rand > 0.45) {
        this.color = { r: 255, g: 160, b: 0 }; // Wisdom Gold #FFA000
      } else if (rand > 0.2) {
        this.color = { r: 255, g: 179, b: 0 }; // Amber Gold #FFB300
      } else {
        this.color = { r: 123, g: 31, b: 162 }; // Imperial Violet #7B1FA2
      }
      this.alpha = 0.5 + Math.random() * 0.4;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.pulse += this.pulseSpeed;

      // Wrap around edges smoothly
      if (this.x < -15) this.x = width + 15;
      else if (this.x > width + 15) this.x = -15;
      if (this.y < -15) this.y = height + 15;
      else if (this.y > height + 15) this.y = -15;
    }

    draw() {
      const currentRadius = this.radius + Math.sin(this.pulse) * 0.6;
      ctx.beginPath();
      ctx.arc(this.x, this.y, Math.max(currentRadius, 1.0), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.alpha})`;
      ctx.fill();

      // Outer radiant halo
      ctx.beginPath();
      ctx.arc(this.x, this.y, currentRadius * 2.4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.alpha * 0.22})`;
      ctx.fill();
    }
  }

  const nodes = Array.from({ length: nodeCount }, () => new FocusNode());

  const mouse = { x: -9999, y: -9999 };

  function updateMouseCoordinates(e) {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    if (mx >= -50 && mx <= width + 50 && my >= -50 && my <= height + 50) {
      mouse.x = mx;
      mouse.y = my;
    } else {
      mouse.x = -9999;
      mouse.y = -9999;
    }
  }

  window.addEventListener('mousemove', updateMouseCoordinates, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Draw particle-to-particle constellation lines
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const strength = 1 - (dist / maxDistance);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(255, 170, 0, ${strength * 0.32})`;
          ctx.lineWidth = strength * 1.4;
          ctx.stroke();
        }
      }

      // Interactive Mouse Attraction & Connecting Lines: Points pull toward cursor and spread out on release!
      if (mouse.x > 0 && mouse.y > 0) {
        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < mouseDistance) {
          const mStrength = 1 - (mdist / mouseDistance);

          // Draw radiant line connecting from particle straight to the mouse pointer
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(255, 160, 0, ${mStrength * 0.55})`;
          ctx.lineWidth = mStrength * 2.0;
          ctx.stroke();

          // Magnetic pull: brings points closer when hovering near
          if (mdist > 25) {
            a.x -= (mdx / mdist) * mStrength * 0.65;
            a.y -= (mdy / mdist) * mStrength * 0.65;
          }
        }
      }
    }

    for (let i = 0; i < nodes.length; i++) {
      nodes[i].update();
      nodes[i].draw();
    }

    animationFrameId = requestAnimationFrame(render);
  }

  render();

  window.addEventListener('resize', () => {
    resize();
  });
  console.log('✨ Hero Interactive Constellation Particles initialized on canvas:', canvas.id);
}

/**
 * 24-HOUR INTERACTIVE SUN & MOOD SLIDER
 */
export function initSunMoodSlider() {
  const slider = document.getElementById('sun-hour-slider');
  const liveTimeEl = document.getElementById('sun-live-time');
  const batchNameEl = document.getElementById('active-batch-name');
  const batchTimingEl = document.getElementById('active-batch-timing');
  const batchDescEl = document.getElementById('active-batch-desc');
  const batchBadgeEl = document.getElementById('active-batch-badge');
  const batchWhatsappBtn = document.getElementById('active-batch-whatsapp-btn');
  const heroSection = document.getElementById('hero');

  if (!slider) return;

  const BATCH_TIMELINE = [
    { start: 6, end: 12, code: "A", name: "Batch A: Morning Glory", time: "6:00 AM – 12:00 PM", desc: "Fresh sunrise focus slot. Ideal for intense mock tests & early revision.", seating: "Flexible Open Cubicle", bg: "linear-gradient(180deg, #FFF9C4 0%, #FAF5FF 100%)" },
    { start: 12, end: 18, code: "B", name: "Batch B: Mid-Day Achievers", time: "12:00 PM – 6:00 PM", desc: "Beat the afternoon heat with chilled AC & absolute silence.", seating: "Flexible Open Cubicle", bg: "linear-gradient(180deg, #FFE082 0%, #FAF5FF 100%)" },
    { start: 18, end: 24, code: "C", name: "Batch C: Evening Prime", time: "6:00 PM – 12:00 AM", desc: "After-college & work deep study haven with RO hot tea & water.", seating: "Flexible Open Cubicle", bg: "linear-gradient(180deg, #EDE7F6 0%, #FAF5FF 100%)" },
    { start: 0, end: 6, code: "D", name: "Batch D: Night Owl Warriors", time: "12:00 AM – 6:00 AM", desc: "Nerul's quietest midnight study sanctuary with 24/7 CCTV surveillance.", seating: "Flexible Open Cubicle", bg: "linear-gradient(180deg, #E1BEE7 0%, #FAF5FF 100%)" }
  ];

  function formatHour(h) {
    const period = h >= 12 && h < 24 ? "PM" : "AM";
    const hour12 = h % 12 === 0 ? 12 : h % 12;
    return `${hour12.toString().padStart(2, '0')}:00 ${period}`;
  }

  function updateTimeline(hour) {
    const currentHour = parseInt(hour, 10);
    if (liveTimeEl) liveTimeEl.innerHTML = `☀️ ${formatHour(currentHour)}`;

    let activeBatch = BATCH_TIMELINE.find(b => {
      if (b.start < b.end) {
        return currentHour >= b.start && currentHour < b.end;
      } else {
        return currentHour >= b.start || currentHour < b.end;
      }
    }) || BATCH_TIMELINE[0];

    if (batchNameEl) batchNameEl.textContent = activeBatch.name;
    if (batchTimingEl) batchTimingEl.textContent = activeBatch.time;
    if (batchDescEl) batchDescEl.textContent = activeBatch.desc;
    if (batchBadgeEl) {
      batchBadgeEl.textContent = `${activeBatch.code} • ${activeBatch.seating}`;
    }

    if (batchWhatsappBtn) {
      const msg = encodeURIComponent(`Hi Ideal Study Library! I'm interested in ${activeBatch.name} (${activeBatch.time}, ${activeBatch.seating}). What is the current desk availability and fee?`);
      batchWhatsappBtn.href = `https://wa.me/918452098352?text=${msg}`;
    }

    if (heroSection) {
      heroSection.style.transition = 'background 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease';
      heroSection.style.background = activeBatch.bg;
      document.documentElement.style.setProperty('--hero-ambient-tint', activeBatch.bg);
    }
  }

  // Set initial time based on actual current local time
  const now = new Date();
  const currentActualHour = now.getHours();
  slider.value = currentActualHour;
  updateTimeline(currentActualHour);

  slider.addEventListener('input', (e) => {
    updateTimeline(e.target.value);
  });
}

/**
 * FIXED-ALIGNMENT BILINGUAL (HINDI / MARATHI / ENGLISH) TYPEWRITER ENGINE
 * Uses Intl.Segmenter so Devanagari conjuncts & matras never tear while typing or backspacing.
 */
export function initHeroTypewriter() {
  const target = document.getElementById('hero-typewriter-text');
  const tagEl = document.getElementById('hero-typewriter-tag');
  if (!target) return;

  const PHRASES = [
    { lang: 'हिंदी', text: 'जहाँ खामोशी बोलती है, और मेहनत रैंक बनती है 🏆' },
    { lang: 'मराठी', text: 'शांत अभ्यास, अढळ निश्चय — यशाची खरी सुरुवात 🚩' },
    { lang: 'ENG', text: '24/7 AC Study Sanctuary for UPSC, MPSC, CA & NEET 🎯' },
    { lang: 'हिंदी', text: 'सिर्फ़ लाइब्रेरी नहीं — आपकी कामयाबी का मंदिर ✨' },
    { lang: 'मराठी', text: 'अभ्यासिका अशी, जिथे स्वप्नांना मिळते नवी दिशा 📚' }
  ];

  // Respect reduced motion
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    target.textContent = PHRASES[0].text;
    if (tagEl) tagEl.textContent = PHRASES[0].lang;
    return;
  }

  const segmenter = typeof Intl !== 'undefined' && Intl.Segmenter
    ? new Intl.Segmenter('hi-IN', { granularity: 'grapheme' })
    : null;

  const toGraphemes = (str) => (
    segmenter
      ? Array.from(segmenter.segment(str), s => s.segment)
      : Array.from(str)
  );

  let phraseIdx = 0;
  let graphemes = toGraphemes(PHRASES[0].text);
  let charIdx = graphemes.length;
  let isDeleting = true;

  // Hold the initial phrase briefly before backspacing into the cycle
  function tick() {
    const current = PHRASES[phraseIdx];
    if (tagEl && tagEl.textContent !== current.lang) {
      tagEl.textContent = current.lang;
    }

    if (!isDeleting) {
      charIdx++;
      target.textContent = graphemes.slice(0, charIdx).join('');
      if (charIdx >= graphemes.length) {
        isDeleting = true;
        setTimeout(tick, 2200);
        return;
      }
      setTimeout(tick, 44);
    } else {
      charIdx--;
      target.textContent = graphemes.slice(0, charIdx).join('');
      if (charIdx <= 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % PHRASES.length;
        graphemes = toGraphemes(PHRASES[phraseIdx].text);
        if (tagEl) tagEl.textContent = PHRASES[phraseIdx].lang;
        setTimeout(tick, 260);
        return;
      }
      setTimeout(tick, 22);
    }
  }

  setTimeout(tick, 2000);
}

/**
 * HERO REAL LIBRARY VISUAL SHOWCASE (AUTO CROSSFADE + INTERACTIVE SCENES)
 */
export function initHeroCampusShowcase() {
  const stage = document.getElementById('hero-campus-stage');
  if (!stage) return;

  const slides = Array.from(stage.querySelectorAll('.hero-campus-slide'));
  const dots = Array.from(stage.querySelectorAll('.hero-campus-dot'));
  const titleEl = document.getElementById('hero-campus-title');
  const subEl = document.getElementById('hero-campus-subtitle');
  if (!slides.length) return;

  let activeIdx = 0;
  let autoTimer = null;

  function showSlide(index) {
    activeIdx = (index + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle('active', idx === activeIdx));
    dots.forEach((d, idx) => d.classList.toggle('active', idx === activeIdx));

    const cur = slides[activeIdx];
    if (titleEl && cur.dataset.title) titleEl.textContent = cur.dataset.title;
    if (subEl && cur.dataset.sub) subEl.textContent = cur.dataset.sub;
  }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(() => showSlide(activeIdx + 1), 4500);
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      startAuto();
    });
  });

  stage.addEventListener('mouseenter', stopAuto);
  stage.addEventListener('mouseleave', startAuto);

  showSlide(0);
  startAuto();
}
