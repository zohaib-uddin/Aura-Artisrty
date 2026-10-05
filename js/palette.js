/* introduced by prompt fifteen */
// Aura Artistry — Global Command Palette Engine

import { searchIndex } from './data.js';
import { initMoodEngine } from './moods.js';

let activeIndex = -1;
let currentResults = [];
let debounceTimer = null;

function getAuraPrefs() {
  try {
    const raw = localStorage.getItem('auraPrefs');
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveRecentQuery(query) {
  if (!query || query.trim().length < 2) return;
  const prefs = getAuraPrefs();
  const recents = prefs.recentSearches || [];
  const clean = query.trim();
  const updated = [clean, ...recents.filter(q => q.toLowerCase() !== clean.toLowerCase())].slice(0, 5);
  prefs.recentSearches = updated;
  localStorage.setItem('auraPrefs', JSON.stringify(prefs));
}

function resolvePath(url) {
  if (!url) return '';
  const isSubPage = window.location.pathname.includes('/pages/');
  if (isSubPage) {
    if (url === 'index.html') return '../index.html';
    if (url.startsWith('pages/')) return url.replace('pages/', '');
    return url;
  } else {
    if (url === 'index.html') return 'index.html';
    if (!url.startsWith('pages/')) return `pages/${url}`;
    return url;
  }
}

function injectPaletteMarkup() {
  if (document.getElementById('command-palette-shell')) return;

  const shell = document.createElement('div');
  shell.id = 'command-palette-shell';
  shell.className = 'fixed inset-0 z-50 hidden palette-overlay flex items-start justify-center pt-16 sm:pt-24 px-4';
  shell.setAttribute('role', 'dialog');
  shell.setAttribute('aria-modal', 'true');
  shell.setAttribute('aria-label', 'Studio Command Palette');

  shell.innerHTML = `
    <div class="palette-dialog w-full max-w-2xl flex flex-col max-h-[80vh] overflow-hidden">
      <!-- Search Input Header -->
      <div class="palette-input-wrapper p-4 flex items-center gap-3">
        <span class="text-cyan-400 text-lg">🔍</span>
        <input 
          id="palette-search-input" 
          type="text" 
          class="palette-input w-full text-sm font-mono-code placeholder:text-gray-500" 
          placeholder="Type a command or search... (e.g. 'vrm', 'save5', 'cart', 'terms')" 
          autocomplete="off"
          spellcheck="false"
        />
        <kbd class="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono-code text-gray-400 bg-white/5 border border-white/10 rounded">ESC</kbd>
      </div>

      <!-- Recent Searches Bar -->
      <div id="palette-recent-bar" class="px-4 py-2 border-b border-white/5 bg-black/20 flex items-center gap-2 flex-wrap text-xs font-mono-code">
        <span class="text-gray-500 text-[11px] font-bold">RECENTS:</span>
        <div id="palette-recent-chips" class="flex items-center gap-2 flex-wrap"></div>
      </div>

      <!-- Results List Container -->
      <div id="palette-results-container" class="p-3 overflow-y-auto space-y-1 max-h-[55vh]" role="listbox" id="palette-listbox">
        <!-- Rendered dynamically -->
      </div>

      <!-- Footer Command Center Hints -->
      <div class="p-3 border-t border-white/5 bg-black/40 flex flex-wrap items-center justify-between text-[11px] font-mono-code text-gray-400 gap-2">
        <div class="flex items-center gap-3">
          <span><kbd class="px-1.5 py-0.5 bg-white/10 rounded text-[10px] text-white">↑↓</kbd> Navigate</span>
          <span><kbd class="px-1.5 py-0.5 bg-white/10 rounded text-[10px] text-white">↵</kbd> Select</span>
          <span><kbd class="px-1.5 py-0.5 bg-white/10 rounded text-[10px] text-white">ESC</kbd> Close</span>
        </div>
        <div class="text-cyan-400 font-bold">AURA PILOT COMMAND CENTER</div>
      </div>
    </div>
  `;

  document.body.appendChild(shell);

  // Close on backdrop click
  shell.addEventListener('click', (e) => {
    if (e.target === shell) closePalette();
  });
}

export function openPalette(prefillQuery = '') {
  injectPaletteMarkup();
  const shell = document.getElementById('command-palette-shell');
  const input = document.getElementById('palette-search-input');
  if (!shell || !input) return;

  shell.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');

  if (prefillQuery) {
    input.value = prefillQuery;
  }
  input.focus();
  input.select();

  renderRecentChips();
  performSearch(input.value);
}

export function closePalette() {
  const shell = document.getElementById('command-palette-shell');
  if (shell) {
    shell.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }
}

function renderRecentChips() {
  const container = document.getElementById('palette-recent-chips');
  if (!container) return;
  const prefs = getAuraPrefs();
  const recents = prefs.recentSearches || [];

  if (recents.length === 0) {
    container.innerHTML = `<span class="text-gray-600 italic text-[11px]">No recent searches yet</span>`;
    return;
  }

  container.innerHTML = recents.map(q => `
    <button type="button" class="recent-chip" data-query="${q}">
      <span>🕒</span>
      <span>${q}</span>
    </button>
  `).join('');

  container.querySelectorAll('.recent-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = btn.dataset.query;
      const input = document.getElementById('palette-search-input');
      if (input) {
        input.value = q;
        performSearch(q);
      }
    });
  });
}

function performSearch(query) {
  const container = document.getElementById('palette-results-container');
  if (!container) return;

  const clean = query.trim().toLowerCase();
  activeIndex = 0;

  if (!clean) {
    // Show top actions and pages by default
    currentResults = searchIndex.slice(0, 9);
  } else {
    currentResults = searchIndex.filter(item => {
      const matchTitle = item.title.toLowerCase().includes(clean);
      const matchCat = item.category.toLowerCase().includes(clean);
      const matchKw = item.keywords ? item.keywords.toLowerCase().includes(clean) : false;
      return matchTitle || matchCat || matchKw;
    }).slice(0, 9);
  }

  if (currentResults.length === 0) {
    container.innerHTML = `
      <div class="text-center py-8 text-gray-400 font-mono-code text-xs space-y-2">
        <div class="text-3xl">🪐</div>
        <div>No matching signals found for "${query}"</div>
        <div class="text-[11px] text-gray-500">Try searching for "VRM", "SAVE5", "Refunds", or "VTuber"</div>
      </div>
    `;
    return;
  }

  renderResultsList();
}

function renderResultsList() {
  const container = document.getElementById('palette-results-container');
  if (!container) return;

  container.innerHTML = currentResults.map((item, idx) => {
    const isSelected = idx === activeIndex;
    return `
      <div 
        class="palette-row ${isSelected ? 'is-selected' : ''}" 
        data-index="${idx}"
        id="palette-opt-${idx}"
        role="option"
        aria-selected="${isSelected}"
      >
        <div class="flex items-center gap-3 overflow-hidden">
          <span class="text-base flex-shrink-0">${item.icon}</span>
          <div class="truncate">
            <div class="palette-title text-xs font-mono-code font-bold text-gray-200 truncate">${item.title}</div>
          </div>
        </div>
        <span class="palette-chip flex-shrink-0 ml-2">${item.category}</span>
      </div>
    `;
  }).join('');

  // Update activedescendant
  const input = document.getElementById('palette-search-input');
  if (input) {
    input.setAttribute('aria-activedescendant', `palette-opt-${activeIndex}`);
  }

  // Mouse hover listeners
  container.querySelectorAll('.palette-row').forEach(row => {
    row.addEventListener('mouseenter', () => {
      activeIndex = parseInt(row.dataset.index, 10);
      updateSelectionClasses();
    });
    row.addEventListener('click', () => {
      executeItem(currentResults[parseInt(row.dataset.index, 10)]);
    });
  });
}

function updateSelectionClasses() {
  const container = document.getElementById('palette-results-container');
  if (!container) return;
  const rows = container.querySelectorAll('.palette-row');
  rows.forEach((row, idx) => {
    if (idx === activeIndex) {
      row.classList.add('is-selected');
      row.setAttribute('aria-selected', 'true');
      row.scrollIntoView({ block: 'nearest' });
    } else {
      row.classList.remove('is-selected');
      row.setAttribute('aria-selected', 'false');
    }
  });
}

function executeItem(item) {
  if (!item) return;

  const input = document.getElementById('palette-search-input');
  if (input && input.value.trim()) {
    saveRecentQuery(input.value.trim());
  }

  closePalette();

  if (item.actionId) {
    if (item.actionId === 'action-calm-mode') {
      initMoodEngine('calm');
    } else if (item.actionId === 'action-chat-pilot') {
      const modal = document.getElementById('chat-modal-shell');
      if (modal) modal.classList.remove('hidden');
    } else if (item.actionId === 'action-code-save5') {
      navigator.clipboard.writeText('SAVE5').then(() => {
        alert('✨ Discount Code SAVE5 copied to clipboard! Enter it in the Quote Wizard or Checkout.');
      }).catch(() => {
        alert('✨ Code: SAVE5');
      });
    } else if (item.actionId === 'action-view-cart') {
      const cartBtn = document.getElementById('cart-launcher-btn');
      if (cartBtn) cartBtn.click();
    } else if (item.actionId === 'action-back-to-top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  } else if (item.url) {
    window.location.href = resolvePath(item.url);
  }
}

export function initPalette() {
  injectPaletteMarkup();

  // Keyboard listener for Cmd+K / Ctrl+K and Esc
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const shell = document.getElementById('command-palette-shell');
      if (shell && !shell.classList.contains('hidden')) {
        closePalette();
      } else {
        openPalette();
      }
    } else if (e.key === 'Escape') {
      closePalette();
    }
  });

  // Attach search input key/input handling
  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'palette-search-input') {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        performSearch(e.target.value);
      }, 100);
    }
  });

  document.addEventListener('keydown', (e) => {
    const shell = document.getElementById('command-palette-shell');
    if (!shell || shell.classList.contains('hidden')) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentResults.length > 0) {
        activeIndex = (activeIndex + 1) % currentResults.length;
        updateSelectionClasses();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentResults.length > 0) {
        activeIndex = (activeIndex - 1 + currentResults.length) % currentResults.length;
        updateSelectionClasses();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (currentResults[activeIndex]) {
        executeItem(currentResults[activeIndex]);
      }
    }
  });

  // Attach click listener to search buttons or pills with selector [data-action="palette"] or #nav-search-btn
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('#nav-search-btn, [data-action="palette"], .palette-trigger');
    if (trigger) {
      e.preventDefault();
      openPalette();
    }
  });

  // Expose global launcher for chatbot
  window.auraOpenPalette = openPalette;
}

document.addEventListener('DOMContentLoaded', initPalette);
