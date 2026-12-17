/**
 * IDEAL STUDY LIBRARY — CUBICLE FOCUS TIMER (50/10 POMODORO)
 * 100% Client-Side in localStorage — Zero Student Logins Required
 */

import { ApiBridge } from './api-bridge.js';

let timerSeconds = 50 * 60; // 50 mins default
let timerInterval = null;
let isRunning = false;
let isBreak = false;

function playTone(freq = 432) {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.3, audioCtx.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.5);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 1.5);
  } catch (e) {
    console.warn(e);
  }
}

export function initFocusTimer() {
  const triggerBtn = document.getElementById('open-focus-timer-btn');
  const modal = document.getElementById('focus-timer-modal');
  const closeBtn = document.getElementById('close-focus-timer-btn');
  const display = document.getElementById('timer-time-display');
  const startPauseBtn = document.getElementById('timer-start-pause-btn');
  const resetBtn = document.getElementById('timer-reset-btn');
  const modePills = document.querySelectorAll('.timer-mode-pill');
  const exportStreakBtn = document.getElementById('export-streak-story-btn');

  if (!modal) return;

  function updateDisplay() {
    const mins = Math.floor(timerSeconds / 60);
    const secs = timerSeconds % 60;
    if (display) {
      display.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
  }

  function tick() {
    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      isRunning = false;
      playTone(432);
      if (typeof window.fireScholarConfetti === 'function') {
        window.fireScholarConfetti();
      }

      if (!isBreak) {
        // Increment streak in localStorage
        const streak = parseInt(localStorage.getItem('ideal_pomodoro_streak') || '0', 10) + 1;
        localStorage.setItem('ideal_pomodoro_streak', streak.toString());
        ApiBridge.trackEvent('pomodoro_sessions');
        alert('🎉 50-Minute Focus Session Completed! Time for a 10-minute rejuvenation break with RO water.');
        setMode(10, true);
      } else {
        alert('☕ Break finished! Ready to resume deep focus?');
        setMode(50, false);
      }
      return;
    }
    timerSeconds--;
    updateDisplay();
  }

  function setMode(mins, breakMode = false) {
    clearInterval(timerInterval);
    isRunning = false;
    isBreak = breakMode;
    timerSeconds = mins * 60;
    if (startPauseBtn) startPauseBtn.textContent = '▶ Start Session';
    updateDisplay();
  }

  if (triggerBtn) {
    triggerBtn.addEventListener('click', () => {
      modal.classList.add('active');
      updateStreakBadge();
      if (window.lenis) window.lenis.stop();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
      if (window.lenis) window.lenis.start();
    });
  }

  if (startPauseBtn) {
    startPauseBtn.addEventListener('click', () => {
      if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        startPauseBtn.textContent = '▶ Resume';
      } else {
        timerInterval = setInterval(tick, 1000);
        isRunning = true;
        startPauseBtn.textContent = '⏸ Pause';
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      setMode(isBreak ? 10 : 50, isBreak);
    });
  }

  modePills.forEach(pill => {
    pill.addEventListener('click', () => {
      modePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const mins = parseInt(pill.dataset.mins, 10);
      setMode(mins, mins === 10);
    });
  });

  if (exportStreakBtn) {
    exportStreakBtn.addEventListener('click', () => {
      exportWeeklyStreakStory();
    });
  }

  updateDisplay();
}

function updateStreakBadge() {
  const badge = document.getElementById('timer-streak-count');
  if (badge) {
    const streak = localStorage.getItem('ideal_pomodoro_streak') || '0';
    badge.textContent = `${streak} Sessions Completed`;
  }
}

function exportWeeklyStreakStory() {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  const streak = localStorage.getItem('ideal_pomodoro_streak') || '12';

  // Warm Amber / Ivory Background
  const grad = ctx.createLinearGradient(0, 0, 1080, 1920);
  grad.addColorStop(0, '#FAF5FF');
  grad.addColorStop(0.5, '#FFF8E1');
  grad.addColorStop(1, '#FAF5FF');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1920);

  // Border
  ctx.strokeStyle = '#FFA000';
  ctx.lineWidth = 12;
  ctx.strokeRect(40, 40, 1000, 1840);

  // Brand Header
  ctx.fillStyle = '#4A148C';
  ctx.font = 'bold 42px "Playfair Display", serif';
  ctx.textAlign = 'center';
  ctx.fillText('🏛️ IDEAL STUDY LIBRARY', 540, 180);
  ctx.fillStyle = '#FFA000';
  ctx.font = 'bold 24px "Inter", sans-serif';
  ctx.fillText('NERUL WEST • SANCTUARY OF ACHIEVERS', 540, 230);

  // Focus Trophy Card
  ctx.fillStyle = '#FFF';
  ctx.shadowColor = 'rgba(74, 20, 140, 0.2)';
  ctx.shadowBlur = 40;
  ctx.fillRect(100, 360, 880, 1100);
  ctx.shadowColor = 'transparent';

  ctx.fillStyle = '#FFA000';
  ctx.fillRect(100, 360, 880, 16);

  ctx.font = '100px "Inter", sans-serif';
  ctx.fillText('🔥', 540, 560);

  ctx.fillStyle = '#4A148C';
  ctx.font = 'bold 120px "Playfair Display", serif';
  ctx.fillText(`${streak}`, 540, 740);

  ctx.fillStyle = '#7B1FA2';
  ctx.font = 'bold 42px "Inter", sans-serif';
  ctx.fillText('DEEP FOCUS SESSIONS', 540, 820);

  ctx.fillStyle = '#4A3B5A';
  ctx.font = '500 32px "Inter", sans-serif';
  ctx.fillText('Dedicated exam preparation in Nerul West', 540, 920);
  ctx.fillText('Zero distractions. 100% commitment.', 540, 970);

  // Footer Tagline
  ctx.fillStyle = '#4A148C';
  ctx.font = '600 28px "Inter", sans-serif';
  ctx.fillText('Chandrai Arcade, 2nd Floor, Nerul West', 540, 1640);
  ctx.fillStyle = '#D81B60';
  ctx.fillText('WhatsApp: +91 84520 98352', 540, 1700);

  canvas.toBlob(async (blob) => {
    const file = new File([blob], 'ideal-study-focus-streak.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: 'My Study Streak @ Ideal Study Library',
          text: `Crushed ${streak} deep focus sessions at Ideal Study Library Nerul West! 📚🔥`
        });
        return;
      } catch (e) {}
    }
    const a = document.createElement('a');
    a.download = 'study-streak-1080x1920.png';
    a.href = canvas.toDataURL('image/png');
    a.click();
  });
}
