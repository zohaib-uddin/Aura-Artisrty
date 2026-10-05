/* introduced by prompt seventeen */
// Aura Artistry — Egg Director, Micro-Interactions, Loyalty Tooltip & Secret Findings Engine

import { safeStorage, debouncedSaveStorage, showAuraToast } from './utils.js';
import { easterEggsConfig } from './data.js';
import { burst, confetti, coinSpin, floatKarma, pulseElement } from './fx.js';

// In-Memory Session Flags
const sessionEggs = new Set();
let comboBuffer = [];
let comboTimer = null;
let clickCounts = {};
let lastLogoNovaTime = 0;
let lastKarmaTime = {};
let boxHoldTimer = null;
let hasReachedFooter = false;

function getAuraPrefs() {
  return safeStorage.getItem('auraPrefs', {
    cart: [],
    loyaltyPoints: 300,
    eggs: {},
    unlockedDiscounts: []
  });
}

function saveEggDeviceFlag(eggId) {
  const prefs = getAuraPrefs();
  if (!prefs.eggs) prefs.eggs = {};
  prefs.eggs[eggId] = true;

  if (eggId === 'combo-aura') {
    if (!prefs.unlockedDiscounts) prefs.unlockedDiscounts = [];
    if (!prefs.unlockedDiscounts.includes('AURA10')) {
      prefs.unlockedDiscounts.push('AURA10');
    }
  }

  debouncedSaveStorage('auraPrefs', prefs);
  checkAllEggsCompleted();
}

export function isEggFound(eggId) {
  const prefs = getAuraPrefs();
  return (prefs.eggs && prefs.eggs[eggId]) || sessionEggs.has(eggId);
}

export function getFoundEggsCount() {
  const prefs = getAuraPrefs();
  const deviceEggs = Object.keys(prefs.eggs || {}).filter(k => prefs.eggs[k]);
  const combined = new Set([...deviceEggs, ...sessionEggs]);
  return combined.size;
}

export function getNextUnfoundEggHint() {
  for (const egg of easterEggsConfig) {
    if (!isEggFound(egg.id)) {
      switch (egg.id) {
        case 'combo-aura': return "Type the 4-letter studio name anywhere outside an input field.";
        case 'planet-wink': return "Try triple-clicking the hero planet orb on the homepage.";
        case 'logo-nova': return "Give the navbar logo a rapid 5-click burst.";
        case 'box-purr': return "Hold down press on the 3D Kit Box card for a full second.";
        case 'stargate': return "Search for missing coordinates on the 404 beacon 7 times.";
        case 'edge-of-aura': return "Scroll all the way down to the studio footer landmark.";
        case 'coin-karma': return "Double-click any price chip to tip karma to the artist.";
      }
    }
  }
  return "You have unlocked all 7 secrets! You are an Aura Grandmaster! ✨";
}

// Check if all 7 eggs are completed
function checkAllEggsCompleted() {
  if (getFoundEggsCount() >= 7) {
    const prefs = getAuraPrefs();
    if (!prefs.allEggsBonusGranted) {
      prefs.allEggsBonusGranted = true;
      prefs.loyaltyPoints = (prefs.loyaltyPoints || 300) + 100;
      debouncedSaveStorage('auraPrefs', prefs);

      confetti();
      showAuraToast('🏆 ALL 7 SECRETS FOUND! +100 Bonus PTS Granted!', 'success');
      updateLoyaltyPill();
    }
  }
}

// 1. Combo Detector: A-U-R-A
function initComboDetector() {
  window.addEventListener('keydown', (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;

    const targetTag = e.target.tagName ? e.target.tagName.toLowerCase() : '';
    if (targetTag === 'input' || targetTag === 'textarea' || targetTag === 'select' || e.target.isContentEditable) {
      comboBuffer = [];
      return;
    }

    const key = e.key.toLowerCase();
    if (!/^[a-z]$/.test(key)) {
      comboBuffer = [];
      return;
    }

    comboBuffer.push(key);
    if (comboBuffer.length > 4) comboBuffer.shift();

    if (comboTimer) clearTimeout(comboTimer);
    comboTimer = setTimeout(() => { comboBuffer = []; }, 2000);

    if (comboBuffer.join('') === 'aura') {
      comboBuffer = [];
      fireEgg('combo-aura', { x: window.innerWidth / 2, y: window.innerHeight / 3 });
    }
  });
}

// 2. Click & Delegated Router
function initDelegatedRouter() {
  document.addEventListener('click', (e) => {
    // Planet Wink (3 clicks)
    const planetEl = e.target.closest('#hero-planet-orb, .hero-planet-orb, [data-egg="planet"]');
    if (planetEl) {
      clickCounts['planet'] = (clickCounts['planet'] || 0) + 1;
      if (clickCounts['planet'] >= 3) {
        clickCounts['planet'] = 0;
        fireEgg('planet-wink', { el: planetEl, x: e.clientX, y: e.clientY });
      } else if (sessionEggs.has('planet-wink')) {
        pulseElement(planetEl);
      }
      return;
    }

    // Logo Nova (5 clicks)
    const logoEl = e.target.closest('#nav-logo, .aura-logo, .logo-nova-target');
    if (logoEl) {
      clickCounts['logo'] = (clickCounts['logo'] || 0) + 1;
      if (clickCounts['logo'] >= 5) {
        clickCounts['logo'] = 0;
        const now = Date.now();
        if (now - lastLogoNovaTime >= 10000) {
          lastLogoNovaTime = now;
          fireEgg('logo-nova', { el: logoEl, x: e.clientX, y: e.clientY });
        } else {
          showAuraToast('Logo Nova recharging... ⚡', 'info');
        }
      }
      return;
    }

    // Stargate 404 Beacon (7 clicks)
    const beaconEl = e.target.closest('#beacon-404, .beacon-404, [data-egg="stargate"]');
    if (beaconEl) {
      clickCounts['stargate'] = (clickCounts['stargate'] || 0) + 1;
      if (clickCounts['stargate'] >= 7) {
        clickCounts['stargate'] = 0;
        fireEgg('stargate', { el: beaconEl });
      } else {
        pulseElement(beaconEl);
      }
      return;
    }
  });

  // Double Click Coin Karma
  document.addEventListener('dblclick', (e) => {
    const priceChip = e.target.closest('.price-chip, .payment-chip, [data-price], .aura-price');
    if (priceChip) {
      const chipId = priceChip.id || priceChip.textContent.trim();
      const now = Date.now();
      if (!lastKarmaTime[chipId] || now - lastKarmaTime[chipId] >= 2000) {
        lastKarmaTime[chipId] = now;
        fireEgg('coin-karma', { el: priceChip, x: e.clientX, y: e.clientY });
      }
    }
  });

  // Hold Box Purr
  document.addEventListener('mousedown', (e) => {
    const boxEl = e.target.closest('.kit-box-card, #kit-box, [data-egg="box"]');
    if (boxEl) {
      boxHoldTimer = setTimeout(() => {
        fireEgg('box-purr', { el: boxEl });
      }, 1000);
    }
  });

  document.addEventListener('mouseup', () => {
    if (boxHoldTimer) {
      clearTimeout(boxHoldTimer);
      boxHoldTimer = null;
    }
  });

  document.addEventListener('touchstart', (e) => {
    const boxEl = e.target.closest('.kit-box-card, #kit-box, [data-egg="box"]');
    if (boxEl) {
      boxHoldTimer = setTimeout(() => {
        fireEgg('box-purr', { el: boxEl });
      }, 1000);
    }
  }, { passive: true });

  document.addEventListener('touchend', () => {
    if (boxHoldTimer) {
      clearTimeout(boxHoldTimer);
      boxHoldTimer = null;
    }
  });

  // Scroll Edge of Aura (Footer reach)
  window.addEventListener('scroll', () => {
    if (hasReachedFooter || sessionEggs.has('edge-of-aura')) return;
    const footer = document.querySelector('footer');
    if (footer) {
      const rect = footer.getBoundingClientRect();
      if (rect.top <= window.innerHeight) {
        hasReachedFooter = true;
        fireEgg('edge-of-aura', {});
      }
    }
  }, { passive: true });
}

// Central Fire Egg Router
export function fireEgg(eggId, payload = {}) {
  const egg = easterEggsConfig.find(e => e.id === eggId);
  if (!egg) return;

  sessionEggs.add(eggId);
  if (egg.onceScope === 'device') {
    saveEggDeviceFlag(eggId);
  }

  showAuraToast(egg.toast, 'gold');

  switch (eggId) {
    case 'combo-aura':
      burst(payload.x || window.innerWidth / 2, payload.y || window.innerHeight / 3, ['#f59e0b', '#ec4899', '#a855f7'], 50);
      unlockDiscountCode('AURA10');
      break;

    case 'planet-wink':
      if (payload.el) {
        payload.el.classList.add('wink');
        const moon = payload.el.querySelector('.hero-moon, [data-moon]');
        if (moon) moon.classList.add('moon-backflip');
        setTimeout(() => {
          payload.el.classList.remove('wink');
          if (moon) moon.classList.remove('moon-backflip');
        }, 650);
      }
      burst(payload.x || window.innerWidth / 2, payload.y || window.innerHeight / 2, ['#06b6d4', '#3b82f6', '#f59e0b']);
      break;

    case 'logo-nova':
      if (payload.el) {
        payload.el.classList.add('aura-shimmer-title');
        setTimeout(() => payload.el.classList.remove('aura-shimmer-title'), 1000);
      }
      burst(payload.x || 100, payload.y || 40, ['#a855f7', '#ec4899', '#ffffff'], 80);
      break;

    case 'box-purr':
      if (payload.el) {
        payload.el.classList.add('purr');
        setTimeout(() => payload.el.classList.remove('purr'), 1200);
      }
      break;

    case 'stargate':
      openStargateOverlay();
      break;

    case 'edge-of-aura':
      confetti();
      break;

    case 'coin-karma':
      if (payload.el) coinSpin(payload.el);
      floatKarma(payload.x || window.innerWidth / 2, payload.y || window.innerHeight / 2);
      break;
  }

  renderSecretFindings();
  checkAllEggsCompleted();

  // Notify Chatbot reaction if open
  if (window.onEggFiredReaction) {
    window.onEggFiredReaction(egg);
  }
}

function unlockDiscountCode(code) {
  const prefs = getAuraPrefs();
  if (!prefs.unlockedDiscounts) prefs.unlockedDiscounts = [];
  if (!prefs.unlockedDiscounts.includes(code)) {
    prefs.unlockedDiscounts.push(code);
    debouncedSaveStorage('auraPrefs', prefs);
  }
}

// Stargate Fullscreen Overlay
function openStargateOverlay() {
  let overlay = document.getElementById('aura-stargate-modal');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'aura-stargate-modal';
    overlay.className = 'stargate-overlay fixed inset-0 z-50 flex flex-col items-center justify-center p-6 text-center text-white';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Stargate Space-Time Tunnel');
    overlay.innerHTML = `
      <div class="stargate-tunnel absolute inset-0 pointer-events-none"></div>
      <div class="relative z-10 max-w-lg aura-glass-floating p-8 rounded-3xl border border-cyan-500/50 shadow-2xl space-y-6">
        <div class="inline-block px-3 py-1 bg-cyan-500/20 text-cyan-300 font-mono-code text-xs rounded-full border border-cyan-400/40">
          STARGATE TERMINAL v1.7
        </div>
        <h2 class="text-2xl font-syne font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-300 to-amber-300">
          Dimensional Rift Opened
        </h2>
        <p class="font-mono-code text-sm text-cyan-200/90 tracking-wide leading-relaxed bg-black/40 p-4 rounded-xl border border-purple-500/20">
          "you wandered far enough to see the wires"
        </p>
        <div class="text-xs text-gray-400">
          Coordinates 404 resolved into pure source energy. All 3D meshes rendered in real-time.
        </div>
        <button id="close-stargate-btn" class="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-black font-bold text-sm tracking-wider transition-all transform hover:scale-105 shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-300">
          Return to Reality (ESC)
        </button>
      </div>
    `;
    document.body.appendChild(overlay);

    const closeBtn = overlay.querySelector('#close-stargate-btn');
    closeBtn.focus();

    const closeStargate = () => {
      overlay.remove();
      window.removeEventListener('keydown', handleEsc);
    };

    const handleEsc = (e) => {
      if (e.key === 'Escape') closeStargate();
    };

    closeBtn.addEventListener('click', closeStargate);
    window.addEventListener('keydown', handleEsc);
  }
}

// Loyalty Tooltip Setup
function initLoyaltyTooltip() {
  const loyaltyPill = document.querySelector('#nav-loyalty-pill, .loyalty-pill, #loyalty-pill');
  if (!loyaltyPill) return;

  let tooltipEl = null;

  const showTooltip = () => {
    if (tooltipEl) return;
    const prefs = getAuraPrefs();
    const points = prefs.loyaltyPoints || 300;
    const foundEggs = getFoundEggsCount();

    tooltipEl = document.createElement('div');
    tooltipEl.id = 'aura-loyalty-tooltip';
    tooltipEl.className = 'aura-delight-tooltip fixed z-50 p-4 rounded-2xl w-64 text-xs font-mono-code text-purple-100 border border-purple-500/40 shadow-2xl';
    tooltipEl.innerHTML = `
      <div class="flex items-center justify-between border-b border-purple-500/30 pb-2 mb-2 font-bold text-amber-300">
        <span>✨ VIP ROYALTY PTS</span>
        <span class="text-sm font-extrabold text-white">${points} PTS</span>
      </div>
      <div class="space-y-1.5 text-gray-300 text-[11px]">
        <div class="flex justify-between"><span>📦 Orders:</span><span class="text-emerald-400">+${Math.floor(points * 0.6)}</span></div>
        <div class="flex justify-between"><span>🎁 Redeems:</span><span class="text-amber-400">0</span></div>
        <div class="flex justify-between"><span>🥚 Secrets Found:</span><span class="text-cyan-300">${foundEggs} / 7</span></div>
      </div>
      <a href="/pages/vip.html" class="block mt-3 text-center py-1.5 bg-purple-600/30 hover:bg-purple-600/50 text-cyan-300 font-bold rounded-lg border border-cyan-400/30 transition-colors">
        View VIP Perks →
      </a>
    `;

    document.body.appendChild(tooltipEl);
    loyaltyPill.setAttribute('aria-describedby', 'aura-loyalty-tooltip');

    const rect = loyaltyPill.getBoundingClientRect();
    tooltipEl.style.left = `${Math.min(window.innerWidth - 270, Math.max(10, rect.left - 40))}px`;
    tooltipEl.style.top = `${rect.bottom + 10}px`;
  };

  const hideTooltip = () => {
    if (tooltipEl) {
      tooltipEl.remove();
      tooltipEl = null;
      loyaltyPill.removeAttribute('aria-describedby');
    }
  };

  loyaltyPill.addEventListener('mouseenter', showTooltip);
  loyaltyPill.addEventListener('mouseleave', hideTooltip);
  loyaltyPill.addEventListener('focus', showTooltip);
  loyaltyPill.addEventListener('blur', hideTooltip);
}

function updateLoyaltyPill() {
  const prefs = getAuraPrefs();
  const points = prefs.loyaltyPoints || 300;
  const pillVal = document.querySelector('.loyalty-points-val, #loyalty-points-val');
  if (pillVal) {
    pillVal.textContent = `${points} PTS`;
  }
}

// Render Secret Findings Chip Group in Portal
export function renderSecretFindings() {
  const container = document.querySelector('#portal-secret-findings, .portal-secret-findings');
  if (!container) return;

  const prefs = getAuraPrefs();
  const deviceEggs = prefs.eggs || {};

  container.innerHTML = `
    <div class="aura-glass p-6 rounded-2xl border border-purple-500/30 space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-syne font-bold text-amber-300 flex items-center gap-2">
          <span>🥚</span> Secret Findings (${getFoundEggsCount()} / 7 Medals)
        </h3>
        <span class="text-xs font-mono-code text-cyan-300">${getFoundEggsCount() === 7 ? '🏆 ALL COMPLETED' : 'Keep Exploring'}</span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
        ${easterEggsConfig.map(egg => {
          const found = isEggFound(egg.id);
          return `
            <div class="p-2.5 rounded-xl border text-xs font-mono-code flex items-center gap-2 ${found ? 'bg-amber-500/10 border-amber-400/40 text-amber-200' : 'bg-black/30 border-gray-800 text-gray-600'}">
              <span>${found ? '⭐' : '🔒'}</span>
              <span class="truncate">${egg.id}</span>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

export function initDelightEngine() {
  initComboDetector();
  initDelegatedRouter();
  initLoyaltyTooltip();
  renderSecretFindings();
  console.log('✨ Aura Artistry Egg Director & Delight Engine Online');
}
