/* introduced by prompt ten */
/* introduced by prompt seventeen */
/* introduced by prompt eighteen */
// Aura Artistry — Interactive 3D Kits Bundle Builder JS Engine

import { kitItems, validDiscountCodes } from './data.js';

let kitBox = JSON.parse(localStorage.getItem('auraKitBox_v1') || '[]');
let couponCode = '';
let discountPercent = 0;

export function initKits() {
  renderKitCatalog();
  updateBundleSummary();
  initMobileKitBar();

  const applyBtn = document.getElementById('apply-coupon-btn');
  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      const input = document.getElementById('coupon-input');
      const val = (input?.value || '').trim().toUpperCase();
      if (validDiscountCodes && validDiscountCodes[val]) {
        couponCode = val;
        discountPercent = Math.round(validDiscountCodes[val] * 100);
        alert(`Coupon ${val} applied! Extra ${discountPercent}% off!`);
      } else {
        alert('Invalid coupon code. Try "AURA10", "SAVE5", or "DROP10"!');
      }
      updateBundleSummary();
    });
  }
}

function initMobileKitBar() {
  if (window.innerWidth > 768) return;
  let bar = document.getElementById('mobile-kit-sticky-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'mobile-kit-sticky-bar';
    bar.className = 'kit-sticky-bottom-bar';
    bar.innerHTML = `
      <div>
        <span class="block text-[10px] font-mono-code text-purple-300">Bundle Total (<span id="mobile-kit-count">0</span> items)</span>
        <span id="mobile-kit-price" class="text-base font-extrabold font-mono-code text-amber-400">$0 USD</span>
      </div>
      <button onclick="document.getElementById('checkout-bundle-btn')?.click()" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black font-extrabold text-xs tracking-wider shadow-lg">
        Checkout Bundle →
      </button>
    `;
    document.body.appendChild(bar);
  }
}


function renderKitCatalog() {
  const grid = document.getElementById('kit-items-grid');
  if (!grid) return;

  grid.innerHTML = kitItems
    .map((item) => {
      const inBox = kitBox.some((k) => k.id === item.id);
      return `
      <div class="aura-glass-card p-5 rounded-2xl border ${inBox ? 'border-amber-400 bg-amber-500/10' : 'border-white/10'} space-y-3">
        <div class="flex items-center justify-between">
          <span class="font-mono-code text-[10px] text-purple-400 font-bold">${item.category}</span>
          <span class="font-mono-code text-sm font-extrabold text-amber-400">$${item.price} USD</span>
        </div>
        <h3 class="font-bold text-white text-sm">${item.title}</h3>
        <p class="text-xs text-gray-400 line-clamp-2">${item.description}</p>
        <button onclick="toggleKitBoxItem('${item.id}')" class="w-full py-2.5 rounded-xl font-mono-code text-xs font-bold ${inBox ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'bg-amber-400 text-black'}">
          ${inBox ? 'Remove from Box' : '+ Fly into 3D Box'}
        </button>
      </div>
    `;
    })
    .join('');
}

window.toggleKitBoxItem = (id) => {
  const item = kitItems.find((k) => k.id === id);
  if (!item) return;

  const exists = kitBox.some((k) => k.id === id);
  if (exists) {
    kitBox = kitBox.filter((k) => k.id !== id);
  } else {
    kitBox.push(item);
  }

  localStorage.setItem('auraKitBox_v1', JSON.stringify(kitBox));
  renderKitCatalog();
  updateBundleSummary();
};

function updateBundleSummary() {
  const count = kitBox.length;
  const rawSubtotal = kitBox.reduce((acc, k) => acc + k.price, 0);

  let tierDiscount = 0;
  if (count >= 5) tierDiscount = 35;
  else if (count >= 3) tierDiscount = 25;
  else if (count >= 2) tierDiscount = 15;

  const totalDiscountPercent = tierDiscount + discountPercent;
  const discountAmount = Math.round((rawSubtotal * totalDiscountPercent) / 100);
  const finalPrice = Math.max(0, rawSubtotal - discountAmount);

  const countBadge = document.getElementById('bundle-item-count');
  if (countBadge) countBadge.textContent = count;

  const priceDisplay = document.getElementById('bundle-final-price');
  if (priceDisplay) priceDisplay.textContent = `$${finalPrice} USD`;

  const boxLid = document.getElementById('3d-box-lid');
  if (boxLid) {
    if (count > 0) boxLid.classList.add('open');
    else boxLid.classList.remove('open');
  }
}

document.addEventListener('DOMContentLoaded', initKits);
