/**
 * Kamlavati Hr. Sec. School, Sahupuram - Alumni Connect - Progressive Web App (PWA) Manager
 * Postgraduate Alumni Connect - Progressive Web App (PWA) Manager
 * Cross-platform installation support: Chrome Desktop, Android, iOS Safari, Edge, Samsung Internet
 * Official Academic Portal: #
 */

(function () {
  'use strict';

  // State Variables
  let deferredPrompt = null;
  const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

  // DOM Elements
  let installNavBtn = null;
  let installBanner = null;
  let iosModal = null;
  let offlineBadge = null;

  function isMobileView() {
    return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }

  // ==========================================
  // 1. Register Service Worker
  // ==========================================
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js')
        .then((registration) => {
          console.log('[PWA] Service Worker registered with scope:', registration.scope);

          registration.onupdatefound = () => {
            const installingWorker = registration.installing;
            if (installingWorker == null) return;

            installingWorker.onstatechange = () => {
              if (installingWorker.state === 'installed') {
                if (navigator.serviceWorker.controller) {
                  console.log('[PWA] New version available! Ready to refresh.');
                  showUpdateToast();
                } else {
                  console.log('[PWA] Content is cached for offline use.');
                }
              }
            };
          };
        })
        .catch((error) => {
          console.warn('[PWA] Service Worker registration failed:', error);
        });
    });
  }

  // ==========================================
  // 2. DOM Initialization
  // ==========================================
  function bootstrapPwa() {
    initDOMElements();
    setupNetworkListeners();
    setupAppInstallExperience();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapPwa);
  } else {
    bootstrapPwa();
  }

  function initDOMElements() {
    installNavBtn = document.getElementById('pwa-install-btn') || document.getElementById('btn-install-app');
    installBanner = document.getElementById('pwa-install-banner');
    iosModal = document.getElementById('pwa-ios-modal') || document.getElementById('ios-install-modal');
    offlineBadge = document.getElementById('offline-indicator');

    const bannerCloseBtn = document.getElementById('pwa-banner-close') || document.getElementById('banner-close-btn');
    const bannerInstallBtn = document.getElementById('pwa-banner-action') || document.getElementById('banner-install-btn');
    const bannerGuideBtn = document.getElementById('banner-guide-btn');
    const iosModalClose = document.getElementById('pwa-ios-close') || document.getElementById('ios-modal-close-btn');
    const chromeModal = document.getElementById('pwa-chrome-install-modal');
    const chromeModalClose = document.getElementById('chrome-install-close-btn');
    const chromeModalGotIt = document.getElementById('chrome-install-got-it-btn');
    const chromeDirectInstallBtn = document.getElementById('chrome-install-direct-btn');

    if (chromeDirectInstallBtn) {
      chromeDirectInstallBtn.addEventListener('click', () => {
        if (deferredPrompt) {
          try {
            deferredPrompt.prompt();
            deferredPrompt.userChoice.then((choiceResult) => {
              if (choiceResult && choiceResult.outcome === 'accepted') {
                closeChromeInstallModal();
                updateUiForInstalledMode();
              }
              deferredPrompt = null;
              chromeDirectInstallBtn.classList.add('hidden');
            }).catch(() => {});
          } catch (err) {}
        }
      });
    }

    if (installNavBtn) {
      installNavBtn.addEventListener('click', handleInstallClick);
    }

    if (bannerInstallBtn) {
      bannerInstallBtn.addEventListener('click', handleInstallClick);
    }

    if (bannerGuideBtn) {
      bannerGuideBtn.addEventListener('click', () => {
        openBrowserInstallGuide();
      });
    }

    if (bannerCloseBtn) {
      bannerCloseBtn.addEventListener('click', () => {
        dismissPwaBanner(true);
      });
    }

    if (iosModalClose && iosModal) {
      iosModalClose.addEventListener('click', () => {
        iosModal.classList.add('hidden');
        document.body.style.overflow = '';
      });
    }

    if (chromeModalClose) {
      chromeModalClose.addEventListener('click', closeChromeInstallModal);
    }

    if (chromeModalGotIt) {
      chromeModalGotIt.addEventListener('click', closeChromeInstallModal);
    }

    if (chromeModal) {
      chromeModal.addEventListener('click', (e) => {
        if (e.target === chromeModal) closeChromeInstallModal();
      });
    }

    // Close modals on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeChromeInstallModal();
        if (iosModal) iosModal.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });

    // Window resize handler to adapt banner and reopen pill
    window.addEventListener('resize', () => {
      if (!isStandalone) {
        const isDismissed = sessionStorage.getItem('khss_pwa_banner_dismissed');
        if (isDismissed && isMobileView()) {
          showReopenPill();
        } else if (!isMobileView()) {
          hideReopenPill();
        }
      }
    });
  }

  // ==========================================
  // 3. Multi-Platform Browser Guide & Modals
  // ==========================================
  function switchInstallGuideTab(tabId) {
    const tabs = ['chrome', 'safari', 'other'];
    tabs.forEach((t) => {
      const btn = document.getElementById(`pwa-tab-${t}`);
      const panel = document.getElementById(`panel-${t}`);
      if (btn) {
        if (t === tabId) {
          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');
        } else {
          btn.classList.remove('active');
          btn.setAttribute('aria-selected', 'false');
        }
      }
      if (panel) {
        if (t === tabId) {
          panel.classList.remove('hidden');
        } else {
          panel.classList.add('hidden');
        }
      }
    });

    // Dynamically adjust the pointer hint direction
    const hintIcon = document.getElementById('pwa-pointer-icon');
    const hintText = document.getElementById('pwa-pointer-text');
    if (tabId === 'safari') {
      if (hintIcon) hintIcon.innerHTML = '<i class="fa-solid fa-arrow-down"></i>';
      if (hintText) hintText.innerHTML = 'Look at the <strong>bottom toolbar</strong> of Safari';
    } else if (tabId === 'other') {
      if (hintIcon) hintIcon.innerHTML = '<i class="fa-solid fa-compass"></i>';
      if (hintText) hintText.innerHTML = 'Look at your <strong>browser menu (☰ / ⋮)</strong>';
    } else {
      if (hintIcon) hintIcon.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
      if (hintText) hintText.innerHTML = 'Look at the <strong>top-right (⋮)</strong> of your Chrome browser';
    }
  }

  function openBrowserInstallGuide(platform) {
    const chromeModal = document.getElementById('pwa-chrome-install-modal');
    const directBtn = document.getElementById('chrome-install-direct-btn');

    // Auto-detect browser platform if not provided
    if (!platform) {
      if (isIos) {
        platform = 'safari';
      } else if (/SamsungBrowser|Firefox|OPR|Opera/i.test(navigator.userAgent)) {
        platform = 'other';
      } else {
        platform = 'chrome';
      }
    }

    switchInstallGuideTab(platform);

    if (directBtn) {
      if (deferredPrompt) {
        directBtn.classList.remove('hidden');
      } else {
        directBtn.classList.add('hidden');
      }
    }

    // Hide bottom banner temporarily while guide is open
    if (installBanner) {
      installBanner.classList.add('hidden');
    }

    if (chromeModal) {
      chromeModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeChromeInstallModal() {
    const chromeModal = document.getElementById('pwa-chrome-install-modal');
    if (chromeModal) {
      chromeModal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }

  // ==========================================
  // 4. Banner & Reopen Pill Controls
  // ==========================================
  function showPwaBanner() {
    if (!installBanner) installBanner = document.getElementById('pwa-install-banner');
    if (installBanner) {
      installBanner.classList.remove('hidden');
      hideReopenPill();
    }
  }

  function dismissPwaBanner(persist) {
    if (!installBanner) installBanner = document.getElementById('pwa-install-banner');
    if (installBanner) {
      installBanner.classList.add('hidden');
    }
    if (persist) {
      sessionStorage.setItem('khss_pwa_banner_dismissed', 'true');
    }
    if (isMobileView() && !isStandalone) {
      showReopenPill();
    }
  }

  function showReopenPill() {
    const pill = document.getElementById('pwa-reopen-pill');
    if (pill && !isStandalone) {
      pill.classList.remove('hidden');
    }
  }

  function hideReopenPill() {
    const pill = document.getElementById('pwa-reopen-pill');
    if (pill) {
      pill.classList.add('hidden');
    }
  }

  function checkAndShowBanner(instant) {
    if (isStandalone) return;
    const isDismissed = sessionStorage.getItem('khss_pwa_banner_dismissed');

    if (isDismissed) {
      if (isMobileView()) {
        showReopenPill();
      }
      return;
    }

    if (!installBanner) installBanner = document.getElementById('pwa-install-banner');
    if (installBanner) {
      // In mobile view, pop up instantly (within 350ms)!
      const delay = instant ? 300 : (isMobileView() ? 350 : 2000);
      setTimeout(() => {
        if (!isStandalone && !sessionStorage.getItem('khss_pwa_banner_dismissed')) {
          installBanner.classList.remove('hidden');
          hideReopenPill();
        }
      }, delay);
    }
  }

  // ==========================================
  // 5. PWA Install Flow
  // ==========================================
  function setupAppInstallExperience() {
    if (isStandalone) {
      console.log('[PWA] Running in standalone installed mode');
      updateUiForInstalledMode();
      return;
    }

    // Always trigger instant mobile bottom popup for install as app
    checkAndShowBanner(true);

    // Desktop Chrome & Android emit beforeinstallprompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      console.log('[PWA] beforeinstallprompt event captured');

      if (installNavBtn) {
        installNavBtn.classList.remove('hidden');
        installNavBtn.classList.add('visible');
      }

      const directBtn = document.getElementById('chrome-install-direct-btn');
      if (directBtn) directBtn.classList.remove('hidden');

      checkAndShowBanner(true);
    });

    // Listen for app installed event
    window.addEventListener('appinstalled', () => {
      console.log('[PWA] khss Alumni App successfully installed');
      deferredPrompt = null;
      updateUiForInstalledMode();
      closeChromeInstallModal();
      hideReopenPill();
      showToast('🎉 Kamlavati Higher Secondary School Alumni Connect installed successfully! Access it anytime from your phone home screen.');
    });
  }

  async function handleInstallClick(e) {
    if (e && e.preventDefault) e.preventDefault();

    // 1. Hide the bottom floating banner
    if (installBanner) {
      installBanner.classList.add('hidden');
    }

    // 2. iOS Safari has dedicated share flow
    if (isIos) {
      openBrowserInstallGuide('safari');
      return;
    }

    // 3. Native install prompt trigger (if available)
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
          console.log(`[PWA] User response to install prompt: ${choiceResult.outcome}`);
          if (choiceResult && choiceResult.outcome === 'accepted') {
            closeChromeInstallModal();
            updateUiForInstalledMode();
          } else {
            // User dismissed native prompt: open step-by-step browser guide
            openBrowserInstallGuide('chrome');
          }
          deferredPrompt = null;
        }).catch(() => {
          openBrowserInstallGuide('chrome');
        });
        return;
      } catch (err) {
        console.warn('[PWA] Error launching prompt:', err);
      }
    }

    // 4. If native prompt is not yet ready or unsupported, open the multi-browser installation guide!
    openBrowserInstallGuide();
  }

  function updateUiForInstalledMode() {
    if (installNavBtn) {
      installNavBtn.innerHTML = '<i class="fa-solid fa-check-circle"></i> <span>Installed</span>';
      installNavBtn.classList.add('installed');
      installNavBtn.title = 'App is running as an installed PWA';
    }
    if (installBanner) {
      installBanner.classList.add('hidden');
    }
    hideReopenPill();
  }

  // ==========================================
  // 6. Online / Offline State Monitors
  // ==========================================
  function setupNetworkListeners() {
    function updateOnlineStatus() {
      if (!navigator.onLine) {
        if (offlineBadge) offlineBadge.classList.remove('hidden');
        document.body.classList.add('is-offline');
        showToast('📡 You are offline. Browsing cached records from local storage.');
      } else {
        if (offlineBadge) offlineBadge.classList.add('hidden');
        document.body.classList.remove('is-offline');
      }
    }

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    updateOnlineStatus();
  }

  // ==========================================
  // 7. Toast Notifications
  // ==========================================
  function showToast(message) {
    const existing = document.querySelector('.pwa-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'pwa-toast';
    toast.innerHTML = `<i class="fa-solid fa-info-circle"></i> <span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('show');
    }, 50);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 4500);
  }

  function showUpdateToast() {
    const updateBanner = document.createElement('div');
    updateBanner.className = 'pwa-update-bar';
    updateBanner.innerHTML = `
      <div class="update-content">
        <i class="fa-solid fa-cloud-arrow-down"></i>
        <span>An updated version of Kamlavati Higher Secondary School Alumni Connect is available!</span>
      </div>
      <button class="btn-update-refresh" id="pwa-refresh-btn">Update Now</button>
    `;
    document.body.appendChild(updateBanner);

    document.getElementById('pwa-refresh-btn').addEventListener('click', () => {
      window.location.reload();
    });
  }

  // ==========================================
  // 8. Public Window API Bindings
  // ==========================================
  window.handlePwaInstallClick = handleInstallClick;
  window.showChromeInstallModal = openBrowserInstallGuide;
  window.closeChromeInstallModal = closeChromeInstallModal;
  window.openBrowserInstallGuide = openBrowserInstallGuide;
  window.switchInstallGuideTab = switchInstallGuideTab;
  window.showPwaBanner = showPwaBanner;
  window.dismissPwaBanner = dismissPwaBanner;

})();
