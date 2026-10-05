/* introduced by prompt seventeen */
// Aura Artistry — Lightweight FX Overlay Canvas Engine (Bursts, Confetti, Stardust, Karma & Coin Spin)

import { safeStorage } from './utils.js';

let canvas = null;
let ctx = null;
let particles = [];
let animId = null;
let idleTimer = null;
let isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

function isCalmMode() {
  const prefs = safeStorage.getItem('auraPrefs', {}) || {};
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return prefs.calmMode || isReduced;
}

function ensureCanvas() {
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'aura-fx-canvas';
    canvas.className = 'fx-layer pointer-events-none fixed inset-0 z-50';
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');
  }

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  if (idleTimer) clearTimeout(idleTimer);
  idleTimer = setTimeout(cleanupCanvas, 3000);

  if (!animId) {
    animId = requestAnimationFrame(loop);
  }
}

function cleanupCanvas() {
  if (animId) {
    cancelAnimationFrame(animId);
    animId = null;
  }
  if (canvas) {
    canvas.remove();
    canvas = null;
    ctx = null;
  }
  particles = [];
}

function loop() {
  if (!ctx || particles.length === 0) {
    animId = null;
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(cleanupCanvas, 1000);
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= p.decay;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }

    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity || 0;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);

    if (p.type === 'text') {
      ctx.font = 'bold 12px "Fira Code", monospace';
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.fillText(p.text, p.x, p.y);
    } else if (p.type === 'star') {
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = p.glow || 4;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    }

    ctx.restore();
  }

  animId = requestAnimationFrame(loop);
}

function addParticle(p) {
  if (particles.length >= 120) {
    particles.shift(); // Hard cap at 120 particles
  }
  particles.push(p);
}

export function pulseElement(el) {
  if (!el) return;
  el.classList.add('aura-pulse-flash');
  setTimeout(() => el.classList.remove('aura-pulse-flash'), 250);
}

export function burst(x, y, palette = ['#a855f7', '#ec4899', '#3b82f6', '#06b6d4', '#f59e0b'], countOverride = null) {
  if (isCalmMode()) {
    const el = document.elementFromPoint(x, y);
    if (el) pulseElement(el);
    return;
  }

  ensureCanvas();
  let count = countOverride || (isTouch ? 20 : 40);

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6 + 2;
    addParticle({
      type: 'star',
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      gravity: 0.1,
      size: Math.random() * 3 + 1,
      color: palette[Math.floor(Math.random() * palette.length)],
      life: 1.0,
      decay: Math.random() * 0.02 + 0.015,
      glow: 6
    });
  }
}

export function confetti() {
  if (isCalmMode()) return;
  ensureCanvas();

  const colors = ['#f472b6', '#38bdf8', '#fbbf24', '#a855f7', '#34d399'];
  const count = isTouch ? 30 : 60;

  for (let i = 0; i < count; i++) {
    addParticle({
      type: 'rect',
      x: Math.random() * window.innerWidth,
      y: -10,
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 4 + 2,
      gravity: 0.05,
      size: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1.0,
      decay: Math.random() * 0.01 + 0.008
    });
  }
}

export function trail(x, y) {
  if (isCalmMode() || isTouch) return;
  ensureCanvas();

  const colors = ['#a855f7', '#ec4899', '#06b6d4'];
  addParticle({
    type: 'star',
    x,
    y,
    vx: (Math.random() - 0.5) * 1.5,
    vy: (Math.random() - 0.5) * 1.5 - 0.5,
    size: Math.random() * 2 + 1,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 0.8,
    decay: 0.04,
    glow: 3
  });
}

export function floatKarma(x, y) {
  if (isCalmMode()) return;
  ensureCanvas();

  addParticle({
    type: 'text',
    text: '+1 karma ✨',
    x: x - 25,
    y,
    vx: 0,
    vy: -1.2,
    color: '#ff4500', // Reddit orange
    life: 1.0,
    decay: 0.025
  });
}

export function coinSpin(el) {
  if (!el) return;
  if (isCalmMode()) {
    pulseElement(el);
    return;
  }
  el.classList.add('aura-coin-spin');
  setTimeout(() => el.classList.remove('aura-coin-spin'), 600);
}
