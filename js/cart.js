/* introduced by prompt ten */
// Aura Artistry — Cart & Preferences Persistence Engine

export const getPrefs = () => {
  try {
    const saved = localStorage.getItem('auraPrefs_v1');
    return saved ? JSON.parse(saved) : { cart: [], loyaltyPoints: 300 };
  } catch (e) {
    return { cart: [], loyaltyPoints: 300 };
  }
};

export const savePrefs = (prefs) => {
  try {
    localStorage.setItem('auraPrefs_v1', JSON.stringify(prefs));
    updateCartUI();
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
};

export const addToCart = (product) => {
  const prefs = getPrefs();
  const existing = prefs.cart.find((item) => item.shopItemId === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    prefs.cart.push({
      id: Date.now().toString(),
      shopItemId: product.id,
      title: product.title,
      price: product.price,
      quantity: 1,
      category: product.category,
      imageUrl: product.imageUrl
    });
  }

  savePrefs(prefs);
  announceCartChange(`${product.title} added to shopping cart`);
};

export const removeFromCart = (cartId) => {
  const prefs = getPrefs();
  prefs.cart = prefs.cart.filter((item) => item.id !== cartId);
  savePrefs(prefs);
  announceCartChange('Item removed from cart');
};

export const updateCartUI = () => {
  const prefs = getPrefs();
  const cartCount = prefs.cart.reduce((acc, i) => acc + i.quantity, 0);

  const cartBadges = document.querySelectorAll('.cart-count-badge');
  cartBadges.forEach((badge) => {
    badge.textContent = cartCount;
    badge.style.display = cartCount > 0 ? 'inline-block' : 'none';
  });

  const pointsPill = document.querySelector('.loyalty-points-pill');
  if (pointsPill) {
    pointsPill.textContent = `${prefs.loyaltyPoints || 300} PTS`;
  }
};

export const announceCartChange = (message) => {
  let liveRegion = document.getElementById('aura-aria-live');
  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.id = 'aura-aria-live';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.style.position = 'absolute';
    liveRegion.style.width = '1px';
    liveRegion.style.height = '1px';
    liveRegion.style.overflow = 'hidden';
    document.body.appendChild(liveRegion);
  }
  liveRegion.textContent = message;
};

document.addEventListener('DOMContentLoaded', updateCartUI);
