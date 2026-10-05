/* introduced by prompt eighteen */
// Aura Artistry — Unified Mobile Touch, Swipe, Drag & Long-Press Engine

import { touchPolicy } from './data.js';

let isTouchDevice = false;

// 1. Detect Touch & Mark HTML Element
export function initTouchDetection() {
  const markTouch = () => {
    if (!isTouchDevice) {
      isTouchDevice = true;
      document.documentElement.classList.add('touch');
      console.log('📱 Touch device detected — Enabled touch-optimized styles & gesture controls');
    }
  };

  window.addEventListener('touchstart', markTouch, { once: true, passive: true });
  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') markTouch();
  }, { once: true, passive: true });
}

// 2. Swipe Helper (30px Threshold + Velocity)
export function enableSwipe(element, { onSwipeLeft, onSwipeRight, onSwipeUp, onSwipeDown, threshold = touchPolicy.swipeThreshold }) {
  if (!element) return;

  let startX = 0;
  let startY = 0;
  let startTime = 0;

  element.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
    startY = e.clientY;
    startTime = Date.now();
  }, { passive: true });

  element.addEventListener('pointerup', (e) => {
    const diffX = e.clientX - startX;
    const diffY = e.clientY - startY;
    const elapsed = Math.max(1, Date.now() - startTime);

    const absX = Math.abs(diffX);
    const absY = Math.abs(diffY);
    const velocityX = absX / elapsed;
    const velocityY = absY / elapsed;

    if (absX > absY && absX >= threshold) {
      if (diffX < 0 && onSwipeLeft) onSwipeLeft({ diffX, velocity: velocityX });
      if (diffX > 0 && onSwipeRight) onSwipeRight({ diffX, velocity: velocityX });
    } else if (absY > absX && absY >= threshold) {
      if (diffY < 0 && onSwipeUp) onSwipeUp({ diffY, velocity: velocityY });
      if (diffY > 0 && onSwipeDown) onSwipeDown({ diffY, velocity: velocityY });
    }
  }, { passive: true });
}

// 3. Drag Helper for Carousels & Marquees with Momentum
export function enableDrag(element, { onDragStart, onDragMove, onDragEnd, lockAxis = null }) {
  if (!element) return;

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastY = 0;
  let velocityX = 0;
  let velocityY = 0;
  let lastTime = 0;

  element.addEventListener('pointerdown', (e) => {
    isDragging = true;
    element.setPointerCapture(e.pointerId);
    startX = e.clientX;
    startY = e.clientY;
    lastX = e.clientX;
    lastY = e.clientY;
    lastTime = Date.now();
    velocityX = 0;
    velocityY = 0;

    if (onDragStart) onDragStart({ x: startX, y: startY });
  });

  element.addEventListener('pointermove', (e) => {
    if (!isDragging) return;

    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;
    const now = Date.now();
    const dt = Math.max(1, now - lastTime);

    velocityX = (e.clientX - lastX) / dt;
    velocityY = (e.clientY - lastY) / dt;

    lastX = e.clientX;
    lastY = e.clientY;
    lastTime = now;

    if (onDragMove) {
      onDragMove({
        deltaX: lockAxis === 'y' ? 0 : deltaX,
        deltaY: lockAxis === 'x' ? 0 : deltaY,
        velocityX,
        velocityY
      });
    }
  });

  const endDrag = (e) => {
    if (!isDragging) return;
    isDragging = false;
    try {
      element.releasePointerCapture(e.pointerId);
    } catch (_) {}

    if (onDragEnd) {
      onDragEnd({ velocityX, velocityY });
    }
  };

  element.addEventListener('pointerup', endDrag);
  element.addEventListener('pointercancel', endDrag);
}

// 4. Long-Press Helper (500ms with movement cancel)
export function enableLongPress(element, callback, duration = touchPolicy.longPressMs) {
  if (!element) return;

  let timer = null;
  let startX = 0;
  let startY = 0;

  element.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
    startY = e.clientY;

    timer = setTimeout(() => {
      callback(e);
      timer = null;
    }, duration);
  }, { passive: true });

  element.addEventListener('pointermove', (e) => {
    if (timer) {
      const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
      if (dist > touchPolicy.longPressCancelDist) {
        clearTimeout(timer);
        timer = null;
      }
    }
  }, { passive: true });

  const cancelTimer = () => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  };

  element.addEventListener('pointerup', cancelTimer, { passive: true });
  element.addEventListener('pointercancel', cancelTimer, { passive: true });
}

export function initTouchEngine() {
  initTouchDetection();
  console.log('📱 Aura Artistry Touch Engine Active');
}
