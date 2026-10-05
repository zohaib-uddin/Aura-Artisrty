/* introduced by prompt sixteen */
// Aura Artistry — Starfield & Particle Background Canvas Engine

import { registerTick, unregisterTick, getTier } from './perf.js';

let canvas = null;
let ctx = null;
let stars = [];
let animId = null;
let isPaused = false;
let currentDPR = 1;

const TIER_STAR_COUNTS = {
  high: 120,
  medium: 60,
  low: 25
};

const TIER_DPR_CAPS = {
  high: 2.0,
  medium: 1.5,
  low: 1.0
};

export function initBackgroundEngine() {
  canvas = document.getElementById('aura-canvas-bg');
  if (!canvas) return;

  ctx = canvas.getContext('2d');
  if (!ctx) return;

  setupCanvasSize();
  generateStars();

  window.addEventListener('resize', handleResize);
  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('pagehide', destroyBackground);

  // Register tick into perf.js scheduler
  registerTick('aura-background-bg', renderBackground, 3, 60);

  console.log('✨ Aura Starfield Background Engine Online.');
}

function setupCanvasSize() {
  if (!canvas) return;
  const tier = getTier() || 'high';
  const dprCap = TIER_DPR_CAPS[tier] || 1.5;
  currentDPR = Math.min(window.devicePixelRatio || 1, dprCap);

  canvas.width = window.innerWidth * currentDPR;
  canvas.height = window.innerHeight * currentDPR;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;

  if (ctx) {
    ctx.scale(currentDPR, currentDPR);
  }
}

function generateStars() {
  const tier = getTier() || 'high';
  const count = TIER_STAR_COUNTS[tier] || 60;
  stars = [];

  const width = window.innerWidth;
  const height = window.innerHeight;

  const colors = ['#a855f7', '#ec4899', '#3b82f6', '#06b6d4', '#e9d5ff'];

  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.8 + 0.2,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      pulse: Math.random() * Math.PI
    });
  }
}

function renderBackground(now) {
  if (!canvas || !ctx || isPaused) return;

  const width = window.innerWidth;
  const height = window.innerHeight;

  ctx.clearRect(0, 0, width, height);

  stars.forEach(star => {
    star.x += star.vx;
    star.y += star.vy;

    if (star.x < 0) star.x = width;
    if (star.x > width) star.x = 0;
    if (star.y < 0) star.y = height;
    if (star.y > height) star.y = 0;

    star.pulse += 0.02;
    const currentAlpha = Math.max(0.1, star.alpha + Math.sin(star.pulse) * 0.2);

    ctx.save();
    ctx.globalAlpha = currentAlpha;
    ctx.fillStyle = star.color;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function handleResize() {
  setupCanvasSize();
  generateStars();
}

function handleVisibilityChange() {
  if (document.hidden) {
    pause();
  } else {
    resume();
  }
}

export function pause() {
  isPaused = true;
}

export function resume() {
  isPaused = false;
}

export function setTier(tier) {
  setupCanvasSize();
  generateStars();
}

export function destroyBackground() {
  isPaused = true;
  unregisterTick('aura-background-bg');
  window.removeEventListener('resize', handleResize);
  document.removeEventListener('visibilitychange', handleVisibilityChange);
}
