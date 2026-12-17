import confetti from 'canvas-confetti';
import { ApiBridge } from './api-bridge.js';

let audioCtx = null;

function play432HzChime() {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(432, audioCtx.currentTime); // 432 Hz Sacred Frequency

    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.25, audioCtx.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.8);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 1.8);
  } catch (e) {
    console.warn('Web Audio chime not available:', e);
  }
}

export function initSparkTransformer() {
  const triggerBtn = document.getElementById('ignite-spark-btn');
  const modal = document.getElementById('spark-modal');
  const closeBtn = document.getElementById('close-spark-modal-btn');
  const startBreathingBtn = document.getElementById('start-breathing-btn');
  const affirmationText = document.getElementById('spark-affirmation-text');

  if (!triggerBtn || !modal) return;

  const AFFIRMATIONS = [
    "Your hard work today is building the foundation of tomorrow's victory. Take a breath.",
    "You didn't come this far to only come this far. One focused chapter at a time.",
    "Every single hour of silent focus at your desk is an investment in your dream rank.",
    "The pain of discipline is temporary. The regret of quitting lasts forever. You've got this!",
    "Nerul West's quietest desks are holding tomorrow's greatest officers, doctors, and leaders."
  ];

  triggerBtn.addEventListener('click', () => {
    // 1. Play 432 Hz Chime
    play432HzChime();

    // 2. Confetti Blast
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#FFA000', '#FFD54F', '#4A148C', '#D81B60']
    });

    // 3. Track in analytics
    ApiBridge.trackEvent('spark_ignited');

    // 4. Random affirmation
    if (affirmationText) {
      const idx = Math.floor(Math.random() * AFFIRMATIONS.length);
      affirmationText.textContent = `"${AFFIRMATIONS[idx]}"`;
    }

    modal.classList.add('active');
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
      stopBreathingRitual();
    });
  }

  if (startBreathingBtn) {
    startBreathingBtn.addEventListener('click', () => {
      startBreathingRitual();
    });
  }
}

let breathingInterval = null;

function startBreathingRitual() {
  const lotusCircle = document.getElementById('breathing-lotus-circle');
  const phaseLabel = document.getElementById('breathing-phase-label');
  const timerCount = document.getElementById('breathing-timer-count');
  const startBtn = document.getElementById('start-breathing-btn');

  if (startBtn) startBtn.style.display = 'none';

  let totalSeconds = 60;
  let phaseStep = 0; // 0: Inhale (4s), 1: Hold (4s), 2: Exhale (4s), 3: Hold (4s)
  let stageTimer = 4;

  const stages = [
    { text: "🌬️ Inhale deeply...", class: "expand", chime: true },
    { text: "🧘 Hold gently...", class: "expand", chime: false },
    { text: "🍃 Exhale slowly...", class: "shrink", chime: true },
    { text: "✨ Stillness & calm...", class: "shrink", chime: false }
  ];

  function tick() {
    if (totalSeconds <= 0) {
      clearInterval(breathingInterval);
      if (phaseLabel) phaseLabel.textContent = "🎉 Mind Reset Complete! Return to your study with renewed clarity.";
      if (timerCount) timerCount.textContent = "00";
      if (lotusCircle) lotusCircle.className = "breathing-lotus-circle";
      if (startBtn) {
        startBtn.textContent = "🔁 Repeat Reset (60s)";
        startBtn.style.display = 'inline-flex';
      }
      play432HzChime();
      return;
    }

    if (stageTimer <= 0) {
      phaseStep = (phaseStep + 1) % 4;
      stageTimer = 4;
      if (stages[phaseStep].chime) play432HzChime();
    }

    const currentStage = stages[phaseStep];
    if (phaseLabel) phaseLabel.textContent = `${currentStage.text} (${stageTimer}s)`;
    if (lotusCircle) lotusCircle.className = `breathing-lotus-circle ${currentStage.class}`;
    if (timerCount) timerCount.textContent = totalSeconds.toString().padStart(2, '0');

    stageTimer--;
    totalSeconds--;
  }

  tick();
  clearInterval(breathingInterval);
  breathingInterval = setInterval(tick, 1000);
}

function stopBreathingRitual() {
  if (breathingInterval) {
    clearInterval(breathingInterval);
    breathingInterval = null;
  }
}
