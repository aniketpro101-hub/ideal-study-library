import { ApiBridge } from './api-bridge.js';

export function initNoticeTicker() {
  const marqueeContainer = document.getElementById('top-notice-marquee');
  if (!marqueeContainer) return;

  function renderNotice() {
    const emergency = ApiBridge.getEmergency();
    const notice = ApiBridge.getNotice();

    if (emergency && emergency.active) {
      marqueeContainer.innerHTML = `
        <div class="top-notice-bar" style="background: linear-gradient(90deg, #D50000, #B71C1C, #D50000);">
          <span class="notice-label-pill emergency">🚨 MUST WATCH</span>
          <div class="marquee-content-wrap">
            <div class="marquee-track">
              <span class="marquee-text-item" style="color: #FFF; font-weight: 700;">
                ⚠️ ${emergency.title}: ${emergency.message}
              </span>
              <span class="marquee-text-item" style="color: #FFF; font-weight: 700;">
                ⚠️ ${emergency.title}: ${emergency.message}
              </span>
            </div>
          </div>
          <button class="marquee-close-btn" id="dismiss-notice-btn" title="Dismiss Notice">×</button>
        </div>
      `;
    } else if (notice && notice.active) {
      const categoryLabel = notice.category === 'urgent' ? '⚠️ URGENT' : (notice.category === 'admission' ? '🎓 ADMISSION' : '📢 NOTICE');
      marqueeContainer.innerHTML = `
        <div class="top-notice-bar">
          <span class="notice-label-pill">${categoryLabel}</span>
          <div class="marquee-content-wrap">
            <div class="marquee-track">
              <span class="marquee-text-item">
                ${notice.text}
              </span>
              <span class="marquee-text-item">
                📞 Reception Desk: <a href="tel:+918083859535">080838 59535</a>
              </span>
              <span class="marquee-text-item">
                ${notice.text}
              </span>
            </div>
          </div>
          <button class="marquee-close-btn" id="dismiss-notice-btn" title="Dismiss Notice">×</button>
        </div>
      `;
    } else {
      marqueeContainer.innerHTML = '';
      return;
    }

    const dismissBtn = document.getElementById('dismiss-notice-btn');
    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => {
        marqueeContainer.style.display = 'none';
      });
    }
  }

  renderNotice();

  // Listen for realtime sync from Admin Console
  ApiBridge.onSync((event) => {
    if (event.type === 'notice_updated' || event.type === 'emergency_updated') {
      renderNotice();
    }
  });
}
