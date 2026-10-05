import { AccessibilityResult, ColorBlindnessSim } from '../types';

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number; // 0-360
  s: number; // 0-100
  l: number; // 0-100
}

/**
 * Converts HEX string to RGB object
 */
export function hexToRgb(hex: string): RGB {
  let cleanHex = hex.replace('#', '');
  if (cleanHex.length === 3) {
    cleanHex = cleanHex.split('').map(c => c + c).join('');
  }
  const num = parseInt(cleanHex, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

/**
 * Converts RGB numbers to HEX string
 */
export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (c: number) => {
    const hex = Math.max(0, Math.min(255, Math.round(c))).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * Converts HEX to HSL
 */
export function hexToHsl(hex: string): HSL {
  const { r, g, b } = hexToRgb(hex);
  const rNorm = r / 255;
  const gNorm = g / 255;
  const bNorm = b / 255;

  const max = Math.max(rNorm, gNorm, bNorm);
  const min = Math.min(rNorm, gNorm, bNorm);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rNorm:
        h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0);
        break;
      case gNorm:
        h = (bNorm - rNorm) / d + 2;
        break;
      case bNorm:
        h = (rNorm - gNorm) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

/**
 * Converts HSL to HEX string
 */
export function hslToHex(h: number, s: number, l: number): string {
  h = ((h % 360) + 360) % 360;
  const sNorm = s / 100;
  const lNorm = l / 100;

  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lNorm - c / 2;

  let rNorm = 0, gNorm = 0, bNorm = 0;

  if (0 <= h && h < 60) {
    rNorm = c; gNorm = x; bNorm = 0;
  } else if (60 <= h && h < 120) {
    rNorm = x; gNorm = c; bNorm = 0;
  } else if (120 <= h && h < 180) {
    rNorm = 0; gNorm = c; bNorm = x;
  } else if (180 <= h && h < 240) {
    rNorm = 0; gNorm = x; bNorm = c;
  } else if (240 <= h && h < 300) {
    rNorm = x; gNorm = 0; bNorm = c;
  } else if (300 <= h && h < 360) {
    rNorm = c; gNorm = 0; bNorm = x;
  }

  const r = Math.round((rNorm + m) * 255);
  const g = Math.round((gNorm + m) * 255);
  const b = Math.round((bNorm + m) * 255);

  return rgbToHex(r, g, b);
}

/**
 * Calculate relative luminance according to WCAG 2.1
 */
export function getLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const a = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

/**
 * Calculates WCAG 2.1 Contrast Ratio between two colors
 */
export function getContrastRatio(hex1: string, hex2: string): AccessibilityResult {
  const lum1 = getLuminance(hex1);
  const lum2 = getLuminance(hex2);

  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  const ratio = (brightest + 0.05) / (darkest + 0.05);

  const roundRatio = Math.round(ratio * 100) / 100;

  const passAA = ratio >= 4.5;
  const passAAA = ratio >= 7.0;
  const passAALarge = ratio >= 3.0;
  const passAAALarge = ratio >= 4.5;

  let suggestion = 'Passes WCAG AA standards.';
  if (!passAALarge) {
    suggestion = 'Low contrast. Increase darkness of text or lightness of background for readability.';
  } else if (!passAA) {
    suggestion = 'Sufficient for large text (18pt+), but fails AA for normal body text.';
  } else if (passAAA) {
    suggestion = 'Optimal contrast ratio (Passes WCAG AAA level).';
  }

  return {
    contrastRatio: roundRatio,
    passAA,
    passAAA,
    passAALarge,
    passAAALarge,
    suggestion,
  };
}

/**
 * Generate Color Harmony Palettes
 */
export function generateHarmony(baseHex: string, harmonyType: 'analogous' | 'complementary' | 'triadic' | 'split' | 'monochromatic'): string[] {
  const hsl = hexToHsl(baseHex);
  const result: string[] = [baseHex];

  switch (harmonyType) {
    case 'analogous':
      result.push(hslToHex(hsl.h - 30, hsl.s, hsl.l));
      result.push(hslToHex(hsl.h - 15, hsl.s, hsl.l));
      result.push(hslToHex(hsl.h + 15, hsl.s, hsl.l));
      result.push(hslToHex(hsl.h + 30, hsl.s, hsl.l));
      break;
    case 'complementary':
      result.push(hslToHex(hsl.h, Math.max(20, hsl.s - 20), Math.min(90, hsl.l + 15)));
      result.push(hslToHex((hsl.h + 180) % 360, hsl.s, hsl.l));
      result.push(hslToHex((hsl.h + 180) % 360, Math.max(20, hsl.s - 25), Math.min(85, hsl.l - 15)));
      result.push(hslToHex(hsl.h, hsl.s, Math.max(15, hsl.l - 25)));
      break;
    case 'triadic':
      result.push(hslToHex((hsl.h + 120) % 360, hsl.s, hsl.l));
      result.push(hslToHex((hsl.h + 240) % 360, hsl.s, hsl.l));
      result.push(hslToHex((hsl.h + 60) % 360, Math.max(30, hsl.s - 15), Math.min(85, hsl.l + 10)));
      result.push(hslToHex((hsl.h + 180) % 360, Math.max(30, hsl.s - 15), Math.max(20, hsl.l - 20)));
      break;
    case 'split':
      result.push(hslToHex((hsl.h + 150) % 360, hsl.s, hsl.l));
      result.push(hslToHex((hsl.h + 210) % 360, hsl.s, hsl.l));
      result.push(hslToHex(hsl.h, Math.max(15, hsl.s - 30), Math.min(90, hsl.l + 20)));
      result.push(hslToHex((hsl.h + 180) % 360, hsl.s, Math.max(20, hsl.l - 20)));
      break;
    case 'monochromatic':
      result.push(hslToHex(hsl.h, hsl.s, Math.min(95, hsl.l + 30)));
      result.push(hslToHex(hsl.h, hsl.s, Math.min(90, hsl.l + 15)));
      result.push(hslToHex(hsl.h, hsl.s, Math.max(10, hsl.l - 15)));
      result.push(hslToHex(hsl.h, hsl.s, Math.max(5, hsl.l - 30)));
      break;
  }

  return result;
}

/**
 * Color Blindness Matrix Transformations
 */
export function simulateColorBlindness(hex: string): ColorBlindnessSim[] {
  const { r, g, b } = hexToRgb(hex);

  // Normalize r, g, b to [0, 1]
  const rN = r / 255;
  const gN = g / 255;
  const bN = b / 255;

  // Protanopia (Red-blind)
  const protR = 0.56667 * rN + 0.43333 * gN + 0.0 * bN;
  const protG = 0.55833 * rN + 0.44167 * gN + 0.0 * bN;
  const protB = 0.0 * rN + 0.24167 * gN + 0.75833 * bN;

  // Deuteranopia (Green-blind)
  const deutR = 0.625 * rN + 0.375 * gN + 0.0 * bN;
  const deutG = 0.7 * rN + 0.3 * gN + 0.0 * bN;
  const deutB = 0.0 * rN + 0.3 * gN + 0.7 * bN;

  // Tritanopia (Blue-blind)
  const tritR = 0.95 * rN + 0.05 * gN + 0.0 * bN;
  const tritG = 0.0 * rN + 0.43333 * gN + 0.56667 * bN;
  const tritB = 0.0 * rN + 0.475 * gN + 0.525 * bN;

  // Achromatopsia (Monochromacy)
  const grey = 0.299 * rN + 0.587 * gN + 0.114 * bN;

  return [
    {
      type: 'protanopia',
      name: 'Protanopia (Red Weak)',
      hexOutput: rgbToHex(protR * 255, protG * 255, protB * 255),
    },
    {
      type: 'deuteranopia',
      name: 'Deuteranopia (Green Weak)',
      hexOutput: rgbToHex(deutR * 255, deutG * 255, deutB * 255),
    },
    {
      type: 'tritanopia',
      name: 'Tritanopia (Blue Weak)',
      hexOutput: rgbToHex(tritR * 255, tritG * 255, tritB * 255),
    },
    {
      type: 'achromatopsia',
      name: 'Achromatopsia (Monochrome)',
      hexOutput: rgbToHex(grey * 255, grey * 255, grey * 255),
    },
  ];
}

/**
 * Generate CSS gradient string from color stops
 */
export function buildGradientCss(type: 'linear' | 'radial' | 'conic', stops: string[], angle: number = 135): string {
  if (stops.length === 0) return 'background: #111827;';

  const stopStr = stops
    .map((hex, idx) => `${hex} ${Math.round((idx / (stops.length - 1 || 1)) * 100)}%`)
    .join(', ');

  if (type === 'linear') {
    return `linear-gradient(${angle}deg, ${stopStr})`;
  } else if (type === 'radial') {
    return `radial-gradient(circle at center, ${stopStr})`;
  } else {
    return `conic-gradient(from ${angle}deg at 50% 50%, ${stopStr})`;
  }
}
