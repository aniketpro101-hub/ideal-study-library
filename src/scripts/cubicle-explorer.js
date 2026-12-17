/**
 * IDEAL STUDY LIBRARY — 3D WORKSTATION HOTSPOT EXPLORER & AMENITIES GRID
 */

const HOTSPOTS_DATA = [
  {
    id: "shelf",
    title: "Overhead Reference Book Shelf",
    icon: "📚",
    x: 48,
    y: 18,
    desc: "Spacious private upper storage shelf designed to hold heavy reference guides (NCERT, Laxmikanth, Singhania, CA modules) right at your desk."
  },
  {
    id: "led",
    title: "Glare-Free LED Study Tube Light",
    icon: "💡",
    x: 52,
    y: 35,
    desc: "Independent bright LED tube light positioned directly over your workstation to ensure strain-free reading through midnight hours."
  },
  {
    id: "pinboard",
    title: "Acoustic Felt Pinboard Partition",
    icon: "📌",
    x: 28,
    y: 48,
    desc: "Sound-dampening acoustic felt partition where you can pin your daily study timetable, formula flashcards, and motivational targets."
  },
  {
    id: "socket",
    title: "Dedicated 3-Pin Multi-Socket & Switch",
    icon: "🔌",
    x: 68,
    y: 56,
    desc: "Dedicated personal multi-pin power socket with switch right at your cubicle. Keep your laptop, iPad, and phone fully charged."
  },
  {
    id: "chair",
    title: "Ergonomic 360° Swivel Lumbar Chair",
    icon: "🪑",
    x: 50,
    y: 82,
    desc: "Premium cushioned office chair with contoured lumbar spine support and smooth 360° rotation for 12+ hour fatigue-free study."
  }
];

export async function initCubicleExplorer() {
  initHotspotPins();
  initWorkstationLampSwitch();
  await loadAmenitiesGrid();
}

function initHotspotPins() {
  const container = document.getElementById('cubicle-hotspots-container');
  const popover = document.getElementById('hotspot-popover');
  if (!container || !popover) return;

  container.innerHTML = '';

  HOTSPOTS_DATA.forEach((spot, index) => {
    const pin = document.createElement('button');
    pin.className = `hotspot-pin-btn ${index === 0 ? 'active' : ''}`;
    pin.style.left = `${spot.x}%`;
    pin.style.top = `${spot.y}%`;
    pin.setAttribute('aria-label', spot.title);
    pin.setAttribute('data-id', spot.id);
    pin.innerHTML = `<span>${index + 1}</span>`;

    pin.addEventListener('click', () => {
      document.querySelectorAll('.hotspot-pin-btn').forEach(p => p.classList.remove('active'));
      pin.classList.add('active');
      showPopover(spot, index);
    });

    container.appendChild(pin);
  });

  // Show first hotspot by default
  showPopover(HOTSPOTS_DATA[0], 0);

  function showPopover(spot, activeIdx) {
    popover.innerHTML = `
      <div class="hotspot-detail-inner">
        <div class="hotspot-header-line">
          <div class="hotspot-title-wrap">
            <span class="hotspot-icon-bubble">${spot.icon}</span>
            <div>
              <div class="hotspot-meta-tag">Workstation Feature #${activeIdx + 1}</div>
              <h4 class="hotspot-headline">${spot.title}</h4>
            </div>
          </div>
          <span class="badge badge-gold">Verified Amenity</span>
        </div>
        <p class="hotspot-body-text">${spot.desc}</p>
        <div class="hotspot-quick-tabs">
          ${HOTSPOTS_DATA.map((s, i) => `
            <button class="hotspot-tab-pill ${i === activeIdx ? 'active' : ''}" data-index="${i}">
              ${s.icon} ${s.title.split(' ')[0]}
            </button>
          `).join('')}
        </div>
      </div>
    `;

    popover.querySelectorAll('.hotspot-tab-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.getAttribute('data-index'), 10);
        const pins = document.querySelectorAll('.hotspot-pin-btn');
        if (pins[idx]) pins[idx].click();
      });
    });
  }
}

function initWorkstationLampSwitch() {
  const switchBtn = document.getElementById('desk-light-toggle-btn');
  const lightBeam = document.getElementById('workstation-light-beam');
  const deskImg = document.getElementById('workstation-desk-img');
  const bulbIndicator = document.getElementById('workstation-bulb-indicator');
  if (!switchBtn) return;

  let isLightOn = true;

  switchBtn.addEventListener('click', () => {
    isLightOn = !isLightOn;

    // Play subtle synthetic tactile click sound using Web Audio API
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(isLightOn ? 620 : 420, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (_) {}

    if (isLightOn) {
      switchBtn.classList.add('active');
      const label = switchBtn.querySelector('.switch-label-text');
      if (label) label.textContent = 'LIGHT ON';
      if (lightBeam) lightBeam.classList.remove('dimmed');
      if (deskImg) deskImg.style.filter = 'brightness(1)';
      if (bulbIndicator) {
        bulbIndicator.classList.add('on');
        bulbIndicator.textContent = '💡';
      }
    } else {
      switchBtn.classList.remove('active');
      const label = switchBtn.querySelector('.switch-label-text');
      if (label) label.textContent = 'LIGHT OFF';
      if (lightBeam) lightBeam.classList.add('dimmed');
      if (deskImg) deskImg.style.filter = 'brightness(0.72) contrast(1.05)';
      if (bulbIndicator) {
        bulbIndicator.classList.remove('on');
        bulbIndicator.textContent = '🌑';
      }
    }
  });
}

async function loadAmenitiesGrid() {
  const gridContainer = document.getElementById('amenities-grid-container');
  if (!gridContainer) return;

  try {
    const res = await fetch('/data/ideal_library_data.json');
    if (!res.ok) throw new Error('Failed to load library data');
    const data = await res.json();
    const amenities = data.amenities_and_facilities || data.amenities || [];

    gridContainer.innerHTML = amenities.map(item => `
      <div class="amenity-flip-card" tabindex="0" role="button" aria-label="${item.name} details">
        <div class="amenity-flip-inner">
          <div class="amenity-flip-front">
            <span class="amenity-card-badge">Verified</span>
            <div class="amenity-icon-box">
              ${getInlineAmenitySvg(item.id)}
            </div>
            <h3 class="amenity-title">${item.name}</h3>
            <span class="amenity-flip-cta">Hover or tap to flip ↻</span>
          </div>
          <div class="amenity-flip-back">
            <div class="amenity-back-header">
              <span class="amenity-back-icon">${getInlineAmenitySvg(item.id)}</span>
              <h4 class="amenity-back-title">${item.name}</h4>
            </div>
            <p class="amenity-desc">${item.description}</p>
            <div class="amenity-verified-seal">✓ 100% Guaranteed on Desk</div>
          </div>
        </div>
      </div>
    `).join('');

    // Mobile / touch tap support to toggle 3D flip
    gridContainer.querySelectorAll('.amenity-flip-card').forEach(card => {
      card.addEventListener('click', (e) => {
        // Toggle flip on click/tap
        card.classList.toggle('flipped');
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.classList.toggle('flipped');
        }
      });
    });
  } catch (err) {
    console.warn('Could not load amenities from JSON:', err);
  }
}

function getInlineAmenitySvg(id) {
  const svgMap = {
    "open-24x7": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    "private-desks": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
    "dedicated-charging": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    "individual-led-lights": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`,
    "soft-pinboard": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/></svg>`,
    "ergonomic-chairs": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 19v2"/><path d="M18 19v2"/><path d="M12 15v6"/><path d="M5 15h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2z"/><path d="M8 7V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3"/></svg>`,
    "air-conditioned": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>`,
    "free-wifi": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
    "ro-water-purifier": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
    "lockers": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    "cctv-surveillance": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
    "separate-lunch-room": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
    "discussion-room": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    "newspapers": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8z"/></svg>`,
    "washroom": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/></svg>`,
    "saraswati-yantra": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
  };
  return svgMap[id] || `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 14 14"/></svg>`;
}

