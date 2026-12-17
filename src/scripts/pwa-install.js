/**
 * IDEAL STUDY LIBRARY — PWA FIRST-VISIT SMART INSTALL PROMPT
 */

import { ApiBridge } from './api-bridge.js';

let deferredPrompt = null;

export function initPwaInstall() {
  const installBanner = document.getElementById('pwa-install-banner');
  const installBtn = document.getElementById('pwa-install-btn');
  const dismissBtn = document.getElementById('pwa-dismiss-btn');
  const navInstallBtn = document.getElementById('nav-install-app-btn');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;

    // Show nav install button if supported
    if (navInstallBtn) {
      navInstallBtn.style.display = 'inline-flex';
    }

    // Show banner after 30s of engagement if not previously dismissed
    if (!localStorage.getItem('ideal_pwa_dismissed')) {
      setTimeout(() => {
        if (installBanner) installBanner.style.display = 'flex';
      }, 30000);
    }
  });

  async function triggerInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        ApiBridge.trackEvent('pwa_installs');
      }
      deferredPrompt = null;
      if (installBanner) installBanner.style.display = 'none';
    } else {
      alert('To install Ideal Study Library app:\n• On Chrome/Android: Tap menu (⋮) -> "Add to Home screen" or "Install App".\n• On iOS Safari: Tap Share (⎋) -> "Add to Home Screen (➕)".');
    }
  }

  if (installBtn) installBtn.addEventListener('click', triggerInstall);
  if (navInstallBtn) navInstallBtn.addEventListener('click', triggerInstall);

  if (dismissBtn) {
    dismissBtn.addEventListener('click', () => {
      if (installBanner) installBanner.style.display = 'none';
      localStorage.setItem('ideal_pwa_dismissed', 'true');
    });
  }
}
