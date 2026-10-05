/* introduced by prompt ten */
// Aura Artistry — Royalty-Free 3D Store JS Engine

import { products } from './data.js';
import { addToCart, getPrefs, savePrefs } from './cart.js';

let compareList = JSON.parse(localStorage.getItem('auraCompareList_v1') || '[]');
let recentlyViewed = JSON.parse(localStorage.getItem('auraRecentlyViewed_v1') || '[]');

export function initShop() {
  renderProductGrid(products);
  renderRecentlyViewed();
  renderCompareTray();

  const searchInput = document.getElementById('shop-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => filterAndSortProducts());
  }

  const categoryTabs = document.querySelectorAll('.category-tab-btn');
  categoryTabs.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      categoryTabs.forEach((b) => b.classList.remove('active', 'bg-gradient-to-r', 'from-purple-600', 'to-pink-600', 'text-white'));
      btn.classList.add('active', 'bg-gradient-to-r', 'from-purple-600', 'to-pink-600', 'text-white');
      filterAndSortProducts();
    });
  });

  const sortSelect = document.getElementById('shop-sort');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => filterAndSortProducts());
  }
}

function filterAndSortProducts() {
  const query = (document.getElementById('shop-search')?.value || '').toLowerCase();
  const activeTab = document.querySelector('.category-tab-btn.active')?.dataset.category || 'All Assets';
  const sortBy = document.getElementById('shop-sort')?.value || 'Featured';

  let filtered = products.filter((p) => {
    const matchCat = activeTab === 'All Assets' || p.category === activeTab;
    const matchSearch = p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
    return matchCat && matchSearch;
  });

  filtered.sort((a, b) => {
    if (sortBy === 'Price Low-High') return a.price - b.price;
    if (sortBy === 'Price High-Low') return b.price - a.price;
    if (sortBy === 'Top Rated') return b.rating - a.rating;
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  renderProductGrid(filtered);
}

function renderProductGrid(items) {
  const container = document.getElementById('product-grid-container');
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = `
      <div className="col-span-full text-center py-16 text-gray-400 font-mono-code">
        🪐 No 3D assets match your active filters.
      </div>
    `;
    return;
  }

  container.innerHTML = items
    .map(
      (item) => `
    <div class="aura-glass-card rounded-2xl border border-white/10 p-5 space-y-4 hover:border-purple-500/50 transition-all group flex flex-col justify-between">
      <div class="relative h-48 rounded-xl overflow-hidden bg-black/40 cursor-pointer" onclick="openQuickView('${item.id}')">
        <img src="${item.imageUrl}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ${item.ribbon ? `<span class="absolute top-3 right-3 font-mono-code text-[10px] text-black bg-amber-400 font-extrabold px-2.5 py-0.5 rounded-full">${item.ribbon}</span>` : ''}
      </div>

      <div class="space-y-1">
        <span class="font-mono-code text-[10px] text-purple-400 uppercase font-bold">${item.category}</span>
        <h3 class="text-base font-bold text-white">${item.title}</h3>
        <p class="text-xs text-gray-400 font-mono-code">${item.specs.join(' • ')}</p>
      </div>

      <div class="pt-3 border-t border-white/10 flex items-center justify-between">
        <span class="font-mono-code text-xl font-extrabold text-amber-400">$${item.price} USD</span>
        <div class="flex items-center gap-2">
          <button onclick="toggleCompareItem('${item.id}')" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-mono-code text-xs">Compare</button>
          <button onclick="handleAddToCartClick('${item.id}')" class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono-code text-xs font-bold">Get</button>
        </div>
      </div>
    </div>
  `
    )
    .join('');
}

window.openQuickView = (id) => {
  const p = products.find((x) => x.id === id);
  if (!p) return;

  recentlyViewed = [p, ...recentlyViewed.filter((r) => r.id !== id)].slice(0, 10);
  localStorage.setItem('auraRecentlyViewed_v1', JSON.stringify(recentlyViewed));
  renderRecentlyViewed();

  alert(`Quick View: ${p.title}\nPrice: $${p.price} USD\nRating: ${p.rating}/5.0\nSpecs: ${p.specs.join(', ')}`);
};

window.toggleCompareItem = (id) => {
  const p = products.find((x) => x.id === id);
  if (!p) return;

  const exists = compareList.some((c) => c.id === id);
  if (exists) {
    compareList = compareList.filter((c) => c.id !== id);
  } else {
    if (compareList.length >= 3) {
      alert('Compare limit reached (max 3 items)');
      return;
    }
    compareList.push(p);
  }
  localStorage.setItem('auraCompareList_v1', JSON.stringify(compareList));
  renderCompareTray();
};

window.handleAddToCartClick = (id) => {
  const p = products.find((x) => x.id === id);
  if (p) {
    addToCart(p);
  }
};

function renderCompareTray() {
  const tray = document.getElementById('compare-tray');
  if (!tray) return;

  if (compareList.length === 0) {
    tray.style.display = 'none';
    return;
  }

  tray.style.display = 'flex';
  tray.innerHTML = `
    <div class="font-mono-code text-xs font-bold text-amber-300">COMPARE TRAY (${compareList.length}/3)</div>
    <button onclick="alert('Opening Comparison Table matrix!')" class="px-3 py-1 bg-amber-400 text-black font-mono-code text-xs font-bold rounded-lg">Compare Now</button>
  `;
}

function renderRecentlyViewed() {
  const strip = document.getElementById('recently-viewed-strip');
  if (!strip) return;

  if (recentlyViewed.length === 0) {
    strip.style.display = 'none';
    return;
  }

  strip.style.display = 'block';
  strip.innerHTML = `
    <h4 class="font-mono-code text-xs text-purple-300 font-bold uppercase mb-3">Recently Viewed (${recentlyViewed.length})</h4>
    <div class="flex gap-4 overflow-x-auto pb-2">
      ${recentlyViewed
        .map(
          (p) => `
        <div class="w-36 flex-none bg-black/40 border border-white/10 rounded-xl p-2 font-mono-code text-xs">
          <img src="${p.imageUrl}" class="w-full h-20 object-cover rounded mb-2" />
          <span class="text-white font-bold block truncate">${p.title}</span>
          <span class="text-amber-400 font-bold">$${p.price} USD</span>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', initShop);
