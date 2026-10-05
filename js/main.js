/* introduced by prompt ten */
/* introduced by prompt eleven */
/* introduced by prompt twelve */
/* introduced by prompt thirteen */
/* introduced by prompt fourteen */
/* introduced by prompt fifteen */
/* introduced by prompt sixteen */
/* introduced by prompt seventeen */
// Aura Artistry — Global Application Bootstrapper

import { migrateAuraPrefs, showAuraToast } from './utils.js';
import { initPerfEngine } from './perf.js';
import { initA11yEngine } from './a11y.js';
import { initSEOEngine } from './seo.js';
import { initBackgroundEngine } from './background.js';
import { initDelightEngine } from './delight.js';
import { initCursorEngine } from './cursor.js';
import { initServiceEngine } from './service.js';
import { initShop } from './shop.js';
import { initKits } from './kits.js';
import { initChatbot } from './chatbot.js';
import { updateCartUI } from './cart.js';
import { initVIPPage } from './vip.js';
import { initHelpPage } from './help.js';
import { initGalleryPage } from './gallery.js';
import { initReaderPage } from './reader.js';
import { initDropsEngine } from './drops.js';
import { initStoriesEngine } from './stories.js';
import { initMoodEngine } from './moods.js';
import { initOrderEngine } from './order.js';
import { initPortalEngine } from './portal.js';
import { initPalette } from './palette.js';

// Setup Window Error Toast Handler in Dev Mode
window.addEventListener('error', (e) => {
  if (process.env.NODE_ENV !== 'production') {
    showAuraToast(`Script Error: ${e.message}`, 'error');
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // Hardening Boot Sequence: utils -> perf -> a11y -> seo -> background -> delight & cursor
  migrateAuraPrefs();
  initPerfEngine();
  initA11yEngine();
  initSEOEngine();
  initBackgroundEngine();

  console.log('🌌 Aura Artistry System Online v1.7.0 (Prompt 17 Micro-Interactions & Easter Eggs Pass)');

  updateCartUI();
  initChatbot();
  initPalette();
  initServiceEngine();

  // Initialize Egg Director and Cursor last
  initDelightEngine();
  initCursorEngine();

  if (document.getElementById('vip-points-count')) {
    initVIPPage();
  }
  if (document.getElementById('help-accordion-container')) {
    initHelpPage();
  }
  if (document.getElementById('portfolio-gallery-root')) {
    initGalleryPage();
  }
  if (document.getElementById('comic-reader-root')) {
    initReaderPage();
  }

  // Prompt 13 Page Boots
  if (document.getElementById('drops-root')) {
    initMoodEngine('urge');
    initDropsEngine();
  }
  if (document.getElementById('stories-root')) {
    initMoodEngine('love');
    initStoriesEngine();
  }

  // Prompt 14 Page Boots
  if (document.getElementById('custom-order-root')) {
    initMoodEngine('blueprint');
    initOrderEngine();
  }
  if (document.getElementById('portal-root')) {
    initMoodEngine('cockpit');
    initPortalEngine();
  }

  // Prompt 15 UI Polish: Back-To-Top Rocket
  setupBackToTopRocket();

  // Prompt 15 UI Polish: Bell Notification Dropdown
  setupBellDropdown();

  // Prompt 15 UI Polish: Mobile Sitemap Select
  setupMobileSitemapSelect();

  // Handle mobile menu toggles
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
});

function setupBackToTopRocket() {
  let rocket = document.getElementById('aura-rocket-btn');
  if (!rocket) {
    rocket = document.createElement('button');
    rocket.id = 'aura-rocket-btn';
    rocket.className = 'aura-rocket-btn';
    rocket.setAttribute('aria-label', 'Return to top of page');
    rocket.innerHTML = `
      <span>🚀</span>
      <span class="rocket-flame">🔥</span>
    `;
    document.body.appendChild(rocket);
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      rocket.classList.add('is-visible');
    } else {
      rocket.classList.remove('is-visible');
    }
  });

  rocket.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function setupBellDropdown() {
  const bellBtn = document.getElementById('nav-bell-btn');
  if (!bellBtn) return;

  bellBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    let panel = document.getElementById('bell-dropdown-panel');
    if (panel) {
      panel.classList.toggle('hidden');
      return;
    }

    panel = document.createElement('div');
    panel.id = 'bell-dropdown-panel';
    panel.className = 'absolute right-0 top-12 w-80 sm:w-96 aura-glass border border-purple-500/30 rounded-2xl p-4 z-50 text-xs font-mono-code space-y-3';
    
    panel.innerHTML = `
      <div class="flex items-center justify-between border-b border-white/10 pb-2">
        <span class="font-bold text-white flex items-center gap-2">
          <span>🔔</span> STUDIO NOTIFICATIONS
        </span>
        <button id="mark-read-btn" class="text-[10px] text-cyan-300 hover:text-cyan-200 uppercase font-bold">
          Mark All Read
        </button>
      </div>

      <div class="space-y-2 max-h-60 overflow-y-auto">
        <div class="bell-notif-item">
          <div class="flex items-center justify-between text-amber-300 font-bold text-[11px]">
            <span>🔥 Drop Vault Live</span>
            <span class="text-gray-500 font-normal">2m ago</span>
          </div>
          <div class="text-gray-300 text-[11px] mt-0.5">Holo Dragon PFP Vault is now open for claiming!</div>
        </div>

        <div class="bell-notif-item">
          <div class="flex items-center justify-between text-cyan-300 font-bold text-[11px]">
            <span>💎 New 3D Asset Kit</span>
            <span class="text-gray-500 font-normal">1h ago</span>
          </div>
          <div class="text-gray-300 text-[11px] mt-0.5">Cyberpunk Overlay Pack v2.0 added to 3D Store.</div>
        </div>

        <div class="bell-notif-item">
          <div class="flex items-center justify-between text-emerald-300 font-bold text-[11px]">
            <span>📖 Comic Book Issue #1</span>
            <span class="text-gray-500 font-normal">1d ago</span>
          </div>
          <div class="text-gray-300 text-[11px] mt-0.5">Interactive motion reader & foil covers unlocked.</div>
        </div>
      </div>

      <div class="border-t border-white/10 pt-2 text-center">
        <a href="pages/portal.html" class="text-purple-300 hover:text-white text-[11px] font-bold">
          Open Client Portal Logs →
        </a>
      </div>
    `;

    bellBtn.parentElement.classList.add('relative');
    bellBtn.parentElement.appendChild(panel);

    const markBtn = panel.querySelector('#mark-read-btn');
    if (markBtn) {
      markBtn.addEventListener('click', () => {
        const badge = bellBtn.querySelector('.bell-badge');
        if (badge) badge.remove();
        try {
          const prefs = JSON.parse(localStorage.getItem('auraPrefs') || '{}');
          prefs.unreadNotifs = 0;
          localStorage.setItem('auraPrefs', JSON.stringify(prefs));
        } catch(e) {}
        panel.classList.add('hidden');
      });
    }
  });

  document.addEventListener('click', (e) => {
    const panel = document.getElementById('bell-dropdown-panel');
    if (panel && !panel.contains(e.target) && !bellBtn.contains(e.target)) {
      panel.classList.add('hidden');
    }
  });
}

function setupMobileSitemapSelect() {
  const select = document.getElementById('mobile-sitemap-select');
  if (select) {
    select.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val) window.location.href = val;
    });
  }
}

/*
 * ==============================================================================
 * PROMPT SEVENTEEN DELIGHT REPORT — MICRO-INTERACTIONS & EASTER EGGS PASS
 * ==============================================================================
 * Deliverables (Exactly 11 Files):
 *
 * CREATED FILES:
 * 1. /js/fx.js — Single overlay canvas engine (bursts, confetti, stardust, floatKarma, coinSpin, pulseElement), 120 particle cap, auto-cleanup after 3s idle, calm mode & touch fallbacks.
 * 2. /js/delight.js — Egg Director (reads eggs config, delegated router, local auraPrefs.eggs persistence, AURA10 unlocker, stargate overlay, loyalty tooltip, portal findings, all-eggs bonus).
 * 3. /css/delight.css — Tooltip glass style, transform-only keyframes (wink, backflip, purr, wiggle, coin-spin, pulse-flash), stargate gradient tunnel.
 *
 * UPDATED & CREATED FILES:
 * 4. /js/cursor.js — Stardust cursor trail on pointer move (40ms throttle, 600ms particle life, violet-cyan colors), disabled in calm mode, on touch, or overlay modals.
 * 5. /js/service.js — Orbit chips hover sparkles, mascot busts & emote card entry nod observer.
 * 6. /js/data.js — validDiscountCodes (AURA10, SAVE5, DROP10) & easterEggsConfig for all 7 secrets.
 * 7. /js/chatbot.js — Chatbot reaction handler for fired eggs & 'easter eggs' hint intent.
 * 8. /js/kits.js — Support for AURA10 discount code and box-purr egg attributes.
 * 9. /css/components.css — Updated header with prompt 17 comment and component utilities.
 * 10. /index.html — Linked /css/delight.css, prompt 17 header comment.
 * 11. /js/main.js — Updated bootstrapper sequence (delight & cursor initialized last) and final summary report.
 *
 * EASTER EGGS INVENTORY (7/7 ACTIVE):
 * 1. combo-aura — Typing A-U-R-A triggers stardust burst, gold toast, unlocks AURA10 (10% off).
 * 2. planet-wink — 3-click hero planet orb winks, moon backflips, toast "The planet noticed you".
 * 3. logo-nova — 5-click logo burst with 80 star particles + 1s title shimmer (10s throttle).
 * 4. box-purr — 1s press on 3D Kit Box triggers purr shake + "contents: mostly digital love" tooltip.
 * 5. stargate — 7-click 404 beacon opens fullscreen stargate tunnel with "you wandered far enough" message.
 * 6. edge-of-aura — First scroll to footer fires confetti & "You reached the edge of the aura" chip.
 * 7. coin-karma — Double-click price chips spins coin & floats "+1 karma" in Reddit orange.
 * ==============================================================================
 */
