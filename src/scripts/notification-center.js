/**
 * IDEAL STUDY LIBRARY — NOTIFICATION CENTER & 2,000 HINGLISH NUDGES
 * Quiet Hours Enforcement (9:00 PM to 9:00 AM)
 * iOS Safari PWA Bridge
 */

let nudgesList = [];

export async function initNotificationCenter() {
  const bellBtn = document.getElementById('open-notif-drawer-btn');
  const drawer = document.getElementById('notif-drawer');
  const backdrop = document.getElementById('notif-drawer-backdrop');
  const closeBtn = document.getElementById('close-notif-drawer-btn');
  const listContainer = document.getElementById('notif-drawer-list');
  const enablePushBtn = document.getElementById('enable-push-notifications-btn');

  if (!drawer) return;

  try {
    const res = await fetch('/data/2000_funny_hinglish_study_notifications.json');
    if (res.ok) {
      nudgesList = await res.json();
    }
  } catch (e) {
    console.warn('Could not load Hinglish nudges:', e);
  }

  function openDrawer() {
    drawer.classList.add('active');
    if (backdrop) backdrop.classList.add('active');
    renderDrawerItems();
    if (window.lenis) window.lenis.stop();
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    if (backdrop) backdrop.classList.remove('active');
    if (window.lenis) window.lenis.start();
  }

  if (bellBtn) bellBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  if (enablePushBtn) {
    enablePushBtn.addEventListener('click', () => {
      handlePushSubscriptionRequest();
    });
  }

  renderDrawerItems();
  scheduleSmartNudges();
  initAutoScheduleChecker();
}

const SCHEDULED_MOTIVATION_SLOTS = [
  { hour: 9, min: 0, label: "09:00 AM Morning Ignition" },
  { hour: 12, min: 5, label: "12:05 PM Midday Recharge (Post-Shift Handover)" },
  { hour: 15, min: 0, label: "03:00 PM Afternoon Focus Boost" },
  { hour: 18, min: 5, label: "06:05 PM Sunset Sprint (Post-Shift Handover)" },
  { hour: 21, min: 0, label: "09:00 PM Night Cap & Final Review" }
];

function renderDrawerItems() {
  const listContainer = document.getElementById('notif-drawer-list');
  if (!listContainer) return;

  const sampleNudges = nudgesList.length > 0 ? nudgesList.slice(0, 4) : [
    { title: "📚 किताब का missed call!", body: "किताब बोली: ‘Online तो रोज़ आते हो, मेरे पास कब?’ 😂 बस 10 मिनट पढ़कर reply दे दो!" },
    { title: "🧠 दिमाग की gym खुली!", body: "आज brain की भी workout हो जाए 😂 एक छोटा topic चुनो और 15 मिनट पढ़ो!" }
  ];

  listContainer.innerHTML = `
    <!-- Auto Motivation 3-Hour Push Schedule -->
    <div class="notif-card-item" style="border-left-color: #00C853; background: #E8F5E9;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <strong style="color: #1B5E20; font-size: 0.95rem;">⚡ Auto Motivation Schedule</strong>
        <span class="badge badge-green" style="font-size: 0.72rem;">Every 3 Hours</span>
      </div>
      <div style="font-size: 0.82rem; color: #2E7D32; margin-top: 0.4rem; line-height: 1.5;">
        <div>• <strong>09:00 AM</strong> — Morning Study Ignition</div>
        <div>• <strong>12:05 PM</strong> — Midday Recharge <em>(5m after 12 PM shift)</em></div>
        <div>• <strong>03:00 PM</strong> — Afternoon Power Sprint</div>
        <div>• <strong>06:05 PM</strong> — Evening Focus Push <em>(5m after 6 PM shift)</em></div>
        <div>• <strong>09:00 PM</strong> — Night Review & Cap</div>
      </div>
      <button class="btn btn-primary" id="test-nudge-btn" style="margin-top: 0.75rem; width: 100%; font-size: 0.82rem; padding: 0.45rem 0.85rem;">
        ⚡ Send Sample Motivation Nudge Now
      </button>
    </div>

    <!-- 12 PM and 6 PM Shift Alerts Banner -->
    <div class="notif-card-item" style="border-left-color: #FFA000; background: #FFF9C4;">
      <div style="font-weight: 800; color: #4A148C; font-size: 0.95rem;">☀️ 12:00 PM & 06:00 PM Shift Handover</div>
      <div style="font-size: 0.85rem; color: #3E2723; margin-top: 0.35rem; line-height: 1.4;">
        Dedicated courtesy alerts for scholars: At 12:00 PM & 6:00 PM, please prepare your desk for incoming shift peers.
      </div>
    </div>

    <!-- Quiet Hours Notice -->
    <div class="notif-card-item" style="border-left-color: #7B1FA2; background: #EDE7F6;">
      <div style="font-weight: 800; color: #4A148C; font-size: 0.95rem;">🌙 9:00 PM – 9:00 AM Quiet Hours</div>
      <div style="font-size: 0.85rem; color: #4A3B5A; margin-top: 0.35rem; line-height: 1.4;">
        Zero automated phone buzzing during night hours. Shifts changes at 12 AM and 6 AM show silently on the website live banner.
      </div>
    </div>

    <!-- Live Funny Hinglish Study Nudges -->
    ${sampleNudges.map(n => `
      <div class="notif-card-item">
        <div style="font-weight: 700; color: var(--color-imperial-purple); font-size: 0.92rem;">${n.title}</div>
        <div style="font-size: 0.85rem; color: var(--color-text-secondary); margin-top: 0.3rem; line-height: 1.45;">${n.body}</div>
        <div style="font-size: 0.72rem; color: var(--color-text-muted); margin-top: 0.4rem;">Ideal Study Companion • Auto Nudge</div>
      </div>
    `).join('')}
  `;

  const testBtn = document.getElementById('test-nudge-btn');
  if (testBtn) {
    testBtn.addEventListener('click', () => {
      triggerRandomNudge("Manual Preview");
    });
  }
}

function handlePushSubscriptionRequest() {
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;

  if (isIOS && !isStandalone) {
    alert(
      "🍎 Apple iOS Web Push Requirement:\n\n" +
      "1. Tap Safari's Share button (⎋) at the bottom.\n" +
      "2. Select 'Add to Home Screen (➕)'.\n" +
      "3. Open Ideal Study Library from home screen and enable notifications!"
    );
    return;
  }

  if (!('Notification' in window)) {
    alert('Push notifications are not supported in this browser.');
    return;
  }

  Notification.requestPermission().then((permission) => {
    if (permission === 'granted') {
      alert('🔔 Notifications enabled! Auto motivation schedule: 9:00 AM, 12:05 PM, 3:00 PM, 6:05 PM, 9:00 PM.');
      triggerRandomNudge("Push Enabled");
    } else {
      alert('Notification permission was dismissed or blocked.');
    }
  });
}

function initAutoScheduleChecker() {
  // Check every 30 seconds for the scheduled 3-hour motivation times
  setInterval(() => {
    const now = new Date();
    const curHour = now.getHours();
    const curMin = now.getMinutes();
    const todayStr = now.toDateString();

    SCHEDULED_MOTIVATION_SLOTS.forEach(slot => {
      // Check if within matching minute
      if (curHour === slot.hour && curMin === slot.min) {
        const slotKey = `ideal_nudge_${todayStr}_${slot.hour}_${slot.min}`;
        if (!localStorage.getItem(slotKey)) {
          localStorage.setItem(slotKey, 'sent');
          triggerRandomNudge(slot.label);
        }
      }
    });
  }, 30000);
}

function scheduleSmartNudges() {
  const now = new Date();
  const hour = now.getHours();

  // Strict DND Quiet Hours: 9:00 PM to 9:00 AM
  if (hour < 9 || hour >= 21) {
    return;
  }

  const lastNudgeTime = parseInt(localStorage.getItem('ideal_last_nudge_timestamp') || '0', 10);
  const THREE_HOURS_MS = 3 * 60 * 60 * 1000;

  // If 3 hours or more have elapsed since last motivation, trigger a gentle engagement nudge
  if (Date.now() - lastNudgeTime >= THREE_HOURS_MS) {
    setTimeout(() => {
      triggerRandomNudge("3-Hour Study Check-In");
    }, 6000);
  }
}

function triggerRandomNudge(contextLabel = "") {
  if (nudgesList.length === 0) return;
  const randomNudge = nudgesList[Math.floor(Math.random() * nudgesList.length)];

  // Update timestamp in browser memory
  localStorage.setItem('ideal_last_nudge_timestamp', Date.now().toString());

  // Show in-page toast
  showToastNudge(randomNudge, contextLabel);

  // If Notification permission is granted, fire native push notification
  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(randomNudge.title, {
        body: randomNudge.body,
        icon: '/images/ideal-study-library-icon.png',
        badge: '/images/ideal-study-library-icon.png'
      });
    } catch (_) {}
  }
}

function showToastNudge(nudge, contextLabel = "") {
  // Play subtle cheerful chime
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
    osc.frequency.setValueAtTime(880, ctx.currentTime + 0.1); // A5
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch (_) {}

  const toast = document.createElement('div');
  toast.className = 'card-glass';
  toast.style.cssText = `
    position: fixed;
    top: 90px;
    right: 24px;
    max-width: 360px;
    padding: 1rem 1.25rem;
    z-index: 1800;
    border-left: 4px solid var(--color-wisdom-gold);
    box-shadow: 0 16px 40px rgba(74, 20, 140, 0.22);
    border-radius: var(--radius-lg);
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(12px);
    animation: slideInToast 0.4s ease;
  `;
  toast.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem;">
      <div>
        <span style="font-size: 0.72rem; font-weight: 800; color: var(--color-wisdom-gold-dark); text-transform: uppercase;">
          ⚡ ${contextLabel || 'Study Motivation'}
        </span>
        <strong style="color: var(--color-imperial-purple); font-size: 0.96rem; display: block; margin-top: 0.15rem;">${nudge.title}</strong>
      </div>
      <button style="cursor: pointer; font-size: 1.2rem; line-height: 1; color: #888; background: none; border: none; padding: 0;" aria-label="Close" onclick="this.closest('.card-glass').remove()">×</button>
    </div>
    <p style="font-size: 0.88rem; color: var(--color-text-secondary); margin-top: 0.4rem; line-height: 1.45;">${nudge.body}</p>
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    if (toast.parentElement) toast.remove();
  }, 8000);
}
