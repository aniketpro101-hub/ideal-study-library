/**
 * IDEAL STUDY LIBRARY — TRI-LINGUAL THOUGHT ORACLE & INSTASTORY STUDIO
 * Tier-1 Instant Paint + Tier-2 Async Hydration
 * 100% Devanagari Unicode Ligature Protection via Intl.Segmenter
 */

// Tier-1 Embedded Instant Thoughts (5 per language for 0ms First Contentful Paint)
const TIER1_THOUGHTS = {
  en: [
    { title: "Your Beginning Does Not Decide Your Future", thought: "Your family's income, your hometown, or today's marks do not tell the whole story of your potential. Start with what you have, learn what you can, and take one useful step today.", attribution: "Dr. A. P. J. Abdul Kalam", theme: "Potential" },
    { title: "Consistency Trumps Genius", thought: "Small, disciplined daily study sessions at your desk will outshine erratic bursts of midnight brilliance every single time. Show up today.", attribution: "Swami Vivekananda", theme: "Discipline" },
    { title: "The Silent Crucible", thought: "Nobody sees the hundreds of hours spent in silent reading halls. But when the merit list comes out, the entire world stops to celebrate.", attribution: "Anonymous", theme: "Focus" },
    { title: "Master One Concept Today", thought: "Do not drown in the entire syllabus at once. Conquer just one formula, one chapter, one page with absolute clarity today.", attribution: "Albert Einstein", theme: "Mastery" },
    { title: "Resilience Over Perfection", thought: "A low score in a mock test is not a verdict; it is an x-ray of where your next victory lies. Review your mistakes and march forward.", attribution: "Nelson Mandela", theme: "Perseverance" }
  ],
  hi: [
    { title: "कठिन शुरुआत, महान अंत", thought: "आज के अंक या आपकी पृष्ठभूमि यह तय नहीं करती कि आप क्या बन सकते हैं। बस अपनी पढ़ाई की मेज पर पूरी ईमानदारी से बैठिए और एक कदम आगे बढ़ाइए।", attribution: "डॉ. ए. पी. जे. अब्दुल कलाम", theme: "सामर्थ्य" },
    { title: "अनुशासन ही विजय है", thought: "सपने देखना बहुत आसान है, लेकिन रोज़ सुबह अपनी लाइब्रेरी डेस्क पर बैठकर लगातार पढ़ना ही सफलता की असली चाबी है।", attribution: "स्वामी विवेकानंद", theme: "अनुशासन" },
    { title: "मौन तपस्या", thought: "जब आप शांत कमरे में बैठकर मेहनत कर रहे होते हैं, तब आपकी किस्मत के पन्ने नए सिरे से लिखे जा रहे होते हैं। शोर सफलता करेगी।", attribution: "अज्ञात", theme: "एकाग्रता" },
    { title: "हार मानना मना है", thought: "यदि परीक्षा का मार्ग लंबा है, तो अपने हौसले को और अधिक मजबूत बनाइए। आपकी एक कोशिश इतिहास बदल सकती है।", attribution: "अटल बिहारी वाजपेयी", theme: "धैर्य" },
    { title: "आज का संकल्प", thought: "कठिन परिश्रम का कोई विकल्प नहीं है। अपनी पढ़ाई की मेज पर बिताया गया हर एकाग्र घंटा आपको आपकी मेरिट लिस्ट के और करीब ले जाता है।", attribution: "सरदार वल्लभभाई पटेल", theme: "दृढ़ता" }
  ],
  mr: [
    { title: "सुरुवात नव्हे, जिद्द महत्त्वाची", thought: "तुमची आजची परिस्थिती किंवा गुण तुमचे भविष्य ठरवू शकत नाहीत. आज अभ्यासिका टेबलवर घेतलेली जिद्दी मेहनतच उद्याचा अधिकारी घडवणार आहे.", attribution: "डॉ. ए. पी. जे. अब्दुल कलाम", theme: "सामर्थ्य" },
    { title: "सातत्य म्हणजेच यश", thought: "अभ्यासातली चिकाटी ही डोंगरासारख्या संकटांनाही नमवू शकते. रोजचे काही तास पूर्ण एकाग्रतेने वाचनालयात घालवा, यश तुमचंच आहे.", attribution: "छत्रपती शिवाजी महाराज", theme: "सातत्य" },
    { title: "निश्चय आणि कर्तृत्व", thought: "ध्येय निश्चित असेल आणि प्रयत्नांत प्रामाणिक सातत्य असेल, तर अशक्य वाटणारे शिखरही सहज पादाक्रांत करता येते. अभ्यासिका ही तुमच्या कर्तृत्वाची पहिली पायरी आहे.", attribution: "छत्रपती शिवाजी महाराज", theme: "निश्चय" },
    { title: "स्वतःवर विश्वास ठेवा", thought: "स्पर्धा कितीही मोठी असू दे, जर तुमच्या मनात ध्येयाची प्रामाणिक आग असेल तर कोणतीही परीक्षा अशक्य नाही.", attribution: "स्वामी विवेकानंद", theme: "आत्मविश्वास" },
    { title: "आजचा क्षण मोलाचा", thought: "उद्याचा विचार करून वेळ वाया घालवू नका. आजचा एक धडा, एक सराव प्रश्नपत्रिका पूर्ण करा आणि विजयाच्या दिशेने पाऊल टाका.", attribution: "सावित्रीबाई फुले", theme: "कर्म" }
  ]
};

let fullDataset = {
  en: [...TIER1_THOUGHTS.en],
  hi: [...TIER1_THOUGHTS.hi],
  mr: [...TIER1_THOUGHTS.mr]
};

let currentThoughts = {
  en: TIER1_THOUGHTS.en[0],
  hi: TIER1_THOUGHTS.hi[0],
  mr: TIER1_THOUGHTS.mr[0]
};

// Initialize Thought Oracle
export function initThoughtOracle() {
  window.openInstaStoryModal = openInstaStoryModal;
  window.thoughtOracle = { openInstaStoryModal, generateStoryCanvas };

  loadVoices();
  renderOracleUI();
  initSiriOrb();
  initInstaStoryModal();
  hydrateTier2Thoughts();

  const shuffleBtn = document.getElementById('shuffle-oracle-btn');
  if (shuffleBtn) {
    shuffleBtn.addEventListener('click', () => {
      if (typeof triggerSiriPulse === 'function') triggerSiriPulse();
      shuffleThoughtsWithParticles();
    });
  }

  // Initial typewriter stream so cards type out immediately on load
  setTimeout(() => {
    shuffleThoughtsWithParticles();
  }, 350);

  // Mobile Deck Pill Listeners
  const deckPills = document.querySelectorAll('.deck-pill-btn');
  deckPills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      deckPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const lang = pill.dataset.lang;
      showMobileCard(lang);
    });
  });

  if (window.innerWidth <= 992) {
    showMobileCard('en');
  }
}

function showMobileCard(lang) {
  const cards = document.querySelectorAll('.thought-pillar-card');
  cards.forEach(card => {
    if (window.innerWidth <= 992) {
      if (card.dataset.lang === lang) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    } else {
      card.style.display = 'flex';
    }
  });
}

window.addEventListener('resize', () => {
  if (window.innerWidth > 992) {
    document.querySelectorAll('.thought-pillar-card').forEach(c => c.style.display = 'flex');
  } else {
    const activePill = document.querySelector('.deck-pill-btn.active');
    const lang = activePill ? activePill.dataset.lang : 'en';
    showMobileCard(lang);
  }
});

// Async Tier-2 Hydration
async function hydrateTier2Thoughts() {
  try {
    const [enRes, hiRes, mrRes] = await Promise.all([
      fetch('/data/2000_motivational_thoughts.json').then(r => r.ok ? r.json() : null),
      fetch('/data/2000_hindi_motivational_thoughts.json').then(r => r.ok ? r.json() : null),
      fetch('/data/2000_marathi_motivational_thoughts.json').then(r => r.ok ? r.json() : null)
    ]);

    if (enRes && Array.isArray(enRes)) fullDataset.en = enRes;
    if (hiRes && Array.isArray(hiRes)) fullDataset.hi = hiRes;
    if (mrRes && Array.isArray(mrRes)) fullDataset.mr = mrRes;

    console.log(`Thought Oracle hydrated successfully: EN(${fullDataset.en.length}), HI(${fullDataset.hi.length}), MR(${fullDataset.mr.length})`);
  } catch (err) {
    console.warn('Tier-2 thought hydration notice (using Tier-1 defaults):', err);
  }
}

function getRandomThought(lang) {
  const list = fullDataset[lang] || TIER1_THOUGHTS[lang];
  const idx = Math.floor(Math.random() * list.length);
  return list[idx];
}

function shuffleThoughtsWithParticles() {
  currentThoughts.en = getRandomThought('en');
  currentThoughts.hi = getRandomThought('hi');
  currentThoughts.mr = getRandomThought('mr');

  // Trigger Devanagari-safe fluid typewriter animation on cards
  typewriteThoughtCard('card-en', currentThoughts.en, 'en');
  typewriteThoughtCard('card-hi', currentThoughts.hi, 'hi');
  typewriteThoughtCard('card-mr', currentThoughts.mr, 'mr');
}

// Ligature-Safe Segmenter Typewriter Streaming Simulation
function typewriteThoughtCard(cardId, thought, lang) {
  const card = document.getElementById(cardId);
  if (!card) return;

  const quoteEl = card.querySelector('.thought-quote-text');
  const attrEl = card.querySelector('.thought-attribution');
  if (!quoteEl) return;

  const rawText = thought.thought || thought.text || thought.quote || '';
  const authorText = `— ${thought.attribution || thought.author || 'Anonymous'} (${thought.theme || 'Focus'})`;

  const themeEl = card.querySelector('.card-theme-tag');
  if (themeEl && thought.theme) {
    themeEl.textContent = thought.theme;
  }

  if (quoteEl._typeTimer) {
    cancelAnimationFrame(quoteEl._typeTimer);
    quoteEl._typeTimer = null;
  }

  let segments = [];
  try {
    const locale = lang === 'en' ? 'en' : (lang === 'hi' ? 'hi' : 'mr');
    const segmenter = new Intl.Segmenter(locale, { granularity: 'grapheme' });
    segments = Array.from(segmenter.segment(rawText)).map(s => s.segment);
  } catch (e) {
    segments = Array.from(rawText);
  }

  quoteEl.textContent = '';
  if (attrEl) {
    attrEl.style.transition = 'opacity 0.3s ease';
    attrEl.style.opacity = '0';
    attrEl.textContent = authorText;
  }

  const cursor = document.createElement('span');
  cursor.className = 'typewriter-cursor';
  cursor.textContent = '▮';
  cursor.style.color = '#FFA000';
  cursor.style.textShadow = '0 0 10px rgba(255, 160, 0, 0.9)';
  quoteEl.appendChild(cursor);

  let currentIndex = 0;
  const total = segments.length;
  const intervalMs = Math.max(14, Math.min(28, Math.floor(1500 / (total || 1))));
  let lastTime = performance.now();

  function step(time) {
    if (time - lastTime >= intervalMs) {
      lastTime = time;
      if (currentIndex < total) {
        const textNode = document.createTextNode(segments[currentIndex]);
        quoteEl.insertBefore(textNode, cursor);
        currentIndex++;
      }
    }

    if (currentIndex < total) {
      quoteEl._typeTimer = requestAnimationFrame(step);
    } else {
      quoteEl._typeTimer = null;
      cursor.classList.add('cursor-fade-out');
      setTimeout(() => cursor.remove(), 400);
      if (attrEl) {
        attrEl.style.opacity = '1';
      }
    }
  }

  quoteEl._typeTimer = requestAnimationFrame(step);
}

function renderOracleUI() {
  ['en', 'hi', 'mr'].forEach(lang => {
    const card = document.getElementById(`card-${lang}`);
    if (!card) return;

    const thought = currentThoughts[lang];
    const quoteEl = card.querySelector('.thought-quote-text');
    const attrEl = card.querySelector('.thought-attribution');

    if (quoteEl) quoteEl.textContent = thought.thought;
    if (attrEl) attrEl.textContent = `— ${thought.attribution} (${thought.theme})`;

    const themeEl = card.querySelector('.card-theme-tag');
    if (themeEl && thought.theme) {
      themeEl.textContent = thought.theme;
    }

    // Action buttons inside card
    const copyBtn = card.querySelector('.action-copy-btn');
    const waBtn = card.querySelector('.action-whatsapp-btn');
    const speakBtn = card.querySelector('.action-speak-btn');
    const storyBtn = card.querySelector('.action-story-btn');

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const textToCopy = `"${quoteEl.textContent}" ${attrEl.textContent} | Ideal Study Library Nerul West`;
        navigator.clipboard.writeText(textToCopy).then(() => {
          copyBtn.innerHTML = `<span class="action-icon">✓</span><span class="action-text">Copied!</span>`;
          setTimeout(() => { copyBtn.innerHTML = `<span class="action-icon">📋</span><span class="action-text">Copy</span>`; }, 1800);
        });
      });
    }

    if (waBtn) {
      waBtn.addEventListener('click', () => {
        const shareMsg = encodeURIComponent(`"${quoteEl.textContent}"\n${attrEl.textContent}\n\n📚 Studied at Ideal Study Library, Nerul West • https://idealstudylibrary.com`);
        window.open(`https://wa.me/?text=${shareMsg}`, '_blank');
      });
    }

    if (speakBtn) {
      speakBtn.addEventListener('click', () => {
        speakThought(quoteEl.textContent, lang, speakBtn);
      });
    }

    if (storyBtn) {
      storyBtn.addEventListener('click', () => {
        openInstaStoryModal(thought, lang);
      });
    }
  });
}

// Web Speech API with Native Indian Voices & Devanagari Phonetics Fallback
let cachedVoices = [];

function loadVoices() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    cachedVoices = window.speechSynthesis.getVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = () => {
        cachedVoices = window.speechSynthesis.getVoices();
      };
    }
  }
}

let activeSpeakBtn = null;

function speakThought(text, lang, triggerBtn) {
  if (!('speechSynthesis' in window)) {
    alert('Voice-over audio is not supported in this browser.');
    return;
  }

  // Toggle stop if already speaking
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    document.querySelectorAll('.audio-equalizer-bars').forEach(el => el.classList.remove('playing'));
    if (activeSpeakBtn) {
      activeSpeakBtn.innerHTML = `<span class="action-icon">🔊</span><span class="action-text">Listen</span>`;
      activeSpeakBtn.classList.remove('speaking');
      if (activeSpeakBtn === triggerBtn) {
        activeSpeakBtn = null;
        return;
      }
    }
  }

  const liveVoices = (window.speechSynthesis && window.speechSynthesis.getVoices().length > 0)
    ? window.speechSynthesis.getVoices()
    : cachedVoices;

  const isNatural = v => /natural|neural|online|google/i.test(v.name);

  let chosenVoice = null;
  let langCode = 'en-IN';

  if (lang === 'mr') {
    // 1. Natural Marathi voice
    chosenVoice = liveVoices.find(v => (v.lang.startsWith('mr') || /marathi|मराठी/i.test(v.name)) && isNatural(v));
    // 2. Any Marathi voice
    if (!chosenVoice) chosenVoice = liveVoices.find(v => v.lang.startsWith('mr') || /marathi|मराठी/i.test(v.name));
    // 3. High-fidelity Natural Hindi voice (identical Devanagari phonetics)
    if (!chosenVoice) chosenVoice = liveVoices.find(v => (v.lang.startsWith('hi') || /hindi|हिन्दी|swara|madhur/i.test(v.name)) && isNatural(v));
    // 4. Any Hindi voice
    if (!chosenVoice) chosenVoice = liveVoices.find(v => v.lang.startsWith('hi') || /hindi|हिन्दी/i.test(v.name));
    langCode = chosenVoice ? chosenVoice.lang : 'mr-IN';
  } else if (lang === 'hi') {
    // 1. High-fidelity Natural Hindi voice
    chosenVoice = liveVoices.find(v => (v.lang.startsWith('hi') || /hindi|हिन्दी|swara|madhur|kalpana/i.test(v.name)) && isNatural(v));
    // 2. Any Hindi voice
    if (!chosenVoice) chosenVoice = liveVoices.find(v => v.lang.startsWith('hi') || /hindi|हिन्दी/i.test(v.name));
    langCode = chosenVoice ? chosenVoice.lang : 'hi-IN';
  } else {
    // 1. Natural Indian English
    chosenVoice = liveVoices.find(v => (v.lang === 'en-IN' || /neerja|prabhat|india/i.test(v.name)) && isNatural(v));
    if (!chosenVoice) chosenVoice = liveVoices.find(v => v.lang === 'en-IN' || /india/i.test(v.name));
    if (!chosenVoice) chosenVoice = liveVoices.find(v => v.lang.startsWith('en'));
    langCode = chosenVoice ? chosenVoice.lang : 'en-IN';
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = langCode;
  if (chosenVoice) {
    utterance.voice = chosenVoice;
  }

  // Crisp, articulate, natural cadence
  utterance.rate = 0.94;
  utterance.pitch = 1.0;

  const parentCard = triggerBtn ? triggerBtn.closest('.thought-pillar-card') : null;
  const eqBars = parentCard ? parentCard.querySelector('.audio-equalizer-bars') : null;

  if (triggerBtn) {
    activeSpeakBtn = triggerBtn;
    triggerBtn.innerHTML = `<span class="action-icon">⏹</span><span class="action-text">Stop</span>`;
    triggerBtn.classList.add('speaking');
    if (eqBars) eqBars.classList.add('playing');
  }

  utterance.onend = () => {
    if (triggerBtn) {
      triggerBtn.innerHTML = `<span class="action-icon">🔊</span><span class="action-text">Listen</span>`;
      triggerBtn.classList.remove('speaking');
      activeSpeakBtn = null;
    }
    if (eqBars) eqBars.classList.remove('playing');
  };

  utterance.onerror = () => {
    if (triggerBtn) {
      triggerBtn.innerHTML = `<span class="action-icon">🔊</span><span class="action-text">Listen</span>`;
      triggerBtn.classList.remove('speaking');
      activeSpeakBtn = null;
    }
    if (eqBars) eqBars.classList.remove('playing');
  };

  window.speechSynthesis.speak(utterance);
}

// SIRI FLUID CHROMATIC LIVING ORB
let triggerSiriPulse = null;

function initSiriOrb() {
  const canvas = document.getElementById('siri-orb-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = 72;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = size + 'px';
  canvas.style.height = size + 'px';
  ctx.scale(dpr, dpr);

  let step = 0;
  let pulseScale = 1.0;
  let targetPulse = 1.0;
  let rippleRadius = 0;
  let rippleAlpha = 0;
  let isHovered = false;
  let speedMultiplier = 1.0;

  triggerSiriPulse = function() {
    targetPulse = 1.25;
    rippleRadius = 18;
    rippleAlpha = 0.95;
    speedMultiplier = 3.0;
    setTimeout(() => {
      targetPulse = 1.0;
    }, 180);
  };

  canvas.style.cursor = 'pointer';
  canvas.title = 'Click Siri Orb to Draw 3 New Thoughts!';

  const handleShuffle = () => {
    triggerSiriPulse();
    shuffleThoughtsWithParticles();
  };

  canvas.addEventListener('click', handleShuffle);
  const hintEl = document.querySelector('.siri-orb-tap-hint');
  if (hintEl) {
    hintEl.style.cursor = 'pointer';
    hintEl.addEventListener('click', handleShuffle);
  }

  canvas.addEventListener('mouseenter', () => {
    isHovered = true;
  });
  canvas.addEventListener('mouseleave', () => {
    isHovered = false;
  });

  function renderOrb() {
    ctx.clearRect(0, 0, size, size);

    const centerX = size / 2;
    const centerY = size / 2;

    if (speedMultiplier > 1.0) {
      speedMultiplier = Math.max(1.0, speedMultiplier - 0.04);
    }
    step += (isHovered ? 0.05 : 0.028) * speedMultiplier;

    pulseScale += (targetPulse - pulseScale) * 0.18;
    const baseRadius = (22 + Math.sin(step * 1.6) * 1.8) * pulseScale;

    // Shockwave Ripple on Click
    if (rippleAlpha > 0.01) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, rippleRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 160, 0, ${rippleAlpha})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(centerX, centerY, rippleRadius * 1.15, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(216, 27, 96, ${rippleAlpha * 0.75})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      rippleRadius += 2.5;
      rippleAlpha *= 0.92;
    }

    // Outer Ambient Glow
    const outerGlow = ctx.createRadialGradient(centerX, centerY, baseRadius * 0.3, centerX, centerY, baseRadius * 1.55);
    outerGlow.addColorStop(0, 'rgba(123, 31, 162, 0.45)');
    outerGlow.addColorStop(0.35, 'rgba(255, 0, 128, 0.35)');
    outerGlow.addColorStop(0.7, 'rgba(0, 240, 255, 0.22)');
    outerGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = outerGlow;
    ctx.beginPath();
    ctx.arc(centerX, centerY, baseRadius * 1.55, 0, Math.PI * 2);
    ctx.fill();

    // Fluid Chromatic Layers (Screen blend mode for authentic luminous glow)
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // 4 Orbiting Fluid Color Centers
    const colorCenters = [
      { r: baseRadius * 0.72, color: 'rgba(0, 240, 255, 0.88)', angle: step * 0.9, dist: 8 },
      { r: baseRadius * 0.75, color: 'rgba(255, 0, 128, 0.92)', angle: step * 1.1 + Math.PI * 0.6, dist: 9 },
      { r: baseRadius * 0.70, color: 'rgba(123, 31, 162, 0.95)', angle: step * 0.7 + Math.PI * 1.3, dist: 7.5 },
      { r: baseRadius * 0.65, color: 'rgba(255, 179, 0, 0.88)', angle: step * 1.3 + Math.PI * 1.8, dist: 9.5 }
    ];

    colorCenters.forEach(cc => {
      const ox = centerX + Math.cos(cc.angle) * cc.dist;
      const oy = centerY + Math.sin(cc.angle) * cc.dist;
      const radGrad = ctx.createRadialGradient(ox, oy, 1, ox, oy, cc.r);
      radGrad.addColorStop(0, cc.color);
      radGrad.addColorStop(0.65, cc.color.replace(/[\d\.]+\)$/, '0.35)'));
      radGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = radGrad;
      ctx.beginPath();
      ctx.arc(ox, oy, cc.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Sinusoidal Internal Chromatic Flow Waves
    for (let w = 0; w < 4; w++) {
      ctx.beginPath();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = w === 0 ? 'rgba(0, 240, 255, 0.82)' : (w === 1 ? 'rgba(255, 0, 128, 0.85)' : (w === 2 ? 'rgba(255, 179, 0, 0.85)' : 'rgba(255, 255, 255, 0.9)'));
      
      const waveFreq = 0.09 + w * 0.024;
      const wavePhase = step * (1.2 + w * 0.35);
      const waveAmp = (3.5 + w * 1.4) * pulseScale;

      for (let x = centerX - baseRadius * 0.85; x <= centerX + baseRadius * 0.85; x += 2) {
        const norm = (x - centerX) / (baseRadius * 0.85);
        const taper = Math.sqrt(Math.max(0, 1 - norm * norm));
        const y = centerY + Math.sin(x * waveFreq + wavePhase) * waveAmp * taper;

        if (x === centerX - baseRadius * 0.85) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    ctx.restore();

    // Iridescent Spherical Glass Sheen & Rim Highlight
    ctx.save();
    ctx.beginPath();
    ctx.arc(centerX, centerY, baseRadius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Specular Highlight Glint
    const glintGrad = ctx.createRadialGradient(centerX - baseRadius * 0.32, centerY - baseRadius * 0.32, 1, centerX - baseRadius * 0.32, centerY - baseRadius * 0.32, baseRadius * 0.6);
    glintGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    glintGrad.addColorStop(0.35, 'rgba(255, 255, 255, 0.35)');
    glintGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glintGrad;
    ctx.beginPath();
    ctx.arc(centerX - baseRadius * 0.32, centerY - baseRadius * 0.32, baseRadius * 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    requestAnimationFrame(renderOrb);
  }

  renderOrb();
}

/**
 * INSTASTORY STUDIO (1080x1920 CANVAS 300 DPI GENERATOR)
 * Strictly Daylight Academic Luxury (Ivory, Parchment, Purple, Gold)
 */
let activeStoryThought = null;
let activeStoryLang = 'en';
let activeStoryTheme = 'warm_amber'; // 'saraswati', 'imperial_lavender', 'warm_amber'

function initInstaStoryModal() {
  const modal = document.getElementById('instastory-modal');
  const closeBtn = document.getElementById('close-instastory-btn');
  const shareBtn = document.getElementById('share-story-btn');
  const downloadBtn = document.getElementById('download-story-btn');
  const themePills = document.querySelectorAll('.theme-choice-pill');

  if (!modal) return;

  function closeModal() {
    modal.classList.remove('active');
    if (window.lenis) window.lenis.start();
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  themePills.forEach(pill => {
    pill.addEventListener('click', () => {
      themePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeStoryTheme = pill.dataset.theme || 'warm_amber';
      generateStoryCanvas();
    });
  });

  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const canvas = document.getElementById('instastory-canvas');
      if (!canvas) return;

      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], 'ideal-study-inspiration-1080x1920.png', { type: 'image/png' });
        
        // Native mobile share sheet
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              files: [file],
              title: 'Daily Focus Inspiration — Ideal Study Library',
              text: 'Today\'s study inspiration from Ideal Study Library Nerul West 📚✨ https://idealstudylibrary.com'
            });
            showToast('📲 Shared successfully!');
            return;
          } catch (e) {
            console.log('Share canceled or fallback to download');
          }
        }

        // Desktop fallback: Download image and open WhatsApp with caption
        downloadCanvas(canvas);
        showToast('📲 Story image downloaded! Opening WhatsApp to share...');
        const shareMsg = encodeURIComponent(
          `"Today's Focus Motivation from Ideal Study Library Nerul West" 📚✨\n\nVisit: https://idealstudylibrary.com`
        );
        setTimeout(() => {
          window.open(`https://wa.me/?text=${shareMsg}`, '_blank');
        }, 600);
      }, 'image/png');
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const canvas = document.getElementById('instastory-canvas');
      if (canvas) {
        downloadCanvas(canvas);
        showToast('✓ HD 1080×1920 Story downloaded! Ready for Instagram & WhatsApp Status!');
      }
    });
  }

  // Export globally
  window.openInstaStoryModal = openInstaStoryModal;
}

function showToast(msg) {
  const toast = document.getElementById('global-copy-toast');
  const toastMsg = document.getElementById('copy-toast-msg');
  if (toast && toastMsg) {
    toastMsg.textContent = msg;
    toast.classList.add('active');
    setTimeout(() => toast.classList.remove('active'), 2800);
  }
}

export function openInstaStoryModal(thought, lang = 'en') {
  activeStoryThought = thought || currentThoughts[lang] || currentThoughts.en || TIER1_THOUGHTS.en[0];
  activeStoryLang = lang || 'en';
  const modal = document.getElementById('instastory-modal');
  if (modal) {
    modal.classList.add('active');
    if (window.lenis) window.lenis.stop();
    generateStoryCanvas();
  }
}

function downloadCanvas(canvas) {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ideal-study-${activeStoryTheme}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 250);
  }, 'image/png');
}

function generateStoryCanvas() {
  const canvas = document.getElementById('instastory-canvas');
  if (!canvas) return;

  const thought = activeStoryThought || currentThoughts.en || TIER1_THOUGHTS.en[0];

  const ctx = canvas.getContext('2d');
  const W = 1080;
  const H = 1920;
  canvas.width = W;
  canvas.height = H;

  // 1. DISTINCT, VIBRANT DAYLIGHT THEMES
  let primaryColor = '#4A148C';
  let goldAccent = '#FFA000';
  let quoteColor = '#1A0A2A';
  let cardBg = '#FFFFFF';
  let crownColor = '#FFA000';
  let themeName = 'WARM AMBER DESK-LAMP';

  if (activeStoryTheme === 'saraswati') {
    // Theme 2: Saraswati Wisdom (Sacred Sandalwood, Emerald & Saffron Gold)
    themeName = 'SARASWATI WISDOM • MAHAVIDYA';
    primaryColor = '#1B5E20'; // Sacred Emerald
    goldAccent = '#FF8F00';   // Saffron Gold
    quoteColor = '#0D1B2A';   // Deep Vedic Navy
    cardBg = '#FFFFFF';
    crownColor = '#2E7D32';

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#FFFDE7');
    bg.addColorStop(0.45, '#FFF8E1');
    bg.addColorStop(1, '#E8F5E9');
    ctx.fillStyle = bg;
  } else if (activeStoryTheme === 'imperial_lavender') {
    // Theme 3: Imperial Lavender (Royal Purple & Amethyst Frost)
    themeName = 'IMPERIAL LAVENDER • TOP RANK';
    primaryColor = '#4A148C'; // Imperial Purple
    goldAccent = '#FFD54F';   // Platinum Gold
    quoteColor = '#2A0845';   // Deep Royal Violet
    cardBg = '#FAFAFF';
    crownColor = '#4A148C';

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#F3E8FF');
    bg.addColorStop(0.45, '#EDE7F6');
    bg.addColorStop(1, '#E1BEE7');
    ctx.fillStyle = bg;
  } else {
    // Theme 1: Warm Amber Desk-Lamp (Warm Golden Amber Scholar)
    themeName = 'WARM AMBER DESK-LAMP • DEEP FOCUS';
    primaryColor = '#3E2723'; // Deep Warm Mahogany
    goldAccent = '#FFA000';   // Wisdom Gold
    quoteColor = '#212121';   // Warm Charcoal
    cardBg = '#FFFFFA';
    crownColor = '#FFA000';

    const bg = ctx.createRadialGradient(W / 2, H * 0.45, 120, W / 2, H * 0.45, 950);
    bg.addColorStop(0, '#FFF8E1');
    bg.addColorStop(0.55, '#FFECB3');
    bg.addColorStop(1, '#FFE082');
    ctx.fillStyle = bg;
  }
  ctx.fillRect(0, 0, W, H);

  // Elegant Dual Border
  ctx.strokeStyle = goldAccent;
  ctx.lineWidth = 16;
  ctx.strokeRect(50, 50, W - 100, H - 100);

  ctx.strokeStyle = primaryColor;
  ctx.lineWidth = 4;
  ctx.strokeRect(72, 72, W - 144, H - 144);

  // Header Brand
  ctx.fillStyle = primaryColor;
  ctx.font = 'bold 38px "Playfair Display", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('🏛️ IDEAL STUDY LIBRARY', W / 2, 165);

  ctx.fillStyle = goldAccent;
  ctx.font = 'bold 22px "Inter", sans-serif';
  ctx.fillText('NERUL WEST, NAVI MUMBAI • 24/7 SILENT DESKS', W / 2, 212);

  // Central Card Frame
  ctx.fillStyle = cardBg;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.14)';
  ctx.shadowBlur = 45;
  ctx.shadowOffsetY = 22;
  roundRect(ctx, 100, 310, W - 200, 1140, 36);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Card Top Crown Banner
  ctx.fillStyle = crownColor;
  roundRect(ctx, 100, 310, W - 200, 18, [36, 36, 0, 0]);
  ctx.fill();

  // Language & Theme Badge Pill
  ctx.fillStyle = primaryColor;
  ctx.font = 'bold 24px "Inter", sans-serif';
  const langLabel = activeStoryLang === 'mr' ? 'MARATHI ORACLE' : (activeStoryLang === 'hi' ? 'HINDI ORACLE' : 'DAILY MOTIVATION');
  ctx.fillText(`✨ ${langLabel} • ${themeName} ✨`, W / 2, 410);

  // Large Quote Glyphs
  ctx.fillStyle = goldAccent;
  ctx.font = 'bold 150px "Playfair Display", serif';
  ctx.fillText('“', 220, 550);

  // Wrap Quote Text with Devanagari Ligature Protection
  const quoteText = thought.thought || thought.text || thought.quote || '';
  ctx.fillStyle = quoteColor;
  const isDevanagari = activeStoryLang === 'hi' || activeStoryLang === 'mr';
  ctx.font = isDevanagari 
    ? '600 48px "Noto Sans Devanagari", sans-serif'
    : 'italic 500 46px "Playfair Display", Georgia, serif';
  
  wrapText(ctx, quoteText, W / 2, 630, W - 300, 74);

  // Attribution
  ctx.fillStyle = primaryColor;
  ctx.font = 'bold 34px "Inter", sans-serif';
  const author = `— ${thought.attribution || thought.author || 'Anonymous'} (${thought.theme || 'Focus'})`;
  ctx.fillText(author, W / 2, 1310);

  // Footer Divider Line
  ctx.strokeStyle = goldAccent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(250, 1530);
  ctx.lineTo(W - 250, 1530);
  ctx.stroke();

  // Footer Tagline & Contact
  ctx.fillStyle = '#4A3B5A';
  ctx.font = '600 24px "Inter", sans-serif';
  ctx.fillText('Chandrai Arcade, 2nd Floor, Nerul West • 120s from Station', W / 2, 1590);

  ctx.fillStyle = primaryColor;
  ctx.font = 'bold 26px "Inter", sans-serif';
  ctx.fillText('WhatsApp: +91 84520 98352 | Reception: 080838 59535', W / 2, 1640);
}

function roundRect(ctx, x, y, width, height, radii) {
  let [rTopLeft, rTopRight, rBottomRight, rBottomLeft] = Array.isArray(radii) ? radii : [radii, radii, radii, radii];
  ctx.beginPath();
  ctx.moveTo(x + rTopLeft, y);
  ctx.lineTo(x + width - rTopRight, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + rTopRight);
  ctx.lineTo(x + width, y + height - rBottomRight);
  ctx.quadraticCurveTo(x + width, y + height, x + width - rBottomRight, y + height);
  ctx.lineTo(x + rBottomLeft, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - rBottomLeft);
  ctx.lineTo(x, y + rTopLeft);
  ctx.quadraticCurveTo(x, y, x + rTopLeft, y);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  // Use Intl.Segmenter to preserve Devanagari word & matra integrity
  const segmenter = new Intl.Segmenter('mr', { granularity: 'word' });
  const words = Array.from(segmenter.segment(text)).map(s => s.segment);
  let line = '';

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n];
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0 && words[n].trim() !== '') {
      ctx.fillText(line, x, y);
      line = words[n];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, y);
}
