/* introduced by prompt sixteen */
// Aura Artistry — Storage Hardening, Versioned Migration & Global Utilities

const memoryStorage = new Map();

export function showAuraToast(message, type = 'info') {
  let container = document.getElementById('aura-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'aura-toast-container';
    container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  const borderColor = type === 'error' ? 'border-rose-500/50' : type === 'warning' ? 'border-amber-500/50' : 'border-cyan-500/50';
  const textColor = type === 'error' ? 'text-rose-200' : type === 'warning' ? 'text-amber-200' : 'text-cyan-200';
  
  toast.className = `aura-glass p-3.5 rounded-xl border ${borderColor} ${textColor} text-xs font-mono-code shadow-2xl pointer-events-auto transition-all duration-300 opacity-0 transform translate-y-2 flex items-center justify-between gap-3`;
  
  toast.innerHTML = `
    <div class="flex items-center gap-2">
      <span>${type === 'error' ? '🚨' : type === 'warning' ? '⚠️' : '✨'}</span>
      <span>${message}</span>
    </div>
    <button type="button" class="text-gray-400 hover:text-white text-xs font-bold" onclick="this.parentElement.remove()" aria-label="Dismiss notification">✕</button>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('opacity-0', 'translate-y-2');
  });

  setTimeout(() => {
    if (toast.parentElement) {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 300);
    }
  }, 4000);
}

export const safeStorage = {
  getItem(key, defaultVal = null) {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) {
        return JSON.parse(raw);
      }
      return memoryStorage.get(key) ?? defaultVal;
    } catch (e) {
      return memoryStorage.get(key) ?? defaultVal;
    }
  },

  setItem(key, value) {
    const serialized = JSON.stringify(value);
    try {
      localStorage.setItem(key, serialized);
      memoryStorage.set(key, value);
    } catch (e) {
      memoryStorage.set(key, value);
      if (e.name === 'QuotaExceededError' || e.code === 22) {
        showAuraToast('Local storage quota exceeded. Running in temporary memory mode.', 'warning');
      }
    }
  },

  removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {}
    memoryStorage.delete(key);
  }
};

// Debounced Single Storage Writer
const writerTimers = new Map();
export function debouncedSaveStorage(key, value, delay = 300) {
  if (writerTimers.has(key)) {
    clearTimeout(writerTimers.get(key));
  }
  const timer = setTimeout(() => {
    safeStorage.setItem(key, value);
    writerTimers.delete(key);
  }, delay);
  writerTimers.set(key, timer);
}

// Versioned Migration Path
export function migrateAuraPrefs() {
  const currentVersion = '1.6.0';
  const prefs = safeStorage.getItem('auraPrefs', {}) || {};
  if (!prefs.version || prefs.version !== currentVersion) {
    prefs.version = currentVersion;
    if (prefs.calmMode === undefined) prefs.calmMode = false;
    if (prefs.unreadNotifs === undefined) prefs.unreadNotifs = 3;
    if (!prefs.recentSearches) prefs.recentSearches = [];
    if (!prefs.callsign) prefs.callsign = 'AURA-PILOT-01';
    safeStorage.setItem('auraPrefs', prefs);
  }
  return prefs;
}

export function debounce(fn, delay = 200) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn.apply(this, args), delay);
  };
}

export function throttle(fn, limit = 100) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

export function formatCurrency(amount) {
  return `$${Number(amount).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

export function safeJSONParse(str, fallback = {}) {
  try {
    return JSON.parse(str);
  } catch (e) {
    return fallback;
  }
}
