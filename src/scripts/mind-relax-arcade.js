/**
 * IDEAL STUDY LIBRARY — SCHOLAR MIND RELAX & MEMORY ARCADE
 * 3 Zero-Distraction Cognitive Reset Games with Permanent Browser Memory (localStorage)
 * Games:
 *  1. 🧩 Neuro-Memory Matrix (Working Memory & Dual Recall)
 *  2. 🎈 Zen Bubble Stress Buster (Instant Dopamine Reset & Affirmations)
 *  3. ⚡ 60-Second Rapid Reflex (Math & Logic Mental Sharpness)
 */

import { ZenChessGame } from './zen-chess.js';
import { TensionPaperTossGame } from './tension-toss.js';
import { TicTacToeRoyaleGame } from './tictactoe-royale.js';

let audioCtx = null;

function getSoundCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, duration = 0.2, type = 'sine', gainVal = 0.08) {
  try {
    const ctx = getSoundCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (_) {}
}

export function initMindRelaxArcade() {
  const arcadeSection = document.getElementById('mind-relax-arcade');
  if (!arcadeSection) return;

  // Category Filtering (All / Multiplayer / Single Player)
  const filterPills = arcadeSection.querySelectorAll('.arcade-filter-pill');
  const tabs = arcadeSection.querySelectorAll('.arcade-tab-btn');
  const panels = arcadeSection.querySelectorAll('.arcade-game-panel');

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const cat = pill.dataset.filter;

      let firstVisibleTab = null;
      tabs.forEach(tab => {
        const tabCat = tab.dataset.category;
        if (cat === 'all' || tabCat === cat) {
          tab.style.display = 'inline-flex';
          if (!firstVisibleTab) firstVisibleTab = tab;
        } else {
          tab.style.display = 'none';
        }
      });

      // Switch to first visible tab if active one is hidden
      const activeTab = arcadeSection.querySelector('.arcade-tab-btn.active');
      if (activeTab && activeTab.style.display === 'none' && firstVisibleTab) {
        firstVisibleTab.click();
      }
    });
  });

  // Tab switching between games
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const targetId = tab.dataset.game;
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
        // Trigger canvas resize or re-render if needed
        window.dispatchEvent(new Event('resize'));
      }
    });
  });

  updateArcadeStats();

  // Initialize New High-Intelligence Games
  const chessContainer = document.getElementById('game-panel-chess');
  if (chessContainer) {
    const chessGame = new ZenChessGame(chessContainer);
    chessGame.init();
    window.zenChessGame = chessGame;
  }

  const tossContainer = document.getElementById('game-panel-toss');
  if (tossContainer) {
    const tossGame = new TensionPaperTossGame(tossContainer);
    tossGame.init();
    window.tensionTossGame = tossGame;
  }

  const tttContainer = document.getElementById('game-panel-ttt');
  if (tttContainer) {
    const tttGame = new TicTacToeRoyaleGame(tttContainer);
    tttGame.init();
    window.tttRoyaleGame = tttGame;
  }

  // Initialize Original Games
  initMemoryMatrixGame();
  initBubbleStressGame();
  initSpeedMathGame();
}

function updateArcadeStats() {
  const highMemoryEl = document.getElementById('stat-memory-highscore');
  const bubblesPoppedEl = document.getElementById('stat-bubbles-popped');
  const mathHighEl = document.getElementById('stat-math-highscore');
  const resetsDoneEl = document.getElementById('stat-resets-completed');

  const highMemory = parseInt(localStorage.getItem('ideal_memory_matrix_highscore') || '0', 10);
  const bubblesPopped = parseInt(localStorage.getItem('ideal_bubbles_popped') || '0', 10);
  const mathHigh = parseInt(localStorage.getItem('ideal_speed_math_highscore') || '0', 10);
  const resetsDone = parseInt(localStorage.getItem('ideal_total_resets_completed') || '0', 10);

  if (highMemoryEl) highMemoryEl.textContent = `Level ${highMemory || 1}`;
  if (bubblesPoppedEl) bubblesPoppedEl.textContent = `${bubblesPopped} Popped`;
  if (mathHighEl) mathHighEl.textContent = `${mathHigh} Pts`;
  if (resetsDoneEl) resetsDoneEl.textContent = `${resetsDone} Sessions`;
}

function incrementResetCount() {
  const current = parseInt(localStorage.getItem('ideal_total_resets_completed') || '0', 10);
  localStorage.setItem('ideal_total_resets_completed', current + 1);
  updateArcadeStats();
}

// ---------------------------------------------------------------------
// GAME 1: NEURO-MEMORY MATRIX (WORKING MEMORY TRAINER)
// ---------------------------------------------------------------------
function initMemoryMatrixGame() {
  const startBtn = document.getElementById('matrix-start-btn');
  const gridContainer = document.getElementById('matrix-grid-container');
  const levelDisplay = document.getElementById('matrix-level-display');
  const statusDisplay = document.getElementById('matrix-status-msg');
  const highScoreDisplay = document.getElementById('matrix-highscore-badge');

  if (!gridContainer || !startBtn) return;

  const ICONS = ['📚', '💡', '🎯', '⚡', '🧠', '🔬', '🏆', '📖', '🧘'];
  const FREQS = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25, 587.33]; // C4 to D5 Pentatonic
  
  let sequence = [];
  let userStep = 0;
  let level = 1;
  let isPlayingSequence = false;
  let isGameOver = false;

  const savedHigh = parseInt(localStorage.getItem('ideal_memory_matrix_highscore') || '0', 10);
  if (highScoreDisplay) highScoreDisplay.textContent = `Best: Level ${savedHigh}`;

  // Render 9 Tiles
  gridContainer.innerHTML = ICONS.map((icon, idx) => `
    <button class="matrix-tile-btn" data-idx="${idx}" aria-label="Tile ${idx + 1}">
      <span class="matrix-tile-icon">${icon}</span>
    </button>
  `).join('');

  const tiles = gridContainer.querySelectorAll('.matrix-tile-btn');

  function flashTile(idx, duration = 400) {
    const tile = tiles[idx];
    if (!tile) return;
    tile.classList.add('flash');
    playTone(FREQS[idx], duration / 1000, 'triangle', 0.12);
    setTimeout(() => {
      tile.classList.remove('flash');
    }, duration);
  }

  async function playSequence() {
    isPlayingSequence = true;
    statusDisplay.textContent = '👀 Memorize the pattern sequence...';
    statusDisplay.style.color = '#FFA000';

    await new Promise(r => setTimeout(r, 600));

    for (let i = 0; i < sequence.length; i++) {
      flashTile(sequence[i], 380);
      await new Promise(r => setTimeout(r, 520));
    }

    isPlayingSequence = false;
    userStep = 0;
    statusDisplay.textContent = '👉 Your turn! Tap tiles in the exact order.';
    statusDisplay.style.color = '#00C853';
  }

  function startNextLevel() {
    levelDisplay.textContent = `Level ${level}`;
    // Add one random tile index (0..8)
    sequence.push(Math.floor(Math.random() * 9));
    playSequence();
  }

  startBtn.addEventListener('click', () => {
    level = 1;
    sequence = [];
    userStep = 0;
    isGameOver = false;
    startBtn.style.display = 'none';
    startNextLevel();
  });

  tiles.forEach(tile => {
    tile.addEventListener('click', () => {
      if (isPlayingSequence || sequence.length === 0 || isGameOver) return;

      const clickedIdx = parseInt(tile.dataset.idx, 10);
      flashTile(clickedIdx, 250);

      if (clickedIdx === sequence[userStep]) {
        userStep++;

        if (userStep === sequence.length) {
          // Level Completed!
          playTone(659.25, 0.25, 'sine', 0.1); // E5 win chime
          statusDisplay.textContent = '✨ Brilliant Recall! Get ready for next tile...';
          statusDisplay.style.color = '#7C3AED';
          level++;

          // Check and update Highscore
          const best = parseInt(localStorage.getItem('ideal_memory_matrix_highscore') || '0', 10);
          if (level > best) {
            localStorage.setItem('ideal_memory_matrix_highscore', level);
            if (highScoreDisplay) highScoreDisplay.textContent = `Best: Level ${level}`;
            if (typeof window.fireScholarConfetti === 'function') window.fireScholarConfetti();
          }

          setTimeout(() => {
            startNextLevel();
          }, 800);
        }
      } else {
        // Wrong tile clicked
        isGameOver = true;
        playTone(180, 0.45, 'sawtooth', 0.15); // Buzz
        statusDisplay.innerHTML = `❌ Pattern Broken at Level ${level}! <span style="font-weight: 700; color: #FFA000;">Great memory workout.</span>`;
        statusDisplay.style.color = '#D50000';
        startBtn.style.display = 'inline-flex';
        startBtn.textContent = '🔄 Play Again';

        incrementResetCount();
      }
    });
  });
}

// ---------------------------------------------------------------------
// GAME 2: ZEN BUBBLE STRESS BUSTER (INSTANT DOPAMINE RESET)
// ---------------------------------------------------------------------
function initBubbleStressGame() {
  const container = document.getElementById('bubble-arena-container');
  const stressBar = document.getElementById('bubble-stress-meter-fill');
  const stressVal = document.getElementById('bubble-stress-val');
  const statusEl = document.getElementById('bubble-status-msg');
  const resetBtn = document.getElementById('bubble-reset-btn');

  if (!container) return;

  const AFFIRMATIONS = [
    '✨ AIR 1', '🎯 100% Focus', '🧠 Sharp Mind', '❄️ Pure Calm', 
    '📚 Top Rank', '⚡ Tenacity', '🏆 Merit List', '🧘 Pin-Drop Peace',
    '💪 Consistency', '📖 Deep Retention', '🌟 Confidence', '🚀 Exam Ready',
    '🛡️ Resilient', '🌿 Anxiety Free', '🕊️ Serenity'
  ];

  let stressPercent = 100;
  let poppedThisRound = 0;
  const TOTAL_TO_POP = 15;

  function renderBubbles() {
    container.innerHTML = '';
    stressPercent = 100;
    poppedThisRound = 0;
    updateStressUI();
    if (statusEl) statusEl.textContent = 'Tap floating bubbles to pop study stress & reveal affirmations!';

    for (let i = 0; i < TOTAL_TO_POP; i++) {
      const bubble = document.createElement('div');
      bubble.className = 'zen-bubble-item';
      const text = AFFIRMATIONS[i % AFFIRMATIONS.length];
      bubble.textContent = text;

      // Random position & float delay
      const left = Math.floor(Math.random() * 80) + 8;
      const top = Math.floor(Math.random() * 75) + 10;
      const delay = (Math.random() * 2).toFixed(1);
      const size = Math.floor(Math.random() * 20) + 70; // 70px to 90px

      bubble.style.left = `${left}%`;
      bubble.style.top = `${top}%`;
      bubble.style.animationDelay = `${delay}s`;
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;

      bubble.addEventListener('click', (e) => {
        popBubble(bubble, e);
      });

      container.appendChild(bubble);
    }
  }

  function popBubble(bubble, e) {
    if (bubble.classList.contains('popped')) return;
    bubble.classList.add('popped');

    // Synthetic pop audio
    playTone(550 + Math.random() * 300, 0.08, 'sine', 0.12);

    // Floating text particle
    showFloatingAffirmation(bubble.textContent, e.clientX, e.clientY);

    poppedThisRound++;
    stressPercent = Math.max(0, Math.round(100 - (poppedThisRound / TOTAL_TO_POP) * 100));
    updateStressUI();

    // Increment permanent browser total
    const total = parseInt(localStorage.getItem('ideal_bubbles_popped') || '0', 10);
    localStorage.setItem('ideal_bubbles_popped', total + 1);
    updateArcadeStats();

    if (poppedThisRound >= TOTAL_TO_POP) {
      if (statusEl) {
        statusEl.innerHTML = '🎉 <strong>100% Stress Dissolved!</strong> Mind is fresh, light & fully recharged for your study session!';
      }
      playTone(528, 0.8, 'triangle', 0.15); // 528Hz Solfeggio Love frequency
      incrementResetCount();
    }
  }

  function updateStressUI() {
    if (stressBar) stressBar.style.width = `${stressPercent}%`;
    if (stressVal) stressVal.textContent = `${stressPercent}%`;

    if (stressBar) {
      if (stressPercent > 50) {
        stressBar.style.background = 'linear-gradient(90deg, #D50000, #FFA000)';
      } else if (stressPercent > 20) {
        stressBar.style.background = 'linear-gradient(90deg, #FFA000, #FFD600)';
      } else {
        stressBar.style.background = 'linear-gradient(90deg, #00C853, #69F0AE)';
      }
    }
  }

  function showFloatingAffirmation(text, x, y) {
    const el = document.createElement('div');
    el.className = 'bubble-sparkle-text';
    el.textContent = text;
    el.style.left = `${x || 100}px`;
    el.style.top = `${y || 100}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }

  if (resetBtn) resetBtn.addEventListener('click', renderBubbles);
  renderBubbles();
}

// ---------------------------------------------------------------------
// GAME 3: 60-SECOND RAPID REFLEX (MATH & LOGIC SPRINT)
// ---------------------------------------------------------------------
function initSpeedMathGame() {
  const startBtn = document.getElementById('math-start-btn');
  const timerDisplay = document.getElementById('math-timer-display');
  const scoreDisplay = document.getElementById('math-score-display');
  const highDisplay = document.getElementById('math-high-badge');
  const questionEl = document.getElementById('math-question-text');
  const optionsWrap = document.getElementById('math-options-grid');
  const feedbackEl = document.getElementById('math-feedback-text');

  if (!optionsWrap || !startBtn) return;

  let score = 0;
  let timeLeft = 60;
  let timerInterval = null;
  let currentCorrectAnswer = 0;
  let isGameActive = false;

  const savedHigh = parseInt(localStorage.getItem('ideal_speed_math_highscore') || '0', 10);
  if (highDisplay) highDisplay.textContent = `Best: ${savedHigh} Pts`;

  function generateQuestion() {
    const ops = ['+', '-', '×'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a, b, answer;

    if (op === '+') {
      a = Math.floor(Math.random() * 45) + 5;
      b = Math.floor(Math.random() * 45) + 5;
      answer = a + b;
    } else if (op === '-') {
      a = Math.floor(Math.random() * 50) + 20;
      b = Math.floor(Math.random() * (a - 5)) + 3;
      answer = a - b;
    } else {
      a = Math.floor(Math.random() * 12) + 2;
      b = Math.floor(Math.random() * 12) + 2;
      answer = a * b;
    }

    currentCorrectAnswer = answer;
    questionEl.textContent = `${a} ${op} ${b} = ?`;

    // 4 Options
    let opts = [answer];
    while (opts.length < 4) {
      const offset = (Math.floor(Math.random() * 7) + 1) * (Math.random() > 0.5 ? 1 : -1);
      const wrong = answer + offset;
      if (wrong > 0 && !opts.includes(wrong)) {
        opts.push(wrong);
      }
    }
    opts.sort(() => Math.random() - 0.5);

    optionsWrap.innerHTML = opts.map(val => `
      <button class="math-opt-btn" data-val="${val}">${val}</button>
    `).join('');

    optionsWrap.querySelectorAll('.math-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!isGameActive) return;
        const chosen = parseInt(btn.dataset.val, 10);
        if (chosen === currentCorrectAnswer) {
          score += 10;
          scoreDisplay.textContent = `Score: ${score}`;
          playTone(660, 0.12, 'sine', 0.1);
          feedbackEl.textContent = '⚡ Correct! +10';
          feedbackEl.style.color = '#00C853';
          generateQuestion();
        } else {
          score = Math.max(0, score - 5);
          scoreDisplay.textContent = `Score: ${score}`;
          playTone(220, 0.2, 'sawtooth', 0.1);
          feedbackEl.textContent = '❌ Oops! -5';
          feedbackEl.style.color = '#D50000';
          btn.classList.add('wrong');
        }
      });
    });
  }

  startBtn.addEventListener('click', () => {
    score = 0;
    timeLeft = 60;
    isGameActive = true;
    startBtn.style.display = 'none';
    scoreDisplay.textContent = `Score: 0`;
    timerDisplay.textContent = `Time: 60s`;
    feedbackEl.textContent = 'Go!';
    feedbackEl.style.color = '#FFA000';

    generateQuestion();

    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      timeLeft--;
      timerDisplay.textContent = `Time: ${timeLeft}s`;

      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        isGameActive = false;
        optionsWrap.innerHTML = '';
        questionEl.textContent = `Session Finished!`;
        feedbackEl.innerHTML = `🏆 Final Score: <strong>${score} Pts</strong>. Brain neurons are fully awakened!`;
        feedbackEl.style.color = '#7C3AED';
        startBtn.style.display = 'inline-flex';
        startBtn.textContent = '🔄 Play Again';

        const best = parseInt(localStorage.getItem('ideal_speed_math_highscore') || '0', 10);
        if (score > best) {
          localStorage.setItem('ideal_speed_math_highscore', score);
          if (highDisplay) highDisplay.textContent = `Best: ${score} Pts`;
          if (typeof window.fireScholarConfetti === 'function') window.fireScholarConfetti();
        }

        playTone(523.25, 0.4, 'triangle', 0.15);
        incrementResetCount();
      }
    }, 1000);
  });
}
