/**
 * IDEAL STUDY LIBRARY — ALPHA CONCENTRATION & FOCUS BOOSTER STUDIO
 * 100% Native Web Audio API Procedural Synthesizer (Zero Assets, Zero Lag)
 * Features:
 *  1. Binaural Alpha (10Hz) & Beta (18Hz) Brainwave Audio Generator
 *  2. Pink Noise / Rainfall Masking Synthesizer
 *  3. Interactive 4-7-8 & Box Breathing Visualizer (Exam Anxiety Reset)
 *  4. Trataka (त्रोटक) Optical Concentration Trainer
 *  5. 25-Min Deep Focus Lock Sprint
 */

let audioCtx = null;
let activeAudioType = null;
let masterGain = null;
let activeNodes = [];
let breathingTimer = null;
let tratakTimer = null;

export function initConcentrationBooster() {
  const openBtn = document.getElementById('open-zen-focus-btn');
  const modal = document.getElementById('zen-focus-modal');
  const closeBtn = document.getElementById('close-zen-focus-modal-btn');
  const backdrop = document.getElementById('zen-focus-backdrop');

  if (!modal) return;

  function openModal() {
    modal.classList.add('active');
    if (backdrop) backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (window.lenis) window.lenis.stop();
  }

  function closeModal() {
    modal.classList.remove('active');
    if (backdrop) backdrop.classList.remove('active');
    document.body.style.overflow = '';
    if (window.lenis) window.lenis.start();
    stopBreathingExercise();
    stopTratakExercise();
  }

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  // Tab switching within the Zen Studio
  const tabs = modal.querySelectorAll('.zen-tab-btn');
  const panels = modal.querySelectorAll('.zen-tab-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const targetId = tab.dataset.target;
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add('active');

      if (targetId === 'zen-panel-breathing') {
        startBreathingExercise();
      } else {
        stopBreathingExercise();
      }

      if (targetId === 'zen-panel-tratak') {
        initTratakTrainer();
      } else {
        stopTratakExercise();
      }
    });
  });

  initBrainwaveControls(modal);
  initBreathingEngine(modal);
  initTratakEngine(modal);
  initQuickSprint(modal);
}

// ---------------------------------------------------------------------
// 1. WEB AUDIO API PROCEDURAL BINAURAL & RAIN SYNTHESIZER
// ---------------------------------------------------------------------
function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function stopCurrentAudio() {
  activeNodes.forEach(node => {
    try {
      if (node.stop) node.stop();
      if (node.disconnect) node.disconnect();
    } catch (_) {}
  });
  activeNodes = [];
  activeAudioType = null;

  document.querySelectorAll('.zen-sound-card').forEach(c => {
    c.classList.remove('playing');
    const playBtn = c.querySelector('.zen-play-btn');
    if (playBtn) playBtn.textContent = '▶ Play';
  });

  const visualizerCanvas = document.getElementById('zen-audio-visualizer');
  if (visualizerCanvas) {
    const ctx = visualizerCanvas.getContext('2d');
    ctx.clearRect(0, 0, visualizerCanvas.width, visualizerCanvas.height);
  }
}

function playBinauralBeats(carrierFreq, beatFreq, typeName) {
  const ctx = getAudioContext();
  stopCurrentAudio();
  activeAudioType = typeName;

  // Dual stereo channel merger for true binaural entrainment
  const merger = ctx.createChannelMerger(2);

  // Left ear oscillator
  const oscL = ctx.createOscillator();
  oscL.type = 'sine';
  oscL.frequency.setValueAtTime(carrierFreq, ctx.currentTime);
  const gainL = ctx.createGain();
  gainL.gain.setValueAtTime(0.5, ctx.currentTime);
  oscL.connect(gainL);
  gainL.connect(merger, 0, 0); // channel 0 = Left

  // Right ear oscillator (Carrier + Beat frequency)
  const oscR = ctx.createOscillator();
  oscR.type = 'sine';
  oscR.frequency.setValueAtTime(carrierFreq + beatFreq, ctx.currentTime);
  const gainR = ctx.createGain();
  gainR.gain.setValueAtTime(0.5, ctx.currentTime);
  oscR.connect(gainR);
  gainR.connect(merger, 0, 1); // channel 1 = Right

  merger.connect(masterGain);

  oscL.start();
  oscR.start();

  activeNodes = [oscL, oscR, gainL, gainR, merger];
  startVisualizerAnimation();
}

function playPinkRain() {
  const ctx = getAudioContext();
  stopCurrentAudio();
  activeAudioType = 'rain';

  // Procedural Pink Noise Buffer (5 seconds looping)
  const bufferSize = ctx.sampleRate * 4;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);

  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
    output[i] *= 0.11;
    b6 = white * 0.115926;
  }

  const whiteNoise = ctx.createBufferSource();
  whiteNoise.buffer = noiseBuffer;
  whiteNoise.loop = true;

  // Gentle low-pass filter to simulate rain hitting library glass window
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(800, ctx.currentTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.45, ctx.currentTime);

  whiteNoise.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);

  whiteNoise.start();
  activeNodes = [whiteNoise, filter, gain];
  startVisualizerAnimation();
}

function initBrainwaveControls(modal) {
  const alphaCard = modal.querySelector('[data-sound="alpha"]');
  const betaCard = modal.querySelector('[data-sound="beta"]');
  const rainCard = modal.querySelector('[data-sound="rain"]');
  const volumeSlider = modal.querySelector('#zen-volume-slider');
  const stopAllBtn = modal.querySelector('#zen-stop-all-btn');

  function bindCard(card, playerFn, typeName) {
    if (!card) return;
    const playBtn = card.querySelector('.zen-play-btn');
    if (!playBtn) return;

    playBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (activeAudioType === typeName) {
        stopCurrentAudio();
      } else {
        playerFn();
        card.classList.add('playing');
        playBtn.textContent = '⏹ Stop';
      }
    });
  }

  // 10Hz Alpha: 200Hz carrier + 10Hz beat
  bindCard(alphaCard, () => playBinauralBeats(200, 10, 'alpha'), 'alpha');
  // 18Hz Beta: 220Hz carrier + 18Hz beat
  bindCard(betaCard, () => playBinauralBeats(220, 18, 'beta'), 'beta');
  // Pink Rainfall
  bindCard(rainCard, playPinkRain, 'rain');

  if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => {
      if (masterGain && audioCtx) {
        masterGain.gain.setValueAtTime(parseFloat(e.target.value), audioCtx.currentTime);
      }
    });
  }

  if (stopAllBtn) {
    stopAllBtn.addEventListener('click', stopCurrentAudio);
  }
}

function startVisualizerAnimation() {
  const canvas = document.getElementById('zen-audio-visualizer');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let frame = 0;

  function renderWave() {
    if (!activeAudioType) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.lineWidth = 2.5;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
    grad.addColorStop(0, '#FFA000');
    grad.addColorStop(0.5, '#D81B60');
    grad.addColorStop(1, '#7C3AED');
    ctx.strokeStyle = grad;

    const mid = canvas.height / 2;
    for (let x = 0; x < canvas.width; x++) {
      const freq = activeAudioType === 'alpha' ? 0.035 : (activeAudioType === 'beta' ? 0.065 : 0.02);
      const amp = activeAudioType === 'rain' ? Math.random() * 8 + 3 : Math.sin(frame * 0.08) * 10 + 12;
      const y = mid + Math.sin(x * freq + frame * 0.06) * amp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    frame++;
    requestAnimationFrame(renderWave);
  }

  renderWave();
}

// ---------------------------------------------------------------------
// 2. INTERACTIVE 4-7-8 & BOX BREATHING ENGINE (ANXIETY BUSTER)
// ---------------------------------------------------------------------
function initBreathingEngine(modal) {
  const breathingPills = modal.querySelectorAll('.breathing-mode-pill');
  let mode = '478'; // '478' or 'box'

  breathingPills.forEach(pill => {
    pill.addEventListener('click', () => {
      breathingPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      mode = pill.dataset.mode;
      startBreathingExercise(mode);
    });
  });
}

function startBreathingExercise(mode = '478') {
  stopBreathingExercise();
  const circle = document.getElementById('breathing-glow-circle');
  const label = document.getElementById('zen-breathing-phase-label') || document.getElementById('breathing-phase-label');
  const countdown = document.getElementById('breathing-countdown');
  const desc = document.getElementById('breathing-phase-desc');

  if (!circle || !label || !countdown) return;

  const steps478 = [
    { name: "Inhale (Deeply through nose)", duration: 4, scale: 1.45, color: "#FFA000", desc: "Filling lungs with fresh oxygenated blood" },
    { name: "Hold Breath (Retain calmly)", duration: 7, scale: 1.45, color: "#9C27B0", desc: "Allows oxygen to saturate brain cells" },
    { name: "Exhale (Gently through mouth)", duration: 8, scale: 1.0, color: "#2563EB", desc: "Activates parasympathetic vagus nerve" }
  ];

  const stepsBox = [
    { name: "Inhale (4 Seconds)", duration: 4, scale: 1.4, color: "#FFA000", desc: "Fill abdomen steadily" },
    { name: "Hold (4 Seconds)", duration: 4, scale: 1.4, color: "#9C27B0", desc: "Retain still and calm" },
    { name: "Exhale (4 Seconds)", duration: 4, scale: 1.0, color: "#2563EB", desc: "Release all stress" },
    { name: "Hold (4 Seconds)", duration: 4, scale: 1.0, color: "#00C853", desc: "Neutral stillness" }
  ];

  const currentSteps = mode === 'box' ? stepsBox : steps478;
  let stepIdx = 0;
  let secLeft = currentSteps[0].duration;

  function runPhase() {
    const s = currentSteps[stepIdx];
    label.textContent = s.name;
    label.style.color = s.color;
    countdown.textContent = secLeft;
    if (desc) desc.textContent = s.desc;

    circle.style.transition = `transform ${secLeft}s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.8s ease`;
    circle.style.transform = `scale(${s.scale})`;
    circle.style.boxShadow = `0 0 40px ${s.color}66, inset 0 0 20px ${s.color}44`;

    breathingTimer = setInterval(() => {
      secLeft--;
      countdown.textContent = secLeft;

      if (secLeft <= 0) {
        clearInterval(breathingTimer);
        stepIdx = (stepIdx + 1) % currentSteps.length;
        secLeft = currentSteps[stepIdx].duration;
        runPhase();
      }
    }, 1000);
  }

  runPhase();
}

function stopBreathingExercise() {
  if (breathingTimer) {
    clearInterval(breathingTimer);
    breathingTimer = null;
  }
}

// ---------------------------------------------------------------------
// 3. TRATAKA (त्रोटक) OPTICAL CONCENTRATION TRAINER
// ---------------------------------------------------------------------
function initTratakEngine(modal) {
  const startBtn = modal.querySelector('#start-tratak-btn');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      startTratakExercise();
    });
  }
}

function initTratakTrainer() {
  const timerEl = document.getElementById('tratak-timer-display');
  if (timerEl) timerEl.textContent = '01:00';
}

function startTratakExercise() {
  stopTratakExercise();
  const timerEl = document.getElementById('tratak-timer-display');
  const flameEl = document.getElementById('tratak-golden-dot');
  const statusEl = document.getElementById('tratak-status-label');
  const startBtn = document.getElementById('start-tratak-btn');

  if (!timerEl || !flameEl) return;

  let timeLeft = 60;
  if (startBtn) startBtn.style.display = 'none';
  if (statusEl) statusEl.textContent = '👀 Keep gaze fixed on the golden center. Blink only if necessary.';
  flameEl.classList.add('tratak-active');

  tratakTimer = setInterval(() => {
    timeLeft--;
    const mins = Math.floor(timeLeft / 60);
    const secs = (timeLeft % 60).toString().padStart(2, '0');
    timerEl.textContent = `0${mins}:${secs}`;

    if (timeLeft <= 0) {
      clearInterval(tratakTimer);
      tratakTimer = null;
      flameEl.classList.remove('tratak-active');
      if (statusEl) statusEl.innerHTML = '✨ <strong>Exercise Complete!</strong> Gently close eyes for 10 seconds. Your optical focus is now sharpened for reading!';
      if (startBtn) {
        startBtn.style.display = 'inline-flex';
        startBtn.textContent = '🔄 Repeat 60s Session';
      }
      // Play soft completion bell
      playCompletionChime();
    }
  }, 1000);
}

function stopTratakExercise() {
  if (tratakTimer) {
    clearInterval(tratakTimer);
    tratakTimer = null;
  }
  const flameEl = document.getElementById('tratak-golden-dot');
  if (flameEl) flameEl.classList.remove('tratak-active');
  const startBtn = document.getElementById('start-tratak-btn');
  if (startBtn) startBtn.style.display = 'inline-flex';
}

function playCompletionChime() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(528, ctx.currentTime); // 528Hz Solfeggio Love frequency
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.2);
  } catch (_) {}
}

// ---------------------------------------------------------------------
// 4. 25-MIN QUICK SPRINT LAUNCHER
// ---------------------------------------------------------------------
function initQuickSprint(modal) {
  const sprintBtn = modal.querySelector('#launch-sprint-btn');
  if (sprintBtn) {
    sprintBtn.addEventListener('click', () => {
      // Close Zen studio and open pomodoro timer with preset
      const closeBtn = document.getElementById('close-zen-focus-modal-btn');
      if (closeBtn) closeBtn.click();

      const timerNavBtn = document.getElementById('open-focus-timer-btn');
      if (timerNavBtn) timerNavBtn.click();
    });
  }
}
