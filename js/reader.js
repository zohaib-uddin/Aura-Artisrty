/* introduced by prompt twelve */
// Aura Artistry — Interactive 3D Motion Comic Reader JS Engine

import { comicPages } from './data.js';

let currentPage = 1; // 1 to 8
let isAutoplay = false;
let autoplayTimer = null;
let isTurning = false;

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

export function initReaderPage() {
  const readerRoot = document.getElementById('comic-reader-root');
  if (!readerRoot) return;

  // Render comic book spread container
  renderComicStage();

  // Render thumbnail strip
  renderThumbnailStrip();

  // Render foil variants section
  renderFoilVariants();

  // Init control listeners (Keyboard, Touch, Fullscreen, Autoplay)
  initControls();

  // Check URL hash #open
  if (window.location.hash === '#open') {
    const stage = document.getElementById('comic-book-stage');
    if (stage) stage.scrollIntoView({ behavior: 'smooth' });
  }
}

function renderComicStage() {
  const stage = document.getElementById('comic-book-stage');
  if (!stage) return;

  const page = comicPages.find(p => p.pageNum === currentPage) || comicPages[0];

  stage.innerHTML = `
    <!-- ARIA Live Announcement Region -->
    <div id="sr-reader-announcer" class="sr-only" aria-live="polite">Page ${currentPage} of 8: ${page.title}</div>

    <div class="comic-book-spread mx-auto aura-glass rounded-3xl border border-amber-500/30 overflow-hidden shadow-2xl relative flex flex-col md:flex-row min-h-[560px]">
      
      <!-- Click Zone Left Edge (Prev) -->
      <div id="click-zone-left" class="absolute left-0 top-0 bottom-0 w-1/5 z-30 cursor-pointer group flex items-center justify-start pl-4" title="Previous Page (Left Arrow)">
        <div class="p-3 bg-black/60 backdrop-blur-md rounded-full text-amber-300 border border-amber-500/30 opacity-0 group-hover:opacity-100 transition-opacity">
          ←
        </div>
      </div>

      <!-- Click Zone Right Edge (Next) -->
      <div id="click-zone-right" class="absolute right-0 top-0 bottom-0 w-1/5 z-30 cursor-pointer group flex items-center justify-end pr-4" title="Next Page (Right Arrow / Space)">
        <div class="p-3 bg-black/60 backdrop-blur-md rounded-full text-amber-300 border border-amber-500/30 opacity-0 group-hover:opacity-100 transition-opacity">
          →
        </div>
      </div>

      <!-- Left Page: CSS Art Panel (Zero External Images) -->
      <div class="w-full md:w-1/2 p-6 md:p-8 border-b md:border-b-0 md:border-r border-amber-500/20 flex flex-col justify-between relative bg-gradient-to-br ${page.artSpec.bgGradient}">
        <div class="flex items-center justify-between text-xs font-mono-code text-amber-400">
          <span class="px-2.5 py-1 rounded bg-black/60 border border-amber-500/30">${page.subtitle}</span>
          <span class="font-bold">AURA COMICS</span>
        </div>

        <!-- CSS Art Panel Canvas -->
        <div class="my-6 relative h-64 md:h-72 w-full rounded-2xl overflow-hidden border border-amber-400/30 flex items-center justify-center p-4 shadow-inner">
          ${renderCSSArtPanel(page.artSpec)}
        </div>

        <div class="comic-caption">
          ${page.caption}
        </div>
      </div>

      <!-- Right Page: Dialogue & Narrative Bubbles -->
      <div class="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between bg-zinc-950/90 relative space-y-6">
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-mono-code text-amber-400">PAGE 0${page.pageNum} / 08</span>
            <span class="text-xs font-mono-code text-purple-300">AURA ARTISTRY SYNDICATE</span>
          </div>
          <h2 class="text-2xl md:text-3xl font-black text-white tracking-wide uppercase">${page.title}</h2>
        </div>

        <div class="space-y-4 my-auto">
          ${page.speechBubbles.map(b => `
            <div class="speech-bubble">
              <div class="text-[10px] font-mono-code font-extrabold text-amber-400 uppercase tracking-wider mb-1">${b.speaker}</div>
              <div class="text-xs sm:text-sm text-purple-100 font-medium">${b.text}</div>
            </div>
          `).join('')}
        </div>

        <div class="pt-4 border-t border-amber-500/20 flex items-center justify-between">
          <button id="reader-prev-btn" class="px-4 py-2 bg-amber-950/60 hover:bg-amber-900 text-amber-300 border border-amber-500/40 rounded-xl font-mono-code text-xs font-bold transition-all ${currentPage === 1 ? 'opacity-40 cursor-not-allowed' : ''}">
            ← Prev
          </button>
          
          <span class="text-xs font-mono-code text-amber-400 font-bold">${currentPage} / 8</span>

          <button id="reader-next-btn" class="px-4 py-2 bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-400 hover:to-rose-500 text-black font-mono-code text-xs font-black rounded-xl shadow-lg transition-all ${currentPage === 8 ? 'opacity-40 cursor-not-allowed' : ''}">
            Next →
          </button>
        </div>
      </div>

    </div>
  `;

  // Click listeners for edge zones
  const leftZone = document.getElementById('click-zone-left');
  const rightZone = document.getElementById('click-zone-right');
  const prevBtn = document.getElementById('reader-prev-btn');
  const nextBtn = document.getElementById('reader-next-btn');

  if (leftZone) leftZone.addEventListener('click', prevPage);
  if (rightZone) rightZone.addEventListener('click', nextPage);
  if (prevBtn) prevBtn.addEventListener('click', prevPage);
  if (nextBtn) nextBtn.addEventListener('click', nextPage);
}

function renderCSSArtPanel(artSpec) {
  return `
    <div class="css-art-panel">
      <div class="sun-ring"></div>
      <div class="text-6xl mb-2 animate-bounce">${artSpec.glyph}</div>
      <div class="text-xs font-mono-code font-bold text-amber-300 uppercase tracking-widest bg-black/60 px-3 py-1 rounded-full border border-amber-400/40">
        ${artSpec.type} CHAPTER
      </div>
    </div>
  `;
}

function turnToPage(pageNum) {
  if (pageNum < 1 || pageNum > 8 || isTurning) return;
  isTurning = true;

  currentPage = pageNum;
  renderComicStage();
  renderThumbnailStrip();

  // Announce for screen readers
  const announcer = document.getElementById('sr-reader-announcer');
  if (announcer) {
    const page = comicPages.find(p => p.pageNum === currentPage);
    announcer.innerText = `Page ${currentPage} of 8: ${page.title}`;
  }

  setTimeout(() => {
    isTurning = false;
  }, 400);
}

function nextPage() {
  if (currentPage < 8) {
    turnToPage(currentPage + 1);
  }
}

function prevPage() {
  if (currentPage > 1) {
    turnToPage(currentPage - 1);
  }
}

/* Thumbnail Scroll Strip */
function renderThumbnailStrip() {
  const thumbStrip = document.getElementById('reader-thumbnail-strip');
  if (!thumbStrip) return;

  thumbStrip.innerHTML = '';

  comicPages.forEach(p => {
    const thumb = document.createElement('button');
    thumb.className = `flex-shrink-0 w-20 h-28 rounded-xl border transition-all p-2 flex flex-col justify-between text-left ${p.pageNum === currentPage ? 'border-amber-400 bg-amber-500/20 shadow-lg scale-105' : 'border-amber-500/20 bg-black/60 hover:border-amber-400/50'}`;
    
    thumb.innerHTML = `
      <div class="text-[10px] font-mono-code text-amber-400 font-bold">P.0${p.pageNum}</div>
      <div class="text-2xl text-center">${p.artSpec.glyph}</div>
      <div class="text-[9px] font-mono-code text-amber-200 line-clamp-1">${p.title}</div>
    `;

    thumb.addEventListener('click', () => turnToPage(p.pageNum));
    thumbStrip.appendChild(thumb);
  });
}

/* Foil Variant Covers */
function renderFoilVariants() {
  const variantsContainer = document.getElementById('foil-variants-grid');
  if (!variantsContainer) return;

  const collected = getPrefs().collectedVariants || {};

  const variants = [
    { id: 'foil-1', title: 'Nebula Holographic Variant', styleClass: 'foil-nebula', badge: '1 OF 500', color: '#a855f7' },
    { id: 'foil-2', title: '24K Gold Foil Embossed', styleClass: 'foil-gold', badge: '1 OF 100', color: '#f59e0b' },
    { id: 'foil-3', title: 'Prism Holo Spectral Variant', styleClass: 'foil-holo', badge: '1 OF 250', color: '#06b6d4' },
    { id: 'foil-4', title: 'Noir Ink Artist Signature', styleClass: 'foil-noir', badge: '1 OF 50', color: '#ec4899' }
  ];

  variantsContainer.innerHTML = '';

  variants.forEach(v => {
    const isCollected = !!collected[v.id];

    const card = document.createElement('div');
    card.className = `foil-card ${v.styleClass} aura-glass-card p-5 rounded-2xl border flex flex-col justify-between space-y-4 transition-all duration-300 hover:-translate-y-1.5`;

    card.innerHTML = `
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <span class="px-2.5 py-0.5 rounded-full bg-black/70 text-amber-300 text-[10px] font-mono-code font-bold border border-amber-500/30">${v.badge}</span>
          <span class="text-xl">✨</span>
        </div>
        <h4 class="font-bold text-white text-sm sm:text-base">${v.title}</h4>
      </div>

      <div class="h-32 rounded-xl bg-gradient-to-tr from-black via-purple-950 to-black border border-amber-500/20 flex items-center justify-center">
        <div class="text-4xl">📘</div>
      </div>

      <button class="collect-variant-btn w-full py-2 ${isCollected ? 'bg-emerald-600 text-white border-emerald-400' : 'bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border-amber-400/50'} border rounded-xl text-xs font-mono-code font-bold transition-all" data-id="${v.id}">
        ${isCollected ? '✓ COLLECTED IN VAULT' : '✨ Collect Foil Cover'}
      </button>
    `;

    const collectBtn = card.querySelector('.collect-variant-btn');
    if (collectBtn) {
      collectBtn.addEventListener('click', () => {
        const prefs = getPrefs();
        if (!prefs.collectedVariants) prefs.collectedVariants = {};
        
        if (prefs.collectedVariants[v.id]) {
          delete prefs.collectedVariants[v.id];
        } else {
          prefs.collectedVariants[v.id] = true;
        }

        savePrefs('collectedVariants', prefs.collectedVariants);
        renderFoilVariants();
      });
    }

    variantsContainer.appendChild(card);
  });
}

/* Controls & Event Listeners */
function initControls() {
  // Keyboard Navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      nextPage();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevPage();
    } else if (e.key === 'Escape') {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      }
    }
  });

  // Touch Swipe
  let startX = 0;
  const stage = document.getElementById('comic-book-stage');
  if (stage) {
    stage.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    });

    stage.addEventListener('touchend', (e) => {
      const endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      if (diff > 50) {
        nextPage();
      } else if (diff < -50) {
        prevPage();
      }
    });
  }

  // Fullscreen Button
  const fullscreenBtn = document.getElementById('reader-fullscreen-btn');
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
          console.log('Fullscreen rejected:', err);
        });
      } else {
        document.exitFullscreen();
      }
    });
  }

  // Autoplay Button
  const autoplayBtn = document.getElementById('reader-autoplay-btn');
  if (autoplayBtn) {
    autoplayBtn.addEventListener('click', () => {
      isAutoplay = !isAutoplay;
      if (isAutoplay) {
        autoplayBtn.classList.add('bg-amber-500', 'text-black');
        autoplayBtn.innerText = '⏸ Pause Autoplay';
        autoplayTimer = setInterval(() => {
          if (currentPage < 8) nextPage();
          else turnToPage(1);
        }, 5000);
      } else {
        autoplayBtn.classList.remove('bg-amber-500', 'text-black');
        autoplayBtn.innerText = '▶ Start Autoplay';
        if (autoplayTimer) clearInterval(autoplayTimer);
      }
    });
  }

  // Issue #2 Notification Button
  const issue2Btn = document.getElementById('issue2-notify-btn');
  if (issue2Btn) {
    issue2Btn.addEventListener('click', () => {
      savePrefs('issue2Subscribed', true);
      issue2Btn.innerText = '✓ Subscribed For Issue #2!';
      issue2Btn.classList.remove('bg-amber-500');
      issue2Btn.classList.add('bg-emerald-600', 'text-white');
    });
  }
}
