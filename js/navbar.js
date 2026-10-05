/* introduced by prompt eighteen */
// Aura Artistry — Mobile Navbar Drawer Touch & Gesture Engine

import { enableSwipe, enableDrag } from './touch.js';

export function initNavbarEngine() {
  const drawer = document.getElementById('nav-drawer');
  const toggleBtn = document.getElementById('nav-toggle-btn');
  const overlay = document.getElementById('nav-drawer-overlay');

  if (!drawer) return;

  // 1. Enable Drag-To-Close Gesture
  enableDrag(drawer, {
    lockAxis: 'x',
    onDragMove: ({ deltaX }) => {
      if (deltaX > 0) {
        // Dragging right to dismiss
        drawer.style.transform = `translateX(${deltaX}px)`;
      } else {
        // Rubber-band effect dragging left
        drawer.style.transform = `translateX(${deltaX * 0.2}px)`;
      }
    },
    onDragEnd: ({ velocityX }) => {
      const currentTrans = parseFloat(drawer.style.transform.replace(/[^0-9.-]/g, '')) || 0;
      if (currentTrans > 100 || velocityX > 0.5) {
        closeDrawer();
      } else {
        drawer.style.transform = 'translateX(0px)';
      }
    }
  });

  // 2. Enable Swipe Right to Close
  enableSwipe(drawer, {
    onSwipeRight: () => closeDrawer()
  });

  // 3. Open & Close Drawer Functions with Lock & Safe Area
  function openDrawer() {
    drawer.classList.remove('hidden', 'translate-x-full');
    drawer.style.transform = 'translateX(0px)';
    if (overlay) overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.style.transform = 'translateX(100%)';
    setTimeout(() => {
      drawer.classList.add('hidden');
      if (overlay) overlay.classList.add('hidden');
      document.body.style.overflow = '';
    }, 300);
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (drawer.classList.contains('hidden')) {
        openDrawer();
      } else {
        closeDrawer();
      }
    });
  }

  if (overlay) {
    overlay.addEventListener('click', closeDrawer);
  }

  console.log('⛵ Aura Artistry Navbar Mobile Drawer Engine Online');
}
