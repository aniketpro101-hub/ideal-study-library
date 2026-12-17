/**
 * IDEAL STUDY LIBRARY — REAL-TIME API & LOCALHOST SYNC BRIDGE
 * Seamlessly connects Admin Console, Index Showcase, and Cloudflare Pages Functions
 */

const SYNC_CHANNEL_NAME = 'ideal_library_realtime_sync';
let syncChannel = null;

try {
  syncChannel = new BroadcastChannel(SYNC_CHANNEL_NAME);
} catch (e) {
  console.warn('BroadcastChannel not supported in this browser, falling back to localStorage events.');
}

const DEFAULT_NOTICES = {
  text: "🎉 New Admission Batch Open for UPSC, NEET, MPSC & CA 2026 Aspirants! 24/7 AC Desks & High-Speed WiFi Available.",
  category: "general",
  active: true,
  updated_at: new Date().toISOString()
};

const DEFAULT_EMERGENCY = {
  active: false,
  title: "⚠️ MUST WATCH MESSAGE IMP",
  message: "Heavy Mumbai Monsoon Rainfall Advisory: Evening and Night shifts remain fully operational with 24/7 backup power and tea.",
  timestamp: new Date().toISOString()
};

const DEFAULT_SEATS = {
  A: "available",
  B: "available",
  C: "filling_fast",
  D: "available",
  E: "limited",
  "A+B": "available",
  "B+C": "available",
  "C+D": "available",
  SB: "on_request"
};

const DEFAULT_ANALYTICS = {
  whatsapp_clicks: 142,
  spark_ignited: 89,
  instastory_shares: 47,
  pwa_installs: 36,
  pomodoro_sessions: 114
};

export const ApiBridge = {
  // Broadcast Channel listener
  onSync(callback) {
    if (syncChannel) {
      syncChannel.onmessage = (event) => callback(event.data);
    }
    window.addEventListener('storage', (event) => {
      if (event.key.startsWith('ideal_')) {
        callback({ type: event.key, data: JSON.parse(event.newValue || '{}') });
      }
    });
  },

  broadcastChange(type, data) {
    if (syncChannel) {
      syncChannel.postMessage({ type, data });
    }
  },

  // 1. Notice Marquee
  getNotice() {
    try {
      const stored = localStorage.getItem('ideal_notices');
      return stored ? JSON.parse(stored) : DEFAULT_NOTICES;
    } catch {
      return DEFAULT_NOTICES;
    }
  },
  saveNotice(noticeData) {
    localStorage.setItem('ideal_notices', JSON.stringify(noticeData));
    this.broadcastChange('notice_updated', noticeData);
  },

  // 2. Emergency Broadcast
  getEmergency() {
    try {
      const stored = localStorage.getItem('ideal_emergency');
      return stored ? JSON.parse(stored) : DEFAULT_EMERGENCY;
    } catch {
      return DEFAULT_EMERGENCY;
    }
  },
  saveEmergency(emergencyData) {
    localStorage.setItem('ideal_emergency', JSON.stringify(emergencyData));
    this.broadcastChange('emergency_updated', emergencyData);
  },

  // 3. Seat Status
  getSeatStatus() {
    try {
      const stored = localStorage.getItem('ideal_seats');
      return stored ? JSON.parse(stored) : DEFAULT_SEATS;
    } catch {
      return DEFAULT_SEATS;
    }
  },
  saveSeatStatus(seatsData) {
    localStorage.setItem('ideal_seats', JSON.stringify(seatsData));
    this.broadcastChange('seats_updated', seatsData);
  },

  // 4. Analytics
  getAnalytics() {
    try {
      const stored = localStorage.getItem('ideal_analytics');
      return stored ? JSON.parse(stored) : DEFAULT_ANALYTICS;
    } catch {
      return DEFAULT_ANALYTICS;
    }
  },
  trackEvent(eventName) {
    const analytics = this.getAnalytics();
    if (analytics[eventName] !== undefined) {
      analytics[eventName] += 1;
    } else {
      analytics[eventName] = 1;
    }
    localStorage.setItem('ideal_analytics', JSON.stringify(analytics));
    this.broadcastChange('analytics_updated', analytics);
  }
};
