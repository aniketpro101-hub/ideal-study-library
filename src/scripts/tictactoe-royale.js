/**
 * IDEAL STUDY LIBRARY — TIC-TAC-TOE ROYALE (3-PIECE MEMORY VANISH)
 * Endless Dynamic Tactical Duel: Oldest piece vanishes on 4th move!
 * 2-Player Pass & Play + Smart Solo Bot + Web Audio
 */

let audioCtx = null;
function getAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playTttTone(type = 'x') {
  try {
    const ctx = getAudio();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (type === 'x') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(329.63, t); // E4
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.12);
    } else if (type === 'o') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, t); // A4
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.12);
    } else if (type === 'win') {
      [440, 554.37, 659.25, 880].forEach((freq, idx) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(freq, t + idx * 0.08);
        g.gain.setValueAtTime(0.15, t + idx * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.08 + 0.35);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(t + idx * 0.08);
        o.stop(t + idx * 0.08 + 0.35);
      });
    }
  } catch (_) {}
}

export class TicTacToeRoyaleGame {
  constructor(containerEl) {
    this.container = containerEl;
    this.board = Array(9).fill(null);
    this.xMoves = []; // Array of indices (max 3)
    this.oMoves = []; // Array of indices (max 3)
    this.currentTurn = 'X';
    this.mode = 'pass'; // 'pass' | 'bot'
    this.botLevel = 'medium';
    this.isGameOver = false;
    this.winner = null;
    this.xWins = parseInt(localStorage.getItem('ideal_ttt_x_wins') || '0', 10);
    this.oWins = parseInt(localStorage.getItem('ideal_ttt_o_wins') || '0', 10);
  }

  init() {
    this.renderShell();
    this.bindEvents();
    this.renderGrid();
  }

  renderShell() {
    this.container.innerHTML = `
      <div class="ttt-header-bar">
        <div>
          <h3 class="game-panel-title">⭕❌ Tic-Tac-Toe Royale (3-Piece Memory Vanish)</h3>
          <p class="game-panel-desc">
            No boring ties! Each player can only hold <strong>3 active pieces</strong>. When you place your 4th mark, your <strong>oldest mark disappears!</strong>
          </p>
        </div>
        <div class="ttt-badges">
          <span class="badge badge-purple" id="ttt-x-score">Player X: ${this.xWins}</span>
          <span class="badge badge-gold" id="ttt-o-score">Player O / Bot: ${this.oWins}</span>
        </div>
      </div>

      <!-- Mode Selector -->
      <div class="chess-mode-pills" style="margin-bottom: 1.25rem;">
        <button class="chess-mode-pill ${this.mode === 'pass' ? 'active' : ''}" data-ttt-mode="pass">
          👥 2-Player Pass & Play
        </button>
        <button class="chess-mode-pill ${this.mode === 'bot' ? 'active' : ''}" data-ttt-mode="bot">
          🤖 Solo vs Smart Bot
        </button>
      </div>

      <div class="ttt-status-banner" id="ttt-status-msg">
        Turn: <strong>Player X (Crown Purple)</strong>
      </div>

      <!-- 3x3 Grid Arena -->
      <div class="ttt-board-wrapper">
        <div class="ttt-grid" id="ttt-grid-container"></div>
      </div>

      <div style="text-align: center; margin-top: 1.5rem;">
        <button class="btn btn-primary" id="ttt-rematch-btn">
          🔄 Quick Rematch
        </button>
      </div>
    `;
  }

  bindEvents() {
    this.container.querySelectorAll('.chess-mode-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        this.container.querySelectorAll('.chess-mode-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.mode = pill.dataset.tttMode;
        this.resetGame();
      });
    });

    const rematchBtn = this.container.querySelector('#ttt-rematch-btn');
    if (rematchBtn) {
      rematchBtn.addEventListener('click', () => this.resetGame());
    }
  }

  resetGame() {
    this.board = Array(9).fill(null);
    this.xMoves = [];
    this.oMoves = [];
    this.currentTurn = 'X';
    this.isGameOver = false;
    this.winner = null;
    this.renderGrid();
    this.updateStatus();
  }

  renderGrid() {
    const gridEl = this.container.querySelector('#ttt-grid-container');
    if (!gridEl) return;
    gridEl.innerHTML = '';

    const nextVanishingX = this.xMoves.length === 3 ? this.xMoves[0] : null;
    const nextVanishingO = this.oMoves.length === 3 ? this.oMoves[0] : null;

    for (let i = 0; i < 9; i++) {
      const cellEl = document.createElement('div');
      cellEl.className = 'ttt-cell';
      cellEl.dataset.index = i;

      const val = this.board[i];
      if (val) {
        cellEl.classList.add(val === 'X' ? 'cell-x' : 'cell-o');
        cellEl.textContent = val;

        // Visual warning for next piece to vanish
        if ((val === 'X' && i === nextVanishingX && this.currentTurn === 'X') ||
            (val === 'O' && i === nextVanishingO && this.currentTurn === 'O')) {
          cellEl.classList.add('will-vanish');
          cellEl.title = 'Oldest mark: will disappear on next move!';
        }
      }

      cellEl.addEventListener('click', () => this.handleCellClick(i));
      gridEl.appendChild(cellEl);
    }
  }

  handleCellClick(index) {
    if (this.isGameOver || this.board[index]) return;
    if (this.mode === 'bot' && this.currentTurn === 'O') return;

    this.makeMove(index, this.currentTurn);
  }

  makeMove(index, player) {
    const movesList = player === 'X' ? this.xMoves : this.oMoves;

    // If already 3 marks, oldest vanishes!
    if (movesList.length >= 3) {
      const oldestIdx = movesList.shift();
      this.board[oldestIdx] = null;
    }

    movesList.push(index);
    this.board[index] = player;
    playTttTone(player.toLowerCase());

    this.renderGrid();

    // Check winner
    if (this.checkWinner(player)) {
      this.handleWin(player);
      return;
    }

    // Switch turn
    this.currentTurn = this.currentTurn === 'X' ? 'O' : 'X';
    this.updateStatus();
    this.renderGrid();

    // Bot move
    if (this.mode === 'bot' && this.currentTurn === 'O' && !this.isGameOver) {
      setTimeout(() => this.triggerBotMove(), 450);
    }
  }

  triggerBotMove() {
    if (this.isGameOver) return;
    const emptyIndices = this.board.map((val, idx) => (val === null ? idx : null)).filter(v => v !== null);
    if (emptyIndices.length === 0) return;

    // Check if bot can win immediately
    for (const idx of emptyIndices) {
      const simBoard = [...this.board];
      simBoard[idx] = 'O';
      if (this.checkBoardWin(simBoard, 'O')) {
        this.makeMove(idx, 'O');
        return;
      }
    }

    // Check if need to block X
    for (const idx of emptyIndices) {
      const simBoard = [...this.board];
      simBoard[idx] = 'X';
      if (this.checkBoardWin(simBoard, 'X')) {
        this.makeMove(idx, 'O');
        return;
      }
    }

    // Prefer center, corners
    const preferred = [4, 0, 2, 6, 8, 1, 3, 5, 7].filter(i => emptyIndices.includes(i));
    const chosen = preferred[0] || emptyIndices[0];
    this.makeMove(chosen, 'O');
  }

  checkWinner(player) {
    return this.checkBoardWin(this.board, player);
  }

  checkBoardWin(b, p) {
    const wins = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
      [0, 4, 8], [2, 4, 6]             // Diagonals
    ];
    return wins.some(([a, c, d]) => b[a] === p && b[c] === p && b[d] === p);
  }

  handleWin(winner) {
    this.isGameOver = true;
    this.winner = winner;
    playTttTone('win');
    if (typeof window.fireScholarConfetti === 'function') window.fireScholarConfetti();

    if (winner === 'X') {
      this.xWins++;
      localStorage.setItem('ideal_ttt_x_wins', this.xWins.toString());
    } else {
      this.oWins++;
      localStorage.setItem('ideal_ttt_o_wins', this.oWins.toString());
    }

    const xScore = this.container.querySelector('#ttt-x-score');
    const oScore = this.container.querySelector('#ttt-o-score');
    if (xScore) xScore.textContent = `Player X: ${this.xWins}`;
    if (oScore) oScore.textContent = `Player O / Bot: ${this.oWins}`;

    const statusEl = this.container.querySelector('#ttt-status-msg');
    if (statusEl) {
      statusEl.innerHTML = `🏆 <strong style="color: #10B981;">Player ${winner} Claims Victory!</strong> Spectacular 3-Piece alignment!`;
    }
  }

  updateStatus() {
    const statusEl = this.container.querySelector('#ttt-status-msg');
    if (!statusEl || this.isGameOver) return;
    const name = this.currentTurn === 'X' ? 'Player X (Crown Purple)' : (this.mode === 'bot' ? 'Zen Bot (Wisdom Gold)' : 'Player O (Wisdom Gold)');
    statusEl.innerHTML = `Turn: <strong>${name}</strong>`;
  }
}
