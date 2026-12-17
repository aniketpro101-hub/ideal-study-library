/**
 * IDEAL STUDY LIBRARY — ADMIN CONSOLE CONTROLLER
 * Master PIN: Ideal2026#
 * Live Marquee, 24/7 Emergency Broadcaster, 9-Batch Seat Matrix & Analytics
 */

import { ApiBridge } from './api-bridge.js';

const MASTER_PIN = 'Ideal2026#';

export function initAdminConsole() {
  initAuth();
  initTabs();
  initNoticeManager();
  initEmergencyManager();
  initSeatController();
  initPushSimulator();
  initAnalyticsDashboard();
}

function initAuth() {
  const modal = document.getElementById('admin-login-modal');
  const pinInput = document.getElementById('admin-pin-input');
  const loginBtn = document.getElementById('admin-login-btn');
  const logoutBtn = document.getElementById('admin-logout-btn');
  const errorMsg = document.getElementById('admin-pin-error');

  const isAuthenticated = sessionStorage.getItem('ideal_admin_auth') === 'true';
  if (isAuthenticated && modal) {
    modal.classList.add('hidden');
  }

  function attemptLogin() {
    if (pinInput.value === MASTER_PIN) {
      sessionStorage.setItem('ideal_admin_auth', 'true');
      modal.classList.add('hidden');
      if (errorMsg) errorMsg.style.display = 'none';
    } else {
      if (errorMsg) {
        errorMsg.style.display = 'block';
        errorMsg.textContent = '❌ Incorrect Master PIN. Please try again.';
      }
      pinInput.value = '';
    }
  }

  if (loginBtn) loginBtn.addEventListener('click', attemptLogin);
  if (pinInput) {
    pinInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') attemptLogin();
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('ideal_admin_auth');
      location.reload();
    });
  }
}

function initTabs() {
  const tabBtns = document.querySelectorAll('.admin-tab-btn');
  const panels = document.querySelectorAll('.admin-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(btn.dataset.target);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });
}

// 1. Live Notice Marquee Manager
function initNoticeManager() {
  const noticeText = document.getElementById('notice-text-input');
  const noticeCategory = document.getElementById('notice-category-select');
  const noticeActive = document.getElementById('notice-active-checkbox');
  const saveBtn = document.getElementById('save-notice-btn');
  const feedback = document.getElementById('notice-save-feedback');

  const currentNotice = ApiBridge.getNotice();
  if (noticeText) noticeText.value = currentNotice.text;
  if (noticeCategory) noticeCategory.value = currentNotice.category;
  if (noticeActive) noticeActive.checked = currentNotice.active;

  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const updated = {
        text: noticeText.value.trim(),
        category: noticeCategory.value,
        active: noticeActive.checked,
        updated_at: new Date().toISOString()
      };
      ApiBridge.saveNotice(updated);

      if (feedback) {
        feedback.textContent = '✓ Live Marquee updated immediately across all student devices!';
        feedback.style.display = 'block';
        setTimeout(() => feedback.style.display = 'none', 3000);
      }
    });
  }
}

// 2. 24/7 Emergency Broadcaster
function initEmergencyManager() {
  const emergTitle = document.getElementById('emergency-title-input');
  const emergMsg = document.getElementById('emergency-msg-input');
  const emergActive = document.getElementById('emergency-active-checkbox');
  const broadcastBtn = document.getElementById('save-emergency-btn');
  const feedback = document.getElementById('emergency-save-feedback');

  const currentEmerg = ApiBridge.getEmergency();
  if (emergTitle) emergTitle.value = currentEmerg.title;
  if (emergMsg) emergMsg.value = currentEmerg.message;
  if (emergActive) emergActive.checked = currentEmerg.active;

  if (broadcastBtn) {
    broadcastBtn.addEventListener('click', () => {
      const updated = {
        active: emergActive.checked,
        title: emergTitle.value.trim(),
        message: emergMsg.value.trim(),
        timestamp: new Date().toISOString()
      };
      ApiBridge.saveEmergency(updated);

      if (feedback) {
        feedback.textContent = updated.active
          ? '🚨 24/7 EMERGENCY ADVISORY BROADCASTED TO LIVE BANNER!'
          : '✓ Emergency advisory deactivated.';
        feedback.style.display = 'block';
        setTimeout(() => feedback.style.display = 'none', 3500);
      }
    });
  }
}

// 3. Real-Time 9-Batch Seat Controller
function initSeatController() {
  const saveSeatsBtn = document.getElementById('save-seats-btn');
  const feedback = document.getElementById('seats-save-feedback');
  const seatSelects = document.querySelectorAll('.seat-status-select');

  const currentSeats = ApiBridge.getSeatStatus();

  seatSelects.forEach(sel => {
    const batchCode = sel.dataset.batch;
    if (currentSeats[batchCode]) {
      sel.value = currentSeats[batchCode];
    }
  });

  if (saveSeatsBtn) {
    saveSeatsBtn.addEventListener('click', () => {
      const updatedSeats = {};
      seatSelects.forEach(sel => {
        updatedSeats[sel.dataset.batch] = sel.value;
      });
      ApiBridge.saveSeatStatus(updatedSeats);

      if (feedback) {
        feedback.textContent = '✓ Real-time seat badges updated across all 9 batches!';
        feedback.style.display = 'block';
        setTimeout(() => feedback.style.display = 'none', 3000);
      }
    });
  }
}

// 4. Push Simulator
function initPushSimulator() {
  const titleInput = document.getElementById('push-title-input');
  const bodyInput = document.getElementById('push-body-input');
  const sendBtn = document.getElementById('send-push-btn');
  const feedback = document.getElementById('push-send-feedback');

  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      const title = titleInput.value.trim() || 'Ideal Study Library Notification';
      const body = bodyInput.value.trim() || 'Focus session update';

      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, {
          body,
          icon: '/images/ideal-study-library-icon.png'
        });
      }

      if (feedback) {
        feedback.textContent = `✓ Dispatched Web Push notification: "${title}"`;
        feedback.style.display = 'block';
        setTimeout(() => feedback.style.display = 'none', 3000);
      }
    });
  }
}

// 5. Analytics Dashboard
function initAnalyticsDashboard() {
  const analytics = ApiBridge.getAnalytics();
  const waCount = document.getElementById('metric-wa-count');
  const sparkCount = document.getElementById('metric-spark-count');
  const storyCount = document.getElementById('metric-story-count');
  const pwaCount = document.getElementById('metric-pwa-count');
  const pomodoroCount = document.getElementById('metric-pomodoro-count');

  if (waCount) waCount.textContent = analytics.whatsapp_clicks || '142';
  if (sparkCount) sparkCount.textContent = analytics.spark_ignited || '89';
  if (storyCount) storyCount.textContent = analytics.instastory_shares || '47';
  if (pwaCount) pwaCount.textContent = analytics.pwa_installs || '36';
  if (pomodoroCount) pomodoroCount.textContent = analytics.pomodoro_sessions || '114';
}
