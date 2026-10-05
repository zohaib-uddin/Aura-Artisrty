/* introduced by prompt sixteen */
// Aura Artistry — Performance Manager, Frame Scheduler & Particle Governor

import { safeStorage, showAuraToast } from './utils.js';

let ticksMap = new Map(); // id -> { fn, priority, fpsCap, lastTick }
let isRunning = false;
let rafId = null;

// Frame Budget Monitor
let frameCount = 0;
let consecutiveSlowFrames = 0;
let lastFrameTime = performance.now();
let currentFrameTimeMs = 16.6;
let frameBudgetExceeded = false;

// Governor State
let currentTier = 'high'; // 'high' | 'medium' | 'low'
let isManualOverride = false;

// Determine hardware tier
export function detectHardwareTier() {
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;

  if (cores < 4 || memory < 4) {
    return 'low';
  } else if (cores < 8 || memory < 8) {
    return 'medium';
  }
  return 'high';
}

export function initPerfEngine() {
  const prefs = safeStorage.getItem('auraPrefs', {}) || {};
  
  if (prefs.manualPerfTier) {
    currentTier = prefs.manualPerfTier;
    isManualOverride = true;
  } else {
    currentTier = detectHardwareTier();
  }

  // Check battery API if available
  if ('getBattery' in navigator) {
    navigator.getBattery().then(battery => {
      if (!battery.charging && battery.level <= 0.2) {
        if (!isManualOverride) {
          currentTier = 'low';
          showAuraToast('Battery low. Performance governor set to Low tier to preserve energy.', 'info');
        }
      }
    }).catch(() => {});
  }

  // Start master loop
  startMasterLoop();

  // Handle visibility change to pause decorative ticks
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pauseMasterLoop();
    } else {
      startMasterLoop();
    }
  });

  console.log(`⚡ Aura Perf Engine Initialized. Governor Tier: [${currentTier.toUpperCase()}]`);
}

function startMasterLoop() {
  if (isRunning) return;
  isRunning = true;
  lastFrameTime = performance.now();
  rafId = requestAnimationFrame(masterTick);
}

function pauseMasterLoop() {
  isRunning = false;
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function masterTick(now) {
  if (!isRunning) return;

  const delta = now - lastFrameTime;
  lastFrameTime = now;
  currentFrameTimeMs = delta;

  // Frame budget check (20ms threshold = 50fps)
  if (delta > 20) {
    consecutiveSlowFrames++;
    if (consecutiveSlowFrames >= 60) {
      if (!frameBudgetExceeded) {
        frameBudgetExceeded = true;
        showAuraToast('High frame render time detected. Automatically throttling decorative animations.', 'warning');
        downgradeGovernorTier();
      }
    }
  } else {
    consecutiveSlowFrames = Math.max(0, consecutiveSlowFrames - 1);
    if (consecutiveSlowFrames === 0 && frameBudgetExceeded) {
      frameBudgetExceeded = false;
    }
  }

  const isDocumentHidden = document.hidden;
  const prefs = safeStorage.getItem('auraPrefs', {}) || {};
  const isCalmMode = prefs.calmMode || false;

  ticksMap.forEach((item, id) => {
    // Skip decorative ticks if hidden, calm mode, or budget exceeded
    if (item.priority === 3 && (isDocumentHidden || isCalmMode || frameBudgetExceeded || currentTier === 'low')) {
      return;
    }

    // Skip standard ticks if hidden
    if (item.priority === 2 && isDocumentHidden) {
      return;
    }

    // FPS Capping check
    if (item.fpsCap && item.fpsCap < 60) {
      const interval = 1000 / item.fpsCap;
      if (now - item.lastTick < interval) return;
    }

    try {
      item.fn(now, delta);
      item.lastTick = now;
    } catch (err) {
      console.error(`Perf tick error in [${id}]:`, err);
    }
  });

  rafId = requestAnimationFrame(masterTick);
}

export function registerTick(id, fn, priority = 2, fpsCap = 60) {
  ticksMap.set(id, {
    fn,
    priority, // 1 = Core, 2 = Standard, 3 = Decorative
    fpsCap,
    lastTick: performance.now()
  });
}

export function unregisterTick(id) {
  ticksMap.delete(id);
}

export function getTier() {
  return currentTier;
}

export function setTier(tier, manual = true) {
  currentTier = tier;
  if (manual) {
    isManualOverride = true;
    const prefs = safeStorage.getItem('auraPrefs', {}) || {};
    prefs.manualPerfTier = tier;
    safeStorage.setItem('auraPrefs', prefs);
    showAuraToast(`Performance Governor set to ${tier.toUpperCase()} mode.`, 'info');
  }
}

function downgradeGovernorTier() {
  if (isManualOverride) return;
  if (currentTier === 'high') {
    currentTier = 'medium';
  } else if (currentTier === 'medium') {
    currentTier = 'low';
  }
}

export function getBudget() {
  return {
    frameTimeMs: Math.round(currentFrameTimeMs * 10) / 10,
    fps: Math.min(60, Math.round(1000 / (currentFrameTimeMs || 16.6))),
    tier: currentTier,
    budgetExceeded: frameBudgetExceeded
  };
}

// Dynamic Import / Observer Helper for Heavy 3D / GSAP Visuals
export function setupLazy3DViewports(containerSelector, onEnterViewport) {
  if (!('IntersectionObserver' in window)) {
    onEnterViewport();
    return;
  }

  const elements = document.querySelectorAll(containerSelector);
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        onEnterViewport(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { rootMargin: '200px' });

  elements.forEach(el => observer.observe(el));
}
