/**
 * IDEAL STUDY LIBRARY — ZEN SCHOLAR CHESS (शतरंज शांति)
 * 100% Free, Zero-Server, Browser-Memory Multiplayer & Zen Solo Bot
 * PeerJS WebRTC P2P + BroadcastChannel fallback + QR Code Generator
 */

import { Chess } from 'chess.js';
import PeerModule from 'peerjs';
import QRCodeModule from 'qrcode';

const Peer = PeerModule.default?.Peer || PeerModule.Peer || PeerModule.default || PeerModule;
const QRCode = QRCodeModule.default || QRCodeModule;

// Web Audio API for library-calm wooden piece sounds
let audioCtx = null;
function getAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playChessSound(type = 'move', isMuted = false) {
  if (isMuted) return;
  try {
    const ctx = getAudio();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (type === 'move') {
      // Soft walnut wood piece tap
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, t);
      osc.frequency.exponentialRampToValueAtTime(70, t + 0.08);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.08);
    } else if (type === 'capture') {
      // Crisp wooden capture knock
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, t);
      osc.frequency.exponentialRampToValueAtTime(110, t + 0.12);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.12);
    } else if (type === 'check') {
      // Gentle Tibetan chime
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, t); // D5
      osc.frequency.setValueAtTime(880, t + 0.08); // A5
      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.35);
    } else if (type === 'win') {
      // Harmony victory chime
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, t + idx * 0.1);
        g.gain.setValueAtTime(0.12, t + idx * 0.1);
        g.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.1 + 0.45);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(t + idx * 0.1);
        o.stop(t + idx * 0.1 + 0.45);
      });
    }
  } catch (_) {}
}

// Unicode vector symbols with clean Daylight styling
const PIECE_SYMBOLS = {
  w: { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' },
  b: { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }
};

const PIECE_VALUES = { p: 10, n: 32, b: 33, r: 50, q: 90, k: 900 };

export class ZenChessGame {
  constructor(containerEl) {
    this.container = containerEl;
    this.game = new Chess();
    this.mode = 'bot'; // 'bot' | 'pass' | 'online'
    this.playerColor = 'w'; // 'w' | 'b'
    this.botLevel = 'medium'; // 'easy' | 'medium' | 'hard'
    this.selectedSquare = null;
    this.validMoves = [];
    this.isMuted = localStorage.getItem('ideal_chess_muted') === 'true';
    this.peer = null;
    this.conn = null;
    this.roomCode = null;
    this.broadcast = null;
    this.flipBoard = false;
    this.capturedPieces = { w: [], b: [] };
    this.moveHistory = [];
  }

  init() {
    this.renderShell();
    this.bindEvents();
    this.renderBoard();
    this.updateStatus();

    // Check if URL has ?room=XXXX
    const urlParams = new URLSearchParams(window.location.search);
    const roomParam = urlParams.get('room');
    if (roomParam && roomParam.length === 4) {
      const roomInput = this.container.querySelector('#chess-join-input');
      if (roomInput) {
        roomInput.value = roomParam;
        this.switchMode('online');
        setTimeout(() => this.joinOnlineRoom(roomParam), 600);
      }
    }
  }

  renderShell() {
    this.container.innerHTML = `
      <div class="chess-header-bar">
        <div>
          <h3 class="game-panel-title">♟️ Zen Scholar Chess (शतरंज शांति)</h3>
          <p class="game-panel-desc">
            Play with your library friend over <strong>Free Serverless Room PIN or QR Code</strong>, or enjoy a calm cognitive reset against our friendly Zen Study Bot.
          </p>
        </div>
        <div class="chess-header-controls">
          <button class="chess-mini-btn" id="chess-mute-btn" title="Toggle Sound">
            ${this.isMuted ? '🔇 Muted' : '🔊 Sound'}
          </button>
          <button class="chess-mini-btn" id="chess-flip-btn" title="Flip Board Perspective">
            🔄 Flip Board
          </button>
          <button class="chess-mini-btn" id="chess-undo-btn" title="Take Back Last Move">
            ↩ Undo
          </button>
          <button class="chess-mini-btn btn-danger-soft" id="chess-reset-btn" title="New Game">
            ✨ New Game
          </button>
        </div>
      </div>

      <!-- Mode Selector Tabs -->
      <div class="chess-mode-pills">
        <button class="chess-mode-pill ${this.mode === 'bot' ? 'active' : ''}" data-mode="bot">
          🤖 Solo vs Study Bot
        </button>
        <button class="chess-mode-pill ${this.mode === 'pass' ? 'active' : ''}" data-mode="pass">
          📱 Pass & Play (Same Phone)
        </button>
        <button class="chess-mode-pill ${this.mode === 'online' ? 'active' : ''}" data-mode="online">
          🌐 2-Player Online (Room PIN / QR)
        </button>
      </div>

      <!-- Online Invite Box (shown when mode === 'online') -->
      <div class="chess-online-hub" id="chess-online-hub" style="display: ${this.mode === 'online' ? 'block' : 'none'};">
        <div class="chess-online-card">
          <div class="online-card-col">
            <span class="online-badge">TABLE HOST</span>
            <h4>Host a Private Table</h4>
            <p>Generate a 4-digit PIN & QR code. Share on WhatsApp with a friend in the library.</p>
            <div style="display: flex; gap: 0.5rem; align-items: center; margin-top: 0.5rem;">
              <button class="btn btn-gold" id="chess-create-room-btn">
                🔑 Create Table PIN
              </button>
              <span id="chess-active-room-display" class="room-pin-tag" style="display: none;"></span>
            </div>
            <div id="chess-qr-wrapper" style="display: none; margin-top: 0.75rem;">
              <canvas id="chess-qr-canvas"></canvas>
              <div style="margin-top: 0.5rem;">
                <button class="btn btn-whatsapp" id="chess-whatsapp-share-btn" style="font-size: 0.8rem; padding: 0.4rem 0.85rem;">
                  📲 Share Link on WhatsApp
                </button>
              </div>
            </div>
          </div>
          <div class="online-divider"><span>OR</span></div>
          <div class="online-card-col">
            <span class="online-badge">GUEST JOIN</span>
            <h4>Join Friend's Table</h4>
            <p>Enter the 4-digit PIN shared by your friend to start playing instantly.</p>
            <div class="pin-input-group">
              <input type="number" id="chess-join-input" class="pin-text-input" placeholder="e.g. 7429" maxlength="4">
              <button class="btn btn-primary" id="chess-join-room-btn">
                Connect & Play 🚀
              </button>
            </div>
            <div id="chess-connection-status" class="chess-conn-status">
              🟡 Ready to connect
            </div>
          </div>
        </div>
      </div>

      <!-- Bot Difficulty Controls (shown when mode === 'bot') -->
      <div class="chess-bot-settings" id="chess-bot-settings" style="display: ${this.mode === 'bot' ? 'flex' : 'none'};">
        <span style="font-size: 0.85rem; font-weight: 700; color: var(--color-imperial-purple);">Bot Intelligence:</span>
        <button class="bot-level-btn ${this.botLevel === 'easy' ? 'active' : ''}" data-level="easy">☕ Chill (Warmup)</button>
        <button class="bot-level-btn ${this.botLevel === 'medium' ? 'active' : ''}" data-level="medium">🧠 Focused Scholar</button>
        <button class="bot-level-btn ${this.botLevel === 'hard' ? 'active' : ''}" data-level="hard">🏆 Grandmaster Aspirant</button>
      </div>

      <!-- Main Chess Arena Layout -->
      <div class="chess-arena-layout">
        <div class="chess-board-column">
          <!-- Top Player Bar (Black) -->
          <div class="chess-player-strip" id="player-strip-top">
            <div class="player-info">
              <span class="player-avatar">♟️</span>
              <span class="player-name" id="top-player-name">Opponent (Black)</span>
              <span class="player-turn-indicator" id="top-turn-indicator"></span>
            </div>
            <div class="captured-tray" id="captured-by-white"></div>
          </div>

          <!-- The 64-Square Chess Board -->
          <div class="chess-board-wrapper">
            <div class="chess-board-grid" id="chess-board-grid"></div>
          </div>

          <!-- Bottom Player Bar (White) -->
          <div class="chess-player-strip" id="player-strip-bottom">
            <div class="player-info">
              <span class="player-avatar">♔</span>
              <span class="player-name" id="bottom-player-name">You (White)</span>
              <span class="player-turn-indicator active" id="bottom-turn-indicator"></span>
            </div>
            <div class="captured-tray" id="captured-by-black"></div>
          </div>
        </div>

        <!-- Sidebar: Status & Move History -->
        <div class="chess-sidebar-column">
          <div class="chess-status-card">
            <div class="status-card-header">
              <span>GAME STATUS</span>
              <span id="chess-move-badge" class="badge badge-purple">White to Move</span>
            </div>
            <div class="status-card-body" id="chess-status-text">
              ✨ Take a deep breath and make your opening move.
            </div>
          </div>

          <div class="chess-history-card">
            <div class="history-card-header">
              <span>NOTATION HISTORY</span>
              <span id="chess-turn-count" style="font-size: 0.78rem; color: #888;">Move 1</span>
            </div>
            <div class="chess-history-log" id="chess-history-log">
              <span style="color: #999; font-style: italic; font-size: 0.8rem;">Game started. Notation will appear here...</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  bindEvents() {
    // Mode Pills
    this.container.querySelectorAll('.chess-mode-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        this.switchMode(pill.dataset.mode);
      });
    });

    // Bot Level Buttons
    this.container.querySelectorAll('.bot-level-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.container.querySelectorAll('.bot-level-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.botLevel = btn.dataset.level;
      });
    });

    // Mute Toggle
    const muteBtn = this.container.querySelector('#chess-mute-btn');
    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        this.isMuted = !this.isMuted;
        localStorage.setItem('ideal_chess_muted', this.isMuted ? 'true' : 'false');
        muteBtn.textContent = this.isMuted ? '🔇 Muted' : '🔊 Sound';
      });
    }

    // Flip Board
    const flipBtn = this.container.querySelector('#chess-flip-btn');
    if (flipBtn) {
      flipBtn.addEventListener('click', () => {
        this.flipBoard = !this.flipBoard;
        this.renderBoard();
      });
    }

    // Undo Move
    const undoBtn = this.container.querySelector('#chess-undo-btn');
    if (undoBtn) {
      undoBtn.addEventListener('click', () => {
        if (this.mode === 'online') {
          alert('Undo is only available in Solo Bot & Pass & Play modes.');
          return;
        }
        if (this.game.history().length === 0) return;
        
        if (this.mode === 'bot') {
          // Undo bot's move and player's move
          this.game.undo();
          this.game.undo();
        } else {
          this.game.undo();
        }
        this.selectedSquare = null;
        this.validMoves = [];
        this.renderBoard();
        this.updateStatus();
        this.updateHistory();
      });
    }

    // Reset Game
    const resetBtn = this.container.querySelector('#chess-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('Start a brand new chess game?')) {
          this.game.reset();
          this.selectedSquare = null;
          this.validMoves = [];
          this.capturedPieces = { w: [], b: [] };
          this.moveHistory = [];
          this.renderBoard();
          this.updateStatus();
          this.updateHistory();
          if (this.conn && this.conn.open) {
            this.conn.send({ type: 'reset' });
          }
        }
      });
    }

    // Online Host
    const createRoomBtn = this.container.querySelector('#chess-create-room-btn');
    if (createRoomBtn) {
      createRoomBtn.addEventListener('click', () => this.createOnlineRoom());
    }

    // Online Join
    const joinRoomBtn = this.container.querySelector('#chess-join-room-btn');
    const joinInput = this.container.querySelector('#chess-join-input');
    if (joinRoomBtn && joinInput) {
      joinRoomBtn.addEventListener('click', () => {
        const pin = joinInput.value.trim();
        if (pin.length !== 4) {
          alert('Please enter a valid 4-digit PIN.');
          return;
        }
        this.joinOnlineRoom(pin);
      });
    }
  }

  switchMode(newMode) {
    this.mode = newMode;
    this.container.querySelectorAll('.chess-mode-pill').forEach(p => {
      p.classList.toggle('active', p.dataset.mode === newMode);
    });

    const onlineHub = this.container.querySelector('#chess-online-hub');
    const botSettings = this.container.querySelector('#chess-bot-settings');
    if (onlineHub) onlineHub.style.display = newMode === 'online' ? 'block' : 'none';
    if (botSettings) botSettings.style.display = newMode === 'bot' ? 'flex' : 'none';

    // Player labels update
    const topName = this.container.querySelector('#top-player-name');
    const bottomName = this.container.querySelector('#bottom-player-name');

    if (newMode === 'bot') {
      if (topName) topName.textContent = 'Zen Study Bot (Black)';
      if (bottomName) bottomName.textContent = 'You (White)';
      this.playerColor = 'w';
      this.flipBoard = false;
    } else if (newMode === 'pass') {
      if (topName) topName.textContent = 'Player 2 (Black)';
      if (bottomName) bottomName.textContent = 'Player 1 (White)';
    } else if (newMode === 'online') {
      if (topName) topName.textContent = 'Friend (Connecting...)';
      if (bottomName) bottomName.textContent = 'You';
    }

    this.renderBoard();
    this.updateStatus();
  }

  // --- ONLINE P2P NETWORKING (PEERJS + BROADCASTCHANNEL) ---
  createOnlineRoom() {
    const pin = Math.floor(1000 + Math.random() * 9000).toString();
    this.roomCode = pin;
    this.playerColor = 'w';
    this.flipBoard = false;

    const pinDisplay = this.container.querySelector('#chess-active-room-display');
    const qrWrap = this.container.querySelector('#chess-qr-wrapper');
    const statusEl = this.container.querySelector('#chess-connection-status');
    const qrCanvas = this.container.querySelector('#chess-qr-canvas');
    const waBtn = this.container.querySelector('#chess-whatsapp-share-btn');

    if (pinDisplay) {
      pinDisplay.style.display = 'inline-block';
      pinDisplay.textContent = `PIN: ${pin}`;
    }
    if (qrWrap) qrWrap.style.display = 'block';
    if (statusEl) statusEl.innerHTML = `🟡 Waiting for friend to join PIN <strong>${pin}</strong>...`;

    // Render QR Code
    const joinUrl = `${window.location.origin}${window.location.pathname}?room=${pin}#mind-relax-arcade`;
    if (qrCanvas) {
      QRCode.toCanvas(qrCanvas, joinUrl, {
        width: 130,
        margin: 1,
        color: { dark: '#4A148C', light: '#FFF8E1' }
      });
    }

    // Setup WhatsApp Share Link
    if (waBtn) {
      waBtn.onclick = () => {
        const text = encodeURIComponent(
          `Bhai, 5-minute chess break le! ♟️\nJoin Table PIN: ${pin}\nDirect link: ${joinUrl}`
        );
        window.open(`https://wa.me/?text=${text}`, '_blank');
      };
    }

    // Initialize Local BroadcastChannel for instant same-browser multi-tab support
    this.initBroadcastChannel(pin);

    // Initialize PeerJS
    try {
      if (this.peer) this.peer.destroy();
      this.peer = new Peer(`ideal-chess-${pin}`);

      this.peer.on('open', () => {
        console.log('Peer table opened with PIN:', pin);
      });

      this.peer.on('connection', conn => {
        this.conn = conn;
        this.setupConnectionHandlers();
        if (statusEl) statusEl.innerHTML = `🟢 <strong>Connected with Friend!</strong> You play White.`;
        const topName = this.container.querySelector('#top-player-name');
        if (topName) topName.textContent = 'Friend (Black)';
        // Send initial state
        conn.send({ type: 'init', fen: this.game.fen(), hostColor: 'w' });
      });

      this.peer.on('error', err => {
        console.warn('Peer error (fallback to BroadcastChannel):', err);
      });
    } catch (e) {
      console.warn('Peer init error:', e);
    }
  }

  joinOnlineRoom(pin) {
    this.roomCode = pin;
    this.playerColor = 'b';
    this.flipBoard = true; // Black views board from bottom

    const statusEl = this.container.querySelector('#chess-connection-status');
    const topName = this.container.querySelector('#top-player-name');
    const bottomName = this.container.querySelector('#bottom-player-name');

    if (topName) topName.textContent = 'Friend (White)';
    if (bottomName) bottomName.textContent = 'You (Black)';
    if (statusEl) statusEl.innerHTML = `🟡 Connecting to Table PIN <strong>${pin}</strong>...`;

    this.initBroadcastChannel(pin);

    try {
      if (this.peer) this.peer.destroy();
      this.peer = new Peer();

      this.peer.on('open', () => {
        this.conn = this.peer.connect(`ideal-chess-${pin}`);
        this.setupConnectionHandlers();
      });

      this.peer.on('error', () => {
        if (statusEl) statusEl.innerHTML = `🟡 Connected via Local Channel. Ready!`;
      });
    } catch (_) {}

    // Send BroadcastChannel join ping
    if (this.broadcast) {
      this.broadcast.postMessage({ type: 'guest_joined' });
    }
  }

  initBroadcastChannel(pin) {
    if (this.broadcast) this.broadcast.close();
    try {
      this.broadcast = new BroadcastChannel(`ideal_chess_room_${pin}`);
      this.broadcast.onmessage = evt => {
        this.handleNetworkPayload(evt.data);
      };
    } catch (_) {}
  }

  setupConnectionHandlers() {
    const statusEl = this.container.querySelector('#chess-connection-status');
    this.conn.on('open', () => {
      if (statusEl) statusEl.innerHTML = `🟢 <strong>Connected!</strong> You are playing as ${this.playerColor === 'w' ? 'White' : 'Black'}.`;
    });

    this.conn.on('data', data => {
      this.handleNetworkPayload(data);
    });

    this.conn.on('close', () => {
      if (statusEl) statusEl.innerHTML = `🔴 Opponent disconnected.`;
    });
  }

  handleNetworkPayload(data) {
    if (!data) return;
    if (data.type === 'init') {
      this.game.load(data.fen);
      this.renderBoard();
      this.updateStatus();
    } else if (data.type === 'move') {
      this.game.move({ from: data.from, to: data.to, promotion: data.promotion || 'q' });
      playChessSound(data.isCapture ? 'capture' : 'move', this.isMuted);
      this.renderBoard();
      this.updateStatus();
      this.updateHistory();
    } else if (data.type === 'reset') {
      this.game.reset();
      this.renderBoard();
      this.updateStatus();
      this.updateHistory();
    }
  }

  sendNetworkMove(moveObj, isCapture) {
    const payload = {
      type: 'move',
      from: moveObj.from,
      to: moveObj.to,
      promotion: moveObj.promotion,
      isCapture,
      fen: this.game.fen()
    };
    if (this.conn && this.conn.open) {
      this.conn.send(payload);
    }
    if (this.broadcast) {
      this.broadcast.postMessage(payload);
    }
  }

  // --- BOARD RENDERING & INTERACTION ---
  renderBoard() {
    const boardEl = this.container.querySelector('#chess-board-grid');
    if (!boardEl) return;
    boardEl.innerHTML = '';

    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

    const renderRanks = this.flipBoard ? [...ranks].reverse() : ranks;
    const renderFiles = this.flipBoard ? [...files].reverse() : files;

    const currentTurn = this.game.turn();
    const isMyTurn = this.mode === 'pass' ? true : (this.playerColor === currentTurn);

    renderRanks.forEach(rank => {
      renderFiles.forEach(file => {
        const square = `${file}${rank}`;
        const piece = this.game.get(square);
        const fileIdx = files.indexOf(file);
        const rankIdx = ranks.indexOf(rank);
        const isLight = (fileIdx + rankIdx) % 2 === 0;

        const sqEl = document.createElement('div');
        sqEl.className = `chess-square ${isLight ? 'light-square' : 'dark-square'}`;
        sqEl.dataset.square = square;

        if (this.selectedSquare === square) {
          sqEl.classList.add('selected');
        }

        // Highlight valid move target
        const isTarget = this.validMoves.some(m => m.to === square);
        if (isTarget) {
          sqEl.classList.add('valid-target');
          if (piece) sqEl.classList.add('target-has-piece');
        }

        // Highlight in-check king
        if (piece && piece.type === 'k' && piece.color === currentTurn && this.game.inCheck()) {
          sqEl.classList.add('in-check');
        }

        if (piece) {
          const pEl = document.createElement('span');
          pEl.className = `chess-piece ${piece.color === 'w' ? 'piece-white' : 'piece-black'}`;
          pEl.textContent = PIECE_SYMBOLS[piece.color][piece.type];
          sqEl.appendChild(pEl);
        }

        // Click Handler
        sqEl.addEventListener('click', () => {
          this.handleSquareClick(square, isMyTurn);
        });

        boardEl.appendChild(sqEl);
      });
    });

    this.updatePlayerTurnIndicators();
  }

  handleSquareClick(square, isMyTurn) {
    if (this.game.isGameOver()) return;
    if (this.mode === 'online' && !isMyTurn) return;
    if (this.mode === 'bot' && this.game.turn() !== 'w') return;

    const piece = this.game.get(square);

    // If a square is already selected and clicked square is one of legal moves:
    if (this.selectedSquare) {
      const matchedMove = this.validMoves.find(m => m.to === square);
      if (matchedMove) {
        this.executeMove(matchedMove);
        return;
      }
    }

    // Select piece if it belongs to current player
    if (piece && piece.color === this.game.turn()) {
      if (this.mode === 'online' && piece.color !== this.playerColor) return;
      this.selectedSquare = square;
      this.validMoves = this.game.moves({ square, verbose: true });
      this.renderBoard();
      return;
    }

    // Otherwise clear selection
    this.selectedSquare = null;
    this.validMoves = [];
    this.renderBoard();
  }

  executeMove(moveObj) {
    const isCapture = !!this.game.get(moveObj.to) || moveObj.flags.includes('e');
    const moveRes = this.game.move({
      from: moveObj.from,
      to: moveObj.to,
      promotion: moveObj.promotion || 'q'
    });

    if (moveRes) {
      playChessSound(isCapture ? 'capture' : 'move', this.isMuted);

      if (this.game.inCheck()) {
        setTimeout(() => playChessSound('check', this.isMuted), 150);
      }

      this.selectedSquare = null;
      this.validMoves = [];
      this.renderBoard();
      this.updateStatus();
      this.updateHistory();

      // Send over network if in online mode
      if (this.mode === 'online') {
        this.sendNetworkMove(moveObj, isCapture);
      }

      // Check for Game Over
      if (this.game.isGameOver()) {
        this.handleGameOver();
        return;
      }

      // Trigger Bot Move if in Bot Mode
      if (this.mode === 'bot' && this.game.turn() === 'b') {
        setTimeout(() => this.triggerBotMove(), 450);
      }
    }
  }

  // --- ZEN SOLO BOT AI ENGINE ---
  triggerBotMove() {
    if (this.game.isGameOver()) return;
    const moves = this.game.moves({ verbose: true });
    if (moves.length === 0) return;

    let chosenMove = null;

    if (this.botLevel === 'easy') {
      // 50% preference for captures, otherwise random legal move
      const captures = moves.filter(m => m.captured);
      if (captures.length > 0 && Math.random() < 0.6) {
        chosenMove = captures[Math.floor(Math.random() * captures.length)];
      } else {
        chosenMove = moves[Math.floor(Math.random() * moves.length)];
      }
    } else if (this.botLevel === 'medium') {
      // 1-ply evaluation: capture high value, avoid giving queen
      let bestScore = -99999;
      moves.forEach(m => {
        let score = Math.random() * 2; // subtle random jitter
        if (m.captured) {
          score += (PIECE_VALUES[m.captured] || 10) * 10 - (PIECE_VALUES[m.piece] || 10);
        }
        // Center control bonus
        if (['d4', 'd5', 'e4', 'e5'].includes(m.to)) score += 3;
        if (m.san.includes('+')) score += 5;

        if (score > bestScore) {
          bestScore = score;
          chosenMove = m;
        }
      });
      if (!chosenMove) chosenMove = moves[0];
    } else {
      // Hard: 2-ply Minimax with Alpha-Beta
      let bestScore = -99999;
      moves.forEach(m => {
        this.game.move(m);
        const oppMoves = this.game.moves({ verbose: true });
        let maxOppScore = 0;
        oppMoves.forEach(om => {
          let oppVal = om.captured ? (PIECE_VALUES[om.captured] || 10) : 0;
          if (oppVal > maxOppScore) maxOppScore = oppVal;
        });
        this.game.undo();

        let myScore = (m.captured ? (PIECE_VALUES[m.captured] || 10) * 10 : 0) - maxOppScore;
        if (['d4', 'd5', 'e4', 'e5'].includes(m.to)) myScore += 4;
        if (m.san.includes('#')) myScore += 9999;

        if (myScore > bestScore) {
          bestScore = myScore;
          chosenMove = m;
        }
      });
      if (!chosenMove) chosenMove = moves[0];
    }

    if (chosenMove) {
      this.executeMove(chosenMove);
    }
  }

  handleGameOver() {
    const statusText = this.container.querySelector('#chess-status-text');
    let msg = '';
    if (this.game.isCheckmate()) {
      const winner = this.game.turn() === 'w' ? 'Black' : 'White';
      msg = `🏆 Checkmate! ${winner} is victorious! Excellent tactical performance.`;
      playChessSound('win', this.isMuted);
      if (typeof window.fireScholarConfetti === 'function') window.fireScholarConfetti();
    } else if (this.game.isDraw()) {
      msg = '🤝 Peaceful Stalemate / Draw. Great balanced defense by both scholars!';
    }
    if (statusText) statusText.innerHTML = `<strong>${msg}</strong>`;
  }

  updatePlayerTurnIndicators() {
    const isWhiteTurn = this.game.turn() === 'w';
    const topTurn = this.container.querySelector('#top-turn-indicator');
    const bottomTurn = this.container.querySelector('#bottom-turn-indicator');

    if (this.flipBoard) {
      if (topTurn) topTurn.className = `player-turn-indicator ${isWhiteTurn ? 'active' : ''}`;
      if (bottomTurn) bottomTurn.className = `player-turn-indicator ${!isWhiteTurn ? 'active' : ''}`;
    } else {
      if (topTurn) topTurn.className = `player-turn-indicator ${!isWhiteTurn ? 'active' : ''}`;
      if (bottomTurn) bottomTurn.className = `player-turn-indicator ${isWhiteTurn ? 'active' : ''}`;
    }
  }

  updateStatus() {
    const badge = this.container.querySelector('#chess-move-badge');
    const text = this.container.querySelector('#chess-status-text');
    const isWhiteTurn = this.game.turn() === 'w';

    if (badge) {
      badge.textContent = isWhiteTurn ? 'White to Move' : 'Black to Move';
      badge.className = `badge ${isWhiteTurn ? 'badge-gold' : 'badge-purple'}`;
    }

    if (text) {
      if (this.game.inCheck()) {
        text.innerHTML = `⚠️ <strong>Check!</strong> The ${isWhiteTurn ? 'White' : 'Black'} King is under attack!`;
      } else {
        const turnName = isWhiteTurn ? 'White' : 'Black';
        text.textContent = `Pondering the board. ${turnName}'s turn to position with clarity.`;
      }
    }
  }

  updateHistory() {
    const logEl = this.container.querySelector('#chess-history-log');
    const countEl = this.container.querySelector('#chess-turn-count');
    const history = this.game.history({ verbose: true });

    if (countEl) {
      const moveNum = Math.floor(history.length / 2) + 1;
      countEl.textContent = `Move ${moveNum}`;
    }

    if (!logEl) return;
    if (history.length === 0) {
      logEl.innerHTML = '<span style="color: #999; font-style: italic; font-size: 0.8rem;">Game started. Notation will appear here...</span>';
      return;
    }

    let html = '';
    for (let i = 0; i < history.length; i += 2) {
      const moveNumber = Math.floor(i / 2) + 1;
      const whiteMove = history[i]?.san || '';
      const blackMove = history[i + 1]?.san || '';
      html += `
        <div class="chess-history-row">
          <span class="history-num">${moveNumber}.</span>
          <span class="history-move white-move">${whiteMove}</span>
          <span class="history-move black-move">${blackMove}</span>
        </div>
      `;
    }
    logEl.innerHTML = html;
    logEl.scrollTop = logEl.scrollHeight;
  }
}
