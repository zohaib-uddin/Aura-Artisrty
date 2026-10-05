/* introduced by prompt eighteen */
// Aura Artistry — MatchMedia Registry, Component Swapper, Edge Fade & Orientation Engine

import { breakpoints } from './data.js';

let isMobile = window.innerWidth <= breakpoints.tablet;
let isTablet = window.innerWidth <= breakpoints.desktop;

// 1. MatchMedia Listeners
export function initLayoutEngine() {
  const mobileQuery = window.matchMedia(`(max-width: ${breakpoints.tablet}px)`);
  const tabletQuery = window.matchMedia(`(max-width: ${breakpoints.desktop}px)`);

  const handleMobileChange = (e) => {
    isMobile = e.matches;
    applyLayoutSwaps();
  };

  const handleTabletChange = (e) => {
    isTablet = e.matches;
  };

  mobileQuery.addEventListener('change', handleMobileChange);
  tabletQuery.addEventListener('change', handleTabletChange);

  // Initial Swap Pass
  applyLayoutSwaps();
  initOrientationHandler();
  initEdgeFadeObservers();
  initScrollHintChips();

  console.log('📐 Aura Artistry Responsive Layout Engine Online');
}

// 2. Component Swaps
function applyLayoutSwaps() {
  // A. Comparison Tables vs Accordion Cards
  document.querySelectorAll('.comparison-container').forEach(container => {
    const table = container.querySelector('.comparison-table-desktop');
    const cards = container.querySelector('.comparison-cards-mobile');

    if (isMobile) {
      if (table) table.classList.add('hidden');
      if (cards) cards.classList.remove('hidden');
    } else {
      if (table) table.classList.remove('hidden');
      if (cards) cards.classList.add('hidden');
    }
  });

  // B. Configurator Summary -> Bottom Sheet on Mobile
  const configSummary = document.querySelector('#configurator-summary, .configurator-summary');
  if (configSummary) {
    if (isMobile) {
      configSummary.classList.add('aura-bottom-sheet');
      if (!configSummary.querySelector('.aura-sheet-handle')) {
        const handle = document.createElement('div');
        handle.className = 'aura-sheet-handle';
        configSummary.prepend(handle);
      }
    } else {
      configSummary.classList.remove('aura-bottom-sheet');
      const handle = configSummary.querySelector('.aura-sheet-handle');
      if (handle) handle.remove();
    }
  }

  // C. Service Rail -> Horizontal Scroll Strip on Mobile
  const serviceRail = document.querySelector('.service-rail, #service-rail');
  if (serviceRail) {
    if (isMobile) {
      serviceRail.classList.add('aura-snap-row');
    } else {
      serviceRail.classList.remove('aura-snap-row');
    }
  }

  // D. Hero 3D Visual -> Static Glow Variant on Mobile
  const hero3DCanvas = document.querySelector('#hero-3d-canvas, .hero-3d-viewport');
  const heroGlowFallback = document.querySelector('#hero-glow-fallback, .hero-glow-static');
  if (hero3DCanvas && heroGlowFallback) {
    if (isMobile) {
      hero3DCanvas.classList.add('hidden');
      heroGlowFallback.classList.remove('hidden');
    } else {
      hero3DCanvas.classList.remove('hidden');
      heroGlowFallback.classList.add('hidden');
    }
  }
}

// 3. Orientation Change Handler
function initOrientationHandler() {
  window.addEventListener('orientationchange', () => {
    setTimeout(() => {
      // Resize canvases
      const bgCanvas = document.getElementById('aura-canvas-bg');
      if (bgCanvas) {
        bgCanvas.width = window.innerWidth;
        bgCanvas.height = window.innerHeight;
      }

      // Close open bottom sheets in landscape phone mode to reclaim viewport
      if (window.innerHeight < 500 && window.innerWidth > window.innerHeight) {
        document.querySelectorAll('.aura-bottom-sheet:not(.hidden)').forEach(sheet => {
          sheet.classList.add('hidden');
        });
      }

      // Re-run Edge Fade
      updateEdgeFades();
    }, 200);
  });
}

// 4. Gradient Edge Fade Mask for Scroll Rows
function initEdgeFadeObservers() {
  updateEdgeFades();
  window.addEventListener('resize', updateEdgeFades, { passive: true });
}

function updateEdgeFades() {
  document.querySelectorAll('.aura-snap-row').forEach(row => {
    const handleScroll = () => {
      const isAtStart = row.scrollLeft <= 5;
      const isAtEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 5;

      if (isAtStart && isAtEnd) {
        row.style.maskImage = 'none';
        row.style.webkitMaskImage = 'none';
      } else if (isAtStart) {
        row.style.maskImage = 'linear-gradient(to right, black 85%, transparent 100%)';
        row.style.webkitMaskImage = 'linear-gradient(to right, black 85%, transparent 100%)';
      } else if (isAtEnd) {
        row.style.maskImage = 'linear-gradient(to right, transparent 0%, black 15%)';
        row.style.webkitMaskImage = 'linear-gradient(to right, transparent 0%, black 15%)';
      } else {
        row.style.maskImage = 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)';
        row.style.webkitMaskImage = 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)';
      }
    };

    row.removeEventListener('scroll', handleScroll);
    row.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  });
}

// 5. Scroll Hint Chip
function initScrollHintChips() {
  if (localStorage.getItem('auraScrollHintDismissed')) return;

  document.querySelectorAll('.aura-snap-row').forEach((row, idx) => {
    if (idx === 0) {
      const hint = document.createElement('div');
      hint.className = 'scroll-hint-chip text-[10px] font-mono-code text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-full border border-cyan-500/40 inline-flex items-center gap-1 my-1 animate-pulse';
      hint.innerHTML = '👈 Swipe to explore 👉';
      row.parentNode.insertBefore(hint, row);

      row.addEventListener('scroll', () => {
        hint.remove();
        localStorage.setItem('auraScrollHintDismissed', 'true');
      }, { once: true, passive: true });
    }
  });
}
