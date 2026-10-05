import { BrushSettings, GenerativeAlgorithmParams } from '../types';

export interface Point {
  x: number;
  y: number;
  pressure?: number;
  speed?: number;
}

/**
 * Draw interactive stroke using current brush settings
 */
export function drawStroke(
  ctx: CanvasRenderingContext2D,
  from: Point,
  to: Point,
  settings: BrushSettings,
  canvasWidth: number,
  canvasHeight: number
) {
  ctx.save();
  ctx.globalCompositeOperation = settings.blendMode;

  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const steps = Math.max(1, Math.floor(dist / (settings.size * 0.2)));

  const symmetryCount = settings.type === 'kaleidoscope-symmetry' ? settings.symmetryFolds : 1;
  const centerX = canvasWidth / 2;
  const centerY = canvasHeight / 2;

  for (let s = 0; s < symmetryCount; s++) {
    const angleOffset = (Math.PI * 2 * s) / symmetryCount;

    for (let i = 0; i <= steps; i++) {
      const t = steps > 0 ? i / steps : 0;
      const rawX = from.x + dx * t;
      const rawY = from.y + dy * t;

      // Rotate point around center for symmetry
      let x = rawX;
      let y = rawY;
      if (symmetryCount > 1) {
        const relX = rawX - centerX;
        const relY = rawY - centerY;
        x = centerX + relX * Math.cos(angleOffset) - relY * Math.sin(angleOffset);
        y = centerY + relX * Math.sin(angleOffset) + relY * Math.cos(angleOffset);
      }

      switch (settings.type) {
        case 'aura-flow':
          drawAuraFlowParticle(ctx, x, y, settings, t);
          break;
        case 'geometric-prism':
          drawGeometricPrism(ctx, x, y, settings, i);
          break;
        case 'celestial-stardust':
          drawCelestialStardust(ctx, x, y, settings);
          break;
        case 'calligraphic-ink':
          drawCalligraphicInk(ctx, from, to, settings, t);
          break;
        case 'fluid-marble':
          drawFluidMarble(ctx, x, y, settings, dx, dy);
          break;
        case 'kaleidoscope-symmetry':
          drawAuraFlowParticle(ctx, x, y, settings, t);
          break;
      }
    }
  }

  ctx.restore();
}

function drawAuraFlowParticle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  settings: BrushSettings,
  factor: number
) {
  const radius = settings.size / 2;
  const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);

  // Blend primary color with secondary color
  const color1 = settings.color;
  const color2 = settings.secondaryColor || '#ffffff';

  grad.addColorStop(0, color1);
  grad.addColorStop(0.6, color2);
  grad.addColorStop(1, 'rgba(0,0,0,0)');

  ctx.fillStyle = grad;
  ctx.globalAlpha = settings.opacity * 0.4;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawGeometricPrism(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  settings: BrushSettings,
  stepIdx: number
) {
  const size = settings.size * (0.8 + Math.sin(stepIdx * 0.5) * 0.4);
  const sides = settings.symmetryFolds > 2 ? settings.symmetryFolds : 5;

  ctx.strokeStyle = settings.color;
  ctx.fillStyle = settings.secondaryColor;
  ctx.lineWidth = Math.max(1, settings.size * 0.08);
  ctx.globalAlpha = settings.opacity * 0.6;

  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const angle = (i * 2 * Math.PI) / sides + stepIdx * 0.2;
    const px = x + size * Math.cos(angle);
    const py = y + size * Math.sin(angle);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawCelestialStardust(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  settings: BrushSettings
) {
  const density = Math.floor(settings.particleDensity || 8);
  const spread = settings.size;

  ctx.globalAlpha = settings.opacity * 0.7;

  for (let p = 0; p < density; p++) {
    const angle = Math.random() * Math.PI * 2;
    const r = Math.random() * spread;
    const px = x + r * Math.cos(angle);
    const py = y + r * Math.sin(angle);
    const pSize = Math.random() * (settings.size * 0.15) + 1;

    ctx.fillStyle = Math.random() > 0.5 ? settings.color : settings.secondaryColor;
    ctx.beginPath();
    ctx.arc(px, py, pSize, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCalligraphicInk(
  ctx: CanvasRenderingContext2D,
  from: Point,
  to: Point,
  settings: BrushSettings,
  t: number
) {
  const x = from.x + (to.x - from.x) * t;
  const y = from.y + (to.y - from.y) * t;

  ctx.fillStyle = settings.color;
  ctx.globalAlpha = settings.opacity;

  const width = settings.size * (0.5 + Math.sin(t * Math.PI) * 0.5);
  ctx.beginPath();
  ctx.ellipse(x, y, width, width * 0.3, Math.PI / 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawFluidMarble(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  settings: BrushSettings,
  dx: number,
  dy: number
) {
  const radius = settings.size;
  const grad = ctx.createRadialGradient(x, y, 0, x + dx * 0.2, y + dy * 0.2, radius);

  grad.addColorStop(0, settings.color);
  grad.addColorStop(0.5, settings.secondaryColor);
  grad.addColorStop(1, 'rgba(0,0,0,0)');

  ctx.fillStyle = grad;
  ctx.globalAlpha = settings.opacity * 0.3;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Execute Procedural Generative Canvas Preset
 */
export function renderGenerativeAlgorithm(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: GenerativeAlgorithmParams,
  timeSec: number = 0
) {
  const { algorithm, palette, scale, complexity, particleCount, turbulence, symmetry } = params;

  // Clear or background prep
  ctx.save();

  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, palette[0] || '#0f172a');
  bgGrad.addColorStop(1, palette[palette.length - 1] || '#030712');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  const centerX = width / 2;
  const centerY = height / 2;

  switch (algorithm) {
    case 'aura-waveform':
      renderAuraWaveform(ctx, width, height, palette, complexity, scale, timeSec);
      break;
    case 'cosmic-nebula':
      renderCosmicNebula(ctx, width, height, palette, particleCount, scale, timeSec);
      break;
    case 'organic-growth':
      renderOrganicGrowth(ctx, centerX, centerY, palette, complexity, symmetry, timeSec);
      break;
    case 'cyber-grid':
      renderCyberGrid(ctx, width, height, palette, scale, timeSec);
      break;
    case 'geometric-harmony':
      renderGeometricHarmony(ctx, centerX, centerY, palette, symmetry, scale, timeSec);
      break;
    default:
      renderAuraWaveform(ctx, width, height, palette, complexity, scale, timeSec);
  }

  ctx.restore();
}

function renderAuraWaveform(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  palette: string[],
  complexity: number,
  scale: number,
  time: number
) {
  const lines = Math.max(5, complexity * 3);
  const points = 120;

  for (let l = 0; l < lines; l++) {
    const color = palette[(l + 1) % palette.length];
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5 + (l % 3);
    ctx.globalAlpha = 0.6 - (l / lines) * 0.3;

    ctx.beginPath();
    for (let i = 0; i <= points; i++) {
      const x = (w / points) * i;
      const normX = i / points;
      const angle = normX * Math.PI * 4 * scale + time + l * 0.2;
      const wave = Math.sin(angle) * Math.cos(normX * Math.PI) * (h * 0.25);
      const y = h / 2 + wave + (l - lines / 2) * 12;

      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

function renderCosmicNebula(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  palette: string[],
  count: number,
  scale: number,
  time: number
) {
  const pCount = Math.min(2000, count);
  const cx = w / 2;
  const cy = h / 2;

  for (let i = 0; i < pCount; i++) {
    const angle = i * 0.1 * scale + time * 0.2;
    const dist = Math.sqrt(i) * 12 * scale;
    const x = cx + Math.cos(angle) * dist;
    const y = cy + Math.sin(angle) * dist;

    const size = Math.max(1, (1 - dist / (w * 0.6)) * 8);
    const color = palette[i % palette.length];

    ctx.fillStyle = color;
    ctx.globalAlpha = Math.max(0.1, 0.8 - dist / (w * 0.5));
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function renderOrganicGrowth(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  palette: string[],
  branches: number,
  symmetry: number,
  time: number
) {
  const count = Math.max(4, symmetry);
  const maxRadius = Math.min(cx, cy) * 0.85;

  for (let s = 0; s < count; s++) {
    const baseAngle = (Math.PI * 2 * s) / count + time * 0.1;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(baseAngle);

    ctx.beginPath();
    let x = 0;
    let y = 0;
    ctx.moveTo(x, y);

    for (let step = 0; step < 40; step++) {
      const angle = (step * 0.2) + Math.sin(time + step * 0.1) * 0.5;
      const stepLen = (maxRadius / 40);
      x += Math.cos(angle) * stepLen;
      y += Math.sin(angle) * stepLen;

      const color = palette[step % palette.length];
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1, 10 - step * 0.2);
      ctx.globalAlpha = 0.7;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  }
}

function renderCyberGrid(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  palette: string[],
  scale: number,
  time: number
) {
  const spacing = Math.max(20, 50 / scale);
  ctx.strokeStyle = palette[1] || '#00f5d4';
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.25;

  for (let x = 0; x < w; x += spacing) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  for (let y = 0; y < h; y += spacing) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Draw glowing nodes at grid intersections
  ctx.globalAlpha = 0.8;
  for (let x = spacing; x < w; x += spacing * 2) {
    for (let y = spacing; y < h; y += spacing * 2) {
      const pulse = Math.sin(time * 2 + (x + y) * 0.01) * 3 + 4;
      ctx.fillStyle = palette[2 % palette.length];
      ctx.beginPath();
      ctx.arc(x, y, pulse, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function renderGeometricHarmony(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  palette: string[],
  symmetry: number,
  scale: number,
  time: number
) {
  const rings = 8;
  const sides = Math.max(3, symmetry);

  for (let r = 1; r <= rings; r++) {
    const radius = r * 30 * scale;
    const color = palette[r % palette.length];

    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.8 - r * 0.08;

    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
      const angle = (i * 2 * Math.PI) / sides + time * (r % 2 === 0 ? 0.2 : -0.2);
      const px = cx + radius * Math.cos(angle);
      const py = cy + radius * Math.sin(angle);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }
}
