/**
 * IDEAL STUDY LIBRARY — EXAM TENSION SHREDDER & PAPER TOSS (तनाव मुक्ति)
 * 100% Free, Hilarious, Dopamine-Boosting Single Player Stress Reliever
 * Realistic Parabolic Trajectory, Wind Mechanics & Funny Hinglish Feedback
 */

let audioCtx = null;
function getAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playTossAudio(type = 'swish') {
  try {
    const ctx = getAudio();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (type === 'throw') {
      // Whoosh sound
      osc.type = 'sine';
      osc.frequency.setValueAtTime(280, t);
      osc.frequency.exponentialRampToValueAtTime(120, t + 0.15);
      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.15);
    } else if (type === 'swish') {
      // Crisp slam dunk chime
      [587.33, 783.99, 1046.50].forEach((freq, idx) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(freq, t + idx * 0.08);
        g.gain.setValueAtTime(0.14, t + idx * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.08 + 0.35);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(t + idx * 0.08);
        o.stop(t + idx * 0.08 + 0.35);
      });
    } else if (type === 'rim') {
      // Metal rim bounce clonk
      osc.type = 'square';
      osc.frequency.setValueAtTime(160, t);
      osc.frequency.exponentialRampToValueAtTime(90, t + 0.09);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.09);
    }
  } catch (_) {}
}

const STRESS_BALLS = [
  { id: 'sharma', label: '🗣️ Sharma Ji ke Taane', desc: 'Relatives questioning your timeline' },
  { id: 'backlog', label: '📑 800-Page Backlog', desc: 'Pending revision anxiety' },
  { id: 'cutoff', label: '😱 Prelims Cutoff Fear', desc: 'Imagined worst-case scenarios' },
  { id: 'reels', label: '📱 Reels Doomscroll Guilt', desc: '20 minutes lost on algorithm' },
  { id: 'overthinking', label: '🧠 2 AM Overthinking', desc: 'Will I make it to the rank list?' }
];

const SUCCESS_PUNCHLINES = [
  '🎯 SHREDDED! Sharma ji ke taane successfully recycled into pure ambition! (+150 Pts)',
  '♻️ SWISH! 800-page revision anxiety dissolved! Prefrontal cortex is 100% refreshed!',
  '🚀 BOOM! Prelims cut-off fear thrown out of the window! Ranker mindset restored!',
  '✨ DUMPED! Relatives ke awkward questions safely disposed in Nerul West recycle bin!',
  '🌟 PERFECT! Doomscrolling guilt crushed into razor-sharp study focus! (+200 Pts)'
];

const MISS_PUNCHLINES = [
  '😅 Rim pe lag ke bounce ho gaya! Just like mock test silly mistakes, adjust & throw again!',
  '💨 Wind ne trajectory thodi tilt kar di! Deep breath lo aur dobara aim karo!',
  '🔄 Off-target! No tension — consistency is key. Give it another toss!'
];

export class TensionPaperTossGame {
  constructor(containerEl) {
    this.container = containerEl;
    this.canvas = null;
    this.ctx = null;
    this.score = 0;
    this.streak = 0;
    this.highScore = parseInt(localStorage.getItem('ideal_tension_toss_best') || '0', 10);
    this.wind = 0; // -5 to +5
    this.activeStressBall = STRESS_BALLS[0];
    this.isDragging = false;
    this.dragStart = { x: 0, y: 0 };
    this.dragCurrent = { x: 0, y: 0 };
    this.ball = null;
    this.bin = { x: 0, y: 0, width: 70, height: 80 };
    this.animationId = null;
  }

  init() {
    this.renderShell();
    this.initCanvas();
    this.bindEvents();
    this.resetBall();
    this.randomizeWind();
    this.startLoop();
  }

  renderShell() {
    this.container.innerHTML = `
      <div class="toss-header-bar">
        <div>
          <h3 class="game-panel-title">🗑️ Exam Tension Shredder (तनाव मुक्ति)</h3>
          <p class="game-panel-desc">
            Crush your study anxiety, syllabus backlog, and Sharma Ji's comparative taunts into a paper ball and fling it into the Library Recycle Bin!
          </p>
        </div>
        <div class="toss-badges">
          <span class="badge badge-purple" id="toss-score-badge">Score: 0</span>
          <span class="badge badge-gold" id="toss-streak-badge">Streak: 0 🔥</span>
          <span class="badge badge-green" id="toss-high-badge">Best: ${this.highScore}</span>
        </div>
      </div>

      <!-- Select Stress Ball to Shred -->
      <div class="toss-stress-picker">
        <span style="font-size: 0.85rem; font-weight: 800; color: var(--color-imperial-purple);">Choose Tension to Crush:</span>
        <div class="toss-pill-group">
          ${STRESS_BALLS.map((b, i) => `
            <button class="toss-pill-btn ${i === 0 ? 'active' : ''}" data-id="${b.id}">
              ${b.label}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Wind & Status Gauge Bar -->
      <div class="toss-gauge-bar">
        <div id="toss-wind-display" class="wind-tag">
          💨 Wind: Calm (0 km/h)
        </div>
        <div id="toss-feedback-text" class="toss-feedback-msg">
          Drag & flick the paper ball toward the recycle bin!
        </div>
      </div>

      <!-- Canvas Play Arena -->
      <div class="toss-canvas-wrapper">
        <canvas id="tension-toss-canvas" class="toss-canvas"></canvas>
        <div class="toss-instruction-overlay" id="toss-hint">
          👆 Pull down & release to throw!
        </div>
      </div>
    `;
  }

  initCanvas() {
    this.canvas = this.container.querySelector('#tension-toss-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    const resize = () => {
      const rect = this.canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = rect.width * dpr;
      this.canvas.height = rect.height * dpr;
      this.ctx.scale(dpr, dpr);
      this.width = rect.width;
      this.height = rect.height;

      // Position bin at upper center
      this.bin.width = Math.min(80, this.width * 0.22);
      this.bin.height = this.bin.width * 1.1;
      this.bin.x = this.width / 2 - this.bin.width / 2;
      this.bin.y = 50;

      this.resetBall();
    };

    resize();
    window.addEventListener('resize', resize);
  }

  resetBall() {
    this.ball = {
      x: this.width / 2,
      y: this.height - 65,
      radius: 18,
      vx: 0,
      vy: 0,
      isAirborne: false,
      isLanded: false,
      rotation: 0
    };
  }

  randomizeWind() {
    this.wind = (Math.random() * 6 - 3).toFixed(1);
    const windEl = this.container.querySelector('#toss-wind-display');
    if (windEl) {
      const dir = this.wind > 0 ? 'East ➡️' : (this.wind < 0 ? 'West ⬅️' : 'Calm');
      windEl.innerHTML = `💨 Wind: <strong>${Math.abs(this.wind)} km/h ${dir}</strong>`;
    }
  }

  bindEvents() {
    // Stress Pill selector
    this.container.querySelectorAll('.toss-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.container.querySelectorAll('.toss-pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeStressBall = STRESS_BALLS.find(b => b.id === btn.dataset.id) || STRESS_BALLS[0];
      });
    });

    const getPos = e => {
      const rect = this.canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    };

    const onStart = e => {
      if (this.ball.isAirborne) return;
      const pos = getPos(e);
      const dist = Math.hypot(pos.x - this.ball.x, pos.y - this.ball.y);
      if (dist < 45) {
        this.isDragging = true;
        this.dragStart = pos;
        this.dragCurrent = pos;
        const hint = this.container.querySelector('#toss-hint');
        if (hint) hint.style.opacity = '0';
      }
    };

    const onMove = e => {
      if (!this.isDragging) return;
      this.dragCurrent = getPos(e);
    };

    const onEnd = () => {
      if (!this.isDragging) return;
      this.isDragging = false;
      const dx = this.dragStart.x - this.dragCurrent.x;
      const dy = this.dragStart.y - this.dragCurrent.y;

      if (dy > 20) {
        this.ball.isAirborne = true;
        this.ball.vx = dx * 0.16;
        this.ball.vy = -Math.min(dy * 0.22, 16);
        playTossAudio('throw');
      } else {
        this.resetBall();
      }
    };

    this.canvas.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);

    this.canvas.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onEnd);
  }

  startLoop() {
    const loop = () => {
      this.updatePhysics();
      this.draw();
      this.animationId = requestAnimationFrame(loop);
    };
    loop();
  }

  updatePhysics() {
    if (!this.ball.isAirborne || this.ball.isLanded) return;

    // Apply wind and gravity
    this.ball.vx += parseFloat(this.wind) * 0.015;
    this.ball.vy += 0.38; // gravity
    this.ball.x += this.ball.vx;
    this.ball.y += this.ball.vy;
    this.ball.rotation += 0.08;

    // Check hit with dustbin
    const binCenter = this.bin.x + this.bin.width / 2;
    const binTop = this.bin.y + 15;

    // Rim collision
    const distToBinCenter = Math.abs(this.ball.x - binCenter);
    const distToBinTop = Math.abs(this.ball.y - binTop);

    if (distToBinTop < 15 && distToBinCenter < this.bin.width * 0.45 && this.ball.vy > 0) {
      // SWISH!
      this.ball.isLanded = true;
      this.ball.vx = 0;
      this.ball.vy = 2;
      this.handleScore(true);
    } else if (distToBinTop < 18 && distToBinCenter >= this.bin.width * 0.45 && distToBinCenter < this.bin.width * 0.6) {
      // Rim bounce
      this.ball.vx = -this.ball.vx * 0.5;
      this.ball.vy = -this.ball.vy * 0.4;
      playTossAudio('rim');
    }

    // Ground or wall bounds
    if (this.ball.y > this.height - 25 || this.ball.x < 10 || this.ball.x > this.width - 10) {
      if (!this.ball.isLanded) {
        this.ball.isLanded = true;
        this.handleScore(false);
      }
    }
  }

  handleScore(isSuccess) {
    const feedbackEl = this.container.querySelector('#toss-feedback-text');
    const scoreBadge = this.container.querySelector('#toss-score-badge');
    const streakBadge = this.container.querySelector('#toss-streak-badge');
    const highBadge = this.container.querySelector('#toss-high-badge');

    if (isSuccess) {
      playTossAudio('swish');
      if (typeof window.fireScholarConfetti === 'function') window.fireScholarConfetti();
      this.streak++;
      const pts = 100 + this.streak * 25;
      this.score += pts;

      if (this.score > this.highScore) {
        this.highScore = this.score;
        localStorage.setItem('ideal_tension_toss_best', this.highScore.toString());
      }

      if (feedbackEl) {
        const quote = SUCCESS_PUNCHLINES[Math.floor(Math.random() * SUCCESS_PUNCHLINES.length)];
        feedbackEl.innerHTML = `<span style="color: #10B981; font-weight: 800;">${quote}</span>`;
      }
    } else {
      playTossAudio('rim');
      this.streak = 0;
      if (feedbackEl) {
        const miss = MISS_PUNCHLINES[Math.floor(Math.random() * MISS_PUNCHLINES.length)];
        feedbackEl.innerHTML = `<span style="color: #F59E0B; font-weight: 700;">${miss}</span>`;
      }
    }

    if (scoreBadge) scoreBadge.textContent = `Score: ${this.score}`;
    if (streakBadge) streakBadge.textContent = `Streak: ${this.streak} 🔥`;
    if (highBadge) highBadge.textContent = `Best: ${this.highScore}`;

    setTimeout(() => {
      this.randomizeWind();
      this.resetBall();
    }, 1200);
  }

  draw() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.width, this.height);

    // 1. Draw Recycle Bin
    this.drawBin();

    // 2. Draw Trajectory Aim Line while dragging
    if (this.isDragging) {
      this.drawAimLine();
    }

    // 3. Draw Paper Ball
    this.drawPaperBall();
  }

  drawBin() {
    const ctx = this.ctx;
    const x = this.bin.x;
    const y = this.bin.y;
    const w = this.bin.width;
    const h = this.bin.height;

    ctx.save();
    // Metal mesh bin body
    ctx.fillStyle = 'rgba(74, 20, 140, 0.12)';
    ctx.strokeStyle = '#4A148C';
    ctx.lineWidth = 2.5;

    ctx.beginPath();
    ctx.moveTo(x, y + 10);
    ctx.lineTo(x + 10, y + h);
    ctx.lineTo(x + w - 10, y + h);
    ctx.lineTo(x + w, y + 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Bin Rim (Oval)
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + 10, w / 2, 8, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FFA000';
    ctx.fill();
    ctx.stroke();

    // Recycle Logo icon on Bin
    ctx.font = '22px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('♻️', x + w / 2, y + h / 2);

    ctx.restore();
  }

  drawAimLine() {
    const ctx = this.ctx;
    const dx = this.dragStart.x - this.dragCurrent.x;
    const dy = this.dragStart.y - this.dragCurrent.y;

    if (dy > 10) {
      ctx.save();
      ctx.strokeStyle = '#FFA000';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([5, 5]);

      ctx.beginPath();
      ctx.moveTo(this.ball.x, this.ball.y);
      ctx.quadraticCurveTo(
        this.ball.x + dx * 0.8,
        this.ball.y - dy * 0.9,
        this.ball.x + dx * 1.5 + parseFloat(this.wind) * 15,
        this.bin.y + 20
      );
      ctx.stroke();
      ctx.restore();
    }
  }

  drawPaperBall() {
    const ctx = this.ctx;
    const b = this.ball;

    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.rotation);

    // Crumpled Paper Texture & Shadows
    ctx.beginPath();
    ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
    ctx.fillStyle = '#FAF5FF';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#7C3AED';
    ctx.stroke();

    // Crumpled creases
    ctx.beginPath();
    ctx.moveTo(-10, -5);
    ctx.lineTo(5, 8);
    ctx.lineTo(12, -4);
    ctx.moveTo(-6, 8);
    ctx.lineTo(4, -8);
    ctx.strokeStyle = 'rgba(74, 20, 140, 0.4)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Label tag
    ctx.font = 'bold 8px Inter, sans-serif';
    ctx.fillStyle = '#4A148C';
    ctx.textAlign = 'center';
    ctx.fillText(this.activeStressBall.id.toUpperCase(), 0, 3);

    ctx.restore();
  }
}
