/* introduced by prompt seventeen */
// Aura Artistry — Stardust Cursor Trail Engine

import { trail } from './fx.js';
import { safeStorage } from './utils.js';

let lastTrailTime = 0;
let isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

function isBlockedByOverlay() {
  const isPaletteOpen = document.querySelector('#aura-command-palette:not(.hidden), .aura-command-palette-open');
  const isModalOpen = document.querySelector('[role="dialog"]:not(.hidden), .modal-open');
  const isReaderOpen = document.querySelector('#aura-reader-modal:not(.hidden)');
  const prefs = safeStorage.getItem('auraPrefs', {}) || {};
  const isCalm = prefs.calmMode || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return isTouch || isCalm || isPaletteOpen || isModalOpen || isReaderOpen;
}

export function initCursorEngine() {
  if (isTouch) return;

  window.addEventListener('pointermove', (e) => {
    if (isBlockedByOverlay()) return;

    const now = Date.now();
    if (now - lastTrailTime >= 40) {
      lastTrailTime = now;
      trail(e.clientX, e.clientY);
    }
  }, { passive: true });

  console.log('✨ Aura Artistry Cursor Stardust Trail Active');
}
