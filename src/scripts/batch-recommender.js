import { ApiBridge } from './api-bridge.js';
import { init3DTiltCards } from './focus-compare.js';

let batchesData = [];

export async function initBatchSection() {
  await loadBatches();
  initRecommender();
  initParentKit();

  // Listen to live seat status changes from Admin Console
  ApiBridge.onSync((event) => {
    if (event.type === 'seats_updated') {
      updateLiveSeatBadges();
    }
  });
}

async function loadBatches() {
  const container = document.getElementById('batches-grid-container');
  if (!container) return;

  try {
    const res = await fetch('/data/batch_data.json');
    const data = await res.json();
    batchesData = data.batches || [];
    const seatsStatus = ApiBridge.getSeatStatus();
    container.innerHTML = batchesData.map(batch => {
      const isBatchE = batch.code === 'E';
      const isBatchSB = batch.code === 'SB';
      const statusKey = batch.code;
      const statusVal = seatsStatus[statusKey] || 'available';

      let badgeClass = 'badge-green';
      let badgeLabel = '🟢 Available';

      if (isBatchE) {
        badgeClass = 'badge-gold';
        badgeLabel = '⭐ Guaranteed Desk';
      } else if (isBatchSB) {
        badgeClass = 'badge-purple';
        badgeLabel = '💬 Custom Shifts';
      } else if (statusVal === 'filling_fast') {
        badgeClass = 'badge-amber';
        badgeLabel = '🟡 Filling Fast';
      } else if (statusVal === 'limited') {
        badgeClass = 'badge-purple';
        badgeLabel = '🔴 Few Left';
      }

      const waMsg = isBatchE
        ? `Hi Ideal Study Library! I am preparing for competitive exams and would like to know the current fee structure, admission procedure, and seat availability for Batch E (24 Hours Permanent Dedicated Desk).`
        : `Hi Ideal Study Library! I am interested in Batch ${batch.code} (${batch.name}, ${batch.time_slot}). Could you please share the current monthly fee, flexible passes, and today's seat availability?`;

      return `
        <div class="batch-card tilt-card-3d ${isBatchE ? 'dedicated-desk-spotlight holographic-gold-card' : ''}" id="batch-card-${batch.code.replace('+', '_')}">
          ${isBatchE ? '<div class="batch-vip-top-crown">👑 24/7 Dedicated Workstation</div>' : ''}
          <div class="batch-card-top">
            <div class="batch-header-row">
              <div class="batch-code-circle ${isBatchE ? 'gold' : ''}">${batch.code}</div>
              <span class="badge ${badgeClass}" id="seat-badge-${batch.code.replace('+', '_')}">
                ${badgeLabel}
              </span>
            </div>
            
            <h3 class="batch-title">
              ${batch.name}
            </h3>
            
            <div class="batch-time-tag">
              ⏰ ${isBatchE ? 'Round-the-Clock' : batch.time_slot} <span class="batch-duration-pill">${isBatchE ? '24 Hours' : batch.duration}</span>
            </div>

            <div class="batch-seating-rule ${isBatchE ? 'permanent' : ''}">
              ${isBatchE ? '⭐ <strong>Permanent Dedicated Desk</strong> • Reserved 24/7' : '🔓 <strong>Flexible Open Seating</strong> • Sit at Any Open Desk'}
            </div>

            <div class="batch-features-checklist">
              <div class="batch-feature-item">✓ Silent Chilled AC</div>
              <div class="batch-feature-item">✓ Partition & LED</div>
              <div class="batch-feature-item">✓ Personal 3-Pin Port</div>
              <div class="batch-feature-item">✓ Optical WiFi & RO</div>
            </div>

            <p class="batch-ideal-for">
              <strong>🎯 Ideal for:</strong> ${batch.ideal_for}
            </p>
          </div>

          <div class="batch-card-bottom">
            <div class="batch-pricing-row">
              <span class="batch-price-label">Fee & Admission:</span>
              <span class="batch-price-val">
                ${isBatchE ? '⭐ 24/7 Scholar Rate' : '⚡ Subsidized Plans'}
              </span>
            </div>
            <a href="https://wa.me/918452098352?text=${encodeURIComponent(waMsg)}" 
               target="_blank" 
               rel="noopener noreferrer" 
               class="btn ${isBatchE ? 'btn-gold' : 'btn-primary'} batch-whatsapp-cta" 
               style="width: 100%;">
              💬 Reserve on WhatsApp
            </a>
          </div>
        </div>
      `;
    }).join('');

    init3DTiltCards();
  } catch (e) {
    console.warn('Could not load batches data:', e);
  }
}

function updateLiveSeatBadges() {
  const seatsStatus = ApiBridge.getSeatStatus();
  Object.keys(seatsStatus).forEach(code => {
    const badge = document.getElementById(`seat-badge-${code.replace('+', '_')}`);
    if (badge) {
      const val = seatsStatus[code];
      if (code === 'E') {
        badge.className = 'badge badge-gold';
        badge.textContent = '⭐ Guaranteed Dedicated Desk';
      } else if (code === 'SB') {
        badge.className = 'badge badge-purple';
        badge.textContent = '💬 Custom Shifts';
      } else if (val === 'available') {
        badge.className = 'badge badge-green';
        badge.textContent = '🟢 Desks Available';
      } else if (val === 'filling_fast') {
        badge.className = 'badge badge-amber';
        badge.textContent = '🟡 Filling Fast (Few Left)';
      } else {
        badge.className = 'badge badge-purple';
        badge.textContent = '🔴 Limited Desks';
      }
    }
  });
}

function initTiltGlare() {
  const cards = document.querySelectorAll('.batch-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const midX = rect.width / 2;
      const midY = rect.height / 2;
      const rotX = ((y - midY) / midY) * -5;
      const rotY = ((x - midX) / midX) * 5;
      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

// 3-TAP RECOMMENDER WIZARD
function initRecommender() {
  let selectedExam = 'upsc';
  let selectedHours = '24h';
  let selectedSeating = 'dedicated';

  const examBtns = document.querySelectorAll('.exam-pill-btn');
  const hourBtns = document.querySelectorAll('.hour-pill-btn');
  const seatingBtns = document.querySelectorAll('.seating-pill-btn');
  const matchResultBox = document.getElementById('recommender-match-banner');

  function evaluateRecommendation() {
    let targetBatchCode = 'E'; // Default for dedicated 24h
    if (selectedHours === '6h') {
      targetBatchCode = 'A'; // Morning Glory or B
    } else if (selectedHours === '12h') {
      targetBatchCode = 'A+B';
    } else if (selectedSeating === 'dedicated' || selectedHours === '24h') {
      targetBatchCode = 'E';
    }

    if (matchResultBox) {
      matchResultBox.innerHTML = `
        <div style="background: linear-gradient(135deg, #FAF5FF, #FFF8E1); border: 2px solid var(--color-wisdom-gold); border-radius: var(--radius-lg); padding: 1.25rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
          <div>
            <div style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; color: var(--color-wisdom-gold-dark);">Recommended Match for You</div>
            <div style="font-family: var(--font-display); font-size: 1.25rem; font-weight: 800; color: var(--color-imperial-purple);">
              Batch ${targetBatchCode} ${targetBatchCode === 'E' ? '(24 Hours Permanent Dedicated Desk ⭐)' : '(Flexible Open Cubicle)'}
            </div>
          </div>
          <button class="btn btn-gold" id="scroll-to-recommended-batch-btn" data-batch="${targetBatchCode}">
            🎯 Jump to Batch ${targetBatchCode}
          </button>
        </div>
      `;

      const jumpBtn = document.getElementById('scroll-to-recommended-batch-btn');
      if (jumpBtn) {
        jumpBtn.addEventListener('click', () => {
          const cardId = `batch-card-${targetBatchCode.replace('+', '_')}`;
          const targetCard = document.getElementById(cardId);
          if (targetCard) {
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            targetCard.style.transition = 'box-shadow 0.4s ease, border-color 0.4s ease';
            targetCard.style.boxShadow = '0 0 0 6px rgba(255, 160, 0, 0.6)';
            targetCard.style.borderColor = '#FFA000';
            setTimeout(() => {
              targetCard.style.boxShadow = '';
            }, 2500);
          }
        });
      }
    }
  }

  examBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      examBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedExam = btn.dataset.val;
      evaluateRecommendation();
    });
  });

  hourBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      hourBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedHours = btn.dataset.val;
      evaluateRecommendation();
    });
  });

  seatingBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      seatingBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSeating = btn.dataset.val;
      evaluateRecommendation();
    });
  });

  evaluateRecommendation();
}

// 1-TAP PARENT PEACE-OF-MIND WHATSAPP REASSURANCE KIT
function initParentKit() {
  const shareBtn = document.getElementById('parent-whatsapp-share-btn');
  if (!shareBtn) return;

  shareBtn.addEventListener('click', () => {
    const parentMsg = encodeURIComponent(
      `Namaste Mummy / Papa! 📚 I am looking at Ideal Study Library in Nerul West for my competitive exam preparation. Here are the verified safety details:\n\n` +
      `• 👩‍💼 Founded by Mrs. Vijaya Rakshe (Pioneering Woman Entrepreneur, 8+ Years of Service)\n` +
      `• 🛡️ 24/7 CCTV Monitored Sanctuary with disciplined silent decorum\n` +
      `• 🚶 Just 120 seconds walk from Nerul Railway Station West\n` +
      `• 📍 Office No. 204, 2nd Floor, Chandrai Arcade, Sector-20, Nerul West\n` +
      `• 📞 Reception: 080838 59535 • Official Website: https://idealstudylibrary.com`
    );
    window.open(`https://wa.me/?text=${parentMsg}`, '_blank');
  });
}
