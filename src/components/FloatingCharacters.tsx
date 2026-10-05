import React, { useState, useEffect } from 'react';

// ─── Image Imports (local assets folder) ──────────────────────────────────────
import ape8412        from '../assets/characters/ape-8412.png';
import mechaHero      from '../assets/characters/mecha-hero.png';
import streetCartoon  from '../assets/characters/street-cartoon.png';
import animeSilhouette from '../assets/characters/anime-silhouette.png';
import cyberFox       from '../assets/characters/cyber-fox.png';
import cyborgAvatar   from '../assets/characters/cyborg-avatar.png';
import cyberSamurai   from '../assets/characters/cyber-samurai.png';
import vtuberAngel    from '../assets/characters/vtuber-angel.png';
import chibiNinja     from '../assets/characters/chibi-ninja.png';
import spaceExplorer  from '../assets/characters/space-explorer.png';
import dragonMascot   from '../assets/characters/dragon-mascot.png';
import arcadeRobot    from '../assets/characters/arcade-robot.png';
import mythicValkyrie from '../assets/characters/mythic-valkyrie.png';
import cyberCat       from '../assets/characters/cyber-cat.PNG';
import wizardSorcerer from '../assets/characters/wizard-sorcerer.png';
import skullTrooper   from '../assets/characters/skull-trooper.png';
import flameDemon     from '../assets/characters/flame-demon.png';
import pixelKnight    from '../assets/characters/pixel-knight.png';

// ─── Character Data Pool ───────────────────────────────────────────────────────
export interface CharacterItem {
  id: string;
  name: string;
  glowColor: string;   // Tailwind drop-shadow class for neon glow
  imageUrl: string;    // imported PNG path
}

export const CHARACTER_POOL: CharacterItem[] = [
  {
    id: 'ape-8412',
    name: 'Bored NFT Ape',
    glowColor: 'drop-shadow-[0_0_18px_rgba(245,158,11,0.9)]',
    imageUrl: ape8412,
  },
  {
    id: 'mecha-hero',
    name: '3D Mecha Hero',
    glowColor: 'drop-shadow-[0_0_18px_rgba(239,68,68,0.9)]',
    imageUrl: mechaHero,
  },
  {
    id: 'street-cartoon',
    name: 'Gorillaz Street Cartoon',
    glowColor: 'drop-shadow-[0_0_18px_rgba(6,182,212,0.9)]',
    imageUrl: streetCartoon,
  },
  {
    id: 'anime-silhouette',
    name: 'Anime Silhouette',
    glowColor: 'drop-shadow-[0_0_18px_rgba(168,85,247,0.9)]',
    imageUrl: animeSilhouette,
  },
  {
    id: 'cyber-fox',
    name: '3D Cyber Fox',
    glowColor: 'drop-shadow-[0_0_18px_rgba(236,72,153,0.9)]',
    imageUrl: cyberFox,
  },
  {
    id: 'cyborg-avatar',
    name: '3D Cyborg Avatar',
    glowColor: 'drop-shadow-[0_0_18px_rgba(16,185,129,0.9)]',
    imageUrl: cyborgAvatar,
  },
  {
    id: 'cyber-samurai',
    name: 'Cyber Samurai',
    glowColor: 'drop-shadow-[0_0_18px_rgba(234,179,8,0.9)]',
    imageUrl: cyberSamurai,
  },
  {
    id: 'vtuber-angel',
    name: 'VTuber Mech Angel',
    glowColor: 'drop-shadow-[0_0_18px_rgba(244,114,182,0.9)]',
    imageUrl: vtuberAngel,
  },
  {
    id: 'chibi-ninja',
    name: 'Chibi Cyber Ninja',
    glowColor: 'drop-shadow-[0_0_18px_rgba(56,189,248,0.9)]',
    imageUrl: chibiNinja,
  },
  {
    id: 'space-explorer',
    name: '3D Space Explorer',
    glowColor: 'drop-shadow-[0_0_18px_rgba(168,85,247,0.9)]',
    imageUrl: spaceExplorer,
  },
  {
    id: 'dragon-mascot',
    name: 'Red Dragon Mascot',
    glowColor: 'drop-shadow-[0_0_18px_rgba(249,115,22,0.9)]',
    imageUrl: dragonMascot,
  },
  {
    id: 'arcade-robot',
    name: 'Retro Arcade Robot',
    glowColor: 'drop-shadow-[0_0_18px_rgba(20,184,166,0.9)]',
    imageUrl: arcadeRobot,
  },
  {
    id: 'mythic-valkyrie',
    name: 'Mythic Valkyrie',
    glowColor: 'drop-shadow-[0_0_18px_rgba(250,204,21,0.9)]',
    imageUrl: mythicValkyrie,
  },
  {
    id: 'cyber-cat',
    name: 'Cyber Cat Mascot',
    glowColor: 'drop-shadow-[0_0_18px_rgba(14,165,233,0.9)]',
    imageUrl: cyberCat,
  },
  {
    id: 'wizard-sorcerer',
    name: 'Wizard Sorcerer',
    glowColor: 'drop-shadow-[0_0_18px_rgba(147,51,234,0.9)]',
    imageUrl: wizardSorcerer,
  },
  {
    id: 'skull-trooper',
    name: 'Graffiti Skull Trooper',
    glowColor: 'drop-shadow-[0_0_18px_rgba(244,63,94,0.9)]',
    imageUrl: skullTrooper,
  },
  {
    id: 'flame-demon',
    name: 'Fiery Demon Avatar',
    glowColor: 'drop-shadow-[0_0_18px_rgba(220,38,38,0.9)]',
    imageUrl: flameDemon,
  },
  {
    id: 'pixel-knight',
    name: 'Pixel Knight Hero',
    glowColor: 'drop-shadow-[0_0_18px_rgba(234,179,8,0.9)]',
    imageUrl: pixelKnight,
  },
];

// ─── Slot Positions ────────────────────────────────────────────────────────────
// PERFECTLY EQUAL vertical spacing using top-% values:
//   Top    → 15%
//   Mid    → 50%  (exact center, -translate-y-1/2 keeps it centered)
//   Bottom → 85%  → effectively 15% from bottom
// Gap between each = 35% of viewport height — IDENTICAL on both sides
//
// Horizontal: same offset on left & right via -left-X / -right-X
// Characters are half-inside, half-outside the screen edge (sticker peek effect)

interface SlotConfig {
  id: string;
  // Inline style for exact % positioning (no Tailwind arbitrary value inconsistency)
  style: React.CSSProperties;
  tiltClass: string;
}

const CHAR_SIZE = 'w-24 h-24 sm:w-42 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40';

const SLOTS: SlotConfig[] = [
  // ── LEFT SIDE ──────────────────────────────────────────────
  {
    id: 'left-top',
    style: { top: '20%', left: '-2.5rem'},          // peek from left edge
    tiltClass: 'rotate-[12deg]',
  },
  {
    id: 'left-mid',
    style: { top: '58%', left: '-3rem', transform: 'translateY(-50%)' },
    tiltClass: 'rotate-[6deg]',
  },
  {
    id: 'left-bottom',
    style: { top: '95%', left: '-2.5rem', transform: 'translateY(-100%)' },
    tiltClass: '-rotate-[8deg]',
  },

  // ── RIGHT SIDE ─────────────────────────────────────────────
  {
    id: 'right-top',
    style: { top: '20%', right: '-2.5rem' },
    tiltClass: '-rotate-[12deg]',
  },
  {
    id: 'right-mid',
    style: { top: '58%', right: '-3rem', transform: 'translateY(-50%)' },
    tiltClass: '-rotate-[6deg]',
  },
  {
    id: 'right-bottom',
    style: { top: '95%', right: '-2.5rem', transform: 'translateY(-100%)' },
    tiltClass: 'rotate-[8deg]',
  },
];

// Paired slots that swap TOGETHER simultaneously
// Pair 0 → Left Top (idx 0) + Right Top   (idx 3)
// Pair 1 → Left Mid (idx 1) + Right Mid   (idx 4)
// Pair 2 → Left Bot (idx 2) + Right Bot   (idx 5)
const PAIRS: [number, number][] = [
  [0, 3],
  [1, 4],
  [2, 5],
];

// ─── Web Audio API Cosmic Pop Chime ────────────────────────────────────────────
const playCosmicChime = () => {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume();

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';

    osc1.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(1318.51, ctx.currentTime + 0.22);

    osc2.frequency.setValueAtTime(659.25, ctx.currentTime);
    osc2.frequency.exponentialRampToValueAtTime(1567.98, ctx.currentTime + 0.22);

    gain.gain.setValueAtTime(0.07, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start();
    osc2.start();
    osc1.stop(ctx.currentTime + 0.28);
    osc2.stop(ctx.currentTime + 0.28);
  } catch (_) {
    // silent fail
  }
};

// ─── Main Component ────────────────────────────────────────────────────────────
export const FloatingCharacters: React.FC = () => {
  // Which character index is shown in each of the 6 slots
  const [slotCharIdx, setSlotCharIdx] = useState<number[]>([0, 1, 2, 3, 4, 5]);
  // Visibility per slot (for smooth pop in/out)
  const [slotVisible, setSlotVisible] = useState<boolean[]>(
    Array(6).fill(true)
  );

  useEffect(() => {
    let pairIdx = 0;

    const cycleInterval = setInterval(() => {
      const [slotA, slotB] = PAIRS[pairIdx];

      // Phase 1 — fade/slide OUT the active pair together
      setSlotVisible((prev) => {
        const next = [...prev];
        next[slotA] = false;
        next[slotB] = false;
        return next;
      });

      // Phase 2 — after 450ms, pick new unique chars & fade IN together
      setTimeout(() => {
        setSlotCharIdx((prev) => {
          const next = [...prev];

          // Pick char for slot A (not already used in other slots)
          let charA = Math.floor(Math.random() * CHARACTER_POOL.length);
          while (next.some((v, i) => i !== slotA && v === charA)) {
            charA = (charA + 1) % CHARACTER_POOL.length;
          }
          next[slotA] = charA;

          // Pick char for slot B (not used anywhere incl. slotA's new char)
          let charB = Math.floor(Math.random() * CHARACTER_POOL.length);
          while (next.some((v, i) => i !== slotB && v === charB) || charB === charA) {
            charB = (charB + 1) % CHARACTER_POOL.length;
          }
          next[slotB] = charB;

          return next;
        });

        setSlotVisible((prev) => {
          const next = [...prev];
          next[slotA] = true;
          next[slotB] = true;
          return next;
        });

        playCosmicChime();
      }, 450);

      // Advance pair: 0 → 1 → 2 → 0 …
      pairIdx = (pairIdx + 1) % PAIRS.length;
    }, 3200);

    return () => clearInterval(cycleInterval);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
      {SLOTS.map((slot, slotIndex) => {
        const charData = CHARACTER_POOL[slotCharIdx[slotIndex]] ?? CHARACTER_POOL[0];
        const isVisible = slotVisible[slotIndex];

        return (
          <div
            key={`${slot.id}-${slotCharIdx[slotIndex]}`}
            style={slot.style}
            className={`
              absolute pointer-events-auto cursor-pointer
              transition-all duration-500 ease-out
              ${isVisible
                ? 'opacity-100 scale-100 blur-0'
                : 'opacity-0 scale-50 blur-sm pointer-events-none'
              }
            `}
          >
            <div
              className={`
                relative flex items-center justify-center
                ${slot.tiltClass}
                hover:rotate-0 hover:scale-125
                transition-transform duration-300 ease-out
              `}
            >
              {/* ── Neon Glow Ring behind image ── */}
              <div
                className={`
                  absolute inset-0 rounded-full opacity-40 blur-xl
                  ${charData.glowColor}
                `}
                style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.5) 0%, transparent 70%)' }}
              />

              {/* ── Character PNG Image ── */}
              <img
                src={charData.imageUrl}
                alt={charData.name}
                draggable={false}
                className={`
                  ${CHAR_SIZE}
                  object-contain select-none
                  ${charData.glowColor}
                  transition-all duration-300
                  hover:brightness-125
                `}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};