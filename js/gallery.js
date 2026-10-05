/* introduced by prompt twelve */
// Aura Artistry — Master Portfolio Showcase Gallery JS Engine

import { portfolioMaster } from './data.js';

let activeCategory = 'All';
let activeRarity = 'All';
let activeSort = 'Newest';
let searchQuery = '';
let viewMode = 'grid'; // 'grid' or 'masonry'
let spotlightIndex = 0;

// Read preferences from auraPrefs
function getPrefs() {
  try {
    return JSON.parse(localStorage.getItem('auraPrefs')) || {};
  } catch (e) {
    return {};
  }
}

function savePrefs(key, val) {
  const prefs = getPrefs();
  prefs[key] = val;
  localStorage.setItem('auraPrefs', JSON.stringify(prefs));
}

function getUpvotesMap() {
  const prefs = getPrefs();
  return prefs.portfolioUpvotes || {};
}

function setUpvote(id, count) {
  const prefs = getPrefs();
  if (!prefs.portfolioUpvotes) prefs.portfolioUpvotes = {};
  prefs.portfolioUpvotes[id] = count;
  localStorage.setItem('auraPrefs', JSON.stringify(prefs));
}

export function initGalleryPage() {
  const galleryRoot = document.getElementById('portfolio-gallery-root');
  if (!galleryRoot) return;

  // Load view mode from prefs
  const savedView = getPrefs().portfolioViewMode;
  if (savedView === 'masonry' || savedView === 'grid') {
    viewMode = savedView;
  }

  // Parse query parameters
  const params = new URLSearchParams(window.location.search);
  if (params.has('cat')) {
    activeCategory = params.get('cat');
  }
  if (params.has('q')) {
    searchQuery = params.get('q');
    const searchInput = document.getElementById('vault-search-input');
    if (searchInput) searchInput.value = searchQuery;
  }

  // Init Hero Stats Count-Up
  initHeroStats();

  // Init Spotlight Wall Carousel
  initSpotlightWall();

  // Init Hall of Fame Podium
  renderHallOfFame();

  // Init Toolbar Listeners
  initToolbarListeners();

  // Render Master Grid
  renderMasterGrid();
}

function initHeroStats() {
  const worksStat = document.getElementById('stat-works-count');
  const disciplinesStat = document.getElementById('stat-disciplines-count');
  const ratingStat = document.getElementById('stat-rating-count');

  if (worksStat) animateNumber(worksStat, 0, 200, '+ Works', 1500);
  if (disciplinesStat) animateNumber(disciplinesStat, 0, 16, ' Disciplines', 1200);
  if (ratingStat) {
    ratingStat.innerText = '4.9 ⭐';
  }
}

function animateNumber(element, start, end, suffix, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    element.innerText = value + suffix;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

/* Spotlight Carousel 3D Fanned Wall */
function initSpotlightWall() {
  const spotlightContainer = document.getElementById('spotlight-carousel-container');
  if (!spotlightContainer) return;

  // Get top 5 voted items
  const sortedByVotes = [...portfolioMaster].sort((a, b) => {
    const votesA = (getUpvotesMap()[a.id] !== undefined) ? getUpvotesMap()[a.id] : a.upvotes;
    const votesB = (getUpvotesMap()[b.id] !== undefined) ? getUpvotesMap()[b.id] : b.upvotes;
    return votesB - votesA;
  }).slice(0, 5);

  let autoTimer = null;

  function renderSpotlight() {
    spotlightContainer.innerHTML = '';
    
    sortedByVotes.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = `spotlight-card absolute inset-0 rounded-2xl overflow-hidden aura-glass cursor-pointer border flex flex-col justify-between transition-all duration-500`;
      
      let positionClass = 'far';
      if (idx === spotlightIndex) positionClass = 'active';
      else if (idx === (spotlightIndex - 1 + 5) % 5) positionClass = 'prev';
      else if (idx === (spotlightIndex + 1) % 5) positionClass = 'next';

      card.classList.add(...positionClass.split(' '));

      const upvoteCount = (getUpvotesMap()[item.id] !== undefined) ? getUpvotesMap()[item.id] : item.upvotes;

      card.innerHTML = `
        <div class="relative h-48 sm:h-56 w-full overflow-hidden">
          <img src="${item.imageUrl}" alt="${item.title}" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
          ${idx === 0 ? `<div class="absolute top-3 left-3 px-3 py-1 bg-amber-500 text-black font-mono-code font-black text-[11px] rounded-full shadow-lg border border-amber-300 animate-pulse flex items-center gap-1">👑 #1 MOST VOTED</div>` : ''}
          <div class="absolute top-3 right-3 px-2.5 py-1 bg-black/60 backdrop-blur-md rounded-lg border border-purple-500/30 text-[11px] font-mono-code text-purple-300">${item.category}</div>
        </div>
        <div class="p-4 bg-purple-950/40 backdrop-blur-md space-y-2 border-t border-purple-500/20">
          <div class="flex items-center justify-between">
            <h3 class="font-bold text-white text-sm sm:text-base truncate">${item.title}</h3>
            <span class="text-amber-400 text-xs font-mono-code flex items-center gap-1">⭐ ${item.rating}</span>
          </div>
          <div class="flex items-center justify-between text-xs font-mono-code text-purple-300">
            <span>❤️ ${upvoteCount} Votes</span>
            <button class="quick-view-btn px-3 py-1 bg-purple-600/40 hover:bg-purple-600 text-purple-200 border border-purple-400/40 rounded-lg text-[11px] transition-colors" data-id="${item.id}">Inspect →</button>
          </div>
        </div>
      `;

      card.addEventListener('click', (e) => {
        if (e.target.classList.contains('quick-view-btn')) {
          openQuickViewModal(item);
          return;
        }
        if (idx !== spotlightIndex) {
          spotlightIndex = idx;
          renderSpotlight();
        }
      });

      spotlightContainer.appendChild(card);
    });

    const counter = document.getElementById('spotlight-counter');
    if (counter) {
      counter.innerText = `${spotlightIndex + 1} / 5 SPOTLIGHT`;
    }
  }

  renderSpotlight();

  // Prev / Next controls
  const prevBtn = document.getElementById('spotlight-prev-btn');
  const nextBtn = document.getElementById('spotlight-next-btn');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      spotlightIndex = (spotlightIndex - 1 + 5) % 5;
      renderSpotlight();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      spotlightIndex = (spotlightIndex + 1) % 5;
      renderSpotlight();
    });
  }

  // Autoplay with hover pause
  function startAutoplay() {
    autoTimer = setInterval(() => {
      spotlightIndex = (spotlightIndex + 1) % 5;
      renderSpotlight();
    }, 4500);
  }

  function stopAutoplay() {
    if (autoTimer) clearInterval(autoTimer);
  }

  spotlightContainer.addEventListener('mouseenter', stopAutoplay);
  spotlightContainer.addEventListener('mouseleave', startAutoplay);
  startAutoplay();
}

/* Hall of Fame Podium */
function renderHallOfFame() {
  const podiumContainer = document.getElementById('hall-of-fame-podium');
  if (!podiumContainer) return;

  const top3 = [...portfolioMaster].sort((a, b) => {
    const votesA = (getUpvotesMap()[a.id] !== undefined) ? getUpvotesMap()[a.id] : a.upvotes;
    const votesB = (getUpvotesMap()[b.id] !== undefined) ? getUpvotesMap()[b.id] : b.upvotes;
    return votesB - votesA;
  }).slice(0, 3);

  if (top3.length < 3) return;

  // Order for podium: 2nd Place (left), 1st Place (center), 3rd Place (right)
  const second = top3[1];
  const first = top3[0];
  const third = top3[2];

  const getVotes = (item) => (getUpvotesMap()[item.id] !== undefined) ? getUpvotesMap()[item.id] : item.upvotes;

  podiumContainer.innerHTML = `
    <!-- 2nd Place Podium -->
    <div class="flex-1 flex flex-col items-center">
      <div class="mb-3 text-center space-y-1">
        <span class="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono-code font-bold text-[10px] border border-slate-500">2ND PLACE</span>
        <h4 class="font-bold text-slate-200 text-xs sm:text-sm line-clamp-1">${second.title}</h4>
        <div class="text-[11px] font-mono-code text-slate-400">❤️ ${getVotes(second)} Votes</div>
      </div>
      <div class="w-full bg-gradient-to-t from-slate-900 via-slate-800/80 to-slate-900/60 rounded-t-xl p-3 flex flex-col items-center justify-center border-t-2 border-slate-400 shadow-lg podium-2nd cursor-pointer hover:border-slate-200 transition-colors" data-id="${second.id}">
        <div class="text-2xl">🥈</div>
        <div class="text-[10px] font-mono-code text-slate-300 mt-1">${second.category}</div>
      </div>
    </div>

    <!-- 1st Place Podium -->
    <div class="flex-1 flex flex-col items-center -mt-4">
      <div class="mb-3 text-center space-y-1">
        <span class="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-mono-code font-bold text-[11px] border border-amber-400/50 shadow-lg">👑 1ST CHAMPION</span>
        <h4 class="font-bold text-amber-200 text-xs sm:text-base line-clamp-1">${first.title}</h4>
        <div class="text-xs font-mono-code text-amber-400 font-bold">❤️ ${getVotes(first)} Votes</div>
      </div>
      <div class="w-full bg-gradient-to-t from-amber-950/80 via-amber-900/60 to-purple-900/60 rounded-t-2xl p-4 flex flex-col items-center justify-center border-t-4 border-amber-400 shadow-2xl podium-1st cursor-pointer hover:brightness-110 transition-all gold-sparkle-glow" data-id="${first.id}">
        <div class="text-3xl animate-bounce">🏆</div>
        <div class="text-xs font-mono-code font-bold text-amber-300 mt-1">${first.category}</div>
      </div>
    </div>

    <!-- 3rd Place Podium -->
    <div class="flex-1 flex flex-col items-center">
      <div class="mb-3 text-center space-y-1">
        <span class="px-2.5 py-0.5 rounded-full bg-amber-950 text-amber-500 font-mono-code font-bold text-[10px] border border-amber-700">3RD PLACE</span>
        <h4 class="font-bold text-amber-100/80 text-xs sm:text-sm line-clamp-1">${third.title}</h4>
        <div class="text-[11px] font-mono-code text-amber-400/70">❤️ ${getVotes(third)} Votes</div>
      </div>
      <div class="w-full bg-gradient-to-t from-amber-950 via-zinc-900 to-amber-950 rounded-t-xl p-3 flex flex-col items-center justify-center border-t-2 border-amber-600 shadow-lg podium-3rd cursor-pointer hover:border-amber-400 transition-colors" data-id="${third.id}">
        <div class="text-2xl">🥉</div>
        <div class="text-[10px] font-mono-code text-amber-400 mt-1">${third.category}</div>
      </div>
    </div>
  `;

  // Click listener for podium cards
  podiumContainer.querySelectorAll('[data-id]').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      const item = portfolioMaster.find(p => p.id === id);
      if (item) openQuickViewModal(item);
    });
  });
}

/* Toolbar & Filters Listener */
function initToolbarListeners() {
  const searchInput = document.getElementById('vault-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderMasterGrid();
    });
  }

  // Category Radiogroup Tabs
  const categoryRadios = document.querySelectorAll('input[name="vault-category"]');
  categoryRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      activeCategory = e.target.value;
      renderMasterGrid();
    });
  });

  // Rarity Select
  const raritySelect = document.getElementById('vault-rarity-select');
  if (raritySelect) {
    raritySelect.addEventListener('change', (e) => {
      activeRarity = e.target.value;
      renderMasterGrid();
    });
  }

  // Sort Select
  const sortSelect = document.getElementById('vault-sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      activeSort = e.target.value;
      renderMasterGrid();
    });
  }

  // View Mode Buttons (Grid vs Masonry)
  const gridViewBtn = document.getElementById('view-mode-grid-btn');
  const masonryViewBtn = document.getElementById('view-mode-masonry-btn');

  if (gridViewBtn && masonryViewBtn) {
    gridViewBtn.addEventListener('click', () => {
      viewMode = 'grid';
      savePrefs('portfolioViewMode', 'grid');
      updateViewToggleUI(gridViewBtn, masonryViewBtn);
      renderMasterGrid();
    });

    masonryViewBtn.addEventListener('click', () => {
      viewMode = 'masonry';
      savePrefs('portfolioViewMode', 'masonry');
      updateViewToggleUI(gridViewBtn, masonryViewBtn);
      renderMasterGrid();
    });

    updateViewToggleUI(gridViewBtn, masonryViewBtn);
  }
}

function updateViewToggleUI(gridBtn, masonryBtn) {
  if (viewMode === 'grid') {
    gridBtn.classList.add('bg-purple-600', 'text-white');
    gridBtn.classList.remove('bg-purple-950/40', 'text-purple-300');
    masonryBtn.classList.add('bg-purple-950/40', 'text-purple-300');
    masonryBtn.classList.remove('bg-purple-600', 'text-white');
  } else {
    masonryBtn.classList.add('bg-purple-600', 'text-white');
    masonryBtn.classList.remove('bg-purple-950/40', 'text-purple-300');
    gridBtn.classList.add('bg-purple-950/40', 'text-purple-300');
    gridBtn.classList.remove('bg-purple-600', 'text-white');
  }
}

/* Master Grid Rendering */
function renderMasterGrid() {
  const gridContainer = document.getElementById('vault-master-grid');
  const liveCountChip = document.getElementById('vault-live-count');
  if (!gridContainer) return;

  // Filter items
  let filtered = portfolioMaster.filter(item => {
    // Category match
    if (activeCategory !== 'All' && item.category !== activeCategory) {
      return false;
    }
    // Rarity match
    if (activeRarity !== 'All' && item.rarity !== activeRarity) {
      return false;
    }
    // Search query match
    if (searchQuery) {
      const matchTitle = item.title.toLowerCase().includes(searchQuery);
      const matchCategory = item.category.toLowerCase().includes(searchQuery);
      const matchTags = item.tags.some(t => t.toLowerCase().includes(searchQuery));
      const matchDesc = item.description.toLowerCase().includes(searchQuery);
      if (!matchTitle && !matchCategory && !matchTags && !matchDesc) return false;
    }
    return true;
  });

  // Sort items
  const getVotes = (item) => (getUpvotesMap()[item.id] !== undefined) ? getUpvotesMap()[item.id] : item.upvotes;

  if (activeSort === 'Most Voted') {
    filtered.sort((a, b) => getVotes(b) - getVotes(a));
  } else if (activeSort === 'Price High-Low') {
    // Sort by rating or upvotes descending
    filtered.sort((a, b) => b.rating - a.rating);
  } else {
    // Default 'Newest' — maintain initial list or reverse order
    filtered.sort((a, b) => b.id.localeCompare(a.id));
  }

  // Update live count
  if (liveCountChip) {
    liveCountChip.innerText = `${filtered.length} WORKS LOADED`;
  }

  // Empty state check
  if (filtered.length === 0) {
    gridContainer.className = 'w-full py-16 flex flex-col items-center justify-center text-center space-y-4';
    gridContainer.innerHTML = `
      <div class="text-6xl animate-bounce">🪐</div>
      <h3 class="text-xl font-bold text-purple-200">No Stardust Found In The Vault</h3>
      <p class="text-xs font-mono-code text-purple-400 max-w-md">No works match your filter criteria ("${searchQuery || activeCategory}"). Try resetting your search filter.</p>
      <button id="reset-vault-filters-btn" class="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-mono-code text-xs font-bold rounded-xl shadow-lg transition-all">
        Reset Vault Filters →
      </button>
    `;

    const resetBtn = document.getElementById('reset-vault-filters-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCategory = 'All';
        activeRarity = 'All';
        searchQuery = '';
        const searchInput = document.getElementById('vault-search-input');
        if (searchInput) searchInput.value = '';
        const raritySelect = document.getElementById('vault-rarity-select');
        if (raritySelect) raritySelect.value = 'All';
        const allCategoryRadio = document.querySelector('input[name="vault-category"][value="All"]');
        if (allCategoryRadio) allCategoryRadio.checked = true;
        renderMasterGrid();
      });
    }
    return;
  }

  // Apply container class based on viewMode
  if (viewMode === 'masonry') {
    gridContainer.className = 'masonry-grid w-full';
  } else {
    gridContainer.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full';
  }

  gridContainer.innerHTML = '';

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = `${viewMode === 'masonry' ? 'masonry-item' : ''} aura-glass-card rounded-2xl overflow-hidden border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group flex flex-col justify-between`;

    const votes = getVotes(item);
    const userUpvoted = getPrefs().userUpvotedItems && getPrefs().userUpvotedItems[item.id];

    card.innerHTML = `
      <div>
        <div class="relative h-52 w-full overflow-hidden bg-purple-950/60">
          <img src="${item.imageUrl}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>
          
          <div class="absolute top-3 left-3 flex gap-1.5 flex-wrap">
            <span class="px-2.5 py-1 rounded-lg text-[10px] font-mono-code font-bold bg-black/70 backdrop-blur-md text-purple-300 border border-purple-500/30">${item.category}</span>
            <span class="px-2.5 py-1 rounded-lg text-[10px] font-mono-code font-bold ${getRarityBadgeClass(item.rarity)}">${item.rarity}</span>
          </div>

          <button class="upvote-btn absolute top-3 right-3 p-2 bg-black/60 backdrop-blur-md rounded-full border border-pink-500/30 text-pink-400 hover:text-pink-300 transition-colors flex items-center justify-center" data-id="${item.id}">
            <svg class="w-4 h-4 ${userUpvoted ? 'heart-active' : ''}" fill="${userUpvoted ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
          </button>

          <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono-code text-purple-200">
            <span class="px-2 py-0.5 rounded bg-black/60 border border-purple-500/30">❤️ <span class="vote-count">${votes}</span></span>
            <span class="px-2 py-0.5 rounded bg-black/60 border border-amber-500/30 text-amber-300">⭐ ${item.rating}</span>
          </div>
        </div>

        <div class="p-4 space-y-2">
          <h3 class="font-bold text-white text-base group-hover:text-purple-300 transition-colors line-clamp-1">${item.title}</h3>
          <p class="text-xs text-purple-300/80 line-clamp-2 leading-relaxed">${item.description}</p>
          
          <div class="flex flex-wrap gap-1 pt-1">
            ${item.tags.map(t => `<span class="text-[10px] font-mono-code px-2 py-0.5 rounded bg-purple-900/30 text-purple-300 border border-purple-500/20">${t}</span>`).join('')}
          </div>
        </div>
      </div>

      <div class="p-4 pt-0">
        <button class="quick-inspect-trigger w-full py-2 bg-purple-900/40 hover:bg-purple-600 text-purple-200 hover:text-white border border-purple-500/30 rounded-xl text-xs font-mono-code font-bold transition-all flex items-center justify-center gap-1.5" data-id="${item.id}">
          <span>Inspect Master Work</span>
          <span>→</span>
        </button>
      </div>
    `;

    // Upvote button click
    const upvoteBtn = card.querySelector('.upvote-btn');
    if (upvoteBtn) {
      upvoteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        handleUpvote(item.id, card);
      });
    }

    // Inspect button click
    const inspectBtn = card.querySelector('.quick-inspect-trigger');
    if (inspectBtn) {
      inspectBtn.addEventListener('click', () => {
        openQuickViewModal(item);
      });
    }

    gridContainer.appendChild(card);
  });
}

function getRarityBadgeClass(rarity) {
  if (rarity === 'Legendary') return 'bg-amber-500/20 text-amber-300 border border-amber-400/50';
  if (rarity === 'Epic') return 'bg-purple-500/20 text-purple-300 border border-purple-400/50';
  return 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50';
}

function handleUpvote(id, cardElement) {
  const prefs = getPrefs();
  if (!prefs.userUpvotedItems) prefs.userUpvotedItems = {};

  const votesMap = getUpvotesMap();
  const currentVotes = (votesMap[id] !== undefined) ? votesMap[id] : (portfolioMaster.find(p => p.id === id)?.upvotes || 0);

  if (prefs.userUpvotedItems[id]) {
    // Downvote/Remove
    delete prefs.userUpvotedItems[id];
    setUpvote(id, currentVotes - 1);
  } else {
    // Upvote
    prefs.userUpvotedItems[id] = true;
    setUpvote(id, currentVotes + 1);
  }

  localStorage.setItem('auraPrefs', JSON.stringify(prefs));

  // Re-render
  renderHallOfFame();
  renderMasterGrid();
}

/* Quick View Modal with 2 Extra Rails */
function openQuickViewModal(item) {
  let modal = document.getElementById('vault-quickview-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'vault-quickview-modal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl transition-opacity';
    document.body.appendChild(modal);
  }

  const userUpvoted = getPrefs().userUpvotedItems && getPrefs().userUpvotedItems[item.id];
  const votes = (getUpvotesMap()[item.id] !== undefined) ? getUpvotesMap()[item.id] : item.upvotes;

  modal.innerHTML = `
    <div class="relative w-full max-w-3xl aura-glass-floating rounded-3xl overflow-hidden border border-purple-500/40 shadow-2xl space-y-0 text-white max-h-[90vh] overflow-y-auto">
      <button id="close-quickview-modal-btn" class="absolute top-4 right-4 z-20 p-2 bg-black/60 hover:bg-black text-purple-300 rounded-full border border-purple-500/30 transition-colors">
        ✕
      </button>

      <div class="grid grid-cols-1 md:grid-cols-2">
        <div class="relative h-64 md:h-full min-h-[280px] overflow-hidden bg-purple-950">
          <img src="${item.imageUrl}" alt="${item.title}" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:hidden"></div>
        </div>

        <div class="p-6 md:p-8 space-y-5 flex flex-col justify-between">
          <div class="space-y-3">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-2.5 py-1 rounded-lg text-xs font-mono-code font-bold bg-purple-900/60 text-purple-300 border border-purple-500/30">${item.category}</span>
              <span class="px-2.5 py-1 rounded-lg text-xs font-mono-code font-bold ${getRarityBadgeClass(item.rarity)}">${item.rarity}</span>
              <span class="px-2.5 py-1 rounded-lg text-xs font-mono-code font-bold bg-amber-950/60 text-amber-300 border border-amber-500/30">⭐ ${item.rating}</span>
            </div>

            <h2 class="text-xl md:text-2xl font-black text-white">${item.title}</h2>
            <p class="text-xs sm:text-sm text-purple-200/90 leading-relaxed">${item.description}</p>

            <div class="flex flex-wrap gap-1.5 pt-2">
              ${item.tags.map(t => `<span class="text-xs font-mono-code px-2.5 py-1 rounded-md bg-purple-950 text-purple-300 border border-purple-500/20">${t}</span>`).join('')}
            </div>
          </div>

          <!-- Two Extra Action Rails -->
          <div class="space-y-3 pt-4 border-t border-purple-500/20">
            <div class="flex items-center justify-between text-xs font-mono-code text-purple-300">
              <span>Community Appreciation:</span>
              <button id="modal-upvote-btn" class="px-3 py-1.5 bg-pink-950/60 hover:bg-pink-900 text-pink-300 border border-pink-500/40 rounded-xl transition-colors flex items-center gap-1.5">
                <span>❤️</span>
                <span id="modal-vote-count">${votes} Votes</span>
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <!-- Extra Rail 1: View Service Page -->
              <a href="pages/shop.html?cat=${encodeURIComponent(item.category)}" class="py-2.5 px-4 bg-purple-900/40 hover:bg-purple-800 text-purple-200 border border-purple-400/40 rounded-xl text-xs font-mono-code font-bold text-center transition-colors">
                View Service Hub →
              </a>

              <!-- Extra Rail 2: Commission Similar -->
              <a href="pages/shop.html?commission=${item.id}&cat=${encodeURIComponent(item.category)}" class="py-2.5 px-4 bg-gradient-to-r from-amber-500 to-pink-600 hover:from-amber-400 hover:to-pink-500 text-black font-mono-code font-black text-xs text-center rounded-xl shadow-lg transition-all">
                Commission Similar ✨
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');

  const closeBtn = document.getElementById('close-quickview-modal-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
  }

  const modalUpvoteBtn = document.getElementById('modal-upvote-btn');
  if (modalUpvoteBtn) {
    modalUpvoteBtn.addEventListener('click', () => {
      handleUpvote(item.id, null);
      const newVotes = (getUpvotesMap()[item.id] !== undefined) ? getUpvotesMap()[item.id] : item.upvotes;
      const countSpan = document.getElementById('modal-vote-count');
      if (countSpan) countSpan.innerText = `${newVotes} Votes`;
    });
  }
}
